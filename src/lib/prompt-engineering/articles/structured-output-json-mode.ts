// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: structured-output-json-mode
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-en.webp',
    title: 'Structured Output in LLMs: JSON Mode, Examples, and When to Use It',
    intro: 'Structured output means getting a language model to reply in a fixed shape, usually JSON that matches a schema, so software can read it without manual cleanup. OpenAI (Structured Outputs), Anthropic Claude (output_config.format) and Google Gemini (response_format with a schema) can constrain replies to a schema. JSON mode on its own only asks for valid JSON, so schema design and validation in your code still matter.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10 min read',
    seoTitle: 'Structured Output & JSON Mode in LLMs: When to Use, Examples, and Comparison',
    metaDescription: 'Structured output vs JSON mode vs function calling: compare support by API and runtime, see examples, and design schemas for APIs and data pipelines.',
    educationalLevel: 'Intermediate',
    aboutTopics: [
      'Structured output',
      'JSON mode',
      'Function calling',
    ],
    howToName: 'How to Implement Structured Output',
    toc: [
      {
        label: 'What Structured Output Is',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'What JSON Mode Is',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'Why Structured Output and JSON Mode Matter',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'JSON Mode vs Function Calling vs Schema Prompting',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'Example: Free Text vs Structured JSON',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'Best Practices for Structured Output and JSON Mode',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'Structured Output Support by API and Runtime',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'Schema Rules That Break Requests',
        anchor: '#schema-rules',
      },
      {
        label: 'Structured Output in Regulated Environments',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'When to Use JSON Mode vs Alternatives',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: 'When Should You Use Structured Output?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'How to Use Structured Output and JSON Mode',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**Structured output is a method of forcing language models to return data in a predefined format (such as JSON), enabling reliable parsing, automation, and integration into software systems.** It differs from free-form text by enforcing strict field names, data types, and schemas that downstream tools can process without manual cleanup.',
        ],
      },
      exampleBlock: {
        content: [
          'Here is a simple example of structured output in JSON format:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**Key Takeaways — What You Need to Know About Structured Output:**',
        ],
        items: [
          '**Improves reliability**: A schema gives parsers fixed field names and types, which reduces manual cleanup.',
          '**Enables automation**: Extracted fields such as priority, category and urgency can drive conditional logic.',
          '**API-ready**: Validated output can go into databases, CRMs and business systems without reformatting.',
          '**JSON mode is not schema enforcement**: JSON mode targets parseable JSON; schema-constrained output also matches your fields.',
          '**Best for deterministic tasks**: APIs, automation and data pipelines. Use plain text for creative or open-ended work.',
          '**Still validate**: Truncated replies and refusals can break the format, and a valid structure can hold wrong values.',
          '**Test per provider**: Supported schema keywords differ between APIs and local runtimes.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'What Structured Output Is',
        snippets: [
          { type: 'in-one-sentence', text: 'Structured output means requiring the model to follow a fixed schema — a list, a table, or JSON with named fields and types — so downstream tools can parse the result without manual cleanup.' },
          { type: 'in-plain-terms', text: 'Free-form text is fine for a human to read and miserable for a program to use. A schema turns the answer into something a database can accept directly, instead of something you have to unpick with string matching every time.' },
        ],
        content: [
          '**Structured output means asking the model to follow a fixed schema—such as lists, tables, or JSON—so downstream tools can parse results reliably.** Instead of a loose paragraph, you define fields, types, and allowed values.',
          'Structured output can take several forms:',
        ],
        items: [
          'Bullet lists with a fixed number of items.',
          'Markdown tables with specific columns.',
          'Key–value pairs for simple attributes.',
          'Full JSON objects or arrays with predefined keys.',
        ],
      },
      structuredGoal: {
        content: [
          'The goal is always the same: turn a fuzzy description ("some notes about the meeting") into a predictable shape ("title, date, attendees, decisions, risks").',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'What JSON Mode Is',
        content: [
          '**JSON mode is a stricter variant of structured output where the model is told, or configured, to return valid JSON only.** It targets syntax, not your field names or types; for that you need schema-constrained output, often called Structured Outputs.',
          'A typical JSON schema might look like this:',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'You reflect that schema in your prompt, then ask the model to fill it. Some platforms also provide special settings or APIs that enforce JSON-only responses, reducing the chance of extra commentary.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'Why Structured Output and JSON Mode Matter',
        content: [
          '**Structured output and JSON mode matter because they let you turn language models into components in larger systems, not just chat helpers.** When the output is predictable, you can:',
        ],
        items: [
          'Feed results directly into databases, CRMs, or analytics tools.',
          'Trigger automations based on fields like `priority`, `status`, or `confidence`.',
          'Build UIs that display model results in cards, tables, or dashboards without manual formatting.',
        ],
      },
      debuggingBenefit: {
        content: [
          'They also make prompts easier to debug. If the structure is broken, you know the problem is in the prompt or schema, not in some vague "quality" dimension.',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'JSON Mode vs Function Calling vs Schema Prompting',
        content: [
          '**Four methods exist for getting structured output from LLMs, and they guarantee different things:**',
        ],
        items: [
          '**Schema-constrained output**: The API or runtime restricts the reply to your JSON schema. Best for: production extraction and pipelines.',
          '**JSON mode**: The model returns valid JSON, but field names and types are not checked. Best for: simple or loosely typed data.',
          '**Function calling**: The model picks a function and supplies arguments as JSON. Best for: tool use and agent workflows. Needs function schemas.',
          '**Schema prompting**: Instructions plus examples only. Best for: custom formats and models without a schema setting. Nothing enforces it.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'Example: Free Text vs Structured JSON',
        content: [
          '**The difference becomes clear when you compare a free-text prompt with a structured JSON prompt for the same task.** Here we classify and summarize a customer email.',
          '**[Bad Prompt]**',
          '"Read this customer email and summarize what they want."',
          '**[Good Prompt – JSON Mode]**',
          '"You are a customer support assistant. Read the customer email below and extract key information into a JSON object. Requirements: Output valid JSON only, with double-quoted keys and string values. Do not include any explanations or extra text outside the JSON. If a value is missing, use an empty string. JSON schema: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (max 25 words)",\n  "customer_sentiment": "negative | neutral | positive"\n} Customer email: [paste email text here]"',
          'The "good" version defines the schema, valid values, and JSON-only requirement, making the output straightforward to parse and use in other systems.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'Best Practices for Structured Output and JSON Mode',
        content: [
          '**To get reliable structured outputs, you need to be explicit, consistent, and strict in your prompts.** A few practices help a lot:',
        ],
        items: [
          'Show the exact schema you expect, including allowed values for enums.',
          'State clearly that nothing except the JSON (or structure) should be returned.',
          'Use short, unambiguous key names (for example `issue_type`, `urgency`, `summary`).',
          'Add examples of valid outputs when the task is complex or sensitive.',
          'For nested structures, build them up step by step and test with real inputs.',
          'Use [specification-focused frameworks like SPECS](/prompt-engineering/specs-framework) or RTF with format [constraints](/prompt-engineering/constrained-prompting) to encode schemas directly into prompts.',
        ],
      },
      practicesAddendum: {
        content: [
          'If you still see formatting issues, you can add a simple instruction like "If you are unsure, leave the field as an empty string instead of guessing." Structured output works best when combined with [RAG (Retrieval-Augmented Generation)](/prompt-engineering/rag-explained) for fact-checking extracted data. When the extracted data must stay on private infrastructure, the same JSON-mode patterns plug into an on-premise vector store — see [Local RAG for Business Data](/power-local-llm/local-rag-for-private-business-data) for a deployment template.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'Structured Output Support by API and Runtime',
        content: [
          '**Most major APIs and local runtimes accept a JSON schema, but they use different request fields and enforce different parts of it.** The entries come from vendor documentation; PromptQuorum has not benchmarked compliance rates.',
        ],
        columns: [
          'API or runtime',
          'Request field',
          'Watch out for',
        ],
        rows: [
          { 'API or runtime': 'OpenAI API', 'Request field': 'text.format / response_format: json_schema', 'Watch out for': 'All keys required; additionalProperties false' },
          { 'API or runtime': 'Anthropic Claude API', 'Request field': 'output_config.format: json_schema', 'Watch out for': 'No recursive schemas' },
          { 'API or runtime': 'Google Gemini API', 'Request field': 'response_format: mime_type + schema', 'Watch out for': 'Supports a subset of JSON Schema' },
          { 'API or runtime': 'Mistral API', 'Request field': 'JSON mode / custom structured outputs', 'Watch out for': 'For JSON mode, also ask for JSON in the prompt' },
          { 'API or runtime': 'Fireworks AI', 'Request field': 'response_format: json_object, json_schema, grammar', 'Watch out for': 'Cut-off replies can be invalid JSON' },
          { 'API or runtime': 'Perplexity Agent API', 'Request field': 'response_format: json_schema', 'Watch out for': 'First request with a new schema is slower' },
          { 'API or runtime': 'OpenRouter', 'Request field': 'response_format / text.format: json_schema', 'Watch out for': 'Support varies per endpoint' },
          { 'API or runtime': 'Ollama', 'Request field': 'format: "json" / JSON schema', 'Watch out for': 'Ollama Cloud: no structured outputs' },
          { 'API or runtime': 'vLLM', 'Request field': 'response_format / structured_outputs', 'Watch out for': 'Old guided_* fields were removed' },
          { 'API or runtime': 'llama.cpp server', 'Request field': 'json_schema / response_format', 'Watch out for': 'Schema is not added to the prompt' },
          { 'API or runtime': 'LM Studio', 'Request field': 'response_format: json_schema', 'Watch out for': 'Needs the local server running' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'Schema Rules That Break Requests',
        content: [
          '**A schema that one API accepts can be rejected or partly ignored by another, so check these rules before you ship.**',
        ],
        items: [
          '**OpenAI strict mode**: List every property in `required`, set `additionalProperties: false`, and make optional fields nullable. The root must be an object.',
          '**Claude**: Recursive schemas are not supported, and raw requests do not enforce keywords such as `minimum` or `maxLength`.',
          '**Gemini**: Keywords such as `minLength`, `maxLength` and `uniqueItems` are ignored, and very complex schemas return a 400 error.',
          '**Truncation and refusals**: Check the stop or finish reason before parsing; a reply cut off at the token limit can be invalid JSON.',
          '**Values**: A schema fixes the shape, not the truth. A field can be correctly typed and still wrong.',
          '**llama.cpp**: The schema is not added to the prompt, so describe the fields in your instructions too.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'Structured Output in Regulated Environments',
        content: [
          '**Structured output helps in regulated industries because consistent fields are easier to log and review. It does not make a system compliant by itself.** Questions differ by region:',
        ],
        items: [
          '**EU (GDPR, AI Act)**: A schema can flag which fields contain personal data, which helps with records, deletion requests and a data protection impact assessment.',
          '**Japan (METI AI Guidelines, APPI)**: A documented schema helps you describe what data is extracted and why.',
          '**China (CAC rules, Data Security Law)**: Labelled fields can support internal data classification. Check the current rules with a qualified adviser.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        content: [
          '**Avoid these frequent errors when implementing structured output and JSON mode:**',
        ],
        items: [
          '**Ambiguous schemas**: Saying "extract the key points" without defining a schema leads to inconsistent output. Always specify exact field names, types, and constraints.',
          '**Missing examples**: A schema description alone leaves room for interpretation. Show 1–3 examples of valid output, especially without schema enforcement.',
          '**Failing to validate output**: Assuming the model will always return valid JSON leads to parsing errors in production. Always validate and handle parse failures gracefully.',
          '**Not handling edge cases**: Fields that might be missing, ambiguous, or out-of-range must have defined fallback behavior (null, empty string, or default value).',
          '**Testing on easy inputs only**: Real-world data is messy. Test your schema on edge cases: incomplete emails, special characters, mixed languages, very long inputs.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'When to Use JSON Mode vs Alternatives',
        content: [
          '**Use structured output when code depends on the reply.** Choose schema enforcement for strict fields, JSON mode when any valid JSON is enough, and plain text for creative or open-ended work.',
        ],
        items: [
          '**✓ Use a schema or JSON mode**: Automation pipelines, API integration, data extraction, classification and production systems that validate replies.',
          '**✗ Avoid JSON Mode**: Creative writing, open-ended reasoning, brainstorming, essays, code generation (function calling is better), philosophical questions, narrative content.',
          '**Alternative: Use Function Calling** when you need tool integration and agentic workflows (model selects which function to call).',
          '**Alternative: Use Schema Prompting** when you need flexibility, work with open-source models, or don\'t need API-level guarantees.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: 'When Should You Use Structured Output?',
        content: [
          '**Structured output shines in three main scenarios. Use it when you need deterministic, machine-readable results:**',
        ],
        items: [
          '**APIs and Integrations**: Plug LLM output into databases, CRMs and dashboards. A fixed structure reduces parsing errors and manual cleanup. Example: extract customer data from emails and write it to a CRM after validation.',
          '**Automation and Workflows**: Trigger actions from output fields such as priority, urgency or category. A schema makes those fields predictable for conditional logic. Example: route support tickets by urgency level.',
          '**Data Pipelines**: Process bulk data (documents, emails, logs) at scale. Consistent schemas enable batch processing, validation, and error handling. Example: extract metadata from 10,000 research papers into a searchable database.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'How to Use Structured Output and JSON Mode',
        numberedItems: [
          '**Use schema-constrained output where your API or runtime offers it (for example OpenAI, Claude, Gemini, Ollama, vLLM or llama.cpp).** JSON mode alone does not check your fields. Example: extract product info with the keys name, price, description, rating.',
          '**Define your JSON schema explicitly, including field names, data types, and constraints.** Example: { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }.',
          '**Provide an example of the exact JSON structure you want.** Example: { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. Examples are more powerful than schema descriptions.',
          '**For nested structures (objects within arrays), be explicit about hierarchy.** Provide a complete JSON example, including nested arrays. See the example below.',
          '**Validate JSON output before using it in downstream systems.** Parse the returned JSON and check: (1) It\'s valid JSON syntax, (2) All required fields are present, (3) Data types match expectations. Handle parse errors gracefully.',
        ],
      },
      howToStep4Code: {
        content: [
          '**Here is a complete JSON example with nested arrays, showing proper hierarchy:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        content: [
          '**Expand your knowledge with these related prompt engineering topics:**',
        ],
        items: [
          '[Constrained Prompting](/prompt-engineering/constrained-prompting) — enforce specific output formats and token budgets.',
          '[SPECS Framework](/prompt-engineering/specs-framework) — specification-focused prompts for reliable model behavior.',
          '[RAG Explained](/prompt-engineering/rag-explained) — combine structured extraction with real-time data retrieval.',
          '[Chain of Thought](/prompt-engineering/chain-of-thought-prompting) — reason step-by-step before returning structured outputs.',
          '[Prompt Templates](/prompt-engineering/prompt-documentation-templates) — reusable patterns for common structured-output tasks.',
          '[Zero-Shot vs Few-Shot](/prompt-engineering/zero-shot-vs-few-shot) — understand when examples (few-shot) improve JSON compliance.',
          '[Prompts for Reliable Structured Data](/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What is the difference between structured output and JSON mode?', a: 'Structured output is the broader idea of returning data in a fixed format (lists, tables, key-value pairs or JSON). JSON mode asks for valid JSON only. Schema-constrained output goes further and holds the reply to your field names and types.' },
          { q: 'Do all LLMs support JSON mode?', a: 'No, and support differs in kind. OpenAI, Anthropic Claude and Google Gemini offer schema-constrained output on supported models. For other models, check the vendor documentation, or use a local runtime that constrains output, or prompt for the format and validate it.' },
          { q: 'How do I enforce JSON-only responses without native JSON mode?', a: 'Use prompt engineering: (1) Explicitly state "output only valid JSON", (2) Provide a detailed schema and examples, (3) Add a penalty instruction like "Do not include any text outside the JSON". Validate the result, because nothing enforces the format.' },
          { q: 'What happens if the model returns invalid JSON?', a: 'Parse it, and if it fails, check whether the reply was cut off or refused. Then retry with a higher token limit or a clearer prompt, or send the item to manual review.' },
          { q: 'Can I use structured output for complex documents?', a: 'Yes. Break complex tasks into steps: first extract key fields, then validate, then optionally transform into downstream systems. Chunking large documents and processing them separately often improves reliability.' },
          { q: 'How do I handle missing or ambiguous data in structured outputs?', a: 'Define fallback behavior in your schema: use empty strings, null values, or a special marker like "unknown". Add an explicit instruction: "If a value is ambiguous or missing, use null instead of guessing."' },
          { q: 'Is JSON mode affected by regulatory compliance (GDPR, CCPA)?', a: 'JSON mode itself is neutral. Structured output can help you record which data was extracted and logged, but it does not make processing compliant.' },
          { q: 'How do I test JSON mode prompts?', a: 'Test with varied inputs: edge cases, ambiguous data and real examples. Check valid JSON, correct schema, data types and the values themselves. Set your own pass threshold before going to production.' },
          { q: 'Can I reuse structured-output schemas across different models?', a: 'Yes, with caution. Define your schema once and test it across models—you may need prompt adjustments for older or smaller models. Document any model-specific differences and success rates.' },
          { q: 'What is the performance cost of JSON mode?', a: 'The first request with a new schema can be slower. Anthropic caches the compiled grammar for 24 hours from last use, and Perplexity states a typical first-token delay of 10 to 30 seconds. PromptQuorum has not benchmarked this.' },
          { q: 'Is a JSON prompt better than a normal text prompt?', a: 'Not for every task. A schema helps when a program reads the reply: extraction, classification, routing. For explanations, drafting or brainstorming, plain text is usually the better fit. Writing the prompt itself in JSON does not enforce the output format.' },
          { q: 'Which inference providers support structured outputs for open-source models?', a: 'Fireworks AI accepts JSON mode, JSON schema and grammar constraints. OpenRouter supports JSON schema on selected endpoints only. Perplexity\'s Agent API accepts a JSON schema in response_format. For local AI, Ollama, vLLM, llama.cpp and LM Studio accept a schema.' },
          { q: 'How do I stop an LLM from making up values when data is missing?', a: 'Allow null for that field and say in the prompt: return null if the text does not state the value. Then check important values against the source, because a reply that matches the schema can still be invented.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Claude structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Gemini structured output](https://aistudio.google.com/docs/structured-output)',
          '[Mistral structured output](https://docs.mistral.ai/capabilities/structured_output)',
          '[Fireworks structured output](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Perplexity Agent API output control](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[OpenRouter structured outputs](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs)',
          '[vLLM structured outputs](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[llama.cpp grammars](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[LM Studio structured output](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[JSON Schema specification](https://json-schema.org/specification)',
        ],
      },
    },
  },
  de: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-de.webp',
    title: 'Strukturierte Ausgabe in LLMs: JSON-Modus, Beispiele und Verwendung',
    intro: 'Strukturierte Ausgabe bedeutet, dass ein Sprachmodell in einer festen Form antwortet, meist als JSON nach einem Schema, damit Software die Antwort ohne manuelle Nacharbeit lesen kann. OpenAI (Structured Outputs), Anthropic Claude (output_config.format) und Google Gemini (response_format mit Schema) können Antworten an ein Schema binden. Der JSON-Modus allein verlangt nur gültiges JSON, deshalb bleiben Schema-Design und Validierung im Code wichtig.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10 min Lesezeit',
    seoTitle: 'Strukturierte Ausgabe & JSON-Modus in LLMs: Leitfaden 2026',
    metaDescription: 'Wann strukturierte Ausgabe, JSON-Modus oder Function Calling sinnvoll ist: Unterstützung nach API und Laufzeit, Beispiele und Schema-Design für Pipelines.',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: 'Was strukturierte Ausgabe ist',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'Was der JSON-Modus ist',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'Warum strukturierte Ausgabe und JSON-Modus wichtig sind',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'JSON-Modus vs. Function Calling vs. Schema-Prompting',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'Beispiel: Freitext vs. Strukturiertes JSON',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'Best Practices für strukturierte Ausgabe und JSON-Modus',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'Strukturierte Ausgabe nach API und Laufzeit',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'Schema-Regeln, an denen Anfragen scheitern',
        anchor: '#schema-rules',
      },
      {
        label: 'Strukturierte Ausgabe in regulierten Umgebungen',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Wann JSON-Modus vs. Alternativen verwenden',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: 'Wann sollte strukturierte Ausgabe verwendet werden?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'Wie strukturierte Ausgabe und JSON-Modus verwendet werden',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'Weiterführende Literatur',
        anchor: '#related-reading',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: '#faq',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**Strukturierte Ausgabe ist eine Methode, Sprachmodelle dazu zu zwingen, Daten in einem vordefinierten Format (wie JSON) zurückzugeben, was zuverlässiges Parsing, Automatisierung und Integration in Softwaresysteme ermöglicht.** Sie unterscheidet sich von Freitext durch die Erzwingung strenger Feldnamen, Datentypen und Schemas, die nachgelagerte Tools ohne manuelle Nachbearbeitung verarbeiten können.',
        ],
      },
      exampleBlock: {
        content: [
          'Hier ist ein einfaches Beispiel für strukturierte Ausgabe im JSON-Format:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**Strukturierte Ausgabe und JSON-Modus in 7 Kernpunkten:**',
        ],
        items: [
          '**Mehr Zuverlässigkeit**: Ein Schema liefert Parsern feste Feldnamen und Typen und spart manuelle Nacharbeit.',
          '**Automatisierung**: Extrahierte Felder wie Priorität, Kategorie und Dringlichkeit können Abläufe steuern.',
          '**API-tauglich**: Validierte Ausgaben lassen sich ohne Umformatieren in Datenbanken, CRMs und Fachsysteme übernehmen.',
          '**JSON-Modus erzwingt kein Schema**: Er zielt auf parsebares JSON; schemagebundene Ausgabe hält auch Ihre Felder ein.',
          '**Für deterministische Aufgaben**: APIs, Automatisierung und Datenpipelines. Für Kreatives genügt Freitext.',
          '**Trotzdem validieren**: Abgeschnittene Antworten und Ablehnungen können das Format brechen, und gültige Struktur kann falsche Werte enthalten.',
          '**Je Anbieter testen**: Die unterstützten Schema-Schlüsselwörter unterscheiden sich zwischen APIs und lokalen Laufzeiten.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'Was strukturierte Ausgabe ist',
        snippets: [
          { type: 'in-one-sentence', text: 'Strukturierte Ausgabe bedeutet, das Modell auf ein festes Schema zu verpflichten — eine Liste, eine Tabelle oder JSON mit benannten Feldern und Typen —, damit nachgelagerte Werkzeuge das Ergebnis ohne manuelle Nacharbeit verarbeiten können.' },
          { type: 'in-plain-terms', text: 'Fließtext ist für Menschen angenehm und für Programme mühsam. Ein Schema macht aus der Antwort etwas, das eine Datenbank direkt annimmt, statt etwas, das Sie jedes Mal mit Zeichenkettensuche auseinandernehmen müssen.' },
        ],
        content: [
          '**Strukturierte Ausgabe bedeutet, das Modell aufzufordern, einem festen Schema zu folgen — wie Listen, Tabellen oder JSON — damit nachgelagerte Tools Ergebnisse zuverlässig parsen können.** Statt eines losen Absatzes werden Felder, Typen und erlaubte Werte definiert.',
          'Strukturierte Ausgabe kann verschiedene Formen annehmen:',
        ],
        items: [
          'Aufzählungen mit einer festen Anzahl von Elementen.',
          'Markdown-Tabellen mit bestimmten Spalten.',
          'Schlüssel-Wert-Paare für einfache Attribute.',
          'Vollständige JSON-Objekte oder Arrays mit vordefinierten Schlüsseln.',
        ],
      },
      structuredGoal: {
        content: [
          'Das Ziel ist immer dasselbe: eine vage Beschreibung ("einige Notizen zum Meeting") in eine vorhersehbare Form zu überführen ("Titel, Datum, Teilnehmer, Entscheidungen, Risiken").',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'Was der JSON-Modus ist',
        content: [
          '**Der JSON-Modus ist eine strengere Variante der strukturierten Ausgabe: Das Modell soll nur gültiges JSON liefern.** Er zielt auf die Syntax, nicht auf Ihre Feldnamen oder Typen; dafür braucht es schemagebundene Ausgabe, oft Structured Outputs genannt.',
          'Ein typisches JSON-Schema könnte so aussehen:',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'Dieses Schema wird im Prompt widergespiegelt, dann das Modell aufgefordert, es auszufüllen. Manche Plattformen bieten auch spezielle Einstellungen oder APIs, die JSON-only-Antworten erzwingen und so die Chance auf zusätzliche Kommentare reduzieren.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'Warum strukturierte Ausgabe und JSON-Modus wichtig sind',
        content: [
          '**Strukturierte Ausgabe und JSON-Modus sind wichtig, weil sie es ermöglichen, Sprachmodelle in größere Systeme einzubetten — nicht nur als Chat-Helfer.** Wenn die Ausgabe vorhersehbar ist, kann man:',
        ],
        items: [
          'Ergebnisse direkt in Datenbanken, CRMs oder Analytics-Tools einspeisen.',
          'Automationen basierend auf Feldern wie `priority`, `status` oder `confidence` auslösen.',
          'UIs erstellen, die Modellergebnisse in Karten, Tabellen oder Dashboards ohne manuelle Formatierung anzeigen.',
        ],
      },
      debuggingBenefit: {
        content: [
          'Sie erleichtern auch das Debugging von Prompts. Wenn die Struktur fehlerhaft ist, weiß man, dass das Problem im Prompt oder Schema liegt, nicht in einer vagen "Qualitätsdimension".',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'JSON-Modus vs. Function Calling vs. Schema-Prompting',
        content: [
          '**Es gibt vier Methoden für strukturierte Ausgabe, und sie garantieren Unterschiedliches:**',
        ],
        items: [
          '**Schemagebundene Ausgabe**: API oder Laufzeit beschränkt die Antwort auf Ihr JSON-Schema. Geeignet für: Extraktion und Pipelines im Produktivbetrieb.',
          '**JSON-Modus**: Das Modell liefert gültiges JSON, Feldnamen und Typen werden aber nicht geprüft. Geeignet für: einfache Daten.',
          '**Function Calling**: Das Modell wählt eine Funktion und liefert Argumente als JSON. Geeignet für: Werkzeugnutzung und Agenten. Braucht Funktionsschemata.',
          '**Schema-Prompting**: Nur Anweisungen und Beispiele. Geeignet für: eigene Formate und Modelle ohne Schema-Einstellung. Nichts erzwingt das Format.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'Beispiel: Freitext vs. Strukturiertes JSON',
        content: [
          '**Der Unterschied wird deutlich, wenn man einen Freitext-Prompt mit einem strukturierten JSON-Prompt für dieselbe Aufgabe vergleicht.** Hier klassifizieren und fassen wir eine Kunden-E-Mail zusammen.',
          '**[Schlechter Prompt]**',
          '"Lies diese Kunden-E-Mail und fasse zusammen, was sie wollen."',
          '**[Guter Prompt – JSON-Modus]**',
          '"Du bist ein Kundensupport-Assistent. Lies die folgende Kunden-E-Mail und extrahiere wichtige Informationen in ein JSON-Objekt. Anforderungen: Gib nur valides JSON mit doppelt angeführten Schlüsseln und String-Werten zurück. Füge keine Erklärungen außerhalb des JSON hinzu. Bei fehlendem Wert leeren String verwenden. JSON-Schema: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (max. 25 Wörter)",\n  "customer_sentiment": "negative | neutral | positive"\n} Kunden-E-Mail: [E-Mail-Text hier einfügen]"',
          'Die "gute" Version definiert Schema, valide Werte und JSON-only-Anforderung, was das Parsen und die Verwendung in anderen Systemen einfach macht.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'Best Practices für strukturierte Ausgabe und JSON-Modus',
        content: [
          '**Für zuverlässige strukturierte Ausgaben müssen Prompts explizit, konsistent und strikt sein.** Ein paar Praktiken helfen dabei sehr:',
        ],
        items: [
          'Das genaue erwartete Schema angeben, einschließlich erlaubter Werte für Enums.',
          'Klar angeben, dass nichts außer JSON (oder der Struktur) zurückgegeben werden soll.',
          'Kurze, eindeutige Schlüsselnamen verwenden (z. B. `issue_type`, `urgency`, `summary`).',
          'Beispiele für valide Ausgaben hinzufügen, wenn die Aufgabe komplex oder sensibel ist.',
          'Bei verschachtelten Strukturen diese schrittweise aufbauen und mit echten Eingaben testen.',
          'Spezifikationsorientierte Frameworks wie SPECS oder RTF mit Format-[Einschränkungen](/de/prompt-engineering/constrained-prompting) verwenden, um Schemas direkt in Prompts zu kodieren.',
        ],
      },
      practicesAddendum: {
        content: [
          'Wenn weiterhin Formatierungsprobleme auftreten, kann die einfache Anweisung "Im Zweifel das Feld als leeren String belassen statt zu raten" hinzugefügt werden. Strukturierte Ausgabe funktioniert am besten in Kombination mit [RAG (Retrieval-Augmented Generation)](/de/prompt-engineering/rag-explained) zur Faktenprüfung extrahierter Daten. Müssen diese extrahierten Daten Ihre Infrastruktur nicht verlassen, funktionieren dieselben JSON-Mode-Muster auch gegen einen On-Premise-Vektor-Store — siehe [Lokales RAG für Geschäftsdaten](/de/power-local-llm/local-rag-for-private-business-data) für eine Beispielarchitektur.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'Strukturierte Ausgabe nach API und Laufzeit',
        content: [
          '**Die meisten großen APIs und lokalen Laufzeiten nehmen ein JSON-Schema an, nutzen aber unterschiedliche Felder und setzen unterschiedliche Teile durch.** Die Angaben stammen aus den Herstellerdokumentationen; PromptQuorum hat keine Trefferquoten gemessen.',
        ],
        columns: [
          'API oder Laufzeit',
          'Feld in der Anfrage',
          'Worauf achten',
        ],
        rows: [
          { 'API oder Laufzeit': 'OpenAI API', 'Feld in der Anfrage': 'text.format / response_format: json_schema', 'Worauf achten': 'Alle Schlüssel required; additionalProperties false' },
          { 'API oder Laufzeit': 'Anthropic Claude API', 'Feld in der Anfrage': 'output_config.format: json_schema', 'Worauf achten': 'Keine rekursiven Schemas' },
          { 'API oder Laufzeit': 'Google Gemini API', 'Feld in der Anfrage': 'response_format: mime_type + schema', 'Worauf achten': 'Unterstützt einen Teil von JSON Schema' },
          { 'API oder Laufzeit': 'Mistral API', 'Feld in der Anfrage': 'JSON mode / custom structured outputs', 'Worauf achten': 'Im JSON-Modus JSON auch im Prompt verlangen' },
          { 'API oder Laufzeit': 'Fireworks AI', 'Feld in der Anfrage': 'response_format: json_object, json_schema, grammar', 'Worauf achten': 'Abgeschnittene Antworten können ungültig sein' },
          { 'API oder Laufzeit': 'Perplexity Agent API', 'Feld in der Anfrage': 'response_format: json_schema', 'Worauf achten': 'Erste Anfrage mit neuem Schema ist langsamer' },
          { 'API oder Laufzeit': 'OpenRouter', 'Feld in der Anfrage': 'response_format / text.format: json_schema', 'Worauf achten': 'Unterstützung je Endpunkt verschieden' },
          { 'API oder Laufzeit': 'Ollama', 'Feld in der Anfrage': 'format: "json" / JSON schema', 'Worauf achten': 'Ollama Cloud: keine strukturierte Ausgabe' },
          { 'API oder Laufzeit': 'vLLM', 'Feld in der Anfrage': 'response_format / structured_outputs', 'Worauf achten': 'Alte guided_*-Felder wurden entfernt' },
          { 'API oder Laufzeit': 'llama.cpp server', 'Feld in der Anfrage': 'json_schema / response_format', 'Worauf achten': 'Schema wird nicht in den Prompt eingefügt' },
          { 'API oder Laufzeit': 'LM Studio', 'Feld in der Anfrage': 'response_format: json_schema', 'Worauf achten': 'Lokaler Server muss laufen' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'Schema-Regeln, an denen Anfragen scheitern',
        content: [
          '**Ein Schema, das eine API akzeptiert, kann eine andere ablehnen oder teilweise ignorieren. Prüfen Sie diese Regeln vor dem Livegang.**',
        ],
        items: [
          '**OpenAI Strict Mode**: Alle Eigenschaften in `required` aufführen, `additionalProperties: false` setzen und optionale Felder als nullable definieren. Die Wurzel muss ein Objekt sein.',
          '**Claude**: Rekursive Schemas werden nicht unterstützt; reine API-Anfragen setzen Schlüsselwörter wie `minimum` oder `maxLength` nicht durch.',
          '**Gemini**: Schlüsselwörter wie `minLength`, `maxLength` und `uniqueItems` werden ignoriert; sehr komplexe Schemas ergeben einen 400-Fehler.',
          '**Abbruch und Ablehnung**: Vor dem Parsen den Stop- bzw. Finish-Grund prüfen; am Token-Limit abgeschnittenes JSON kann ungültig sein.',
          '**Werte**: Ein Schema legt die Form fest, nicht die Wahrheit. Ein Feld kann den richtigen Typ haben und trotzdem falsch sein.',
          '**llama.cpp**: Das Schema wird nicht in den Prompt eingefügt; beschreiben Sie die Felder auch in der Anweisung.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'Strukturierte Ausgabe in regulierten Umgebungen',
        content: [
          '**Strukturierte Ausgabe hilft in regulierten Branchen, weil einheitliche Felder leichter zu protokollieren und zu prüfen sind. Allein macht sie ein System nicht rechtskonform.** Die Fragen unterscheiden sich je Region:',
        ],
        items: [
          '**EU (DSGVO, KI-Verordnung)**: Ein Schema kann Felder mit personenbezogenen Daten kennzeichnen; das hilft bei Verzeichnissen, Löschanfragen und einer Datenschutz-Folgenabschätzung.',
          '**Japan (METI-KI-Leitlinien, APPI)**: Ein dokumentiertes Schema hilft zu beschreiben, welche Daten wozu extrahiert werden.',
          '**China (CAC-Regeln, Datensicherheitsgesetz)**: Gekennzeichnete Felder können die interne Datenklassifizierung stützen. Aktuelle Regeln mit fachkundiger Beratung prüfen.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        content: [
          '**Diese häufigen Fehler bei der Implementierung von strukturierter Ausgabe und JSON-Modus vermeiden:**',
        ],
        items: [
          '**Unklare Schemas**: "Extrahiere die Kernpunkte" ohne Schema-Definition führt zu inkonsistenter Ausgabe. Immer exakte Feldnamen, Typen und Einschränkungen angeben.',
          '**Fehlende Beispiele**: Eine Schema-Beschreibung allein lässt Spielraum. Zeigen Sie 1–3 gültige Beispielausgaben, besonders ohne Schema-Durchsetzung.',
          '**Keine Ausgabe-Validierung**: Annahme, das Modell gibt immer valides JSON zurück, führt zu Parsing-Fehlern in der Produktion. Immer validieren und Parse-Fehler graceful behandeln.',
          '**Grenzfälle nicht behandeln**: Felder, die fehlen, mehrdeutig oder außerhalb des Bereichs sein könnten, müssen definiertes Fallback-Verhalten haben (null, leerer String oder Standardwert).',
          '**Nur mit einfachen Eingaben testen**: Reale Daten sind unstrukturiert. Schema mit Grenzfällen testen: unvollständige E-Mails, Sonderzeichen, gemischte Sprachen, sehr lange Eingaben.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'Wann JSON-Modus vs. Alternativen verwenden',
        content: [
          '**Nutzen Sie strukturierte Ausgabe, wenn Code von der Antwort abhängt.** Schema-Durchsetzung für strikte Felder, JSON-Modus, wenn beliebiges gültiges JSON genügt, und Freitext für Kreatives.',
        ],
        items: [
          '**✓ Schema oder JSON-Modus verwenden**: Automatisierungs-Pipelines, API-Integration, Datenextraktion, Klassifizierung und Produktionssysteme, die Antworten validieren.',
          '**✗ JSON-Modus vermeiden**: Kreatives Schreiben, offenes Denken, Brainstorming, Essays, Code-Generierung (Function Calling ist besser), philosophische Fragen, narrative Inhalte.',
          '**Alternative: Function Calling** verwenden, wenn Tool-Integration und agentische Workflows benötigt werden.',
          '**Alternative: Schema-Prompting** verwenden, wenn Flexibilität gefragt, mit Open-Source-Modellen gearbeitet wird oder keine API-Garantien benötigt werden.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: 'Wann sollte strukturierte Ausgabe verwendet werden?',
        content: [
          '**Strukturierte Ausgabe glänzt in drei Hauptszenarien. Verwenden, wenn deterministische, maschinenlesbare Ergebnisse benötigt werden:**',
        ],
        items: [
          '**APIs und Integrationen**: LLM-Ausgaben in Datenbanken, CRMs und Dashboards einspeisen. Eine feste Struktur verringert Parsing-Fehler und manuelle Nacharbeit.',
          '**Automatisierung und Workflows**: Aktionen anhand von Feldern wie Priorität, Dringlichkeit oder Kategorie auslösen. Ein Schema macht diese Felder für bedingte Logik vorhersehbar.',
          '**Daten-Pipelines**: Massendaten (Dokumente, E-Mails, Logs) im großen Maßstab verarbeiten. Konsistente Schemas ermöglichen Stapelverarbeitung, Validierung und Fehlerbehandlung.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'Wie strukturierte Ausgabe und JSON-Modus verwendet werden',
        numberedItems: [
          '**Nutzen Sie schemagebundene Ausgabe, wo Ihre API oder Laufzeit sie anbietet (etwa OpenAI, Claude, Gemini, Ollama, vLLM oder llama.cpp).** Der JSON-Modus allein prüft Ihre Felder nicht. Beispiel: Produktdaten mit den Schlüsseln name, price, description, rating extrahieren.',
          '**Das JSON-Schema explizit definieren, einschließlich Feldnamen, Datentypen und Einschränkungen.** Beispiel: { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }.',
          '**Ein Beispiel der genauen gewünschten JSON-Struktur bereitstellen.** Beispiel: { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. Beispiele sind effektiver als Schema-Beschreibungen.',
          '**Bei verschachtelten Strukturen (Objekte innerhalb von Arrays) die Hierarchie explizit angeben.** Ein vollständiges JSON-Beispiel mit verschachtelten Arrays bereitstellen. Siehe Beispiel unten.',
          '**JSON-Ausgabe vor der Verwendung in nachgelagerten Systemen validieren.** Das zurückgegebene JSON parsen und prüfen: (1) Valide JSON-Syntax, (2) Alle Pflichtfelder vorhanden, (3) Datentypen stimmen mit Erwartungen überein. Parse-Fehler graceful behandeln.',
        ],
      },
      howToStep4Code: {
        content: [
          '**Hier ist ein vollständiges JSON-Beispiel mit verschachtelten Arrays, das die korrekte Hierarchie zeigt:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        content: [
          '**Erweitere dein Wissen mit diesen verwandten Prompt-Engineering-Themen:**',
        ],
        items: [
          '[Constrained Prompting](/de/prompt-engineering/constrained-prompting) — spezifische Ausgabeformate und Token-Budgets erzwingen.',
          '[SPECS Framework](/de/prompt-engineering/specs-framework) — spezifikationsorientierte Prompts für zuverlässiges Modellverhalten.',
          '[RAG Explained](/de/prompt-engineering/rag-explained) — strukturierte Extraktion mit Echtzeit-Datenabruf kombinieren.',
          '[Chain of Thought](/de/prompt-engineering/chain-of-thought-prompting) — Schritt für Schritt denken, bevor strukturierte Ausgaben zurückgegeben werden.',
          '[Prompt Templates](/de/prompt-engineering/prompt-documentation-templates) — wiederverwendbare Muster für häufige Aufgaben mit strukturierter Ausgabe.',
          '[Zero-Shot vs Few-Shot](/de/prompt-engineering/zero-shot-vs-few-shot) — verstehen, wann Beispiele (Few-Shot) die JSON-Compliance verbessern.',
          '[Prompts für zuverlässige strukturierte Daten](/de/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Was ist der Unterschied zwischen strukturierter Ausgabe und JSON-Modus?', a: 'Strukturierte Ausgabe ist der Oberbegriff für Daten in festem Format (Listen, Tabellen, Schlüssel-Wert-Paare oder JSON). Der JSON-Modus verlangt nur gültiges JSON. Schemagebundene Ausgabe geht weiter und bindet die Antwort an Ihre Feldnamen und Typen.' },
          { q: 'Unterstützen alle LLMs den JSON-Modus?', a: 'Nein, und die Art der Unterstützung unterscheidet sich. OpenAI, Anthropic Claude und Google Gemini bieten schemagebundene Ausgabe für unterstützte Modelle. Bei anderen Modellen prüfen Sie die Dokumentation, nutzen eine lokale Laufzeit mit Ausgabebeschränkung oder prompten das Format und validieren es.' },
          { q: 'Wie erzwinge ich JSON-only-Antworten ohne nativen JSON-Modus?', a: 'Prompt Engineering nutzen: (1) "Ausgabe nur valides JSON" explizit angeben, (2) detailliertes Schema und Beispiele bereitstellen, (3) Anweisung "Keinen Text außerhalb des JSON einfügen" hinzufügen. Validieren Sie das Ergebnis, denn nichts erzwingt das Format.' },
          { q: 'Was passiert, wenn das Modell ungültiges JSON zurückgibt?', a: 'Parsen, und bei Fehlern prüfen, ob die Antwort abgeschnitten oder abgelehnt wurde. Dann mit höherem Token-Limit oder klarerem Prompt wiederholen oder den Fall manuell prüfen.' },
          { q: 'Kann ich strukturierte Ausgabe für komplexe Dokumente verwenden?', a: 'Ja. Komplexe Aufgaben in Schritte aufteilen: zuerst Schlüsselfelder extrahieren, dann validieren, dann optional in nachgelagerte Systeme transformieren. Große Dokumente in Chunks aufzuteilen verbessert oft die Zuverlässigkeit.' },
          { q: 'Wie gehe ich mit fehlenden oder mehrdeutigen Daten in strukturierten Ausgaben um?', a: 'Fallback-Verhalten im Schema definieren: leere Strings, Null-Werte oder einen speziellen Marker wie "unbekannt" verwenden. Explizite Anweisung hinzufügen: "Wenn ein Wert mehrdeutig oder fehlend ist, null statt raten verwenden."' },
          { q: 'Ist der JSON-Modus von Compliance-Anforderungen (DSGVO, CCPA) betroffen?', a: 'Der JSON-Modus selbst ist neutral. Strukturierte Ausgabe kann dokumentieren helfen, welche Daten extrahiert und protokolliert wurden, macht die Verarbeitung aber nicht rechtskonform.' },
          { q: 'Wie teste ich JSON-Modus-Prompts?', a: 'Testen Sie mit unterschiedlichen Eingaben: Grenzfälle, mehrdeutige Daten und echte Beispiele. Prüfen Sie gültiges JSON, Schema, Datentypen und die Werte selbst. Legen Sie vor dem Produktivbetrieb eine eigene Mindestquote fest.' },
          { q: 'Kann ich strukturierte Ausgabe-Schemas für verschiedene Modelle wiederverwenden?', a: 'Ja, mit Vorsicht. Schema einmal definieren und über Modelle testen — bei älteren oder kleineren Modellen können Prompt-Anpassungen nötig sein. Modellspezifische Unterschiede und Erfolgsraten dokumentieren.' },
          { q: 'Welche Performanzkosten hat der JSON-Modus?', a: 'Die erste Anfrage mit einem neuen Schema kann langsamer sein. Anthropic speichert die kompilierte Grammatik 24 Stunden ab der letzten Nutzung, und Perplexity nennt typischerweise 10 bis 30 Sekunden bis zum ersten Token. PromptQuorum hat das nicht gemessen.' },
          { q: 'Ist ein JSON-Prompt besser als ein normaler Textprompt?', a: 'Nicht für jede Aufgabe. Ein Schema hilft, wenn ein Programm die Antwort liest: Extraktion, Klassifizierung, Weiterleitung. Für Erklärungen, Entwürfe oder Brainstorming passt Freitext meist besser. Den Prompt selbst als JSON zu schreiben, erzwingt kein Ausgabeformat.' },
          { q: 'Welche Inferenz-Anbieter bieten strukturierte Ausgabe für Open-Source-Modelle?', a: 'Fireworks AI akzeptiert JSON-Modus, JSON-Schema und Grammatiken. OpenRouter unterstützt JSON-Schema nur bei ausgewählten Endpunkten. Die Agent API von Perplexity nimmt ein JSON-Schema in response_format an. Für lokale KI akzeptieren Ollama, vLLM, llama.cpp und LM Studio ein Schema.' },
          { q: 'Wie verhindere ich, dass ein LLM fehlende Werte erfindet?', a: 'Erlauben Sie null für das Feld und schreiben Sie in den Prompt: Gib null zurück, wenn der Text den Wert nicht nennt. Prüfen Sie wichtige Werte gegen die Quelle, denn auch eine schemakonforme Antwort kann erfunden sein.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Strukturierte Ausgabe in Claude](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Strukturierte Ausgabe in Gemini](https://aistudio.google.com/docs/structured-output)',
          '[Strukturierte Ausgabe bei Mistral](https://docs.mistral.ai/capabilities/structured_output)',
          '[Strukturierte Ausgabe bei Fireworks](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Perplexity Agent API: Ausgabesteuerung](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[Structured Outputs bei OpenRouter](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Structured Outputs in Ollama](https://docs.ollama.com/capabilities/structured-outputs)',
          '[Structured Outputs in vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[Grammatiken in llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[Structured Output in LM Studio](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[JSON-Schema-Spezifikation](https://json-schema.org/specification)',
        ],
      },
    },
  },
  es: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-es.webp',
    title: 'Salida estructurada en LLMs: modo JSON, ejemplos y cuándo usarlo',
    intro: 'La salida estructurada consiste en que un modelo de lenguaje responda con una forma fija, normalmente JSON que cumple un esquema, para que el software la lea sin limpieza manual. OpenAI (Structured Outputs), Anthropic Claude (output_config.format) y Google Gemini (response_format con esquema) pueden ajustar la respuesta a un esquema. El modo JSON por sí solo solo pide JSON válido, así que el diseño del esquema y la validación en tu código siguen siendo importantes.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10 min de lectura',
    seoTitle: 'Salida estructurada y modo JSON en LLMs: guía completa',
    metaDescription: 'Cuándo usar salida estructurada, modo JSON o llamada a funciones: compara el soporte por API y entorno, ve ejemplos y diseña esquemas para APIs.',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: 'Qué es la salida estructurada',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'Qué es el modo JSON',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'Por qué importan la salida estructurada y el modo JSON',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'Modo JSON vs llamada a funciones vs prompting con esquema',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'Ejemplo: texto libre vs JSON estructurado',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'Mejores prácticas para la salida estructurada y el modo JSON',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'Soporte de salida estructurada por API y entorno',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'Reglas de esquema que rompen peticiones',
        anchor: '#schema-rules',
      },
      {
        label: 'Salida estructurada en entornos regulados',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Cuándo usar modo JSON vs alternativas',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: '¿Cuándo deberías usar salida estructurada?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'Cómo usar la salida estructurada y el modo JSON',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**La salida estructurada es un método para forzar a los modelos de lenguaje a devolver datos en un formato predefinido (como JSON), lo que permite un análisis fiable, automatización e integración en sistemas de software.** Se diferencia del texto libre al imponer nombres de campos estrictos, tipos de datos y esquemas que las herramientas posteriores pueden procesar sin limpieza manual.',
        ],
      },
      exampleBlock: {
        content: [
          'Aquí hay un ejemplo sencillo de salida estructurada en formato JSON:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**Puntos clave — Lo que necesitas saber sobre la salida estructurada:**',
        ],
        items: [
          '**Mejora la fiabilidad**: un esquema da a los analizadores nombres y tipos de campo fijos y reduce la limpieza manual.',
          '**Permite automatizar**: campos como prioridad, categoría o urgencia pueden activar lógica condicional.',
          '**Lista para APIs**: la salida validada entra en bases de datos, CRMs y sistemas de negocio sin reformatear.',
          '**El modo JSON no impone un esquema**: busca JSON analizable; la salida restringida por esquema también respeta tus campos.',
          '**Ideal para tareas deterministas**: APIs, automatización y pipelines. Para trabajo creativo usa texto libre.',
          '**Valida siempre**: las respuestas cortadas o las negativas pueden romper el formato, y una estructura válida puede tener valores erróneos.',
          '**Prueba cada proveedor**: las palabras clave de esquema admitidas cambian entre APIs y entornos locales.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'Qué es la salida estructurada',
        snippets: [
          { type: 'in-one-sentence', text: 'La salida estructurada consiste en exigir al modelo que siga un esquema fijo — una lista, una tabla o JSON con campos y tipos definidos — para que las herramientas posteriores puedan procesar el resultado sin limpieza manual.' },
          { type: 'in-plain-terms', text: 'El texto libre se lee bien y se programa fatal. Un esquema convierte la respuesta en algo que una base de datos acepta directamente, en lugar de algo que tienes que desmontar con búsquedas de texto cada vez.' },
        ],
        content: [
          '**La salida estructurada significa pedirle al modelo que siga un esquema fijo —como listas, tablas o JSON— para que las herramientas posteriores puedan analizar los resultados de forma fiable.** En lugar de un párrafo libre, defines campos, tipos y valores permitidos.',
          'La salida estructurada puede tomar varias formas:',
        ],
        items: [
          'Listas con viñetas con un número fijo de elementos.',
          'Tablas Markdown con columnas específicas.',
          'Pares clave-valor para atributos simples.',
          'Objetos o arrays JSON completos con claves predefinidas.',
        ],
      },
      structuredGoal: {
        content: [
          'El objetivo es siempre el mismo: convertir una descripción vaga ("algunas notas sobre la reunión") en una forma predecible ("título, fecha, asistentes, decisiones, riesgos").',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'Qué es el modo JSON',
        content: [
          '**El modo JSON es una variante más estricta de la salida estructurada: se pide al modelo que devuelva solo JSON válido.** Se centra en la sintaxis, no en tus nombres ni tipos de campo; para eso necesitas salida restringida por esquema, a menudo llamada Structured Outputs.',
          'Un esquema JSON típico podría verse así:',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'Reflejas ese esquema en tu prompt y luego pides al modelo que lo complete. Algunas plataformas también ofrecen configuraciones especiales o APIs que imponen respuestas solo JSON, reduciendo la probabilidad de comentarios extra.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'Por qué importan la salida estructurada y el modo JSON',
        content: [
          '**La salida estructurada y el modo JSON importan porque te permiten convertir los modelos de lenguaje en componentes de sistemas más grandes, no solo asistentes de chat.** Cuando la salida es predecible, puedes:',
        ],
        items: [
          'Alimentar resultados directamente a bases de datos, CRMs o herramientas de análisis.',
          'Activar automatizaciones basadas en campos como `priority`, `status` o `confidence`.',
          'Crear interfaces que muestren los resultados del modelo en tarjetas, tablas o dashboards sin formateo manual.',
        ],
      },
      debuggingBenefit: {
        content: [
          'También facilitan la depuración de prompts. Si la estructura falla, sabes que el problema está en el prompt o el esquema, no en alguna dimensión vaga de "calidad".',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'Modo JSON vs llamada a funciones vs prompting con esquema',
        content: [
          '**Hay cuatro métodos para obtener salida estructurada de un LLM y cada uno garantiza cosas distintas:**',
        ],
        items: [
          '**Salida restringida por esquema**: la API o el entorno limita la respuesta a tu JSON Schema. Ideal para: extracción y pipelines en producción.',
          '**Modo JSON**: el modelo devuelve JSON válido, pero no se comprueban nombres ni tipos de campo. Ideal para: datos sencillos.',
          '**Llamada a funciones**: el modelo elige una función y entrega los argumentos en JSON. Ideal para: herramientas y agentes. Requiere esquemas de función.',
          '**Prompting con esquema**: solo instrucciones y ejemplos. Ideal para: formatos propios y modelos sin ajuste de esquema. Nada lo impone.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'Ejemplo: texto libre vs JSON estructurado',
        content: [
          '**La diferencia se hace evidente al comparar un prompt de texto libre con uno de JSON estructurado para la misma tarea.** Aquí clasificamos y resumimos un email de cliente.',
          '**[Prompt malo]**',
          '"Lee este email de cliente y resume qué quieren."',
          '**[Prompt bueno – modo JSON]**',
          '"Eres un asistente de soporte al cliente. Lee el email del cliente a continuación y extrae la información clave en un objeto JSON. Requisitos: devuelve solo JSON válido, con claves entre comillas dobles y valores de cadena. No incluyas ninguna explicación ni texto extra fuera del JSON. Si falta un valor, usa una cadena vacía. Esquema JSON: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (máx. 25 palabras)",\n  "customer_sentiment": "negative | neutral | positive"\n} Email del cliente: [pega el texto del email aquí]"',
          'La versión "buena" define el esquema, los valores válidos y el requisito de solo JSON, haciendo que la salida sea fácil de analizar y usar en otros sistemas.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'Mejores prácticas para la salida estructurada y el modo JSON',
        content: [
          '**Para obtener salidas estructuradas fiables, debes ser explícito, consistente y estricto en tus prompts.** Algunas prácticas ayudan mucho:',
        ],
        items: [
          'Muestra el esquema exacto que esperas, incluyendo los valores permitidos para enumeraciones.',
          'Indica claramente que no debe devolverse nada excepto el JSON (o la estructura).',
          'Usa nombres de claves cortos y sin ambigüedad (por ejemplo, `issue_type`, `urgency`, `summary`).',
          'Añade ejemplos de salidas válidas cuando la tarea sea compleja o sensible.',
          'Para estructuras anidadas, constrúyelas paso a paso y prueba con entradas reales.',
          'Usa frameworks centrados en especificaciones como SPECS o RTF con restricciones de formato para codificar esquemas directamente en los prompts.',
        ],
      },
      practicesAddendum: {
        content: [
          'Si sigues viendo problemas de formato, puedes añadir una instrucción simple como "Si no estás seguro, deja el campo como cadena vacía en lugar de adivinar." La salida estructurada funciona mejor cuando se combina con RAG (Retrieval-Augmented Generation) para verificar datos extraídos. Cuando los datos extraídos deben mantenerse en infraestructura privada, los mismos patrones de modo JSON se conectan a un almacén vectorial local.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'Soporte de salida estructurada por API y entorno',
        content: [
          '**Las principales APIs y entornos locales admiten un JSON Schema, pero usan campos distintos e imponen partes distintas.** Los datos proceden de la documentación de cada proveedor; PromptQuorum no ha medido tasas de cumplimiento.',
        ],
        columns: [
          'API o entorno',
          'Campo de la petición',
          'Ten en cuenta',
        ],
        rows: [
          { 'API o entorno': 'OpenAI API', 'Campo de la petición': 'text.format / response_format: json_schema', 'Ten en cuenta': 'Todas las claves required; additionalProperties false' },
          { 'API o entorno': 'Anthropic Claude API', 'Campo de la petición': 'output_config.format: json_schema', 'Ten en cuenta': 'Sin esquemas recursivos' },
          { 'API o entorno': 'Google Gemini API', 'Campo de la petición': 'response_format: mime_type + schema', 'Ten en cuenta': 'Admite un subconjunto de JSON Schema' },
          { 'API o entorno': 'Mistral API', 'Campo de la petición': 'JSON mode / custom structured outputs', 'Ten en cuenta': 'En modo JSON, pide también JSON en el prompt' },
          { 'API o entorno': 'Fireworks AI', 'Campo de la petición': 'response_format: json_object, json_schema, grammar', 'Ten en cuenta': 'Respuestas cortadas pueden ser JSON inválido' },
          { 'API o entorno': 'Perplexity Agent API', 'Campo de la petición': 'response_format: json_schema', 'Ten en cuenta': 'La primera petición con un esquema nuevo tarda más' },
          { 'API o entorno': 'OpenRouter', 'Campo de la petición': 'response_format / text.format: json_schema', 'Ten en cuenta': 'El soporte varía según el endpoint' },
          { 'API o entorno': 'Ollama', 'Campo de la petición': 'format: "json" / JSON schema', 'Ten en cuenta': 'Ollama Cloud: sin salida estructurada' },
          { 'API o entorno': 'vLLM', 'Campo de la petición': 'response_format / structured_outputs', 'Ten en cuenta': 'Se eliminaron los campos guided_*' },
          { 'API o entorno': 'llama.cpp server', 'Campo de la petición': 'json_schema / response_format', 'Ten en cuenta': 'El esquema no se añade al prompt' },
          { 'API o entorno': 'LM Studio', 'Campo de la petición': 'response_format: json_schema', 'Ten en cuenta': 'Requiere el servidor local activo' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'Reglas de esquema que rompen peticiones',
        content: [
          '**Un esquema que una API acepta puede ser rechazado o ignorado en parte por otra. Revisa estas reglas antes de publicar.**',
        ],
        items: [
          '**Modo estricto de OpenAI**: incluye todas las propiedades en `required`, usa `additionalProperties: false` y haz anulables los campos opcionales. La raíz debe ser un objeto.',
          '**Claude**: no admite esquemas recursivos, y las peticiones directas no imponen palabras clave como `minimum` o `maxLength`.',
          '**Gemini**: se ignoran palabras clave como `minLength`, `maxLength` y `uniqueItems`; los esquemas muy complejos devuelven un error 400.',
          '**Cortes y negativas**: revisa el motivo de parada antes de analizar; un JSON cortado por el límite de tokens puede ser inválido.',
          '**Valores**: un esquema fija la forma, no la verdad. Un campo puede tener el tipo correcto y estar mal.',
          '**llama.cpp**: el esquema no se añade al prompt, así que describe también los campos en las instrucciones.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'Salida estructurada en entornos regulados',
        content: [
          '**La salida estructurada ayuda en sectores regulados porque los campos uniformes son más fáciles de registrar y revisar. Por sí sola no hace que un sistema cumpla la ley.** Las cuestiones cambian según la región:',
        ],
        items: [
          '**UE (RGPD, Reglamento de IA)**: un esquema puede marcar qué campos contienen datos personales, lo que ayuda con registros, solicitudes de supresión y evaluaciones de impacto.',
          '**Japón (Directrices de IA del METI, APPI)**: un esquema documentado ayuda a describir qué datos se extraen y para qué.',
          '**China (normas de la CAC, Ley de Seguridad de Datos)**: los campos etiquetados pueden apoyar la clasificación interna. Consulta las normas vigentes con un especialista.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        content: [
          '**Evita estos errores frecuentes al implementar salida estructurada y modo JSON:**',
        ],
        items: [
          '**Esquemas ambiguos**: decir "extrae los puntos clave" sin definir un esquema lleva a salidas inconsistentes. Siempre especifica nombres de campos, tipos y restricciones exactos.',
          '**Falta de ejemplos**: describir el esquema sin ejemplos deja margen de interpretación. Muestra de 1 a 3 salidas válidas, sobre todo sin imposición de esquema.',
          '**No validar la salida**: asumir que el modelo siempre devolverá JSON válido lleva a errores de análisis en producción. Siempre valida y maneja los fallos de análisis con gracia.',
          '**No manejar casos límite**: los campos que podrían faltar, ser ambiguos o estar fuera de rango deben tener un comportamiento de respaldo definido (null, cadena vacía o valor por defecto).',
          '**Probar solo con entradas fáciles**: los datos del mundo real son desordenados. Prueba tu esquema con casos límite: emails incompletos, caracteres especiales, idiomas mezclados, entradas muy largas.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'Cuándo usar modo JSON vs alternativas',
        content: [
          '**Usa salida estructurada cuando el código dependa de la respuesta.** Imposición de esquema para campos estrictos, modo JSON cuando baste cualquier JSON válido y texto libre para lo creativo.',
        ],
        items: [
          '**✓ Usa un esquema o el modo JSON**: pipelines de automatización, integración de APIs, extracción de datos, clasificación y sistemas en producción que validan las respuestas.',
          '**✗ Evita el modo JSON**: escritura creativa, razonamiento abierto, lluvia de ideas, ensayos, generación de código (la llamada a funciones es mejor), preguntas filosóficas, contenido narrativo.',
          '**Alternativa: usa llamada a funciones** cuando necesites integración de herramientas y flujos de trabajo agénticos (el modelo selecciona qué función llamar).',
          '**Alternativa: usa prompting con esquema** cuando necesites flexibilidad, trabajes con modelos de código abierto o no necesites garantías a nivel de API.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: '¿Cuándo deberías usar salida estructurada?',
        content: [
          '**La salida estructurada brilla en tres escenarios principales. Úsala cuando necesitas resultados deterministas y legibles por máquinas:**',
        ],
        items: [
          '**APIs e integraciones**: conecta la salida del LLM a bases de datos, CRMs y paneles. Una estructura fija reduce los errores de análisis y la limpieza manual.',
          '**Automatización y flujos de trabajo**: activa acciones según campos como prioridad, urgencia o categoría. Un esquema hace predecibles esos campos para la lógica condicional.',
          '**Pipelines de datos**: procesa datos en volumen (documentos, emails, registros) a escala. Los esquemas consistentes permiten el procesamiento por lotes, la validación y el manejo de errores. Ejemplo: extrae metadatos de 10.000 artículos de investigación en una base de datos con búsqueda.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'Cómo usar la salida estructurada y el modo JSON',
        numberedItems: [
          '**Usa salida restringida por esquema donde tu API o entorno la ofrezca (por ejemplo OpenAI, Claude, Gemini, Ollama, vLLM o llama.cpp).** El modo JSON por sí solo no comprueba tus campos. Ejemplo: extraer datos de producto con las claves name, price, description, rating.',
          '**Define tu esquema JSON de forma explícita, incluyendo nombres de campos, tipos de datos y restricciones.** Ejemplo: { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array de strings }.',
          '**Proporciona un ejemplo de la estructura JSON exacta que quieres.** Ejemplo: { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. Los ejemplos son más potentes que las descripciones de esquemas.',
          '**Para estructuras anidadas (objetos dentro de arrays), sé explícito sobre la jerarquía.** Proporciona un ejemplo JSON completo, incluyendo arrays anidados.',
          '**Valida la salida JSON antes de usarla en sistemas posteriores.** Analiza el JSON devuelto y comprueba: (1) es sintaxis JSON válida, (2) todos los campos requeridos están presentes, (3) los tipos de datos coinciden con lo esperado. Maneja los errores de análisis con gracia.',
        ],
      },
      howToStep4Code: {
        content: [
          '**Aquí hay un ejemplo JSON completo con arrays anidados, mostrando la jerarquía correcta:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        content: [
          '**Amplía tu conocimiento con estos temas relacionados de prompt engineering:**',
        ],
        items: [
          '[Prompting con restricciones](/es/prompt-engineering/constrained-prompting) — impone formatos de salida específicos y presupuestos de tokens.',
          '[Framework SPECS](/es/prompt-engineering/specs-framework) — prompts centrados en especificaciones para un comportamiento fiable del modelo.',
          '[RAG explicado](/es/prompt-engineering/rag-explained) — combina extracción estructurada con recuperación de datos en tiempo real.',
          '[Chain of Thought](/es/prompt-engineering/chain-of-thought-prompting) — razona paso a paso antes de devolver salidas estructuradas.',
          '[Plantillas de prompts](/es/prompt-engineering/prompt-documentation-templates) — patrones reutilizables para tareas comunes de salida estructurada.',
          '[Zero-Shot vs Few-Shot](/es/prompt-engineering/zero-shot-vs-few-shot) — cuándo los ejemplos (few-shot) mejoran el cumplimiento JSON.',
          '[Prompts para Datos Estructurados Confiables](/es/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Cuál es la diferencia entre salida estructurada y modo JSON?', a: 'La salida estructurada es la idea general de devolver datos en un formato fijo (listas, tablas, pares clave-valor o JSON). El modo JSON pide solo JSON válido. La salida restringida por esquema va más allá y ajusta la respuesta a tus nombres y tipos de campo.' },
          { q: '¿Todos los LLMs admiten el modo JSON?', a: 'No, y el tipo de soporte varía. OpenAI, Anthropic Claude y Google Gemini ofrecen salida restringida por esquema en los modelos compatibles. Para otros modelos, consulta la documentación, usa un entorno local que restrinja la salida o pide el formato en el prompt y valídalo.' },
          { q: '¿Cómo fuerzo respuestas solo JSON sin modo JSON nativo?', a: 'Usa prompt engineering: (1) declara explícitamente "devuelve solo JSON válido", (2) proporciona un esquema detallado y ejemplos, (3) añade una instrucción como "No incluyas ningún texto fuera del JSON". Valida el resultado, porque nada impone el formato.' },
          { q: '¿Qué pasa si el modelo devuelve JSON inválido?', a: 'Analízalo y, si falla, comprueba si la respuesta se cortó o fue rechazada. Reintenta con un límite de tokens mayor o un prompt más claro, o envía el caso a revisión manual.' },
          { q: '¿Puedo usar salida estructurada para documentos complejos?', a: 'Sí. Divide las tareas complejas en pasos: primero extrae los campos clave, luego valida, luego opcionalmente transforma en sistemas posteriores. Dividir documentos grandes y procesarlos por separado suele mejorar la fiabilidad.' },
          { q: '¿Cómo manejo datos faltantes o ambiguos en salidas estructuradas?', a: 'Define el comportamiento de respaldo en tu esquema: usa cadenas vacías, valores null o un marcador especial como "desconocido". Añade la instrucción: "Si un valor es ambiguo o falta, usa null en lugar de adivinar."' },
          { q: '¿El modo JSON está afectado por la conformidad regulatoria (RGPD, CCPA)?', a: 'El modo JSON en sí es neutro. La salida estructurada puede ayudar a registrar qué datos se extrajeron y guardaron, pero no hace que el tratamiento cumpla la ley.' },
          { q: '¿Cómo pruebo los prompts en modo JSON?', a: 'Prueba con entradas variadas: casos límite, datos ambiguos y ejemplos reales. Comprueba JSON válido, esquema, tipos y los propios valores. Fija tu propio umbral antes de pasar a producción.' },
          { q: '¿Puedo reutilizar esquemas de salida estructurada en diferentes modelos?', a: 'Sí, con precaución. Define tu esquema una vez y pruébalo en diferentes modelos; puede que necesites ajustar los prompts para modelos más antiguos o pequeños. Documenta cualquier diferencia específica del modelo y las tasas de éxito.' },
          { q: '¿Cuál es el costo de rendimiento del modo JSON?', a: 'La primera petición con un esquema nuevo puede tardar más. Anthropic guarda la gramática compilada 24 horas desde el último uso y Perplexity indica un retraso típico de 10 a 30 segundos hasta el primer token. PromptQuorum no lo ha medido.' },
          { q: '¿Un prompt en JSON es mejor que un prompt de texto normal?', a: 'No para todo. Un esquema ayuda cuando un programa lee la respuesta: extracción, clasificación, enrutamiento. Para explicar, redactar o generar ideas suele ir mejor el texto normal. Escribir el prompt en JSON no impone el formato de salida.' },
          { q: '¿Qué proveedores de inferencia admiten salida estructurada con modelos de código abierto?', a: 'Fireworks AI admite modo JSON, JSON Schema y gramáticas. OpenRouter admite JSON Schema solo en algunos endpoints. La Agent API de Perplexity acepta un JSON Schema en response_format. Para IA local, Ollama, vLLM, llama.cpp y LM Studio aceptan un esquema.' },
          { q: '¿Cómo evito que un LLM invente valores cuando faltan datos?', a: 'Permite null en ese campo y escribe en el prompt: devuelve null si el texto no indica el valor. Comprueba los valores importantes con la fuente, porque una respuesta que cumple el esquema puede ser inventada.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Structured Outputs de OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Salida estructurada en Claude](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Salida estructurada en Gemini](https://aistudio.google.com/docs/structured-output)',
          '[Salida estructurada en Mistral](https://docs.mistral.ai/capabilities/structured_output)',
          '[Salida estructurada en Fireworks](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Control de salida de la Agent API de Perplexity](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[Structured Outputs en OpenRouter](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Salida estructurada en Ollama](https://docs.ollama.com/capabilities/structured-outputs)',
          '[Salida estructurada en vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[Gramáticas en llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[Salida estructurada en LM Studio](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[Especificación JSON Schema](https://json-schema.org/specification)',
        ],
      },
    },
  },
  ar: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-ar.webp',
    title: 'المخرجات المهيكلة في النماذج اللغوية الكبيرة: وضع ⁨JSON⁩ وأمثلة ومتى تستخدمه',
    intro: 'المخرجات المهيكلة تعني أن يجيب النموذج اللغوي بشكل ثابت، غالبًا JSON يطابق مخططًا، حتى تقرأه البرامج دون تنظيف يدوي. يمكن لكل من OpenAI ‏(Structured Outputs) وAnthropic Claude ‏(output_config.format) وGoogle Gemini ‏(response_format مع مخطط) تقييد الرد بمخطط. أما وضع JSON وحده فيطلب JSON صالحًا فقط، لذلك يبقى تصميم المخطط والتحقق في الكود مهمين.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '١٠ دقائق للقراءة',
    seoTitle: 'المخرجات المهيكلة ووضع ⁨JSON⁩ في ⁨LLMs⁩: دليل ⁨2026⁩',
    metaDescription: 'متى تستخدم المخرجات المهيكلة أو وضع JSON أو استدعاء الوظائف: قارن الدعم حسب الواجهة وبيئة التشغيل مع أمثلة وتصميم المخططات.',
    educationalLevel: 'متوسط',
    toc: [
      {
        label: 'ما هي المخرجات المهيكلة',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'ما هو وضع JSON',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'لماذا تهم المخرجات المهيكلة ووضع JSON',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'وضع JSON مقابل استدعاء الوظائف مقابل برومبت المخطط',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'مثال: نص حر مقابل JSON مهيكل',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'أفضل الممارسات للمخرجات المهيكلة ووضع JSON',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'دعم المخرجات المهيكلة حسب الواجهة وبيئة التشغيل',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'قواعد المخطط التي تفشل الطلبات',
        anchor: '#schema-rules',
      },
      {
        label: 'المخرجات المهيكلة في البيئات المنظّمة',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'الأخطاء الشائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'متى تستخدم وضع JSON مقابل البدائل',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: 'متى يجب استخدام المخرجات المهيكلة؟',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'كيفية استخدام المخرجات المهيكلة ووضع JSON',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**المخرجات المهيكلة هي طريقة لإجبار النماذج اللغوية على إعادة البيانات بصيغة محددة مسبقاً (كـJSON)، مما يُتيح تحليلاً موثوقاً وأتمتة وتكاملاً في أنظمة البرمجيات.** تختلف عن النص الحر بإلزام أسماء حقول صارمة وأنواع بيانات ومخططات يمكن للأدوات اللاحقة معالجتها دون تنظيف يدوي.',
        ],
      },
      exampleBlock: {
        content: [
          'هنا مثال بسيط على مخرجات مهيكلة بصيغة JSON:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**النقاط الرئيسية — ما تحتاج معرفته عن المخرجات المهيكلة:**',
        ],
        items: [
          '**موثوقية أعلى**: يمنح المخطط أسماء حقول وأنواعًا ثابتة ويقلل التنظيف اليدوي.',
          '**أتمتة**: يمكن لحقول مثل الأولوية والفئة والاستعجال أن تقود منطقًا شرطيًا.',
          '**جاهزية للتكامل**: تنتقل المخرجات المتحقق منها إلى قواعد البيانات وأنظمة CRM دون إعادة تنسيق.',
          '**وضع JSON لا يفرض مخططًا**: هدفه JSON قابل للتحليل، أما المخرجات المقيدة بمخطط فتلتزم بحقولك أيضًا.',
          '**مناسبة للمهام الحتمية**: الواجهات البرمجية والأتمتة وخطوط البيانات. للعمل الإبداعي استخدم النص الحر.',
          '**تحقق دائمًا**: الردود المقطوعة أو الرفض قد تكسر التنسيق، وقد تحمل البنية الصحيحة قيمًا خاطئة.',
          '**اختبر كل مزود**: تختلف كلمات المخطط المدعومة بين الواجهات وبيئات التشغيل المحلية.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'ما هي المخرجات المهيكلة',
        snippets: [
          { type: 'in-one-sentence', text: 'تعني المخرجات المهيكلة إلزام النموذج باتّباع مخطط ثابت — قائمة أو جدول أو JSON بحقول وأنواع محددة — كي تتمكن الأدوات اللاحقة من معالجة النتيجة دون تنظيف يدوي.' },
          { type: 'in-plain-terms', text: 'النص الحر مريح للقراءة البشرية ومرهق للبرمجة. المخطط يحوّل الإجابة إلى شيء تقبله قاعدة البيانات مباشرة، بدل شيء تضطر لتفكيكه في كل مرة بمطابقة النصوص.' },
        ],
        content: [
          '**المخرجات المهيكلة تعني طلب النموذج اتباع مخطط ثابت — كالقوائم أو الجداول أو JSON — حتى تستطيع الأدوات اللاحقة تحليل النتائج بشكل موثوق.** بدلاً من فقرة حرة، تُعرّف الحقول والأنواع والقيم المسموح بها.',
          'يمكن أن تتخذ المخرجات المهيكلة عدة أشكال:',
        ],
        items: [
          'قوائم نقطية بعدد ثابت من العناصر.',
          'جداول Markdown بأعمدة محددة.',
          'أزواج مفتاح-قيمة للسمات البسيطة.',
          'كائنات أو مصفوفات JSON كاملة بمفاتيح محددة مسبقاً.',
        ],
      },
      structuredGoal: {
        content: [
          'الهدف دائماً هو نفسه: تحويل وصف غامض ("بعض ملاحظات الاجتماع") إلى شكل قابل للتنبؤ ("العنوان والتاريخ والحضور والقرارات والمخاطر").',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'ما هو وضع JSON',
        content: [
          '**وضع JSON صيغة أكثر صرامة من المخرجات المهيكلة: يُطلب من النموذج أو يُضبط لإرجاع JSON صالح فقط.** وهو يعالج الصياغة لا أسماء الحقول أو أنواعها؛ لذلك تحتاج إلى مخرجات مقيدة بمخطط، وتسمى غالبًا Structured Outputs.',
          'قد يبدو مخطط JSON نموذجي هكذا:',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'تعكس ذلك المخطط في برومبتك ثم تطلب من النموذج إكماله. تُقدّم بعض المنصات أيضاً إعدادات خاصة أو واجهات برمجة تطبيقات تُلزم بردود JSON فقط، مما يُقلّل احتمالية التعليقات الإضافية.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'لماذا تهم المخرجات المهيكلة ووضع JSON',
        content: [
          '**تهم المخرجات المهيكلة ووضع JSON لأنهما يُتيحان تحويل النماذج اللغوية إلى مكونات لأنظمة أكبر، وليس مجرد مساعدات دردشة.** عندما تكون المخرجات قابلة للتنبؤ، يمكنك:',
        ],
        items: [
          'تغذية النتائج مباشرة إلى قواعد البيانات أو أنظمة CRM أو أدوات التحليل.',
          'تفعيل أتمتة مبنية على حقول مثل `priority` أو `status` أو `confidence`.',
          'إنشاء واجهات تعرض نتائج النموذج في بطاقات أو جداول أو لوحات تحكم دون تنسيق يدوي.',
        ],
      },
      debuggingBenefit: {
        content: [
          'كما تُسهّل تصحيح البرومبتات. إذا فشل الهيكل، تعرف أن المشكلة في البرومبت أو المخطط، وليس في بُعد غامض من "الجودة".',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'وضع JSON مقابل استدعاء الوظائف مقابل برومبت المخطط',
        content: [
          '**توجد أربع طرق للحصول على مخرجات مهيكلة من النماذج، وكل منها يضمن شيئًا مختلفًا:**',
        ],
        items: [
          '**مخرجات مقيدة بمخطط**: تقيد الواجهة أو بيئة التشغيل الرد بمخطط JSON Schema الخاص بك. مناسبة للاستخراج وخطوط الإنتاج.',
          '**وضع JSON**: يعيد النموذج JSON صالحًا دون فحص أسماء الحقول أو أنواعها. مناسب للبيانات البسيطة.',
          '**استدعاء الوظائف**: يختار النموذج وظيفة ويمرر الوسائط بصيغة JSON. مناسب للأدوات والوكلاء، ويتطلب مخططات للوظائف.',
          '**برومبت المخطط**: تعليمات وأمثلة فقط. مناسب للصيغ الخاصة والنماذج بلا إعداد للمخطط، ولا شيء يفرض الالتزام.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'مثال: نص حر مقابل JSON مهيكل',
        content: [
          '**يتضح الفرق عند مقارنة برومبت نص حر مع برومبت JSON مهيكل لنفس المهمة.** هنا نُصنّف ونلخّص بريداً إلكترونياً من عميل.',
          '**[برومبت سيئ]**',
          '"اقرأ هذا البريد الإلكتروني من العميل ولخّص ما يريده."',
          '**[برومبت جيد – وضع JSON]**',
          '"أنت مساعد دعم عملاء. اقرأ البريد الإلكتروني من العميل أدناه واستخرج المعلومات الرئيسية في كائن JSON. المتطلبات: أعد JSON صالحاً فقط بمفاتيح بين علامات اقتباس مزدوجة وقيم نصية. لا تُدرج أي شرح أو نص إضافي خارج JSON. إذا كانت القيمة مفقودة، استخدم سلسلة فارغة. مخطط JSON: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (أقصى 25 كلمة)",\n  "customer_sentiment": "negative | neutral | positive"\n} البريد الإلكتروني من العميل: [الصق نص البريد الإلكتروني هنا]"',
          'النسخة "الجيدة" تُعرّف المخطط والقيم الصالحة ومتطلب JSON فقط، مما يجعل المخرج سهل التحليل والاستخدام في الأنظمة الأخرى.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'أفضل الممارسات للمخرجات المهيكلة ووضع JSON',
        content: [
          '**للحصول على مخرجات مهيكلة موثوقة، يجب أن تكون صريحاً ومتسقاً وصارماً في برومبتاتك.** بعض الممارسات تُساعد كثيراً:',
        ],
        items: [
          'أظهر المخطط الدقيق الذي تتوقعه بما في ذلك القيم المسموح بها للتعدادات.',
          'وضّح صراحةً أنه لا يجب إعادة أي شيء إلا JSON (أو البنية).',
          'استخدم أسماء مفاتيح قصيرة وغير غامضة (مثل `issue_type` و`urgency` و`summary`).',
          'أضف أمثلة على مخرجات صالحة عندما تكون المهمة معقدة أو حساسة.',
          'للبنى المتداخلة، ابنها خطوة بخطوة واختبر بمدخلات حقيقية.',
          'استخدم أطر عمل تركّز على المواصفات مثل SPECS أو RTF مع قيود التنسيق لترميز المخططات مباشرة في البرومبتات.',
        ],
      },
      practicesAddendum: {
        content: [
          'إذا استمريت في رؤية مشكلات التنسيق، يمكنك إضافة تعليمة بسيطة مثل "إذا لم تكن متأكداً، اترك الحقل كسلسلة فارغة بدلاً من التخمين." تعمل المخرجات المهيكلة بشكل أفضل عند دمجها مع RAG للتحقق من البيانات المستخرجة. عند الحاجة إلى الاحتفاظ بالبيانات المستخرجة في بنية تحتية خاصة، تتصل نفس أنماط وضع JSON بمخزن متجهي محلي.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'دعم المخرجات المهيكلة حسب الواجهة وبيئة التشغيل',
        content: [
          '**تقبل معظم الواجهات الرئيسية وبيئات التشغيل المحلية مخطط JSON Schema، لكنها تستخدم حقول طلب مختلفة وتفرض أجزاء مختلفة.** المعلومات من وثائق المزودين، ولم تقس PromptQuorum معدلات الالتزام.',
        ],
        columns: [
          'الواجهة أو البيئة',
          'حقل الطلب',
          'انتبه إلى',
        ],
        rows: [
          { 'الواجهة أو البيئة': 'OpenAI API', 'حقل الطلب': 'text.format / response_format: json_schema', 'انتبه إلى': 'كل المفاتيح في required و additionalProperties false' },
          { 'الواجهة أو البيئة': 'Anthropic Claude API', 'حقل الطلب': 'output_config.format: json_schema', 'انتبه إلى': 'لا مخططات تكرارية' },
          { 'الواجهة أو البيئة': 'Google Gemini API', 'حقل الطلب': 'response_format: mime_type + schema', 'انتبه إلى': 'تدعم جزءًا من JSON Schema' },
          { 'الواجهة أو البيئة': 'Mistral API', 'حقل الطلب': 'JSON mode / custom structured outputs', 'انتبه إلى': 'في وضع JSON اطلب JSON في البرومبت أيضًا' },
          { 'الواجهة أو البيئة': 'Fireworks AI', 'حقل الطلب': 'response_format: json_object, json_schema, grammar', 'انتبه إلى': 'قد يكون الرد المقطوع JSON غير صالح' },
          { 'الواجهة أو البيئة': 'Perplexity Agent API', 'حقل الطلب': 'response_format: json_schema', 'انتبه إلى': 'أول طلب بمخطط جديد أبطأ' },
          { 'الواجهة أو البيئة': 'OpenRouter', 'حقل الطلب': 'response_format / text.format: json_schema', 'انتبه إلى': 'يختلف الدعم حسب نقطة النهاية' },
          { 'الواجهة أو البيئة': 'Ollama', 'حقل الطلب': 'format: "json" / JSON schema', 'انتبه إلى': 'Ollama Cloud لا يدعم المخرجات المهيكلة' },
          { 'الواجهة أو البيئة': 'vLLM', 'حقل الطلب': 'response_format / structured_outputs', 'انتبه إلى': 'أزيلت حقول guided_* القديمة' },
          { 'الواجهة أو البيئة': 'llama.cpp server', 'حقل الطلب': 'json_schema / response_format', 'انتبه إلى': 'لا يضاف المخطط إلى البرومبت' },
          { 'الواجهة أو البيئة': 'LM Studio', 'حقل الطلب': 'response_format: json_schema', 'انتبه إلى': 'يتطلب تشغيل الخادم المحلي' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'قواعد المخطط التي تفشل الطلبات',
        content: [
          '**المخطط الذي تقبله واجهة قد ترفضه أخرى أو تتجاهل جزءًا منه، فتحقق من هذه القواعد قبل الإطلاق.**',
        ],
        items: [
          '**الوضع الصارم في OpenAI**: أدرج كل الخصائص في `required` واضبط `additionalProperties: false` واجعل الحقول الاختيارية تقبل null. يجب أن يكون الجذر كائنًا.',
          '**Claude**: المخططات التكرارية غير مدعومة، والطلبات المباشرة لا تفرض كلمات مثل `minimum` أو `maxLength`.',
          '**Gemini**: تُتجاهل كلمات مثل `minLength` و`maxLength` و`uniqueItems`، وتعيد المخططات شديدة التعقيد خطأ 400.',
          '**القطع والرفض**: افحص سبب التوقف قبل التحليل؛ فقد يكون JSON المقطوع عند حد الرموز غير صالح.',
          '**القيم**: المخطط يحدد الشكل لا الصحة. قد يكون نوع الحقل صحيحًا وقيمته خاطئة.',
          '**llama.cpp**: لا يضاف المخطط إلى البرومبت، فصف الحقول في التعليمات أيضًا.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'المخرجات المهيكلة في البيئات المنظّمة',
        content: [
          '**تفيد المخرجات المهيكلة في القطاعات المنظمة لأن الحقول الموحدة أسهل في التسجيل والمراجعة، لكنها لا تجعل النظام ممتثلًا بذاتها.** تختلف المسائل حسب المنطقة:',
        ],
        items: [
          '**الاتحاد الأوروبي (GDPR وقانون الذكاء الاصطناعي)**: يمكن للمخطط تمييز حقول البيانات الشخصية، ما يساعد في السجلات وطلبات الحذف وتقييم الأثر.',
          '**اليابان (إرشادات METI وقانون APPI)**: يساعد المخطط الموثق على وصف البيانات المستخرجة وغرضها.',
          '**الصين (قواعد CAC وقانون أمن البيانات)**: قد تدعم الحقول الموسومة التصنيف الداخلي للبيانات. تحقق من القواعد الحالية مع مختص.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        content: [
          '**تجنّب هذه الأخطاء الشائعة عند تنفيذ المخرجات المهيكلة ووضع JSON:**',
        ],
        items: [
          '**مخططات غامضة**: قول "استخرج النقاط الرئيسية" دون تحديد مخطط يؤدي إلى مخرجات غير متسقة. حدّد دائماً أسماء الحقول والأنواع والقيود الدقيقة.',
          '**غياب الأمثلة**: وصف المخطط وحده يترك مجالًا للتأويل. اعرض من مثال إلى ثلاثة أمثلة صحيحة، خاصة دون فرض للمخطط.',
          '**عدم التحقق من المخرج**: افتراض أن النموذج سيُعيد دائماً JSON صالحاً يؤدي إلى أخطاء تحليل في الإنتاج. تحقق دائماً وتعامل مع إخفاقات التحليل بلطف.',
          '**عدم معالجة الحالات الحافة**: الحقول التي قد تكون مفقودة أو غامضة أو خارج النطاق يجب أن يكون لها سلوك احتياطي محدد (null أو سلسلة فارغة أو قيمة افتراضية).',
          '**الاختبار بمدخلات سهلة فقط**: بيانات العالم الحقيقي فوضوية. اختبر مخططك مع الحالات الحافة: رسائل بريد إلكتروني ناقصة وأحرف خاصة ولغات مختلطة ومدخلات طويلة جداً.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'متى تستخدم وضع JSON مقابل البدائل',
        content: [
          '**استخدم المخرجات المهيكلة عندما يعتمد الكود على الرد.** افرض المخطط للحقول الصارمة، واستخدم وضع JSON حين يكفي أي JSON صالح، والنص الحر للعمل الإبداعي.',
        ],
        items: [
          '**✓ استخدم مخططًا أو وضع JSON**: خطوط الأتمتة وتكامل الواجهات واستخراج البيانات والتصنيف وأنظمة الإنتاج التي تتحقق من الردود.',
          '**✗ تجنّب وضع JSON**: الكتابة الإبداعية والتفكير المفتوح والعصف الذهني والمقالات وتوليد الكود (استدعاء الوظائف أفضل) والأسئلة الفلسفية والمحتوى السردي.',
          '**البديل: استخدم استدعاء الوظائف** عندما تحتاج إلى تكامل الأدوات وسير العمل العملياتي (النموذج يختار أي وظيفة يستدعي).',
          '**البديل: استخدم برومبت المخطط** عندما تحتاج إلى مرونة أو تعمل مع نماذج مفتوحة المصدر أو لا تحتاج إلى ضمانات على مستوى واجهة برمجة التطبيقات.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: 'متى يجب استخدام المخرجات المهيكلة؟',
        content: [
          '**تتألق المخرجات المهيكلة في ثلاثة سيناريوهات رئيسية. استخدمها عندما تحتاج نتائج حتمية وقابلة للقراءة الآلية:**',
        ],
        items: [
          '**الواجهات والتكامل**: مرر مخرجات النموذج إلى قواعد البيانات وأنظمة CRM ولوحات المعلومات. تقلل البنية الثابتة أخطاء التحليل والتنظيف اليدوي.',
          '**الأتمتة وسير العمل**: أطلق الإجراءات حسب حقول مثل الأولوية أو الاستعجال أو الفئة. يجعل المخطط هذه الحقول قابلة للتوقع في المنطق الشرطي.',
          '**خطوط أنابيب البيانات**: معالجة البيانات بالجملة (المستندات والرسائل الإلكترونية والسجلات) على نطاق واسع. المخططات المتسقة تُتيح المعالجة الدُفعية والتحقق ومعالجة الأخطاء. مثال: استخراج البيانات الوصفية من 10,000 مقالة بحثية في قاعدة بيانات قابلة للبحث.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'كيفية استخدام المخرجات المهيكلة ووضع JSON',
        numberedItems: [
          '**استخدم المخرجات المقيدة بمخطط حيث توفرها الواجهة أو بيئة التشغيل (مثل OpenAI وClaude وGemini وOllama وvLLM وllama.cpp).** وضع JSON وحده لا يفحص حقولك. مثال: استخرج بيانات منتج بالمفاتيح name وprice وdescription وrating.',
          '**عرّف مخطط JSON بشكل صريح بما في ذلك أسماء الحقول وأنواع البيانات والقيود.** مثال: { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": مصفوفة من السلاسل }.',
          '**وفّر مثالاً على بنية JSON الدقيقة التي تريدها.** مثال: { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. الأمثلة أقوى من أوصاف المخططات.',
          '**للبنى المتداخلة (كائنات داخل مصفوفات)، كن صريحاً بشأن التسلسل الهرمي.** وفّر مثالاً كاملاً على JSON يتضمن مصفوفات متداخلة.',
          '**تحقق من مخرج JSON قبل استخدامه في الأنظمة اللاحقة.** حلّل JSON المُعاد وتحقق: (1) نحو JSON صالح، (2) جميع الحقول المطلوبة موجودة، (3) أنواع البيانات تطابق المتوقع. تعامل مع أخطاء التحليل بلطف.',
        ],
      },
      howToStep4Code: {
        content: [
          '**هنا مثال كامل على JSON مع مصفوفات متداخلة يُظهر التسلسل الهرمي الصحيح:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        content: [
          '**وسّع معرفتك بهذه المواضيع المرتبطة بهندسة البرومبت:**',
        ],
        items: [
          '[البرومبت بالقيود](/ar/prompt-engineering/constrained-prompting) — يُلزم بصيغ مخرج محددة وميزانيات رموز.',
          '[إطار SPECS](/ar/prompt-engineering/specs-framework) — برومبتات تركّز على المواصفات لسلوك موثوق للنموذج.',
          '[RAG موضَّح](/ar/prompt-engineering/rag-explained) — يجمع الاستخراج المهيكل مع استرداد البيانات في الوقت الحقيقي.',
          '[سلسلة الأفكار](/ar/prompt-engineering/chain-of-thought-prompting) — التفكير خطوة بخطوة قبل إعادة المخرجات المهيكلة.',
          '[قوالب البرومبت](/ar/prompt-engineering/prompt-documentation-templates) — أنماط قابلة لإعادة الاستخدام لمهام المخرجات المهيكلة الشائعة.',
          '[Zero-Shot مقابل Few-Shot](/ar/prompt-engineering/zero-shot-vs-few-shot) — متى تُحسّن الأمثلة (few-shot) امتثال JSON.',
          '[مطالبات للبيانات المنظمة الموثوقة](/ar/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما الفرق بين المخرجات المهيكلة ووضع JSON؟', a: 'المخرجات المهيكلة مفهوم عام لإرجاع البيانات بتنسيق ثابت (قوائم أو جداول أو أزواج مفتاح وقيمة أو JSON). وضع JSON يطلب JSON صالحًا فقط. أما المخرجات المقيدة بمخطط فتلزم الرد بأسماء حقولك وأنواعها.' },
          { q: 'هل تدعم جميع النماذج اللغوية الكبيرة وضع JSON؟', a: 'لا، ونوع الدعم يختلف. توفر OpenAI وAnthropic Claude وGoogle Gemini مخرجات مقيدة بمخطط في النماذج المدعومة. للنماذج الأخرى راجع الوثائق، أو استخدم بيئة محلية تقيد المخرجات، أو اطلب التنسيق في البرومبت ثم تحقق منه.' },
          { q: 'كيف أُلزم بردود JSON فقط بدون وضع JSON الأصيل؟', a: 'استخدم هندسة البرومبت: (1) صرّح صراحةً بـ"أعد JSON صالحاً فقط"، (2) وفّر مخططاً مفصلاً وأمثلة، (3) أضف تعليمة "لا تُدرج أي نص خارج JSON". تحقق من النتيجة، فلا شيء يفرض التنسيق.' },
          { q: 'ماذا يحدث إذا أعاد النموذج JSON غير صالح؟', a: 'حلل الرد، وعند الفشل تحقق مما إذا قُطع أو رُفض. ثم أعد المحاولة بحد رموز أعلى أو برومبت أوضح، أو أحله للمراجعة اليدوية.' },
          { q: 'هل يمكن استخدام المخرجات المهيكلة للمستندات المعقدة؟', a: 'نعم. قسّم المهام المعقدة إلى خطوات: استخرج الحقول الرئيسية أولاً، ثم تحقق، ثم حوّل اختيارياً في الأنظمة اللاحقة. تقسيم المستندات الكبيرة ومعالجتها بشكل منفصل عادةً يُحسّن الموثوقية.' },
          { q: 'كيف أتعامل مع البيانات المفقودة أو الغامضة في المخرجات المهيكلة؟', a: 'عرّف سلوك الاحتياطي في مخططك: استخدم سلاسل فارغة أو قيم null أو علامة خاصة مثل "مجهول". أضف التعليمة: "إذا كانت القيمة غامضة أو مفقودة، استخدم null بدلاً من التخمين."' },
          { q: 'هل وضع JSON متأثر بالامتثال التنظيمي (GDPR وما شابه)؟', a: 'وضع JSON نفسه محايد. قد تساعد المخرجات المهيكلة على توثيق البيانات المستخرجة والمسجلة، لكنها لا تجعل المعالجة ممتثلة للقانون.' },
          { q: 'كيف أختبر البرومبتات في وضع JSON؟', a: 'اختبر مدخلات متنوعة: حالات حدية وبيانات غامضة وأمثلة حقيقية. تحقق من صلاحية JSON والمخطط والأنواع والقيم نفسها، وحدد معيار النجاح الخاص بك قبل الإنتاج.' },
          { q: 'هل يمكن إعادة استخدام مخططات المخرجات المهيكلة عبر النماذج المختلفة؟', a: 'نعم، مع الحذر. عرّف مخططك مرة واحدة واختبره على نماذج مختلفة؛ قد تحتاج إلى ضبط البرومبتات للنماذج الأقدم أو الأصغر. وثّق أي اختلافات خاصة بالنموذج ومعدلات النجاح.' },
          { q: 'ما تكلفة الأداء لوضع JSON؟', a: 'قد يكون أول طلب بمخطط جديد أبطأ. تحتفظ Anthropic بالقواعد المترجمة مدة 24 ساعة من آخر استخدام، وتذكر Perplexity تأخرًا معتادًا من 10 إلى 30 ثانية حتى أول رمز. لم تقس PromptQuorum ذلك.' },
          { q: 'هل برومبت JSON أفضل من البرومبت النصي العادي؟', a: 'ليس لكل مهمة. يفيد المخطط عندما يقرأ برنامج الرد، كالاستخراج والتصنيف والتوجيه. أما الشرح وكتابة المسودات وتوليد الأفكار فيناسبها النص العادي غالبًا. وكتابة البرومبت بصيغة JSON لا تفرض تنسيق المخرجات.' },
          { q: 'ما مزودو الاستدلال الذين يدعمون المخرجات المهيكلة للنماذج مفتوحة المصدر؟', a: 'تقبل Fireworks AI وضع JSON ومخطط JSON Schema والقواعد النحوية. يدعم OpenRouter المخطط في نقاط نهاية محددة فقط. تقبل Agent API من Perplexity مخططًا في response_format. وفي الذكاء الاصطناعي المحلي تقبل Ollama وvLLM وllama.cpp وLM Studio مخططًا.' },
          { q: 'كيف أمنع النموذج من اختلاق القيم عند غياب البيانات؟', a: 'اسمح بقيمة null لذلك الحقل واكتب في البرومبت: أعد null إذا لم يذكر النص القيمة. ثم قارن القيم المهمة بالمصدر، لأن الرد المطابق للمخطط قد يكون مختلقًا.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المخرجات المهيكلة في OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[المخرجات المهيكلة في Claude](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[المخرجات المهيكلة في Gemini](https://aistudio.google.com/docs/structured-output)',
          '[المخرجات المهيكلة في Mistral](https://docs.mistral.ai/capabilities/structured_output)',
          '[المخرجات المهيكلة في Fireworks](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[التحكم بالمخرجات في Agent API من Perplexity](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[المخرجات المهيكلة في OpenRouter](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[المخرجات المهيكلة في Ollama](https://docs.ollama.com/capabilities/structured-outputs)',
          '[المخرجات المهيكلة في vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[القواعد النحوية في llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[المخرجات المهيكلة في LM Studio](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[مواصفة JSON Schema](https://json-schema.org/specification)',
        ],
      },
    },
  },
  pt: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-pt.webp',
    title: 'Saída Estruturada em LLMs: modo JSON, exemplos e quando usar',
    intro: 'Saída estruturada é fazer um modelo de linguagem responder em um formato fixo, normalmente JSON que segue um schema, para o software ler sem limpeza manual. OpenAI (Structured Outputs), Anthropic Claude (output_config.format) e Google Gemini (response_format com schema) podem restringir a resposta a um schema. O modo JSON sozinho só pede JSON válido, então o projeto do schema e a validação no seu código continuam importantes.',
    publishDate: '2026-03-26',
    readTime: '10 min de leitura',
    seoTitle: 'Saída estruturada e modo JSON em LLMs: uso, exemplos e comparação',
    metaDescription: 'Quando usar saída estruturada, modo JSON ou chamadas de função: compare o suporte por API e ambiente, veja exemplos e projete schemas para APIs.',
    educationalLevel: 'Intermediate',
    dateModified: '2026-12-13',
    toc: [
      {
        label: 'O que é saída estruturada',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'O que é o modo JSON',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'Por que saída estruturada e JSON mode importam',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'Modo JSON vs Chamadas de Função vs Prompting com Schema',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'Exemplo: texto livre versus JSON estruturado',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'Boas práticas',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'Suporte a saída estruturada por API e ambiente',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'Regras de schema que quebram requisições',
        anchor: '#schema-rules',
      },
      {
        label: 'Saída estruturada em ambientes regulados',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Quando usar JSON mode em vez das alternativas',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: 'Quando você deve usar saída estruturada?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'Como Implementar Saída Estruturada',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'Leituras Relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Perguntas Frequentes',
        anchor: '#faq',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**Saída estruturada é um método para forçar modelos de linguagem a retornar dados em um formato predefinido (como JSON), permitindo parsing confiável, automação e integração com sistemas de software.** Ela difere do texto livre por impor nomes de campos, tipos de dados e schemas rígidos que as ferramentas seguintes conseguem processar sem limpeza manual.',
        ],
      },
      exampleBlock: {
        content: [
          'Veja um exemplo simples de saída estruturada em formato JSON:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**Principais pontos sobre saída estruturada:**',
        ],
        items: [
          '**Melhora a confiabilidade**: um schema dá aos parsers nomes e tipos de campo fixos e reduz a limpeza manual.',
          '**Habilita automação**: campos como prioridade, categoria e urgência podem acionar lógica condicional.',
          '**Pronto para API**: a saída validada entra em bancos de dados, CRMs e sistemas de negócio sem reformatação.',
          '**Modo JSON não impõe schema**: ele busca JSON analisável; a saída restrita por schema também respeita seus campos.',
          '**Ideal para tarefas determinísticas**: APIs, automação e pipelines. Para criação, use texto livre.',
          '**Valide sempre**: respostas cortadas ou recusas podem quebrar o formato, e uma estrutura válida pode ter valores errados.',
          '**Teste cada fornecedor**: as palavras-chave de schema aceitas variam entre APIs e ambientes locais.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'O que é saída estruturada',
        snippets: [
          { type: 'in-one-sentence', text: 'Saída estruturada significa exigir que o modelo siga um schema fixo — uma lista, uma tabela ou JSON com campos e tipos nomeados — para que ferramentas downstream processem o resultado sem limpeza manual.' },
          { type: 'in-plain-terms', text: 'Texto livre é ótimo para uma pessoa ler e péssimo para um programa usar. Um schema transforma a resposta em algo que um banco de dados aceita direto, em vez de algo que você precisa desmontar com busca de texto toda vez.' },
        ],
        content: [
          '**Saída estruturada é o método de forçar modelos de linguagem a retornarem dados em um formato predefinido (como JSON).** Diferente do texto livre, ela impõe nomes de campos rígidos, tipos de dados e schemas que ferramentas downstream podem processar sem limpeza manual.',
        ],
      },
      structuredGoal: {
        content: [
          'O objetivo é sempre o mesmo: transformar uma descrição vaga ("algumas anotações sobre a reunião") em um formato previsível ("título, data, participantes, decisões, riscos").',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'O que é o modo JSON',
        content: [
          '**O modo JSON é uma variante mais estrita de saída estruturada: o modelo é orientado a retornar apenas JSON válido.** Ele trata da sintaxe, não dos seus nomes e tipos de campo; para isso você precisa de saída restrita por schema, muitas vezes chamada de Structured Outputs.',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'Você reproduz esse schema no seu prompt e então pede que o modelo o preencha. Algumas plataformas também oferecem configurações ou APIs específicas que forçam respostas somente em JSON, reduzindo a chance de comentários extras.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'Por que saída estruturada e JSON mode importam',
        content: [
          '**Saída estruturada e JSON mode importam porque permitem transformar modelos de linguagem em componentes de sistemas maiores, e não apenas em assistentes de chat.** Quando a saída é previsível, você pode:',
        ],
        items: [
          'Enviar resultados diretamente para bancos de dados, CRMs ou ferramentas de analytics.',
          'Disparar automações com base em campos como `priority`, `status` ou `confidence`.',
          'Construir interfaces que exibem os resultados do modelo em cards, tabelas ou dashboards sem formatação manual.',
        ],
      },
      debuggingBenefit: {
        content: [
          'Elas também tornam os prompts mais fáceis de depurar. Se a estrutura vier quebrada, você sabe que o problema está no prompt ou no schema, e não em alguma dimensão vaga de "qualidade".',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'Modo JSON vs Chamadas de Função vs Prompting com Schema',
        content: [
          '**Há quatro métodos para obter saída estruturada de LLMs, e cada um garante coisas diferentes:**',
        ],
        items: [
          '**Saída restrita por schema**: a API ou o ambiente limita a resposta ao seu JSON Schema. Ideal para: extração e pipelines em produção.',
          '**Modo JSON**: o modelo retorna JSON válido, mas nomes e tipos de campo não são conferidos. Ideal para: dados simples.',
          '**Chamadas de função**: o modelo escolhe uma função e fornece argumentos em JSON. Ideal para: ferramentas e agentes. Exige schemas de função.',
          '**Prompting com schema**: apenas instruções e exemplos. Ideal para: formatos próprios e modelos sem ajuste de schema. Nada impõe o formato.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'Exemplo: texto livre versus JSON estruturado',
        content: [
          '**A diferença fica clara quando você compara um prompt de texto livre com um prompt de JSON estruturado para a mesma tarefa.** Aqui vamos classificar e resumir um e-mail de cliente.',
          '**[Prompt ruim]**',
          '"Leia este e-mail do cliente e resuma o que ele quer."',
          '**[Prompt bom – JSON mode]**',
          '"Você é um assistente de suporte ao cliente. Leia o e-mail do cliente abaixo e extraia as informações principais para um objeto JSON. Requisitos: gere apenas JSON válido, com chaves e valores de string entre aspas duplas. Não inclua explicações nem texto extra fora do JSON. Se um valor estiver ausente, use uma string vazia. Schema JSON: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (max 25 words)",\n  "customer_sentiment": "negative | neutral | positive"\n} E-mail do cliente: [cole o texto do e-mail aqui]"',
          'A versão "boa" define o schema, os valores válidos e a exigência de somente JSON, o que torna a saída simples de parsear e usar em outros sistemas.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'Boas práticas',
        content: [
          '**Para obter saídas estruturadas confiáveis, você precisa ser explícito e rigoroso em seus prompts.** Para a LGPD, campos bem definidos ajudam a rastrear os dados extraídos e transformados.',
        ],
        items: [
          'Mostre o schema exato que você espera.',
          'Declare claramente que apenas JSON deve ser retornado.',
          'Use nomes de chaves curtos e sem ambiguidade.',
          'Adicione exemplos de saídas válidas quando a tarefa é complexa.',
          'Para estruturas aninhadas, monte-as passo a passo e teste com entradas reais.',
          'Use frameworks focados em especificação como [SPECS](/pt/prompt-engineering/specs-framework) com [restrições](/pt/prompt-engineering/constrained-prompting) de formato.',
        ],
      },
      practicesAddendum: {
        content: [
          'Se ainda houver problemas de formatação, você pode adicionar uma instrução simples como "Se estiver em dúvida, deixe o campo como string vazia em vez de adivinhar." A saída estruturada funciona melhor combinada com [RAG (geração aumentada por recuperação)](/pt/prompt-engineering/rag-explained) para checagem dos dados extraídos. Quando os dados extraídos precisam permanecer em infraestrutura privada, os mesmos padrões de JSON mode se conectam a um vector store on-premise — veja [RAG local para dados de negócio](/pt/power-local-llm/local-rag-for-private-business-data) para o modelo de implantação em conformidade com a LGPD.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'Suporte a saída estruturada por API e ambiente',
        content: [
          '**As principais APIs e ambientes locais aceitam um JSON Schema, mas usam campos diferentes e impõem partes diferentes.** As informações vêm da documentação de cada fornecedor; a PromptQuorum não mediu taxas de conformidade.',
        ],
        columns: [
          'API ou ambiente',
          'Campo da requisição',
          'Atenção',
        ],
        rows: [
          { 'API ou ambiente': 'OpenAI API', 'Campo da requisição': 'text.format / response_format: json_schema', 'Atenção': 'Todas as chaves em required; additionalProperties false' },
          { 'API ou ambiente': 'Anthropic Claude API', 'Campo da requisição': 'output_config.format: json_schema', 'Atenção': 'Sem schemas recursivos' },
          { 'API ou ambiente': 'Google Gemini API', 'Campo da requisição': 'response_format: mime_type + schema', 'Atenção': 'Aceita um subconjunto do JSON Schema' },
          { 'API ou ambiente': 'Mistral API', 'Campo da requisição': 'JSON mode / custom structured outputs', 'Atenção': 'No modo JSON, peça JSON também no prompt' },
          { 'API ou ambiente': 'Fireworks AI', 'Campo da requisição': 'response_format: json_object, json_schema, grammar', 'Atenção': 'Respostas cortadas podem ser JSON inválido' },
          { 'API ou ambiente': 'Perplexity Agent API', 'Campo da requisição': 'response_format: json_schema', 'Atenção': 'A primeira requisição com schema novo é mais lenta' },
          { 'API ou ambiente': 'OpenRouter', 'Campo da requisição': 'response_format / text.format: json_schema', 'Atenção': 'Suporte varia por endpoint' },
          { 'API ou ambiente': 'Ollama', 'Campo da requisição': 'format: "json" / JSON schema', 'Atenção': 'Ollama Cloud: sem saída estruturada' },
          { 'API ou ambiente': 'vLLM', 'Campo da requisição': 'response_format / structured_outputs', 'Atenção': 'Campos guided_* foram removidos' },
          { 'API ou ambiente': 'llama.cpp server', 'Campo da requisição': 'json_schema / response_format', 'Atenção': 'O schema não é adicionado ao prompt' },
          { 'API ou ambiente': 'LM Studio', 'Campo da requisição': 'response_format: json_schema', 'Atenção': 'Exige o servidor local ativo' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'Regras de schema que quebram requisições',
        content: [
          '**Um schema aceito por uma API pode ser rejeitado ou ignorado em parte por outra. Confira estas regras antes de publicar.**',
        ],
        items: [
          '**Modo estrito da OpenAI**: liste todas as propriedades em `required`, use `additionalProperties: false` e torne anuláveis os campos opcionais. A raiz deve ser um objeto.',
          '**Claude**: não há suporte a schemas recursivos, e requisições diretas não impõem palavras-chave como `minimum` ou `maxLength`.',
          '**Gemini**: palavras-chave como `minLength`, `maxLength` e `uniqueItems` são ignoradas; schemas muito complexos retornam erro 400.',
          '**Cortes e recusas**: confira o motivo de parada antes do parsing; um JSON cortado no limite de tokens pode ser inválido.',
          '**Valores**: o schema define a forma, não a verdade. Um campo pode ter o tipo certo e estar errado.',
          '**llama.cpp**: o schema não é adicionado ao prompt, então descreva os campos também nas instruções.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'Saída estruturada em ambientes regulados',
        content: [
          '**A saída estruturada ajuda em setores regulados porque campos uniformes são mais fáceis de registrar e revisar. Sozinha, ela não torna um sistema conforme.** As questões variam por região:',
        ],
        items: [
          '**União Europeia (GDPR, AI Act)**: um schema pode marcar quais campos têm dados pessoais, o que ajuda em registros, pedidos de exclusão e avaliações de impacto.',
          '**Japão (Diretrizes de IA do METI, APPI)**: um schema documentado ajuda a descrever quais dados são extraídos e por quê.',
          '**China (regras da CAC, Lei de Segurança de Dados)**: campos rotulados podem apoiar a classificação interna. Confira as regras vigentes com um especialista.',
          '**Brasil (LGPD, ANPD)**: marcar no schema os campos com dados pessoais ajuda no mapeamento de dados, no RIPD e no atendimento aos titulares.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        content: [
          '**Evite estes erros frequentes ao implementar saída estruturada e JSON mode:**',
        ],
        items: [
          '**Schemas ambíguos**: pedir "extraia os pontos principais" sem definir um schema gera saída inconsistente. Sempre especifique nomes de campos exatos, tipos e restrições.',
          '**Falta de exemplos**: só descrever o schema deixa margem de interpretação. Mostre de 1 a 3 saídas válidas, principalmente sem imposição de schema.',
          '**Não validar a saída**: supor que o modelo sempre retornará JSON válido leva a erros de parsing em produção. Sempre valide e trate falhas de parsing com cuidado.',
          '**Não tratar casos-limite**: campos que podem estar ausentes, ambíguos ou fora da faixa precisam de um comportamento de fallback definido (null, string vazia ou valor padrão).',
          '**Testar apenas com entradas fáceis**: dados reais são bagunçados. Teste seu schema com casos-limite: e-mails incompletos, caracteres especiais, idiomas misturados e entradas muito longas.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'Quando usar JSON mode em vez das alternativas',
        content: [
          '**Use saída estruturada quando o código depender da resposta.** Imponha schema para campos estritos, use o modo JSON quando qualquer JSON válido bastar e texto livre para criação.',
        ],
        items: [
          '**✓ Use schema ou modo JSON**: pipelines de automação, integração com APIs, extração de dados, classificação e sistemas em produção que validam as respostas.',
          '**✗ Evite JSON mode**: escrita criativa, raciocínio aberto, brainstorming, redações, geração de código (function calling é melhor), questões filosóficas, conteúdo narrativo.',
          '**Alternativa: function calling** quando você precisa de integração com ferramentas e workflows agênticos (o modelo escolhe qual função chamar).',
          '**Alternativa: schema prompting** quando você precisa de flexibilidade, trabalha com modelos open source ou não precisa de garantias no nível da API.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: 'Quando você deve usar saída estruturada?',
        content: [
          '**A saída estruturada brilha em três cenários principais. Use-a quando precisar de resultados determinísticos e legíveis por máquina:**',
        ],
        items: [
          '**APIs e integrações**: envie a saída do LLM para bancos de dados, CRMs e dashboards. Uma estrutura fixa reduz erros de parsing e limpeza manual.',
          '**Automação e workflows**: dispare ações com base em campos como prioridade, urgência ou categoria. Um schema torna esses campos previsíveis para a lógica condicional.',
          '**Pipelines de dados**: processe grandes volumes (documentos, e-mails, logs) em escala. Schemas consistentes viabilizam processamento em lote, validação e tratamento de erros. Exemplo: extrair metadados de 10.000 artigos científicos para um banco de dados pesquisável.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'Como Implementar Saída Estruturada',
        numberedItems: [
          '**Use saída restrita por schema quando sua API ou ambiente oferecer (por exemplo OpenAI, Claude, Gemini, Ollama, vLLM ou llama.cpp).** O modo JSON sozinho não confere seus campos. Exemplo: extrair dados de produto com as chaves name, price, description, rating.',
          '**Defina seu schema antes de escrever o prompt.** Decida quais campos você precisa, seus tipos e quais são obrigatórios.',
          '**Inclua um exemplo de boa saída no prompt.** Um exemplo costuma ser mais claro que uma descrição abstrata do schema.',
          '**Para estruturas aninhadas, explicite a hierarquia.** Mostre um exemplo JSON completo, incluindo os arrays aninhados.',
          '**Sempre valide a saída.** Mesmo com schema, confira os campos e os valores antes de processar os dados.',
        ],
      },
      howToStep4Code: {
        content: [
          '**Veja um exemplo completo de JSON com arrays aninhados, mostrando a hierarquia correta:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras Relacionadas',
        items: [
          '[Prompts Restritos](/pt/prompt-engineering/constrained-prompting) — impor formatos de saída e orçamentos de tokens.',
          '[Framework SPECS](/pt/prompt-engineering/specs-framework) — prompts focados em especificação.',
          '[RAG explicado](/pt/prompt-engineering/rag-explained) — combine extração estruturada com busca de dados.',
          '[Chain of Thought](/pt/prompt-engineering/chain-of-thought-prompting) — raciocine passo a passo antes da saída estruturada.',
          '[Modelos de prompts](/pt/prompt-engineering/prompt-documentation-templates) — padrões reutilizáveis.',
          '[Zero-shot vs few-shot](/pt/prompt-engineering/zero-shot-vs-few-shot) — quando exemplos melhoram a conformidade JSON.',
          '[Prompts para Dados Estruturados Confiáveis](/pt/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          { q: 'Qual é a diferença entre saída estruturada e modo JSON?', a: 'Saída estruturada é a ideia geral de retornar dados em formato fixo (listas, tabelas, pares chave-valor ou JSON). O modo JSON pede apenas JSON válido. A saída restrita por schema vai além e prende a resposta aos seus nomes e tipos de campo.' },
          { q: 'Todos os LLMs suportam modo JSON?', a: 'Não, e o tipo de suporte varia. OpenAI, Anthropic Claude e Google Gemini oferecem saída restrita por schema nos modelos compatíveis. Para outros modelos, consulte a documentação, use um ambiente local que restrinja a saída ou peça o formato no prompt e valide.' },
          { q: 'Como exigir apenas JSON sem modo JSON nativo?', a: 'Escreva no prompt que a saída deve ser somente JSON válido, forneça o schema e exemplos e proíba qualquer texto fora do JSON. Depois valide, pois nada garante o formato.' },
          { q: 'O que acontece se o modelo retornar JSON inválido?', a: 'Faça o parsing e, se falhar, veja se a resposta foi cortada ou recusada. Tente novamente com limite de tokens maior ou prompt mais claro, ou envie o caso para revisão manual.' },
          { q: 'Posso usar saída estruturada em documentos complexos?', a: 'Sim. Divida a tarefa em etapas: extraia os campos principais, valide e depois transforme. Processar documentos grandes em partes costuma melhorar a confiabilidade.' },
          { q: 'Como lidar com dados ausentes ou ambíguos?', a: 'Defina o comportamento no schema: string vazia, null ou um marcador como "unknown". Instrua: se o valor for ambíguo ou ausente, use null em vez de adivinhar.' },
          { q: 'O modo JSON é afetado pela LGPD ou pelo GDPR?', a: 'O modo JSON em si é neutro. A saída estruturada pode ajudar a registrar quais dados foram extraídos e guardados, mas não torna o tratamento conforme.' },
          { q: 'Como testar prompts em modo JSON?', a: 'Teste entradas variadas: casos-limite, dados ambíguos e exemplos reais. Confira JSON válido, schema, tipos e os próprios valores. Defina sua própria meta antes de ir para produção.' },
          { q: 'Posso reutilizar schemas em modelos diferentes?', a: 'Sim, com cuidado. Defina o schema uma vez e teste em cada modelo; modelos menores ou antigos podem exigir ajustes no prompt. Documente as diferenças.' },
          { q: 'Qual é o custo de desempenho do modo JSON?', a: 'A primeira requisição com um schema novo pode ser mais lenta. A Anthropic mantém a gramática compilada por 24 horas desde o último uso, e a Perplexity informa atraso típico de 10 a 30 segundos até o primeiro token. A PromptQuorum não mediu isso.' },
          { q: 'Um prompt em JSON é melhor que um prompt de texto comum?', a: 'Não para tudo. Um schema ajuda quando um programa lê a resposta: extração, classificação, roteamento. Para explicar, redigir ou ter ideias, o texto comum costuma ser melhor. Escrever o prompt em JSON não impõe o formato de saída.' },
          { q: 'Quais provedores de inferência suportam saída estruturada com modelos de código aberto?', a: 'A Fireworks AI aceita modo JSON, JSON Schema e gramáticas. O OpenRouter aceita JSON Schema apenas em alguns endpoints. A Agent API da Perplexity aceita um JSON Schema em response_format. Para IA local, Ollama, vLLM, llama.cpp e LM Studio aceitam um schema.' },
          { q: 'Como evitar que um LLM invente valores quando faltam dados?', a: 'Permita null no campo e escreva no prompt: retorne null se o texto não informar o valor. Confira valores importantes na fonte, pois uma resposta que segue o schema ainda pode ser inventada.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Structured Outputs da OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Saída estruturada no Claude](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Saída estruturada no Gemini](https://aistudio.google.com/docs/structured-output)',
          '[Saída estruturada na Mistral](https://docs.mistral.ai/capabilities/structured_output)',
          '[Saída estruturada na Fireworks](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Controle de saída da Agent API da Perplexity](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[Structured Outputs no OpenRouter](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Saída estruturada no Ollama](https://docs.ollama.com/capabilities/structured-outputs)',
          '[Saída estruturada no vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[Gramáticas no llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[Saída estruturada no LM Studio](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[Especificação JSON Schema](https://json-schema.org/specification)',
        ],
      },
    },
  },
  fr: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-fr.webp',
    title: 'Sortie structurée dans les LLM : mode JSON, exemples et utilisation',
    intro: 'La sortie structurée consiste à faire répondre un modèle de langage dans une forme fixe, généralement un JSON conforme à un schéma, afin qu\'un logiciel le lise sans nettoyage manuel. OpenAI (Structured Outputs), Anthropic Claude (output_config.format) et Google Gemini (response_format avec schéma) peuvent contraindre la réponse à un schéma. Le mode JSON seul demande uniquement un JSON valide : la conception du schéma et la validation dans votre code restent importantes.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10 min de lecture',
    seoTitle: 'Sortie structurée et mode JSON dans les LLM : utilisation, exemples et comparaison',
    metaDescription: 'Sortie structurée, mode JSON ou appel de fonction : comparez la prise en charge par API et moteur, avec des exemples et la conception de schémas.',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: 'Qu\'est-ce que la sortie structurée',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'Qu\'est-ce que le mode JSON',
        anchor: '#what-json-mode-is',
      },
      {
        label: 'Pourquoi la sortie structurée et le mode JSON comptent',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'Mode JSON, appel de fonction ou prompt avec schéma',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: 'Exemple : texte libre ou JSON structuré',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: 'Bonnes pratiques pour la sortie structurée et le mode JSON',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'Prise en charge de la sortie structurée par API et moteur',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'Règles de schéma qui font échouer les requêtes',
        anchor: '#schema-rules',
      },
      {
        label: 'La sortie structurée en environnement réglementé',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'Erreurs fréquentes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Quand utiliser le mode JSON ou une alternative',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: 'Quand utiliser la sortie structurée ?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: 'Comment utiliser la sortie structurée et le mode JSON',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: 'À lire aussi',
        anchor: '#related-reading',
      },
      {
        label: 'Questions fréquentes',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**La sortie structurée est une méthode qui amène un modèle de langage à renvoyer des données dans un format prédéfini (comme JSON), pour une analyse fiable, l\'automatisation et l\'intégration logicielle.** Contrairement au texte libre, elle fixe des noms de champs, des types de données et des schémas que les outils en aval traitent sans nettoyage manuel.',
        ],
      },
      exampleBlock: {
        content: [
          'Voici un exemple simple de sortie structurée au format JSON :',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**Points clés sur la sortie structurée :**',
        ],
        items: [
          '**Fiabilité accrue** : un schéma fournit aux analyseurs des noms et des types de champs fixes et réduit le nettoyage manuel.',
          '**Automatisation** : des champs comme la priorité, la catégorie ou l\'urgence peuvent piloter une logique conditionnelle.',
          '**Prête pour les API** : la sortie validée alimente bases de données, CRM et applications métier sans reformatage.',
          '**Le mode JSON n\'impose pas de schéma** : il vise un JSON analysable ; la sortie contrainte par schéma respecte aussi vos champs.',
          '**Adaptée aux tâches déterministes** : API, automatisation, pipelines. Pour la création, préférez le texte libre.',
          '**Validez toujours** : une réponse tronquée ou un refus peuvent casser le format, et une structure valide peut contenir de fausses valeurs.',
          '**Testez chaque fournisseur** : les mots-clés de schéma pris en charge diffèrent selon les API et les moteurs locaux.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: 'Qu\'est-ce que la sortie structurée',
        snippets: [
          { type: 'in-one-sentence', text: 'La sortie structurée consiste à exiger du modèle un schéma fixe — une liste, un tableau ou un JSON avec des champs nommés et typés — pour que les outils en aval analysent le résultat sans nettoyage manuel.' },
          { type: 'in-plain-terms', text: 'Le texte libre est agréable à lire pour une personne et pénible à exploiter pour un programme. Un schéma transforme la réponse en quelque chose qu\'une base de données accepte directement, au lieu d\'un texte à découper à chaque fois.' },
        ],
        content: [
          '**La sortie structurée consiste à demander au modèle de suivre un schéma fixe (liste, tableau ou JSON) pour que les outils en aval analysent les résultats de façon fiable.** Au lieu d\'un paragraphe libre, vous définissez des champs, des types et des valeurs autorisées.',
          'La sortie structurée peut prendre plusieurs formes :',
        ],
        items: [
          'Listes à puces avec un nombre fixe d\'éléments.',
          'Tableaux Markdown avec des colonnes précises.',
          'Paires clé-valeur pour les attributs simples.',
          'Objets ou tableaux JSON complets avec des clés prédéfinies.',
        ],
      },
      structuredGoal: {
        content: [
          'L\'objectif est toujours le même : transformer une description floue (« quelques notes sur la réunion ») en une forme prévisible (« titre, date, participants, décisions, risques »).',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'Qu\'est-ce que le mode JSON',
        content: [
          '**Le mode JSON est une variante plus stricte de la sortie structurée : le modèle reçoit l\'instruction, ou le réglage, de ne renvoyer que du JSON valide.** Il porte sur la syntaxe, pas sur vos noms ni vos types de champs ; pour cela, il faut une sortie contrainte par schéma, souvent appelée Structured Outputs.',
          'Un schéma JSON typique peut ressembler à ceci :',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'Vous reprenez ce schéma dans votre prompt, puis demandez au modèle de le remplir. Certaines plateformes proposent aussi des réglages ou des API qui imposent une réponse uniquement en JSON, ce qui limite les commentaires superflus.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: 'Pourquoi la sortie structurée et le mode JSON comptent',
        content: [
          '**La sortie structurée et le mode JSON comptent parce qu\'ils permettent d\'intégrer les modèles de langage comme composants de systèmes plus larges, et pas seulement comme assistants de conversation.** Avec une sortie prévisible, vous pouvez :',
        ],
        items: [
          'Alimenter directement des bases de données, des CRM ou des outils d\'analyse.',
          'Déclencher des automatisations selon des champs comme `priority`, `status` ou `confidence`.',
          'Construire des interfaces qui affichent les résultats en cartes, tableaux ou tableaux de bord sans mise en forme manuelle.',
        ],
      },
      debuggingBenefit: {
        content: [
          'Elles facilitent aussi le débogage des prompts. Si la structure est cassée, vous savez que le problème vient du prompt ou du schéma, et non d\'une vague question de « qualité ».',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'Mode JSON, appel de fonction ou prompt avec schéma',
        content: [
          '**Quatre méthodes permettent d\'obtenir une sortie structurée d\'un LLM, et elles ne garantissent pas la même chose :**',
        ],
        items: [
          '**Sortie contrainte par schéma** : l\'API ou le moteur limite la réponse à votre JSON Schema. Pour : l\'extraction et les pipelines en production.',
          '**Mode JSON** : le modèle renvoie un JSON valide, sans contrôle des noms ni des types de champs. Pour : les données simples.',
          '**Appel de fonction** : le modèle choisit une fonction et fournit les arguments en JSON. Pour : les outils et agents. Nécessite des schémas de fonction.',
          '**Prompt avec schéma** : instructions et exemples seulement. Pour : des formats sur mesure et les modèles sans réglage de schéma. Rien ne l\'impose.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: 'Exemple : texte libre ou JSON structuré',
        content: [
          '**La différence apparaît clairement en comparant un prompt en texte libre et un prompt JSON structuré pour la même tâche.** Ici, nous classons et résumons un e-mail client.',
          '**[Mauvais prompt]**',
          '« Lis cet e-mail client et résume ce qu\'il veut. »',
          '**[Bon prompt – mode JSON]**',
          '« Tu es un assistant du support client. Lis l\'e-mail ci-dessous et extrais les informations clés dans un objet JSON. Exigences : produis uniquement du JSON valide, avec clés et chaînes entre guillemets doubles. N\'ajoute aucun texte hors du JSON. Si une valeur manque, utilise une chaîne vide. Schéma JSON : {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (25 mots au maximum)",\n  "customer_sentiment": "negative | neutral | positive"\n} E-mail client : [coller le texte ici] »',
          'La « bonne » version définit le schéma, les valeurs autorisées et l\'exigence du JSON seul, ce qui rend la sortie simple à analyser et à réutiliser.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: 'Bonnes pratiques pour la sortie structurée et le mode JSON',
        content: [
          '**Pour obtenir des sorties fiables, vos prompts doivent être explicites, cohérents et stricts.** Quelques pratiques aident beaucoup :',
        ],
        items: [
          'Montrez le schéma exact attendu, avec les valeurs autorisées des énumérations.',
          'Indiquez clairement que rien d\'autre que le JSON (ou la structure) ne doit être renvoyé.',
          'Utilisez des noms de clés courts et sans ambiguïté (par exemple `issue_type`, `urgency`, `summary`).',
          'Ajoutez des exemples de sorties valides quand la tâche est complexe ou sensible.',
          'Pour les structures imbriquées, construisez-les étape par étape et testez avec des entrées réelles.',
          'Utilisez des cadres axés sur la spécification comme [SPECS](/fr/prompt-engineering/specs-framework) ou RTF avec des [contraintes](/fr/prompt-engineering/constrained-prompting) de format pour inscrire le schéma dans le prompt.',
        ],
      },
      practicesAddendum: {
        content: [
          'Si des problèmes de format persistent, ajoutez une consigne simple : « En cas de doute, laisse le champ vide plutôt que de deviner. » La sortie structurée fonctionne bien avec le [RAG (génération augmentée par récupération)](/fr/prompt-engineering/rag-explained) pour vérifier les données extraites. Si elles doivent rester sur une infrastructure privée, les mêmes schémas JSON s\'appliquent à une base vectorielle sur site : voir [RAG local pour les données d\'entreprise](/fr/power-local-llm/local-rag-for-private-business-data) pour un modèle de déploiement.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'Prise en charge de la sortie structurée par API et moteur',
        content: [
          '**La plupart des grandes API et des moteurs locaux acceptent un JSON Schema, mais avec des champs différents et des contrôles différents.** Les informations viennent de la documentation des fournisseurs ; PromptQuorum n\'a pas mesuré de taux de conformité.',
        ],
        columns: [
          'API ou moteur',
          'Champ de requête',
          'À surveiller',
        ],
        rows: [
          { 'API ou moteur': 'OpenAI API', 'Champ de requête': 'text.format / response_format: json_schema', 'À surveiller': 'Toutes les clés required ; additionalProperties false' },
          { 'API ou moteur': 'Anthropic Claude API', 'Champ de requête': 'output_config.format: json_schema', 'À surveiller': 'Pas de schémas récursifs' },
          { 'API ou moteur': 'Google Gemini API', 'Champ de requête': 'response_format: mime_type + schema', 'À surveiller': 'Prend en charge un sous-ensemble de JSON Schema' },
          { 'API ou moteur': 'Mistral API', 'Champ de requête': 'JSON mode / custom structured outputs', 'À surveiller': 'En mode JSON, demandez aussi du JSON dans le prompt' },
          { 'API ou moteur': 'Fireworks AI', 'Champ de requête': 'response_format: json_object, json_schema, grammar', 'À surveiller': 'Une réponse tronquée peut être un JSON invalide' },
          { 'API ou moteur': 'Perplexity Agent API', 'Champ de requête': 'response_format: json_schema', 'À surveiller': 'La 1re requête avec un nouveau schéma est plus lente' },
          { 'API ou moteur': 'OpenRouter', 'Champ de requête': 'response_format / text.format: json_schema', 'À surveiller': 'Prise en charge variable selon le point d\'accès' },
          { 'API ou moteur': 'Ollama', 'Champ de requête': 'format: "json" / JSON schema', 'À surveiller': 'Ollama Cloud : pas de sortie structurée' },
          { 'API ou moteur': 'vLLM', 'Champ de requête': 'response_format / structured_outputs', 'À surveiller': 'Les anciens champs guided_* ont été retirés' },
          { 'API ou moteur': 'llama.cpp server', 'Champ de requête': 'json_schema / response_format', 'À surveiller': 'Le schéma n\'est pas ajouté au prompt' },
          { 'API ou moteur': 'LM Studio', 'Champ de requête': 'response_format: json_schema', 'À surveiller': 'Le serveur local doit être lancé' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'Règles de schéma qui font échouer les requêtes',
        content: [
          '**Un schéma accepté par une API peut être refusé ou en partie ignoré par une autre. Vérifiez ces règles avant la mise en production.**',
        ],
        items: [
          '**Mode strict d\'OpenAI** : listez toutes les propriétés dans `required`, mettez `additionalProperties: false` et rendez nullables les champs facultatifs. La racine doit être un objet.',
          '**Claude** : les schémas récursifs ne sont pas pris en charge, et les requêtes directes n\'imposent pas `minimum` ou `maxLength`.',
          '**Gemini** : `minLength`, `maxLength` ou `uniqueItems` sont ignorés, et les schémas très complexes renvoient une erreur 400.',
          '**Troncature et refus** : vérifiez la raison d\'arrêt avant l\'analyse ; un JSON coupé à la limite de tokens peut être invalide.',
          '**Valeurs** : un schéma fixe la forme, pas la vérité. Un champ bien typé peut être faux.',
          '**llama.cpp** : le schéma n\'est pas ajouté au prompt ; décrivez aussi les champs dans vos instructions.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: 'La sortie structurée en environnement réglementé',
        content: [
          '**La sortie structurée aide les secteurs réglementés, car des champs homogènes sont plus faciles à journaliser et à contrôler. Elle ne rend pas à elle seule un système conforme.** Les questions varient selon la région :',
        ],
        items: [
          '**UE (RGPD, AI Act)** : un schéma peut signaler les champs contenant des données personnelles, ce qui aide au registre, aux demandes d\'effacement et à l\'analyse d\'impact. La CNIL publie des recommandations sur l\'IA à consulter.',
          '**Japon (lignes directrices IA du METI, APPI)** : un schéma documenté aide à décrire les données extraites et leur finalité.',
          '**Chine (règles de la CAC, loi sur la sécurité des données)** : des champs étiquetés peuvent appuyer le classement interne. Vérifiez les règles en vigueur avec un spécialiste.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes',
        content: [
          '**Évitez ces erreurs courantes avec la sortie structurée et le mode JSON :**',
        ],
        items: [
          '**Schémas ambigus** : demander d\'« extraire les points clés » sans schéma donne des résultats incohérents. Précisez noms, types et contraintes des champs.',
          '**Manque d\'exemples** : la seule description du schéma laisse place à l\'interprétation. Montrez 1 à 3 sorties valides, surtout sans schéma imposé.',
          '**Pas de validation** : supposer que le modèle renvoie toujours un JSON valide provoque des erreurs en production. Validez et gérez les échecs.',
          '**Cas limites ignorés** : les champs absents, ambigus ou hors plage doivent avoir un comportement de repli (null, chaîne vide ou valeur par défaut).',
          '**Tests sur des entrées faciles uniquement** : les données réelles sont désordonnées. Testez e-mails incomplets, caractères spéciaux, langues mélangées et textes très longs.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'Quand utiliser le mode JSON ou une alternative',
        content: [
          '**Utilisez la sortie structurée quand le code dépend de la réponse.** Schéma imposé pour des champs stricts, mode JSON quand tout JSON valide suffit, texte libre pour la création.',
        ],
        items: [
          '**✓ Utilisez un schéma ou le mode JSON** : pipelines d\'automatisation, intégration d\'API, extraction, classification et systèmes en production qui valident les réponses.',
          '**✗ Évitez le mode JSON** : écriture créative, raisonnement ouvert, brainstorming, dissertations, génération de code, questions philosophiques, récits.',
          '**Alternative : l\'appel de fonction** quand il faut intégrer des outils et des workflows agentiques.',
          '**Alternative : le prompt avec schéma** quand vous avez besoin de souplesse, travaillez avec des modèles open source ou n\'exigez pas de garantie côté API.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: 'Quand utiliser la sortie structurée ?',
        content: [
          '**La sortie structurée est utile dans trois grands cas, quand il vous faut des résultats lisibles par une machine :**',
        ],
        items: [
          '**API et intégrations** : injectez la sortie du LLM dans des bases de données, CRM ou tableaux de bord. Une structure fixe réduit les erreurs d\'analyse et le nettoyage manuel.',
          '**Automatisation et workflows** : déclenchez des actions selon des champs comme la priorité ou la catégorie. Un schéma rend ces champs prévisibles pour la logique conditionnelle.',
          '**Pipelines de données** : traitez des documents, e-mails ou journaux en lot. Exemple : extraire les métadonnées de 10 000 articles dans une base consultable.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: 'Comment utiliser la sortie structurée et le mode JSON',
        numberedItems: [
          '**Utilisez la sortie contrainte par schéma quand votre API ou votre moteur la propose (par exemple OpenAI, Claude, Gemini, Ollama, vLLM ou llama.cpp).** Le mode JSON seul ne vérifie pas vos champs. Exemple : extraire des fiches produit avec les clés name, price, description, rating.',
          '**Définissez explicitement votre schéma JSON, avec noms de champs, types et contraintes.** Exemple : { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }.',
          '**Fournissez un exemple de la structure JSON exacte attendue.** Exemple : { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. Un exemple est souvent plus parlant qu\'une description.',
          '**Pour les structures imbriquées (objets dans des tableaux), explicitez la hiérarchie.** Fournissez un exemple JSON complet ; voir ci-dessous.',
          '**Validez la sortie JSON avant de l\'utiliser en aval.** Vérifiez (1) la syntaxe, (2) les champs obligatoires, (3) les types de données, et gérez les erreurs d\'analyse.',
        ],
      },
      howToStep4Code: {
        content: [
          '**Voici un exemple JSON complet avec des tableaux imbriqués, montrant la hiérarchie attendue :**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Constrained Prompting](/fr/prompt-engineering/constrained-prompting) — imposer des formats de sortie et des budgets de tokens.',
          '[Cadre SPECS](/fr/prompt-engineering/specs-framework) — des prompts axés sur la spécification.',
          '[Le RAG expliqué](/fr/prompt-engineering/rag-explained) — combiner extraction structurée et recherche de données.',
          '[Chain of Thought](/fr/prompt-engineering/chain-of-thought-prompting) — raisonner étape par étape avant la sortie structurée.',
          '[Modèles de prompts](/fr/prompt-engineering/prompt-documentation-templates) — des patrons réutilisables.',
          '[Zero-shot ou few-shot](/fr/prompt-engineering/zero-shot-vs-few-shot) — quand les exemples améliorent la conformité JSON.',
          '[Prompts pour des données structurées fiables](/fr/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
        content: [
          '**Approfondissez avec ces sujets de prompt engineering :**',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Quelle est la différence entre la sortie structurée et le mode JSON ?', a: 'La sortie structurée désigne le fait de renvoyer des données dans un format fixe (listes, tableaux, paires clé-valeur ou JSON). Le mode JSON demande seulement un JSON valide. La sortie contrainte par schéma va plus loin et impose vos noms et types de champs.' },
          { q: 'Tous les LLM prennent-ils en charge le mode JSON ?', a: 'Non, et le type de prise en charge varie. OpenAI, Anthropic Claude et Google Gemini proposent une sortie contrainte par schéma sur les modèles compatibles. Pour les autres, consultez la documentation, utilisez un moteur local qui contraint la sortie ou demandez le format dans le prompt puis validez.' },
          { q: 'Comment imposer une réponse JSON uniquement sans mode JSON natif ?', a: 'Demandez explicitement un JSON valide uniquement, fournissez un schéma détaillé et des exemples, et interdisez tout texte hors du JSON. Validez ensuite, car rien ne garantit le format.' },
          { q: 'Que se passe-t-il si le modèle renvoie un JSON invalide ?', a: 'Analysez la réponse et, en cas d\'échec, vérifiez si elle a été tronquée ou refusée. Relancez avec une limite de tokens plus haute ou un prompt plus clair, ou envoyez le cas en revue manuelle.' },
          { q: 'Puis-je utiliser la sortie structurée pour des documents complexes ?', a: 'Oui. Découpez la tâche : extrayez d\'abord les champs clés, validez, puis transformez. Traiter les longs documents par morceaux améliore souvent la fiabilité.' },
          { q: 'Comment gérer des données manquantes ou ambiguës ?', a: 'Définissez le repli dans le schéma : chaîne vide, null ou un marqueur comme « unknown ». Ajoutez la consigne : en cas d\'ambiguïté ou d\'absence, renvoie null au lieu de deviner.' },
          { q: 'Le mode JSON est-il concerné par la conformité (RGPD, CCPA) ?', a: 'Le mode JSON est neutre en lui-même. La sortie structurée peut aider à tracer les données extraites et journalisées, mais elle ne rend pas le traitement conforme.' },
          { q: 'Comment tester des prompts en mode JSON ?', a: 'Testez des entrées variées : cas limites, données ambiguës et exemples réels. Vérifiez la validité du JSON, le schéma, les types et les valeurs. Fixez votre propre seuil avant la production.' },
          { q: 'Puis-je réutiliser un schéma avec différents modèles ?', a: 'Oui, avec prudence. Définissez le schéma une fois et testez-le sur chaque modèle ; les modèles anciens ou petits peuvent demander des ajustements. Documentez les différences.' },
          { q: 'Quel est le coût en performance du mode JSON ?', a: 'La première requête avec un nouveau schéma peut être plus lente. Anthropic met la grammaire compilée en cache pendant 24 heures après la dernière utilisation, et Perplexity annonce en général 10 à 30 secondes avant le premier token. PromptQuorum ne l\'a pas mesuré.' },
          { q: 'Un prompt en JSON est-il meilleur qu\'un prompt en texte normal ?', a: 'Pas pour toutes les tâches. Un schéma aide quand un programme lit la réponse : extraction, classification, routage. Pour expliquer, rédiger ou chercher des idées, le texte normal convient souvent mieux. Écrire le prompt en JSON n\'impose pas le format de sortie.' },
          { q: 'Quels fournisseurs d\'inférence prennent en charge la sortie structurée avec des modèles open source ?', a: 'Fireworks AI accepte le mode JSON, JSON Schema et des grammaires. OpenRouter ne prend en charge JSON Schema que sur certains points d\'accès. L\'Agent API de Perplexity accepte un JSON Schema dans response_format. Pour l\'IA locale, Ollama, vLLM, llama.cpp et LM Studio acceptent un schéma.' },
          { q: 'Comment empêcher un LLM d\'inventer des valeurs quand des données manquent ?', a: 'Autorisez null pour le champ et écrivez dans le prompt : renvoie null si le texte n\'indique pas la valeur. Vérifiez les valeurs importantes à la source, car une réponse conforme au schéma peut être inventée.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Structured Outputs d\'OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Sorties structurées de Claude](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Sortie structurée de Gemini](https://aistudio.google.com/docs/structured-output)',
          '[Sortie structurée de Mistral](https://docs.mistral.ai/capabilities/structured_output)',
          '[Sortie structurée de Fireworks](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Contrôle de sortie de l\'Agent API de Perplexity](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[Structured Outputs d\'OpenRouter](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Sorties structurées d\'Ollama](https://docs.ollama.com/capabilities/structured-outputs)',
          '[Sorties structurées de vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[Grammaires de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[Sortie structurée de LM Studio](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[Spécification JSON Schema](https://json-schema.org/specification)',
        ],
      },
    },
  },
  ja: {
    theme: 'テクニック',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-ja.webp',
    title: 'LLMの構造化出力：JSONモード、サンプル、使用タイミング',
    intro: '構造化出力とは、言語モデルに決まった形、多くはスキーマに沿ったJSONで回答させ、手作業の整形なしにソフトウェアが読めるようにすることです。OpenAI（Structured Outputs）、Anthropic Claude（output_config.format）、Google Gemini（スキーマ付きのresponse_format）は回答をスキーマに制約できます。JSONモード単体は有効なJSONを求めるだけなので、スキーマ設計とコード側の検証は引き続き重要です。',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10分読む',
    seoTitle: 'LLMの構造化出力とJSONモード：使用時期、サンプル、比較',
    metaDescription: '構造化出力・JSONモード・関数呼び出しの使い分け。APIと実行環境ごとの対応状況、例、スキーマ設計を解説します。',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: '構造化出力とは',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'JSONモードとは',
        anchor: '#what-json-mode-is',
      },
      {
        label: '構造化出力とJSONモードが重要な理由',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'JSONモード対関数呼び出し対スキーマプロンプティング',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: '例：自由テキスト対構造化JSON',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: '構造化出力とJSONモードのベストプラクティス',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'APIと実行環境ごとの構造化出力対応',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: 'リクエストが失敗しやすいスキーマのルール',
        anchor: '#schema-rules',
      },
      {
        label: '規制環境における構造化出力',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: 'JSONモードと代替手段の使い分け',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: '構造化出力はいつ使うべきか',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: '構造化出力とJSONモードの使い方',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: '関連読み物',
        anchor: '#related-reading',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: 'ソース',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**構造化出力は、言語モデルを強制して、定義済みフォーマット（JSONなど）でデータを返す方法です。** 自由形式のテキストとは異なり、ダウンストリームツールが手動クリーンアップなしで処理できる厳密なフィールド名、データタイプ、スキーマを強制します。',
        ],
      },
      exampleBlock: {
        content: [
          'JSON形式での構造化出力の簡単な例を次に示します。',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**重要なポイント：構造化出力について知っておくべきことが：**',
        ],
        items: [
          '**信頼性の向上**：スキーマによりフィールド名と型が固定され、手作業の整形が減ります。',
          '**自動化**：優先度、カテゴリ、緊急度などの抽出フィールドで条件分岐できます。',
          '**API連携**：検証済みの出力は整形し直さずにデータベースやCRMに渡せます。',
          '**JSONモードはスキーマ強制ではありません**：パース可能なJSONを目指すもので、フィールドまで守らせるにはスキーマ制約出力が必要です。',
          '**決定的なタスク向き**：API、自動化、データパイプライン。創作には自由文が適します。',
          '**必ず検証**：途中で切れた回答や拒否で形式が崩れることがあり、構造が正しくても値が誤る場合があります。',
          '**提供元ごとにテスト**：対応するスキーマのキーワードはAPIやローカル環境で異なります。',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: '構造化出力とは',
        snippets: [
          { type: 'in-one-sentence', text: '構造化出力とは、リスト・テーブル・JSON のように項目名と型が定まったスキーマにモデルを従わせることであり、後続のツールが手作業の整形なしに結果を処理できるようにする手法です。' },
          { type: 'in-plain-terms', text: '自由な文章は人が読むには快適でも、プログラムが扱うには厄介です。スキーマを与えると、回答はデータベースがそのまま受け取れる形になります。毎回文字列を探して切り分ける必要はなくなります。' },
        ],
        content: [
          '**構造化出力とは、モデルに固定スキーマ（リスト、テーブル、JSONなど）に従うよう要求することです。** 自由形式の段落の代わりに、フィールド、タイプ、許可された値を定義します。',
          '構造化出力はいくつかの形式をとることができます：',
        ],
        items: [
          '固定数のアイテムを含むブレットリスト。',
          '特定の列を持つMarkdownテーブル。',
          '単純な属性のキーと値のペア。',
          '事前定義されたキーを持つ完全なJSONオブジェクトまたは配列。',
        ],
      },
      structuredGoal: {
        content: [
          '目標は常に同じです：あいまいな説明を予測可能な形に変換することです。',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'JSONモードとは',
        content: [
          '**JSONモードは構造化出力のより厳密な形で、モデルに有効なJSONだけを返すよう指示または設定します。** 対象は構文であり、フィールド名や型ではありません。それには、Structured Outputsと呼ばれることの多いスキーマ制約出力が必要です。',
          '典型的なJSONスキーマは次のようになります：',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          'このスキーマをプロンプトに反映し、モデルにそれを入力するよう要求します。一部のプラットフォームはJSON のみの応答を強制する特別な設定またはAPIも提供します。',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: '構造化出力とJSONモードが重要な理由',
        content: [
          '**構造化出力とJSONモードが重要な理由は、言語モデルを単なるチャットアシスタントではなく、より大きなシステムのコンポーネントに変換できるためです。** 出力が予測可能な場合、以下を実行できます：',
        ],
        items: [
          'データベース、CRM、分析ツールに結果を直接供給します。',
          'モデル出力フィールド（優先度、ステータス、信頼度）に基づいてアクションをトリガーします。',
          'カード、テーブル、ダッシュボードにモデル結果を表示するUIを構築します。',
        ],
      },
      debuggingBenefit: {
        content: [
          'また、プロンプトのデバッグも容易になります。構造が壊れていれば、問題は漠然とした「品質」の次元ではなく、プロンプトかスキーマにあると分かるからです。',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'JSONモード対関数呼び出し対スキーマプロンプティング',
        content: [
          '**LLMから構造化出力を得る方法は4つあり、保証する内容が異なります。**',
        ],
        items: [
          '**スキーマ制約出力**：APIや実行環境が回答をJSON Schemaに制限します。向いている用途：本番の抽出やパイプライン。',
          '**JSONモード**：有効なJSONを返しますが、フィールド名や型は確認されません。向いている用途：単純なデータ。',
          '**関数呼び出し**：モデルが関数を選び、引数をJSONで渡します。向いている用途：ツール利用やエージェント。関数スキーマが必要です。',
          '**スキーマプロンプティング**：指示と例だけの方法です。独自形式やスキーマ設定のないモデル向けで、形式は強制されません。',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: '例：自由テキスト対構造化JSON',
        content: [
          '**同じタスクに対して自由形式のプロンプトと構造化JSONプロンプトを比較すると、違いが明確になります。** ここでは、顧客メールを分類および要約します。',
          '**[悪いプロンプト]**',
          '"この顧客メールを読んで、彼らが欲しいものを要約してください。"',
          '**[良いプロンプト - JSONモード]**',
          '"あなたはカスタマーサポートアシスタントです。"',
          '「良い」バージョンはスキーマ、有効な値、およびJSONのみの要件を定義します。',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: '構造化出力とJSONモードのベストプラクティス',
        content: [
          '**信頼性の高い構造化出力を取得するには、プロンプトで明示的、一貫性があり、厳密である必要があります。** 抽出データを社外インフラに出せない場合、同じ JSON モードのパターンはオンプレミスのベクトルストアでもそのまま機能します。デプロイテンプレートは、[業務データのためのローカル RAG](/ja/power-local-llm/local-rag-for-private-business-data)を参照してください。',
        ],
        items: [
          '予期するスキーマを正確に表示します。',
          '列挙の許可値を含めます。',
          'JSON（または構造）のみを返す必要があることを明確に宣言してください。',
          '短くて曖昧でないキー名を使用します。',
          'タスクが複雑または機密の場合は、有効な出力の例を追加します。',
          'ネストされた構造については、段階的に構築し、実際の入力でテストしてください。',
        ],
      },
      practicesAddendum: {
        content: [
          'それでも書式の問題が残る場合は、「確信が持てないときは推測せず、フィールドを空文字列のままにしてください」といった簡単な指示を追加できます。構造化出力は、抽出したデータのファクトチェックのために[RAG（検索拡張生成）](/ja/prompt-engineering/rag-explained)と組み合わせると最も効果的です。抽出したデータをプライベートなインフラ内に留める必要がある場合、同じJSONモードのパターンをオンプレミスのベクトルストアに接続できます。デプロイテンプレートについては[業務データ向けのローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)をご覧ください。',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'APIと実行環境ごとの構造化出力対応',
        content: [
          '**主要なAPIとローカル実行環境の多くはJSON Schemaを受け付けますが、指定するフィールドと強制する範囲が異なります。** 内容は各社の公式ドキュメントに基づきます。PromptQuorumは準拠率を測定していません。',
        ],
        columns: [
          'API・実行環境',
          '指定するフィールド',
          '注意点',
        ],
        rows: [
          { 'API・実行環境': 'OpenAI API', '指定するフィールド': 'text.format / response_format: json_schema', '注意点': '全キーをrequired、additionalPropertiesはfalse' },
          { 'API・実行環境': 'Anthropic Claude API', '指定するフィールド': 'output_config.format: json_schema', '注意点': '再帰スキーマは非対応' },
          { 'API・実行環境': 'Google Gemini API', '指定するフィールド': 'response_format: mime_type + schema', '注意点': 'JSON Schemaの一部に対応' },
          { 'API・実行環境': 'Mistral API', '指定するフィールド': 'JSON mode / custom structured outputs', '注意点': 'JSONモードではプロンプトでもJSONを指示' },
          { 'API・実行環境': 'Fireworks AI', '指定するフィールド': 'response_format: json_object, json_schema, grammar', '注意点': '途中で切れると無効なJSONになり得る' },
          { 'API・実行環境': 'Perplexity Agent API', '指定するフィールド': 'response_format: json_schema', '注意点': '新しいスキーマの初回は遅くなる' },
          { 'API・実行環境': 'OpenRouter', '指定するフィールド': 'response_format / text.format: json_schema', '注意点': 'エンドポイントごとに対応が異なる' },
          { 'API・実行環境': 'Ollama', '指定するフィールド': 'format: "json" / JSON schema', '注意点': 'Ollama Cloudは構造化出力に非対応' },
          { 'API・実行環境': 'vLLM', '指定するフィールド': 'response_format / structured_outputs', '注意点': '旧guided_*フィールドは廃止' },
          { 'API・実行環境': 'llama.cpp server', '指定するフィールド': 'json_schema / response_format', '注意点': 'スキーマはプロンプトに追加されない' },
          { 'API・実行環境': 'LM Studio', '指定するフィールド': 'response_format: json_schema', '注意点': 'ローカルサーバーの起動が必要' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: 'リクエストが失敗しやすいスキーマのルール',
        content: [
          '**あるAPIで通るスキーマが、別のAPIでは拒否されたり一部無視されたりします。公開前に次の点を確認してください。**',
        ],
        items: [
          '**OpenAIのstrictモード**：すべてのプロパティを`required`に入れ、`additionalProperties: false`を指定し、任意項目はnull許容にします。ルートはオブジェクトです。',
          '**Claude**：再帰スキーマは非対応で、生のAPIリクエストでは`minimum`や`maxLength`などは強制されません。',
          '**Gemini**：`minLength`、`maxLength`、`uniqueItems`などは無視され、複雑すぎるスキーマは400エラーになります。',
          '**打ち切りと拒否**：パース前に終了理由を確認してください。トークン上限で切れたJSONは無効になり得ます。',
          '**値**：スキーマが決めるのは形であり、正しさではありません。型が合っていても誤りはあります。',
          '**llama.cpp**：スキーマはプロンプトに追加されないため、指示文にもフィールドを書いてください。',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: '規制環境における構造化出力',
        content: [
          '**構造化出力は項目が揃うため記録や確認がしやすく、規制業種で役立ちます。ただし、それだけで法令に適合するわけではありません。** 論点は地域で異なります。',
        ],
        items: [
          '**日本（METIのAIガイドライン、個人情報保護法）**：文書化したスキーマは、何のためにどのデータを抽出するかの説明に役立ちます。',
          '**EU（GDPR、AI法）**：個人データを含む項目をスキーマで示せば、記録、削除請求、影響評価の助けになります。',
          '**中国（CAC規則、データ安全法）**：ラベル付きの項目は社内のデータ分類に役立ちます。最新の規則は専門家に確認してください。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        content: [
          '**構造化出力とJSONモードを実装する際は、次のよくある誤りを避けてください。**',
        ],
        items: [
          '**曖昧なスキーマ**：スキーマを定義せずに「要点を抽出して」と指示すると、出力が一貫しません。フィールド名、型、制約を必ず正確に指定してください。',
          '**例の不足**：スキーマの説明だけでは解釈の余地が残ります。特にスキーマ強制がない場合は、正しい出力例を1〜3件示してください。',
          '**出力を検証しない**：モデルが常に有効なJSONを返すと想定すると、本番環境でパースエラーが発生します。必ず検証し、パース失敗を適切に処理してください。',
          '**エッジケースを扱わない**：欠損、曖昧、範囲外となりうるフィールドには、フォールバック動作（null、空文字列、既定値）を定義しておく必要があります。',
          '**簡単な入力でしかテストしない**：実世界のデータは雑然としています。不完全なメール、特殊文字、複数言語の混在、非常に長い入力といったエッジケースでスキーマをテストしてください。',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'JSONモードと代替手段の使い分け',
        content: [
          '**コードが回答に依存する場合は構造化出力を使います。** 厳密なフィールドにはスキーマ強制、有効なJSONで足りる場合はJSONモード、創作には自由文を選びます。',
        ],
        items: [
          '**✓ スキーマまたはJSONモードを使う**：自動化パイプライン、API連携、データ抽出、分類、回答を検証する本番システム。',
          '**✗ JSONモードを避ける場面**：クリエイティブライティング、自由な推論、ブレインストーミング、エッセイ、コード生成（function callingの方が適切）、哲学的な問い、物語コンテンツ。',
          '**代替手段：function calling** — ツール連携やエージェント的ワークフローが必要な場合に使います（モデルが呼び出す関数を選択します）。',
          '**代替手段：スキーマプロンプティング** — 柔軟性が必要な場合、オープンソースモデルを使う場合、APIレベルの保証が不要な場合に使います。',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: '構造化出力はいつ使うべきか',
        content: [
          '**構造化出力が真価を発揮するのは主に3つの場面です。決定論的で機械可読な結果が必要なときに使ってください。**',
        ],
        items: [
          '**APIと連携**：LLMの出力をデータベース、CRM、ダッシュボードへ渡します。固定した構造はパースエラーと手作業を減らします。',
          '**自動化とワークフロー**：優先度、緊急度、カテゴリなどのフィールドで処理を起動します。スキーマがあれば条件分岐で扱う項目が予測しやすくなります。',
          '**データパイプライン**：大量のデータ（文書、メール、ログ）を大規模に処理します。一貫したスキーマにより、バッチ処理、検証、エラー処理が可能になります。例：1万件の研究論文からメタデータを抽出し、検索可能なデータベースに格納する。',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: '構造化出力とJSONモードの使い方',
        numberedItems: [
          '**APIや実行環境が対応していれば、スキーマ制約出力を使います（例：OpenAI、Claude、Gemini、Ollama、vLLM、llama.cpp）。** JSONモードだけではフィールドは確認されません。例：name、price、description、ratingのキーで商品情報を抽出します。',
          '**JSONスキーマを明示的に定義し、フィールド名、データ型、制約を含めてください。** 例：{ "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }。',
          '**欲しいJSON構造そのものの例を示してください。** 例：{ "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }。例はスキーマの説明よりも強力です。',
          '**入れ子構造（配列内のオブジェクト）では、階層を明示してください。** 入れ子の配列を含む完全なJSONの例を示します。下記の例をご覧ください。',
          '**下流システムで使う前にJSON出力を検証してください。** 返ってきたJSONをパースし、次を確認します。（1）JSON構文として有効か、（2）必須フィールドがすべて存在するか、（3）データ型が期待どおりか。パースエラーは適切に処理してください。',
        ],
      },
      howToStep4Code: {
        content: [
          '**以下は入れ子の配列を含む完全なJSONの例で、正しい階層を示しています。**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連読み物',
        items: [
          '[制約付きプロンプト](/ja/prompt-engineering/constrained-prompting) — 特定の出力フォーマットを強制します。',
          '[SPECSフレームワーク](/ja/prompt-engineering/specs-framework) — 仕様重視のプロンプト。',
          '[RAG説明](/ja/prompt-engineering/rag-explained) — 構造化抽出とデータ取得を組み合わせます。',
          '[思考の連鎖](/ja/prompt-engineering/chain-of-thought-prompting) — ステップバイステップで理由を述べます。',
          '[プロンプトテンプレート](/ja/prompt-engineering/prompt-documentation-templates) — 再利用可能なテンプレート。',
          '[ゼロショット対フューショット](/ja/prompt-engineering/zero-shot-vs-few-shot) — 例がJSON準拠を改善するとき。',
          '[信頼性の高い構造化データのプロンプト](/ja/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: '構造化出力とJSONモードの違いは何ですか？', a: '構造化出力は、リスト、表、キーと値の組、JSONなど決まった形式でデータを返す考え方全般です。JSONモードは有効なJSONだけを求めます。スキーマ制約出力はさらに、フィールド名と型まで守らせます。' },
          { q: 'すべてのLLMがJSONモードをサポートしていますか？', a: 'いいえ。対応の種類もさまざまです。OpenAI、Anthropic Claude、Google Geminiは対応モデルでスキーマ制約出力を提供しています。その他のモデルはドキュメントを確認し、出力を制約できるローカル環境を使うか、プロンプトで形式を指示して検証してください。' },
          { q: 'ネイティブJSONモードなしでJSON応答のみを強制するにはどうすればよいですか？', a: 'プロンプトで「有効なJSONのみを出力」と明記し、詳しいスキーマと例を示し、JSON以外の文章を含めないよう指示します。形式は強制されないため、結果は必ず検証してください。' },
          { q: 'モデルが無効なJSONを返す場合はどうなりますか？', a: 'パースに失敗したら、回答が途中で切れたか拒否されたかを確認します。トークン上限を上げるかプロンプトを明確にして再試行するか、手動確認に回します。' },
          { q: '複雑なドキュメントに構造化出力を使用できますか？', a: 'はい。タスクを分割し、まず主要な項目を抽出して検証し、必要に応じて下流システム向けに変換します。大きな文書は分割して処理すると安定しやすくなります。' },
          { q: '欠落しているまたは曖昧なデータを処理するにはどうすればよいですか？', a: 'スキーマで代替の動作を定義します（空文字列、null、「unknown」などの目印）。「値が曖昧または欠けている場合は推測せずnullを使う」と指示してください。' },
          { q: 'JSONモードは規制遵守に影響を受けますか？', a: 'JSONモード自体は中立です。構造化出力は抽出・記録したデータの把握に役立ちますが、処理が法令に適合することを保証しません。' },
          { q: 'JSONモードプロンプトをテストするにはどうすればよいですか？', a: '境界的なケース、曖昧なデータ、実例など多様な入力で試します。JSONの有効性、スキーマ、型、値そのものを確認し、本番前に合格基準を自分で決めてください。' },
          { q: 'さまざまなモデル全体でスキーマを再利用できますか？', a: 'はい、ただし注意が必要です。スキーマを一度定義して各モデルでテストします。古いモデルや小さいモデルではプロンプトの調整が必要な場合があります。違いは記録してください。' },
          { q: 'JSONモードのパフォーマンスコストは何ですか？', a: '新しいスキーマを使う初回リクエストは遅くなる場合があります。Anthropicはコンパイルした文法を最後の利用から24時間キャッシュし、Perplexityは最初のトークンまで通常10〜30秒の遅延があるとしています。PromptQuorumは測定していません。' },
          { q: 'JSONプロンプトは通常のテキストプロンプトより優れていますか？', a: 'どんな作業でもとは限りません。抽出、分類、振り分けのようにプログラムが回答を読む場合はスキーマが役立ちます。説明、下書き、アイデア出しは通常の文章の方が向いています。プロンプトをJSONで書いても出力形式は強制されません。' },
          { q: 'オープンソースモデルで構造化出力に対応する推論サービスはどれですか？', a: 'Fireworks AIはJSONモード、JSON Schema、文法制約に対応します。OpenRouterは一部のエンドポイントでのみJSON Schemaに対応します。PerplexityのAgent APIはresponse_formatでJSON Schemaを受け付けます。ローカルAIではOllama、vLLM、llama.cpp、LM Studioがスキーマに対応します。' },
          { q: 'データがないときにLLMが値を作り出すのを防ぐには？', a: 'その項目でnullを許可し、本文に値がなければnullを返すようプロンプトに書きます。スキーマに合う回答でも作り話の可能性があるため、重要な値は原文と照合してください。' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Claudeの構造化出力](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Geminiの構造化出力](https://aistudio.google.com/docs/structured-output)',
          '[Mistralの構造化出力](https://docs.mistral.ai/capabilities/structured_output)',
          '[Fireworksの構造化出力](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Perplexity Agent APIの出力制御](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[OpenRouterの構造化出力](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Ollamaの構造化出力](https://docs.ollama.com/capabilities/structured-outputs)',
          '[vLLMの構造化出力](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[llama.cppの文法制約](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[LM Studioの構造化出力](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[JSON Schema仕様](https://json-schema.org/specification)',
        ],
      },
    },
  },
  ko: {
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-ko.webp',
    title: 'LLM의 구조화된 출력: JSON 모드, 예시 및 사용 시점',
    intro: '구조화된 출력은 언어 모델이 정해진 형태, 보통 스키마를 따르는 JSON으로 답해 소프트웨어가 수작업 정리 없이 읽게 하는 것입니다. OpenAI(Structured Outputs), Anthropic Claude(output_config.format), Google Gemini(스키마를 지정한 response_format)는 답변을 스키마에 맞게 제한할 수 있습니다. JSON 모드만으로는 유효한 JSON을 요청할 뿐이므로 스키마 설계와 코드 검증은 여전히 중요합니다.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10분 분량',
    seoTitle: 'LLM 구조화 출력과 JSON 모드: 완전 가이드',
    metaDescription: '구조화된 출력, JSON 모드, 함수 호출은 언제 쓸까? API와 런타임별 지원, 예시, 스키마 설계를 정리했습니다.',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: '구조화된 출력이란',
        anchor: '#what-structured-output-is',
      },
      {
        label: 'JSON 모드란',
        anchor: '#what-json-mode-is',
      },
      {
        label: '구조화된 출력과 JSON 모드가 중요한 이유',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'JSON 모드 vs 함수 호출 vs 스키마 프롬프팅',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: '예시: 자유 텍스트 vs 구조화된 JSON',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: '구조화된 출력과 JSON 모드의 모범 사례',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: 'API·런타임별 구조화된 출력 지원',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: '요청을 실패시키는 스키마 규칙',
        anchor: '#schema-rules',
      },
      {
        label: '규제 환경에서의 구조화된 출력',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: '일반적인 실수',
        anchor: '#common-mistakes',
      },
      {
        label: 'JSON 모드 vs 대안 사용 시점',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: '구조화된 출력을 언제 사용해야 합니까?',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: '구조화된 출력과 JSON 모드 사용 방법',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: '관련 읽기',
        anchor: '#related-reading',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**구조화된 출력은 언어 모델이 사전 정의된 형식(예: JSON)으로 데이터를 반환하도록 강제하는 방법으로, 신뢰할 수 있는 파싱, 자동화 및 소프트웨어 시스템 통합을 가능하게 합니다.** 자유 형식 텍스트와 달리 다운스트림 도구가 수동 정리 없이 처리할 수 있는 엄격한 필드 이름, 데이터 유형 및 스키마를 강제합니다.',
        ],
      },
      exampleBlock: {
        content: [
          '다음은 JSON 형식의 구조화된 출력의 간단한 예시입니다:',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**핵심 내용 — 구조화된 출력에 대해 알아야 할 사항:**',
        ],
        items: [
          '**신뢰성 향상**: 스키마가 필드 이름과 타입을 고정해 수작업 정리를 줄입니다.',
          '**자동화**: 우선순위, 범주, 긴급도 같은 추출 필드로 조건 분기를 할 수 있습니다.',
          '**API 연동**: 검증된 출력은 재가공 없이 데이터베이스, CRM, 업무 시스템에 전달됩니다.',
          '**JSON 모드는 스키마 강제가 아닙니다**: 파싱 가능한 JSON이 목표이며, 필드까지 지키려면 스키마 제약 출력이 필요합니다.',
          '**결정적 작업에 적합**: API, 자동화, 데이터 파이프라인. 창작에는 일반 텍스트가 낫습니다.',
          '**항상 검증**: 잘린 답변이나 거절은 형식을 깨뜨릴 수 있고, 구조가 맞아도 값이 틀릴 수 있습니다.',
          '**제공업체별 테스트**: 지원하는 스키마 키워드는 API와 로컬 런타임마다 다릅니다.',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: '구조화된 출력이란',
        snippets: [
          { type: 'in-one-sentence', text: '구조화된 출력이란 리스트, 표, 또는 필드명과 타입이 정해진 JSON처럼 고정된 스키마를 모델이 따르도록 요구하여, 후속 도구가 수작업 정리 없이 결과를 처리할 수 있게 하는 방식입니다.' },
          { type: 'in-plain-terms', text: '자유로운 문장은 사람이 읽기에는 좋지만 프로그램이 다루기에는 고약합니다. 스키마를 지정하면 답변이 데이터베이스가 그대로 받아들일 수 있는 형태가 되며, 매번 문자열을 찾아 뜯어낼 필요가 없어집니다.' },
        ],
        content: [
          '**구조화된 출력은 다운스트림 도구가 결과를 안정적으로 파싱할 수 있도록 모델에 목록, 표 또는 JSON과 같은 고정된 스키마를 따르도록 요청하는 것을 의미합니다.** 자유 형식 단락 대신 필드, 유형 및 허용된 값을 정의합니다.',
          '구조화된 출력은 여러 형태를 취할 수 있습니다:',
        ],
        items: [
          '고정된 수의 항목이 있는 글머리 기호 목록.',
          '특정 열이 있는 Markdown 표.',
          '단순 속성을 위한 키-값 쌍.',
          '사전 정의된 키가 있는 완전한 JSON 객체 또는 배열.',
        ],
      },
      structuredGoal: {
        content: [
          '목표는 항상 동일합니다: 모호한 설명("회의에 대한 몇 가지 메모")을 예측 가능한 형태("제목, 날짜, 참석자, 결정사항, 위험요소")로 변환하는 것입니다.',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: 'JSON 모드란',
        content: [
          '**JSON 모드는 모델이 유효한 JSON만 반환하도록 지시하거나 설정하는, 더 엄격한 구조화된 출력입니다.** 대상은 문법이며 필드 이름이나 타입이 아닙니다. 이를 위해서는 흔히 Structured Outputs라고 부르는 스키마 제약 출력이 필요합니다.',
          '일반적인 JSON 스키마는 다음과 같습니다:',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          '프롬프트에 해당 스키마를 반영하고 모델에 채우도록 요청합니다. 일부 플랫폼은 추가 주석을 줄이기 위해 JSON 전용 응답을 강제하는 특수 설정 또는 API도 제공합니다.',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: '구조화된 출력과 JSON 모드가 중요한 이유',
        content: [
          '**구조화된 출력과 JSON 모드가 중요한 이유는 단순한 채팅 도우미가 아닌 더 큰 시스템의 구성 요소로 언어 모델을 변환할 수 있기 때문입니다.** 출력이 예측 가능하면 다음을 수행할 수 있습니다:',
        ],
        items: [
          '결과를 데이터베이스, CRM 또는 분석 도구에 직접 제공합니다.',
          '`priority`, `status` 또는 `confidence`와 같은 필드를 기반으로 자동화를 트리거합니다.',
          '수동 포맷 없이 카드, 표 또는 대시보드에 모델 결과를 표시하는 UI를 구축합니다.',
        ],
      },
      debuggingBenefit: {
        content: [
          '또한 프롬프트 디버깅을 더 쉽게 만듭니다. 구조가 깨지면 문제가 프롬프트나 스키마에 있다는 것을 알 수 있으며, "품질"이라는 모호한 차원이 아닙니다.',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'JSON 모드 vs 함수 호출 vs 스키마 프롬프팅',
        content: [
          '**LLM에서 구조화된 출력을 얻는 방법은 네 가지이며, 보장하는 범위가 다릅니다.**',
        ],
        items: [
          '**스키마 제약 출력**: API나 런타임이 답변을 JSON Schema로 제한합니다. 적합한 용도: 운영 환경의 추출과 파이프라인.',
          '**JSON 모드**: 유효한 JSON을 반환하지만 필드 이름과 타입은 확인하지 않습니다. 적합한 용도: 단순한 데이터.',
          '**함수 호출**: 모델이 함수를 고르고 인수를 JSON으로 전달합니다. 적합한 용도: 도구 사용과 에이전트. 함수 스키마가 필요합니다.',
          '**스키마 프롬프팅**: 지시와 예시만 사용합니다. 맞춤 형식이나 스키마 설정이 없는 모델에 적합하며 강제력은 없습니다.',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: '예시: 자유 텍스트 vs 구조화된 JSON',
        content: [
          '**동일한 작업에 대한 자유 형식 프롬프트와 구조화된 JSON 프롬프트를 비교하면 차이가 명확해집니다.** 여기서는 고객 이메일을 분류하고 요약합니다.',
          '**[나쁜 프롬프트]**',
          '"이 고객 이메일을 읽고 그들이 원하는 것을 요약하십시오."',
          '**[좋은 프롬프트 – JSON 모드]**',
          '"귀하는 고객 지원 담당자입니다. 아래 고객 이메일을 읽고 핵심 정보를 JSON 객체로 추출하십시오. 요구사항: 큰따옴표 키와 문자열 값을 사용하여 유효한 JSON만 출력하십시오. JSON 외부에 설명이나 추가 텍스트를 포함하지 마십시오. 값이 누락된 경우 빈 문자열을 사용하십시오. JSON 스키마: {\n  "issue_type": "string",\n  "urgency": "low | medium | high",\n  "summary": "string (최대 25 단어)",\n  "customer_sentiment": "negative | neutral | positive"\n} 고객 이메일: [이메일 텍스트 여기에 붙여넣기]"',
          '"좋은" 버전은 스키마, 유효한 값 및 JSON 전용 요구사항을 정의하여 출력을 파싱하고 다른 시스템에서 사용하기 쉽게 만듭니다.',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: '구조화된 출력과 JSON 모드의 모범 사례',
        content: [
          '**신뢰할 수 있는 구조화된 출력을 얻으려면 프롬프트에서 명시적이고 일관되며 엄격해야 합니다.** 몇 가지 관행이 많은 도움이 됩니다:',
        ],
        items: [
          '열거형에 대한 허용된 값을 포함하여 예상하는 정확한 스키마를 표시하십시오.',
          'JSON(또는 구조) 외에는 아무것도 반환되어서는 안 된다는 것을 명확히 명시하십시오.',
          '짧고 명확한 키 이름을 사용하십시오(예: `issue_type`, `urgency`, `summary`).',
          '작업이 복잡하거나 민감한 경우 유효한 출력의 예시를 추가하십시오.',
          '중첩된 구조의 경우 단계별로 구성하고 실제 입력으로 테스트하십시오.',
          '스키마를 프롬프트에 직접 인코딩하는 SPECS와 같은 명세 중심 프레임워크나 형식 제약이 있는 RTF를 사용하십시오.',
        ],
      },
      practicesAddendum: {
        content: [
          '여전히 포맷 문제가 발생하면 "확실하지 않은 경우 추측하는 대신 필드를 빈 문자열로 남겨두십시오."와 같은 간단한 지시사항을 추가할 수 있습니다. 구조화된 출력은 추출된 데이터를 팩트 체크하기 위한 RAG(검색 증강 생성)와 결합할 때 가장 잘 작동합니다. 추출된 데이터가 사내 인프라를 벗어날 수 없는 경우, 동일한 JSON 모드 패턴을 온프레미스 벡터 저장소에 연결할 수 있습니다.',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: 'API·런타임별 구조화된 출력 지원',
        content: [
          '**주요 API와 로컬 런타임 대부분은 JSON Schema를 받지만, 요청 필드와 강제 범위가 서로 다릅니다.** 내용은 각 업체 문서를 기준으로 하며, PromptQuorum은 준수율을 측정하지 않았습니다.',
        ],
        columns: [
          'API 또는 런타임',
          '요청 필드',
          '주의할 점',
        ],
        rows: [
          { 'API 또는 런타임': 'OpenAI API', '요청 필드': 'text.format / response_format: json_schema', '주의할 점': '모든 키 required, additionalProperties false' },
          { 'API 또는 런타임': 'Anthropic Claude API', '요청 필드': 'output_config.format: json_schema', '주의할 점': '재귀 스키마 미지원' },
          { 'API 또는 런타임': 'Google Gemini API', '요청 필드': 'response_format: mime_type + schema', '주의할 점': 'JSON Schema 일부만 지원' },
          { 'API 또는 런타임': 'Mistral API', '요청 필드': 'JSON mode / custom structured outputs', '주의할 점': 'JSON 모드는 프롬프트에도 JSON을 요청' },
          { 'API 또는 런타임': 'Fireworks AI', '요청 필드': 'response_format: json_object, json_schema, grammar', '주의할 점': '잘린 답변은 잘못된 JSON일 수 있음' },
          { 'API 또는 런타임': 'Perplexity Agent API', '요청 필드': 'response_format: json_schema', '주의할 점': '새 스키마의 첫 요청은 더 느림' },
          { 'API 또는 런타임': 'OpenRouter', '요청 필드': 'response_format / text.format: json_schema', '주의할 점': '엔드포인트마다 지원이 다름' },
          { 'API 또는 런타임': 'Ollama', '요청 필드': 'format: "json" / JSON schema', '주의할 점': 'Ollama Cloud는 구조화된 출력 미지원' },
          { 'API 또는 런타임': 'vLLM', '요청 필드': 'response_format / structured_outputs', '주의할 점': '기존 guided_* 필드는 제거됨' },
          { 'API 또는 런타임': 'llama.cpp server', '요청 필드': 'json_schema / response_format', '주의할 점': '스키마는 프롬프트에 추가되지 않음' },
          { 'API 또는 런타임': 'LM Studio', '요청 필드': 'response_format: json_schema', '주의할 점': '로컬 서버가 실행 중이어야 함' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: '요청을 실패시키는 스키마 규칙',
        content: [
          '**한 API에서 통과하는 스키마가 다른 API에서는 거부되거나 일부 무시될 수 있으므로 배포 전에 확인하십시오.**',
        ],
        items: [
          '**OpenAI strict 모드**: 모든 속성을 `required`에 넣고 `additionalProperties: false`를 지정하며 선택 필드는 null 허용으로 정의합니다. 루트는 객체여야 합니다.',
          '**Claude**: 재귀 스키마를 지원하지 않으며, 직접 API 요청에서는 `minimum`, `maxLength` 같은 키워드를 강제하지 않습니다.',
          '**Gemini**: `minLength`, `maxLength`, `uniqueItems` 같은 키워드는 무시되고, 지나치게 복잡한 스키마는 400 오류를 반환합니다.',
          '**잘림과 거절**: 파싱 전에 종료 이유를 확인하십시오. 토큰 한도에서 잘린 JSON은 유효하지 않을 수 있습니다.',
          '**값**: 스키마는 형태를 정할 뿐 정확성을 보장하지 않습니다. 타입이 맞아도 틀릴 수 있습니다.',
          '**llama.cpp**: 스키마가 프롬프트에 추가되지 않으므로 지시문에도 필드를 설명하십시오.',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: '규제 환경에서의 구조화된 출력',
        content: [
          '**구조화된 출력은 필드가 일정해 기록과 검토가 쉬워 규제 산업에 도움이 됩니다. 다만 그것만으로 시스템이 법을 준수하게 되지는 않습니다.** 지역별 쟁점은 다음과 같습니다.',
        ],
        items: [
          '**EU(GDPR, AI Act)**: 스키마에서 개인정보 필드를 표시하면 처리 기록, 삭제 요청, 영향 평가에 도움이 됩니다.',
          '**일본(METI AI 가이드라인, APPI)**: 문서화된 스키마는 어떤 데이터를 왜 추출하는지 설명하는 데 도움이 됩니다.',
          '**중국(CAC 규정, 데이터보안법)**: 라벨이 있는 필드는 내부 데이터 분류를 지원할 수 있습니다. 최신 규정은 전문가에게 확인하십시오.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '일반적인 실수',
        content: [
          '**구조화된 출력과 JSON 모드를 구현할 때 다음과 같은 빈번한 오류를 피하십시오:**',
        ],
        items: [
          '**모호한 스키마**: 스키마를 정의하지 않고 "핵심 포인트를 추출하십시오"라고 말하면 일관성 없는 출력이 발생합니다. 항상 정확한 필드 이름, 유형 및 제약 조건을 지정하십시오.',
          '**예시 부족**: 스키마 설명만으로는 해석의 여지가 남습니다. 특히 스키마 강제가 없다면 올바른 출력 예시를 1~3개 보여 주십시오.',
          '**출력 검증 실패**: 모델이 항상 유효한 JSON을 반환할 것이라고 가정하면 프로덕션에서 파싱 오류가 발생합니다. 항상 검증하고 파싱 실패를 우아하게 처리하십시오.',
          '**에지 케이스 미처리**: 누락되거나 모호하거나 범위를 벗어난 필드는 정의된 대체 동작(null, 빈 문자열 또는 기본값)이 있어야 합니다.',
          '**쉬운 입력으로만 테스트**: 실제 데이터는 지저분합니다. 에지 케이스로 스키마를 테스트하십시오: 불완전한 이메일, 특수 문자, 혼합 언어, 매우 긴 입력.',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: 'JSON 모드 vs 대안 사용 시점',
        content: [
          '**코드가 답변에 의존할 때 구조화된 출력을 사용하십시오.** 엄격한 필드에는 스키마 강제를, 유효한 JSON이면 충분할 때는 JSON 모드를, 창작에는 일반 텍스트를 선택합니다.',
        ],
        items: [
          '**✓ 스키마 또는 JSON 모드 사용**: 자동화 파이프라인, API 연동, 데이터 추출, 분류, 답변을 검증하는 운영 시스템.',
          '**✗ JSON 모드 피하기**: 창의적 글쓰기, 개방형 추론, 브레인스토밍, 에세이, 코드 생성(함수 호출이 더 나음), 철학적 질문, 서술적 콘텐츠.',
          '**대안: 함수 호출 사용** 도구 통합 및 에이전틱 워크플로우가 필요할 때(모델이 호출할 함수를 선택).',
          '**대안: 스키마 프롬프팅 사용** 유연성이 필요하거나 오픈 소스 모델을 사용하거나 API 수준 보장이 필요하지 않을 때.',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: '구조화된 출력을 언제 사용해야 합니까?',
        content: [
          '**구조화된 출력은 세 가지 주요 시나리오에서 빛을 발합니다. 결정론적이고 기계 판독 가능한 결과가 필요할 때 사용하십시오:**',
        ],
        items: [
          '**API 및 통합**: LLM 출력을 데이터베이스, CRM, 대시보드로 전달합니다. 고정된 구조는 파싱 오류와 수작업 정리를 줄입니다.',
          '**자동화 및 워크플로**: 우선순위, 긴급도, 범주 같은 필드로 작업을 실행합니다. 스키마가 있으면 조건 분기에서 필드를 예측하기 쉽습니다.',
          '**데이터 파이프라인**: 대규모로 대량 데이터(문서, 이메일, 로그)를 처리합니다. 일관된 스키마는 배치 처리, 검증 및 오류 처리를 가능하게 합니다. 예시: 10,000개의 연구 논문에서 메타데이터를 검색 가능한 데이터베이스로 추출.',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: '구조화된 출력과 JSON 모드 사용 방법',
        numberedItems: [
          '**API나 런타임이 지원하면 스키마 제약 출력을 사용하십시오(예: OpenAI, Claude, Gemini, Ollama, vLLM, llama.cpp).** JSON 모드만으로는 필드가 확인되지 않습니다. 예: name, price, description, rating 키로 제품 정보를 추출합니다.',
          '**필드 이름, 데이터 유형 및 제약 조건을 포함하여 JSON 스키마를 명시적으로 정의하십시오.** 예시: { "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }.',
          '**원하는 정확한 JSON 구조의 예시를 제공하십시오.** 예시: { "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }. 예시는 스키마 설명보다 더 강력합니다.',
          '**중첩된 구조(배열 내의 객체)의 경우 계층 구조에 대해 명시적으로 설명하십시오.** 중첩된 배열을 포함한 완전한 JSON 예시를 제공하십시오.',
          '**다운스트림 시스템에서 사용하기 전에 JSON 출력을 검증하십시오.** 반환된 JSON을 파싱하고 확인하십시오: (1) 유효한 JSON 문법, (2) 모든 필수 필드 존재, (3) 데이터 유형이 예상과 일치. 파싱 오류를 우아하게 처리하십시오.',
        ],
      },
      howToStep4Code: {
        content: [
          '**다음은 올바른 계층 구조를 보여주는 중첩된 배열이 있는 완전한 JSON 예시입니다:**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        content: [
          '**관련 프롬프트 엔지니어링 주제로 지식을 확장하십시오:**',
        ],
        items: [
          '[제약 프롬프팅](/ko/prompt-engineering/constrained-prompting) — 특정 출력 형식 및 토큰 예산을 강제합니다.',
          '[SPECS 프레임워크](/ko/prompt-engineering/specs-framework) — 신뢰할 수 있는 모델 동작을 위한 명세 중심 프롬프트.',
          '[RAG 설명](/ko/prompt-engineering/rag-explained) — 구조화된 추출과 실시간 데이터 검색을 결합합니다.',
          '[Chain of Thought](/ko/prompt-engineering/chain-of-thought-prompting) — 구조화된 출력을 반환하기 전에 단계별로 추론합니다.',
          '[프롬프트 템플릿](/ko/prompt-engineering/prompt-documentation-templates) — 일반적인 구조화된 출력 작업을 위한 재사용 가능한 패턴.',
          '[Zero-Shot vs Few-Shot](/ko/prompt-engineering/zero-shot-vs-few-shot) — 예시(few-shot)가 JSON 준수를 향상시키는 시점 이해.',
          '[신뢰할 수 있는 구조화 데이터를 위한 프롬프트](/ko/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '구조화된 출력과 JSON 모드의 차이는 무엇입니까?', a: '구조화된 출력은 목록, 표, 키-값 쌍, JSON처럼 정해진 형식으로 데이터를 반환하는 넓은 개념입니다. JSON 모드는 유효한 JSON만 요청합니다. 스키마 제약 출력은 한 걸음 더 나아가 필드 이름과 타입까지 맞춥니다.' },
          { q: '모든 LLM이 JSON 모드를 지원합니까?', a: '아닙니다. 지원 방식도 다릅니다. OpenAI, Anthropic Claude, Google Gemini는 지원 모델에서 스키마 제약 출력을 제공합니다. 다른 모델은 문서를 확인하거나, 출력을 제한하는 로컬 런타임을 쓰거나, 프롬프트로 형식을 요청한 뒤 검증하십시오.' },
          { q: '기본 JSON 모드 없이 JSON 전용 응답을 강제하는 방법은 무엇입니까?', a: '프롬프트 엔지니어링을 사용하십시오: (1) "유효한 JSON만 출력"을 명시적으로 선언, (2) 상세한 스키마와 예시 제공, (3) "JSON 외부에 텍스트를 포함하지 마십시오"와 같은 지시사항 추가. 아무것도 형식을 강제하지 않으므로 결과를 검증하십시오.' },
          { q: '모델이 유효하지 않은 JSON을 반환하면 어떻게 됩니까?', a: '파싱하고 실패하면 답변이 잘렸거나 거절되었는지 확인합니다. 토큰 한도를 높이거나 프롬프트를 명확히 해 다시 시도하고, 아니면 수동 검토로 넘기십시오.' },
          { q: '복잡한 문서에 구조화된 출력을 사용할 수 있습니까?', a: '예. 복잡한 작업을 단계로 나누십시오: 먼저 핵심 필드를 추출한 다음 검증하고 선택적으로 다운스트림 시스템으로 변환하십시오. 대용량 문서를 청크로 나누고 별도로 처리하면 신뢰성이 향상되는 경우가 많습니다.' },
          { q: '구조화된 출력에서 누락되거나 모호한 데이터를 처리하는 방법은 무엇입니까?', a: '스키마에서 대체 동작을 정의하십시오: 빈 문자열, null 값 또는 "unknown"과 같은 특수 마커를 사용하십시오. 지시사항을 추가하십시오: "값이 모호하거나 누락된 경우 추측하는 대신 null을 사용하십시오."' },
          { q: 'JSON 모드가 규정 준수(GDPR, CCPA)의 영향을 받습니까?', a: 'JSON 모드 자체는 중립적입니다. 구조화된 출력은 어떤 데이터를 추출하고 기록했는지 파악하는 데 도움이 되지만, 처리의 법 준수를 보장하지는 않습니다.' },
          { q: 'JSON 모드 프롬프트를 테스트하는 방법은 무엇입니까?', a: '경계 사례, 모호한 데이터, 실제 예시 등 다양한 입력으로 테스트하십시오. 유효한 JSON, 스키마, 타입, 값 자체를 확인하고 운영 전에 합격 기준을 직접 정하십시오.' },
          { q: '다양한 모델 간에 구조화된 출력 스키마를 재사용할 수 있습니까?', a: '예, 주의를 기울이십시오. 스키마를 한 번 정의하고 모델 간에 테스트하십시오. 이전 또는 소규모 모델에 대한 프롬프트 조정이 필요할 수 있습니다. 모델별 차이점과 성공률을 문서화하십시오.' },
          { q: 'JSON 모드의 성능 비용은 얼마입니까?', a: '새 스키마를 쓰는 첫 요청은 더 느릴 수 있습니다. Anthropic은 컴파일한 문법을 마지막 사용 후 24시간 캐시하고, Perplexity는 첫 토큰까지 보통 10~30초 지연된다고 안내합니다. PromptQuorum은 측정하지 않았습니다.' },
          { q: 'JSON 프롬프트가 일반 텍스트 프롬프트보다 낫습니까?', a: '모든 작업에서 그렇지는 않습니다. 추출, 분류, 라우팅처럼 프로그램이 답변을 읽을 때는 스키마가 유용합니다. 설명, 초안 작성, 아이디어 구상에는 보통 일반 텍스트가 낫습니다. 프롬프트를 JSON으로 작성해도 출력 형식이 강제되지는 않습니다.' },
          { q: '오픈 소스 모델의 구조화된 출력을 지원하는 추론 서비스는 무엇입니까?', a: 'Fireworks AI는 JSON 모드, JSON Schema, 문법 제약을 지원합니다. OpenRouter는 일부 엔드포인트에서만 JSON Schema를 지원합니다. Perplexity Agent API는 response_format으로 JSON Schema를 받습니다. 로컬 AI에서는 Ollama, vLLM, llama.cpp, LM Studio가 스키마를 받습니다.' },
          { q: '데이터가 없을 때 LLM이 값을 지어내지 않게 하려면 어떻게 합니까?', a: '해당 필드에 null을 허용하고, 본문에 값이 없으면 null을 반환하라고 프롬프트에 적으십시오. 스키마에 맞는 답변도 지어낸 것일 수 있으므로 중요한 값은 원문과 대조하십시오.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Claude 구조화된 출력](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Gemini 구조화된 출력](https://aistudio.google.com/docs/structured-output)',
          '[Mistral 구조화된 출력](https://docs.mistral.ai/capabilities/structured_output)',
          '[Fireworks 구조화된 출력](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Perplexity Agent API 출력 제어](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[OpenRouter 구조화된 출력](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Ollama 구조화된 출력](https://docs.ollama.com/capabilities/structured-outputs)',
          '[vLLM 구조화된 출력](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[llama.cpp 문법 제약](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[LM Studio 구조화된 출력](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[JSON Schema 사양](https://json-schema.org/specification)',
        ],
      },
    },
  },
  zh: {
    theme: '技术',
    designSkin: 'hub',
    heroImage: '/images/structured-output-json-mode-overview-hero-zh.webp',
    title: 'LLM中的结构化输出：JSON模式、示例及使用时机',
    intro: '结构化输出是让语言模型按固定格式回答（通常是符合模式的JSON），软件无需手工清理即可读取。OpenAI（Structured Outputs）、Anthropic Claude（output_config.format）和Google Gemini（带模式的response_format）都能按模式约束回答。单独的JSON模式只要求有效JSON，因此模式设计和代码端校验仍然重要。',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '10分钟阅读',
    seoTitle: 'LLM中的结构化输出和JSON模式：何时使用、示例和比较',
    metaDescription: '结构化输出、JSON模式与函数调用如何选择：按API和运行环境比较支持情况，附示例与模式设计要点。',
    educationalLevel: 'Intermediate',
    toc: [
      {
        label: '什么是结构化输出',
        anchor: '#what-structured-output-is',
      },
      {
        label: '什么是JSON模式',
        anchor: '#what-json-mode-is',
      },
      {
        label: '为什么结构化输出和JSON模式很重要',
        anchor: '#why-structured-output-and-json-mode-matter',
      },
      {
        label: 'JSON模式与函数调用与架构提示词',
        anchor: '#json-mode-vs-function-calling-vs-schema-prompting',
      },
      {
        label: '示例：自由文本与结构化JSON',
        anchor: '#example-free-text-vs-structured-json',
      },
      {
        label: '结构化输出和JSON模式的最佳做法',
        anchor: '#best-practices-for-structured-output-and-json-mode',
      },
      {
        label: '各API和运行环境的结构化输出支持',
        anchor: '#model-comparison-json-compliance-by-provider',
      },
      {
        label: '容易导致请求出错的模式规则',
        anchor: '#schema-rules',
      },
      {
        label: '受监管环境中的结构化输出',
        anchor: '#structured-output-in-regulated-environments',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '何时使用JSON模式而非其他方案',
        anchor: '#when-to-use-json-mode-vs-alternatives',
      },
      {
        label: '什么时候应该使用结构化输出',
        anchor: '#when-should-you-use-structured-output',
      },
      {
        label: '如何使用结构化输出和JSON模式',
        anchor: '#how-to-use-structured-output-and-json-mode',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '来源',
        anchor: '#sources',
      },
    ],
    sections: {
      definition: {
        content: [
          '**结构化输出是强制语言模型以预定义格式（如JSON）返回数据的一种方法。** 它不同于自由形式文本，在于它强制严格的字段名称、数据类型和架构，下游工具可以毫不费力地处理。',
        ],
      },
      exampleBlock: {
        content: [
          '以下是JSON格式的结构化输出的简单示例：',
        ],
        codeBlock: '{\n  "task": "summarize",\n  "title": "Quick AI Guide",\n  "summary": "This article explains structured output and JSON mode.",\n  "key_points": ["JSON enforces format", "Reduces parsing errors", "Enables automation"],\n  "audience_level": "intermediate",\n  "confidence": 0.95\n}',
        codeLanguage: 'json',
      },
      keyTakeaways: {
        isTldr: true,
        content: [
          '**关键点：关于结构化输出您需要了解的内容：**',
        ],
        items: [
          '**提高可靠性**：模式固定了字段名和类型，减少手工清理。',
          '**支持自动化**：优先级、类别、紧急程度等字段可驱动条件逻辑。',
          '**便于对接API**：通过校验的输出可直接写入数据库、CRM和业务系统。',
          '**JSON模式不等于模式约束**：它只追求可解析的JSON；要保证字段需使用模式约束输出。',
          '**适合确定性任务**：API、自动化和数据管道。创作类工作用自由文本。',
          '**务必校验**：回答被截断或拒答会破坏格式，结构正确的内容也可能值错误。',
          '**逐个供应商测试**：支持的模式关键字在各API和本地环境中不同。',
        ],
      },
      whatIsStructured: {
        id: 'what-structured-output-is',
        title: '什么是结构化输出',
        snippets: [
          { type: 'in-one-sentence', text: '结构化输出是指要求模型遵循固定的架构——列表、表格，或带有字段名与类型的 JSON——使下游工具无需人工清洗即可处理结果。' },
          { type: 'in-plain-terms', text: '自由文本适合人读，却让程序很难处理。有了架构，回答就变成数据库可以直接接收的东西，而不是每次都要靠字符串匹配去拆解的一段文字。' },
        ],
        content: [
          '**结构化输出意味着要求模型遵循固定的架构，例如列表、表格或JSON。** 而不是自由形式的段落，您定义字段、类型和允许的值。',
          '结构化输出可以采用多种形式：',
        ],
        items: [
          '具有固定项数的项目符号列表。',
          '具有特定列的Markdown表格。',
          '简单属性的键值对。',
          '具有预定义键的完整JSON对象或数组。',
        ],
      },
      structuredGoal: {
        content: [
          '目标始终是相同的：将模糊的描述转换为可预测的形式。',
        ],
      },
      whatIsJSON: {
        id: 'what-json-mode-is',
        title: '什么是JSON模式',
        content: [
          '**JSON模式是结构化输出的更严格形式：指示或配置模型只返回有效JSON。** 它针对语法，而不是你的字段名或类型；后者需要模式约束输出，常称为Structured Outputs。',
          '典型的JSON架构可能如下所示：',
        ],
        codeBlock: '{\n  "title": "string",\n  "summary": "string",\n  "tags": ["string"],\n  "priority": "low | medium | high"\n}',
        codeLanguage: 'json',
      },
      jsonModeApproach: {
        content: [
          '您在提示词中反映该架构，然后要求模型填充它。某些平台也提供强制仅JSON响应的特殊设置或API。',
        ],
      },
      whyItMatters: {
        id: 'why-structured-output-and-json-mode-matter',
        title: '为什么结构化输出和JSON模式很重要',
        content: [
          '**结构化输出和JSON模式很重要，因为它们使您能够将语言模型转变为更大系统的组件，而不仅仅是聊天助手。** 当输出是可预测的时，您可以：',
        ],
        items: [
          '直接将结果提供给数据库、CRM或分析工具。',
          '基于模型输出字段（优先级、状态、信心）触发自动化。',
          '构建显示卡片、表格或仪表板中模型结果的用户界面。',
        ],
      },
      debuggingBenefit: {
        content: [
          '它们还让提示词更容易调试。如果结构出错，你就知道问题出在提示词或架构上，而不是某个含糊的"质量"维度。',
        ],
      },
      jsonVsFunctionCalling: {
        id: 'json-mode-vs-function-calling-vs-schema-prompting',
        title: 'JSON模式与函数调用与架构提示词',
        content: [
          '**从LLM获得结构化输出有四种方法，各自保证的内容不同：**',
        ],
        items: [
          '**模式约束输出**：API或运行环境把回答限制在你的JSON Schema内。适合：生产环境的提取和管道。',
          '**JSON模式**：返回有效JSON，但不检查字段名和类型。适合：简单数据。',
          '**函数调用**：模型选择函数并以JSON给出参数。适合：工具调用和智能体。需要函数模式。',
          '**模式提示**：只靠指令和示例。适合：自定义格式和没有模式设置的模型。格式没有强制保证。',
        ],
      },
      example: {
        id: 'example-free-text-vs-structured-json',
        title: '示例：自由文本与结构化JSON',
        content: [
          '**当您比较免费文本提示词和结构化JSON提示词完成相同任务时，差异变得明显。** 在这里，我们对客户电子邮件进行分类和汇总。',
          '**[错误的提示词]**',
          '"阅读此客户电子邮件并总结他们想要什么。"',
          '**[正确的提示词 - JSON模式]**',
          '"您是一名客户支持助理。"',
          '"正确"版本定义架构、有效值和仅JSON要求。',
        ],
      },
      bestPractices: {
        id: 'best-practices-for-structured-output-and-json-mode',
        title: '结构化输出和JSON模式的最佳做法',
        content: [
          '**要获得可靠的结构化输出，您在提示词中需要明确、一致和严格。** 当抽取的数据不能离开自有基础设施时，同样的 JSON 模式做法也可以直接对接本地向量存储——要查看部署模板，请参阅[面向企业数据的本地 RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
        ],
        items: [
          '显示您期望的确切架构。',
          '声明仅应返回JSON或结构。',
          '使用简短、明确的键名称。',
          '当任务复杂或敏感时添加有效输出的示例。',
          '对于嵌套结构，逐步构建并使用真实输入进行测试。',
        ],
      },
      practicesAddendum: {
        content: [
          '如果仍然出现格式问题，可以加一条简单的指令，例如"如果不确定，请把该字段留为空字符串，不要猜测。"结构化输出与[RAG（检索增强生成）](/zh/prompt-engineering/rag-explained)结合使用效果最好，可用于核查抽取出的数据。当抽取的数据必须留在自有基础设施内时，同样的JSON模式可以直接对接本地部署的向量存储——部署模板请参阅[面向企业数据的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
        ],
      },
      modelComparison: {
        id: 'model-comparison-json-compliance-by-provider',
        title: '各API和运行环境的结构化输出支持',
        content: [
          '**主要API和本地运行环境大多接受JSON Schema，但请求字段和强制范围各不相同。** 内容来自各厂商文档；PromptQuorum未测试合规率。',
        ],
        columns: [
          'API或运行环境',
          '请求字段',
          '注意事项',
        ],
        rows: [
          { 'API或运行环境': 'OpenAI API', '请求字段': 'text.format / response_format: json_schema', '注意事项': '所有键须required；additionalProperties为false' },
          { 'API或运行环境': 'Anthropic Claude API', '请求字段': 'output_config.format: json_schema', '注意事项': '不支持递归模式' },
          { 'API或运行环境': 'Google Gemini API', '请求字段': 'response_format: mime_type + schema', '注意事项': '仅支持部分JSON Schema' },
          { 'API或运行环境': 'Mistral API', '请求字段': 'JSON mode / custom structured outputs', '注意事项': 'JSON模式下提示词中也要要求JSON' },
          { 'API或运行环境': 'Fireworks AI', '请求字段': 'response_format: json_object, json_schema, grammar', '注意事项': '被截断的回答可能是无效JSON' },
          { 'API或运行环境': 'Perplexity Agent API', '请求字段': 'response_format: json_schema', '注意事项': '新模式的首次请求较慢' },
          { 'API或运行环境': 'OpenRouter', '请求字段': 'response_format / text.format: json_schema', '注意事项': '支持情况因端点而异' },
          { 'API或运行环境': 'Ollama', '请求字段': 'format: "json" / JSON schema', '注意事项': 'Ollama Cloud不支持结构化输出' },
          { 'API或运行环境': 'vLLM', '请求字段': 'response_format / structured_outputs', '注意事项': '旧的guided_*字段已移除' },
          { 'API或运行环境': 'llama.cpp server', '请求字段': 'json_schema / response_format', '注意事项': '模式不会加入提示词' },
          { 'API或运行环境': 'LM Studio', '请求字段': 'response_format: json_schema', '注意事项': '需运行本地服务器' },
        ],
      },
      schemaRules: {
        id: 'schema-rules',
        title: '容易导致请求出错的模式规则',
        content: [
          '**一个API接受的模式，在另一个API上可能被拒绝或部分忽略，上线前请核对以下规则。**',
        ],
        items: [
          '**OpenAI严格模式**：所有属性列入`required`，设置`additionalProperties: false`，可选字段设为可空。根节点必须是对象。',
          '**Claude**：不支持递归模式，直接请求不会强制`minimum`或`maxLength`等关键字。',
          '**Gemini**：`minLength`、`maxLength`、`uniqueItems`等关键字会被忽略，过于复杂的模式返回400错误。',
          '**截断与拒答**：解析前检查停止原因；在token上限处截断的JSON可能无效。',
          '**数值**：模式只保证形状，不保证正确。类型对的字段仍可能错误。',
          '**llama.cpp**：模式不会加入提示词，指令中也要说明字段。',
        ],
      },
      regulatedEnvironments: {
        id: 'structured-output-in-regulated-environments',
        title: '受监管环境中的结构化输出',
        content: [
          '**结构化输出字段统一，便于记录和审查，在受监管行业很有帮助，但它本身并不能让系统合规。** 各地区关注点不同：',
        ],
        items: [
          '**中国（网信办规定、数据安全法）**：带标签的字段可辅助内部数据分类分级。现行规定请向专业人士确认。',
          '**欧盟（GDPR、AI法案）**：可在模式中标记含个人数据的字段，有助于处理记录、删除请求和影响评估。',
          '**日本（METI AI指南、APPI）**：有文档的模式有助于说明提取了哪些数据及用途。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        content: [
          '**在实施结构化输出和JSON模式时，请避免以下常见错误：**',
        ],
        items: [
          '**架构含糊**：只说"抽取要点"而不定义架构，会导致输出不一致。务必指定确切的字段名、类型和约束。',
          '**缺少示例**：只描述模式仍有理解空间。请给出1–3个有效输出示例，尤其在没有模式强制时。',
          '**不校验输出**：假定模型总会返回有效JSON，会在生产环境引发解析错误。务必校验，并妥善处理解析失败。',
          '**不处理边界情况**：可能缺失、含糊或超出范围的字段，必须定义好回退行为（null、空字符串或默认值）。',
          '**只用简单输入测试**：真实数据是杂乱的。请用边界情况测试你的架构：不完整的邮件、特殊字符、多语言混排、超长输入。',
        ],
      },
      whenToUseJsonMode: {
        id: 'when-to-use-json-mode-vs-alternatives',
        title: '何时使用JSON模式而非其他方案',
        content: [
          '**当代码依赖模型回答时，请使用结构化输出。** 字段要求严格时强制模式，任意有效JSON即可时用JSON模式，创作类工作用自由文本。',
        ],
        items: [
          '**✓ 使用模式或JSON模式**：自动化管道、API集成、数据提取、分类，以及会校验回答的生产系统。',
          '**✗ 避免JSON模式**：创意写作、开放式推理、头脑风暴、议论文、代码生成（function calling更合适）、哲学问题、叙事内容。',
          '**替代方案：function calling** —— 当你需要工具集成和智能体式工作流时使用（由模型选择调用哪个函数）。',
          '**替代方案：架构提示词** —— 当你需要灵活性、使用开源模型，或不需要API级别的保证时使用。',
        ],
      },
      whenToUseStructuredOutput: {
        id: 'when-should-you-use-structured-output',
        title: '什么时候应该使用结构化输出',
        content: [
          '**结构化输出主要在三种场景中大放异彩。当你需要确定性的、机器可读的结果时就用它：**',
        ],
        items: [
          '**API与集成**：把LLM输出接入数据库、CRM和仪表板。固定结构可减少解析错误和人工清洗。',
          '**自动化与工作流**：根据优先级、紧急程度或类别等字段触发操作。模式让条件逻辑所用字段更可预期。',
          '**数据流水线**：大规模处理批量数据（文档、邮件、日志）。一致的架构使批处理、校验和错误处理成为可能。示例：从1万篇研究论文中抽取元数据，存入可检索的数据库。',
        ],
      },
      howToStart: {
        id: 'how-to-use-structured-output-and-json-mode',
        title: '如何使用结构化输出和JSON模式',
        numberedItems: [
          '**如果API或运行环境支持，请使用模式约束输出（如OpenAI、Claude、Gemini、Ollama、vLLM或llama.cpp）。** 仅用JSON模式不会检查字段。示例：按name、price、description、rating键提取产品信息。',
          '**明确定义你的JSON架构，包括字段名、数据类型和约束。** 示例：{ "name": string, "price": number (≥ 0), "in_stock": boolean, "tags": array of strings }。',
          '**提供你想要的确切JSON结构的示例。** 示例：{ "issue": "memory leak", "severity": "critical", "suggested_fix": "...", "code_snippet": "..." }。示例比架构描述更有效。',
          '**对于嵌套结构（数组中的对象），请明确说明层级关系。** 提供一个完整的JSON示例，包含嵌套数组。参见下方示例。',
          '**在下游系统中使用之前，请先校验JSON输出。** 解析返回的JSON并检查：（1）JSON语法是否有效；（2）所有必填字段是否齐全；（3）数据类型是否符合预期。妥善处理解析错误。',
        ],
      },
      howToStep4Code: {
        content: [
          '**下面是一个包含嵌套数组的完整JSON示例，展示了正确的层级结构：**',
        ],
        codeBlock: '{\n  "articles": [\n    {\n      "title": "string",\n      "author": "string",\n      "citations": [\n        {\n          "title": "string",\n          "year": "number"\n        }\n      ]\n    }\n  ]\n}',
        codeLanguage: 'json',
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[约束提示词](/zh/prompt-engineering/constrained-prompting) — 强制特定的输出格式。',
          '[SPECS框架](/zh/prompt-engineering/specs-framework) — 规范专注的提示词。',
          '[RAG说明](/zh/prompt-engineering/rag-explained) — 结合结构化提取和数据检索。',
          '[思维链](/zh/prompt-engineering/chain-of-thought-prompting) — 逐步推理。',
          '[提示词模板](/zh/prompt-engineering/prompt-documentation-templates) — 可重复使用的模板。',
          '[零次对少次](/zh/prompt-engineering/zero-shot-vs-few-shot) — 何时示例改进JSON合规性。',
          '[可靠结构化数据的提示词](/zh/prompt-engineering/prompts-for-reliable-structured-data)',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '结构化输出和JSON模式之间有什么区别？', a: '结构化输出泛指按固定格式返回数据（列表、表格、键值对或JSON）。JSON模式只要求有效JSON。模式约束输出更进一步，让回答符合你的字段名和类型。' },
          { q: '所有LLM都支持JSON模式吗？', a: '不是，支持方式也不同。OpenAI、Anthropic Claude和Google Gemini在支持的模型上提供模式约束输出。其他模型请查阅文档，使用能约束输出的本地环境，或在提示词中要求格式并校验。' },
          { q: '在没有原生JSON模式的情况下如何强制仅JSON响应？', a: '在提示词中明确要求只输出有效JSON，给出详细的模式和示例，并禁止JSON之外的任何文字。由于格式没有强制保证，仍需校验结果。' },
          { q: '如果模型返回无效JSON会发生什么？', a: '先解析；失败时检查回答是否被截断或拒答。然后提高token上限或改清提示词后重试，或转人工复核。' },
          { q: '我可以将结构化输出用于复杂文档吗？', a: '可以。把任务分步：先提取关键字段，再校验，需要时再转换给下游系统。大文档分块处理往往更可靠。' },
          { q: '我如何处理缺失或模糊的数据？', a: '在模式中定义后备行为：空字符串、null或“unknown”之类的标记。并加上指令：值模糊或缺失时使用null，不要猜测。' },
          { q: 'JSON模式是否受监管合规性影响？', a: 'JSON模式本身是中性的。结构化输出有助于记录提取和保存了哪些数据，但并不意味着处理行为合规。' },
          { q: '我如何测试JSON模式提示词？', a: '用多样输入测试：边界情况、模糊数据和真实样例。检查JSON是否有效、模式、类型和数值本身，并在上线前设定自己的通过标准。' },
          { q: '我可以跨不同模型重复使用架构吗？', a: '可以，但要谨慎。模式定义一次后在各模型上测试；较旧或较小的模型可能需要调整提示词。记录模型间的差异。' },
          { q: 'JSON模式的性能成本是什么？', a: '使用新模式的首次请求可能较慢。Anthropic将编译后的语法从最后一次使用起缓存24小时，Perplexity称首个token通常延迟10到30秒。PromptQuorum未做测试。' },
          { q: 'JSON提示词比普通文本提示词更好吗？', a: '并非所有任务都如此。当程序需要读取回答时（提取、分类、分流），模式很有用。解释、起草或头脑风暴通常用普通文本更合适。把提示词写成JSON并不会强制输出格式。' },
          { q: '哪些推理服务支持开源模型的结构化输出？', a: 'Fireworks AI支持JSON模式、JSON Schema和语法约束。OpenRouter只在部分端点支持JSON Schema。Perplexity的Agent API在response_format中接受JSON Schema。本地AI方面，Ollama、vLLM、llama.cpp和LM Studio都接受模式。' },
          { q: '数据缺失时如何防止LLM编造数值？', a: '允许该字段为null，并在提示词中写明：文本未给出该值时返回null。重要数值要与原文核对，因为符合模式的回答仍可能是编造的。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '[Claude结构化输出](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '[Gemini结构化输出](https://aistudio.google.com/docs/structured-output)',
          '[Mistral结构化输出](https://docs.mistral.ai/capabilities/structured_output)',
          '[Fireworks结构化输出](https://docs.fireworks.ai/structured-responses/structured-response-formatting)',
          '[Perplexity Agent API输出控制](https://docs.perplexity.ai/docs/agent-api/output-control)',
          '[OpenRouter结构化输出](https://openrouter.ai/docs/guides/features/structured-outputs)',
          '[Ollama结构化输出](https://docs.ollama.com/capabilities/structured-outputs)',
          '[vLLM结构化输出](https://docs.vllm.ai/en/latest/features/structured_outputs.html)',
          '[llama.cpp语法约束](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)',
          '[LM Studio结构化输出](https://lmstudio.ai/docs/developer/openai-compat/structured-output)',
          '[JSON Schema规范](https://json-schema.org/specification)',
        ],
      },
    },
  },
}
