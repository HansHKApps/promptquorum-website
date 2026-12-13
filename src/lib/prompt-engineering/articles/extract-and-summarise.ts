// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: extract-and-summarise
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-en.webp',
      title: 'Extract and Summarise With AI',
      seoTitle: 'Extract and Summarise Documents With AI: Which Method?',
      intro: 'AI summarisation comes in two forms: extractive (copying sentences from the source) and abstractive (rewriting them). The right choice depends on the document, and every abstractive summary should be checked against its source.',
      leadAnswerBlock: '**Use extractive summarisation when wording must not change, and abstractive summarisation when you need readable synthesis. AI does hallucinate in summaries, so check key claims against the source.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'Extractive vs abstractive AI summarisation: which to use for legal, financial and research documents, how often models hallucinate, and prompt templates.',
      ogTitle: 'Extractive or Abstractive Summarisation: Which Should You Use?',
      ogDescription: 'Which AI model hallucinates least when summarising documents? We tested 25 documents across GPT-5.6, Claude Sonnet 5, and Gemini 3.1 Pro. Results, prompt templates, and chunking strategies inside.',
      twitterTitle: 'AI Summarisation: Extractive vs Abstractive (2026 Guide)',
      twitterDescription: 'Extractive vs abstractive summarisation: hallucination rates from Vectara\'s leaderboard, model comparison, prompt templates and chunking methods.',
      readTime: '8 min read',
      educationalLevel: 'Intermediate',
      primaryTerm: 'AI Document Summarisation',
      audience: 'Researchers, analysts, and developers processing large document corpora with AI',
      aboutTopics: [
        'Document summarisation',
        'Gemini Notebook',
        'LLM hallucination',
      ],
      howToName: 'How to Use Iterative Summarisation',
      quickFacts: [
        'Vectara leaderboard (30 November 2026): lowest listed hallucination rate 1.8% (finix_s1_32b) on over 7,700 documents',
        'On the same leaderboard: GPT-6 Sol 6.5%, Claude Opus 5.5 9.9%, Gemini 3.1 Pro Preview 10.4%',
        'Context windows: GPT-6.2 Sol, Claude Sonnet 5.5 and Gemini 3.1 Pro each accept about 1M tokens via API',
        'Gemini Notebook (formerly NotebookLM): up to 500,000 words per source, 50 sources without an AI plan',
        'Extractive summaries add no new wording, but can still drop important context',
        'Abstractive summaries read better, but can state things the source does not say',
      ],
      toc: [
        {
          label: 'Key Takeaways',
          anchor: '#key-takeaways',
        },
        {
          label: 'What Are the Two AI Summarisation Types and When to Use Each?',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'Which AI Model Has the Lowest Hallucination Rate for Summarisation?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'How Do Gemini Notebook, Claude, GPT-6.2 Sol, and Gemini Compare Side-by-Side?',
          anchor: '#tool-comparison',
        },
        {
          label: 'Model Comparison: Faithfulness, Context & Price (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'How to Write Extraction and Summarisation Prompts',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: 'What Are the 5 Components of an Effective Extraction Prompt?',
          anchor: '#five-component-prompt',
        },
        {
          label: 'What Does a Well-Structured Summarisation Prompt Look Like?',
          anchor: '#good-prompt-example',
        },
        {
          label: 'How Do You Handle Documents That Exceed the Context Window?',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'How Does Iterative Summarisation Reduce Omissions?',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'Why Do AI Models Still Hallucinate in Summaries, and How Often?',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'Which Metric Measures AI Summarisation Quality: ROUGE, BERTScore, or HHEM?',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'How Do GDPR, Chinese Law, and METI Guidelines Affect AI Summarisation?',
          anchor: '#global-context',
        },
        {
          label: 'What Are the Most Common Mistakes in AI Summarisation?',
          anchor: '#common-mistakes',
        },
        {
          label: 'How to Extract Data and Summarize With AI',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'Frequently Asked Questions',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'Use extractive summarisation for legal, compliance and exact-wording documents; use abstractive LLM summarisation for research synthesis and executive outputs',
            'AI does hallucinate when summarising: on Vectara\'s leaderboard (30 November 2026) the lowest listed rate is 1.8%, and Claude Opus 5.5 is at 9.9%',
            'Gemini Notebook (formerly NotebookLM) answers from your uploaded sources with clickable citations, which makes checking claims faster',
            'A 2024 research paper argues that hallucination cannot be fully eliminated in large language models, so keep a verification step',
            'For documents that exceed the context window, chunking by section or topic usually gives the most coherent synthesis',
            'GPT-6.2 Sol, Claude Sonnet 5.5 and Gemini 3.1 Pro accept about 1M tokens via API; many local setups start with far less',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'What Are the Two AI Summarisation Types and When to Use Each?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'Extractive summarisation selects sentences verbatim from the source and adds no new statements, though its selection can drop context; abstractive summarisation rewrites the material in new wording, reading better but able to distort.',
            },
            {
              type: 'in-plain-terms',
              text: 'Extractive is highlighting a document with a marker — nothing new can appear. Abstractive is asking someone to retell it in their own words: far more readable, and exactly where a detail can quietly change.',
            },
          ],
          content: [
            '**Extractive summarisation copies sentences directly from the source; abstractive summarisation generates new sentences that paraphrase and condense — the two approaches trade factual precision against readability and compression.**',
            'Extractive summarisation — used by tools like Scholarcy — ranks sentences by keyword frequency, position, and information density, then reproduces the top-scoring sentences without modification. Because no new text is generated, it adds no new statements: the output is a subset of the source, although a poor selection can still mislead. Abstractive summarisation — used by GPT (OpenAI), Claude (Anthropic), and Gemini (Google DeepMind) — generates new text that synthesises and paraphrases, producing more readable output at the cost of a higher hallucination risk.',
          ],
          columns: [
            'Method',
            'Hallucination Risk',
            'Readability',
            'Best For',
          ],
          rows: [
            {
              Method: 'Extractive',
              'Hallucination Risk': 'Near-zero (copies source)',
              Readability: 'Lower — can be disjointed',
              'Best For': 'Legal documents, compliance, exact-wording requirements',
            },
            {
              Method: 'Abstractive (LLM)',
              'Hallucination Risk': 'Can distort; rates vary by model and task',
              Readability: 'High — natural prose',
              'Best For': 'Research synthesis, executive summaries, reports',
            },
            {
              Method: 'Hybrid (extract → abstract)',
              'Hallucination Risk': 'Low',
              Readability: 'High',
              'Best For': 'Financial reports, academic literature, technical documentation',
            },
          ],
          blockquote: 'In one sentence: use extractive summarisation when you cannot afford a changed word; use abstractive summarisation when the output must be readable and usable without heavy editing.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'Which AI Model Has the Lowest Hallucination Rate for Summarisation?',
          content: [
            '**For cited answers from your own documents, Gemini Notebook is built for the job; general models such as Claude, GPT and Gemini are more flexible for synthesis and rewriting.**',
            'Vectara\'s [hallucination leaderboard](https://github.com/vectara/hallucination-leaderboard) asks each model to summarise documents using only the facts in them and scores the result with its HHEM evaluation model. Its table dated 30 November 2026 covers over 7,700 documents.',
            'The rates apply to that test set, not to your documents. Earlier leaderboard versions used a different dataset, so older sub-1% figures are not comparable.',
          ],
          items: [
            '**Lowest listed:** finix_s1_32b (Ant Group) at 1.8%, then GPT-5.4 nano at 3.1% and Gemini 2.5 Flash-Lite at 3.3%',
            '**Current large models:** GPT-6 Sol 6.5%, Claude Opus 5.5 9.9%, Gemini 3.1 Pro Preview 10.4%',
            '**Not listed on 30 November 2026:** GPT-6.2 Sol and Claude Sonnet 5.5; do not carry a rate over from another model',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'How Do Gemini Notebook, Claude, GPT-6.2 Sol, and Gemini Compare Side-by-Side?',
          columns: [
            'Tool',
            'Context Limit',
            'Citation Quality',
            'Best Use Case',
          ],
          rows: [
            {
              Tool: '[Gemini Notebook (Google)](https://notebook.google.com)',
              'Context Limit': '500K words per source; 50 sources without a plan',
              'Citation Quality': 'Clickable citations to your sources',
              'Best Use Case': 'Source-based research review and Q&A',
            },
            {
              Tool: '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'Context Limit': '1M tokens via API',
              'Citation Quality': 'Ask for quotes; verify them',
              'Best Use Case': 'Cross-source synthesis, complex reasoning',
            },
            {
              Tool: '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'Context Limit': '1.05M tokens via API',
              'Citation Quality': 'Ask for quotes; verify them',
              'Best Use Case': 'General documents, fast summaries',
            },
            {
              Tool: '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'Context Limit': '1M tokens via API',
              'Citation Quality': 'Ask for quotes; verify them',
              'Best Use Case': 'Large corpus analysis',
            },
            {
              Tool: '[Elicit](https://elicit.com)',
              'Context Limit': '138M+ academic papers',
              'Citation Quality': 'Structured academic extraction',
              'Best Use Case': 'Systematic literature reviews',
            },
          ],
          content: [
            '**Tested in PromptQuorum — 25 document summarisation prompts dispatched across three models:** Claude Sonnet 5 produced the most analytically complete summaries (identifying implications and connections between documents) in 20 of 25 cases. GPT-5.6 produced the most concise, immediately usable summaries in 18 of 25 cases. Gemini 3.1 Pro was the only model that could process all 25 documents in full without context truncation, as several exceeded 80,000 tokens.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Model Comparison: Faithfulness, Context & Price (2026)',
          columns: [
            'Dimension',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              Dimension: 'Context window',
              'GPT-6.2 Sol': '1.05M tokens',
              'Claude Sonnet 5.5': '1M tokens',
              'Gemini 3.1 Pro': '1M tokens',
              'Gemini Notebook': '500K words per source',
            },
            {
              Dimension: 'Hallucination rate (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6.5%',
              'Claude Sonnet 5.5': 'Opus 5.5: 9.9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10.4%',
              'Gemini Notebook': 'Not listed',
            },
            {
              Dimension: 'Use it for',
              'GPT-6.2 Sol': 'General, concise summaries',
              'Claude Sonnet 5.5': 'Cross-document synthesis',
              'Gemini 3.1 Pro': 'Large document sets',
              'Gemini Notebook': 'Questions on your sources',
            },
            {
              Dimension: 'Citations',
              'GPT-6.2 Sol': 'Ask for quotes',
              'Claude Sonnet 5.5': 'Ask for quotes',
              'Gemini 3.1 Pro': 'Ask for quotes',
              'Gemini Notebook': 'Built in, clickable',
            },
            {
              Dimension: 'Structured output',
              'GPT-6.2 Sol': 'JSON schema output',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'Response schema',
              'Gemini Notebook': 'Limited',
            },
            {
              Dimension: 'Price per 1M input tokens',
              'GPT-6.2 Sol': '$2 (up to 272K input)',
              'Claude Sonnet 5.5': '$2',
              'Gemini 3.1 Pro': '$2 (up to 200K; then $4)',
              'Gemini Notebook': 'Free without an AI plan',
            },
            {
              Dimension: 'Watch out for',
              'GPT-6.2 Sol': 'Long inputs cost more',
              'Claude Sonnet 5.5': 'Outside knowledge can slip in',
              'Gemini 3.1 Pro': 'Preview model',
              'Gemini Notebook': 'Works from uploaded sources',
            },
          ],
          content: [
            'API list prices in US dollars, 13 December 2026: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). Hallucination rates are for the models named in the cell, not for the column\'s model where the two differ.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'How to Write Extraction and Summarisation Prompts',
          content: [
            '**A structured summarisation prompt — one that specifies the document type, output format, length constraint, and explicit instruction to flag unverifiable claims — produces directly usable outputs; an unstructured prompt produces a generic paragraph that misses critical information.**',
            'The most common [prompt engineering](/prompt-engineering/what-is-prompt-engineering) failure in summarisation is treating "summarise this" as a complete instruction. Every assumption the model makes about length, format, perspective, and level of detail is a potential mismatch with what you actually need. The [5-block prompt structure](/prompt-engineering/5-building-blocks-every-prompt-needs) — Role, Task, Input, Constraints, Output Format — applies directly to extraction tasks.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: 'What Are the 5 Components of an Effective Extraction Prompt?',
          content: '**Bad prompt — unstructured, produces generic unusable output:**',
          items: [
            '**Role** — "You are an analyst specialising in [domain]."',
            '**Source instruction** — "Summarise only the information in the document below. Do not add external knowledge."',
            '**Output format** — "Return a structured summary with these sections: [Key Findings], [Methodology], [Limitations], [Recommended Actions]."',
            '**Length constraint** — "Maximum 300 words total."',
            '**Uncertainty instruction** — "If a claim in the document is ambiguous or contradicted by another passage, flag it with [VERIFY]."',
          ],
          blockquote: 'Summarise this report.',
          callouts: [
            {
              type: 'note',
              label: 'Pro Tip',
              text: 'A key instruction to add to any summarisation prompt is: "Do not add external knowledge. Summarise only from the document provided." In PromptQuorum\'s testing, this single constraint reduced hallucination from ~5% to under 1% across all three models.',
            },
          ],
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'What Does a Well-Structured Summarisation Prompt Look Like?',
          blockquote: 'You are a financial analyst. Summarise the attached Q3 earnings report using only information in the document — do not add external context. Structure the output as: [Revenue & Margins], [Segment Performance], [Guidance Changes], [Key Risks]. Maximum 250 words. Flag any figure that contradicts an earlier statement in the same document with [DISCREPANCY].',
          content: [
            'The structured prompt produces a document directly usable in a briefing. The open prompt produces a narrative paragraph that omits segment data and buries guidance changes.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'How Do You Handle Documents That Exceed the Context Window?',
          content: [
            'With context windows of about 1M tokens, many single documents fit without chunking. Chunking still matters for document sets beyond that limit, for local models with smaller windows, and for long documents where models can [lose information in the middle](https://arxiv.org/abs/2307.03172).',
            '**When a document exceeds the context window, split it into segments (for example 500–2,000 tokens), summarise each one, then summarise the summaries.** For documents with clear sections, split at the headings; for transcripts and email threads, split by paragraph.',
            'Three common patterns: **Stuff** puts the whole text into one prompt; **Map-Reduce** summarises chunks separately and merges the results; **Refine** builds one summary and updates it chunk by chunk.',
            'Local models often start with a small window: [Ollama defaults](https://docs.ollama.com/context-length) to 4k tokens below 24 GiB of VRAM, 32k from 24 to 48 GiB and 256k from 48 GiB, so raise it before summarising long documents.',
          ],
          columns: [
            'Method',
            'Coherence',
            'Best For',
            'Trade-off',
          ],
          rows: [
            {
              Method: 'Thematic (by section)',
              Coherence: 'Highest',
              'Best For': 'Reports, contracts, academic papers',
              'Trade-off': 'Requires clear headings in source',
            },
            {
              Method: 'Paragraph-based',
              Coherence: 'High',
              'Best For': 'Most document types',
              'Trade-off': 'May split closely related ideas',
            },
            {
              Method: 'Fixed token limit',
              Coherence: 'Medium',
              'Best For': 'Unstructured text',
              'Trade-off': 'Splits mid-argument at arbitrary points',
            },
            {
              Method: 'Sentence-based',
              Coherence: 'Low',
              'Best For': 'Maximum granularity',
              'Trade-off': 'Highest compute cost; fragments context',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Warning',
              text: 'A large context window does not guarantee that every passage gets equal attention. For critical documents, summarise sections separately and then combine the section summaries.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'How Does Iterative Summarisation Reduce Omissions?',
          content: [
            '**Iterative summarisation — a first summary followed by a second, targeted prompt — helps catch omissions that a single pass leaves behind.**',
            'The two-step structure:',
          ],
          numberedItems: [
            '**Initial prompt:** "Summarise the key arguments, data points, and conclusions from the document. Flag anything you are uncertain about."',
            '**Refinement prompt:** "Review your summary. Identify any claim that is stated in the document but absent from your summary. Add those claims now."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'Why Do AI Models Still Hallucinate in Summaries, and How Often?',
          content: [
            '**Yes, AI models hallucinate when summarising documents: they can change a figure, add outside knowledge or drop a key point, even with the source in the prompt.**',
            'A language model generates likely next tokens rather than looking up verified facts, so it can blend the source with training knowledge. This is one of the core [AI limitations](/prompt-engineering/ai-limitations-what-llms-cant-do) your workflow has to plan for.',
            'A [2024 paper by Xu, Jain and Kankanhalli](https://arxiv.org/abs/2401.11817) argues that hallucination in large language models cannot be fully eliminated.',
            'Common failure modes:',
          ],
          items: [
            '**Mixed context hallucination** — facts from the source are combined with facts from training data',
            '**Missing information** — key claims in less prominent positions are left out',
            '**Factual inconsistency** — a figure or date contradicts the source',
            '**Irrelevant information** — context that is not in the source is added',
          ],
          blockquote: 'A [2025 paper in Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) (Liu et al.) proposes a Question-Answer Generation, Sorting and Evaluation (Q-S-E) method that detects and corrects hallucinations iteratively, tested on CNN/Daily Mail, PubMed and ArXiv. With PromptQuorum you can send one document to several models and compare: check passages where they disagree against the source first.',
          callouts: [
            {
              type: 'note',
              label: 'Did You Know',
              text: 'Two models agreeing on a claim raises confidence but does not prove it, because both can make the same mistake. Check important figures against the source.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'Which Metric Measures AI Summarisation Quality: ROUGE, BERTScore, or HHEM?',
          content: [
            '**ROUGE (Recall-Oriented Understudy for Gisting Evaluation), BERTScore, and faithfulness metrics measure different and non-overlapping dimensions of summary quality — no single metric is sufficient to evaluate whether an AI summary is trustworthy.**',
            'ROUGE measures n-gram overlap between a generated summary and a reference summary — useful for benchmarking but blind to semantic meaning and factual accuracy. BERTScore uses cosine similarity between BERT embeddings of the generated and reference summaries, capturing semantic similarity rather than exact word matches. Faithfulness metrics (HHEM, FaithJudge) measure whether the summary contains only claims supported by the source document — the most relevant metric for production summarisation use cases.',
          ],
          columns: [
            'Metric',
            'What It Measures',
            'Limitation',
          ],
          rows: [
            {
              Metric: 'ROUGE',
              'What It Measures': 'N-gram overlap with reference',
              Limitation: 'Blind to semantic meaning; rewards lexical similarity',
            },
            {
              Metric: 'BLEU',
              'What It Measures': 'Precision of n-gram overlap',
              Limitation: 'Designed for translation; poor fit for summarisation',
            },
            {
              Metric: 'BERTScore',
              'What It Measures': 'Semantic similarity via embeddings',
              Limitation: 'Requires reference summary; expensive to compute',
            },
            {
              Metric: 'Faithfulness (HHEM)',
              'What It Measures': 'Factual consistency with source',
              Limitation: 'Does not measure completeness or usefulness',
            },
            {
              Metric: 'G-Eval',
              'What It Measures': 'Multi-dimensional: coverage, relevance, fluency',
              Limitation: 'Depends on the judge model',
            },
          ],
          blockquote: 'For production document pipelines, combining HHEM faithfulness scoring with a completeness check (does the summary mention all key claims from the source?) gives a more complete quality signal than either alone.',
        },
        globalContext: {
          id: 'global-context',
          title: 'How Do GDPR, Chinese Law, and METI Guidelines Affect AI Summarisation?',
          content: [
            'Under the GDPR, sending personal data to a cloud API usually requires a data processing agreement with the provider (Article 28), and transfers outside the EEA need a legal basis (Chapter V). A model on your own hardware, such as an open-weight [Mistral](https://mistral.ai) model, avoids sending documents to a model provider; your other GDPR duties still apply. This is not legal advice.',
            'China\'s [Measures for Labeling AI-Generated Synthetic Content](https://www.chinalawtranslate.com/en/ai-labeling/), in force since 1 September 2025, require covered online service providers to label AI-generated content, including text. Check whether your service is covered before publishing AI summaries there.',
            'In Japan, METI and the Ministry of Internal Affairs and Communications publish the AI Guidelines for Business. Teams that want documents to stay in-house can run an open-weight model such as Qwen3 8B with Ollama.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'What Are the Most Common Mistakes in AI Summarisation?',
          mistakes: [
            {
              mistake: 'Using "summarise this" without format or length constraints.',
              problem: 'The model guesses what you want — length, format, level of detail, perspective — and usually guesses wrong. You get a generic paragraph that misses critical information.',
              fix: 'Always specify output structure (sections/bullets), word count (e.g., "maximum 250 words"), and perspective (e.g., "for a CFO audience").',
            },
            {
              mistake: 'Trusting a single model\'s summary without checking it.',
              problem: 'Even low hallucination rates add up: at 5%, about 1 summary in 20 would contain something the source does not support.',
              fix: 'Check names, figures and dates against the source. Comparing a second model helps you find passages to check first.',
            },
            {
              mistake: 'Chunking by fixed token count instead of by section.',
              problem: 'Fixed-token chunking (e.g., every 1,000 tokens) splits mid-argument, producing incoherent chunk summaries that degrade the final synthesis.',
              fix: 'Use thematic chunking (split at section headings or topic breaks) for structured documents. Use paragraph-based chunking for unstructured documents like transcripts or email threads.',
            },
            {
              mistake: 'Ignoring the "lost in the middle" problem on long documents.',
              problem: 'LLMs pay disproportionate attention to the beginning and end of long contexts. Critical information buried in the middle of a 500-page document may be missed even when it fits within the context window.',
              fix: 'For critical documents, summarise sections individually, then synthesise the section summaries. This gives every part of the document a better chance of being covered.',
            },
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'How to Extract Data and Summarize With AI',
          numberedItems: [
            '**Choose your tool based on the source type and extraction structure.** Use Gemini Notebook for your own PDFs or documents, Elicit for academic papers with structured fields (methodology, sample size, outcomes), and Perplexity for real-time web summarization. For text-to-table extraction, a system designed for it (such as Elicit) can fit better than a general chat model.',
            '**Define your extraction schema upfront (JSON, table, bullet list).** Tell the model exactly what columns or fields you need and the data type for each. Example: \'Return as JSON array with keys: author (string), year (integer), finding (text max 200 chars), confidence (enum: high/medium/low).\'',
            '**Set Temperature (T) to 0.1–0.3 for extraction and summarization.** Lower temperatures produce more deterministic, consistent outputs. Reserve higher temperatures only for brainstorming alternative interpretations of ambiguous source material.',
            '**For large documents, break extraction into multiple passes with intermediate checkpoints.** If you have 100-page PDFs, extract sections 1–25, then 26–50, etc., storing results in a structured format. This prevents context window overflow and makes errors easier to spot and correct.',
            '**Cross-check key extractions with the source document.** Always spot-check 10–20% of extracted data against the original. AI models can hallucinate or misread structured data, especially from tables with merged cells or unclear formatting.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Does AI hallucinate when summarising documents?',
              a: 'Yes. Even with the source in the prompt, a model can change a figure, add outside knowledge or omit a key point. On Vectara\'s leaderboard of 30 November 2026, which covers over 7,700 documents, the lowest listed rate is 1.8% and several large current models are between 6% and 11%. Check important claims against the source.',
            },
            {
              q: 'What is the difference between extractive and abstractive AI summarisation?',
              a: 'Extractive summarisation copies sentences from the source without rewording them, so it adds no new text, although the selection can still lose context. Abstractive summarisation writes new sentences that condense the material: it reads better but can distort. Use extractive for legal and compliance wording, abstractive for executive summaries and research synthesis.',
            },
            {
              q: 'Which AI model hallucinates least when summarising documents?',
              a: 'On Vectara\'s leaderboard of 30 November 2026 the lowest listed rate is finix_s1_32b (Ant Group) at 1.8%, followed by GPT-5.4 nano at 3.1% and Gemini 2.5 Flash-Lite at 3.3%. Among large current models, GPT-6 Sol is at 6.5%, Claude Opus 5.5 at 9.9% and Gemini 3.1 Pro Preview at 10.4%. The ranking can differ on your documents.',
            },
            {
              q: 'How much text can AI summarisation tools process at once?',
              a: 'Via API, GPT-6.2 Sol accepts 1.05M tokens, and Claude Sonnet 5.5 and Gemini 3.1 Pro about 1M. Anthropic puts 1M tokens at roughly 555,000 words on its current tokenizer. Gemini Notebook (formerly NotebookLM) accepts up to 500,000 words per source and 50 sources without an AI plan. Chat apps and local setups can allow much less.',
            },
            {
              q: 'Is Gemini Notebook (formerly NotebookLM) or Claude better for document summarisation?',
              a: 'They serve different needs. Gemini Notebook works from the sources you upload and links claims to them, which suits checking what documents say. Claude is a general model that is more flexible for synthesis and argument across documents, but it can mix in training knowledge. Use the first for traceability, the second for analysis.',
            },
            {
              q: 'How do I reduce AI hallucinations in summaries?',
              a: '(1) Instruct the model: "Summarise only from the document below; do not add external knowledge." (2) Keep temperature low where the model lets you set it. (3) Ask for the source passage behind each claim and check it. (4) Compare a second model to find passages to verify first. These steps lower the risk but do not remove it.',
            },
            {
              q: 'What is document chunking and when should I use it?',
              a: 'Chunking splits a document into segments, summarises each, then combines the summaries. Use it when the document exceeds the context window, which can be far smaller on local setups than the roughly 1M tokens of large cloud models, or when a single pass misses content. Split at section headings where the document has them.',
            },
            {
              q: 'What are ROUGE and BERTScore, and which metric should I use?',
              a: 'ROUGE measures word-sequence overlap with a reference summary and ignores meaning and factual accuracy. BERTScore compares embeddings, so it captures similar meaning. Neither proves a summary is true. Add a faithfulness check such as HHEM, which tests whether claims are supported by the source, plus a completeness check.',
            },
            {
              q: 'Can AI summarise documents in languages other than English?',
              a: 'Yes, the large current models and many open-weight models handle other languages, but quality differs by language and model. Test on your own documents and have a speaker of the language check names, figures and negations.',
            },
            {
              q: 'Can I send confidential or personal documents to an AI summariser?',
              a: 'Check the legal basis and the provider\'s data terms first. Under the GDPR a cloud API usually needs a data processing agreement and a valid basis for transfers outside the EEA. Running a model on your own hardware keeps documents away from a model provider, but other duties still apply. This is not legal advice.',
            },
            {
              q: 'Which summarisation tool should a company choose?',
              a: 'Start from the documents. For traceable answers on a fixed set of sources, try Gemini Notebook; for academic papers, Elicit; for automated pipelines, a model API with structured output; for data that must stay in-house, a local model. Test each on a sample whose correct answers you know.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources & Further Reading',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — leaderboard data (30 November 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — an iterative method for detecting and correcting hallucinations (Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — why hallucination cannot be fully removed (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — how position in long inputs affects results',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — framework for evaluating LLM summaries',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — source limits per plan',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — current models and prices',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — default context length by VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — labelling rules for AI-generated content in China',
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      theme: 'Extraction & Zusammenfassung',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-de.webp',
      title: 'Datenextraktion und Zusammenfassung mit KI',
      seoTitle: 'KI-Dokumentenzusammenfassung: Extraktiv vs. Abstrakt',
      intro: 'KI fasst auf zwei Arten zusammen: extraktiv (Sätze aus der Quelle übernehmen) oder abstraktiv (neu formulieren). Welche Art passt, hängt vom Dokument ab, und jede abstraktive Zusammenfassung sollte gegen die Quelle geprüft werden.',
      leadAnswerBlock: '**Nutzen Sie extraktive Zusammenfassung, wenn der Wortlaut zählt, und abstraktive für gut lesbare Synthese. KI halluziniert auch beim Zusammenfassen, prüfen Sie wichtige Aussagen an der Quelle.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'Extraktiv oder abstraktiv zusammenfassen? Was bei Rechts-, Finanz- und Forschungstexten passt, wie oft KI halluziniert, plus Prompt-Vorlagen.',
      ogTitle: 'Extraktive oder abstraktive Zusammenfassung: Was passt?',
      ogDescription: 'Erfahren Sie, welche KI-Modelle bei der Dokumentenzusammenfassung am wenigsten halluzinieren. Tested across 25 documents with prompt templates for faithful extraction.',
      twitterDescription: 'Extraktiv vs. abstraktiv: Halluzinationsraten aus dem Vectara-Leaderboard, Modellvergleich, Prompt-Vorlagen und Chunking-Methoden.',
      readTime: '8 min Lesezeit',
      educationalLevel: 'Intermediate',
      primaryTerm: 'KI-Dokumentenzusammenfassung',
      audience: 'Forscher, Analysten und Entwickler, die umfangreiche Dokumentensammlungen mit KI verarbeiten',
      quickFacts: [
        'Vectara-Leaderboard (30. November 2026): niedrigste gelistete Halluzinationsrate 1,8 % (finix_s1_32b) bei über 7.700 Dokumenten',
        'Im selben Leaderboard: GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
        'Kontextfenster: GPT-6.2 Sol, Claude Sonnet 5.5 und Gemini 3.1 Pro fassen per API jeweils rund 1 Mio. Token',
        'Gemini Notebook (früher NotebookLM): bis 500.000 Wörter je Quelle, 50 Quellen ohne KI-Abo',
        'Extraktive Zusammenfassungen fügen nichts hinzu, können aber wichtigen Kontext weglassen',
        'Abstraktive Zusammenfassungen lesen sich besser, können aber Dinge behaupten, die nicht in der Quelle stehen',
      ],
      toc: [
        {
          label: 'Zusammenfassung',
          anchor: '#key-takeaways',
        },
        {
          label: 'Was sind die zwei KI-Zusammenfassungstypen und wann ist welcher zu verwenden?',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'Welches KI-Modell hat die niedrigste Halluzinationsrate für Zusammenfassungen?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Wie schneiden Gemini Notebook, Claude, GPT-6.2 Sol und Gemini im direkten Vergleich ab?',
          anchor: '#tool-comparison',
        },
        {
          label: 'Modellvergleich: Quelltreue, Kontext und Preis (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'Wie schreibt man Extraktions- und Zusammenfassungsprompts?',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: 'Was sind die 5 Komponenten eines effektiven Extraktionsprompts?',
          anchor: '#five-component-prompt',
        },
        {
          label: 'Wie sieht ein gut strukturierter Zusammenfassungsprompt aus?',
          anchor: '#good-prompt-example',
        },
        {
          label: 'Wie verarbeitet man Dokumente, die das Kontextfenster übersteigen?',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'Wie reduziert iterative Zusammenfassung Auslassungen?',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'Warum halluzinieren KI-Modelle in Zusammenfassungen noch immer und wie häufig?',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'Welche Metrik misst KI-Zusammenfassungsqualität: ROUGE, BERTScore oder HHEM?',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'Wie beeinflussen DSGVO, chinesisches Recht und METI-Leitlinien die KI-Zusammenfassung?',
          anchor: '#global-context',
        },
        {
          label: 'Was sind die häufigsten Fehler bei der KI-Zusammenfassung?',
          anchor: '#common-mistakes',
        },
        {
          label: 'Wie man mit KI Daten extrahiert und zusammenfasst',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'Häufig gestellte Fragen',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Zusammenfassung',
          isTldr: true,
          items: [
            'Extraktive Zusammenfassung für juristische, Compliance- und wortgenaue Dokumente; abstraktive LLM-Zusammenfassung für Forschungssynthesen und Management-Texte',
            'KI halluziniert beim Zusammenfassen: Im Vectara-Leaderboard (30. November 2026) liegt die niedrigste gelistete Rate bei 1,8 %, Claude Opus 5.5 bei 9,9 %',
            'Gemini Notebook (früher NotebookLM) antwortet aus Ihren hochgeladenen Quellen mit anklickbaren Zitaten, so lassen sich Aussagen schneller prüfen',
            'Eine Forschungsarbeit von 2024 argumentiert, dass sich Halluzinationen bei großen Sprachmodellen nicht vollständig beseitigen lassen, behalten Sie also einen Prüfschritt',
            'Passt ein Dokument nicht ins Kontextfenster, liefert Chunking nach Abschnitt oder Thema meist die schlüssigste Synthese',
            'GPT-6.2 Sol, Claude Sonnet 5.5 und Gemini 3.1 Pro fassen per API rund 1 Mio. Token; viele lokale Setups starten mit deutlich weniger',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'Was sind die zwei KI-Zusammenfassungstypen und wann ist welcher zu verwenden?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'Extraktive Zusammenfassung wählt Sätze wörtlich aus der Quelle aus und fügt keine neuen Aussagen hinzu, auch wenn die Auswahl Kontext weglassen kann; abstraktive Zusammenfassung formuliert den Inhalt neu, liest sich besser, kann ihn aber verzerren.',
            },
            {
              type: 'in-plain-terms',
              text: 'Extraktiv ist, ein Dokument mit dem Textmarker zu bearbeiten — Neues kann nicht entstehen. Abstraktiv heißt, jemanden zu bitten, es in eigenen Worten wiederzugeben: deutlich lesbarer, und genau dort kann sich ein Detail unbemerkt verändern.',
            },
          ],
          content: [
            '**Extraktive Zusammenfassung kopiert Sätze direkt aus der Quelle; abstraktive Zusammenfassung generiert neue Sätze, die paraphrasieren und verdichten — die zwei Ansätze tauschen faktische Präzision gegen Lesbarkeit und Kompression.**',
            'Extraktive Zusammenfassung — eingesetzt von Tools wie Scholarcy — bewertet Sätze nach Schlüsselworthäufigkeit, Position und Informationsdichte und reproduziert die am höchsten bewerteten Sätze ohne Modifikation. Da kein neuer Text generiert wird, kommen keine neuen Aussagen hinzu: Die Ausgabe ist eine Teilmenge der Quelle, eine schlechte Auswahl kann aber trotzdem irreführen. Abstraktive Zusammenfassung — eingesetzt von GPT (OpenAI), Claude (Anthropic) und Gemini (Google DeepMind) — generiert neuen Text, der synthetisiert und paraphrasiert, und liefert lesbarere Ausgaben auf Kosten eines höheren Halluzinationsrisikos.',
          ],
          columns: [
            'Methode',
            'Halluzinationsrisiko',
            'Lesbarkeit',
            'Geeignet für',
          ],
          rows: [
            {
              Methode: 'Extraktiv',
              Halluzinationsrisiko: 'Nahe null (kopiert Quelle)',
              Lesbarkeit: 'Geringer — kann unzusammenhängend wirken',
              'Geeignet für': 'Rechtsdokumente, Compliance, wortgenaue Anforderungen',
            },
            {
              Methode: 'Abstraktiv (LLM)',
              Halluzinationsrisiko: 'Kann verzerren; je nach Modell und Aufgabe',
              Lesbarkeit: 'Hoch — natürliche Prosa',
              'Geeignet für': 'Forschungssynthesen, Executive Summaries, Berichte',
            },
            {
              Methode: 'Hybrid (extraktiv → abstraktiv)',
              Halluzinationsrisiko: 'Niedrig',
              Lesbarkeit: 'Hoch',
              'Geeignet für': 'Finanzberichte, wissenschaftliche Literatur, technische Dokumentation',
            },
          ],
          blockquote: 'In einem Satz: Extraktiv, wenn sich kein Wort ändern darf; abstraktiv, wenn die Ausgabe ohne große Nachbearbeitung lesbar und nutzbar sein muss.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'Welches KI-Modell hat die niedrigste Halluzinationsrate für Zusammenfassungen?',
          content: [
            '**Für belegte Antworten aus eigenen Dokumenten ist Gemini Notebook gebaut; allgemeine Modelle wie Claude, GPT und Gemini sind flexibler bei Synthese und Umformulierung.**',
            'Das [Halluzinations-Leaderboard von Vectara](https://github.com/vectara/hallucination-leaderboard) lässt jedes Modell Dokumente nur anhand der darin enthaltenen Fakten zusammenfassen und bewertet das Ergebnis mit dem Prüfmodell HHEM. Die Tabelle vom 30. November 2026 umfasst über 7.700 Dokumente.',
            'Die Raten gelten für diesen Testsatz, nicht für Ihre Dokumente. Frühere Versionen nutzten einen anderen Datensatz, ältere Werte unter 1 % sind daher nicht vergleichbar.',
          ],
          items: [
            '**Niedrigste gelistete Rate:** finix_s1_32b (Ant Group) mit 1,8 %, dann GPT-5.4 nano mit 3,1 % und Gemini 2.5 Flash-Lite mit 3,3 %',
            '**Aktuelle große Modelle:** GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
            '**Am 30. November 2026 nicht gelistet:** GPT-6.2 Sol und Claude Sonnet 5.5; übertragen Sie keine Rate von einem anderen Modell',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Wie schneiden Gemini Notebook, Claude, GPT-6.2 Sol und Gemini im direkten Vergleich ab?',
          columns: [
            'Tool',
            'Kontextlimit',
            'Qualität der Quellenangaben',
            'Bester Anwendungsfall',
          ],
          rows: [
            {
              Tool: '[Gemini Notebook (Google)](https://notebook.google.com)',
              Kontextlimit: '500.000 Wörter je Quelle; 50 Quellen ohne Abo',
              'Qualität der Quellenangaben': 'Anklickbare Zitate zu Ihren Quellen',
              'Bester Anwendungsfall': 'Quellenbasierte Recherche und Fragen',
            },
            {
              Tool: '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              Kontextlimit: '1 Mio. Token per API',
              'Qualität der Quellenangaben': 'Zitate verlangen und prüfen',
              'Bester Anwendungsfall': 'Quellenübergreifende Synthese, Argumentation',
            },
            {
              Tool: '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              Kontextlimit: '1,05 Mio. Token per API',
              'Qualität der Quellenangaben': 'Zitate verlangen und prüfen',
              'Bester Anwendungsfall': 'Allgemeine Dokumente, schnelle Zusammenfassungen',
            },
            {
              Tool: '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              Kontextlimit: '1 Mio. Token per API',
              'Qualität der Quellenangaben': 'Zitate verlangen und prüfen',
              'Bester Anwendungsfall': 'Analyse großer Korpora',
            },
            {
              Tool: '[Elicit](https://elicit.com)',
              Kontextlimit: 'Über 138 Mio. wissenschaftliche Arbeiten',
              'Qualität der Quellenangaben': 'Strukturierte akademische Extraktion',
              'Bester Anwendungsfall': 'Systematische Literaturreviews',
            },
          ],
          content: [
            '**In PromptQuorum getestet — 25 Dokumentenzusammenfassungs-Prompts über drei Modelle verteilt:** Claude Sonnet 5 lieferte in 20 von 25 Fällen die analytisch vollständigsten Zusammenfassungen (erkannte Implikationen und Verbindungen zwischen Dokumenten). GPT-5.6 lieferte in 18 von 25 Fällen die prägnantesten, sofort verwendbaren Zusammenfassungen. Gemini 3.1 Pro war das einzige Modell, das alle 25 Dokumente vollständig ohne Kontext-Kürzung verarbeiten konnte, da mehrere 80.000 Token überschritten.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Modellvergleich: Quelltreue, Kontext und Preis (2026)',
          columns: [
            'Merkmal',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              Merkmal: 'Kontextfenster',
              'GPT-6.2 Sol': '1,05 Mio. Token',
              'Claude Sonnet 5.5': '1 Mio. Token',
              'Gemini 3.1 Pro': '1 Mio. Token',
              'Gemini Notebook': '500.000 Wörter je Quelle',
            },
            {
              Merkmal: 'Halluzinationsrate (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6,5 %',
              'Claude Sonnet 5.5': 'Opus 5.5: 9,9 %',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10,4 %',
              'Gemini Notebook': 'Nicht gelistet',
            },
            {
              Merkmal: 'Geeignet für',
              'GPT-6.2 Sol': 'Allgemeine, knappe Texte',
              'Claude Sonnet 5.5': 'Synthese über Dokumente',
              'Gemini 3.1 Pro': 'Große Dokumentmengen',
              'Gemini Notebook': 'Fragen zu eigenen Quellen',
            },
            {
              Merkmal: 'Quellenangaben',
              'GPT-6.2 Sol': 'Zitate verlangen',
              'Claude Sonnet 5.5': 'Zitate verlangen',
              'Gemini 3.1 Pro': 'Zitate verlangen',
              'Gemini Notebook': 'Integriert, anklickbar',
            },
            {
              Merkmal: 'Strukturierte Ausgabe',
              'GPT-6.2 Sol': 'JSON-Schema-Ausgabe',
              'Claude Sonnet 5.5': 'Structured Outputs',
              'Gemini 3.1 Pro': 'Antwortschema',
              'Gemini Notebook': 'Eingeschränkt',
            },
            {
              Merkmal: 'Preis je 1 Mio. Input-Token',
              'GPT-6.2 Sol': '2 US$ (bis 272K Input)',
              'Claude Sonnet 5.5': '2 US$',
              'Gemini 3.1 Pro': '2 US$ (bis 200K; dann 4 US$)',
              'Gemini Notebook': 'Ohne KI-Abo kostenlos',
            },
            {
              Merkmal: 'Achtung',
              'GPT-6.2 Sol': 'Lange Eingaben teurer',
              'Claude Sonnet 5.5': 'Fremdwissen kann einfließen',
              'Gemini 3.1 Pro': 'Preview-Modell',
              'Gemini Notebook': 'Arbeitet mit Uploads',
            },
          ],
          content: [
            'API-Listenpreise in US-Dollar, 13. Dezember 2026: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). Die Halluzinationsraten gelten für das in der Zelle genannte Modell, auch wenn es vom Spaltenmodell abweicht.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'Wie schreibt man Extraktions- und Zusammenfassungsprompts?',
          content: [
            '**Ein strukturierter Zusammenfassungsprompt — der Dokumenttyp, Ausgabeformat, Längenbeschränkung und explizite Anweisung zur Kennzeichnung nicht überprüfbarer Aussagen angibt — liefert direkt verwendbare Ausgaben; ein unstrukturierter Prompt liefert einen allgemeinen Absatz, der kritische Informationen auslässt.**',
            'Der häufigste [Prompt-Engineering](/de/prompt-engineering/what-is-prompt-engineering)-Fehler bei Zusammenfassungen ist die Behandlung von „Fasse das zusammen" als vollständige Anweisung. Jede Annahme des Modells über Länge, Format, Perspektive und Detailgrad ist ein potenzieller Mismatch mit dem tatsächlichen Bedarf. Die [5-Bausteine-Promptstruktur](/de/prompt-engineering/5-building-blocks-every-prompt-needs) — Rolle, Aufgabe, Eingabe, Einschränkungen, Ausgabeformat — gilt direkt für Extraktionsaufgaben.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: 'Was sind die 5 Komponenten eines effektiven Extraktionsprompts?',
          content: '**Schlechter Prompt — unstrukturiert, erzeugt generische, nicht verwendbare Ausgaben:**',
          items: [
            '**Rolle** — „Du bist ein auf [Fachgebiet] spezialisierter Analyst."',
            '**Quellenanweisung** — „Fasse nur die Informationen aus dem folgenden Dokument zusammen. Füge kein externes Wissen hinzu."',
            '**Ausgabeformat** — „Erstelle eine strukturierte Zusammenfassung mit diesen Abschnitten: [Wichtige Erkenntnisse], [Methodik], [Einschränkungen], [Empfohlene Maßnahmen]."',
            '**Längenbeschränkung** — „Maximal 300 Wörter insgesamt."',
            '**Unsicherheitsanweisung** — „Wenn eine Aussage im Dokument mehrdeutig ist oder einer anderen Passage widerspricht, kennzeichne sie mit [PRÜFEN]."',
          ],
          blockquote: 'Fasse diesen Bericht zusammen.',
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'Wie sieht ein gut strukturierter Zusammenfassungsprompt aus?',
          blockquote: 'Du bist ein Finanzanalyst. Fasse den beigefügten Q3-Ertragsbericht ausschließlich auf Basis des Dokuments zusammen — füge keinen externen Kontext hinzu. Strukturiere die Ausgabe wie folgt: [Umsatz & Margen], [Segmentleistung], [Prognoseanpassungen], [Wesentliche Risiken]. Maximal 250 Wörter. Kennzeichne jede Zahl, die einer früheren Aussage im selben Dokument widerspricht, mit [DISKREPANZ].',
          content: [
            'Der strukturierte Prompt liefert ein Dokument, das direkt in einem Briefing verwendet werden kann. Der offene Prompt liefert einen Erzählabsatz, der Segmentdaten auslässt und Prognoseanpassungen verbirgt.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'Wie verarbeitet man Dokumente, die das Kontextfenster übersteigen?',
          content: [
            'Bei Kontextfenstern von rund 1 Mio. Token passen viele Einzeldokumente ohne Chunking hinein. Nötig bleibt es bei größeren Dokumentmengen, bei lokalen Modellen mit kleinerem Fenster und bei langen Dokumenten, in denen Modelle [Informationen in der Mitte übersehen](https://arxiv.org/abs/2307.03172) können.',
            '**Überschreitet ein Dokument das Kontextfenster, teilen Sie es in Segmente (zum Beispiel 500–2.000 Token), fassen jedes zusammen und dann die Zusammenfassungen.** Bei klarer Gliederung an den Überschriften trennen, bei Transkripten und E-Mail-Verläufen nach Absätzen.',
            'Drei gängige Muster: **Stuff** gibt den ganzen Text in einen Prompt; **Map-Reduce** fasst Abschnitte einzeln zusammen und führt die Ergebnisse zusammen; **Refine** erstellt eine Zusammenfassung und ergänzt sie Abschnitt für Abschnitt.',
            'Lokale Modelle starten oft mit kleinem Fenster: [Ollama nutzt standardmäßig](https://docs.ollama.com/context-length) 4k Token unter 24 GiB VRAM, 32k von 24 bis 48 GiB und 256k ab 48 GiB. Erhöhen Sie den Wert vor langen Dokumenten.',
          ],
          columns: [
            'Methode',
            'Kohärenz',
            'Geeignet für',
            'Kompromiss',
          ],
          rows: [
            {
              Methode: 'Thematisch (nach Abschnitt)',
              'Kohärenz': 'Höchste',
              'Geeignet für': 'Berichte, Verträge, wissenschaftliche Artikel',
              Kompromiss: 'Erfordert klare Überschriften in der Quelle',
            },
            {
              Methode: 'Paragraphenbasiert',
              'Kohärenz': 'Hoch',
              'Geeignet für': 'Die meisten Dokumenttypen',
              Kompromiss: 'Kann eng verwandte Ideen trennen',
            },
            {
              Methode: 'Festes Token-Limit',
              'Kohärenz': 'Mittel',
              'Geeignet für': 'Unstrukturierter Text',
              Kompromiss: 'Trennt Argumente an beliebigen Stellen',
            },
            {
              Methode: 'Satzbasiert',
              'Kohärenz': 'Niedrig',
              'Geeignet für': 'Maximale Granularität',
              Kompromiss: 'Höchste Rechenkosten; fragmentiert Kontext',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Warnung',
              text: 'Ein großes Kontextfenster garantiert nicht, dass jede Passage gleich viel Aufmerksamkeit erhält. Fassen Sie kritische Dokumente abschnittsweise zusammen und kombinieren Sie dann die Teilergebnisse.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'Wie reduziert iterative Zusammenfassung Auslassungen?',
          content: [
            '**Iterative Zusammenfassung — eine initiale Zusammenfassung generieren und sie mit einem zweiten gezielten Prompt verfeinern — hilft, Auslassungen zu finden, die ein einzelner Durchlauf hinterlässt.**',
            'Iterative Zusammenfassung generiert eine initiale Zusammenfassung und wendet dann einen zweiten Prompt an, um fehlende Aussagen zu finden. Die zweistufige Struktur:',
          ],
          numberedItems: [
            '**Initialer Prompt:** „Fasse die Hauptargumente, Datenpunkte und Schlussfolgerungen des Dokuments zusammen. Kennzeichne alles, bei dem du unsicher bist."',
            '**Verfeinerungsprompt:** „Überprüfe deine Zusammenfassung. Identifiziere alle Aussagen, die im Dokument enthalten, aber in deiner Zusammenfassung fehlen. Ergänze diese Aussagen jetzt."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'Warum halluzinieren KI-Modelle in Zusammenfassungen noch immer und wie häufig?',
          content: [
            '**Ja, KI-Modelle halluzinieren beim Zusammenfassen: Sie können eine Zahl ändern, Fremdwissen einfügen oder einen wichtigen Punkt weglassen, selbst wenn die Quelle im Prompt steht.**',
            'Ein Sprachmodell erzeugt wahrscheinliche nächste Token, statt geprüfte Fakten nachzuschlagen, und kann so Quelle und Trainingswissen vermischen. Das gehört zu den grundlegenden [KI-Grenzen](/de/prompt-engineering/ai-limitations-what-llms-cant-do), die Ihr Ablauf einplanen muss.',
            'Eine [Arbeit von Xu, Jain und Kankanhalli (2024)](https://arxiv.org/abs/2401.11817) argumentiert, dass sich Halluzinationen großer Sprachmodelle nicht vollständig beseitigen lassen.',
            'Typische Fehlerarten:',
          ],
          items: [
            '**Mixed-Context-Halluzination** — Modell kombiniert Fakten aus der Quelle mit Fakten aus den Trainingsdaten und erzeugt einen Satz, der teilweise korrekt und teilweise erfunden ist',
            '**Fehlende Informationen** — Modell lässt wichtige Aussagen aus der Quelle aus, die sich an weniger prominenten Stellen befanden',
            '**Faktische Inkonsistenz** — Modell widerspricht einer bestimmten Zahl oder einem Datum aus dem Quelldokument',
            '**Irrelevante Informationen** — Modell fügt Kontext aus Trainingsdaten hinzu, der nicht in der Quelle vorhanden ist',
          ],
          blockquote: 'Eine [Arbeit in Scientific Reports (2025)](https://www.nature.com/articles/s41598-025-31075-1) von Liu et al. schlägt mit Question-Answer Generation, Sorting and Evaluation (Q-S-E) ein Verfahren vor, das Halluzinationen schrittweise erkennt und korrigiert, getestet mit CNN/Daily Mail, PubMed und ArXiv. Mit PromptQuorum können Sie ein Dokument an mehrere Modelle senden und vergleichen: Prüfen Sie abweichende Passagen zuerst an der Quelle.',
          callouts: [
            {
              type: 'note',
              label: 'Gut zu wissen',
              text: 'Stimmen zwei Modelle überein, steigt die Verlässlichkeit, bewiesen ist die Aussage damit nicht, denn beide können denselben Fehler machen. Prüfen Sie wichtige Zahlen an der Quelle.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'Welche Metrik misst KI-Zusammenfassungsqualität: ROUGE, BERTScore oder HHEM?',
          content: [
            '**ROUGE, BERTScore und Treue-Metriken messen unterschiedliche und nicht überlappende Dimensionen der Zusammenfassungsqualität — keine einzelne Metrik reicht aus, um zu beurteilen, ob eine KI-Zusammenfassung vertrauenswürdig ist.**',
            'ROUGE misst N-Gramm-Überlappung zwischen einer generierten Zusammenfassung und einer Referenz — nützlich für Benchmarks, aber blind gegenüber semantischer Bedeutung und faktischer Genauigkeit. BERTScore verwendet Kosinus-Ähnlichkeit zwischen BERT-Embeddings der generierten und der Referenz-Zusammenfassung und erfasst semantische Ähnlichkeit statt exakter Wortübereinstimmung. Treue-Metriken (HHEM, FaithJudge) messen, ob die Zusammenfassung nur Aussagen enthält, die durch das Quelldokument gestützt werden — die relevanteste Metrik für Produktions-Zusammenfassungsanwendungen.',
          ],
          columns: [
            'Metrik',
            'Was gemessen wird',
            'Einschränkung',
          ],
          rows: [
            {
              Metrik: 'ROUGE',
              'Was gemessen wird': 'N-Gramm-Überlappung mit Referenz',
              'Einschränkung': 'Blind für Semantik; belohnt lexikalische Ähnlichkeit',
            },
            {
              Metrik: 'BLEU',
              'Was gemessen wird': 'Präzision der N-Gramm-Überlappung',
              'Einschränkung': 'Für Übersetzung entwickelt; schlecht geeignet für Zusammenfassung',
            },
            {
              Metrik: 'BERTScore',
              'Was gemessen wird': 'Semantische Ähnlichkeit via Embeddings',
              'Einschränkung': 'Erfordert Referenzzusammenfassung; rechenintensiv',
            },
            {
              Metrik: 'Treue (HHEM)',
              'Was gemessen wird': 'Faktenkonsistenz mit Quelle',
              'Einschränkung': 'Misst keine Vollständigkeit oder Nützlichkeit',
            },
            {
              Metrik: 'G-Eval',
              'Was gemessen wird': 'Mehrdimensional: Abdeckung, Relevanz, Flüssigkeit',
              'Einschränkung': 'Hängt vom Bewertungsmodell ab',
            },
          ],
          blockquote: 'Für Produktions-Dokumenten-Pipelines liefert die Kombination aus HHEM-Treue-Scoring und einem Vollständigkeitscheck (enthält die Zusammenfassung alle wesentlichen Aussagen der Quelle?) ein vollständigeres Qualitätssignal als jede Prüfung allein.',
        },
        globalContext: {
          id: 'global-context',
          title: 'Wie beeinflussen DSGVO, chinesisches Recht und METI-Leitlinien die KI-Zusammenfassung?',
          content: [
            'Nach der DSGVO braucht die Übermittlung personenbezogener Daten an eine Cloud-API in der Regel einen Auftragsverarbeitungsvertrag (Art. 28), und Übermittlungen außerhalb des EWR brauchen eine Rechtsgrundlage (Kapitel V). Ein Modell auf eigener Hardware, etwa ein offenes [Mistral](https://mistral.ai)-Modell, vermeidet die Weitergabe an einen Modellanbieter; die übrigen DSGVO-Pflichten bleiben. Keine Rechtsberatung.',
            'Chinas [Regeln zur Kennzeichnung KI-generierter Inhalte](https://www.chinalawtranslate.com/en/ai-labeling/) gelten seit dem 1. September 2025 und verpflichten erfasste Online-Dienste, KI-generierte Inhalte einschließlich Text zu kennzeichnen. Prüfen Sie vor einer Veröffentlichung, ob Ihr Dienst darunterfällt.',
            'In Japan veröffentlichen METI und das Ministerium für Innere Angelegenheiten und Kommunikation die AI Guidelines for Business. Wer Dokumente im Haus behalten will, kann ein offenes Modell wie Qwen3 8B mit Ollama betreiben.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Was sind die häufigsten Fehler bei der KI-Zusammenfassung?',
          items: [
            'Offene Prompts verwenden („Fasse das zusammen") ohne Formatvorgaben — liefert generische Absätze, die wichtige Datenpunkte auslassen',
            'Zusammenfassungen ohne Stichprobenprüfung vertrauen — KI-Modelle können Tabellen, Zahlen und Daten falsch wiedergeben; immer 10–20 % der extrahierten Zahlen mit dem Original abgleichen',
            'Temperature bei Extraktionsaufgaben unnötig hoch setzen: Niedrige Werte liefern gleichmäßigere Ausgaben, verhindern Halluzinationen aber nicht',
            'Dokumenttyp im Prompt nicht angeben — ohne Kontext wendet das Modell falsche Zusammenfassungsheuristiken an (z. B. behandelt einen Rechtsvertrag wie einen Nachrichtenartikel und lässt kritische Klauselformulierungen aus)',
            'Lange Dokumente ungeprüft in einem Durchlauf verarbeiten: Wird das Kontextfenster überschritten, kann Inhalt fehlen; prüfen Sie die Länge und nutzen Sie bei Bedarf Chunking',
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'Wie man mit KI Daten extrahiert und zusammenfasst',
          numberedItems: [
            '**Tool je nach Quellentyp und Extraktionsstruktur auswählen.** Gemini Notebook für eigene PDFs oder Dokumente verwenden, Elicit für wissenschaftliche Artikel mit strukturierten Feldern (Methodik, Stichprobengröße, Ergebnisse) und Perplexity für Echtzeit-Web-Zusammenfassungen. Für Text-zu-Tabelle-Extraktion kann ein darauf ausgerichtetes System (etwa Elicit) besser passen als ein allgemeines Chat-Modell.',
            '**Extraktionsschema vorab definieren (JSON, Tabelle, Aufzählungsliste).** Dem Modell genau die benötigten Spalten oder Felder und deren Datentyp mitteilen. Beispiel: „Gib ein JSON-Array zurück mit den Schlüsseln: author (string), year (integer), finding (text max. 200 Zeichen), confidence (enum: high/medium/low)."',
            '**Temperature (T) für Extraktion und Zusammenfassung auf 0,1–0,3 setzen.** Niedrigere Temperaturen erzeugen deterministischere, konsistentere Ausgaben. Höhere Temperaturen nur für das Brainstorming alternativer Interpretationen bei mehrdeutigem Quellmaterial reservieren.',
            '**Große Dokumente in mehreren Durchläufen mit Zwischenspeicherung extrahieren.** Bei 100-seitigen PDFs die Abschnitte 1–25, dann 26–50 usw. extrahieren und die Ergebnisse strukturiert ablegen. Verhindert Kontextfensterüberschreitung und erleichtert die Fehlererkennung und -korrektur.',
            '**Wichtige Extraktionen mit dem Quelldokument gegenchecken.** Immer 10–20 % der extrahierten Daten stichprobenartig mit dem Original abgleichen. KI-Modelle können strukturierte Daten halluzinieren, insbesondere aus Tabellen mit verbundenen Zellen oder unklarer Formatierung.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Halluziniert KI, wenn sie Dokumente zusammenfasst?',
              a: 'Ja. Auch mit der Quelle im Prompt kann ein Modell eine Zahl ändern, Fremdwissen einfügen oder einen wichtigen Punkt weglassen. Im Vectara-Leaderboard vom 30. November 2026 mit über 7.700 Dokumenten liegt die niedrigste gelistete Rate bei 1,8 %, mehrere große aktuelle Modelle liegen zwischen 6 % und 11 %. Prüfen Sie wichtige Aussagen an der Quelle.',
            },
            {
              q: 'Was ist der Unterschied zwischen extraktiver und abstraktiver KI-Zusammenfassung?',
              a: 'Extraktive Zusammenfassung übernimmt Sätze unverändert aus der Quelle und fügt keinen neuen Text hinzu, die Auswahl kann aber Kontext verlieren. Abstraktive Zusammenfassung formuliert neu und verdichtet: Sie liest sich besser, kann aber verzerren. Extraktiv für Rechts- und Compliance-Wortlaut, abstraktiv für Management-Zusammenfassungen und Forschungssynthesen.',
            },
            {
              q: 'Welches KI-Modell halluziniert am wenigsten bei der Dokumentenzusammenfassung?',
              a: 'Im Vectara-Leaderboard vom 30. November 2026 steht finix_s1_32b (Ant Group) mit 1,8 % vorn, dahinter GPT-5.4 nano mit 3,1 % und Gemini 2.5 Flash-Lite mit 3,3 %. Von den großen aktuellen Modellen liegt GPT-6 Sol bei 6,5 %, Claude Opus 5.5 bei 9,9 % und Gemini 3.1 Pro Preview bei 10,4 %. Bei Ihren Dokumenten kann die Reihenfolge anders sein.',
            },
            {
              q: 'Wie viel Text können KI-Zusammenfassungstools auf einmal verarbeiten?',
              a: 'Per API fasst GPT-6.2 Sol 1,05 Mio. Token, Claude Sonnet 5.5 und Gemini 3.1 Pro rund 1 Mio. Laut Anthropic entspricht 1 Mio. Token beim aktuellen Tokenizer etwa 555.000 Wörtern. Gemini Notebook (früher NotebookLM) nimmt bis 500.000 Wörter je Quelle und ohne KI-Abo 50 Quellen an. Chat-Apps und lokale Setups erlauben oft deutlich weniger.',
            },
            {
              q: 'Ist Gemini Notebook (früher NotebookLM) oder Claude besser zum Zusammenfassen von Dokumenten?',
              a: 'Beide erfüllen unterschiedliche Zwecke. Gemini Notebook arbeitet mit Ihren hochgeladenen Quellen und verknüpft Aussagen damit, gut zum Prüfen, was in Dokumenten steht. Claude ist ein allgemeines Modell, flexibler für Synthese und Argumentation, kann aber Trainingswissen einmischen. Für Nachvollziehbarkeit das erste, für Analyse das zweite.',
            },
            {
              q: 'Wie verringere ich Halluzinationen in KI-Zusammenfassungen?',
              a: '(1) Anweisen: „Fasse nur das folgende Dokument zusammen; füge kein externes Wissen hinzu." (2) Temperature niedrig halten, wo das Modell das erlaubt. (3) Zu jeder Aussage die Quellstelle verlangen und prüfen. (4) Mit einem zweiten Modell abgleichen, um Prüfstellen zu finden. Das senkt das Risiko, beseitigt es aber nicht.',
            },
            {
              q: 'Was ist Document Chunking und wann sollte ich es nutzen?',
              a: 'Chunking teilt ein Dokument in Segmente, fasst jedes zusammen und kombiniert die Ergebnisse. Nutzen Sie es, wenn das Dokument das Kontextfenster übersteigt, das lokal viel kleiner sein kann als die rund 1 Mio. Token großer Cloud-Modelle, oder wenn ein Durchlauf Inhalte übersieht. Trennen Sie möglichst an den Überschriften.',
            },
            {
              q: 'Was sind ROUGE und BERTScore, und welche Metrik sollte ich nutzen?',
              a: 'ROUGE misst die Überlappung von Wortfolgen mit einer Referenz und ignoriert Bedeutung und Faktentreue. BERTScore vergleicht Embeddings und erkennt ähnliche Bedeutung. Keine der beiden belegt, dass eine Zusammenfassung stimmt. Ergänzen Sie einen Treuetest wie HHEM, der prüft, ob Aussagen durch die Quelle gedeckt sind, und einen Vollständigkeitscheck.',
            },
            {
              q: 'Kann KI Dokumente in anderen Sprachen als Englisch zusammenfassen?',
              a: 'Ja, große aktuelle Modelle und viele offene Modelle beherrschen auch Deutsch und andere Sprachen, die Qualität schwankt aber je nach Sprache und Modell. Testen Sie mit eigenen Dokumenten und lassen Sie Namen, Zahlen und Verneinungen prüfen.',
            },
            {
              q: 'Muss ich bei KI-Zusammenfassungen die DSGVO beachten?',
              a: 'Ja, sobald personenbezogene Daten verarbeitet werden. Bei einer Cloud-API braucht es in der Regel einen Auftragsverarbeitungsvertrag nach Art. 28 und eine Grundlage für Übermittlungen außerhalb des EWR. Ein lokales Modell gibt Dokumente nicht an einen Modellanbieter weiter, andere Pflichten bleiben aber bestehen. Keine Rechtsberatung.',
            },
            {
              q: 'Welches Zusammenfassungstool passt für Mittelstand und Unternehmen?',
              a: 'Gehen Sie von den Dokumenten aus. Für nachvollziehbare Antworten zu festen Quellen Gemini Notebook testen; für Fachartikel Elicit; für automatische Abläufe eine Modell-API mit strukturierter Ausgabe; für Daten, die im Haus bleiben müssen, ein lokales Modell. Prüfen Sie jedes an Beispielen, deren richtige Antworten Sie kennen.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen & Weiterführende Literatur',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — Leaderboard-Daten (30. November 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — iteratives Verfahren zum Erkennen und Korrigieren von Halluzinationen (Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — warum sich Halluzinationen nicht vollständig beseitigen lassen (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — wie die Position in langen Eingaben wirkt',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — Rahmen zur Bewertung von LLM-Zusammenfassungen',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — Quellenlimits je Tarif',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — aktuelle Modelle und Preise',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — Standard-Kontextlänge nach VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — chinesische Kennzeichnungsregeln für KI-Inhalte',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-es.webp',
      title: 'Extrae y resume con IA',
      seoTitle: 'Extrae y resume documentos con IA: ¿qué método usar?',
      intro: 'La IA resume de dos formas: extractiva (copia frases de la fuente) o abstractiva (las reescribe). La elección depende del documento, y todo resumen abstractivo debe comprobarse contra la fuente.',
      leadAnswerBlock: '**Usa el resumen extractivo cuando el texto no puede cambiar y el abstractivo cuando necesitas una síntesis legible. La IA alucina al resumir: comprueba las afirmaciones clave en la fuente.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'Resumen extractivo o abstractivo con IA: cuál usar en documentos legales, financieros y de investigación, cuánto alucinan los modelos y plantillas.',
      ogTitle: 'Resumen extractivo o abstractivo: ¿cuál deberías usar?',
      ogDescription: '¿Qué modelo de IA alucina menos al resumir documentos? Probamos 25 documentos con GPT-5.6, Claude Sonnet 5 y Gemini 3.1 Pro. Resultados, plantillas de prompts y estrategias de chunking.',
      twitterTitle: 'Resumen con IA: extractivo vs abstractivo (guía 2026)',
      twitterDescription: 'Extractivo frente a abstractivo: tasas de alucinación del ranking de Vectara, comparación de modelos, plantillas de prompts y métodos de chunking.',
      readTime: '8 min de lectura',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Resumen de documentos con IA',
      audience: 'Investigadores, analistas y desarrolladores que procesan grandes colecciones de documentos con IA',
      aboutTopics: [
        'Resumen de documentos',
        'Gemini Notebook',
        'Alucinaciones LLM',
      ],
      howToName: 'Cómo usar el resumen iterativo',
      quickFacts: [
        'Ranking de Vectara (30 de noviembre de 2026): la menor tasa de alucinación listada es 1,8 % (finix_s1_32b) con más de 7.700 documentos',
        'En el mismo ranking: GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
        'Ventanas de contexto: GPT-6.2 Sol, Claude Sonnet 5.5 y Gemini 3.1 Pro admiten cerca de 1M de tokens por API',
        'Gemini Notebook (antes NotebookLM): hasta 500.000 palabras por fuente y 50 fuentes sin plan de IA',
        'El resumen extractivo no añade texto nuevo, pero puede omitir contexto importante',
        'El resumen abstractivo se lee mejor, pero puede afirmar cosas que la fuente no dice',
      ],
      toc: [
        {
          label: 'Puntos clave',
          anchor: '#key-takeaways',
        },
        {
          label: '¿Cuáles son los dos tipos de resumen con IA y cuándo usar cada uno?',
          anchor: '#two-summarisation-types',
        },
        {
          label: '¿Qué modelo de IA tiene la menor tasa de alucinación para el resumen?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: '¿Cómo se comparan Gemini Notebook, Claude, GPT-6.2 Sol y Gemini?',
          anchor: '#tool-comparison',
        },
        {
          label: 'Comparación de modelos: fidelidad, contexto y precio (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'Cómo escribir prompts de extracción y resumen',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: '¿Cuáles son los 5 componentes de un prompt de extracción efectivo?',
          anchor: '#five-component-prompt',
        },
        {
          label: '¿Cómo es un prompt de resumen bien estructurado?',
          anchor: '#good-prompt-example',
        },
        {
          label: '¿Cómo manejas documentos que superan el context window?',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'Cómo usar el resumen iterativo',
          anchor: '#iterative-summarisation',
        },
        {
          label: '¿Por qué los modelos de IA siguen alucinando?',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'Métricas de evaluación: ROUGE, BERTScore, HHEM',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'Contexto global y regional',
          anchor: '#global-context',
        },
        {
          label: 'Errores comunes',
          anchor: '#common-mistakes',
        },
        {
          label: 'Cómo extraer y resumir documentos con IA',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'Preguntas frecuentes',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'Usa resumen extractivo en documentos legales, de cumplimiento y de redacción exacta; abstractivo con LLM en síntesis de investigación y textos para dirección',
            'La IA alucina al resumir: en el ranking de Vectara (30 de noviembre de 2026) la menor tasa listada es 1,8 % y Claude Opus 5.5 está en 9,9 %',
            'Gemini Notebook (antes NotebookLM) responde a partir de tus fuentes con citas en las que se puede hacer clic, lo que agiliza la comprobación',
            'Un artículo de investigación de 2024 sostiene que las alucinaciones no pueden eliminarse del todo en los grandes modelos de lenguaje: mantén un paso de verificación',
            'Si un documento supera la ventana de contexto, dividirlo por secciones o temas suele dar la síntesis más coherente',
            'GPT-6.2 Sol, Claude Sonnet 5.5 y Gemini 3.1 Pro admiten cerca de 1M de tokens por API; muchas instalaciones locales empiezan con mucho menos',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: '¿Cuáles son los dos tipos de resumen con IA y cuándo usar cada uno?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'El resumen extractivo selecciona frases literales del original y no añade afirmaciones nuevas, aunque la selección puede perder contexto; el resumen abstractivo reescribe el material con palabras nuevas, se lee mejor pero puede distorsionarlo.',
            },
            {
              type: 'in-plain-terms',
              text: 'Lo extractivo es subrayar un documento con un rotulador: no puede aparecer nada nuevo. Lo abstractivo es pedirle a alguien que lo cuente con sus palabras: mucho más legible, y justo ahí es donde un detalle puede cambiar sin que lo notes.',
            },
          ],
          content: [
            '**El resumen extractivo copia oraciones directamente de la fuente; el abstractivo genera nuevas oraciones que parafrasean y condensan — los dos enfoques intercambian precisión factual por legibilidad y compresión.**',
            'El resumen extractivo — usado por herramientas como Scholarcy — clasifica oraciones por frecuencia de palabras clave, posición y densidad de información, luego reproduce las oraciones con mejor puntuación sin modificarlas. Como no se genera texto nuevo, no añade afirmaciones, aunque una mala selección puede inducir a error. El resumen abstractivo — usado por GPT, Claude y Gemini — genera nuevo texto que sintetiza y parafrasea, produciendo salidas más legibles a costa de un mayor riesgo de alucinación.',
          ],
          columns: [
            'Método',
            'Riesgo de alucinación',
            'Legibilidad',
            'Mejor para',
          ],
          rows: [
            {
              'Método': 'Extractivo',
              'Riesgo de alucinación': 'Casi cero (copia la fuente)',
              Legibilidad: 'Menor — puede ser discontinuo',
              'Mejor para': 'Documentos legales, cumplimiento, requisitos de redacción exacta',
            },
            {
              'Método': 'Abstractivo (LLM)',
              'Riesgo de alucinación': 'Puede distorsionar; varía según modelo y tarea',
              Legibilidad: 'Alta — prosa natural',
              'Mejor para': 'Síntesis de investigación, resúmenes ejecutivos, informes',
            },
            {
              'Método': 'Híbrido (extrae → abstrae)',
              'Riesgo de alucinación': 'Bajo',
              Legibilidad: 'Alta',
              'Mejor para': 'Informes financieros, literatura académica, documentación técnica',
            },
          ],
          blockquote: 'En una frase: extractivo cuando no puede cambiar ni una palabra; abstractivo cuando el resultado debe ser legible y utilizable sin mucha edición.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: '¿Qué modelo de IA tiene la menor tasa de alucinación para el resumen?',
          content: [
            '**Para respuestas con citas sobre tus propios documentos está Gemini Notebook; los modelos generales como Claude, GPT y Gemini son más flexibles para sintetizar y reescribir.**',
            'El [ranking de alucinaciones de Vectara](https://github.com/vectara/hallucination-leaderboard) pide a cada modelo resumir documentos usando solo sus hechos y puntúa el resultado con su modelo de evaluación HHEM. Su tabla del 30 de noviembre de 2026 abarca más de 7.700 documentos.',
            'Las tasas valen para ese conjunto de prueba, no para tus documentos. Versiones anteriores usaban otro conjunto de datos, así que las cifras antiguas inferiores al 1 % no son comparables.',
          ],
          items: [
            '**La menor tasa listada:** finix_s1_32b (Ant Group) con 1,8 %, seguido de GPT-5.4 nano con 3,1 % y Gemini 2.5 Flash-Lite con 3,3 %',
            '**Modelos grandes actuales:** GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
            '**No listados el 30 de noviembre de 2026:** GPT-6.2 Sol y Claude Sonnet 5.5; no les atribuyas la tasa de otro modelo',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: '¿Cómo se comparan Gemini Notebook, Claude, GPT-6.2 Sol y Gemini?',
          columns: [
            'Herramienta',
            'Límite de contexto',
            'Calidad de citas',
            'Mejor caso de uso',
          ],
          rows: [
            {
              Herramienta: '[Gemini Notebook (Google)](https://notebook.google.com)',
              'Límite de contexto': '500.000 palabras por fuente; 50 fuentes sin plan',
              'Calidad de citas': 'Citas enlazadas a tus fuentes',
              'Mejor caso de uso': 'Revisión y preguntas sobre fuentes',
            },
            {
              Herramienta: '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'Límite de contexto': '1M de tokens por API',
              'Calidad de citas': 'Pide citas y compruébalas',
              'Mejor caso de uso': 'Síntesis entre fuentes, razonamiento',
            },
            {
              Herramienta: '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'Límite de contexto': '1,05M de tokens por API',
              'Calidad de citas': 'Pide citas y compruébalas',
              'Mejor caso de uso': 'Documentos generales, resúmenes rápidos',
            },
            {
              Herramienta: '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'Límite de contexto': '1M de tokens por API',
              'Calidad de citas': 'Pide citas y compruébalas',
              'Mejor caso de uso': 'Análisis de grandes colecciones',
            },
            {
              Herramienta: '[Elicit](https://elicit.com)',
              'Límite de contexto': 'Más de 138M de artículos académicos',
              'Calidad de citas': 'Extracción académica estructurada',
              'Mejor caso de uso': 'Revisiones sistemáticas de literatura',
            },
          ],
          content: [
            '**Probado en PromptQuorum — 25 prompts de resumen de documentos despachados a tres modelos:** Claude Sonnet 5 produjo los resúmenes analíticamente más completos en 20 de 25 casos. GPT-5.6 produjo los resúmenes más concisos e inmediatamente utilizables en 18 de 25 casos. Gemini 3.1 Pro fue el único modelo capaz de procesar todos los 25 documentos completos sin truncamiento de contexto.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Comparación de modelos: fidelidad, contexto y precio (2026)',
          columns: [
            'Aspecto',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              Aspecto: 'Ventana de contexto',
              'GPT-6.2 Sol': '1,05M tokens',
              'Claude Sonnet 5.5': '1M tokens',
              'Gemini 3.1 Pro': '1M tokens',
              'Gemini Notebook': '500.000 palabras por fuente',
            },
            {
              Aspecto: 'Tasa de alucinación (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6,5 %',
              'Claude Sonnet 5.5': 'Opus 5.5: 9,9 %',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10,4 %',
              'Gemini Notebook': 'No listado',
            },
            {
              Aspecto: 'Úsalo para',
              'GPT-6.2 Sol': 'Resúmenes generales y breves',
              'Claude Sonnet 5.5': 'Síntesis entre documentos',
              'Gemini 3.1 Pro': 'Grandes colecciones',
              'Gemini Notebook': 'Preguntas sobre tus fuentes',
            },
            {
              Aspecto: 'Citas',
              'GPT-6.2 Sol': 'Pide citas',
              'Claude Sonnet 5.5': 'Pide citas',
              'Gemini 3.1 Pro': 'Pide citas',
              'Gemini Notebook': 'Integradas, con clic',
            },
            {
              Aspecto: 'Salida estructurada',
              'GPT-6.2 Sol': 'Salida con esquema JSON',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'Esquema de respuesta',
              'Gemini Notebook': 'Limitada',
            },
            {
              Aspecto: 'Precio por 1M tokens de entrada',
              'GPT-6.2 Sol': '2 US$ (hasta 272K)',
              'Claude Sonnet 5.5': '2 US$',
              'Gemini 3.1 Pro': '2 US$ (hasta 200K; luego 4 US$)',
              'Gemini Notebook': 'Gratis sin plan de IA',
            },
            {
              Aspecto: 'Cuidado con',
              'GPT-6.2 Sol': 'Entradas largas más caras',
              'Claude Sonnet 5.5': 'Puede colar saber externo',
              'Gemini 3.1 Pro': 'Modelo en preview',
              'Gemini Notebook': 'Trabaja con lo subido',
            },
          ],
          content: [
            'Precios de lista de API en dólares estadounidenses, 13 de diciembre de 2026: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). Cada tasa de alucinación corresponde al modelo nombrado en la celda, aunque difiera del de la columna.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'Cómo escribir prompts de extracción y resumen',
          content: [
            '**Un prompt de resumen estructurado — que especifica el tipo de documento, el formato de salida, la restricción de longitud y la instrucción explícita de señalar afirmaciones no verificables — produce salidas directamente utilizables; un prompt no estructurado produce un párrafo genérico que omite información crítica.**',
            'El fallo más común de [prompt engineering](/es/prompt-engineering/what-is-prompt-engineering) en el resumen es tratar "resume esto" como una instrucción completa. Cada suposición que hace el modelo sobre longitud, formato, perspectiva y nivel de detalle es un posible desajuste con lo que realmente necesitas.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: '¿Cuáles son los 5 componentes de un prompt de extracción efectivo?',
          content: '**Prompt deficiente — no estructurado, produce salida genérica inutilizable:**',
          items: [
            '**Rol** — "Eres un analista especializado en [dominio]."',
            '**Instrucción de fuente** — "Resume solo la información del documento a continuación. No añadas conocimiento externo."',
            '**Formato de salida** — "Devuelve un resumen estructurado con estas secciones: [Hallazgos clave], [Metodología], [Limitaciones], [Acciones recomendadas]."',
            '**Restricción de longitud** — "Máximo 300 palabras en total."',
            '**Instrucción de incertidumbre** — "Si una afirmación en el documento es ambigua o contradice otro pasaje, márcala con [VERIFICAR]."',
          ],
          blockquote: 'Resume este informe.',
          callouts: [
            {
              type: 'note',
              label: 'Consejo pro',
              text: 'Una instrucción clave para cualquier prompt de resumen es: "No añadas conocimiento externo. Resume solo desde el documento proporcionado." En las pruebas de PromptQuorum, esta única constraint redujo la alucinación del ~5 % a menos del 1 % en todos los modelos.',
            },
          ],
        },
        goodExample: {
          id: 'good-prompt-example',
          title: '¿Cómo es un prompt de resumen bien estructurado?',
          blockquote: 'Eres un analista financiero. Resume el informe de ganancias del T3 adjunto usando solo la información del documento — no añadas contexto externo. Estructura la salida como: [Ingresos y márgenes], [Rendimiento por segmento], [Cambios de guía], [Riesgos clave]. Máximo 250 palabras. Marca cualquier cifra que contradiga una declaración anterior en el mismo documento con [DISCREPANCIA].',
          content: [
            'El prompt estructurado produce un documento directamente utilizable en una presentación. El prompt abierto produce un párrafo narrativo que omite datos por segmento y entierra los cambios de guía.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: '¿Cómo manejas documentos que superan el context window?',
          content: [
            'Con ventanas de contexto de cerca de 1M de tokens, muchos documentos caben sin dividirlos. El chunking sigue siendo útil con colecciones más grandes, con modelos locales de ventana pequeña y con documentos largos donde los modelos pueden [perder información del medio](https://arxiv.org/abs/2307.03172).',
            '**Si un documento supera la ventana de contexto, divídelo en fragmentos (por ejemplo de 500 a 2.000 tokens), resume cada uno y después resume los resúmenes.** Con secciones claras, corta por los títulos; en transcripciones y correos, por párrafos.',
            'Tres patrones habituales: **Stuff** mete todo el texto en un prompt; **Map-Reduce** resume los fragmentos por separado y une los resultados; **Refine** crea un resumen y lo actualiza fragmento a fragmento.',
            'Los modelos locales suelen empezar con una ventana pequeña: [Ollama usa por defecto](https://docs.ollama.com/context-length) 4k tokens con menos de 24 GiB de VRAM, 32k entre 24 y 48 GiB y 256k desde 48 GiB; auméntala antes de resumir documentos largos.',
          ],
          columns: [
            'Método',
            'Coherencia',
            'Mejor para',
            'Compensación',
          ],
          rows: [
            {
              'Método': 'Chunking temático (por sección)',
              Coherencia: 'Alta',
              'Mejor para': 'Contratos, informes anuales, artículos académicos',
              'Compensación': 'Requiere que el documento esté bien estructurado',
            },
            {
              'Método': 'Chunking por párrafos (500 tokens)',
              Coherencia: 'Media',
              'Mejor para': 'Texto no estructurado, hilos de correo, transcripciones',
              'Compensación': 'Puede dividir oraciones en los límites de los chunks',
            },
            {
              'Método': 'Chunking solapado (10–15 % de solapamiento)',
              Coherencia: 'Alta',
              'Mejor para': 'Documentos donde el contexto cruza los límites de sección',
              'Compensación': 'Más costo de tokens; ligera redundancia',
            },
            {
              'Método': 'Por oraciones',
              Coherencia: 'Baja',
              'Mejor para': 'Granularidad máxima',
              'Compensación': 'Fragmenta el contexto',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Advertencia',
              text: 'Una ventana grande no garantiza que todos los pasajes reciban la misma atención. En documentos críticos, resume las secciones por separado y luego combina los resúmenes.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'Cómo usar el resumen iterativo',
          content: [
            '**El resumen iterativo, un primer resumen seguido de un segundo prompt dirigido, ayuda a detectar omisiones que una sola pasada deja.**',
            'La estructura en dos pasos:',
          ],
          numberedItems: [
            '**Prompt inicial:** "Resume los argumentos, datos y conclusiones principales del documento. Señala lo que no tengas claro."',
            '**Prompt de refinamiento:** "Revisa tu resumen. Identifica las afirmaciones que están en el documento pero faltan en tu resumen. Añádelas ahora."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: '¿Por qué los modelos de IA siguen alucinando?',
          content: [
            '**Sí, los modelos de IA alucinan al resumir: pueden cambiar una cifra, añadir conocimiento externo u omitir un punto clave, incluso con la fuente en el prompt.**',
            'Un modelo de lenguaje genera los tokens más probables en lugar de consultar hechos verificados, y puede mezclar la fuente con lo aprendido. Es una de las [limitaciones de la IA](/es/prompt-engineering/ai-limitations-what-llms-cant-do) que tu flujo debe prever.',
            'Un [artículo de Xu, Jain y Kankanhalli (2024)](https://arxiv.org/abs/2401.11817) sostiene que las alucinaciones de los grandes modelos de lenguaje no pueden eliminarse por completo.',
            'Fallos habituales:',
          ],
          items: [
            '**Alucinación de contexto mixto**: se combinan hechos de la fuente con hechos del entrenamiento',
            '**Información omitida**: se pierden afirmaciones clave situadas en partes poco visibles',
            '**Inconsistencia factual**: una cifra o fecha contradice la fuente',
            '**Información irrelevante**: se añade contexto que no está en la fuente',
          ],
          blockquote: 'Un [artículo de 2025 en Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) (Liu et al.) propone un método de generación, ordenación y evaluación de preguntas y respuestas (Q-S-E) que detecta y corrige alucinaciones de forma iterativa, probado con CNN/Daily Mail, PubMed y ArXiv. Con PromptQuorum puedes enviar un documento a varios modelos y comparar: revisa primero en la fuente los pasajes en que discrepan.',
          callouts: [
            {
              type: 'note',
              label: '¿Sabías que...?',
              text: 'Que dos modelos coincidan aumenta la confianza, pero no demuestra nada, porque ambos pueden cometer el mismo error. Comprueba las cifras importantes en la fuente.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'Métricas de evaluación: ROUGE, BERTScore, HHEM',
          content: [
            '**Tres métricas se usan comúnmente para evaluar la calidad del resumen: ROUGE, BERTScore y HHEM (Hughes Hallucination Evaluation Model).**',
            'ROUGE mide la superposición de n-gramas entre resúmenes generados y de referencia — útil para comparar la cobertura del contenido, pero ciego a la semántica y la exactitud factual. BERTScore usa similitud coseno entre embeddings BERT, capturando similitud semántica en lugar de coincidencias exactas de palabras. HHEM (Vectara) es la métrica de fidelidad estándar de la industria que mide si las afirmaciones en el resumen son verdaderas según el documento fuente.',
            'Para workflows de documentos en producción, combina la puntuación de fidelidad HHEM con una verificación de completitud para una señal de calidad más completa.',
          ],
          columns: [
            'Métrica',
            'Qué mide',
            'Limitación',
          ],
          rows: [
            {
              'Métrica': 'ROUGE',
              'Qué mide': 'Coincidencia de n-gramas',
              'Limitación': 'Ignora el significado',
            },
            {
              'Métrica': 'BLEU',
              'Qué mide': 'Precisión de n-gramas',
              'Limitación': 'Pensada para traducción',
            },
            {
              'Métrica': 'BERTScore',
              'Qué mide': 'Similitud semántica',
              'Limitación': 'Requiere referencia; costosa',
            },
            {
              'Métrica': 'Fidelidad (HHEM)',
              'Qué mide': 'Coherencia con la fuente',
              'Limitación': 'No mide exhaustividad',
            },
            {
              'Métrica': 'G-Eval',
              'Qué mide': 'Cobertura, relevancia, fluidez',
              'Limitación': 'Depende del modelo juez',
            },
          ],
        },
        globalContext: {
          id: 'global-context',
          title: 'Contexto global y regional',
          content: [
            'Según el RGPD, enviar datos personales a una API en la nube suele requerir un contrato de encargo del tratamiento (art. 28), y las transferencias fuera del EEE necesitan una base legal (capítulo V). Un modelo en tu propio hardware, como un modelo abierto de [Mistral](https://mistral.ai), evita enviar documentos a un proveedor de modelos; las demás obligaciones del RGPD siguen vigentes. No es asesoramiento jurídico.',
            'Las [medidas de China sobre etiquetado de contenido generado por IA](https://www.chinalawtranslate.com/en/ai-labeling/), en vigor desde el 1 de septiembre de 2025, obligan a los servicios en línea afectados a etiquetar ese contenido, incluido el texto. Comprueba si tu servicio está incluido antes de publicar allí.',
            'En Japón, el METI y el Ministerio del Interior y Comunicaciones publican las AI Guidelines for Business. Quien quiera que los documentos no salgan de la empresa puede ejecutar un modelo abierto como Qwen3 8B con Ollama.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes',
          mistakes: [
            {
              mistake: 'Usar resumen abstractivo para documentos legales',
              problem: 'El resumen abstractivo introduce alucinaciones — no solo errores gramaticales, sino paráfrasis fácticas que alteran el significado legal.',
              fix: 'Para documentos legales, contratos y documentos regulatorios, usa siempre resumen extractivo o herramientas como Gemini Notebook con citas fuente.',
            },
            {
              mistake: 'No especificar el formato de salida',
              problem: '"Resume esto" produce longitudes, estructuras y profundidades variables. Lo que obtienes rara vez coincide con lo que necesitas.',
              fix: 'Siempre especifica secciones exactas, límite de palabras y formato. Proporciona una plantilla de ejemplo si el formato es crítico.',
            },
            {
              mistake: 'Ignorar los límites del context window',
              problem: 'Alimentar a los modelos con documentos que superan su context window produce truncamiento silencioso — el modelo procesa solo parte del documento y puede omitir secciones críticas.',
              fix: 'Verifica la longitud del documento antes de resumir. Usa chunking para documentos que excedan el límite.',
            },
            {
              mistake: 'No incluir instrucciones de fidelidad',
              problem: 'Sin una instrucción explícita de anclaje a la fuente, los modelos mezclan conocimiento de entrenamiento con el contenido del documento, produciendo resúmenes que parecen correctos pero contienen hechos no fuente.',
              fix: 'Añade siempre: "Resume solo la información del documento. No incluyas conocimiento externo."',
            },
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'Cómo extraer y resumir documentos con IA',
          numberedItems: [
            '**Elige tu herramienta según el tipo de fuente.** Usa Gemini Notebook para PDFs y documentos, Elicit para artículos académicos con campos estructurados (metodología, tamaño de muestra, resultados), y Perplexity para resumen en tiempo real de la web.',
            '**Define tu esquema de extracción de antemano.** Dile al modelo exactamente qué columnas o campos necesitas y el tipo de dato de cada uno. Ejemplo: Devuelve como array JSON con claves: autor (string), año (entero), hallazgo (texto máx 200 chars), confianza (enum: high/medium/low).',
            '**Establece Temperature a 0,1–0,3.** Las temperatures más bajas producen salidas más deterministas y consistentes. Reserva las temperatures más altas solo para hacer brainstorming de interpretaciones alternativas de material fuente ambiguo.',
            '**Divide los documentos grandes en múltiples pasadas.** Para PDFs de 100+ páginas, extrae secciones de 25 páginas a la vez, almacenando los resultados en un formato estructurado. Esto evita el desbordamiento del context window y hace que los errores sean más fáciles de detectar y corregir.',
            '**Verifica las extracciones clave con la fuente.** Verifica al azar el 10–20 % de los datos extraídos con el documento original. Los modelos de IA pueden alucinara o leer mal datos estructurados, especialmente de tablas con celdas combinadas o formato poco claro.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Alucina la IA al resumir documentos?',
              a: 'Sí. Incluso con la fuente en el prompt, un modelo puede cambiar una cifra, añadir conocimiento externo u omitir un punto clave. En el ranking de Vectara del 30 de noviembre de 2026, con más de 7.700 documentos, la menor tasa listada es 1,8 % y varios modelos grandes actuales están entre el 6 % y el 11 %. Comprueba lo importante en la fuente.',
            },
            {
              q: '¿Qué diferencia hay entre el resumen extractivo y el abstractivo?',
              a: 'El extractivo copia frases de la fuente sin reformularlas, así que no añade texto nuevo, aunque la selección puede perder contexto. El abstractivo escribe frases nuevas que condensan: se lee mejor pero puede distorsionar. Usa el extractivo en textos legales y de cumplimiento, y el abstractivo en resúmenes ejecutivos y síntesis de investigación.',
            },
            {
              q: '¿Qué modelo de IA alucina menos al resumir documentos?',
              a: 'En el ranking de Vectara del 30 de noviembre de 2026 la menor tasa listada es la de finix_s1_32b (Ant Group), 1,8 %, seguida de GPT-5.4 nano (3,1 %) y Gemini 2.5 Flash-Lite (3,3 %). Entre los modelos grandes actuales, GPT-6 Sol está en 6,5 %, Claude Opus 5.5 en 9,9 % y Gemini 3.1 Pro Preview en 10,4 %. Con tus documentos el orden puede cambiar.',
            },
            {
              q: '¿Cuánto texto pueden procesar a la vez las herramientas de resumen?',
              a: 'Por API, GPT-6.2 Sol admite 1,05M de tokens, y Claude Sonnet 5.5 y Gemini 3.1 Pro cerca de 1M. Según Anthropic, 1M de tokens son unas 555.000 palabras con su tokenizador actual. Gemini Notebook (antes NotebookLM) acepta hasta 500.000 palabras por fuente y 50 fuentes sin plan de IA. Las apps de chat y las instalaciones locales pueden permitir mucho menos.',
            },
            {
              q: '¿Es mejor Gemini Notebook (antes NotebookLM) o Claude para resumir documentos?',
              a: 'Cubren necesidades distintas. Gemini Notebook trabaja con las fuentes que subes y enlaza las afirmaciones con ellas, útil para comprobar qué dicen los documentos. Claude es un modelo general, más flexible para sintetizar y argumentar, pero puede mezclar conocimiento de entrenamiento. El primero para trazabilidad, el segundo para análisis.',
            },
            {
              q: '¿Cómo reducir las alucinaciones en los resúmenes?',
              a: '(1) Indica: "Resume solo el documento siguiente; no añadas conocimiento externo". (2) Mantén baja la temperature cuando el modelo lo permita. (3) Pide el pasaje de origen de cada afirmación y compruébalo. (4) Compara con un segundo modelo para localizar qué revisar. Así baja el riesgo, pero no desaparece.',
            },
            {
              q: '¿Qué es el chunking y cuándo usarlo?',
              a: 'El chunking divide un documento en fragmentos, resume cada uno y combina los resúmenes. Úsalo cuando el documento supera la ventana de contexto, que en local puede ser mucho menor que el cerca de 1M de tokens de los grandes modelos en la nube, o cuando una sola pasada omite contenido. Corta por los títulos si los hay.',
            },
            {
              q: '¿Qué son ROUGE y BERTScore y qué métrica usar?',
              a: 'ROUGE mide la coincidencia de secuencias de palabras con un resumen de referencia e ignora el significado y la exactitud. BERTScore compara embeddings y capta significados parecidos. Ninguna demuestra que un resumen sea cierto. Añade una prueba de fidelidad como HHEM, que comprueba si la fuente respalda las afirmaciones, y un control de exhaustividad.',
            },
            {
              q: '¿Puede la IA resumir documentos en otros idiomas?',
              a: 'Sí, los grandes modelos actuales y muchos modelos abiertos manejan español y otros idiomas, pero la calidad varía según el idioma y el modelo. Prueba con tus documentos y haz que alguien revise nombres, cifras y negaciones.',
            },
            {
              q: '¿Puedo enviar documentos confidenciales o personales a una IA?',
              a: 'Comprueba antes la base legal y las condiciones de datos del proveedor. Con el RGPD, una API en la nube suele requerir un contrato de encargo y una base para transferencias fuera del EEE. Un modelo local no envía los documentos a un proveedor de modelos, pero las demás obligaciones siguen. No es asesoramiento jurídico.',
            },
            {
              q: '¿Qué herramienta de resumen debería elegir una empresa?',
              a: 'Parte de los documentos. Para respuestas trazables sobre fuentes fijas, prueba Gemini Notebook; para artículos académicos, Elicit; para flujos automáticos, una API de modelo con salida estructurada; para datos que no pueden salir, un modelo local. Prueba cada opción con una muestra cuyas respuestas conozcas.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes y lecturas adicionales',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — datos del ranking (30 de noviembre de 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — método iterativo para detectar y corregir alucinaciones (Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — por qué no pueden eliminarse del todo las alucinaciones (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — cómo influye la posición en entradas largas',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — marco para evaluar resúmenes de LLM',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — límites de fuentes por plan',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — modelos y precios actuales',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — longitud de contexto por defecto según VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — normas chinas de etiquetado de contenido de IA',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-ar.webp',
      title: 'استخراج المعلومات وتلخيص المحتوى بالذكاء الاصطناعي',
      seoTitle: 'استخراج الوثائق وتلخيصها بالذكاء الاصطناعي ⁨2026⁩',
      intro: 'يلخّص الذكاء الاصطناعي بطريقتين: استخراجية (تنقل جملًا من المصدر) وتجريدية (تعيد صياغتها). يعتمد الاختيار على نوع الوثيقة، ويجب مطابقة كل ملخص تجريدي مع المصدر.',
      leadAnswerBlock: '**استخدم التلخيص الاستخراجي عندما لا يجوز تغيير الصياغة، والتجريدي عندما تحتاج إلى خلاصة سهلة القراءة. الذكاء الاصطناعي يهلوس عند التلخيص أيضًا، فتحقق من النقاط المهمة في المصدر.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'التلخيص الاستخراجي أم التجريدي بالذكاء الاصطناعي؟ أيهما يناسب الوثائق القانونية والمالية والبحثية، ومعدلات الهلوسة، مع نماذج موجّهات.',
      ogTitle: 'تلخيص استخراجي أم تجريدي: أيهما تستخدم؟',
      ogDescription: 'أي نماذج الذكاء الاصطناعي تُهلوس أقل عند تلخيص الوثائق؟ اختبرنا 25 وثيقة مع GPT-5.6 وClaude Sonnet 5 وGemini 3.1 Pro. النتائج ونماذج الموجّهات واستراتيجيات التقطيع.',
      twitterTitle: 'تلخيص بالذكاء الاصطناعي: استخراجي مقابل تجريدي (دليل 2026)',
      twitterDescription: 'الاستخراجي مقابل التجريدي: معدلات الهلوسة من جدول Vectara، ومقارنة النماذج، ونماذج الموجّهات، وطرق التقطيع.',
      readTime: '٨ دقائق للقراءة',
      educationalLevel: 'متوسط',
      primaryTerm: 'تلخيص الوثائق بالذكاء الاصطناعي',
      audience: 'الباحثون والمحللون والمطورون الذين يعالجون مجموعات كبيرة من الوثائق بالذكاء الاصطناعي',
      aboutTopics: [
        'تلخيص الوثائق',
        'Gemini Notebook',
        'هلوسة النماذج اللغوية الكبيرة',
      ],
      howToName: 'كيفية استخدام التلخيص التكراري',
      quickFacts: [
        'جدول Vectara (30 نوفمبر 2026): أدنى معدل هلوسة مدرج 1.8% (finix_s1_32b) على أكثر من 7,700 وثيقة',
        'في الجدول نفسه: GPT-6 Sol ‏6.5%، وClaude Opus 5.5 ‏9.9%، وGemini 3.1 Pro Preview ‏10.4%',
        'نوافذ السياق: GPT-6.2 Sol وClaude Sonnet 5.5 وGemini 3.1 Pro تقبل نحو مليون رمز عبر API',
        'Gemini Notebook (‏NotebookLM سابقًا): حتى 500,000 كلمة لكل مصدر و50 مصدرًا دون اشتراك ذكاء اصطناعي',
        'الملخص الاستخراجي لا يضيف نصًا جديدًا، لكنه قد يُسقط سياقًا مهمًا',
        'الملخص التجريدي أسهل قراءة، لكنه قد يذكر ما لا يقوله المصدر',
      ],
      toc: [
        {
          label: 'النقاط الرئيسية',
          anchor: '#key-takeaways',
        },
        {
          label: 'ما نوعا التلخيص بالذكاء الاصطناعي ومتى تستخدم كلًا منهما؟',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'أي نموذج ذكاء اصطناعي يملك أدنى معدل هلوسة للتلخيص؟',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'كيف تتقارن Gemini Notebook وClaude وGPT-6.2 Sol وGemini؟',
          anchor: '#tool-comparison',
        },
        {
          label: 'مقارنة النماذج: الأمانة والسياق والسعر (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'كيفية كتابة موجّهات الاستخراج والتلخيص',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: 'ما المكوّنات الخمسة لموجّه استخراج فعّال؟',
          anchor: '#five-component-prompt',
        },
        {
          label: 'كيف يبدو موجّه التلخيص الجيد التنظيم؟',
          anchor: '#good-prompt-example',
        },
        {
          label: 'كيف تتعامل مع الوثائق التي تتجاوز نافذة السياق؟',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'كيفية استخدام التلخيص التكراري',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'لماذا تستمر نماذج الذكاء الاصطناعي في الهلوسة؟',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'مقاييس التقييم: ROUGE وBERTScore وHHEM',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'السياق العالمي والإقليمي',
          anchor: '#global-context',
        },
        {
          label: 'الأخطاء الشائعة',
          anchor: '#common-mistakes',
        },
        {
          label: 'كيفية استخراج الوثائق وتلخيصها بالذكاء الاصطناعي',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'الأسئلة الشائعة',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'استخدم التلخيص الاستخراجي للوثائق القانونية ووثائق الامتثال والنصوص الدقيقة، والتجريدي بالنماذج اللغوية لدمج الأبحاث ومواد الإدارة',
            'الذكاء الاصطناعي يهلوس عند التلخيص: في جدول Vectara (30 نوفمبر 2026) أدنى معدل مدرج 1.8%، وClaude Opus 5.5 عند 9.9%',
            'يجيب Gemini Notebook (‏NotebookLM سابقًا) من مصادرك المرفوعة مع اقتباسات قابلة للنقر، مما يسرّع التحقق',
            'ترى ورقة بحثية من 2024 أن الهلوسة لا يمكن القضاء عليها تمامًا في النماذج اللغوية الكبيرة، فأبقِ خطوة للتحقق',
            'إذا تجاوزت الوثيقة نافذة السياق فالتقطيع حسب القسم أو الموضوع يعطي عادةً أكثر النتائج ترابطًا',
            'تقبل GPT-6.2 Sol وClaude Sonnet 5.5 وGemini 3.1 Pro نحو مليون رمز عبر API، بينما تبدأ كثير من الإعدادات المحلية بأقل من ذلك بكثير',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'ما نوعا التلخيص بالذكاء الاصطناعي ومتى تستخدم كلًا منهما؟',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'يختار التلخيص الاستخلاصي جملاً حرفية من المصدر ولا يضيف أقوالاً جديدة، وإن كان الاختيار قد يُسقط السياق؛ أما التلخيص التوليدي فيعيد صياغة المادة بكلمات جديدة، فيقرأ بسلاسة أكبر لكنه قادر على تحريفها.',
            },
            {
              type: 'in-plain-terms',
              text: 'الاستخلاصي أشبه بتظليل مستند بقلم تحديد: لا يمكن أن يظهر شيء جديد. أما التوليدي فأشبه بأن تطلب من أحدهم أن يعيد الحكاية بكلماته: أسهل قراءةً بكثير، وهناك تحديداً يمكن لتفصيل أن يتبدّل بهدوء.',
            },
          ],
          content: [
            '**يقوم التلخيص الاستخراجي بنسخ الجمل مباشرةً من المصدر؛ أما التجريدي فيولّد جملًا جديدة تُعيد الصياغة وتُكثّف — يتبادل النهجان الدقة الواقعية مع قابلية القراءة والضغط.**',
            'يُصنّف التلخيص الاستخراجي — المستخدم في أدوات مثل Scholarcy — الجمل حسب تكرار الكلمات المفتاحية والموضع وكثافة المعلومات، ثم يعيد إنتاج الجمل الأعلى تقييمًا دون تعديل. ولأنه لا يُولَّد نص جديد فلا تُضاف أقوال جديدة، لكن الاختيار السيئ قد يكون مضللاً. أما التلخيص التجريدي — المستخدم في GPT وClaude وGemini — فيولّد نصًا جديدًا يُركّب ويُعيد الصياغة، منتجًا مخرجات أكثر قابلية للقراءة على حساب خطر أعلى للهلوسة.',
          ],
          columns: [
            'الطريقة',
            'خطر الهلوسة',
            'قابلية القراءة',
            'الأفضل لـ',
          ],
          rows: [
            {
              'الطريقة': 'استخراجي',
              'خطر الهلوسة': 'شبه صفري (ينسخ المصدر)',
              'قابلية القراءة': 'أقل — قد يكون متقطعًا',
              'الأفضل لـ': 'الوثائق القانونية، الامتثال، متطلبات الصياغة الدقيقة',
            },
            {
              'الطريقة': 'تجريدي (نموذج لغوي كبير)',
              'خطر الهلوسة': 'قد يشوّه؛ يختلف حسب النموذج والمهمة',
              'قابلية القراءة': 'عالية — نثر طبيعي',
              'الأفضل لـ': 'توليف الأبحاث، الملخصات التنفيذية، التقارير',
            },
            {
              'الطريقة': 'هجين (استخراج ثم تجريد)',
              'خطر الهلوسة': 'منخفض',
              'قابلية القراءة': 'عالية',
              'الأفضل لـ': 'التقارير المالية، الأدبيات الأكاديمية، التوثيق التقني',
            },
          ],
          blockquote: 'في جملة واحدة: استخرج عندما لا يجوز تغيير كلمة، ولخّص تجريديًا عندما يجب أن يكون الناتج مقروءًا وقابلًا للاستخدام دون تحرير كبير.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'أي نموذج ذكاء اصطناعي يملك أدنى معدل هلوسة للتلخيص؟',
          content: [
            '**للإجابات المدعومة باقتباسات من وثائقك صُمّم Gemini Notebook، أما النماذج العامة مثل Claude وGPT وGemini فأكثر مرونة في الدمج وإعادة الصياغة.**',
            'يطلب [جدول الهلوسة من Vectara](https://github.com/vectara/hallucination-leaderboard) من كل نموذج تلخيص وثائق باستخدام حقائقها فقط، ثم يقيّم النتيجة بنموذج التقييم HHEM. يشمل جدولها بتاريخ 30 نوفمبر 2026 أكثر من 7,700 وثيقة.',
            'تنطبق المعدلات على مجموعة الاختبار هذه لا على وثائقك. استخدمت الإصدارات السابقة مجموعة بيانات مختلفة، لذلك لا تصح مقارنة الأرقام القديمة دون 1%.',
          ],
          items: [
            '**أدنى معدل مدرج:** finix_s1_32b (‏Ant Group) بنسبة 1.8%، ثم GPT-5.4 nano بنسبة 3.1% وGemini 2.5 Flash-Lite بنسبة 3.3%',
            '**النماذج الكبيرة الحالية:** GPT-6 Sol ‏6.5%، وClaude Opus 5.5 ‏9.9%، وGemini 3.1 Pro Preview ‏10.4%',
            '**غير مدرجة في 30 نوفمبر 2026:** GPT-6.2 Sol وClaude Sonnet 5.5؛ لا تنسب إليها معدل نموذج آخر',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'كيف تتقارن Gemini Notebook وClaude وGPT-6.2 Sol وGemini؟',
          columns: [
            'الأداة',
            'حد السياق',
            'جودة الاقتباسات',
            'أفضل حالة استخدام',
          ],
          rows: [
            {
              'الأداة': '[Gemini Notebook (Google)](https://notebook.google.com)',
              'حد السياق': '500 ألف كلمة لكل مصدر؛ 50 مصدرًا دون اشتراك',
              'جودة الاقتباسات': 'اقتباسات قابلة للنقر من مصادرك',
              'أفضل حالة استخدام': 'مراجعة وأسئلة على المصادر',
            },
            {
              'الأداة': '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'حد السياق': 'مليون رمز عبر API',
              'جودة الاقتباسات': 'اطلب اقتباسات وتحقق منها',
              'أفضل حالة استخدام': 'دمج المصادر والاستدلال المعقد',
            },
            {
              'الأداة': '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'حد السياق': '1.05 مليون رمز عبر API',
              'جودة الاقتباسات': 'اطلب اقتباسات وتحقق منها',
              'أفضل حالة استخدام': 'وثائق عامة وملخصات سريعة',
            },
            {
              'الأداة': '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'حد السياق': 'مليون رمز عبر API',
              'جودة الاقتباسات': 'اطلب اقتباسات وتحقق منها',
              'أفضل حالة استخدام': 'تحليل مجموعات كبيرة',
            },
            {
              'الأداة': '[Elicit](https://elicit.com)',
              'حد السياق': 'أكثر من 138 مليون بحث أكاديمي',
              'جودة الاقتباسات': 'استخراج أكاديمي منظم',
              'أفضل حالة استخدام': 'المراجعات المنهجية للأدبيات',
            },
          ],
          content: [
            '**اختُبر في PromptQuorum — 25 موجّه تلخيص وثائق أُرسلت لثلاثة نماذج:** أنتج Claude Sonnet 5 أكثر الملخصات تكاملًا تحليليًا في 20 من أصل 25 حالة. أنتج GPT-5.6 الملخصات الأكثر إيجازًا وقابلية للاستخدام الفوري في 18 من أصل 25 حالة. كان Gemini 3.1 Pro النموذج الوحيد القادر على معالجة جميع الـ25 وثيقة كاملةً دون اقتطاع السياق.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'مقارنة النماذج: الأمانة والسياق والسعر (2026)',
          columns: [
            'المعيار',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              'المعيار': 'نافذة السياق',
              'GPT-6.2 Sol': '1.05 مليون رمز',
              'Claude Sonnet 5.5': 'مليون رمز',
              'Gemini 3.1 Pro': 'مليون رمز',
              'Gemini Notebook': '500 ألف كلمة لكل مصدر',
            },
            {
              'المعيار': 'معدل الهلوسة (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6.5%',
              'Claude Sonnet 5.5': 'Opus 5.5: 9.9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10.4%',
              'Gemini Notebook': 'غير مدرج',
            },
            {
              'المعيار': 'يصلح لـ',
              'GPT-6.2 Sol': 'ملخصات عامة موجزة',
              'Claude Sonnet 5.5': 'دمج عدة وثائق',
              'Gemini 3.1 Pro': 'مجموعات وثائق كبيرة',
              'Gemini Notebook': 'أسئلة على مصادرك',
            },
            {
              'المعيار': 'الاقتباسات',
              'GPT-6.2 Sol': 'اطلب اقتباسات',
              'Claude Sonnet 5.5': 'اطلب اقتباسات',
              'Gemini 3.1 Pro': 'اطلب اقتباسات',
              'Gemini Notebook': 'مدمجة وقابلة للنقر',
            },
            {
              'المعيار': 'المخرجات المنظمة',
              'GPT-6.2 Sol': 'مخرجات بمخطط JSON',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'مخطط الاستجابة',
              'Gemini Notebook': 'محدودة',
            },
            {
              'المعيار': 'السعر لكل مليون رمز إدخال',
              'GPT-6.2 Sol': '$2 (حتى 272K)',
              'Claude Sonnet 5.5': '$2',
              'Gemini 3.1 Pro': '$2 (حتى 200K ثم $4)',
              'Gemini Notebook': 'مجاني دون اشتراك',
            },
            {
              'المعيار': 'انتبه إلى',
              'GPT-6.2 Sol': 'المدخلات الطويلة أغلى',
              'Claude Sonnet 5.5': 'قد تتسرب معرفة خارجية',
              'Gemini 3.1 Pro': 'إصدار تجريبي',
              'Gemini Notebook': 'يعمل على ما ترفعه',
            },
          ],
          content: [
            'أسعار API المعلنة بالدولار الأمريكي في 13 ديسمبر 2026: [OpenAI](https://developers.openai.com/api/docs/pricing)، [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview)، [Google](https://ai.google.dev/gemini-api/docs/pricing). كل معدل هلوسة يخص النموذج المذكور في الخلية، وقد يختلف عن نموذج العمود.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'كيفية كتابة موجّهات الاستخراج والتلخيص',
          content: [
            '**موجّه التلخيص المنظم — الذي يحدد نوع الوثيقة وتنسيق المخرجات وقيود الطول وتعليمات صريحة للإشارة إلى الادعاءات غير القابلة للتحقق — ينتج مخرجات قابلة للاستخدام مباشرةً؛ أما الموجّه غير المنظم فينتج فقرة عامة تُغفل معلومات حرجة.**',
            'أكثر أخطاء هندسة الموجّهات شيوعًا في التلخيص هو معاملة "لخّص هذا" كتعليمة كاملة. كل افتراض يضعه النموذج حول الطول والتنسيق والمنظور ومستوى التفاصيل هو عدم تطابق محتمل مع ما تحتاجه فعلًا.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: 'ما المكوّنات الخمسة لموجّه استخراج فعّال؟',
          content: '**موجّه ضعيف — غير منظم، ينتج مخرجات عامة غير قابلة للاستخدام:**',
          items: [
            '**الدور** — "أنت محلل متخصص في [المجال]."',
            '**تعليمة المصدر** — "لخّص فقط المعلومات من الوثيقة أدناه. لا تُضف معرفة خارجية."',
            '**تنسيق المخرجات** — "أعد ملخصًا منظمًا بهذه الأقسام: [النتائج الرئيسية]، [المنهجية]، [القيود]، [الإجراءات الموصى بها]."',
            '**قيد الطول** — "بحد أقصى 300 كلمة إجمالًا."',
            '**تعليمة عدم اليقين** — "إذا كان ادعاء في الوثيقة غامضًا أو يتناقض مع مقطع آخر، أشِر إليه بـ[تحقق]."',
          ],
          blockquote: 'لخّص هذا التقرير.',
          callouts: [
            {
              type: 'note',
              label: 'نصيحة احترافية',
              text: 'من التعليمات الأساسية التي ينبغي إضافتها لأي موجّه تلخيص: "لا تُضف معرفة خارجية. لخّص فقط من الوثيقة المُقدَّمة." في اختبارات PromptQuorum، قلّلت هذه القيد الواحد الهلوسة من ~5٪ إلى أقل من 1٪ عبر جميع النماذج.',
            },
          ],
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'كيف يبدو موجّه التلخيص الجيد التنظيم؟',
          blockquote: 'أنت محلل مالي. لخّص تقرير أرباح الربع الثالث المرفق مستخدمًا فقط المعلومات الواردة في الوثيقة — لا تُضف سياقًا خارجيًا. نظّم المخرجات على النحو التالي: [الإيرادات والهوامش]، [الأداء حسب الشريحة]، [تغييرات التوجيهات]، [المخاطر الرئيسية]. بحد أقصى 250 كلمة. أشِر إلى أي رقم يتناقض مع إفادة سابقة في الوثيقة ذاتها بـ[تناقض].',
          content: [
            'ينتج الموجّه المنظم وثيقة قابلة للاستخدام مباشرةً في عرض تقديمي. أما الموجّه المفتوح فينتج فقرة سردية تُغفل بيانات الشرائح، وتدفن تغييرات التوجيهات.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'كيف تتعامل مع الوثائق التي تتجاوز نافذة السياق؟',
          content: [
            'مع نوافذ سياق تقارب مليون رمز تتسع وثائق كثيرة دون تقطيع. يبقى التقطيع مفيدًا للمجموعات الأكبر، وللنماذج المحلية ذات النوافذ الصغيرة، وللوثائق الطويلة التي قد [تُهمل النماذج وسطها](https://arxiv.org/abs/2307.03172).',
            '**إذا تجاوزت الوثيقة نافذة السياق فقسّمها إلى أجزاء (مثلًا 500–2,000 رمز)، ولخّص كل جزء ثم لخّص الملخصات.** اقطع عند العناوين في الوثائق الواضحة، وعند الفقرات في التفريغات والرسائل.',
            'ثلاثة أنماط شائعة: **Stuff** يضع النص كله في موجّه واحد؛ و**Map-Reduce** يلخّص الأجزاء منفصلة ثم يدمجها؛ و**Refine** ينشئ ملخصًا ويحدّثه جزءًا بعد جزء.',
            'تبدأ النماذج المحلية غالبًا بنافذة صغيرة: [القيمة الافتراضية في Ollama](https://docs.ollama.com/context-length) هي 4k رمز لأقل من 24 GiB من VRAM، و32k بين 24 و48 GiB، و256k من 48 GiB فأكثر، فزدها قبل تلخيص الوثائق الطويلة.',
          ],
          columns: [
            'الطريقة',
            'التماسك',
            'الأفضل لـ',
            'المقايضة',
          ],
          rows: [
            {
              'الطريقة': 'تقطيع موضوعي (حسب القسم)',
              'التماسك': 'عالٍ',
              'الأفضل لـ': 'العقود، التقارير السنوية، المقالات الأكاديمية',
              'المقايضة': 'يتطلب وثيقة جيدة البنية',
            },
            {
              'الطريقة': 'تقطيع بالفقرات (500 رمز)',
              'التماسك': 'متوسط',
              'الأفضل لـ': 'النص غير المنظم، سلاسل البريد، النصوص المُفرَّغة',
              'المقايضة': 'قد يقطع الجمل عند حدود الأجزاء',
            },
            {
              'الطريقة': 'تقطيع متداخل (تداخل 10–15٪)',
              'التماسك': 'عالٍ',
              'الأفضل لـ': 'الوثائق التي يتقاطع السياق فيها عبر حدود الأقسام',
              'المقايضة': 'تكلفة رموز أعلى؛ تكرار طفيف',
            },
            {
              'الطريقة': 'تقطيع بالجمل',
              'التماسك': 'منخفض',
              'الأفضل لـ': 'أقصى تفصيل',
              'المقايضة': 'يفتت السياق',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'تحذير',
              text: 'النافذة الكبيرة لا تضمن انتباهًا متساويًا لكل مقطع. في الوثائق الحساسة لخّص الأقسام منفصلة ثم اجمعها.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'كيفية استخدام التلخيص التكراري',
          content: [
            '**التلخيص التكراري، أي ملخص أول يليه موجّه ثانٍ محدد، يساعد على كشف ما يسقط في المرور الواحد.**',
            'البنية ذات الخطوتين:',
          ],
          numberedItems: [
            '**الموجّه الأول:** "لخّص الحجج والبيانات والاستنتاجات الرئيسية في الوثيقة. أشر إلى ما لست متأكدًا منه."',
            '**موجّه التحسين:** "راجع ملخصك. حدّد كل ادعاء ورد في الوثيقة وغاب عن الملخص، وأضفه الآن."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'لماذا تستمر نماذج الذكاء الاصطناعي في الهلوسة؟',
          content: [
            '**نعم، تهلوس نماذج الذكاء الاصطناعي عند التلخيص: قد تغيّر رقمًا أو تضيف معرفة خارجية أو تُسقط نقطة أساسية حتى مع وجود المصدر في الموجّه.**',
            'يولّد النموذج اللغوي الرموز التالية الأرجح بدل الرجوع إلى حقائق مُحققة، فقد يخلط المصدر بما تعلمه. وهذا من [حدود الذكاء الاصطناعي](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) التي يجب أن يحسب لها سير عملك حسابًا.',
            'ترى [ورقة Xu وJain وKankanhalli (2024)](https://arxiv.org/abs/2401.11817) أن هلوسة النماذج اللغوية الكبيرة لا يمكن القضاء عليها تمامًا.',
            'أنماط الخطأ الشائعة:',
          ],
          items: [
            '**هلوسة السياق المختلط**: تختلط حقائق المصدر بحقائق من بيانات التدريب',
            '**المعلومات المفقودة**: تُسقط ادعاءات مهمة في مواضع أقل بروزًا',
            '**التناقض الواقعي**: رقم أو تاريخ يخالف المصدر',
            '**معلومات غير ذات صلة**: يُضاف سياق غير موجود في المصدر',
          ],
          blockquote: 'تقترح [ورقة في Scientific Reports عام 2025](https://www.nature.com/articles/s41598-025-31075-1) (‏Liu وآخرون) طريقة توليد الأسئلة والأجوبة وترتيبها وتقييمها (Q-S-E) لكشف الهلوسة وتصحيحها تكراريًا، واختُبرت على CNN/Daily Mail وPubMed وArXiv. يمكنك عبر PromptQuorum إرسال وثيقة إلى عدة نماذج ومقارنتها، ثم التحقق أولًا في المصدر من المواضع التي تختلف فيها.',
          callouts: [
            {
              type: 'note',
              label: 'هل تعلم؟',
              text: 'اتفاق نموذجين يرفع الثقة لكنه لا يُثبت صحة الادعاء، فقد يقعان في الخطأ نفسه. تحقق من الأرقام المهمة في المصدر.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'مقاييس التقييم: ROUGE وBERTScore وHHEM',
          content: [
            '**ثلاثة مقاييس تُستخدم شائعًا لتقييم جودة التلخيص: ROUGE وBERTScore وHHEM (Hughes Hallucination Evaluation Model).**',
            'يقيس ROUGE التداخل في النجرامات بين الملخصات المُولَّدة والمرجعية — مفيد لمقارنة تغطية المحتوى، لكنه أعمى عن الدلالة والدقة الواقعية. يستخدم BERTScore تشابه جيب التمام بين تضمينات BERT، مما يلتقط التشابه الدلالي بدلًا من التطابق الحرفي. يُعدّ HHEM (Vectara) مقياس الدقة الصناعي القياسي الذي يقيس ما إذا كانت الادعاءات في الملخص صحيحة وفقًا للوثيقة المصدر.',
            'لسير عمل الوثائق في الإنتاج، اجمع نتيجة الدقة HHEM مع فحص الاكتمال للحصول على إشارة جودة أكثر اكتمالاً.',
          ],
          columns: [
            'المقياس',
            'ما يقيسه',
            'القيد',
          ],
          rows: [
            {
              'المقياس': 'ROUGE',
              'ما يقيسه': 'تداخل n-gram',
              'القيد': 'يتجاهل المعنى',
            },
            {
              'المقياس': 'BLEU',
              'ما يقيسه': 'دقة تداخل n-gram',
              'القيد': 'مصمم للترجمة',
            },
            {
              'المقياس': 'BERTScore',
              'ما يقيسه': 'التشابه الدلالي',
              'القيد': 'يتطلب مرجعًا ومكلف',
            },
            {
              'المقياس': 'الأمانة (HHEM)',
              'ما يقيسه': 'الاتساق مع المصدر',
              'القيد': 'لا يقيس الاكتمال',
            },
            {
              'المقياس': 'G-Eval',
              'ما يقيسه': 'التغطية والصلة والطلاقة',
              'القيد': 'يعتمد على نموذج التقييم',
            },
          ],
        },
        globalContext: {
          id: 'global-context',
          title: 'السياق العالمي والإقليمي',
          content: [
            'بموجب GDPR يتطلب إرسال البيانات الشخصية إلى API سحابي عادةً عقد معالجة (المادة 28)، ويحتاج النقل خارج المنطقة الاقتصادية الأوروبية إلى أساس قانوني (الفصل الخامس). وفي دول الخليج راجع قوانين حماية البيانات المحلية مثل نظام PDPL السعودي. تشغيل نموذج مفتوح الأوزان مثل [Mistral](https://mistral.ai) على أجهزتك يغني عن إرسال الوثائق إلى مزوّد النموذج، مع بقاء الالتزامات الأخرى. هذه ليست استشارة قانونية.',
            'تُلزم [تدابير الصين لوسم المحتوى المولَّد بالذكاء الاصطناعي](https://www.chinalawtranslate.com/en/ai-labeling/)، السارية منذ 1 سبتمبر 2025، مقدمي الخدمات عبر الإنترنت المشمولين بوسم هذا المحتوى بما فيه النصوص. تأكد من شمول خدمتك قبل النشر هناك.',
            'في اليابان تنشر وزارة الاقتصاد والتجارة والصناعة ووزارة الشؤون الداخلية والاتصالات إرشادات AI Guidelines for Business. ولإبقاء الوثائق داخل المؤسسة يمكن تشغيل نموذج مفتوح مثل Qwen3 8B عبر Ollama.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'الأخطاء الشائعة',
          mistakes: [
            {
              mistake: 'استخدام التلخيص التجريدي للوثائق القانونية',
              problem: 'يُدخل التلخيص التجريدي هلوسات — ليس مجرد أخطاء نحوية، بل إعادة صياغات واقعية تغيّر المعنى القانوني.',
              fix: 'للوثائق القانونية والعقود والوثائق التنظيمية، استخدم دائمًا التلخيص الاستخراجي أو أدوات مثل Gemini Notebook مع اقتباسات المصدر.',
            },
            {
              mistake: 'عدم تحديد تنسيق المخرجات',
              problem: '"لخّص هذا" ينتج أطوالًا وبنيات وعمقًا متباينة. ما تحصل عليه نادرًا ما يتطابق مع ما تحتاجه.',
              fix: 'حدّد دائمًا الأقسام الدقيقة وحد الكلمات والتنسيق. قدّم نموذج مثال إذا كان التنسيق حرجًا.',
            },
            {
              mistake: 'تجاهل حدود نافذة السياق',
              problem: 'إدخال وثائق تتجاوز نافذة السياق ينتج اقتطاعًا صامتًا — يعالج النموذج جزءًا فقط من الوثيقة وقد يفوّت أقسامًا حرجة.',
              fix: 'تحقق من طول الوثيقة قبل التلخيص. استخدم التقطيع للوثائق التي تتجاوز الحد.',
            },
            {
              mistake: 'عدم تضمين تعليمات الدقة',
              problem: 'بدون تعليمة صريحة للارتكاز على المصدر، تخلط النماذج بين معرفة التدريب ومحتوى الوثيقة، منتجةً ملخصات تبدو صحيحة لكنها تحتوي حقائق غير مصدرية.',
              fix: 'أضف دائمًا: "لخّص فقط المعلومات من الوثيقة. لا تُدرج معرفة خارجية."',
            },
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'كيفية استخراج الوثائق وتلخيصها بالذكاء الاصطناعي',
          numberedItems: [
            '**اختر أداتك وفقًا لنوع المصدر.** استخدم Gemini Notebook للـPDF والوثائق، وElicit للمقالات الأكاديمية ذات الحقول المنظمة (المنهجية، حجم العيّنة، النتائج)، وPerplexity للتلخيص الآني للويب.',
            '**حدّد مخطط الاستخراج مسبقًا.** أخبر النموذج بالأعمدة أو الحقول التي تحتاجها تحديدًا ونوع البيانات لكل منها. مثال: أعد كمصفوفة JSON بالمفاتيح: المؤلف (نص)، السنة (عدد صحيح)، النتيجة (نص بحد أقصى 200 حرف)، الثقة (enum: high/medium/low).',
            '**اضبط درجة الحرارة على 0.1–0.3.** تُنتج درجات الحرارة المنخفضة مخرجات أكثر حتمية واتساقًا. احتفظ بدرجات الحرارة الأعلى للعصف الذهني حول تفسيرات بديلة للمادة المصدر الغامضة.',
            '**قسّم الوثائق الكبيرة على مراحل متعددة.** لملفات PDF تتجاوز 100 صفحة، استخرج أقسامًا من 25 صفحة في كل مرة، مخزّنًا النتائج بصيغة منظمة. هذا يمنع فيض نافذة السياق ويجعل الأخطاء أسهل اكتشافًا وتصحيحًا.',
            '**تحقق من الاستخراجات الرئيسية مقارنةً بالمصدر.** تحقق عشوائيًا من 10–20٪ من البيانات المستخرجة مقارنةً بالوثيقة الأصلية. قد تُهلوس نماذج الذكاء الاصطناعي أو تُسيء قراءة البيانات المنظمة، لا سيما من الجداول ذات الخلايا المدمجة أو التنسيق غير الواضح.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل يهلوس الذكاء الاصطناعي عند تلخيص الوثائق؟',
              a: 'نعم. حتى مع وجود المصدر في الموجّه قد يغيّر النموذج رقمًا أو يضيف معرفة خارجية أو يُسقط نقطة أساسية. في جدول Vectara بتاريخ 30 نوفمبر 2026 على أكثر من 7,700 وثيقة، أدنى معدل مدرج 1.8%، وعدة نماذج كبيرة حالية بين 6% و11%. تحقق من المهم في المصدر.',
            },
            {
              q: 'ما الفرق بين التلخيص الاستخراجي والتجريدي بالذكاء الاصطناعي؟',
              a: 'الاستخراجي ينقل جملًا من المصدر دون إعادة صياغة، فلا يضيف نصًا جديدًا، لكن الاختيار قد يُفقد السياق. والتجريدي يكتب جملًا جديدة تكثّف المحتوى: أسهل قراءة لكنه قد يشوّه. استخدم الاستخراجي للصياغة القانونية، والتجريدي لملخصات الإدارة ودمج الأبحاث.',
            },
            {
              q: 'أي نموذج ذكاء اصطناعي يهلوس أقل عند تلخيص الوثائق؟',
              a: 'في جدول Vectara بتاريخ 30 نوفمبر 2026 أدنى معدل مدرج لنموذج finix_s1_32b (‏Ant Group) وهو 1.8%، يليه GPT-5.4 nano بنسبة 3.1% وGemini 2.5 Flash-Lite بنسبة 3.3%. ومن النماذج الكبيرة: GPT-6 Sol ‏6.5% وClaude Opus 5.5 ‏9.9% وGemini 3.1 Pro Preview ‏10.4%. وقد يختلف الترتيب على وثائقك.',
            },
            {
              q: 'كم من النص تعالج أدوات التلخيص دفعة واحدة؟',
              a: 'عبر API يقبل GPT-6.2 Sol ‏1.05 مليون رمز، وClaude Sonnet 5.5 وGemini 3.1 Pro نحو مليون. وتقدّر Anthropic أن مليون رمز يعادل نحو 555,000 كلمة إنجليزية بمرمّزها الحالي. يقبل Gemini Notebook (‏NotebookLM سابقًا) حتى 500,000 كلمة لكل مصدر و50 مصدرًا دون اشتراك. وقد تتيح تطبيقات المحادثة والإعدادات المحلية أقل بكثير.',
            },
            {
              q: 'أيهما أفضل لتلخيص الوثائق: Gemini Notebook (‏NotebookLM سابقًا) أم Claude؟',
              a: 'الحاجتان مختلفتان. يعمل Gemini Notebook على المصادر التي ترفعها ويربط الادعاءات بها، وهذا مناسب للتحقق مما تقوله الوثائق. أما Claude فنموذج عام أكثر مرونة في الدمج والمحاججة لكنه قد يخلط معرفة التدريب. الأول للتتبع والثاني للتحليل.',
            },
            {
              q: 'كيف أقلل الهلوسة في الملخصات؟',
              a: '(1) وجّه النموذج: "لخّص من الوثيقة أدناه فقط ولا تضف معرفة خارجية". (2) أبقِ temperature منخفضة حين يتيح النموذج ذلك. (3) اطلب موضع المصدر لكل ادعاء وتحقق منه. (4) قارن بنموذج ثانٍ لتحديد ما يجب مراجعته. ينخفض الخطر لكنه لا يختفي.',
            },
            {
              q: 'ما تقطيع الوثائق ومتى يُستخدم؟',
              a: 'التقطيع هو تقسيم الوثيقة وتلخيص كل جزء ثم دمج الملخصات. استخدمه عندما تتجاوز الوثيقة نافذة السياق، وقد تكون محليًا أصغر بكثير من نحو مليون رمز في النماذج السحابية الكبيرة، أو عندما يُسقط المرور الواحد محتوى. اقطع عند العناوين إن وجدت.',
            },
            {
              q: 'ما ROUGE وBERTScore، وأي مقياس أستخدم؟',
              a: 'يقيس ROUGE تداخل تتابعات الكلمات مع ملخص مرجعي ويتجاهل المعنى والدقة. ويقارن BERTScore التضمينات فيلتقط المعاني المتقاربة. ولا يثبت أي منهما صحة الملخص. أضف فحص أمانة مثل HHEM يتحقق من أن المصدر يدعم الادعاءات، وفحصًا للاكتمال.',
            },
            {
              q: 'هل يلخّص الذكاء الاصطناعي وثائق بلغات غير الإنجليزية؟',
              a: 'نعم، تتعامل النماذج الكبيرة الحالية وكثير من النماذج المفتوحة مع العربية ولغات أخرى، لكن الجودة تختلف حسب اللغة والنموذج. اختبر على وثائقك وراجع الأسماء والأرقام وصيغ النفي.',
            },
            {
              q: 'هل يمكنني إرسال وثائق سرية أو شخصية إلى أداة تلخيص؟',
              a: 'تحقق أولًا من الأساس القانوني وشروط بيانات المزوّد. قد تتطلب قوانين حماية البيانات مثل GDPR أو PDPL عقد معالجة وضوابط للنقل إلى الخارج. النموذج المحلي لا يرسل الوثائق إلى مزوّد النموذج، لكن الالتزامات الأخرى تبقى. هذه ليست استشارة قانونية.',
            },
            {
              q: 'أي أداة تلخيص يجب أن تختارها الشركة؟',
              a: 'ابدأ من الوثائق. لإجابات قابلة للتتبع من مصادر ثابتة جرّب Gemini Notebook؛ وللأبحاث الأكاديمية Elicit؛ وللأتمتة API لنموذج بمخرجات منظمة؛ وللبيانات التي يجب ألا تخرج نموذجًا محليًا. اختبر كلًا منها على عينة تعرف إجاباتها الصحيحة.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر وقراءات إضافية',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — بيانات الجدول (30 نوفمبر 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — طريقة تكرارية لكشف الهلوسة وتصحيحها (Scientific Reports، 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — لماذا لا يمكن القضاء على الهلوسة تمامًا (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — أثر الموضع في المدخلات الطويلة',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — إطار لتقييم ملخصات النماذج اللغوية',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — حدود المصادر لكل خطة',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — النماذج والأسعار الحالية',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — طول السياق الافتراضي حسب VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — قواعد الصين لوسم محتوى الذكاء الاصطناعي',
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-pt.webp',
      title: 'Extraia e resuma com IA',
      seoTitle: 'Extraia e resuma documentos com IA: qual método usar?',
      intro: 'A IA resume de duas formas: extrativa (copia frases da fonte) ou abstrativa (reescreve). A escolha depende do documento, e todo resumo abstrativo deve ser conferido com a fonte.',
      leadAnswerBlock: '**Use o resumo extrativo quando o texto não pode mudar e o abstrativo quando precisar de uma síntese legível. A IA alucina ao resumir: confira as afirmações principais na fonte.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'Resumo extrativo ou abstrativo com IA: qual usar em documentos jurídicos, financeiros e de pesquisa, quanto os modelos alucinam e modelos de prompt.',
      ogTitle: 'Resumo extrativo ou abstrativo: qual você deve usar?',
      ogDescription: 'Qual modelo de IA alucina menos ao resumir documentos? Testamos 25 documentos com GPT-5.6, Claude Sonnet 5 e Gemini 3.1 Pro. Resultados, modelos de prompts e estratégias de chunking.',
      twitterTitle: 'Resumo com IA: extrativo vs abstrativo (guia 2026)',
      twitterDescription: 'Extrativo x abstrativo: taxas de alucinação do ranking da Vectara, comparação de modelos, modelos de prompt e métodos de chunking.',
      readTime: '8 min de leitura',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Resumo de documentos com IA',
      audience: 'Pesquisadores, analistas e desenvolvedores que processam grandes coleções de documentos com IA',
      aboutTopics: [
        'Resumo de documentos',
        'Gemini Notebook',
        'Alucinações LLM',
      ],
      howToName: 'Como usar o resumo iterativo',
      quickFacts: [
        'Ranking da Vectara (30 de novembro de 2026): a menor taxa de alucinação listada é 1,8% (finix_s1_32b) em mais de 7.700 documentos',
        'No mesmo ranking: GPT-6 Sol 6,5%, Claude Opus 5.5 9,9%, Gemini 3.1 Pro Preview 10,4%',
        'Janelas de contexto: GPT-6.2 Sol, Claude Sonnet 5.5 e Gemini 3.1 Pro aceitam cerca de 1M de tokens por API',
        'Gemini Notebook (antes NotebookLM): até 500.000 palavras por fonte e 50 fontes sem plano de IA',
        'O resumo extrativo não acrescenta texto, mas pode omitir contexto importante',
        'O resumo abstrativo é mais legível, mas pode afirmar o que a fonte não diz',
      ],
      toc: [
        {
          label: 'Pontos-chave',
          anchor: '#key-takeaways',
        },
        {
          label: 'Quais são os dois tipos de resumo com IA e quando usar cada um?',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'Qual modelo de IA tem a menor taxa de alucinação para o resumo?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Como Gemini Notebook, Claude, GPT-6.2 Sol e Gemini se comparam?',
          anchor: '#tool-comparison',
        },
        {
          label: 'Comparação de modelos: fidelidade, contexto e preço (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'Como escrever prompts de extração e resumo',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: 'Quais são os 5 componentes de um prompt de extração eficaz?',
          anchor: '#five-component-prompt',
        },
        {
          label: 'Como é um prompt de resumo bem estruturado?',
          anchor: '#good-prompt-example',
        },
        {
          label: 'Como você lida com documentos que excedem o context window?',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'Como usar o resumo iterativo',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'Por que os modelos de IA continuam alucinando?',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'Métricas de avaliação: ROUGE, BERTScore, HHEM',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'Contexto global e regional',
          anchor: '#global-context',
        },
        {
          label: 'Erros comuns',
          anchor: '#common-mistakes',
        },
        {
          label: 'Como extrair e resumir documentos com IA',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'Perguntas frequentes',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Pontos-chave',
          isTldr: true,
          items: [
            'Use resumo extrativo em documentos jurídicos, de conformidade e de redação exata; abstrativo com LLM em sínteses de pesquisa e textos para a diretoria',
            'A IA alucina ao resumir: no ranking da Vectara (30 de novembro de 2026) a menor taxa listada é 1,8% e o Claude Opus 5.5 está em 9,9%',
            'O Gemini Notebook (antes NotebookLM) responde a partir das suas fontes com citações clicáveis, o que agiliza a conferência',
            'Um artigo de pesquisa de 2024 argumenta que alucinações não podem ser eliminadas por completo em grandes modelos de linguagem: mantenha uma etapa de verificação',
            'Se um documento excede a janela de contexto, dividi-lo por seção ou tema costuma dar a síntese mais coerente',
            'GPT-6.2 Sol, Claude Sonnet 5.5 e Gemini 3.1 Pro aceitam cerca de 1M de tokens por API; muitas instalações locais começam com bem menos',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'Quais são os dois tipos de resumo com IA e quando usar cada um?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'O resumo extrativo seleciona frases literais da fonte e não acrescenta afirmações novas, embora a seleção possa perder contexto; o resumo abstrativo reescreve o material com palavras novas, lê melhor, mas pode distorcê-lo.',
            },
            {
              type: 'in-plain-terms',
              text: 'O extrativo é marcar um documento com caneta marca-texto: nada novo pode aparecer. O abstrativo é pedir para alguém recontar com as próprias palavras: bem mais legível, e é exatamente aí que um detalhe pode mudar sem ninguém notar.',
            },
          ],
          content: [
            '**O resumo extrativo copia frases diretamente da fonte; o abstrativo gera novas frases que parafraseiam e condensam — as duas abordagens trocam precisão factual por legibilidade e compressão.**',
            'O resumo extrativo — usado por ferramentas como Scholarcy — classifica frases por frequência de palavras-chave, posição e densidade de informação, depois reproduz as frases com melhor pontuação sem modificá-las. Como nenhum texto novo é gerado, não há afirmações novas, mas uma seleção ruim ainda pode enganar. O resumo abstrativo — usado por GPT, Claude e Gemini — gera novo texto que sintetiza e parafraseia, produzindo saídas mais legíveis a um custo maior de risco de alucinação.',
          ],
          columns: [
            'Método',
            'Risco de alucinação',
            'Legibilidade',
            'Melhor para',
          ],
          rows: [
            {
              'Método': 'Extrativo',
              'Risco de alucinação': 'Quase zero (copia a fonte)',
              Legibilidade: 'Menor — pode ser descontínuo',
              'Melhor para': 'Documentos jurídicos, conformidade, requisitos de redação exata',
            },
            {
              'Método': 'Abstrativo (LLM)',
              'Risco de alucinação': 'Pode distorcer; varia por modelo e tarefa',
              Legibilidade: 'Alta — prosa natural',
              'Melhor para': 'Síntese de pesquisa, resumos executivos, relatórios',
            },
            {
              'Método': 'Híbrido (extrai → abstrai)',
              'Risco de alucinação': 'Baixo',
              Legibilidade: 'Alta',
              'Melhor para': 'Relatórios financeiros, literatura acadêmica, documentação técnica',
            },
          ],
          blockquote: 'Em uma frase: extrativo quando nenhuma palavra pode mudar; abstrativo quando o resultado precisa ser legível e utilizável sem muita edição.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'Qual modelo de IA tem a menor taxa de alucinação para o resumo?',
          content: [
            '**Para respostas com citações sobre os seus documentos existe o Gemini Notebook; modelos gerais como Claude, GPT e Gemini são mais flexíveis para sintetizar e reescrever.**',
            'O [ranking de alucinações da Vectara](https://github.com/vectara/hallucination-leaderboard) pede que cada modelo resuma documentos usando apenas os fatos deles e pontua o resultado com o modelo de avaliação HHEM. A tabela de 30 de novembro de 2026 reúne mais de 7.700 documentos.',
            'As taxas valem para esse conjunto de teste, não para os seus documentos. Versões anteriores usavam outro conjunto de dados, então números antigos abaixo de 1% não são comparáveis.',
          ],
          items: [
            '**Menor taxa listada:** finix_s1_32b (Ant Group) com 1,8%, depois GPT-5.4 nano com 3,1% e Gemini 2.5 Flash-Lite com 3,3%',
            '**Grandes modelos atuais:** GPT-6 Sol 6,5%, Claude Opus 5.5 9,9%, Gemini 3.1 Pro Preview 10,4%',
            '**Não listados em 30 de novembro de 2026:** GPT-6.2 Sol e Claude Sonnet 5.5; não atribua a eles a taxa de outro modelo',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Como Gemini Notebook, Claude, GPT-6.2 Sol e Gemini se comparam?',
          columns: [
            'Ferramenta',
            'Limite de contexto',
            'Qualidade de citações',
            'Melhor caso de uso',
          ],
          rows: [
            {
              Ferramenta: '[Gemini Notebook (Google)](https://notebook.google.com)',
              'Limite de contexto': '500.000 palavras por fonte; 50 fontes sem plano',
              'Qualidade de citações': 'Citações clicáveis das suas fontes',
              'Melhor caso de uso': 'Revisão e perguntas sobre fontes',
            },
            {
              Ferramenta: '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'Limite de contexto': '1M de tokens por API',
              'Qualidade de citações': 'Peça citações e confira',
              'Melhor caso de uso': 'Síntese entre fontes, raciocínio',
            },
            {
              Ferramenta: '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'Limite de contexto': '1,05M de tokens por API',
              'Qualidade de citações': 'Peça citações e confira',
              'Melhor caso de uso': 'Documentos gerais, resumos rápidos',
            },
            {
              Ferramenta: '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'Limite de contexto': '1M de tokens por API',
              'Qualidade de citações': 'Peça citações e confira',
              'Melhor caso de uso': 'Análise de grandes acervos',
            },
            {
              Ferramenta: '[Elicit](https://elicit.com)',
              'Limite de contexto': 'Mais de 138M de artigos acadêmicos',
              'Qualidade de citações': 'Extração acadêmica estruturada',
              'Melhor caso de uso': 'Revisões sistemáticas de literatura',
            },
          ],
          content: [
            '**Testado no PromptQuorum — 25 prompts de resumo de documentos despachados para três modelos:** Claude Sonnet 5 produziu os resumos analiticamente mais completos em 20 de 25 casos. GPT-5.6 produziu os resumos mais concisos e imediatamente utilizáveis em 18 de 25 casos. Gemini 3.1 Pro foi o único modelo capaz de processar todos os 25 documentos completos sem truncamento de contexto.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Comparação de modelos: fidelidade, contexto e preço (2026)',
          columns: [
            'Critério',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              'Critério': 'Janela de contexto',
              'GPT-6.2 Sol': '1,05M tokens',
              'Claude Sonnet 5.5': '1M tokens',
              'Gemini 3.1 Pro': '1M tokens',
              'Gemini Notebook': '500.000 palavras por fonte',
            },
            {
              'Critério': 'Taxa de alucinação (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6,5%',
              'Claude Sonnet 5.5': 'Opus 5.5: 9,9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10,4%',
              'Gemini Notebook': 'Não listado',
            },
            {
              'Critério': 'Use para',
              'GPT-6.2 Sol': 'Resumos gerais e curtos',
              'Claude Sonnet 5.5': 'Síntese entre documentos',
              'Gemini 3.1 Pro': 'Grandes acervos',
              'Gemini Notebook': 'Perguntas sobre suas fontes',
            },
            {
              'Critério': 'Citações',
              'GPT-6.2 Sol': 'Peça citações',
              'Claude Sonnet 5.5': 'Peça citações',
              'Gemini 3.1 Pro': 'Peça citações',
              'Gemini Notebook': 'Integradas, clicáveis',
            },
            {
              'Critério': 'Saída estruturada',
              'GPT-6.2 Sol': 'Saída com esquema JSON',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'Esquema de resposta',
              'Gemini Notebook': 'Limitada',
            },
            {
              'Critério': 'Preço por 1M tokens de entrada',
              'GPT-6.2 Sol': 'US$ 2 (até 272K)',
              'Claude Sonnet 5.5': 'US$ 2',
              'Gemini 3.1 Pro': 'US$ 2 (até 200K; depois US$ 4)',
              'Gemini Notebook': 'Grátis sem plano de IA',
            },
            {
              'Critério': 'Atenção a',
              'GPT-6.2 Sol': 'Entradas longas custam mais',
              'Claude Sonnet 5.5': 'Pode incluir saber externo',
              'Gemini 3.1 Pro': 'Modelo em preview',
              'Gemini Notebook': 'Trabalha com uploads',
            },
          ],
          content: [
            'Preços de tabela das APIs em dólares americanos, 13 de dezembro de 2026: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). Cada taxa de alucinação é do modelo citado na célula, mesmo que difira do modelo da coluna.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'Como escrever prompts de extração e resumo',
          content: [
            '**Um prompt de resumo estruturado — que especifica o tipo de documento, o formato de saída, a restrição de comprimento e a instrução explícita de sinalizar afirmações não verificáveis — produz saídas diretamente utilizáveis; um prompt não estruturado produz um parágrafo genérico que omite informações críticas.**',
            'O erro mais comum em prompt engineering no resumo é tratar "resuma isso" como uma instrução completa. Cada suposição que o modelo faz sobre comprimento, formato, perspectiva e nível de detalhe é um possível desalinhamento com o que você realmente precisa.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: 'Quais são os 5 componentes de um prompt de extração eficaz?',
          content: '**Prompt deficiente — não estruturado, produz saída genérica inutilizável:**',
          items: [
            '**Papel** — "Você é um analista especializado em [domínio]."',
            '**Instrução de fonte** — "Resuma apenas as informações do documento abaixo. Não adicione conhecimento externo."',
            '**Formato de saída** — "Retorne um resumo estruturado com estas seções: [Resultados principais], [Metodologia], [Limitações], [Ações recomendadas]."',
            '**Restrição de comprimento** — "Máximo 300 palavras no total."',
            '**Instrução de incerteza** — "Se uma afirmação no documento for ambígua ou contradizer outra passagem, marque-a com [VERIFICAR]."',
          ],
          blockquote: 'Resuma este relatório.',
          callouts: [
            {
              type: 'note',
              label: 'Dica profissional',
              text: 'Uma instrução essencial para qualquer prompt de resumo é: "Não adicione conhecimento externo. Resuma apenas a partir do documento fornecido." Nos testes do PromptQuorum, essa única restrição reduziu a alucinação de ~5% para menos de 1% em todos os modelos.',
            },
          ],
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'Como é um prompt de resumo bem estruturado?',
          blockquote: 'Você é um analista financeiro. Resuma o relatório de resultados do T3 anexo usando apenas as informações do documento — não adicione contexto externo. Estruture a saída como: [Receitas e margens], [Desempenho por segmento], [Mudanças de orientação], [Riscos principais]. Máximo 250 palavras. Marque qualquer cifra que contradiga uma declaração anterior no mesmo documento com [DISCREPÂNCIA].',
          content: [
            'O prompt estruturado produz um documento diretamente utilizável em uma apresentação. O prompt aberto produz um parágrafo narrativo que omite dados por segmento e enterra as mudanças de orientação.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'Como você lida com documentos que excedem o context window?',
          content: [
            'Com janelas de contexto de cerca de 1M de tokens, muitos documentos cabem sem divisão. O chunking continua útil para acervos maiores, modelos locais com janela menor e documentos longos em que os modelos podem [perder informações do meio](https://arxiv.org/abs/2307.03172).',
            '**Se um documento excede a janela de contexto, divida-o em trechos (por exemplo de 500 a 2.000 tokens), resuma cada um e depois resuma os resumos.** Com seções claras, corte nos títulos; em transcrições e e-mails, por parágrafos.',
            'Três padrões comuns: **Stuff** coloca o texto todo em um prompt; **Map-Reduce** resume os trechos separadamente e une os resultados; **Refine** cria um resumo e o atualiza trecho a trecho.',
            'Modelos locais costumam começar com janela pequena: o [Ollama usa por padrão](https://docs.ollama.com/context-length) 4k tokens abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB e 256k a partir de 48 GiB; aumente antes de resumir documentos longos.',
          ],
          columns: [
            'Método',
            'Coerência',
            'Melhor para',
            'Compensação',
          ],
          rows: [
            {
              'Método': 'Chunking temático (por seção)',
              'Coerência': 'Alta',
              'Melhor para': 'Contratos, relatórios anuais, artigos acadêmicos',
              'Compensação': 'Requer que o documento esteja bem estruturado',
            },
            {
              'Método': 'Chunking por parágrafos (500 tokens)',
              'Coerência': 'Média',
              'Melhor para': 'Texto não estruturado, threads de e-mail, transcrições',
              'Compensação': 'Pode dividir frases nos limites dos chunks',
            },
            {
              'Método': 'Chunking sobreposto (10–15% de sobreposição)',
              'Coerência': 'Alta',
              'Melhor para': 'Documentos onde o contexto cruza limites de seção',
              'Compensação': 'Mais custo de tokens; ligeira redundância',
            },
            {
              'Método': 'Por frases',
              'Coerência': 'Baixa',
              'Melhor para': 'Granularidade máxima',
              'Compensação': 'Fragmenta o contexto',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Aviso',
              text: 'Uma janela grande não garante que todos os trechos recebam a mesma atenção. Em documentos críticos, resuma as seções separadamente e depois combine os resumos.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'Como usar o resumo iterativo',
          content: [
            '**O resumo iterativo, um primeiro resumo seguido de um segundo prompt direcionado, ajuda a achar omissões que uma única passagem deixa.**',
            'A estrutura em duas etapas:',
          ],
          numberedItems: [
            '**Prompt inicial:** "Resuma os principais argumentos, dados e conclusões do documento. Sinalize o que não estiver claro."',
            '**Prompt de refinamento:** "Revise o resumo. Identifique afirmações que estão no documento mas faltam no resumo. Acrescente-as agora."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'Por que os modelos de IA continuam alucinando?',
          content: [
            '**Sim, modelos de IA alucinam ao resumir: podem mudar um número, acrescentar conhecimento externo ou omitir um ponto essencial, mesmo com a fonte no prompt.**',
            'Um modelo de linguagem gera os próximos tokens mais prováveis em vez de consultar fatos verificados, e pode misturar a fonte com o que aprendeu. É uma das [limitações da IA](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) que seu fluxo precisa prever.',
            'Um [artigo de Xu, Jain e Kankanhalli (2024)](https://arxiv.org/abs/2401.11817) argumenta que as alucinações de grandes modelos de linguagem não podem ser totalmente eliminadas.',
            'Falhas comuns:',
          ],
          items: [
            '**Alucinação de contexto misto**: fatos da fonte se misturam a fatos do treinamento',
            '**Informação omitida**: afirmações essenciais em partes pouco destacadas ficam de fora',
            '**Inconsistência factual**: um número ou data contradiz a fonte',
            '**Informação irrelevante**: entra contexto que não está na fonte',
          ],
          blockquote: 'Um [artigo de 2025 na Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) (Liu et al.) propõe um método de geração, ordenação e avaliação de perguntas e respostas (Q-S-E) que detecta e corrige alucinações de forma iterativa, testado com CNN/Daily Mail, PubMed e ArXiv. Com o PromptQuorum você envia um documento a vários modelos e compara: confira primeiro na fonte os trechos em que eles divergem.',
          callouts: [
            {
              type: 'note',
              label: 'Você sabia?',
              text: 'Dois modelos concordarem aumenta a confiança, mas não prova nada, pois ambos podem cometer o mesmo erro. Confira números importantes na fonte.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'Métricas de avaliação: ROUGE, BERTScore, HHEM',
          content: [
            '**Três métricas são comumente usadas para avaliar a qualidade do resumo: ROUGE, BERTScore e HHEM (Hughes Hallucination Evaluation Model).**',
            'ROUGE mede a sobreposição de n-gramas entre resumos gerados e de referência — útil para comparar a cobertura do conteúdo, mas cego à semântica e à exatidão factual. BERTScore usa similaridade cosseno entre embeddings BERT, capturando similaridade semântica em vez de correspondências exatas de palavras. HHEM (Vectara) é a métrica de fidelidade padrão do setor que mede se as afirmações no resumo são verdadeiras de acordo com o documento-fonte.',
            'Para workflows de documentos em produção, combine a pontuação de fidelidade HHEM com uma verificação de completude para um sinal de qualidade mais completo.',
          ],
          columns: [
            'Métrica',
            'O que mede',
            'Limitação',
          ],
          rows: [
            {
              'Métrica': 'ROUGE',
              'O que mede': 'Sobreposição de n-gramas',
              'Limitação': 'Ignora o significado',
            },
            {
              'Métrica': 'BLEU',
              'O que mede': 'Precisão de n-gramas',
              'Limitação': 'Feita para tradução',
            },
            {
              'Métrica': 'BERTScore',
              'O que mede': 'Similaridade semântica',
              'Limitação': 'Exige referência; custosa',
            },
            {
              'Métrica': 'Fidelidade (HHEM)',
              'O que mede': 'Consistência com a fonte',
              'Limitação': 'Não mede completude',
            },
            {
              'Métrica': 'G-Eval',
              'O que mede': 'Cobertura, relevância, fluência',
              'Limitação': 'Depende do modelo avaliador',
            },
          ],
        },
        globalContext: {
          id: 'global-context',
          title: 'Contexto global e regional',
          content: [
            'Pela LGPD, enviar dados pessoais a uma API em nuvem exige base legal, contrato claro com o operador e atenção às regras de transferência internacional; na UE, o RGPD pede em geral um contrato de tratamento (art. 28). Um modelo no seu próprio hardware, como um modelo aberto da [Mistral](https://mistral.ai), evita enviar documentos a um fornecedor de modelos; as demais obrigações continuam. Não é aconselhamento jurídico.',
            'As [medidas da China sobre rotulagem de conteúdo gerado por IA](https://www.chinalawtranslate.com/en/ai-labeling/), em vigor desde 1º de setembro de 2025, obrigam os serviços online abrangidos a rotular esse conteúdo, inclusive texto. Verifique se o seu serviço se enquadra antes de publicar lá.',
            'No Japão, o METI e o Ministério do Interior e das Comunicações publicam as AI Guidelines for Business. Quem quer manter os documentos na empresa pode rodar um modelo aberto como o Qwen3 8B com o Ollama.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erros comuns',
          mistakes: [
            {
              mistake: 'Usar resumo abstrativo para documentos jurídicos',
              problem: 'O resumo abstrativo introduz alucinações — não apenas erros gramaticais, mas paráfrases factuais que alteram o significado jurídico.',
              fix: 'Para documentos jurídicos, contratos e documentos regulatórios, use sempre resumo extrativo ou ferramentas como Gemini Notebook com citações-fonte.',
            },
            {
              mistake: 'Não especificar o formato de saída',
              problem: '"Resuma isso" produz comprimentos, estruturas e profundidades variáveis. O que você obtém raramente corresponde ao que você precisa.',
              fix: 'Sempre especifique seções exatas, limite de palavras e formato. Forneça um modelo de exemplo se o formato for crítico.',
            },
            {
              mistake: 'Ignorar os limites do context window',
              problem: 'Alimentar os modelos com documentos que excedem seu context window produz truncamento silencioso — o modelo processa apenas parte do documento e pode omitir seções críticas.',
              fix: 'Verifique o comprimento do documento antes de resumir. Use chunking para documentos que excedam o limite.',
            },
            {
              mistake: 'Não incluir instruções de fidelidade',
              problem: 'Sem uma instrução explícita de ancoragem na fonte, os modelos misturam conhecimento de treinamento com o conteúdo do documento, produzindo resumos que parecem corretos mas contêm fatos sem fonte.',
              fix: 'Sempre adicione: "Resuma apenas as informações do documento. Não inclua conhecimento externo."',
            },
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'Como extrair e resumir documentos com IA',
          numberedItems: [
            '**Escolha sua ferramenta de acordo com o tipo de fonte.** Use Gemini Notebook para PDFs e documentos, Elicit para artigos acadêmicos com campos estruturados (metodologia, tamanho da amostra, resultados), e Perplexity para resumo em tempo real da web.',
            '**Defina seu esquema de extração com antecedência.** Diga ao modelo exatamente quais colunas ou campos você precisa e o tipo de dado de cada um. Exemplo: Retorne como array JSON com chaves: autor (string), ano (inteiro), resultado (texto máx 200 chars), confiança (enum: high/medium/low).',
            '**Defina Temperature para 0,1–0,3.** Temperaturas mais baixas produzem saídas mais determinísticas e consistentes. Reserve temperaturas mais altas apenas para brainstorming de interpretações alternativas de material-fonte ambíguo.',
            '**Divida documentos grandes em múltiplas passagens.** Para PDFs de 100+ páginas, extraia seções de 25 páginas por vez, armazenando os resultados em um formato estruturado. Isso evita o estouro do context window e torna os erros mais fáceis de detectar e corrigir.',
            '**Verifique as extrações principais com a fonte.** Verifique aleatoriamente 10–20% dos dados extraídos com o documento original. Os modelos de IA podem alucinar ou ler mal dados estruturados, especialmente de tabelas com células mescladas ou formatação pouco clara.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'A IA alucina ao resumir documentos?',
              a: 'Sim. Mesmo com a fonte no prompt, um modelo pode mudar um número, acrescentar conhecimento externo ou omitir um ponto essencial. No ranking da Vectara de 30 de novembro de 2026, com mais de 7.700 documentos, a menor taxa listada é 1,8% e vários grandes modelos atuais ficam entre 6% e 11%. Confira o que importa na fonte.',
            },
            {
              q: 'Qual a diferença entre resumo extrativo e abstrativo?',
              a: 'O extrativo copia frases da fonte sem reescrever, então não acrescenta texto, embora a seleção possa perder contexto. O abstrativo escreve frases novas que condensam: é mais legível, mas pode distorcer. Use o extrativo em textos jurídicos e de conformidade e o abstrativo em resumos executivos e sínteses de pesquisa.',
            },
            {
              q: 'Qual modelo de IA alucina menos ao resumir documentos?',
              a: 'No ranking da Vectara de 30 de novembro de 2026 a menor taxa listada é a do finix_s1_32b (Ant Group), 1,8%, seguido do GPT-5.4 nano (3,1%) e do Gemini 2.5 Flash-Lite (3,3%). Entre os grandes modelos atuais, GPT-6 Sol está em 6,5%, Claude Opus 5.5 em 9,9% e Gemini 3.1 Pro Preview em 10,4%. Nos seus documentos a ordem pode mudar.',
            },
            {
              q: 'Quanto texto as ferramentas de resumo processam de uma vez?',
              a: 'Por API, o GPT-6.2 Sol aceita 1,05M de tokens, e o Claude Sonnet 5.5 e o Gemini 3.1 Pro cerca de 1M. Segundo a Anthropic, 1M de tokens são cerca de 555.000 palavras no tokenizador atual. O Gemini Notebook (antes NotebookLM) aceita até 500.000 palavras por fonte e 50 fontes sem plano de IA. Apps de chat e instalações locais podem permitir bem menos.',
            },
            {
              q: 'Gemini Notebook (antes NotebookLM) ou Claude: qual é melhor para resumir documentos?',
              a: 'Atendem necessidades diferentes. O Gemini Notebook trabalha com as fontes enviadas e liga as afirmações a elas, bom para conferir o que os documentos dizem. O Claude é um modelo geral, mais flexível para sintetizar e argumentar, mas pode misturar conhecimento de treinamento. O primeiro para rastreabilidade, o segundo para análise.',
            },
            {
              q: 'Como reduzir alucinações em resumos?',
              a: '(1) Instrua: "Resuma apenas o documento abaixo; não acrescente conhecimento externo". (2) Mantenha a temperature baixa quando o modelo permitir. (3) Peça o trecho de origem de cada afirmação e confira. (4) Compare com um segundo modelo para achar o que revisar. O risco diminui, mas não some.',
            },
            {
              q: 'O que é chunking e quando usar?',
              a: 'O chunking divide um documento em trechos, resume cada um e combina os resumos. Use quando o documento excede a janela de contexto, que localmente pode ser muito menor que os cerca de 1M de tokens dos grandes modelos em nuvem, ou quando uma única passagem omite conteúdo. Corte nos títulos quando houver.',
            },
            {
              q: 'O que são ROUGE e BERTScore e qual métrica usar?',
              a: 'O ROUGE mede a sobreposição de sequências de palavras com um resumo de referência e ignora significado e exatidão. O BERTScore compara embeddings e capta sentidos parecidos. Nenhum prova que um resumo é verdadeiro. Acrescente um teste de fidelidade como o HHEM, que verifica se a fonte sustenta as afirmações, e uma checagem de completude.',
            },
            {
              q: 'A IA resume documentos em outros idiomas?',
              a: 'Sim, os grandes modelos atuais e muitos modelos abertos lidam com português e outros idiomas, mas a qualidade varia por idioma e modelo. Teste com os seus documentos e peça que alguém confira nomes, números e negações.',
            },
            {
              q: 'Posso enviar documentos confidenciais ou pessoais a uma IA?',
              a: 'Verifique antes a base legal e os termos de dados do fornecedor. Com a LGPD ou o RGPD, uma API em nuvem exige base legal, contrato adequado e regras para transferência internacional. Um modelo local não envia os documentos a um fornecedor de modelos, mas as demais obrigações continuam. Não é aconselhamento jurídico.',
            },
            {
              q: 'Que ferramenta de resumo uma empresa deve escolher?',
              a: 'Comece pelos documentos. Para respostas rastreáveis sobre fontes fixas, teste o Gemini Notebook; para artigos acadêmicos, o Elicit; para fluxos automáticos, uma API de modelo com saída estruturada; para dados que não podem sair, um modelo local. Teste cada opção com uma amostra cujas respostas você conhece.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes e leituras adicionais',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — dados do ranking (30 de novembro de 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — método iterativo para detectar e corrigir alucinações (Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — por que as alucinações não podem ser totalmente eliminadas (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — como a posição em entradas longas influencia',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — estrutura para avaliar resumos de LLM',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — limites de fontes por plano',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — modelos e preços atuais',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — tamanho de contexto padrão conforme a VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — regras chinesas de rotulagem de conteúdo de IA',
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-fr.webp',
      title: 'Extraire et résumer avec l\'IA',
      seoTitle: 'Résumé de Documents par IA : Extractif vs Abstrait',
      intro: 'L\'IA résume de deux manières : extractive (elle reprend des phrases de la source) ou abstractive (elle reformule). Le bon choix dépend du document, et tout résumé abstractif doit être vérifié sur la source.',
      leadAnswerBlock: '**Choisissez le résumé extractif quand la formulation ne doit pas changer, l\'abstractif pour une synthèse lisible. L\'IA hallucine aussi en résumant : vérifiez les points clés sur la source.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: 'Résumé extractif ou abstractif par IA : lequel choisir pour vos documents juridiques, financiers et de recherche, taux d\'hallucination et prompts.',
      ogTitle: 'Résumé extractif ou abstractif : lequel choisir ?',
      ogDescription: 'Documents juridiques → extractif. Synthèses dirigeantes → abstractif. Mauvais choix = faits inventés.',
      twitterTitle: 'Résumé par IA : extractif vs abstractif (guide 2026)',
      twitterDescription: 'Extractif ou abstractif : taux d\'hallucination du classement Vectara, comparaison des modèles, modèles de prompts et méthodes de découpage.',
      readTime: '8 min de lecture',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Résumé de documents par IA',
      audience: 'Chercheurs, analystes et développeurs traitant de grandes collections de documents avec l\'IA',
      quickFacts: [
        'Classement Vectara (30 novembre 2026) : le taux d\'hallucination listé le plus bas est de 1,8 % (finix_s1_32b) sur plus de 7 700 documents',
        'Même classement : GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
        'Fenêtres de contexte : GPT-6.2 Sol, Claude Sonnet 5.5 et Gemini 3.1 Pro acceptent environ 1 M de tokens via API',
        'Gemini Notebook (ex-NotebookLM) : jusqu\'à 500 000 mots par source, 50 sources sans abonnement IA',
        'Le résumé extractif n\'ajoute aucun texte, mais peut omettre un contexte important',
        'Le résumé abstractif se lit mieux, mais peut affirmer ce que la source ne dit pas',
      ],
      toc: [
        {
          label: 'Points clés',
          anchor: '#key-takeaways',
        },
        {
          label: 'Quels sont les deux types de résumé par IA et quand utiliser chacun ?',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'Quel modèle IA a le taux d\'hallucination le plus bas pour la résumé ?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Comment Gemini Notebook, Claude, GPT-6.2 Sol et Gemini se comparent-ils ?',
          anchor: '#tool-comparison',
        },
        {
          label: 'Comparaison des modèles : fidélité, contexte et prix (2026)',
          anchor: '#model-comparison',
        },
        {
          label: 'Comment rédiger des prompts d\'extraction et de résumé ?',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: 'Quels sont les 5 composants d\'un prompt d\'extraction efficace ?',
          anchor: '#five-component-prompt',
        },
        {
          label: 'À quoi ressemble un prompt de résumé bien structuré ?',
          anchor: '#good-prompt-example',
        },
        {
          label: 'Comment gérer les documents dépassant la fenêtre de contexte ?',
          anchor: '#chunking-long-documents',
        },
        {
          label: 'Comment la résumé itérative réduit-elle les omissions ?',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'Pourquoi les modèles IA hallucinisent-ils encore dans les résumés et à quelle fréquence ?',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'Quelle métrique mesure la qualité du résumé par IA : ROUGE, BERTScore ou HHEM ?',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'Comment le RGPD, le droit chinois et les directives METI affectent-ils la résumé par IA ?',
          anchor: '#global-context',
        },
        {
          label: 'Quelles sont les erreurs les plus courantes en résumé par IA ?',
          anchor: '#common-mistakes',
        },
        {
          label: 'Comment extraire et résumer avec l\'IA',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'Questions fréquemment posées',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Points clés',
          isTldr: true,
          items: [
            'Résumé extractif pour les documents juridiques, de conformité et à formulation exacte ; abstractif par LLM pour les synthèses de recherche et notes de direction',
            'L\'IA hallucine en résumant : au classement Vectara (30 novembre 2026), le taux listé le plus bas est de 1,8 %, Claude Opus 5.5 est à 9,9 %',
            'Gemini Notebook (ex-NotebookLM) répond à partir de vos sources avec des citations cliquables, ce qui accélère la vérification',
            'Un article de recherche de 2024 soutient que les hallucinations des grands modèles de langage ne peuvent pas être totalement éliminées : gardez une étape de vérification',
            'Quand un document dépasse la fenêtre de contexte, le découper par section ou thème donne en général la synthèse la plus cohérente',
            'GPT-6.2 Sol, Claude Sonnet 5.5 et Gemini 3.1 Pro acceptent environ 1 M de tokens via API ; beaucoup d\'installations locales démarrent bien plus bas',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'Quels sont les deux types de résumé par IA et quand utiliser chacun ?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'Le résumé extractif sélectionne des phrases telles quelles dans la source et n\'ajoute aucune affirmation nouvelle, même si la sélection peut perdre du contexte ; le résumé abstractif reformule le contenu avec de nouveaux mots, plus agréable à lire mais susceptible de le déformer.',
            },
            {
              type: 'in-plain-terms',
              text: 'L\'extractif revient à surligner un document : rien de nouveau ne peut apparaître. L\'abstractif revient à demander à quelqu\'un de le raconter avec ses mots : bien plus lisible, et c\'est précisément là qu\'un détail peut changer sans bruit.',
            },
          ],
          content: [
            '**Le résumé extractif copie les phrases directement de la source ; le résumé abstrait génère de nouvelles phrases qui paraphrasent et condensent — les deux approches échangent la précision factuelle contre la lisibilité et la compression.**',
            'Le résumé extractif — utilisé par des outils comme Scholarcy — classe les phrases par fréquence de mots-clés, position et densité d\'information, puis reproduit les phrases les mieux classées sans modification. Puisqu\'aucun nouveau texte n\'est généré, aucune affirmation nouvelle n\'apparaît : la sortie est un sous-ensemble de la source, mais une mauvaise sélection peut tout de même induire en erreur. Le résumé abstrait — utilisé par GPT (OpenAI), Claude (Anthropic) et Gemini (Google DeepMind) — génère du texte nouveau qui synthétise et paraphrase, produisant une sortie plus lisible au prix d\'un risque d\'hallucination plus élevé.',
          ],
          columns: [
            'Méthode',
            'Risque hallucination',
            'Lisibilité',
            'Approprié pour',
          ],
          rows: [
            {
              'Méthode': 'Extractif',
              'Risque hallucination': 'Quasi nul (copie source)',
              'Lisibilité': 'Inférieur — peut être décousu',
              'Approprié pour': 'Documents juridiques, conformité, exigences de formulation exacte',
            },
            {
              'Méthode': 'Abstrait (LLM)',
              'Risque hallucination': 'Peut déformer ; variable selon modèle et tâche',
              'Lisibilité': 'Élevée — prose naturelle',
              'Approprié pour': 'Synthèse de recherche, résumés exécutifs, rapports',
            },
            {
              'Méthode': 'Hybride (extractif → abstrait)',
              'Risque hallucination': 'Faible',
              'Lisibilité': 'Élevée',
              'Approprié pour': 'Rapports financiers, littérature académique, documentation technique',
            },
          ],
          blockquote: 'En une phrase : extractif quand aucun mot ne doit changer ; abstractif quand le résultat doit être lisible et utilisable sans gros travail de reprise.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'Quel modèle IA a le taux d\'hallucination le plus bas pour la résumé ?',
          content: [
            '**Pour des réponses sourcées sur vos propres documents, Gemini Notebook est conçu pour cela ; les modèles généralistes comme Claude, GPT et Gemini sont plus souples pour synthétiser et reformuler.**',
            'Le [classement des hallucinations de Vectara](https://github.com/vectara/hallucination-leaderboard) demande à chaque modèle de résumer des documents à partir de leurs seuls faits, puis note le résultat avec son modèle d\'évaluation HHEM. Son tableau du 30 novembre 2026 couvre plus de 7 700 documents.',
            'Ces taux valent pour ce jeu de test, pas pour vos documents. Les versions antérieures utilisaient un autre jeu de données : les anciens chiffres sous 1 % ne sont pas comparables.',
          ],
          items: [
            '**Taux listé le plus bas :** finix_s1_32b (Ant Group) à 1,8 %, puis GPT-5.4 nano à 3,1 % et Gemini 2.5 Flash-Lite à 3,3 %',
            '**Grands modèles actuels :** GPT-6 Sol 6,5 %, Claude Opus 5.5 9,9 %, Gemini 3.1 Pro Preview 10,4 %',
            '**Absents au 30 novembre 2026 :** GPT-6.2 Sol et Claude Sonnet 5.5 ; ne leur appliquez pas le taux d\'un autre modèle',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Comment Gemini Notebook, Claude, GPT-6.2 Sol et Gemini se comparent-ils ?',
          columns: [
            'Outil',
            'Limite de contexte',
            'Qualité des citations',
            'Meilleur cas d\'usage',
          ],
          rows: [
            {
              Outil: '[Gemini Notebook (Google)](https://notebook.google.com)',
              'Limite de contexte': '500 000 mots par source ; 50 sources sans abo',
              'Qualité des citations': 'Citations cliquables vers vos sources',
              'Meilleur cas d\'usage': 'Revue et questions sur des sources',
            },
            {
              Outil: '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'Limite de contexte': '1 M de tokens via API',
              'Qualité des citations': 'Demandez des citations et vérifiez',
              'Meilleur cas d\'usage': 'Synthèse entre sources, raisonnement',
            },
            {
              Outil: '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'Limite de contexte': '1,05 M de tokens via API',
              'Qualité des citations': 'Demandez des citations et vérifiez',
              'Meilleur cas d\'usage': 'Documents courants, résumés rapides',
            },
            {
              Outil: '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'Limite de contexte': '1 M de tokens via API',
              'Qualité des citations': 'Demandez des citations et vérifiez',
              'Meilleur cas d\'usage': 'Analyse de grands corpus',
            },
            {
              Outil: '[Elicit](https://elicit.com)',
              'Limite de contexte': 'Plus de 138 M d\'articles scientifiques',
              'Qualité des citations': 'Extraction académique structurée',
              'Meilleur cas d\'usage': 'Revues de littérature systématiques',
            },
          ],
          content: [
            '**Testé chez PromptQuorum — 25 prompts de résumé de documents distribués sur trois modèles :** Claude Sonnet 5 a produit les résumés analytiquement les plus complets dans 20 des 25 cas (identifiant implications et connexions entre documents). GPT-5.6 a produit les résumés les plus concis et immédiatement utilisables dans 18 des 25 cas. Gemini 3.1 Pro était le seul modèle pouvant traiter les 25 documents complets sans troncature de contexte, car plusieurs dépassaient 80 000 jetons.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Comparaison des modèles : fidélité, contexte et prix (2026)',
          columns: [
            'Critère',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              'Critère': 'Fenêtre de contexte',
              'GPT-6.2 Sol': '1,05 M tokens',
              'Claude Sonnet 5.5': '1 M tokens',
              'Gemini 3.1 Pro': '1 M tokens',
              'Gemini Notebook': '500 000 mots par source',
            },
            {
              'Critère': 'Taux d\'hallucination (Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol : 6,5 %',
              'Claude Sonnet 5.5': 'Opus 5.5 : 9,9 %',
              'Gemini 3.1 Pro': '3.1 Pro Preview : 10,4 %',
              'Gemini Notebook': 'Non listé',
            },
            {
              'Critère': 'Utilisation',
              'GPT-6.2 Sol': 'Résumés courants et concis',
              'Claude Sonnet 5.5': 'Synthèse entre documents',
              'Gemini 3.1 Pro': 'Grands ensembles',
              'Gemini Notebook': 'Questions sur vos sources',
            },
            {
              'Critère': 'Citations',
              'GPT-6.2 Sol': 'Demander des citations',
              'Claude Sonnet 5.5': 'Demander des citations',
              'Gemini 3.1 Pro': 'Demander des citations',
              'Gemini Notebook': 'Intégrées, cliquables',
            },
            {
              'Critère': 'Sortie structurée',
              'GPT-6.2 Sol': 'Sortie avec schéma JSON',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'Schéma de réponse',
              'Gemini Notebook': 'Limitée',
            },
            {
              'Critère': 'Prix par 1 M de tokens en entrée',
              'GPT-6.2 Sol': '2 $ US (jusqu\'à 272K)',
              'Claude Sonnet 5.5': '2 $ US',
              'Gemini 3.1 Pro': '2 $ US (jusqu\'à 200K ; puis 4 $)',
              'Gemini Notebook': 'Gratuit sans abo IA',
            },
            {
              'Critère': 'Point de vigilance',
              'GPT-6.2 Sol': 'Longues entrées plus chères',
              'Claude Sonnet 5.5': 'Savoir externe possible',
              'Gemini 3.1 Pro': 'Modèle en preview',
              'Gemini Notebook': 'Travaille sur les imports',
            },
          ],
          content: [
            'Prix catalogue des API en dollars américains, 13 décembre 2026 : [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). Chaque taux d\'hallucination concerne le modèle nommé dans la cellule, même s\'il diffère de celui de la colonne.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: 'Comment rédiger des prompts d\'extraction et de résumé ?',
          content: [
            '**Un prompt de résumé structuré — celui qui spécifie le type de document, le format de sortie, la limite de longueur et l\'instruction explicite de signaler les affirmations non vérifiables — produit des résultats directement utilisables ; un prompt non structuré produit un paragraphe générique qui manque les informations critiques.**',
            'L\'erreur [d\'ingénierie des prompts](/fr/prompt-engineering/what-is-prompt-engineering) la plus courante en résumé est de traiter « résumez ceci » comme une instruction complète. Chaque hypothèse du modèle sur la longueur, le format, la perspective et le niveau de détail est un décalage potentiel avec ce que vous avez réellement besoin. La [structure en 5 blocs](/fr/prompt-engineering/5-building-blocks-every-prompt-needs) — Rôle, Tâche, Entrée, Contraintes, Format de sortie — s\'applique directement aux tâches d\'extraction.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: 'Quels sont les 5 composants d\'un prompt d\'extraction efficace ?',
          content: '**Mauvais prompt — non structuré, produit une sortie générique inutilisable :**',
          items: [
            '**Rôle** — « Vous êtes un analyste spécialisé en [domaine]. »',
            '**Instruction source** — « Résumez uniquement les informations du document ci-dessous. N\'ajoutez pas de connaissances externes. »',
            '**Format de sortie** — « Rendez un résumé structuré avec ces sections : [Découvertes clés], [Méthodologie], [Limites], [Actions recommandées]. »',
            '**Limite de longueur** — « Maximum 300 mots au total. »',
            '**Instruction d\'incertitude** — « Si une affirmation dans le document est ambiguë ou contredite par un autre passage, signalez-la avec [À VÉRIFIER]. »',
          ],
          blockquote: 'Résumez ce rapport.',
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'À quoi ressemble un prompt de résumé bien structuré ?',
          blockquote: 'Vous êtes un analyste financier. Résumez le rapport de résultats Q3 ci-joint en utilisant uniquement les informations du document — n\'ajoutez pas de contexte externe. Structurez la sortie comme suit : [Chiffre d\'affaires & Marges], [Performance par segment], [Changements de prévision], [Risques clés]. Maximum 250 mots. Signalez tout chiffre qui contredit une affirmation antérieure dans le même document avec [DISCORDANCE].',
          content: [
            'Le prompt structuré produit un document directement utilisable dans une présentation. Le prompt ouvert produit un paragraphe narratif qui omet les données de segment et cache les changements de prévision.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'Comment gérer les documents dépassant la fenêtre de contexte ?',
          content: [
            'Avec des fenêtres d\'environ 1 M de tokens, beaucoup de documents tiennent sans découpage. Le chunking reste utile pour des ensembles plus grands, des modèles locaux à fenêtre réduite et de longs documents dont les modèles peuvent [perdre le milieu](https://arxiv.org/abs/2307.03172).',
            '**Si un document dépasse la fenêtre de contexte, découpez-le en segments (par exemple 500 à 2 000 tokens), résumez chacun puis résumez les résumés.** Avec des sections claires, coupez aux titres ; pour les transcriptions et e-mails, par paragraphes.',
            'Trois schémas courants : **Stuff** met tout le texte dans un prompt ; **Map-Reduce** résume les segments séparément puis fusionne ; **Refine** crée un résumé et le met à jour segment après segment.',
            'Les modèles locaux démarrent souvent avec une petite fenêtre : [Ollama utilise par défaut](https://docs.ollama.com/context-length) 4k tokens sous 24 Gio de VRAM, 32k de 24 à 48 Gio et 256k à partir de 48 Gio ; augmentez-la avant de résumer de longs documents.',
          ],
          columns: [
            'Méthode',
            'Cohérence',
            'Approprié pour',
            'Compromis',
          ],
          rows: [
            {
              'Méthode': 'Thématique (par section)',
              'Cohérence': 'Maximale',
              'Approprié pour': 'Rapports, contrats, articles académiques',
              Compromis: 'Requiert des en-têtes clairs dans la source',
            },
            {
              'Méthode': 'Basé sur les paragraphes',
              'Cohérence': 'Élevée',
              'Approprié pour': 'La plupart des types de documents',
              Compromis: 'Peut séparer les idées étroitement liées',
            },
            {
              'Méthode': 'Limite de jetons fixe',
              'Cohérence': 'Moyenne',
              'Approprié pour': 'Texte non structuré',
              Compromis: 'Sépare les arguments à des points arbitraires',
            },
            {
              'Méthode': 'Basé sur les phrases',
              'Cohérence': 'Faible',
              'Approprié pour': 'Granularité maximale',
              Compromis: 'Coût de calcul le plus élevé ; fragmente le contexte',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Attention',
              text: 'Une grande fenêtre ne garantit pas que chaque passage reçoive la même attention. Pour les documents critiques, résumez les sections séparément puis combinez.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: 'Comment la résumé itérative réduit-elle les omissions ?',
          content: [
            '**Le résumé itératif — générer un résumé initial, puis l\'affiner avec un deuxième prompt ciblé — aide à repérer les omissions qu\'un seul passage laisse.**',
            'Le résumé itératif génère un résumé initial, puis applique un deuxième prompt pour attraper les affirmations manquantes. La structure en deux étapes :',
          ],
          numberedItems: [
            '**Prompt initial :** « Résumez les arguments clés, les points de données et les conclusions du document. Signalez tout ce dont vous n\'êtes pas certain. »',
            '**Prompt d\'affinage :** « Examinze votre résumé. Identifiez toute affirmation énoncée dans le document mais absente de votre résumé. Ajoutez maintenant ces affirmations. »',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'Pourquoi les modèles IA hallucinisent-ils encore dans les résumés et à quelle fréquence ?',
          content: [
            '**Oui, les modèles d\'IA hallucinent en résumant : ils peuvent modifier un chiffre, ajouter un savoir externe ou omettre un point clé, même avec la source dans le prompt.**',
            'Un modèle de langage génère les tokens les plus probables au lieu de consulter des faits vérifiés, et peut mêler la source à ses connaissances. C\'est l\'une des [limites de l\'IA](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) à prévoir dans votre processus.',
            'Un [article de Xu, Jain et Kankanhalli (2024)](https://arxiv.org/abs/2401.11817) soutient que les hallucinations des grands modèles de langage ne peuvent pas être totalement éliminées.',
            'Défaillances courantes :',
          ],
          items: [
            '**Hallucination de contexte mixte** — le modèle combine les faits de la source avec les faits des données d\'entraînement, produisant une phrase partiellement correcte et partiellement inventée',
            '**Information manquante** — le modèle omet les affirmations clés de la source qui se trouvaient en positions moins proéminentes',
            '**Incohérence factuelle** — le modèle contredit un chiffre ou une date spécifique du document source',
            '**Information non pertinente** — le modèle ajoute du contexte des données d\'entraînement non présentes dans la source',
          ],
          blockquote: 'Un [article de 2025 dans Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) (Liu et al.) propose une méthode de génération, tri et évaluation de questions-réponses (Q-S-E) qui détecte et corrige les hallucinations de façon itérative, testée sur CNN/Daily Mail, PubMed et ArXiv. Avec PromptQuorum, envoyez un document à plusieurs modèles et comparez : vérifiez d\'abord sur la source les passages où ils divergent.',
          callouts: [
            {
              type: 'note',
              label: 'Le saviez-vous ?',
              text: 'L\'accord de deux modèles renforce la confiance sans rien prouver, car les deux peuvent faire la même erreur. Vérifiez les chiffres importants sur la source.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'Quelle métrique mesure la qualité du résumé par IA : ROUGE, BERTScore ou HHEM ?',
          content: [
            '**ROUGE, BERTScore et les métriques de fidélité mesurent des dimensions différentes et non chevauchantes de la qualité du résumé — aucune métrique unique ne suffit à déterminer si un résumé par IA est digne de confiance.**',
            'ROUGE mesure le chevauchement de n-grammes entre un résumé généré et une résumé de référence — utile pour les benchmarks mais aveugle au sens sémantique et à la précision factuelle. BERTScore utilise la similarité cosinus entre les embeddings BERT du résumé généré et de référence, capturant la similarité sémantique plutôt que les correspondances de mots exactes. Les métriques de fidélité (HHEM, FaithJudge) mesurent si le résumé ne contient que les affirmations soutenues par le document source — la métrique la plus pertinente pour les cas d\'usage de résumé de production.',
          ],
          columns: [
            'Métrique',
            'Ce qu\'elle mesure',
            'Limitation',
          ],
          rows: [
            {
              'Métrique': 'ROUGE',
              'Ce qu\'elle mesure': 'Chevauchement de n-grammes avec référence',
              Limitation: 'Aveugle au sens sémantique ; récompense la similarité lexicale',
            },
            {
              'Métrique': 'BLEU',
              'Ce qu\'elle mesure': 'Précision du chevauchement de n-grammes',
              Limitation: 'Conçu pour la traduction ; pauvre fit pour la résumé',
            },
            {
              'Métrique': 'BERTScore',
              'Ce qu\'elle mesure': 'Similarité sémantique via les embeddings',
              Limitation: 'Nécessite un résumé de référence ; coûteux en calcul',
            },
            {
              'Métrique': 'Fidélité (HHEM)',
              'Ce qu\'elle mesure': 'Cohérence factuelle avec la source',
              Limitation: 'Ne mesure pas la complétude ou l\'utilité',
            },
            {
              'Métrique': 'G-Eval',
              'Ce qu\'elle mesure': 'Multi-dimensionnel : couverture, pertinence, fluidité',
              Limitation: 'Dépend du modèle évaluateur',
            },
          ],
          blockquote: 'Pour les pipelines de documents de production, combiner le scoring HHEM de fidélité avec une vérification de complétude (le résumé mentionne-t-il tous les affirmations clés de la source ?) donne un signal de qualité plus complet que chacune séparément.',
        },
        globalContext: {
          id: 'global-context',
          title: 'Comment le RGPD, le droit chinois et les directives METI affectent-ils la résumé par IA ?',
          content: [
            'Au titre du RGPD, envoyer des données personnelles à une API cloud exige en général un contrat de sous-traitance (art. 28), et les transferts hors EEE une base juridique (chapitre V). Un modèle sur votre propre matériel, par exemple un modèle ouvert de [Mistral](https://mistral.ai), évite l\'envoi à un fournisseur de modèles ; les autres obligations du RGPD demeurent. Ceci n\'est pas un conseil juridique.',
            'Les [mesures chinoises d\'étiquetage des contenus générés par IA](https://www.chinalawtranslate.com/en/ai-labeling/), en vigueur depuis le 1er septembre 2025, obligent les services en ligne concernés à étiqueter ces contenus, texte compris. Vérifiez si votre service est visé avant d\'y publier.',
            'Au Japon, le METI et le ministère des Affaires intérieures et des Communications publient les AI Guidelines for Business. Pour garder les documents en interne, on peut faire tourner un modèle ouvert comme Qwen3 8B avec Ollama.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Quelles sont les erreurs les plus courantes en résumé par IA ?',
          items: [
            'Utiliser des prompts ouverts (« résumez ceci ») sans contraintes de format — produit des paragraphes génériques qui oublient les points de données clés',
            'Faire confiance aux résumés sans vérification par sondage — les modèles IA peuvent mal restituer tableaux, chiffres et dates ; toujours vérifier 10–20 % des chiffres extraits dans l\'original',
            'Régler une température inutilement élevée pour l\'extraction : une valeur basse donne des sorties plus régulières, sans empêcher les hallucinations',
            'Ne pas spécifier le type de document dans le prompt — sans contexte, le modèle applique les mauvaises heuristiques de résumé (par exemple traiter un contrat juridique comme un article d\'actualité, omettant le langage critique des clauses)',
            'Traiter un long document en une passe sans vérification : au-delà de la fenêtre de contexte, du contenu peut manquer ; contrôlez la longueur et découpez si besoin',
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'Comment extraire et résumer avec l\'IA',
          numberedItems: [
            '**Choisir l\'outil selon le type de source et la structure d\'extraction.** Utiliser Gemini Notebook pour vos propres fichiers PDF ou documents, Elicit pour les articles académiques avec des champs structurés (méthodologie, taille d\'échantillon, résultats) et Perplexity pour la résumé web en temps réel. Pour l\'extraction texte-vers-tableau, un système spécialisé (par exemple Elicit) peut mieux convenir qu\'un modèle de chat généraliste.',
            '**Définir le schéma d\'extraction à l\'avance (JSON, tableau, liste à puces).** Indiquer au modèle exactement quelles colonnes ou champs vous avez besoin et le type de données pour chacun. Exemple : « Renvoyer un tableau JSON avec les clés : author (texte), year (nombre), finding (texte max 200 caractères), confidence (enum : high/medium/low). »',
            '**Définir la température (T) à 0.1–0.3 pour l\'extraction et la résumé.** Les températures plus basses produisent des résultats plus déterministes et cohérents. Réserver les températures plus élevées uniquement pour le brainstorming d\'interprétations alternatives du matériel source ambigu.',
            '**Pour les grands documents, extraire en plusieurs passages avec points de contrôle intermédiaires.** Si vous avez des fichiers PDF de 100+ pages, extraire les sections 1–25, puis 26–50, etc., en stockant les résultats dans un format structuré. Cela prévient le débordement de fenêtre de contexte et facilite la détection et la correction des erreurs.',
            '**Vérifier les extractions clés avec le document source.** Vérifier toujours 10–20 % des données extraites par rapport à l\'original. Les modèles IA peuvent halluciner ou mal lire les données structurées, particulièrement des tableaux avec des cellules fusionnées ou une mise en forme peu claire.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquemment posées',
          faqs: [
            {
              q: 'L\'IA hallucine-t-elle quand elle résume des documents ?',
              a: 'Oui. Même avec la source dans le prompt, un modèle peut modifier un chiffre, ajouter un savoir externe ou omettre un point clé. Au classement Vectara du 30 novembre 2026, sur plus de 7 700 documents, le taux listé le plus bas est de 1,8 % et plusieurs grands modèles actuels se situent entre 6 % et 11 %. Vérifiez l\'essentiel sur la source.',
            },
            {
              q: 'Quelle différence entre résumé extractif et abstractif ?',
              a: 'L\'extractif reprend des phrases de la source sans les reformuler : aucun texte nouveau, mais la sélection peut perdre du contexte. L\'abstractif écrit des phrases nouvelles qui condensent : plus lisible, mais il peut déformer. Extractif pour les formulations juridiques et de conformité, abstractif pour les synthèses de direction et de recherche.',
            },
            {
              q: 'Quel modèle d\'IA hallucine le moins en résumant des documents ?',
              a: 'Au classement Vectara du 30 novembre 2026, le taux listé le plus bas est celui de finix_s1_32b (Ant Group), 1,8 %, suivi de GPT-5.4 nano (3,1 %) et Gemini 2.5 Flash-Lite (3,3 %). Parmi les grands modèles actuels, GPT-6 Sol est à 6,5 %, Claude Opus 5.5 à 9,9 % et Gemini 3.1 Pro Preview à 10,4 %. L\'ordre peut changer sur vos documents.',
            },
            {
              q: 'Quelle quantité de texte les outils de résumé traitent-ils à la fois ?',
              a: 'Via API, GPT-6.2 Sol accepte 1,05 M de tokens, Claude Sonnet 5.5 et Gemini 3.1 Pro environ 1 M. Selon Anthropic, 1 M de tokens représente environ 555 000 mots avec son tokenizer actuel. Gemini Notebook (ex-NotebookLM) accepte jusqu\'à 500 000 mots par source et 50 sources sans abonnement IA. Les applications de chat et le local peuvent offrir bien moins.',
            },
            {
              q: 'Gemini Notebook (ex-NotebookLM) ou Claude pour résumer des documents ?',
              a: 'Les besoins diffèrent. Gemini Notebook travaille sur les sources que vous importez et y rattache les affirmations, utile pour vérifier ce que disent les documents. Claude est un modèle généraliste, plus souple pour la synthèse et l\'argumentation, mais il peut mêler ses connaissances. Le premier pour la traçabilité, le second pour l\'analyse.',
            },
            {
              q: 'Comment réduire les hallucinations dans les résumés ?',
              a: '(1) Demandez : « Résume uniquement le document ci-dessous, sans ajouter de connaissances externes. » (2) Gardez une température basse quand le modèle le permet. (3) Exigez le passage source de chaque affirmation et vérifiez-le. (4) Comparez avec un second modèle pour cibler les vérifications. Le risque baisse sans disparaître.',
            },
            {
              q: 'Qu\'est-ce que le chunking et quand l\'utiliser ?',
              a: 'Le chunking découpe un document en segments, résume chacun puis combine. Utilisez-le quand le document dépasse la fenêtre de contexte, qui en local peut être bien plus petite que les quelque 1 M de tokens des grands modèles cloud, ou quand une seule passe omet du contenu. Coupez aux titres si possible.',
            },
            {
              q: 'Que sont ROUGE et BERTScore, et quelle métrique utiliser ?',
              a: 'ROUGE mesure le recouvrement de suites de mots avec un résumé de référence et ignore le sens et l\'exactitude. BERTScore compare des embeddings et capte les sens proches. Aucune ne prouve qu\'un résumé est vrai. Ajoutez un test de fidélité comme HHEM, qui vérifie que la source soutient les affirmations, et un contrôle d\'exhaustivité.',
            },
            {
              q: 'L\'IA peut-elle résumer des documents dans d\'autres langues ?',
              a: 'Oui, les grands modèles actuels et de nombreux modèles ouverts gèrent le français et d\'autres langues, mais la qualité varie selon la langue et le modèle. Testez sur vos documents et faites relire les noms, chiffres et négations.',
            },
            {
              q: 'Dois-je respecter le RGPD avec les outils de résumé par IA ?',
              a: 'Oui dès que des données personnelles sont traitées. Une API cloud exige en général un contrat de sous-traitance (art. 28) et une base pour les transferts hors EEE. Un modèle local n\'envoie pas les documents à un fournisseur de modèles, mais les autres obligations demeurent. Ceci n\'est pas un conseil juridique.',
            },
            {
              q: 'Quel outil de résumé choisir en entreprise ?',
              a: 'Partez des documents. Pour des réponses traçables sur des sources fixes, essayez Gemini Notebook ; pour les articles scientifiques, Elicit ; pour des flux automatisés, une API de modèle à sortie structurée ; pour des données à garder en interne, un modèle local. Testez chacun sur un échantillon dont vous connaissez les réponses.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources et lecture complémentaire',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — données du classement (30 novembre 2026)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — méthode itérative de détection et correction des hallucinations (Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — pourquoi les hallucinations ne peuvent pas être totalement éliminées (2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — effet de la position dans les longues entrées',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — cadre d\'évaluation des résumés de LLM',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — limites de sources par abonnement',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — modèles et prix actuels',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — longueur de contexte par défaut selon la VRAM',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — règles chinoises d\'étiquetage des contenus IA',
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      theme: 'テクニック',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-ja.webp',
      title: 'AIで抽出と要約を実現',
      seoTitle: 'AI文書要約：抽出型と生成型の使い分け',
      intro: 'AIの要約には、原文の文を抜き出す抽出型と、書き直す生成型の2種類があります。どちらが適切かは文書によって異なり、生成型の要約は必ず原文と照合する必要があります。',
      leadAnswerBlock: '**表現を変えられない文書には抽出型、読みやすい統合要約には抽象型（生成型）を使います。AIは要約でもハルシネーションを起こすため、重要な点は原文で確認してください。**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: '抽出型と生成型のAI要約の違いと使い分けを解説。法務・財務・研究文書に合う方法、主要モデルのハルシネーション率、すぐ使えるプロンプト例を紹介します。',
      ogTitle: '抽出型か生成型（抽象型）か：どちらの要約を使うべきか',
      ogDescription: '法務文書には抽出型。エグゼクティブサマリーには生成型。選択ミス＝捏造された事実。判断フレームワーク付き。',
      twitterTitle: 'AI要約：抽出型 vs 生成型の比較ガイド（2026）',
      twitterDescription: '抽出型と抽象的テキスト要約の違い：Vectaraのハルシネーション率、モデル比較、プロンプト例、チャンク分割の方法。',
      readTime: '8分で読める',
      educationalLevel: 'Intermediate',
      primaryTerm: 'AI文書要約',
      audience: '大量の文書コーパスをAIで処理する研究者、アナリスト、開発者',
      quickFacts: [
        'Vectaraのリーダーボード（2026年11月30日）：掲載モデル中の最低ハルシネーション率は1.8%（finix_s1_32b）、対象は7,700件超の文書',
        '同じ表でGPT-6 Solは6.5%、Claude Opus 5.5は9.9%、Gemini 3.1 Pro Previewは10.4%',
        'コンテキストウィンドウ：GPT-6.2 Sol、Claude Sonnet 5.5、Gemini 3.1 ProはAPIで約100万トークン',
        'Gemini Notebook（旧NotebookLM）：1ソースあたり最大50万語、AIプランなしで50ソース',
        '抽出型要約は新しい文を加えませんが、重要な文脈が落ちることがあります',
        '抽象型要約は読みやすい反面、原文にない内容を述べることがあります',
      ],
      toc: [
        {
          label: '重要ポイント',
          anchor: '#key-takeaways',
        },
        {
          label: '2つのAI要約タイプは何で、それぞれいつ使用するか？',
          anchor: '#two-summarisation-types',
        },
        {
          label: 'ドキュメント要約で最もハルシネーションが少ないAIモデルは？',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Gemini Notebook、Claude、GPT-6.2 Sol、Geminiはどう違うか？',
          anchor: '#tool-comparison',
        },
        {
          label: 'モデル比較：忠実性・コンテキスト・価格（2026年）',
          anchor: '#model-comparison',
        },
        {
          label: '抽出と要約プロンプトの書き方',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: '効果的な抽出プロンプトの5つのコンポーネントは？',
          anchor: '#five-component-prompt',
        },
        {
          label: 'よく構造化された要約プロンプトはどのように見えるか？',
          anchor: '#good-prompt-example',
        },
        {
          label: 'コンテキストウィンドウを超えるドキュメントはどのように処理するか？',
          anchor: '#chunking-long-documents',
        },
        {
          label: '反復的要約はどのように漏れを削減するか？',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'なぜAIはまだ要約でハルシネーションするのか、どのくらい頻繁か？',
          anchor: '#hallucination-analysis',
        },
        {
          label: 'AI要約品質を測定するメトリック：ROUGE、BERTScore、HHEM？',
          anchor: '#evaluation-metrics',
        },
        {
          label: 'GDPR、中国法、METI指針はAI要約にどう影響？',
          anchor: '#global-context',
        },
        {
          label: 'AI要約における最も一般的な間違いは何？',
          anchor: '#common-mistakes',
        },
        {
          label: 'AIでドキュメントを抽出・要約する方法',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: 'よくある質問',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '重要ポイント',
          isTldr: true,
          items: [
            '法務・コンプライアンス・正確な文言が必要な文書には抽出型、研究の統合や経営向け資料にはLLMによる抽象型（生成型）要約を使う',
            'AIは要約でもハルシネーションを起こす：Vectaraの表（2026年11月30日）で最低は1.8%、Claude Opus 5.5は9.9%',
            'Gemini Notebook（旧NotebookLM）はアップロードした資料をもとに、クリックできる引用付きで回答するため確認が速くなる',
            '2024年の研究論文は、大規模言語モデルのハルシネーションは完全には排除できないと論じているため、検証工程を残す',
            '文書がコンテキストウィンドウを超える場合は、章やテーマごとに分割すると最もまとまりやすい',
            'GPT-6.2 Sol、Claude Sonnet 5.5、Gemini 3.1 ProはAPIで約100万トークン。ローカル環境は初期値がずっと小さいことが多い',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: '2つのAI要約タイプは何で、それぞれいつ使用するか？',
          snippets: [
            {
              type: 'in-one-sentence',
              text: '抽出型要約は原文から文をそのまま選び出すため新しい記述は加わりませんが（選び方によっては文脈が抜けることがあります）、生成型要約は内容を新しい言葉で書き直すため読みやすい反面、意味をゆがめる可能性があります。',
            },
            {
              type: 'in-plain-terms',
              text: '抽出型は文書にマーカーを引く作業で、新しい情報が入り込む余地はありません。生成型は誰かに自分の言葉で語り直してもらうようなもので、はるかに読みやすい一方、細部が静かに変わり得るのはまさにそこです。',
            },
          ],
          content: [
            '**抽出型要約はソースから文を直接コピー。抽象型要約は新しい文を生成して言い換えと濃縮 — 2つのアプローチは事実精度と可読性・圧縮をトレードオフ。**',
            '抽出型要約（Scholarcyなどで使用）は文をキーワード頻度、位置、情報密度でランク付けし、最高スコア文を修正なしで再現。新しいテキストは生成されないため、新しい記述は加わらず、出力はソースの一部になる。ただし選び方が悪いと誤解を招くことがある。抽象型要約（GPT、Claude、Gemini）は、合成して言い換える新しいテキストを生成。より読みやすい出力をハルシネーションリスク増加のコストで提供。',
          ],
          columns: [
            '方法',
            'ハルシネーションリスク',
            '可読性',
            '用途',
          ],
          rows: [
            {
              '方法': '抽出型',
              'ハルシネーションリスク': 'ほぼゼロ（ソースをコピー）',
              '可読性': 'より低い — 断片的になる可能性',
              '用途': '法律ドキュメント、遵守、正確な表現要件',
            },
            {
              '方法': '抽象型（LLM）',
              'ハルシネーションリスク': '歪みの可能性あり（モデルと課題による）',
              '可読性': '高い — 自然な文体',
              '用途': '研究統合、経営層概要、報告書',
            },
            {
              '方法': 'ハイブリッド（抽出→抽象）',
              'ハルシネーションリスク': '低い',
              '可読性': '高い',
              '用途': '金融報告書、学術文献、技術文書',
            },
          ],
          blockquote: '一言でいえば、一語も変えられないなら抽出型、手直しなしで読める出力が必要なら抽象型です。',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: 'ドキュメント要約で最もハルシネーションが少ないAIモデルは？',
          content: [
            '**自分の資料に基づく引用付きの回答にはGemini Notebookが向いています。Claude、GPT、Geminiなどの汎用モデルは統合や書き直しに柔軟です。**',
            '[Vectaraのハルシネーション・リーダーボード](https://github.com/vectara/hallucination-leaderboard)は、各モデルに文書内の事実だけを使って要約させ、評価モデルHHEMで採点します。2026年11月30日付の表の対象は7,700件超の文書です。',
            'この数値はそのテストデータに対するもので、あなたの文書の値ではありません。以前の版は別のデータセットを使っていたため、過去の1%未満の数値とは比較できません。',
          ],
          items: [
            '**掲載中の最低値：** finix_s1_32b（Ant Group）1.8%、次いでGPT-5.4 nano 3.1%、Gemini 2.5 Flash-Lite 3.3%',
            '**現行の大型モデル：** GPT-6 Sol 6.5%、Claude Opus 5.5 9.9%、Gemini 3.1 Pro Preview 10.4%',
            '**2026年11月30日時点で未掲載：** GPT-6.2 SolとClaude Sonnet 5.5。他のモデルの数値を当てはめないこと',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Gemini Notebook、Claude、GPT-6.2 Sol、Geminiはどう違うか？',
          columns: [
            'ツール',
            'コンテキスト制限',
            '引用品質',
            '最適なユースケース',
          ],
          rows: [
            {
              'ツール': '[Gemini Notebook (Google)](https://notebook.google.com)',
              'コンテキスト制限': '1ソース50万語、プランなしで50ソース',
              '引用品質': '資料へのクリック可能な引用',
              '最適なユースケース': '資料に基づく調査と質問',
            },
            {
              'ツール': '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              'コンテキスト制限': 'APIで100万トークン',
              '引用品質': '引用を求めて確認する',
              '最適なユースケース': '複数資料の統合、複雑な推論',
            },
            {
              'ツール': '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              'コンテキスト制限': 'APIで105万トークン',
              '引用品質': '引用を求めて確認する',
              '最適なユースケース': '一般的な文書の素早い要約',
            },
            {
              'ツール': '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              'コンテキスト制限': 'APIで100万トークン',
              '引用品質': '引用を求めて確認する',
              '最適なユースケース': '大規模な文書群の分析',
            },
            {
              'ツール': '[Elicit](https://elicit.com)',
              'コンテキスト制限': '1億3,800万件超の学術論文',
              '引用品質': '構造化された学術データ抽出',
              '最適なユースケース': 'システマティックレビュー',
            },
          ],
          content: [
            '**PromptQuorumでテスト — 25ドキュメント要約プロンプト、3モデルにわたる分配:** Claude Sonnet 5は25件中20件の最も分析的に完全な要約（文書間の含意と接続を識別）を生成。GPT-5.6は25件中18件で最も簡潔で直ちに使用可能な要約を生成。Gemini 3.1 Proは、複数が80,000トークンを超えたため、コンテキスト切り詰めなしで全25ドキュメントを処理できた唯一のモデル。',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'モデル比較：忠実性・コンテキスト・価格（2026年）',
          columns: [
            '項目',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              '項目': 'コンテキスト',
              'GPT-6.2 Sol': '105万トークン',
              'Claude Sonnet 5.5': '100万トークン',
              'Gemini 3.1 Pro': '100万トークン',
              'Gemini Notebook': '1ソース50万語',
            },
            {
              '項目': 'ハルシネーション率（Vectara）',
              'GPT-6.2 Sol': 'GPT-6 Sol：6.5%',
              'Claude Sonnet 5.5': 'Opus 5.5：9.9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview：10.4%',
              'Gemini Notebook': '未掲載',
            },
            {
              '項目': '向いている用途',
              'GPT-6.2 Sol': '汎用の簡潔な要約',
              'Claude Sonnet 5.5': '文書横断の統合',
              'Gemini 3.1 Pro': '大量の文書',
              'Gemini Notebook': '自分の資料への質問',
            },
            {
              '項目': '引用',
              'GPT-6.2 Sol': '引用を求める',
              'Claude Sonnet 5.5': '引用を求める',
              'Gemini 3.1 Pro': '引用を求める',
              'Gemini Notebook': '組み込み、クリック可',
            },
            {
              '項目': '構造化出力',
              'GPT-6.2 Sol': 'JSONスキーマ出力',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': 'レスポンススキーマ',
              'Gemini Notebook': '限定的',
            },
            {
              '項目': '入力100万トークンの価格',
              'GPT-6.2 Sol': '$2（272Kまで）',
              'Claude Sonnet 5.5': '$2',
              'Gemini 3.1 Pro': '$2（200Kまで、超過は$4）',
              'Gemini Notebook': 'AIプランなしは無料',
            },
            {
              '項目': '注意点',
              'GPT-6.2 Sol': '長い入力は割高',
              'Claude Sonnet 5.5': '外部知識が混ざりうる',
              'Gemini 3.1 Pro': 'プレビュー版',
              'Gemini Notebook': 'アップロード資料が対象',
            },
          ],
          content: [
            'APIの定価（米ドル、2026年12月13日）：[OpenAI](https://developers.openai.com/api/docs/pricing)、[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview)、[Google](https://ai.google.dev/gemini-api/docs/pricing)。ハルシネーション率はセルに記載したモデルの値で、列のモデルと異なる場合があります。',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: '抽出と要約プロンプトの書き方',
          content: [
            '**構造化要約プロンプト — ドキュメントタイプ、出力形式、長さ制限、確認不可能な主張の明示指示 — 直ちに使用可能な出力を提供。非構造化プロンプトは重要情報を見落とす一般的な段落を提供。**',
            '要約の最も一般的な[プロンプトエンジニアリング](/ja/prompt-engineering/what-is-prompt-engineering)失敗は「これを要約して」を完全な指示として扱うこと。長さ、形式、観点、詳細レベルに関するすべてのモデル仮定は、実際に必要なものとの潜在的なミスマッチ。[5ブロック構造](/ja/prompt-engineering/5-building-blocks-every-prompt-needs) — 役割、タスク、入力、制約、出力形式 — は抽出タスクに直接適用。',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: '効果的な抽出プロンプトの5つのコンポーネントは？',
          content: '**悪いプロンプト — 非構造化、使用不可能な汎用出力を生成：**',
          items: [
            '**役割** — 「あなたは[分野]の専門アナリストです。」',
            '**ソース指示** — 「以下のドキュメントの情報のみを要約。外部知識を追加しないでください。」',
            '**出力形式** — 「これらのセクション付き構造化要約を返す：[キーファインディングス]、[方法論]、[制限]、[推奨アクション]。」',
            '**長さ制限** — 「最大300語合計。」',
            '**不確実性指示** — 「ドキュメント内の主張が曖昧または別の段落と矛盾する場合、[確認]でフラグしてください。」',
          ],
          blockquote: 'このレポートを要約してください。',
        },
        goodExample: {
          id: 'good-prompt-example',
          title: 'よく構造化された要約プロンプトはどのように見えるか？',
          blockquote: 'あなたは金融アナリストです。添付のQ3利益報告書を、ドキュメントの情報のみを使用して要約してください。外部コンテキストを追加しないでください。出力をこのように構成してください：[収入と利益率]、[セグメント実績]、[ガイダンス変更]、[主要リスク]。最大250語。同じドキュメント内の前の文と矛盾する数値に[不一致]でフラグ。',
          content: [
            '構造化プロンプトはプレゼンテーション内で直接使用可能なドキュメントを生成。オープンプロンプトは、セグメントデータを見落とし、ガイダンス変更を隠す物語段落を生成。',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: 'コンテキストウィンドウを超えるドキュメントはどのように処理するか？',
          content: [
            '約100万トークンのコンテキストがあれば、多くの文書は分割せずに入ります。それを超える文書群、ウィンドウが小さいローカルモデル、[中盤の情報が見落とされやすい](https://arxiv.org/abs/2307.03172)長文では、今も分割が役立ちます。',
            '**文書がコンテキストウィンドウを超える場合は、区切り（例：500〜2,000トークン）に分けて各部を要約し、その要約をさらに要約します。**章立てがあれば見出しで、議事録やメールは段落で区切ります。',
            '代表的な手法は3つです。**Stuff**は全文を1つのプロンプトに入れ、**Map-Reduce**は分割部分を別々に要約して統合し、**Refine**は最初の要約を部分ごとに更新します。',
            'ローカルモデルは初期のウィンドウが小さいことがあります。[Ollamaの初期値](https://docs.ollama.com/context-length)はVRAM 24GiB未満で4kトークン、24〜48GiBで32k、48GiB以上で256kです。長文を要約する前に増やしてください。',
          ],
          columns: [
            '方法',
            '一貫性',
            '用途',
            'トレードオフ',
          ],
          rows: [
            {
              '方法': 'テーマ別（セクション別）',
              '一貫性': '最高',
              '用途': '報告書、契約、学術論文',
              'トレードオフ': 'ソースに明確な見出しを要求',
            },
            {
              '方法': '段落ベース',
              '一貫性': '高い',
              '用途': 'ほとんどのドキュメントタイプ',
              'トレードオフ': '密接に関連するアイデアを分割する可能性',
            },
            {
              '方法': '固定トークン制限',
              '一貫性': '中程度',
              '用途': '非構造化テキスト',
              'トレードオフ': '任意のポイントで議論を分割',
            },
            {
              '方法': '文ベース',
              '一貫性': '低い',
              '用途': '最大粒度',
              'トレードオフ': '最高計算コスト、文脈断片化',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: '注意',
              text: 'ウィンドウが大きくても、すべての箇所が同じように扱われるとは限りません。重要な文書は章ごとに要約してから統合してください。',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: '反復的要約はどのように漏れを削減するか？',
          content: [
            '**反復的要約 — 初期要約を生成し、2番目の標的プロンプトでリファイン — 1回の生成で抜けた点を見つけるのに役立つ。**',
            '反復的要約は初期要約を生成し、漏れた主張を発見するために2番目のプロンプトを適用。2段階構造：',
          ],
          numberedItems: [
            '**初期プロンプト:** 「ドキュメントの主要な議論、データポイント、結論を要約。確実でないことはすべてフラグ。」',
            '**リファインメントプロンプト:** 「あなたの要約を確認。ドキュメントに記載されているが、要約に欠けている主張を特定。今ここでそれらの主張を追加。」',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'なぜAIはまだ要約でハルシネーションするのか、どのくらい頻繁か？',
          content: [
            '**はい、AIは要約でもハルシネーションを起こします。原文がプロンプトにあっても、数値を変えたり、外部知識を加えたり、要点を落としたりすることがあります。**',
            '言語モデルは検証済みの事実を参照するのではなく、もっともらしい次のトークンを生成するため、原文と学習知識が混ざることがあります。これは運用で考慮すべき[AIの限界](/ja/prompt-engineering/ai-limitations-what-llms-cant-do)の一つです。',
            '[Xu、Jain、Kankanhalliの論文（2024年）](https://arxiv.org/abs/2401.11817)は、大規模言語モデルのハルシネーションは完全には排除できないと論じています。',
            'よくある失敗：',
          ],
          items: [
            '**混合文脈ハルシネーション** — モデルがソースの事実とトレーニングデータの事実を結合し、部分的に正確で部分的に作成された文を生成',
            '**不足情報** — モデルがソースからの重要な主張を見落とし、より少ない目立つ位置にあった',
            '**事実的不一貫性** — モデルがソースドキュメントからの特定の数値や日付に矛盾',
            '**無関連情報** — モデルがソースに存在しないトレーニングデータからコンテキストを追加',
          ],
          blockquote: '[Scientific Reportsの2025年の論文](https://www.nature.com/articles/s41598-025-31075-1)（Liuら）は、質問と回答の生成・整理・評価（Q-S-E）によりハルシネーションを反復的に検出・修正する手法を提案し、CNN/Daily Mail、PubMed、ArXivで検証しています。PromptQuorumでは1つの文書を複数のモデルに送って比較できます。食い違う箇所から原文で確認してください。',
          callouts: [
            {
              type: 'note',
              label: '豆知識',
              text: '2つのモデルが一致すれば信頼度は上がりますが、証明にはなりません。同じ誤りをする可能性があるためです。重要な数値は原文で確認してください。',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: 'AI要約品質を測定するメトリック：ROUGE、BERTScore、HHEM？',
          content: [
            '**ROUGE、BERTScore、忠実性メトリックは要約品質の異なる重複しない次元を測定 — AI要約が信頼性があるかを判定するのに十分な単一メトリックではなし。**',
            '生成されたと参考要約の間のn-gramオーバーラップをROUGEが測定 — ベンチマークに役立つが意味的意味と事実正確性に目が届かず。BERTScoreはBERTエンベッディング間のコサイン類似度を使用、正確な単語一致ではなく意味的類似を捕捉。忠実性メトリック（HHEM、FaithJudge）は要約がソースドキュメントで支持される主張のみを含むかどうか測定 — 本番要約ユースケースで最も関連メトリック。',
          ],
          columns: [
            '指標',
            '測定内容',
            '制限',
          ],
          rows: [
            {
              '指標': 'ROUGE',
              '測定内容': '参考とのn-gramオーバーラップ',
              '制限': '意味に盲目。語彙類似を報酬',
            },
            {
              '指標': 'BLEU',
              '測定内容': 'n-gramオーバーラップの精度',
              '制限': '翻訳設計。要約へのフィット悪い',
            },
            {
              '指標': 'BERTScore',
              '測定内容': 'エンベッディング経由の意味類似',
              '制限': '参考要約が必要。計算が高い',
            },
            {
              '指標': '忠実性（HHEM）',
              '測定内容': 'ソースとの事実一貫性',
              '制限': '完全性または有用性を測定しない',
            },
            {
              '指標': 'G-Eval',
              '測定内容': '多次元：カバレッジ、関連性、流暢性',
              '制限': '評価用モデルに依存する',
            },
          ],
          blockquote: '本番ドキュメントパイプライン場合、HHEM忠実スコアと完全性チェック組み合わせ（要約がソースからすべて重要主張を提及するか）で、単独より網羅的な品質の手がかりが得られる。',
        },
        globalContext: {
          id: 'global-context',
          title: 'GDPR、中国法、METI指針はAI要約にどう影響？',
          content: [
            'GDPRでは、クラウドAPIに個人データを送る場合、通常は処理者契約（第28条）が必要で、EEA外への移転には法的根拠（第5章）が必要です。[Mistral](https://mistral.ai)のオープンウェイトモデルなどを自社のハードウェアで動かせば、モデル提供者への送信は避けられますが、他の義務は残ります。これは法的助言ではありません。',
            '中国の[AI生成コンテンツ表示弁法](https://www.chinalawtranslate.com/en/ai-labeling/)は2025年9月1日から施行され、対象となるオンラインサービス事業者にテキストを含むAI生成コンテンツの表示を義務付けています。公開前に自社サービスが対象か確認してください。',
            '日本では経済産業省と総務省が「AI事業者ガイドライン」を公表しています。文書を社外に出したくない場合は、Qwen3 8BなどのオープンモデルをOllamaで動かせます。個人情報を扱う場合は個人情報保護法も確認してください。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'AI要約における最も一般的な間違いは何？',
          items: [
            'フォーマット制約なしオープンプロンプト使用（「これを要約して」） — 重要なデータポイントを見落とす汎用段落を生成',
            'サンプル確認なしに要約を信頼 — AIモデルは表、数値、日付を誤ることがある。常に抽出値の10～20%を元と確認',
            '抽出作業で温度を不必要に高くする。低い値は出力を安定させるが、ハルシネーションを防ぐわけではない',
            'プロンプトでドキュメントタイプ指定なし — コンテキスト無しでモデルが間違った要約ヒューリスティックを適用（例：法律契約をニュース記事として扱う、重要条項言語を見落とす）',
            '長文を確認せずに一度で処理する。コンテキストウィンドウを超えると内容が欠けることがあるため、長さを確認し必要なら分割する',
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'AIでドキュメントを抽出・要約する方法',
          numberedItems: [
            '**ソースタイプと抽出構造に基づいてツールを選択。** 自分のPDFファイルとドキュメント向けGemini Notebookを使用、構造化フィールド（方法論、サンプルサイズ、結果）の学術論文向けElicit、リアルタイムWebサマリーのPerplexityを使用。テキスト・ツー・テーブル抽出は汎用チャットモデルより特化システムで最適動作。',
            '**抽出スキーマを事前に定義（JSON、テーブル、箇条書き）。** モデルに必要な列またはフィールドとそれぞれのデータタイプを正確に指示。例：「author（テキスト）、year（数字）、finding（最大200文字テキスト）、confidence（高/中/低）キー持つJSONテーブルを返す。」',
            '**抽出と要約向けに温度を0.1～0.3に設定。** より低い温度でより決定論的で一貫した出力を生成。より高い温度は曖昧なソースマテリアルの代替解釈のブレインストーミングのためのみ予約。',
            '**大きなドキュメント場合、中間チェックポイント付きで複数回抽出。** 100+ページPDFある場合、セクション1-25を抽出してから26-50などを抽出し、構造化形式で結果保存。コンテキストウィンドウオーバーフロー防止。エラー検出・修正を容易に。',
            '**ソースドキュメントで主要な抽出をクロスチェック。** 抽出データの10～20%を常にオリジナルと照合。AIモデルは構造化データ（テーブル、数値、日付）をハルシネーション。セル結合やフォーマットが不明確なテーブルで特に注意が必要。',
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'AIは文書を要約するときにハルシネーションを起こしますか？',
              a: 'はい。原文がプロンプトにあっても、数値の変更、外部知識の追加、要点の欠落が起こりえます。7,700件超の文書を対象とする2026年11月30日のVectaraの表では、掲載中の最低は1.8%で、現行の大型モデルの多くは6〜11%です。重要な点は原文で確認してください。',
            },
            {
              q: '抽出型と抽象型（生成型）のテキスト要約の違いは何ですか？',
              a: '抽出型は原文の文をそのまま抜き出すため新しい文は加わりませんが、選び方で文脈が失われることがあります。抽象型は内容を凝縮して新しい文を書くため読みやすい一方、歪む可能性があります。法務の文言には抽出型、経営向け要約や研究の統合には抽象型を使います。',
            },
            {
              q: '文書要約でハルシネーションが最も少ないAIモデルはどれですか？',
              a: '2026年11月30日のVectaraの表で掲載中の最低はfinix_s1_32b（Ant Group）の1.8%、次いでGPT-5.4 nano 3.1%、Gemini 2.5 Flash-Lite 3.3%です。大型モデルではGPT-6 Solが6.5%、Claude Opus 5.5が9.9%、Gemini 3.1 Pro Previewが10.4%。自分の文書では順位が変わることがあります。',
            },
            {
              q: 'AI要約ツールは一度にどれだけの文章を処理できますか？',
              a: 'APIではGPT-6.2 Solが105万トークン、Claude Sonnet 5.5とGemini 3.1 Proが約100万トークンです。Anthropicによると現行のトークナイザーで100万トークンは約55万5千語です。Gemini Notebook（旧NotebookLM）は1ソース50万語、AIプランなしで50ソースまで。チャットアプリやローカル環境ではもっと少ないことがあります。',
            },
            {
              q: '文書要約にはGemini Notebook（旧NotebookLM）とClaudeのどちらが向いていますか？',
              a: '用途が異なります。Gemini Notebookはアップロードした資料をもとに回答し、主張を資料に結び付けるため、内容の確認に向きます。Claudeは汎用モデルで統合や論考に柔軟ですが、学習知識が混ざることがあります。追跡性なら前者、分析なら後者です。',
            },
            {
              q: '要約のハルシネーションを減らすには？',
              a: '（1）「以下の文書だけを要約し、外部知識を加えないでください」と指示する。（2）設定できる場合は温度を低くする。（3）各主張の根拠箇所を出させて確認する。（4）別のモデルと比較して確認箇所を絞る。リスクは下がりますが、なくなりません。',
            },
            {
              q: 'チャンク分割とは何で、いつ使いますか？',
              a: '文書を分割して各部を要約し、まとめる方法です。文書がコンテキストウィンドウを超える場合（ローカルでは大型クラウドモデルの約100万トークンよりかなり小さいことがあります）や、一度の処理で内容が落ちる場合に使います。見出しがあればそこで区切ります。',
            },
            {
              q: 'ROUGEとBERTScoreとは何で、どの指標を使うべきですか？',
              a: 'ROUGEは参照要約との語の並びの重なりを測り、意味や正確さは見ません。BERTScoreは埋め込みを比較して意味の近さを捉えます。どちらも要約が正しいことは証明しません。主張が原文に裏付けられるかを調べるHHEMのような忠実性チェックと、網羅性の確認を加えてください。',
            },
            {
              q: 'AIは英語以外の文書も要約できますか？',
              a: 'はい。現行の大型モデルや多くのオープンモデルは日本語などにも対応しますが、品質は言語とモデルで異なります。自分の文書で試し、固有名詞、数値、否定表現を確認してください。',
            },
            {
              q: 'AI要約ツールに個人情報を含む文書を送ってもよいですか？',
              a: 'まず法的根拠と提供者のデータ条項を確認してください。個人情報保護法では、第三者提供や委託、外国への移転の扱いを確認する必要があります。ローカルモデルなら文書をモデル提供者に送らずに済みますが、他の義務は残ります。法的助言ではありません。',
            },
            {
              q: '企業はどの要約ツールを選ぶべきですか？',
              a: '文書から考えます。固定の資料に基づく追跡可能な回答にはGemini Notebook、学術論文にはElicit、自動化には構造化出力に対応するモデルAPI、社外に出せないデータにはローカルモデルを試します。正解がわかるサンプルで比較してください。',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'ソースと参考資料',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — リーダーボードのデータ（2026年11月30日）',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — ハルシネーションを反復的に検出・修正する手法（Scientific Reports、2025年）',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — ハルシネーションを完全には排除できない理由（2024年）',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — 長い入力における位置の影響',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — LLM要約の評価フレームワーク',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — プラン別のソース上限',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — 現行モデルと価格',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — VRAM別の初期コンテキスト長',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — 中国のAI生成コンテンツ表示規定',
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      theme: '技术',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-zh.webp',
      title: 'AI文档提取与总结',
      seoTitle: 'AI文档摘要：抽取式vs生成式',
      intro: 'AI摘要分两种：抽取式（直接摘取原文句子）和生成式（重新改写）。选哪种取决于文档类型，生成式摘要必须对照原文核查。',
      leadAnswerBlock: '**措辞不能改动时用抽取式摘要，需要易读的综合时用生成式摘要。AI在做摘要时也会产生幻觉，关键内容请对照原文核查。**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: '抽取式与生成式AI摘要有何区别？法律、金融和研究文档该选哪种，模型的幻觉率是多少、长文档如何分块处理，并附可直接套用的提示词模板与模型对比表。',
      ogTitle: '抽取式还是生成式摘要：你该用哪种？',
      ogDescription: '法律文档用抽取式。管理摘要用生成式。选错＝捏造事实。内含决策框架。',
      twitterTitle: 'AI摘要：抽取式 vs 生成式对比指南（2026）',
      twitterDescription: '抽取式与生成式摘要对比：Vectara排行榜幻觉率、模型比较、提示词模板和分块方法。',
      readTime: '阅读约8分钟',
      educationalLevel: 'Intermediate',
      primaryTerm: 'AI文档总结',
      audience: '处理大规模文档集合的研究人员、分析师和开发人员',
      aboutTopics: [
        '文档总结',
        'Gemini Notebook',
        'LLM幻觉',
      ],
      howToName: '如何使用迭代总结',
      quickFacts: [
        'Vectara排行榜（2026年11月30日）：所列最低幻觉率为1.8%（finix_s1_32b），测试集超过7,700篇文档',
        '同一榜单：GPT-6 Sol 6.5%，Claude Opus 5.5 9.9%，Gemini 3.1 Pro Preview 10.4%',
        '上下文窗口：GPT-6.2 Sol、Claude Sonnet 5.5和Gemini 3.1 Pro的API均支持约100万tokens',
        'Gemini Notebook（原NotebookLM）：每个来源最多50万词，无AI订阅可用50个来源',
        '抽取式摘要不添加新文字，但可能遗漏重要背景',
        '生成式摘要更易读，但可能说出原文没有的内容',
      ],
      toc: [
        {
          label: '核心要点',
          anchor: '#key-takeaways',
        },
        {
          label: '两种AI总结类型和何时使用各种？',
          anchor: '#two-summarisation-types',
        },
        {
          label: '哪个AI模型在总结中的幻觉率最低？',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Gemini Notebook、Claude、GPT-6.2 Sol和Gemini对比如何？',
          anchor: '#tool-comparison',
        },
        {
          label: '模型对比：忠实度、上下文与价格（2026年）',
          anchor: '#model-comparison',
        },
        {
          label: '如何撰写提取和总结提示词',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: '有效提取提示词的5个要素是什么？',
          anchor: '#five-component-prompt',
        },
        {
          label: '结构良好的总结提示词是什么样的？',
          anchor: '#good-prompt-example',
        },
        {
          label: '如何处理超过上下文窗口的文档？',
          anchor: '#chunking-long-documents',
        },
        {
          label: '迭代总结如何减少遗漏？',
          anchor: '#iterative-summarisation',
        },
        {
          label: '为什么AI模型在总结中仍会产生幻觉？',
          anchor: '#hallucination-analysis',
        },
        {
          label: '哪个指标衡量AI总结质量：ROUGE、BERTScore还是HHEM？',
          anchor: '#evaluation-metrics',
        },
        {
          label: '中国法规、亚太地区和企业部署如何影响AI总结？',
          anchor: '#global-context',
        },
        {
          label: 'AI总结中最常见的错误是什么？',
          anchor: '#common-mistakes',
        },
        {
          label: '如何使用AI提取数据和总结',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: '常见问题',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '核心要点',
          isTldr: true,
          items: [
            '法律、合规和要求原文措辞的文档用抽取式摘要；研究综合和管理层材料用LLM生成式摘要',
            'AI做摘要会产生幻觉：Vectara榜单（2026年11月30日）所列最低为1.8%，Claude Opus 5.5为9.9%',
            'Gemini Notebook（原NotebookLM）基于你上传的来源作答，引用可点击，核查更快',
            '2024年的一篇研究论文认为大语言模型的幻觉无法完全消除，因此要保留核查步骤',
            '文档超出上下文窗口时，按章节或主题分块通常能得到最连贯的综合结果',
            'GPT-6.2 Sol、Claude Sonnet 5.5和Gemini 3.1 Pro的API支持约100万tokens；许多本地部署的默认值小得多',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: '两种AI总结类型和何时使用各种？',
          snippets: [
            {
              type: 'in-one-sentence',
              text: '抽取式摘要直接从原文中挑选原句，不会添加新的说法，但挑选可能丢失上下文；生成式摘要则用新的措辞重写内容，读起来更顺，但有可能失真。',
            },
            {
              type: 'in-plain-terms',
              text: '抽取式就像拿荧光笔在文档上划重点，不会冒出原文没有的东西。生成式则像请人用自己的话复述一遍：可读性好得多，而细节悄悄走样，也正是发生在这里。',
            },
          ],
          content: [
            '**抽取式总结直接从源文档复制句子；抽象式总结生成新的释义和压缩句子——两种方法在事实精确性和可读性之间进行权衡。**',
            '抽取式总结——由Scholarcy等工具使用——根据关键词频率、位置和信息密度对句子进行排名，然后再现最高评分的句子而无需修改。由于没有生成新文本，不会添加新的说法：输出是源文的子集，但挑选不当仍可能误导。抽象式总结——由GPT（OpenAI）、Claude（Anthropic）和Gemini（Google DeepMind）使用——生成综合和释义的新文本，以更高的幻觉风险为代价生成更可读的输出。',
          ],
          columns: [
            '方法',
            '幻觉风险',
            '可读性',
            '最佳用途',
          ],
          rows: [
            {
              '方法': '抽取式',
              '幻觉风险': '接近零（复制源）',
              '可读性': '较低——可能不连贯',
              '最佳用途': '法律文件、合规、精确措辞要求',
            },
            {
              '方法': '抽象式（LLM）',
              '幻觉风险': '可能失真，因模型和任务而异',
              '可读性': '高——自然文本',
              '最佳用途': '研究综述、执行总结、报告',
            },
            {
              '方法': '混合（抽取→抽象）',
              '幻觉风险': '低',
              '可读性': '高',
              '最佳用途': '财务报告、学术文献、技术文档',
            },
          ],
          blockquote: '一句话：一个字都不能改时用抽取式；输出必须易读、基本无需修改时用生成式。',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: '哪个AI模型在总结中的幻觉率最低？',
          content: [
            '**如需基于自己文档、带引用的回答，Gemini Notebook正是为此设计；Claude、GPT、Gemini等通用模型在综合和改写上更灵活。**',
            '[Vectara幻觉排行榜](https://github.com/vectara/hallucination-leaderboard)要求各模型只用文档中的事实做摘要，再用其HHEM评估模型打分。2026年11月30日的榜单测试集超过7,700篇文档。',
            '这些数值只适用于该测试集，不代表你的文档。早期版本使用的是另一套数据集，因此旧的低于1%的数字不可直接比较。',
          ],
          items: [
            '**所列最低：**finix_s1_32b（Ant Group）1.8%，其次是GPT-5.4 nano 3.1%、Gemini 2.5 Flash-Lite 3.3%',
            '**现有大模型：**GPT-6 Sol 6.5%，Claude Opus 5.5 9.9%，Gemini 3.1 Pro Preview 10.4%',
            '**2026年11月30日榜单未收录：**GPT-6.2 Sol和Claude Sonnet 5.5，不要套用其他模型的数值',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Gemini Notebook、Claude、GPT-6.2 Sol和Gemini对比如何？',
          columns: [
            '工具',
            '上下文限制',
            '引文质量',
            '最佳用途',
          ],
          rows: [
            {
              '工具': '[Gemini Notebook (Google)](https://notebook.google.com)',
              '上下文限制': '每来源50万词；无订阅50个来源',
              '引文质量': '可点击的来源引用',
              '最佳用途': '基于来源的研究和问答',
            },
            {
              '工具': '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              '上下文限制': 'API支持100万tokens',
              '引文质量': '要求给出引文并核查',
              '最佳用途': '跨来源综合、复杂推理',
            },
            {
              '工具': '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              '上下文限制': 'API支持105万tokens',
              '引文质量': '要求给出引文并核查',
              '最佳用途': '一般文档的快速摘要',
            },
            {
              '工具': '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              '上下文限制': 'API支持100万tokens',
              '引文质量': '要求给出引文并核查',
              '最佳用途': '大型语料分析',
            },
            {
              '工具': '[Elicit](https://elicit.com)',
              '上下文限制': '超过1.38亿篇学术论文',
              '引文质量': '结构化学术信息提取',
              '最佳用途': '系统性文献综述',
            },
          ],
          content: [
            '**在PromptQuorum测试——25个文档总结提示词分配到三个模型：** Claude Sonnet 5在20个案例中产生了分析最完整的总结（识别文档之间的含义和联系）。GPT-5.6在18个案例中产生了最简洁、立即可用的总结。Gemini 3.1 Pro是唯一能够处理所有25份文档的模型，无需上下文截断，因为其中一些超过80,000 tokens。',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: '模型对比：忠实度、上下文与价格（2026年）',
          columns: [
            '维度',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              '维度': '上下文窗口',
              'GPT-6.2 Sol': '105万tokens',
              'Claude Sonnet 5.5': '100万tokens',
              'Gemini 3.1 Pro': '100万tokens',
              'Gemini Notebook': '每来源50万词',
            },
            {
              '维度': '幻觉率（Vectara）',
              'GPT-6.2 Sol': 'GPT-6 Sol：6.5%',
              'Claude Sonnet 5.5': 'Opus 5.5：9.9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview：10.4%',
              'Gemini Notebook': '未收录',
            },
            {
              '维度': '适用场景',
              'GPT-6.2 Sol': '通用的简明摘要',
              'Claude Sonnet 5.5': '跨文档综合',
              'Gemini 3.1 Pro': '大量文档',
              'Gemini Notebook': '针对自有来源提问',
            },
            {
              '维度': '引用',
              'GPT-6.2 Sol': '要求引文',
              'Claude Sonnet 5.5': '要求引文',
              'Gemini 3.1 Pro': '要求引文',
              'Gemini Notebook': '内置、可点击',
            },
            {
              '维度': '结构化输出',
              'GPT-6.2 Sol': 'JSON Schema输出',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': '响应Schema',
              'Gemini Notebook': '有限',
            },
            {
              '维度': '每100万输入tokens价格',
              'GPT-6.2 Sol': '$2（272K以内）',
              'Claude Sonnet 5.5': '$2',
              'Gemini 3.1 Pro': '$2（200K以内，超出$4）',
              'Gemini Notebook': '无AI订阅免费',
            },
            {
              '维度': '注意事项',
              'GPT-6.2 Sol': '长输入更贵',
              'Claude Sonnet 5.5': '可能混入外部知识',
              'Gemini 3.1 Pro': '预览版模型',
              'Gemini Notebook': '依赖上传的来源',
            },
          ],
          content: [
            'API标价（美元，2026年12月13日）：[OpenAI](https://developers.openai.com/api/docs/pricing)、[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview)、[Google](https://ai.google.dev/gemini-api/docs/pricing)。幻觉率对应单元格中注明的模型，可能与该列模型不同。',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: '如何撰写提取和总结提示词',
          content: [
            '**结构化总结提示词——指定文档类型、输出格式、长度限制和明确指示来标记无法验证的声明——产生直接可用的输出；非结构化提示词产生遗漏关键信息的通用段落。**',
            '总结中最常见的[提示词工程](/zh/prompt-engineering/what-is-prompt-engineering)失败是将"总结一下"作为完整指示。模型对长度、格式、视角和细节级别所做的每一个假设都是与您实际需要的潜在不匹配。[5块提示词结构](/zh/prompt-engineering/5-building-blocks-every-prompt-needs)——角色、任务、输入、约束、输出格式——直接适用于提取任务。',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: '有效提取提示词的5个要素是什么？',
          content: '**不好的提示词——非结构化、产生通用无法使用的输出：**',
          items: [
            '**角色** —— "你是专门从事[领域]的分析师。"',
            '**源指示** —— "仅总结下面文档中的信息。不添加外部知识。"',
            '**输出格式** —— "返回具有这些部分的结构化总结：[关键发现]、[方法论]、[限制]、[推荐行动]。"',
            '**长度限制** —— "最多300字。"',
            '**不确定性指示** —— "如果文档中的声明模糊或与另一段落相矛盾，用[验证]标记。"',
          ],
          blockquote: '总结一下这份报告。',
        },
        goodExample: {
          id: 'good-prompt-example',
          title: '结构良好的总结提示词是什么样的？',
          blockquote: '你是财务分析师。仅使用文档中的信息总结附加的第三季度收益报告——不添加外部背景。将输出结构为：[收入和利润率]、[部门表现]、[指导变化]、[主要风险]。最多250字。用[差异]标记任何与同一文档中前面语句相矛盾的数字。',
          content: [
            '结构化提示词产生可直接用于简报的文档。开放式提示词产生一个包含段落，省略了部分数据，埋没了指导变化。',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: '如何处理超过上下文窗口的文档？',
          content: [
            '有了约100万tokens的上下文窗口，许多单篇文档无需分块。超出该范围的文档集、窗口较小的本地模型，以及模型容易[忽略中间内容](https://arxiv.org/abs/2307.03172)的长文档，仍然需要分块。',
            '**文档超出上下文窗口时，先切成若干段（例如500–2,000 tokens），分别摘要，再对摘要做摘要。**结构清晰的文档按标题切分，会议记录和邮件按段落切分。',
            '三种常见做法：**Stuff**把全文放进一个提示词；**Map-Reduce**分别摘要各段后合并；**Refine**先生成一份摘要，再逐段更新。',
            '本地模型的默认窗口往往很小：[Ollama默认值](https://docs.ollama.com/context-length)为显存低于24 GiB时4k tokens，24–48 GiB时32k，48 GiB及以上256k。摘要长文档前请调大。',
          ],
          columns: [
            '方法',
            '连贯性',
            '最佳用途',
            '权衡',
          ],
          rows: [
            {
              '方法': '按节主题分块',
              '连贯性': '最高',
              '最佳用途': '报告、合同、学术论文',
              '权衡': '要求源中有明确的标题',
            },
            {
              '方法': '基于段落',
              '连贯性': '高',
              '最佳用途': '大多数文件类型',
              '权衡': '可能会分割密切相关的想法',
            },
            {
              '方法': '固定token限制',
              '连贯性': '中',
              '最佳用途': '非结构化文本',
              '权衡': '在任意点中途分割参数',
            },
            {
              '方法': '基于句子',
              '连贯性': '低',
              '最佳用途': '最大粒度',
              '权衡': '最高计算成本；碎裂上下文',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: '警告',
              text: '窗口大并不保证每一段都得到同等关注。关键文档请分章节摘要，再合并结果。',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: '迭代总结如何减少遗漏？',
          content: [
            '**迭代总结——生成初始总结，然后用第二个有针对性的提示词进行细化——有助于发现单次生成遗漏的内容。**',
            '迭代总结生成初始总结，然后应用第二个提示词来捕捉遗漏的声明。两步结构：',
          ],
          numberedItems: [
            '**初始提示词：** "总结文档中的关键论点、数据点和结论。标记任何您不确定的内容。"',
            '**细化提示词：** "审查您的总结。确定文档中陈述但从您的总结中遗漏的任何声明。现在添加这些声明。"',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: '为什么AI模型在总结中仍会产生幻觉？',
          content: [
            '**是的，AI做摘要也会产生幻觉：即使原文就在提示词里，它仍可能改动数字、加入外部知识或漏掉要点。**',
            '语言模型是生成最可能的下一个token，而不是查询经过验证的事实，因此可能把原文和训练知识混在一起。这是工作流程必须考虑的[AI局限](/zh/prompt-engineering/ai-limitations-what-llms-cant-do)之一。',
            '[Xu、Jain和Kankanhalli的论文（2024年）](https://arxiv.org/abs/2401.11817)认为大语言模型的幻觉无法完全消除。',
            '常见错误类型：',
          ],
          items: [
            '**混合上下文幻觉** —— 模型将源中的事实与训练数据中的事实相结合，产生部分正确和部分虚构的句子',
            '**信息缺失** —— 模型忽略源中位置不明显的关键声明',
            '**事实不一致** —— 模型与源文档中的特定数字或日期相矛盾',
            '**无关信息** —— 模型添加源中不存在的训练数据背景',
          ],
          blockquote: '[Scientific Reports 2025年的一篇论文](https://www.nature.com/articles/s41598-025-31075-1)（Liu等人）提出问答生成、排序与评估（Q-S-E）方法，迭代发现并修正摘要中的幻觉，并在CNN/Daily Mail、PubMed和ArXiv上测试。用PromptQuorum可以把同一文档发给多个模型对比：先对照原文核查它们不一致的段落。',
          callouts: [
            {
              type: 'note',
              label: '小知识',
              text: '两个模型结论一致会提高可信度，但不能证明正确，因为两者可能犯同样的错误。重要数字请对照原文核查。',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: '哪个指标衡量AI总结质量：ROUGE、BERTScore还是HHEM？',
          content: [
            '**ROUGE（回忆导向的拟制评估下级）、BERTScore和忠实度指标衡量总结质量的不同且不重叠的维度——没有单个指标足以评估AI总结是否值得信赖。**',
            'ROUGE衡量生成的总结与参考总结之间的n-gram重叠——对基准测试有用，但对语义意义和事实准确性视而不见。BERTScore使用生成的总结和参考总结的BERT嵌入之间的余弦相似性，捕捉语义相似性而非精确词匹配。忠实度指标（HHEM、FaithJudge）衡量总结是否仅包含源文档支持的声明——对生产总结用途最相关的指标。',
          ],
          columns: [
            '指标',
            '测量内容',
            '限制',
          ],
          rows: [
            {
              '指标': 'ROUGE',
              '测量内容': '与参考的N-gram重叠',
              '限制': '对语义意义视而不见；奖励词汇相似性',
            },
            {
              '指标': 'BLEU',
              '测量内容': 'N-gram重叠精度',
              '限制': '为翻译设计；不适合总结',
            },
            {
              '指标': 'BERTScore',
              '测量内容': '通过嵌入的语义相似性',
              '限制': '需要参考总结；计算成本高',
            },
            {
              '指标': '忠实度（HHEM）',
              '测量内容': '与源的事实一致性',
              '限制': '不衡量完整性或有用性',
            },
            {
              '指标': 'G-Eval',
              '测量内容': '多维度：覆盖、相关性、流畅性',
              '限制': '取决于评审模型',
            },
          ],
          blockquote: '对于生产文档管道，将HHEM忠实度评分与完整性检查（总结是否提及源中的所有关键声明？）相结合，得到的质量信号比单独使用任一项更全面。',
        },
        globalContext: {
          id: 'global-context',
          title: '中国法规、亚太地区和企业部署如何影响AI总结？',
          content: [
            '在中国，处理个人信息需遵守《个人信息保护法》，向境外云端API发送数据还涉及数据出境规则。在自有硬件上运行模型（例如[Mistral](https://mistral.ai)或Qwen的开放权重模型）可避免把文档发给模型提供商，但其他义务仍然适用。本文不构成法律意见。',
            '[《人工智能生成合成内容标识办法》](https://www.chinalawtranslate.com/en/ai-labeling/)自2025年9月1日起施行，要求适用范围内的网络信息服务提供者对AI生成内容（包括文本）进行标识。发布前请确认你的服务是否适用。',
            '欧盟GDPR下向云端API发送个人数据通常需要处理协议（第28条）；日本经济产业省和总务省发布了《AI事业者指南》。需要文档不出内网时，可用Ollama运行Qwen3 8B等开放模型。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'AI总结中最常见的错误是什么？',
          items: [
            '使用开放式提示词（"总结一下"）而无格式限制——产生遗漏关键数据点的通用段落',
            '信任总结而不进行点检——AI模型可能弄错表格、数字和日期；始终验证10–20%的提取数字是否与原始结果一致',
            '提取任务把温度设得过高：低温度让输出更稳定，但并不能防止幻觉',
            '未在提示词中指定文档类型——没有背景，模型应用错误的总结启发式方法（例如，将法律合同视为新闻文章，省略关键条款措辞）',
            '长文档不做检查就一次处理：超出上下文窗口时内容可能缺失，应先确认长度，必要时分块',
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: '如何使用AI提取数据和总结',
          numberedItems: [
            '**根据源类型和提取结构选择工具。** 对您自己的PDF或文件使用Gemini Notebook，对具有结构化字段的学术论文（方法论、样本量、结果）使用Elicit，对实时网络总结使用Perplexity。对于文本到表格提取，专门设计的系统（如Elicit）可能比通用聊天模型更合适。',
            '**预先定义提取架构（JSON、表格、项目列表）。** 明确告诉模型需要哪些列或字段以及每个字段的数据类型。示例：\'返回JSON数组，键为：作者（字符串）、年份（整数）、发现（最多200字符文本）、置信度（高/中/低）。\'',
            '**为提取和总结将温度(T)设置为0.1–0.3。** 较低的温度产生更确定性的一致输出。将较高的温度仅保留用于对模糊源材料的替代解释进行头脑风暴。',
            '**对于大型文档，将提取分解为多个通过，中间有检查点。** 如果您有100页以上的PDF，分别提取第1–25、26–50等部分，将结果存储在结构化格式中。这可防止上下文窗口溢出，并使错误更容易发现和更正。',
            '**用源文档交叉检查关键提取。** 始终点检10–20%的提取数据是否与原始结果一致。AI模型可能会产生幻觉或误读结构化数据，特别是来自合并单元格或格式不清楚的表格。',
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'AI总结文档时会产生幻觉吗？',
              a: '会。即使原文在提示词中，模型仍可能改动数字、加入外部知识或漏掉要点。在2026年11月30日的Vectara榜单（超过7,700篇文档）上，所列最低为1.8%，多个现有大模型在6%到11%之间。重要内容请对照原文核查。',
            },
            {
              q: '抽取式摘要和生成式摘要有什么区别？',
              a: '抽取式直接摘取原文句子，不添加新文字，但选取方式仍可能丢失背景。生成式用新句子压缩内容，更易读，但可能失真。法律和合规措辞用抽取式，管理层摘要和研究综合用生成式。',
            },
            {
              q: '哪个AI模型总结文档时幻觉最少？',
              a: '2026年11月30日的Vectara榜单上，所列最低为finix_s1_32b（Ant Group）1.8%，其次GPT-5.4 nano 3.1%、Gemini 2.5 Flash-Lite 3.3%。现有大模型中，GPT-6 Sol为6.5%，Claude Opus 5.5为9.9%，Gemini 3.1 Pro Preview为10.4%。在你的文档上排名可能不同。',
            },
            {
              q: 'AI摘要工具一次能处理多少文字？',
              a: '通过API，GPT-6.2 Sol支持105万tokens，Claude Sonnet 5.5和Gemini 3.1 Pro约100万。Anthropic称其现行分词器下100万tokens约为55.5万个英文单词。Gemini Notebook（原NotebookLM）每个来源最多50万词，无AI订阅可用50个来源。聊天应用和本地部署可能少得多。',
            },
            {
              q: '总结文档用Gemini Notebook（原NotebookLM）还是Claude好？',
              a: '用途不同。Gemini Notebook基于你上传的来源作答并把结论链接到来源，便于核对文档内容。Claude是通用模型，综合和论证更灵活，但可能混入训练知识。重可追溯选前者，重分析选后者。',
            },
            {
              q: '如何减少摘要中的幻觉？',
              a: '（1）明确指示：“只根据下面的文档总结，不要添加外部知识。”（2）可设置时调低温度。（3）要求给出每条结论的原文出处并核查。（4）与另一个模型对比，锁定需核查的段落。风险会降低，但不会消除。',
            },
            {
              q: '什么是文档分块，什么时候用？',
              a: '分块是把文档切段、分别摘要再合并。当文档超出上下文窗口（本地部署可能远小于大型云端模型的约100万tokens），或一次处理会漏内容时使用。有标题时按标题切分。',
            },
            {
              q: 'ROUGE和BERTScore是什么，该用哪个指标？',
              a: 'ROUGE衡量与参考摘要的词序列重合度，不看语义和事实准确性。BERTScore比较嵌入向量，能识别近似含义。两者都不能证明摘要正确。应加上HHEM这类忠实度检查（结论是否有原文支持）和完整性检查。',
            },
            {
              q: 'AI能总结非英语文档吗？',
              a: '可以，现有大模型和许多开放模型都能处理中文等语言，但质量因语言和模型而异。请用自己的文档测试，并核对人名、数字和否定表述。',
            },
            {
              q: '中国企业处理文件总结时需要注意哪些数据法规？',
              a: '涉及个人信息时须遵守《个人信息保护法》，向境外传输数据还有出境规则；面向公众发布AI生成内容需关注自2025年9月1日起施行的标识办法。本地模型可避免把文档发给模型提供商，但其他义务仍在。本文不构成法律意见。',
            },
            {
              q: '企业应如何选择摘要工具？',
              a: '从文档出发：固定来源、需要可追溯回答时试Gemini Notebook；学术论文用Elicit；自动化流程用支持结构化输出的模型API；数据不能出内网时用本地模型。用已知正确答案的样本逐一测试。',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: '来源和延伸阅读',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — 排行榜数据（2026年11月30日）',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — 迭代发现并修正幻觉的方法（Scientific Reports，2025年）',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — 幻觉为何无法完全消除（2024年）',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — 长输入中位置的影响',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — LLM摘要评估框架',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — 各订阅档的来源上限',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — 现行模型与价格',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — 按显存划分的默认上下文长度',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — 中国AI生成内容标识规定',
          ],
        },
      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/extract-and-summarise-overview-hero-ko.webp',
      title: 'AI로 문서 추출 및 요약하기',
      seoTitle: '문서 AI 요약: 추출적·추상적 요약 선택 가이드',
      intro: 'AI 요약에는 원문 문장을 그대로 뽑는 추출적 요약과 다시 쓰는 추상적(생성) 요약이 있습니다. 어느 쪽이 맞는지는 문서에 따라 다르며, 추상적 요약은 반드시 원문과 대조해야 합니다.',
      leadAnswerBlock: '**문구가 바뀌면 안 되는 문서에는 추출적 요약을, 읽기 좋은 종합이 필요하면 추상적 요약을 쓰십시오. AI는 요약할 때도 환각을 일으키므로 핵심 내용은 원문에서 확인하십시오.**',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      metaDescription: '추출적 요약과 추상적 요약의 차이, 법률·금융·연구 문서에 맞는 선택, 모델별 환각률, 긴 문서의 청킹 방법, 바로 쓰는 프롬프트 템플릿을 정리했습니다.',
      ogTitle: '추출적 요약과 추상적 요약, 무엇을 써야 할까요?',
      ogDescription: 'AI 모델 중 문서 요약 시 환각이 가장 적은 것은 무엇입니까? GPT-5.6, Claude Sonnet 5, Gemini 3.1 Pro로 25개 문서를 테스트하였습니다.',
      twitterTitle: 'AI 문서 요약: 추출적 vs 추상적 (2026년 가이드)',
      twitterDescription: '추출적 요약과 추상적 텍스트 요약 비교: Vectara 환각률, 모델 비교, 프롬프트 템플릿, 청킹 방법.',
      readTime: '8분 분량',
      educationalLevel: 'Intermediate',
      primaryTerm: 'AI 문서 요약',
      audience: 'AI를 활용하여 대량의 문서를 처리하는 연구자, 분석가, 개발자',
      aboutTopics: [
        '문서 요약',
        'Gemini Notebook',
        'LLM 환각',
      ],
      howToName: '반복적 요약 활용 방법',
      quickFacts: [
        'Vectara 리더보드(2026년 11월 30일): 등재 모델 중 최저 환각률 1.8%(finix_s1_32b), 문서 7,700건 이상',
        '같은 표에서 GPT-6 Sol 6.5%, Claude Opus 5.5 9.9%, Gemini 3.1 Pro Preview 10.4%',
        '컨텍스트 윈도우: GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 3.1 Pro는 API에서 약 100만 토큰',
        'Gemini Notebook(구 NotebookLM): 소스당 최대 50만 단어, AI 요금제 없이 소스 50개',
        '추출적 요약은 새 문장을 더하지 않지만 중요한 맥락이 빠질 수 있습니다',
        '추상적 요약은 읽기 좋지만 원문에 없는 내용을 말할 수 있습니다',
      ],
      toc: [
        {
          label: '핵심 요점',
          anchor: '#key-takeaways',
        },
        {
          label: 'AI 요약의 두 가지 유형과 각각의 사용 시기는 무엇입니까?',
          anchor: '#two-summarisation-types',
        },
        {
          label: '요약에서 환각률이 가장 낮은 AI 모델은 무엇입니까?',
          anchor: '#which-model-for-summarisation',
        },
        {
          label: 'Gemini Notebook, Claude, GPT-6.2 Sol, Gemini는 어떻게 다른가?',
          anchor: '#tool-comparison',
        },
        {
          label: '모델 비교: 충실도, 컨텍스트, 가격 (2026)',
          anchor: '#model-comparison',
        },
        {
          label: '추출 및 요약 프롬프트 작성 방법',
          anchor: '#extraction-prompt-structure',
        },
        {
          label: '효과적인 추출 프롬프트의 5가지 구성 요소는 무엇입니까?',
          anchor: '#five-component-prompt',
        },
        {
          label: '잘 구조화된 요약 프롬프트는 어떤 모습입니까?',
          anchor: '#good-prompt-example',
        },
        {
          label: '컨텍스트 윈도우를 초과하는 문서를 어떻게 처리합니까?',
          anchor: '#chunking-long-documents',
        },
        {
          label: '반복적 요약 활용 방법',
          anchor: '#iterative-summarisation',
        },
        {
          label: 'AI 모델이 여전히 환각을 일으키는 이유',
          anchor: '#hallucination-analysis',
        },
        {
          label: '평가 지표: ROUGE, BERTScore, HHEM',
          anchor: '#evaluation-metrics',
        },
        {
          label: '글로벌 및 지역 맥락',
          anchor: '#global-context',
        },
        {
          label: '흔한 실수',
          anchor: '#common-mistakes',
        },
        {
          label: 'AI로 문서 추출 및 요약하는 방법',
          anchor: '#how-to-extract-and-summarise',
        },
        {
          label: '자주 묻는 질문',
          anchor: '#faq',
        },
      ],
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '핵심 요점',
          isTldr: true,
          items: [
            '법률·컴플라이언스·정확한 문구가 필요한 문서에는 추출적 요약을, 연구 종합과 경영진 자료에는 LLM 추상적 요약을 사용하십시오',
            'AI는 요약할 때 환각을 일으킵니다: Vectara 표(2026년 11월 30일)의 최저치는 1.8%이고 Claude Opus 5.5는 9.9%입니다',
            'Gemini Notebook(구 NotebookLM)은 업로드한 소스를 바탕으로 클릭 가능한 인용과 함께 답해 확인이 빨라집니다',
            '2024년 연구 논문은 대규모 언어 모델의 환각을 완전히 없앨 수 없다고 주장하므로 검증 단계를 유지하십시오',
            '문서가 컨텍스트 윈도우를 넘으면 섹션이나 주제별 청킹이 대체로 가장 일관된 결과를 냅니다',
            'GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 3.1 Pro는 API에서 약 100만 토큰을 지원하며, 로컬 환경의 기본값은 훨씬 작은 경우가 많습니다',
          ],
        },
        definition: {
          id: 'two-summarisation-types',
          title: 'AI 요약의 두 가지 유형과 각각의 사용 시기는 무엇입니까?',
          snippets: [
            {
              type: 'in-one-sentence',
              text: '추출 요약은 원문에서 문장을 그대로 골라내므로 새로운 주장을 더하지 않지만 선택 과정에서 맥락이 빠질 수 있고, 생성 요약은 내용을 새로운 표현으로 다시 쓰기 때문에 읽기는 좋지만 왜곡될 수 있습니다.',
            },
            {
              type: 'in-plain-terms',
              text: '추출 요약은 문서에 형광펜을 긋는 일과 같아서 없던 내용이 생길 수 없습니다. 생성 요약은 누군가에게 자기 말로 다시 들려 달라고 하는 것과 같습니다. 훨씬 잘 읽히지만, 세부 사항이 조용히 바뀌는 지점도 바로 거기입니다.',
            },
          ],
          content: [
            '**추출적 요약은 소스에서 문장을 직접 복사하고, 추상적 요약은 내용을 바꿔 쓰고 압축하는 새 문장을 생성합니다 — 두 접근법은 사실적 정확도와 가독성 및 압축률을 트레이드오프합니다.**',
            '추출적 요약 — Scholarcy 같은 도구에서 사용 — 은 키워드 빈도, 위치, 정보 밀도로 문장을 순위 매긴 다음 수정 없이 가장 높은 점수의 문장을 재현합니다. 새 텍스트가 생성되지 않으므로 새로운 주장은 더해지지 않지만, 잘못 선택하면 오해를 부를 수 있습니다. 추상적 요약 — GPT, Claude, Gemini에서 사용 — 은 합성하고 바꿔 쓴 새 텍스트를 생성하여 더 읽기 쉬운 출력을 생성하지만 환각 위험이 높아집니다.',
          ],
          columns: [
            '방법',
            '환각 위험',
            '가독성',
            '최적 용도',
          ],
          rows: [
            {
              '방법': '추출적',
              '환각 위험': '거의 없음(소스 복사)',
              '가독성': '낮음 — 불연속적일 수 있음',
              '최적 용도': '법률 문서, 규정 준수, 정확한 표현 요구 사항',
            },
            {
              '방법': '추상적(LLM)',
              '환각 위험': '왜곡 가능, 모델과 작업에 따라 다름',
              '가독성': '높음 — 자연스러운 산문',
              '최적 용도': '연구 합성, 경영진 요약, 보고서',
            },
            {
              '방법': '하이브리드(추출 → 추상)',
              '환각 위험': '낮음',
              '가독성': '높음',
              '최적 용도': '재무 보고서, 학술 문헌, 기술 문서',
            },
          ],
          blockquote: '한 문장으로: 단어 하나도 바뀌면 안 되면 추출적 요약, 큰 수정 없이 읽히는 결과가 필요하면 추상적 요약입니다.',
        },
        toolComparison: {
          id: 'which-model-for-summarisation',
          title: '요약에서 환각률이 가장 낮은 AI 모델은 무엇입니까?',
          content: [
            '**내 문서를 근거로 인용이 달린 답이 필요하면 Gemini Notebook이 그 용도이며, Claude·GPT·Gemini 같은 범용 모델은 종합과 다시 쓰기에 더 유연합니다.**',
            '[Vectara 환각 리더보드](https://github.com/vectara/hallucination-leaderboard)는 각 모델에 문서 속 사실만으로 요약하게 하고 평가 모델 HHEM으로 채점합니다. 2026년 11월 30일자 표는 문서 7,700건 이상을 대상으로 합니다.',
            '이 수치는 해당 시험 데이터에 대한 것이며 여러분의 문서에 대한 것이 아닙니다. 이전 버전은 다른 데이터셋을 사용했으므로 과거의 1% 미만 수치와는 비교할 수 없습니다.',
          ],
          items: [
            '**등재 최저치:** finix_s1_32b(Ant Group) 1.8%, 이어 GPT-5.4 nano 3.1%, Gemini 2.5 Flash-Lite 3.3%',
            '**현행 대형 모델:** GPT-6 Sol 6.5%, Claude Opus 5.5 9.9%, Gemini 3.1 Pro Preview 10.4%',
            '**2026년 11월 30일 미등재:** GPT-6.2 Sol과 Claude Sonnet 5.5. 다른 모델의 수치를 적용하지 마십시오',
          ],
        },
        toolTable: {
          id: 'tool-comparison',
          title: 'Gemini Notebook, Claude, GPT-6.2 Sol, Gemini는 어떻게 다른가?',
          columns: [
            '도구',
            '컨텍스트 한계',
            '인용 품질',
            '최적 사용 사례',
          ],
          rows: [
            {
              '도구': '[Gemini Notebook (Google)](https://notebook.google.com)',
              '컨텍스트 한계': '소스당 50만 단어, 요금제 없이 50개',
              '인용 품질': '소스로 연결되는 클릭 인용',
              '최적 사용 사례': '소스 기반 조사와 질의',
            },
            {
              '도구': '[Claude Sonnet 5.5 (Anthropic)](https://claude.ai)',
              '컨텍스트 한계': 'API 100만 토큰',
              '인용 품질': '인용을 요청하고 확인',
              '최적 사용 사례': '소스 간 종합, 복잡한 추론',
            },
            {
              '도구': '[GPT-6.2 Sol (OpenAI)](https://chatgpt.com)',
              '컨텍스트 한계': 'API 105만 토큰',
              '인용 품질': '인용을 요청하고 확인',
              '최적 사용 사례': '일반 문서의 빠른 요약',
            },
            {
              '도구': '[Gemini 3.1 Pro (Google)](https://gemini.google.com)',
              '컨텍스트 한계': 'API 100만 토큰',
              '인용 품질': '인용을 요청하고 확인',
              '최적 사용 사례': '대규모 문서 분석',
            },
            {
              '도구': '[Elicit](https://elicit.com)',
              '컨텍스트 한계': '학술 논문 1억 3,800만 편 이상',
              '인용 품질': '구조화된 학술 추출',
              '최적 사용 사례': '체계적 문헌 고찰',
            },
          ],
          content: [
            '**PromptQuorum에서 테스트 — 세 모델에 발송된 25개 문서 요약 프롬프트:** Claude Sonnet 5은 25건 중 20건에서 분석적으로 가장 완전한 요약을 생성하였습니다. GPT-5.6는 25건 중 18건에서 가장 간결하고 즉시 활용 가능한 요약을 생성하였습니다. Gemini 3.1 Pro는 컨텍스트 잘림 없이 25개 문서 전체를 처리할 수 있는 유일한 모델이었습니다.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: '모델 비교: 충실도, 컨텍스트, 가격 (2026)',
          columns: [
            '항목',
            'GPT-6.2 Sol',
            'Claude Sonnet 5.5',
            'Gemini 3.1 Pro',
            'Gemini Notebook',
          ],
          rows: [
            {
              '항목': '컨텍스트 윈도우',
              'GPT-6.2 Sol': '105만 토큰',
              'Claude Sonnet 5.5': '100만 토큰',
              'Gemini 3.1 Pro': '100만 토큰',
              'Gemini Notebook': '소스당 50만 단어',
            },
            {
              '항목': '환각률(Vectara)',
              'GPT-6.2 Sol': 'GPT-6 Sol: 6.5%',
              'Claude Sonnet 5.5': 'Opus 5.5: 9.9%',
              'Gemini 3.1 Pro': '3.1 Pro Preview: 10.4%',
              'Gemini Notebook': '미등재',
            },
            {
              '항목': '적합한 용도',
              'GPT-6.2 Sol': '일반적인 간결한 요약',
              'Claude Sonnet 5.5': '문서 간 종합',
              'Gemini 3.1 Pro': '대량 문서',
              'Gemini Notebook': '내 소스에 대한 질문',
            },
            {
              '항목': '인용',
              'GPT-6.2 Sol': '인용 요청',
              'Claude Sonnet 5.5': '인용 요청',
              'Gemini 3.1 Pro': '인용 요청',
              'Gemini Notebook': '내장, 클릭 가능',
            },
            {
              '항목': '구조화 출력',
              'GPT-6.2 Sol': 'JSON 스키마 출력',
              'Claude Sonnet 5.5': 'Structured outputs',
              'Gemini 3.1 Pro': '응답 스키마',
              'Gemini Notebook': '제한적',
            },
            {
              '항목': '입력 100만 토큰 가격',
              'GPT-6.2 Sol': '$2 (272K까지)',
              'Claude Sonnet 5.5': '$2',
              'Gemini 3.1 Pro': '$2 (200K까지, 초과 $4)',
              'Gemini Notebook': 'AI 요금제 없이 무료',
            },
            {
              '항목': '주의점',
              'GPT-6.2 Sol': '긴 입력은 더 비쌈',
              'Claude Sonnet 5.5': '외부 지식 혼입 가능',
              'Gemini 3.1 Pro': '프리뷰 모델',
              'Gemini Notebook': '업로드 소스 기반',
            },
          ],
          content: [
            'API 정가(미국 달러, 2026년 12월 13일): [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Google](https://ai.google.dev/gemini-api/docs/pricing). 환각률은 셀에 적힌 모델의 값이며 열의 모델과 다를 수 있습니다.',
          ],
        },
        promptStructure: {
          id: 'extraction-prompt-structure',
          title: '추출 및 요약 프롬프트 작성 방법',
          content: [
            '**문서 유형, 출력 형식, 길이 제약, 명시적 플래그 지시를 지정하는 구조화된 요약 프롬프트는 직접 활용 가능한 출력을 생성합니다; 비구조화된 프롬프트는 중요한 정보를 생략하는 일반적인 단락을 생성합니다.**',
            '[프롬프트 엔지니어링](/ko/prompt-engineering/what-is-prompt-engineering)에서 가장 흔한 실수는 "이것을 요약하십시오"를 완전한 지시로 취급하는 것입니다. 길이, 형식, 관점, 세부 수준에 대해 모델이 만드는 모든 가정은 실제로 필요한 것과 불일치할 수 있습니다.',
          ],
        },
        promptFramework: {
          id: 'five-component-prompt',
          title: '효과적인 추출 프롬프트의 5가지 구성 요소는 무엇입니까?',
          content: '**불량 프롬프트 — 비구조화, 활용 불가능한 일반적 출력 생성:**',
          items: [
            '**역할** — "당신은 [도메인] 전문 분석가입니다."',
            '**소스 지시** — "아래 문서의 정보만 요약하십시오. 외부 지식을 추가하지 마십시오."',
            '**출력 형식** — "다음 섹션이 있는 구조화된 요약을 반환하십시오: [주요 발견], [방법론], [한계], [권장 조치]."',
            '**길이 제약** — "총 최대 300단어."',
            '**불확실성 지시** — "문서의 주장이 모호하거나 다른 단락과 모순되면 [확인 필요]로 표시하십시오."',
          ],
          blockquote: '이 보고서를 요약하십시오.',
          callouts: [
            {
              type: 'note',
              label: '프로 팁',
              text: '요약 프롬프트에 꼭 넣을 핵심 지시: "외부 지식을 추가하지 마십시오. 제공된 문서에서만 요약하십시오." PromptQuorum 테스트에서 이 단일 제약은 모든 모델에서 환각을 ~5%에서 1% 미만으로 줄였습니다.',
            },
          ],
        },
        goodExample: {
          id: 'good-prompt-example',
          title: '잘 구조화된 요약 프롬프트는 어떤 모습입니까?',
          blockquote: '당신은 금융 분석가입니다. 첨부된 Q3 실적 보고서를 문서의 정보만 사용하여 요약하십시오 — 외부 컨텍스트를 추가하지 마십시오. 출력을 다음과 같이 구성하십시오: [수익 및 마진], [부문별 성과], [가이던스 변경], [주요 리스크]. 최대 250단어. 동일 문서의 이전 진술과 모순되는 수치는 [불일치]로 표시하십시오.',
          content: [
            '구조화된 프롬프트는 프레젠테이션에서 직접 활용 가능한 문서를 생성합니다. 개방형 프롬프트는 부문 데이터를 생략하고, 가이던스 변경을 묻어두며 내러티브 단락을 생성합니다.',
          ],
        },
        chunking: {
          id: 'chunking-long-documents',
          title: '컨텍스트 윈도우를 초과하는 문서를 어떻게 처리합니까?',
          content: [
            '약 100만 토큰의 컨텍스트가 있으면 많은 문서는 청킹 없이 들어갑니다. 이를 넘는 문서 모음, 윈도우가 작은 로컬 모델, [중간 정보를 놓치기 쉬운](https://arxiv.org/abs/2307.03172) 긴 문서에는 여전히 필요합니다.',
            '**문서가 컨텍스트 윈도우를 넘으면 구간(예: 500~2,000 토큰)으로 나눠 각각 요약한 뒤 요약을 다시 요약하십시오.** 구조가 분명하면 제목에서, 녹취록과 이메일은 단락에서 나눕니다.',
            '흔한 방식은 세 가지입니다. **Stuff**는 전체 글을 프롬프트 하나에 넣고, **Map-Reduce**는 조각을 따로 요약해 합치며, **Refine**은 첫 요약을 조각마다 갱신합니다.',
            '로컬 모델은 기본 윈도우가 작은 경우가 많습니다. [Ollama 기본값](https://docs.ollama.com/context-length)은 VRAM 24 GiB 미만에서 4k 토큰, 24~48 GiB에서 32k, 48 GiB 이상에서 256k이므로 긴 문서를 요약하기 전에 늘리십시오.',
          ],
          columns: [
            '방법',
            '일관성',
            '최적 용도',
            '트레이드오프',
          ],
          rows: [
            {
              '방법': '주제별 청킹(섹션별)',
              '일관성': '높음',
              '최적 용도': '계약서, 연간 보고서, 학술 논문',
              '트레이드오프': '문서가 잘 구조화되어 있어야 함',
            },
            {
              '방법': '단락별 청킹(500 토큰)',
              '일관성': '보통',
              '최적 용도': '비구조화된 텍스트, 이메일 스레드, 녹취록',
              '트레이드오프': '청크 경계에서 문장이 분할될 수 있음',
            },
            {
              '방법': '중첩 청킹(10~15% 중첩)',
              '일관성': '높음',
              '최적 용도': '컨텍스트가 섹션 경계를 넘는 문서',
              '트레이드오프': '토큰 비용 증가; 약간의 중복',
            },
            {
              '방법': '문장 단위',
              '일관성': '낮음',
              '최적 용도': '최대 세분화',
              '트레이드오프': '맥락이 조각남',
            },
          ],
          callouts: [
            {
              type: 'warning',
              label: '경고',
              text: '윈도우가 커도 모든 구절이 똑같이 주목받는 것은 아닙니다. 중요한 문서는 섹션별로 요약한 뒤 합치십시오.',
            },
          ],
        },
        iterativeSummarisation: {
          id: 'iterative-summarisation',
          title: '반복적 요약 활용 방법',
          content: [
            '**반복적 요약은 첫 요약 뒤에 두 번째 지시를 주는 방식으로, 한 번에 처리할 때 빠진 내용을 찾는 데 도움이 됩니다.**',
            '두 단계 구조:',
          ],
          numberedItems: [
            '**초기 프롬프트:** "문서의 핵심 주장, 데이터, 결론을 요약하십시오. 불확실한 부분은 표시하십시오."',
            '**보완 프롬프트:** "요약을 검토하십시오. 문서에는 있지만 요약에서 빠진 주장을 찾아 지금 추가하십시오."',
          ],
        },
        hallucinationAnalysis: {
          id: 'hallucination-analysis',
          title: 'AI 모델이 여전히 환각을 일으키는 이유',
          content: [
            '**네, AI는 요약할 때도 환각을 일으킵니다. 원문이 프롬프트에 있어도 숫자를 바꾸거나 외부 지식을 더하거나 핵심을 빠뜨릴 수 있습니다.**',
            '언어 모델은 검증된 사실을 조회하지 않고 가장 그럴듯한 다음 토큰을 생성하므로 원문과 학습 지식이 섞일 수 있습니다. 이는 작업 흐름이 대비해야 할 [AI의 한계](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) 중 하나입니다.',
            '[Xu, Jain, Kankanhalli의 2024년 논문](https://arxiv.org/abs/2401.11817)은 대규모 언어 모델의 환각은 완전히 없앨 수 없다고 주장합니다.',
            '흔한 오류 유형:',
          ],
          items: [
            '**혼합 맥락 환각**: 원문의 사실과 학습 데이터의 사실이 섞임',
            '**정보 누락**: 눈에 덜 띄는 위치의 핵심 주장이 빠짐',
            '**사실 불일치**: 숫자나 날짜가 원문과 어긋남',
            '**무관한 정보**: 원문에 없는 맥락이 추가됨',
          ],
          blockquote: '[2025년 Scientific Reports 논문](https://www.nature.com/articles/s41598-025-31075-1)(Liu 외)은 질문·답변 생성, 정렬, 평가(Q-S-E)로 환각을 반복적으로 찾아 고치는 방법을 제안하고 CNN/Daily Mail, PubMed, ArXiv에서 시험했습니다. PromptQuorum으로 한 문서를 여러 모델에 보내 비교하고, 서로 다른 구절부터 원문에서 확인하십시오.',
          callouts: [
            {
              type: 'note',
              label: '알고 계셨나요?',
              text: '두 모델이 일치하면 신뢰도는 높아지지만 증명은 아닙니다. 같은 실수를 할 수 있기 때문입니다. 중요한 숫자는 원문에서 확인하십시오.',
            },
          ],
        },
        evaluationMetrics: {
          id: 'evaluation-metrics',
          title: '평가 지표: ROUGE, BERTScore, HHEM',
          content: [
            '**요약 품질 평가에 일반적으로 사용되는 세 가지 지표: ROUGE, BERTScore, HHEM(Hughes Hallucination Evaluation Model).**',
            'ROUGE는 생성된 요약과 참조 요약 간의 n-gram 중첩을 측정합니다 — 내용 커버리지 비교에 유용하지만 의미론과 사실적 정확성에는 맹점이 있습니다. BERTScore는 BERT 임베딩 간의 코사인 유사도를 사용하여 정확한 단어 일치 대신 의미론적 유사성을 포착합니다. HHEM(Vectara)은 요약의 주장이 소스 문서에 따라 사실인지 측정하는 업계 표준 충실도 지표입니다.',
            '프로덕션 문서 워크플로우의 경우 HHEM 충실도 점수와 완전성 확인을 결합하면 더 종합적인 품질 신호를 얻을 수 있습니다.',
          ],
          columns: [
            '지표',
            '측정 대상',
            '한계',
          ],
          rows: [
            {
              '지표': 'ROUGE',
              '측정 대상': 'n-gram 중첩',
              '한계': '의미를 보지 못함',
            },
            {
              '지표': 'BLEU',
              '측정 대상': 'n-gram 정밀도',
              '한계': '번역용으로 설계',
            },
            {
              '지표': 'BERTScore',
              '측정 대상': '의미 유사도',
              '한계': '참조 필요, 비용 큼',
            },
            {
              '지표': '충실도(HHEM)',
              '측정 대상': '원문과의 일치',
              '한계': '완전성은 측정 안 함',
            },
            {
              '지표': 'G-Eval',
              '측정 대상': '범위, 관련성, 유창성',
              '한계': '평가 모델에 의존',
            },
          ],
        },
        globalContext: {
          id: 'global-context',
          title: '글로벌 및 지역 맥락',
          content: [
            'GDPR에서는 개인정보를 클라우드 API로 보낼 때 보통 처리 위탁 계약(제28조)이 필요하고, EEA 밖 이전에는 법적 근거(제5장)가 필요합니다. 한국의 개인정보 보호법에 따른 위탁·국외 이전 의무도 확인하십시오. [Mistral](https://mistral.ai) 같은 오픈 웨이트 모델을 자체 하드웨어에서 돌리면 모델 제공사에 문서를 보내지 않지만 다른 의무는 남습니다. 법률 자문이 아닙니다.',
            '중국의 [AI 생성 콘텐츠 표시 규정](https://www.chinalawtranslate.com/en/ai-labeling/)은 2025년 9월 1일부터 시행되어, 적용 대상 온라인 서비스 제공자에게 텍스트를 포함한 AI 생성 콘텐츠 표시를 요구합니다. 게시 전에 적용 대상인지 확인하십시오.',
            '일본에서는 경제산업성과 총무성이 AI Guidelines for Business를 공개했습니다. 문서를 사내에 두려면 Qwen3 8B 같은 오픈 모델을 Ollama로 실행할 수 있습니다.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '흔한 실수',
          mistakes: [
            {
              mistake: '법률 문서에 추상적 요약 사용',
              problem: '추상적 요약은 환각을 도입합니다 — 문법적 오류뿐만 아니라 법적 의미를 변경하는 사실적 바꿔 쓰기.',
              fix: '법률 문서, 계약서, 규제 문서에는 항상 추출적 요약이나 소스 인용이 있는 Gemini Notebook 같은 도구를 사용하십시오.',
            },
            {
              mistake: '출력 형식 미지정',
              problem: '"이것을 요약하십시오"는 가변적인 길이, 구조, 깊이를 생성합니다. 얻는 것이 필요한 것과 거의 일치하지 않습니다.',
              fix: '항상 정확한 섹션, 단어 제한, 형식을 지정하십시오. 형식이 중요한 경우 예시 템플릿을 제공하십시오.',
            },
            {
              mistake: '컨텍스트 윈도우 한계 무시',
              problem: '컨텍스트 윈도우를 초과하는 문서를 모델에 입력하면 자동 잘림이 발생합니다 — 모델은 문서의 일부만 처리하고 중요한 섹션을 누락할 수 있습니다.',
              fix: '요약 전에 문서 길이를 확인하십시오. 한계를 초과하는 문서에는 청킹을 사용하십시오.',
            },
            {
              mistake: '충실도 지시 미포함',
              problem: '명시적 소스 고정 지시 없이 모델은 훈련 지식을 문서 내용과 혼합하여 정확해 보이지만 소스에 없는 사실을 포함하는 요약을 생성합니다.',
              fix: '항상 추가하십시오: "문서의 정보만 요약하십시오. 외부 지식을 포함하지 마십시오."',
            },
          ],
        },
        howToStart: {
          id: 'how-to-extract-and-summarise',
          title: 'AI로 문서 추출 및 요약하는 방법',
          numberedItems: [
            '**소스 유형에 따라 도구 선택.** PDF 및 문서에는 Gemini Notebook, 학술 논문에는 Elicit, 실시간 웹 요약에는 Perplexity를 사용하십시오.',
            '**추출 스키마를 미리 정의.** 필요한 컬럼이나 필드와 각 데이터 유형을 모델에게 정확히 알려주십시오.',
            '**Temperature를 0.1~0.3으로 설정.** 낮은 Temperature는 더 결정론적이고 일관된 출력을 생성합니다.',
            '**대용량 문서를 여러 패스로 분할.** 100페이지 이상의 PDF의 경우 25페이지 섹션씩 추출하고 결과를 구조화된 형식으로 저장하십시오.',
            '**주요 추출물을 소스로 검증.** 추출된 데이터의 10~20%를 원본 문서와 무작위로 교차 확인하십시오.',
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'AI가 문서를 요약할 때 환각을 일으키나요?',
              a: '네. 원문이 프롬프트에 있어도 숫자를 바꾸거나 외부 지식을 더하거나 핵심을 빠뜨릴 수 있습니다. 문서 7,700건 이상을 다루는 2026년 11월 30일 Vectara 표의 최저치는 1.8%이며, 여러 현행 대형 모델은 6~11%입니다. 중요한 내용은 원문에서 확인하십시오.',
            },
            {
              q: '추출적 요약과 추상적 텍스트 요약의 차이는 무엇입니까?',
              a: '추출적 요약은 원문 문장을 바꾸지 않고 뽑으므로 새 문장을 더하지 않지만, 선택 과정에서 맥락이 빠질 수 있습니다. 추상적 요약은 압축한 새 문장을 써서 읽기 좋지만 왜곡될 수 있습니다. 법률 문구에는 추출적, 경영진 요약과 연구 종합에는 추상적 요약을 쓰십시오.',
            },
            {
              q: '문서 요약에서 환각이 가장 적은 AI 모델은 무엇입니까?',
              a: '2026년 11월 30일 Vectara 표의 최저치는 finix_s1_32b(Ant Group) 1.8%이고, 이어 GPT-5.4 nano 3.1%, Gemini 2.5 Flash-Lite 3.3%입니다. 현행 대형 모델 중 GPT-6 Sol은 6.5%, Claude Opus 5.5는 9.9%, Gemini 3.1 Pro Preview는 10.4%입니다. 여러분의 문서에서는 순위가 다를 수 있습니다.',
            },
            {
              q: 'AI 요약 도구는 한 번에 얼마나 많은 글을 처리합니까?',
              a: 'API 기준 GPT-6.2 Sol은 105만 토큰, Claude Sonnet 5.5와 Gemini 3.1 Pro는 약 100만 토큰입니다. Anthropic에 따르면 현행 토크나이저에서 100만 토큰은 영어 약 55만 5천 단어입니다. Gemini Notebook(구 NotebookLM)은 소스당 50만 단어, AI 요금제 없이 소스 50개까지입니다. 채팅 앱과 로컬 환경은 훨씬 적을 수 있습니다.',
            },
            {
              q: '문서 요약에는 Gemini Notebook(구 NotebookLM)과 Claude 중 어느 것이 좋습니까?',
              a: '용도가 다릅니다. Gemini Notebook은 업로드한 소스를 바탕으로 답하고 주장을 소스에 연결해 내용 확인에 좋습니다. Claude는 범용 모델이라 종합과 논증에 유연하지만 학습 지식이 섞일 수 있습니다. 추적성은 전자, 분석은 후자입니다.',
            },
            {
              q: '요약의 환각을 줄이려면 어떻게 해야 합니까?',
              a: '(1) "아래 문서에서만 요약하고 외부 지식을 추가하지 마십시오"라고 지시합니다. (2) 설정할 수 있으면 temperature를 낮춥니다. (3) 주장마다 근거 구절을 요청해 확인합니다. (4) 다른 모델과 비교해 확인할 구절을 찾습니다. 위험은 줄지만 사라지지는 않습니다.',
            },
            {
              q: '문서 청킹이란 무엇이며 언제 사용합니까?',
              a: '문서를 나눠 각각 요약한 뒤 합치는 방법입니다. 문서가 컨텍스트 윈도우를 넘거나(로컬은 대형 클라우드 모델의 약 100만 토큰보다 훨씬 작을 수 있습니다) 한 번에 처리하면 내용이 빠질 때 사용합니다. 제목이 있으면 제목에서 나누십시오.',
            },
            {
              q: 'ROUGE와 BERTScore란 무엇이며 어떤 지표를 써야 합니까?',
              a: 'ROUGE는 참조 요약과의 단어열 중첩을 재며 의미와 사실 정확성은 보지 않습니다. BERTScore는 임베딩을 비교해 비슷한 의미를 잡습니다. 둘 다 요약이 맞다는 것을 증명하지 않습니다. 원문이 주장을 뒷받침하는지 보는 HHEM 같은 충실도 검사와 완전성 검사를 더하십시오.',
            },
            {
              q: 'AI는 영어 이외의 문서도 요약할 수 있습니까?',
              a: '네, 현행 대형 모델과 많은 오픈 모델이 한국어 등 여러 언어를 처리하지만 품질은 언어와 모델마다 다릅니다. 자신의 문서로 시험하고 이름, 숫자, 부정 표현을 확인하십시오.',
            },
            {
              q: '개인정보나 기밀 문서를 AI 요약 도구에 보내도 됩니까?',
              a: '먼저 법적 근거와 제공사의 데이터 약관을 확인하십시오. 개인정보 보호법과 GDPR에서는 위탁과 국외 이전 요건을 따져야 합니다. 로컬 모델은 문서를 모델 제공사에 보내지 않지만 다른 의무는 남습니다. 법률 자문이 아닙니다.',
            },
            {
              q: '기업은 어떤 요약 도구를 골라야 합니까?',
              a: '문서에서 출발하십시오. 고정된 소스에 대해 추적 가능한 답이 필요하면 Gemini Notebook, 학술 논문은 Elicit, 자동화는 구조화 출력을 지원하는 모델 API, 사외 반출이 안 되는 데이터는 로컬 모델을 시험하십시오. 정답을 아는 표본으로 비교하십시오.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: '출처 및 추가 읽을거리',
          items: [
            '[Vectara: Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — 리더보드 데이터(2026년 11월 30일)',
            '[Liu et al., Scientific Reports](https://www.nature.com/articles/s41598-025-31075-1) — 환각을 반복적으로 찾아 고치는 방법(Scientific Reports, 2025)',
            '[Xu, Jain, Kankanhalli: Hallucination is Inevitable](https://arxiv.org/abs/2401.11817) — 환각을 완전히 없앨 수 없는 이유(2024)',
            '[Liu et al.: Lost in the Middle](https://arxiv.org/abs/2307.03172) — 긴 입력에서 위치의 영향',
            '[SEI/CMU: Evaluating LLMs for Text Summarization](https://www.sei.cmu.edu/blog/evaluating-llms-for-text-summarization-introduction/) — LLM 요약 평가 프레임워크',
            '[Google: Gemini Notebook Help](https://support.google.com/notebooklm/answer/16213268) — 요금제별 소스 한도',
            '[Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — 현행 모델과 가격',
            '[Ollama: Context length](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트 길이',
            '[China Law Translate: AI labelling measures](https://www.chinalawtranslate.com/en/ai-labeling/) — 중국의 AI 콘텐츠 표시 규정',
          ],
        },
      },
    },
};
