// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: how-llms-actually-work
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { authorPerson } from '@/lib/author'
import { buildOgImageObject } from '@/lib/imageObjectSchema';

const OG_SLUG = 'how-llms-actually-work';

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-03-01',
      last_full_refresh: '2026-12-18',
      current_models_mentioned: ['GPT-6.3 Astra', 'Claude Opus 5.5', 'Gemini 4 Carbon', 'Llama 3.1 8B', 'Qwen4-35B-A3B', 'Mistral Small 4', 'Mistral Large 4', 'DeepSeek-V4'],
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-en.webp',
      title: 'How LLMs Actually Work: Tokens, Attention, and Inference',
      intro: 'Large language models predict the next token using probability distributions — not by understanding. Learn tokenization, attention, RLHF, inference parameters, and why this matters for prompt engineering.',
      leadAnswerBlock: '**An LLM splits your text into tokens, uses transformer attention to relate them, and predicts the next token from a probability distribution, one step at a time. On its own it does not look facts up, so it can sound confident and still be wrong.**',
      publishDate: '2026-03-30',
      seoTitle: "How LLMs Work: Tokens, Attention, Context, Inference",
      metaDescription: "How LLMs work: tokens, transformer attention, context windows, training and inference, and why many cloud models no longer accept a temperature setting.",
      dateModified: '2026-12-18',
      readTime: '12 min read',
      educationalLevel: 'Beginner',
      primaryTerm: 'Large Language Model (LLM)',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/prompt-engineering/how-llms-actually-work',
        inLanguage: 'en',
        headline: 'How LLMs Actually Work: Tokens, Attention, and Inference',
        description: 'A technical but accessible explanation of how large language models work — tokenization, transformer attention, training, inference, and what it means for prompt engineering.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        proficiencyLevel: 'Intermediate',
        dependencies: 'Basic understanding of neural networks',
        technicalAudience: 'Developers, AI practitioners, prompt engineers',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['large language models', 'LLM architecture', 'transformer', 'tokenization', 'attention mechanism', 'RLHF', 'temperature', 'context window', 'prompt engineering', 'GPT-6.3 Astra', 'Claude'],
        about: [
          { '@type': 'Thing', name: 'Large Language Models' },
          { '@type': 'Thing', name: 'Transformer architecture' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenization' },
          { '@type': 'Thing', name: 'Self-attention mechanism' },
          { '@type': 'Thing', name: 'Prompt Engineering' },
        ],
        isPartOf: {
          '@type': 'WebPage',
          url: 'https://www.promptquorum.com/prompt-engineering',
        },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenization' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways'],
        },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Common LLM Misconceptions',
        description: 'Five widespread misconceptions about how large language models work and what they can do, with clarifications of the actual behavior.',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'The model reads and understands my document',
            description: 'The model processes token sequences and predicts continuations — no reading comprehension occurs. Explicitly state what you want extracted; do not assume the model infers your goal.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'The model remembers our last conversation',
            description: 'Each API call is stateless; history must be explicitly included in the context window. Include relevant prior context in the system prompt or conversation history.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'The model knows the current date',
            description: 'The model has a training cutoff and does not know what day it is unless told. Inject the current date in the system prompt for any date-sensitive task.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Higher temperature equals smarter output',
            description: 'Temperature controls sampling randomness, not capability or accuracy. Use low temperature (0.0–0.3) for analytical tasks; higher for creative variation.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'The model can count characters reliably',
            description: 'Token boundaries are sub-word units; precise character or word counting is not a native skill. Do not rely on the model to count words precisely; use post-processing or code.',
          },
        ],
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'The slide deck below covers: how tokenization converts text to token IDs, how transformer attention works, the lost-in-the-middle effect, RLHF vs pretraining differences, and inference parameter reference table (temperature 0.0–2.0, top-p, max tokens). Download the PDF as an LLM architecture reference card.',
      sections: {
        definition: {
          title: 'What an LLM Actually Is',
          snippets: [
            { type: 'in-one-sentence', text: 'A large language model is a statistical system that predicts the next token from patterns learned in training — it has no database of facts to look up and no memory of previous conversations.' },
            { type: 'in-plain-terms', text: 'It is not a search engine with better manners. It is closer to an extremely well-read autocomplete: it produces the words that usually follow, which is why it can be brilliant on familiar ground and confidently wrong just past the edge of it.' },
          ],
          content: [
            '**An LLM (large language model) is a transformer-based neural network trained to predict the most probable next token given a sequence of input tokens — it is not a database, a search engine, or a reasoning system.** The model learns statistical relationships between tokens by processing hundreds of billions of words from web pages, books, code, and other text during training.',
            'When you type a prompt, the model converts your text into a sequence of numeric token IDs, passes them through dozens of transformer layers, and outputs a probability distribution over its entire vocabulary (typically 100,000–200,000 tokens). It samples one token from that distribution, appends it to the sequence, and repeats until it generates a stop token or hits the output limit.',
            'This architecture explains several behaviors that confuse users: why LLMs "[hallucinate](/prompt-engineering/prompt-engineering-glossary#hallucination)" plausible-but-false facts (they predict probable text, not verified truth), why they can fail on arithmetic (token patterns, not calculation), and why rephrasing a prompt changes the output (different token sequences trigger different probability distributions).',
          ],
          tableFormat: true,
          columns: ['Property', 'LLM', 'Traditional software'],
          rows: [
            { Property: 'How it works', LLM: 'Predicts next token via learned probability distributions', 'Traditional software': 'Executes deterministic instructions' },
            { Property: 'Output determinism', LLM: 'Probabilistic — same input can yield different outputs', 'Traditional software': 'Deterministic — same input always yields same output' },
            { Property: 'Knowledge source', LLM: 'Patterns encoded in model weights during training', 'Traditional software': 'Reads from databases or files at runtime' },
            { Property: 'Error type', LLM: 'Confident but wrong (hallucination)', 'Traditional software': 'Crashes or returns error code' },
            { Property: 'Update mechanism', LLM: 'Requires retraining or fine-tuning', 'Traditional software': 'Code change or database update' },
          ],
        },

        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            '**LLMs predict tokens, not answers.** They generate statistically probable text sequences — not retrieved facts, logical deductions, or verified information.',
            '**1 token ≈ 0.75 English words.** A 1,000-word document uses ~1,300 tokens. Other languages have different ratios.',
            "**[Temperature](/prompt-engineering/prompt-engineering-glossary#temperature) controls creativity vs. determinism.** Temperature 0 = close to deterministic. Temperature 1.0 = proportional sampling. Above 1.5 = high hallucination risk. Many cloud models no longer accept it.",
            '**[Context windows](/prompt-engineering/prompt-engineering-glossary#context-window) are not memory.** GPT-6.3 Astra: 1.05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. Nothing persists between sessions.',
            "**Position matters.** Models tend to use information at the start and end of a long context better than information in the middle. Put critical instructions first and last.",
            '**[RLHF](/prompt-engineering/prompt-engineering-glossary#rlhf) shapes behavior, not capability.** Refusals, tone, and helpfulness come from post-training fine-tuning — not the base model architecture.',
          ],
        },

        tokenization: {
          title: '[Tokenization](/prompt-engineering/prompt-engineering-glossary#tokenization): How Text Becomes Numbers',
          content: [
            "**Before an LLM can process any text, it must convert it into a sequence of integer token IDs — a process called [tokenization](/prompt-engineering/prompt-engineering-glossary#tokenization).** OpenAI's published tiktoken tokenizers use Byte Pair Encoding (BPE), which splits text into frequently occurring subword units. Other vendors use their own subword schemes, so the same text can produce different counts.",
            "Tokenization is language-dependent. English text averages approximately 1 token per 0.75 words. Other languages, including Chinese and Japanese, follow different ratios and can need more tokens for the same content, which affects API cost and context window usage, so count with your model's tokenizer. The examples below were counted with OpenAI's o200k_base encoding. The older cl100k_base encoding splits \"ChatGPT\" into three tokens and \"你好世界\" into five. Treat these ratios as rough rules of thumb: they differ a lot between tokenizers.",
          ],
          tableFormat: true,
          columns: ['Input text', 'Tokens', 'Token count'],
          rows: [
            { 'Input text': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Token count': '4' },
            { 'Input text': '"Tokenization"', Tokens: '"Token", "ization"', 'Token count': '2' },
            { 'Input text': '"ChatGPT"', Tokens: '"Chat", "GPT"', 'Token count': '2' },
            { 'Input text': '"你好世界" (Hello world, Chinese)', Tokens: '"你好", "世界"', 'Token count': '2' },
          ],
        },

        attention: {
          title: 'How Transformer Attention Works',
          content: [
            '**The transformer architecture uses a mechanism called self-attention to determine how much each token should "pay attention" to every other token in the sequence when computing its representation.** For each token, the model computes three vectors — Query (Q), Key (K), and Value (V) — and calculates attention scores as dot products between Q and K, scaled and normalized with softmax.',
            'Multi-head attention runs this process in parallel across multiple "heads" — Llama 3.1 8B uses 32 attention heads per layer, and head counts for closed frontier models are not published — each learning different relationship patterns. Some heads specialize in syntactic relationships (subject-verb), others in semantic similarity, others in coreference (matching pronouns to nouns).',
            "One key practical implication: the \"lost in the middle\" effect. Liu et al. (2023) found that model performance drops when the relevant information sits in the middle of a long context rather than at the start or end. As a rule of thumb for long prompts, put critical instructions in the system prompt and repeat the most important constraint at the end of the user message.",
          ],
        },

        training: {
          title: 'How LLMs Are Trained: Pretraining and RLHF',
          content: [
            '**LLM training happens in two distinct phases: pretraining (learning language patterns from raw text) and post-training alignment (shaping behavior with human feedback).** These phases produce different capabilities and explain why models from different labs behave differently even with similar benchmark scores.',
            'During pretraining, the model processes a massive corpus — Meta published a figure of roughly 15 trillion tokens for the Llama 3 family. OpenAI, Anthropic, and Google DeepMind do not disclose corpus sizes for their closed frontier models, so any figure quoted for GPT-6.3 Astra, Claude Opus 5.5, or Gemini 4 Carbon is an estimate rather than a published number. The objective is simple: predict the next token. No explicit knowledge is stored; all information is encoded in the model weights as statistical patterns.',
            'Post-training alignment — typically Reinforcement Learning from Human Feedback (RLHF) or its variants (RLAIF, DPO) — shapes the model into a useful assistant. Human raters score outputs on helpfulness, harmlessness, and honesty. A reward model is trained on these ratings, and the base LLM is fine-tuned to maximize reward. RLHF determines refusal behavior, tone, and safety guardrails — not the base architecture.',
          ],
          items: [
            "**Pretraining:** Unsupervised next-token prediction on web-scale data. Encodes language patterns, world knowledge, and reasoning shortcuts into model weights. Open-weight models range from about 1B to more than 1T parameters; mixture-of-experts models advertise a total far above what is active per token, so compare active parameters when estimating cost and hardware.",
            '**Supervised Fine-Tuning (SFT):** The model is trained on curated instruction-response pairs to behave like an assistant rather than a raw text predictor.',
            "**RLHF / DPO:** Human preferences guide the model toward helpful, harmless, and honest outputs. DPO (Direct Preference Optimization) is a more compute-efficient alternative used for the Llama 3 models.",
            '**Constitutional AI (Anthropic):** Anthropic trains Claude with a written set of principles (a "constitution"). Its 2022 Constitutional AI research used AI feedback guided by such principles to reduce reliance on human labels.',
          ],
        },

        inference: {
          title: 'How Inference Works: Sampling and Decoding',
          content: [
            '**During inference, the model generates output one token at a time — computing a probability distribution over the entire vocabulary and sampling from it according to decoding parameters you control.** The three most important parameters are [temperature](/prompt-engineering/prompt-engineering-glossary#temperature), [top-p](/prompt-engineering/prompt-engineering-glossary#top-p) (nucleus sampling), and max tokens.',
            "Inference has two phases. In prefill the model processes your whole prompt at once; in decode it produces the answer one token at a time. A KV cache keeps the key and value vectors already computed so they are not recalculated for every new token. It speeds up generation but takes memory that grows with context length, which is one reason long contexts need more VRAM when you run local AI.",
            "**Many cloud frontier models no longer accept these settings.** Claude Opus 5.5 returns an error for a non-default temperature, top-p or top-k. OpenAI says to remove temperature and top-p for GPT-6 Astra when reasoning is on. Google says Gemini 3.6 and newer models ignore custom values. The table therefore applies mainly to local AI models in Ollama, LM Studio or llama.cpp, and to APIs that still accept the parameters.",
          ],
          tableFormat: true,
          columns: ['Parameter', 'Range', 'Effect', 'Best for'],
          rows: [
            { Parameter: 'Temperature', Range: '0.0 – 2.0', Effect: 'Sharpens (low) or flattens (high) the probability distribution', 'Best for': '0 for code/facts; 0.7 for writing; 1.0 for creative tasks' },
            { Parameter: 'Top-p (nucleus)', Range: '0.0 – 1.0', Effect: 'Restricts sampling to tokens whose cumulative probability reaches p', 'Best for': '0.9–0.95 for most tasks; 0.5 for constrained outputs' },
            { Parameter: 'Top-k', Range: '1 – vocabulary size', Effect: 'Restricts sampling to the k most probable next tokens', 'Best for': 'Less commonly used; top-p is generally preferred' },
            { Parameter: 'Max tokens', Range: '1 – context limit', Effect: 'Hard stop on output length', 'Best for': 'Set to 2× expected output length to avoid truncation' },
            { Parameter: 'Frequency penalty', Range: '-2.0 – 2.0', Effect: 'Reduces repetition of tokens already generated', 'Best for': '0.1–0.3 for long documents; 0 for code' },
          ],
        },

        contextWindowSection: {
          title: '[Context Windows](/prompt-engineering/prompt-engineering-glossary#context-window): What the Model Can See',
          content: [
            '**The [context window](/prompt-engineering/prompt-engineering-glossary#context-window) is the maximum number of tokens the model can process in a single inference call — combining the system prompt, conversation history, documents, and the current user message.** Nothing persists between sessions; the model starts fresh every time.',
            'Context window size varies significantly by model and directly affects which use cases are practical:',
            "Word counts for GPT-6.3 Astra, Gemini 4 Carbon and Llama are estimates at about 0.75 English words per token (the Claude figure is Anthropic’s), and page counts are rough. The figures above are model maximums. A local AI runtime often loads less: Ollama defaults to 4k tokens below 24 GiB of VRAM, 32k at 24 to 48 GiB and 256k at 48 GiB or more, so raise the setting before you send long documents.",
          ],
          tableFormat: true,
          columns: ['Model', 'Context window', 'Approximate word equivalent', 'Practical document limit'],
          rows: [
            { Model: 'GPT-6.3 Astra (OpenAI)', 'Context window': '1,050,000 tokens', 'Approximate word equivalent': '~790,000 words', 'Practical document limit': '~1,600-page PDF' },
            { Model: 'Claude Opus 5.5 (Anthropic)', 'Context window': '1,000,000 tokens', 'Approximate word equivalent': '~555,000 words', 'Practical document limit': '~1,150-page PDF' },
            { Model: 'Gemini 4 Carbon (Google DeepMind)', 'Context window': '1,048,576 tokens', 'Approximate word equivalent': '~786,000 words', 'Practical document limit': '~1,630-page PDF' },
            { Model: 'Llama 3.1 8B (Meta, via Ollama)', 'Context window': '128,000 tokens', 'Approximate word equivalent': '~96,000 words', 'Practical document limit': '~200-page PDF' },
          ],
        },

        implications: {
          title: 'What This Means for Prompt Engineering',
          content: [
            '**Understanding LLM architecture directly improves prompt quality — token position, temperature, context window usage, and output length all have measurable effects on output reliability.**',
          ],
          items: [
            "**Place critical instructions first.** The system prompt is processed before any user message. Instructions buried in the middle of long prompts are more easily missed because of the \"lost in the middle\" effect. Put constraints and role definitions in the system prompt.",
            '**Temperature is a dial, not a binary switch.** Where the model accepts it, use temperature 0 for code generation and factual tasks. Use 0.5–0.7 for content generation. Above 1.0 increases diversity but raises hallucination risk significantly.',
            '**Token count affects cost and latency linearly.** API pricing is per token (input and output). A 10,000-token system prompt with 100 daily users costs 1,000,000 tokens/day in input alone — compress instructions ruthlessly.',
            '**Models do not "know" they are wrong.** Hallucination is a structural property of token prediction — the model outputs what is statistically probable, not what is verified. Always validate factual claims for high-stakes outputs.',
            '**Context window ≠ attention quality.** A 1,000,000-token context window does not mean the model attends equally to all 1,000,000 tokens. For very long documents, consider splitting them and retrieving only the relevant parts (RAG) instead of sending everything.',
          ],
        },

        misconceptions: {
          title: 'Common LLM Misconceptions',
          content: ['**These misconceptions about LLMs frequently cause poorly-designed prompts and misplaced expectations:**'],
          tableFormat: true,
          columns: ['Misconception', 'What actually happens', 'Prompt engineering implication'],
          rows: [
            { Misconception: '"The model reads and understands my document"', 'What actually happens': 'The model processes token sequences and predicts continuations — no reading comprehension occurs', 'Prompt engineering implication': 'Explicitly state what you want extracted; do not assume the model infers your goal' },
            { Misconception: '"The model remembers our last conversation"', 'What actually happens': 'Each API call is stateless; history must be explicitly included in the context window', 'Prompt engineering implication': 'Include relevant prior context in the system prompt or conversation history' },
            { Misconception: '"The model knows the current date"', 'What actually happens': 'The model has a training cutoff and does not know what day it is unless told', 'Prompt engineering implication': 'Inject the current date in the system prompt for any date-sensitive task' },
            { Misconception: '"Higher temperature = smarter output"', 'What actually happens': 'Temperature controls sampling randomness, not capability or accuracy', 'Prompt engineering implication': 'Use low temperature (0.0–0.3) for analytical tasks; higher for creative variation' },
            { Misconception: '"The model can count characters reliably"', 'What actually happens': 'Token boundaries are sub-word units; precise character or word counting is not a native skill', 'Prompt engineering implication': 'Do not rely on the model to count words precisely; use post-processing or code' },
          ],
        },

        promptquorumBridge: {
          title: 'Testing Temperature Effects Across Models in PromptQuorum',
          content: [
            '**Temperature behaves differently from model to model, so calibrate it per model and per task.** How much the output varies between low and high temperature settings, and how long the outputs get, can differ between models and between model generations. Try your own prompts at a few temperature values before you settle on a default.',
            "With PromptQuorum's multi-model dispatch, you can run one prompt against several models at once and compare the outputs side by side. Temperature only has an effect on models that still accept the setting.",
          ],
        },

        globalContext: {
          title: 'LLM Architecture Differences by Region',
          content: [
            '**LLM families differ in training data and tokenization, and the rules for using them differ by market.** Understanding these differences is critical for teams deploying models globally.',
            "**Qwen publishes open-weight models such as Qwen4-35B-A3B**, whose model card lists a native context of 1,048,576 tokens and a hybrid linear and sparse attention design. Tokenizers differ between model families, so the same Chinese, Japanese or Korean text can produce different token counts. Count with the tokenizer of the model you actually use.",
            "**Mistral AI, based in France, offers Mistral Small 4 and Mistral Large 4.** Its documentation describes Large 4 as an open-weight mixture-of-experts model with a 1M-token context and more than 160 languages. Mistral states that it does not disclose its training datasets, so check GDPR and EU AI Act compliance for your own deployment instead of inferring it from where the vendor is based.",
            "**DeepSeek publishes DeepSeek-V4 as open weights.** The model card describes V4-Pro as a mixture-of-experts model with 1.6T total and 49B activated parameters, V4-Flash with 284B total and 13B activated, a 1M-token context and hybrid attention. A newer V4.1-Flash is also published.",
          ],
        },

        relatedReading: {
          title: 'Related Reading',
          items: [
            '[Fundamentals: What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — how to apply LLM architecture knowledge to systematic prompt design',
            '[Fundamentals: Context Windows Explained — Why AI Forgets](/prompt-engineering/context-windows-explained-why-ai-forgets) — deep dive into context window limits and retrieval strategies',
            '[Fundamentals: Tokens, Costs & Limits: The Economics of AI Prompting](/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — token pricing, rate limits, and cost optimization across GPT-6.3 Astra, Claude, and Gemini',
            '[Fundamentals: AI Hallucinations Explained — Why LLMs Make Things Up](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — how token prediction and the lack of fact retrieval lead to confidence errors',
            '[AI Limitations: What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — the eight structural constraints every LLM shares and the engineering workaround for each',
          ],
        },
        howToStart: {
          title: 'How to Understand How LLMs Work',
          numberedItems: [
            '**Start with tokens: understand that LLMs don\'t see letters or words, they see tokens (subword units), usually 1–2 tokens per word in English.** Use an online tokenizer (for example OpenAI\'s) to count tokens in sample text. See how \'ChatGPT\' becomes \'Chat\' + \'GPT\', and how that affects pricing and context windows.',
            '**Learn the transformer architecture\'s three core layers: embeddings, attention, and output projection.** You don\'t need to implement it, but know conceptually: embeddings convert tokens to vectors, attention compares all pairs of tokens to understand relationships, output projection maps back to vocabulary. This explains why LLMs understand context and why they hallucinate.',
            '**Understand why LLMs hallucinate: they predict \'likely next tokens\' based on training data patterns, not \'correct facts.\'** When training data has conflicting or scarce information on a topic, the model\'s best guess is sometimes wrong. This is a fundamental property, not a fixable bug. Set Temperature (T) low for factual tasks, high for creative ones.',
            "**Experiment with temperature and top-p to see how they change output.** Generate text at T=0.0 (deterministic), T=0.7 (varied but coherent), and T=1.5 (random). See that higher T = more variation. Understand top-p (nucleus sampling) filters unlikely tokens, reducing nonsense. Run this on a local AI model, because many cloud models reject or ignore these settings.",
            '**Understand context windows: the model \'sees\' only a fixed window of recent tokens.** GPT-6.3 Astra\'s 1.05M-token window is ~790,000 words. Old information gets \'forgotten\' because it falls outside the window. This explains why LLMs sometimes contradict information earlier in a long conversation.',
          ],
        },

        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'Do LLMs understand text the way humans do?', a: 'No. LLMs do not understand text in the human sense. They predict the statistically most probable next token given the tokens before it, based on patterns learned during training. There is no comprehension, intent, or awareness — only weighted probability distributions over a vocabulary of roughly 100,000–200,000 tokens.' },
            { q: 'What is a token in an LLM?', a: 'A token is the smallest unit an LLM processes — roughly 0.75 words in English; the ratio differs in other languages. Words, sub-words, punctuation, and spaces all become tokens. OpenAI\'s published tiktoken tokenizers use BPE (Byte Pair Encoding) to split text into tokens. A 1,000-word document becomes approximately 1,300 tokens in English.' },
            { q: 'What does temperature do in an LLM?', a: "Temperature controls how randomly the model samples from its probability distribution. Temperature 0 always picks the highest-probability next token (deterministic). Temperature 1.0 samples proportionally from the distribution. Temperature above 1.5 flattens the distribution and increases hallucination risk. Most production use cases work best between 0.1 and 0.7. Many cloud frontier models, including Claude Opus 5.5 and GPT-6.3 Astra, no longer accept a custom temperature; local AI runtimes do." },
            { q: 'Why does the position of information in a prompt matter?', a: "Models tend to use information near the beginning and end of a long context better than information in the middle — the \"lost in the middle\" effect documented by Liu et al. (2023). For long prompts, place the most critical instruction at the start and repeat key constraints at the end." },
            { q: 'What is RLHF and how does it affect model outputs?', a: 'Reinforcement Learning from Human Feedback (RLHF) is a post-training step where human raters score model outputs and a reward model is trained on those ratings. The base LLM is fine-tuned to maximize reward. RLHF shapes refusals, tone, helpfulness, and safety behavior — it is why models from different labs behave differently on the same prompt even with similar benchmark scores.' },
            { q: 'What is the difference between a context window and memory?', a: 'The context window is all text the model can see during one inference call — system prompt, history, and current message. It is not persistent: when the conversation ends, the model retains nothing. GPT-6.3 Astra: 1,050,000 tokens. Claude Opus 5.5: 1,000,000 tokens. Gemini 4 Carbon: 1,048,576 tokens.' },
            { q: 'What is the "lost in the middle" effect and how do I avoid it?', a: "The \"lost in the middle\" effect, described by Liu et al. (2023), is a drop in performance when the relevant information sits in the middle of a long context instead of at the start or end. To reduce it, place critical instructions in the system prompt, keep the most important material near the start and repeat the key constraint at the end. For very long document sets, retrieval-augmented generation (RAG) is often better than sending everything." },
            { q: 'How does RLHF differ from Constitutional AI?', a: 'RLHF (Reinforcement Learning from Human Feedback) uses human raters to score outputs, trains a reward model, and fine-tunes the LLM to maximize reward. Constitutional AI, described by Anthropic in 2022, has the model critique and revise its answers against written principles and then learns from AI preference judgments, which needs far fewer human labels for harmlessness.' },
            { q: 'What is the difference between GPT-6.3 Astra, Claude, and Gemini architecturally?', a: 'All three are transformer-based LLMs trained on massive text corpora but differ in scale and post-training. GPT-6.3 Astra (OpenAI) has a 1.05M-token context window. Claude Opus 5.5 (Anthropic) has 1M tokens and Anthropic says a written constitution shapes its training. Gemini 4 Carbon (Google DeepMind) has a 1M-token context window. Context windows are now roughly equal at the top tier, so the differences that matter are post-training, cost, latency, and suitability for different tasks.' },
            { q: 'How many tokens is 1000 words?', a: 'In English, 1,000 words ≈ 1,300–1,350 tokens with typical BPE tokenizers such as those of OpenAI\'s earlier GPT models. Roughly 1 token = 0.75 words. Other languages, including Chinese and Japanese, have different ratios, so count with your model\'s tokenizer. Token count directly affects API cost and context window consumption, so understanding the ratio is critical for budgeting. Tokenizers differ by vendor: Anthropic states that 1M tokens is roughly 555k words on its current tokenizer, i.e. about 1,800 tokens per 1,000 words.' },
            { q: 'What is the difference between temperature and top-p?', a: "Temperature sharpens or flattens the entire probability distribution — temperature 0 is deterministic, 1.0 is the default, and 2.0 is very random. Top-p (nucleus sampling) instead restricts sampling to the smallest set of tokens whose cumulative probability reaches p. For most tasks, tune top-p (0.8–0.95) rather than temperature; temperature is best reserved for dialling creativity up or down. Many cloud frontier models, including Claude Opus 5.5 and GPT-6.3 Astra, no longer accept a custom temperature; local AI runtimes do." },
            { q: "What does a 100 million token context window mean?", a: "It means a model could read 100 million tokens in a single request. Magic, which announced a research model called LTM-2-mini with such a window in August 2024, puts that at roughly 10 million lines of code or about 750 novels. GPT-6.3 Astra, Claude Opus 5.5 and Gemini 4 Carbon offer about 1M tokens, roughly 100 times less. Window size says how much fits, not how reliably the model uses every part." },
            { q: "How do tokens affect the quality and length of LLM answers?", a: "Your input and the answer share the context window, and each model also caps output length: 128,000 tokens for GPT-6.3 Astra and Claude Opus 5.5. A low max-tokens setting can cut an answer off mid-sentence. Long inputs cost more and respond more slowly, and accuracy can fall as the window fills, so send the relevant material rather than everything." },
            { q: "Are tokens vectors?", a: "Not by themselves. A token is a piece of text that the tokenizer maps to an integer ID. Inside the model each ID is looked up as an embedding, which is a vector of numbers, and the transformer layers work on those vectors. So tokens are represented by vectors." },
          ],
        },

        sources: {
          title: 'Sources and Further Reading',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — the original transformer paper introducing the self-attention mechanism that underlies all modern LLMs',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — study showing that model performance depends on where relevant information sits in a long context',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — the InstructGPT paper introducing RLHF as applied to GPT-3, the basis for ChatGPT and modern aligned LLMs',
            '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — interactive guide to token counting and how the Tokenizer encodes text for GPT models',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — Meta\'s paper on the Llama 3 architecture, the ~15-trillion-token pretraining corpus, and the instruction-tuning pipeline',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — Anthropic\'s research on using a "constitution" to guide model behavior as an alternative to pure RLHF',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — technical deep-dive into BPE, WordPiece, SentencePiece, and other tokenization algorithms used across modern LLMs',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — the report that introduced million-token context windows, with retrieval accuracy measured across context length',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — open-source model training documentation and analysis of architectural choices in large-scale LLM development',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — Stanford research on state-space alternatives to pure transformer attention for efficient long-context processing',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — the developer announcement of the 100M-token research model",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — current Claude context and output limits",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra context and output limits",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon context and output limits",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — default context lengths for local AI",
          ],
        },
      },
    },
    de: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-de.webp',
      title: 'Wie LLMs wirklich funktionieren: Tokens, Attention und Inferenz',
      intro: 'Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — kein Verstehen, kein Abrufen. Lernen Sie Tokenisierung, Attention, RLHF und Inferenzparameter kennen.',
      leadAnswerBlock: '**Ein LLM zerlegt Ihren Text in Tokens, setzt sie per Transformer-Attention in Beziehung und sagt Schritt für Schritt das nächste Token aus einer Wahrscheinlichkeitsverteilung voraus. Von sich aus schlägt es keine Fakten nach und kann deshalb überzeugend klingen und trotzdem falschliegen.**',
      publishDate: '2026-03-30',
      seoTitle: "Wie LLMs funktionieren: Tokens, Attention und Kontext",
      metaDescription: "Wie LLMs funktionieren: Tokens, Attention, Kontextfenster, Training und Inferenz – und warum viele Cloud-Modelle keine Temperatur mehr annehmen.",
      dateModified: '2026-12-18',
      readTime: '12 Min. Lesezeit',
      educationalLevel: 'Beginner',
      primaryTerm: 'Großes Sprachmodell (LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Häufige LLM-Missverständnisse',
        description: 'Fünf verbreitete Missverständnisse darüber, wie große Sprachmodelle funktionieren und was sie können, mit Klarstellungen zum tatsächlichen Verhalten.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Das Modell liest und versteht mein Dokument', description: 'Das Modell verarbeitet Token-Sequenzen und sagt Fortsetzungen voraus — kein Leseverständnis. Explizit angeben, was extrahiert werden soll; nicht davon ausgehen, dass das Modell das Ziel ableitet.' },
          { '@type': 'ListItem', position: 2, name: 'Das Modell erinnert sich an unser letztes Gespräch', description: 'Jeder API-Aufruf ist zustandslos; der Verlauf muss explizit im Kontextfenster eingeschlossen werden. Relevanten früheren Kontext im System-Prompt oder Gesprächsverlauf einbeziehen.' },
          { '@type': 'ListItem', position: 3, name: 'Das Modell kennt das aktuelle Datum', description: 'Das Modell hat einen Trainings-Cutoff und weiß nicht, welcher Tag heute ist, wenn es nicht mitgeteilt wird. Aktuelles Datum im System-Prompt für datumssensitive Aufgaben einfügen.' },
          { '@type': 'ListItem', position: 4, name: 'Höhere Temperatur = klügere Ausgabe', description: 'Temperatur steuert Sampling-Zufälligkeit, nicht Leistungsfähigkeit oder Genauigkeit. Niedrige Temperatur (0,0–0,3) für analytische Aufgaben; höhere für kreative Variationen.' },
          { '@type': 'ListItem', position: 5, name: 'Das Modell kann Zeichen zuverlässig zählen', description: 'Token-Grenzen sind Subwort-Einheiten; präzises Zeichen- oder Wortzählen ist keine native Fähigkeit. Nicht auf das Modell für präzises Wortzählen verlassen; Nachbearbeitung oder Code verwenden.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/de/prompt-engineering/how-llms-actually-work',
        inLanguage: 'de',
        headline: 'Wie LLMs wirklich funktionieren: Tokens, Attention und Inferenz',
        description: 'Große Sprachmodelle sagen das nächste Token per Wahrscheinlichkeitsverteilung voraus — kein Verstehen, kein Abrufen. Lernen Sie Tokenisierung, Attention, RLHF und Inferenzparameter kennen.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['große Sprachmodelle', 'LLM-Architektur', 'Transformer', 'Tokenisierung', 'Aufmerksamkeitsmechanismus', 'RLHF', 'Temperatur', 'Kontextfenster', 'Prompt Engineering', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenisierung' },
        ],
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'Das Foliendeck behandelt: wie Tokenisierung Text in Token-IDs umwandelt, wie Transformer-Attention funktioniert, den „Lost-in-the-Middle"-Effekt, RLHF vs. Pretraining-Unterschiede und eine Referenztabelle für Inferenzparameter (Temperatur 0,0–2,0, Top-p, max Token). PDF als LLM-Architektur-Referenzkarte herunterladen.',
      sections: {
        definition: {
          title: 'Was ein LLM wirklich ist',
          snippets: [
            { type: 'in-one-sentence', text: 'Ein großes Sprachmodell ist ein statistisches System, das den nächsten Token aus im Training gelernten Mustern vorhersagt — es besitzt keine Faktendatenbank zum Nachschlagen und keine Erinnerung an frühere Gespräche.' },
            { type: 'in-plain-terms', text: 'Es ist keine Suchmaschine mit besseren Manieren, sondern eher eine außergewöhnlich belesene Autovervollständigung: Sie erzeugt die Wörter, die üblicherweise folgen. Deshalb ist sie auf vertrautem Terrain brillant und knapp jenseits davon selbstbewusst falsch.' },
          ],
          content: [
            '**Ein LLM (Large Language Model) ist ein transformerbasiertes neuronales Netz, das darauf trainiert wurde, das wahrscheinlichste nächste Token für eine gegebene Eingabesequenz vorherzusagen — es ist keine Datenbank, keine Suchmaschine und kein Reasoning-System.** Das Modell lernt statistische Beziehungen zwischen Tokens, indem es während des Trainings hunderte Milliarden Wörter aus Webseiten, Büchern, Code und anderen Texten verarbeitet.',
            'Wenn Sie einen Prompt eingeben, wandelt das Modell Ihren Text in eine Folge numerischer Token-IDs um, leitet sie durch dutzende Transformer-Schichten und gibt eine Wahrscheinlichkeitsverteilung über sein gesamtes Vokabular aus (typischerweise 100.000–200.000 Tokens). Es wählt einen Token aus dieser Verteilung aus, hängt ihn an die Sequenz an und wiederholt diesen Vorgang, bis ein Stop-Token erzeugt wird oder das Ausgabelimit erreicht ist.',
            'Diese Architektur erklärt mehrere Verhaltensweisen, die Nutzer verwirren: warum LLMs plausible, aber falsche Fakten "[halluzinieren](/de/prompt-engineering/prompt-engineering-glossary#hallucination)" (sie sagen wahrscheinlichen Text voraus, keine verifizierten Wahrheiten), warum sie bei Arithmetik versagen können (Token-Muster, keine echte Berechnung), und warum eine Umformulierung des Prompts die Ausgabe verändert (verschiedene Token-Sequenzen lösen andere Wahrscheinlichkeitsverteilungen aus).',
          ],
          tableFormat: true,
          columns: ['Eigenschaft', 'LLM', 'Klassische Software'],
          rows: [
            { Eigenschaft: 'Funktionsweise', LLM: 'Sagt nächsten Token via gelernte Wahrscheinlichkeitsverteilungen voraus', 'Klassische Software': 'Führt deterministische Anweisungen aus' },
            { Eigenschaft: 'Ausgabe-Determinismus', LLM: 'Probabilistisch — gleiche Eingabe kann unterschiedliche Ausgaben erzeugen', 'Klassische Software': 'Deterministisch — gleiche Eingabe ergibt stets gleiche Ausgabe' },
            { Eigenschaft: 'Wissensquelle', LLM: 'Muster, die während des Trainings in Modellgewichten gespeichert wurden', 'Klassische Software': 'Liest zur Laufzeit aus Datenbanken oder Dateien' },
            { Eigenschaft: 'Fehlertyp', LLM: 'Zuversichtlich, aber falsch (Halluzination)', 'Klassische Software': 'Absturz oder Fehlercode' },
            { Eigenschaft: 'Aktualisierungsmechanismus', LLM: 'Erfordert Neutraining oder Fine-Tuning', 'Klassische Software': 'Code-Änderung oder Datenbankaktualisierung' },
          ],
        },
        tldr: {
          title: 'Wichtigste Erkenntnisse',
          isTldr: true,
          items: [
            '**LLMs sagen Tokens voraus, keine Antworten.** Sie erzeugen statistisch wahrscheinliche Textsequenzen — keine abgerufenen Fakten, logischen Schlussfolgerungen oder verifizierten Informationen.',
            '**1 Token ≈ 0,75 englische Wörter.** Ein 1.000-Wort-Dokument verwendet ~1.300 Tokens. In anderen Sprachen gelten andere Verhältnisse.',
            "**[Temperatur](/de/prompt-engineering/prompt-engineering-glossary#temperature) steuert Kreativität oder Determinismus.** Temperatur 0 = nahezu deterministisch. Temperatur 1,0 = proportionales Sampling. Über 1,5 = hohes Halluzinationsrisiko. Viele Cloud-Modelle nehmen sie nicht mehr an.",
            '**[Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window) sind kein Gedächtnis.** GPT-6.3 Astra: 1,05M Tokens. Claude Opus 5.5: 1M Tokens. Gemini 4 Carbon: 1 Mio. Tokens. Nichts bleibt zwischen Sitzungen erhalten.',
            "**Die Position zählt.** Modelle nutzen Informationen am Anfang und Ende eines langen Kontexts meist besser als solche in der Mitte. Setzen Sie kritische Anweisungen an den Anfang und ans Ende.",
            '**[RLHF](/de/prompt-engineering/prompt-engineering-glossary#rlhf) formt Verhalten, nicht Fähigkeiten.** Ablehnungen, Ton und Hilfsbereitschaft entstehen durch Post-Training-Fine-Tuning — nicht durch die Basisarchitektur.',
          ],
        },
        tokenization: {
          title: '[Tokenisierung](/de/prompt-engineering/prompt-engineering-glossary#tokenization): Wie Text zu Zahlen wird',
          content: [
            "**Bevor ein LLM Text verarbeiten kann, muss es ihn in eine Folge ganzzahliger Token-IDs umwandeln – dieser Vorgang heißt [Tokenisierung](/de/prompt-engineering/prompt-engineering-glossary#tokenization).** Die veröffentlichten tiktoken-Tokenizer von OpenAI nutzen Byte Pair Encoding (BPE), das Text in häufige Teilwörter zerlegt. Andere Anbieter verwenden eigene Teilwort-Verfahren, derselbe Text kann also unterschiedlich viele Tokens ergeben.",
            "Tokenisierung ist sprachabhängig. Englischer Text umfasst durchschnittlich 1 Token pro 0,75 Wörtern. Für andere Sprachen, darunter Chinesisch und Japanisch, gelten andere Verhältnisse, und derselbe Inhalt kann mehr Tokens benötigen. Das wirkt sich auf API-Kosten und Kontextfenster aus, zählen Sie daher mit dem Tokenizer Ihres Modells. Die Beispiele unten wurden mit der OpenAI-Kodierung o200k_base gezählt. Die ältere Kodierung cl100k_base zerlegt \"ChatGPT\" in drei und \"你好世界\" in fünf Tokens. Diese Verhältnisse sind nur grobe Faustregeln und unterscheiden sich je nach Tokenizer stark.",
          ],
          tableFormat: true,
          columns: ['Eingabetext', 'Tokens', 'Anzahl Tokens'],
          rows: [
            { 'Eingabetext': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Anzahl Tokens': '4' },
            { 'Eingabetext': '"Tokenization"', Tokens: '"Token", "ization"', 'Anzahl Tokens': '2' },
            { 'Eingabetext': '"ChatGPT"', Tokens: '"Chat", "GPT"', 'Anzahl Tokens': '2' },
            { 'Eingabetext': '"你好世界" (Hallo Welt, Chinesisch)', Tokens: '"你好", "世界"', 'Anzahl Tokens': '2' },
          ],
        },
        attention: {
          title: 'Wie der Transformer-Attention-Mechanismus funktioniert',
          content: [
            '**Die Transformer-Architektur verwendet einen Mechanismus namens Self-Attention, um zu bestimmen, wie stark jedes Token bei der Berechnung seiner Repräsentation auf alle anderen Tokens in der Sequenz "achten" soll.** Für jedes Token berechnet das Modell drei Vektoren — Query (Q), Key (K) und Value (V) — und ermittelt Attention-Scores als Skalarprodukte von Q und K, skaliert und normiert mit Softmax.',
            'Multi-Head-Attention führt diesen Prozess parallel über mehrere "Heads" aus — Llama 3.1 8B nutzt 32 Attention-Heads pro Schicht, und für geschlossene Frontier-Modelle werden die Head-Zahlen nicht veröffentlicht —, wobei jeder Head unterschiedliche Beziehungsmuster erlernt. Einige Heads spezialisieren sich auf syntaktische Beziehungen (Subjekt-Verb), andere auf semantische Ähnlichkeit, wieder andere auf Koreferenzen (Pronomen auf Substantive beziehen).',
            "Eine wichtige praktische Folge ist der „Lost in the Middle“-Effekt. Liu et al. (2023) stellten fest, dass die Leistung sinkt, wenn die relevante Information in der Mitte eines langen Kontexts steht statt am Anfang oder Ende. Faustregel für lange Prompts: Setzen Sie kritische Anweisungen in den System-Prompt und wiederholen Sie die wichtigste Vorgabe am Ende Ihrer Nachricht.",
          ],
        },
        training: {
          title: 'Wie LLMs trainiert werden: Vortraining und RLHF',
          content: [
            '**Das LLM-Training findet in zwei klar getrennten Phasen statt: Vortraining (Sprachmuster aus Rohtexten lernen) und Post-Training-Alignment (Verhalten durch menschliches Feedback anpassen).** Diese Phasen erzeugen unterschiedliche Fähigkeiten und erklären, warum Modelle verschiedener Labore selbst bei ähnlichen Benchmark-Ergebnissen unterschiedlich reagieren.',
            'Während des Vortrainings verarbeitet das Modell ein massives Korpus — Meta hat für die Llama-3-Familie eine Größenordnung von rund 15 Billionen Tokens veröffentlicht. OpenAI, Anthropic und Google DeepMind legen die Korpusgrößen ihrer geschlossenen Frontier-Modelle nicht offen; jede Zahl zu GPT-6.3 Astra, Claude Opus 5.5 oder Gemini 4 Carbon ist daher eine Schätzung und keine veröffentlichte Angabe. Das Ziel ist einfach: das nächste Token vorhersagen. Kein explizites Wissen wird gespeichert; alle Informationen werden als statistische Muster in den Modellgewichten kodiert.',
            'Post-Training-Alignment — typischerweise Reinforcement Learning from Human Feedback (RLHF) oder seine Varianten (RLAIF, DPO) — formt das Modell zu einem hilfreichen Assistenten. Menschliche Bewerter beurteilen Ausgaben nach Hilfsbereitschaft, Harmlosigkeit und Ehrlichkeit. Ein Belohnungsmodell wird auf diesen Bewertungen trainiert, und das Basis-LLM wird daraufhin fine-getuned, den Reward zu maximieren. RLHF bestimmt Ablehnungsverhalten, Ton und Sicherheitsmechanismen — nicht die Basisarchitektur.',
          ],
          items: [
            "**Pretraining:** Unüberwachte Vorhersage des nächsten Tokens auf Daten im Web-Maßstab. Sprachmuster, Weltwissen und Abkürzungen beim Schlussfolgern werden in den Modellgewichten kodiert. Modelle mit offenen Gewichten reichen von etwa 1 Mrd. bis über 1 Billion Parameter; Mixture-of-Experts-Modelle nennen eine Gesamtzahl weit über dem, was pro Token aktiv ist. Vergleichen Sie für Kosten und Hardware deshalb die aktiven Parameter.",
            '**Supervised Fine-Tuning (SFT):** Das Modell wird auf kuratierten Anweisungs-Antwort-Paaren trainiert, um sich wie ein Assistent zu verhalten statt wie ein reiner Textprediktor.',
            "**RLHF / DPO:** Menschliche Präferenzen lenken das Modell zu hilfreichen, unschädlichen und ehrlichen Ausgaben. DPO (Direct Preference Optimization) ist eine rechensparsamere Alternative, die bei den Llama-3-Modellen eingesetzt wurde.",
            '**Constitutional AI (Anthropic):** Anthropic trainiert Claude mit schriftlichen Prinzipien (einer „Verfassung"). In der Constitutional-AI-Forschung von 2022 verringerte KI-Feedback nach solchen Prinzipien den Bedarf an menschlichen Bewertungen.',
          ],
        },
        inference: {
          title: 'Wie Inferenz funktioniert: Sampling und Decoding',
          content: [
            '**Während der Inferenz erzeugt das Modell die Ausgabe Token für Token — berechnet eine Wahrscheinlichkeitsverteilung über das gesamte Vokabular und wählt gemäß den von Ihnen kontrollierten Decoding-Parametern daraus.** Die drei wichtigsten Parameter sind [Temperatur](/de/prompt-engineering/prompt-engineering-glossary#temperature), [Top-p](/de/prompt-engineering/prompt-engineering-glossary#top-p) (Nucleus Sampling) und Max Tokens.',
            "Die Inferenz hat zwei Phasen. Beim Prefill verarbeitet das Modell Ihren gesamten Prompt auf einmal, beim Decoding erzeugt es die Antwort Token für Token. Ein KV-Cache speichert die bereits berechneten Key- und Value-Vektoren, damit sie nicht für jedes neue Token neu berechnet werden. Er beschleunigt die Ausgabe, belegt aber Speicher, der mit der Kontextlänge wächst – ein Grund, warum lange Kontexte bei lokaler KI mehr VRAM brauchen.",
            "**Viele Cloud-Spitzenmodelle nehmen diese Einstellungen nicht mehr an.** Claude Opus 5.5 meldet bei abweichender Temperatur, Top-p oder Top-k einen Fehler. OpenAI rät, Temperatur und Top-p bei GPT-6 Astra mit aktivem Reasoning wegzulassen. Laut Google ignorieren Gemini 3.6 und neuere Modelle eigene Werte. Die Tabelle gilt daher vor allem für lokale KI-Modelle in Ollama, LM Studio oder llama.cpp und für APIs, die die Parameter noch akzeptieren.",
          ],
          tableFormat: true,
          columns: ['Parameter', 'Bereich', 'Wirkung', 'Empfohlen für'],
          rows: [
            { Parameter: 'Temperatur', Bereich: '0,0 – 2,0', Wirkung: 'Schärft (niedrig) oder verflacht (hoch) die Wahrscheinlichkeitsverteilung', 'Empfohlen für': '0 für Code/Fakten; 0,7 für Texte; 1,0 für kreative Aufgaben' },
            { Parameter: 'Top-p (Nucleus)', Bereich: '0,0 – 1,0', Wirkung: 'Beschränkt Sampling auf Tokens, deren kumulierte Wahrscheinlichkeit p erreicht', 'Empfohlen für': '0,9–0,95 für die meisten Aufgaben; 0,5 für stark eingeschränkte Ausgaben' },
            { Parameter: 'Top-k', Bereich: '1 – Vokabular-Größe', Wirkung: 'Beschränkt Sampling auf die k wahrscheinlichsten nächsten Tokens', 'Empfohlen für': 'Selten verwendet; Top-p ist generell bevorzugt' },
            { Parameter: 'Max Tokens', Bereich: '1 – Kontextlimit', Wirkung: 'Harter Stopp für die Ausgabelänge', 'Empfohlen für': 'Auf 2× die erwartete Ausgabelänge setzen, um Abschneiden zu vermeiden' },
            { Parameter: 'Frequency Penalty', Bereich: '-2,0 – 2,0', Wirkung: 'Reduziert Wiederholung bereits erzeugter Tokens', 'Empfohlen für': '0,1–0,3 für lange Dokumente; 0 für Code' },
          ],
        },
        contextWindowSection: {
          title: '[Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window): Was das Modell sehen kann',
          content: [
            '**Das [Kontextfenster](/de/prompt-engineering/prompt-engineering-glossary#context-window) ist die maximale Anzahl von Tokens, die das Modell in einem einzelnen Inferenzaufruf verarbeiten kann — kombiniert aus System-Prompt, Gesprächsverlauf, Dokumenten und der aktuellen Nutzernachricht.** Nichts bleibt zwischen Sitzungen erhalten; das Modell startet jedes Mal neu.',
            'Die Größe des Kontextfensters variiert je nach Modell erheblich und beeinflusst direkt, welche Anwendungsfälle praktikabel sind:',
            "Die Wortzahlen für GPT-6.3 Astra, Gemini 4 Carbon und Llama sind Schätzungen mit etwa 0,75 englischen Wörtern pro Token (der Claude-Wert stammt von Anthropic), die Seitenzahlen sind grobe Richtwerte. Die Werte oben sind Modell-Maxima. Lokale KI lädt oft weniger: Ollama nutzt standardmäßig 4k Tokens unter 24 GiB VRAM, 32k bei 24 bis 48 GiB und 256k ab 48 GiB. Erhöhen Sie die Einstellung, bevor Sie lange Dokumente senden.",
          ],
          tableFormat: true,
          columns: ['Modell', 'Kontextfenster', 'Ungefähres Wortäquivalent', 'Praktisches Dokumentenlimit'],
          rows: [
            { Modell: 'GPT-6.3 Astra (OpenAI)', Kontextfenster: '1.050.000 Tokens', 'Ungefähres Wortäquivalent': '~790.000 Wörter', 'Praktisches Dokumentenlimit': '~1.600-seitiges PDF' },
            { Modell: 'Claude Opus 5.5 (Anthropic)', Kontextfenster: '1.000.000 Tokens', 'Ungefähres Wortäquivalent': '~555.000 Wörter', 'Praktisches Dokumentenlimit': '~1.150-seitiges PDF' },
            { Modell: 'Gemini 4 Carbon (Google DeepMind)', Kontextfenster: '1.048.576 Tokens', 'Ungefähres Wortäquivalent': '~786.000 Wörter', 'Praktisches Dokumentenlimit': '~1.630-seitiges PDF' },
            { Modell: 'Llama 3.1 8B (Meta, via Ollama)', Kontextfenster: '128.000 Tokens', 'Ungefähres Wortäquivalent': '~96.000 Wörter', 'Praktisches Dokumentenlimit': '~200-seitiges PDF' },
          ],
        },
        implications: {
          title: 'Was das für Prompt Engineering bedeutet',
          content: [
            '**Das Verständnis der LLM-Architektur verbessert die Prompt-Qualität direkt — Token-Position, Temperatur, Kontextfenster-Nutzung und Ausgabelänge haben messbare Auswirkungen auf die Ausgabezuverlässigkeit.**',
          ],
          items: [
            "**Kritische Anweisungen zuerst.** Der System-Prompt wird vor jeder Nutzernachricht verarbeitet. Anweisungen in der Mitte langer Prompts werden wegen des „Lost in the Middle“-Effekts leichter übersehen. Vorgaben und Rollendefinitionen gehören in den System-Prompt.",
            '**Temperatur ist kein An-/Ausschalter.** Wenn das Modell die Einstellung annimmt: Temperatur 0 für Code-Generierung und sachliche Aufgaben. 0,5–0,7 für Content-Generierung. Über 1,0 erhöht die Vielfalt, steigert aber das Halluzinationsrisiko erheblich.',
            '**Token-Anzahl beeinflusst Kosten und Latenz linear.** API-Preisgestaltung erfolgt pro Token (Eingabe und Ausgabe). Ein 10.000-Token-System-Prompt mit 100 täglichen Nutzern kostet allein durch Eingaben 1.000.000 Tokens/Tag — Anweisungen kompromisslos komprimieren.',
            '**Modelle "wissen" nicht, dass sie falsch liegen.** Halluzination ist eine strukturelle Eigenschaft der Token-Vorhersage — das Modell gibt aus, was statistisch wahrscheinlich ist, nicht was verifiziert ist. Bei kritischen Anwendungen immer sachliche Behauptungen validieren.',
            '**Kontextfenster ≠ Aufmerksamkeitsqualität.** Ein 1.000.000-Token-Kontextfenster bedeutet nicht, dass das Modell alle 1.000.000 Tokens gleich stark beachtet. Erwägen Sie bei sehr langen Dokumenten, sie aufzuteilen und nur die relevanten Teile abzurufen (RAG), statt alles zu senden.',
          ],
        },
        misconceptions: {
          title: 'Häufige LLM-Missverständnisse',
          content: ['**Diese Missverständnisse über LLMs sind weit verbreitet und führen häufig zu schlecht konzipierten Prompts:**'],
          tableFormat: true,
          columns: ['Missverständnis', 'Was tatsächlich passiert', 'Bedeutung für Prompt Engineering'],
          rows: [
            { Missverständnis: '"Das Modell liest und versteht mein Dokument"', 'Was tatsächlich passiert': 'Das Modell verarbeitet Token-Sequenzen und sagt Fortsetzungen voraus — kein Leseverständnis', 'Bedeutung für Prompt Engineering': 'Explizit angeben, was extrahiert werden soll; nicht davon ausgehen, dass das Modell das Ziel ableitet' },
            { Missverständnis: '"Das Modell erinnert sich an unser letztes Gespräch"', 'Was tatsächlich passiert': 'Jeder API-Aufruf ist zustandslos; der Verlauf muss explizit im Kontextfenster eingeschlossen werden', 'Bedeutung für Prompt Engineering': 'Relevanten früheren Kontext im System-Prompt oder Gesprächsverlauf einbeziehen' },
            { Missverständnis: '"Das Modell kennt das aktuelle Datum"', 'Was tatsächlich passiert': 'Das Modell hat einen Trainings-Cutoff und weiß nicht, welcher Tag heute ist, wenn es nicht mitgeteilt wird', 'Bedeutung für Prompt Engineering': 'Aktuelles Datum im System-Prompt für datumssensitive Aufgaben einfügen' },
            { Missverständnis: '"Höhere Temperatur = klügere Ausgabe"', 'Was tatsächlich passiert': 'Temperatur steuert Sampling-Zufälligkeit, nicht Leistungsfähigkeit oder Genauigkeit', 'Bedeutung für Prompt Engineering': 'Niedrige Temperatur (0,0–0,3) für analytische Aufgaben; höhere für kreative Variationen' },
            { Missverständnis: '"Das Modell kann Zeichen zuverlässig zählen"', 'Was tatsächlich passiert': 'Token-Grenzen sind Subwort-Einheiten; präzises Zeichen- oder Wortzählen ist keine native Fähigkeit', 'Bedeutung für Prompt Engineering': 'Nicht auf das Modell für präzises Wortzählen verlassen; Nachbearbeitung oder Code verwenden' },
          ],
        },
        promptquorumBridge: {
          title: 'Temperature-Effekte über Modelle hinweg in PromptQuorum testen',
          content: [
            '**Die Temperatur wirkt sich bei jedem Modell anders aus, deshalb sollten Sie sie pro Modell und pro Aufgabe abstimmen.** Wie stark sich die Ausgabe zwischen niedrigen und hohen Temperaturwerten unterscheidet und wie lang die Ausgaben werden, kann zwischen Modellen und Modellgenerationen variieren. Probieren Sie Ihre eigenen Prompts mit einigen Temperaturwerten aus, bevor Sie einen Standardwert festlegen.',
            "Mit dem Multi-Modell-Dispatch von PromptQuorum führen Sie einen Prompt gleichzeitig auf mehreren Modellen aus und vergleichen die Ausgaben nebeneinander. Die Temperatur wirkt nur bei Modellen, die die Einstellung noch annehmen.",
          ],
        },
        globalContext: {
          title: 'LLM-Architekturunterschiede nach Region',
          content: [
            '**LLM-Familien unterscheiden sich bei Trainingsdaten und Tokenisierung, und die Regeln für ihren Einsatz unterscheiden sich je nach Markt.** Das Verstehen dieser Unterschiede ist entscheidend für Teams, die Modelle global einsetzen.',
            "**Qwen veröffentlicht Modelle mit offenen Gewichten wie Qwen4-35B-A3B**, dessen Modellkarte einen nativen Kontext von 1.048.576 Tokens und eine Hybridarchitektur aus Linear- und Sparse-Attention nennt. Tokenizer unterscheiden sich je nach Modellfamilie, derselbe chinesische, japanische oder koreanische Text kann also unterschiedlich viele Tokens ergeben. Zählen Sie mit dem Tokenizer des Modells, das Sie tatsächlich nutzen.",
            "**Mistral AI mit Sitz in Frankreich bietet Mistral Small 4 und Mistral Large 4 an.** Die Dokumentation beschreibt Large 4 als Mixture-of-Experts-Modell mit offenen Gewichten, 1 Mio. Tokens Kontext und mehr als 160 Sprachen. Mistral erklärt, seine Trainingsdatensätze nicht offenzulegen. Prüfen Sie DSGVO- und EU-KI-Verordnungs-Konformität deshalb für Ihren eigenen Einsatz, statt sie aus dem Firmensitz abzuleiten.",
            "**DeepSeek veröffentlicht DeepSeek-V4 mit offenen Gewichten.** Laut Modellkarte ist V4-Pro ein Mixture-of-Experts-Modell mit 1,6 Billionen Parametern insgesamt und 49 Mrd. aktivierten, V4-Flash hat 284 Mrd. insgesamt und 13 Mrd. aktivierte, dazu 1 Mio. Tokens Kontext und hybride Attention. Ein neueres V4.1-Flash ist ebenfalls veröffentlicht.",
          ],
        },
        relatedReading: {
          title: 'Weiterführende Lektüre',
          items: [
            '[Grundlagen: Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — wie man das Wissen über LLM-Architektur auf systematisches Prompt-Design anwendet',
            '[Grundlagen: Kontextfenster erklärt — Warum KI vergisst](/de/prompt-engineering/context-windows-explained-why-ai-forgets) — Tiefgang zu Kontextfensterlimits und Retrieval-Strategien',
            '[Grundlagen: Tokens, Kosten & Limits: Die Ökonomie des KI-Promptings](/de/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — Token-Preisgestaltung, Rate Limits und Kostenoptimierung über GPT-6.3 Astra, Claude und Gemini',
            '[Grundlagen: KI-Halluzinationen erklärt — Warum LLMs Dinge erfinden](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — wie Token-Vorhersage und fehlende Faktenabrufung zu Konfidenzfehlern führen',
          ],
        },
        howToStart: {
          title: 'Wie man versteht, wie LLMs funktionieren',
          numberedItems: [
            '**Beginnen Sie mit Tokens: Verstehen Sie, dass LLMs keine Buchstaben oder Wörter sehen, sondern Tokens (Subwort-Einheiten), im Englischen meist 1–2 Tokens pro Wort.** Nutzen Sie einen Online-Tokenizer (zum Beispiel von OpenAI), um Tokens in einem Beispieltext zu zählen. Sehen Sie, wie „ChatGPT" zu „Chat" + „GPT" wird, und wie sich das auf Preise und Kontextfenster auswirkt.',
            '**Lernen Sie die drei Kernschichten der Transformer-Architektur: Embeddings, Attention und Output-Projektion.** Sie müssen sie nicht implementieren, aber konzeptionell verstehen: Embeddings wandeln Tokens in Vektoren um, Attention vergleicht alle Token-Paare, um Beziehungen zu verstehen, die Output-Projektion bildet wieder auf das Vokabular ab. Das erklärt, warum LLMs Kontext verstehen und warum sie halluzinieren.',
            '**Verstehen Sie, warum LLMs halluzinieren: Sie sagen „wahrscheinlich nächste Tokens" basierend auf Mustern der Trainingsdaten voraus, nicht „korrekte Fakten".** Wenn die Trainingsdaten zu einem Thema widersprüchlich oder spärlich sind, liegt die beste Schätzung des Modells manchmal falsch. Das ist eine fundamentale Eigenschaft, kein behebbarer Fehler. Setzen Sie die Temperature (T) niedrig für faktische Aufgaben, hoch für kreative.',
            "**Experimentieren Sie mit Temperature und Top-p, um zu sehen, wie sie den Output verändern.** Erzeugen Sie Text bei T=0,0 (deterministisch), T=0,7 (variiert, aber kohärent) und T=1,5 (zufällig). Höheres T bedeutet mehr Variation. Top-p (Nucleus Sampling) filtert unwahrscheinliche Tokens heraus und reduziert Unsinn. Nutzen Sie dafür ein lokales KI-Modell, denn viele Cloud-Modelle lehnen diese Einstellungen ab oder ignorieren sie.",
            '**Verstehen Sie Kontextfenster: Das Modell „sieht" nur ein festes Fenster der jüngsten Tokens.** Das 1,05M-Token-Fenster von GPT-6.3 Astra entspricht ~790.000 Wörtern. Ältere Informationen werden „vergessen", weil sie außerhalb des Fensters liegen. Das erklärt, warum LLMs sich manchmal in einem langen Gespräch selbst widersprechen.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Verstehen LLMs Text so wie Menschen?',
              a: 'Nein. LLMs verstehen Text nicht im menschlichen Sinne. Sie sagen das statistisch wahrscheinlichste nächste Token auf Basis der vorherigen Tokens voraus, basierend auf während des Trainings gelernten Mustern. Es gibt kein Verstehen, keine Absicht, kein Bewusstsein — nur gewichtete Wahrscheinlichkeitsverteilungen über ein Vokabular von etwa 100.000–200.000 Tokens.',
            },
            {
              q: 'Was ist ein Token in einem LLM?',
              a: 'Ein Token ist die kleinste Einheit, die ein LLM verarbeitet — etwa 0,75 Wörter auf Englisch; in anderen Sprachen gelten andere Verhältnisse. Wörter, Subwörter, Satzzeichen und Leerzeichen werden alle zu Tokens. Die veröffentlichten tiktoken-Tokenizer von OpenAI verwenden BPE (Byte Pair Encoding), um Text in Tokens aufzuteilen. Ein 1.000-Wort-Dokument ergibt auf Englisch etwa 1.300 Tokens.',
            },
            {
              q: 'Was bewirkt die Temperatur in einem LLM?',
              a: "Die Temperatur steuert, wie zufällig das Modell aus seiner Wahrscheinlichkeitsverteilung sampelt. Temperatur 0 wählt stets den Token mit der höchsten Wahrscheinlichkeit (deterministisch). Temperatur 1,0 sampelt proportional aus der Verteilung. Über 1,5 wird die Verteilung abgeflacht und das Halluzinationsrisiko steigt. Die meisten Produktionsanwendungen funktionieren am besten zwischen 0,1 und 0,7. Viele Cloud-Spitzenmodelle, darunter Claude Opus 5.5 und GPT-6.3 Astra, nehmen keine eigene Temperatur mehr an; lokale KI-Laufzeiten schon.",
            },
            {
              q: 'Warum ist die Position von Informationen in einem Prompt wichtig?',
              a: "Modelle nutzen Informationen am Anfang und Ende eines langen Kontexts meist besser als solche in der Mitte – der von Liu et al. (2023) beschriebene „Lost in the Middle“-Effekt. Setzen Sie bei langen Prompts die wichtigste Anweisung an den Anfang und wiederholen Sie zentrale Vorgaben am Ende.",
            },
            {
              q: 'Was ist RLHF und wie beeinflusst es Modellausgaben?',
              a: 'Reinforcement Learning from Human Feedback (RLHF) ist ein Post-Training-Schritt, bei dem menschliche Bewerter Modellausgaben beurteilen und ein Belohnungsmodell auf diesen Bewertungen trainiert wird. Das Basis-LLM wird dann fine-getuned, den Reward zu maximieren. RLHF formt Ablehnungen, Ton, Hilfsbereitschaft und Sicherheitsverhalten — deshalb verhalten sich Modelle verschiedener Labore unterschiedlich auf denselben Prompt, selbst bei ähnlichen Benchmark-Ergebnissen.',
            },
            {
              q: 'Was ist der Unterschied zwischen einem Kontextfenster und Gedächtnis?',
              a: 'Das Kontextfenster umfasst den gesamten Text, den das Modell während eines Inferenzaufrufs sehen kann — System-Prompt, Verlauf und aktuelle Nachricht. Es ist kein persistentes Gedächtnis: Wenn das Gespräch endet, behält das Modell nichts. GPT-6.3 Astra: 1.050.000 Tokens. Claude Opus 5.5: 1.000.000 Tokens. Gemini 4 Carbon: 1.048.576 Tokens.',
            },
            {
              q: 'Was ist der "Lost in the Middle"-Effekt und wie vermeide ich ihn?',
              a: "Der „Lost in the Middle“-Effekt, beschrieben von Liu et al. (2023), ist ein Leistungsabfall, wenn die relevante Information in der Mitte eines langen Kontexts statt am Anfang oder Ende steht. So verringern Sie ihn: kritische Anweisungen in den System-Prompt, das Wichtigste nach vorn und die zentrale Vorgabe am Ende wiederholen. Bei sehr großen Dokumentmengen ist Retrieval-Augmented Generation (RAG) oft besser, als alles mitzusenden.",
            },
            {
              q: 'Wie unterscheidet sich RLHF von Constitutional AI?',
              a: 'RLHF ist eine Post-Training-Technik, bei der menschliche Bewerter Modellausgaben beurteilen, ein Belohnungsmodell trainiert wird und das LLM fine-getuned wird, den Reward zu maximieren. Bei Constitutional AI, 2022 von Anthropic beschrieben, prüft und überarbeitet das Modell seine Antworten anhand schriftlicher Prinzipien und lernt dann aus KI-Präferenzurteilen. Dafür sind für Harmlosigkeit deutlich weniger menschliche Bewertungen nötig.',
            },
            {
              q: 'Was ist der Unterschied zwischen GPT-6.3 Astra, Claude und Gemini in der Architektur?',
              a: 'Alle drei sind transformerbasierte LLMs, unterscheiden sich aber in Skalierung und Post-Training. GPT-6.3 Astra (OpenAI): 1.050.000 Tokens. Claude Opus 5.5 (Anthropic): 1.000.000 Tokens, laut Anthropic prägt eine schriftliche „Verfassung" sein Training. Gemini 4 Carbon (Google DeepMind): 1.048.576 Tokens. Die Kontextfenster liegen in der Spitzenklasse inzwischen auf ähnlichem Niveau – entscheidend sind daher Post-Training, Kosten, Latenz und Eignung für die jeweilige Aufgabe.',
            },
            {
              q: 'Wie viele Tokens hat ein Text von 1.000 Wörtern?',
              a: 'Auf Englisch entsprechen 1.000 Wörter ungefähr 1.300–1.350 Tokens. Etwa 1 Token = 0,75 Wörter. Für andere Sprachen, darunter Chinesisch und Japanisch, gelten andere Verhältnisse, zählen Sie daher mit dem Tokenizer Ihres Modells. Die Token-Anzahl beeinflusst direkt API-Kosten und Kontextfenster-Verbrauch. Die Tokenizer unterscheiden sich je nach Anbieter: Anthropic gibt an, dass 1 Mio. Tokens mit dem aktuellen Tokenizer etwa 555.000 Wörtern entsprechen – das sind rund 1.800 Tokens pro 1.000 Wörter.',
            },
            {
              q: 'Was ist der Unterschied zwischen Temperatur und Top-p?',
              a: "Die Temperatur schärft oder verflacht die gesamte Wahrscheinlichkeitsverteilung — Temperatur 0 = deterministisch, Temperatur 1,0 = Standard, Temperatur 2,0 = sehr zufällig. Top-p (Nucleus Sampling) beschränkt das Sampling auf die kleinste Menge von Tokens, deren kumulierte Wahrscheinlichkeit p erreicht. Für die meisten Aufgaben empfiehlt sich die Anpassung von Top-p (0,8–0,95) statt der Temperatur; die Temperatur eignet sich am besten zur Steuerung von Kreativität. Viele Cloud-Spitzenmodelle, darunter Claude Opus 5.5 und GPT-6.3 Astra, nehmen keine eigene Temperatur mehr an; lokale KI-Laufzeiten schon.",
            },
            { q: "Was bedeutet ein Kontextfenster von 100 Millionen Tokens?", a: "Ein Modell könnte 100 Millionen Tokens in einer einzigen Anfrage lesen. Magic kündigte im August 2024 mit LTM-2-mini ein Forschungsmodell mit diesem Fenster an und beziffert es auf rund 10 Millionen Zeilen Code oder etwa 750 Romane. GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon bieten etwa 1 Mio. Tokens, also rund 100-mal weniger. Die Größe sagt, wie viel hineinpasst, nicht wie zuverlässig das Modell jeden Teil nutzt." },
            { q: "Wie beeinflussen Tokens Qualität und Länge von LLM-Antworten?", a: "Eingabe und Antwort teilen sich das Kontextfenster, und jedes Modell begrenzt zusätzlich die Ausgabe: 128.000 Tokens bei GPT-6.3 Astra und Claude Opus 5.5. Ein niedriges Max-Tokens-Limit kann eine Antwort mitten im Satz abschneiden. Lange Eingaben kosten mehr und antworten langsamer, und die Genauigkeit kann sinken, je voller das Fenster ist. Senden Sie das Relevante statt alles." },
            { q: "Sind Tokens Vektoren?", a: "Nicht an sich. Ein Token ist ein Textstück, dem der Tokenizer eine ganzzahlige ID zuordnet. Im Modell wird zu jeder ID ein Embedding nachgeschlagen, also ein Zahlenvektor, mit dem die Transformer-Schichten arbeiten. Tokens werden also durch Vektoren dargestellt." },
          ],
        },
        sources: {
          title: 'Quellen und weiterführende Literatur',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — das originale Transformer-Paper, das den Self-Attention-Mechanismus einführte, der allen modernen LLMs zugrunde liegt',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — Studie, die zeigt, dass die Leistung davon abhängt, wo die relevante Information in einem langen Kontext steht',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — das InstructGPT-Paper, das RLHF für GPT-3 einführte, die Grundlage für ChatGPT und moderne ausgerichtete LLMs',
            '[OpenAI. Tokenizer-Dokumentation](https://platform.openai.com/docs/guides/tokens) — interaktiver Leitfaden zur Token-Zählung und wie der Tokenizer Text für GPT-Modelle kodiert',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — Metas Paper zur Llama-3-Architektur, zum Pretraining-Korpus von rund 15 Billionen Tokens und zur Instruction-Tuning-Pipeline',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — Anthropics Forschung zur Verwendung einer "Verfassung" zur Steuerung des Modellverhaltens als Alternative zu reinem RLHF',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — technischer Tiefen-Einblick in BPE, WordPiece, SentencePiece und andere Tokenisierungsalgorithmen moderner LLMs',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — Architektur- und Leistungsanalyse eines Frontier-Modells mit 1-Mio.-Token-Kontextfenster',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — Open-Source-Modell-Trainingsdokumentation und Analyse architektonischer Entscheidungen bei der LLM-Entwicklung',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — Forschung zu Alternativen zur reinen Transformer-Attention für effiziente Long-Context-Verarbeitung',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — Ankündigung des Entwicklers zum 100M-Token-Forschungsmodell",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — aktuelle Kontext- und Ausgabelimits von Claude",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — Kontext- und Ausgabelimits von GPT-6.3 Astra",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Kontext- und Ausgabelimits von Gemini 4 Carbon",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — Standard-Kontextlängen für lokale KI",
          ],
        },
      },
    },
    es: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-es.webp',
      title: 'Cómo funcionan realmente los LLMs: tokens, attention e inferencia',
      intro: 'Los grandes modelos de lenguaje predicen el siguiente token usando distribuciones de probabilidad — no comprensión. Aprende tokenización, attention, RLHF, parámetros de inferencia y por qué esto importa para el prompt engineering.',
      leadAnswerBlock: '**Un LLM divide tu texto en tokens, los relaciona mediante la atención del transformer y predice el siguiente token a partir de una distribución de probabilidad, paso a paso. Por sí solo no consulta hechos, por lo que puede sonar seguro y aun así equivocarse.**',
      publishDate: '2026-03-30',
      seoTitle: "Cómo funcionan los LLMs: tokens, attention e inferencia",
      metaDescription: "Cómo funcionan los LLMs: tokens, attention, ventana de contexto, entrenamiento e inferencia, y por qué muchos modelos en la nube ya no aceptan temperatura.",
      dateModified: '2026-12-18',
      readTime: '12 min de lectura',
      educationalLevel: 'Beginner',
      primaryTerm: 'Modelo de lenguaje grande (LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Conceptos erróneos comunes sobre los LLMs',
        description: 'Cinco conceptos erróneos extendidos sobre cómo funcionan los grandes modelos de lenguaje y qué pueden hacer, con aclaraciones sobre el comportamiento real.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'El modelo lee y comprende mi documento', description: 'El modelo procesa secuencias de tokens y predice continuaciones — no hay comprensión lectora. Especifica explícitamente qué quieres extraer; no asumas que el modelo infiere tu objetivo.' },
          { '@type': 'ListItem', position: 2, name: 'El modelo recuerda nuestra última conversación', description: 'Cada llamada a la API no tiene estado; el historial debe incluirse explícitamente en el context window. Incluye el contexto previo relevante en el system prompt o el historial de conversación.' },
          { '@type': 'ListItem', position: 3, name: 'El modelo sabe la fecha actual', description: 'El modelo tiene un corte de entrenamiento y no sabe qué día es a menos que se le diga. Inyecta la fecha actual en el system prompt para cualquier tarea sensible a la fecha.' },
          { '@type': 'ListItem', position: 4, name: 'Mayor temperatura = output más inteligente', description: 'La temperatura controla la aleatoriedad del muestreo, no la capacidad ni la precisión. Usa temperatura baja (0.0–0.3) para tareas analíticas; mayor para variación creativa.' },
          { '@type': 'ListItem', position: 5, name: 'El modelo puede contar caracteres de forma fiable', description: 'Los límites de token son unidades de subpalabra; contar caracteres o palabras con precisión no es una habilidad nativa. No confíes en el modelo para contar palabras con precisión; usa postprocesamiento o código.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/es/prompt-engineering/how-llms-actually-work',
        inLanguage: 'es',
        headline: 'Cómo funcionan realmente los LLMs: tokens, attention e inferencia',
        description: 'Los grandes modelos de lenguaje predicen el siguiente token mediante distribuciones de probabilidad — no comprensión. Aprende tokenización, transformer attention, RLHF y parámetros de inferencia.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['grandes modelos de lenguaje', 'arquitectura LLM', 'transformer', 'tokenización', 'mecanismo de attention', 'RLHF', 'temperatura', 'context window', 'prompt engineering', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenización' },
        ],
        author: authorPerson(),
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'El deck cubre: cómo la tokenización convierte texto en IDs de token, cómo funciona el transformer attention, el efecto "lost in the middle", diferencias entre RLHF y pretraining, y tabla de referencia de parámetros de inferencia (temperatura 0.0–2.0, top-p, max tokens). Descarga el PDF como tarjeta de referencia de arquitectura LLM.',
      sections: {
        definition: {
          title: 'Qué es realmente un LLM',
          snippets: [
            { type: 'in-one-sentence', text: 'Un modelo de lenguaje grande es un sistema estadístico que predice el siguiente token a partir de patrones aprendidos en el entrenamiento: no tiene una base de datos de hechos que consultar ni memoria de conversaciones anteriores.' },
            { type: 'in-plain-terms', text: 'No es un buscador con mejores modales. Se parece más a un autocompletado extraordinariamente leído: produce las palabras que suelen venir después. Por eso brilla en terreno conocido y se equivoca con total seguridad justo al pasar ese límite.' },
          ],
          content: [
            '**Un LLM (large language model) es una red neuronal basada en transformer entrenada para predecir el token más probable dado una secuencia de tokens de entrada — no es una base de datos, un motor de búsqueda ni un sistema de razonamiento.** El modelo aprende relaciones estadísticas entre tokens procesando cientos de miles de millones de palabras de páginas web, libros, código y otros textos durante el entrenamiento.',
            'Cuando escribes un prompt, el modelo convierte tu texto en una secuencia de IDs de token numéricos, los pasa por docenas de capas de transformer y produce una distribución de probabilidad sobre todo su vocabulario (típicamente 100.000–200.000 tokens). Toma muestras de un token de esa distribución, lo añade a la secuencia y repite hasta generar un token de parada o alcanzar el límite de output.',
            'Esta arquitectura explica varios comportamientos que confunden a los usuarios: por qué los LLMs "[alucinan](/es/prompt-engineering/prompt-engineering-glossary#hallucination)" hechos plausibles pero falsos (predicen texto probable, no verdad verificada), por qué pueden fallar en aritmética (patrones de tokens, no cálculo real), y por qué reformular un prompt cambia el output (diferentes secuencias de tokens desencadenan diferentes distribuciones de probabilidad).',
          ],
          tableFormat: true,
          columns: ['Propiedad', 'LLM', 'Software tradicional'],
          rows: [
            { Propiedad: 'Cómo funciona', LLM: 'Predice el siguiente token mediante distribuciones de probabilidad aprendidas', 'Software tradicional': 'Ejecuta instrucciones deterministas' },
            { Propiedad: 'Determinismo del output', LLM: 'Probabilístico — el mismo input puede producir outputs diferentes', 'Software tradicional': 'Determinista — el mismo input siempre produce el mismo output' },
            { Propiedad: 'Fuente de conocimiento', LLM: 'Patrones codificados en los pesos del modelo durante el entrenamiento', 'Software tradicional': 'Lee de bases de datos o archivos en tiempo de ejecución' },
            { Propiedad: 'Tipo de error', LLM: 'Confiado pero equivocado (alucinación)', 'Software tradicional': 'Se bloquea o devuelve código de error' },
            { Propiedad: 'Mecanismo de actualización', LLM: 'Requiere reentrenamiento o fine-tuning', 'Software tradicional': 'Cambio de código o actualización de base de datos' },
          ],
        },
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            '**Los LLMs predicen tokens, no respuestas.** Generan secuencias de texto estadísticamente probables — no hechos recuperados, deducciones lógicas ni información verificada.',
            '**1 token ≈ 0.75 palabras en inglés.** Un documento de 1.000 palabras usa ~1.300 tokens. En otros idiomas la proporción es distinta.',
            "**La [temperatura](/es/prompt-engineering/prompt-engineering-glossary#temperature) regula creatividad frente a determinismo.** Temperatura 0 = casi determinista. Temperatura 1,0 = muestreo proporcional. Por encima de 1,5 = alto riesgo de alucinación. Muchos modelos en la nube ya no la aceptan.",
            '**Los [context windows](/es/prompt-engineering/prompt-engineering-glossary#context-window) no son memoria.** GPT-6.3 Astra: 1.05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. Nada persiste entre sesiones.',
            "**La posición importa.** Los modelos suelen aprovechar mejor la información del principio y del final de un contexto largo que la del medio. Coloca las instrucciones críticas al principio y al final.",
            '**[RLHF](/es/prompt-engineering/prompt-engineering-glossary#rlhf) da forma al comportamiento, no a la capacidad.** Los rechazos, el tono y la utilidad vienen del fine-tuning post-entrenamiento — no de la arquitectura base.',
          ],
        },
        tokenization: {
          title: '[Tokenización](/es/prompt-engineering/prompt-engineering-glossary#tokenization): Cómo el texto se convierte en números',
          content: [
            "**Antes de que un LLM pueda procesar texto, debe convertirlo en una secuencia de identificadores de token enteros, un proceso llamado [tokenización](/es/prompt-engineering/prompt-engineering-glossary#tokenization).** Los tokenizadores tiktoken publicados por OpenAI usan Byte Pair Encoding (BPE), que divide el texto en fragmentos de palabra frecuentes. Otros proveedores usan sus propios esquemas, así que un mismo texto puede dar recuentos distintos.",
            "La tokenización depende del idioma. El texto en inglés promedia aproximadamente 1 token por 0.75 palabras. Otros idiomas, como el chino y el japonés, siguen proporciones distintas y pueden necesitar más tokens para el mismo contenido, lo que afecta al coste de la API y al uso del context window, así que cuenta con el tokenizador de tu modelo. Los ejemplos siguientes se contaron con la codificación o200k_base de OpenAI. La anterior, cl100k_base, divide \"ChatGPT\" en tres tokens y \"你好世界\" en cinco. Toma estas proporciones como reglas aproximadas: varían mucho según el tokenizador.",
          ],
          tableFormat: true,
          columns: ['Texto de entrada', 'Tokens', 'Número de tokens'],
          rows: [
            { 'Texto de entrada': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Número de tokens': '4' },
            { 'Texto de entrada': '"Tokenization"', Tokens: '"Token", "ization"', 'Número de tokens': '2' },
            { 'Texto de entrada': '"ChatGPT"', Tokens: '"Chat", "GPT"', 'Número de tokens': '2' },
            { 'Texto de entrada': '"你好世界" (Hola mundo, chino)', Tokens: '"你好", "世界"', 'Número de tokens': '2' },
          ],
        },
        attention: {
          title: 'Cómo funciona el transformer attention',
          content: [
            '**La arquitectura transformer usa un mecanismo llamado self-attention para determinar cuánto debe "prestar atención" cada token a todos los demás tokens de la secuencia al calcular su representación.** Para cada token, el modelo calcula tres vectores — Query (Q), Key (K) y Value (V) — y calcula puntuaciones de attention como productos escalares entre Q y K, escalados y normalizados con softmax.',
            'El multi-head attention ejecuta este proceso en paralelo en múltiples "cabezas" — Llama 3.1 8B usa 32 cabezas de attention por capa, y los modelos frontier cerrados no publican su número de cabezas —, cada una aprendiendo diferentes patrones de relación. Algunas cabezas se especializan en relaciones sintácticas (sujeto-verbo), otras en similitud semántica, otras en correferencia (relacionar pronombres con sustantivos).',
            "Una consecuencia práctica clave es el efecto «lost in the middle». Liu et al. (2023) observaron que el rendimiento baja cuando la información relevante está en medio de un contexto largo y no al principio o al final. Como regla orientativa en prompts largos, pon las instrucciones críticas en el system prompt y repite la restricción más importante al final de tu mensaje.",
          ],
        },
        training: {
          title: 'Cómo se entrenan los LLMs: pretraining y RLHF',
          content: [
            '**El entrenamiento de LLMs ocurre en dos fases distintas: pretraining (aprender patrones de lenguaje de texto bruto) y alineación post-entrenamiento (dar forma al comportamiento con retroalimentación humana).** Estas fases producen capacidades diferentes y explican por qué los modelos de distintos laboratorios se comportan de forma diferente incluso con puntuaciones de benchmark similares.',
            'Durante el pretraining, el modelo procesa un corpus masivo — Meta publicó una cifra de aproximadamente 15 billones de tokens para la familia Llama 3. OpenAI, Anthropic y Google DeepMind no divulgan el tamaño del corpus de sus modelos frontier cerrados, así que cualquier cifra citada para GPT-6.3 Astra, Claude Opus 5.5 o Gemini 4 Carbon es una estimación, no un dato publicado. El objetivo es simple: predecir el siguiente token. No se almacena conocimiento explícito; toda la información se codifica en los pesos del modelo como patrones estadísticos.',
            'La alineación post-entrenamiento — típicamente Reinforcement Learning from Human Feedback (RLHF) o sus variantes (RLAIF, DPO) — da forma al modelo como un asistente útil. Los evaluadores humanos puntúan los outputs en cuanto a utilidad, inocuidad y honestidad. Se entrena un modelo de recompensa en esas puntuaciones y el LLM base se ajusta para maximizar la recompensa. RLHF determina el comportamiento de rechazo, el tono y las salvaguardas de seguridad — no la arquitectura base.',
          ],
          items: [
            "**Preentrenamiento:** predicción no supervisada del siguiente token sobre datos a escala de la web. Codifica patrones del lenguaje, conocimiento del mundo y atajos de razonamiento en los pesos. Los modelos de pesos abiertos van desde unos 1.000 millones hasta más de un billón de parámetros; los de mixture-of-experts anuncian un total muy superior a lo que se activa por token, así que compara los parámetros activos al estimar coste y hardware.",
            '**Supervised Fine-Tuning (SFT):** El modelo se entrena en pares instrucción-respuesta curados para comportarse como un asistente en lugar de un predictor de texto puro.',
            "**RLHF / DPO:** las preferencias humanas orientan el modelo hacia respuestas útiles, inofensivas y honestas. DPO (Direct Preference Optimization) es una alternativa que requiere menos cómputo y se usó en los modelos Llama 3.",
            '**Constitutional AI (Anthropic):** Anthropic entrena a Claude con un conjunto de principios escritos (una "constitución"). En su investigación de 2022, la retroalimentación de IA guiada por esos principios redujo la dependencia de etiquetas humanas.',
          ],
        },
        inference: {
          title: 'Cómo funciona la inferencia: muestreo y decodificación',
          content: [
            '**Durante la inferencia, el modelo genera el output token a token — calculando una distribución de probabilidad sobre todo el vocabulario y tomando muestras de ella según los parámetros de decodificación que controlas.** Los tres parámetros más importantes son [temperatura](/es/prompt-engineering/prompt-engineering-glossary#temperature), [top-p](/es/prompt-engineering/prompt-engineering-glossary#top-p) (nucleus sampling) y max tokens.',
            "La inferencia tiene dos fases. En el prefill el modelo procesa todo tu prompt de una vez; en la decodificación genera la respuesta token a token. Una caché KV guarda los vectores key y value ya calculados para no recalcularlos con cada token nuevo. Acelera la generación, pero ocupa memoria que crece con la longitud del contexto: por eso los contextos largos piden más VRAM en IA local.",
            "**Muchos modelos punteros en la nube ya no aceptan estos ajustes.** Claude Opus 5.5 devuelve un error si cambias temperature, top-p o top-k. OpenAI indica quitar temperature y top-p en GPT-6 Astra con razonamiento activo. Google indica que Gemini 3.6 y posteriores ignoran los valores personalizados. Por tanto, la tabla se aplica sobre todo a modelos de IA local en Ollama, LM Studio o llama.cpp y a las API que aún aceptan los parámetros.",
          ],
          tableFormat: true,
          columns: ['Parámetro', 'Rango', 'Efecto', 'Ideal para'],
          rows: [
            { Parámetro: 'Temperatura', Rango: '0.0 – 2.0', Efecto: 'Aguza (bajo) o aplana (alto) la distribución de probabilidad', 'Ideal para': '0 para código/hechos; 0.7 para escritura; 1.0 para tareas creativas' },
            { Parámetro: 'Top-p (nucleus)', Rango: '0.0 – 1.0', Efecto: 'Restringe el muestreo a los tokens cuya probabilidad acumulada alcanza p', 'Ideal para': '0.9–0.95 para la mayoría de tareas; 0.5 para outputs restringidos' },
            { Parámetro: 'Top-k', Rango: '1 – tamaño del vocabulario', Efecto: 'Restringe el muestreo a los k tokens siguientes más probables', 'Ideal para': 'Menos utilizado; top-p generalmente preferido' },
            { Parámetro: 'Max tokens', Rango: '1 – límite de contexto', Efecto: 'Parada fija en la longitud del output', 'Ideal para': 'Fijar en 2× la longitud de output esperada para evitar truncado' },
            { Parámetro: 'Frequency penalty', Rango: '-2.0 – 2.0', Efecto: 'Reduce la repetición de tokens ya generados', 'Ideal para': '0.1–0.3 para documentos largos; 0 para código' },
          ],
        },
        contextWindowSection: {
          title: '[Context Windows](/es/prompt-engineering/prompt-engineering-glossary#context-window): Lo que el modelo puede ver',
          content: [
            '**El [context window](/es/prompt-engineering/prompt-engineering-glossary#context-window) es el número máximo de tokens que el modelo puede procesar en una sola llamada de inferencia — combinando el system prompt, el historial de conversación, los documentos y el user message actual.** Nada persiste entre sesiones; el modelo empieza de cero cada vez.',
            'El tamaño del context window varía significativamente según el modelo y afecta directamente a qué casos de uso son prácticos:',
            "Las palabras de GPT-6.3 Astra, Gemini 4 Carbon y Llama son estimaciones con unas 0,75 palabras en inglés por token (la cifra de Claude es de Anthropic) y las páginas son aproximadas. Las cifras anteriores son máximos del modelo. La IA local suele cargar menos: Ollama usa por defecto 4k tokens con menos de 24 GiB de VRAM, 32k entre 24 y 48 GiB y 256k con 48 GiB o más, así que sube el ajuste antes de enviar documentos largos.",
          ],
          tableFormat: true,
          columns: ['Modelo', 'Context window', 'Equivalente aproximado en palabras', 'Límite práctico de documento'],
          rows: [
            { Modelo: 'GPT-6.3 Astra (OpenAI)', 'Context window': '1.050.000 tokens', 'Equivalente aproximado en palabras': '~790.000 palabras', 'Límite práctico de documento': '~PDF de 1.600 páginas' },
            { Modelo: 'Claude Opus 5.5 (Anthropic)', 'Context window': '1.000.000 tokens', 'Equivalente aproximado en palabras': '~555.000 palabras', 'Límite práctico de documento': '~PDF de 1.150 páginas' },
            { Modelo: 'Gemini 4 Carbon (Google DeepMind)', 'Context window': '1.048.576 tokens', 'Equivalente aproximado en palabras': '~786.000 palabras', 'Límite práctico de documento': '~PDF de 1.630 páginas' },
            { Modelo: 'Llama 3.1 8B (Meta, vía Ollama)', 'Context window': '128.000 tokens', 'Equivalente aproximado en palabras': '~96.000 palabras', 'Límite práctico de documento': '~PDF de 200 páginas' },
          ],
        },
        implications: {
          title: 'Qué significa esto para el prompt engineering',
          content: [
            '**Entender la arquitectura LLM mejora directamente la calidad del prompt — la posición del token, la temperatura, el uso del context window y la longitud del output tienen efectos medibles en la fiabilidad del output.**',
          ],
          items: [
            "**Pon primero las instrucciones críticas.** El system prompt se procesa antes que cualquier mensaje del usuario. Las instrucciones enterradas en medio de prompts largos se pasan por alto con más facilidad por el efecto «lost in the middle». Pon las restricciones y la definición del rol en el system prompt.",
            '**La temperatura es un dial, no un interruptor binario.** Si el modelo lo admite, usa temperatura 0 para generación de código y tareas de hechos. Usa 0.5–0.7 para generación de contenido. Por encima de 1.0 aumenta la diversidad pero eleva significativamente el riesgo de alucinación.',
            '**El número de tokens afecta al coste y la latencia de forma lineal.** Los precios de la API son por token (input y output). Un system prompt de 10.000 tokens con 100 usuarios diarios cuesta 1.000.000 tokens/día solo en input — comprime las instrucciones sin piedad.',
            '**Los modelos no "saben" que están equivocados.** La alucinación es una propiedad estructural de la predicción de tokens — el modelo produce lo que es estadísticamente probable, no lo que está verificado. Valida siempre las afirmaciones de hechos para outputs de alto riesgo.',
            '**Context window ≠ calidad de attention.** Un context window de 1.000.000 tokens no significa que el modelo preste igual atención a todos los 1.000.000 tokens. Con documentos muy largos, considera dividirlos y recuperar solo las partes relevantes (RAG) en lugar de enviarlo todo.',
          ],
        },
        misconceptions: {
          itemHeadings: true,
          title: 'Conceptos erróneos comunes sobre los LLMs',
          content: ['**Estos conceptos erróneos sobre los LLMs causan frecuentemente prompts mal diseñados y expectativas equivocadas:**'],
          tableFormat: true,
          columns: ['Concepto erróneo', 'Qué ocurre realmente', 'Implicación para el prompt engineering'],
          rows: [
            { 'Concepto erróneo': '"El modelo lee y comprende mi documento"', 'Qué ocurre realmente': 'El modelo procesa secuencias de tokens y predice continuaciones — no hay comprensión lectora', 'Implicación para el prompt engineering': 'Especifica explícitamente qué quieres extraer; no asumas que el modelo infiere tu objetivo' },
            { 'Concepto erróneo': '"El modelo recuerda nuestra última conversación"', 'Qué ocurre realmente': 'Cada llamada a la API no tiene estado; el historial debe incluirse explícitamente en el context window', 'Implicación para el prompt engineering': 'Incluye el contexto previo relevante en el system prompt o el historial de conversación' },
            { 'Concepto erróneo': '"El modelo sabe la fecha actual"', 'Qué ocurre realmente': 'El modelo tiene un corte de entrenamiento y no sabe qué día es a menos que se le diga', 'Implicación para el prompt engineering': 'Inyecta la fecha actual en el system prompt para cualquier tarea sensible a la fecha' },
            { 'Concepto erróneo': '"Mayor temperatura = output más inteligente"', 'Qué ocurre realmente': 'La temperatura controla la aleatoriedad del muestreo, no la capacidad ni la precisión', 'Implicación para el prompt engineering': 'Usa temperatura baja (0.0–0.3) para tareas analíticas; mayor para variación creativa' },
            { 'Concepto erróneo': '"El modelo puede contar caracteres de forma fiable"', 'Qué ocurre realmente': 'Los límites de token son unidades de subpalabra; contar caracteres o palabras con precisión no es una habilidad nativa', 'Implicación para el prompt engineering': 'No confíes en el modelo para contar palabras con precisión; usa postprocesamiento o código' },
          ],
        },
        promptquorumBridge: {
          title: 'Probando los efectos de la temperatura en varios modelos en PromptQuorum',
          content: [
            '**La temperatura se comporta de forma distinta en cada modelo, así que calíbrala por modelo y por tarea.** Cuánto varía el output entre valores bajos y altos de temperatura, y cuánto se alargan los outputs, puede diferir entre modelos y entre generaciones de modelos. Prueba tus propios prompts con algunos valores de temperatura antes de fijar uno por defecto.',
            "Con el envío multimodelo de PromptQuorum puedes ejecutar un prompt en varios modelos a la vez y comparar las respuestas en paralelo. La temperatura solo afecta a los modelos que todavía aceptan el ajuste.",
          ],
        },
        globalContext: {
          title: 'Diferencias de arquitectura LLM por región',
          content: [
            '**Las familias de LLM se diferencian en datos de entrenamiento y tokenización, y las normas para usarlas cambian según el mercado.** Entender estas diferencias es fundamental para los equipos que despliegan modelos globalmente.',
            "**Qwen publica modelos de pesos abiertos como Qwen4-35B-A3B**, cuya ficha indica un contexto nativo de 1.048.576 tokens y un diseño híbrido de atención lineal y dispersa. Los tokenizadores difieren entre familias de modelos, así que un mismo texto en chino, japonés o coreano puede dar recuentos distintos. Cuenta con el tokenizador del modelo que realmente uses.",
            "**Mistral AI, con sede en Francia, ofrece Mistral Small 4 y Mistral Large 4.** Su documentación describe Large 4 como un modelo mixture-of-experts de pesos abiertos con 1 millón de tokens de contexto y más de 160 idiomas. Mistral declara que no divulga sus conjuntos de entrenamiento, así que comprueba el cumplimiento del RGPD y del Reglamento de IA de la UE en tu propio despliegue en lugar de deducirlo de la sede del proveedor.",
            "**DeepSeek publica DeepSeek-V4 con pesos abiertos.** Su ficha describe V4-Pro como un modelo mixture-of-experts con 1,6 billones de parámetros en total y 49.000 millones activados, V4-Flash con 284.000 millones en total y 13.000 millones activados, 1 millón de tokens de contexto y atención híbrida. También está publicado un V4.1-Flash más reciente.",
          ],
        },
        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[Fundamentals: What Is Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — cómo aplicar el conocimiento de la arquitectura LLM al diseño sistemático de prompts',
            '[Fundamentals: Context Windows Explained — Why AI Forgets](/es/prompt-engineering/context-windows-explained-why-ai-forgets) — análisis profundo de los límites del context window y las estrategias de recuperación',
            '[Fundamentals: Tokens, Costs & Limits: The Economics of AI Prompting](/es/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — precios de tokens, límites de tasa y optimización de costes en GPT-6.3 Astra, Claude y Gemini',
            '[Fundamentals: AI Hallucinations Explained — Why LLMs Make Things Up](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — cómo la predicción de tokens y la falta de recuperación de hechos llevan a errores de confianza',
            '[AI Limitations: What LLMs Can\'t Do](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — las ocho restricciones estructurales que comparten todos los LLMs y el workaround de ingeniería para cada una',
          ],
        },
        howToStart: {
          title: 'Cómo entender cómo funcionan los LLMs',
          numberedItems: [
            '**Empieza con los tokens: entiende que los LLMs no ven letras ni palabras, ven tokens (unidades de subpalabra), normalmente 1–2 tokens por palabra en inglés.** Usa un tokenizador online (por ejemplo, el de OpenAI) para contar tokens en texto de muestra. Observa cómo "ChatGPT" se convierte en "Chat" + "GPT", y cómo eso afecta a los precios y los context windows.',
            '**Aprende las tres capas principales de la arquitectura transformer: embeddings, attention y proyección de output.** No necesitas implementarla, pero entiende conceptualmente: los embeddings convierten tokens en vectores, el attention compara todos los pares de tokens para entender relaciones, la proyección de output vuelve a mapear al vocabulario. Esto explica por qué los LLMs entienden el contexto y por qué alucinan.',
            '**Entiende por qué los LLMs alucinan: predicen "tokens probables siguientes" basándose en patrones de datos de entrenamiento, no "hechos correctos".** Cuando los datos de entrenamiento tienen información conflictiva o escasa sobre un tema, la mejor estimación del modelo a veces es incorrecta. Esta es una propiedad fundamental, no un bug corregible.',
            "**Experimenta con temperatura y top-p para ver cómo cambian el output.** Genera texto a T=0.0 (determinista), T=0.7 (variado pero coherente) y T=1.5 (aleatorio). Observa que mayor T = mayor variación. Entiende que top-p (nucleus sampling) filtra tokens poco probables, reduciendo el sinsentido. Hazlo con un modelo de IA local, porque muchos modelos en la nube rechazan o ignoran estos ajustes.",
            '**Entiende los context windows: el modelo "ve" solo una ventana fija de tokens recientes.** La ventana de 1.05M tokens de GPT-6.3 Astra es ~790.000 palabras. La información antigua se "olvida" porque cae fuera de la ventana. Esto explica por qué los LLMs a veces contradicen información anterior en una conversación larga.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Entienden los LLMs el texto como los humanos?',
              a: 'No. Los LLMs no entienden el texto en el sentido humano. Predicen el token siguiente estadísticamente más probable dado los tokens anteriores, basándose en patrones aprendidos durante el entrenamiento. No hay comprensión, intención ni conciencia — solo distribuciones de probabilidad ponderadas sobre un vocabulario de aproximadamente 100.000–200.000 tokens.',
            },
            {
              q: '¿Qué es un token en un LLM?',
              a: 'Un token es la unidad más pequeña que procesa un LLM — aproximadamente 0.75 palabras en inglés; en otros idiomas la proporción es distinta. Las palabras, las subpalabras, la puntuación y los espacios se convierten en tokens. Los tokenizadores tiktoken publicados por OpenAI usan BPE (Byte Pair Encoding) para dividir el texto en tokens. Un documento de 1.000 palabras se convierte en aproximadamente 1.300 tokens en inglés.',
            },
            {
              q: '¿Qué hace la temperatura en un LLM?',
              a: "La temperatura controla con qué aleatoriedad el modelo toma muestras de su distribución de probabilidad. Temperatura 0 siempre elige el token de mayor probabilidad (determinista). Temperatura 1.0 toma muestras proporcionalmente de la distribución. Por encima de 1.5 aplana la distribución y aumenta el riesgo de alucinación. La mayoría de casos de producción funcionan mejor entre 0.1 y 0.7. Muchos modelos punteros en la nube, como Claude Opus 5.5 y GPT-6.3 Astra, ya no aceptan una temperatura propia; los motores de IA local sí.",
            },
            {
              q: '¿Por qué importa la posición de la información en un prompt?',
              a: "Los modelos suelen aprovechar mejor la información del principio y del final de un contexto largo que la del medio: es el efecto «lost in the middle» descrito por Liu et al. (2023). En prompts largos, pon la instrucción más crítica al principio y repite las restricciones clave al final.",
            },
            {
              q: '¿Qué es RLHF y cómo afecta a los outputs del modelo?',
              a: 'Reinforcement Learning from Human Feedback (RLHF) es un paso de post-entrenamiento donde los evaluadores humanos puntúan los outputs del modelo y se entrena un modelo de recompensa en esas puntuaciones. El LLM base se ajusta para maximizar la recompensa. RLHF da forma a los rechazos, el tono, la utilidad y el comportamiento de seguridad — por eso los modelos de diferentes laboratorios se comportan diferente con el mismo prompt incluso con puntuaciones de benchmark similares.',
            },
            {
              q: '¿Cuál es la diferencia entre un context window y la memoria?',
              a: 'El context window es todo el texto que el modelo puede ver durante una sola llamada de inferencia — system prompt, historial y message actual. No es memoria persistente: cuando termina la conversación, el modelo no retiene nada. GPT-6.3 Astra: 1.050.000 tokens. Claude Opus 5.5: 1.000.000 tokens. Gemini 4 Carbon: 1.048.576 tokens.',
            },
            {
              q: '¿Qué es el efecto "lost in the middle" y cómo evitarlo?',
              a: "El efecto «lost in the middle», descrito por Liu et al. (2023), es una caída de rendimiento cuando la información relevante está en medio de un contexto largo y no al principio o al final. Para reducirlo, pon las instrucciones críticas en el system prompt, coloca lo más importante al principio y repite la restricción clave al final. Con conjuntos de documentos muy grandes, la generación aumentada por recuperación (RAG) suele ser mejor que enviarlo todo.",
            },
            {
              q: '¿En qué se diferencia RLHF de Constitutional AI?',
              a: 'RLHF usa evaluadores humanos para puntuar outputs, entrena un modelo de recompensa y ajusta el LLM para maximizar la recompensa. En Constitutional AI, descrito por Anthropic en 2022, el modelo critica y revisa sus respuestas según principios escritos y luego aprende de juicios de preferencia generados por IA, lo que requiere muchas menos etiquetas humanas sobre daños.',
            },
            {
              q: '¿Cuál es la diferencia entre GPT-6.3 Astra, Claude y Gemini arquitecturalmente?',
              a: 'Los tres son LLMs basados en transformer pero difieren en escala y post-entrenamiento. GPT-6.3 Astra (OpenAI): 1.050.000 tokens. Claude Opus 5.5 (Anthropic): 1.000.000 tokens, según Anthropic, una "constitución" escrita orienta su entrenamiento. Gemini 4 Carbon (Google DeepMind): 1.048.576 tokens. En la gama alta los context windows ya son similares, así que lo que marca la diferencia es el post-entrenamiento, el coste, la latencia y la idoneidad para cada tarea.',
            },
            {
              q: '¿Cuántos tokens tiene un texto de 1000 palabras?',
              a: 'En inglés, 1.000 palabras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0.75 palabras. Otros idiomas, como el chino y el japonés, tienen proporciones distintas, así que cuenta con el tokenizador de tu modelo. El número de tokens afecta directamente al coste de la API y al consumo del context window. Los tokenizadores varían según el proveedor: Anthropic indica que 1 millón de tokens equivale a unas 555.000 palabras con su tokenizador actual, es decir, unos 1.800 tokens por cada 1.000 palabras.',
            },
            {
              q: '¿Cuál es la diferencia entre temperatura y top-p?',
              a: "La temperatura aguza o aplana toda la distribución de probabilidad — temperatura 0 = determinista, temperatura 1.0 = estándar, temperatura 2.0 = muy aleatorio. Top-p (nucleus sampling) restringe el muestreo al conjunto más pequeño de tokens cuya probabilidad acumulada alcanza p — top-p 0.9 significa \"muestrea de los tokens que constituyen el 90% de la masa de probabilidad\". Para la mayoría de tareas, ajusta top-p (0.8–0.95) en lugar de la temperatura; la temperatura se reserva mejor para el control de creatividad. Muchos modelos punteros en la nube, como Claude Opus 5.5 y GPT-6.3 Astra, ya no aceptan una temperatura propia; los motores de IA local sí.",
            },
            { q: "¿Qué significa una ventana de contexto de 100 millones de tokens?", a: "Que un modelo podría leer 100 millones de tokens en una sola petición. Magic, que en agosto de 2024 anunció un modelo de investigación llamado LTM-2-mini con esa ventana, lo cifra en unos 10 millones de líneas de código o unas 750 novelas. GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon ofrecen alrededor de 1 millón de tokens, unas 100 veces menos. El tamaño dice cuánto cabe, no con qué fiabilidad usa el modelo cada parte." },
            { q: "¿Cómo afectan los tokens a la calidad y la longitud de las respuestas?", a: "La entrada y la respuesta comparten la ventana de contexto, y cada modelo limita además la salida: 128.000 tokens en GPT-6.3 Astra y Claude Opus 5.5. Un límite de tokens bajo puede cortar una respuesta a media frase. Las entradas largas cuestan más y responden más despacio, y la precisión puede bajar a medida que se llena la ventana, así que envía lo relevante y no todo." },
            { q: "¿Los tokens son vectores?", a: "No por sí mismos. Un token es un fragmento de texto al que el tokenizador asigna un identificador entero. Dentro del modelo cada identificador se convierte en un embedding, un vector de números, y las capas del transformer trabajan con esos vectores. Es decir, los tokens se representan mediante vectores." },
          ],
        },
        sources: {
          title: 'Fuentes y lecturas adicionales',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — el artículo original del transformer que introduce el mecanismo de self-attention que subyace en todos los LLMs modernos',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — estudio que muestra que el rendimiento depende de dónde está la información relevante en un contexto largo',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — el artículo InstructGPT que introduce RLHF aplicado a GPT-3, la base para ChatGPT y los LLMs alineados modernos',
            '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — guía interactiva para contar tokens y cómo el tokenizador codifica texto para modelos GPT',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — el artículo de Meta sobre la arquitectura de Llama 3, el corpus de pretraining de unos 15 billones de tokens y el pipeline de instruction-tuning',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — investigación de Anthropic sobre el uso de una "constitución" para guiar el comportamiento del modelo como alternativa al RLHF puro',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — análisis técnico profundo de BPE, WordPiece, SentencePiece y otros algoritmos de tokenización usados en LLMs modernos',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — análisis de arquitectura y rendimiento de un modelo frontier con context window de 1M tokens',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — anuncio del desarrollador sobre el modelo de investigación de 100M de tokens",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — límites actuales de contexto y salida de Claude",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — límites de contexto y salida de GPT-6.3 Astra",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — límites de contexto y salida de Gemini 4 Carbon",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — contexto por defecto para IA local",
          ],
        },
      },
    },
    ar: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-ar.webp',
      title: 'كيف تعمل نماذج اللغة الكبيرة فعلاً: الرموز والانتباه والاستدلال',
      intro: 'تتنبأ نماذج اللغة الكبيرة بالرمز التالي باستخدام توزيعات الاحتمالات — لا بالفهم أو الاسترجاع. تعلّم التحليل إلى رموز، والانتباه، وRLHF، ومعاملات الاستدلال.',
      leadAnswerBlock: '**يقسّم النموذج اللغوي الكبير نصك إلى رموز، ويربط بينها بآلية الانتباه في بنية المحوّل، ثم يتنبأ بالرمز التالي من توزيع احتمالي، خطوة بخطوة. وهو لا يتحقق من الحقائق بمفرده، لذا قد يبدو واثقًا من إجابته ويكون مخطئًا رغم ذلك.**',
      publishDate: '2026-03-30',
      seoTitle: "كيف تعمل نماذج LLMs: الرموز والانتباه والسياق",
      metaDescription: "كيف تعمل نماذج LLMs: الرموز، والانتباه، ونافذة السياق، والتدريب والاستدلال، ولماذا لم تعد نماذج سحابية كثيرة تقبل ضبط درجة الحرارة.",
      dateModified: '2026-12-18',
      readTime: '١٢ دقيقة للقراءة',
      educationalLevel: 'مبتدئ',
      primaryTerm: 'نموذج اللغة الكبير (LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'المفاهيم الخاطئة الشائعة حول نماذج LLM',
        description: 'خمسة مفاهيم خاطئة شائعة حول كيفية عمل نماذج اللغة الكبيرة وما يمكنها فعله، مع توضيحات للسلوك الفعلي.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'النموذج يقرأ ويفهم مستندي', description: 'النموذج يعالج تسلسلات رموز ويتنبأ بالاستمرارات — لا توجد قراءة فهم. حدّد صراحةً ما تريد استخلاصه؛ لا تفترض أن النموذج يستنتج هدفك.' },
          { '@type': 'ListItem', position: 2, name: 'النموذج يتذكر محادثتنا الأخيرة', description: 'كل استدعاء API لا حالة له؛ يجب تضمين التاريخ صراحةً في نافذة السياق. أدرج السياق السابق ذا الصلة في التلقيح النظامي أو تاريخ المحادثة.' },
          { '@type': 'ListItem', position: 3, name: 'النموذج يعرف التاريخ الحالي', description: 'للنموذج تاريخ قطع تدريب ولا يعرف اليوم ما لم يُخبَر. أدرج التاريخ الحالي في التلقيح النظامي لأي مهمة حساسة للوقت.' },
          { '@type': 'ListItem', position: 4, name: 'درجة حرارة أعلى = مخرج أذكى', description: 'درجة الحرارة تتحكم في عشوائية أخذ العيّنات لا في القدرة أو الدقة. استخدم درجة حرارة منخفضة (0.0–0.3) للمهام التحليلية؛ أعلى للتنوع الإبداعي.' },
          { '@type': 'ListItem', position: 5, name: 'يستطيع النموذج عد الأحرف بموثوقية', description: 'حدود الرموز هي وحدات فرعية للكلمات؛ عد الأحرف أو الكلمات بدقة ليست مهارة أصيلة. لا تعتمد على النموذج لعد الكلمات بدقة؛ استخدم المعالجة اللاحقة أو الكود.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/how-llms-actually-work',
        inLanguage: 'ar',
        headline: 'كيف تعمل نماذج اللغة الكبيرة فعلاً: الرموز والانتباه والاستدلال',
        description: 'تتنبأ نماذج اللغة الكبيرة بالرمز التالي عبر توزيعات الاحتمالات — لا بالفهم. تعلّم التحليل إلى رموز، وانتباه المحوّل، وRLHF، ومعاملات الاستدلال.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['نماذج اللغة الكبيرة', 'بنية LLM', 'محوّل', 'تحليل إلى رموز', 'آلية الانتباه', 'RLHF', 'درجة الحرارة', 'نافذة السياق', 'هندسة التلقيح', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'تحليل إلى رموز' },
        ],
        author: authorPerson(),
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'يغطي العرض التقديمي: كيف يحوّل التحليل إلى رموز النصَّ إلى معرّفات، وكيف يعمل انتباه المحوّل، وتأثير "الضياع في المنتصف"، والفروق بين RLHF والتدريب المسبق، وجدول مرجعي لمعاملات الاستدلال (درجة الحرارة 0.0–2.0، top-p، الحد الأقصى للرموز). نزّل ملف PDF كبطاقة مرجعية لبنية LLM.',
      sections: {
        definition: {
          title: 'ما هو نموذج LLM فعلاً',
          snippets: [
            { type: 'in-one-sentence', text: 'النموذج اللغوي الكبير نظام إحصائي يتنبأ بالرمز التالي انطلاقاً من أنماط تعلّمها أثناء التدريب؛ فليست لديه قاعدة بيانات حقائق يعود إليها ولا ذاكرة لمحادثات سابقة.' },
            { type: 'in-plain-terms', text: 'إنه ليس محرك بحث بأخلاق أرقّ، بل أقرب إلى إكمال تلقائي واسع الاطلاع للغاية: يُنتج الكلمات التي تأتي عادةً بعد غيرها. لهذا يبدع في الأرض المألوفة ويخطئ بثقة تامة بمجرد تجاوز حدودها.' },
          ],
          content: [
            '**نموذج اللغة الكبير (LLM) هو شبكة عصبية قائمة على المحوّل مُدرَّبة للتنبؤ بالرمز الأكثر احتمالاً بناءً على تسلسل من الرموز المُدخَلة — وليس قاعدة بيانات أو محرك بحث أو نظام استدلال.** يتعلم النموذج العلاقات الإحصائية بين الرموز بمعالجة مئات المليارات من الكلمات من صفحات الويب والكتب والأكواد البرمجية وغيرها خلال التدريب.',
            'عندما تكتب تلقيحاً، يحوّل النموذج نصّك إلى تسلسل من معرّفات الرموز الرقمية، ويمرّرها عبر عشرات طبقات المحوّل، ثم يُنتج توزيعاً احتمالياً على كامل مفرداته (عادةً 100,000–200,000 رمز). يأخذ عيّنة من رمز ذلك التوزيع، يضيفه إلى التسلسل، ويكرر حتى يُولّد رمز الإيقاف أو يصل الحد الأقصى للمخرجات.',
            'تُفسّر هذه البنية عدة سلوكيات تُحيّر المستخدمين: لماذا تُهلوس نماذج LLM حقائق معقولة لكنها خاطئة (تتنبأ بنص محتمل، لا بحقيقة مُتحقَّق منها)، ولماذا قد تُخفق في الحساب (أنماط رموز لا حسابات حقيقية)، ولماذا تُغيّر صياغة التلقيح المخرجَ (تسلسلات رموز مختلفة تُطلق توزيعات احتمالية مختلفة).',
          ],
          tableFormat: true,
          columns: ['الخاصية', 'نموذج LLM', 'البرمجيات التقليدية'],
          rows: [
            { 'الخاصية': 'آلية العمل', 'نموذج LLM': 'يتنبأ بالرمز التالي عبر توزيعات احتمالية متعلَّمة', 'البرمجيات التقليدية': 'تُنفّذ تعليمات حتمية' },
            { 'الخاصية': 'حتمية المخرجات', 'نموذج LLM': 'احتمالية — نفس المدخل قد يُنتج مخرجات مختلفة', 'البرمجيات التقليدية': 'حتمية — نفس المدخل يُنتج دائماً نفس المخرج' },
            { 'الخاصية': 'مصدر المعرفة', 'نموذج LLM': 'أنماط مُرمَّزة في أوزان النموذج أثناء التدريب', 'البرمجيات التقليدية': 'تقرأ من قواعد بيانات أو ملفات في وقت التشغيل' },
            { 'الخاصية': 'نوع الخطأ', 'نموذج LLM': 'واثق لكن مخطئ (هلوسة)', 'البرمجيات التقليدية': 'يتوقف أو يُعيد رمز خطأ' },
            { 'الخاصية': 'آلية التحديث', 'نموذج LLM': 'يتطلب إعادة التدريب أو الضبط الدقيق', 'البرمجيات التقليدية': 'تغيير الكود أو تحديث قاعدة البيانات' },
          ],
        },
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            '**تتنبأ نماذج LLM بالرموز لا بالإجابات.** تُولّد تسلسلات نصية محتملة إحصائياً — لا حقائق مُسترجَعة أو استنتاجات منطقية أو معلومات مُتحقَّق منها.',
            '**1 رمز ≈ 0.75 كلمة بالإنجليزية.** مستند من 1,000 كلمة يستخدم ~1,300 رمز. وتختلف النسبة في اللغات الأخرى.',
            "**[درجة الحرارة](/ar/prompt-engineering/prompt-engineering-glossary#temperature) توازن بين الإبداع والحتمية.** درجة الحرارة 0 قريبة من الحتمية، و1.0 أخذ عيّنات تناسبي، وما فوق 1.5 خطر هلوسة مرتفع. ولم تعد نماذج سحابية كثيرة تقبلها.",
            '**[نوافذ السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window) ليست ذاكرة.** GPT-6.3 Astra: 1.05M رمز. Claude Opus 5.5: 1M رمز. Gemini 4 Carbon: 1M رمز. لا شيء يستمر بين الجلسات.',
            "**الموضع مهم.** تستفيد النماذج عادةً من معلومات بداية السياق الطويل ونهايته أكثر من معلومات وسطه. ضع التعليمات الحاسمة في البداية والنهاية.",
            '**[RLHF](/ar/prompt-engineering/prompt-engineering-glossary#rlhf) يُشكّل السلوك لا القدرة.** الرفض والنبرة والفائدة تأتي من الضبط الدقيق بعد التدريب — لا من البنية الأساسية.',
          ],
        },
        tokenization: {
          title: '[التحليل إلى رموز](/ar/prompt-engineering/prompt-engineering-glossary#tokenization): كيف يتحوّل النص إلى أرقام',
          content: [
            "**قبل أن يعالج نموذج LLM أي نص يجب تحويله إلى تسلسل من معرّفات رموز صحيحة، وتُسمى هذه العملية [التحليل إلى رموز](/ar/prompt-engineering/prompt-engineering-glossary#tokenization).** تستخدم محلّلات tiktoken التي تنشرها OpenAI ترميز الأزواج الثنائية (BPE) الذي يقسّم النص إلى أجزاء كلمات متكررة. ولدى الشركات الأخرى طرقها الخاصة، لذا قد يختلف عدد الرموز للنص نفسه.",
            "يعتمد التحليل إلى رموز على اللغة. يبلغ متوسط النص الإنجليزي حوالي رمز واحد لكل 0.75 كلمة. أما اللغات الأخرى، ومنها الصينية واليابانية، فتختلف فيها النسبة وقد يحتاج المحتوى نفسه إلى رموز أكثر، مما يؤثر على تكلفة الواجهة البرمجية واستخدام نافذة السياق، لذا احسب العدد بمحلّل نموذجك. حُسبت الأمثلة أدناه بترميز o200k_base من OpenAI. أما الترميز الأقدم cl100k_base فيقسّم \"ChatGPT\" إلى ثلاثة رموز و\"你好世界\" إلى خمسة. وهذه النسب قواعد تقريبية فقط وتختلف كثيراً بين محلّلات الرموز.",
          ],
          tableFormat: true,
          columns: ['نص المدخل', 'الرموز', 'عدد الرموز'],
          rows: [
            { 'نص المدخل': '"Hello, world!"', 'الرموز': '"Hello"، ","، " world"، "!"', 'عدد الرموز': '4' },
            { 'نص المدخل': '"Tokenization"', 'الرموز': '"Token"، "ization"', 'عدد الرموز': '2' },
            { 'نص المدخل': '"ChatGPT"', 'الرموز': '"Chat"، "GPT"', 'عدد الرموز': '2' },
            { 'نص المدخل': '"你好世界" (مرحبا بالعالم، صينية)', 'الرموز': '"你好"، "世界"', 'عدد الرموز': '2' },
          ],
        },
        attention: {
          title: 'كيف يعمل انتباه المحوّل',
          content: [
            '**تستخدم بنية المحوّل آلية تُسمى الانتباه الذاتي لتحديد مقدار "انتباه" كل رمز لجميع الرموز الأخرى في التسلسل عند حساب تمثيله.** لكل رمز، يحسب النموذج ثلاثة متجهات — الاستعلام (Q) والمفتاح (K) والقيمة (V) — ويحسب نتائج الانتباه كضرب نقطي بين Q وK، مُقيَّساً ومُطبَّعاً بـsoftmax.',
            'يُشغّل الانتباه متعدد الرؤوس هذه العملية بالتوازي عبر رؤوس متعددة — يستخدم Llama 3.1 8B عدد 32 رأس انتباه لكل طبقة، ولا تُنشر أعداد الرؤوس للنماذج الحدّية المغلقة —، يتعلم كل منها أنماط علاقات مختلفة. تتخصص بعض الرؤوس في العلاقات النحوية (الفاعل-الفعل)، وأخرى في التشابه الدلالي، وأخرى في الإحالة المشتركة (ربط الضمائر بالأسماء).',
            "من أهم التداعيات العملية تأثير \"الضياع في المنتصف\". فقد لاحظ Liu et al. (2023) أن الأداء يتراجع عندما تقع المعلومة المطلوبة في منتصف سياق طويل بدل بدايته أو نهايته. وكقاعدة تقريبية في التلقيحات الطويلة، ضع التعليمات الحاسمة في التلقيح النظامي وكرّر القيد الأهم في نهاية رسالتك.",
          ],
        },
        training: {
          title: 'كيف تُدرَّب نماذج LLM: التدريب المسبق وRLHF',
          content: [
            '**يمر تدريب نماذج LLM بمرحلتين متمايزتين: التدريب المسبق (تعلّم أنماط اللغة من النص الخام) ومواءمة ما بعد التدريب (تشكيل السلوك بالتغذية الراجعة البشرية).** تُنتج هذه المراحل قدرات مختلفة وتُفسّر لماذا تتصرف نماذج مختبرات مختلفة بشكل مختلف حتى مع درجات معيارية متشابهة.',
            'خلال التدريب المسبق، يعالج النموذج مجموعة بيانات ضخمة — نشرت Meta رقماً يقارب 15 تريليون رمز لعائلة Llama 3. أمّا OpenAI وAnthropic وGoogle DeepMind فلا تُفصح عن أحجام مجموعات بيانات نماذجها الحدّية المغلقة، لذا فأي رقم يُذكر عن GPT-6.3 Astra أو Claude Opus 5.5 أو Gemini 4 Carbon هو تقدير وليس رقماً منشوراً. الهدف بسيط: التنبؤ بالرمز التالي. لا تُخزَّن معرفة صريحة؛ جميع المعلومات مُرمَّزة في أوزان النموذج كأنماط إحصائية.',
            'تقوم مواءمة ما بعد التدريب — عادةً التعلم بالتعزيز من التغذية الراجعة البشرية (RLHF) أو متغيراته (RLAIF، DPO) — بتشكيل النموذج كمساعد مفيد. يُقيّم المُقيّمون البشريون المخرجات من حيث الفائدة والأمان والصدق. يُدرَّب نموذج مكافأة على تلك التقييمات ويُضبَّط نموذج LLM الأساسي لتعظيم المكافأة. يُحدد RLHF سلوك الرفض والنبرة وضمانات السلامة — لا البنية الأساسية.',
          ],
          items: [
            "**التدريب المسبق:** تنبؤ غير خاضع للإشراف بالرمز التالي على بيانات بحجم الويب، تُرمَّز خلاله أنماط اللغة ومعرفة العالم واختصارات الاستدلال في الأوزان. تتراوح النماذج مفتوحة الأوزان بين نحو مليار وأكثر من تريليون معامل، وتذكر نماذج mixture-of-experts إجمالياً يفوق كثيراً ما يُفعَّل لكل رمز، لذا قارن المعاملات النشطة عند تقدير التكلفة والعتاد.",
            '**الضبط الدقيق الخاضع للإشراف (SFT):** يُدرَّب النموذج على أزواج تعليمة-استجابة منتقاة للتصرف كمساعد بدلاً من مُتنبئ نص خالص.',
            "**RLHF / DPO:** توجّه التفضيلات البشرية النموذج نحو مخرجات مفيدة وغير ضارة وصادقة. وDPO (التحسين المباشر للتفضيل) بديل أقل استهلاكاً للحوسبة استُخدم في نماذج Llama 3.",
            '**الذكاء الاصطناعي الدستوري (Anthropic):** تدرّب Anthropic نموذج Claude بمجموعة من المبادئ المكتوبة ("الدستور"). وفي بحثها عام 2022 استُخدمت تغذية راجعة من الذكاء الاصطناعي وفق هذه المبادئ لتقليل الاعتماد على التقييمات البشرية.',
          ],
        },
        inference: {
          title: 'كيف يعمل الاستدلال: أخذ العيّنات وفك الترميز',
          content: [
            '**خلال الاستدلال، يُولّد النموذج المخرج رمزاً تلو الآخر — محسوباً توزيعاً احتمالياً على كامل المفردات وآخذاً عيّنة منه وفق معاملات فك الترميز التي تتحكم فيها.** أهم ثلاثة معاملات هي [درجة الحرارة](/ar/prompt-engineering/prompt-engineering-glossary#temperature) و[top-p](/ar/prompt-engineering/prompt-engineering-glossary#top-p) (أخذ عيّنات النواة) والحد الأقصى للرموز.',
            "للاستدلال مرحلتان. في مرحلة التهيئة (prefill) يعالج النموذج تلقيحك كله دفعة واحدة، وفي مرحلة فك الترميز (decode) يُنتج الإجابة رمزاً تلو الآخر. تحتفظ ذاكرة KV المؤقتة بمتجهات key وvalue المحسوبة حتى لا يُعاد حسابها مع كل رمز جديد. وهي تسرّع التوليد لكنها تشغل ذاكرة تكبر مع طول السياق، وهذا أحد أسباب حاجة السياقات الطويلة إلى VRAM أكبر في الذكاء الاصطناعي المحلي.",
            "**لم تعد نماذج سحابية متقدمة كثيرة تقبل هذه الإعدادات.** يُرجع Claude Opus 5.5 خطأً عند تغيير درجة الحرارة أو top-p أو top-k. وتطلب OpenAI حذف درجة الحرارة وtop-p في GPT-6 Astra عند تفعيل الاستدلال. وتقول Google إن Gemini 3.6 والإصدارات الأحدث تتجاهل القيم المخصصة. لذا ينطبق الجدول أساساً على نماذج الذكاء الاصطناعي المحلي في Ollama أو LM Studio أو llama.cpp وعلى الواجهات التي ما زالت تقبل هذه المعاملات.",
          ],
          tableFormat: true,
          columns: ['المعامل', 'النطاق', 'التأثير', 'مثالي لـ'],
          rows: [
            { 'المعامل': 'درجة الحرارة', 'النطاق': '0.0 – 2.0', 'التأثير': 'تُحدد (منخفضة) أو تُسطّح (مرتفعة) توزيع الاحتمالات', 'مثالي لـ': '0 للكود/الحقائق؛ 0.7 للكتابة؛ 1.0 للمهام الإبداعية' },
            { 'المعامل': 'Top-p (النواة)', 'النطاق': '0.0 – 1.0', 'التأثير': 'يقصر أخذ العيّنات على الرموز التي يصل احتمالها التراكمي إلى p', 'مثالي لـ': '0.9–0.95 لمعظم المهام؛ 0.5 للمخرجات المقيّدة' },
            { 'المعامل': 'Top-k', 'النطاق': '1 – حجم المفردات', 'التأثير': 'يقصر أخذ العيّنات على أكثر k رمزاً احتمالاً للخطوة التالية', 'مثالي لـ': 'أقل استخداماً؛ top-p أفضل عادةً' },
            { 'المعامل': 'الحد الأقصى للرموز', 'النطاق': '1 – حد السياق', 'التأثير': 'إيقاف ثابت عند طول المخرج', 'مثالي لـ': 'اضبطه عند 2× الطول المتوقع للمخرج لتجنب القطع' },
            { 'المعامل': 'عقوبة التكرار', 'النطاق': '-2.0 – 2.0', 'التأثير': 'يُقلّل تكرار الرموز المُولَّدة مسبقاً', 'مثالي لـ': '0.1–0.3 للمستندات الطويلة؛ 0 للكود' },
          ],
        },
        contextWindowSection: {
          title: '[نوافذ السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window): ما يراه النموذج',
          content: [
            '**[نافذة السياق](/ar/prompt-engineering/prompt-engineering-glossary#context-window) هي الحد الأقصى لعدد الرموز التي يستطيع النموذج معالجتها في استدعاء استدلال واحد — جامعةً التلقيح النظامي وتاريخ المحادثة والمستندات والرسالة الحالية للمستخدم.** لا شيء يستمر بين الجلسات؛ يبدأ النموذج من الصفر في كل مرة.',
            'يتباين حجم نافذة السياق تبايناً ملحوظاً بين النماذج ويؤثر مباشرةً على حالات الاستخدام العملية:',
            "أعداد الكلمات لنماذج GPT-6.3 Astra وGemini 4 Carbon وLlama تقديرية بمعدل نحو 0.75 كلمة إنجليزية لكل رمز (رقم Claude صادر عن Anthropic)، وأعداد الصفحات تقريبية. الأرقام أعلاه هي الحدود القصوى للنماذج. وغالباً ما يحمّل الذكاء الاصطناعي المحلي أقل من ذلك: يستخدم Ollama افتراضياً 4k رمز عند أقل من 24 GiB من VRAM، و32k بين 24 و48 GiB، و256k عند 48 GiB فأكثر، لذا ارفع الإعداد قبل إرسال المستندات الطويلة.",
          ],
          tableFormat: true,
          columns: ['النموذج', 'نافذة السياق', 'ما يعادله تقريباً بالكلمات', 'الحد العملي للمستند'],
          rows: [
            { 'النموذج': 'GPT-6.3 Astra (OpenAI)', 'نافذة السياق': '1,050,000 رمز', 'ما يعادله تقريباً بالكلمات': '~790,000 كلمة', 'الحد العملي للمستند': '~PDF من 1,600 صفحة' },
            { 'النموذج': 'Claude Opus 5.5 (Anthropic)', 'نافذة السياق': '1,000,000 رمز', 'ما يعادله تقريباً بالكلمات': '~555,000 كلمة', 'الحد العملي للمستند': '~PDF من 1,150 صفحة' },
            { 'النموذج': 'Gemini 4 Carbon (Google DeepMind)', 'نافذة السياق': '1,048,576 رمز', 'ما يعادله تقريباً بالكلمات': '~786,000 كلمة', 'الحد العملي للمستند': '~PDF من 1,630 صفحة' },
            { 'النموذج': 'Llama 3.1 8B (Meta، عبر Ollama)', 'نافذة السياق': '128,000 رمز', 'ما يعادله تقريباً بالكلمات': '~96,000 كلمة', 'الحد العملي للمستند': '~PDF من 200 صفحة' },
          ],
        },
        implications: {
          title: 'ما يعنيه ذلك لهندسة التلقيح',
          content: [
            '**إن فهم بنية LLM يُحسّن مباشرةً جودة التلقيح — فموضع الرمز ودرجة الحرارة واستخدام نافذة السياق وطول المخرج لها تأثيرات قابلة للقياس على موثوقية المخرج.**',
          ],
          items: [
            "**ضع التعليمات الحاسمة أولاً.** يُعالَج التلقيح النظامي قبل أي رسالة من المستخدم. والتعليمات المدفونة في وسط تلقيح طويل يسهل إغفالها بسبب تأثير \"الضياع في المنتصف\". ضع القيود وتعريف الدور في التلقيح النظامي.",
            '**درجة الحرارة مقياس تدريجي لا مفتاح ثنائي.** إذا كان النموذج يقبلها، استخدم درجة الحرارة 0 لتوليد الكود والمهام الواقعية. استخدم 0.5–0.7 لتوليد المحتوى. فوق 1.0 يزيد التنوع لكن يرفع مخاطر الهلوسة بشكل ملحوظ.',
            '**عدد الرموز يؤثر على التكلفة والكمون خطياً.** أسعار الواجهة البرمجية لكل رمز (مدخل ومخرج). تلقيح نظامي من 10,000 رمز مع 100 مستخدم يومياً يُكلّف 1,000,000 رمز/يوم من المدخلات فقط — اضغط التعليمات بلا رحمة.',
            '**النماذج "لا تعرف" أنها مخطئة.** الهلوسة خاصية بنيوية للتنبؤ بالرموز — النموذج يُنتج ما هو محتمل إحصائياً لا ما هو مُتحقَّق منه. دائماً تحقق من ادعاءات الحقائق في المخرجات عالية المخاطر.',
            '**نافذة السياق ≠ جودة الانتباه.** نافذة سياق من 1,000,000 رمز لا تعني انتباه النموذج المتساوي لجميع الرموز. مع المستندات الطويلة جداً فكّر في تقسيمها واسترجاع الأجزاء ذات الصلة فقط (RAG) بدلاً من إرسال كل شيء.',
          ],
        },
        misconceptions: {
          title: 'المفاهيم الخاطئة الشائعة حول نماذج LLM',
          content: ['**هذه المفاهيم الخاطئة حول نماذج LLM غالباً ما تُؤدي إلى تلقيحات سيئة التصميم وتوقعات خاطئة:**'],
          tableFormat: true,
          columns: ['المفهوم الخاطئ', 'ما يحدث فعلاً', 'الانعكاس على هندسة التلقيح'],
          rows: [
            { 'المفهوم الخاطئ': '"النموذج يقرأ ويفهم مستندي"', 'ما يحدث فعلاً': 'النموذج يعالج تسلسلات رموز ويتنبأ بالاستمرارات — لا توجد قراءة فهم', 'الانعكاس على هندسة التلقيح': 'حدّد صراحةً ما تريد استخلاصه؛ لا تفترض أن النموذج يستنتج هدفك' },
            { 'المفهوم الخاطئ': '"النموذج يتذكر محادثتنا الأخيرة"', 'ما يحدث فعلاً': 'كل استدعاء API لا حالة له؛ يجب تضمين التاريخ صراحةً في نافذة السياق', 'الانعكاس على هندسة التلقيح': 'أدرج السياق السابق ذا الصلة في التلقيح النظامي أو تاريخ المحادثة' },
            { 'المفهوم الخاطئ': '"النموذج يعرف التاريخ الحالي"', 'ما يحدث فعلاً': 'للنموذج تاريخ قطع تدريب ولا يعرف اليوم ما لم يُخبَر', 'الانعكاس على هندسة التلقيح': 'أدرج التاريخ الحالي في التلقيح النظامي لأي مهمة حساسة للوقت' },
            { 'المفهوم الخاطئ': '"درجة حرارة أعلى = مخرج أذكى"', 'ما يحدث فعلاً': 'درجة الحرارة تتحكم في عشوائية أخذ العيّنات لا في القدرة أو الدقة', 'الانعكاس على هندسة التلقيح': 'استخدم درجة حرارة منخفضة (0.0–0.3) للمهام التحليلية؛ أعلى للتنوع الإبداعي' },
            { 'المفهوم الخاطئ': '"يستطيع النموذج عد الأحرف بموثوقية"', 'ما يحدث فعلاً': 'حدود الرموز هي وحدات فرعية للكلمات؛ عد الأحرف أو الكلمات بدقة ليست مهارة أصيلة', 'الانعكاس على هندسة التلقيح': 'لا تعتمد على النموذج لعد الكلمات بدقة؛ استخدم المعالجة اللاحقة أو الكود' },
          ],
        },
        promptquorumBridge: {
          title: 'اختبار تأثيرات درجة الحرارة عبر نماذج متعددة على PromptQuorum',
          content: [
            '**تتصرف درجة الحرارة بشكل مختلف من نموذج إلى آخر، لذا اضبطها لكل نموذج ولكل مهمة.** قد يختلف مقدار تباين المخرجات بين قيم درجة الحرارة المنخفضة والعالية، وكذلك طول المخرجات، بين النماذج وبين أجيال النماذج. جرّب استفساراتك الخاصة عند عدة قيم لدرجة الحرارة قبل أن تعتمد قيمة افتراضية.',
            "باستخدام الإرسال متعدد النماذج في PromptQuorum يمكنك تشغيل تلقيح واحد على عدة نماذج معاً ومقارنة المخرجات جنباً إلى جنب. ولا تؤثر درجة الحرارة إلا في النماذج التي ما زالت تقبل هذا الإعداد.",
          ],
        },
        globalContext: {
          title: 'الاختلافات المعمارية لنماذج LLM حسب المنطقة',
          content: [
            '**تختلف عائلات نماذج LLM في بيانات التدريب والتحليل إلى رموز، وتختلف قواعد استخدامها من سوق إلى آخر.** إن فهم هذه الاختلافات جوهري للفرق التي تنشر نماذج عالمياً.',
            "**تنشر Qwen نماذج مفتوحة الأوزان مثل Qwen4-35B-A3B**، وتذكر بطاقة النموذج سياقاً أصلياً من 1,048,576 رمزاً وتصميماً هجيناً يجمع الانتباه الخطي والمتناثر. تختلف محلّلات الرموز بين عائلات النماذج، فقد يختلف عدد الرموز للنص الصيني أو الياباني أو الكوري نفسه. احسب بمحلّل النموذج الذي تستخدمه فعلاً.",
            "**تقدّم Mistral AI، ومقرها فرنسا، نموذجَي Mistral Small 4 وMistral Large 4.** تصف وثائقها Large 4 بأنه نموذج mixture-of-experts مفتوح الأوزان بسياق من مليون رمز وأكثر من 160 لغة. وتصرّح Mistral بأنها لا تكشف عن مجموعات بيانات التدريب، لذا تحقق من الامتثال للائحة GDPR وقانون الذكاء الاصطناعي الأوروبي في استخدامك أنت بدل استنتاجه من مقر الشركة.",
            "**تنشر DeepSeek نموذج DeepSeek-V4 بأوزان مفتوحة.** تصف بطاقة النموذج V4-Pro بأنه mixture-of-experts بإجمالي 1.6 تريليون معامل منها 49 ملياراً نشطة، وV4-Flash بإجمالي 284 ملياراً منها 13 ملياراً نشطة، مع سياق من مليون رمز وانتباه هجين. ونُشر أيضاً إصدار أحدث هو V4.1-Flash.",
          ],
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[الأساسيات: ما هي هندسة التلقيح؟](/ar/prompt-engineering/what-is-prompt-engineering) — كيفية تطبيق معرفة بنية LLM في التصميم المنهجي للتلقيحات',
            '[الأساسيات: نوافذ السياق — لماذا تنسى الذكاء الاصطناعي](/ar/prompt-engineering/context-windows-explained-why-ai-forgets) — تحليل معمّق لحدود نافذة السياق واستراتيجيات الاسترداد',
            '[الأساسيات: الرموز والتكاليف والحدود: اقتصاديات تلقيح الذكاء الاصطناعي](/ar/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — أسعار الرموز وحدود المعدل وتحسين التكاليف في GPT-6.3 Astra وClaude وGemini',
            '[الأساسيات: هلوسة الذكاء الاصطناعي — لماذا تخترع نماذج LLM الأشياء](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — كيف يُؤدي التنبؤ بالرموز وعدم استرجاع الحقائق إلى أخطاء الثقة',
            '[قيود الذكاء الاصطناعي: ما لا تستطيع نماذج LLM فعله](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — القيود البنيوية الثمانية المشتركة بين جميع نماذج LLM والحل الهندسي لكل منها',
          ],
        },
        howToStart: {
          title: 'كيف تفهم آلية عمل نماذج LLM',
          numberedItems: [
            '**ابدأ بالرموز: افهم أن نماذج LLM لا ترى حروفاً أو كلمات، بل ترى رموزاً (وحدات فرعية للكلمات)، عادةً 1–2 رمز لكل كلمة إنجليزية.** استخدم أداة تحليل رموز عبر الإنترنت (OpenAI) لعد الرموز في نص نموذجي. لاحظ كيف تتحول "ChatGPT" إلى "Chat" + "GPT"، وكيف يؤثر ذلك على الأسعار ونوافذ السياق.',
            '**تعلّم الطبقات الثلاث الرئيسية لبنية المحوّل: التضمينات والانتباه وإسقاط المخرج.** لا تحتاج إلى تطبيقها، لكن افهم مفاهيمياً: التضمينات تحوّل الرموز إلى متجهات، والانتباه يقارن جميع أزواج الرموز لفهم العلاقات، وإسقاط المخرج يُعيد التعيين إلى المفردات. يُفسّر هذا لماذا تفهم نماذج LLM السياق ولماذا تُهلوس.',
            '**افهم لماذا تُهلوس نماذج LLM: إنها تتنبأ بـ"الرموز التالية المحتملة" بناءً على أنماط بيانات التدريب لا "الحقائق الصحيحة".** عندما تحتوي بيانات التدريب على معلومات متضاربة أو شحيحة حول موضوع ما، قد يكون أفضل تخمين النموذج خاطئاً في بعض الأحيان. هذه خاصية أصيلة لا ثغرة قابلة للإصلاح.',
            "**جرّب درجة الحرارة وtop-p لترى كيف تُغيّر المخرج.** ولّد نصاً عند T=0.0 (حتمي) وT=0.7 (متنوع لكن متماسك) وT=1.5 (عشوائي). لاحظ أن T أعلى = تنوع أكبر. افهم أن top-p (أخذ عيّنات النواة) يُصفّي الرموز قليلة الاحتمال مما يُقلّل الهراء. جرّب ذلك على نموذج ذكاء اصطناعي محلي، لأن نماذج سحابية كثيرة ترفض هذه الإعدادات أو تتجاهلها.",
            '**افهم نوافذ السياق: النموذج "يرى" فقط نافذة ثابتة من الرموز الأخيرة.** نافذة 1.05M رمز لـGPT-6.3 Astra هي ~790,000 كلمة. المعلومات القديمة "تُنسى" لأنها تسقط خارج النافذة. يُفسّر هذا لماذا تتناقض نماذج LLM أحياناً مع معلومات سابقة في محادثة طويلة.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل تفهم نماذج LLM النص كالبشر؟',
              a: 'لا. لا تفهم نماذج LLM النص بالمعنى البشري. إنها تتنبأ بالرمز التالي الأكثر احتمالاً إحصائياً بناءً على الرموز السابقة، استناداً إلى الأنماط المتعلَّمة أثناء التدريب. لا يوجد فهم أو نية أو وعي — فقط توزيعات احتمالية موزونة على مفردات مؤلفة من حوالي 100,000–200,000 رمز.',
            },
            {
              q: 'ما هو الرمز في نموذج LLM؟',
              a: 'الرمز هو أصغر وحدة تعالجها نماذج LLM — حوالي 0.75 كلمة بالإنجليزية، وتختلف النسبة في اللغات الأخرى. تُحوَّل الكلمات والكلمات الفرعية وعلامات الترقيم والمسافات إلى رموز. تستخدم محلّلات tiktoken التي تنشرها OpenAI ترميز BPE (ترميز الأزواج الثنائية) لتقسيم النص إلى رموز. مستند من 1,000 كلمة يُصبح حوالي 1,300 رمز بالإنجليزية.',
            },
            {
              q: 'ما الذي تفعله درجة الحرارة في نموذج LLM؟',
              a: "درجة الحرارة تتحكم في مدى عشوائية أخذ النموذج عيّنات من توزيع احتمالاته. درجة الحرارة 0 دائماً تختار الرمز الأعلى احتمالاً (حتمي). درجة الحرارة 1.0 تأخذ عيّنات تناسبياً من التوزيع. فوق 1.5 تُسطّح التوزيع وتزيد مخاطر الهلوسة. معظم حالات الإنتاج تعمل بشكل أفضل بين 0.1 و0.7. لم تعد نماذج سحابية متقدمة كثيرة، منها Claude Opus 5.5 وGPT-6.3 Astra، تقبل درجة حرارة مخصصة، بينما تقبلها برامج الذكاء الاصطناعي المحلي.",
            },
            {
              q: 'لماذا يهم موضع المعلومات في التلقيح؟',
              a: "تستفيد النماذج عادةً من معلومات بداية السياق الطويل ونهايته أكثر من وسطه، وهو تأثير \"الضياع في المنتصف\" الذي وصفه Liu et al. (2023). في التلقيحات الطويلة ضع التعليمة الأهم في البداية وكرّر القيود الأساسية في النهاية.",
            },
            {
              q: 'ما هو RLHF وكيف يؤثر على مخرجات النموذج؟',
              a: 'التعلم بالتعزيز من التغذية الراجعة البشرية (RLHF) هو خطوة ما بعد التدريب حيث يُقيّم مُقيّمون بشريون مخرجات النموذج ويُدرَّب نموذج مكافأة على تلك التقييمات. يُضبَّط نموذج LLM الأساسي لتعظيم المكافأة. يُشكّل RLHF الرفض والنبرة والفائدة وسلوك السلامة — ولهذا تتصرف نماذج مختبرات مختلفة بشكل مختلف مع نفس التلقيح حتى مع درجات معيارية متشابهة.',
            },
            {
              q: 'ما الفرق بين نافذة السياق والذاكرة؟',
              a: 'نافذة السياق هي كل النص الذي يستطيع النموذج رؤيته أثناء استدعاء استدلال واحد — التلقيح النظامي والتاريخ والرسالة الحالية. إنها ليست ذاكرة مستمرة: عند انتهاء المحادثة، لا يحتفظ النموذج بشيء. GPT-6.3 Astra: 1,050,000 رمز. Claude Opus 5.5: 1,000,000 رمز. Gemini 4 Carbon: 1,048,576 رمز.',
            },
            {
              q: 'ما هو تأثير "الضياع في المنتصف" وكيف تتجنبه؟',
              a: "تأثير \"الضياع في المنتصف\" الذي وصفه Liu et al. (2023) هو تراجع في الأداء عندما تقع المعلومة المطلوبة في وسط سياق طويل بدل بدايته أو نهايته. للحد منه ضع التعليمات الحاسمة في التلقيح النظامي، وقدّم المحتوى الأهم، وكرّر القيد الأساسي في النهاية. ومع مجموعات المستندات الكبيرة جداً يكون التوليد المعزَّز بالاسترجاع (RAG) غالباً أفضل من إرسال كل شيء.",
            },
            {
              q: 'ما الفرق بين RLHF والذكاء الاصطناعي الدستوري؟',
              a: 'يستخدم RLHF مُقيّمين بشريين لتقييم المخرجات، ويُدرّب نموذج مكافأة، ويضبط نموذج LLM لتعظيم المكافأة. أما الذكاء الاصطناعي الدستوري الذي وصفته Anthropic عام 2022 فيقوم فيه النموذج بنقد إجاباته ومراجعتها وفق مبادئ مكتوبة، ثم يتعلم من أحكام تفضيل يصدرها الذكاء الاصطناعي، مما يتطلب تقييمات بشرية أقل بكثير بشأن الضرر.',
            },
            {
              q: 'ما الفرق المعماري بين GPT-6.3 Astra وClaude وGemini؟',
              a: 'الثلاثة نماذج LLM قائمة على المحوّل لكنها تختلف في الحجم وما بعد التدريب. GPT-6.3 Astra (OpenAI): 1,050,000 رمز. Claude Opus 5.5 (Anthropic): 1,000,000 رمز، وتقول Anthropic إن "دستوراً" مكتوباً يوجّه تدريبه. Gemini 4 Carbon (Google DeepMind): 1,048,576 رمز. أصبحت نوافذ السياق في الفئة العليا متقاربة، لذا فإن الفروق المهمة هي ما بعد التدريب والتكلفة والكمون والملاءمة لمهام مختلفة.',
            },
            {
              q: 'كم عدد رموز نص من 1000 كلمة؟',
              a: 'بالإنجليزية، 1,000 كلمة ≈ 1,300–1,350 رمز. تقريباً 1 رمز = 0.75 كلمة. أما اللغات الأخرى، ومنها الصينية واليابانية، فتختلف فيها النسبة، لذا احسب العدد بمحلّل نموذجك. يؤثر عدد الرموز مباشرةً على تكلفة الواجهة البرمجية واستهلاك نافذة السياق. تختلف أدوات التحليل إلى رموز باختلاف المزوّد: تذكر Anthropic أن مليون رمز يعادل نحو 555,000 كلمة على أداة التحليل الحالية لديها، أي نحو 1,800 رمز لكل 1,000 كلمة.',
            },
            {
              q: 'ما الفرق بين درجة الحرارة وtop-p؟',
              a: "درجة الحرارة تُحدّد أو تُسطّح توزيع الاحتمالات بأكمله — درجة الحرارة 0 = حتمي، 1.0 = قياسي، 2.0 = عشوائي جداً. Top-p (أخذ عيّنات النواة) يقصر أخذ العيّنات على أصغر مجموعة من الرموز التي يبلغ احتمالها التراكمي p — top-p 0.9 يعني \"أخذ عيّنات من الرموز التي تُشكّل 90% من كتلة الاحتمال\". لمعظم المهام، اضبط top-p (0.8–0.95) بدلاً من درجة الحرارة؛ درجة الحرارة أفضل تحفّظ للتحكم في الإبداع. لم تعد نماذج سحابية متقدمة كثيرة، منها Claude Opus 5.5 وGPT-6.3 Astra، تقبل درجة حرارة مخصصة، بينما تقبلها برامج الذكاء الاصطناعي المحلي.",
            },
            { q: "ماذا تعني نافذة سياق من 100 مليون رمز؟", a: "تعني أن النموذج يستطيع قراءة 100 مليون رمز في طلب واحد. وقد أعلنت Magic في أغسطس 2024 عن نموذج بحثي اسمه LTM-2-mini بهذه النافذة، وتقدّرها بنحو 10 ملايين سطر برمجي أو نحو 750 رواية. أما GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon فتوفر نحو مليون رمز، أي أقل بنحو 100 مرة. حجم النافذة يبيّن مقدار ما يتسع فيها لا مدى موثوقية استفادة النموذج من كل جزء." },
            { q: "كيف تؤثر الرموز في جودة الإجابات وطولها؟", a: "يتقاسم المدخل والإجابة نافذة السياق، ولكل نموذج أيضاً حد لطول المخرج: 128,000 رمز في GPT-6.3 Astra وClaude Opus 5.5. وقد يقطع الحد المنخفض للرموز الإجابة في منتصف الجملة. المدخلات الطويلة تكلّف أكثر وتستجيب أبطأ، وقد تتراجع الدقة مع امتلاء النافذة، لذا أرسل ما يلزم بدل كل شيء." },
            { q: "هل الرموز متجهات؟", a: "ليست متجهات بحد ذاتها. الرمز جزء من النص يمنحه المحلّل معرّفاً صحيحاً. وداخل النموذج يقابل كل معرّف تضمين، أي متجه من الأرقام، وتعمل طبقات المحوّل على هذه المتجهات. أي أن الرموز تُمثَّل بمتجهات." },
          ],
        },
        sources: {
          title: 'المصادر والقراءات الإضافية',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — الورقة الأصلية للمحوّل التي تُقدّم آلية الانتباه الذاتي الكامنة في جميع نماذج LLM الحديثة',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — دراسة تبيّن أن أداء النموذج يعتمد على موضع المعلومة المطلوبة في السياق الطويل',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — ورقة InstructGPT التي تُقدّم RLHF المطبّق على GPT-3، الأساس لـChatGPT ونماذج LLM المُوافقة الحديثة',
            '[OpenAI. Tokenizer Documentation](https://platform.openai.com/docs/guides/tokens) — دليل تفاعلي لعد الرموز وكيفية ترميز المُرمِّز للنص لنماذج GPT',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — ورقة Meta حول بنية Llama 3 ومجموعة التدريب المسبق البالغة نحو 15 تريليون رمز وخط ضبط التعليمات',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — بحث Anthropic حول استخدام "دستور" لتوجيه سلوك النموذج كبديل لـRLHF الخالص',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — تحليل تقني معمّق لـBPE وWordPiece وSentencePiece وخوارزميات التحليل إلى رموز الأخرى المستخدمة في نماذج LLM الحديثة',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — تحليل بنية وأداء نموذج حدّي بنافذة سياق 1M رمز',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — إعلان المطوّر عن النموذج البحثي ذي المئة مليون رمز",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — حدود السياق والمخرج الحالية في Claude",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — حدود السياق والمخرج في GPT-6.3 Astra",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — حدود السياق والمخرج في Gemini 4 Carbon",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — أطوال السياق الافتراضية للذكاء الاصطناعي المحلي",
          ],
        },
      },
    },
    fr: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-fr.webp',
      title: 'Comment fonctionnent vraiment les LLMs : tokens, attention et inférence',
      intro: 'Les grands modèles de langage prédisent le prochain token par distribution de probabilités — sans comprendre ni récupérer. Apprenez la tokenisation, l\'attention, le RLHF et les paramètres d\'inférence.',
      leadAnswerBlock: '**Un LLM découpe votre texte en tokens, les met en relation grâce à l’attention du transformer et prédit le token suivant à partir d’une distribution de probabilité, pas à pas. Seul, il ne vérifie aucun fait : il peut donc sembler sûr et se tromper.**',
      publishDate: '2026-03-30',
      seoTitle: "LLM : tokens, contexte et inférence, comment ça marche",
      metaDescription: "Comment fonctionne un LLM : tokens, attention, fenêtre de contexte, entraînement, inférence, et pourquoi bien des modèles cloud refusent la température.",
      educationalLevel: 'Beginner',
      dateModified: '2026-12-18',
      readTime: '12 min de lecture',
      primaryTerm: 'Grand modèle de langage (LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Idées reçues courantes sur les LLMs',
        description: 'Cinq idées reçues répandues sur le fonctionnement des grands modèles de langage et sur leurs capacités, avec des clarifications sur leur comportement réel.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Le modèle lit et comprend mon document', description: 'Le modèle traite des séquences de tokens et prédit des continuations — pas de compréhension de lecture. Indiquez explicitement ce que vous voulez extraire ; ne supposez pas que le modèle infère votre objectif.' },
          { '@type': 'ListItem', position: 2, name: 'Le modèle se souvient de notre dernière conversation', description: 'Chaque appel API est sans état ; l\'historique doit être explicitement inclus dans la fenêtre de contexte. Incluez le contexte précédent pertinent dans le system prompt ou l\'historique de conversation.' },
          { '@type': 'ListItem', position: 3, name: 'Le modèle connaît la date actuelle', description: 'Le modèle a une date de coupure d\'entraînement et ne sait pas quelle date il est sauf si on le lui dit. Injectez la date actuelle dans le system prompt pour les tâches sensibles à la date.' },
          { '@type': 'ListItem', position: 4, name: 'Température plus élevée = sortie plus intelligente', description: 'La température contrôle l\'aléatoire de l\'échantillonnage, pas la capacité ou la précision. Utilisez une température basse (0,0–0,3) pour les tâches analytiques ; plus élevée pour les variations créatives.' },
          { '@type': 'ListItem', position: 5, name: 'Le modèle peut compter les caractères de façon fiable', description: 'Les frontières des tokens sont des unités de sous-mots ; compter précisément les caractères ou les mots n\'est pas une compétence native. Ne vous fiez pas au modèle pour compter les mots précisément ; utilisez un post-traitement ou du code.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/fr/prompt-engineering/how-llms-actually-work',
        inLanguage: 'fr',
        headline: 'Comment fonctionnent vraiment les LLMs : tokens, attention et inférence',
        description: 'Les grands modèles de langage prédisent le prochain token par distribution de probabilités — sans comprendre ni récupérer. Apprenez la tokenisation, l\'attention, le RLHF et les paramètres d\'inférence.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['grands modèles de langage', 'architecture LLM', 'transformer', 'tokenisation', 'mécanisme d\'attention', 'RLHF', 'température', 'fenêtre de contexte', 'ingénierie de prompt', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenisation' },
        ],
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'Le diaporama ci-dessous couvre : la tokenisation convertit le texte en ID de jetons, comment fonctionne l\'attention du transformateur, l\'effet « perdu au milieu », les différences entre RLHF et préentraînement, et un tableau de référence des paramètres d\'inférence (température 0,0–2,0, top-p, max tokens). Télécharger le PDF comme carte de référence d\'architecture LLM.',
      sections: {
        definition: {
          title: 'Ce qu\'est vraiment un LLM',
          snippets: [
            { type: 'in-one-sentence', text: 'Un grand modèle de langage est un système statistique qui prédit le token suivant à partir de motifs appris à l\'entraînement : il n\'a ni base de faits à consulter, ni mémoire des conversations précédentes.' },
            { type: 'in-plain-terms', text: 'Ce n\'est pas un moteur de recherche mieux élevé, plutôt une autocomplétion extrêmement cultivée : elle produit les mots qui suivent d\'habitude. D\'où son brio en terrain connu et ses erreurs parfaitement assurées dès qu\'on en sort.' },
          ],
          content: [
            '**Un LLM (grand modèle de langage) est un réseau de neurones basé sur l\'architecture transformer, entraîné pour prédire le token le plus probable suivant une séquence de tokens en entrée — ce n\'est pas une base de données, un moteur de recherche ou un système de raisonnement.** Le modèle apprend des relations statistiques entre les tokens en traitant des centaines de milliards de mots issus de pages web, de livres, de code et d\'autres textes pendant l\'entraînement.',
            'Lorsque vous saisissez un prompt, le modèle convertit votre texte en une séquence d\'identifiants de tokens numériques, les fait passer à travers des dizaines de couches transformer et produit une distribution de probabilités sur l\'ensemble de son vocabulaire (typiquement 100 000 à 200 000 tokens). Il sélectionne un token dans cette distribution, l\'ajoute à la séquence et répète jusqu\'à générer un token d\'arrêt ou atteindre la limite de sortie.',
            'Cette architecture explique plusieurs comportements qui désorientent les utilisateurs : pourquoi les LLMs "[hallucinent](/fr/prompt-engineering/prompt-engineering-glossary#hallucination)" des faits plausibles mais faux (ils prédisent un texte probable, pas des vérités vérifiées), pourquoi ils peuvent échouer en arithmétique (patterns de tokens, pas de calcul réel), et pourquoi reformuler un prompt change la sortie (des séquences de tokens différentes déclenchent des distributions de probabilités différentes).',
          ],
          tableFormat: true,
          columns: ['Propriété', 'LLM', 'Logiciel classique'],
          rows: [
            { Propriété: 'Fonctionnement', LLM: 'Prédit le prochain token via des distributions de probabilités apprises', 'Logiciel classique': 'Exécute des instructions déterministes' },
            { Propriété: 'Déterminisme de la sortie', LLM: 'Probabiliste — la même entrée peut produire des sorties différentes', 'Logiciel classique': 'Déterministe — la même entrée produit toujours la même sortie' },
            { Propriété: 'Source de connaissance', LLM: 'Patterns encodés dans les poids du modèle pendant l\'entraînement', 'Logiciel classique': 'Lit depuis des bases de données ou des fichiers à l\'exécution' },
            { Propriété: 'Type d\'erreur', LLM: 'Confiant mais faux (hallucination)', 'Logiciel classique': 'Plantage ou code d\'erreur' },
            { Propriété: 'Mécanisme de mise à jour', LLM: 'Nécessite un réentraînement ou un fine-tuning', 'Logiciel classique': 'Modification du code ou mise à jour de la base de données' },
          ],
        },
        tldr: {
          title: 'Points clés',
          isTldr: true,
          items: [
            '**Les LLMs prédisent des tokens, pas des réponses.** Ils génèrent des séquences de texte statistiquement probables — pas des faits récupérés, des déductions logiques ou des informations vérifiées.',
            '**1 token ≈ 0,75 mot en anglais.** Un document de 1 000 mots utilise ~1 300 tokens. Le ratio diffère dans les autres langues.',
            "**La [température](/fr/prompt-engineering/prompt-engineering-glossary#temperature) arbitre entre créativité et déterminisme.** Température 0 = quasi déterministe. Température 1,0 = échantillonnage proportionnel. Au-delà de 1,5 = risque élevé d’hallucination. Beaucoup de modèles cloud ne l’acceptent plus.",
            '**Les [fenêtres de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) ne sont pas de la mémoire.** GPT-6.3 Astra : 1,05M tokens. Claude Opus 5.5 : 1M tokens. Gemini 4 Carbon : 1 M de tokens. Rien ne persiste entre les sessions.',
            "**La position compte.** Les modèles exploitent généralement mieux le début et la fin d’un long contexte que le milieu. Placez les consignes critiques au début et à la fin.",
            '**Le [RLHF](/fr/prompt-engineering/prompt-engineering-glossary#rlhf) façonne le comportement, pas les capacités.** Les refus, le ton et la serviabilité proviennent du fine-tuning post-entraînement — pas de l\'architecture de base.',
          ],
        },
        tokenization: {
          title: '[Tokenisation](/fr/prompt-engineering/prompt-engineering-glossary#tokenization) : comment le texte devient des nombres',
          content: [
            "**Avant de pouvoir traiter un texte, un LLM doit le convertir en une suite d’identifiants de tokens entiers : c’est la [tokenisation](/fr/prompt-engineering/prompt-engineering-glossary#tokenization).** Les tokenizers tiktoken publiés par OpenAI utilisent le Byte Pair Encoding (BPE), qui découpe le texte en sous-mots fréquents. Les autres fournisseurs ont leurs propres schémas : un même texte peut donc donner des décomptes différents.",
            "La tokenisation dépend de la langue. Le texte anglais représente en moyenne 1 token pour 0,75 mots. Les autres langues, dont le chinois et le japonais, suivent d’autres ratios et un même contenu peut demander plus de tokens, ce qui affecte le coût de l’API et l’utilisation de la fenêtre de contexte : comptez avec le tokenizer de votre modèle. Les exemples ci-dessous ont été comptés avec l’encodage o200k_base d’OpenAI. L’ancien encodage cl100k_base découpe « ChatGPT » en trois tokens et « 你好世界 » en cinq. Ces ratios ne sont que des ordres de grandeur et varient beaucoup selon le tokenizer.",
          ],
          tableFormat: true,
          columns: ['Texte d\'entrée', 'Tokens', 'Nombre de tokens'],
          rows: [
            { 'Texte d\'entrée': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Nombre de tokens': '4' },
            { 'Texte d\'entrée': '"Tokenization"', Tokens: '"Token", "ization"', 'Nombre de tokens': '2' },
            { 'Texte d\'entrée': '"ChatGPT"', Tokens: '"Chat", "GPT"', 'Nombre de tokens': '2' },
            { 'Texte d\'entrée': '"你好世界" (Bonjour monde, chinois)', Tokens: '"你好", "世界"', 'Nombre de tokens': '2' },
          ],
        },
        attention: {
          title: 'Comment fonctionne le mécanisme d\'attention transformer',
          content: [
            '**L\'architecture transformer utilise un mécanisme appelé self-attention pour déterminer dans quelle mesure chaque token doit « faire attention » à tous les autres tokens de la séquence lors du calcul de sa représentation.** Pour chaque token, le modèle calcule trois vecteurs — Query (Q), Key (K) et Value (V) — et calcule les scores d\'attention comme des produits scalaires entre Q et K, mis à l\'échelle et normalisés avec softmax.',
            'L\'attention multi-têtes exécute ce processus en parallèle sur plusieurs « têtes » — Llama 3.1 8B utilise 32 têtes d\'attention par couche, et les modèles frontier fermés ne publient pas leur nombre de têtes —, chacune apprenant différents patterns de relations. Certaines têtes se spécialisent dans les relations syntaxiques (sujet-verbe), d\'autres dans la similarité sémantique, d\'autres encore dans la coréférence (faire correspondre les pronoms aux noms).',
            "Conséquence pratique majeure : l’effet « lost in the middle ». Liu et al. (2023) ont observé que les performances baissent quand l’information utile se trouve au milieu d’un long contexte plutôt qu’au début ou à la fin. Règle pratique pour les longs prompts : placez les consignes critiques dans le system prompt et répétez la contrainte la plus importante à la fin de votre message.",
          ],
        },
        training: {
          title: 'Comment les LLMs sont entraînés : pré-entraînement et RLHF',
          content: [
            '**L\'entraînement des LLMs se déroule en deux phases distinctes : le pré-entraînement (apprendre les patterns du langage à partir de textes bruts) et l\'alignement post-entraînement (façonner le comportement grâce aux retours humains).** Ces phases produisent des capacités différentes et expliquent pourquoi les modèles de différents laboratoires se comportent différemment même avec des scores de benchmark similaires.',
            'Pendant le pré-entraînement, le modèle traite un corpus massif — Meta a publié un ordre de grandeur d\'environ 15 billions de tokens pour la famille Llama 3. OpenAI, Anthropic et Google DeepMind ne divulguent pas la taille du corpus de leurs modèles frontier fermés : tout chiffre avancé pour GPT-6.3 Astra, Claude Opus 5.5 ou Gemini 4 Carbon est donc une estimation et non une donnée publiée. L\'objectif est simple : prédire le prochain token. Aucune connaissance explicite n\'est stockée ; toutes les informations sont encodées comme des patterns statistiques dans les poids du modèle.',
            'L\'alignement post-entraînement — typiquement le Reinforcement Learning from Human Feedback (RLHF) ou ses variantes (RLAIF, DPO) — façonne le modèle en assistant utile. Des évaluateurs humains notent les sorties sur l\'utilité, l\'innocuité et l\'honnêteté. Un modèle de récompense est entraîné sur ces évaluations, et le LLM de base est ensuite fine-tuné pour maximiser la récompense. Le RLHF détermine le comportement de refus, le ton et les garde-fous de sécurité — pas l\'architecture de base.',
          ],
          items: [
            "**Pré-entraînement :** prédiction non supervisée du token suivant sur des données à l’échelle du web. Les motifs de la langue, des connaissances sur le monde et des raccourcis de raisonnement sont encodés dans les poids. Les modèles à poids ouverts vont d’environ 1 milliard à plus de 1 000 milliards de paramètres ; les modèles mixture-of-experts annoncent un total bien supérieur à ce qui est actif par token, comparez donc les paramètres actifs pour estimer le coût et le matériel.",
            '**Supervised Fine-Tuning (SFT) :** Le modèle est entraîné sur des paires instruction-réponse soigneusement sélectionnées pour se comporter comme un assistant plutôt que comme un simple prédicteur de texte.',
            "**RLHF / DPO :** les préférences humaines orientent le modèle vers des réponses utiles, inoffensives et honnêtes. Le DPO (Direct Preference Optimization), moins gourmand en calcul, a été utilisé pour les modèles Llama 3.",
            '**Constitutional AI (Anthropic) :** Anthropic entraîne Claude avec des principes écrits (une « constitution »). Dans ses travaux de 2022, un retour fourni par l’IA selon ces principes réduisait le besoin d’annotations humaines.',
          ],
        },
        inference: {
          title: 'Comment fonctionne l\'inférence : échantillonnage et décodage',
          content: [
            '**Pendant l\'inférence, le modèle génère la sortie token par token — calcule une distribution de probabilités sur l\'ensemble du vocabulaire et échantillonne selon les paramètres de décodage que vous contrôlez.** Les trois paramètres les plus importants sont la [température](/fr/prompt-engineering/prompt-engineering-glossary#temperature), le [top-p](/fr/prompt-engineering/prompt-engineering-glossary#top-p) (nucleus sampling) et le nombre maximum de tokens.',
            "L’inférence comporte deux phases. Au prefill, le modèle traite tout votre prompt d’un coup ; au décodage, il produit la réponse token par token. Un cache KV conserve les vecteurs key et value déjà calculés pour ne pas les recalculer à chaque nouveau token. Il accélère la génération mais occupe une mémoire qui croît avec la longueur du contexte : c’est pourquoi les longs contextes demandent plus de VRAM en IA locale.",
            "**Beaucoup de modèles cloud de pointe n’acceptent plus ces réglages.** Claude Opus 5.5 renvoie une erreur si la température, le top-p ou le top-k sont modifiés. OpenAI demande de retirer température et top-p pour GPT-6 Astra quand le raisonnement est actif. Selon Google, Gemini 3.6 et les versions suivantes ignorent les valeurs personnalisées. Le tableau concerne donc surtout les modèles d’IA locale dans Ollama, LM Studio ou llama.cpp et les API qui acceptent encore ces paramètres.",
          ],
          tableFormat: true,
          columns: ['Paramètre', 'Plage', 'Effet', 'Recommandé pour'],
          rows: [
            { Paramètre: 'Température', Plage: '0,0 – 2,0', Effet: 'Affûte (bas) ou aplatit (haut) la distribution de probabilités', 'Recommandé pour': '0 pour code/faits ; 0,7 pour textes ; 1,0 pour tâches créatives' },
            { Paramètre: 'Top-p (nucleus)', Plage: '0,0 – 1,0', Effet: 'Limite l\'échantillonnage aux tokens dont la probabilité cumulée atteint p', 'Recommandé pour': '0,9–0,95 pour la plupart des tâches ; 0,5 pour les sorties très contraintes' },
            { Paramètre: 'Top-k', Plage: '1 – taille du vocabulaire', Effet: 'Limite l\'échantillonnage aux k tokens suivants les plus probables', 'Recommandé pour': 'Peu utilisé ; le top-p est généralement préféré' },
            { Paramètre: 'Max tokens', Plage: '1 – limite du contexte', Effet: 'Arrêt strict de la longueur de sortie', 'Recommandé pour': 'Régler à 2× la longueur de sortie attendue pour éviter la troncature' },
            { Paramètre: 'Frequency penalty', Plage: '-2,0 – 2,0', Effet: 'Réduit la répétition des tokens déjà générés', 'Recommandé pour': '0,1–0,3 pour les longs documents ; 0 pour le code' },
          ],
        },
        contextWindowSection: {
          title: '[Fenêtres de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) : ce que le modèle peut voir',
          content: [
            '**La [fenêtre de contexte](/fr/prompt-engineering/prompt-engineering-glossary#context-window) est le nombre maximum de tokens que le modèle peut traiter en un seul appel d\'inférence — combinant le system prompt, l\'historique de conversation, les documents et le message utilisateur actuel.** Rien ne persiste entre les sessions ; le modèle repart à zéro à chaque fois.',
            'La taille de la fenêtre de contexte varie considérablement selon les modèles et affecte directement quels cas d\'usage sont pratiques :',
            "Les nombres de mots pour GPT-6.3 Astra, Gemini 4 Carbon et Llama sont des estimations à environ 0,75 mot anglais par token (le chiffre de Claude vient d’Anthropic) et les nombres de pages sont indicatifs. Les valeurs ci-dessus sont des maximums. En IA locale, on charge souvent moins : Ollama utilise par défaut 4k tokens sous 24 Gio de VRAM, 32k entre 24 et 48 Gio et 256k à partir de 48 Gio. Augmentez ce réglage avant d’envoyer de longs documents.",
          ],
          tableFormat: true,
          columns: ['Modèle', 'Fenêtre de contexte', 'Équivalent en mots approximatif', 'Limite pratique pour les documents'],
          rows: [
            { Modèle: 'GPT-6.3 Astra (OpenAI)', 'Fenêtre de contexte': '1 050 000 tokens', 'Équivalent en mots approximatif': '~790 000 mots', 'Limite pratique pour les documents': '~1 600 pages PDF' },
            { Modèle: 'Claude Opus 5.5 (Anthropic)', 'Fenêtre de contexte': '1 000 000 tokens', 'Équivalent en mots approximatif': '~555 000 mots', 'Limite pratique pour les documents': '~1 150 pages PDF' },
            { Modèle: 'Gemini 4 Carbon (Google DeepMind)', 'Fenêtre de contexte': '1 048 576 tokens', 'Équivalent en mots approximatif': '~786 000 mots', 'Limite pratique pour les documents': '~1 630 pages PDF' },
            { Modèle: 'Llama 3.1 8B (Meta, via Ollama)', 'Fenêtre de contexte': '128 000 tokens', 'Équivalent en mots approximatif': '~96 000 mots', 'Limite pratique pour les documents': '~200 pages PDF' },
          ],
        },
        implications: {
          title: 'Ce que cela signifie pour l\'ingénierie de prompt',
          content: [
            '**Comprendre l\'architecture des LLMs améliore directement la qualité des prompts — la position des tokens, la température, l\'utilisation de la fenêtre de contexte et la longueur de sortie ont toutes des effets mesurables sur la fiabilité des sorties.**',
          ],
          items: [
            "**Placez les consignes critiques en premier.** Le system prompt est traité avant tout message utilisateur. Une consigne enfouie au milieu d’un long prompt risque davantage d’être ignorée à cause de l’effet « lost in the middle ». Mettez contraintes et définition du rôle dans le system prompt.",
            '**La température est un réglage graduel, pas un interrupteur.** Si le modèle l’accepte : température 0 pour la génération de code et les tâches factuelles. 0,5–0,7 pour la génération de contenu. Au-dessus de 1,0, la diversité augmente mais le risque d\'hallucination aussi.',
            '**Le nombre de tokens affecte le coût et la latence de façon linéaire.** La tarification API est par token (entrée et sortie). Un system prompt de 10 000 tokens avec 100 utilisateurs quotidiens coûte 1 000 000 tokens/jour en entrée seule — compressez les instructions sans compromis.',
            '**Les modèles ne « savent » pas qu\'ils ont tort.** L\'hallucination est une propriété structurelle de la prédiction de tokens — le modèle produit ce qui est statistiquement probable, pas ce qui est vérifié. Validez toujours les affirmations factuelles pour les cas d\'usage à enjeux élevés.',
            '**Fenêtre de contexte ≠ qualité d\'attention.** Une fenêtre de contexte de 1 000 000 tokens ne signifie pas que le modèle accorde une attention égale aux 1 000 000 tokens. Pour les documents très longs, envisagez de les découper et de ne récupérer que les passages utiles (RAG) au lieu de tout envoyer.',
          ],
        },
        misconceptions: {
          itemHeadings: true,
          title: 'Idées reçues courantes sur les LLMs',
          content: ['**Ces idées reçues sur les LLMs sont répandues et conduisent fréquemment à des prompts mal conçus :**'],
          tableFormat: true,
          columns: ['Idée reçue', 'Ce qui se passe réellement', 'Implication pour l\'ingénierie de prompt'],
          rows: [
            { 'Idée reçue': '"Le modèle lit et comprend mon document"', 'Ce qui se passe réellement': 'Le modèle traite des séquences de tokens et prédit des continuations — pas de compréhension de lecture', 'Implication pour l\'ingénierie de prompt': 'Indiquez explicitement ce que vous voulez extraire ; ne supposez pas que le modèle infère votre objectif' },
            { 'Idée reçue': '"Le modèle se souvient de notre dernière conversation"', 'Ce qui se passe réellement': 'Chaque appel API est sans état ; l\'historique doit être explicitement inclus dans la fenêtre de contexte', 'Implication pour l\'ingénierie de prompt': 'Incluez le contexte précédent pertinent dans le system prompt ou l\'historique de conversation' },
            { 'Idée reçue': '"Le modèle connaît la date actuelle"', 'Ce qui se passe réellement': 'Le modèle a une date de coupure d\'entraînement et ne sait pas quelle date il est sauf si on le lui dit', 'Implication pour l\'ingénierie de prompt': 'Injectez la date actuelle dans le system prompt pour les tâches sensibles à la date' },
            { 'Idée reçue': '"Température plus élevée = sortie plus intelligente"', 'Ce qui se passe réellement': 'La température contrôle l\'aléatoire de l\'échantillonnage, pas la capacité ou la précision', 'Implication pour l\'ingénierie de prompt': 'Utilisez une température basse (0,0–0,3) pour les tâches analytiques ; plus élevée pour les variations créatives' },
            { 'Idée reçue': '"Le modèle peut compter les caractères de façon fiable"', 'Ce qui se passe réellement': 'Les frontières des tokens sont des unités de sous-mots ; compter précisément les caractères ou les mots n\'est pas une compétence native', 'Implication pour l\'ingénierie de prompt': 'Ne vous fiez pas au modèle pour compter les mots précisément ; utilisez un post-traitement ou du code' },
          ],
        },
        promptquorumBridge: {
          title: 'Tester les effets de température entre modèles dans PromptQuorum',
          content: [
            '**La température se comporte différemment d\'un modèle à l\'autre ; calibrez-la donc par modèle et par tâche.** L\'ampleur de la variation des sorties entre des températures basses et élevées, ainsi que leur longueur, peut différer d\'un modèle à l\'autre et d\'une génération de modèles à l\'autre. Essayez vos propres prompts à quelques valeurs de température avant de fixer une valeur par défaut.',
            "Avec l’envoi multimodèle de PromptQuorum, vous exécutez un prompt sur plusieurs modèles à la fois et comparez les réponses côte à côte. La température n’agit que sur les modèles qui acceptent encore ce réglage.",
          ],
        },
        globalContext: {
          title: 'Différences d\'architecture LLM par région',
          content: [
            '**Les familles de LLM diffèrent par leurs données d\'entraînement et leur tokenisation, et les règles qui encadrent leur usage varient selon le marché.** Comprendre ces différences est crucial pour les équipes déployant des modèles à l\'échelle mondiale.',
            "**Qwen publie des modèles à poids ouverts comme Qwen4-35B-A3B**, dont la fiche indique un contexte natif de 1 048 576 tokens et une attention hybride linéaire et clairsemée. Les tokenizers diffèrent d’une famille à l’autre : un même texte chinois, japonais ou coréen peut donner des décomptes différents. Comptez avec le tokenizer du modèle que vous utilisez réellement.",
            "**Mistral AI, établie en France, propose Mistral Small 4 et Mistral Large 4.** Sa documentation décrit Large 4 comme un modèle mixture-of-experts à poids ouverts, avec 1 million de tokens de contexte et plus de 160 langues. Mistral indique ne pas divulguer ses jeux de données d’entraînement : vérifiez la conformité au RGPD et au règlement européen sur l’IA pour votre propre déploiement au lieu de la déduire du siège du fournisseur.",
            "**DeepSeek publie DeepSeek-V4 en poids ouverts.** Sa fiche décrit V4-Pro comme un modèle mixture-of-experts de 1 600 milliards de paramètres au total dont 49 milliards activés, V4-Flash avec 284 milliards au total et 13 milliards activés, 1 million de tokens de contexte et une attention hybride. Un V4.1-Flash plus récent est aussi publié.",
          ],
        },
        relatedReading: {
          title: 'Lectures complémentaires',
          items: [
            '[Fondamentaux : Qu\'est-ce que l\'ingénierie de prompt ?](/fr/prompt-engineering/what-is-prompt-engineering) — comment appliquer les connaissances sur l\'architecture LLM à la conception systématique de prompts',
            '[Fondamentaux : Fenêtres de contexte expliquées — Pourquoi l\'IA oublie](/fr/prompt-engineering/context-windows-explained-why-ai-forgets) — exploration approfondie des limites des fenêtres de contexte et des stratégies de récupération',
            '[Fondamentaux : Tokens, coûts et limites : l\'économie du prompting IA](/fr/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — tarification des tokens, limites de débit et optimisation des coûts pour GPT-6.3 Astra, Claude et Gemini',
            '[Fondamentaux : Hallucinations IA expliquées — Pourquoi les LLMs inventent](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — comment la prédiction de tokens et l\'absence de récupération de faits conduisent à des erreurs de confiance',
          ],
        },
        howToStart: {
          title: 'Comment comprendre le fonctionnement des LLMs',
          numberedItems: [
            '**Commencez par les tokens : comprenez que les LLMs ne voient pas de lettres ni de mots, mais des tokens (unités de sous-mots), généralement 1 à 2 tokens par mot en anglais.** Utilisez un tokenizer en ligne (par exemple celui d\'OpenAI) pour compter les tokens dans un texte d\'exemple. Observez comment « ChatGPT » devient « Chat » + « GPT », et comment cela affecte la tarification et les fenêtres de contexte.',
            '**Apprenez les trois couches principales de l\'architecture transformer : embeddings, attention et projection de sortie.** Vous n\'avez pas besoin de l\'implémenter, mais comprenez conceptuellement : les embeddings convertissent les tokens en vecteurs, l\'attention compare toutes les paires de tokens pour comprendre les relations, la projection de sortie remappe vers le vocabulaire. Cela explique pourquoi les LLMs comprennent le contexte et pourquoi ils hallucinent.',
            '**Comprenez pourquoi les LLMs hallucinent : ils prédisent les « tokens suivants probables » à partir des motifs des données d\'entraînement, pas des « faits corrects ».** Lorsque les données d\'entraînement sont contradictoires ou rares sur un sujet, la meilleure estimation du modèle est parfois erronée. C\'est une propriété fondamentale, pas un bug corrigible. Réglez la température (T) basse pour les tâches factuelles, haute pour les tâches créatives.',
            "**Expérimentez avec la température et le top-p pour voir comment ils modifient la sortie.** Générez du texte à T=0.0 (déterministe), T=0.7 (varié mais cohérent) et T=1.5 (aléatoire). Un T plus élevé signifie plus de variation. Le top-p (nucleus sampling) filtre les tokens peu probables, réduisant les incohérences. Faites-le avec un modèle d’IA locale, car beaucoup de modèles cloud refusent ou ignorent ces réglages.",
            '**Comprenez les fenêtres de contexte : le modèle ne « voit » qu\'une fenêtre fixe des tokens les plus récents.** La fenêtre de 1,05M tokens de GPT-6.3 Astra équivaut à environ 790 000 mots. Les informations anciennes sont « oubliées » car elles tombent hors de la fenêtre. Cela explique pourquoi les LLMs contredisent parfois des informations antérieures dans une longue conversation.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquemment posées',
          faqs: [
            {
              q: 'Les LLMs comprennent-ils le texte comme les humains ?',
              a: 'Non. Les LLMs ne comprennent pas le texte au sens humain. Ils prédisent le prochain token statistiquement le plus probable sur la base des tokens précédents, selon des patterns appris pendant l\'entraînement. Il n\'y a ni compréhension, ni intention, ni conscience — seulement des distributions de probabilités pondérées sur un vocabulaire d\'environ 100 000 à 200 000 tokens.',
            },
            {
              q: 'Qu\'est-ce qu\'un token dans un LLM ?',
              a: 'Un token est la plus petite unité traitée par un LLM — environ 0,75 mot en anglais ; le ratio diffère dans les autres langues. Les mots, sous-mots, ponctuation et espaces deviennent tous des tokens. Les tokenizers tiktoken publiés par OpenAI utilisent le BPE (Byte Pair Encoding) pour diviser le texte en tokens. Un document de 1 000 mots représente environ 1 300 tokens en anglais.',
            },
            {
              q: 'Que fait la température dans un LLM ?',
              a: "La température contrôle avec quelle aléatoire le modèle échantillonne dans sa distribution de probabilités. Température 0 sélectionne toujours le token de probabilité maximale (déterministe). Température 1,0 échantillonne proportionnellement à la distribution. Au-dessus de 1,5, la distribution s'aplatit et le risque d'hallucination augmente. La plupart des cas d'usage en production fonctionnent mieux entre 0,1 et 0,7. Beaucoup de modèles cloud de pointe, dont Claude Opus 5.5 et GPT-6.3 Astra, n’acceptent plus de température personnalisée ; les moteurs d’IA locale, si.",
            },
            {
              q: 'Pourquoi la position des informations dans un prompt est-elle importante ?',
              a: "Les modèles exploitent généralement mieux le début et la fin d’un long contexte que le milieu : c’est l’effet « lost in the middle » décrit par Liu et al. (2023). Pour les longs prompts, placez la consigne la plus critique au début et répétez les contraintes clés à la fin.",
            },
            {
              q: 'Qu\'est-ce que le RLHF et comment affecte-t-il les sorties du modèle ?',
              a: 'Le Reinforcement Learning from Human Feedback (RLHF) est une étape post-entraînement où des évaluateurs humains notent les sorties du modèle et un modèle de récompense est entraîné sur ces évaluations. Le LLM de base est ensuite fine-tuné pour maximiser la récompense. Le RLHF façonne les refus, le ton, la serviabilité et le comportement de sécurité — c\'est pourquoi les modèles de différents laboratoires se comportent différemment sur le même prompt malgré des scores de benchmark similaires.',
            },
            {
              q: 'Quelle est la différence entre une fenêtre de contexte et la mémoire ?',
              a: 'La fenêtre de contexte englobe tout le texte que le modèle peut voir lors d\'un appel d\'inférence — system prompt, historique et message actuel. Ce n\'est pas de la mémoire persistante : lorsque la conversation se termine, le modèle ne retient rien. GPT-6.3 Astra : 1 050 000 tokens. Claude Opus 5.5 : 1 000 000 tokens. Gemini 4 Carbon : 1 048 576 tokens.',
            },
            {
              q: 'Qu\'est-ce que l\'effet « lost in the middle » et comment l\'éviter ?',
              a: "L’effet « lost in the middle », décrit par Liu et al. (2023), est une baisse de performance quand l’information utile se trouve au milieu d’un long contexte plutôt qu’au début ou à la fin. Pour le limiter, placez les consignes critiques dans le system prompt, l’essentiel au début et répétez la contrainte clé à la fin. Pour de très gros ensembles de documents, la génération augmentée par récupération (RAG) vaut souvent mieux que tout envoyer.",
            },
            {
              q: 'En quoi le RLHF diffère-t-il du Constitutional AI ?',
              a: 'Le RLHF est une technique post-entraînement où des évaluateurs humains notent les sorties, un modèle de récompense est entraîné et le LLM est fine-tuné pour maximiser la récompense. Avec le Constitutional AI, décrit par Anthropic en 2022, le modèle critique et révise ses réponses selon des principes écrits, puis apprend de jugements de préférence produits par une IA, ce qui demande bien moins d’annotations humaines sur la nocivité.',
            },
            {
              q: 'Quelle est la différence architecturale entre GPT-6.3 Astra, Claude et Gemini ?',
              a: 'Tous trois sont des LLMs basés sur transformer mais diffèrent par leur taille et leur post-entraînement. GPT-6.3 Astra (OpenAI) : 1 050 000 tokens. Claude Opus 5.5 (Anthropic) : 1 000 000 tokens, Anthropic indique qu’une « constitution » écrite guide son entraînement. Gemini 4 Carbon (Google DeepMind) : 1 048 576 tokens. Les fenêtres de contexte sont désormais proches dans le haut de gamme ; ce qui compte, c\'est le post-entraînement, le coût, la latence et l\'adéquation à chaque tâche.',
            },
            {
              q: 'Combien de tokens représentent 1 000 mots ?',
              a: 'En anglais, 1 000 mots représentent environ 1 300–1 350 tokens. Soit ~1 token = 0,75 mot. Les autres langues, dont le chinois et le japonais, ont d’autres ratios : comptez avec le tokenizer de votre modèle. Le nombre de tokens affecte directement le coût API et la consommation de la fenêtre de contexte. Les tokeniseurs varient selon le fournisseur : Anthropic indique que 1 M de tokens correspond à environ 555 000 mots avec son tokeniseur actuel, soit environ 1 800 tokens pour 1 000 mots.',
            },
            {
              q: 'Quelle est la différence entre la température et le top-p ?',
              a: "La température affûte ou aplatit l'ensemble de la distribution de probabilités — température 0 = déterministe, température 1,0 = standard, température 2,0 = très aléatoire. Le top-p (nucleus sampling) ne tire que parmi les tokens les plus probables, jusqu’à ce que leurs probabilités additionnées atteignent p. Pour la plupart des tâches, ajustez le top-p (0,8–0,95) plutôt que la température ; la température est mieux réservée au contrôle de la créativité. Beaucoup de modèles cloud de pointe, dont Claude Opus 5.5 et GPT-6.3 Astra, n’acceptent plus de température personnalisée ; les moteurs d’IA locale, si.",
            },
            { q: "Que signifie une fenêtre de contexte de 100 millions de tokens ?", a: "Qu’un modèle pourrait lire 100 millions de tokens en une seule requête. Magic, qui a annoncé en août 2024 un modèle de recherche nommé LTM-2-mini doté d’une telle fenêtre, l’évalue à environ 10 millions de lignes de code ou 750 romans. GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon offrent environ 1 million de tokens, soit 100 fois moins. La taille indique ce qui tient dans la fenêtre, pas la fiabilité avec laquelle le modèle en exploite chaque partie." },
            { q: "Comment les tokens influencent-ils la qualité et la longueur des réponses des LLM ?", a: "L’entrée et la réponse partagent la fenêtre de contexte, et chaque modèle plafonne aussi la sortie : 128 000 tokens pour GPT-6.3 Astra et Claude Opus 5.5. Une limite de tokens trop basse peut couper une réponse en pleine phrase. Les entrées longues coûtent plus cher et répondent plus lentement, et la précision peut baisser à mesure que la fenêtre se remplit : envoyez l’utile plutôt que tout." },
            { q: "Les tokens sont-ils des vecteurs ?", a: "Pas en eux-mêmes. Un token est un fragment de texte auquel le tokenizer attribue un identifiant entier. Dans le modèle, chaque identifiant est associé à un embedding, un vecteur de nombres, et les couches du transformer travaillent sur ces vecteurs. Les tokens sont donc représentés par des vecteurs." },
          ],
        },
        sources: {
          title: 'Sources et lectures complémentaires',
          items: [
            '[Vaswani et al., 2017. « Attention Is All You Need »](https://arxiv.org/abs/1706.03762) — le paper original sur le transformer introduisant le mécanisme de self-attention qui sous-tend tous les LLMs modernes',
            '[Liu et al., 2023. « Lost in the Middle: How Language Models Use Long Contexts »](https://arxiv.org/abs/2307.03172) — étude montrant que les performances dépendent de la place de l’information utile dans un long contexte',
            '[Ouyang et al., 2022. « Training language models to follow instructions with human feedback »](https://arxiv.org/abs/2203.02155) — le paper InstructGPT introduisant le RLHF appliqué à GPT-3, base de ChatGPT et des LLMs alignés modernes',
            '[OpenAI. Documentation du tokeniseur](https://platform.openai.com/docs/guides/tokens) — guide interactif sur le comptage des tokens et la façon dont le tokeniseur encode le texte pour les modèles GPT',
            '[Grattafiori et al., 2024. « The Llama 3 Herd of Models »](https://arxiv.org/abs/2407.21783) — paper de Meta sur l\'architecture Llama 3, le corpus de pré-entraînement d\'environ 15 billions de tokens et le pipeline d\'instruction-tuning',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — recherche d\'Anthropic sur l\'utilisation d\'une « constitution » pour guider le comportement du modèle comme alternative au RLHF pur',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — plongée technique dans BPE, WordPiece, SentencePiece et autres algorithmes de tokenisation des LLMs modernes',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — analyse d\'architecture et de performances d\'un modèle frontier avec une fenêtre de contexte de 1 M de tokens',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — documentation d\'entraînement de modèle open-source et analyse des choix architecturaux dans le développement de LLMs à grande échelle',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — recherche sur les alternatives à l\'attention transformer pure pour le traitement efficace des longs contextes',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — annonce du développeur sur le modèle de recherche à 100M de tokens",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — limites actuelles de contexte et de sortie de Claude",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — limites de contexte et de sortie de GPT-6.3 Astra",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — limites de contexte et de sortie de Gemini 4 Carbon",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — longueurs de contexte par défaut en IA locale",
          ],
        },
      },
    },
    ja: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-ja.webp',
      title: 'LLMは実際にどのように機能するか：トークン、注意、推論',
      intro: '大規模言語モデルは確率分布経由で次のトークンを予測します — 理解や取得ではなく。トークン化、注意、RLHF、推論パラメータを学んでください。',
      leadAnswerBlock: '**LLMはテキストをトークンに分割し、Transformerのアテンションで関係を捉え、確率分布から次のトークンを一つずつ予測します。それだけでは事実を調べないため、自信ありげでも誤ることがあります。**',
      publishDate: '2026-03-30',
      seoTitle: "LLMの仕組み：トークン・注意・推論をわかりやすく解説",
      metaDescription: "LLMの仕組みを解説。トークン化、アテンション、コンテキストウィンドウ、学習と推論の流れに加え、多くのクラウドモデルが温度指定を受け付けなくなった理由も整理します。",
      dateModified: '2026-12-18',
      readTime: '12分で読める',
      educationalLevel: 'Beginner',
      primaryTerm: '大規模言語モデル（LLM）',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '一般的なLLM誤解',
        description: '大規模言語モデルの仕組みとその能力についてよくある5つの誤解と、実際の挙動についての説明。',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'モデルが私のドキュメントを読んで理解します', description: 'モデルはトークンシーケンスを処理し、継続を予測します — 読解は行われません。何を抽出するかを明示的に述べてください；モデルが目的を推測することを想定しないでください。' },
          { '@type': 'ListItem', position: 2, name: 'モデルは私たちの最後の会話を覚えています', description: 'すべてのAPI呼び出しはステートレスです；履歴はコンテキストウィンドウに明示的に含める必要があります。システムプロンプトまたは会話履歴に関連する以前のコンテキストを含めてください。' },
          { '@type': 'ListItem', position: 3, name: 'モデルは今日の日付を知っています', description: 'モデルにはトレーニングカットオフがあり、伝えられない限り今日の日付を知りません。日付に敏感なタスクのシステムプロンプトに現在の日付を挿入してください。' },
          { '@type': 'ListItem', position: 4, name: 'より高い温度＝より賢い出力', description: '温度はサンプリングのランダム性を制御するものであり、能力や精度ではありません。分析タスクには低い温度（0.0～0.3）を、創造的なバリエーションにはより高い温度を使用してください。' },
          { '@type': 'ListItem', position: 5, name: 'モデルは確実に文字数を数えられる', description: 'トークン境界はサブワード単位です；正確な文字または単語数の計算はネイティブの能力ではありません。正確な単語数のカウントをモデルに依存せず、後処理またはコードを使用してください。' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ja/prompt-engineering/how-llms-actually-work',
        inLanguage: 'ja',
        headline: 'LLMは実際にどのように機能するか：トークン、注意、推論',
        description: '大規模言語モデルは確率分布経由で次のトークンを予測します — 理解や取得ではなく。トークン化、注意、RLHF、推論パラメータを学んでください。',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['大規模言語モデル', 'LLMアーキテクチャ', 'Transformer', 'トークン化', '注意メカニズム', 'RLHF', '温度', 'コンテキストウィンドウ', 'プロンプトエンジニアリング', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'トークン化' },
        ],
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: '以下のスライドデッキは次をカバーします：テキストをトークンIDに変換するトークン化、トランスフォーマーアテンションの仕組み、「中間で失われる」効果、RLHFと事前学習の違い、推論パラメータ参照表（温度0.0～2.0、Top-p、最大トークン数）。PDFをLLMアーキテクチャリファレンスカードとしてダウンロードしてください。',
      sections: {
        definition: {
          title: 'LLMが本当に何であるか',
          snippets: [
            { type: 'in-one-sentence', text: '大規模言語モデルとは、学習で獲得したパターンから次のトークンを予測する統計的なシステムであり、参照できる事実のデータベースも、過去の会話の記憶も持っていません。' },
            { type: 'in-plain-terms', text: '行儀のよい検索エンジンではありません。むしろ、桁外れに博識なオートコンプリートに近いものです。「普通はこう続く」語を出力するため、慣れた領域では見事に振る舞い、その境界を一歩出た途端に自信満々で間違えます。' },
          ],
          content: [
            '**LLM（大規模言語モデル）は、トランスフォーマーベースのニューラルネットワークで、与えられた入力シーケンスの最も可能性の高い次のトークンを予測するように訓練されています — データベース、検索エンジン、推論システムではありません。** このモデルは、トレーニング中にWebページ、書籍、コード、その他のテキストから数千億語を処理することで、トークン間の統計的な関係を学習します。',
            'プロンプトを入力すると、モデルはテキストを数値トークンIDのシーケンスに変換し、数十のトランスフォーマーレイヤーを通して渡し、そのボキャブラリー全体（通常100,000〜200,000トークン）上の確率分布を出力します。その分布からトークンを選択し、シーケンスに追加し、停止トークンが生成されるか出力制限に達するまで繰り返します。',
            'このアーキテクチャは、ユーザーを混乱させるいくつかの動作を説明します。なぜLLMは信じ得るが間違った事実「[幻覚](/ja/prompt-engineering/prompt-engineering-glossary#hallucination)」するのか（検証された真実ではなく、可能性の高いテキストを予測）、なぜ算術に失敗できるのか（トークンパターン、実際の計算ではない）、そしてなぜプロンプトを言い換えると出力が変わるのか（異なるトークンシーケンスが異なる確率分布をトリガー）。',
          ],
          tableFormat: true,
          columns: ['特性', 'LLM', '古典的なソフトウェア'],
          rows: [
            { '特性': '動作方法', 'LLM': '学習された確率分布経由で次のトークンを予測', '古典的なソフトウェア': '決定的な命令を実行' },
            { '特性': '出力の決定性', 'LLM': '確率的 — 同じ入力が異なる出力を生成できます', '古典的なソフトウェア': '決定的 — 同じ入力は常に同じ出力を生成' },
            { '特性': '知識の出所', 'LLM': 'トレーニング中にモデルウェイトに保存されたパターン', '古典的なソフトウェア': '実行時にデータベースまたはファイルから読み取ります' },
            { '特性': 'エラータイプ', 'LLM': '自信を持って、しかし間違って（幻覚）', '古典的なソフトウェア': 'クラッシュまたはエラーコード' },
            { '特性': '更新メカニズム', 'LLM': '再トレーニングまたはファインチューニングが必要', '古典的なソフトウェア': 'コード変更またはデータベース更新' },
          ],
        },

        tldr: {
          title: '重要なポイント',
          isTldr: true,
          items: [
            '**LLMはトークンを予測し、回答を予測しません。** これらは統計的に可能性の高いテキストシーケンスを生成します — 取得された事実、論理的推論、または検証された情報ではありません。',
            '**1トークン≈0.75英語単語。** 1,000語のドキュメントは〜1,300トークンを使用します。他の言語では比率が異なります。',
            "**[温度](/ja/prompt-engineering/prompt-engineering-glossary#temperature)は創造性と決定性のバランスを決めます。** 温度0はほぼ決定的、温度1.0は確率に比例したサンプリング、1.5超は幻覚のリスクが高くなります。多くのクラウドモデルは温度指定を受け付けなくなっています。",
            '**[コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)はメモリではありません。** GPT-6.3 Astra：105万トークン。Claude Opus 5.5：100万トークン。Gemini 4 Carbon：100万トークン。セッション間で何も保持されません。',
            "**位置が重要です。** モデルは一般に、長いコンテキストの中央よりも先頭と末尾の情報をうまく使います。重要な指示は最初と最後に置いてください。",
            '**[RLHF](/ja/prompt-engineering/prompt-engineering-glossary#rlhf)は動作を形作る、機能ではない。** 拒否、トーン、有用性はポストトレーニングの微調整から生じます — ベースアーキテクチャではなく。',
          ],
        },

        tokenization: {
          title: '[トークン化](/ja/prompt-engineering/prompt-engineering-glossary#tokenization)：テキストが数字になる方法',
          content: [
            "**LLMがテキストを処理するには、まず整数のトークンIDの並びに変換する必要があります。これを[トークン化](/ja/prompt-engineering/prompt-engineering-glossary#tokenization)と呼びます。** OpenAIが公開しているtiktokenトークナイザーはバイトペアエンコーディング（BPE）を使い、テキストをよく現れる部分単語に分割します。他社は独自の方式を使うため、同じ文章でもトークン数は異なることがあります。",
            "トークン化は言語に依存しています。英語のテキストは平均1トークンあたり0.75単語です。中国語や日本語などの他の言語では比率が異なり、同じ内容でより多くのトークンが必要になることがあります。APIコストとコンテキストウィンドウの使用量に影響するため、使うモデルのトークナイザーで数えてください。下の例はOpenAIのo200k_baseエンコーディングで数えたものです。以前のcl100k_baseでは「ChatGPT」は3トークン、「你好世界」は5トークンになります。これらの比率は大まかな目安で、トークナイザーによって大きく異なります。",
          ],
          tableFormat: true,
          columns: ['入力テキスト', 'トークン', 'トークン数'],
          rows: [
            { '入力テキスト': '"Hello, world!"', 'トークン': '"Hello", ",", " world", "!"', 'トークン数': '4' },
            { '入力テキスト': '"Tokenization"', 'トークン': '"Token", "ization"', 'トークン数': '2' },
            { '入力テキスト': '"ChatGPT"', 'トークン': '"Chat", "GPT"', 'トークン数': '2' },
            { '入力テキスト': '"你好世界"（こんにちは世界、中国語）', 'トークン': '"你好", "世界"', 'トークン数': '2' },
          ],
        },

        attention: {
          title: 'トランスフォーマー注意メカニズムがどのように機能するか',
          content: [
            '**トランスフォーマーアーキテクチャはセルフアテンションと呼ばれるメカニズムを使用して、シーケンス内のすべての他のトークンに「注意を払う」各トークンの程度を決定します。** 各トークンのために、モデルは3つのベクトル — クエリ（Q）、キー（K）、値（V） — を計算し、QとKのドット積として注意スコアを決定し、ソフトマックスでスケーリングと正規化します。',
            'マルチヘッド注意は複数の「ヘッド」にわたってこのプロセスを並列に実行します（Llama 3.1 8Bは1層あたり32個の注意ヘッドを使用します。クローズドなフロンティアモデルのヘッド数は公開されていません）。各ヘッドは異なる関係パターンを学習します。いくつかのヘッドは構文関係（主語-動詞）に専門化し、他は意味論的な類似性に、他は照応（代名詞を名詞に関連付ける）。',
            "実務上の重要な影響が「Lost in the Middle」効果です。Liu et al.（2023）は、必要な情報が長いコンテキストの先頭や末尾ではなく中央にあると性能が下がることを示しました。長いプロンプトでは目安として、重要な指示はシステムプロンプトに置き、最も大切な制約はメッセージの最後で繰り返してください。",
          ],
        },

        training: {
          title: 'LLMがトレーニングされる方法：事前トレーニングとRLHF',
          content: [
            '**LLMトレーニングは2つの明確に分離された段階で行われます。事前トレーニング（生のテキストから言語パターンを学習する）およびポストトレーニングアライメント（人的フィードバックを通じて動作を調整する）。** これらの段階は異なる機能を作成し、異なるラボからのモデルが同様のベンチマーク結果でも異なる反応をする理由を説明します。',
            '事前トレーニング中、モデルは大量のコーパスを処理します — MetaはLlama 3ファミリーについて約15兆トークンという数値を公表しています。OpenAI、Anthropic、Google DeepMindはクローズドなフロンティアモデルのコーパス規模を公開していないため、GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonについて挙げられる数値は公表値ではなく推定値です。目標は単純です。次のトークンを予測することです。明示的な知識は保存されません；すべての情報がモデルウェイトの統計的パターンとしてエンコードされます。',
            'ポストトレーニングアライメント — 通常、強化学習から人的フィードバック（RLHF）またはその変種（RLAIF、DPO） — がモデルを有用なアシスタントに形作ります。人間の評価者は、有用性、無害性、誠実さの出力を評価します。報酬モデルはこれらの評価で訓練され、ベースLLMはその後、報酬を最大化するために微調整されます。RLHFは拒否動作、トーン、セキュリティメカニズムを決定します — ベースアーキテクチャではなく。',
          ],
          items: [
            "**事前学習：** ウェブ規模のデータで次のトークンを教師なしで予測します。言語のパターン、世界知識、推論の近道がモデルの重みに蓄えられます。オープンウェイトモデルは約10億から1兆超のパラメータまであります。Mixture-of-Expertsモデルはトークンごとに稼働する数よりはるかに大きい総数を掲げるため、コストとハードウェアは稼働パラメータで比較してください。",
            '**教師ありファインチューニング（SFT）：** モデルは、純粋なテキスト予測器ではなくアシスタントとして動作するために、厳選された指示応答ペアで訓練されます。',
            "**RLHF / DPO：** 人の好みによって、有用で無害かつ誠実な出力へとモデルを導きます。DPO（Direct Preference Optimization）は計算負荷の小さい代替手法で、Llama 3モデルで使われました。",
            '**Constitutional AI（Anthropic）：** Anthropicは書面の原則（「憲法」）を使ってClaudeを訓練しています。2022年の研究では、その原則に基づくAIフィードバックにより、人間のラベルへの依存を減らしました。',
          ],
        },

        inference: {
          title: '推論がどのように機能するか：サンプリングと復号化',
          content: [
            '**推論中、モデルはトークンごとに出力を生成します — 語彙全体にわたって確率分布を計算し、制御するデコーディングパラメータに従ってそこから選択します。** 3つの主なパラメータは[温度](/ja/prompt-engineering/prompt-engineering-glossary#temperature)、[トップp](/ja/prompt-engineering/prompt-engineering-glossary#top-p)（核サンプリング）、最大トークンです。',
            "推論には2つの段階があります。prefillではプロンプト全体をまとめて処理し、decodeでは回答を1トークンずつ生成します。KVキャッシュは計算済みのkeyとvalueのベクトルを保持し、新しいトークンのたびに計算し直さないようにします。生成は速くなりますが、使うメモリはコンテキスト長とともに増えます。ローカルAIで長いコンテキストに多くのVRAMが必要な理由の一つです。",
            "**クラウドの最新モデルの多くは、これらの設定を受け付けなくなっています。** Claude Opus 5.5は温度、top-p、top-kを既定値から変えるとエラーを返します。OpenAIは、推論が有効なGPT-6 Astraでは温度とtop-pを外すよう案内しています。GoogleはGemini 3.6以降が独自の値を無視すると説明しています。そのため下の表が主に当てはまるのは、Ollama、LM Studio、llama.cppで動かすローカルAIモデルと、まだパラメータを受け付けるAPIです。",
          ],
          tableFormat: true,
          columns: ['パラメータ', '範囲', '効果', '推奨される用途'],
          rows: [
            { 'パラメータ': '温度', '範囲': '0.0 – 2.0', '効果': '確率分布を鋭くする（低）または平坦化する（高）', '推奨される用途': 'コード/事実については0；テキストについては0.7；創造的なタスクについては1.0' },
            { 'パラメータ': 'トップp（核）', '範囲': '0.0 – 1.0', '効果': 'サンプリングを、累積確率がpに達するトークンに制限', '推奨される用途': 'ほとんどのタスク0.9–0.95；非常に制限された出力については0.5' },
            { 'パラメータ': 'トップk', '範囲': '1 –ボキャブラリーサイズ', '効果': 'サンプリングを最も可能性の高い次のkトークンに制限', '推奨される用途': 'めったに使用されない；トップpは一般的に好まれます' },
            { 'パラメータ': '最大トークン', '範囲': '1 –コンテキスト制限', '効果': '出力長のハードストップ', '推奨される用途': '切断を避けるために、予想出力長の2×に設定' },
            { 'パラメータ': '頻度ペナルティ', '範囲': '-2.0 – 2.0', '効果': 'すでに生成されたトークンの繰り返しを低減', '推奨される用途': '長いドキュメント0.1–0.3；コード0' },
          ],
        },

        contextWindowSection: {
          title: '[コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)：モデルが見ることができるもの',
          content: [
            '**[コンテキストウィンドウ](/ja/prompt-engineering/prompt-engineering-glossary#context-window)は、単一の推論呼び出しでモデルが処理できる最大トークン数です — システムプロンプト、会話履歴、ドキュメント、現在のユーザーメッセージを組み合わせたもの。** セッション間で何も保持されません；モデルは毎回最初からリセットされます。',
            'コンテキストウィンドウのサイズはモデルによって大きく異なり、どのユースケースが実践的であるかに直接影響します。',
            "GPT-6.3 Astra、Gemini 4 Carbon、Llamaの単語数は1トークン約0.75英単語で見積もった値で（Claudeの値はAnthropicによる）、ページ数は目安です。上の数値はモデルの上限です。ローカルAIではより小さく読み込まれることが多く、Ollamaの既定値はVRAMが24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256kトークンです。長い文書を送る前に設定を引き上げてください。",
          ],
          tableFormat: true,
          columns: ['モデル', 'コンテキストウィンドウ', '概算単語相当', '実用的なドキュメント制限'],
          rows: [
            { 'モデル': 'GPT-6.3 Astra（OpenAI）', 'コンテキストウィンドウ': '1,050,000トークン', '概算単語相当': '〜790,000単語', '実用的なドキュメント制限': '〜1,600ページのPDF' },
            { 'モデル': 'Claude Opus 5.5（Anthropic）', 'コンテキストウィンドウ': '1,000,000トークン', '概算単語相当': '〜555,000単語', '実用的なドキュメント制限': '〜1,150ページのPDF' },
            { 'モデル': 'Gemini 4 Carbon（Google DeepMind）', 'コンテキストウィンドウ': '1,048,576トークン', '概算単語相当': '〜786,000単語', '実用的なドキュメント制限': '〜1,630ページのPDF' },
            { 'モデル': 'Llama 3.1 8B（Meta、Ollamaより）', 'コンテキストウィンドウ': '128,000トークン', '概算単語相当': '〜96,000単語', '実用的なドキュメント制限': '〜200ページのPDF' },
          ],
        },

        implications: {
          title: 'プロンプトエンジニアリングにとってこれが意味するもの',
          content: [
            '**LLMアーキテクチャを理解することは、プロンプト品質を直接向上させます — トークン位置、温度、コンテキストウィンドウ使用法、出力長は出力信頼性に測定可能な影響を与えます。**',
          ],
          items: [
            "**重要な指示を最初に置いてください。** システムプロンプトはユーザーのメッセージより前に処理されます。長いプロンプトの中央に埋もれた指示は、「Lost in the Middle」効果で見落とされやすくなります。制約や役割の定義はシステムプロンプトに書きましょう。",
            '**温度はオンオフスイッチではありません。** モデルが指定を受け付ける場合、コード生成と事実関連タスクには0。コンテンツ生成については0.5〜0.7。1.0を超えると、多様性が増加しますが、幻覚リスクは大幅に増加します。',
            '**トークン数はコストと遅延に線形に影響します。** APIの価格設定はトークンごとに行われます（入力と出力）。毎日100人が使う10,000トークンのシステムプロンプトは、入力だけで100万トークン/日かかります — 指示を容赦なく圧縮します。',
            '**モデルは彼らが間違っていることを「知らない」。** 幻覚はトークン予測の構造的特性です — モデルは統計的に可能性の高いもの、検証されたもの、ではなく、出力します。重要なアプリケーションでは、常に事実的な主張を検証します。',
            '**コンテキストウィンドウ≠注意品質。** 1,000,000トークンのコンテキストウィンドウは、モデルが同じように1,000,000トークンすべてに注意を払っていることを意味しません。非常に長いドキュメントでは、すべてを送るのではなく、分割して関連部分だけを取得する方法（RAG）を検討してください。',
          ],
        },

        misconceptions: {
          title: '一般的なLLM誤解',
          content: ['**これらのLLMに関する誤解は広く普及しており、しばしば不十分に設計されたプロンプトにつながります。**'],
          tableFormat: true,
          columns: ['誤解', '実際に何が起こるか', 'プロンプトエンジニアリングへの影響'],
          rows: [
            { '誤解': '"モデルが私のドキュメントを読んで理解します"', '実際に何が起こるか': 'モデルはトークンシーケンスを処理し、継続を予測します — 読む理解はありません', 'プロンプトエンジニアリングへの影響': '何を抽出するかを明示的に述べます；モデルが目的を推測することを想定しないでください' },
            { '誤解': '"モデルは私たちの最後の会話を覚えています"', '実際に何が起こるか': 'すべてのAPI呼び出しはステートレスです；履歴はコンテキストウィンドウに明示的に含まれる必要があります', 'プロンプトエンジニアリングへの影響': 'システムプロンプトまたは会話履歴に関連する以前のコンテキストを含めます' },
            { '誤解': '"モデルは今日の日付を知っています"', '実際に何が起こるか': 'モデルにはトレーニングカットオフがあり、今日の日付が伝えられない限り知りません', 'プロンプトエンジニアリングへの影響': '日付に敏感なタスクのシステムプロンプトに現在の日付を挿入してください' },
            { '誤解': '"より高い温度=より賢い出力"', '実際に何が起こるか': '温度はサンプリングのランダム性を制御し、能力やパフォーマンスではありません', 'プロンプトエンジニアリングへの影響': '分析タスクには低い温度（0.0–0.3）、創造的なバリエーションには高い温度を使用してください' },
            { '誤解': '"モデルは確実に文字を数えることができます"', '実際に何が起こるか': 'トークン境界はサブワードユニットです；正確な文字またはワード数はネイティブ機能ではありません', 'プロンプトエンジニアリングへの影響': 'モデルに正確なワード数を信頼しないでください；後処理またはコードを使用してください' },
          ],
        },

        promptquorumBridge: {
          title: 'PromptQuorumを使用したモデル全体の温度効果をテストします',
          content: [
            '**温度の効き方はモデルごとに異なるため、モデルとタスクごとに調整してください。** 低温度と高温度で出力がどれだけ変わるか、出力がどれだけ長くなるかは、モデルやモデル世代によって異なる場合があります。デフォルト値を決める前に、自分のプロンプトをいくつかの温度で試してください。',
            "PromptQuorumのマルチモデル実行を使うと、1つのプロンプトを複数のモデルに同時に送り、出力を並べて比較できます。温度が効くのは、この設定をまだ受け付けるモデルだけです。",
          ],
        },

        globalContext: {
          title: 'LLMアーキテクチャ地域別の違い',
          content: [
            '**LLMのモデル系列は学習データやトークン化の方法が異なり、利用に適用されるルールも市場ごとに異なります。** グローバルモデルを展開するチームにとって、これらの違いを理解することは重要です。',
            "**QwenはQwen4-35B-A3Bなどのオープンウェイトモデルを公開しています。** モデルカードには1,048,576トークンのネイティブコンテキストと、線形アテンションとスパースアテンションのハイブリッド構成が記載されています。トークナイザーはモデルファミリーごとに異なるため、同じ中国語、日本語、韓国語の文章でもトークン数は変わります。実際に使うモデルのトークナイザーで数えてください。",
            "**フランスに拠点を置くMistral AIは、Mistral Small 4とMistral Large 4を提供しています。** 公式ドキュメントはLarge 4を、100万トークンのコンテキストと160以上の言語に対応するオープンウェイトのMixture-of-Expertsモデルと説明しています。Mistralは学習データセットを開示しないと述べているため、GDPRやEU AI法への適合は所在地から推測せず、自社の運用ごとに確認してください。",
            "**DeepSeekはDeepSeek-V4をオープンウェイトで公開しています。** モデルカードによると、V4-Proは総パラメータ1.6兆、稼働490億のMixture-of-Expertsモデル、V4-Flashは総数2,840億、稼働130億で、100万トークンのコンテキストとハイブリッドアテンションを備えます。より新しいV4.1-Flashも公開されています。",
          ],
        },

        relatedReading: {
          title: '関連する読み物',
          items: [
            '[基礎：プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) — LLMアーキテクチャの知識を体系的なプロンプト設計に適用する方法',
            '[基礎：コンテキストウィンドウの説明 — AIが忘れる理由](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) — コンテキストウィンドウの制限と検索戦略への詳しい解説',
            '[基礎：トークン、コスト＆制限：AIプロンプティングの経済学](/ja/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — トークン価格設定、レート制限、およびGPT-6.3 Astra、Claude、Gemini全体のコスト最適化',
            '[基礎：AI幻覚が説明 — LLMなぜ物を作る](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — トークン予測と不足した事実検索がどのように信頼エラーに導くか',
          ],
        },

        howToStart: {
          title: 'LLMの仕組みを理解する方法',
          numberedItems: [
            '**トークンから始める：LLMは文字や単語ではなく、トークン（サブワード単位）を見ていることを理解してください。英語では通常1単語あたり1〜2トークンです。** オンラインのトークナイザー（OpenAIのものなど）を使ってサンプルテキストのトークン数を数えてください。「ChatGPT」が「Chat」＋「GPT」になる様子と、それが料金やコンテキストウィンドウにどう影響するかを確認してください。',
            '**Transformerアーキテクチャの3つの中核層（埋め込み、注意、出力射影）を学ぶ。** 実装する必要はありませんが、概念として理解してください：埋め込みはトークンをベクトルに変換し、注意はすべてのトークンペアを比較して関係性を理解し、出力射影は語彙に再マッピングします。これにより、LLMがなぜ文脈を理解し、なぜ幻覚を起こすのかが説明できます。',
            '**LLMがなぜ幻覚を起こすのかを理解する：訓練データのパターンに基づいて「起こりそうな次のトークン」を予測しているのであり、「正しい事実」を予測しているのではありません。** あるトピックについて訓練データが矛盾していたり乏しかったりすると、モデルの最良の推測が時に誤ることがあります。これは修正可能なバグではなく、根本的な性質です。事実に基づくタスクでは温度（T）を低く、創造的なタスクでは高く設定してください。',
            "**温度とtop-pを実験して、出力がどう変化するかを確認する。** T=0.0（決定的）、T=0.7（多様だが一貫性あり）、T=1.5（ランダム）でテキストを生成してください。Tが高いほど変動が大きくなります。top-p（核サンプリング）は起こりにくいトークンを除外し、無意味な出力を減らします。多くのクラウドモデルはこれらの設定を拒否するか無視するため、ローカルAIモデルで試してください。",
            '**コンテキストウィンドウを理解する：モデルは最近のトークンの固定されたウィンドウしか「見て」いません。** GPT-6.3 Astraの105万トークンウィンドウは約790,000語に相当します。古い情報はウィンドウの外に出るため「忘れられ」ます。これにより、LLMが長い会話の中で以前の情報と矛盾することがある理由が説明できます。',
          ],
        },

        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'LLMは人間のようにテキストを理解していますか？',
              a: 'いいえ。LLMは人間の意味でテキストを理解しません。彼らは、トレーニング中に学習したパターンに基づいて、以前のトークンに基づいて統計的に最も可能性の高い次のトークンを予測します。理解、意図、意識はありません — ボキャブラリーが約100,000〜200,000トークンである加重確率分布のみ。',
            },
            {
              q: 'LLMのトークンは何ですか？',
              a: 'トークンはLLMが処理する最小単位です — 英語では約0.75単語です。他の言語では比率が異なります。単語、部分単語、句読点、スペースはすべてトークンです。OpenAIが公開しているtiktokenトークナイザーは、BPE（バイトペアエンコーディング）でテキストをトークンに分割します。1,000語のドキュメントは英語で約1,300トークンを生成します。',
            },
            {
              q: 'LLMの温度は何をしますか？',
              a: "温度はモデルが確率分布からサンプリングする方法をランダムに制御します。温度0は最高確率トークンを常に選択します（決定的）。温度1.0は分布に比例してサンプル。1.5を超えると、分布が平坦化され、幻覚リスクが増加します。ほとんどの本番アプリケーションは0.1から0.7の間で最適に機能します。Claude Opus 5.5やGPT-6.3 Astraなど、多くのクラウドの最新モデルは独自の温度指定を受け付けません。ローカルAIの実行環境では指定できます。",
            },
            {
              q: 'プロンプトで情報の位置が重要なのはなぜですか？',
              a: "モデルは一般に、長いコンテキストの中央よりも先頭と末尾の情報をうまく使います。Liu et al.（2023）が示した「Lost in the Middle」効果です。長いプロンプトでは最も重要な指示を最初に置き、主な制約を最後に繰り返してください。",
            },
            {
              q: 'RLHFは何ですか、そしてそれはモデル出力にどのように影響しますか？',
              a: '強化学習から人的フィードバック（RLHF）は、人間の評価者がモデル出力を評価し、報酬モデルがこれらの評価で訓練されるポストトレーニングステップです。ベースLLMはその後、報酬を最大化するために微調整されます。RLHFは拒否の挙動、トーン、有用性、安全性を形作ります。そのため、ベンチマーク結果が似ていても、ラボが異なるモデルは同じプロンプトに違う反応をします。',
            },
            {
              q: 'コンテキストウィンドウとメモリの違いは何ですか？',
              a: 'コンテキストウィンドウは、推論呼び出し中にモデルが見ることができるすべてのテキストをカバーしています — システムプロンプト、履歴、現在のメッセージ。永続的なメモリではありません。会話が終わると、モデルは何も保持しません。GPT-6.3 Astra：1,050,000トークン。Claude Opus 5.5：1,000,000トークン。Gemini 4 Carbon：1,048,576トークン。',
            },
            {
              q: '「Lost in the Middle」効果は何ですか、そしてどのようにそれを避けますか？',
              a: "「Lost in the Middle」効果はLiu et al.（2023）が報告した現象で、必要な情報が長いコンテキストの先頭や末尾ではなく中央にあると性能が下がります。対策は、重要な指示をシステムプロンプトに置き、大切な内容を前半に配置し、主な制約を最後に繰り返すことです。文書量が非常に多い場合は、すべて送るより検索拡張生成（RAG）の方が適していることが多いです。",
            },
            {
              q: 'RLHFとConstitutional AIはどのように異なりますか？',
              a: 'RLHFは、人間の評価者がモデル出力を評価し、報酬モデルを訓練して、その報酬を最大化するようにLLMを微調整する事後学習の手法です。2022年にAnthropicが発表したConstitutional AIでは、モデルが書面の原則に照らして自分の回答を批評・修正し、その後AIによる選好判断から学習します。有害性に関する人間のラベルは大幅に少なくて済みます。',
            },
            {
              q: 'アーキテクチャのGPT-6.3 Astra、Claude、Geminiはどのように異なりますか？',
              a: '3つはすべてトランスフォーマーベースのLLMですが、スケールとポストトレーニングが異なります。GPT-6.3 Astra（OpenAI）：1,050,000トークン。Claude Opus 5.5（Anthropic）：1,000,000トークン、Anthropicは書面の「憲法」が訓練を方向づけるとしています。Gemini 4 Carbon（Google DeepMind）：1,048,576トークン。最上位クラスではコンテキストウィンドウが同程度になったため、重要な違いはポストトレーニング、コスト、遅延、タスクへの適合性です。',
            },
            {
              q: '1,000語のテキストにはいくつのトークンがありますか？',
              a: '英語では、1,000語は約1,300–1,350トークンに相当します。約1トークン= 0.75単語。中国語や日本語などの他の言語では比率が異なるため、使うモデルのトークナイザーで数えてください。トークン数はAPIコストとコンテキストウィンドウ消費に直接影響します。ただし、トークナイザーはベンダーごとに異なります。Anthropicは、現行のトークナイザーでは100万トークンが約555,000語に相当すると説明しており、これは1,000語あたり約1,800トークンです。',
            },
            {
              q: '温度とトップpの違いは何ですか？',
              a: "温度は全体の確率分布を鋭くまたは平坦化します — 温度0 =決定的、温度1.0 =標準、温度2.0 =非常にランダム。トップp（核サンプリング）は、累積確率がpに達する最小の トークン集合にサンプリングを制限します。ほとんどのタスク場合は温度ではなくトップpを調整することをお勧めします（0.8–0.95）；温度は創造性を制御するのに最適です。Claude Opus 5.5やGPT-6.3 Astraなど、多くのクラウドの最新モデルは独自の温度指定を受け付けません。ローカルAIの実行環境では指定できます。",
            },
            { q: "1億トークンのコンテキストウィンドウとはどういう意味ですか？", a: "1回のリクエストで1億トークンを読み込めるという意味です。2024年8月にこの規模の研究モデルLTM-2-miniを発表したMagicは、約1,000万行のコード、または小説約750冊分としています。GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonは約100万トークンで、およそ100分の1です。ウィンドウの大きさは入る量を示すもので、すべての部分を確実に活用できることは示しません。" },
            { q: "トークンは回答の品質や長さにどう影響しますか？", a: "入力と回答はコンテキストウィンドウを共有し、出力長にもモデルごとの上限があります。GPT-6.3 AstraとClaude Opus 5.5は128,000トークンです。最大トークン数を低く設定すると、回答が文の途中で切れることがあります。入力が長いほど費用がかかり応答も遅くなり、ウィンドウが埋まるにつれて精度が下がることもあるため、すべてではなく必要な内容を送ってください。" },
            { q: "トークンはベクトルですか？", a: "そのままではベクトルではありません。トークンはテキストの断片で、トークナイザーが整数IDを割り当てます。モデル内部では各IDに対応する埋め込み（数値のベクトル）が参照され、Transformer層はそのベクトルを処理します。つまりトークンはベクトルで表現されます。" },
          ],
        },

        sources: {
          title: 'ソースと詳細読み物',
          items: [
            '[Vaswani et al.、2017。「注意はすべてが必要です」](https://arxiv.org/abs/1706.03762) — セルフアテンションメカニズムを導入した元のTransformerペーパー。すべての現代的なLLMの基礎',
            '[Liu et al.、2023。「Lost in the Middle：言語モデルが長いコンテキストをどのように使用するか」](https://arxiv.org/abs/2307.03172) — 長いコンテキスト内で必要な情報がどこにあるかによって性能が変わることを示した研究',
            '[Ouyang et al.、2022。「人的フィードバックで指示に従うようにモデルをトレーニングすること」](https://arxiv.org/abs/2203.02155) — GPT-3にRLHFを導入したInstructGPTペーパー。ChatGPTと最新のアライン済みLLMの基礎',
            '[OpenAI。トークナイザードキュメンテーション](https://platform.openai.com/docs/guides/tokens) — トークン計数とGPTモデルのトークン化の仕組みへの対話的なガイド',
            '[Grattafiori et al.、2024。「The Llama 3 Herd of Models」](https://arxiv.org/abs/2407.21783) — Llama 3アーキテクチャ、約15兆トークンの事前学習コーパス、Instruction-TuningパイプラインについてのMetaのペーパー',
            '[Anthropic。Constitutional AI：AIフィードバックからの無害性](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — 純粋なRLHFの代替として、モデル動作をガイドするための「憲法」を使用することについてのAnthropicの研究',
            '[HuggingFace。トークナイザーライブラリ＆要約](https://huggingface.co/docs/transformers/main/tokenizer_summary) — BPE、WordPiece、SentencePiece、その他の最新LLMトークン化アルゴリズムへの技術的な深い洞察',
            '[Google DeepMind。Gemini 1.5技術レポート](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — 100万トークンコンテキストウィンドウを持つフロンティアモデルのアーキテクチャとパフォーマンス分析',
            '[EleutherAI。GPT-NeoX-20B：オープンソースの自己回帰言語モデル](https://arxiv.org/abs/2204.06745) — オープンソースモデルトレーニングドキュメンテーションおよびLLM開発での建築決定の分析',
            '[Fu et al.、2023。「Hungry Hungry Hippos: Towards Language Modeling with State Space Models」](https://arxiv.org/abs/2212.14052) — 効率的な長コンテキスト処理のための純粋なTransformer注意への別案についての研究',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 1億トークンの研究モデルに関する開発元の発表",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claudeの現行のコンテキストと出力の上限",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astraのコンテキストと出力の上限",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbonのコンテキストと出力の上限",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — ローカルAIの既定コンテキスト長",
          ],
        },
      },
    },
    zh: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-zh.webp',
      title: '大型语言模型实际如何工作：令牌、注意力与推理',
      intro: '大型语言模型通过概率分布预测下一个令牌——而非理解或检索。学习令牌化、注意力机制、RLHF和推理参数。',
      leadAnswerBlock: '**LLM先把文本切分成令牌，用Transformer注意力机制建立令牌之间的联系，再根据概率分布逐个预测下一个令牌。它本身并不查证事实，因此可能语气肯定却仍然出错。**',
      publishDate: '2026-03-30',
      seoTitle: "LLM工作原理详解：令牌、注意力、上下文与推理机制",
      metaDescription: "全面解析大语言模型如何工作：令牌化、注意力机制、上下文窗口、训练与推理，并说明为什么许多云端模型已不再接受温度设置，以及本地AI运行时的默认上下文长度和常见误区。",
      dateModified: '2026-12-18',
      readTime: '12分钟阅读',
      educationalLevel: 'Beginner',
      primaryTerm: '大型语言模型（LLM）',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '常见的LLM误解',
        description: '关于大型语言模型工作原理及其能力的五个常见误解，并附有对实际行为的澄清说明。',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '模型读取并理解我的文档', description: '模型处理令牌序列并预测延续——没有阅读理解。明确说明需要提取什么；不要假设模型会推断目标。' },
          { '@type': 'ListItem', position: 2, name: '模型记得我们上次的对话', description: '每个API调用都是无状态的；历史记录必须明确包含在上下文窗口中。在系统提示或对话历史中包含相关的先前上下文。' },
          { '@type': 'ListItem', position: 3, name: '模型知道今天的日期', description: '模型有训练截止日期，除非被告知否则不知道今天的日期。在系统提示中插入当前日期用于日期敏感任务。' },
          { '@type': 'ListItem', position: 4, name: '更高的温度=更聪明的输出', description: '温度控制采样随机性，而非能力或准确性。分析任务使用低温度（0.0–0.3）；创意变体使用较高温度。' },
          { '@type': 'ListItem', position: 5, name: '模型可以可靠地计算字符数', description: '令牌边界是子词单元；精确的字符或单词计数不是原生能力。不要依赖模型进行精确的字数统计；使用后处理或代码。' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/how-llms-actually-work',
        inLanguage: 'zh',
        headline: '大型语言模型实际如何工作：令牌、注意力与推理',
        description: '大型语言模型通过概率分布预测下一个令牌——而非理解或检索。学习令牌化、注意力机制、RLHF和推理参数。',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['大型语言模型', 'LLM架构', 'Transformer', '令牌化', '注意力机制', 'RLHF', '温度', '上下文窗口', '提示工程', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: '令牌化' },
        ],
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: '以下幻灯片涵盖：标记化如何将文本转换为标记ID、转换器注意力如何运作、"中间遗失"效果、RLHF与预训练的区别、推理参数参考表（温度0.0-2.0、Top-p、最大标记数）。下载PDF作为LLM架构参考卡。',
      sections: {
        definition: {
          title: 'LLM究竟是什么',
          snippets: [
            { type: 'in-one-sentence', text: '大语言模型是一个统计系统，它依据训练中习得的模式预测下一个 token——它没有可供查阅的事实数据库，也不保留此前对话的记忆。' },
            { type: 'in-plain-terms', text: '它不是一个更有礼貌的搜索引擎，更像一个博览群书的自动补全：它给出的是「通常会接在后面」的词。这也解释了为什么它在熟悉的领域表现出色，一旦越过边界就会笃定地出错。' },
          ],
          content: [
            '**LLM（大型语言模型）是基于Transformer的神经网络，经过训练以预测给定输入序列中最可能出现的下一个令牌——它不是数据库、搜索引擎或推理系统。** 该模型通过在训练期间处理来自网页、书籍、代码和其他文本的数千亿个词汇，学习令牌之间的统计关系。',
            '当您输入提示时，模型将您的文本转换为数字令牌ID序列，通过数十个Transformer层传递，并输出整个词汇表（通常100,000至200,000个令牌）的概率分布。它从该分布中选择一个令牌，将其附加到序列中，然后重复此过程，直到生成停止令牌或达到输出限制。',
            '这种架构解释了令用户困惑的几种行为：为什么LLM会"[幻觉](/zh/prompt-engineering/prompt-engineering-glossary#hallucination)"（预测可能的文本而非经过验证的事实）、为什么算术可能失败（令牌模式，而非实际计算），以及为什么重新表述提示会改变输出（不同的令牌序列触发不同的概率分布）。',
          ],
          tableFormat: true,
          columns: ['特性', 'LLM', '传统软件'],
          rows: [
            { '特性': '工作方式', 'LLM': '通过学习到的概率分布预测下一个令牌', '传统软件': '执行确定性指令' },
            { '特性': '输出确定性', 'LLM': '概率性——相同输入可能产生不同输出', '传统软件': '确定性——相同输入始终产生相同输出' },
            { '特性': '知识来源', 'LLM': '训练期间存储在模型权重中的模式', '传统软件': '在运行时从数据库或文件中读取' },
            { '特性': '错误类型', 'LLM': '自信但错误（幻觉）', '传统软件': '崩溃或错误代码' },
            { '特性': '更新机制', 'LLM': '需要重新训练或微调', '传统软件': '代码更改或数据库更新' },
          ],
        },

        tldr: {
          title: '核心要点',
          isTldr: true,
          items: [
            '**LLM预测令牌，而非答案。** 它们生成统计上可能的文本序列——不是检索到的事实、逻辑推理或经过验证的信息。',
            '**1个令牌≈0.75个英语单词。** 1,000词的文档使用约1,300个令牌。其他语言的比例有所不同。',
            "**[温度](/zh/prompt-engineering/prompt-engineering-glossary#temperature)决定创意与确定性的取舍。** 温度0接近确定性，温度1.0按概率比例采样，超过1.5幻觉风险很高。许多云端模型已不再接受该设置。",
            '**[上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)不是记忆。** GPT-6.3 Astra：105万令牌。Claude Opus 5.5：100万令牌。Gemini 4 Carbon：100万令牌。会话之间不保留任何内容。',
            "**位置很重要。** 模型通常更善于利用长上下文开头和结尾的信息，而不是中间部分。请把关键指令放在开头和结尾。",
            '**[RLHF](/zh/prompt-engineering/prompt-engineering-glossary#rlhf)塑造行为，而非能力。** 拒绝、语气和有用性来自训练后微调——而非基础架构。',
          ],
        },

        tokenization: {
          title: '[令牌化](/zh/prompt-engineering/prompt-engineering-glossary#tokenization)：文本如何变为数字',
          content: [
            "**LLM处理文本之前，必须先把它转换为整数令牌ID序列，这一过程称为[令牌化](/zh/prompt-engineering/prompt-engineering-glossary#tokenization)。** OpenAI公开的tiktoken分词器使用字节对编码（BPE），把文本切分为常见的子词单元。其他厂商采用各自的方案，因此同一段文本的令牌数可能不同。",
            "令牌化取决于语言。英文文本平均每0.75个单词对应1个令牌。中文、日文等其他语言的比例不同，同样的内容可能需要更多令牌，从而影响API成本和上下文窗口使用，因此请用所用模型的分词器计数。下表示例使用OpenAI的o200k_base编码计数。较早的cl100k_base编码会把\"ChatGPT\"切成3个令牌，把\"你好世界\"切成5个。这些比例只是粗略的经验值，不同分词器差别很大。",
          ],
          tableFormat: true,
          columns: ['输入文本', '令牌', '令牌数量'],
          rows: [
            { '输入文本': '"Hello, world!"', '令牌': '"Hello", ",", " world", "!"', '令牌数量': '4' },
            { '输入文本': '"Tokenization"', '令牌': '"Token", "ization"', '令牌数量': '2' },
            { '输入文本': '"ChatGPT"', '令牌': '"Chat", "GPT"', '令牌数量': '2' },
            { '输入文本': '"你好世界"（中文问候）', '令牌': '"你好", "世界"', '令牌数量': '2' },
          ],
        },

        attention: {
          title: 'Transformer注意力机制如何工作',
          content: [
            '**Transformer架构使用一种称为自注意力的机制来确定每个令牌在计算其表示时应"关注"序列中所有其他令牌的程度。** 对于每个令牌，模型计算三个向量——查询（Q）、键（K）和值（V）——并将注意力分数计算为Q和K的点积，用softmax进行缩放和归一化。',
            '多头注意力在多个"头"上并行运行此过程（Llama 3.1 8B 每层使用 32 个注意力头；闭源前沿模型的注意力头数量并未公开），每个头学习不同的关系模式。一些头专注于句法关系（主语-动词），其他头关注语义相似性，还有一些关注共指（将代词与名词关联）。',
            "一个重要的实际影响是\"Lost in the Middle\"效应。Liu et al.（2023）发现，当相关信息位于长上下文中间而不是开头或结尾时，模型表现会下降。处理长提示的经验做法是：把关键指令放在系统提示中，并在消息末尾重复最重要的约束。",
          ],
        },

        training: {
          title: 'LLM如何训练：预训练与RLHF',
          content: [
            '**LLM训练分两个明确阶段进行：预训练（从原始文本学习语言模式）和训练后对齐（通过人类反馈调整行为）。** 这两个阶段产生不同的能力，并解释了为什么不同实验室的模型即使在类似的基准结果下也有不同的反应。',
            '在预训练期间，模型处理大量语料库——Meta 公布 Llama 3 系列的预训练语料约为 15 万亿个令牌。OpenAI、Anthropic 和 Google DeepMind 均未公开其闭源前沿模型的语料规模，因此关于 GPT-6.3 Astra、Claude Opus 5.5 或 Gemini 4 Carbon 的任何数字都是估计值，而非公布数据。目标很简单：预测下一个令牌。不存储显式知识；所有信息都作为统计模式编码在模型权重中。',
            '训练后对齐——通常是来自人类反馈的强化学习（RLHF）或其变体（RLAIF、DPO）——将模型塑造为有用的助手。人类评估者根据有用性、无害性和诚实性对输出进行评分。在这些评分上训练奖励模型，然后对基础LLM进行微调以最大化奖励。RLHF决定拒绝行为、语气和安全机制——而非基础架构。',
          ],
          items: [
            "**预训练：** 在网络规模数据上进行无监督的下一个令牌预测，把语言模式、世界知识和推理捷径编码进模型权重。开放权重模型的参数量约从10亿到超过1万亿；混合专家（MoE）模型标称的总参数远高于每个令牌实际激活的数量，估算成本和硬件时应比较激活参数。",
            '**监督微调（SFT）：** 在精心策划的指令-响应对上训练模型，使其表现得像助手而非纯文本预测器。',
            "**RLHF / DPO：** 人类偏好引导模型给出有用、无害且诚实的输出。DPO（直接偏好优化）是计算开销更低的替代方法，Llama 3系列使用了它。",
            '**Constitutional AI（Anthropic）：** Anthropic用一套书面原则（"宪法"）训练Claude。其2022年的研究用依据这些原则的AI反馈，减少了对人类标注的依赖。',
          ],
        },

        inference: {
          title: '推理如何工作：采样与解码',
          content: [
            '**在推理过程中，模型逐令牌生成输出——计算整个词汇表的概率分布，并根据您控制的解码参数从中选择。** 三个主要参数是[温度](/zh/prompt-engineering/prompt-engineering-glossary#temperature)、[Top-p](/zh/prompt-engineering/prompt-engineering-glossary#top-p)（核采样）和最大令牌数。',
            "推理分为两个阶段。预填充（prefill）阶段一次处理整个提示；解码（decode）阶段逐个令牌生成回答。KV缓存保存已经算出的key和value向量，避免每生成一个新令牌就重算。它能加快生成，但占用的内存随上下文长度增长，这也是本地AI处理长上下文需要更多显存的原因之一。",
            "**许多云端前沿模型已不再接受这些设置。** Claude Opus 5.5在温度、top-p或top-k不是默认值时会返回错误。OpenAI要求在启用推理的GPT-6 Astra中去掉温度和top-p。Google表示Gemini 3.6及更新模型会忽略自定义值。因此下表主要适用于在Ollama、LM Studio或llama.cpp中运行的本地AI模型，以及仍接受这些参数的API。",
          ],
          tableFormat: true,
          columns: ['参数', '范围', '效果', '推荐用途'],
          rows: [
            { '参数': '温度', '范围': '0.0 – 2.0', '效果': '锐化（低）或平坦化（高）概率分布', '推荐用途': '代码/事实为0；文本为0.7；创意任务为1.0' },
            { '参数': 'Top-p（核）', '范围': '0.0 – 1.0', '效果': '将采样限制在累积概率达到p的令牌上', '推荐用途': '大多数任务0.9–0.95；高度受限输出为0.5' },
            { '参数': 'Top-k', '范围': '1至词汇表大小', '效果': '将采样限制在最可能的k个下一个令牌', '推荐用途': '很少使用；Top-p通常更受欢迎' },
            { '参数': '最大令牌数', '范围': '1至上下文限制', '效果': '输出长度的硬性停止', '推荐用途': '设置为预期输出长度的2倍以避免截断' },
            { '参数': '频率惩罚', '范围': '-2.0 – 2.0', '效果': '减少已生成令牌的重复', '推荐用途': '长文档0.1–0.3；代码为0' },
          ],
        },

        contextWindowSection: {
          title: '[上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)：模型能看到什么',
          content: [
            '**[上下文窗口](/zh/prompt-engineering/prompt-engineering-glossary#context-window)是模型在单次推理调用中能处理的最大令牌数——包括系统提示、对话历史、文档和当前用户消息的组合。** 会话之间不保留任何内容；模型每次都从头开始。',
            '上下文窗口大小因模型而异，直接影响哪些使用场景是可行的：',
            "GPT-6.3 Astra、Gemini 4 Carbon 和 Llama 的词数按每个令牌约0.75个英语单词估算（Claude 的数字来自 Anthropic），页数仅为粗略参考。以上数值是模型上限。本地AI实际加载的往往更小：Ollama默认在显存低于24 GiB时使用4k令牌，24至48 GiB时为32k，48 GiB及以上为256k。发送长文档前请调高该设置。",
          ],
          tableFormat: true,
          columns: ['模型', '上下文窗口', '近似单词当量', '实际文档限制'],
          rows: [
            { '模型': 'GPT-6.3 Astra（OpenAI）', '上下文窗口': '1,050,000令牌', '近似单词当量': '约790,000词', '实际文档限制': '约1,600页PDF' },
            { '模型': 'Claude Opus 5.5（Anthropic）', '上下文窗口': '1,000,000令牌', '近似单词当量': '约555,000词', '实际文档限制': '约1,150页PDF' },
            { '模型': 'Gemini 4 Carbon（Google DeepMind）', '上下文窗口': '1,048,576令牌', '近似单词当量': '约786,000词', '实际文档限制': '约1,630页PDF' },
            { '模型': 'Llama 3.1 8B（Meta，通过Ollama）', '上下文窗口': '128,000令牌', '近似单词当量': '约96,000词', '实际文档限制': '约200页PDF' },
          ],
        },

        implications: {
          title: '这对提示工程意味着什么',
          content: [
            '**理解LLM架构直接提升提示质量——令牌位置、温度、上下文窗口使用和输出长度对输出可靠性有可测量的影响。**',
          ],
          items: [
            "**把关键指令放在最前面。** 系统提示在任何用户消息之前处理。由于\"Lost in the Middle\"效应，埋在长提示中间的指令更容易被忽略。请把约束和角色定义写进系统提示。",
            '**温度不是开关。** 在模型支持该设置时，代码生成和事实性任务用0。内容生成为0.5–0.7。超过1.0会增加多样性，但会显著提高幻觉风险。',
            '**令牌数量对成本和延迟有线性影响。** API定价按令牌计算（输入和输出）。拥有100名日常用户的10,000令牌系统提示仅输入每天花费100万令牌——无情地压缩指令。',
            '**模型"不知道"自己是错的。** 幻觉是令牌预测的结构性特征——模型输出统计上可能的内容，而非经过验证的内容。对于关键应用，始终验证事实性声明。',
            '**上下文窗口≠注意力质量。** 1,000,000令牌的上下文窗口并不意味着模型对所有1,000,000个令牌给予同等的注意力。对于很长的文档，可考虑分块并只检索相关部分（RAG），而不是全部发送。',
          ],
        },

        misconceptions: {
          title: '常见的LLM误解',
          content: ['**这些关于LLM的误解广泛存在，常常导致设计不良的提示：**'],
          tableFormat: true,
          columns: ['误解', '实际发生的情况', '对提示工程的影响'],
          rows: [
            { '误解': '"模型读取并理解我的文档"', '实际发生的情况': '模型处理令牌序列并预测延续——没有阅读理解', '对提示工程的影响': '明确说明需要提取什么；不要假设模型会推断目标' },
            { '误解': '"模型记得我们上次的对话"', '实际发生的情况': '每个API调用都是无状态的；历史记录必须明确包含在上下文窗口中', '对提示工程的影响': '在系统提示或对话历史中包含相关的先前上下文' },
            { '误解': '"模型知道今天的日期"', '实际发生的情况': '模型有训练截止日期，除非被告知否则不知道今天的日期', '对提示工程的影响': '在系统提示中插入当前日期用于日期敏感任务' },
            { '误解': '"更高的温度=更聪明的输出"', '实际发生的情况': '温度控制采样随机性，而非能力或准确性', '对提示工程的影响': '分析任务使用低温度（0.0–0.3）；创意变体使用较高温度' },
            { '误解': '"模型可以可靠地计算字符数"', '实际发生的情况': '令牌边界是子词单元；精确的字符或单词计数不是原生能力', '对提示工程的影响': '不要依赖模型进行精确的字数统计；使用后处理或代码' },
          ],
        },

        promptquorumBridge: {
          title: '使用PromptQuorum测试跨模型的温度效果',
          content: [
            '**温度的影响因模型而异，请按模型和任务分别校准。** 低温与高温下输出的变化幅度以及输出长度，可能因模型和模型代际而不同。在确定默认值之前，请用你自己的提示在几个温度值下试一试。',
            "借助PromptQuorum的多模型分发，您可以把同一个提示同时发给多个模型并并排比较输出。温度只对仍接受该设置的模型起作用。",
          ],
        },

        globalContext: {
          title: 'LLM架构的地区差异',
          content: [
            '**不同LLM系列在训练数据和令牌化方式上有所不同，各市场对其使用的规定也不相同。** 对于全球部署模型的团队来说，理解这些差异至关重要。',
            "**Qwen发布了Qwen4-35B-A3B等开放权重模型。** 其模型卡列出原生1,048,576令牌的上下文，以及线性与稀疏注意力结合的混合设计。不同模型家族的分词器不同，同一段中文、日文或韩文的令牌数可能不一样，请用实际使用的模型的分词器计数。",
            "**总部位于法国的Mistral AI提供Mistral Small 4和Mistral Large 4。** 其文档将Large 4描述为开放权重的混合专家模型，支持100万令牌上下文和160多种语言。Mistral表示不披露其训练数据集，因此请针对自己的部署核查是否符合GDPR和欧盟《人工智能法案》，不要仅凭厂商所在地推断。",
            "**DeepSeek以开放权重发布DeepSeek-V4。** 模型卡称V4-Pro是混合专家模型，总参数1.6万亿、激活490亿；V4-Flash总参数2840亿、激活130亿；支持100万令牌上下文和混合注意力。更新的V4.1-Flash也已发布。",
          ],
        },

        relatedReading: {
          title: '相关阅读',
          items: [
            '[基础：什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering) — 如何将LLM架构知识应用于系统性提示设计',
            '[基础：上下文窗口解析——AI为何遗忘](/zh/prompt-engineering/context-windows-explained-why-ai-forgets) — 深入探讨上下文窗口限制和检索策略',
            '[基础：令牌、成本与限制：AI提示的经济学](/zh/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 令牌定价、速率限制以及GPT-6.3 Astra、Claude和Gemini的成本优化',
            '[基础：AI幻觉解析——LLM为何编造内容](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 令牌预测和缺乏事实检索如何导致置信度错误',
          ],
        },

        howToStart: {
          title: '如何理解LLM的工作原理',
          numberedItems: [
            '**从令牌开始：理解LLM看到的不是字母或单词，而是令牌（子词单元），英语中通常每个单词对应1-2个令牌。** 使用在线令牌化工具（如OpenAI提供的工具）计算示例文本中的令牌数。观察"ChatGPT"如何变为"Chat" + "GPT"，以及这如何影响定价和上下文窗口。',
            '**学习Transformer架构的三个核心层：嵌入、注意力和输出投影。** 你不需要自己实现它，但要从概念上理解：嵌入将令牌转换为向量，注意力比较所有令牌对以理解关系，输出投影再映射回词汇表。这解释了LLM为什么能理解上下文，也解释了它们为什么会产生幻觉。',
            '**理解LLM为什么会产生幻觉：它们基于训练数据中的模式预测"可能的下一个令牌"，而不是"正确的事实"。** 当训练数据在某个主题上存在冲突或稀缺时，模型的最佳猜测有时会出错。这是一种根本属性，而非可修复的缺陷。事实性任务将温度（T）设低，创意性任务设高。',
            "**尝试调整温度和top-p，观察输出的变化。** 在T=0.0（确定性）、T=0.7（多样但连贯）和T=1.5（随机）下生成文本。观察到T越高变化越大。理解top-p（核采样）会过滤掉不太可能的令牌，减少无意义输出。请用本地AI模型做这项实验，因为许多云端模型会拒绝或忽略这些设置。",
            '**理解上下文窗口：模型只能"看到"最近令牌的固定窗口。** GPT-6.3 Astra的105万令牌窗口约等于790,000个单词。较旧的信息因落在窗口之外而被"遗忘"。这解释了为什么LLM有时会在长对话中与之前的信息相矛盾。',
          ],
        },

        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'LLM像人类一样理解文本吗？',
              a: '不。LLM不以人类的方式理解文本。它们根据训练期间学习的模式，基于先前的令牌预测统计上最可能的下一个令牌。没有理解、意图或意识——只有在约100,000至200,000个令牌的词汇表上的加权概率分布。',
            },
            {
              q: 'LLM中的令牌是什么？',
              a: '令牌是LLM处理的最小单位——英语约0.75个单词，其他语言的比例有所不同。单词、子词、标点符号和空格都是令牌。OpenAI公开的tiktoken分词器使用字节对编码（BPE）将文本分割为令牌。1,000词的文档在英语中产生约1,300个令牌。',
            },
            {
              q: 'LLM中的温度有什么作用？',
              a: "温度控制模型从其概率分布中采样的随机程度。温度0始终选择概率最高的令牌（确定性）。温度1.0按比例从分布中采样。超过1.5，分布变平，幻觉风险增加。大多数生产应用在0.1到0.7之间效果最佳。包括Claude Opus 5.5和GPT-6.3 Astra在内的许多云端前沿模型已不接受自定义温度；本地AI运行时仍可设置。",
            },
            {
              q: '为什么提示中信息的位置很重要？',
              a: "模型通常更善于利用长上下文开头和结尾的信息，这就是Liu et al.（2023）描述的\"Lost in the Middle\"效应。处理长提示时，把最关键的指令放在开头，并在结尾重复主要约束。",
            },
            {
              q: 'RLHF是什么，它如何影响模型输出？',
              a: '来自人类反馈的强化学习（RLHF）是一个训练后步骤，人类评估者对模型输出进行评分，在这些评分上训练奖励模型，然后对基础LLM进行微调以最大化奖励。RLHF塑造拒绝行为、语气、有用性和安全性——这就是为什么不同实验室的模型对相同提示的反应不同，即使基准结果相似。',
            },
            {
              q: '上下文窗口和记忆有什么区别？',
              a: '上下文窗口涵盖模型在推理调用期间能看到的所有文本——系统提示、历史记录和当前消息。它不是持久记忆：对话结束时，模型不保留任何内容。GPT-6.3 Astra：1,050,000令牌。Claude Opus 5.5：1,000,000令牌。Gemini 4 Carbon：1,048,576令牌。',
            },
            {
              q: '"Lost in the Middle"效应是什么，如何避免？',
              a: "\"Lost in the Middle\"效应由Liu et al.（2023）描述：当相关信息位于长上下文中间而非开头或结尾时，模型表现下降。缓解方法是把关键指令放进系统提示，把最重要的内容放在前部，并在结尾重复核心约束。文档量非常大时，检索增强生成（RAG）通常比全部发送更合适。",
            },
            {
              q: 'RLHF和Constitutional AI有什么区别？',
              a: 'RLHF是一种训练后技术，人类评估者对模型输出进行评分，训练奖励模型，然后对LLM进行微调以最大化该奖励。Anthropic于2022年提出的Constitutional AI让模型依据书面原则批评并修改自己的回答，再从AI给出的偏好判断中学习，因此在无害性方面需要的人类标注少得多。',
            },
            {
              q: 'GPT-6.3 Astra、Claude和Gemini在架构上有何不同？',
              a: '三者都是基于Transformer的LLM，但在规模和训练后处理上有所不同。GPT-6.3 Astra（OpenAI）：1,050,000令牌。Claude Opus 5.5（Anthropic）：1,000,000令牌，Anthropic表示其训练受书面"宪法"指导。Gemini 4 Carbon（Google DeepMind）：1,048,576令牌。顶级模型的上下文窗口如今已大致相当，因此真正有意义的差异在于训练后处理、成本、延迟以及对不同任务的适用性。',
            },
            {
              q: '1,000词的文本有多少个令牌？',
              a: '英语中，1,000词约对应1,300–1,350个令牌。约1个令牌=0.75个单词。中文、日文等其他语言的比例不同，请用所用模型的分词器计数。令牌数量直接影响API成本和上下文窗口消耗。分词器因厂商而异：Anthropic 表示，其当前分词器下 100 万令牌约相当于 555,000 个词，即每 1,000 词约 1,800 个令牌。',
            },
            {
              q: '温度和Top-p有什么区别？',
              a: "温度锐化或平坦化整个概率分布——温度0=确定性，温度1.0=标准，温度2.0=非常随机。Top-p（核采样）将采样限制在累积概率达到p的最小令牌集合上。对于大多数任务，建议调整Top-p（0.8–0.95）而非温度；温度最适合控制创意程度。包括Claude Opus 5.5和GPT-6.3 Astra在内的许多云端前沿模型已不接受自定义温度；本地AI运行时仍可设置。",
            },
            { q: "1亿令牌的上下文窗口是什么意思？", a: "意思是模型在一次请求中可以读入1亿个令牌。Magic于2024年8月发布了具备这一窗口的研究模型LTM-2-mini，并称其约相当于1000万行代码或750本小说。GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon提供约100万令牌，大约是它的百分之一。窗口大小说明能放下多少内容，并不代表模型能可靠地利用每一部分。" },
            { q: "令牌如何影响回答的质量和长度？", a: "输入和回答共用上下文窗口，每个模型还限制输出长度：GPT-6.3 Astra和Claude Opus 5.5为128,000令牌。最大令牌数设得太低，回答可能在句子中途被截断。输入越长，费用越高、响应越慢，而且随着窗口被填满准确度可能下降，所以应发送相关内容而不是全部内容。" },
            { q: "令牌是向量吗？", a: "令牌本身不是向量。令牌是一段文本，分词器为它分配一个整数ID。在模型内部，每个ID会对应一个嵌入向量，Transformer各层处理的就是这些向量。也就是说，令牌是用向量来表示的。" },
          ],
        },

        sources: {
          title: '来源与延伸阅读',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — 引入自注意力机制的原始Transformer论文，是所有现代LLM的基础',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — 该研究表明模型表现取决于相关信息在长上下文中的位置',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — 将RLHF引入GPT-3的InstructGPT论文，是ChatGPT和现代对齐LLM的基础',
            '[OpenAI. 令牌化器文档](https://platform.openai.com/docs/guides/tokens) — 关于令牌计数及GPT模型令牌化编码方式的交互式指南',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — Meta 关于 Llama 3 架构、约 15 万亿令牌预训练语料和指令微调流程的论文',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — Anthropic关于使用"宪法"指导模型行为作为纯RLHF替代方案的研究',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — 对现代LLM中BPE、WordPiece、SentencePiece和其他令牌化算法的技术深入分析',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — 具有100万令牌上下文窗口的前沿模型架构和性能分析',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — 开源模型训练文档及LLM开发中架构决策分析',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — 关于高效长上下文处理的纯Transformer注意力替代方案的研究',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 开发方关于1亿令牌研究模型的公告",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claude当前的上下文与输出上限",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra的上下文与输出上限",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon的上下文与输出上限",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — 本地AI的默认上下文长度",
          ],
        },
      },
    },
    pt: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-pt.webp',
      title: 'Como os LLMs Realmente Funcionam: Tokens, Atenção e Inferência',
      intro: 'Os grandes modelos de linguagem preveem o próximo token usando distribuições de probabilidade — não por compreensão. Aprenda tokenização, atenção, RLHF, parâmetros de inferência e por que isso importa para o prompt engineering.',
      leadAnswerBlock: '**Um LLM divide o seu texto em tokens, relaciona-os por meio da atenção do transformer e prevê o próximo token a partir de uma distribuição de probabilidade, um passo de cada vez. Por si só, ele não consulta fatos, por isso pode soar confiante e ainda assim errar.**',
      publishDate: '2026-03-30',
      seoTitle: "Como os LLMs Funcionam: Tokens, Atenção e Inferência",
      metaDescription: "Como funcionam os LLMs: tokens, atenção, janela de contexto, treinamento e inferência, e por que muitos modelos em nuvem já não aceitam temperatura.",
      dateModified: '2026-12-18',
      readTime: '12 min de leitura',
      educationalLevel: 'Beginner',
      primaryTerm: 'Modelo de linguagem grande (LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Equívocos Comuns sobre LLMs',
        description: 'Cinco equívocos amplamente difundidos sobre como os grandes modelos de linguagem funcionam e o que podem fazer, com esclarecimentos sobre o comportamento real.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'O modelo lê e entende meu documento', description: 'O modelo processa sequências de tokens e prevê continuações — nenhuma compreensão de leitura ocorre. Especifique explicitamente o que você quer extrair; não assuma que o modelo infere seu objetivo.' },
          { '@type': 'ListItem', position: 2, name: 'O modelo lembra da nossa última conversa', description: 'Cada chamada à API é stateless; o histórico deve ser incluído explicitamente no context window. Inclua o contexto anterior relevante no system prompt ou no histórico de conversa.' },
          { '@type': 'ListItem', position: 3, name: 'O modelo sabe a data atual', description: 'O modelo tem um corte de treinamento e não sabe que dia é a menos que seja informado. Injete a data atual no system prompt para qualquer tarefa sensível à data.' },
          { '@type': 'ListItem', position: 4, name: 'Temperatura mais alta = saída mais inteligente', description: 'A temperatura controla a aleatoriedade da amostragem, não a capacidade ou a precisão. Use temperatura baixa (0,0–0,3) para tarefas analíticas; mais alta para variação criativa.' },
          { '@type': 'ListItem', position: 5, name: 'O modelo pode contar caracteres de forma confiável', description: 'Os limites de token são unidades de subpalavra; contagem precisa de caracteres ou palavras não é uma habilidade nativa. Não confie no modelo para contar palavras com precisão; use pós-processamento ou código.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/how-llms-actually-work',
        inLanguage: 'pt-BR',
        headline: 'Como os LLMs Realmente Funcionam: Tokens, Atenção e Inferência',
        description: 'Os grandes modelos de linguagem preveem o próximo token usando distribuições de probabilidade — não por compreensão. Aprenda tokenização, transformer attention, RLHF e parâmetros de inferência.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['grandes modelos de linguagem', 'arquitetura LLM', 'transformer', 'tokenização', 'mecanismo de atenção', 'RLHF', 'temperatura', 'context window', 'prompt engineering', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: 'Tokenização' },
        ],
        author: authorPerson(),
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: 'O deck de slides cobre: como a tokenização converte texto em IDs de token, como funciona o transformer attention, o efeito "lost in the middle", diferenças entre RLHF e pré-treinamento, e tabela de referência de parâmetros de inferência (temperatura 0,0–2,0, top-p, max tokens). Faça o download do PDF como cartão de referência da arquitetura LLM.',
      sections: {
        definition: {
          title: 'O Que é Realmente um LLM',
          snippets: [
            { type: 'in-one-sentence', text: 'Um modelo de linguagem grande é um sistema estatístico que prevê o próximo token a partir de padrões aprendidos no treinamento — não possui um banco de dados de fatos para consultar nem memória de conversas anteriores.' },
            { type: 'in-plain-terms', text: 'Não é um buscador com modos melhores. É mais parecido com um autocompletar extraordinariamente lido: ele produz as palavras que costumam vir depois. Por isso brilha em terreno conhecido e erra com toda a confiança logo depois da fronteira.' },
          ],
          content: [
            '**Um LLM (large language model) é uma rede neural baseada em transformer treinada para prever o token mais provável dado uma sequência de tokens de entrada — não é um banco de dados, um mecanismo de busca ou um sistema de raciocínio.** O modelo aprende relações estatísticas entre tokens processando centenas de bilhões de palavras de páginas da web, livros, código e outros textos durante o treinamento.',
            'Quando você digita um prompt, o modelo converte seu texto em uma sequência de IDs de token numéricos, passa-os por dezenas de camadas de transformer e produz uma distribuição de probabilidade sobre todo o seu vocabulário (normalmente 100.000–200.000 tokens). Ele seleciona um token dessa distribuição, o acrescenta à sequência e repete até gerar um token de parada ou atingir o limite de saída.',
            'Essa arquitetura explica vários comportamentos que confundem os usuários: por que os LLMs "[alucinam](/pt/prompt-engineering/prompt-engineering-glossary#hallucination)" fatos plausíveis, mas falsos (preveem texto provável, não verdade verificada), por que podem falhar em aritmética (padrões de tokens, não cálculo real), e por que reformular um prompt muda a saída (sequências de tokens diferentes ativam distribuições de probabilidade diferentes).',
          ],
          tableFormat: true,
          columns: ['Propriedade', 'LLM', 'Software tradicional'],
          rows: [
            { Propriedade: 'Como funciona', LLM: 'Prevê o próximo token via distribuições de probabilidade aprendidas', 'Software tradicional': 'Executa instruções determinísticas' },
            { Propriedade: 'Determinismo da saída', LLM: 'Probabilístico — a mesma entrada pode gerar saídas diferentes', 'Software tradicional': 'Determinístico — a mesma entrada sempre gera a mesma saída' },
            { Propriedade: 'Fonte de conhecimento', LLM: 'Padrões codificados nos pesos do modelo durante o treinamento', 'Software tradicional': 'Lê de bancos de dados ou arquivos em tempo de execução' },
            { Propriedade: 'Tipo de erro', LLM: 'Confiante, mas errado (alucinação)', 'Software tradicional': 'Trava ou retorna código de erro' },
            { Propriedade: 'Mecanismo de atualização', LLM: 'Requer novo treinamento ou fine-tuning', 'Software tradicional': 'Alteração de código ou atualização de banco de dados' },
          ],
        },
        tldr: {
          title: 'Pontos-Chave',
          isTldr: true,
          items: [
            '**LLMs preveem tokens, não respostas.** Geram sequências de texto estatisticamente prováveis — não fatos recuperados, deduções lógicas ou informações verificadas.',
            '**1 token ≈ 0,75 palavras em inglês.** Um documento de 1.000 palavras usa ~1.300 tokens. Em outros idiomas a proporção é diferente.',
            "**A [temperatura](/pt/prompt-engineering/prompt-engineering-glossary#temperature) regula criatividade ou determinismo.** Temperatura 0 = quase determinístico. Temperatura 1,0 = amostragem proporcional. Acima de 1,5 = alto risco de alucinação. Muitos modelos em nuvem já não a aceitam.",
            '**Os [context windows](/pt/prompt-engineering/prompt-engineering-glossary#context-window) não são memória.** GPT-6.3 Astra: 1,05M tokens. Claude Opus 5.5: 1M tokens. Gemini 4 Carbon: 1M tokens. Nada persiste entre sessões.',
            "**A posição importa.** Os modelos costumam aproveitar melhor as informações do início e do fim de um contexto longo do que as do meio. Coloque as instruções críticas no início e no fim.",
            '**O [RLHF](/pt/prompt-engineering/prompt-engineering-glossary#rlhf) molda o comportamento, não a capacidade.** Recusas, tom e utilidade vêm do fine-tuning pós-treinamento — não da arquitetura base.',
          ],
        },
        tokenization: {
          title: '[Tokenização](/pt/prompt-engineering/prompt-engineering-glossary#tokenization): Como o Texto Vira Números',
          content: [
            "**Antes de processar qualquer texto, um LLM precisa convertê-lo em uma sequência de IDs de token inteiros, processo chamado [tokenização](/pt/prompt-engineering/prompt-engineering-glossary#tokenization).** Os tokenizadores tiktoken publicados pela OpenAI usam Byte Pair Encoding (BPE), que divide o texto em pedaços de palavras frequentes. Outros fornecedores usam esquemas próprios, então o mesmo texto pode gerar contagens diferentes.",
            "A tokenização depende do idioma. O texto em inglês tem em média aproximadamente 1 token por 0,75 palavras. Outros idiomas, como chinês e japonês, seguem proporções diferentes e o mesmo conteúdo pode exigir mais tokens, o que afeta o custo da API e o uso do context window, por isso conte com o tokenizador do seu modelo. Os exemplos abaixo foram contados com a codificação o200k_base da OpenAI. A codificação anterior, cl100k_base, divide \"ChatGPT\" em três tokens e \"你好世界\" em cinco. Trate essas proporções como regras aproximadas: variam muito entre tokenizadores.",
          ],
          tableFormat: true,
          columns: ['Texto de entrada', 'Tokens', 'Número de tokens'],
          rows: [
            { 'Texto de entrada': '"Hello, world!"', Tokens: '"Hello", ",", " world", "!"', 'Número de tokens': '4' },
            { 'Texto de entrada': '"Tokenization"', Tokens: '"Token", "ization"', 'Número de tokens': '2' },
            { 'Texto de entrada': '"ChatGPT"', Tokens: '"Chat", "GPT"', 'Número de tokens': '2' },
            { 'Texto de entrada': '"你好世界" (Olá mundo, chinês)', Tokens: '"你好", "世界"', 'Número de tokens': '2' },
          ],
        },
        attention: {
          title: 'Como o Transformer Attention Funciona',
          content: [
            '**A arquitetura transformer usa um mecanismo chamado self-attention para determinar quanto cada token deve "prestar atenção" a todos os outros tokens da sequência ao calcular sua representação.** Para cada token, o modelo calcula três vetores — Query (Q), Key (K) e Value (V) — e calcula pontuações de atenção como produtos escalares entre Q e K, escalados e normalizados com softmax.',
            'O multi-head attention executa esse processo em paralelo em múltiplas "cabeças" — o Llama 3.1 8B usa 32 cabeças de atenção por camada, e os modelos frontier fechados não publicam a contagem de cabeças —, cada uma aprendendo padrões de relacionamento diferentes. Algumas cabeças se especializam em relações sintáticas (sujeito-verbo), outras em similaridade semântica, outras em correferência (associar pronomes a substantivos).',
            "Uma consequência prática importante é o efeito \"lost in the middle\". Liu et al. (2023) observaram que o desempenho cai quando a informação relevante está no meio de um contexto longo, e não no início ou no fim. Como regra prática em prompts longos, coloque as instruções críticas no system prompt e repita a restrição mais importante no fim da sua mensagem.",
          ],
        },
        training: {
          title: 'Como os LLMs São Treinados: Pré-Treinamento e RLHF',
          content: [
            '**O treinamento de LLMs ocorre em duas fases distintas: pré-treinamento (aprender padrões de linguagem a partir de texto bruto) e alinhamento pós-treinamento (moldar o comportamento com feedback humano).** Essas fases produzem capacidades diferentes e explicam por que modelos de diferentes laboratórios se comportam de forma diferente mesmo com pontuações de benchmark semelhantes.',
            'Durante o pré-treinamento, o modelo processa um corpus massivo — a Meta publicou um número de aproximadamente 15 trilhões de tokens para a família Llama 3. OpenAI, Anthropic e Google DeepMind não divulgam o tamanho do corpus dos seus modelos frontier fechados, então qualquer número citado para GPT-6.3 Astra, Claude Opus 5.5 ou Gemini 4 Carbon é uma estimativa, não um dado publicado. O objetivo é simples: prever o próximo token. Nenhum conhecimento explícito é armazenado; toda a informação é codificada nos pesos do modelo como padrões estatísticos.',
            'O alinhamento pós-treinamento — tipicamente Reinforcement Learning from Human Feedback (RLHF) ou suas variantes (RLAIF, DPO) — molda o modelo em um assistente útil. Avaliadores humanos pontuam as saídas em utilidade, inofensividade e honestidade. Um modelo de recompensa é treinado nessas pontuações, e o LLM base é ajustado para maximizar a recompensa. O RLHF determina o comportamento de recusa, tom e salvaguardas de segurança — não a arquitetura base.',
          ],
          items: [
            "**Pré-treinamento:** previsão não supervisionada do próximo token em dados na escala da web. Codifica padrões de linguagem, conhecimento de mundo e atalhos de raciocínio nos pesos. Modelos de pesos abertos vão de cerca de 1 bilhão a mais de 1 trilhão de parâmetros; modelos mixture-of-experts anunciam um total muito acima do que fica ativo por token, então compare os parâmetros ativos ao estimar custo e hardware.",
            '**Supervised Fine-Tuning (SFT):** O modelo é treinado em pares instrução-resposta curados para se comportar como um assistente, e não como um preditor de texto puro.',
            "**RLHF / DPO:** as preferências humanas orientam o modelo para respostas úteis, inofensivas e honestas. O DPO (Direct Preference Optimization), que exige menos computação, foi usado nos modelos Llama 3.",
            '**Constitutional AI (Anthropic):** A Anthropic treina o Claude com um conjunto de princípios escritos (uma "constituição"). Na pesquisa de 2022, o feedback de IA guiado por esses princípios reduziu a dependência de rótulos humanos.',
          ],
        },
        inference: {
          title: 'Como a Inferência Funciona: Amostragem e Decodificação',
          content: [
            '**Durante a inferência, o modelo gera a saída token a token — calculando uma distribuição de probabilidade sobre todo o vocabulário e fazendo amostragem dela de acordo com os parâmetros de decodificação que você controla.** Os três parâmetros mais importantes são [temperatura](/pt/prompt-engineering/prompt-engineering-glossary#temperature), [top-p](/pt/prompt-engineering/prompt-engineering-glossary#top-p) (nucleus sampling) e max tokens.',
            "A inferência tem duas fases. No prefill, o modelo processa todo o seu prompt de uma vez; na decodificação, gera a resposta token a token. Um cache KV guarda os vetores key e value já calculados para não recalculá-los a cada novo token. Ele acelera a geração, mas ocupa memória que cresce com o tamanho do contexto, um dos motivos pelos quais contextos longos exigem mais VRAM em IA local.",
            "**Muitos modelos de ponta em nuvem já não aceitam esses ajustes.** O Claude Opus 5.5 retorna erro se temperature, top-p ou top-k forem alterados. A OpenAI orienta remover temperature e top-p no GPT-6 Astra com raciocínio ativo. Segundo o Google, o Gemini 3.6 e posteriores ignoram valores personalizados. Por isso, a tabela vale principalmente para modelos de IA local no Ollama, LM Studio ou llama.cpp e para APIs que ainda aceitam os parâmetros.",
          ],
          tableFormat: true,
          columns: ['Parâmetro', 'Intervalo', 'Efeito', 'Ideal para'],
          rows: [
            { Parâmetro: 'Temperatura', Intervalo: '0,0 – 2,0', Efeito: 'Aguça (baixo) ou achata (alto) a distribuição de probabilidade', 'Ideal para': '0 para código/fatos; 0,7 para escrita; 1,0 para tarefas criativas' },
            { Parâmetro: 'Top-p (nucleus)', Intervalo: '0,0 – 1,0', Efeito: 'Restringe a amostragem aos tokens cuja probabilidade acumulada atinge p', 'Ideal para': '0,9–0,95 para a maioria das tarefas; 0,5 para saídas restritas' },
            { Parâmetro: 'Top-k', Intervalo: '1 – tamanho do vocabulário', Efeito: 'Restringe a amostragem aos k tokens seguintes mais prováveis', 'Ideal para': 'Menos usado; top-p é geralmente preferido' },
            { Parâmetro: 'Max tokens', Intervalo: '1 – limite do contexto', Efeito: 'Parada rígida no comprimento da saída', 'Ideal para': 'Definir como 2× o comprimento de saída esperado para evitar truncamento' },
            { Parâmetro: 'Frequency penalty', Intervalo: '-2,0 – 2,0', Efeito: 'Reduz a repetição de tokens já gerados', 'Ideal para': '0,1–0,3 para documentos longos; 0 para código' },
          ],
        },
        contextWindowSection: {
          title: '[Context Windows](/pt/prompt-engineering/prompt-engineering-glossary#context-window): O Que o Modelo Pode Ver',
          content: [
            '**O [context window](/pt/prompt-engineering/prompt-engineering-glossary#context-window) é o número máximo de tokens que o modelo pode processar em uma única chamada de inferência — combinando o system prompt, o histórico de conversa, documentos e a mensagem atual do usuário.** Nada persiste entre sessões; o modelo começa do zero a cada vez.',
            'O tamanho do context window varia significativamente por modelo e afeta diretamente quais casos de uso são práticos:',
            "As contagens de palavras de GPT-6.3 Astra, Gemini 4 Carbon e Llama são estimativas com cerca de 0,75 palavra em inglês por token (o número do Claude é da Anthropic) e as páginas são aproximadas. Os valores acima são máximos do modelo. A IA local costuma carregar menos: o Ollama usa por padrão 4k tokens abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB e 256k a partir de 48 GiB. Aumente o ajuste antes de enviar documentos longos.",
          ],
          tableFormat: true,
          columns: ['Modelo', 'Context window', 'Equivalente aproximado em palavras', 'Limite prático de documento'],
          rows: [
            { Modelo: 'GPT-6.3 Astra (OpenAI)', 'Context window': '1.050.000 tokens', 'Equivalente aproximado em palavras': '~790.000 palavras', 'Limite prático de documento': '~PDF de 1.600 páginas' },
            { Modelo: 'Claude Opus 5.5 (Anthropic)', 'Context window': '1.000.000 tokens', 'Equivalente aproximado em palavras': '~555.000 palavras', 'Limite prático de documento': '~PDF de 1.150 páginas' },
            { Modelo: 'Gemini 4 Carbon (Google DeepMind)', 'Context window': '1.048.576 tokens', 'Equivalente aproximado em palavras': '~786.000 palavras', 'Limite prático de documento': '~PDF de 1.630 páginas' },
            { Modelo: 'Llama 3.1 8B (Meta, via Ollama)', 'Context window': '128.000 tokens', 'Equivalente aproximado em palavras': '~96.000 palavras', 'Limite prático de documento': '~PDF de 200 páginas' },
          ],
        },
        implications: {
          title: 'O Que Isso Significa para o Prompt Engineering',
          content: [
            '**Compreender a arquitetura dos LLMs melhora diretamente a qualidade do prompt — posição do token, temperatura, uso do context window e comprimento da saída têm efeitos mensuráveis na confiabilidade da saída.**',
          ],
          items: [
            "**Coloque as instruções críticas primeiro.** O system prompt é processado antes de qualquer mensagem do usuário. Instruções enterradas no meio de prompts longos são ignoradas com mais facilidade por causa do efeito \"lost in the middle\". Coloque restrições e definição de papel no system prompt.",
            '**A temperatura é um controle gradual, não um interruptor binário.** Se o modelo aceitar, use temperatura 0 para geração de código e tarefas factuais. Use 0,5–0,7 para geração de conteúdo. Acima de 1,0, a diversidade aumenta mas o risco de alucinação sobe significativamente.',
            '**O número de tokens afeta custo e latência de forma linear.** O preço da API é por token (entrada e saída). Um system prompt de 10.000 tokens com 100 usuários diários custa 1.000.000 tokens/dia só em entrada — comprima as instruções sem piedade.',
            '**Os modelos não "sabem" que estão errados.** A alucinação é uma propriedade estrutural da previsão de tokens — o modelo produz o que é estatisticamente provável, não o que é verificado. Sempre valide afirmações factuais para saídas de alto risco.',
            '**Context window ≠ qualidade de atenção.** Um context window de 1.000.000 tokens não significa que o modelo presta atenção igualmente a todos os 1.000.000 tokens. Em documentos muito longos, considere dividi-los e recuperar apenas os trechos relevantes (RAG) em vez de enviar tudo.',
          ],
        },
        misconceptions: {
          itemHeadings: true,
          title: 'Equívocos Comuns sobre LLMs',
          content: ['**Esses equívocos sobre LLMs causam frequentemente prompts mal projetados e expectativas erradas:**'],
          tableFormat: true,
          columns: ['Equívoco', 'O que realmente acontece', 'Implicação para prompt engineering'],
          rows: [
            { Equívoco: '"O modelo lê e entende meu documento"', 'O que realmente acontece': 'O modelo processa sequências de tokens e prevê continuações — nenhuma compreensão de leitura ocorre', 'Implicação para prompt engineering': 'Especifique explicitamente o que você quer extrair; não assuma que o modelo infere seu objetivo' },
            { Equívoco: '"O modelo lembra da nossa última conversa"', 'O que realmente acontece': 'Cada chamada à API é stateless; o histórico deve ser incluído explicitamente no context window', 'Implicação para prompt engineering': 'Inclua o contexto anterior relevante no system prompt ou no histórico de conversa' },
            { Equívoco: '"O modelo sabe a data atual"', 'O que realmente acontece': 'O modelo tem um corte de treinamento e não sabe que dia é a menos que seja informado', 'Implicação para prompt engineering': 'Injete a data atual no system prompt para qualquer tarefa sensível à data' },
            { Equívoco: '"Temperatura mais alta = saída mais inteligente"', 'O que realmente acontece': 'A temperatura controla a aleatoriedade da amostragem, não a capacidade ou a precisão', 'Implicação para prompt engineering': 'Use temperatura baixa (0,0–0,3) para tarefas analíticas; mais alta para variação criativa' },
            { Equívoco: '"O modelo pode contar caracteres de forma confiável"', 'O que realmente acontece': 'Os limites de token são unidades de subpalavra; contagem precisa de caracteres ou palavras não é uma habilidade nativa', 'Implicação para prompt engineering': 'Não confie no modelo para contar palavras com precisão; use pós-processamento ou código' },
          ],
        },
        promptquorumBridge: {
          title: 'Testando Efeitos de Temperatura entre Modelos no PromptQuorum',
          content: [
            '**A temperatura se comporta de forma diferente em cada modelo, então calibre-a por modelo e por tarefa.** O quanto a saída varia entre temperaturas baixas e altas, e o quanto as saídas ficam longas, pode diferir entre modelos e entre gerações de modelos. Teste seus próprios prompts em alguns valores de temperatura antes de definir um padrão.',
            "Com o envio para vários modelos do PromptQuorum, você executa um prompt em vários modelos ao mesmo tempo e compara as respostas lado a lado. A temperatura só tem efeito nos modelos que ainda aceitam o ajuste.",
          ],
        },
        globalContext: {
          title: 'Diferenças de Arquitetura LLM por Região',
          content: [
            '**As famílias de LLM diferem nos dados de treinamento e na tokenização, e as regras de uso mudam conforme o mercado.** Compreender essas diferenças é fundamental para equipes que implantam modelos globalmente.',
            "**A Qwen publica modelos de pesos abertos como o Qwen4-35B-A3B**, cuja ficha indica contexto nativo de 1.048.576 tokens e atenção híbrida linear e esparsa. Os tokenizadores variam entre famílias de modelos, então o mesmo texto em chinês, japonês ou coreano pode gerar contagens diferentes. Conte com o tokenizador do modelo que você realmente usa.",
            "**A Mistral AI, sediada na França, oferece o Mistral Small 4 e o Mistral Large 4.** A documentação descreve o Large 4 como um modelo mixture-of-experts de pesos abertos com 1 milhão de tokens de contexto e mais de 160 idiomas. A Mistral declara que não divulga seus conjuntos de treinamento, então verifique a conformidade com o GDPR e a Lei de IA da UE na sua própria implantação em vez de deduzi-la da sede do fornecedor.",
            "**A DeepSeek publica o DeepSeek-V4 com pesos abertos.** A ficha descreve o V4-Pro como um modelo mixture-of-experts com 1,6 trilhão de parâmetros no total e 49 bilhões ativados, o V4-Flash com 284 bilhões no total e 13 bilhões ativados, contexto de 1 milhão de tokens e atenção híbrida. Um V4.1-Flash mais novo também foi publicado.",
          ],
        },
        relatedReading: {
          title: 'Leituras Relacionadas',
          items: [
            '[Fundamentos: O Que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — como aplicar o conhecimento da arquitetura LLM ao design sistemático de prompts',
            '[Fundamentos: Context Windows Explicados — Por Que a IA Esquece](/pt/prompt-engineering/context-windows-explained-why-ai-forgets) — análise profunda dos limites do context window e estratégias de recuperação',
            '[Fundamentos: Tokens, Custos e Limites: A Economia do Prompting com IA](/pt/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — preços de tokens, limites de taxa e otimização de custos no GPT-6.3 Astra, Claude e Gemini',
            '[Fundamentos: Alucinações de IA Explicadas — Por Que LLMs Inventam Coisas](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — como a previsão de tokens e a falta de recuperação de fatos levam a erros de confiança',
            '[Limitações de IA: O Que os LLMs Não Podem Fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — as oito restrições estruturais que todos os LLMs compartilham e a solução de engenharia para cada uma',
          ],
        },
        howToStart: {
          title: 'Como Entender o Funcionamento dos LLMs',
          numberedItems: [
            '**Comece com os tokens: entenda que os LLMs não veem letras ou palavras, mas tokens (unidades de subpalavra), geralmente 1–2 tokens por palavra em inglês.** Use um tokenizador online (por exemplo, o da OpenAI) para contar tokens em texto de exemplo. Veja como "ChatGPT" vira "Chat" + "GPT", e como isso afeta os preços e os context windows.',
            '**Aprenda as três camadas principais da arquitetura transformer: embeddings, attention e projeção de saída.** Você não precisa implementar, mas entenda conceitualmente: embeddings convertem tokens em vetores, o attention compara todos os pares de tokens para entender relações, a projeção de saída mapeia de volta ao vocabulário. Isso explica por que os LLMs entendem contexto e por que alucinam.',
            '**Entenda por que os LLMs alucinam: eles preveem "próximos tokens prováveis" com base em padrões de dados de treinamento, não "fatos corretos".** Quando os dados de treinamento têm informações conflitantes ou escassas sobre um tópico, a melhor estimativa do modelo às vezes está errada. Esta é uma propriedade fundamental, não um bug corrigível. Defina a temperatura (T) baixa para tarefas factuais, alta para as criativas.',
            "**Experimente temperatura e top-p para ver como eles alteram a saída.** Gere texto a T=0,0 (determinístico), T=0,7 (variado mas coerente) e T=1,5 (aleatório). Veja que T mais alto = mais variação. Entenda que o top-p (nucleus sampling) filtra tokens improváveis, reduzindo o nonsense. Faça isso com um modelo de IA local, porque muitos modelos em nuvem rejeitam ou ignoram esses ajustes.",
            '**Entenda os context windows: o modelo "vê" apenas uma janela fixa de tokens recentes.** A janela de 1,05M tokens do GPT-6.3 Astra equivale a ~790.000 palavras. Informações antigas são "esquecidas" porque ficam fora da janela. Isso explica por que os LLMs às vezes contradizem informações anteriores em uma conversa longa.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas Frequentes',
          faqs: [
            {
              q: 'Os LLMs entendem texto da forma como os humanos entendem?',
              a: 'Não. Os LLMs não entendem texto no sentido humano. Eles preveem o próximo token estatisticamente mais provável dado os tokens anteriores, com base em padrões aprendidos durante o treinamento. Não há compreensão, intenção ou consciência — apenas distribuições de probabilidade ponderadas sobre um vocabulário de aproximadamente 100.000–200.000 tokens.',
            },
            {
              q: 'O que é um token em um LLM?',
              a: 'Um token é a menor unidade que um LLM processa — aproximadamente 0,75 palavras em inglês; em outros idiomas a proporção é diferente. Palavras, subpalavras, pontuação e espaços se tornam tokens. Os tokenizadores tiktoken publicados pela OpenAI usam BPE (Byte Pair Encoding) para dividir o texto em tokens. Um documento de 1.000 palavras se torna aproximadamente 1.300 tokens em inglês.',
            },
            {
              q: 'O que a temperatura faz em um LLM?',
              a: "A temperatura controla com que aleatoriedade o modelo faz amostragem da sua distribuição de probabilidade. Temperatura 0 sempre escolhe o token de maior probabilidade (determinístico). Temperatura 1,0 faz amostragem proporcionalmente à distribuição. Acima de 1,5, a distribuição se achata e o risco de alucinação aumenta. A maioria dos casos de produção funciona melhor entre 0,1 e 0,7. Muitos modelos de ponta em nuvem, como Claude Opus 5.5 e GPT-6.3 Astra, já não aceitam temperatura personalizada; os programas de IA local aceitam.",
            },
            {
              q: 'Por que a posição das informações em um prompt importa?',
              a: "Os modelos costumam aproveitar melhor o início e o fim de um contexto longo do que o meio: é o efeito \"lost in the middle\" descrito por Liu et al. (2023). Em prompts longos, coloque a instrução mais crítica no início e repita as restrições principais no fim.",
            },
            {
              q: 'O que é RLHF e como ele afeta as saídas do modelo?',
              a: 'Reinforcement Learning from Human Feedback (RLHF) é uma etapa pós-treinamento onde avaliadores humanos pontuam as saídas do modelo e um modelo de recompensa é treinado nessas pontuações. O LLM base é ajustado para maximizar a recompensa. O RLHF molda recusas, tom, utilidade e comportamento de segurança — é por isso que modelos de diferentes laboratórios se comportam de forma diferente no mesmo prompt, mesmo com pontuações de benchmark semelhantes.',
            },
            {
              q: 'Qual é a diferença entre um context window e memória?',
              a: 'O context window é todo o texto que o modelo pode ver durante uma única chamada de inferência — system prompt, histórico e mensagem atual. Não é memória persistente: quando a conversa termina, o modelo não retém nada. GPT-6.3 Astra: 1.050.000 tokens. Claude Opus 5.5: 1.000.000 tokens. Gemini 4 Carbon: 1.048.576 tokens.',
            },
            {
              q: 'O que é o efeito "lost in the middle" e como evitá-lo?',
              a: "O efeito \"lost in the middle\", descrito por Liu et al. (2023), é uma queda de desempenho quando a informação relevante está no meio de um contexto longo, e não no início ou no fim. Para reduzi-lo, coloque instruções críticas no system prompt, o mais importante no começo e repita a restrição principal no fim. Para conjuntos muito grandes de documentos, a geração aumentada por recuperação (RAG) costuma ser melhor do que enviar tudo.",
            },
            {
              q: 'Como o RLHF difere do Constitutional AI?',
              a: 'RLHF (Reinforcement Learning from Human Feedback) usa avaliadores humanos para pontuar saídas, treina um modelo de recompensa e ajusta o LLM para maximizar a recompensa. No Constitutional AI, descrito pela Anthropic em 2022, o modelo critica e revisa as próprias respostas com base em princípios escritos e depois aprende com julgamentos de preferência feitos por IA, o que exige muito menos rótulos humanos sobre danos.',
            },
            {
              q: 'Qual é a diferença arquitetural entre GPT-6.3 Astra, Claude e Gemini?',
              a: 'Os três são LLMs baseados em transformer mas diferem em escala e pós-treinamento. GPT-6.3 Astra (OpenAI): 1.050.000 tokens. Claude Opus 5.5 (Anthropic): 1.000.000 tokens, segundo a Anthropic, uma "constituição" escrita orienta o treinamento. Gemini 4 Carbon (Google DeepMind): 1.048.576 tokens. Na faixa de topo, os context windows agora são parecidos; o que importa são o pós-treinamento, o custo, a latência e a adequação a cada tarefa.',
            },
            {
              q: 'Quantos tokens tem um texto de 1.000 palavras?',
              a: 'Em inglês, 1.000 palavras ≈ 1.300–1.350 tokens. Aproximadamente 1 token = 0,75 palavras. Outros idiomas, como chinês e japonês, têm proporções diferentes, por isso conte com o tokenizador do seu modelo. O número de tokens afeta diretamente o custo da API e o consumo do context window. Os tokenizadores variam conforme o fornecedor: a Anthropic informa que 1 milhão de tokens equivale a cerca de 555.000 palavras no tokenizador atual dela, ou seja, cerca de 1.800 tokens por 1.000 palavras.',
            },
            {
              q: 'Qual é a diferença entre temperatura e top-p?',
              a: "A temperatura aguça ou achata toda a distribuição de probabilidade — temperatura 0 = determinístico, temperatura 1,0 = padrão, temperatura 2,0 = muito aleatório. Top-p (nucleus sampling) restringe a amostragem ao menor conjunto de tokens cuja probabilidade acumulada atinge p — top-p 0,9 significa \"amostrar dos tokens que constituem 90% da massa de probabilidade\". Para a maioria das tarefas, ajuste o top-p (0,8–0,95) em vez da temperatura; a temperatura é mais adequada para controle de criatividade. Muitos modelos de ponta em nuvem, como Claude Opus 5.5 e GPT-6.3 Astra, já não aceitam temperatura personalizada; os programas de IA local aceitam.",
            },
            { q: "O que significa uma janela de contexto de 100 milhões de tokens?", a: "Que um modelo poderia ler 100 milhões de tokens em uma única requisição. A Magic, que anunciou em agosto de 2024 um modelo de pesquisa chamado LTM-2-mini com essa janela, estima isso em cerca de 10 milhões de linhas de código ou 750 romances. GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon oferecem cerca de 1 milhão de tokens, umas 100 vezes menos. O tamanho diz quanto cabe, não com que confiabilidade o modelo usa cada parte." },
            { q: "Como os tokens afetam a qualidade e o tamanho das respostas?", a: "A entrada e a resposta dividem a janela de contexto, e cada modelo ainda limita a saída: 128.000 tokens no GPT-6.3 Astra e no Claude Opus 5.5. Um limite de tokens baixo pode cortar a resposta no meio da frase. Entradas longas custam mais e respondem mais devagar, e a precisão pode cair conforme a janela enche, então envie o que é relevante em vez de tudo." },
            { q: "Tokens são vetores?", a: "Não por si sós. Um token é um pedaço de texto ao qual o tokenizador atribui um ID inteiro. Dentro do modelo, cada ID vira um embedding, um vetor de números, e as camadas do transformer trabalham com esses vetores. Ou seja, os tokens são representados por vetores." },
          ],
        },
        sources: {
          title: 'Fontes e Leituras Adicionais',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — o artigo original do transformer que introduz o mecanismo de self-attention que fundamenta todos os LLMs modernos',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — estudo que mostra que o desempenho depende de onde está a informação relevante em um contexto longo',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — o artigo InstructGPT introduzindo RLHF aplicado ao GPT-3, a base para o ChatGPT e os LLMs alinhados modernos',
            '[OpenAI. Documentação do Tokenizador](https://platform.openai.com/docs/guides/tokens) — guia interativo para contagem de tokens e como o tokenizador codifica texto para modelos GPT',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — artigo da Meta sobre a arquitetura do Llama 3, o corpus de pré-treinamento de cerca de 15 trilhões de tokens e o pipeline de instruction-tuning',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — pesquisa da Anthropic sobre o uso de uma "constituição" para guiar o comportamento do modelo como alternativa ao RLHF puro',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — análise técnica profunda de BPE, WordPiece, SentencePiece e outros algoritmos de tokenização usados em LLMs modernos',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — análise de arquitetura e desempenho de um modelo frontier com context window de 1M tokens',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — documentação de treinamento de modelo open-source e análise de escolhas arquiteturais no desenvolvimento de LLMs em larga escala',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — pesquisa sobre alternativas ao transformer attention puro para processamento eficiente de contextos longos',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — anúncio do desenvolvedor sobre o modelo de pesquisa de 100M de tokens",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — limites atuais de contexto e saída do Claude",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — limites de contexto e saída do GPT-6.3 Astra",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — limites de contexto e saída do Gemini 4 Carbon",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — contexto padrão para IA local",
          ],
        },
      },
    },
    ko: {
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/how-llms-actually-work-overview-hero-ko.webp',
      title: 'LLM이 실제로 작동하는 방식: 토큰, 어텐션, 추론',
      intro: '대규모 언어 모델은 확률 분포를 이용해 다음 토큰을 예측합니다 — 이해하거나 검색하는 것이 아닙니다. 토크나이제이션, 어텐션, RLHF, 추론 매개변수, 그리고 이것이 프롬프트 엔지니어링에 왜 중요한지 학습하십시오.',
      leadAnswerBlock: '**LLM은 입력한 텍스트를 토큰으로 나누고, 트랜스포머 어텐션으로 토큰 사이의 관계를 파악한 뒤, 확률 분포에 따라 다음 토큰을 하나씩 예측합니다. 그 자체로는 사실을 따로 찾아 확인하지 않으므로 자신 있게 말해도 틀릴 수 있습니다.**',
      publishDate: '2026-03-30',
      seoTitle: "LLM 작동 원리: 토큰, 어텐션, 컨텍스트, 추론 방식",
      metaDescription: "LLM 작동 원리를 정리합니다. 토큰화, 어텐션, 컨텍스트 윈도우, 학습과 추론 단계, KV 캐시를 살펴보고 많은 클라우드 모델이 더 이상 온도 설정을 받지 않는 이유도 함께 설명합니다.",
      dateModified: '2026-12-18',
      readTime: '12분 읽기',
      educationalLevel: 'Beginner',
      primaryTerm: '대규모 언어 모델(LLM)',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'LLM에 대한 일반적인 오해',
        description: '대규모 언어 모델의 작동 방식과 할 수 있는 일에 대한 다섯 가지 널리 퍼진 오해와 실제 동작에 대한 설명.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '모델이 내 문서를 읽고 이해한다', description: '모델은 토큰 시퀀스를 처리하고 연속을 예측합니다 — 독해가 이루어지지 않습니다. 추출하고자 하는 것을 명시적으로 지정하십시오; 모델이 목표를 추론한다고 가정하지 마십시오.' },
          { '@type': 'ListItem', position: 2, name: '모델이 지난 대화를 기억한다', description: '각 API 호출은 무상태입니다; 기록은 컨텍스트 윈도우에 명시적으로 포함해야 합니다. 관련 이전 컨텍스트를 시스템 프롬프트 또는 대화 기록에 포함시키십시오.' },
          { '@type': 'ListItem', position: 3, name: '모델이 현재 날짜를 안다', description: '모델에는 학습 종료일이 있으며 알려주지 않으면 오늘 날짜를 모릅니다. 날짜에 민감한 과제의 경우 시스템 프롬프트에 현재 날짜를 주입하십시오.' },
          { '@type': 'ListItem', position: 4, name: '온도가 높을수록 더 똑똑한 출력이 나온다', description: '온도는 능력이나 정확도가 아닌 샘플링 무작위성을 제어합니다. 분석 과제에는 낮은 온도(0.0–0.3)를 사용하십시오; 창의적 변형에는 높은 온도를 사용하십시오.' },
          { '@type': 'ListItem', position: 5, name: '모델이 문자 수를 안정적으로 셀 수 있다', description: '토큰 경계는 서브워드 단위입니다; 정확한 문자 또는 단어 계산은 기본 기능이 아닙니다. 정확한 단어 세기를 모델에 의존하지 마십시오; 후처리 또는 코드를 사용하십시오.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ko/prompt-engineering/how-llms-actually-work',
        inLanguage: 'ko',
        headline: 'LLM이 실제로 작동하는 방식: 토큰, 어텐션, 추론',
        description: '대규모 언어 모델은 확률 분포를 이용해 다음 토큰을 예측합니다 — 이해하거나 검색하는 것이 아닙니다. 토크나이제이션, 어텐션, RLHF, 추론 매개변수를 학습하십시오.',
        datePublished: '2026-03-30',
        dateModified: '2026-12-18',
        keywords: ['대규모 언어 모델', 'LLM 아키텍처', '트랜스포머', '토크나이제이션', '어텐션 메커니즘', 'RLHF', '온도', '컨텍스트 윈도우', '프롬프트 엔지니어링', 'GPT-6.3 Astra', 'Claude'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Transformer' },
          { '@type': 'Thing', name: 'RLHF' },
          { '@type': 'Thing', name: '토크나이제이션' },
        ],
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      },
      gammaEmbedUrl: '/presentations/how-llms-actually-work-static.html',
      gammaDescription: '아래 슬라이드 덱은 다음 내용을 다룹니다: 토크나이제이션이 텍스트를 토큰 ID로 변환하는 방법, 트랜스포머 어텐션의 작동 방식, "중간 손실" 효과, RLHF와 사전 학습의 차이, 그리고 추론 매개변수 참조 표(온도 0.0–2.0, top-p, 최대 토큰 수). PDF를 LLM 아키텍처 참조 카드로 다운로드하십시오.',
      sections: {
        definition: {
          title: 'LLM이란 실제로 무엇인가',
          snippets: [
            { type: 'in-one-sentence', text: '대규모 언어 모델은 학습 과정에서 익힌 패턴을 바탕으로 다음 토큰을 예측하는 통계적 시스템이며, 조회할 수 있는 사실 데이터베이스도, 이전 대화에 대한 기억도 가지고 있지 않습니다.' },
            { type: 'in-plain-terms', text: '예의 바른 검색 엔진이 아닙니다. 오히려 엄청나게 많이 읽은 자동 완성에 가깝습니다. 보통 뒤에 오는 단어를 내놓기 때문에, 익숙한 영역에서는 탁월하고 그 경계를 조금만 벗어나면 확신에 차서 틀립니다.' },
          ],
          content: [
            '**LLM(대규모 언어 모델)은 입력 토큰 시퀀스가 주어졌을 때 다음으로 가장 확률이 높은 토큰을 예측하도록 학습된 트랜스포머 기반 신경망입니다 — 데이터베이스, 검색 엔진, 또는 추론 시스템이 아닙니다.** 모델은 학습 중 웹 페이지, 책, 코드 및 기타 텍스트에서 수천억 개의 단어를 처리함으로써 토큰 간의 통계적 관계를 학습합니다.',
            '프롬프트를 입력하면 모델은 텍스트를 숫자 토큰 ID 시퀀스로 변환하고, 이를 수십 개의 트랜스포머 레이어를 통해 전달한 뒤, 전체 어휘(일반적으로 100,000–200,000개 토큰)에 대한 확률 분포를 출력합니다. 그 분포에서 토큰 하나를 샘플링하여 시퀀스에 추가하고, 정지 토큰이 생성되거나 출력 한계에 도달할 때까지 이 과정을 반복합니다.',
            '이 아키텍처는 사용자들을 혼란스럽게 하는 여러 행동을 설명합니다: LLM이 그럴듯하지만 거짓된 사실을 "[환각](/ko/prompt-engineering/prompt-engineering-glossary#hallucination)"하는 이유(검증된 진실이 아닌 확률적으로 그럴듯한 텍스트를 예측하기 때문), 산술 계산에 실패할 수 있는 이유(실제 계산이 아닌 토큰 패턴 때문), 그리고 프롬프트를 바꾸면 출력이 달라지는 이유(서로 다른 토큰 시퀀스가 서로 다른 확률 분포를 유발하기 때문)입니다.',
          ],
          tableFormat: true,
          columns: ['속성', 'LLM', '전통적인 소프트웨어'],
          rows: [
            { '속성': '작동 방식', 'LLM': '학습된 확률 분포를 통해 다음 토큰을 예측', '전통적인 소프트웨어': '결정론적 명령을 실행' },
            { '속성': '출력 결정론', 'LLM': '확률적 — 동일한 입력도 다른 출력을 생성할 수 있음', '전통적인 소프트웨어': '결정론적 — 동일한 입력은 항상 동일한 출력을 생성' },
            { '속성': '지식 출처', 'LLM': '학습 중 모델 가중치에 인코딩된 패턴', '전통적인 소프트웨어': '실행 시 데이터베이스 또는 파일에서 읽음' },
            { '속성': '오류 유형', 'LLM': '자신감 있지만 틀린 (환각)', '전통적인 소프트웨어': '충돌 또는 오류 코드 반환' },
            { '속성': '업데이트 방식', 'LLM': '재학습 또는 파인튜닝 필요', '전통적인 소프트웨어': '코드 변경 또는 데이터베이스 업데이트' },
          ],
        },
        tldr: {
          title: '핵심 요점',
          isTldr: true,
          items: [
            '**LLM은 답변이 아닌 토큰을 예측합니다.** 통계적으로 확률이 높은 텍스트 시퀀스를 생성합니다 — 검색된 사실, 논리적 추론, 또는 검증된 정보가 아닙니다.',
            '**1 토큰 ≈ 영어 단어 0.75개.** 1,000단어 문서는 약 1,300개의 토큰을 사용합니다. 다른 언어에서는 비율이 다릅니다.',
            "**[온도](/ko/prompt-engineering/prompt-engineering-glossary#temperature)는 창의성과 결정성의 균형을 조절합니다.** 온도 0은 거의 결정적이고, 1.0은 확률에 비례한 샘플링이며, 1.5를 넘으면 환각 위험이 커집니다. 많은 클라우드 모델은 이 설정을 더 이상 받지 않습니다.",
            '**[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 메모리가 아닙니다.** GPT-6.3 Astra: 105만 토큰. Claude Opus 5.5: 100만 토큰. Gemini 4 Carbon: 100만 토큰. 세션 간에는 아무것도 유지되지 않습니다.',
            "**위치가 중요합니다.** 모델은 대체로 긴 컨텍스트의 중간보다 처음과 끝의 정보를 더 잘 활용합니다. 핵심 지시는 처음과 끝에 두십시오.",
            '**[RLHF](/ko/prompt-engineering/prompt-engineering-glossary#rlhf)는 능력이 아닌 행동을 형성합니다.** 거절, 어조, 유용성은 기본 아키텍처가 아닌 학습 후 파인튜닝에서 비롯됩니다.',
          ],
        },
        tokenization: {
          title: '[토크나이제이션](/ko/prompt-engineering/prompt-engineering-glossary#tokenization): 텍스트가 숫자가 되는 방법',
          content: [
            "**LLM이 텍스트를 처리하려면 먼저 정수 토큰 ID의 나열로 바꿔야 하며, 이 과정을 [토크나이제이션](/ko/prompt-engineering/prompt-engineering-glossary#tokenization)이라고 합니다.** OpenAI가 공개한 tiktoken 토크나이저는 바이트 페어 인코딩(BPE)을 사용해 텍스트를 자주 나오는 하위 단어로 나눕니다. 다른 업체는 자체 방식을 쓰므로 같은 글이라도 토큰 수가 다를 수 있습니다.",
            "토크나이제이션은 언어에 따라 다릅니다. 영어 텍스트는 평균적으로 단어 0.75개당 토큰 1개에 해당합니다. 중국어와 일본어를 비롯한 다른 언어는 비율이 다르며 같은 내용에 더 많은 토큰이 필요할 수 있습니다. 이는 API 비용과 컨텍스트 윈도우 사용에 영향을 주므로 사용하는 모델의 토크나이저로 세어 보십시오. 아래 예시는 OpenAI의 o200k_base 인코딩으로 센 것입니다. 이전의 cl100k_base 인코딩은 \"ChatGPT\"를 3개, \"你好世界\"를 5개 토큰으로 나눕니다. 이 비율은 대략적인 경험칙일 뿐이며 토크나이저에 따라 크게 다릅니다.",
          ],
          tableFormat: true,
          columns: ['입력 텍스트', '토큰', '토큰 수'],
          rows: [
            { '입력 텍스트': '"Hello, world!"', '토큰': '"Hello", ",", " world", "!"', '토큰 수': '4' },
            { '입력 텍스트': '"Tokenization"', '토큰': '"Token", "ization"', '토큰 수': '2' },
            { '입력 텍스트': '"ChatGPT"', '토큰': '"Chat", "GPT"', '토큰 수': '2' },
            { '입력 텍스트': '"你好世界" (안녕하세요, 중국어)', '토큰': '"你好", "世界"', '토큰 수': '2' },
          ],
        },
        attention: {
          title: '트랜스포머 어텐션 작동 방식',
          content: [
            '**트랜스포머 아키텍처는 셀프 어텐션이라는 메커니즘을 사용하여 각 토큰이 자신의 표현을 계산할 때 시퀀스의 다른 모든 토큰에 얼마나 "주의를 기울여야" 하는지를 결정합니다.** 각 토큰에 대해 모델은 쿼리(Q), 키(K), 값(V)이라는 세 개의 벡터를 계산하고, Q와 K의 내적으로 어텐션 점수를 계산한 뒤 소프트맥스로 스케일링 및 정규화합니다.',
            '멀티헤드 어텐션은 이 과정을 여러 "헤드"에서 병렬로 실행합니다(Llama 3.1 8B는 레이어당 32개의 어텐션 헤드를 사용하며, 비공개 최신 모델의 헤드 수는 공개되지 않습니다). 각 헤드는 서로 다른 관계 패턴을 학습합니다. 일부 헤드는 구문적 관계(주어-동사), 다른 헤드는 의미적 유사성, 또 다른 헤드는 공참조(대명사를 명사와 연결)에 특화됩니다.',
            "실무에서 중요한 영향은 \"중간 손실(lost in the middle)\" 효과입니다. Liu et al.(2023)은 필요한 정보가 긴 컨텍스트의 처음이나 끝이 아니라 중간에 있을 때 성능이 떨어진다는 것을 확인했습니다. 긴 프롬프트에서는 경험칙으로 핵심 지시를 시스템 프롬프트에 두고 가장 중요한 제약을 메시지 끝에서 한 번 더 반복하십시오.",
          ],
        },
        training: {
          title: 'LLM 학습 방법: 사전 학습과 RLHF',
          content: [
            '**LLM 학습은 두 가지 뚜렷한 단계로 이루어집니다: 사전 학습(원시 텍스트에서 언어 패턴 학습)과 학습 후 정렬(인간 피드백으로 행동 형성).** 이 두 단계는 서로 다른 능력을 만들어 내며, 유사한 벤치마크 점수에도 불구하고 서로 다른 연구소의 모델이 왜 다르게 행동하는지를 설명합니다.',
            '사전 학습 중에 모델은 대규모 코퍼스를 처리합니다 — Meta는 Llama 3 제품군에 대해 약 15조 개의 토큰이라는 수치를 공개했습니다. OpenAI, Anthropic, Google DeepMind는 비공개 최신 모델의 코퍼스 규모를 공개하지 않으므로, GPT-6.3 Astra이나 Claude Opus 5.5, Gemini 4 Carbon에 대해 인용되는 수치는 공개된 값이 아니라 추정치입니다. 목표는 단순합니다: 다음 토큰을 예측하는 것입니다. 명시적인 지식은 저장되지 않으며, 모든 정보는 통계적 패턴으로 모델 가중치에 인코딩됩니다.',
            '학습 후 정렬 — 일반적으로 인간 피드백 강화 학습(RLHF) 또는 그 변형(RLAIF, DPO) — 은 모델을 유용한 어시스턴트로 만들어 줍니다. 인간 평가자가 유용성, 무해성, 정직성을 기준으로 출력을 평가합니다. 그 평가를 바탕으로 보상 모델이 학습되고, 기반 LLM은 보상을 최대화하도록 파인튜닝됩니다. RLHF는 거절 행동, 어조, 안전 가이드라인을 결정하며 — 기본 아키텍처가 아닙니다.',
          ],
          items: [
            "**사전 학습:** 웹 규모의 데이터에서 다음 토큰을 비지도 방식으로 예측합니다. 언어 패턴, 세계 지식, 추론의 지름길이 모델 가중치에 담깁니다. 공개 가중치 모델은 약 10억 개에서 1조 개 이상의 파라미터까지 다양합니다. 전문가 혼합(MoE) 모델은 토큰당 활성화되는 수보다 훨씬 큰 총량을 내세우므로 비용과 하드웨어를 가늠할 때는 활성 파라미터를 비교하십시오.",
            '**지도 파인튜닝(SFT):** 순수 텍스트 예측기가 아닌 어시스턴트처럼 행동하도록 선별된 지시-응답 쌍으로 모델을 학습합니다.',
            "**RLHF / DPO:** 사람의 선호가 모델을 유용하고 무해하며 정직한 출력으로 이끕니다. DPO(Direct Preference Optimization)는 연산 부담이 더 적은 대안으로 Llama 3 모델에 사용되었습니다.",
            '**Constitutional AI (Anthropic):** Anthropic은 서면 원칙("헌법")으로 Claude를 학습시킵니다. 2022년 연구에서는 이 원칙에 따른 AI 피드백으로 사람의 평가에 대한 의존을 줄였습니다.',
          ],
        },
        inference: {
          title: '추론 작동 방식: 샘플링과 디코딩',
          content: [
            '**추론 중에 모델은 토큰 단위로 출력을 생성합니다 — 전체 어휘에 대한 확률 분포를 계산하고 사용자가 제어하는 디코딩 매개변수에 따라 샘플링합니다.** 가장 중요한 세 가지 매개변수는 [온도](/ko/prompt-engineering/prompt-engineering-glossary#temperature), [top-p](/ko/prompt-engineering/prompt-engineering-glossary#top-p)(핵 샘플링), 최대 토큰 수입니다.',
            "추론은 두 단계로 이루어집니다. 프리필(prefill)에서는 프롬프트 전체를 한 번에 처리하고, 디코드(decode)에서는 답변을 토큰 하나씩 생성합니다. KV 캐시는 이미 계산한 key와 value 벡터를 저장해 새 토큰마다 다시 계산하지 않게 합니다. 생성이 빨라지지만 메모리 사용량이 컨텍스트 길이에 따라 늘어나며, 로컬 AI에서 긴 컨텍스트에 더 많은 VRAM이 필요한 이유 중 하나입니다.",
            "**클라우드의 최신 모델 상당수는 이제 이 설정을 받지 않습니다.** Claude Opus 5.5는 온도, top-p, top-k를 기본값과 다르게 지정하면 오류를 반환합니다. OpenAI는 추론이 켜진 GPT-6 Astra에서 온도와 top-p를 제거하라고 안내합니다. Google에 따르면 Gemini 3.6 이상 모델은 사용자 지정 값을 무시합니다. 따라서 아래 표는 주로 Ollama, LM Studio, llama.cpp에서 돌리는 로컬 AI 모델과 아직 이 매개변수를 받는 API에 해당합니다.",
          ],
          tableFormat: true,
          columns: ['매개변수', '범위', '효과', '최적 용도'],
          rows: [
            { '매개변수': '온도', '범위': '0.0 – 2.0', '효과': '확률 분포를 날카롭게(낮음) 또는 평탄하게(높음) 만듦', '최적 용도': '코드/사실에는 0; 글쓰기에는 0.7; 창의적 과제에는 1.0' },
            { '매개변수': 'Top-p (핵)', '범위': '0.0 – 1.0', '효과': '누적 확률이 p에 도달하는 토큰으로 샘플링을 제한', '최적 용도': '대부분의 과제에는 0.9–0.95; 제약된 출력에는 0.5' },
            { '매개변수': 'Top-k', '범위': '1 – 어휘 크기', '효과': '다음으로 가장 확률 높은 k개의 토큰으로 샘플링을 제한', '최적 용도': '덜 사용됨; top-p가 일반적으로 선호됨' },
            { '매개변수': '최대 토큰 수', '범위': '1 – 컨텍스트 한계', '효과': '출력 길이의 하드 정지', '최적 용도': '잘림을 방지하려면 예상 출력 길이의 2배로 설정' },
            { '매개변수': '빈도 패널티', '범위': '-2.0 – 2.0', '효과': '이미 생성된 토큰의 반복을 줄임', '최적 용도': '긴 문서에는 0.1–0.3; 코드에는 0' },
          ],
        },
        contextWindowSection: {
          title: '[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window): 모델이 볼 수 있는 것',
          content: [
            '**[컨텍스트 윈도우](/ko/prompt-engineering/prompt-engineering-glossary#context-window)는 모델이 단일 추론 호출에서 처리할 수 있는 최대 토큰 수입니다 — 시스템 프롬프트, 대화 기록, 문서, 현재 사용자 메시지를 모두 합한 것입니다.** 세션 간에는 아무것도 유지되지 않으며, 모델은 매번 새롭게 시작합니다.',
            '컨텍스트 윈도우 크기는 모델에 따라 크게 다르며, 어떤 사용 사례가 실용적인지에 직접적으로 영향을 미칩니다:',
            "GPT-6.3 Astra, Gemini 4 Carbon, Llama의 단어 수는 토큰당 영어 단어 약 0.75개로 추정한 값이며(Claude 수치는 Anthropic 자료), 페이지 수는 대략적인 값입니다. 위 수치는 모델의 최대치입니다. 로컬 AI는 더 작게 불러오는 경우가 많습니다. Ollama의 기본값은 VRAM 24 GiB 미만에서 4k, 24~48 GiB에서 32k, 48 GiB 이상에서 256k 토큰이므로 긴 문서를 보내기 전에 설정을 올리십시오.",
          ],
          tableFormat: true,
          columns: ['모델', '컨텍스트 윈도우', '대략적인 단어 수 환산', '실용적인 문서 한계'],
          rows: [
            { '모델': 'GPT-6.3 Astra (OpenAI)', '컨텍스트 윈도우': '1,050,000 토큰', '대략적인 단어 수 환산': '약 790,000단어', '실용적인 문서 한계': '약 1,600페이지 PDF' },
            { '모델': 'Claude Opus 5.5 (Anthropic)', '컨텍스트 윈도우': '1,000,000 토큰', '대략적인 단어 수 환산': '약 555,000단어', '실용적인 문서 한계': '약 1,150페이지 PDF' },
            { '모델': 'Gemini 4 Carbon (Google DeepMind)', '컨텍스트 윈도우': '1,048,576 토큰', '대략적인 단어 수 환산': '약 786,000단어', '실용적인 문서 한계': '약 1,630페이지 PDF' },
            { '모델': 'Llama 3.1 8B (Meta, Ollama 경유)', '컨텍스트 윈도우': '128,000 토큰', '대략적인 단어 수 환산': '약 96,000단어', '실용적인 문서 한계': '약 200페이지 PDF' },
          ],
        },
        implications: {
          title: '프롬프트 엔지니어링에 대한 시사점',
          content: [
            '**LLM 아키텍처를 이해하면 프롬프트 품질이 직접적으로 향상됩니다 — 토큰 위치, 온도, 컨텍스트 윈도우 활용도, 출력 길이는 모두 출력 신뢰성에 측정 가능한 영향을 미칩니다.**',
          ],
          items: [
            "**핵심 지시를 먼저 배치하십시오.** 시스템 프롬프트는 모든 사용자 메시지보다 먼저 처리됩니다. 긴 프롬프트 중간에 묻힌 지시는 \"중간 손실\" 효과 때문에 놓치기 쉽습니다. 제약과 역할 정의는 시스템 프롬프트에 두십시오.",
            '**온도는 이진 스위치가 아닌 조절 다이얼입니다.** 모델이 이 설정을 받는다면 코드 생성과 사실 기반 과제에는 온도 0을 사용하십시오. 콘텐츠 생성에는 0.5–0.7을 사용하십시오. 1.0 초과는 다양성을 높이지만 환각 위험도 크게 증가합니다.',
            '**토큰 수는 비용과 지연 시간에 선형적으로 영향을 미칩니다.** API 가격은 토큰당(입력 및 출력) 책정됩니다. 일일 사용자 100명의 10,000 토큰 시스템 프롬프트는 입력만으로도 하루 100만 토큰의 비용이 발생합니다 — 지시사항을 철저하게 압축하십시오.',
            '**모델은 자신이 틀렸다는 것을 "알지" 못합니다.** 환각은 토큰 예측의 구조적 특성입니다 — 모델은 검증된 정보가 아닌 통계적으로 확률이 높은 것을 출력합니다. 중요한 응용 프로그램에서는 항상 사실 주장을 검증하십시오.',
            '**컨텍스트 윈도우 ≠ 어텐션 품질.** 1,000,000 토큰 컨텍스트 윈도우가 모델이 모든 1,000,000 토큰에 동등하게 주의를 기울인다는 의미는 아닙니다. 매우 긴 문서는 모두 보내기보다 나누어 관련 부분만 검색하는 방식(RAG)을 고려하십시오.',
          ],
        },
        misconceptions: {
          title: 'LLM에 대한 일반적인 오해',
          content: ['**LLM에 관한 이러한 오해들은 잘못 설계된 프롬프트와 잘못된 기대로 이어지는 경우가 많습니다:**'],
          tableFormat: true,
          columns: ['오해', '실제로 일어나는 일', '프롬프트 엔지니어링에 대한 시사점'],
          rows: [
            { '오해': '"모델이 내 문서를 읽고 이해한다"', '실제로 일어나는 일': '모델은 토큰 시퀀스를 처리하고 연속을 예측합니다 — 독해가 이루어지지 않습니다', '프롬프트 엔지니어링에 대한 시사점': '추출하고자 하는 것을 명시적으로 지정하십시오; 모델이 목표를 추론한다고 가정하지 마십시오' },
            { '오해': '"모델이 지난 대화를 기억한다"', '실제로 일어나는 일': '각 API 호출은 무상태입니다; 기록은 컨텍스트 윈도우에 명시적으로 포함해야 합니다', '프롬프트 엔지니어링에 대한 시사점': '관련 이전 컨텍스트를 시스템 프롬프트 또는 대화 기록에 포함시키십시오' },
            { '오해': '"모델이 현재 날짜를 안다"', '실제로 일어나는 일': '모델에는 학습 종료일이 있으며 알려주지 않으면 오늘 날짜를 모릅니다', '프롬프트 엔지니어링에 대한 시사점': '날짜에 민감한 과제의 경우 시스템 프롬프트에 현재 날짜를 주입하십시오' },
            { '오해': '"온도가 높을수록 더 똑똑한 출력이 나온다"', '실제로 일어나는 일': '온도는 능력이나 정확도가 아닌 샘플링 무작위성을 제어합니다', '프롬프트 엔지니어링에 대한 시사점': '분석 과제에는 낮은 온도(0.0–0.3)를 사용하십시오; 창의적 변형에는 높은 온도를 사용하십시오' },
            { '오해': '"모델이 문자 수를 안정적으로 셀 수 있다"', '실제로 일어나는 일': '토큰 경계는 서브워드 단위입니다; 정확한 문자 또는 단어 계산은 기본 기능이 아닙니다', '프롬프트 엔지니어링에 대한 시사점': '정확한 단어 세기를 모델에 의존하지 마십시오; 후처리 또는 코드를 사용하십시오' },
          ],
        },
        promptquorumBridge: {
          title: 'PromptQuorum에서 여러 모델의 온도 효과 테스트',
          content: [
            '**Temperature는 모델마다 다르게 작동하므로 모델과 작업별로 조정하십시오.** 낮은 temperature와 높은 temperature 사이에서 출력이 얼마나 달라지는지, 출력이 얼마나 길어지는지는 모델과 모델 세대에 따라 다를 수 있습니다. 기본값을 정하기 전에 자신의 프롬프트를 몇 가지 temperature 값에서 시험해 보십시오.',
            "PromptQuorum의 멀티 모델 전송을 사용하면 하나의 프롬프트를 여러 모델에 동시에 실행하고 출력을 나란히 비교할 수 있습니다. 온도는 이 설정을 아직 받는 모델에서만 효과가 있습니다.",
          ],
        },
        globalContext: {
          title: '지역별 LLM 아키텍처 차이',
          content: [
            '**LLM 계열마다 학습 데이터와 토크나이제이션이 다르며, 사용에 적용되는 규정도 시장마다 다릅니다.** 이러한 차이를 이해하는 것은 모델을 전 세계적으로 배포하는 팀에게 매우 중요합니다.',
            "**Qwen은 Qwen4-35B-A3B 같은 공개 가중치 모델을 배포합니다.** 모델 카드에는 1,048,576 토큰의 기본 컨텍스트와 선형 어텐션과 희소 어텐션을 결합한 하이브리드 구조가 적혀 있습니다. 모델 계열마다 토크나이저가 달라 같은 중국어, 일본어, 한국어 글도 토큰 수가 다를 수 있으므로 실제로 쓰는 모델의 토크나이저로 세십시오.",
            "**프랑스에 본사를 둔 Mistral AI는 Mistral Small 4와 Mistral Large 4를 제공합니다.** 공식 문서는 Large 4를 100만 토큰 컨텍스트와 160개 이상의 언어를 지원하는 공개 가중치 전문가 혼합 모델로 설명합니다. Mistral은 학습 데이터셋을 공개하지 않는다고 밝히고 있으므로, GDPR과 EU AI 법 준수 여부는 업체 소재지로 추정하지 말고 자체 배포 환경에서 확인하십시오.",
            "**DeepSeek은 DeepSeek-V4를 공개 가중치로 배포합니다.** 모델 카드에 따르면 V4-Pro는 총 1.6조 개, 활성 490억 개 파라미터의 전문가 혼합 모델이고, V4-Flash는 총 2,840억 개, 활성 130억 개이며, 100만 토큰 컨텍스트와 하이브리드 어텐션을 갖춥니다. 더 새로운 V4.1-Flash도 공개되어 있습니다.",
          ],
        },
        relatedReading: {
          title: '관련 읽을거리',
          items: [
            '[기초: 프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — LLM 아키텍처 지식을 체계적인 프롬프트 설계에 적용하는 방법',
            '[기초: 컨텍스트 윈도우 설명 — AI가 잊는 이유](/ko/prompt-engineering/context-windows-explained-why-ai-forgets) — 컨텍스트 윈도우 한계와 검색 전략에 대한 심층 분석',
            '[기초: 토큰, 비용, 한계: AI 프롬프팅의 경제학](/ko/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 토큰 가격 책정, 요청 한도, GPT-6.3 Astra, Claude, Gemini 전반의 비용 최적화',
            '[기초: AI 환각 설명 — LLM이 정보를 꾸며내는 이유](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 토큰 예측과 사실 검색 부재가 어떻게 신뢰도 오류로 이어지는지',
            '[AI 한계: LLM이 할 수 없는 것들](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — 모든 LLM이 공유하는 8가지 구조적 제약과 각각에 대한 엔지니어링 해결책',
          ],
        },
        howToStart: {
          title: 'LLM 작동 방식 이해하는 법',
          numberedItems: [
            '**토큰부터 시작하십시오: LLM이 글자나 단어가 아닌 토큰(서브워드 단위)을 보며, 영어에서는 일반적으로 단어당 1–2 토큰임을 이해하십시오.** 온라인 토크나이저(OpenAI 제공 도구 등)를 사용하여 샘플 텍스트의 토큰을 세어 보십시오. "ChatGPT"가 어떻게 "Chat" + "GPT"로 분할되는지, 그리고 이것이 가격 책정과 컨텍스트 윈도우에 어떤 영향을 미치는지 확인하십시오.',
            '**트랜스포머 아키텍처의 세 가지 핵심 레이어를 학습하십시오: 임베딩, 어텐션, 출력 프로젝션.** 직접 구현할 필요는 없지만 개념적으로 이해하십시오: 임베딩은 토큰을 벡터로 변환하고, 어텐션은 모든 토큰 쌍을 비교하여 관계를 파악하며, 출력 프로젝션은 다시 어휘로 매핑합니다. 이것이 LLM이 맥락을 이해하는 이유와 환각을 일으키는 이유를 설명합니다.',
            '**LLM이 환각을 일으키는 이유를 이해하십시오: "올바른 사실"이 아닌 학습 데이터 패턴을 기반으로 "확률적으로 그럴듯한 다음 토큰"을 예측합니다.** 학습 데이터에 특정 주제에 대한 상충되거나 부족한 정보가 있으면 모델의 최선의 추측이 틀릴 수도 있습니다. 이는 수정 가능한 버그가 아닌 근본적인 특성입니다. 사실 기반 과제에는 온도(T)를 낮게, 창의적인 과제에는 높게 설정하십시오.',
            "**온도와 top-p를 실험하여 출력이 어떻게 변하는지 확인하십시오.** T=0.0(결정론적), T=0.7(다양하지만 일관성 있음), T=1.5(무작위)에서 텍스트를 생성하십시오. 더 높은 T = 더 많은 변형임을 확인하십시오. top-p(핵 샘플링)이 확률이 낮은 토큰을 필터링하여 의미 없는 출력을 줄인다는 것을 이해하십시오. 많은 클라우드 모델이 이 설정을 거부하거나 무시하므로 로컬 AI 모델로 실험하십시오.",
            '**컨텍스트 윈도우를 이해하십시오: 모델은 최근 토큰의 고정된 윈도우만 "봅니다".** GPT-6.3 Astra의 105만 토큰 윈도우는 약 790,000단어에 해당합니다. 오래된 정보는 윈도우 밖으로 벗어나기 때문에 "잊혀집니다". 이것이 LLM이 긴 대화에서 이전 정보와 모순되는 발언을 하는 이유를 설명합니다.',
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'LLM은 인간처럼 텍스트를 이해합니까?',
              a: '아닙니다. LLM은 인간적 의미에서 텍스트를 이해하지 않습니다. 학습 중 학습된 패턴을 기반으로 이전 토큰을 고려하여 통계적으로 가장 확률이 높은 다음 토큰을 예측합니다. 이해, 의도, 의식은 없습니다 — 약 100,000–200,000개 토큰의 어휘에 대한 가중된 확률 분포만 있을 뿐입니다.',
            },
            {
              q: 'LLM에서 토큰이란 무엇입니까?',
              a: '토큰은 LLM이 처리하는 가장 작은 단위입니다 — 영어에서는 약 단어 0.75개에 해당하며, 다른 언어에서는 비율이 다릅니다. 단어, 서브워드, 구두점, 공백이 모두 토큰이 됩니다. OpenAI가 공개한 tiktoken 토크나이저는 BPE(Byte Pair Encoding)로 텍스트를 토큰으로 분할합니다. 1,000단어 문서는 영어로 약 1,300개의 토큰이 됩니다.',
            },
            {
              q: 'LLM에서 온도는 무엇을 합니까?',
              a: "온도는 모델이 확률 분포에서 얼마나 무작위로 샘플링하는지를 제어합니다. 온도 0은 항상 가장 높은 확률의 다음 토큰을 선택합니다(결정론적). 온도 1.0은 분포에서 비례적으로 샘플링합니다. 1.5 초과는 분포를 평탄하게 만들고 환각 위험을 높입니다. 대부분의 프로덕션 사용 사례에서는 0.1에서 0.7 사이가 가장 효과적입니다. Claude Opus 5.5와 GPT-6.3 Astra를 비롯한 여러 클라우드 최신 모델은 사용자 지정 온도를 받지 않지만, 로컬 AI 런타임에서는 설정할 수 있습니다.",
            },
            {
              q: '프롬프트에서 정보의 위치가 왜 중요합니까?',
              a: "모델은 대체로 긴 컨텍스트의 중간보다 처음과 끝의 정보를 더 잘 활용합니다. Liu et al.(2023)이 설명한 \"중간 손실\" 효과입니다. 긴 프롬프트에서는 가장 중요한 지시를 처음에 두고 주요 제약을 끝에서 반복하십시오.",
            },
            {
              q: 'RLHF란 무엇이며 모델 출력에 어떤 영향을 미칩니까?',
              a: '인간 피드백 강화 학습(RLHF)은 인간 평가자가 모델 출력을 채점하고 그 채점을 기반으로 보상 모델이 학습되는 학습 후 단계입니다. 기반 LLM은 보상을 최대화하도록 파인튜닝됩니다. RLHF는 거절, 어조, 유용성, 안전 행동을 형성합니다 — 이것이 서로 다른 연구소의 모델이 유사한 벤치마크 점수에도 불구하고 동일한 프롬프트에서 다르게 행동하는 이유입니다.',
            },
            {
              q: '컨텍스트 윈도우와 메모리의 차이는 무엇입니까?',
              a: '컨텍스트 윈도우는 단일 추론 호출 중에 모델이 볼 수 있는 모든 텍스트입니다 — 시스템 프롬프트, 기록, 현재 메시지를 포함합니다. 지속적인 메모리가 아닙니다: 대화가 끝나면 모델은 아무것도 유지하지 않습니다. GPT-6.3 Astra: 1,050,000 토큰. Claude Opus 5.5: 1,000,000 토큰. Gemini 4 Carbon: 1,048,576 토큰.',
            },
            {
              q: '"중간 손실" 효과란 무엇이며 어떻게 피할 수 있습니까?',
              a: "\"중간 손실\" 효과는 Liu et al.(2023)이 설명한 현상으로, 필요한 정보가 긴 컨텍스트의 처음이나 끝이 아닌 중간에 있을 때 성능이 떨어집니다. 줄이려면 핵심 지시를 시스템 프롬프트에 두고, 중요한 내용을 앞쪽에 배치하며, 핵심 제약을 끝에서 반복하십시오. 문서가 매우 많다면 전부 보내는 것보다 검색 증강 생성(RAG)이 더 나은 경우가 많습니다.",
            },
            {
              q: 'RLHF와 Constitutional AI의 차이는 무엇입니까?',
              a: 'RLHF(인간 피드백 강화 학습)는 인간 평가자가 출력을 채점하고, 보상 모델을 학습하며, 보상을 최대화하도록 LLM을 파인튜닝하는 학습 후 기법입니다. Anthropic이 2022년에 발표한 Constitutional AI에서는 모델이 서면 원칙에 따라 자신의 답변을 비판하고 수정한 뒤 AI의 선호 판단에서 학습하므로, 유해성에 관한 사람의 평가가 훨씬 적게 필요합니다.',
            },
            {
              q: 'GPT-6.3 Astra, Claude, Gemini의 아키텍처적 차이는 무엇입니까?',
              a: '세 모델 모두 트랜스포머 기반 LLM이지만 규모와 학습 후 처리에서 차이가 있습니다. GPT-6.3 Astra(OpenAI): 1,050,000 토큰. Claude Opus 5.5(Anthropic): 1,000,000 토큰, Anthropic은 서면 "헌법"이 학습 방향을 정한다고 밝힙니다. Gemini 4 Carbon(Google DeepMind): 1,048,576 토큰. 최상위 모델의 컨텍스트 윈도우가 이제 비슷한 수준이므로, 중요한 차이는 학습 후 처리, 비용, 지연 시간, 과제별 적합성입니다.',
            },
            {
              q: '1,000단어 텍스트의 토큰 수는 몇 개입니까?',
              a: '영어에서 1,000단어 ≈ 1,300–1,350 토큰입니다. 대략 1 토큰 = 0.75단어입니다. 중국어와 일본어를 비롯한 다른 언어는 비율이 다르므로 사용하는 모델의 토크나이저로 세어 보십시오. 토큰 수는 API 비용과 컨텍스트 윈도우 소비에 직접적으로 영향을 미칩니다. 토크나이저는 공급사마다 다릅니다. Anthropic은 현행 토크나이저에서 100만 토큰이 약 555,000단어에 해당한다고 밝히고 있으며, 이는 1,000단어당 약 1,800토큰입니다.',
            },
            {
              q: '온도와 top-p의 차이는 무엇입니까?',
              a: "온도는 전체 확률 분포를 날카롭게 하거나 평탄하게 합니다 — 온도 0 = 결정론적, 온도 1.0 = 표준, 온도 2.0 = 매우 무작위적. Top-p(핵 샘플링)는 샘플링을 누적 확률이 p에 도달하는 가장 작은 토큰 집합으로 제한합니다 — top-p 0.9는 \"확률 질량의 90%를 구성하는 토큰에서 샘플링\"을 의미합니다. 대부분의 과제에서는 온도가 아닌 top-p(0.8–0.95)를 조정하십시오; 온도는 창의성 제어를 위해 가장 효과적입니다. Claude Opus 5.5와 GPT-6.3 Astra를 비롯한 여러 클라우드 최신 모델은 사용자 지정 온도를 받지 않지만, 로컬 AI 런타임에서는 설정할 수 있습니다.",
            },
            { q: "1억 토큰 컨텍스트 윈도우는 무슨 뜻인가요?", a: "한 번의 요청에서 1억 토큰을 읽을 수 있다는 뜻입니다. 2024년 8월 이 크기의 연구 모델 LTM-2-mini를 발표한 Magic은 약 1,000만 줄의 코드 또는 소설 약 750권 분량이라고 설명합니다. GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon은 약 100만 토큰으로 대략 100분의 1입니다. 윈도우 크기는 얼마나 담을 수 있는지를 말할 뿐, 모든 부분을 안정적으로 활용한다는 뜻은 아닙니다." },
            { q: "토큰은 답변의 품질과 길이에 어떤 영향을 주나요?", a: "입력과 답변은 컨텍스트 윈도우를 함께 쓰며, 모델마다 출력 길이 상한도 있습니다. GPT-6.3 Astra와 Claude Opus 5.5는 128,000 토큰입니다. 최대 토큰 수를 낮게 잡으면 답변이 문장 중간에서 끊길 수 있습니다. 입력이 길수록 비용이 늘고 응답이 느려지며 윈도우가 찰수록 정확도가 떨어질 수 있으므로, 전부가 아니라 관련 있는 내용을 보내십시오." },
            { q: "토큰은 벡터인가요?", a: "그 자체로는 아닙니다. 토큰은 텍스트 조각이며 토크나이저가 정수 ID를 부여합니다. 모델 안에서는 각 ID에 해당하는 임베딩, 즉 숫자 벡터를 찾아 트랜스포머 층이 그 벡터를 처리합니다. 다시 말해 토큰은 벡터로 표현됩니다." },
          ],
        },
        sources: {
          title: '출처 및 추가 읽을거리',
          items: [
            '[Vaswani et al., 2017. "Attention Is All You Need"](https://arxiv.org/abs/1706.03762) — 모든 현대 LLM의 기반이 되는 셀프 어텐션 메커니즘을 소개한 원본 트랜스포머 논문',
            '[Liu et al., 2023. "Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) — 긴 컨텍스트에서 필요한 정보의 위치에 따라 성능이 달라짐을 보인 연구',
            '[Ouyang et al., 2022. "Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) — GPT-3에 RLHF를 도입한 InstructGPT 논문, ChatGPT 및 현대 정렬된 LLM의 기반',
            '[OpenAI. 토크나이저 문서](https://platform.openai.com/docs/guides/tokens) — 토큰 계산 및 GPT 모델용 텍스트 인코딩 방법에 대한 대화형 가이드',
            '[Grattafiori et al., 2024. "The Llama 3 Herd of Models"](https://arxiv.org/abs/2407.21783) — Llama 3 아키텍처, 약 15조 토큰 규모의 사전 학습 코퍼스, 지시 튜닝 파이프라인에 관한 Meta의 논문',
            '[Anthropic. Constitutional AI: Harmlessness from AI Feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) — 순수 RLHF의 대안으로 모델 행동을 안내하기 위해 "헌법"을 사용하는 것에 관한 Anthropic 연구',
            '[HuggingFace. Tokenizers Library & Summary](https://huggingface.co/docs/transformers/main/tokenizer_summary) — 현대 LLM에서 사용되는 BPE, WordPiece, SentencePiece 및 기타 토크나이제이션 알고리즘에 대한 기술적 심층 분석',
            '[Google DeepMind. Gemini 1.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_1_5_tech_report.pdf) — 100만 토큰 컨텍스트 윈도우를 가진 최신 모델의 아키텍처 및 성능 분석',
            '[EleutherAI. GPT-NeoX-20B: An Open-Source Autoregressive Language Model](https://arxiv.org/abs/2204.06745) — 오픈 소스 모델 학습 문서화 및 대규모 LLM 개발의 아키텍처 선택 분석',
            '[Fu et al., 2023. "Hungry Hungry Hippos: Towards Language Modeling with State Space Models"](https://arxiv.org/abs/2212.14052) — 효율적인 장문 컨텍스트 처리를 위한 순수 트랜스포머 어텐션의 대안에 관한 연구',
            "[Magic. 100M Token Context Windows](https://magic.dev/blog/100m-token-context-windows) — 1억 토큰 연구 모델에 대한 개발사 발표",
            "[Anthropic. Claude Models Overview](https://platform.claude.com/docs/en/models/overview) — Claude의 현재 컨텍스트 및 출력 한도",
            "[OpenAI. GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — GPT-6.3 Astra의 컨텍스트 및 출력 한도",
            "[Google. Gemini 4 Carbon](https://aistudio.google.com/docs/models/gemini-4-carbon) — Gemini 4 Carbon의 컨텍스트 및 출력 한도",
            "[Ollama. Context Length](https://docs.ollama.com/context-length) — 로컬 AI의 기본 컨텍스트 길이",
          ],
        },
      },
    },
  };
