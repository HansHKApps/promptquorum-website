// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: control-the-output
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { authorPerson } from "@/lib/author";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('control-the-output');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-en.webp',
      title: 'Control the Output: JSON Schema Compliance, Constrained Decoding, and Format Selection',
      intro: "**Schema-constrained output makes a completed, non-refused response follow your JSON Schema. When OpenAI introduced Structured Outputs in August 2024, it reported 100% on its complex-schema eval for gpt-4o-2024-08-06, against under 40% for gpt-4-0613. Refusals, cut-off responses and wrong values can still happen, so your code has to check for them.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 min read",

      seoTitle: 'Control AI Output Format & Schema Compliance (2026)',

      metaDescription: "Control LLM output with structured outputs and constrained decoding: API parameters for OpenAI, Claude, Gemini and Ollama, limits and checks.",

      ogTitle: "Control LLM Output: JSON Schema and Constrained Decoding",
      ogDescription: "A prompt alone does not guarantee a format. Schema-constrained output covers completed responses. Parameters, limits and checks.",
      twitterTitle: 'Control AI Output: JSON, Temperature & Stop Sequences (2026)',
      twitterDescription: "Structured outputs make completed responses follow your schema. Refusals, cut-offs and wrong values still need checks.",

      educationalLevel: 'Beginner',
      audience: 'Developers building production LLM pipelines that require structured output',
      toc: [
        { label: 'What Are the Three Levels of Output Control?', anchor: 'three-levels' },
        { label: "Which API Parameter Enforces a Schema?", anchor: 'api-parameters' },
        { label: 'How Do You Control Output Format via Prompt Engineering?', anchor: 'prompt-engineering' },
        { label: 'What Does a Good Structured Output Prompt Look Like?', anchor: 'good-prompt' },
        { label: 'Which Output Format Rules Apply to Each Model?', anchor: 'model-rules' },
        { label: 'Which Sampling Parameters Control Output Generation?', anchor: 'sampling-parameters' },
        { label: 'What\'s the Trade-off Between Reasoning and Format?', anchor: 'reasoning-tradeoff' },
        { label: "How Do You Design a Good Schema?", anchor: 'schema-design' },
        { label: 'How Do the Top Models Compare on Output Format Control?', anchor: 'model-comparison' },
        { label: 'How Do Stop Sequences and Negative Constraints Differ?', anchor: 'stop-sequences' },
        { label: 'What Are the Global and Regional Considerations?', anchor: 'global-regional' },
        { label: 'Key Takeaways', anchor: 'key-takeaways' },
        { label: 'How to Control AI Output Format (Step by Step)', anchor: 'how-to' },
        { label: 'Common Mistakes', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Sources', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Control the Output: JSON Schema Compliance, Constrained Decoding, and Format Selection',
        description: "Control LLM output with structured outputs and constrained decoding: API parameters for OpenAI, Claude, Gemini and Ollama, limits and checks.",
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['output control', 'constrained decoding', 'JSON schema', 'structured output', 'temperature', 'top-p', 'sampling parameters', 'prompt engineering'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Control the Output: Key Topics',
        'description': 'Core concepts for managing structured output from AI models',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'The Three Levels of Output Control', 'description': 'Prompt-based, schema-based, and constrained decoding approaches with trade-offs' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Output Format Control via Prompts', 'description': 'Model-specific techniques for achieving JSON compliance without constrained decoding' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Sampling Parameters', 'description': 'Temperature, Top-P, Top-K, max_tokens, and penalty parameters explained' },
          { '@type': 'ListItem', 'position': 4, 'name': 'The Reasoning-Format Trade-off', 'description': 'Understanding accuracy reduction from constrained decoding and two-stage solutions' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Stop Sequences and Constraints', 'description': 'Using API-level constraints and negative instructions to control output boundaries' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: 'What Are the Three Levels of Output Control?',
          snippets: [
            { type: 'in-one-sentence', text: 'Output control comes in three levels — prompt instructions, structured schemas, and constrained decoding — and the level should match the task rather than always defaulting to the strictest one.' },
            { type: 'in-plain-terms', text: 'Think of it as how tightly you hold the steering wheel. A plain instruction is fine for most trips. A schema keeps you in lane when the format really matters. Constrained decoding welds the wheel in place: safe, but the model can no longer steer around a problem.' },
          ],
          content: [
            'Output control operates at three distinct levels — prompt-based, schema-based, and constrained decoding — each offering progressively stronger format guarantees at progressively higher trade-offs against reasoning quality.',
            "Prompt-based formatting instructs the model in natural language (\"Return JSON with fields: name, email, score\"). It often works, but nothing enforces field names or types, so your code needs error handling. Function calling / tool use describes the structure formally; without strict mode the schema is a strong hint. Constrained decoding masks tokens that would break the schema, so a completed response matches it. A refusal or a response cut off by the token limit can still fail.",
            "The two-stage approach lets a model such as Claude Opus 5.5 (Anthropic) or GPT-6.3 Astra (OpenAI) reason without constraints in Stage 1, then passes the text to a second, constrained call in Stage 2. The second call can go to a small structuring model such as Osmosis-Structure-0.6B, which its developer says was trained on about 500,000 examples.",
          ],
          columns: ["Level", "Format Guarantee", "Reasoning Impact", "Best For"],
          rows: [
            { "Level": "Prompt-based (\"return JSON\")", "Format Guarantee": "Not guaranteed", "Reasoning Impact": "None", "Best For": "Prototyping; simple pipelines" },
            { "Level": "Function calling without strict mode", "Format Guarantee": "Not guaranteed", "Reasoning Impact": "Usually small", "Best For": "Tool selection; agent loops" },
            { "Level": "Constrained decoding (strict)", "Format Guarantee": "Schema, if the response completes", "Reasoning Impact": "Possible; test on your task", "Best For": "Data extraction; high-volume pipelines" },
            { "Level": "Two-stage (free-form → constrained call)", "Format Guarantee": "Schema, in Stage 2", "Reasoning Impact": "Stage 1 unconstrained", "Best For": "Complex reasoning + fixed format" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "Which API Parameter Enforces a Schema?",
          content: [
            "Each provider names the setting differently. All of the options below take a JSON Schema, with provider-specific limits.",
          ],
          columns: ["API", "Parameter", "Note"],
          rows: [
            { "API": "OpenAI Responses API", "Parameter": "`text.format` with `strict: true`", "Note": "Chat Completions uses `response_format`" },
            { "API": "Claude API", "Parameter": "`output_config.format`", "Note": "`strict: true` covers tool inputs" },
            { "API": "Gemini Interactions API", "Parameter": "`response_format` with `schema`", "Note": "Set `mime_type` to `application/json`" },
            { "API": "Ollama", "Parameter": "`format`", "Note": "The docs say Ollama Cloud does not support it" },
            { "API": "vLLM", "Parameter": "`structured_outputs`", "Note": "`guided_json` was removed in v0.12.0" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: 'How Do You Control Output Format via Prompt Engineering?',
          content: [
            "Explicit output schema instructions are the simplest starting point: they need no special API feature, but nothing enforces them. State the field names, types and allowed values, and say that only the object should be returned.",
            "Starting points to test: for Claude Opus 5.5, put the format inside XML tags, as Anthropic's prompting guides suggest. For GPT-6.3 Astra, use numbered format rules next to the input. For Gemini 4, state the schema at the start and repeat it at the end of a long prompt. Measure each variant on your own inputs.",
          ],
        },

        badPrompt: {
          content: ['**Bad Prompt — unstructured, no format specification:**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "What Does a Good Structured Output Prompt Look Like (Claude)?",
          content: ['**Good Prompt — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'The XML-structured prompt anchors the output format contract while preserving free reasoning inside the `<task>` block. No constrained decoding required — Claude Opus 5 complies in over 93% of production calls with this structure.',
          ],
        },

        goodPromptGPT: {
          title: "What Does a Good Structured Output Prompt Look Like (GPT)?",
          content: ["**Good Prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: 'Which Output Format Rules Apply to Each Model?',
          content: ['Each major LLM has distinct structural preferences for output format compliance:'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — XML tags such as `<output_format>`; for a schema guarantee use `output_config.format`, not a prefilled reply (prefill returns an error)",
            "**GPT-6.3 Astra (OpenAI)** — Numbered format rules; for a schema guarantee use `text.format` in the Responses API with `strict: true`",
            "**Gemini 4 (Google DeepMind)** — Short, explicit schema; for enforcement pass a JSON Schema in `response_format`",
            "**Local models via Ollama** (for example Llama, Qwen or Mistral) — Pass the schema in `format` and also describe it in the prompt, as the Ollama docs advise",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: 'Which Sampling Parameters Control Output Generation?',
          content: [
            'Temperature (T), Top-P, Top-K, max_tokens, frequency_penalty, and presence_penalty are six independent parameters that jointly determine output length, randomness, and repetition — and must be set consistently, not in conflict.',
            'Temperature (T) scales the softmax output distribution: at T = 0.0 the model always selects the highest-probability token (deterministic); at T = 2.0 the distribution is nearly flat and output becomes incoherent. Top-P (nucleus sampling) selects from the smallest set of tokens whose cumulative probability reaches P — at Top-P = 0.9 the model considers only the tokens covering the top 90% of the probability mass. Top-K restricts generation to the K highest-probability tokens at each step; Top-K = 1 is equivalent to greedy decoding.',
            'The softmax with temperature formula: P(token) = exp(logit / T) / sum(exp(logits / T)). As T approaches 0, the highest-logit token approaches probability 1.0. As T approaches infinity, all tokens approach equal probability.',
            "Not every model accepts these settings. Anthropic's migration guide for Claude Opus 5.5 says to omit `temperature`, `top_p` and `top_k`, and Microsoft's Azure OpenAI documentation lists `temperature`, `top_p` and both penalties as unsupported for reasoning models. Check the API reference of your model before you rely on the table below.",
          ],
          columns: ['Parameter', 'Range', 'Focused / Factual', 'Creative / Diverse'],
          rows: [
            { Parameter: 'Temperature (T)', Range: '0.0–2.0', 'Focused / Factual': '0.0–0.3', 'Creative / Diverse': '0.7–1.0' },
            { Parameter: 'Top-P', Range: '0.0–1.0', 'Focused / Factual': '0.3–0.5', 'Creative / Diverse': '0.9–1.0' },
            { Parameter: 'Top-K', Range: '1–vocab size', 'Focused / Factual': '10–20', 'Creative / Diverse': '50–100' },
            { Parameter: 'max_tokens', Range: 'task-dependent', 'Focused / Factual': '256–512', 'Creative / Diverse': '2,048–8,192' },
            { Parameter: 'frequency_penalty', Range: '-2.0 to 2.0', 'Focused / Factual': '0.3–0.5 (reduce repetition)', 'Creative / Diverse': '0.0–0.2' },
            { Parameter: 'presence_penalty', Range: '-2.0 to 2.0', 'Focused / Factual': '0.0–0.2', 'Creative / Diverse': '0.5–0.8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**Critical rule:** Do not set both Temperature and Top-P to high values simultaneously. Temperature scales the full distribution first; Top-P then samples from the already-scaled top-probability mass. Combining T = 1.5 and Top-P = 0.95 produces output more erratic than either parameter alone — the two parameters are designed to be used as alternatives, not stacked.',
            '`frequency_penalty` reduces the probability of tokens proportional to how many times they have already appeared — positive values eliminate repetitive phrasing; negative values actively encourage repetition. `presence_penalty` applies a flat one-time penalty to any token that has appeared at all, regardless of frequency — it pushes the model to introduce new vocabulary and topics rather than repeating existing ones.',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: 'What\'s the Trade-off Between Reasoning Quality and Output Format Guarantees?',
          content: [
            "Forcing JSON can cost accuracy. In a run on the BFCL function-calling benchmark with gpt-4o, BoundaryML (maker of BAML, which sells an alternative parsing approach) reported 93.63% for free-form output parsing against 91.37% for OpenAI's strict function calling. The authors say they have not re-run these numbers.",
            "The mechanism: constrained decoding masks tokens that do not fit the current schema position. If a schema says integer and the correct value is `51.7`, the model can only return a whole number: valid JSON, wrong value. Reasoning written inside a JSON string also has to be escaped. If you use one call, put a reasoning field before the answer field so the model can think first.",
            "A common setup for tasks that need both reasoning and a fixed format: (1) **Stage 1** — Send the task without constraints: \"Analyse this and explain your reasoning.\" (2) **Stage 2** — Pass the Stage 1 text to a small model with a strict schema: \"Extract the key data from this analysis and return it in this JSON schema.\"",
            "This keeps Stage 1 free and applies the schema only in Stage 2. It adds a second call, and that call can still copy a value wrongly, so compare results on a test set.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "How Do You Design a Schema a Model Can Fill Correctly?",
          content: [
            "A valid object can still hold wrong values. These design points reduce that risk:",
          ],
          items: [
            "**Reasoning before verdict** — place a short `reasoning` field before the label or score",
            "**Allow unknown** — let a field be `null` so the model does not have to invent a value",
            "**Plain names, short enums** — use clear field names and only the choices your code handles",
            "**Check the supported subset** — Claude, for example, does not support recursive schemas or `oneOf`",
            "**Validate after parsing** — check refusal and stop reason, then ranges and business rules in code",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: 'How Do the Top Models Compare on Output Format Control?',
          content: [
            'Tested in [PromptQuorum](https://www.promptquorum.com/) — 30 output control prompts dispatched across three models: Claude Opus 5 achieved 93% JSON compliance using XML-tagged format instructions without constrained decoding. GPT-5.6 achieved 89% compliance using numbered format rules. Gemini 3.1 Pro achieved 91% compliance with schema stated at both start and end. All three models produced shorter, less complete reasoning when `strict: true` constrained decoding was enabled — consistent with the 2.26-point accuracy drop observed on the BFCL benchmark.',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: 'How Do Stop Sequences and Negative Constraints Differ?',
          content: [
            'Stop sequences — tokens that immediately terminate model output upon generation — are the most deterministic output control mechanism: the model halts the instant the specified string appears, regardless of remaining context.',
            'Stop sequences are passed as an array of strings in the API call (`stop` parameter in OpenAI, `stop_sequences` in Anthropic). Common production uses:',
            "Support differs: some current models and endpoints do not accept stop sequences, so check the API reference of the model you call.",
          ],
          items: [
            '`["###"]` — terminates generation after a structured section marker, preventing continuation into irrelevant content',
            '`["</output>"]` — terminates after a closing XML tag, ensuring only the tagged content is returned',
            '`["\n\n"]` — limits output to a single paragraph for classification or short-answer tasks',
            '`["Human:", "User:"]` — prevents the model from hallucinating a simulated conversation continuation',
          ],
        },

        stopSequencesConclusion: {
          content: [
            'Negative constraints in the prompt body — "Do not include explanations", "No markdown", "Do not add introductory sentences" — reduce unwanted output patterns but cannot guarantee compliance the way stop sequences can. Use both: stop sequences for structural termination, negative constraints for content shaping.',
          ],
        },

        formatChoices: {
          title: 'Which Output Format Should You Use for Production Pipelines?',
          content: [
            "JSON is a common choice for production pipelines because it maps directly to API objects, arrays and typed data. Forcing it through constrained decoding can change answer quality, so format selection is an architecture decision.",
            "TOON (Token-Oriented Object Notation) is a compact encoding of the JSON data model meant for model input. Its authors advise it for uniform lists of objects, not for deeply nested data. You can encode input as TOON and still request JSON output with a schema.",
          ],
          columns: ['Output Format', 'Use Case', 'Notes'],
          rows: [
            { 'Output Format': 'JSON', 'Use Case': 'APIs, pipelines, document stores', 'Notes': 'Native structured output support across all major providers' },
            { 'Output Format': 'JSONL', 'Use Case': 'Event streams, batch processing', 'Notes': 'One JSON object per line; suits streaming and logging' },
            { 'Output Format': 'CSV', 'Use Case': 'Legacy system integration', 'Notes': 'Simpler but no nested structure; good for tabular data' },
            { 'Output Format': 'YAML', 'Use Case': 'Configuration artefacts', 'Notes': 'Human-readable; used in CI/CD and infrastructure contexts' },
            { 'Output Format': 'XML', 'Use Case': 'Enterprise integration', 'Notes': 'Verbose; preferred by Claude for prompt structure, not for output' },
            { 'Output Format': 'Markdown', 'Use Case': 'Human-readable reports, documentation', 'Notes': 'Poor for downstream parsing; best for human consumers' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: 'What Are the Global and Regional Considerations for Output Control?',
          content: [
            "Teams that process personal data in the EU need a lawful basis under Article 6 GDPR and should apply data protection by design (Article 25) when they choose which fields an output schema contains. Article 22 covers decisions based solely on automated processing that have legal or similarly significant effects, which matters if structured output feeds scoring or eligibility decisions.",
            "To keep inference on your own servers, open-weight models, including Mistral's, can run in vLLM with JSON Schema constraints (the `structured_outputs` field) or in Ollama. Self-hosting controls where data is processed; it does not by itself make a system GDPR compliant.",
            "Qwen (Alibaba) and DeepSeek publish open-weight models that can run on local infrastructure; China's Interim Measures for Generative AI (2023) govern services offered to the public there. For self-hosted setups anywhere, including Ollama deployments in Japan, libraries such as Outlines and XGrammar provide constrained decoding. This section is general information, not legal advice.",
          ],
        },

        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            "OpenAI reported under 40% for gpt-4-0613 and 100% for gpt-4o-2024-08-06 with Structured Outputs on its complex-schema eval (August 2024)",
            "BoundaryML reported 91.37% for strict function calling vs. 93.63% for free-form parsing (gpt-4o, BFCL), so test constrained output on your own task",
            'Do not combine high Temperature and high Top-P simultaneously — they compound to produce output more erratic than either parameter alone',
            "`frequency_penalty` and `presence_penalty` (-2.0 to 2.0) reduce repetition, but several reasoning models do not accept them",
            "Stop sequences end generation at API level; a negative constraint in the prompt is only an instruction the model may miss",
            "Where a model accepts temperature: 0.0–0.3 for factual tasks, 0.7–1.0 for creative tasks; values above 1.2 risk incoherent output",
            'Claude Opus 5 achieves 93% JSON compliance with XML-tagged format prompts; GPT-5.6 achieves 89% with numbered format rules — both without constrained decoding',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Common Mistakes With Output Control',
          mistakes: [
            {
              mistake: 'Setting both Temperature and Top-P to high values',
              problem: 'They compound — T=1.5 + Top-P=0.95 produces more erratic output than either alone.',
              fix: 'Use one or the other as your primary randomness control, not both.'
            },
            {
              mistake: 'Forcing JSON on complex reasoning tasks',
              problem: "Constrained decoding can lower accuracy, because the model may only choose tokens that fit the schema.",
              fix: 'Use the two-stage approach instead: free-form reasoning first, then structured extraction.'
            },
            {
              mistake: 'Writing "return JSON" without showing the exact schema',
              problem: 'The model guesses field names, types, and nesting — producing invalid or malformed JSON.',
              fix: 'Always provide the complete schema with field types and enum values.'
            },
            {
              mistake: 'Relying on prompt-body negative constraints for critical formatting',
              problem: '"Do not include markdown" can be ignored by the model, especially under high Temperature.',
              fix: "Use stop sequences or a schema at API level where your model supports them."
            },
            {
              mistake: 'Copy-pasting Temperature settings between models',
              problem: "The same value does not behave the same on two models, and some current models reject the parameter.",
              fix: 'Test each parameter setting per model in your production pipeline.'
            }
          ],
        },

        relatedReading: {
          title: 'Related Reading',
          items: [
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — foundational principles behind structured AI instruction design',
            '[Temperature and Top-P Explained](/prompt-engineering/temperature-and-top-p-control-ai-creativity) — deep dive into the two primary randomness parameters',
            '[Write Better Code With AI](/prompt-engineering/write-better-code-with-ai) — applying output control techniques in code generation workflows',
            'Tool Use and Function Calling — structured output via tool definitions and function schemas',
            '[Tokens & Token Economics](/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — understanding token costs for constrained decoding and two-stage pipelines',
            'Error Handling in LLM Applications — detecting and recovering from malformed output in production systems',
            '[Prompts for Reliable Structured Data](/prompt-engineering/prompts-for-reliable-structured-data)',
            "[Structured Output and JSON Mode](/prompt-engineering/structured-output-and-json-mode) — JSON mode compared with schema-constrained output",
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'How to Control AI Output Format',
          numberedItems: [
            '**Always specify your desired output format explicitly in the prompt.** Instead of \'summarize this\', say: \'Summarize as a bulleted list of 5–7 items, each 1–2 sentences. Use active voice. Do not include opinions.\' Be specific about structure: bullets, tables, JSON, markdown, plain text.',
            "**Use a JSON Schema to enforce structured output when the API offers it (OpenAI, Anthropic, Gemini).** Define field names, types, required fields and enum values. In strict mode, a completed response follows the schema; still check for refusals and cut-off output.",
            '**Provide an example of the exact output format you want.** Show the model a concrete example: \'Format like this: { "topic": "...", "key_points": [...], "confidence": "high|medium|low" }.\' Examples are more powerful than descriptions alone.',
            '**Use constraint-based language: \'You must X, you must not Y, always Z.\'** Avoid soft language (\'try to\', \'aim to\'). Say: \'Return exactly 3 steps, no more, no fewer. Do not use technical jargon. Always include a warning if the recommendation has limitations.\'',
            '**Test your output format specification on one example before running it at scale.** Generate one output, check if it matches your spec, adjust the prompt if needed. This prevents discovering formatting problems after processing 100 items.',
          ],
        },

        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'What is the difference between Temperature and Top-P in LLMs?',
              a: 'Temperature (T) scales the entire softmax probability distribution of next-token predictions: T = 0.0 always selects the highest-probability token (deterministic); T = 1.0 preserves the natural distribution; T = 2.0 flattens it toward randomness. Top-P (nucleus sampling) then selects from the smallest set of tokens whose cumulative probability reaches P — at Top-P = 0.9 only the top 90% cumulative probability mass is eligible. They control different aspects of generation and should not both be set to high values simultaneously, as they compound erratic output.',
            },
            {
              q: 'Does forcing JSON output reduce AI response quality?',
              a: "It can. BoundaryML, which sells an alternative parsing approach, reported 93.63% accuracy for free-form output parsing against 91.37% for OpenAI's strict function calling on BFCL with gpt-4o, a 2.26-point gap that it has not re-run since. Constrained decoding blocks tokens that would break the schema, even when another token would give a better answer. For reasoning-heavy tasks, test a two-stage setup.",
            },
            {
              q: 'What is constrained decoding and how does it guarantee JSON output?',
              a: "Constrained decoding checks at each generation step which tokens can still lead to output that matches the schema and masks the rest. A completed response therefore matches the schema; refusals and cut-off responses are the exceptions. OpenAI offers this through `text.format` (Responses API) or `response_format` (Chat Completions) with `strict: true`. Claude offers `output_config.format` for the reply and `strict: true` for tool inputs, and both can be combined.",
            },
            {
              q: 'What output format should I use for production LLM pipelines?',
              a: "JSON is the usual choice because it maps to typed API objects and the large providers can constrain it with a schema. Use JSONL for event streams and batch processing, and CSV for systems that expect tables. XML tags are useful to structure a prompt, but are harder to validate as output.",
            },
            {
              q: 'How do stop sequences differ from negative constraints in prompts?',
              a: 'Stop sequences are enforced at the API/inference level — the model halts generation the instant the specified string is generated, where the model and endpoint support them. Negative constraints in the prompt body ("Do not include explanations", "No markdown") instruct the model to avoid certain outputs but are not binding — a model may still violate them, particularly under high Temperature settings or long-context drift. Use both: stop sequences for structural termination guarantees, negative constraints for shaping content style and reducing unwanted output patterns.',
            },
            {
              q: "How do I test prompts that rely on structured outputs?",
              a: "Parse and validate every response against the schema in code. Keep a fixed test set with normal and edge cases, such as empty, very long or off-topic input. Check the stop reason or status for refusals and cut-off output, compare field values with expected answers, and re-run the set whenever the model, prompt or schema changes.",
            },
            {
              q: "Which tools enforce a JSON schema on LLM output?",
              a: "Hosted APIs: OpenAI Structured Outputs, Claude structured outputs and Gemini `response_format`. Self-hosted: vLLM `structured_outputs`, the Ollama `format` parameter and libraries such as Outlines or XGrammar. Pydantic (Python) and Zod (TypeScript) help you define the schema and validate the reply.",
            },
            {
              q: "Does constrained decoding make my pipeline GDPR compliant?",
              a: "No. It only controls the form of the output. If prompts or outputs contain personal data, you still need a lawful basis (Article 6), a processing agreement with a provider acting as processor (Article 28) and safeguards for transfers outside the EU. Self-hosting is one option, not automatic compliance. This is not legal advice.",
            },
            {
              q: "Is structured output suitable for small and mid-sized companies?",
              a: "It fits repetitive work such as document processing, ticket sorting or ERP imports, where software reads the result. Start with one schema, validate every reply in code and let a person review results that affect customers, money or legal matters.",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Sources & Further Reading',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — official guide: `text.format`, `response_format`, strict mode, refusals and incomplete output",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — August 2024 announcement with the complex-schema eval results",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, strict tool use and schema limits",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — removed sampling parameters and prefill",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — unsupported parameters for reasoning models",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — schema output in the Gemini API",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — the `format` parameter for local models",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — constrained output on self-hosted servers",
            "[TOON format](https://github.com/toon-format/toon) — the format definition and when not to use it",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — model card",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — BFCL comparison by the maker of BAML",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — format selection for LLM pipelines",
          ],
        },

      },
    },

    de: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniken',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-de.webp',
      title: 'KI-Ausgaben kontrollieren: JSON-Schema-Compliance, Constrained Decoding und Formatauswahl',
      intro: "**Schema-gebundene Ausgabe sorgt dafür, dass eine vollständige, nicht verweigerte Antwort Ihrem JSON Schema folgt. Zur Einführung von Structured Outputs im August 2024 meldete OpenAI in seinem Test mit komplexen Schemata 100 % für gpt-4o-2024-08-06 gegenüber unter 40 % für gpt-4-0613. Verweigerungen, abgeschnittene Antworten und falsche Werte sind weiterhin möglich, deshalb muss Ihr Code sie prüfen.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 Min. Lesezeit",

      seoTitle: 'KI-Ausgabe kontrollieren: JSON-Schema & Decoding (2026)',
      metaDescription: "LLM-Ausgaben mit Structured Outputs und Constrained Decoding steuern: API-Parameter für OpenAI, Claude, Gemini und Ollama, Grenzen und Prüfungen.",

      ogTitle: "LLM-Ausgaben steuern: JSON Schema und Constrained Decoding",
      ogDescription: "Ein Prompt allein garantiert kein Format. Schema-gebundene Ausgabe gilt für vollständige Antworten. Parameter, Grenzen und Prüfungen.",
      twitterTitle: 'KI-Ausgabe kontrollieren: JSON, Temperatur & Stop-Sequenzen (2026)',
      twitterDescription: "Structured Outputs binden vollständige Antworten an Ihr Schema. Verweigerungen, Abbrüche und falsche Werte müssen Sie weiter prüfen.",

      educationalLevel: 'Beginner',
      audience: 'Entwickler, die produktive LLM-Pipelines mit strukturierten Ausgaben aufbauen',
      toc: [
        { label: 'Was sind die drei Ebenen der Ausgabekontrolle?', anchor: 'three-levels' },
        { label: "Welcher API-Parameter erzwingt ein Schema?", anchor: 'api-parameters' },
        { label: 'Wie steuert man das Ausgabeformat per Prompt Engineering?', anchor: 'prompt-engineering' },
        { label: 'Wie sieht ein guter Structured-Output-Prompt aus?', anchor: 'good-prompt' },
        { label: 'Welche Ausgabeformat-Regeln gelten für jedes Modell?', anchor: 'model-rules' },
        { label: 'Welche Sampling-Parameter steuern die Ausgabegenerierung?', anchor: 'sampling-parameters' },
        { label: 'Was ist der Trade-off zwischen Reasoning-Qualität und Formatgarantie?', anchor: 'reasoning-tradeoff' },
        { label: "Wie entwirft man ein gutes Schema?", anchor: 'schema-design' },
        { label: 'Wie schneiden die Top-Modelle bei Ausgabe-Kontrolle ab?', anchor: 'model-comparison' },
        { label: 'Wie unterscheiden sich Stop Sequences und negative Constraints?', anchor: 'stop-sequences' },
        { label: 'Globale und regionale Aspekte der Ausgabekontrolle', anchor: 'global-regional' },
        { label: 'Zusammenfassung', anchor: 'key-takeaways' },
        { label: 'KI-Ausgabeformat kontrollieren (Schritt für Schritt)', anchor: 'how-to' },
        { label: 'Häufige Fehler', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Quellen', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'KI-Ausgaben kontrollieren: JSON-Schema-Compliance, Constrained Decoding und Formatauswahl',
        description: "LLM-Ausgaben mit Structured Outputs und Constrained Decoding steuern: API-Parameter für OpenAI, Claude, Gemini und Ollama, Grenzen und Prüfungen.",
        url: 'https://www.promptquorum.com/de/prompt-engineering/control-the-output',
        inLanguage: 'de',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'de'),
        keywords: ['Ausgabekontrolle', 'Constrained Decoding', 'JSON-Schema', 'Strukturierter Output', 'Temperature', 'Top-P', 'Sampling-Parameter', 'Prompt Engineering'],
        about: [
          { '@type': 'Thing', name: 'Constrained Decoding' },
          { '@type': 'Thing', name: 'JSON-Schema-Compliance' },
          { '@type': 'Thing', name: 'Sampling-Parameter' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'de',
        name: 'KI-Ausgaben kontrollieren: Kernthemen',
        description: 'Kernkonzepte zur Steuerung strukturierter Ausgaben von KI-Modellen',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Die drei Ebenen der Ausgabekontrolle', description: 'Prompt-basierte, schema-basierte und Constrained-Decoding-Ansätze mit ihren Trade-offs' },
          { '@type': 'ListItem', position: 2, name: 'Ausgabeformat-Kontrolle per Prompt Engineering', description: 'Modellspezifische Techniken für JSON-Compliance ohne Constrained Decoding' },
          { '@type': 'ListItem', position: 3, name: 'Sampling-Parameter', description: 'Temperature, Top-P, Top-K, max_tokens und Penalty-Parameter erklärt' },
          { '@type': 'ListItem', position: 4, name: 'Der Reasoning-Format-Trade-off', description: 'Genauigkeitsverlust durch Constrained Decoding und zweistufige Lösungen' },
          { '@type': 'ListItem', position: 5, name: 'Stop Sequences und Constraints', description: 'API-Level-Constraints und negative Anweisungen zur Steuerung von Ausgabegrenzen' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: 'Was sind die drei Ebenen der Ausgabekontrolle?',
          snippets: [
            { type: 'in-one-sentence', text: 'Ausgabekontrolle gibt es in drei Stufen — Prompt-Anweisungen, strukturierte Schemata und Constrained Decoding — und die Stufe sollte zur Aufgabe passen, statt standardmäßig immer die strengste zu wählen.' },
            { type: 'in-plain-terms', text: 'Stellen Sie es sich vor wie den Griff ums Lenkrad. Für die meisten Fahrten genügt eine einfache Anweisung. Ein Schema hält Sie in der Spur, wenn das Format wirklich zählt. Constrained Decoding schweißt das Lenkrad fest: sicher, aber das Modell kann Problemen nicht mehr ausweichen.' },
          ],
          content: [
            'Ausgabekontrolle funktioniert auf drei unterschiedlichen Ebenen — prompt-basiert, schema-basiert und Constrained Decoding — wobei jede Ebene progressiv stärkere Formatgarantien bei progressiv höheren Trade-offs gegenüber der Reasoning-Qualität bietet.',
            "Prompt-basierte Formatierung weist das Modell in natürlicher Sprache an (\"Return JSON with fields: name, email, score\"). Das klappt oft, aber nichts erzwingt Feldnamen oder Typen, deshalb braucht Ihr Code eine Fehlerbehandlung. Function Calling / Tool Use beschreibt die Struktur formal; ohne Strict Mode bleibt das Schema ein starker Hinweis. Constrained Decoding maskiert Tokens, die das Schema verletzen würden, sodass eine vollständige Antwort passt. Eine Verweigerung oder eine am Token-Limit abgeschnittene Antwort kann trotzdem scheitern.",
            "Beim zweistufigen Ansatz denkt ein Modell wie Claude Opus 5.5 (Anthropic) oder GPT-6.3 Astra (OpenAI) in Stufe 1 ohne Vorgaben; in Stufe 2 geht der Text an einen zweiten, schema-gebundenen Aufruf. Dafür kommt auch ein kleines Strukturierungsmodell wie Osmosis-Structure-0.6B infrage, das laut Entwickler mit rund 500.000 Beispielen trainiert wurde.",
            'In einem Satz: Passen Sie den Grad der Ausgabeeinschränkung an die Aufgabe an — verwenden Sie Constrained Decoding nur, wenn Formatkorrektheit wichtiger ist als Reasoning-Tiefe.',
          ],
          columns: ["Ebene", "Formatgarantie", "Reasoning-Einfluss", "Am besten geeignet für"],
          rows: [
            { "Ebene": "Prompt-basiert (\"return JSON\")", "Formatgarantie": "Nicht garantiert", "Reasoning-Einfluss": "Keiner", "Am besten geeignet für": "Prototyping; einfache Pipelines" },
            { "Ebene": "Function Calling ohne Strict Mode", "Formatgarantie": "Nicht garantiert", "Reasoning-Einfluss": "Meist gering", "Am besten geeignet für": "Tool-Auswahl; Agenten-Schleifen" },
            { "Ebene": "Constrained Decoding (strict)", "Formatgarantie": "Schema, wenn Antwort vollständig", "Reasoning-Einfluss": "Möglich; eigene Aufgabe testen", "Am besten geeignet für": "Datenextraktion; hohe Volumen" },
            { "Ebene": "Zweistufig (Freitext → gebundener Aufruf)", "Formatgarantie": "Schema in Stufe 2", "Reasoning-Einfluss": "Stufe 1 ohne Vorgaben", "Am besten geeignet für": "Komplexes Reasoning + festes Format" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "Welcher API-Parameter erzwingt ein Schema?",
          content: [
            "Jeder Anbieter benennt die Einstellung anders. Alle Optionen unten nehmen ein JSON Schema entgegen, mit anbieterspezifischen Grenzen.",
          ],
          columns: ["API", "Parameter", "Hinweis"],
          rows: [
            { "API": "OpenAI Responses API", "Parameter": "`text.format` mit `strict: true`", "Hinweis": "Chat Completions nutzt `response_format`" },
            { "API": "Claude API", "Parameter": "`output_config.format`", "Hinweis": "`strict: true` gilt für Tool-Eingaben" },
            { "API": "Gemini Interactions API", "Parameter": "`response_format` mit `schema`", "Hinweis": "`mime_type` auf `application/json` setzen" },
            { "API": "Ollama", "Parameter": "`format`", "Hinweis": "Laut Doku nicht in Ollama Cloud unterstützt" },
            { "API": "vLLM", "Parameter": "`structured_outputs`", "Hinweis": "`guided_json` wurde in v0.12.0 entfernt" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: 'Wie steuert man das Ausgabeformat per Prompt Engineering?',
          content: [
            "Explizite Schema-Anweisungen im Prompt sind der einfachste Einstieg: Sie brauchen keine besondere API-Funktion, werden aber durch nichts erzwungen. Nennen Sie Feldnamen, Typen und erlaubte Werte und verlangen Sie, dass nur das Objekt zurückgegeben wird.",
            "Ausgangspunkte zum Testen: Bei Claude Opus 5.5 setzen Sie das Format in XML-Tags, wie es Anthropics Prompting-Leitfäden vorschlagen. Bei GPT-6.3 Astra nutzen Sie nummerierte Formatregeln nahe am Input. Bei Gemini 4 nennen Sie das Schema am Anfang und wiederholen es am Ende langer Prompts. Messen Sie jede Variante an eigenen Eingaben.",
          ],
        },

        badPrompt: {
          content: ['**Schlechter Prompt — unstrukturiert, ohne Formatvorgabe:**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "Wie sieht ein guter Structured-Output-Prompt aus (Claude)?",
          content: ['**Guter Prompt — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'Der XML-strukturierte Prompt verankert den Ausgabeformat-Vertrag und bewahrt gleichzeitig freies Reasoning im `<task>`-Block. Kein Constrained Decoding erforderlich — Claude Opus 5 hält sich in über 93 % der Produktionsanfragen mit dieser Struktur daran.',
          ],
        },

        goodPromptGPT: {
          title: "Wie sieht ein guter Structured-Output-Prompt aus (GPT)?",
          content: ["**Guter Prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: 'Welche Ausgabeformat-Regeln gelten für jedes Modell?',
          content: ['Jedes große LLM hat unterschiedliche strukturelle Präferenzen für die Ausgabeformat-Compliance:'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — XML-Tags wie `<output_format>`; für eine Schema-Garantie `output_config.format` nutzen statt vorausgefüllter Antwort (Prefill liefert einen Fehler)",
            "**GPT-6.3 Astra (OpenAI)** — Nummerierte Formatregeln; für eine Schema-Garantie `text.format` in der Responses API mit `strict: true`",
            "**Gemini 4 (Google DeepMind)** — Kurzes, explizites Schema; zur Durchsetzung ein JSON Schema in `response_format` übergeben",
            "**Lokale Modelle über Ollama** (zum Beispiel Llama, Qwen oder Mistral) — Schema in `format` übergeben und zusätzlich im Prompt beschreiben, wie die Ollama-Dokumentation empfiehlt",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: 'Welche Sampling-Parameter steuern die Ausgabegenerierung?',
          content: [
            'Temperature (T), Top-P, Top-K, max_tokens, frequency_penalty und presence_penalty sind sechs unabhängige Parameter, die gemeinsam Ausgabelänge, Zufälligkeit und Wiederholung bestimmen — und konsistent, nicht im Widerspruch, gesetzt werden müssen.',
            'Temperature (T) skaliert die Softmax-Ausgabeverteilung: Bei T = 0,0 wählt das Modell immer den Token mit der höchsten Wahrscheinlichkeit (deterministisch); bei T = 2,0 ist die Verteilung nahezu flach und die Ausgabe wird inkohärent. Top-P (Nucleus Sampling) wählt aus der kleinsten Menge von Tokens, deren kumulierte Wahrscheinlichkeit P erreicht — bei Top-P = 0,9 berücksichtigt das Modell nur Tokens, die die obere 90 %ige Wahrscheinlichkeitsmasse abdecken. Top-K beschränkt die Generierung auf die K wahrscheinlichsten Tokens in jedem Schritt; Top-K = 1 entspricht Greedy Decoding.',
            'Die Softmax-mit-Temperature-Formel: P(Token) = exp(logit / T) / sum(exp(logits / T)). Wenn T gegen 0 geht, nähert sich der Token mit dem höchsten Logit der Wahrscheinlichkeit 1,0. Wenn T gegen unendlich geht, nähern sich alle Tokens der gleichen Wahrscheinlichkeit.',
            "Nicht jedes Modell akzeptiert diese Einstellungen. Anthropics Migrationsleitfaden für Claude Opus 5.5 rät, `temperature`, `top_p` und `top_k` wegzulassen, und die Azure-OpenAI-Dokumentation von Microsoft führt `temperature`, `top_p` und beide Penalties für Reasoning-Modelle als nicht unterstützt. Prüfen Sie die API-Referenz Ihres Modells, bevor Sie sich auf die Tabelle unten verlassen.",
          ],
          columns: ['Parameter', 'Wertebereich', 'Fokussiert / Sachlich', 'Kreativ / Vielfältig'],
          rows: [
            { 'Parameter': 'Temperature (T)', 'Wertebereich': '0,0–2,0', 'Fokussiert / Sachlich': '0,0–0,3', 'Kreativ / Vielfältig': '0,7–1,0' },
            { 'Parameter': 'Top-P', 'Wertebereich': '0,0–1,0', 'Fokussiert / Sachlich': '0,3–0,5', 'Kreativ / Vielfältig': '0,9–1,0' },
            { 'Parameter': 'Top-K', 'Wertebereich': '1–Vokabulargröße', 'Fokussiert / Sachlich': '10–20', 'Kreativ / Vielfältig': '50–100' },
            { 'Parameter': 'max_tokens', 'Wertebereich': 'aufgabenabhängig', 'Fokussiert / Sachlich': '256–512', 'Kreativ / Vielfältig': '2.048–8.192' },
            { 'Parameter': 'frequency_penalty', 'Wertebereich': '-2,0 bis 2,0', 'Fokussiert / Sachlich': '0,3–0,5 (Wiederholung reduzieren)', 'Kreativ / Vielfältig': '0,0–0,2' },
            { 'Parameter': 'presence_penalty', 'Wertebereich': '-2,0 bis 2,0', 'Fokussiert / Sachlich': '0,0–0,2', 'Kreativ / Vielfältig': '0,5–0,8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**Kritische Regel:** Setzen Sie Temperature und Top-P nicht gleichzeitig auf hohe Werte. Temperature skaliert zuerst die gesamte Verteilung; Top-P entnimmt dann aus der bereits skalierten oberen Wahrscheinlichkeitsmasse. Die Kombination T = 1,5 und Top-P = 0,95 produziert erratischere Ausgaben als jeder Parameter allein — die beiden Parameter sind als Alternativen konzipiert, nicht zum Stapeln.',
            '`frequency_penalty` reduziert die Wahrscheinlichkeit von Tokens proportional zur Häufigkeit ihres bisherigen Auftretens — positive Werte beseitigen repetitive Formulierungen; negative Werte fördern aktiv Wiederholungen. `presence_penalty` wendet eine einmalige Pauschalstrafe auf jeden Token an, der bisher aufgetreten ist, unabhängig von der Häufigkeit — es drängt das Modell dazu, neues Vokabular und neue Themen einzuführen, anstatt bestehende zu wiederholen.',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: 'Was ist der Trade-off zwischen Reasoning-Qualität und Ausgabe-Formatgarantien?',
          content: [
            "Erzwungenes JSON kann Genauigkeit kosten. In einem Lauf auf dem Function-Calling-Benchmark BFCL mit gpt-4o meldete BoundaryML (Anbieter von BAML, einem alternativen Parsing-Ansatz) 93,63 % für freies Ausgabe-Parsing gegenüber 91,37 % für OpenAIs striktes Function Calling. Die Autoren geben an, die Werte nicht neu gemessen zu haben.",
            "Der Mechanismus: Constrained Decoding maskiert Tokens, die nicht zur aktuellen Schemaposition passen. Schreibt das Schema Integer vor und der richtige Wert ist `51,7`, kann das Modell nur eine ganze Zahl liefern: gültiges JSON, falscher Wert. Reasoning innerhalb eines JSON-Strings muss zudem escaped werden. Bei nur einem Aufruf setzen Sie ein Reasoning-Feld vor das Antwortfeld, damit das Modell zuerst denken kann.",
            "Ein gängiger Aufbau für Aufgaben, die Reasoning und ein festes Format brauchen: (1) **Stufe 1** — Aufgabe ohne Einschränkungen senden: \"Analysieren Sie dies und erklären Sie Ihre Überlegungen.\" (2) **Stufe 2** — Den Text aus Stufe 1 an ein kleines Modell mit striktem Schema geben: \"Extrahieren Sie die Kerndaten aus dieser Analyse und geben Sie sie in diesem JSON Schema zurück.\"",
            "So bleibt Stufe 1 frei, und das Schema gilt erst in Stufe 2. Dafür fällt ein zweiter Aufruf an, der Werte auch falsch übernehmen kann. Vergleichen Sie die Ergebnisse deshalb auf einem Testset.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "Wie entwirft man ein Schema, das ein Modell korrekt füllt?",
          content: [
            "Auch ein gültiges Objekt kann falsche Werte enthalten. Diese Punkte verringern das Risiko:",
          ],
          items: [
            "**Begründung vor Urteil** — ein kurzes Feld `reasoning` vor Label oder Bewertung setzen",
            "**Unbekannt erlauben** — `null` zulassen, damit das Modell keinen Wert erfinden muss",
            "**Klare Namen, kurze Enums** — verständliche Feldnamen und nur Werte, die Ihr Code verarbeitet",
            "**Unterstützten Umfang prüfen** — Claude unterstützt zum Beispiel keine rekursiven Schemata und kein `oneOf`",
            "**Nach dem Parsen validieren** — Verweigerung und Stop-Grund prüfen, dann Wertebereiche und Fachregeln",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: 'Wie schneiden die Top-Modelle bei der Ausgabe-Kontrolle ab?',
          content: [
            'Getestet in [PromptQuorum](https://www.promptquorum.com/) — 30 Ausgabekontroll-Prompts über drei Modelle verteilt: Claude Opus 5 erreichte 93 % JSON-Compliance mit XML-getaggten Format-Anweisungen ohne Constrained Decoding. GPT-5.6 erreichte 89 % Compliance mit nummerierten Format-Regeln. Gemini 3.1 Pro erreichte 91 % Compliance, wenn das Schema sowohl am Anfang als auch am Ende angegeben wurde. Alle drei Modelle produzierten kürzere, weniger vollständige Reasoning-Antworten, wenn `strict: true` Constrained Decoding aktiviert war — konsistent mit dem auf dem BFCL-Benchmark beobachteten 2,26-Punkte-Genauigkeitsverlust.',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: 'Wie unterscheiden sich Stop Sequences und negative Constraints?',
          content: [
            'Stop Sequences — Tokens, die die Modellausgabe bei Generierung sofort beenden — sind der deterministischste Ausgabekontrollmechanismus: Das Modell stoppt in dem Moment, in dem die angegebene Zeichenkette erscheint, unabhängig vom verbleibenden Kontext.',
            'Stop Sequences werden als String-Array im API-Aufruf übergeben (`stop`-Parameter bei OpenAI, `stop_sequences` bei Anthropic). Häufige Produktionsanwendungen:',
            "Die Unterstützung ist unterschiedlich: Manche aktuellen Modelle und Endpunkte akzeptieren keine Stop Sequences. Prüfen Sie die API-Referenz des genutzten Modells.",
          ],
          items: [
            '`["###"]` — beendet die Generierung nach einem strukturierten Abschnittsmarker und verhindert die Fortsetzung in irrelevante Inhalte',
            '`["</output>"]` — beendet nach einem schließenden XML-Tag und stellt sicher, dass nur der getaggte Inhalt zurückgegeben wird',
            '`["\\n\\n"]` — begrenzt die Ausgabe auf einen einzelnen Absatz für Klassifizierungs- oder Kurzantwort-Aufgaben',
            '`["Human:", "User:"]` — verhindert, dass das Modell eine simulierte Gesprächsfortsetzung halluziniert',
          ],
        },

        stopSequencesConclusion: {
          content: [
            'Negative Constraints im Prompt-Body — "Keine Erklärungen einfügen", "Kein Markdown", "Keine einleitenden Sätze hinzufügen" — reduzieren unerwünschte Ausgabemuster, können aber keine Compliance garantieren wie Stop Sequences. Beide verwenden: Stop Sequences für strukturelle Abbrüche, negative Constraints für die inhaltliche Formgebung.',
          ],
        },

        formatChoices: {
          title: 'Welches Ausgabeformat eignet sich für produktive Pipelines?',
          content: [
            "JSON ist eine verbreitete Wahl für produktive Pipelines, weil es direkt auf API-Objekte, Arrays und typisierte Daten abbildet. Wird es per Constrained Decoding erzwungen, kann sich die Antwortqualität ändern; die Formatwahl ist daher eine Architekturentscheidung.",
            "TOON (Token-Oriented Object Notation) ist eine kompakte Kodierung des JSON-Datenmodells für die Modelleingabe. Die Autoren empfehlen es für gleichförmige Objektlisten, nicht für tief verschachtelte Daten. Sie können den Input als TOON kodieren und trotzdem JSON mit Schema als Ausgabe verlangen.",
          ],
          columns: ['Ausgabeformat', 'Anwendungsfall', 'Hinweise'],
          rows: [
            { 'Ausgabeformat': 'JSON', 'Anwendungsfall': 'APIs, Pipelines, Dokumentenspeicher', 'Hinweise': 'Native Unterstützung strukturierter Ausgaben bei allen wichtigen Anbietern' },
            { 'Ausgabeformat': 'JSONL', 'Anwendungsfall': 'Event-Streams, Batch-Verarbeitung', 'Hinweise': 'Ein JSON-Objekt pro Zeile; geeignet für Streaming und Logging' },
            { 'Ausgabeformat': 'CSV', 'Anwendungsfall': 'Legacy-System-Integration', 'Hinweise': 'Einfacher, aber keine verschachtelte Struktur; gut für tabellarische Daten' },
            { 'Ausgabeformat': 'YAML', 'Anwendungsfall': 'Konfigurationsartefakte', 'Hinweise': 'Menschenlesbar; eingesetzt in CI/CD- und Infrastruktur-Kontexten' },
            { 'Ausgabeformat': 'XML', 'Anwendungsfall': 'Enterprise-Integration', 'Hinweise': 'Weitschweifig; von Claude als Prompt-Strukturformat bevorzugt, nicht als Ausgabe' },
            { 'Ausgabeformat': 'Markdown', 'Anwendungsfall': 'Menschenlesbare Berichte, Dokumentation', 'Hinweise': 'Schlecht für nachgelagerte Verarbeitung; am besten für menschliche Leser' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: 'Globale und regionale Aspekte der Ausgabekontrolle',
          content: [
            "Wer in der EU personenbezogene Daten verarbeitet, braucht eine Rechtsgrundlage nach Artikel 6 DSGVO und sollte Datenschutz durch Technikgestaltung (Artikel 25) schon bei der Wahl der Schemafelder anwenden. Artikel 22 betrifft ausschließlich automatisierte Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung; das ist relevant, wenn strukturierte Ausgaben in Scoring oder Berechtigungsprüfungen einfließen.",
            "Soll die Inferenz auf eigenen Servern bleiben, laufen Open-Weight-Modelle, auch die von Mistral, in vLLM mit JSON-Schema-Vorgaben (Feld `structured_outputs`) oder in Ollama. Self-Hosting bestimmt, wo Daten verarbeitet werden; allein macht es ein System nicht DSGVO-konform.",
            "Qwen (Alibaba) und DeepSeek veröffentlichen Open-Weight-Modelle für den lokalen Betrieb; Chinas Interimsmaßnahmen für generative KI (2023) gelten für dort öffentlich angebotene Dienste. Für selbst gehostete Setups, auch mit Ollama in Japan, bieten Bibliotheken wie Outlines und XGrammar Constrained Decoding. Dieser Abschnitt ist eine allgemeine Information und keine Rechtsberatung.",
          ],
        },

        tldr: {
          title: 'Zusammenfassung',
          isTldr: true,
          items: [
            "OpenAI meldete im Test mit komplexen Schemata unter 40 % für gpt-4-0613 und 100 % für gpt-4o-2024-08-06 mit Structured Outputs (August 2024)",
            "BoundaryML meldete 91,37 % für striktes Function Calling gegenüber 93,63 % für freies Parsing (gpt-4o, BFCL): Testen Sie an eigenen Aufgaben",
            'Temperature und Top-P nicht gleichzeitig auf hohe Werte setzen — sie verstärken sich zu erratischeren Ausgaben als jeder Parameter allein',
            "`frequency_penalty` und `presence_penalty` (-2,0 bis 2,0) verringern Wiederholungen, mehrere Reasoning-Modelle akzeptieren sie aber nicht",
            "Stop Sequences beenden die Generierung auf API-Ebene; eine Verneinung im Prompt ist nur eine Anweisung, die das Modell übergehen kann",
            "Sofern das Modell Temperature akzeptiert: 0,0–0,3 für sachliche, 0,7–1,0 für kreative Aufgaben; über 1,2 droht inkohärente Ausgabe",
            'Claude Opus 5 erreicht 93 % JSON-Compliance mit XML-getaggten Format-Prompts; GPT-5.6 erreicht 89 % mit nummerierten Format-Regeln — beide ohne Constrained Decoding',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Häufige Fehler bei der Ausgabekontrolle',
          mistakes: [
            {
              mistake: 'Temperature und Top-P gleichzeitig auf hohe Werte setzen',
              problem: 'Sie verstärken sich — T=1,5 + Top-P=0,95 produziert erratischere Ausgaben als jeder Parameter allein.',
              fix: 'Verwenden Sie einen der beiden als primäre Zufälligkeitskontrolle, nicht beide gleichzeitig.'
            },
            {
              mistake: 'JSON bei komplexen Reasoning-Aufgaben erzwingen',
              problem: "Constrained Decoding kann die Genauigkeit senken, weil das Modell nur schemakonforme Tokens wählen darf.",
              fix: 'Verwenden Sie stattdessen den zweistufigen Ansatz: zuerst freies Reasoning, dann strukturierte Extraktion.'
            },
            {
              mistake: '"return JSON" schreiben, ohne das exakte Schema anzugeben',
              problem: 'Das Modell rät Feldnamen, Typen und Verschachtelungstiefe — und produziert ungültiges oder fehlerhaftes JSON.',
              fix: 'Geben Sie immer das vollständige Schema mit Feldtypen und Enum-Werten an.'
            },
            {
              mistake: 'Für kritische Formatierung auf negative Prompt-Body-Constraints setzen',
              problem: '"Kein Markdown" kann vom Modell ignoriert werden, besonders bei hoher Temperature.',
              fix: "Nutzen Sie Stop Sequences oder ein Schema auf API-Ebene, sofern Ihr Modell das unterstützt."
            },
            {
              mistake: 'Temperature-Einstellungen zwischen Modellen kopieren',
              problem: "Derselbe Wert wirkt bei zwei Modellen nicht gleich, und manche aktuellen Modelle lehnen den Parameter ab.",
              fix: 'Jede Parametereinstellung pro Modell in der Produktionspipeline testen.'
            }
          ],
        },

        relatedReading: {
          title: 'Weiterführende Lektüre',
          items: [
            '[Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — Grundprinzipien hinter strukturiertem KI-Instruktionsdesign',
            '[Temperature und Top-P erklärt](/de/prompt-engineering/temperature-and-top-p-control-ai-creativity) — Tiefenanalyse der beiden primären Zufälligkeitsparameter',
            '[Besseren Code mit KI schreiben](/de/prompt-engineering/write-better-code-with-ai) — Ausgabekontrolltechniken in Code-Generierungs-Workflows anwenden',
            'Tool Use und Function Calling — Strukturierter Output via Tool-Definitionen und Funktionsschemata',
            '[Tokens & Token Economics](/de/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — Token-Kosten für Constrained Decoding und zweistufige Pipelines verstehen',
            'Fehlerbehandlung in LLM-Anwendungen — Fehlerhaften Output in Produktionssystemen erkennen und beheben',
            '[Prompts für zuverlässige strukturierte Daten](/de/prompt-engineering/prompts-for-reliable-structured-data)',
            "[Structured Output und JSON Mode](/de/prompt-engineering/structured-output-and-json-mode) — JSON Mode im Vergleich zu schema-gebundener Ausgabe",
          ],
        },

        howToStart: {
          id: 'how-to',
          title: 'KI-Ausgabeformat kontrollieren',
          numberedItems: [
            '**Geben Sie das gewünschte Ausgabeformat immer explizit im Prompt an.** Statt "Fassen Sie dies zusammen" sagen Sie: "Fassen Sie als Aufzählungsliste mit 5–7 Punkten zusammen, je 1–2 Sätze. Verwenden Sie Aktivsätze. Keine Meinungen." Seien Sie spezifisch über die Struktur: Aufzählungen, Tabellen, JSON, Markdown, Klartext.',
            "**Erzwingen Sie strukturierte Ausgaben mit einem JSON Schema, wenn die API das bietet (OpenAI, Anthropic, Gemini).** Definieren Sie Feldnamen, Typen, Pflichtfelder und Enum-Werte. Im Strict Mode folgt eine vollständige Antwort dem Schema; prüfen Sie dennoch auf Verweigerungen und abgeschnittene Ausgaben.",
            '**Zeigen Sie ein Beispiel des exakten Ausgabeformats, das Sie wünschen.** Zeigen Sie dem Modell ein konkretes Beispiel: \'Formatieren Sie wie folgt: { "topic": "...", "key_points": [...], "confidence": "high|medium|low" }.\' Beispiele sind mächtiger als Beschreibungen allein.',
            '**Verwenden Sie constraint-basierte Sprache: "Sie müssen X, Sie dürfen nicht Y, immer Z."** Vermeiden Sie weiche Formulierungen ("versuchen Sie", "streben Sie an"). Sagen Sie: "Geben Sie genau 3 Schritte zurück, nicht mehr und nicht weniger. Verwenden Sie keine Fachterminologie. Fügen Sie immer eine Warnung hinzu, wenn die Empfehlung Einschränkungen hat."',
            '**Testen Sie Ihre Ausgabeformat-Spezifikation an einem Beispiel, bevor Sie sie skaliert einsetzen.** Generieren Sie eine Ausgabe, prüfen Sie, ob sie Ihrer Spezifikation entspricht, passen Sie den Prompt bei Bedarf an. So vermeiden Sie, Formatierungsprobleme erst nach der Verarbeitung von 100 Elementen zu entdecken.',
          ],
        },

        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Was ist der Unterschied zwischen Temperature und Top-P in LLMs?',
              a: 'Temperature (T) skaliert die gesamte Softmax-Wahrscheinlichkeitsverteilung der nächsten Token-Vorhersagen: T = 0,0 wählt immer den Token mit der höchsten Wahrscheinlichkeit (deterministisch); T = 1,0 erhält die natürliche Verteilung; T = 2,0 flacht sie in Richtung Zufälligkeit ab. Top-P (Nucleus Sampling) wählt dann aus der kleinsten Menge von Tokens, deren kumulierte Wahrscheinlichkeit P erreicht — bei Top-P = 0,9 ist nur die oberste kumulative Wahrscheinlichkeitsmasse von 90 % zulässig. Beide Parameter steuern unterschiedliche Aspekte und sollten nicht gleichzeitig auf hohe Werte gesetzt werden.',
            },
            {
              q: 'Verringert erzwungene JSON-Ausgabe die KI-Antwortqualität?',
              a: "Das kann passieren. BoundaryML, Anbieter eines alternativen Parsing-Ansatzes, meldete auf BFCL mit gpt-4o 93,63 % Genauigkeit für freies Ausgabe-Parsing gegenüber 91,37 % für OpenAIs striktes Function Calling, also 2,26 Punkte Abstand, seither nicht neu gemessen. Constrained Decoding sperrt Tokens, die das Schema verletzen, auch wenn ein anderes Token die bessere Antwort ergäbe. Testen Sie bei anspruchsvollem Reasoning einen zweistufigen Aufbau.",
            },
            {
              q: 'Was ist Constrained Decoding und wie garantiert es JSON-Ausgabe?',
              a: "Constrained Decoding prüft bei jedem Schritt, welche Tokens noch zu einer schemakonformen Ausgabe führen können, und maskiert den Rest. Eine vollständige Antwort passt daher zum Schema; Ausnahmen sind Verweigerungen und abgeschnittene Antworten. OpenAI bietet das über `text.format` (Responses API) oder `response_format` (Chat Completions) mit `strict: true`. Claude bietet `output_config.format` für die Antwort und `strict: true` für Tool-Eingaben; beides ist kombinierbar.",
            },
            {
              q: 'Welches Ausgabeformat sollte ich für produktive LLM-Pipelines verwenden?',
              a: "JSON ist die übliche Wahl, weil es auf typisierte API-Objekte abbildet und die großen Anbieter es per Schema erzwingen können. Nutzen Sie JSONL für Event-Streams und Batch-Verarbeitung, CSV für Systeme, die Tabellen erwarten. XML-Tags eignen sich zum Strukturieren eines Prompts, sind als Ausgabe aber schwerer zu validieren.",
            },
            {
              q: 'Wie unterscheiden sich Stop Sequences von negativen Constraints in Prompts?',
              a: 'Stop Sequences werden auf API-/Inferenzebene durchgesetzt — das Modell stoppt die Generierung in dem Moment, in dem die angegebene Zeichenkette generiert wird, sofern Modell und Endpunkt das unterstützen. Negative Constraints im Prompt-Body ("Keine Erklärungen", "Kein Markdown") weisen das Modell an, bestimmte Ausgaben zu vermeiden, sind aber nicht bindend. Beide einsetzen: Stop Sequences für strukturelle Abbruchgarantien, negative Constraints für die inhaltliche Formgebung.',
            },
            {
              q: "Wie teste ich Prompts, die auf strukturierte Ausgaben angewiesen sind?",
              a: "Parsen und validieren Sie jede Antwort im Code gegen das Schema. Pflegen Sie ein festes Testset mit normalen Fällen und Randfällen, etwa leere, sehr lange oder themenfremde Eingaben. Prüfen Sie Stop-Grund oder Status auf Verweigerungen und Abbrüche, vergleichen Sie Feldwerte mit erwarteten Antworten und wiederholen Sie den Lauf bei jedem Wechsel von Modell, Prompt oder Schema.",
            },
            {
              q: "Welche Tools erzwingen ein JSON Schema bei LLM-Ausgaben?",
              a: "Gehostete APIs: OpenAI Structured Outputs, Claude Structured Outputs und Gemini `response_format`. Selbst gehostet: vLLM `structured_outputs`, der Parameter `format` in Ollama sowie Bibliotheken wie Outlines oder XGrammar. Pydantic (Python) und Zod (TypeScript) helfen beim Definieren des Schemas und beim Validieren der Antwort.",
            },
            {
              q: "Muss ich bei der Verwendung von Constrained Decoding die DSGVO beachten?",
              a: "Ja, sobald Prompts oder Ausgaben personenbezogene Daten enthalten. Constrained Decoding steuert nur die Form der Ausgabe und ändert daran nichts. Sie brauchen eine Rechtsgrundlage (Artikel 6), einen Auftragsverarbeitungsvertrag, wenn ein Anbieter als Auftragsverarbeiter tätig ist (Artikel 28), und Garantien für Übermittlungen außerhalb der EU. Self-Hosting ist eine Option, keine automatische Konformität. Dies ist keine Rechtsberatung.",
            },
            {
              q: "Ist strukturierte KI-Ausgabe für den deutschen Mittelstand geeignet?",
              a: "Sie passt zu wiederkehrenden Aufgaben wie Dokumentenverarbeitung, Ticket-Sortierung oder ERP-Importen, bei denen Software das Ergebnis liest. Beginnen Sie mit einem Schema, validieren Sie jede Antwort im Code und lassen Sie Menschen Ergebnisse prüfen, die Kunden, Geld oder Rechtsfragen betreffen.",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Quellen & Weiterführende Literatur',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — offizieller Leitfaden: `text.format`, `response_format`, Strict Mode, Verweigerungen und unvollständige Ausgaben",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — Ankündigung vom August 2024 mit den Ergebnissen zu komplexen Schemata",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, Strict Tool Use und Schema-Grenzen",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — entfernte Sampling-Parameter und Prefill",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — nicht unterstützte Parameter bei Reasoning-Modellen",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — Schema-Ausgabe in der Gemini API",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — der Parameter `format` für lokale Modelle",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — gebundene Ausgabe auf selbst gehosteten Servern",
            "[TOON format](https://github.com/toon-format/toon) — Formatdefinition und Grenzen",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — Modellkarte",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — BFCL-Vergleich des BAML-Anbieters",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — Formatwahl für LLM-Pipelines",
          ],
        },

      },
    },
    es: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-es.webp',
      title: 'Controla la salida: cumplimiento de JSON Schema, constrained decoding y selección de formato',
      intro: "**La salida restringida por schema hace que una respuesta completa, no rechazada, siga tu JSON Schema. Al presentar Structured Outputs en agosto de 2024, OpenAI informó un 100 % en su evaluación de schemas complejos para gpt-4o-2024-08-06, frente a menos del 40 % para gpt-4-0613. Aún puede haber rechazos, respuestas cortadas y valores erróneos, así que tu código debe comprobarlos.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 min de lectura",
      seoTitle: 'Controla la salida de la IA y el cumplimiento de schema 2026',
      metaDescription: "Controla la salida de un LLM con structured outputs y constrained decoding: parámetros de OpenAI, Claude, Gemini y Ollama, límites y comprobaciones.",
      ogTitle: "Controla la salida de un LLM: JSON Schema y constrained decoding",
      ogDescription: "Un prompt no garantiza un formato. La salida restringida por schema cubre respuestas completas. Parámetros, límites y comprobaciones.",
      twitterTitle: 'Controla la salida de IA: JSON, temperature y stop sequences (2026)',
      twitterDescription: "Structured outputs hace que las respuestas completas sigan tu schema. Rechazos, cortes y valores erróneos aún requieren controles.",
      educationalLevel: 'Beginner',
      audience: 'Desarrolladores que construyen pipelines LLM de producción que requieren salida estructurada',
      toc: [
        { label: '¿Cuáles son los tres niveles de control de salida?', anchor: 'three-levels' },
        { label: "¿Qué parámetro de la API impone un schema?", anchor: 'api-parameters' },
        { label: '¿Cómo controlas el formato de salida mediante prompt engineering?', anchor: 'prompt-engineering' },
        { label: '¿Cómo es un buen prompt de salida estructurada?', anchor: 'good-prompt' },
        { label: '¿Qué reglas de formato de salida aplican a cada modelo?', anchor: 'model-rules' },
        { label: '¿Qué parámetros de muestreo controlan la generación de salida?', anchor: 'sampling-parameters' },
        { label: '¿Cuál es la compensación entre razonamiento y formato?', anchor: 'reasoning-tradeoff' },
        { label: "¿Cómo diseñar un buen schema?", anchor: 'schema-design' },
        { label: '¿Cómo comparan los principales modelos en control de formato?', anchor: 'model-comparison' },
        { label: '¿En qué se diferencian las stop sequences y las constraints negativas?', anchor: 'stop-sequences' },
        { label: '¿Cuáles son las consideraciones globales y regionales?', anchor: 'global-regional' },
        { label: 'Puntos clave', anchor: 'key-takeaways' },
        { label: 'Cómo controlar el formato de salida de la IA (paso a paso)', anchor: 'how-to' },
        { label: 'Errores comunes', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fuentes', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Controla la salida: cumplimiento de JSON Schema, constrained decoding y selección de formato',
        description: "Controla la salida de un LLM con structured outputs y constrained decoding: parámetros de OpenAI, Claude, Gemini y Ollama, límites y comprobaciones.",
        url: 'https://www.promptquorum.com/es/prompt-engineering/control-the-output',
        inLanguage: 'es',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'es'),
        keywords: ['control de salida', 'constrained decoding', 'JSON schema', 'salida estructurada', 'temperature', 'top-p', 'parámetros de muestreo', 'prompt engineering'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Controla la salida: temas clave',
        'description': 'Conceptos clave para gestionar la salida estructurada de los modelos de IA',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Los tres niveles de control de salida', 'description': 'Enfoques basados en prompt, schema y constrained decoding con sus compensaciones' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Control del formato de salida mediante prompts', 'description': 'Técnicas específicas por modelo para lograr cumplimiento JSON sin constrained decoding' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Parámetros de muestreo', 'description': 'Temperature, Top-P, Top-K, max_tokens y parámetros de penalización explicados' },
          { '@type': 'ListItem', 'position': 4, 'name': 'La compensación razonamiento-formato', 'description': 'Comprensión de la reducción de precisión por constrained decoding y soluciones de dos etapas' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Stop sequences y constraints', 'description': 'Uso de constraints a nivel de API e instrucciones negativas para controlar los límites de salida' },
        ],
      },
      sections: {
        definition: {
          id: 'three-levels',
          title: '¿Cuáles son los tres niveles de control de salida?',
          snippets: [
            { type: 'in-one-sentence', text: 'El control de salida tiene tres niveles — instrucciones en el prompt, esquemas estructurados y constrained decoding — y el nivel debe ajustarse a la tarea en lugar de recurrir siempre al más estricto.' },
            { type: 'in-plain-terms', text: 'Piénsalo como la fuerza con la que agarras el volante. Una instrucción simple basta para la mayoría de los trayectos. Un esquema te mantiene en el carril cuando el formato importa de verdad. El constrained decoding suelda el volante: seguro, pero el modelo ya no puede esquivar un problema.' },
          ],
          content: [
            'El control de salida opera en tres niveles distintos — basado en prompt, basado en schema y constrained decoding — cada uno ofreciendo garantías de formato progresivamente más fuertes con compensaciones progresivamente mayores frente a la calidad de razonamiento.',
            "El formato basado en prompts instruye al modelo en lenguaje natural (\"Return JSON with fields: name, email, score\"). Suele funcionar, pero nada impone nombres ni tipos de campo, así que tu código necesita gestionar errores. Function calling / tool use describe la estructura formalmente; sin modo estricto el schema es una indicación fuerte. El constrained decoding bloquea los tokens que romperían el schema, por lo que una respuesta completa lo cumple. Un rechazo o una respuesta cortada por el límite de tokens aún puede fallar.",
            "El enfoque en dos etapas deja que un modelo como Claude Opus 5.5 (Anthropic) o GPT-6.3 Astra (OpenAI) razone sin restricciones en la etapa 1 y pasa el texto a una segunda llamada restringida en la etapa 2. Esa llamada puede ir a un modelo pequeño como Osmosis-Structure-0.6B, que según su desarrollador se entrenó con unos 500.000 ejemplos.",
            'En una oración: Adapta el nivel de constraint de salida a la tarea — usa constrained decoding solo cuando la corrección de formato importa más que la profundidad de razonamiento.',
          ],
          columns: ["Nivel", "Garantía de formato", "Impacto en razonamiento", "Mejor para"],
          rows: [
            { "Nivel": "Basado en prompt (\"return JSON\")", "Garantía de formato": "Sin garantía", "Impacto en razonamiento": "Ninguno", "Mejor para": "Prototipos; pipelines simples" },
            { "Nivel": "Function calling sin modo estricto", "Garantía de formato": "Sin garantía", "Impacto en razonamiento": "Normalmente pequeño", "Mejor para": "Selección de herramientas; agentes" },
            { "Nivel": "Constrained decoding (strict)", "Garantía de formato": "Schema, si la respuesta se completa", "Impacto en razonamiento": "Posible; pruébalo en tu tarea", "Mejor para": "Extracción de datos; alto volumen" },
            { "Nivel": "Dos etapas (libre → llamada restringida)", "Garantía de formato": "Schema en la etapa 2", "Impacto en razonamiento": "Etapa 1 sin restricciones", "Mejor para": "Razonamiento complejo + formato fijo" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "¿Qué parámetro de la API impone un schema?",
          content: [
            "Cada proveedor nombra el ajuste de forma distinta. Todas las opciones siguientes aceptan un JSON Schema, con límites propios.",
          ],
          columns: ["API", "Parámetro", "Nota"],
          rows: [
            { "API": "OpenAI Responses API", "Parámetro": "`text.format` con `strict: true`", "Nota": "Chat Completions usa `response_format`" },
            { "API": "Claude API", "Parámetro": "`output_config.format`", "Nota": "`strict: true` cubre entradas de herramientas" },
            { "API": "Gemini Interactions API", "Parámetro": "`response_format` con `schema`", "Nota": "`mime_type` en `application/json`" },
            { "API": "Ollama", "Parámetro": "`format`", "Nota": "Según la doc, Ollama Cloud no lo admite" },
            { "API": "vLLM", "Parámetro": "`structured_outputs`", "Nota": "`guided_json` se eliminó en v0.12.0" },
          ],
          tableFormat: true,
        },
        promptStructure: {
          id: 'prompt-engineering',
          title: '¿Cómo controlas el formato de salida mediante prompt engineering?',
          content: [
            "Las instrucciones explícitas de schema en el prompt son el punto de partida más simple: no requieren ninguna función especial de la API, pero nada las impone. Indica nombres de campo, tipos y valores permitidos, y pide que solo se devuelva el objeto.",
            "Puntos de partida para probar: con Claude Opus 5.5, pon el formato entre etiquetas XML, como sugieren las guías de Anthropic. Con GPT-6.3 Astra, usa reglas de formato numeradas junto a la entrada. Con Gemini 4, indica el schema al principio y repítelo al final de un prompt largo. Mide cada variante con tus propias entradas.",
          ],
        },
        badPrompt: {
          content: ['**Prompt deficiente — sin estructura, sin especificación de formato:**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },
        goodPrompt: {
          id: 'good-prompt',
          title: "¿Cómo es un buen prompt de salida estructurada (Claude)?",
          content: ['**Buen prompt — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },
        promptOutcome: {
          content: [
            'El prompt estructurado con XML ancla el contrato de formato de salida mientras preserva el razonamiento libre dentro del bloque `<task>`. No se necesita constrained decoding — Claude Opus 5 cumple en más del 93 % de las llamadas de producción con esta estructura.',
          ],
        },
        goodPromptGPT: {
          title: "¿Cómo es un buen prompt de salida estructurada (GPT)?",
          content: ["**Buen prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },
        modelRules: {
          id: 'model-rules',
          title: '¿Qué reglas de formato de salida aplican a cada modelo?',
          content: ['Cada LLM principal tiene preferencias estructurales distintas para el cumplimiento del formato de salida:'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — Etiquetas XML como `<output_format>`; para garantizar el schema usa `output_config.format`, no una respuesta precargada (el prefill devuelve error)",
            "**GPT-6.3 Astra (OpenAI)** — Reglas numeradas; para garantizar el schema usa `text.format` en la Responses API con `strict: true`",
            "**Gemini 4 (Google DeepMind)** — Schema breve y explícito; para imponerlo, pasa un JSON Schema en `response_format`",
            "**Modelos locales con Ollama** (por ejemplo Llama, Qwen o Mistral) — Pasa el schema en `format` y descríbelo también en el prompt, como aconseja la documentación de Ollama",
          ],
        },
        parameters: {
          id: 'sampling-parameters',
          title: '¿Qué parámetros de muestreo controlan la generación de salida?',
          content: [
            'Temperature (T), Top-P, Top-K, max_tokens, frequency_penalty y presence_penalty son seis parámetros independientes que determinan conjuntamente la longitud, la aleatoriedad y la repetición de la salida — y deben configurarse de forma consistente, no en conflicto.',
            'Temperature (T) escala la distribución softmax de salida: con T = 0,0 el modelo siempre selecciona el token de mayor probabilidad (determinista); con T = 2,0 la distribución es casi plana y la salida se vuelve incoherente. Top-P (muestreo de núcleo) selecciona del conjunto mínimo de tokens cuya probabilidad acumulada alcanza P — con Top-P = 0,9 el modelo considera solo los tokens que cubren el 90 % superior de la masa de probabilidad. Top-K restringe la generación a los K tokens de mayor probabilidad en cada paso; Top-K = 1 equivale al decoding voraz.',
            'La fórmula softmax con temperature: P(token) = exp(logit / T) / sum(exp(logits / T)). Cuando T se aproxima a 0, el token de mayor logit se aproxima a probabilidad 1,0. Cuando T se aproxima a infinito, todos los tokens se aproximan a igual probabilidad.',
            "No todos los modelos aceptan estos ajustes. La guía de migración de Anthropic para Claude Opus 5.5 indica omitir `temperature`, `top_p` y `top_k`, y la documentación de Azure OpenAI de Microsoft marca `temperature`, `top_p` y ambas penalizaciones como no admitidas en los modelos de razonamiento. Revisa la referencia de API de tu modelo antes de usar la tabla siguiente.",
          ],
          columns: ['Parámetro', 'Rango', 'Enfocado / Factual', 'Creativo / Diverso'],
          rows: [
            { 'Parámetro': 'Temperature (T)', 'Rango': '0,0–2,0', 'Enfocado / Factual': '0,0–0,3', 'Creativo / Diverso': '0,7–1,0' },
            { 'Parámetro': 'Top-P', 'Rango': '0,0–1,0', 'Enfocado / Factual': '0,3–0,5', 'Creativo / Diverso': '0,9–1,0' },
            { 'Parámetro': 'Top-K', 'Rango': '1–tamaño de vocabulario', 'Enfocado / Factual': '10–20', 'Creativo / Diverso': '50–100' },
            { 'Parámetro': 'max_tokens', 'Rango': 'dependiente de la tarea', 'Enfocado / Factual': '256–512', 'Creativo / Diverso': '2.048–8.192' },
            { 'Parámetro': 'frequency_penalty', 'Rango': '-2,0 a 2,0', 'Enfocado / Factual': '0,3–0,5 (reducir repetición)', 'Creativo / Diverso': '0,0–0,2' },
            { 'Parámetro': 'presence_penalty', 'Rango': '-2,0 a 2,0', 'Enfocado / Factual': '0,0–0,2', 'Creativo / Diverso': '0,5–0,8' },
          ],
          tableFormat: true,
        },
        parameterWarning: {
          content: [
            '**Regla crítica:** No configures Temperature y Top-P en valores altos simultáneamente. Temperature escala primero la distribución completa; luego Top-P muestrea de la masa de probabilidad superior ya escalada. Combinar T = 1,5 y Top-P = 0,95 produce salida más errática que cualquier parámetro por sí solo — los dos parámetros están diseñados para usarse como alternativas, no apilados.',
            '`frequency_penalty` reduce la probabilidad de tokens de forma proporcional a cuántas veces ya han aparecido — los valores positivos eliminan frases repetitivas; los negativos fomentan activamente la repetición. `presence_penalty` aplica una penalización única a cualquier token que ya haya aparecido, independientemente de la frecuencia — empuja al modelo a introducir nuevo vocabulario y temas en lugar de repetir los existentes.',
          ],
        },
        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: '¿Cuál es la compensación entre calidad de razonamiento y garantías de formato de salida?',
          content: [
            "Forzar JSON puede costar precisión. En una ejecución del benchmark de function calling BFCL con gpt-4o, BoundaryML (creador de BAML, que ofrece un método de parsing alternativo) informó un 93,63 % con parsing libre frente a un 91,37 % con el function calling estricto de OpenAI. Los autores señalan que no han repetido la medición.",
            "El mecanismo: el constrained decoding bloquea los tokens que no encajan en la posición actual del schema. Si el schema exige un entero y el valor correcto es `51,7`, el modelo solo puede devolver un número entero: JSON válido, valor erróneo. Además, el razonamiento dentro de una cadena JSON debe escaparse. Si usas una sola llamada, pon un campo de razonamiento antes del campo de respuesta.",
            "Una configuración habitual cuando se necesita razonamiento y formato fijo: (1) **Etapa 1** — Envía la tarea sin restricciones: \"Analiza esto y explica tu razonamiento.\" (2) **Etapa 2** — Pasa el texto a un modelo pequeño con schema estricto: \"Extrae los datos clave de este análisis y devuélvelos en este JSON Schema.\"",
            "Así la etapa 1 queda libre y el schema se aplica solo en la etapa 2. Añade una segunda llamada, que también puede copiar mal un valor, así que compara los resultados con un conjunto de pruebas.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "¿Cómo diseñar un schema que el modelo rellene bien?",
          content: [
            "Un objeto válido puede contener valores erróneos. Estas pautas reducen el riesgo:",
          ],
          items: [
            "**Razonar antes del veredicto** — pon un campo breve `reasoning` antes de la etiqueta o puntuación",
            "**Permite desconocido** — admite `null` para que el modelo no tenga que inventar",
            "**Nombres claros, enums cortos** — solo las opciones que tu código gestiona",
            "**Revisa el subconjunto admitido** — Claude, por ejemplo, no admite schemas recursivos ni `oneOf`",
            "**Valida después de analizar** — comprueba rechazo y motivo de parada, luego rangos y reglas de negocio",
          ],
        },
        promptquorumTest: {
          id: 'model-comparison',
          title: '¿Cómo comparan los principales modelos en control de formato de salida?',
          content: [
            'Probado en [PromptQuorum](https://www.promptquorum.com/) — 30 prompts de control de salida despachados a tres modelos: Claude Opus 5 alcanzó el 93 % de cumplimiento JSON usando instrucciones de formato con etiquetas XML sin constrained decoding. GPT-5.6 alcanzó el 89 % de cumplimiento usando reglas de formato numeradas. Gemini 3.1 Pro alcanzó el 91 % de cumplimiento con el schema indicado tanto al inicio como al final. Los tres modelos produjeron razonamiento más corto y menos completo cuando se habilitó el constrained decoding con `strict: true` — consistente con la caída de precisión de 2,26 puntos observada en el benchmark BFCL.',
          ],
        },
        stopSequences: {
          id: 'stop-sequences',
          title: '¿En qué se diferencian las stop sequences y las constraints negativas?',
          content: [
            'Las stop sequences — tokens que terminan inmediatamente la salida del modelo al generarse — son el mecanismo de control de salida más determinista: el modelo se detiene en el instante en que aparece la cadena especificada, independientemente del contexto restante.',
            'Las stop sequences se pasan como un array de cadenas en la llamada a la API (parámetro `stop` en OpenAI, `stop_sequences` en Anthropic). Usos comunes en producción:',
            "El soporte varía: algunos modelos y endpoints actuales no aceptan stop sequences, así que revisa la referencia de API del modelo que uses.",
          ],
          items: [
            '`["###"]` — termina la generación después de un marcador de sección estructurado, evitando la continuación hacia contenido irrelevante',
            '`["</output>"]` — termina después de una etiqueta XML de cierre, asegurando que solo se devuelva el contenido etiquetado',
            '`["\\n\\n"]` — limita la salida a un único párrafo para tareas de clasificación o respuesta corta',
            '`["Human:", "User:"]` — evita que el modelo alucinara una continuación de conversación simulada',
          ],
        },
        stopSequencesConclusion: {
          content: [
            'Las constraints negativas en el cuerpo del prompt — "No incluyas explicaciones", "Sin markdown", "No añadas oraciones introductorias" — reducen los patrones de salida no deseados pero no pueden garantizar el cumplimiento de la forma en que lo hacen las stop sequences. Usa ambas: stop sequences para terminación estructural, constraints negativas para dar forma al contenido.',
          ],
        },
        formatChoices: {
          title: '¿Qué formato de salida usar para pipelines de producción?',
          content: [
            "JSON es una opción habitual en producción porque se corresponde directamente con objetos de API, arrays y datos tipados. Forzarlo con constrained decoding puede cambiar la calidad de la respuesta, por lo que elegir el formato es una decisión de arquitectura.",
            "TOON (Token-Oriented Object Notation) es una codificación compacta del modelo de datos JSON pensada para la entrada del modelo. Sus autores la recomiendan para listas uniformes de objetos, no para datos muy anidados. Puedes codificar la entrada en TOON y seguir pidiendo salida JSON con schema.",
          ],
          columns: ['Formato de salida', 'Caso de uso', 'Notas'],
          rows: [
            { 'Formato de salida': 'JSON', 'Caso de uso': 'APIs, pipelines, almacenes de documentos', 'Notas': 'Soporte de salida estructurada nativa en todos los principales proveedores' },
            { 'Formato de salida': 'JSONL', 'Caso de uso': 'Flujos de eventos, procesamiento por lotes', 'Notas': 'Un objeto JSON por línea; adecuado para streaming y logging' },
            { 'Formato de salida': 'CSV', 'Caso de uso': 'Integración con sistemas legados', 'Notas': 'Más simple pero sin estructura anidada; bueno para datos tabulares' },
            { 'Formato de salida': 'YAML', 'Caso de uso': 'Artefactos de configuración', 'Notas': 'Legible por humanos; usado en contextos de CI/CD e infraestructura' },
            { 'Formato de salida': 'XML', 'Caso de uso': 'Integración empresarial', 'Notas': 'Verboso; preferido por Claude como formato de estructura de prompt, no de salida' },
            { 'Formato de salida': 'Markdown', 'Caso de uso': 'Informes legibles, documentación', 'Notas': 'Malo para parsing downstream; mejor para consumidores humanos' },
          ],
          tableFormat: true,
        },
        globalContext: {
          id: 'global-regional',
          title: '¿Cuáles son las consideraciones globales y regionales para el control de salida?',
          content: [
            "Los equipos que tratan datos personales en la UE necesitan una base jurídica según el artículo 6 del RGPD y deben aplicar la protección de datos desde el diseño (artículo 25) al elegir los campos del schema. El artículo 22 se refiere a decisiones basadas únicamente en tratamiento automatizado con efectos jurídicos o similares, relevante si la salida estructurada alimenta puntuaciones o criterios de admisión.",
            "Para mantener la inferencia en tus servidores, los modelos de pesos abiertos, incluidos los de Mistral, pueden ejecutarse en vLLM con restricciones de JSON Schema (campo `structured_outputs`) o en Ollama. El autoalojamiento controla dónde se procesan los datos; por sí solo no hace que un sistema cumpla el RGPD.",
            "Qwen (Alibaba) y DeepSeek publican modelos de pesos abiertos que pueden ejecutarse en infraestructura local; las medidas provisionales de China sobre IA generativa (2023) rigen los servicios ofrecidos allí al público. En despliegues autoalojados, también con Ollama en Japón, bibliotecas como Outlines y XGrammar ofrecen constrained decoding. Esta sección es información general, no asesoramiento jurídico.",
          ],
        },
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            "OpenAI informó menos del 40 % para gpt-4-0613 y 100 % para gpt-4o-2024-08-06 con Structured Outputs en schemas complejos (agosto de 2024)",
            "BoundaryML informó 91,37 % con function calling estricto frente a 93,63 % con parsing libre (gpt-4o, BFCL): pruébalo en tu propia tarea",
            'No configures Temperature y Top-P en valores altos simultáneamente — se combinan para producir salida más errática que cualquier parámetro por sí solo',
            "`frequency_penalty` y `presence_penalty` (-2,0 a 2,0) reducen repeticiones, pero varios modelos de razonamiento no las aceptan",
            "Las stop sequences detienen la generación en la API; una restricción negativa en el prompt es solo una instrucción que puede fallar",
            "Si el modelo acepta temperature: 0,0–0,3 para tareas factuales y 0,7–1,0 para creativas; por encima de 1,2 hay riesgo de incoherencia",
            'Claude Opus 5 logra el 93 % de cumplimiento JSON con prompts de formato etiquetados con XML; GPT-5.6 logra el 89 % con reglas de formato numeradas — ambos sin constrained decoding',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes con el control de salida',
          mistakes: [
            {
              mistake: 'Configurar tanto Temperature como Top-P en valores altos',
              problem: 'Se combinan — T=1,5 + Top-P=0,95 produce salida más errática que cualquier parámetro por sí solo.',
              fix: 'Usa uno u otro como tu control principal de aleatoriedad, no ambos.'
            },
            {
              mistake: 'Forzar JSON en tareas de razonamiento complejo',
              problem: "El constrained decoding puede reducir la precisión porque el modelo solo puede elegir tokens que encajan en el schema.",
              fix: 'Usa el enfoque de dos etapas: razonamiento libre primero, luego extracción estructurada.'
            },
            {
              mistake: 'Escribir "devuelve JSON" sin mostrar el schema exacto',
              problem: 'El modelo adivina los nombres de campos, tipos y anidamiento — produciendo JSON inválido o malformado.',
              fix: 'Proporciona siempre el schema completo con tipos de campos y valores de enumeración.'
            },
            {
              mistake: 'Confiar en constraints negativas del cuerpo del prompt para el formato crítico',
              problem: '"No incluyas markdown" puede ser ignorado por el modelo, especialmente con temperature alta.',
              fix: "Usa stop sequences o un schema en la API cuando tu modelo los admita."
            },
            {
              mistake: 'Copiar configuraciones de temperature entre modelos',
              problem: "El mismo valor no se comporta igual en dos modelos, y algunos modelos actuales rechazan el parámetro.",
              fix: 'Prueba cada configuración de parámetro por modelo en tu pipeline de producción.'
            }
          ],
        },
        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[¿Qué es el prompt engineering?](/es/prompt-engineering/what-is-prompt-engineering) — principios fundamentales detrás del diseño de instrucciones de IA estructuradas',
            '[Temperature y Top-P explicados](/es/prompt-engineering/temperature-and-top-p-control-ai-creativity) — análisis profundo de los dos parámetros primarios de aleatoriedad',
            '[Escribe mejor código con IA](/es/prompt-engineering/write-better-code-with-ai) — aplicando técnicas de control de salida en workflows de generación de código',
            'Tool use y function calling — salida estructurada vía definiciones de herramientas y schemas de función',
            '[Tokens y economía de tokens](/es/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — comprensión de los costos de tokens para constrained decoding y pipelines de dos etapas',
            'Manejo de errores en aplicaciones LLM — detección y recuperación de salida malformada en sistemas de producción',
            '[Prompts para Datos Estructurados Confiables](/es/prompt-engineering/prompts-for-reliable-structured-data)',
            "[Structured output y JSON Mode](/es/prompt-engineering/structured-output-and-json-mode) — JSON mode frente a la salida restringida por schema",
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'Cómo controlar el formato de salida de la IA',
          numberedItems: [
            '**Especifica siempre el formato de salida deseado explícitamente en el prompt.** En lugar de "resume esto", di: "Resume como una lista de 5–7 puntos, cada uno de 1–2 oraciones. Usa voz activa. No incluyas opiniones." Sé específico sobre la estructura: puntos, tablas, JSON, markdown, texto plano.',
            "**Usa un JSON Schema para imponer salida estructurada cuando la API lo ofrezca (OpenAI, Anthropic, Gemini).** Define nombres, tipos, campos obligatorios y valores enum. En modo estricto, una respuesta completa sigue el schema; aun así, comprueba rechazos y salidas cortadas.",
            '**Proporciona un ejemplo del formato de salida exacto que quieres.** Muéstrale al modelo un ejemplo concreto: "Formatea así: { \\"topic\\": \\"...\\", \\"key_points\\": [...], \\"confidence\\": \\"high|medium|low\\" }." Los ejemplos son más potentes que las descripciones solas.',
            '**Usa lenguaje basado en constraints: "Debes X, no debes Y, siempre Z."** Evita el lenguaje suave ("intenta", "apunta a"). Di: "Devuelve exactamente 3 pasos, ni más ni menos. No uses jerga técnica. Siempre incluye una advertencia si la recomendación tiene limitaciones."',
            '**Prueba tu especificación de formato de salida en un ejemplo antes de ejecutarla a escala.** Genera una salida, comprueba si coincide con tu especificación, ajusta el prompt si es necesario. Esto evita descubrir problemas de formato después de procesar 100 elementos.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Cuál es la diferencia entre Temperature y Top-P en los LLMs?',
              a: 'Temperature (T) escala toda la distribución de probabilidad softmax de predicciones del siguiente token: T = 0,0 siempre selecciona el token de mayor probabilidad (determinista); T = 1,0 conserva la distribución natural; T = 2,0 la aplana hacia la aleatoriedad. Top-P (muestreo de núcleo) selecciona del conjunto mínimo de tokens cuya probabilidad acumulada alcanza P. Controlan aspectos diferentes y no deben configurarse ambos en valores altos simultáneamente.',
            },
            {
              q: '¿Forzar la salida JSON reduce la calidad de respuesta de la IA?',
              a: "Puede ocurrir. BoundaryML, que ofrece un método de parsing alternativo, informó en BFCL con gpt-4o un 93,63 % de precisión con parsing libre frente a un 91,37 % con el function calling estricto de OpenAI, 2,26 puntos de diferencia que no ha vuelto a medir. El constrained decoding bloquea tokens que romperían el schema aunque otro diera mejor respuesta. En tareas de mucho razonamiento, prueba dos etapas.",
            },
            {
              q: '¿Qué es el constrained decoding y cómo garantiza la salida JSON?',
              a: "El constrained decoding comprueba en cada paso qué tokens aún pueden llevar a una salida válida y bloquea el resto. Por eso una respuesta completa cumple el schema; las excepciones son rechazos y respuestas cortadas. OpenAI lo ofrece mediante `text.format` (Responses API) o `response_format` (Chat Completions) con `strict: true`. Claude ofrece `output_config.format` para la respuesta y `strict: true` para las entradas de herramientas, y se pueden combinar.",
            },
            {
              q: '¿Qué formato de salida debo usar para pipelines LLM de producción?',
              a: "JSON es la elección habitual porque se corresponde con objetos tipados de API y los grandes proveedores pueden restringirlo con un schema. Usa JSONL para flujos de eventos y lotes, y CSV para sistemas que esperan tablas. Las etiquetas XML sirven para estructurar un prompt, pero cuesta más validarlas como salida.",
            },
            {
              q: '¿En qué se diferencian las stop sequences de las constraints negativas en los prompts?',
              a: 'Las stop sequences se aplican a nivel de API — el modelo se detiene en el instante en que aparece la cadena especificada, cuando el modelo y el endpoint las admiten. Las constraints negativas en el cuerpo del prompt no son vinculantes — el modelo puede violarlas. Usa ambas: stop sequences para terminación estructural, constraints negativas para dar forma al contenido.',
            },
            {
              q: "¿Cómo pruebo prompts que dependen de salidas estructuradas?",
              a: "Analiza y valida cada respuesta contra el schema en el código. Mantén un conjunto fijo de pruebas con casos normales y límite, como entradas vacías, muy largas o fuera de tema. Revisa el motivo de parada o el estado para detectar rechazos y cortes, compara los valores con los esperados y repite las pruebas cuando cambien el modelo, el prompt o el schema.",
            },
            {
              q: "¿Qué herramientas imponen un JSON Schema a la salida de un LLM?",
              a: "APIs alojadas: OpenAI Structured Outputs, structured outputs de Claude y `response_format` de Gemini. Autoalojado: `structured_outputs` de vLLM, el parámetro `format` de Ollama y bibliotecas como Outlines o XGrammar. Pydantic (Python) y Zod (TypeScript) ayudan a definir el schema y validar la respuesta.",
            },
            {
              q: "¿El constrained decoding hace que mi pipeline cumpla el RGPD?",
              a: "No. Solo controla la forma de la salida. Si hay datos personales, sigues necesitando una base jurídica (artículo 6), un contrato de encargo con el proveedor que actúe como encargado (artículo 28) y garantías para transferencias fuera de la UE. El autoalojamiento es una opción, no un cumplimiento automático. Esto no es asesoramiento jurídico.",
            },
            {
              q: "¿Es útil la salida estructurada para pymes?",
              a: "Encaja en trabajos repetitivos como procesar documentos, clasificar tickets o importar datos al ERP, donde un programa lee el resultado. Empieza con un schema, valida cada respuesta en el código y deja que una persona revise lo que afecte a clientes, dinero o asuntos legales.",
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes y lecturas adicionales',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — guía oficial: `text.format`, `response_format`, modo estricto, rechazos y salidas incompletas",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — anuncio de agosto de 2024 con los resultados en schemas complejos",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, strict tool use y límites del schema",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — parámetros de muestreo y prefill eliminados",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — parámetros no admitidos en modelos de razonamiento",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — salida con schema en la API de Gemini",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — el parámetro `format` para modelos locales",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — salida restringida en servidores propios",
            "[TOON format](https://github.com/toon-format/toon) — definición del formato y cuándo no usarlo",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — ficha del modelo",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — comparación en BFCL del creador de BAML",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — elección de formato en pipelines LLM",
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-ar.webp',
      title: 'التحكم في المخرجات: التوافق مع ⁨JSON Schema⁩ والفك المقيّد واختيار التنسيق',
      intro: "**المخرجات المقيّدة بمخطط تجعل الإجابة المكتملة غير المرفوضة تتبع JSON Schema الخاص بك. عند إطلاق Structured Outputs في أغسطس 2024 أفادت OpenAI بأن gpt-4o-2024-08-06 حقق 100% في تقييمها للمخططات المعقدة، مقابل أقل من 40% لنموذج gpt-4-0613. قد يحدث الرفض أو قطع الإجابة أو ورود قيم خاطئة، لذا يجب على شيفرتك التحقق من ذلك.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 دقيقة للقراءة",
      seoTitle: 'التحكم في مخرجات الذكاء الاصطناعي وتوافق ⁨JSON 2026⁩',
      metaDescription: "تحكّم في مخرجات LLM عبر structured outputs والفك المقيّد: معاملات API في OpenAI وClaude وGemini وOllama، والحدود وما يجب التحقق منه.",
      ogTitle: "التحكم في مخرجات LLM: JSON Schema والفك المقيّد",
      ogDescription: "الموجّه وحده لا يضمن التنسيق. القيد بالمخطط يشمل الإجابات المكتملة. المعاملات والحدود وخطوات التحقق.",
      twitterTitle: 'التحكم في مخرجات الذكاء الاصطناعي: JSON ودرجة الحرارة وتسلسلات التوقف (٢٠٢٦)',
      twitterDescription: "تجعل structured outputs الإجابات المكتملة تتبع مخططك. يبقى التحقق من الرفض والقطع والقيم الخاطئة ضرورياً.",
      educationalLevel: 'مبتدئ',
      audience: 'المطورون الذين يبنون مسارات نماذج اللغة الإنتاجية التي تتطلب مخرجات منظّمة',
      toc: [
        { label: 'ما هي المستويات الثلاثة للتحكم في المخرجات؟', anchor: 'three-levels' },
        { label: "ما معامل API الذي يفرض المخطط؟", anchor: 'api-parameters' },
        { label: 'كيف تتحكم في تنسيق المخرجات عبر هندسة الموجّهات؟', anchor: 'prompt-engineering' },
        { label: 'كيف يبدو موجّه مخرجات منظّمة جيد؟', anchor: 'good-prompt' },
        { label: 'ما قواعد تنسيق المخرجات التي تنطبق على كل نموذج؟', anchor: 'model-rules' },
        { label: 'ما معاملات أخذ العينات التي تتحكم في توليد المخرجات؟', anchor: 'sampling-parameters' },
        { label: 'ما المقايضة بين الاستدلال والتنسيق؟', anchor: 'reasoning-tradeoff' },
        { label: "كيف تصمم مخططاً جيداً؟", anchor: 'schema-design' },
        { label: 'كيف تقارن النماذج الرئيسية في التحكم في التنسيق؟', anchor: 'model-comparison' },
        { label: 'كيف تختلف تسلسلات التوقف عن القيود السلبية؟', anchor: 'stop-sequences' },
        { label: 'ما الاعتبارات العالمية والإقليمية؟', anchor: 'global-regional' },
        { label: 'النقاط الرئيسية', anchor: 'key-takeaways' },
        { label: 'كيفية التحكم في تنسيق مخرجات الذكاء الاصطناعي (خطوة بخطوة)', anchor: 'how-to' },
        { label: 'الأخطاء الشائعة', anchor: 'common-mistakes' },
        { label: 'الأسئلة الشائعة', anchor: 'faq' },
        { label: 'المصادر', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'التحكم في المخرجات: التوافق مع JSON Schema والفك المقيّد واختيار التنسيق',
        description: "تحكّم في مخرجات LLM عبر structured outputs والفك المقيّد: معاملات API في OpenAI وClaude وGemini وOllama، والحدود وما يجب التحقق منه.",
        url: 'https://www.promptquorum.com/ar/prompt-engineering/control-the-output',
        inLanguage: 'ar',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'ar'),
        keywords: ['التحكم في المخرجات', 'الفك المقيّد', 'مخطط JSON', 'المخرجات المنظّمة', 'درجة الحرارة', 'top-p', 'معاملات أخذ العينات', 'هندسة الموجّهات'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'مبتدئ',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'التحكم في المخرجات: الموضوعات الرئيسية',
        'description': 'المفاهيم الرئيسية لإدارة المخرجات المنظّمة لنماذج الذكاء الاصطناعي',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'المستويات الثلاثة للتحكم في المخرجات', 'description': 'أساليب الموجّه والمخطط والفك المقيّد مع مقايضاتها' },
          { '@type': 'ListItem', 'position': 2, 'name': 'التحكم في تنسيق المخرجات عبر الموجّهات', 'description': 'تقنيات خاصة بكل نموذج لتحقيق التوافق مع JSON بدون الفك المقيّد' },
          { '@type': 'ListItem', 'position': 3, 'name': 'معاملات أخذ العينات', 'description': 'درجة الحرارة وTop-P وTop-K وmax_tokens ومعاملات العقوبة موضّحة' },
          { '@type': 'ListItem', 'position': 4, 'name': 'مقايضة الاستدلال والتنسيق', 'description': 'فهم انخفاض الدقة من الفك المقيّد وحلول المرحلتين' },
          { '@type': 'ListItem', 'position': 5, 'name': 'تسلسلات التوقف والقيود', 'description': 'استخدام القيود على مستوى API والتعليمات السلبية للتحكم في حدود المخرجات' },
        ],
      },
      sections: {
        definition: {
          id: 'three-levels',
          title: 'ما هي المستويات الثلاثة للتحكم في المخرجات؟',
          snippets: [
            { type: 'in-one-sentence', text: 'يأتي التحكم في المخرجات على ثلاثة مستويات — تعليمات الاستفسار، والمخططات المهيكلة، وconstrained decoding — وينبغي أن يناسب المستوى المهمة بدلاً من اللجوء دائماً إلى الأشد صرامة.' },
            { type: 'in-plain-terms', text: 'تخيّل الأمر كمقدار إحكام قبضتك على المِقود. تكفي تعليمة بسيطة لمعظم الرحلات. ويبقيك المخطط داخل المسار حين يكون التنسيق مهماً فعلاً. أما constrained decoding فيلحم المِقود في مكانه: آمن، لكن النموذج لم يعد قادراً على تفادي أي مشكلة.' },
          ],
          content: [
            'يعمل التحكم في المخرجات على ثلاثة مستويات متمايزة — القائم على الموجّه والقائم على المخطط والفك المقيّد — حيث يقدّم كل منها ضمانات تنسيق أقوى تدريجيًّا مع مقايضات أكبر تدريجيًّا في مقابل جودة الاستدلال.',
            "التنسيق عبر الموجّه يوجّه النموذج بلغة طبيعية (\"Return JSON with fields: name, email, score\"). ينجح غالباً، لكن لا شيء يفرض أسماء الحقول أو أنواعها، لذا تحتاج الشيفرة إلى معالجة الأخطاء. يصف Function calling / Tool use البنية رسمياً؛ ومن دون الوضع الصارم يبقى المخطط توجيهاً قوياً. يحجب الفك المقيّد الرموز التي تخالف المخطط، فتطابقه الإجابة المكتملة. أما الرفض أو قطع الإجابة بسبب حد الرموز فقد يؤديان إلى الفشل.",
            "يترك أسلوب المرحلتين نموذجاً مثل Claude Opus 5.5 من Anthropic أو GPT-6.3 Astra من OpenAI يستدل بلا قيود في المرحلة 1، ثم يمرر النص إلى استدعاء ثانٍ مقيّد في المرحلة 2. ويمكن أن يستخدم هذا الاستدعاء نموذجاً صغيراً مثل Osmosis-Structure-0.6B، الذي يقول مطوّره إنه دُرّب على نحو 500,000 مثال.",
            'بكلمة واحدة: كيّف مستوى قيد المخرجات بالمهمة — استخدم الفك المقيّد فقط عندما تكون صحة التنسيق أهم من عمق الاستدلال.',
          ],
          columns: ["المستوى", "ضمان التنسيق", "تأثير الاستدلال", "الأفضل لـ"],
          rows: [
            { "المستوى": "عبر الموجّه (\"return JSON\")", "ضمان التنسيق": "غير مضمون", "تأثير الاستدلال": "لا يوجد", "الأفضل لـ": "النماذج الأولية والمسارات البسيطة" },
            { "المستوى": "Function calling دون الوضع الصارم", "ضمان التنسيق": "غير مضمون", "تأثير الاستدلال": "صغير عادةً", "الأفضل لـ": "اختيار الأدوات وحلقات الوكلاء" },
            { "المستوى": "الفك المقيّد (strict)", "ضمان التنسيق": "وفق المخطط إذا اكتملت الإجابة", "تأثير الاستدلال": "محتمل، اختبره على مهمتك", "الأفضل لـ": "استخراج البيانات والأحجام الكبيرة" },
            { "المستوى": "مرحلتان (حر ثم استدعاء مقيّد)", "ضمان التنسيق": "وفق المخطط في المرحلة 2", "تأثير الاستدلال": "المرحلة 1 بلا قيود", "الأفضل لـ": "استدلال معقد مع تنسيق ثابت" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "ما معامل API الذي يفرض المخطط؟",
          content: [
            "يسمّي كل مزود الإعداد باسم مختلف. تقبل الخيارات أدناه جميعها JSON Schema مع حدود خاصة بكل مزود.",
          ],
          columns: ["API", "المعامل", "ملاحظة"],
          rows: [
            { "API": "OpenAI Responses API", "المعامل": "`text.format` مع `strict: true`", "ملاحظة": "تستخدم Chat Completions `response_format`" },
            { "API": "Claude API", "المعامل": "`output_config.format`", "ملاحظة": "`strict: true` لمُدخلات الأدوات" },
            { "API": "Gemini Interactions API", "المعامل": "`response_format` مع `schema`", "ملاحظة": "اضبط `mime_type` على `application/json`" },
            { "API": "Ollama", "المعامل": "`format`", "ملاحظة": "تقول الوثائق إن Ollama Cloud لا يدعمه" },
            { "API": "vLLM", "المعامل": "`structured_outputs`", "ملاحظة": "أُزيل `guided_json` في v0.12.0" },
          ],
          tableFormat: true,
        },
        promptStructure: {
          id: 'prompt-engineering',
          title: 'كيف تتحكم في تنسيق المخرجات عبر هندسة الموجّهات؟',
          content: [
            "كتابة المخطط صراحةً في الموجّه هي أبسط نقطة بداية: لا تتطلب ميزة خاصة في API، لكن لا شيء يفرضها. اذكر أسماء الحقول وأنواعها والقيم المسموحة، واطلب إرجاع الكائن فقط.",
            "نقاط بداية للاختبار: مع Claude Opus 5.5 ضع التنسيق داخل وسوم XML كما تقترح أدلة Anthropic. ومع GPT-6.3 Astra استخدم قواعد تنسيق مرقّمة قرب المُدخل. ومع Gemini 4 اذكر المخطط في البداية وكرره في نهاية الموجّه الطويل. قِس كل صيغة على مُدخلاتك.",
          ],
        },
        badPrompt: {
          content: ['**موجّه ضعيف — بلا بنية ولا تحديد تنسيق:**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },
        goodPrompt: {
          id: 'good-prompt',
          title: "كيف يبدو موجّه مخرجات منظّمة جيد (Claude)؟",
          content: ['**موجّه جيد — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },
        promptOutcome: {
          content: [
            'الموجّه المنظّم بـXML يُرسّخ عقد تنسيق المخرجات مع الحفاظ على الاستدلال الحر داخل الكتلة `<task>`. لا حاجة للفك المقيّد — Claude Opus 5 يلتزم في أكثر من ٩٣٪ من استدعاءات الإنتاج بهذه البنية.',
          ],
        },
        goodPromptGPT: {
          title: "كيف يبدو موجّه مخرجات منظّمة جيد (GPT)؟",
          content: ["**موجّه جيد — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },
        modelRules: {
          id: 'model-rules',
          title: 'ما قواعد تنسيق المخرجات التي تنطبق على كل نموذج؟',
          content: ['لكل نموذج لغة كبير رئيسي تفضيلات بنيوية متمايزة للتوافق مع تنسيق المخرجات:'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — وسوم XML مثل `<output_format>`؛ لضمان المخطط استخدم `output_config.format` لا التعبئة المسبقة للرد (فهي تُرجع خطأ)",
            "**GPT-6.3 Astra (OpenAI)** — قواعد تنسيق مرقّمة؛ لضمان المخطط استخدم `text.format` في Responses API مع `strict: true`",
            "**Gemini 4 (Google DeepMind)** — مخطط قصير وصريح؛ لفرضه مرّر JSON Schema في `response_format`",
            "**النماذج المحلية عبر Ollama** (مثل Llama أو Qwen أو Mistral) — مرّر المخطط في `format` وصِفه أيضاً في الموجّه كما توصي وثائق Ollama",
          ],
        },
        parameters: {
          id: 'sampling-parameters',
          title: 'ما معاملات أخذ العينات التي تتحكم في توليد المخرجات؟',
          content: [
            'درجة الحرارة (T) وTop-P وTop-K وmax_tokens وfrequency_penalty وpresence_penalty ستة معاملات مستقلة تُحدد معًا طول المخرجات وعشوائيتها وتكرارها — ويجب ضبطها بشكل متسق لا متعارض.',
            'درجة الحرارة (T) تُوسّع توزيع softmax للمخرجات: مع T = 0.0 يختار النموذج دائمًا الرمز الأعلى احتمالًا (حتمي)؛ مع T = 2.0 يكاد يكون التوزيع مسطّحًا وتصبح المخرجات متشتتة. Top-P (أخذ عينات النواة) يختار من المجموعة الدنيا من الرموز التي يبلغ احتمالها المتراكم P. Top-K يُقيّد التوليد على الرموز الـK الأعلى احتمالًا في كل خطوة.',
            'صيغة softmax مع درجة الحرارة: P(token) = exp(logit / T) / sum(exp(logits / T)). حين تقترب T من الصفر، يقترب الرمز الأعلى logit من احتمال 1.0.',
            "لا تقبل كل النماذج هذه الإعدادات. يطلب دليل الترحيل من Anthropic لنموذج Claude Opus 5.5 حذف `temperature` و`top_p` و`top_k`، وتُدرج وثائق Azure OpenAI من Microsoft المعاملات `temperature` و`top_p` والعقوبتين على أنها غير مدعومة في نماذج الاستدلال. راجع مرجع API لنموذجك قبل الاعتماد على الجدول أدناه.",
          ],
          columns: ['المعامل', 'النطاق', 'مركّز / واقعي', 'إبداعي / متنوع'],
          rows: [
            { 'المعامل': 'درجة الحرارة (T)', 'النطاق': '0.0–2.0', 'مركّز / واقعي': '0.0–0.3', 'إبداعي / متنوع': '0.7–1.0' },
            { 'المعامل': 'Top-P', 'النطاق': '0.0–1.0', 'مركّز / واقعي': '0.3–0.5', 'إبداعي / متنوع': '0.9–1.0' },
            { 'المعامل': 'Top-K', 'النطاق': '1–حجم المفردات', 'مركّز / واقعي': '10–20', 'إبداعي / متنوع': '50–100' },
            { 'المعامل': 'max_tokens', 'النطاق': 'يعتمد على المهمة', 'مركّز / واقعي': '256–512', 'إبداعي / متنوع': '2048–8192' },
            { 'المعامل': 'frequency_penalty', 'النطاق': '-2.0 إلى 2.0', 'مركّز / واقعي': '0.3–0.5 (تقليل التكرار)', 'إبداعي / متنوع': '0.0–0.2' },
            { 'المعامل': 'presence_penalty', 'النطاق': '-2.0 إلى 2.0', 'مركّز / واقعي': '0.0–0.2', 'إبداعي / متنوع': '0.5–0.8' },
          ],
          tableFormat: true,
        },
        parameterWarning: {
          content: [
            '**قاعدة حرجة:** لا تضبط درجة الحرارة وTop-P على قيم عالية في آن واحد. درجة الحرارة تُوسّع التوزيع الكامل أولًا؛ ثم يأخذ Top-P عينات من كتلة الاحتمال العلوية المُوسَّعة بالفعل. الجمع بين T = 1.5 وTop-P = 0.95 ينتج مخرجات أكثر اضطرابًا من أي معامل منفردًا.',
            '`frequency_penalty` يُقلّل احتمال الرموز بنسبة تتناسب مع عدد مرات ظهورها — القيم الموجبة تُزيل العبارات المتكررة؛ السلبية تُشجّع التكرار بنشاط. `presence_penalty` يُطبّق عقوبة لمرة واحدة على أي رمز ظهر بالفعل، بصرف النظر عن التكرار — يدفع النموذج لإدخال مفردات ومواضيع جديدة.',
          ],
        },
        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: 'ما المقايضة بين جودة الاستدلال وضمانات تنسيق المخرجات؟',
          content: [
            "قد يكلّف فرض JSON شيئاً من الدقة. في تشغيل لمعيار BFCL الخاص باستدعاء الدوال باستخدام gpt-4o، أفادت BoundaryML (مطوّرة BAML التي تقدم أسلوب تحليل بديلاً) بنسبة 93.63% للتحليل الحر مقابل 91.37% للاستدعاء الصارم للدوال من OpenAI. ويقول المؤلفون إنهم لم يعيدوا القياس.",
            "الآلية: يحجب الفك المقيّد الرموز التي لا تناسب الموضع الحالي في المخطط. إذا اشترط المخطط عدداً صحيحاً وكانت القيمة الصحيحة `51.7`، فلن يستطيع النموذج إلا إرجاع عدد صحيح: JSON صالح وقيمة خاطئة. كما يجب تهريب نص الاستدلال المكتوب داخل سلسلة JSON. عند استخدام استدعاء واحد ضع حقل الاستدلال قبل حقل الإجابة.",
            "إعداد شائع عند الحاجة إلى استدلال وتنسيق ثابت معاً: (1) **المرحلة 1** — أرسل المهمة بلا قيود: \"حلّل هذا واشرح استدلالك.\" (2) **المرحلة 2** — مرّر النص إلى نموذج صغير بمخطط صارم: \"استخرج البيانات الأساسية من هذا التحليل وأعدها وفق JSON Schema هذا.\"",
            "هكذا تبقى المرحلة 1 حرة ولا يُطبّق المخطط إلا في المرحلة 2. يضيف ذلك استدعاءً ثانياً قد ينقل قيمة بشكل خاطئ، لذا قارن النتائج على مجموعة اختبار.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "كيف تصمم مخططاً يملؤه النموذج بشكل صحيح؟",
          content: [
            "قد يحمل الكائن الصالح قيماً خاطئة. تقلل هذه النقاط الخطر:",
          ],
          items: [
            "**التعليل قبل الحكم** — ضع حقل `reasoning` قصيراً قبل التصنيف أو الدرجة",
            "**اسمح بالمجهول** — اقبل `null` كي لا يختلق النموذج قيمة",
            "**أسماء واضحة وقيم enum قليلة** — الخيارات التي تعالجها شيفرتك فقط",
            "**تحقق من المدعوم** — لا يدعم Claude مثلاً المخططات التكرارية ولا `oneOf`",
            "**تحقق بعد التحليل** — افحص الرفض وسبب التوقف ثم النطاقات وقواعد العمل",
          ],
        },
        promptquorumTest: {
          id: 'model-comparison',
          title: 'كيف تقارن النماذج الرئيسية في التحكم في تنسيق المخرجات؟',
          content: [
            'اختُبر في [PromptQuorum](https://www.promptquorum.com/) — ٣٠ موجّه تحكم في المخرجات أُرسلت لثلاثة نماذج: حقق Claude Opus 5 توافق JSON بنسبة ٩٣٪ باستخدام تعليمات تنسيق بعلامات XML بدون الفك المقيّد. حقق GPT-5.6 توافق ٨٩٪ باستخدام قواعد تنسيق مُرقَّمة. حقق Gemini 3.1 Pro توافق ٩١٪ مع المخطط المُشار إليه في البداية والنهاية. أنتجت النماذج الثلاثة استدلالًا أقصر وأقل اكتمالًا حين فُعّل الفك المقيّد بـ`strict: true`.',
          ],
        },
        stopSequences: {
          id: 'stop-sequences',
          title: 'كيف تختلف تسلسلات التوقف عن القيود السلبية؟',
          content: [
            'تسلسلات التوقف — الرموز التي تُنهي مخرجات النموذج فورًا عند توليدها — هي آلية التحكم في المخرجات الأكثر حتمية: يتوقف النموذج في اللحظة التي تظهر فيها السلسلة المحددة، بصرف النظر عن السياق المتبقي.',
            'تُمرَّر تسلسلات التوقف كمصفوفة من السلاسل في استدعاء API (معامل `stop` في OpenAI، `stop_sequences` في Anthropic). استخدامات إنتاجية شائعة:',
            "يختلف الدعم: بعض النماذج والواجهات الحالية لا تقبل تسلسلات التوقف، لذا راجع مرجع API للنموذج الذي تستخدمه.",
          ],
          items: [
            '`["###"]` — تُنهي التوليد بعد علامة قسم منظّمة، مانعةً الاستمرار نحو محتوى غير ذي صلة',
            '`["</output>"]` — تُنهي بعد علامة إغلاق XML، ضامنةً إعادة المحتوى المُعلَّم فقط',
            '`["\\n\\n"]` — تحدّ المخرجات بفقرة واحدة لمهام التصنيف أو الإجابات القصيرة',
            '`["Human:", "User:"]` — تمنع النموذج من هلوسة استمرار محادثة محاكاة',
          ],
        },
        stopSequencesConclusion: {
          content: [
            'القيود السلبية في نص الموجّه — "لا تُضمّن التفسيرات"، "بلا markdown"، "لا تُضف جملًا تمهيدية" — تُقلّل أنماط المخرجات غير المرغوب فيها لكنها لا تستطيع ضمان التوافق كما تفعل تسلسلات التوقف. استخدم كليهما: تسلسلات التوقف للإنهاء البنيوي، القيود السلبية لتشكيل المحتوى.',
          ],
        },
        formatChoices: {
          title: 'ما تنسيق المخرجات الذي تستخدمه لمسارات الإنتاج؟',
          content: [
            "JSON خيار شائع في مسارات الإنتاج لأنه يقابل مباشرة كائنات API والمصفوفات والبيانات ذات الأنواع. وقد يغيّر فرضه بالفك المقيّد جودة الإجابة، ولذلك فإن اختيار التنسيق قرار معماري.",
            "TOON (Token-Oriented Object Notation) ترميز مضغوط لنموذج بيانات JSON مخصص لمُدخلات النموذج. يوصي مؤلفوه به لقوائم الكائنات المتجانسة لا للبيانات شديدة التداخل. يمكنك ترميز المُدخل بصيغة TOON وطلب مخرجات JSON وفق مخطط.",
          ],
          columns: ['تنسيق المخرجات', 'حالة الاستخدام', 'ملاحظات'],
          rows: [
            { 'تنسيق المخرجات': 'JSON', 'حالة الاستخدام': 'واجهات API والمسارات ومخازن المستندات', 'ملاحظات': 'دعم مخرجات منظّمة أصلي من جميع المزوّدين الرئيسيين' },
            { 'تنسيق المخرجات': 'JSONL', 'حالة الاستخدام': 'تدفقات الأحداث والمعالجة الدفعية', 'ملاحظات': 'كائن JSON واحد لكل سطر؛ مناسب للبثّ والتسجيل' },
            { 'تنسيق المخرجات': 'CSV', 'حالة الاستخدام': 'التكامل مع الأنظمة القديمة', 'ملاحظات': 'أبسط لكن بلا بنية متداخلة؛ جيد للبيانات الجدولية' },
            { 'تنسيق المخرجات': 'YAML', 'حالة الاستخدام': 'قطع الإعداد', 'ملاحظات': 'قابل للقراءة البشرية؛ يُستخدم في سياقات CI/CD والبنية التحتية' },
            { 'تنسيق المخرجات': 'XML', 'حالة الاستخدام': 'التكامل المؤسسي', 'ملاحظات': 'مطوّل؛ يفضّله Claude كتنسيق بنية موجّه، لا كمخرجات' },
            { 'تنسيق المخرجات': 'Markdown', 'حالة الاستخدام': 'التقارير القابلة للقراءة والتوثيق', 'ملاحظات': 'سيء للمعالجة اللاحقة؛ أفضل للمستهلكين البشريين' },
          ],
          tableFormat: true,
        },
        globalContext: {
          id: 'global-regional',
          title: 'ما الاعتبارات العالمية والإقليمية للتحكم في المخرجات؟',
          content: [
            "تحتاج الفرق التي تعالج بيانات شخصية في الاتحاد الأوروبي إلى أساس قانوني وفق المادة 6 من GDPR، وينبغي أن تطبّق حماية البيانات منذ التصميم (المادة 25) عند اختيار حقول المخطط. وتتناول المادة 22 القرارات المبنية على المعالجة الآلية وحدها ولها آثار قانونية أو مشابهة جسيمة، وهذا مهم إذا غذّت المخرجات المنظمة التقييم أو الأهلية.",
            "لإبقاء الاستدلال على خوادمك يمكن تشغيل النماذج مفتوحة الأوزان، ومنها نماذج Mistral، في vLLM مع قيود JSON Schema (الحقل `structured_outputs`) أو في Ollama. تحدد الاستضافة الذاتية مكان معالجة البيانات، لكنها وحدها لا تجعل النظام متوافقاً مع GDPR.",
            "تنشر Qwen (Alibaba) وDeepSeek نماذج مفتوحة الأوزان يمكن تشغيلها محلياً؛ وتنظّم التدابير المؤقتة الصينية للذكاء الاصطناعي التوليدي (2023) الخدمات المقدمة للجمهور هناك. وفي البيئات المستضافة ذاتياً، ومنها تشغيل Ollama في اليابان، توفر مكتبات مثل Outlines وXGrammar الفك المقيّد. هذا القسم معلومات عامة وليس استشارة قانونية.",
          ],
        },
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            "أفادت OpenAI بأقل من 40% لنموذج gpt-4-0613 و100% لنموذج gpt-4o-2024-08-06 مع Structured Outputs في المخططات المعقدة (أغسطس 2024)",
            "أفادت BoundaryML بنسبة 91.37% للاستدعاء الصارم مقابل 93.63% للتحليل الحر (gpt-4o، BFCL)، فاختبر على مهمتك",
            'لا تضبط درجة الحرارة وTop-P على قيم عالية في آن واحد — يتضافران لإنتاج مخرجات أكثر اضطرابًا من أي معامل منفردًا',
            "يقلل `frequency_penalty` و`presence_penalty` (من -2.0 إلى 2.0) التكرار، لكن بعض نماذج الاستدلال لا تقبلهما",
            "تنهي تسلسلات التوقف التوليد على مستوى API؛ أما القيد السلبي في الموجّه فمجرد تعليمات قد يغفلها النموذج",
            "عندما يقبل النموذج temperature: من 0.0 إلى 0.3 للمهام الواقعية ومن 0.7 إلى 1.0 للإبداعية؛ وفوق 1.2 خطر عدم الترابط",
            'يحقق Claude Opus 5 توافق JSON بنسبة ٩٣٪ بموجّهات تنسيق مُعلَّمة بـXML؛ يحقق GPT-5.6 ٨٩٪ بقواعد تنسيق مُرقَّمة — كلاهما بدون الفك المقيّد',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'الأخطاء الشائعة في التحكم في المخرجات',
          mistakes: [
            {
              mistake: 'ضبط درجة الحرارة وTop-P معًا على قيم عالية',
              problem: 'يتضافران — T=1.5 + Top-P=0.95 ينتجان مخرجات أكثر اضطرابًا من أي معامل منفردًا.',
              fix: 'استخدم أحدهما كعنصر تحكم رئيسي في العشوائية، لا كليهما.'
            },
            {
              mistake: 'إجبار JSON في مهام الاستدلال المعقد',
              problem: "قد يخفض الفك المقيّد الدقة لأن النموذج لا يختار إلا الرموز المطابقة للمخطط.",
              fix: 'استخدم نهج المرحلتين: استدلال حر أولًا، ثم استخراج منظّم.'
            },
            {
              mistake: 'كتابة "أعِد JSON" بدون إظهار المخطط الدقيق',
              problem: 'النموذج يخمّن أسماء الحقول والأنواع والتداخل — منتجًا JSON غير صالح أو مشوّه.',
              fix: 'قدّم دائمًا المخطط الكامل بأنواع الحقول وقيم التعداد.'
            },
            {
              mistake: 'الاعتماد على القيود السلبية في نص الموجّه للتنسيق الحرج',
              problem: '"لا تُضمّن markdown" قد يتجاهله النموذج، خاصةً مع درجة حرارة عالية.',
              fix: "استخدم تسلسلات التوقف أو المخطط على مستوى API عندما يدعمها نموذجك."
            },
            {
              mistake: 'نسخ إعدادات درجة الحرارة بين النماذج',
              problem: "القيمة نفسها لا تعطي السلوك نفسه في نموذجين، وبعض النماذج الحالية ترفض هذا المعامل.",
              fix: 'اختبر كل إعداد معامل لكل نموذج في مسار الإنتاج الخاص بك.'
            }
          ],
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[ما هي هندسة الموجّهات؟](/ar/prompt-engineering/what-is-prompt-engineering) — المبادئ الأساسية وراء تصميم تعليمات الذكاء الاصطناعي المنظّمة',
            '[درجة الحرارة وTop-P موضّحَان](/ar/prompt-engineering/temperature-and-top-p-control-ai-creativity) — تحليل معمّق للمعاملين الرئيسيين للعشوائية',
            '[اكتب كودًا أفضل بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai) — تطبيق تقنيات التحكم في المخرجات في سير عمل توليد الكود',
            'استخدام الأدوات واستدعاء الوظائف — المخرجات المنظّمة عبر تعريفات الأدوات ومخططات الوظائف',
            '[الرموز واقتصادياتها](/ar/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — فهم تكاليف الرموز للفك المقيّد ومسارات المرحلتين',
            '[مطالبات للبيانات المنظمة الموثوقة](/ar/prompt-engineering/prompts-for-reliable-structured-data)',
            "[المخرجات المنظمة وJSON Mode](/ar/prompt-engineering/structured-output-and-json-mode) — مقارنة JSON mode بالمخرجات المقيّدة بمخطط",
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'كيفية التحكم في تنسيق مخرجات الذكاء الاصطناعي',
          numberedItems: [
            '**حدّد دائمًا تنسيق المخرجات المطلوب بشكل صريح في الموجّه.** بدلًا من "لخّص هذا"، قل: "لخّص كقائمة من ٥-٧ نقاط، كل منها من ١-٢ جملة. استخدم الصوت الفاعل. لا تُضمّن آراءً." كن محددًا بشأن البنية: نقاط أو جداول أو JSON أو markdown أو نص عادي.',
            "**استخدم JSON Schema لفرض المخرجات المنظمة عندما توفره الواجهة (OpenAI وAnthropic وGemini).** حدّد أسماء الحقول وأنواعها والحقول المطلوبة وقيم enum. في الوضع الصارم تتبع الإجابة المكتملة المخطط، لكن تحقق من الرفض والقطع.",
            '**قدّم مثالًا على تنسيق المخرجات الدقيق الذي تريده.** أظهر للنموذج مثالًا ملموسًا: "نسّق هكذا: { \\"topic\\": \\"...\\", \\"key_points\\": [...], \\"confidence\\": \\"high|medium|low\\" }." الأمثلة أقوى من الأوصاف وحدها.',
            '**استخدم لغة قائمة على القيود: "يجب X، لا يجب Y، دائمًا Z."** تجنّب اللغة اللينة ("حاول"، "اهدف إلى"). قل: "أعِد بالضبط ٣ خطوات، لا أقل ولا أكثر. لا تستخدم المصطلحات التقنية. أدرج دائمًا تحذيرًا إن كانت التوصية لها قيود."',
            '**اختبر مواصفات تنسيق مخرجاتك على مثال قبل التشغيل على نطاق واسع.** ولّد مخرجًا، تحقق إن كان يتطابق مع مواصفتك، اضبط الموجّه إن لزم. هذا يمنع اكتشاف مشاكل التنسيق بعد معالجة ١٠٠ عنصر.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'ما الفرق بين درجة الحرارة وTop-P في نماذج اللغة الكبيرة؟',
              a: 'درجة الحرارة (T) تُوسّع توزيع احتمال softmax الكامل: T = 0.0 دائمًا يختار الأعلى احتمالًا (حتمي)؛ T = 1.0 يحفظ التوزيع الطبيعي؛ T = 2.0 يُسوّيه نحو العشوائية. Top-P (أخذ عينات النواة) يختار من المجموعة الدنيا من الرموز التي احتمالها المتراكم يبلغ P. يتحكمان في جوانب مختلفة ولا ينبغي ضبطهما معًا على قيم عالية.',
            },
            {
              q: 'هل يُقلّل إجبار مخرجات JSON من جودة استجابات الذكاء الاصطناعي؟',
              a: "قد يحدث ذلك. أفادت BoundaryML، التي تقدم أسلوب تحليل بديلاً، في معيار BFCL مع gpt-4o بدقة 93.63% للتحليل الحر مقابل 91.37% للاستدعاء الصارم من OpenAI، بفارق 2.26 نقطة لم يُعد قياسه. يحجب الفك المقيّد الرموز المخالفة للمخطط حتى لو كان رمز آخر سيعطي إجابة أفضل. للمهام كثيفة الاستدلال اختبر أسلوب المرحلتين.",
            },
            {
              q: 'ما الفك المقيّد وكيف يضمن مخرجات JSON؟',
              a: "يتحقق الفك المقيّد في كل خطوة من الرموز التي لا تزال تؤدي إلى مخرج مطابق للمخطط ويحجب البقية. لذا تطابق الإجابة المكتملة المخطط، باستثناء الرفض والقطع. توفر OpenAI ذلك عبر `text.format` (Responses API) أو `response_format` (Chat Completions) مع `strict: true`. ويوفر Claude `output_config.format` للرد و`strict: true` لمُدخلات الأدوات، ويمكن الجمع بينهما.",
            },
            {
              q: 'ما تنسيق المخرجات الذي يجب أن أستخدمه لمسارات نماذج اللغة الإنتاجية؟',
              a: "JSON هو الخيار المعتاد لأنه يقابل كائنات API ذات الأنواع ويمكن للمزودين الكبار تقييده بمخطط. استخدم JSONL لتدفقات الأحداث والمعالجة الدفعية، وCSV للأنظمة التي تتوقع جداول. وسوم XML مفيدة لتنظيم الموجّه لكن التحقق منها كمخرجات أصعب.",
            },
            {
              q: 'كيف تختلف تسلسلات التوقف عن القيود السلبية في الموجّهات؟',
              a: 'تسلسلات التوقف تُطبَّق على مستوى API — يتوقف النموذج فورًا حين تظهر السلسلة المحددة، عندما يدعمها النموذج والواجهة. القيود السلبية في نص الموجّه ليست ملزِمة — قد ينتهكها النموذج. استخدم كليهما: تسلسلات التوقف للإنهاء البنيوي، القيود السلبية لتشكيل المحتوى.',
            },
            {
              q: "كيف أختبر الموجّهات التي تعتمد على مخرجات منظمة؟",
              a: "حلّل كل إجابة في الشيفرة وتحقق منها وفق المخطط. احتفظ بمجموعة اختبار ثابتة تشمل الحالات العادية والحدّية، مثل المُدخل الفارغ أو الطويل جداً أو الخارج عن الموضوع. افحص سبب التوقف أو الحالة لرصد الرفض والقطع، وقارن القيم بالمتوقعة، وأعد الاختبار عند تغيير النموذج أو الموجّه أو المخطط.",
            },
            {
              q: "ما الأدوات التي تفرض JSON Schema على مخرجات LLM؟",
              a: "واجهات مستضافة: OpenAI Structured Outputs والمخرجات المنظمة في Claude و`response_format` في Gemini. استضافة ذاتية: `structured_outputs` في vLLM ومعامل `format` في Ollama ومكتبات مثل Outlines أو XGrammar. تساعد Pydantic (Python) وZod (TypeScript) في تعريف المخطط والتحقق من الرد.",
            },
            {
              q: "هل يجعل الفك المقيّد مساري متوافقاً مع GDPR؟",
              a: "لا. فهو يتحكم في شكل المخرجات فقط. إذا تضمنت البيانات معلومات شخصية فما زلت بحاجة إلى أساس قانوني (المادة 6)، وعقد مع المزود بصفته معالجاً (المادة 28)، وضمانات للنقل خارج الاتحاد الأوروبي. الاستضافة الذاتية خيار وليست امتثالاً تلقائياً. هذا ليس استشارة قانونية.",
            },
            {
              q: "هل تناسب المخرجات المنظمة الشركات الصغيرة والمتوسطة؟",
              a: "تناسب الأعمال المتكررة مثل معالجة المستندات وفرز التذاكر واستيراد البيانات إلى ERP حيث يقرأ برنامج النتيجة. ابدأ بمخطط واحد، وتحقق من كل رد في الشيفرة، ودع شخصاً يراجع ما يمس العملاء أو المال أو المسائل القانونية.",
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر والقراءات الإضافية',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — الدليل الرسمي: `text.format` و`response_format` والوضع الصارم والرفض والمخرجات الناقصة",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — إعلان أغسطس 2024 مع نتائج المخططات المعقدة",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format` وstrict tool use وحدود المخطط",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — معاملات أخذ العينات والتعبئة المسبقة المزالة",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — المعاملات غير المدعومة في نماذج الاستدلال",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — المخرجات وفق مخطط في Gemini API",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — معامل `format` للنماذج المحلية",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — المخرجات المقيّدة على الخوادم الذاتية",
            "[TOON format](https://github.com/toon-format/toon) — تعريف الصيغة ومتى لا تُستخدم",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — بطاقة النموذج",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — مقارنة BFCL من مطوّر BAML",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — اختيار التنسيق في مسارات LLM",
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-pt.webp',
      title: 'Controle a saída: conformidade com JSON Schema, constrained decoding e seleção de formato',
      intro: "**A saída restrita por schema faz uma resposta completa, não recusada, seguir o seu JSON Schema. Ao lançar o Structured Outputs em agosto de 2024, a OpenAI informou 100% em sua avaliação de schemas complexos para o gpt-4o-2024-08-06, contra menos de 40% para o gpt-4-0613. Recusas, respostas cortadas e valores errados ainda podem ocorrer, então seu código precisa verificá-los.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 min de leitura",
      seoTitle: 'Controle a saída da IA e conformidade com schema 2026',
      metaDescription: "Controle a saída de um LLM com structured outputs e constrained decoding: parâmetros de OpenAI, Claude, Gemini e Ollama, limites e verificações.",
      ogTitle: "Controle a saída de um LLM: JSON Schema e constrained decoding",
      ogDescription: "Só o prompt não garante formato. A saída restrita por schema vale para respostas completas. Parâmetros, limites e verificações.",
      twitterTitle: 'Controle a saída de IA: JSON, temperatura e stop sequences (2026)',
      twitterDescription: "Structured outputs faz respostas completas seguirem seu schema. Recusas, cortes e valores errados ainda precisam de checagem.",
      educationalLevel: 'Beginner',
      audience: 'Desenvolvedores que constroem pipelines LLM de produção que requerem saída estruturada',
      toc: [
        { label: 'Quais são os três níveis de controle de saída?', anchor: 'three-levels' },
        { label: "Qual parâmetro da API impõe um schema?", anchor: 'api-parameters' },
        { label: 'Como você controla o formato de saída por prompt engineering?', anchor: 'prompt-engineering' },
        { label: 'Como é um bom prompt de saída estruturada?', anchor: 'good-prompt' },
        { label: 'Quais regras de formato de saída se aplicam a cada modelo?', anchor: 'model-rules' },
        { label: 'Quais parâmetros de amostragem controlam a geração de saída?', anchor: 'sampling-parameters' },
        { label: 'Qual é a compensação entre raciocínio e formato?', anchor: 'reasoning-tradeoff' },
        { label: "Como criar um bom schema?", anchor: 'schema-design' },
        { label: 'Como os principais modelos se comparam no controle de formato?', anchor: 'model-comparison' },
        { label: 'Em que as stop sequences diferem das restrições negativas?', anchor: 'stop-sequences' },
        { label: 'Quais são as considerações globais e regionais?', anchor: 'global-regional' },
        { label: 'Pontos-chave', anchor: 'key-takeaways' },
        { label: 'Como controlar o formato de saída da IA (passo a passo)', anchor: 'how-to' },
        { label: 'Erros comuns', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fontes', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Controle a saída: conformidade com JSON Schema, constrained decoding e seleção de formato',
        description: "Controle a saída de um LLM com structured outputs e constrained decoding: parâmetros de OpenAI, Claude, Gemini e Ollama, limites e verificações.",
        url: 'https://www.promptquorum.com/pt/prompt-engineering/control-the-output',
        inLanguage: 'pt-BR',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'pt'),
        keywords: ['controle de saída', 'constrained decoding', 'JSON schema', 'saída estruturada', 'temperatura', 'top-p', 'parâmetros de amostragem', 'prompt engineering'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Controle a saída: tópicos-chave',
        'description': 'Conceitos-chave para gerenciar a saída estruturada de modelos de IA',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Os três níveis de controle de saída', 'description': 'Abordagens baseadas em prompt, schema e constrained decoding com suas compensações' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Controle do formato de saída por prompts', 'description': 'Técnicas específicas por modelo para alcançar conformidade JSON sem constrained decoding' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Parâmetros de amostragem', 'description': 'Temperature, Top-P, Top-K, max_tokens e parâmetros de penalização explicados' },
          { '@type': 'ListItem', 'position': 4, 'name': 'A compensação raciocínio-formato', 'description': 'Compreensão da redução de precisão por constrained decoding e soluções de duas etapas' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Stop sequences e restrições', 'description': 'Uso de restrições no nível da API e instruções negativas para controlar os limites de saída' },
        ],
      },
      sections: {
        definition: {
          id: 'three-levels',
          title: 'Quais são os três níveis de controle de saída?',
          snippets: [
            { type: 'in-one-sentence', text: 'O controle de saída tem três níveis — instruções no prompt, schemas estruturados e constrained decoding — e o nível deve corresponder à tarefa, em vez de recorrer sempre ao mais rígido.' },
            { type: 'in-plain-terms', text: 'Pense em quão firme você segura o volante. Uma instrução simples dá conta da maioria dos trajetos. Um schema mantém você na faixa quando o formato realmente importa. O constrained decoding solda o volante: seguro, mas o modelo não consegue mais desviar de um problema.' },
          ],
          content: [
            'O controle de saída opera em três níveis distintos — baseado em prompt, baseado em schema e constrained decoding — cada um oferecendo garantias de formato progressivamente mais fortes com compensações progressivamente maiores em relação à qualidade de raciocínio.',
            "A formatação por prompt instrui o modelo em linguagem natural (\"Return JSON with fields: name, email, score\"). Muitas vezes funciona, mas nada impõe nomes nem tipos de campo, então seu código precisa tratar erros. Function calling / tool use descreve a estrutura formalmente; sem modo estrito, o schema é uma forte indicação. O constrained decoding bloqueia tokens que quebrariam o schema, portanto uma resposta completa o cumpre. Uma recusa ou uma resposta cortada pelo limite de tokens ainda pode falhar.",
            "A abordagem em duas etapas deixa um modelo como o Claude Opus 5.5 (Anthropic) ou o GPT-6.3 Astra (OpenAI) raciocinar sem restrições na etapa 1 e passa o texto para uma segunda chamada restrita na etapa 2. Essa chamada pode usar um modelo pequeno como o Osmosis-Structure-0.6B, que segundo o desenvolvedor foi treinado com cerca de 500.000 exemplos.",
          ],
          columns: ["Nível", "Garantia de formato", "Impacto no raciocínio", "Melhor para"],
          rows: [
            { "Nível": "Por prompt (\"return JSON\")", "Garantia de formato": "Sem garantia", "Impacto no raciocínio": "Nenhum", "Melhor para": "Protótipos; pipelines simples" },
            { "Nível": "Function calling sem modo estrito", "Garantia de formato": "Sem garantia", "Impacto no raciocínio": "Em geral pequeno", "Melhor para": "Escolha de ferramentas; agentes" },
            { "Nível": "Constrained decoding (strict)", "Garantia de formato": "Schema, se a resposta se completar", "Impacto no raciocínio": "Possível; teste na sua tarefa", "Melhor para": "Extração de dados; alto volume" },
            { "Nível": "Duas etapas (livre → chamada restrita)", "Garantia de formato": "Schema na etapa 2", "Impacto no raciocínio": "Etapa 1 sem restrições", "Melhor para": "Raciocínio complexo + formato fixo" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "Qual parâmetro da API impõe um schema?",
          content: [
            "Cada provedor dá um nome diferente ao ajuste. Todas as opções abaixo aceitam um JSON Schema, com limites próprios.",
          ],
          columns: ["API", "Parâmetro", "Observação"],
          rows: [
            { "API": "OpenAI Responses API", "Parâmetro": "`text.format` com `strict: true`", "Observação": "Chat Completions usa `response_format`" },
            { "API": "Claude API", "Parâmetro": "`output_config.format`", "Observação": "`strict: true` cobre entradas de ferramentas" },
            { "API": "Gemini Interactions API", "Parâmetro": "`response_format` com `schema`", "Observação": "`mime_type` em `application/json`" },
            { "API": "Ollama", "Parâmetro": "`format`", "Observação": "Segundo a doc, o Ollama Cloud não suporta" },
            { "API": "vLLM", "Parâmetro": "`structured_outputs`", "Observação": "`guided_json` foi removido na v0.12.0" },
          ],
          tableFormat: true,
        },
        promptStructure: {
          id: 'prompt-engineering',
          title: 'Como você controla o formato de saída por prompt engineering?',
          content: [
            "Instruções explícitas de schema no prompt são o ponto de partida mais simples: não exigem recurso especial da API, mas nada as impõe. Informe nomes de campo, tipos e valores permitidos e peça que apenas o objeto seja retornado.",
            "Pontos de partida para testar: no Claude Opus 5.5, coloque o formato entre tags XML, como sugerem os guias da Anthropic. No GPT-6.3 Astra, use regras numeradas perto da entrada. No Gemini 4, declare o schema no início e repita no fim de um prompt longo. Meça cada variante com suas próprias entradas.",
          ],
        },
        badPrompt: {
          content: ['**Prompt deficiente — sem estrutura, sem especificação de formato:**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },
        goodPrompt: {
          id: 'good-prompt',
          title: "Como é um bom prompt de saída estruturada (Claude)?",
          content: ['**Bom prompt — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },
        promptOutcome: {
          content: [
            'O prompt estruturado com XML ancora o contrato de formato de saída enquanto preserva o raciocínio livre dentro do bloco `<task>`. Não é necessário constrained decoding — Claude Opus 5 está em conformidade em mais de 93% das chamadas de produção com essa estrutura.',
          ],
        },
        goodPromptGPT: {
          title: "Como é um bom prompt de saída estruturada (GPT)?",
          content: ["**Bom prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },
        modelRules: {
          id: 'model-rules',
          title: 'Quais regras de formato de saída se aplicam a cada modelo?',
          content: ['Cada LLM principal tem preferências estruturais distintas para a conformidade do formato de saída:'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — Tags XML como `<output_format>`; para garantir o schema, use `output_config.format`, não uma resposta pré-preenchida (o prefill retorna erro)",
            "**GPT-6.3 Astra (OpenAI)** — Regras numeradas; para garantir o schema, use `text.format` na Responses API com `strict: true`",
            "**Gemini 4 (Google DeepMind)** — Schema curto e explícito; para impô-lo, passe um JSON Schema em `response_format`",
            "**Modelos locais via Ollama** (por exemplo Llama, Qwen ou Mistral) — Passe o schema em `format` e descreva-o também no prompt, como orienta a documentação do Ollama",
          ],
        },
        parameters: {
          id: 'sampling-parameters',
          title: 'Quais parâmetros de amostragem controlam a geração de saída?',
          content: [
            'Temperature (T), Top-P, Top-K, max_tokens, frequency_penalty e presence_penalty são seis parâmetros independentes que determinam conjuntamente o comprimento, a aleatoriedade e a repetição da saída.',
            'Temperature (T) escala a distribuição softmax de saída: com T = 0,0 o modelo sempre seleciona o token de maior probabilidade (determinístico); com T = 2,0 a distribuição é quase plana. Top-P (amostragem de núcleo) seleciona do conjunto mínimo de tokens cuja probabilidade acumulada alcança P. Top-K restringe a geração aos K tokens de maior probabilidade em cada etapa.',
            'A fórmula do softmax com temperature: P(token) = exp(logit / T) / soma(exp(logits / T)). Conforme T se aproxima de 0, o token de maior logit se aproxima da probabilidade 1,0. Conforme T se aproxima do infinito, todos os tokens se aproximam de probabilidade igual.',
            "Nem todo modelo aceita esses ajustes. O guia de migração da Anthropic para o Claude Opus 5.5 orienta omitir `temperature`, `top_p` e `top_k`, e a documentação do Azure OpenAI da Microsoft lista `temperature`, `top_p` e as duas penalidades como não suportadas nos modelos de raciocínio. Consulte a referência da API do seu modelo antes de usar a tabela abaixo.",
          ],
          columns: ['Parâmetro', 'Intervalo', 'Focado / Factual', 'Criativo / Diverso'],
          rows: [
            { 'Parâmetro': 'Temperature (T)', 'Intervalo': '0,0–2,0', 'Focado / Factual': '0,0–0,3', 'Criativo / Diverso': '0,7–1,0' },
            { 'Parâmetro': 'Top-P', 'Intervalo': '0,0–1,0', 'Focado / Factual': '0,3–0,5', 'Criativo / Diverso': '0,9–1,0' },
            { 'Parâmetro': 'Top-K', 'Intervalo': '1–tamanho do vocabulário', 'Focado / Factual': '10–20', 'Criativo / Diverso': '50–100' },
            { 'Parâmetro': 'max_tokens', 'Intervalo': 'dependente da tarefa', 'Focado / Factual': '256–512', 'Criativo / Diverso': '2.048–8.192' },
            { 'Parâmetro': 'frequency_penalty', 'Intervalo': '-2,0 a 2,0', 'Focado / Factual': '0,3–0,5 (reduzir repetição)', 'Criativo / Diverso': '0,0–0,2' },
            { 'Parâmetro': 'presence_penalty', 'Intervalo': '-2,0 a 2,0', 'Focado / Factual': '0,0–0,2', 'Criativo / Diverso': '0,5–0,8' },
          ],
          tableFormat: true,
        },
        parameterWarning: {
          content: [
            '**Regra crítica:** Não configure Temperature e Top-P em valores altos simultaneamente. Temperature escala primeiro a distribuição completa; depois Top-P amostra da massa de probabilidade superior já escalada. Combinar T = 1,5 e Top-P = 0,95 produz saída mais errática do que qualquer parâmetro sozinho.',
            '`frequency_penalty` reduz a probabilidade de tokens proporcionalmente ao número de vezes que já apareceram — valores positivos eliminam frases repetitivas; valores negativos incentivam ativamente a repetição. `presence_penalty` aplica uma penalidade única e fixa a qualquer token que já tenha aparecido, independentemente da frequência — isso empurra o modelo a introduzir novo vocabulário e novos tópicos em vez de repetir os existentes.',
          ],
        },
        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: 'Qual é a compensação entre qualidade de raciocínio e garantias de formato de saída?',
          content: [
            "Forçar JSON pode custar precisão. Em uma execução do benchmark de function calling BFCL com gpt-4o, a BoundaryML (criadora do BAML, que oferece um método alternativo de parsing) informou 93,63% com parsing livre contra 91,37% com o function calling estrito da OpenAI. Os autores dizem que não repetiram a medição.",
            "O mecanismo: o constrained decoding bloqueia tokens que não cabem na posição atual do schema. Se o schema exige inteiro e o valor correto é `51,7`, o modelo só pode retornar um número inteiro: JSON válido, valor errado. Além disso, o raciocínio dentro de uma string JSON precisa ser escapado. Com uma única chamada, coloque um campo de raciocínio antes do campo de resposta.",
            "Um arranjo comum quando se precisa de raciocínio e formato fixo: (1) **Etapa 1** — Envie a tarefa sem restrições: \"Analise isto e explique seu raciocínio.\" (2) **Etapa 2** — Passe o texto a um modelo pequeno com schema estrito: \"Extraia os dados principais desta análise e retorne neste JSON Schema.\"",
            "Assim a etapa 1 fica livre e o schema vale só na etapa 2. Há uma segunda chamada, que também pode copiar um valor errado, então compare os resultados em um conjunto de testes.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "Como criar um schema que o modelo preencha bem?",
          content: [
            "Um objeto válido ainda pode ter valores errados. Estes pontos reduzem o risco:",
          ],
          items: [
            "**Raciocínio antes do veredito** — coloque um campo curto `reasoning` antes do rótulo ou da nota",
            "**Permita desconhecido** — aceite `null` para o modelo não precisar inventar",
            "**Nomes claros, enums curtos** — só as opções que seu código trata",
            "**Verifique o subconjunto suportado** — o Claude, por exemplo, não aceita schemas recursivos nem `oneOf`",
            "**Valide após o parse** — cheque recusa e motivo de parada, depois intervalos e regras de negócio",
          ],
        },
        promptquorumTest: {
          id: 'model-comparison',
          title: 'Como os principais modelos se comparam no controle de formato de saída?',
          content: [
            'Testado no [PromptQuorum](https://www.promptquorum.com/) — 30 prompts de controle de saída despachados a três modelos: Claude Opus 5 alcançou 93% de conformidade JSON usando instruções de formato com tags XML sem constrained decoding. GPT-5.6 alcançou 89% de conformidade usando regras de formato numeradas. Gemini 3.1 Pro alcançou 91% de conformidade com o schema indicado tanto no início quanto no final.',
          ],
        },
        stopSequences: {
          id: 'stop-sequences',
          title: 'Em que as stop sequences diferem das restrições negativas?',
          content: [
            'As stop sequences — tokens que encerram imediatamente a saída do modelo ao serem gerados — são o mecanismo de controle de saída mais determinístico.',
            'Usos comuns em produção:',
            "O suporte varia: alguns modelos e endpoints atuais não aceitam stop sequences, então consulte a referência da API do modelo usado.",
          ],
          items: [
            '`["###"]` — encerra a geração após um marcador de seção estruturado',
            '`["</output>"]` — encerra após uma tag XML de fechamento',
            '`["\\n\\n"]` — limita a saída a um único parágrafo',
            '`["Human:", "User:"]` — evita que o modelo alucine uma continuação de conversa simulada',
          ],
        },
        stopSequencesConclusion: {
          content: [
            'As restrições negativas no corpo do prompt — "Não inclua explicações", "Sem markdown" — reduzem os padrões de saída indesejados mas não podem garantir a conformidade da forma que as stop sequences fazem.',
          ],
        },
        formatChoices: {
          title: 'Que formato de saída usar para pipelines de produção?',
          content: [
            "JSON é uma escolha comum em produção porque corresponde diretamente a objetos de API, arrays e dados tipados. Forçá-lo com constrained decoding pode mudar a qualidade da resposta, por isso a escolha do formato é uma decisão de arquitetura.",
            "TOON (Token-Oriented Object Notation) é uma codificação compacta do modelo de dados JSON voltada à entrada do modelo. Os autores a recomendam para listas uniformes de objetos, não para dados muito aninhados. Você pode codificar a entrada em TOON e ainda pedir saída JSON com schema.",
          ],
          columns: ['Formato de saída', 'Caso de uso', 'Notas'],
          rows: [
            { 'Formato de saída': 'JSON', 'Caso de uso': 'APIs, pipelines, repositórios de documentos', 'Notas': 'Suporte de saída estruturada nativa em todos os principais provedores' },
            { 'Formato de saída': 'JSONL', 'Caso de uso': 'Fluxos de eventos, processamento em lote', 'Notas': 'Um objeto JSON por linha; adequado para streaming e logging' },
            { 'Formato de saída': 'CSV', 'Caso de uso': 'Integração com sistemas legados', 'Notas': 'Mais simples mas sem estrutura aninhada; bom para dados tabulares' },
            { 'Formato de saída': 'YAML', 'Caso de uso': 'Artefatos de configuração', 'Notas': 'Legível por humanos; usado em contextos de CI/CD e infraestrutura' },
            { 'Formato de saída': 'XML', 'Caso de uso': 'Integração empresarial', 'Notas': 'Verbose; preferido pelo Claude como formato de estrutura de prompt, não de saída' },
            { 'Formato de saída': 'Markdown', 'Caso de uso': 'Relatórios legíveis, documentação', 'Notas': 'Ruim para parsing downstream; melhor para consumidores humanos' },
          ],
          tableFormat: true,
        },
        globalContext: {
          id: 'global-regional',
          title: 'Quais são as considerações globais e regionais para o controle de saída?',
          content: [
            "Equipes que tratam dados pessoais na UE precisam de uma base legal pelo artigo 6 do GDPR e devem aplicar proteção de dados desde a concepção (artigo 25) ao escolher os campos do schema. O artigo 22 trata de decisões baseadas exclusivamente em tratamento automatizado com efeitos jurídicos ou similares, relevante se a saída estruturada alimentar pontuações ou elegibilidade.",
            "Para manter a inferência nos seus servidores, modelos de pesos abertos, incluindo os da Mistral, podem rodar no vLLM com restrições de JSON Schema (campo `structured_outputs`) ou no Ollama. A auto-hospedagem define onde os dados são processados; sozinha, não torna um sistema conforme ao GDPR.",
            "Qwen (Alibaba) e DeepSeek publicam modelos de pesos abertos que rodam em infraestrutura local; as medidas provisórias chinesas sobre IA generativa (2023) regem serviços oferecidos ao público na China. Em ambientes auto-hospedados, inclusive com Ollama no Japão, bibliotecas como Outlines e XGrammar oferecem constrained decoding. Esta seção é informação geral, não aconselhamento jurídico.",
          ],
        },
        tldr: {
          title: 'Pontos-chave',
          isTldr: true,
          items: [
            "A OpenAI informou menos de 40% para o gpt-4-0613 e 100% para o gpt-4o-2024-08-06 com Structured Outputs em schemas complexos (agosto de 2024)",
            "A BoundaryML informou 91,37% com function calling estrito contra 93,63% com parsing livre (gpt-4o, BFCL): teste na sua própria tarefa",
            'Não configure Temperature e Top-P em valores altos simultaneamente — se combinam para produzir saída mais errática do que qualquer parâmetro sozinho',
            "`frequency_penalty` e `presence_penalty` (-2,0 a 2,0) reduzem repetições, mas vários modelos de raciocínio não as aceitam",
            "Stop sequences encerram a geração na API; uma restrição negativa no prompt é apenas uma instrução que o modelo pode ignorar",
            "Quando o modelo aceita temperature: 0,0–0,3 para fatos, 0,7–1,0 para criação; acima de 1,2 há risco de incoerência",
            'Claude Opus 5 alcança 93% de conformidade JSON com prompts de formato com tags XML; GPT-5.6 alcança 89% com regras de formato numeradas — ambos sem constrained decoding',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erros comuns com controle de saída',
          mistakes: [
            {
              mistake: 'Configurar tanto Temperature quanto Top-P em valores altos',
              problem: 'Se combinam — T=1,5 + Top-P=0,95 produz saída mais errática do que qualquer parâmetro sozinho.',
              fix: 'Use um ou outro como seu controle principal de aleatoriedade, não ambos.'
            },
            {
              mistake: 'Forçar JSON em tarefas de raciocínio complexo',
              problem: "O constrained decoding pode reduzir a precisão, pois o modelo só pode escolher tokens que cabem no schema.",
              fix: 'Use a abordagem de duas etapas: raciocínio livre primeiro, depois extração estruturada.'
            },
            {
              mistake: 'Escrever "retorne JSON" sem mostrar o schema exato',
              problem: 'O modelo adivinha os nomes dos campos, tipos e aninhamento — produzindo JSON inválido ou malformado.',
              fix: 'Sempre forneça o schema completo com tipos de campos e valores de enumeração.'
            },
            {
              mistake: 'Confiar em restrições negativas do corpo do prompt para o formato crítico',
              problem: '"Não inclua markdown" pode ser ignorado pelo modelo, especialmente com temperatura alta.',
              fix: "Use stop sequences ou um schema na API quando o seu modelo os suportar."
            },
            {
              mistake: 'Copiar configurações de temperatura entre modelos',
              problem: "O mesmo valor não se comporta igual em dois modelos, e alguns modelos atuais rejeitam o parâmetro.",
              fix: 'Teste cada configuração de parâmetro por modelo em seu pipeline de produção.'
            }
          ],
        },
        relatedReading: {
          title: 'Leituras relacionadas',
          items: [
            '[O que é prompt engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — princípios fundamentais por trás do design de instruções de IA estruturadas',
            '[Temperature e Top-P explicados](/pt/prompt-engineering/temperature-and-top-p-control-ai-creativity) — análise profunda dos dois parâmetros primários de aleatoriedade',
            '[Escreva melhor código com IA](/pt/prompt-engineering/write-better-code-with-ai) — aplicando técnicas de controle de saída em workflows de geração de código',
            'Tool use e function calling — saída estruturada via definições de ferramentas e schemas de função',
            '[Tokens e economia de tokens](/pt/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — compreensão dos custos de tokens para constrained decoding e pipelines de duas etapas',
            'Tratamento de erros em aplicações LLM — detecção e recuperação de saída malformada em sistemas de produção',
            '[Prompts para Dados Estruturados Confiáveis](/pt/prompt-engineering/prompts-for-reliable-structured-data)',
            "[Structured output e JSON Mode](/pt/prompt-engineering/structured-output-and-json-mode) — JSON mode comparado à saída restrita por schema",
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'Como controlar o formato de saída da IA',
          numberedItems: [
            '**Sempre especifique o formato de saída desejado explicitamente no prompt.** Em vez de "resuma isso", diga: "Resuma como uma lista de 5–7 marcadores, cada um de 1–2 frases. Use voz ativa. Não inclua opiniões." Seja específico sobre a estrutura.',
            "**Use um JSON Schema para impor saída estruturada quando a API oferecer (OpenAI, Anthropic, Gemini).** Defina nomes, tipos, campos obrigatórios e valores enum. No modo estrito, uma resposta completa segue o schema; ainda assim, verifique recusas e saídas cortadas.",
            '**Forneça um exemplo do formato de saída exato que você quer.** Mostre ao modelo um exemplo concreto: "Formate assim: { \\"topic\\": \\"...\\", \\"key_points\\": [...], \\"confidence\\": \\"high|medium|low\\" }."',
            '**Use linguagem baseada em restrições: "Deve X, não deve Y, sempre Z."** Evite linguagem suave ("tente", "aponte para"). Diga: "Retorne exatamente 3 etapas, nem mais nem menos. Não use jargão técnico. Sempre inclua um aviso se a recomendação tiver limitações."',
            '**Teste sua especificação de formato de saída em um exemplo antes de executá-la em escala.** Gere uma saída, verifique se corresponde à sua especificação, ajuste o prompt se necessário.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Qual é a diferença entre Temperature e Top-P nos LLMs?',
              a: 'Temperature (T) escala toda a distribuição de probabilidade softmax de previsões do próximo token: T = 0,0 sempre seleciona o token de maior probabilidade (determinístico); T = 1,0 preserva a distribuição natural; T = 2,0 a achata em direção à aleatoriedade. Top-P (amostragem de núcleo) seleciona do conjunto mínimo de tokens cuja probabilidade acumulada alcança P. Controlam aspectos diferentes da geração e não devem ser configurados ambos em valores altos simultaneamente.',
            },
            {
              q: 'Forçar a saída JSON reduz a qualidade da resposta da IA?',
              a: "Pode reduzir. A BoundaryML, que oferece um método alternativo de parsing, informou no BFCL com gpt-4o 93,63% de precisão com parsing livre contra 91,37% com o function calling estrito da OpenAI, diferença de 2,26 pontos que não foi medida de novo. O constrained decoding bloqueia tokens que quebrariam o schema mesmo quando outro daria resposta melhor. Em tarefas com muito raciocínio, teste duas etapas.",
            },
            {
              q: 'O que é constrained decoding e como ele garante a saída JSON?',
              a: "O constrained decoding verifica a cada passo quais tokens ainda levam a uma saída válida e bloqueia o resto. Assim, uma resposta completa cumpre o schema; as exceções são recusas e respostas cortadas. A OpenAI oferece isso via `text.format` (Responses API) ou `response_format` (Chat Completions) com `strict: true`. O Claude oferece `output_config.format` para a resposta e `strict: true` para entradas de ferramentas, e os dois podem ser combinados.",
            },
            {
              q: 'Que formato de saída devo usar para pipelines LLM de produção?',
              a: "JSON é a escolha usual porque corresponde a objetos tipados de API e os grandes provedores conseguem restringi-lo com schema. Use JSONL para fluxos de eventos e lotes e CSV para sistemas que esperam tabelas. Tags XML ajudam a estruturar um prompt, mas são mais difíceis de validar como saída.",
            },
            {
              q: 'Em que as stop sequences diferem das restrições negativas nos prompts?',
              a: 'As stop sequences são aplicadas no nível da API/inferência — o modelo para a geração no instante em que a string especificada aparece, quando o modelo e o endpoint as suportam. As restrições negativas no corpo do prompt ("Não inclua explicações", "Sem markdown") instruem o modelo a evitar certas saídas, mas não são vinculantes. Use ambas: stop sequences para garantias de terminação estrutural, restrições negativas para moldar o estilo do conteúdo.',
            },
            {
              q: "Como testar prompts que dependem de saídas estruturadas?",
              a: "Faça o parse e valide cada resposta contra o schema no código. Mantenha um conjunto fixo de testes com casos normais e extremos, como entrada vazia, muito longa ou fora do tema. Verifique o motivo de parada ou o status para detectar recusas e cortes, compare os valores com os esperados e rode de novo quando mudar o modelo, o prompt ou o schema.",
            },
            {
              q: "Quais ferramentas impõem um JSON Schema à saída de um LLM?",
              a: "APIs hospedadas: OpenAI Structured Outputs, structured outputs do Claude e `response_format` do Gemini. Auto-hospedado: `structured_outputs` do vLLM, o parâmetro `format` do Ollama e bibliotecas como Outlines ou XGrammar. Pydantic (Python) e Zod (TypeScript) ajudam a definir o schema e validar a resposta.",
            },
            {
              q: "O constrained decoding torna meu pipeline conforme à LGPD ou ao GDPR?",
              a: "Não. Ele controla apenas a forma da saída. Se houver dados pessoais, você continua precisando de base legal, contrato adequado com o provedor que trata os dados e salvaguardas para transferências internacionais. A auto-hospedagem é uma opção, não uma conformidade automática. Isto não é aconselhamento jurídico.",
            },
            {
              q: "A saída estruturada serve para pequenas e médias empresas?",
              a: "Serve para trabalhos repetitivos como processar documentos, triar chamados ou importar dados no ERP, em que um programa lê o resultado. Comece com um schema, valide cada resposta no código e deixe uma pessoa revisar o que afeta clientes, dinheiro ou questões jurídicas.",
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes e leituras adicionais',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — guia oficial: `text.format`, `response_format`, modo estrito, recusas e saídas incompletas",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — anúncio de agosto de 2024 com os resultados em schemas complexos",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, strict tool use e limites de schema",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — parâmetros de amostragem e prefill removidos",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — parâmetros não suportados em modelos de raciocínio",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — saída com schema na API Gemini",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — o parâmetro `format` para modelos locais",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — saída restrita em servidores próprios",
            "[TOON format](https://github.com/toon-format/toon) — definição do formato e quando não usar",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — ficha do modelo",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — comparação no BFCL pela criadora do BAML",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — escolha de formato em pipelines LLM",
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-fr.webp',
      title: 'Contrôler les sorties IA : conformité au schéma JSON, decoding contraint et sélection de format',
      intro: "**La sortie contrainte par schéma fait qu’une réponse complète, non refusée, respecte votre JSON Schema. En présentant Structured Outputs en août 2024, OpenAI annonçait 100 % à son évaluation de schémas complexes pour gpt-4o-2024-08-06, contre moins de 40 % pour gpt-4-0613. Refus, réponses tronquées et valeurs fausses restent possibles : votre code doit les vérifier.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13 min de lecture",

      seoTitle: 'Contrôler les sorties IA : JSON Schema et format (2026)',
      metaDescription: "Contrôlez la sortie d’un LLM avec structured outputs et décodage contraint : paramètres OpenAI, Claude, Gemini et Ollama, limites et contrôles.",

      ogTitle: "Contrôler la sortie d’un LLM : JSON Schema et décodage contraint",
      ogDescription: "Un prompt seul ne garantit pas le format. La sortie contrainte par schéma vaut pour les réponses complètes. Paramètres et limites.",
      twitterTitle: 'Contrôler la sortie IA : JSON, température et stop sequences (2026)',
      twitterDescription: "Les structured outputs lient les réponses complètes à votre schéma. Refus, coupures et valeurs fausses restent à vérifier.",

      educationalLevel: 'Beginner',
      audience: 'Développeurs construisant des pipelines LLM en production nécessitant des sorties structurées',
      toc: [
        { label: 'Quels sont les trois niveaux de contrôle des sorties ?', anchor: 'three-levels' },
        { label: "Quel paramètre d’API impose un schéma ?", anchor: 'api-parameters' },
        { label: 'Comment contrôler le format via le prompt engineering ?', anchor: 'prompt-engineering' },
        { label: 'À quoi ressemble un bon prompt de sortie structurée ?', anchor: 'good-prompt' },
        { label: 'Quelles règles de format s\'appliquent à chaque modèle ?', anchor: 'model-rules' },
        { label: 'Quels paramètres d\'échantillonnage contrôlent la génération ?', anchor: 'sampling-parameters' },
        { label: 'Quel est le compromis entre raisonnement et format ?', anchor: 'reasoning-tradeoff' },
        { label: "Comment concevoir un bon schéma ?", anchor: 'schema-design' },
        { label: 'Comment les meilleurs modèles se comparent-ils ?', anchor: 'model-comparison' },
        { label: 'Comment stop sequences et contraintes négatives diffèrent-ils ?', anchor: 'stop-sequences' },
        { label: 'Considérations mondiales et régionales', anchor: 'global-regional' },
        { label: 'Points clés', anchor: 'key-takeaways' },
        { label: 'Contrôler le format des sorties IA (étape par étape)', anchor: 'how-to' },
        { label: 'Erreurs courantes', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Sources', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Contrôler les sorties IA : conformité au schéma JSON, decoding contraint et sélection de format',
        description: "Contrôlez la sortie d’un LLM avec structured outputs et décodage contraint : paramètres OpenAI, Claude, Gemini et Ollama, limites et contrôles.",
        url: 'https://www.promptquorum.com/fr/prompt-engineering/control-the-output',
        inLanguage: 'fr',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'fr'),
        keywords: ['contrôle des sorties', 'decoding contraint', 'schéma JSON', 'sortie structurée', 'temperature', 'top-p', 'paramètres d\'échantillonnage', 'prompt engineering'],
        about: [
          { '@type': 'Thing', name: 'Decoding contraint' },
          { '@type': 'Thing', name: 'Conformité au schéma JSON' },
          { '@type': 'Thing', name: 'Paramètres d\'échantillonnage' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'fr',
        name: 'Contrôler les sorties IA : thèmes clés',
        description: 'Concepts fondamentaux pour gérer les sorties structurées des modèles IA',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Les trois niveaux de contrôle des sorties', description: 'Approches par prompt, par schéma et decoding contraint avec leurs compromis' },
          { '@type': 'ListItem', position: 2, name: 'Contrôle du format de sortie via les prompts', description: 'Techniques spécifiques à chaque modèle pour la conformité JSON sans decoding contraint' },
          { '@type': 'ListItem', position: 3, name: 'Paramètres d\'échantillonnage', description: 'Temperature, Top-P, Top-K, max_tokens et paramètres de pénalité expliqués' },
          { '@type': 'ListItem', position: 4, name: 'Le compromis raisonnement-format', description: 'Comprendre la réduction de précision du decoding contraint et les solutions en deux étapes' },
          { '@type': 'ListItem', position: 5, name: 'Stop sequences et contraintes', description: 'Utiliser les contraintes au niveau API et les instructions négatives pour contrôler les sorties' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: 'Quels sont les trois niveaux de contrôle des sorties ?',
          snippets: [
            { type: 'in-one-sentence', text: 'Le contrôle des sorties comporte trois niveaux — instructions dans le prompt, schémas structurés et constrained decoding — et le niveau doit correspondre à la tâche plutôt que de viser systématiquement le plus strict.' },
            { type: 'in-plain-terms', text: 'Voyez cela comme la fermeté de votre prise sur le volant. Une simple consigne suffit pour la plupart des trajets. Un schéma vous maintient dans la voie quand le format compte vraiment. Le constrained decoding soude le volant : sûr, mais le modèle ne peut plus contourner un problème.' },
          ],
          content: [
            'Le contrôle des sorties opère à trois niveaux distincts — par prompt, par schéma et decoding contraint — chacun offrant des garanties de format progressivement plus fortes, au prix de compromis progressivement plus élevés sur la qualité du raisonnement.',
            "Le formatage par prompt instruit le modèle en langage naturel (\"Return JSON with fields: name, email, score\"). Cela fonctionne souvent, mais rien n’impose les noms ni les types de champs : prévoyez une gestion des erreurs. Le function calling / tool use décrit la structure formellement ; sans mode strict, le schéma reste une forte indication. Le décodage contraint masque les tokens qui violeraient le schéma, donc une réponse complète le respecte. Un refus ou une réponse coupée par la limite de tokens peut encore échouer.",
            "L’approche en deux étapes laisse un modèle comme Claude Opus 5.5 (Anthropic) ou GPT-6.3 Astra (OpenAI) raisonner sans contrainte à l’étape 1, puis transmet le texte à un second appel contraint à l’étape 2. Cet appel peut viser un petit modèle comme Osmosis-Structure-0.6B, entraîné sur environ 500 000 exemples selon son développeur.",
            'En un mot : adaptez le niveau de contrainte de sortie à la tâche — utilisez le decoding contraint uniquement quand la correction de format importe plus que la profondeur de raisonnement.',
          ],
          columns: ["Niveau", "Garantie de format", "Impact sur le raisonnement", "Idéal pour"],
          rows: [
            { "Niveau": "Par prompt (\"return JSON\")", "Garantie de format": "Non garanti", "Impact sur le raisonnement": "Aucun", "Idéal pour": "Prototypage ; pipelines simples" },
            { "Niveau": "Function calling sans mode strict", "Garantie de format": "Non garanti", "Impact sur le raisonnement": "Souvent faible", "Idéal pour": "Choix d’outils ; boucles d’agents" },
            { "Niveau": "Décodage contraint (strict)", "Garantie de format": "Schéma, si la réponse est complète", "Impact sur le raisonnement": "Possible ; à tester sur votre tâche", "Idéal pour": "Extraction de données ; gros volumes" },
            { "Niveau": "Deux étapes (libre → appel contraint)", "Garantie de format": "Schéma à l’étape 2", "Impact sur le raisonnement": "Étape 1 sans contrainte", "Idéal pour": "Raisonnement complexe + format fixe" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "Quel paramètre d’API impose un schéma ?",
          content: [
            "Chaque fournisseur nomme le réglage différemment. Toutes les options ci-dessous acceptent un JSON Schema, avec leurs propres limites.",
          ],
          columns: ["API", "Paramètre", "Remarque"],
          rows: [
            { "API": "OpenAI Responses API", "Paramètre": "`text.format` avec `strict: true`", "Remarque": "Chat Completions utilise `response_format`" },
            { "API": "Claude API", "Paramètre": "`output_config.format`", "Remarque": "`strict: true` couvre les entrées d’outils" },
            { "API": "Gemini Interactions API", "Paramètre": "`response_format` avec `schema`", "Remarque": "`mime_type` sur `application/json`" },
            { "API": "Ollama", "Paramètre": "`format`", "Remarque": "Non pris en charge par Ollama Cloud selon la doc" },
            { "API": "vLLM", "Paramètre": "`structured_outputs`", "Remarque": "`guided_json` supprimé en v0.12.0" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: 'Comment contrôler le format des sorties via le prompt engineering ?',
          content: [
            "Des consignes de schéma explicites dans le prompt sont le point de départ le plus simple : aucune fonction API particulière, mais rien ne les impose. Précisez noms, types et valeurs autorisées, et demandez de ne renvoyer que l’objet.",
            "Points de départ à tester : pour Claude Opus 5.5, placez le format dans des balises XML, comme le suggèrent les guides d’Anthropic. Pour GPT-6.3 Astra, des règles numérotées près de l’entrée. Pour Gemini 4, le schéma au début, répété à la fin d’un long prompt. Mesurez chaque variante sur vos propres entrées.",
          ],
        },

        badPrompt: {
          content: ['**Mauvais prompt — non structuré, sans spécification de format :**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "À quoi ressemble un bon prompt de sortie structurée (Claude) ?",
          content: ['**Bon prompt — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'Le prompt structuré XML ancre le contrat de format de sortie tout en préservant le raisonnement libre dans le bloc `<task>`. Aucun decoding contraint requis — Claude Opus 5 se conforme dans plus de 93 % des appels en production avec cette structure.',
          ],
        },

        goodPromptGPT: {
          title: "À quoi ressemble un bon prompt de sortie structurée (GPT) ?",
          content: ["**Bon prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: 'Quelles règles de format de sortie s\'appliquent à chaque modèle ?',
          content: ['Chaque grand LLM a des préférences structurelles distinctes pour la conformité au format de sortie :'],
          items: [
            "**Claude Opus 5.5 (Anthropic)** — Balises XML comme `<output_format>` ; pour garantir le schéma, utilisez `output_config.format`, pas une réponse préremplie (le prefill renvoie une erreur)",
            "**GPT-6.3 Astra (OpenAI)** — Règles numérotées ; pour garantir le schéma, `text.format` dans la Responses API avec `strict: true`",
            "**Gemini 4 (Google DeepMind)** — Schéma court et explicite ; pour l’imposer, passez un JSON Schema dans `response_format`",
            "**Modèles locaux via Ollama** (par exemple Llama, Qwen ou Mistral) — Passez le schéma dans `format` et décrivez-le aussi dans le prompt, comme le conseille la documentation Ollama",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: 'Quels paramètres d\'échantillonnage contrôlent la génération de sorties ?',
          content: [
            'Temperature (T), Top-P, Top-K, max_tokens, frequency_penalty et presence_penalty sont six paramètres indépendants qui déterminent conjointement la longueur, l\'aléatoire et la répétition des sorties — et doivent être définis de façon cohérente, sans contradiction.',
            'Temperature (T) redimensionne la distribution softmax : à T = 0.0, le modèle sélectionne toujours le token de plus haute probabilité (déterministe) ; à T = 2.0, la distribution est quasi-plate et la sortie devient incohérente. Top-P (nucleus sampling) sélectionne parmi le plus petit ensemble de tokens dont la probabilité cumulée atteint P — à Top-P = 0.9, le modèle ne considère que les tokens couvrant les 90 % supérieurs de la masse de probabilité. Top-K restreint la génération aux K tokens de plus haute probabilité à chaque étape ; Top-K = 1 équivaut au décodage glouton.',
            'Formule softmax avec temperature : P(token) = exp(logit / T) / sum(exp(logits / T)). Quand T tend vers 0, le token au logit le plus élevé tend vers la probabilité 1.0. Quand T tend vers l\'infini, tous les tokens tendent vers une probabilité égale.',
            "Tous les modèles n’acceptent pas ces réglages. Le guide de migration d’Anthropic pour Claude Opus 5.5 demande d’omettre `temperature`, `top_p` et `top_k`, et la documentation Azure OpenAI de Microsoft indique que `temperature`, `top_p` et les deux pénalités ne sont pas pris en charge par les modèles de raisonnement. Vérifiez la référence API de votre modèle avant d’utiliser le tableau ci-dessous.",
          ],
          columns: ['Paramètre', 'Plage de valeurs', 'Focalisé / Factuel', 'Créatif / Diversifié'],
          rows: [
            { 'Paramètre': 'Temperature (T)', 'Plage de valeurs': '0.0–2.0', 'Focalisé / Factuel': '0.0–0.3', 'Créatif / Diversifié': '0.7–1.0' },
            { 'Paramètre': 'Top-P', 'Plage de valeurs': '0.0–1.0', 'Focalisé / Factuel': '0.3–0.5', 'Créatif / Diversifié': '0.9–1.0' },
            { 'Paramètre': 'Top-K', 'Plage de valeurs': '1–taille du vocabulaire', 'Focalisé / Factuel': '10–20', 'Créatif / Diversifié': '50–100' },
            { 'Paramètre': 'max_tokens', 'Plage de valeurs': 'selon la tâche', 'Focalisé / Factuel': '256–512', 'Créatif / Diversifié': '2 048–8 192' },
            { 'Paramètre': 'frequency_penalty', 'Plage de valeurs': '-2.0 à 2.0', 'Focalisé / Factuel': '0.3–0.5 (réduire la répétition)', 'Créatif / Diversifié': '0.0–0.2' },
            { 'Paramètre': 'presence_penalty', 'Plage de valeurs': '-2.0 à 2.0', 'Focalisé / Factuel': '0.0–0.2', 'Créatif / Diversifié': '0.5–0.8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**Règle critique :** Ne définissez pas simultanément Temperature et Top-P à des valeurs élevées. Temperature redimensionne d\'abord la distribution complète ; Top-P échantillonne ensuite depuis la masse de probabilité déjà redimensionnée. Combiner T = 1.5 et Top-P = 0.95 produit des sorties plus erratiques que chaque paramètre seul — les deux paramètres sont conçus comme des alternatives, pas à empiler.',
            '`frequency_penalty` réduit la probabilité des tokens proportionnellement à leur nombre d\'occurrences — les valeurs positives éliminent les formulations répétitives ; les valeurs négatives encouragent activement la répétition. `presence_penalty` applique une pénalité forfaitaire unique à tout token déjà apparu, indépendamment de la fréquence — il pousse le modèle à introduire nouveau vocabulaire et nouveaux sujets plutôt que répéter les existants.',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: 'Quel est le compromis entre qualité de raisonnement et garanties de format ?',
          content: [
            "Imposer le JSON peut coûter de la précision. Sur le benchmark de function calling BFCL avec gpt-4o, BoundaryML (éditeur de BAML, qui propose une méthode de parsing alternative) a rapporté 93,63 % avec un parsing libre contre 91,37 % avec le function calling strict d’OpenAI. Les auteurs précisent ne pas avoir refait la mesure.",
            "Le mécanisme : le décodage contraint masque les tokens incompatibles avec la position courante du schéma. Si le schéma impose un entier et que la bonne valeur est `51,7`, le modèle ne peut renvoyer qu’un entier : JSON valide, valeur fausse. Le raisonnement placé dans une chaîne JSON doit aussi être échappé. Avec un seul appel, placez un champ de raisonnement avant le champ de réponse.",
            "Montage courant quand il faut raisonnement et format fixe : (1) **Étape 1** — Envoyez la tâche sans contrainte : \"Analysez ceci et expliquez votre raisonnement.\" (2) **Étape 2** — Transmettez le texte à un petit modèle avec schéma strict : \"Extrayez les données clés de cette analyse et renvoyez-les dans ce JSON Schema.\"",
            "L’étape 1 reste libre et le schéma ne s’applique qu’à l’étape 2. Cela ajoute un appel, qui peut aussi recopier une valeur de travers : comparez les résultats sur un jeu de tests.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "Comment concevoir un schéma que le modèle remplit bien ?",
          content: [
            "Un objet valide peut contenir des valeurs fausses. Ces principes réduisent le risque :",
          ],
          items: [
            "**Raisonner avant de trancher** — placez un court champ `reasoning` avant le label ou le score",
            "**Autoriser l’inconnu** — permettez `null` pour éviter les valeurs inventées",
            "**Noms clairs, enums courts** — seulement les choix que votre code gère",
            "**Vérifier le sous-ensemble pris en charge** — Claude, par exemple, refuse les schémas récursifs et `oneOf`",
            "**Valider après analyse** — refus et motif d’arrêt, puis plages de valeurs et règles métier",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: 'Comment les meilleurs modèles se comparent-ils sur le contrôle des sorties ?',
          content: [
            'Testé dans [PromptQuorum](https://www.promptquorum.com/) — 30 prompts de contrôle des sorties répartis sur trois modèles : Claude Opus 5 a atteint 93 % de conformité JSON avec des instructions de format balisées XML sans decoding contraint. GPT-5.6 a atteint 89 % de conformité avec des règles de format numérotées. Gemini 3.1 Pro a atteint 91 % de conformité avec le schéma précisé en début et fin. Les trois modèles ont produit des raisonnements plus courts et moins complets quand `strict: true` était activé — cohérent avec la perte de 2,26 points observée sur le benchmark BFCL.',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: 'Comment stop sequences et contraintes négatives diffèrent-ils ?',
          content: [
            'Les stop sequences — tokens qui arrêtent immédiatement la génération du modèle — sont le mécanisme de contrôle le plus déterministe : le modèle s\'arrête dès que la chaîne spécifiée apparaît, quel que soit le contexte restant.',
            'Les stop sequences sont passées comme un tableau de chaînes dans l\'appel API (paramètre `stop` chez OpenAI, `stop_sequences` chez Anthropic). Usages courants en production :',
            "La prise en charge varie : certains modèles et points de terminaison actuels n’acceptent pas les stop sequences. Vérifiez la référence API du modèle utilisé.",
          ],
          items: [
            '`["###"]` — arrête la génération après un marqueur de section structuré, empêchant la continuation vers du contenu non pertinent',
            '`["</output>"]` — s\'arrête après une balise XML fermante, garantissant que seul le contenu balisé est retourné',
            '`["\\n\\n"]` — limite la sortie à un seul paragraphe pour les tâches de classification ou de réponse courte',
            '`["Human:", "User:"]` — empêche le modèle d\'halluciner une continuation de conversation simulée',
          ],
        },

        stopSequencesConclusion: {
          content: [
            'Les contraintes négatives dans le corps du prompt — "Ne pas inclure d\'explications", "Pas de markdown", "Ne pas ajouter de phrases d\'introduction" — réduisent les patterns de sortie indésirables mais ne peuvent pas garantir la conformité comme le font les stop sequences. Utiliser les deux : stop sequences pour l\'arrêt structurel, contraintes négatives pour la mise en forme du contenu.',
          ],
        },

        formatChoices: {
          title: 'Quel format de sortie utiliser pour les pipelines en production ?',
          content: [
            "Le JSON est un choix courant en production car il correspond directement aux objets d’API, tableaux et données typées. L’imposer par décodage contraint peut modifier la qualité des réponses : le choix du format est une décision d’architecture.",
            "TOON (Token-Oriented Object Notation) est un encodage compact du modèle de données JSON destiné à l’entrée du modèle. Ses auteurs le recommandent pour des listes d’objets uniformes, pas pour des données très imbriquées. Vous pouvez encoder l’entrée en TOON et demander une sortie JSON avec schéma.",
          ],
          columns: ['Format de sortie', "Cas d'usage", 'Notes'],
          rows: [
            { 'Format de sortie': 'JSON', "Cas d'usage": 'APIs, pipelines, bases documentaires', 'Notes': 'Support natif des sorties structurées chez tous les grands fournisseurs' },
            { 'Format de sortie': 'JSONL', "Cas d'usage": 'Flux d\'événements, traitement par lots', 'Notes': 'Un objet JSON par ligne ; adapté au streaming et à la journalisation' },
            { 'Format de sortie': 'CSV', "Cas d'usage": 'Intégration de systèmes legacy', 'Notes': 'Plus simple mais sans structure imbriquée ; adapté aux données tabulaires' },
            { 'Format de sortie': 'YAML', "Cas d'usage": 'Artefacts de configuration', 'Notes': 'Lisible par l\'humain ; utilisé en CI/CD et infrastructure' },
            { 'Format de sortie': 'XML', "Cas d'usage": 'Intégration enterprise', 'Notes': 'Verbeux ; préféré par Claude comme format de structure de prompt, pas de sortie' },
            { 'Format de sortie': 'Markdown', "Cas d'usage": 'Rapports, documentation lisibles', 'Notes': 'Mauvais pour le traitement en aval ; idéal pour les lecteurs humains' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: 'Considérations mondiales et régionales pour le contrôle des sorties',
          content: [
            "Les équipes qui traitent des données personnelles dans l’UE ont besoin d’une base légale au titre de l’article 6 du RGPD et doivent appliquer la protection des données dès la conception (article 25) au choix des champs du schéma. L’article 22 vise les décisions fondées exclusivement sur un traitement automatisé produisant des effets juridiques ou similaires, pertinent si la sortie structurée alimente un scoring ou une éligibilité.",
            "Pour garder l’inférence sur vos serveurs, les modèles à poids ouverts, dont ceux de Mistral, peuvent tourner dans vLLM avec contraintes JSON Schema (champ `structured_outputs`) ou dans Ollama. L’auto-hébergement détermine où les données sont traitées ; à lui seul, il ne rend pas un système conforme au RGPD.",
            "Qwen (Alibaba) et DeepSeek publient des modèles à poids ouverts exécutables localement ; les mesures provisoires chinoises sur l’IA générative (2023) régissent les services proposés au public en Chine. Pour les déploiements auto-hébergés, y compris avec Ollama au Japon, des bibliothèques comme Outlines et XGrammar offrent le décodage contraint. Cette section est une information générale, pas un conseil juridique.",
          ],
        },

        tldr: {
          title: 'Points clés',
          isTldr: true,
          items: [
            "OpenAI annonçait moins de 40 % pour gpt-4-0613 et 100 % pour gpt-4o-2024-08-06 avec Structured Outputs sur des schémas complexes (août 2024)",
            "BoundaryML rapporte 91,37 % en function calling strict contre 93,63 % en parsing libre (gpt-4o, BFCL) : testez sur votre propre tâche",
            'Ne pas combiner Temperature élevée et Top-P élevé simultanément — ils s\'amplifient pour produire des sorties plus erratiques que chaque paramètre seul',
            "`frequency_penalty` et `presence_penalty` (-2,0 à 2,0) limitent les répétitions, mais plusieurs modèles de raisonnement les refusent",
            "Les stop sequences arrêtent la génération côté API ; une interdiction dans le prompt n’est qu’une consigne que le modèle peut manquer",
            "Si le modèle accepte la temperature : 0,0–0,3 pour le factuel, 0,7–1,0 pour le créatif ; au-delà de 1,2, risque d’incohérence",
            'Claude Opus 5 atteint 93 % de conformité JSON avec des prompts de format XML ; GPT-5.6 atteint 89 % avec des règles numérotées — tous deux sans decoding contraint',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erreurs courantes avec le contrôle des sorties',
          mistakes: [
            {
              mistake: 'Définir Temperature et Top-P simultanément à des valeurs élevées',
              problem: 'Ils s\'amplifient — T=1.5 + Top-P=0.95 produit des sorties plus erratiques que chaque paramètre seul.',
              fix: 'Utilisez l\'un ou l\'autre comme contrôle principal de l\'aléatoire, pas les deux.'
            },
            {
              mistake: 'Forcer JSON sur des tâches de raisonnement complexes',
              problem: "Le décodage contraint peut réduire la précision, car le modèle ne peut choisir que des tokens conformes au schéma.",
              fix: 'Utilisez plutôt l\'approche en deux étapes : raisonnement libre d\'abord, puis extraction structurée.'
            },
            {
              mistake: 'Écrire "return JSON" sans montrer le schéma exact',
              problem: 'Le modèle devine les noms de champs, les types et l\'imbrication — produisant un JSON invalide ou malformé.',
              fix: 'Toujours fournir le schéma complet avec les types de champs et les valeurs enum.'
            },
            {
              mistake: 'Se fier aux contraintes négatives du prompt pour le formatage critique',
              problem: '"Pas de markdown" peut être ignoré par le modèle, surtout avec une Temperature élevée.',
              fix: "Utilisez des stop sequences ou un schéma côté API lorsque votre modèle les prend en charge."
            },
            {
              mistake: 'Copier les réglages de Temperature entre modèles',
              problem: "Une même valeur n’agit pas de la même façon sur deux modèles, et certains modèles actuels refusent le paramètre.",
              fix: 'Tester chaque réglage de paramètre par modèle dans votre pipeline de production.'
            }
          ],
        },

        relatedReading: {
          title: 'Lectures complémentaires',
          items: [
            '[Qu\'est-ce que le prompt engineering ?](/fr/prompt-engineering/what-is-prompt-engineering) — principes fondamentaux de la conception d\'instructions IA structurées',
            '[Temperature et Top-P expliqués](/fr/prompt-engineering/temperature-and-top-p-control-ai-creativity) — analyse approfondie des deux paramètres d\'aléatoire principaux',
            '[Écrire de meilleur code avec l\'IA](/fr/prompt-engineering/write-better-code-with-ai) — techniques de contrôle des sorties dans les workflows de génération de code',
            'Tool Use et Function Calling — sortie structurée via les définitions de tools et les schémas de fonctions',
            '[Tokens et économie des tokens](/fr/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — comprendre les coûts en tokens pour le decoding contraint et les pipelines en deux étapes',
            'Gestion des erreurs dans les applications LLM — détecter et récupérer les sorties malformées en production',
            '[Prompts pour des données structurées fiables](/fr/prompt-engineering/prompts-for-reliable-structured-data)',
            "[Structured output et JSON Mode](/fr/prompt-engineering/structured-output-and-json-mode) — JSON mode comparé à la sortie contrainte par schéma",
          ],
        },

        howToStart: {
          id: 'how-to',
          title: 'Contrôler le format des sorties IA',
          numberedItems: [
            '**Toujours spécifier explicitement le format de sortie souhaité dans le prompt.** Au lieu de "résumez ceci", dites : "Résumez sous forme de liste à puces de 5–7 éléments, 1–2 phrases chacun. Voix active. Pas d\'opinions." Soyez précis sur la structure : puces, tableaux, JSON, markdown, texte brut.',
            "**Imposez la sortie structurée avec un JSON Schema quand l’API le propose (OpenAI, Anthropic, Gemini).** Définissez noms, types, champs obligatoires et valeurs enum. En mode strict, une réponse complète suit le schéma ; vérifiez quand même les refus et les sorties tronquées.",
            '**Fournissez un exemple du format de sortie exact que vous souhaitez.** Montrez au modèle un exemple concret : \'Formater ainsi : { "topic": "...", "key_points": [...], "confidence": "high|medium|low" }.\' Les exemples sont plus puissants que les descriptions seules.',
            '**Utilisez un langage basé sur les contraintes : "Vous devez X, vous ne devez pas Y, toujours Z."** Évitez le langage mou ("essayez de", "visez à"). Dites : "Retournez exactement 3 étapes, pas plus, pas moins. N\'utilisez pas de jargon technique. Incluez toujours un avertissement si la recommandation a des limites."',
            '**Testez votre spécification de format de sortie sur un exemple avant de l\'exécuter à grande échelle.** Générez une sortie, vérifiez si elle correspond à votre spécification, ajustez le prompt si nécessaire. Cela évite de découvrir des problèmes de formatage après avoir traité 100 éléments.',
          ],
        },

        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quelle est la différence entre Temperature et Top-P dans les LLM ?',
              a: 'Temperature (T) redimensionne la distribution de probabilité softmax des prédictions de tokens : T = 0.0 sélectionne toujours le token de plus haute probabilité (déterministe) ; T = 1.0 conserve la distribution naturelle ; T = 2.0 l\'aplatit vers l\'aléatoire. Top-P (nucleus sampling) sélectionne ensuite parmi le plus petit ensemble de tokens dont la probabilité cumulée atteint P — à Top-P = 0.9, seuls les tokens couvrant 90 % de la masse de probabilité sont éligibles. Les deux contrôlent des aspects différents et ne doivent pas être définis simultanément à des valeurs élevées.',
            },
            {
              q: 'Forcer la sortie JSON réduit-il la qualité des réponses IA ?',
              a: "C’est possible. BoundaryML, qui propose une méthode de parsing alternative, a rapporté sur BFCL avec gpt-4o 93,63 % de précision en parsing libre contre 91,37 % avec le function calling strict d’OpenAI, soit 2,26 points d’écart non remesurés depuis. Le décodage contraint bloque les tokens qui violeraient le schéma, même si un autre donnerait une meilleure réponse. Pour un raisonnement lourd, testez deux étapes.",
            },
            {
              q: 'Qu\'est-ce que le decoding contraint et comment garantit-il la sortie JSON ?',
              a: "Le décodage contraint vérifie à chaque étape quels tokens peuvent encore mener à une sortie conforme et masque les autres. Une réponse complète respecte donc le schéma, sauf refus ou troncature. OpenAI le propose via `text.format` (Responses API) ou `response_format` (Chat Completions) avec `strict: true`. Claude propose `output_config.format` pour la réponse et `strict: true` pour les entrées d’outils, combinables.",
            },
            {
              q: 'Quel format de sortie utiliser pour les pipelines LLM en production ?',
              a: "Le JSON est le choix habituel : il correspond à des objets d’API typés et les grands fournisseurs peuvent le contraindre par schéma. Utilisez JSONL pour les flux d’événements et le traitement par lots, CSV pour les systèmes qui attendent des tableaux. Les balises XML structurent bien un prompt, mais sont plus difficiles à valider en sortie.",
            },
            {
              q: 'Comment les stop sequences diffèrent-ils des contraintes négatives dans les prompts ?',
              a: 'Les stop sequences sont appliquées au niveau API — le modèle arrête la génération dès que la chaîne spécifiée est produite, lorsque le modèle et le point de terminaison les prennent en charge. Les contraintes négatives dans le corps du prompt instruisent le modèle à éviter certaines sorties mais ne sont pas contraignantes. Utiliser les deux : stop sequences pour les garanties d\'arrêt structurel, contraintes négatives pour la mise en forme du contenu.',
            },
            {
              q: "Comment tester des prompts qui dépendent de sorties structurées ?",
              a: "Analysez et validez chaque réponse contre le schéma dans le code. Gardez un jeu de tests fixe avec cas normaux et limites, par exemple entrée vide, très longue ou hors sujet. Contrôlez le motif d’arrêt ou le statut pour repérer refus et troncatures, comparez les valeurs attendues et relancez les tests à chaque changement de modèle, de prompt ou de schéma.",
            },
            {
              q: "Quels outils imposent un JSON Schema à la sortie d’un LLM ?",
              a: "API hébergées : OpenAI Structured Outputs, structured outputs de Claude et `response_format` de Gemini. Auto-hébergé : `structured_outputs` de vLLM, le paramètre `format` d’Ollama et des bibliothèques comme Outlines ou XGrammar. Pydantic (Python) et Zod (TypeScript) aident à définir le schéma et à valider la réponse.",
            },
            {
              q: "Le décodage contraint rend-il mon pipeline conforme au RGPD ?",
              a: "Non. Il ne contrôle que la forme de la sortie. En présence de données personnelles, il faut toujours une base légale (article 6), un contrat de sous-traitance avec le fournisseur agissant comme sous-traitant (article 28) et des garanties pour les transferts hors UE. L’auto-hébergement est une option, pas une conformité automatique. Ceci n’est pas un conseil juridique.",
            },
            {
              q: "La sortie structurée convient-elle aux PME ?",
              a: "Elle convient aux tâches répétitives comme le traitement de documents, le tri de tickets ou l’import ERP, où un logiciel lit le résultat. Commencez avec un schéma, validez chaque réponse dans le code et faites relire par une personne ce qui touche aux clients, à l’argent ou au juridique.",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Sources et lectures complémentaires',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — guide officiel : `text.format`, `response_format`, mode strict, refus et sorties incomplètes",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — annonce d’août 2024 avec les résultats sur schémas complexes",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, strict tool use et limites des schémas",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — paramètres d’échantillonnage et prefill supprimés",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — paramètres non pris en charge par les modèles de raisonnement",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — sortie avec schéma dans l’API Gemini",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — le paramètre `format` pour les modèles locaux",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — sortie contrainte sur serveurs auto-hébergés",
            "[TOON format](https://github.com/toon-format/toon) — définition du format et ses limites",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — fiche du modèle",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — comparaison BFCL par l’éditeur de BAML",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — choix du format pour les pipelines LLM",
          ],
        },

      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'テクニック',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-ja.webp',
      title: 'AI出力の制御：JSONスキーマ準拠、制約デコード、フォーマット選択',
      intro: "**スキーマ制約付きの出力では、拒否されず最後まで生成された応答がJSON Schemaに従います。OpenAIは2024年8月のStructured Outputs発表で、複雑なスキーマの評価においてgpt-4o-2024-08-06が100%、gpt-4-0613は40%未満だったと報告しました。拒否、途中で切れた応答、誤った値は起こり得るため、コード側の確認が必要です。**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13分で読める",

      seoTitle: 'AI出力制御：JSONスキーマ準拠とデコード（2026年）',
      metaDescription: "Structured Outputsと制約付きデコードでLLM出力を制御する方法。OpenAI・Claude・Gemini・OllamaのAPIパラメータ、限界と確認点を解説します。",

      ogTitle: "LLM出力の制御：JSON Schemaと制約付きデコード",
      ogDescription: "プロンプトだけでは形式は保証されません。スキーマ制約は完了した応答に適用されます。パラメータと限界を解説。",
      twitterTitle: 'AI出力の制御：JSON・温度・ストップシーケンス（2026）',
      twitterDescription: "Structured Outputsは完了した応答をスキーマに従わせます。拒否、途中終了、値の誤りは引き続き確認が必要です。",

      educationalLevel: 'Beginner',
      audience: '構造化出力を必要とする本番LLMパイプラインを構築する開発者',
      toc: [
        { label: '出力制御の3つのレベルとは？', anchor: 'three-levels' },
        { label: "スキーマを強制するAPIパラメータは？", anchor: 'api-parameters' },
        { label: 'プロンプトエンジニアリングで出力形式を制御するには？', anchor: 'prompt-engineering' },
        { label: '優れた構造化出力プロンプトとは？', anchor: 'good-prompt' },
        { label: '各モデルに適用される出力形式ルールとは？', anchor: 'model-rules' },
        { label: '出力生成を制御するサンプリングパラメータとは？', anchor: 'sampling-parameters' },
        { label: '推論品質とフォーマット保証のトレードオフとは？', anchor: 'reasoning-tradeoff' },
        { label: "良いスキーマの設計方法は？", anchor: 'schema-design' },
        { label: 'トップモデルの出力制御比較', anchor: 'model-comparison' },
        { label: 'ストップシーケンスとネガティブ制約の違いとは？', anchor: 'stop-sequences' },
        { label: 'グローバル・地域別の考慮事項', anchor: 'global-regional' },
        { label: '重要ポイント', anchor: 'key-takeaways' },
        { label: 'AI出力形式の制御方法（ステップバイステップ）', anchor: 'how-to' },
        { label: 'よくあるミス', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'ソース', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'AI出力の制御：JSONスキーマ準拠、制約デコード、フォーマット選択',
        description: "Structured Outputsと制約付きデコードでLLM出力を制御する方法。OpenAI・Claude・Gemini・OllamaのAPIパラメータ、限界と確認点を解説します。",
        url: 'https://www.promptquorum.com/ja/prompt-engineering/control-the-output',
        inLanguage: 'ja',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'ja'),
        keywords: ['出力制御', '制約デコード', 'JSONスキーマ', '構造化出力', 'Temperature', 'Top-P', 'サンプリングパラメータ', 'プロンプトエンジニアリング'],
        about: [
          { '@type': 'Thing', name: '制約デコード' },
          { '@type': 'Thing', name: 'JSONスキーマ準拠' },
          { '@type': 'Thing', name: 'サンプリングパラメータ' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ja',
        name: 'AI出力の制御：主要トピック',
        description: 'AIモデルからの構造化出力を管理するための核心概念',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '出力制御の3つのレベル', description: 'プロンプトベース、スキーマベース、制約デコードのアプローチとそのトレードオフ' },
          { '@type': 'ListItem', position: 2, name: 'プロンプトによる出力形式制御', description: '制約デコードなしでJSON準拠を達成するモデル固有テクニック' },
          { '@type': 'ListItem', position: 3, name: 'サンプリングパラメータ', description: 'Temperature、Top-P、Top-K、max_tokens、ペナルティパラメータの解説' },
          { '@type': 'ListItem', position: 4, name: '推論とフォーマットのトレードオフ', description: '制約デコードによる精度低下と2段階ソリューションの理解' },
          { '@type': 'ListItem', position: 5, name: 'ストップシーケンスと制約', description: 'APIレベルの制約とネガティブ指示による出力境界の制御' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: '出力制御の3つのレベルとは？',
          snippets: [
            { type: 'in-one-sentence', text: '出力制御にはプロンプトによる指示、構造化スキーマ、constrained decoding という3つのレベルがあり、常に最も厳格なものを選ぶのではなく、タスクに合わせてレベルを選ぶべきです。' },
            { type: 'in-plain-terms', text: 'ハンドルをどれだけ強く握るかだと考えてください。多くの場面では簡単な指示で十分です。形式が本当に重要なときはスキーマが車線を保ちます。constrained decoding はハンドルを固定してしまうため、安全ではあるものの、モデルは問題を避けて曲がることができなくなります。' },
          ],
          content: [
            '出力制御はプロンプトベース、スキーマベース、制約デコードの3つの異なるレベルで機能します。各レベルは推論品質とのトレードオフを高めながら、段階的に強固なフォーマット保証を提供します。',
            "プロンプトによる指定は、自然言語でモデルに指示します（\"Return JSON with fields: name, email, score\"）。多くの場合は機能しますが、フィールド名や型は強制されないため、エラー処理が必要です。Function calling / Tool useは構造を形式的に定義しますが、Strictモードがなければスキーマは強いヒントにとどまります。制約付きデコードはスキーマに反するトークンを除外するため、完了した応答はスキーマに合致します。拒否やトークン上限による打ち切りでは失敗することがあります。",
            "2段階方式では、ステージ1でClaude Opus 5.5（Anthropic）やGPT-6.3 Astra（OpenAI）に制約なしで推論させ、ステージ2でその文章をスキーマ制約付きの2回目の呼び出しに渡します。2回目にはOsmosis-Structure-0.6Bのような小型の構造化モデルも使えます（開発元によると約50万件の例で学習）。",
            '一言で言えば：出力制約のレベルをタスクに合わせてください — フォーマット正確性が推論の深さより重要な場合のみ制約デコードを使用してください。',
          ],
          columns: ["レベル", "形式の保証", "推論への影響", "最適な用途"],
          rows: [
            { "レベル": "プロンプト指定（\"return JSON\"）", "形式の保証": "保証なし", "推論への影響": "なし", "最適な用途": "試作・単純なパイプライン" },
            { "レベル": "Strictなしのfunction calling", "形式の保証": "保証なし", "推論への影響": "通常は小さい", "最適な用途": "ツール選択・エージェント" },
            { "レベル": "制約付きデコード（strict）", "形式の保証": "応答が完了すればスキーマ準拠", "推論への影響": "あり得る（要テスト）", "最適な用途": "データ抽出・大量処理" },
            { "レベル": "2段階（自由出力→制約付き呼び出し）", "形式の保証": "ステージ2でスキーマ準拠", "推論への影響": "ステージ1は制約なし", "最適な用途": "複雑な推論＋固定形式" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "スキーマを強制するAPIパラメータは？",
          content: [
            "設定名はプロバイダーごとに異なります。以下はいずれもJSON Schemaを受け付けますが、それぞれ制限があります。",
          ],
          columns: ["API", "パラメータ", "補足"],
          rows: [
            { "API": "OpenAI Responses API", "パラメータ": "`text.format`と`strict: true`", "補足": "Chat Completionsは`response_format`" },
            { "API": "Claude API", "パラメータ": "`output_config.format`", "補足": "ツール入力は`strict: true`" },
            { "API": "Gemini Interactions API", "パラメータ": "`response_format`と`schema`", "補足": "`mime_type`は`application/json`" },
            { "API": "Ollama", "パラメータ": "`format`", "補足": "公式ドキュメントではOllama Cloudは非対応" },
            { "API": "vLLM", "パラメータ": "`structured_outputs`", "補足": "`guided_json`はv0.12.0で削除" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: 'プロンプトエンジニアリングで出力形式を制御するには？',
          content: [
            "プロンプトにスキーマを明示する方法が最も簡単な出発点です。特別なAPI機能は不要ですが、強制力はありません。フィールド名、型、許可する値を指定し、オブジェクトだけを返すよう指示します。",
            "試すための出発点：Claude Opus 5.5では、Anthropicのプロンプトガイドが勧めるようにXMLタグで形式を指定します。GPT-6.3 Astraでは入力の近くに番号付きの形式ルールを置きます。Gemini 4ではスキーマを冒頭に書き、長いプロンプトでは末尾でも繰り返します。自分の入力データで各案を測定してください。",
          ],
        },

        badPrompt: {
          content: ['**悪いプロンプト — 非構造化、フォーマット指定なし：**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "優れた構造化出力プロンプトとは（Claude）？",
          content: ['**良いプロンプト — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'XML構造化プロンプトは出力フォーマット契約を固定しながら、`<task>`ブロック内での自由な推論を保持します。制約デコード不要 — Claude Opus 5はこの構造で93%以上の本番呼び出しで準拠します。',
          ],
        },

        goodPromptGPT: {
          title: "優れた構造化出力プロンプトとは（GPT）？",
          content: ["**良いプロンプト — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: '各モデルに適用される出力形式ルールとは？',
          content: ['主要LLMはそれぞれ、出力フォーマット準拠に固有の構造的優先事項があります：'],
          items: [
            "**Claude Opus 5.5（Anthropic）** — `<output_format>`などのXMLタグ。スキーマを保証するには応答の事前入力ではなく`output_config.format`を使用（事前入力はエラー）",
            "**GPT-6.3 Astra（OpenAI）** — 番号付きの形式ルール。スキーマ保証にはResponses APIの`text.format`と`strict: true`",
            "**Gemini 4（Google DeepMind）** — 短く明確なスキーマ。強制するには`response_format`にJSON Schemaを指定",
            "**Ollamaのローカルモデル**（Llama、Qwen、Mistralなど） — Ollamaのドキュメントの推奨どおり、`format`にスキーマを渡し、プロンプトにも記述",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: '出力生成を制御するサンプリングパラメータとは？',
          content: [
            'Temperature (T)、Top-P、Top-K、max_tokens、frequency_penalty、presence_penaltyの6つの独立したパラメータが、出力の長さ、ランダム性、繰り返しを共同で決定します。矛盾なく一貫して設定する必要があります。',
            'Temperature (T) はsoftmax出力分布をスケールします：T = 0.0ではモデルは常に最も確率の高いトークンを選択（決定論的）；T = 2.0では分布がほぼフラットになり出力が不整合になります。Top-P（ニュークリアスサンプリング）は累積確率がPに達する最小のトークンセットから選択します — Top-P = 0.9ではモデルは確率質量の上位90%をカバーするトークンのみを考慮します。Top-Kは各ステップで最も確率の高いKトークンに生成を制限します；Top-K = 1はグリーディデコードと同等です。',
            'Temperature付きsoftmax式：P(トークン) = exp(logit / T) / sum(exp(logits / T))。TがゼロLに近づくほど、最高logitのトークンの確率が1.0に近づきます。Tが無限大に近づくほど、すべてのトークンが等確率に近づきます。',
            "すべてのモデルがこれらの設定を受け付けるわけではありません。AnthropicのClaude Opus 5.5移行ガイドは`temperature`、`top_p`、`top_k`を省略するよう求めており、MicrosoftのAzure OpenAIドキュメントは推論モデルで`temperature`、`top_p`、2つのペナルティを非対応としています。下の表を使う前に、利用モデルのAPIリファレンスを確認してください。",
          ],
          columns: ['パラメータ', '値の範囲', 'フォーカス / ファクト', 'クリエイティブ / 多様'],
          rows: [
            { 'パラメータ': 'Temperature (T)', '値の範囲': '0.0–2.0', 'フォーカス / ファクト': '0.0–0.3', 'クリエイティブ / 多様': '0.7–1.0' },
            { 'パラメータ': 'Top-P', '値の範囲': '0.0–1.0', 'フォーカス / ファクト': '0.3–0.5', 'クリエイティブ / 多様': '0.9–1.0' },
            { 'パラメータ': 'Top-K', '値の範囲': '1–語彙サイズ', 'フォーカス / ファクト': '10–20', 'クリエイティブ / 多様': '50–100' },
            { 'パラメータ': 'max_tokens', '値の範囲': 'タスク依存', 'フォーカス / ファクト': '256–512', 'クリエイティブ / 多様': '2,048–8,192' },
            { 'パラメータ': 'frequency_penalty', '値の範囲': '-2.0〜2.0', 'フォーカス / ファクト': '0.3–0.5（繰り返し削減）', 'クリエイティブ / 多様': '0.0–0.2' },
            { 'パラメータ': 'presence_penalty', '値の範囲': '-2.0〜2.0', 'フォーカス / ファクト': '0.0–0.2', 'クリエイティブ / 多様': '0.5–0.8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**重要ルール：** TemperatureとTop-Pを同時に高い値に設定しないでください。Temperatureはまず分布全体をスケールし、次にTop-Pがすでにスケールされた上位確率質量からサンプリングします。T = 1.5とTop-P = 0.95の組み合わせは、どちらかのパラメータ単独よりも不規則な出力を生成します — この2つのパラメータは積み重ねるのではなく、代替として使用するよう設計されています。',
            '`frequency_penalty`はこれまでの出現回数に比例してトークンの確率を減少させます — 正の値は繰り返しの表現を排除；負の値は繰り返しを積極的に促進します。`presence_penalty`は頻度に関係なく、これまでに出現したトークンに一回限りのフラットペナルティを適用します — モデルが既存のものを繰り返すのではなく、新しい語彙とトピックを導入するよう促します。',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: '推論品質とフォーマット保証のトレードオフとは？',
          content: [
            "JSONを強制すると精度が下がることがあります。BFCL（function callingベンチマーク）のgpt-4oによる測定で、BoundaryML（代替の解析手法を提供するBAMLの開発元）は、自由出力の解析が93.63%、OpenAIのStrict function callingが91.37%だったと報告しています。同社はその後再測定していないとしています。",
            "仕組み：制約付きデコードは、スキーマの現在位置に合わないトークンを除外します。スキーマが整数で正しい値が`51.7`の場合、モデルは整数しか返せず、JSONは有効でも値は誤りになります。JSON文字列内に推論を書くとエスケープも必要です。1回の呼び出しなら、回答フィールドより前に推論フィールドを置きます。",
            "推論と固定形式の両方が必要な場合の一般的な構成：（1）**ステージ1** — 制約なしで送信します。「これを分析し、考え方を説明してください。」（2）**ステージ2** — ステージ1の文章をStrictスキーマ付きの小型モデルに渡します。「この分析から主要データを抽出し、このJSON Schemaで返してください。」",
            "ステージ1は自由なまま、スキーマはステージ2だけに適用されます。呼び出しが1回増え、そこで値を写し間違える可能性もあるため、テストセットで比較してください。",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "モデルが正しく埋められるスキーマの設計方法は？",
          content: [
            "有効なオブジェクトでも値が誤ることがあります。次の点でリスクを下げられます。",
          ],
          items: [
            "**判定の前に理由** — ラベルやスコアより前に短い`reasoning`フィールドを置く",
            "**不明を許可** — `null`を認め、値を作り出さずに済むようにする",
            "**明快な名前と短いenum** — コードが扱う選択肢だけにする",
            "**対応範囲を確認** — 例えばClaudeは再帰スキーマと`oneOf`に非対応",
            "**解析後に検証** — 拒否と停止理由を確認し、次に値の範囲と業務ルールを確認",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: 'トップモデルの出力制御比較',
          content: [
            '[PromptQuorum](https://www.promptquorum.com/)でテスト済み — 30件の出力制御プロンプトを3モデルに分散：Claude Opus 5は制約デコードなしのXMLタグ付きフォーマット指示で93%のJSON準拠を達成。GPT-5.6は番号付きフォーマットルールで89%の準拠を達成。Gemini 3.1 Proはスキーマを冒頭と末尾の両方に指定すると91%の準拠を達成。`strict: true`の制約デコードが有効な場合、3モデルすべてがより短く完全性の低い推論を生成しました — BFCLベンチマークで観察された2.26ポイントの精度低下と一致します。',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: 'ストップシーケンスとネガティブ制約の違いとは？',
          content: [
            'ストップシーケンス — 生成時にモデル出力を即座に終了させるトークン — は最も決定論的な出力制御メカニズムです：モデルは指定された文字列が出現した瞬間に停止し、残りのコンテキストに関係なく機能します。',
            'ストップシーケンスはAPIコールの文字列配列として渡します（OpenAIでは`stop`パラメータ、Anthropicでは`stop_sequences`）。一般的な本番ユースケース：',
            "対応状況はモデルにより異なります。現行のモデルやエンドポイントの中にはストップシーケンスを受け付けないものがあるため、APIリファレンスを確認してください。",
          ],
          items: [
            '`["###"]` — 構造化セクションマーカーの後で生成を終了し、不要なコンテンツへの継続を防止',
            '`["</output>"]` — 閉じXMLタグの後で終了し、タグ付きコンテンツのみが返されることを保証',
            '`["\\n\\n"]` — 分類や短答タスクで出力を単一段落に制限',
            '`["Human:", "User:"]` — モデルが模擬会話の継続を幻覚することを防止',
          ],
        },

        stopSequencesConclusion: {
          content: [
            'プロンプト本文のネガティブ制約 — 「説明を含めないこと」、「Markdownなし」、「導入文を加えないこと」 — は不要な出力パターンを削減しますが、ストップシーケンスのような準拠保証はできません。両方を使用してください：ストップシーケンスは構造的な終了に、ネガティブ制約はコンテンツのスタイル形成に。',
          ],
        },

        formatChoices: {
          title: '本番パイプラインに適した出力形式とは？',
          content: [
            "JSONはAPIオブジェクト、配列、型付きデータに直接対応するため、本番パイプラインでよく使われます。制約付きデコードで強制すると回答品質が変わることがあるため、形式の選択は設計上の判断です。",
            "TOON（Token-Oriented Object Notation）は、モデルへの入力向けのJSONデータモデルのコンパクトな表現です。開発者は均一なオブジェクトの一覧向けとしており、深い入れ子には勧めていません。入力をTOONにして、出力はスキーマ付きJSONにすることもできます。",
          ],
          columns: ['出力フォーマット', 'ユースケース', '備考'],
          rows: [
            { '出力フォーマット': 'JSON', 'ユースケース': 'API、パイプライン、ドキュメントストア', '備考': '主要プロバイダ全てでネイティブ構造化出力サポート' },
            { '出力フォーマット': 'JSONL', 'ユースケース': 'イベントストリーム、バッチ処理', '備考': '1行1JSONオブジェクト；ストリーミングとロギングに適合' },
            { '出力フォーマット': 'CSV', 'ユースケース': 'レガシーシステム連携', '備考': 'シンプルだがネスト構造なし；表形式データに適合' },
            { '出力フォーマット': 'YAML', 'ユースケース': '設定ファイル', '備考': '人間が読みやすい；CI/CDとインフラのコンテキストで使用' },
            { '出力フォーマット': 'XML', 'ユースケース': 'エンタープライズ統合', '備考': '冗長；Claudeではプロンプト構造として有効、出力には不向き' },
            { '出力フォーマット': 'Markdown', 'ユースケース': '人間向けレポート、ドキュメント', '備考': 'ダウンストリーム解析には不向き；人間向けコンテンツに最適' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: 'グローバル・地域別の考慮事項',
          content: [
            "EUで個人データを扱うチームは、GDPR第6条の適法性の根拠が必要です。出力スキーマの項目を決める際は、データ保護バイデザイン（第25条）を適用してください。第22条は、法的またはそれに類する重大な影響を持つ、自動処理のみに基づく決定が対象で、構造化出力をスコアリングや資格判定に使う場合に関係します。",
            "推論を自社サーバーに留めるには、Mistralを含むオープンウェイトモデルを、vLLMのJSON Schema制約（`structured_outputs`フィールド）やOllamaで実行できます。自社運用はデータの処理場所を管理できますが、それだけでGDPR準拠になるわけではありません。",
            "Qwen（Alibaba）とDeepSeekはローカル実行できるオープンウェイトモデルを公開しています。中国の生成AIサービス管理暫定弁法（2023年）は、同国で一般向けに提供されるサービスが対象です。日本でのOllama運用を含む自社ホスト環境では、OutlinesやXGrammarで制約付きデコードを利用できます。本節は一般的な情報であり、法的助言ではありません。",
          ],
        },

        tldr: {
          title: '重要ポイント',
          isTldr: true,
          items: [
            "OpenAIの複雑なスキーマ評価（2024年8月）では、gpt-4-0613が40%未満、Structured Outputs利用のgpt-4o-2024-08-06が100%",
            "BoundaryMLの報告ではStrict function callingが91.37%、自由出力の解析が93.63%（gpt-4o、BFCL）。自分のタスクで確認を",
            'TemperatureとTop-Pを同時に高い値に設定しないこと — どちらか一方のパラメータよりも不規則な出力に増幅されます',
            "`frequency_penalty`と`presence_penalty`（-2.0〜2.0）は反復を抑えるが、受け付けない推論モデルもある",
            "ストップシーケンスはAPI側で生成を終了する。プロンプトの否定指示は、モデルが守らない可能性のある指示にすぎない",
            "temperatureを受け付けるモデルでは、事実系は0.0〜0.3、創作は0.7〜1.0。1.2超は破綻の恐れ",
            'Claude Opus 5はXMLタグ付きフォーマットプロンプトで93%のJSON準拠を達成；GPT-5.6は番号付きフォーマットルールで89% — どちらも制約デコードなし',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'よくあるミス',
          mistakes: [
            {
              mistake: 'TemperatureとTop-Pを同時に高い値に設定する',
              problem: '相互に増幅されます — T=1.5 + Top-P=0.95はどちらかのパラメータ単独より不規則な出力を生成します。',
              fix: 'ランダム性の主要制御としてどちらか一方を使用し、両方は使わないでください。'
            },
            {
              mistake: '複雑な推論タスクでJSONを強制する',
              problem: "制約付きデコードではスキーマに合うトークンしか選べないため、精度が下がることがあります。",
              fix: '代わりに2段階アプローチを使用してください：最初に自由推論、次に構造化抽出。'
            },
            {
              mistake: '正確なスキーマを示さずに"return JSON"と記述する',
              problem: 'モデルはフィールド名、型、ネスト構造を推測し、無効または不正なJSONを生成します。',
              fix: 'フィールド型とenum値を含む完全なスキーマを必ず提供してください。'
            },
            {
              mistake: '重要なフォーマットにプロンプト本文のネガティブ制約のみに頼る',
              problem: '「Markdownなし」はモデルに無視される場合があります。特に高いTemperature設定時。',
              fix: "モデルが対応していれば、APIレベルのストップシーケンスやスキーマを使います。"
            },
            {
              mistake: 'モデル間でTemperature設定をコピーする',
              problem: "同じ値でもモデルによって挙動が異なり、現行モデルにはこのパラメータを拒否するものもあります。",
              fix: '本番パイプラインで各モデルごとにパラメータ設定をテストしてください。'
            }
          ],
        },

        relatedReading: {
          title: '関連記事',
          items: [
            '[プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) — 構造化されたAI指示設計の基本原則',
            '[TemperatureとTop-Pの解説](/ja/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 2つの主要なランダム性パラメータの詳細解説',
            '[AIでより良いコードを書く](/ja/prompt-engineering/write-better-code-with-ai) — コード生成ワークフローにおける出力制御テクニック',
            'Tool UseとFunction Calling — ツール定義と関数スキーマによる構造化出力',
            '[トークンとトークンエコノミクス](/ja/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 制約デコードと2段階パイプラインのトークンコスト理解',
            'LLMアプリケーションのエラー処理 — 本番システムで不正な出力を検出・回復する方法',
            '[信頼性の高い構造化データのプロンプト](/ja/prompt-engineering/prompts-for-reliable-structured-data)',
            "[構造化出力とJSON Mode](/ja/prompt-engineering/structured-output-and-json-mode) — JSON modeとスキーマ制約出力の比較",
          ],
        },

        howToStart: {
          id: 'how-to',
          title: 'AI出力形式の制御方法',
          numberedItems: [
            '**出力形式を常にプロンプトで明示的に指定してください。**「これを要約してください」の代わりに「5〜7項目の箇条書きリストで要約してください。各項目は1〜2文。能動態を使用。意見を含めないこと。」構造を具体的に記述してください：箇条書き、表、JSON、Markdown、プレーンテキストなど。',
            "**APIが対応している場合（OpenAI、Anthropic、Gemini）は、JSON Schemaで構造化出力を強制します。** フィールド名、型、必須項目、enum値を定義します。Strictモードでは完了した応答がスキーマに従いますが、拒否や打ち切りは確認してください。",
            '**希望する出力形式の具体的な例を提示してください。**モデルに具体例を見せます：「次の形式でフォーマットしてください：{ "topic": "...", "key_points": [...], "confidence": "high|medium|low" }。」例示は説明だけより強力です。',
            '**制約ベースの言語を使用してください：「必ずXにすること、Yしてはいけない、常にZすること。」**曖昧な表現（「〜してみてください」）を避けてください。「正確に3ステップを返すこと、それ以上もそれ以下も不可。専門用語を使わないこと。推奨事項に制限がある場合は必ず警告を含めること。」',
            '**大規模に実行する前に1つの例で出力形式仕様をテストしてください。**1つの出力を生成し、仕様に合っているか確認し、必要に応じてプロンプトを調整します。100件処理した後にフォーマットの問題を発見することを防げます。',
          ],
        },

        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'LLMにおけるTemperatureとTop-Pの違いは何ですか？',
              a: 'Temperature (T) は次トークン予測のsoftmax確率分布全体をスケールします：T = 0.0では常に最も確率の高いトークンを選択（決定論的）；T = 1.0は自然な分布を維持；T = 2.0はランダム性に向けてフラット化します。Top-P（ニュークリアスサンプリング）は累積確率がPに達する最小のトークンセットから選択します。この2つは生成の異なる側面を制御し、同時に高い値に設定すると不規則な出力を増幅します。',
            },
            {
              q: 'JSON出力の強制はAIの応答品質を低下させますか？',
              a: "下がることがあります。代替の解析手法を提供するBoundaryMLは、gpt-4oのBFCL測定で、自由出力の解析が93.63%、OpenAIのStrict function callingが91.37%（差は2.26ポイント、その後は再測定なし）と報告しています。制約付きデコードは、より良い回答につながるトークンでもスキーマに反すれば除外します。推論が重いタスクでは2段階方式を試してください。",
            },
            {
              q: '制約デコードとは何か、どのようにJSON出力を保証しますか？',
              a: "制約付きデコードは各生成ステップで、スキーマに合う出力につながるトークンを判定し、他を除外します。そのため完了した応答はスキーマに合致します（拒否と打ち切りは例外）。OpenAIは`text.format`（Responses API）または`response_format`（Chat Completions）と`strict: true`で提供します。Claudeは応答に`output_config.format`、ツール入力に`strict: true`を使え、併用できます。",
            },
            {
              q: '本番LLMパイプラインにはどの出力形式を使用すべきですか？',
              a: "型付きAPIオブジェクトに対応し、主要プロバイダーがスキーマで制約できるため、JSONが一般的です。イベントストリームやバッチ処理にはJSONL、表形式を前提とするシステムにはCSVを使います。XMLタグはプロンプトの構造化には便利ですが、出力の検証は手間がかかります。",
            },
            {
              q: 'ストップシーケンスとプロンプトのネガティブ制約の違いは何ですか？',
              a: 'ストップシーケンスはAPI/推論レベルで強制されます — モデルは指定された文字列が生成された瞬間に生成を停止します（モデルとエンドポイントが対応している場合）。プロンプト本文のネガティブ制約は拘束力がなく、高いTemperature設定や長いコンテキストドリフトでは違反することがあります。両方を使用してください：ストップシーケンスは構造的な終了保証に、ネガティブ制約はコンテンツのスタイル形成に。',
            },
            {
              q: "構造化出力に依存するプロンプトはどうテストしますか？",
              a: "すべての応答をコードで解析し、スキーマに照らして検証します。空の入力、非常に長い入力、話題外の入力などの境界ケースを含む固定テストセットを用意します。停止理由やステータスで拒否と打ち切りを確認し、値を期待値と比較して、モデル・プロンプト・スキーマを変えるたびに再実行します。",
            },
            {
              q: "LLM出力にJSON Schemaを強制できるツールは？",
              a: "ホスト型API：OpenAI Structured Outputs、Claudeの構造化出力、Geminiの`response_format`。自社ホスト：vLLMの`structured_outputs`、Ollamaの`format`パラメータ、OutlinesやXGrammarなどのライブラリ。Pydantic（Python）やZod（TypeScript）はスキーマ定義と検証に役立ちます。",
            },
            {
              q: "制約付きデコードを使えばGDPRに準拠できますか？",
              a: "いいえ。出力の形式を制御するだけです。個人データを含む場合は、適法性の根拠（第6条）、処理者となる事業者との契約（第28条）、EU域外移転の保護措置が引き続き必要です。自社ホストは選択肢の一つで、自動的な準拠ではありません。法的助言ではありません。",
            },
            {
              q: "構造化出力は中小企業にも適していますか？",
              a: "文書処理、問い合わせの仕分け、ERPへの取り込みなど、ソフトウェアが結果を読む反復作業に向いています。まず1つのスキーマから始め、すべての応答をコードで検証し、顧客・金銭・法務に影響する結果は人が確認してください。",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'ソースと参考資料',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — 公式ガイド：`text.format`、`response_format`、Strictモード、拒否と不完全な出力",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — 複雑なスキーマの評価結果を含む2024年8月の発表",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`、strict tool use、スキーマの制限",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — 削除されたサンプリングパラメータと事前入力",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — 推論モデルの非対応パラメータ",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — Gemini APIのスキーマ出力",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — ローカルモデル向けの`format`パラメータ",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — 自社サーバーでの制約付き出力",
            "[TOON format](https://github.com/toon-format/toon) — 形式の定義と不向きな用途",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — モデルカード",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — BAML開発元によるBFCL比較",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — LLMパイプラインの形式選択",
          ],
        },

      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: '技术',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-zh.webp',
      title: '控制AI输出：JSON Schema合规、受限解码与格式选择',
      intro: "**受Schema约束的输出，能让完整生成且未被拒答的回答符合你的JSON Schema。OpenAI在2024年8月发布Structured Outputs时称，在其复杂Schema评测中，gpt-4o-2024-08-06达到100%，而gpt-4-0613低于40%。拒答、截断和错误取值仍可能发生，因此代码必须检查。**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "阅读约13分钟",

      seoTitle: '控制AI输出格式与Schema合规（2026）',
      metaDescription: "用结构化输出和受限解码控制LLM输出：OpenAI、Claude、Gemini和Ollama的API参数、适用限制，以及上线前代码中仍需完成的各项检查。",

      ogTitle: "控制LLM输出：JSON Schema与受限解码",
      ogDescription: "仅靠提示词无法保证格式。Schema约束适用于完整生成的回答。参数、限制与检查要点。",
      twitterTitle: '控制AI输出：JSON、温度与停止序列（2026）',
      twitterDescription: "结构化输出让完整回答遵循你的Schema。拒答、截断和错误取值仍需检查。",

      educationalLevel: 'Beginner',
      audience: '构建需要结构化输出的生产级LLM流水线的开发者',
      toc: [
        { label: '输出控制的三个级别是什么？', anchor: 'three-levels' },
        { label: "哪个API参数可以强制Schema？", anchor: 'api-parameters' },
        { label: '如何通过Prompt Engineering控制输出格式？', anchor: 'prompt-engineering' },
        { label: '好的结构化输出Prompt是什么样的？', anchor: 'good-prompt' },
        { label: '各模型适用哪些输出格式规则？', anchor: 'model-rules' },
        { label: '哪些采样参数控制输出生成？', anchor: 'sampling-parameters' },
        { label: '推理质量与格式保证之间的权衡是什么？', anchor: 'reasoning-tradeoff' },
        { label: "如何设计好的Schema？", anchor: 'schema-design' },
        { label: '顶级模型在输出控制上的表现如何？', anchor: 'model-comparison' },
        { label: '停止序列与负向约束有何区别？', anchor: 'stop-sequences' },
        { label: '全球与区域性考量', anchor: 'global-regional' },
        { label: '核心要点', anchor: 'key-takeaways' },
        { label: '如何控制AI输出格式（分步指南）', anchor: 'how-to' },
        { label: '常见错误', anchor: 'common-mistakes' },
        { label: '常见问题', anchor: 'faq' },
        { label: '参考资料', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '控制AI输出：JSON Schema合规、受限解码与格式选择',
        description: "用结构化输出和受限解码控制LLM输出：OpenAI、Claude、Gemini和Ollama的API参数、适用限制，以及上线前代码中仍需完成的各项检查。",
        url: 'https://www.promptquorum.com/zh/prompt-engineering/control-the-output',
        inLanguage: 'zh',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'zh'),
        keywords: ['输出控制', '受限解码', 'JSON Schema', '结构化输出', 'Temperature', 'Top-P', '采样参数', 'Prompt工程'],
        about: [
          { '@type': 'Thing', name: '受限解码' },
          { '@type': 'Thing', name: 'JSON Schema合规' },
          { '@type': 'Thing', name: 'LLM输出格式' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Qwen 3' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'zh',
        name: '控制AI输出：核心主题',
        description: '管理AI模型结构化输出的核心概念',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '输出控制的三个级别', description: '基于Prompt、基于Schema和受限解码方法及其权衡' },
          { '@type': 'ListItem', position: 2, name: '通过Prompt控制输出格式', description: '无需受限解码实现JSON合规的模型特定技术' },
          { '@type': 'ListItem', position: 3, name: '采样参数', description: 'Temperature、Top-P、Top-K、max_tokens和惩罚参数详解' },
          { '@type': 'ListItem', position: 4, name: '推理与格式的权衡', description: '理解受限解码的准确率下降及两阶段解决方案' },
          { '@type': 'ListItem', position: 5, name: '停止序列与约束', description: '使用API级约束和负向指令控制输出边界' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: '输出控制的三个级别是什么？',
          snippets: [
            { type: 'in-one-sentence', text: '输出控制分为三个级别——提示词指令、结构化 schema 和 constrained decoding——应根据任务选择级别，而不是一律采用最严格的那一档。' },
            { type: 'in-plain-terms', text: '可以把它想成握方向盘的力度。多数情况下一句普通指令就够了；当格式确实关键时，schema 能让你保持在车道内；而 constrained decoding 相当于把方向盘焊死：安全，但模型再也无法绕开问题。' },
          ],
          content: [
            '输出控制在三个不同级别上运作——基于Prompt、基于Schema和受限解码——每个级别在对推理质量的权衡逐步增加的同时，提供逐步更强的格式保证。',
            "基于提示词的格式化用自然语言指示模型（\"Return JSON with fields: name, email, score\"）。它通常有效，但字段名和类型没有任何强制约束，代码需要做错误处理。函数调用/工具调用以正式方式描述结构；未启用Strict模式时，Schema只是强提示。受限解码会屏蔽违反Schema的token，因此完整的回答符合Schema。拒答或因token上限被截断的回答仍可能失败。",
            "两阶段方法在第一阶段让Claude Opus 5.5（Anthropic）或GPT-6.3 Astra（OpenAI）等模型不受约束地推理，第二阶段把文本交给一次受Schema约束的调用。第二次调用也可以使用Osmosis-Structure-0.6B这类小型结构化模型（开发者称用约50万个示例训练）。",
            '一句话总结：将输出约束级别与任务匹配——仅在格式正确性比推理深度更重要时使用受限解码。',
          ],
          columns: ["级别", "格式保证", "对推理的影响", "最适用场景"],
          rows: [
            { "级别": "提示词指定（\"return JSON\"）", "格式保证": "无保证", "对推理的影响": "无", "最适用场景": "原型开发；简单流水线" },
            { "级别": "非Strict的函数调用", "格式保证": "无保证", "对推理的影响": "通常较小", "最适用场景": "工具选择；智能体循环" },
            { "级别": "受限解码（strict）", "格式保证": "回答完整时符合Schema", "对推理的影响": "可能有，需实测", "最适用场景": "数据提取；大批量处理" },
            { "级别": "两阶段（自由生成→受限调用）", "格式保证": "第二阶段符合Schema", "对推理的影响": "第一阶段不受限", "最适用场景": "复杂推理＋固定格式" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "哪个API参数可以强制Schema？",
          content: [
            "各厂商的参数名称不同。以下选项都接受JSON Schema，但各有限制。",
          ],
          columns: ["API", "参数", "说明"],
          rows: [
            { "API": "OpenAI Responses API", "参数": "`text.format`并设`strict: true`", "说明": "Chat Completions用`response_format`" },
            { "API": "Claude API", "参数": "`output_config.format`", "说明": "工具输入用`strict: true`" },
            { "API": "Gemini Interactions API", "参数": "`response_format`加`schema`", "说明": "`mime_type`设为`application/json`" },
            { "API": "Ollama", "参数": "`format`", "说明": "文档称Ollama Cloud暂不支持" },
            { "API": "vLLM", "参数": "`structured_outputs`", "说明": "`guided_json`已在v0.12.0移除" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: '如何通过Prompt Engineering控制输出格式？',
          content: [
            "在提示词中明确写出Schema是最简单的起点：无需特殊API功能，但没有强制力。写明字段名、类型和允许取值，并要求只返回该对象。",
            "可供测试的起点：Claude Opus 5.5按Anthropic提示词指南建议，用XML标签标明格式；GPT-6.3 Astra在输入附近放编号的格式规则；Gemini 4在开头声明Schema，长提示词结尾再重复一次。请用自己的数据测量每种写法。",
          ],
        },

        badPrompt: {
          content: ['**不良Prompt——非结构化，无格式说明：**'],
          blockquote: 'Analyse this customer review and tell me the sentiment, key issues, and urgency.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "好的结构化输出Prompt是什么样的（Claude）？",
          content: ['**良好Prompt——Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'XML结构化Prompt在`<task>`块内保留自由推理的同时，锚定了输出格式契约。无需受限解码——Claude Opus 5使用此结构在超过93%的生产调用中合规。',
          ],
        },

        goodPromptGPT: {
          title: "好的结构化输出Prompt是什么样的（GPT）？",
          content: ["**优质Prompt — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: '各模型适用哪些输出格式规则？',
          content: ['各主要LLM对输出格式合规有不同的结构偏好：'],
          items: [
            "**Claude Opus 5.5（Anthropic）** — 使用`<output_format>`等XML标签；要保证Schema请用`output_config.format`，不要预填回答（预填会报错）",
            "**GPT-6.3 Astra（OpenAI）** — 编号的格式规则；要保证Schema请在Responses API中使用`text.format`并设`strict: true`",
            "**Gemini 4（Google DeepMind）** — 简短明确的Schema；需要强制时在`response_format`中传入JSON Schema",
            "**通过Ollama运行的本地模型**（如Llama、Qwen、Mistral） — 按Ollama文档建议，在`format`中传入Schema，并在提示词中同时描述",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: '哪些采样参数控制输出生成？',
          content: [
            'Temperature（T）、Top-P、Top-K、max_tokens、frequency_penalty和presence_penalty是六个独立参数，共同决定输出长度、随机性和重复性——必须一致设置，不能相互冲突。',
            'Temperature（T）缩放softmax输出分布：T=0.0时模型始终选择概率最高的词元（确定性）；T=2.0时分布几乎平坦，输出变得不连贯。Top-P（核采样）从累积概率达到P的最小词元集合中采样——Top-P=0.9时模型只考虑覆盖概率质量前90%的词元。Top-K将每步生成限制在K个概率最高的词元；Top-K=1等同于贪婪解码。',
            'softmax with temperature公式：P(token) = exp(logit / T) / sum(exp(logits / T))。T趋近0时，最高logit词元的概率趋近1.0；T趋近无穷时，所有词元概率趋近相等。',
            "并非所有模型都接受这些设置。Anthropic的Claude Opus 5.5迁移指南要求省略`temperature`、`top_p`和`top_k`；微软Azure OpenAI文档将`temperature`、`top_p`和两种惩罚参数列为推理模型不支持。使用下表前请查阅所用模型的API参考。",
          ],
          columns: ['参数', '取值范围', '聚焦/事实型', '创意/多样型'],
          rows: [
            { '参数': 'Temperature (T)', '取值范围': '0.0–2.0', '聚焦/事实型': '0.0–0.3', '创意/多样型': '0.7–1.0' },
            { '参数': 'Top-P', '取值范围': '0.0–1.0', '聚焦/事实型': '0.3–0.5', '创意/多样型': '0.9–1.0' },
            { '参数': 'Top-K', '取值范围': '1–词汇表大小', '聚焦/事实型': '10–20', '创意/多样型': '50–100' },
            { '参数': 'max_tokens', '取值范围': '取决于任务', '聚焦/事实型': '256–512', '创意/多样型': '2,048–8,192' },
            { '参数': 'frequency_penalty', '取值范围': '-2.0到2.0', '聚焦/事实型': '0.3–0.5（减少重复）', '创意/多样型': '0.0–0.2' },
            { '参数': 'presence_penalty', '取值范围': '-2.0到2.0', '聚焦/事实型': '0.0–0.2', '创意/多样型': '0.5–0.8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**关键规则：** 不要同时将Temperature和Top-P设为高值。Temperature首先缩放整个分布；Top-P然后从已缩放的高概率质量中采样。将T=1.5和Top-P=0.95组合使用，产生的输出比单独使用任一参数都更混乱——这两个参数被设计为替代方案，而非叠加使用。',
            '`frequency_penalty`按词元已出现次数比例降低其概率——正值消除重复性措辞；负值主动鼓励重复。`presence_penalty`对任何已出现过的词元施加一次性固定惩罚，无论频率如何——它推动模型引入新词汇和话题而非重复已有内容。',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: '推理质量与输出格式保证之间的权衡是什么？',
          content: [
            "强制JSON可能降低准确率。在用gpt-4o运行的BFCL函数调用基准上，BoundaryML（提供另一种解析方法的BAML开发商）报告自由输出解析为93.63%，OpenAI的Strict函数调用为91.37%。作者称此后未重新测量。",
            "原理：受限解码屏蔽不符合当前Schema位置的token。如果Schema要求整数而正确值是`51.7`，模型只能返回整数：JSON有效，取值错误。写在JSON字符串里的推理还需要转义。若只调用一次，请把推理字段放在答案字段之前。",
            "同时需要推理和固定格式时的常见做法：（1）**第一阶段** — 不加约束发送任务：\"分析此内容并说明你的推理。\"（2）**第二阶段** — 把第一阶段文本交给带Strict Schema的小模型：\"从该分析中提取关键数据，按此JSON Schema返回。\"",
            "这样第一阶段保持自由，Schema只在第二阶段生效。代价是多一次调用，而且这次调用仍可能抄错数值，请用测试集对比结果。",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "如何设计模型能正确填写的Schema？",
          content: [
            "合法的对象也可能取值错误。以下做法可降低风险：",
          ],
          items: [
            "**先理由后结论** — 在标签或分数之前放一个简短的`reasoning`字段",
            "**允许未知** — 允许`null`，避免模型编造取值",
            "**命名清晰、枚举精简** — 只保留代码会处理的选项",
            "**确认支持范围** — 例如Claude不支持递归Schema和`oneOf`",
            "**解析后校验** — 先检查拒答和停止原因，再检查取值范围和业务规则",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: '顶级模型在输出控制上的表现如何？',
          content: [
            '在[PromptQuorum](https://www.promptquorum.com/)中测试——30个输出控制Prompt分发到三个模型：Claude Opus 5使用XML标签格式指令（不启用受限解码）达到93% JSON合规率。GPT-5.6使用编号格式规则达到89%合规率。Gemini 3.1 Pro在开头和结尾均说明Schema的情况下达到91%合规率。启用`strict: true`受限解码后，三个模型的推理更短、更不完整——与BFCL基准上观察到的2.26百分点准确率下降一致。',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: '停止序列与负向约束有何区别？',
          content: [
            '停止序列——在生成时立即终止模型输出的词元——是最确定性的输出控制机制：模型在指定字符串出现的瞬间停止，无论剩余上下文如何。',
            '停止序列作为字符串数组在API调用中传入（OpenAI的`stop`参数，Anthropic的`stop_sequences`）。常见生产用途：',
            "支持情况不一：部分现有模型和接口不接受停止序列，请查阅所调用模型的API参考。",
          ],
          items: [
            '`["###"]` — 在结构化章节标记后终止生成，防止延续到无关内容',
            '`["</output>"]` — 在关闭XML标签后终止，确保只返回标记内容',
            '`["\\n\\n"]` — 将输出限制为单段，用于分类或简短回答任务',
            '`["Human:", "User:"]` — 防止模型幻觉出模拟的对话续写',
          ],
        },

        stopSequencesConclusion: {
          content: [
            'Prompt正文中的负向约束——"不包含解释"、"无Markdown"、"不添加介绍性句子"——能减少不必要的输出模式，但无法像停止序列那样保证合规性。两者结合使用：停止序列用于结构性终止，负向约束用于内容塑造。',
          ],
        },

        formatChoices: {
          title: '生产流水线应使用哪种输出格式？',
          content: [
            "JSON直接对应API对象、数组和类型化数据，因此在生产流水线中很常见。通过受限解码强制JSON可能影响回答质量，所以格式选择属于架构决策。",
            "TOON（Token-Oriented Object Notation）是面向模型输入的JSON数据模型紧凑编码。作者建议用于结构一致的对象列表，不建议用于深层嵌套数据。你可以用TOON编码输入，同时仍要求按Schema输出JSON。",
          ],
          columns: ['输出格式', '使用场景', '备注'],
          rows: [
            { '输出格式': 'JSON', '使用场景': 'API、流水线、文档存储', '备注': '所有主要提供商原生支持结构化输出' },
            { '输出格式': 'JSONL', '使用场景': '事件流、批处理', '备注': '每行一个JSON对象；适合流式传输和日志记录' },
            { '输出格式': 'CSV', '使用场景': '旧系统集成', '备注': '更简单但无嵌套结构；适合表格数据' },
            { '输出格式': 'YAML', '使用场景': '配置文件', '备注': '人类可读；用于CI/CD和基础设施场景' },
            { '输出格式': 'XML', '使用场景': '企业集成', '备注': '冗长；Claude偏好用于Prompt结构而非输出' },
            { '输出格式': 'Markdown', '使用场景': '人类可读报告、文档', '备注': '不适合下游解析；最适合人类阅读' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: '中国与亚太地区的部署考量',
          content: [
            "在欧盟处理个人数据的团队需要GDPR第6条规定的合法依据，并应在选择输出Schema字段时落实数据保护设计（第25条）。第22条针对仅基于自动化处理且产生法律或类似重大影响的决定；如果结构化输出用于评分或资格判定，应特别注意。",
            "若要让推理留在自有服务器，包括Mistral在内的开放权重模型可在vLLM中配合JSON Schema约束（`structured_outputs`字段）运行，也可用Ollama。自托管决定数据在哪里处理，但本身并不等于符合GDPR。",
            "Qwen（阿里巴巴）和DeepSeek发布可本地运行的开放权重模型；中国《生成式人工智能服务管理暂行办法》（2023年）适用于在境内向公众提供的服务。在任何自托管环境（包括日本的Ollama部署）中，Outlines和XGrammar等库都可提供受限解码。本节仅为一般信息，不构成法律意见。",
          ],
        },

        tldr: {
          title: '核心要点',
          isTldr: true,
          items: [
            "OpenAI复杂Schema评测（2024年8月）：gpt-4-0613低于40%，启用Structured Outputs的gpt-4o-2024-08-06为100%",
            "BoundaryML报告：Strict函数调用91.37%，自由输出解析93.63%（gpt-4o，BFCL），请在自己的任务上实测",
            '不要同时将高Temperature和高Top-P结合使用——两者叠加产生的输出比单独使用任一参数都更混乱',
            "`frequency_penalty`和`presence_penalty`（-2.0至2.0）用于减少重复，但部分推理模型不接受这两个参数",
            "停止序列在API层结束生成；提示词中的否定约束只是指令，模型可能忽略",
            "在接受temperature的模型上：事实类任务0.0–0.3，创意任务0.7–1.0；高于1.2可能语无伦次",
            'Claude Opus 5使用XML标签格式Prompt达到93% JSON合规率；GPT-5.6使用编号格式规则达到89%——两者均无需受限解码',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: '常见错误',
          mistakes: [
            {
              mistake: '同时将Temperature和Top-P设为高值',
              problem: '两者叠加——T=1.5 + Top-P=0.95产生的输出比单独使用任一参数都更混乱。',
              fix: '将其中一个作为主要随机性控制，不要同时使用两者。'
            },
            {
              mistake: '对复杂推理任务强制使用JSON',
              problem: "受限解码可能降低准确率，因为模型只能选择符合Schema的token。",
              fix: '改用两阶段方法：先自由推理，再结构化提取。'
            },
            {
              mistake: '写"返回JSON"但不提供精确Schema',
              problem: '模型猜测字段名、类型和嵌套结构——产生无效或格式错误的JSON。',
              fix: '始终提供包含字段类型和枚举值的完整Schema。'
            },
            {
              mistake: '依赖Prompt正文负向约束处理关键格式',
              problem: '"不包含Markdown"可能被模型忽略，尤其在高Temperature下。',
              fix: "模型支持时，请使用API层的停止序列或Schema。"
            },
            {
              mistake: '在不同模型间复制粘贴Temperature设置',
              problem: "同一数值在两个模型上的效果并不相同，部分现有模型还会拒绝该参数。",
              fix: '在你的生产流水线中逐模型测试每个参数设置。'
            },
          ],
        },

        relatedReading: {
          title: '延伸阅读',
          items: [
            '[什么是Prompt Engineering？](/zh/prompt-engineering/what-is-prompt-engineering) — AI结构化指令设计的基础原则',
            '[Temperature和Top-P详解](/zh/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 两个主要随机性参数的深入解析',
            '[用AI编写更好的代码](/zh/prompt-engineering/write-better-code-with-ai) — 将输出控制技术应用于代码生成工作流',
            '工具使用和函数调用 — 通过工具定义和函数Schema实现结构化输出',
            '[词元与词元经济学](/zh/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 理解受限解码和两阶段流水线的词元成本',
            'LLM应用中的错误处理 — 在生产系统中检测和恢复格式错误输出',
            '[可靠结构化数据的提示词](/zh/prompt-engineering/prompts-for-reliable-structured-data)',
            "[结构化输出与JSON Mode](/zh/prompt-engineering/structured-output-and-json-mode) — JSON模式与Schema约束输出的比较",
          ],
        },

        howToStart: {
          id: 'how-to',
          title: '如何控制AI输出格式（分步指南）',
          numberedItems: [
            '**在Prompt中始终明确说明所需输出格式。** 不要说"总结这个"，而要说："以5–7条项目的列表总结，每条1–2句话，使用主动语态，不包含个人观点。"明确说明结构：项目符号、表格、JSON、Markdown还是纯文本。',
            "**当API支持时（OpenAI、Anthropic、Gemini），用JSON Schema强制结构化输出。** 定义字段名、类型、必填项和枚举值。Strict模式下完整回答会遵循Schema，但仍需检查拒答和截断。",
            '**提供所需输出格式的示例。** 向模型展示具体示例："按此格式：{ \\"topic\\": \\"...\\"，\\"key_points\\": [...]，\\"confidence\\": \\"high|medium|low\\" }。"示例比描述更有效。',
            '**使用约束性语言："必须X，不得Y，始终Z。"** 避免软性语言（"尽量"、"争取"）。说："恰好返回3个步骤，不多不少。不使用技术术语。如果建议有局限性，始终包含警告。"',
            '**大规模运行前先在一个示例上测试输出格式规范。** 生成一个输出，检查是否符合规范，必要时调整Prompt。这能防止在处理100条数据后才发现格式问题。',
          ],
        },

        faq: {
          id: 'faq',
          title: '常见问题解答',
          faqs: [
            {
              q: 'LLM中Temperature和Top-P有什么区别？',
              a: 'Temperature（T）缩放下一个词元预测的整个softmax概率分布：T=0.0始终选择概率最高的词元（确定性）；T=1.0保留自然分布；T=2.0将其平坦化趋向随机性。Top-P（核采样）从累积概率达到P的最小词元集合中采样——在Top-P=0.9时只有累积概率前90%的词元有资格被选择。两者控制生成的不同方面，不应同时设为高值，否则会叠加产生更混乱的输出。',
            },
            {
              q: '强制JSON输出会降低AI响应质量吗？',
              a: "可能会。提供另一种解析方法的BoundaryML报告，在gpt-4o的BFCL测试中，自由输出解析准确率为93.63%，OpenAI的Strict函数调用为91.37%，相差2.26个百分点，此后未重测。即使另一个token能给出更好答案，只要违反Schema就会被屏蔽。推理较重的任务可测试两阶段方案。",
            },
            {
              q: '什么是受限解码，它如何保证JSON输出？',
              a: "受限解码在每个生成步骤判断哪些token仍能得到符合Schema的输出，并屏蔽其余token。因此完整回答符合Schema，拒答和截断除外。OpenAI通过`text.format`（Responses API）或`response_format`（Chat Completions）配合`strict: true`提供该功能。Claude用`output_config.format`约束回答，用`strict: true`约束工具输入，两者可组合。",
            },
            {
              q: '生产LLM流水线应使用哪种输出格式？',
              a: "JSON是常见选择，因为它对应类型化API对象，主要厂商也能用Schema约束它。事件流和批处理用JSONL，需要表格的系统用CSV。XML标签适合组织提示词，但作为输出较难校验。",
            },
            {
              q: '停止序列与Prompt中的负向约束有何不同？',
              a: '停止序列在API/推理层面强制执行——模型在生成指定字符串的瞬间停止生成（前提是模型和接口支持）。Prompt正文中的负向约束（"不包含解释"、"无Markdown"）指示模型避免某些输出，但不具约束力——模型在高Temperature设置或长上下文漂移下仍可能违反。两者结合使用：停止序列用于结构性终止保证，负向约束用于内容风格塑造。',
            },
            {
              q: "如何测试依赖结构化输出的提示词？",
              a: "在代码中解析每个回答并按Schema校验。准备固定测试集，覆盖常规与边界情况，例如空输入、超长输入或离题输入。检查停止原因或状态以发现拒答和截断，将字段值与预期答案对比，并在模型、提示词或Schema变化时重新运行。",
            },
            {
              q: "哪些工具可以让LLM输出强制符合JSON Schema？",
              a: "托管API：OpenAI Structured Outputs、Claude结构化输出和Gemini的`response_format`。自托管：vLLM的`structured_outputs`、Ollama的`format`参数，以及Outlines、XGrammar等库。Pydantic（Python）和Zod（TypeScript）可用于定义Schema和校验回答。",
            },
            {
              q: "使用受限解码就能让流水线符合GDPR吗？",
              a: "不能。它只控制输出的形式。只要涉及个人数据，仍需合法依据（第6条）、与作为处理者的服务商签订协议（第28条），并为向欧盟境外传输提供保障措施。自托管是一种选择，不代表自动合规。本内容不构成法律意见。",
            },
            {
              q: "结构化输出适合中小企业吗？",
              a: "适合文档处理、工单分类、ERP数据导入等由软件读取结果的重复性工作。从一个Schema开始，在代码中校验每个回答，涉及客户、资金或法律事项的结果交由人工复核。",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: '参考资料',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — 官方指南：`text.format`、`response_format`、Strict模式、拒答与不完整输出",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — 2024年8月发布公告，含复杂Schema评测结果",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`、strict tool use与Schema限制",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — 已移除的采样参数与预填",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — 推理模型不支持的参数",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — Gemini API的Schema输出",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — 本地模型的`format`参数",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — 自托管服务器上的受限输出",
            "[TOON format](https://github.com/toon-format/toon) — 格式定义与不适用场景",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — 模型卡",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — BAML开发商的BFCL对比",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — LLM流水线的格式选择",
          ],
        },

      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/control-the-output-overview-hero-ko.webp',
      title: 'AI 출력 제어: JSON 스키마 준수, 제약 디코딩 및 형식 선택',
      intro: "**스키마 제약 출력은 거부되지 않고 끝까지 생성된 응답이 JSON Schema를 따르도록 합니다. OpenAI는 2024년 8월 Structured Outputs를 발표하며 복잡한 스키마 평가에서 gpt-4o-2024-08-06이 100%, gpt-4-0613은 40% 미만이었다고 밝혔습니다. 거부, 잘린 응답, 잘못된 값은 여전히 발생할 수 있으므로 코드에서 확인해야 합니다.**",
      dateModified: '2026-12-13',
      publishDate: '2026-03-24',
      readTime: "13분 읽기",

      seoTitle: 'AI 출력 형식 및 스키마 준수 제어 (2026)',
      metaDescription: "Structured Outputs와 제약 디코딩으로 LLM 출력을 제어하는 방법: OpenAI, Claude, Gemini, Ollama의 API 파라미터와 한계, 코드에서 꼭 확인할 사항.",

      ogTitle: "LLM 출력 제어: JSON Schema와 제약 디코딩",
      ogDescription: "프롬프트만으로는 형식이 보장되지 않습니다. 스키마 제약은 완료된 응답에 적용됩니다. 파라미터와 한계를 설명합니다.",
      twitterTitle: 'AI 출력 제어: JSON, 온도 및 중지 시퀀스 (2026)',
      twitterDescription: "Structured Outputs는 완료된 응답이 스키마를 따르게 합니다. 거부, 잘림, 잘못된 값은 계속 확인해야 합니다.",

      educationalLevel: 'Beginner',
      audience: '구조화된 출력이 필요한 프로덕션 LLM 파이프라인을 구축하는 개발자',
      toc: [
        { label: '출력 제어의 세 가지 수준이란?', anchor: 'three-levels' },
        { label: "스키마를 강제하는 API 파라미터는?", anchor: 'api-parameters' },
        { label: '프롬프트 엔지니어링으로 출력 형식을 제어하는 방법은?', anchor: 'prompt-engineering' },
        { label: '우수한 구조화 출력 프롬프트란?', anchor: 'good-prompt' },
        { label: '각 모델에 적용되는 출력 형식 규칙은?', anchor: 'model-rules' },
        { label: '출력 생성을 제어하는 샘플링 파라미터는?', anchor: 'sampling-parameters' },
        { label: '추론과 형식 간의 트레이드오프는?', anchor: 'reasoning-tradeoff' },
        { label: "좋은 스키마는 어떻게 설계합니까?", anchor: 'schema-design' },
        { label: '주요 모델들의 출력 형식 제어 비교', anchor: 'model-comparison' },
        { label: '중지 시퀀스와 부정 제약의 차이점은?', anchor: 'stop-sequences' },
        { label: '글로벌 및 지역별 고려 사항은?', anchor: 'global-regional' },
        { label: '핵심 요점', anchor: 'key-takeaways' },
        { label: 'AI 출력 형식 제어 방법 (단계별)', anchor: 'how-to' },
        { label: '흔한 실수', anchor: 'common-mistakes' },
        { label: 'FAQ', anchor: 'faq' },
        { label: '출처', anchor: 'sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'AI 출력 제어: JSON 스키마 준수, 제약 디코딩 및 형식 선택',
        description: "Structured Outputs와 제약 디코딩으로 LLM 출력을 제어하는 방법: OpenAI, Claude, Gemini, Ollama의 API 파라미터와 한계, 코드에서 꼭 확인할 사항.",
        url: 'https://www.promptquorum.com/ko/prompt-engineering/control-the-output',
        inLanguage: 'ko',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'ko'),
        keywords: ['출력 제어', '제약 디코딩', 'JSON 스키마', '구조화 출력', 'Temperature', 'Top-P', '샘플링 파라미터', '프롬프트 엔지니어링'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4' },
          { '@type': 'SoftwareApplication', name: 'Ollama' },
          { '@type': 'SoftwareApplication', name: 'Mistral AI' },
        ],
        'proficiencyLevel': 'Beginner',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'AI 출력 제어: 핵심 주제',
        description: 'AI 모델의 구조화 출력을 관리하기 위한 핵심 개념',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '출력 제어의 세 가지 수준', description: '프롬프트 기반, 스키마 기반, 제약 디코딩 접근 방식과 각각의 트레이드오프' },
          { '@type': 'ListItem', position: 2, name: '프롬프트를 통한 출력 형식 제어', description: '제약 디코딩 없이 JSON 준수를 달성하기 위한 모델별 기술' },
          { '@type': 'ListItem', position: 3, name: '샘플링 파라미터', description: 'Temperature, Top-P, Top-K, max_tokens 및 패널티 파라미터 설명' },
          { '@type': 'ListItem', position: 4, name: '추론과 형식의 트레이드오프', description: '제약 디코딩에 의한 정확도 저하와 2단계 솔루션 이해' },
          { '@type': 'ListItem', position: 5, name: '중지 시퀀스와 제약', description: 'API 수준 제약과 부정 지시를 사용한 출력 경계 제어' },
        ],
      },
      sections: {

        definition: {
          id: 'three-levels',
          title: '출력 제어의 세 가지 수준이란?',
          snippets: [
            { type: 'in-one-sentence', text: '출력 제어에는 프롬프트 지시, 구조화된 schema, constrained decoding이라는 세 가지 수준이 있으며, 항상 가장 엄격한 방식을 선택하기보다 작업에 맞는 수준을 골라야 합니다.' },
            { type: 'in-plain-terms', text: '핸들을 얼마나 세게 잡을지로 생각하시면 됩니다. 대부분의 경우에는 간단한 지시로 충분합니다. 형식이 정말 중요할 때는 schema가 차선을 지켜 줍니다. constrained decoding은 핸들을 고정해 버리므로 안전하지만, 모델이 문제를 피해 방향을 틀 수 없게 됩니다.' },
          ],
          content: [
            '출력 제어는 프롬프트 기반, 스키마 기반, 제약 디코딩의 세 가지 서로 다른 수준에서 작동합니다. 각 수준은 추론 품질에 대한 트레이드오프가 점진적으로 높아지는 대신 점진적으로 강력한 형식 보장을 제공합니다.',
            "프롬프트 기반 형식 지정은 자연어로 모델에 지시합니다(\"Return JSON with fields: name, email, score\"). 대체로 동작하지만 필드 이름과 타입이 강제되지 않으므로 오류 처리가 필요합니다. Function calling / Tool use는 구조를 형식적으로 정의하지만 Strict 모드가 없으면 스키마는 강한 힌트에 그칩니다. 제약 디코딩은 스키마를 벗어나는 토큰을 차단하므로 완료된 응답은 스키마에 맞습니다. 거부나 토큰 한도로 잘린 응답은 여전히 실패할 수 있습니다.",
            "2단계 방식은 1단계에서 Claude Opus 5.5(Anthropic)나 GPT-6.3 Astra(OpenAI) 같은 모델이 제약 없이 추론하게 하고, 2단계에서 그 텍스트를 스키마 제약이 있는 두 번째 호출에 넘깁니다. 두 번째 호출에는 Osmosis-Structure-0.6B 같은 소형 구조화 모델도 쓸 수 있습니다(개발사에 따르면 약 50만 개 예시로 학습).",
            '한 문장으로 요약하면: 작업에 맞게 출력 제약 수준을 조정하십시오. 형식 정확성이 추론 깊이보다 더 중요한 경우에만 제약 디코딩을 사용하십시오.',
          ],
          columns: ["수준", "형식 보장", "추론 영향", "최적 용도"],
          rows: [
            { "수준": "프롬프트 지정(\"return JSON\")", "형식 보장": "보장 없음", "추론 영향": "없음", "최적 용도": "프로토타입, 단순 파이프라인" },
            { "수준": "Strict 없는 function calling", "형식 보장": "보장 없음", "추론 영향": "대체로 작음", "최적 용도": "도구 선택, 에이전트 루프" },
            { "수준": "제약 디코딩(strict)", "형식 보장": "응답이 완료되면 스키마 준수", "추론 영향": "있을 수 있음(테스트 필요)", "최적 용도": "데이터 추출, 대량 처리" },
            { "수준": "2단계(자유 생성 → 제약 호출)", "형식 보장": "2단계에서 스키마 준수", "추론 영향": "1단계는 제약 없음", "최적 용도": "복잡한 추론 + 고정 형식" },
          ],
          tableFormat: true,
        },

        apiParameters: {
          id: 'api-parameters',
          title: "스키마를 강제하는 API 파라미터는?",
          content: [
            "설정 이름은 제공사마다 다릅니다. 아래 옵션은 모두 JSON Schema를 받지만 각자 제한이 있습니다.",
          ],
          columns: ["API", "파라미터", "비고"],
          rows: [
            { "API": "OpenAI Responses API", "파라미터": "`text.format`과 `strict: true`", "비고": "Chat Completions는 `response_format`" },
            { "API": "Claude API", "파라미터": "`output_config.format`", "비고": "도구 입력은 `strict: true`" },
            { "API": "Gemini Interactions API", "파라미터": "`response_format`과 `schema`", "비고": "`mime_type`은 `application/json`" },
            { "API": "Ollama", "파라미터": "`format`", "비고": "문서상 Ollama Cloud는 미지원" },
            { "API": "vLLM", "파라미터": "`structured_outputs`", "비고": "`guided_json`은 v0.12.0에서 제거" },
          ],
          tableFormat: true,
        },

        promptStructure: {
          id: 'prompt-engineering',
          title: '프롬프트 엔지니어링으로 출력 형식을 제어하는 방법은?',
          content: [
            "프롬프트에 스키마를 명시하는 것이 가장 간단한 출발점입니다. 특별한 API 기능은 필요 없지만 강제력은 없습니다. 필드 이름, 타입, 허용 값을 적고 객체만 반환하도록 요청하십시오.",
            "테스트할 출발점: Claude Opus 5.5는 Anthropic 프롬프트 가이드의 제안대로 XML 태그로 형식을 지정합니다. GPT-6.3 Astra는 입력 가까이에 번호를 붙인 형식 규칙을 둡니다. Gemini 4는 처음에 스키마를 적고 긴 프롬프트는 끝에서 반복합니다. 각 방식을 자체 입력으로 측정하십시오.",
          ],
        },

        badPrompt: {
          content: ['**나쁜 프롬프트 — 구조화되지 않고 형식 지정 없음:**'],
          blockquote: '이 고객 리뷰를 분석하여 감정, 주요 문제점, 긴급도를 알려주세요.',
        },

        goodPrompt: {
          id: 'good-prompt',
          title: "우수한 구조화 출력 프롬프트란 (Claude)?",
          content: ['**좋은 프롬프트 — Claude Opus 5**'],
          blockquote: '<output_format>\nReturn only this JSON object, no prose:\n{\n  "sentiment": "positive" | "neutral" | "negative",\n  "key_issues": ["string"],  // max 3 items\n  "urgency": "low" | "medium" | "high",\n  "confidence": 0.0–1.0\n}\n</output_format>\n\n<task>Analyse the following customer review.</task>\n\n<review>[REVIEW TEXT HERE]</review>',
        },

        promptOutcome: {
          content: [
            'XML 구조화 프롬프트는 출력 형식 계약을 고정하면서 `<task>` 블록 내에서의 자유로운 추론을 보존합니다. 제약 디코딩이 필요하지 않습니다. Claude Opus 5은 이 구조로 93% 이상의 프로덕션 호출에서 준수합니다.',
          ],
        },

        goodPromptGPT: {
          title: "우수한 구조화 출력 프롬프트란 (GPT)?",
          content: ["**좋은 프롬프트 — GPT**"],
          blockquote: 'Analyse the following customer review.\n\nFormat rules:\n1. Return valid JSON only. No markdown fences. No explanation.\n2. Fields: "sentiment" (string: "positive"|"neutral"|"negative"), "key_issues" (array of strings, max 3), "urgency" (string: "low"|"medium"|"high"), "confidence" (float: 0.0–1.0)\n3. If no issues found, return empty array for key_issues.\n\n<REVIEW TEXT HERE>',
        },

        modelRules: {
          id: 'model-rules',
          title: '각 모델에 적용되는 출력 형식 규칙은?',
          content: ['주요 LLM은 각각 출력 형식 준수에 대해 서로 다른 구조적 선호도를 갖고 있습니다:'],
          items: [
            "**Claude Opus 5.5(Anthropic)** — `<output_format>` 같은 XML 태그. 스키마 보장에는 응답 프리필 대신 `output_config.format` 사용(프리필은 오류 반환)",
            "**GPT-6.3 Astra(OpenAI)** — 번호를 붙인 형식 규칙. 스키마 보장에는 Responses API의 `text.format`과 `strict: true`",
            "**Gemini 4(Google DeepMind)** — 짧고 명확한 스키마. 강제하려면 `response_format`에 JSON Schema 전달",
            "**Ollama의 로컬 모델**(예: Llama, Qwen, Mistral) — Ollama 문서의 권장대로 `format`에 스키마를 전달하고 프롬프트에도 설명",
          ],
        },

        parameters: {
          id: 'sampling-parameters',
          title: '출력 생성을 제어하는 샘플링 파라미터는?',
          content: [
            'Temperature(T), Top-P, Top-K, max_tokens, frequency_penalty, presence_penalty는 출력 길이, 무작위성, 반복을 공동으로 결정하는 6개의 독립적인 파라미터이며, 충돌 없이 일관되게 설정해야 합니다.',
            'Temperature(T)는 소프트맥스 출력 분포를 조정합니다. T=0.0이면 모델이 항상 가장 높은 확률의 토큰을 선택(결정론적)하고, T=2.0이면 분포가 거의 평탄해져 출력이 일관성을 잃습니다. Top-P(핵 샘플링)는 누적 확률이 P에 도달하는 최소 토큰 집합에서 선택합니다. Top-P=0.9이면 모델은 확률 질량 상위 90%를 포함하는 토큰만을 고려합니다. Top-K는 각 단계에서 가장 높은 확률의 K개 토큰으로 생성을 제한합니다. Top-K=1은 탐욕적 디코딩과 동일합니다.',
            '온도를 적용한 소프트맥스 공식: P(토큰) = exp(logit / T) / sum(exp(logits / T)). T가 0에 가까워질수록 로짓이 가장 높은 토큰의 확률이 1.0에 가까워집니다. T가 무한대에 가까워질수록 모든 토큰이 동등한 확률에 가까워집니다.',
            "모든 모델이 이 설정을 받는 것은 아닙니다. Anthropic의 Claude Opus 5.5 마이그레이션 가이드는 `temperature`, `top_p`, `top_k`를 생략하라고 안내하며, Microsoft의 Azure OpenAI 문서는 추론 모델에서 `temperature`, `top_p`, 두 가지 페널티를 지원하지 않는다고 표시합니다. 아래 표를 사용하기 전에 모델의 API 레퍼런스를 확인하십시오.",
          ],
          columns: ['파라미터', '범위', '집중 / 사실적', '창의적 / 다양한'],
          rows: [
            { '파라미터': 'Temperature (T)', '범위': '0.0–2.0', '집중 / 사실적': '0.0–0.3', '창의적 / 다양한': '0.7–1.0' },
            { '파라미터': 'Top-P', '범위': '0.0–1.0', '집중 / 사실적': '0.3–0.5', '창의적 / 다양한': '0.9–1.0' },
            { '파라미터': 'Top-K', '범위': '1–어휘 크기', '집중 / 사실적': '10–20', '창의적 / 다양한': '50–100' },
            { '파라미터': 'max_tokens', '범위': '작업 의존적', '집중 / 사실적': '256–512', '창의적 / 다양한': '2,048–8,192' },
            { '파라미터': 'frequency_penalty', '범위': '-2.0~2.0', '집중 / 사실적': '0.3–0.5 (반복 감소)', '창의적 / 다양한': '0.0–0.2' },
            { '파라미터': 'presence_penalty', '범위': '-2.0~2.0', '집중 / 사실적': '0.0–0.2', '창의적 / 다양한': '0.5–0.8' },
          ],
          tableFormat: true,
        },

        parameterWarning: {
          content: [
            '**중요 규칙:** Temperature와 Top-P를 동시에 높은 값으로 설정하지 마십시오. Temperature는 먼저 전체 분포를 조정하고, 그 다음 Top-P가 이미 조정된 상위 확률 질량에서 샘플링합니다. T=1.5와 Top-P=0.95를 조합하면 어느 한 파라미터 단독보다 더 불규칙한 출력이 생성됩니다. 이 두 파라미터는 쌓아서 사용하는 것이 아니라 대안으로 사용하도록 설계되었습니다.',
            '`frequency_penalty`는 이미 출현한 횟수에 비례하여 토큰의 확률을 감소시킵니다. 양수 값은 반복적인 표현을 제거하고, 음수 값은 적극적으로 반복을 장려합니다. `presence_penalty`는 빈도에 관계없이 이미 출현한 모든 토큰에 일회성 고정 패널티를 적용합니다. 이를 통해 모델이 기존 내용을 반복하는 대신 새로운 어휘와 주제를 도입하도록 유도합니다.',
          ],
        },

        reasoningTradeoff: {
          id: 'reasoning-tradeoff',
          title: '추론 품질과 출력 형식 보장 간의 트레이드오프는?',
          content: [
            "JSON을 강제하면 정확도가 떨어질 수 있습니다. gpt-4o로 실행한 BFCL function calling 벤치마크에서 BoundaryML(대안 파싱 방식을 제공하는 BAML 개발사)은 자유 출력 파싱 93.63%, OpenAI의 Strict function calling 91.37%를 보고했습니다. 작성자는 이후 다시 측정하지 않았다고 밝혔습니다.",
            "원리: 제약 디코딩은 현재 스키마 위치에 맞지 않는 토큰을 차단합니다. 스키마가 정수를 요구하는데 올바른 값이 `51.7`이면 모델은 정수만 반환할 수 있습니다. JSON은 유효하지만 값은 틀립니다. JSON 문자열 안의 추론은 이스케이프도 필요합니다. 한 번만 호출한다면 답변 필드 앞에 추론 필드를 두십시오.",
            "추론과 고정 형식이 모두 필요할 때 흔히 쓰는 구성: (1) **1단계** — 제약 없이 보냅니다: \"이 내용을 분석하고 추론 과정을 설명해 주십시오.\" (2) **2단계** — 1단계 텍스트를 Strict 스키마를 쓰는 소형 모델에 넘깁니다: \"이 분석에서 핵심 데이터를 추출해 이 JSON Schema로 반환하십시오.\"",
            "1단계는 자유롭게 두고 스키마는 2단계에만 적용합니다. 호출이 한 번 늘고 그 호출에서 값을 잘못 옮길 수도 있으므로 테스트 세트로 결과를 비교하십시오.",
          ],
        },

        schemaDesign: {
          id: 'schema-design',
          title: "모델이 올바르게 채우는 스키마는 어떻게 설계합니까?",
          content: [
            "유효한 객체에도 잘못된 값이 들어갈 수 있습니다. 다음 방법이 위험을 줄입니다.",
          ],
          items: [
            "**판정 전에 근거** — 라벨이나 점수 앞에 짧은 `reasoning` 필드를 둡니다",
            "**알 수 없음 허용** — `null`을 허용해 값을 지어내지 않게 합니다",
            "**명확한 이름, 짧은 enum** — 코드가 처리하는 선택지만 둡니다",
            "**지원 범위 확인** — 예를 들어 Claude는 재귀 스키마와 `oneOf`를 지원하지 않습니다",
            "**파싱 후 검증** — 거부와 중지 사유를 확인한 뒤 값 범위와 업무 규칙을 검사합니다",
          ],
        },

        promptquorumTest: {
          id: 'model-comparison',
          title: '주요 모델들의 출력 형식 제어 비교',
          content: [
            '[PromptQuorum](https://www.promptquorum.com/)에서 테스트되었습니다. 3개 모델에 30개의 출력 제어 프롬프트를 전송하였습니다. Claude Opus 5은 제약 디코딩 없이 XML 태그 형식 지시를 사용하여 93%의 JSON 준수율을 달성하였습니다. GPT-5.6는 번호가 매겨진 형식 규칙으로 89% 준수율을 달성하였습니다. Gemini 3.1 Pro는 스키마를 시작과 끝 모두에 명시했을 때 91% 준수율을 달성하였습니다. `strict: true` 제약 디코딩이 활성화되었을 때 세 모델 모두 더 짧고 덜 완성된 추론을 생성하였습니다. 이는 BFCL 벤치마크에서 관찰된 2.26포인트 정확도 저하와 일치합니다.',
          ],
        },

        stopSequences: {
          id: 'stop-sequences',
          title: '중지 시퀀스와 부정 제약은 어떻게 다릅니까?',
          content: [
            '중지 시퀀스 — 생성 시 즉시 모델 출력을 종료하는 토큰 — 는 가장 결정론적인 출력 제어 메커니즘입니다. 모델은 지정된 문자열이 나타나는 순간 나머지 컨텍스트에 관계없이 중단합니다.',
            '중지 시퀀스는 API 호출에서 문자열 배열로 전달합니다(OpenAI의 `stop` 파라미터, Anthropic의 `stop_sequences`). 일반적인 프로덕션 사용 사례:',
            "지원 여부는 다릅니다. 일부 최신 모델과 엔드포인트는 중지 시퀀스를 받지 않으므로 사용하는 모델의 API 레퍼런스를 확인하십시오.",
          ],
          items: [
            '`["###"]` — 구조화된 섹션 마커 이후 생성을 종료하여 관련 없는 콘텐츠로의 계속 진행을 방지',
            '`["</output>"]` — 닫는 XML 태그 이후 종료하여 태그가 지정된 콘텐츠만 반환되도록 보장',
            '`["\\n\\n"]` — 분류 또는 단답형 작업의 출력을 단일 단락으로 제한',
            '`["Human:", "User:"]` — 모델이 시뮬레이션 대화 계속을 환각하는 것을 방지',
          ],
        },

        stopSequencesConclusion: {
          content: [
            '프롬프트 본문의 부정 제약 — "설명을 포함하지 마십시오", "마크다운 없음", "소개 문장을 추가하지 마십시오" — 은 원하지 않는 출력 패턴을 줄이지만 중지 시퀀스처럼 준수를 보장할 수 없습니다. 두 가지를 모두 사용하십시오. 중지 시퀀스는 구조적 종료에, 부정 제약은 콘텐츠 스타일 형성에 활용하십시오.',
          ],
        },

        formatChoices: {
          title: '프로덕션 파이프라인에 사용할 출력 형식은?',
          content: [
            "JSON은 API 객체, 배열, 타입이 있는 데이터에 바로 대응하므로 프로덕션에서 흔히 쓰입니다. 제약 디코딩으로 강제하면 답변 품질이 달라질 수 있어 형식 선택은 아키텍처 결정입니다.",
            "TOON(Token-Oriented Object Notation)은 모델 입력용 JSON 데이터 모델의 압축 표현입니다. 작성자는 구조가 균일한 객체 목록에 권장하며 깊게 중첩된 데이터에는 권장하지 않습니다. 입력은 TOON으로 인코딩하고 출력은 스키마 기반 JSON으로 요청할 수 있습니다.",
          ],
          columns: ['출력 형식', '사용 사례', '비고'],
          rows: [
            { '출력 형식': 'JSON', '사용 사례': 'API, 파이프라인, 문서 저장소', '비고': '모든 주요 공급자에서 네이티브 구조화 출력 지원' },
            { '출력 형식': 'JSONL', '사용 사례': '이벤트 스트림, 배치 처리', '비고': '한 줄에 하나의 JSON 객체; 스트리밍과 로깅에 적합' },
            { '출력 형식': 'CSV', '사용 사례': '레거시 시스템 통합', '비고': '단순하지만 중첩 구조 없음; 표 형식 데이터에 적합' },
            { '출력 형식': 'YAML', '사용 사례': '구성 아티팩트', '비고': '사람이 읽을 수 있음; CI/CD 및 인프라 컨텍스트에서 사용' },
            { '출력 형식': 'XML', '사용 사례': '엔터프라이즈 통합', '비고': '장황함; Claude에서 출력이 아닌 프롬프트 구조 형식으로 선호됨' },
            { '출력 형식': 'Markdown', '사용 사례': '사람이 읽는 보고서, 문서', '비고': '다운스트림 파싱에 부적합; 사람이 소비하는 콘텐츠에 최적' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'global-regional',
          title: '출력 제어에 대한 글로벌 및 지역별 고려 사항은?',
          content: [
            "EU에서 개인 데이터를 처리하는 팀은 GDPR 제6조의 적법 근거가 필요하며, 출력 스키마의 필드를 정할 때 설계 단계의 개인정보 보호(제25조)를 적용해야 합니다. 제22조는 법적 효과나 이와 유사한 중대한 영향이 있는, 자동 처리에만 근거한 결정을 다룹니다. 구조화 출력이 점수 산정이나 자격 판단에 쓰이면 해당될 수 있습니다.",
            "추론을 자체 서버에 두려면 Mistral을 포함한 오픈 웨이트 모델을 vLLM의 JSON Schema 제약(`structured_outputs` 필드)이나 Ollama로 실행할 수 있습니다. 자체 호스팅은 데이터 처리 위치를 통제하지만 그 자체로 GDPR 준수가 되는 것은 아닙니다.",
            "Qwen(Alibaba)과 DeepSeek는 로컬에서 실행할 수 있는 오픈 웨이트 모델을 공개합니다. 중국의 생성형 AI 서비스 관리 잠정 조치(2023년)는 현지에서 대중에게 제공하는 서비스에 적용됩니다. 일본의 Ollama 운영을 포함한 자체 호스팅 환경에서는 Outlines, XGrammar 같은 라이브러리로 제약 디코딩을 사용할 수 있습니다. 이 절은 일반 정보이며 법률 자문이 아닙니다.",
          ],
        },

        tldr: {
          title: '핵심 요점',
          isTldr: true,
          items: [
            "OpenAI의 복잡한 스키마 평가(2024년 8월): gpt-4-0613은 40% 미만, Structured Outputs를 쓴 gpt-4o-2024-08-06은 100%",
            "BoundaryML 보고: Strict function calling 91.37%, 자유 출력 파싱 93.63%(gpt-4o, BFCL). 자체 작업으로 확인하십시오",
            'Temperature와 Top-P를 동시에 높은 값으로 설정하지 마십시오. 두 파라미터가 결합되면 어느 한 파라미터 단독보다 더 불규칙한 출력이 생성됩니다.',
            "`frequency_penalty`와 `presence_penalty`(-2.0~2.0)는 반복을 줄이지만 일부 추론 모델은 받지 않습니다",
            "중지 시퀀스는 API 수준에서 생성을 끝냅니다. 프롬프트의 부정 제약은 모델이 놓칠 수 있는 지시일 뿐입니다",
            "temperature를 받는 모델에서는 사실 작업 0.0~0.3, 창작 0.7~1.0이며 1.2를 넘으면 일관성이 깨질 수 있습니다",
            'Claude Opus 5은 XML 태그 형식 프롬프트로 93%의 JSON 준수율을 달성하고, GPT-5.6는 번호가 매겨진 형식 규칙으로 89%를 달성합니다. 두 모델 모두 제약 디코딩 없이 달성한 결과입니다.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: '출력 제어의 흔한 실수',
          mistakes: [
            {
              mistake: 'Temperature와 Top-P를 동시에 높은 값으로 설정하기',
              problem: '두 파라미터가 결합됩니다. T=1.5 + Top-P=0.95는 어느 한 파라미터 단독보다 더 불규칙한 출력을 생성합니다.',
              fix: '주요 무작위성 제어로 하나만 사용하고, 두 가지를 동시에 사용하지 마십시오.',
            },
            {
              mistake: '복잡한 추론 작업에 JSON을 강제하기',
              problem: "제약 디코딩에서는 스키마에 맞는 토큰만 고를 수 있어 정확도가 낮아질 수 있습니다.",
              fix: '대신 2단계 접근 방식을 사용하십시오. 먼저 자유 추론을 수행한 다음 구조화 추출을 진행하십시오.',
            },
            {
              mistake: '정확한 스키마를 제시하지 않고 "return JSON"을 작성하기',
              problem: '모델이 필드 이름, 유형, 중첩 구조를 추측하여 유효하지 않거나 잘못된 형식의 JSON을 생성합니다.',
              fix: '필드 유형과 열거형 값을 포함한 완전한 스키마를 항상 제공하십시오.',
            },
            {
              mistake: '중요한 형식 지정을 위해 프롬프트 본문의 부정 제약에만 의존하기',
              problem: '"마크다운을 포함하지 마십시오"는 모델이 무시할 수 있습니다. 특히 높은 Temperature 설정에서 그러합니다.',
              fix: "모델이 지원하면 API 수준의 중지 시퀀스나 스키마를 사용하십시오.",
            },
            {
              mistake: '모델 간에 Temperature 설정을 복사하기',
              problem: "같은 값도 모델마다 다르게 동작하며, 일부 최신 모델은 이 파라미터를 거부합니다.",
              fix: '프로덕션 파이프라인에서 각 모델별로 파라미터 설정을 테스트하십시오.',
            },
          ],
        },

        relatedReading: {
          title: '관련 자료',
          items: [
            '[프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 구조화된 AI 지시 설계의 기본 원칙',
            '[Temperature와 Top-P 설명](/ko/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 두 가지 주요 무작위성 파라미터에 대한 심층 분석',
            '[AI로 더 나은 코드 작성하기](/ko/prompt-engineering/write-better-code-with-ai) — 코드 생성 워크플로우에서 출력 제어 기술 적용',
            '도구 사용 및 함수 호출 — 도구 정의와 함수 스키마를 통한 구조화 출력',
            '[토큰과 토큰 경제학](/ko/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting) — 제약 디코딩과 2단계 파이프라인의 토큰 비용 이해',
            'LLM 애플리케이션의 오류 처리 — 프로덕션 시스템에서 잘못된 출력 감지 및 복구',
            '[신뢰할 수 있는 구조화 데이터를 위한 프롬프트](/ko/prompt-engineering/prompts-for-reliable-structured-data)',
            "[구조화 출력과 JSON Mode](/ko/prompt-engineering/structured-output-and-json-mode) — JSON mode와 스키마 제약 출력 비교",
          ],
        },

        howToStart: {
          id: 'how-to',
          title: 'AI 출력 형식 제어 방법',
          numberedItems: [
            '**항상 프롬프트에서 원하는 출력 형식을 명시적으로 지정하십시오.** "이것을 요약하십시오" 대신 "5~7개 항목의 글머리 기호 목록으로 요약하십시오. 각 항목은 1~2문장으로 작성하고, 능동태를 사용하며, 의견을 포함하지 마십시오."라고 말하십시오. 글머리 기호, 표, JSON, 마크다운, 일반 텍스트 등 구조를 구체적으로 기술하십시오.',
            "**API가 지원하면(OpenAI, Anthropic, Gemini) JSON Schema로 구조화 출력을 강제하십시오.** 필드 이름, 타입, 필수 필드, enum 값을 정의합니다. Strict 모드에서 완료된 응답은 스키마를 따르지만 거부와 잘림은 확인해야 합니다.",
            '**원하는 출력 형식의 구체적인 예시를 제공하십시오.** 모델에 구체적인 예시를 보여주십시오: "다음 형식으로 작성하십시오: { \\"topic\\": \\"...\\", \\"key_points\\": [...], \\"confidence\\": \\"high|medium|low\\" }." 예시는 설명만으로는 달성할 수 없는 효과를 발휘합니다.',
            '**제약 기반 언어를 사용하십시오: "반드시 X를 해야 합니다, Y를 해서는 안 됩니다, 항상 Z를 하십시오."** 부드러운 표현("하도록 노력하십시오", "목표로 하십시오")을 피하십시오. "정확히 3단계를 반환하십시오. 더도 말고 덜도 말고. 전문 용어를 사용하지 마십시오. 권장 사항에 제한이 있는 경우 항상 경고를 포함하십시오."라고 말하십시오.',
            '**대규모로 실행하기 전에 하나의 예시로 출력 형식 사양을 테스트하십시오.** 하나의 출력을 생성하고, 사양에 맞는지 확인하고, 필요하면 프롬프트를 조정하십시오. 이렇게 하면 100개의 항목을 처리한 후에 형식 문제를 발견하는 것을 방지할 수 있습니다.',
          ],
        },

        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'LLM에서 Temperature와 Top-P의 차이점은 무엇입니까?',
              a: 'Temperature(T)는 다음 토큰 예측의 전체 소프트맥스 확률 분포를 조정합니다. T=0.0이면 항상 가장 높은 확률의 토큰을 선택(결정론적)하고, T=1.0이면 자연 분포를 유지하며, T=2.0이면 무작위성 방향으로 분포를 평탄화합니다. Top-P(핵 샘플링)는 누적 확률이 P에 도달하는 최소 토큰 집합에서 선택합니다. 두 파라미터는 생성의 서로 다른 측면을 제어하므로 동시에 높은 값으로 설정하면 불규칙한 출력이 증폭됩니다.',
            },
            {
              q: 'JSON 출력을 강제하면 AI 응답 품질이 저하됩니까?',
              a: "그럴 수 있습니다. 대안 파싱 방식을 제공하는 BoundaryML은 gpt-4o의 BFCL 측정에서 자유 출력 파싱 93.63%, OpenAI의 Strict function calling 91.37%를 보고했습니다. 2.26포인트 차이이며 이후 재측정은 없습니다. 제약 디코딩은 더 나은 답으로 이어질 토큰이라도 스키마를 벗어나면 차단합니다. 추론 비중이 큰 작업은 2단계 구성을 시험해 보십시오.",
            },
            {
              q: '제약 디코딩이란 무엇이며 어떻게 JSON 출력을 보장합니까?',
              a: "제약 디코딩은 생성 단계마다 스키마에 맞는 출력으로 이어질 수 있는 토큰을 판정하고 나머지를 차단합니다. 따라서 완료된 응답은 스키마에 맞으며, 거부와 잘림은 예외입니다. OpenAI는 `text.format`(Responses API) 또는 `response_format`(Chat Completions)과 `strict: true`로 제공합니다. Claude는 응답에 `output_config.format`, 도구 입력에 `strict: true`를 제공하며 함께 쓸 수 있습니다.",
            },
            {
              q: '프로덕션 LLM 파이프라인에는 어떤 출력 형식을 사용해야 합니까?',
              a: "JSON은 타입이 있는 API 객체에 대응하고 주요 제공사가 스키마로 제약할 수 있어 일반적인 선택입니다. 이벤트 스트림과 배치 처리에는 JSONL, 표를 요구하는 시스템에는 CSV를 사용하십시오. XML 태그는 프롬프트 구조화에 유용하지만 출력으로는 검증이 더 어렵습니다.",
            },
            {
              q: '중지 시퀀스와 프롬프트의 부정 제약은 어떻게 다릅니까?',
              a: '중지 시퀀스는 API/추론 수준에서 강제됩니다. 지정된 문자열이 생성되는 순간 모델은 생성을 중단합니다(모델과 엔드포인트가 지원하는 경우). 프롬프트 본문의 부정 제약("설명을 포함하지 마십시오", "마크다운 없음")은 모델에게 특정 출력을 피하도록 지시하지만 구속력이 없습니다. 두 가지를 모두 사용하십시오. 중지 시퀀스는 구조적 종료 보장에, 부정 제약은 콘텐츠 스타일 형성에 활용하십시오.',
            },
            {
              q: "구조화 출력에 의존하는 프롬프트는 어떻게 테스트합니까?",
              a: "모든 응답을 코드에서 파싱하고 스키마로 검증합니다. 빈 입력, 매우 긴 입력, 주제를 벗어난 입력 등 경계 사례를 포함한 고정 테스트 세트를 유지합니다. 중지 사유나 상태로 거부와 잘림을 확인하고, 필드 값을 기대값과 비교하며, 모델·프롬프트·스키마가 바뀔 때마다 다시 실행합니다.",
            },
            {
              q: "LLM 출력에 JSON Schema를 강제하는 도구는 무엇입니까?",
              a: "호스팅 API: OpenAI Structured Outputs, Claude 구조화 출력, Gemini `response_format`. 자체 호스팅: vLLM `structured_outputs`, Ollama `format` 파라미터, Outlines나 XGrammar 같은 라이브러리. Pydantic(Python)과 Zod(TypeScript)는 스키마 정의와 응답 검증에 유용합니다.",
            },
            {
              q: "제약 디코딩을 쓰면 파이프라인이 GDPR을 준수하게 됩니까?",
              a: "아닙니다. 출력의 형식만 제어합니다. 개인 데이터가 포함되면 적법 근거(제6조), 처리자인 제공사와의 계약(제28조), EU 밖 이전에 대한 보호 조치가 계속 필요합니다. 자체 호스팅은 선택지일 뿐 자동 준수가 아닙니다. 법률 자문이 아닙니다.",
            },
            {
              q: "구조화 출력은 중소기업에도 적합합니까?",
              a: "문서 처리, 문의 분류, ERP 데이터 입력처럼 소프트웨어가 결과를 읽는 반복 업무에 적합합니다. 스키마 하나로 시작해 모든 응답을 코드에서 검증하고, 고객·금전·법률에 영향을 주는 결과는 사람이 검토하십시오.",
            },
          ],
        },

        sources: {
          id: 'sources',
          title: '출처 및 추가 자료',
          items: [
            "[OpenAI. Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) — 공식 가이드: `text.format`, `response_format`, Strict 모드, 거부와 불완전 출력",
            "[OpenAI, 2024. Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/) — 복잡한 스키마 평가 결과가 담긴 2024년 8월 발표",
            "[Anthropic. Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — `output_config.format`, strict tool use, 스키마 제한",
            "[Anthropic. Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — 제거된 샘플링 파라미터와 프리필",
            "[Microsoft Learn. Azure OpenAI reasoning models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) — 추론 모델의 미지원 파라미터",
            "[Google. Gemini structured output](https://aistudio.google.com/docs/structured-output) — Gemini API의 스키마 출력",
            "[Ollama. Structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — 로컬 모델용 `format` 파라미터",
            "[vLLM. Structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html) — 자체 서버의 제약 출력",
            "[TOON format](https://github.com/toon-format/toon) — 형식 정의와 부적합한 경우",
            "[Osmosis-Structure-0.6B](https://huggingface.co/osmosis-ai/Osmosis-Structure-0.6B) — 모델 카드",
            "[BoundaryML, 2025. \"Structured Outputs Create False Confidence\"](https://boundaryml.com/blog/structured-outputs-create-false-confidence) — BAML 개발사의 BFCL 비교",
            "[Hannecke, 2025. \"Beyond JSON: Picking the Right Format for LLM Pipelines\"](https://www.linkedin.com/pulse/beyond-json-picking-right-format-llm-pipelines-michael-hannecke-ftnye) — LLM 파이프라인의 형식 선택",
          ],
        },

      },
    },
  };
