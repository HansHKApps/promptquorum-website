// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: constrained-prompting
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-en.webp',
      title: 'Constrained Prompting',
      intro: '**Constrained prompting is a technique where you tell the model not just what to do, but also what it must and must not do — using "must," "must not," and "only" language — so outputs stay inside clearly defined boundaries.** This is essential when you need reliable formats, safe content, or strict compliance with internal rules.',
      leadAnswerBlock: '**Constrained prompting is the practice of adding explicit rules — format, length, content, and safety boundaries — directly into a prompt to make AI output predictable and reusable.** Instead of "write a summary," you specify exact structure, allowed content, and validation rules.',
      publishDate: '2026-03-26',
      readTime: '6 min read',

      seoTitle: 'Constrained Prompting: Structured AI Outputs',

      metaDescription: 'Master constrained prompting to force AI into JSON, XML, and structured formats. 5 techniques with real-world examples for GPT, Claude, and Gemini.',

      educationalLevel: 'Intermediate',
      primaryTerm: 'Constrained Prompting',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      audience: 'Developers, product managers, and teams building LLM-powered workflows',
      next_refresh_due: '2027-04-01',
      aboutTopics: ['Constrained Prompting', 'Structured Output', 'Prompt Engineering'],
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'Quick Facts', anchor: '#quick-facts' },
        { label: 'What Is Constrained Prompting?', anchor: '#what-is-constrained-prompting' },
        { label: 'Why Does Constrained Prompting Matter?', anchor: '#why-does-constrained-prompting-matter' },
        { label: 'Which Constraint Types Can You Use?', anchor: '#which-constraint-types-can-you-use' },
        { label: 'Unconstrained vs Constrained Prompt: An Example', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
        { label: 'When Should You Use Constrained Prompting?', anchor: '#when-should-you-use-constrained-prompting' },
        { label: 'How Does PromptQuorum Support Constrained Prompting?', anchor: '#how-does-promptquorum-support-constrained-prompting' },
        { label: 'How to Use Constrained Prompting', anchor: '#how-to-use-constrained-prompting' },
        { label: 'API-Level Constraint Enforcement', anchor: '#api-level-constraint-enforcement' },
        { label: 'Constrained Prompting in Regulated Environments', anchor: '#constrained-prompting-in-regulated-environments' },
        {
          label: 'When Do Constraints Fail?',
          anchor: '#when-constraints-fail',
        },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
        { label: 'Related Reading', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '**Constrained prompting** adds explicit rules (structure, content, length, safety) to a prompt so AI output stays predictable across runs.',
            '5 constraint types: structural, content, style, length, and safety — combine them for maximum output control.',
            'Use mandatory language: **"must," "must not," "only."** Soft directives like "try to" are frequently ignored.',
            'Format constraints work best with an example: show the model the exact JSON schema or Markdown structure you need.',
            'GPT-6.3 Astra, Claude Sonnet 5.5, and Gemini 4 all support constrained prompting — plus API-level enforcement via structured outputs — but respond differently to prompt-level constraints. Test across models.',
            'Constrained prompts save review time: outputs that already match your required structure need less human correction.',
            'Use [PromptQuorum](https://www.promptquorum.com/) to test constrained prompts across multiple models side by side and compare constraint adherence.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Quick Facts',
          items: [
            '**5 constraint types:** Structural, Content, Style, Length, Safety',
            '**Model behaviour:** Results differ by model, version and task, so measure constraint adherence on your own prompts',
            '**How many constraints:** Keep the list short and ordered; compliance falls as the number of instructions grows',
            '**JSON output consistency:** Without a schema example, key names can differ across runs',
            '**Test methodology:** Generate 10 outputs to verify all respect length, format, and content boundaries',
            '**Validation:** Parse and check every output in code; a prompt rule alone is not a guarantee',
          ],
        },
        whatIsConstrained: {
          title: 'What Is Constrained Prompting?',
          content: [
            '**Constrained prompting means adding explicit rules about content, structure, length, and behavior directly into your prompt.** Instead of a loose instruction like "summarize this," you specify allowed formats, required fields, banned topics, and validation rules. This is a core [prompt engineering](/prompt-engineering/what-is-prompt-engineering) technique.',
            'Constraints can include output schemas (such as JSON with fixed keys), word limits, tone requirements, and safety restrictions like "do not provide medical diagnoses." By making these rules part of the prompt, you reduce ambiguity and make the model easier to integrate into production workflows.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Constrained prompting is the practice of adding explicit rules — format, length, content, and safety boundaries — directly into a prompt to make AI output predictable.' },
            { type: 'in-plain-terms', text: 'Instead of asking AI to "write a summary," you tell it: maximum 150 words, use bullet points, do not mention competitors, always include a call-to-action. The more specific the rules, the more consistent the output.' },
          ],
          callouts: [
            { type: 'note', label: 'Definition', text: 'Constrained prompting is not a separate API feature — it is a prompting technique. You apply constraints in plain text within the prompt itself. No special syntax or API flags required.' },
          ],
        },
        whyItMatters: {
          title: 'Why Does Constrained Prompting Matter?',
          content: [
            '**Constrained prompting matters whenever model output feeds into people, processes, or other systems that depend on predictable behavior.** Without constraints, the same prompt may produce different structures or levels of detail across runs.',
            'Clear constraints help you:',
          ],
          items: [
            'Prevent unexpected content or formatting that breaks downstream tools.',
            'Enforce brand, legal, or safety guidelines directly at the prompt level.',
            'Reduce review time because outputs already match your required structure.',
          ],
          callouts: [
            { type: 'tip', label: 'Key Point', text: 'Unconstrained outputs can vary widely: same prompt, different structures, lengths and tone. Constraints reduce that variance and make output easier to reuse.' },
          ],
        },
        typesOfConstraints: {
          title: 'Which Constraint Types Can You Use?',
          content: [
            '**You can constrain prompts along several dimensions: structure, content, style, length, and safety.** The more precise you are, the more consistent the outputs become. Learn how these fit into [structured prompts](/prompt-engineering/rtf-framework).',
            'Common constraint types include:',
          ],
          items: [
            'Structural constraints: Required headings, bullet lists, tables, or JSON with specific keys.',
            'Content constraints: Required sections (such as "Risks" or "Next steps") and banned topics or phrases.',
            'Style constraints: Tone ("formal," "neutral," "conversational"), reading level, or terminology rules.',
            'Length constraints: Word or character limits, or a fixed number of bullets or sections.',
            'Safety constraints: Instructions to avoid personal data, medical advice, legal conclusions, or disallowed content categories.',
          ],
          columns: ['Constraint Type', 'Example', 'When to Use'],
          rows: [
            { 'Constraint Type': 'Structural', 'Example': '"Return as JSON: {key: value}"', 'When to Use': 'API integrations, data pipelines' },
            { 'Constraint Type': 'Content', 'Example': '"Must include risks section; must not mention competitors"', 'When to Use': 'Reports, customer comms' },
            { 'Constraint Type': 'Style', 'Example': '"Formal tone, no contractions, Grade 8 reading level"', 'When to Use': 'Brand-controlled outputs' },
            { 'Constraint Type': 'Length', 'Example': '"≤150 words, exactly 5 bullet points"', 'When to Use': 'Templated content, summaries' },
            { 'Constraint Type': 'Safety', 'Example': '"Must not provide medical diagnoses or legal advice"', 'When to Use': 'Regulated industries, public-facing' },
          ],
          callouts: [
            { type: 'tip', label: 'Pro Tip', text: 'For JSON output, provide the exact key names and value types in the prompt. "Return JSON" without a schema can produce inconsistent key naming across models.' },
            { type: 'insight', label: 'Adherence Varies', text: 'No single adherence rate applies to all models and constraint types. Schema-based API features control the JSON structure; content, tone and safety rules still need testing. PromptQuorum has not published measured adherence rates for this.' },
          ],
        },
        example: {
          title: 'Unconstrained vs Constrained Prompt: An Example',
          content: [
            '**The impact of constrained prompting is easiest to see when you compare an unconstrained prompt with a constrained one for the same task.** Here we draft a short product summary.',
            '**Unconstrained prompt** (produces variable length, structure, and tone on every run):',
            '"Write a summary of our new analytics feature."',
            '**Constrained version** (defines length, structure, style, and required content):',
            '"You are a B2B product marketer. Task: Write a summary of our new analytics feature for a product page. Constraints: Length: 120–160 words. Structure: 1 short intro paragraph, then 3 bullet points, then 1 closing sentence. Style: Clear, neutral-professional tone. No hype words like \'revolutionary\' or \'game-changing\'. Content: Mention the main benefit (faster insight into customer behavior) and one concrete example use case. Output format: Valid Markdown with bullet points using `-`."',
            'The constrained version defines length, structure, style, and required content. Output becomes predictable and reusable — suitable for templating across team workflows.',
            '**Advanced Example: Constrained Data Extraction from Legal Documents**',
            'For more complex tasks, combine multiple constraint types with a structured output schema:',
            '**Prompt:**',
            '"You are a contract analysis assistant. Task: Extract key terms from the provided contract clause. Constraints: (1) Return ONLY valid JSON matching this exact schema: { \\"parties\\": [\\"string\\"], \\"obligation_type\\": \\"payment|delivery|confidentiality|termination\\", \\"deadline\\": \\"ISO 8601 date or null\\", \\"penalty_clause\\": true|false, \\"summary\\": \\"max 50 words\\" } (2) If a field cannot be found, use null. (3) Do not infer information not explicitly stated. (4) Output ONLY the JSON — no preamble, no markdown code fences, no explanation. (5) Verify your JSON is valid before returning."',
            'This advanced example shows how to layer constraints for production use: schema enforcement (format constraint), field requirements (content constraint), no inference rule (content constraint), and JSON validity (safety constraint).',
          ],
          callouts: [
            { type: 'practice', label: 'Rule', text: 'Added constraints can reduce the variance in model output. Start with 1–2 constraints, test, then add more. Stacking many constraints at once increases the risk of the model violating one silently. For production use, test on edge cases (ambiguous clauses, missing fields, boundary conditions).' },
          ],
        },
        whenToUse: {
          title: 'When Should You Use Constrained Prompting?',
          content: [
            '**You should use constrained prompting whenever correctness and consistency are more important than maximum creativity.** This is particularly true in operational, analytical, and regulated contexts. Paired with [few-shot examples](/prompt-engineering/zero-shot-vs-few-shot), constraints become even more powerful.',
            'Typical use cases include:',
          ],
          items: [
            'Generating JSON or table outputs that other systems will parse.',
            'Creating standardized reports, summaries, or status updates across teams.',
            'Drafting customer communications that must follow brand or legal guidelines.',
            'Extracting structured data (issues, entities, metrics) from unstructured text.',
          ],
          callouts: [
            { type: 'warning', label: 'Avoid', text: 'Do not apply length or structural constraints to open-ended creative tasks (brainstorming, ideation). Over-constraining creative prompts produces generic, box-checking outputs rather than genuinely useful ideas.' },
          ],
        },
        howPQSupports: {
          title: 'How Does PromptQuorum Support Constrained Prompting?',
          content: [
            '**PromptQuorum is a multi-model AI dispatch tool that is designed to work well with constrained prompting by letting you define, save, and reuse structured prompt frameworks.** You can combine constraints with frameworks like [SPECS](/prompt-engineering/specs-framework), [RTF](/prompt-engineering/rtf-framework), or Google\'s Prompting Guide and send them to several models at once.',
            'In PromptQuorum, you can:',
          ],
          items: [
            'Encode structural and content constraints directly into frameworks so every run follows the same rules.',
            'Test constrained prompts across multiple models side by side to see which provider adheres best to your specifications. For example, dispatch the same JSON extraction constraint to GPT-6.3 Astra, Claude Sonnet 5.5, and Gemini 4 simultaneously — then compare which model most reliably respects your schema, word limits, and content restrictions.',
            'Save constrained prompts as templates for recurring tasks, ensuring your team always uses the same validated patterns.',
            'Identify which model works best for your use case, then use that model for the task.',
          ],
          callouts: [
            { type: 'practice', label: 'Best Practice', text: 'Test a constrained prompt on at least 2 models before deploying. Models can read the same constraint differently, so a prompt that passes on one may fail on another.' },
          ],
        },

        howToStart: {
          title: 'How to Use Constrained Prompting',
          numberedItems: [
            '**Identify output constraints relevant to your task: length, format, vocabulary, scope, safety.** Example: \'Response must be ≤100 words, JSON format, use only technical terms, cover only recent developments (2024+), must not mention competitors.\'',
            '**State constraints explicitly using \'must,\' \'must not,\' and \'only\' language.** Avoid soft directives like \'try to\' or \'aim to.\' Hard constraints are more reliable.',
            '**For format constraints, provide an example of the exact format you want.** Show the model: \'Return as JSON: { \"finding\": \"...\", \"confidence\": \"high|medium|low\", \"sources\": [...] }\'',
            '**For content constraints, list what to include and exclude explicitly.** Example: \'Include: technical details, performance metrics. Exclude: marketing language, competitor names, pricing.\'',
            '**Test constrained prompts on edge cases to ensure the model respects all constraints.** Generate 10 outputs. Check: Do all respect the length limit? Do all use the correct format? Are there any violations?',
          ],
          callouts: [
            { type: 'insight', label: 'Insight', text: 'State format rules in the prompt and, where your provider offers it, also pass a JSON Schema through the API. Then validate the parsed output in code, because a valid structure can still contain wrong values.' },
          ],
        },
        apiLevelEnforcement: {
          id: 'api-level-constraint-enforcement',
          title: 'API-Level Constraint Enforcement (Beyond Prompt Text)',
          content: [
            '**OpenAI, Anthropic and Google offer API-level structured output, which is stricter than asking for a format in the prompt.** You pass a JSON Schema with the request and the provider constrains the response to it.',
            '**OpenAI:** `text.format` with `type: "json_schema"` and `strict: true` in the Responses API (`response_format` in Chat Completions).',
            '**Anthropic:** `output_config.format` with `type: "json_schema"`; `strict: true` on a tool definition covers tool inputs.',
            '**Google Gemini:** a `response_format` object with `mime_type: "application/json"` and the JSON Schema in `schema`.',
            '**Limits:** each provider supports only a subset of JSON Schema. A refusal or a response cut off at the token limit may not match the schema, and correct structure does not mean correct values. Check these cases in code.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'Best Practice',
              text: 'Use the API schema for structure and the prompt for content, tone and safety rules. Validate the result before another system uses it.',
            },
          ],
        },
        regionalContext: {
          id: 'constrained-prompting-in-regulated-environments',
          title: 'Constrained Prompting in Regulated Environments',
          content: [
            '**In regulated work, constrained prompting can support your controls, but it does not make a system compliant.** A prompt rule can be ignored or bypassed, so legal duties need technical and organisational measures as well.',
            'Points to check with your legal or privacy team:',
          ],
          items: [
            '**EU (GDPR):** Keep personal data out of prompts where you can. If a provider processes personal data for you, Article 28 requires a data processing agreement.',
            '**US (HIPAA/SOX):** A fixed output format can make logs easier to review. It does not replace access controls, audit trails or signed vendor agreements.',
            '**Japan (APPI) and China (Data Security Law):** Where data may be processed or sent is decided by your architecture and contracts, not by a sentence in the prompt.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Compliance',
              text: 'Not legal advice. Record which constraints you use, test them and keep the results, and have a qualified person review the outputs that matter.',
            },
          ],
        },
        whenConstraintsFail: {
          id: 'when-constraints-fail',
          title: 'When Do Constraints Fail?',
          content: [
            '**Constraints fail when they are unclear, impossible to meet together or checked by nobody.** A requirement says what must appear; a constraint limits how it may appear. Both work better when you can test them.',
            'Common causes and what to do:',
          ],
          items: [
            '**Conflict:** "Explain in detail" and "under 50 words" cannot both hold. State which rule wins.',
            '**Unrealistic limits:** A plan with no budget, no staff and a one-day deadline invites invented answers. Let the model say it cannot be done.',
            '**Only "do not" rules:** Also say what to do instead, for example "if the data is missing, write null".',
            '**Real-world constraints:** Put budget, deadline, team size or tech stack in the prompt, and ask the model to name any limit it could not respect.',
            '**Constrained decoding:** This is a different method that restricts which tokens the model can produce. A prompt rule is only an instruction.',
          ],
        },
        commonMistakes: {
          title: 'Common Mistakes',
          mistakes: [
            {
              mistake: 'Using soft constraint language ("try to", "aim for")',
              problem: 'Models can treat soft directives as suggestions, not rules. "Try to keep it under 200 words" leaves the real limit open, so lengths can vary widely.',
              fix: 'Use absolute language: "Response must be 150–200 words. No exceptions."',
            },
            {
              mistake: 'Stacking too many constraints without priority order',
              problem: 'With many or conflicting constraints, the model may drop or weaken some of them without saying so.',
              fix: 'List constraints in priority order. Add: "If constraints conflict, prioritize in this order: (1) safety, (2) format, (3) length."',
            },
            {
              mistake: 'Not providing a format example for JSON/structured output',
              problem: '"Return as JSON" can produce inconsistent key names and nesting across models and runs.',
              fix: 'Show the exact schema inline: "Return JSON exactly matching this structure: { \\"finding\\": \\"...\\" }"',
            },
            {
              mistake: 'Applying structural constraints to creative generation tasks',
              problem: 'Strict structure on open-ended tasks produces formulaic, low-quality creative output.',
              fix: 'Reserve structural constraints for operational tasks. Use tone/style constraints only for creative tasks.',
            },
            {
              mistake: 'Not testing constraints across models',
              problem: 'GPT-6.3 Astra, Claude Sonnet 5.5, and Gemini 4 can interpret the same constraint differently. A prompt that works on one may fail on another.',
              fix: 'Test your constrained prompt on at least 2 models before deploying. Use [PromptQuorum](https://www.promptquorum.com/) to run parallel comparisons.',
            },
            {
              mistake: 'Not providing an example alongside the constraint',
              problem: '"Return valid JSON" without a schema example can produce inconsistent keys and structures, because the model has to guess the field names.',
              fix: 'Always show the exact schema or format inline: "Return JSON exactly matching this structure: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\"  }"',
            },
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — Foundations before applying constraints.',
            '[Structured Output: JSON Mode](/prompt-engineering/structured-output-and-json-mode) — API-level enforcement of output schemas.',
            '[RTF Framework](/prompt-engineering/rtf-framework) — Role-Task-Format: a structured framework that pairs naturally with constrained prompting.',
            '[Few-Shot Prompting](/prompt-engineering/zero-shot-vs-few-shot) — Providing examples is a form of implicit constraint.',
            '[How to Test Prompts Across Models](/prompt-engineering/how-to-test-prompts-across-models) — Validate constrained prompts on multiple LLMs.',
            '[Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security) — Safety constraints defend against adversarial input.',
            '[Smarter Home Automations with a Local LLM](/smart-home/ai-automations-local-llm) — constrained prompting in action: define exactly what your LLM can and cannot do when controlling home devices',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What is constrained prompting?', a: 'Constrained prompting is the practice of adding explicit rules — format, length, content, and safety boundaries — directly into a prompt to make AI output predictable and reusable. Instead of "write a summary," you specify: 150 words, JSON format, no competitor names, must include a call-to-action.' },
            { q: 'What are the five types of constraints?', a: 'The five main constraint types are: (1) Structural — required headings, tables, JSON with specific keys. (2) Content — required sections, banned topics. (3) Style — tone, reading level, terminology. (4) Length — word or character limits. (5) Safety — avoid medical advice, personal data, legal conclusions.' },
            { q: 'How do you force a model to output valid JSON?', a: 'Put the exact schema in the prompt ("Return JSON exactly matching: { \\"finding\\": \\"...\\" }") and add "Output only JSON". Where available, use the provider\'s structured output feature with a JSON Schema, then validate the result in code.' },
            { q: 'Does constrained prompting work on GPT-6.3 Astra, Claude, and Gemini?', a: 'Yes. GPT, Claude and Gemini all follow explicit constraints and offer API-level structured output. How reliably they follow content, length or tone rules differs by model and version, so test your own prompts on each model you plan to use.' },
            { q: 'What is the difference between constrained prompting and few-shot prompting?', a: 'Constrained prompting adds explicit rules in text form (format, length, content restrictions). Few-shot prompting provides worked examples that implicitly show the model what to produce. The two work well together: use a few-shot example to demonstrate the output pattern, then add constraints for stricter enforcement.' },
            { q: 'When should you NOT use constrained prompting?', a: 'Avoid structural constraints on open-ended creative tasks (brainstorming, ideation, fiction). Over-constraining creative prompts produces formulaic, low-quality output. Use tone and style constraints for creative tasks but allow structural freedom.' },
            { q: 'How many constraints can you stack in one prompt?', a: 'There is no fixed limit. A handful of clear rules is usually easier to follow and test than a long list, and research shows compliance falls as the number of instructions grows. State the priority order: "If constraints conflict, apply safety first, then format, then length."' },
            {
              q: 'When is adding constraints to a prompt most useful?',
              a: 'When you need to control the boundaries of the response: a fixed format that software will parse, a length limit, allowed or banned content, or a safety rule. For open brainstorming, fewer constraints usually give more varied ideas.',
            },
            {
              q: 'What is the difference between prompt constraints and constrained decoding?',
              a: 'A prompt constraint is an instruction in text that the model may or may not follow. Constrained decoding, including schema-based structured output, limits the tokens the model can generate, so the structure is enforced while the values still need checking.',
            },
            {
              q: 'What is the difference between a requirement and a constraint?',
              a: 'A requirement states what the response must include, such as a summary and three risks. A constraint limits how it may look, such as 150 words or no competitor names. Write both as statements you can check.',
            },
            {
              q: 'Should constraints go in the system prompt or the user prompt?',
              a: 'Put rules that apply to every request, such as format, tone and safety, in the system prompt. Put limits that depend on the task or data in the user prompt. Avoid contradictions between the two.',
            },
            {
              q: 'What should you do if the model ignores a constraint?',
              a: 'Make the rule specific and testable, move it to a visible constraint list, add one example of correct output and remove conflicting rules. For formats, use the API schema feature. If it still fails, validate in code and retry with the error message, or test another model.',
            },
            {
              q: 'Do constraints slow down model responses?',
              a: 'Sometimes, and it depends on the model, the schema size and the API. A new JSON Schema can add delay on its first request. Measure response time on your own use case.',
            },
            {
              q: 'Do constraints affect output quality?',
              a: 'They can help by removing ambiguity, but rules that are too tight can cut useful detail or make creative text formulaic. Compare outputs with and without each rule.',
            },
            {
              q: 'Can you combine constrained prompting with fine-tuning?',
              a: 'Yes. Fine-tuning can teach a model your domain and style, while constraints state the rules for each request. Validate the output in both cases.',
            },
            {
              q: 'Which privacy rules matter for constrained prompts?',
              a: 'If prompts contain personal data, data protection law applies, for example GDPR in the EU or CCPA in California. A constraint does not change that. Get legal advice for your case.',
            },
            {
              q: 'How would you constrain prompts for financial data?',
              a: 'Keep account numbers and names out of the prompt, list the allowed categories, and require null when data is missing. Pair this with access controls and audit logs.',
            },
            {
              q: 'What is an example of a constraint for medical content?',
              a: '"Do not give a diagnosis or treatment advice; tell the reader to consult a doctor." A rule like this can be missed, so qualified review is still needed.',
            },
            {
              q: 'Do constraints protect against prompt injection?',
              a: 'Only partly. A fixed output format and code validation can catch some effects, but an attacker can get around prompt rules. Also check inputs, limit permissions and require human approval for critical actions.',
            },
            {
              q: 'How can PromptQuorum help test constraints?',
              a: 'PromptQuorum sends the same prompt to several models so you can compare which rules each one follows. Run schema validation and production monitoring in your own code.',
            },
          ],
        },
        sources: {
          title: 'Sources',
          items: [
            '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
            '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
            '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
            '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
            '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
            '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      theme: 'Techniken',
      designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-de.webp',
      title: 'Constrained Prompting: Strukturierte Prompts für zuverlässige Ausgaben',
      intro: '**Constrained Prompting ist eine Technik, bei der Sie dem Modell nicht nur sagen, was es tun soll, sondern auch, was es unbedingt tun und nicht tun muss – damit die Ausgaben innerhalb klar definierter Grenzen bleiben.** Dies ist essentiell, wenn Sie zuverlässige Formate, sichere Inhalte oder strikte Einhaltung interner Richtlinien benötigen.',
      leadAnswerBlock: '**Constrained Prompting ist die Praxis, explizite Regeln – Format, Länge, Inhalt und Sicherheitsgrenzen – direkt in einen Prompt zu integrieren, um KI-Ausgaben vorhersehbar und wiederverwendbar zu machen.** Statt „schreibe eine Zusammenfassung" geben Sie vor: 150 Wörter, JSON-Format, keine Konkurrenten-Namen, muss einen Call-to-Action enthalten.',
      publishDate: '2026-03-26',
      readTime: '6 Min. Lesezeit',
      seoTitle: 'Constrained Prompting: KI-Ausgaben strukturieren',
      metaDescription: 'Constrained Prompting für strukturierte KI-Ausgaben: Regeln, Formate und Inhaltsrichtlinien direkt im Prompt definieren. Für GPT, Claude und Gemini.',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Constrained Prompting',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      audience: 'Entwickler, Produktmanager und Teams, die KI-betriebene Workflows entwickeln',
      next_refresh_due: '2027-04-01',
      aboutTopics: ['Constrained Prompting', 'Strukturierte Ausgabe', 'Prompt Engineering'],
      toc: [
        { label: 'Zusammenfassung', anchor: '#key-takeaways' },
        { label: 'Schnelle Fakten', anchor: '#quick-facts' },
        { label: 'Was ist Constrained Prompting?', anchor: '#what-is-constrained-prompting' },
        { label: 'Warum ist Constrained Prompting wichtig?', anchor: '#why-does-constrained-prompting-matter' },
        { label: 'Arten von Constraints, die Sie nutzen können', anchor: '#which-constraint-types-can-you-use' },
        { label: 'Beispiel: Ungeconstrainteter vs. Geconstrainteter Prompt', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
        { label: 'Wann Sie Constrained Prompting einsetzen sollten', anchor: '#when-should-you-use-constrained-prompting' },
        { label: 'Wie PromptQuorum Constrained Prompting unterstützt', anchor: '#how-does-promptquorum-support-constrained-prompting' },
        { label: 'Wie Sie mit Constrained Prompting beginnen', anchor: '#how-to-use-constrained-prompting' },
        { label: 'API-Level Constraint-Durchsetzung', anchor: '#api-level-constraint-enforcement' },
        { label: 'Constrained Prompting in regulierten Umgebungen', anchor: '#constrained-prompting-in-regulated-environments' },
        {
          label: 'Wann versagen Constraints?',
          anchor: '#when-constraints-fail',
        },
        { label: 'Häufige Fehler', anchor: '#common-mistakes' },
        { label: 'Weiterführende Ressourcen', anchor: '#related-reading' },
        { label: 'Häufig gestellte Fragen', anchor: '#faq' },
        { label: 'Quellen', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '**Constrained Prompting** fügt explizite Regeln (Struktur, Inhalt, Länge, Sicherheit) zu einem Prompt hinzu, damit KI-Ausgaben über mehrere Durchläufe hinweg vorhersehbar bleiben.',
            '5 Constraint-Typen: strukturell, Inhalt, Stil, Länge und Sicherheit — kombinieren Sie sie für maximale Ausgabenkontrolle.',
            'Verwenden Sie zwingende Sprache: **„muss", „darf nicht", „nur".** Weiche Direktiven wie „versuche" werden häufig ignoriert.',
            'Format-Constraints funktionieren am besten mit einem Beispiel: zeigen Sie dem Modell das genaue JSON-Schema oder die Markdown-Struktur, die Sie benötigen.',
            'GPT-6.3 Astra, Claude Sonnet 5.5 und Gemini 4 unterstützen alle Constrained Prompting — sowie API-Ebenen-Durchsetzung via Structured Outputs — reagieren aber unterschiedlich auf Prompt-Level-Constraints. Testen Sie über Modelle hinweg.',
            'Geconstraintetete Prompts sparen Überprüfungszeit: Ausgaben, die bereits Ihre erforderliche Struktur erfüllen, benötigen weniger menschliche Korrektur.',
            'Verwenden Sie [PromptQuorum](https://www.promptquorum.com/de) um geconstraintetete Prompts über mehrere Modelle hinweg nebeneinander zu testen und Constraint-Einhaltung zu vergleichen.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Schnelle Fakten',
          items: [
            '**5 Constraint-Typen:** Strukturell, Inhalt, Stil, Länge, Sicherheit',
            '**Modellverhalten:** Die Ergebnisse hängen von Modell, Version und Aufgabe ab; messen Sie die Regeltreue mit Ihren eigenen Prompts',
            '**Anzahl der Constraints:** Halten Sie die Liste kurz und nach Priorität geordnet; mit mehr Anweisungen sinkt die Befolgung',
            '**JSON-Output-Konsistenz:** Ohne Schema-Beispiel können sich Schlüsselnamen zwischen Durchläufen unterscheiden',
            '**Test-Methodik:** Generieren Sie 10 Ausgaben, um zu überprüfen, ob alle Länge, Format und Inhalts-Grenzen respektieren',
            '**Validierung:** Jede Ausgabe im Code parsen und prüfen; eine Regel im Prompt allein ist keine Garantie',
          ],
        },
        whatIsConstrained: {
          id: 'what-is-constrained-prompting',
          title: 'Was ist Constrained Prompting?',
          content: [
            '**Constrained Prompting bedeutet, explizite Regeln über Inhalt, Struktur, Länge und Verhalten direkt im Prompt zu definieren.** Statt einer lockeren Anweisung wie „fasse das zusammen" legen Sie zulässige Formate, erforderliche Felder, verbotene Themen und Validierungsregeln fest. Siehe auch: [Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering).',
            'Constraints können Ausgabeschemas (wie JSON mit festen Schlüsseln), Wortlimits, Tonanforderungen und Sicherheitsrestriktionen wie „stelle keine medizinischen Diagnosen" enthalten. Indem Sie diese Regeln als Teil des Prompts verankern, reduzieren Sie Mehrdeutigkeit und vereinfachen die Integration des Modells in produktive Arbeitsabläufe.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Constrained Prompting ist die Praxis, explizite Regeln – Format, Länge, Inhalt und Sicherheitsgrenzen – direkt in einen Prompt zu integrieren, um KI-Ausgaben vorhersehbar zu machen.' },
            { type: 'in-plain-terms', text: 'Statt KI zu sagen „schreibe eine Zusammenfassung", sagen Sie: maximal 150 Wörter, nutze Aufzählungspunkte, keine Konkurrenten erwähnen, immer einen Call-to-Action einbeziehen. Je spezifischer die Regeln, desto konsistenter die Ausgabe.' },
          ],
          callouts: [
            { type: 'note', label: 'Definition', text: 'Constrained Prompting ist keine separate API-Funktion – es ist eine Prompting-Technik. Sie wenden Constraints in Klartext innerhalb des Prompts selbst an. Keine spezielle Syntax oder API-Flags erforderlich.' },
          ],
        },
        whyItMatters: {
          id: 'why-does-constrained-prompting-matter',
          title: 'Warum ist Constrained Prompting wichtig?',
          content: [
            '**Constrained Prompting ist immer dann wichtig, wenn die Modellausgaben in Menschen, Prozesse oder andere Systeme fließen, die auf vorhersehbares Verhalten angewiesen sind.** Ohne Constraints können identische Prompts unterschiedliche Strukturen oder Detailmengen über mehrere Durchläufe hinweg produzieren.',
            'Klare Constraints helfen Ihnen dabei:',
          ],
          items: [
            'Unerwartete Inhalte oder Formatierung zu verhindern, die nachgelagerte Tools beschädigen.',
            'Brand-, Legal- oder Sicherheitsrichtlinien direkt auf Prompt-Ebene durchzusetzen.',
            'Überprüfungszeiten zu verkürzen, da Ausgaben bereits Ihre erforderliche Struktur erfüllen.',
          ],
        },
        typesOfConstraints: {
          id: 'which-constraint-types-can-you-use',
          title: 'Arten von Constraints, die Sie nutzen können',
          content: [
            '**Sie können Prompts entlang mehrerer Dimensionen einschränken: Struktur, Inhalt, Stil, Länge und Sicherheit.** Je präziser Sie sind, desto konsistenter werden die Ausgaben. Siehe auch: [Das RTF-Framework](/de/prompt-engineering/rtf-framework).',
            'Häufige Constraint-Typen sind:',
          ],
          items: [
            'Strukturelle Constraints: Erforderliche Überschriften, Aufzählungen, Tabellen oder JSON mit spezifischen Schlüsseln.',
            'Inhalts-Constraints: Erforderliche Abschnitte (wie „Risiken" oder „Nächste Schritte") und verbotene Themen oder Ausdrücke.',
            'Stil-Constraints: Ton („formell", „neutral", „gesprächig"), Lesenlevel oder Terminologie-Regeln.',
            'Längen-Constraints: Wort- oder Zeichenlimits oder eine feste Anzahl von Aufzählungen oder Abschnitten.',
            'Sicherheits-Constraints: Anweisungen zur Vermeidung von personenbezogenen Daten, medizinischen Ratschlägen, rechtlichen Schlussfolgerungen oder nicht zulässigen Inhaltskategorien.',
          ],
          columns: ['Constraint-Typ', 'Beispiel', 'Wann zu verwenden'],
          rows: [
            { 'Constraint-Typ': 'Strukturell', 'Beispiel': '"Geben Sie als JSON zurück: {key: value}"', 'Wann zu verwenden': 'API-Integrationen, Datenpipelines' },
            { 'Constraint-Typ': 'Inhalt', 'Beispiel': '"Muss Risiken-Abschnitt enthalten; darf keine Konkurrenten erwähnen"', 'Wann zu verwenden': 'Berichte, Kundenkommunikation' },
            { 'Constraint-Typ': 'Stil', 'Beispiel': '"Formeller Ton, keine Kontraktionen, Lesenlevel Klasse 8"', 'Wann zu verwenden': 'Brand-kontrollierte Ausgaben' },
            { 'Constraint-Typ': 'Länge', 'Beispiel': '"≤150 Wörter, genau 5 Aufzählungspunkte"', 'Wann zu verwenden': 'Template-Inhalt, Zusammenfassungen' },
            { 'Constraint-Typ': 'Sicherheit', 'Beispiel': '"Darf keine medizinischen Diagnosen oder Rechtsberatung geben"', 'Wann zu verwenden': 'Regulierte Branchen, öffentlich zugänglich' },
          ],
          callouts: [
            { type: 'tip', label: 'Pro Tipp', text: 'Geben Sie für JSON-Ausgaben die genauen Schlüsselnamen und Werttypen im Prompt an. „Geben Sie JSON zurück" ohne Schema kann zu uneinheitlichen Schlüsselnamen führen.' },
          ],
        },
        example: {
          id: 'unconstrained-vs-constrained-prompt-an-example',
          title: 'Beispiel: Ungeconstrainteter vs. Geconstrainteter Prompt',
          content: [
            '**Die Auswirkung von Constrained Prompting wird am deutlichsten, wenn Sie einen ungeconstrainteten Prompt mit einem geconstrainteten für die gleiche Aufgabe vergleichen.** Hier entwirft eine Zusammenfassung für ein B2B-Produkt.',
            '**Ungeconstrainteter Prompt** (erzeugt variable Länge, Struktur und Ton bei jedem Durchlauf):',
            '"Schreibe eine Zusammenfassung unserer neuen Analytics-Funktion."',
            '**Geconstrainteter Prompt** (definiert Länge, Struktur, Stil und erforderlichen Inhalt):',
            '"Du bist ein B2B-Produktmarketer. Aufgabe: Schreibe eine Zusammenfassung unserer neuen Analytics-Funktion für eine Produktseite. Constraints: Länge: 120–160 Wörter. Struktur: 1 kurzer Einleitungsparagraph, dann 3 Aufzählungspunkte, dann 1 Schlusssatz. Stil: Klarer, neutral-professioneller Ton. Keine Hype-Wörter wie \'revolutionär\' oder \'spielverändernd\'. Inhalt: Nennen Sie den Hauptnutzen (schnellere Einblicke in das Kundenverhalten) und ein konkretes Anwendungsbeispiel. Ausgabeformat: Gültiges Markdown mit Aufzählungspunkten mit `-`."',
            'Die geconstraintetete Version definiert Länge, Struktur, Stil und erforderlichen Inhalt. Die Ausgabe wird vorhersehbar und wiederverwendbar – geeignet für Templating über Team-Workflows hinweg.',
          ],
          callouts: [
            { type: 'practice', label: 'Regel', text: 'Zusätzliche Constraints können die Varianz der Modellausgabe verringern. Beginnen Sie mit 1–2 Constraints, testen Sie, dann fügen Sie mehr hinzu. Das Stapeln vieler Constraints auf einmal erhöht das Risiko, dass das Modell einen stillschweigend verletzt.' },
          ],
        },
        whenToUse: {
          id: 'when-should-you-use-constrained-prompting',
          title: 'Wann Sie Constrained Prompting einsetzen sollten',
          content: [
            '**Sie sollten Constrained Prompting immer dann einsetzen, wenn Korrektheit und Konsistenz wichtiger sind als maximale Kreativität.** Dies gilt besonders in operativen, analytischen und regulierten Kontexten. Siehe auch: [Zero-Shot vs. Few-Shot Prompting](/de/prompt-engineering/zero-shot-vs-few-shot).',
            'Typische Anwendungsfälle sind:',
          ],
          items: [
            'Generieren von JSON- oder Tabellenausgaben, die andere Systeme analysieren werden.',
            'Erstellen von standardisierten Berichten, Zusammenfassungen oder Statusaktualisierungen über Teams hinweg.',
            'Verfassen von Kundenkommunikation, die Brand- oder Rechtsrichtlinien befolgen muss.',
            'Extrahieren von strukturierten Daten (Probleme, Entitäten, Metriken) aus unstrukturiertem Text.',
          ],
          callouts: [
            { type: 'warning', label: 'Vermeiden', text: 'Wenden Sie keine Längen- oder strukturellen Constraints auf offene kreative Aufgaben an (Brainstorming, Ideation). Über-Constraining kreativer Prompts erzeugt generische, Kästchen-abhakende Ausgaben statt wirklich nützlicher Ideen.' },
          ],
        },
        howPQSupports: {
          id: 'how-does-promptquorum-support-constrained-prompting',
          title: 'Wie PromptQuorum Constrained Prompting unterstützt',
          content: [
            '**PromptQuorum ist ein Multi-Model-KI-Dispatch-Tool, das speziell für die Zusammenarbeit mit Constrained Prompting konzipiert ist – indem Sie strukturierte Prompt-Frameworks definieren, speichern und wiederverwenden können.** Sie können Constraints mit Frameworks wie [SPECS](/de/prompt-engineering/specs-framework), RTF oder Googles Prompting Guide verbinden und sie an mehrere Modelle gleichzeitig versenden.',
            'In PromptQuorum können Sie:',
          ],
          items: [
            'Strukturelle und Inhalts-Constraints direkt in Frameworks kodieren, sodass jeder Durchlauf den gleichen Regeln folgt.',
            'Geconstraintetete Prompts über mehrere Modelle hinweg nebeneinander testen, um zu sehen, welcher Anbieter Ihre Spezifikationen am besten einhält.',
            'Geconstraintetete Prompts als Vorlagen für wiederkehrende Aufgaben speichern, um sicherzustellen, dass Ihr Team immer die gleichen validierten Muster nutzt.',
          ],
        },
        howToStart: {
          id: 'how-to-use-constrained-prompting',
          title: 'Wie Sie mit Constrained Prompting beginnen',
          numberedItems: [
            '**Identifizieren Sie für Ihre Aufgabe relevante Ausgabe-Constraints: Länge, Format, Vokabular, Umfang, Sicherheit.** Beispiel: „Antwort muss ≤100 Wörter sein, JSON-Format, nur technische Begriffe verwenden, nur aktuelle Entwicklungen abdecken (2024+), darf keine Konkurrenten nennen."',
            '**Formulieren Sie Constraints explizit mit Sprache wie „muss", „darf nicht" und „nur".** Vermeiden Sie weiche Direktiven wie „versuche" oder „strebe an". Harte Constraints sind zuverlässiger.',
            '**Für Format-Constraints geben Sie ein Beispiel des genauen Formats vor, das Sie möchten.** Zeigen Sie dem Modell: „Geben Sie als JSON zurück: { \\"finding\\": \\"..\\", \\"confidence\\": \\"high|medium|low\\", \\"sources\\": [...] }"',
            '**Für Inhalts-Constraints listen Sie explizit auf, was einzubeziehen und auszuschließen ist.** Beispiel: „Einzubeziehen: technische Details, Performance-Metriken. Auszuschließen: Marketing-Sprache, Konkurrenten-Namen, Preisgestaltung."',
            '**Testen Sie geconstraintetete Prompts auf Grenzfälle, um sicherzustellen, dass das Modell alle Constraints respektiert.** Generieren Sie 10 Ausgaben. Prüfen Sie: Respektieren alle das Längenlimit? Nutzen alle das richtige Format? Gibt es Verstöße?',
          ],
          callouts: [
            { type: 'insight', label: 'Einblick', text: 'Nennen Sie die Formatregeln im Prompt und übergeben Sie, wo Ihr Anbieter es unterstützt, zusätzlich ein JSON Schema über die API. Prüfen Sie dann die Ausgabe im Code, denn auch eine gültige Struktur kann falsche Werte enthalten.' },
          ],
        },
        whenConstraintsFail: {
          id: 'when-constraints-fail',
          title: 'Wann versagen Constraints?',
          content: [
            '**Constraints versagen, wenn sie unklar sind, sich nicht gemeinsam erfüllen lassen oder niemand sie prüft.** Eine Anforderung sagt, was vorkommen muss; ein Constraint begrenzt, wie es vorkommen darf. Beides wirkt besser, wenn man es testen kann.',
            'Häufige Ursachen und Abhilfe:',
          ],
          items: [
            '**Widerspruch:** „Ausführlich erklären" und „unter 50 Wörtern" gehen nicht zusammen. Legen Sie fest, welche Regel gewinnt.',
            '**Unrealistische Grenzen:** Ein Plan ohne Budget, ohne Personal und mit einem Tag Frist lädt zu erfundenen Antworten ein. Erlauben Sie dem Modell zu sagen, dass es nicht geht.',
            '**Nur Verbote:** Sagen Sie auch, was stattdessen zu tun ist, zum Beispiel „fehlen Daten, schreibe null".',
            '**Reale Rahmenbedingungen:** Nennen Sie Budget, Termin, Teamgröße oder Tech-Stack im Prompt und lassen Sie das Modell jede Grenze benennen, die es nicht einhalten konnte.',
            '**Constrained Decoding:** Das ist eine andere Methode, die einschränkt, welche Tokens das Modell erzeugen kann. Eine Prompt-Regel ist nur eine Anweisung.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Häufige Fehler',
          mistakes: [
            {
              mistake: 'Verwendung von weicher Constraint-Sprache („versuche", „strebe an")',
              problem: 'Modelle können weiche Direktiven als Vorschläge statt als Regeln behandeln. „Versuche, es unter 200 Wörtern zu halten" lässt die Grenze offen, sodass die Längen stark schwanken können.',
              fix: 'Verwenden Sie absolute Sprache: „Antwort muss 150–200 Wörter sein. Keine Ausnahmen."',
            },
            {
              mistake: 'Zu viele Constraints ohne Prioritätsordnung stapeln',
              problem: 'Bei vielen oder widersprüchlichen Constraints lässt das Modell manche weg oder schwächt sie ab, ohne darauf hinzuweisen.',
              fix: 'Ordnen Sie die Constraints nach Priorität. Fügen Sie hinzu: „Bei Konflikten gelten sie in dieser Reihenfolge: (1) Sicherheit, (2) Format, (3) Länge."',
            },
            {
              mistake: 'Kein Format-Beispiel für JSON/strukturierte Ausgabe bereitstellen',
              problem: '„Geben Sie JSON zurück" kann über Modelle und Durchläufe hinweg inkonsistente Schlüsselnamen erzeugen.',
              fix: 'Zeigen Sie das genaue Schema inline: „Geben Sie JSON genau in dieser Struktur zurück: { \\"finding\\": \\"...\\" }"',
            },
            {
              mistake: 'Strukturelle Constraints auf kreative Generierungsaufgaben anwenden',
              problem: 'Strikte Struktur bei offenen Aufgaben erzeugt formularhafte, minderwertige kreative Ausgaben.',
              fix: 'Reservieren Sie strukturelle Constraints für operative Aufgaben. Nutzen Sie nur Ton-/Stil-Constraints für kreative Aufgaben.',
            },
            {
              mistake: 'Constraints nicht über Modelle hinweg testen',
              problem: 'GPT-6.3 Astra, Claude Sonnet 5.5 und Gemini 4 können dieselbe Constraint unterschiedlich interpretieren. Ein Prompt, der auf einem funktioniert, kann auf einem anderen fehlschlagen.',
              fix: 'Testen Sie Ihren geconstrainteten Prompt auf mindestens 2 Modellen vor dem Deployment. Nutzen Sie [PromptQuorum](https://www.promptquorum.com/de) für parallele Vergleiche.',
            },
            {
              mistake: 'Kein Beispiel neben der Constraint bereitstellen',
              problem: '„Geben Sie gültiges JSON zurück" ohne Schema-Beispiel kann inkonsistente Schlüssel und Strukturen erzeugen, weil das Modell Feldnamen raten muss.',
              fix: 'Zeigen Sie immer das genaue Schema inline: „Geben Sie JSON genau in dieser Struktur zurück: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\" }"',
            },
          ],
        },
        apiLevelEnforcement: {
          id: 'api-level-constraint-enforcement',
          title: 'API-Level Constraint-Durchsetzung (über den Prompt-Text hinaus)',
          content: [
            '**OpenAI, Anthropic und Google bieten strukturierte Ausgaben auf API-Ebene, die strenger sind als eine Formatbitte im Prompt.** Sie übergeben ein JSON Schema mit der Anfrage, und der Anbieter beschränkt die Antwort darauf.',
            '**OpenAI:** `text.format` mit `type: "json_schema"` und `strict: true` in der Responses API (`response_format` in Chat Completions).',
            '**Anthropic:** `output_config.format` mit `type: "json_schema"`; `strict: true` an einer Tool-Definition gilt für Tool-Eingaben.',
            '**Google Gemini:** ein `response_format`-Objekt mit `mime_type: "application/json"` und dem JSON Schema in `schema`.',
            '**Grenzen:** Jeder Anbieter unterstützt nur einen Teil von JSON Schema. Eine Ablehnung oder eine am Token-Limit abgebrochene Antwort passt eventuell nicht zum Schema, und richtige Struktur heißt nicht richtige Werte. Prüfen Sie diese Fälle im Code.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'Best Practice',
              text: 'Nutzen Sie das API-Schema für die Struktur und den Prompt für Inhalt, Ton und Sicherheit. Validieren Sie das Ergebnis, bevor ein anderes System es verwendet.',
            },
          ],
        },
        regionalContext: {
          id: 'constrained-prompting-in-regulated-environments',
          title: 'Constrained Prompting in regulierten Umgebungen',
          content: [
            '**In regulierten Bereichen kann Constrained Prompting Ihre Kontrollen unterstützen, macht ein System aber nicht konform.** Eine Regel im Prompt kann ignoriert oder umgangen werden; rechtliche Pflichten brauchen auch technische und organisatorische Maßnahmen.',
            'Punkte für Ihre Rechts- oder Datenschutzstelle:',
          ],
          items: [
            '**EU (DSGVO):** Halten Sie personenbezogene Daten möglichst aus Prompts heraus. Verarbeitet ein Anbieter solche Daten in Ihrem Auftrag, verlangt Artikel 28 einen Auftragsverarbeitungsvertrag.',
            '**DACH:** Der BSI IT-Grundschutz liefert einen Rahmen für Schutzmaßnahmen; ein lokal betriebenes Modell kann Datenflüsse zu externen APIs vermeiden.',
            '**US (HIPAA/SOX):** Ein festes Ausgabeformat kann Protokolle leichter prüfbar machen. Zugriffskontrollen, Audit-Trails und Verträge ersetzt es nicht.',
            '**Japan (APPI) und China (Datensicherheitsgesetz):** Wo Daten verarbeitet oder wohin sie übertragen werden, entscheiden Architektur und Verträge, nicht ein Satz im Prompt.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Compliance',
              text: 'Keine Rechtsberatung. Halten Sie fest, welche Constraints Sie nutzen, testen Sie sie, bewahren Sie die Ergebnisse auf und lassen Sie wichtige Ausgaben von einer fachkundigen Person prüfen.',
            },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Ressourcen',
          items: [
            '[Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — Grundlagen vor Anwendung von Constraints.',
            '[RTF Framework](/de/prompt-engineering/rtf-framework) — Role-Task-Format: ein strukturiertes Framework, das natürlich mit Constrained Prompting kombiniert werden kann.',
            '[Few-Shot Prompting](/de/prompt-engineering/zero-shot-vs-few-shot) — Beispiele bereitstellen ist eine Form impliziter Constraints.',
            '[Chain-of-Thought Prompting](/de/prompt-engineering/chain-of-thought-prompting) — Wenn Sie Reasoning-Schritte wünschen, nicht nur geconstraintetete Ausgabe.',
            '[KI-Halluzinationen: Wie man sie stoppt](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Constraints, die Halluzinations-Risiken reduzieren.',
            '[Grundlagen der Prompt-Engineering-Optimierung](/de/prompt-engineering/fundamentals-of-prompt-optimization) — Optimierungstechniken, die Constrained Prompting erweitern.',
            '[Intelligentere Heimautomatisierung mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm) — Constrained Prompting in der Praxis: definieren Sie genau, was Ihr LLM beim Steuern von Heimgeräten darf und nicht darf',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            { q: 'Was ist Constrained Prompting?', a: 'Constrained Prompting ist die Praxis, explizite Regeln – Format, Länge, Inhalt und Sicherheitsgrenzen – direkt in einen Prompt zu integrieren, um KI-Ausgaben vorhersehbar und wiederverwendbar zu machen. Statt „schreibe eine Zusammenfassung" geben Sie vor: 150 Wörter, JSON-Format, keine Konkurrenten-Namen, muss einen Call-to-Action enthalten.' },
            { q: 'Was sind die fünf Constraint-Typen?', a: 'Die fünf Haupt-Constraint-Typen sind: (1) Strukturell – erforderliche Überschriften, Tabellen, JSON mit spezifischen Schlüsseln. (2) Inhalt – erforderliche Abschnitte, verbotene Themen. (3) Stil – Ton, Lesenlevel, Terminologie. (4) Länge – Wort- oder Zeichenlimits. (5) Sicherheit – keine medizinischen Ratschläge, personenbezogenen Daten oder rechtlichen Schlussfolgerungen.' },
            { q: 'Wie zwingt man ein Modell, gültiges JSON auszugeben?', a: 'Geben Sie das genaue Schema im Prompt vor („Geben Sie JSON genau in diesem Format zurück: { \\"finding\\": \\"...\\" }") und ergänzen Sie „Nur JSON ausgeben". Nutzen Sie, wo verfügbar, die strukturierte Ausgabe des Anbieters mit JSON Schema und prüfen Sie das Ergebnis im Code.' },
            { q: 'Funktioniert Constrained Prompting auf GPT-6.3 Astra, Claude und Gemini?', a: 'Ja. GPT, Claude und Gemini befolgen explizite Constraints und bieten strukturierte Ausgaben auf API-Ebene. Wie zuverlässig sie Inhalts-, Längen- oder Tonregeln einhalten, unterscheidet sich je nach Modell und Version. Testen Sie Ihre Prompts mit jedem Modell, das Sie einsetzen wollen.' },
            { q: 'Was ist der Unterschied zwischen Constrained Prompting und Few-Shot Prompting?', a: 'Constrained Prompting fügt explizite Regeln in Textform hinzu (Format, Länge, Inhaltsrestriktionen). Few-Shot Prompting stellt ausgearbeitete Beispiele bereit, die implizit zeigen, was produziert werden soll. Die beiden funktionieren gut zusammen: nutzen Sie ein Few-Shot-Beispiel, um das Ausgabemuster zu zeigen, dann fügen Sie Constraints für strengere Durchsetzung hinzu.' },
            { q: 'Wann sollten Sie Constrained Prompting NICHT verwenden?', a: 'Vermeiden Sie strukturelle Constraints bei offenen kreativen Aufgaben (Brainstorming, Ideation, Fiction). Über-Constraining kreativer Prompts erzeugt formularhafte, minderwertige Ausgaben. Verwenden Sie Ton- und Stil-Constraints für kreative Aufgaben, aber erlauben Sie strukturelle Freiheit.' },
            { q: 'Wie viele Constraints können Sie in einem Prompt stapeln?', a: 'Eine feste Obergrenze gibt es nicht. Wenige klare Regeln lassen sich meist leichter befolgen und testen als eine lange Liste, und Forschung zeigt, dass die Befolgung mit mehr Anweisungen sinkt. Nennen Sie die Priorität: „Bei Konflikten gilt zuerst Sicherheit, dann Format, dann Länge."' },
            { q: 'Muss ich bei der Verwendung von Constrained Prompting die DSGVO beachten?', a: 'Ja, sobald Sie personenbezogene Daten verarbeiten, gilt die DSGVO, mit oder ohne Constraints. Verarbeitet ein Anbieter die Daten in Ihrem Auftrag, verlangt Artikel 28 einen Auftragsverarbeitungsvertrag. Halten Sie personenbezogene Daten möglichst aus Prompts heraus. Dies ist keine Rechtsberatung.' },
            { q: 'Ist Constrained Prompting für den deutschen Mittelstand geeignet?', a: 'Ja, wiederverwendbare Prompt-Vorlagen mit klaren Regeln helfen auch kleinen Teams. Mit PromptQuorum können Sie dieselbe Vorlage in mehreren Modellen vergleichen. In regulierten Branchen ergänzen Constraints die Schutzmaßnahmen, ersetzen sie aber nicht.' },
            { q: 'Bietet Constrained Prompting Schutz vor Injection-Angriffen?', a: 'Nur begrenzt. Ein festes Ausgabeformat und Validierung im Code können manche Folgen einer Prompt-Injection abfangen, ein Angreifer kann Prompt-Regeln aber umgehen. Kombinieren Sie Constraints mit Eingabeprüfung, eng begrenzten Rechten und menschlicher Freigabe für kritische Aktionen.' },
            { q: 'Funktioniert Constrained Prompting mit lokalen Modellen wie Llama?', a: 'Ja. Lokale Modelle wie Llama, Mistral und Qwen folgen Constraints im Prompt, wie gut, hängt von Modell, Größe und Aufgabe ab. Viele lokale Laufzeiten bieten auch JSON-Schema- oder Grammatik-Beschränkungen; prüfen Sie die Dokumentation Ihrer Laufzeit.' },
            {
              q: 'Wann ist es am nützlichsten, einem Prompt Constraints hinzuzufügen?',
              a: 'Wenn Sie die Grenzen der Antwort steuern müssen: ein festes Format für die Weiterverarbeitung, ein Längenlimit, erlaubte oder verbotene Inhalte oder eine Sicherheitsregel. Beim offenen Brainstorming liefern weniger Constraints meist vielfältigere Ideen.',
            },
            {
              q: 'Was ist der Unterschied zwischen Prompt-Constraints und Constrained Decoding?',
              a: 'Ein Prompt-Constraint ist eine Anweisung in Textform, die das Modell befolgen kann oder auch nicht. Constrained Decoding, etwa schemabasierte strukturierte Ausgabe, begrenzt die erzeugbaren Tokens. Die Struktur wird erzwungen, die Werte müssen Sie trotzdem prüfen.',
            },
            {
              q: 'Was ist der Unterschied zwischen Anforderung und Constraint?',
              a: 'Eine Anforderung legt fest, was die Antwort enthalten muss, etwa eine Zusammenfassung und drei Risiken. Ein Constraint begrenzt die Form, etwa 150 Wörter oder keine Konkurrentennamen. Formulieren Sie beides prüfbar.',
            },
            {
              q: 'Gehören Constraints in den System-Prompt oder den User-Prompt?',
              a: 'Regeln für jede Anfrage, etwa Format, Ton und Sicherheit, gehören in den System-Prompt. Grenzen, die von Aufgabe oder Daten abhängen, gehören in den User-Prompt. Vermeiden Sie Widersprüche zwischen beiden.',
            },
            {
              q: 'Was tun, wenn das Modell einen Constraint ignoriert?',
              a: 'Formulieren Sie die Regel konkret und prüfbar, setzen Sie sie in eine sichtbare Liste, ergänzen Sie ein Beispiel und entfernen Sie widersprüchliche Regeln. Für Formate nutzen Sie das API-Schema. Hilft das nicht, validieren Sie im Code, wiederholen Sie mit der Fehlermeldung oder testen Sie ein anderes Modell.',
            },
            {
              q: 'Verlangsamen Constraints die Antworten?',
              a: 'Manchmal, je nach Modell, Schemagröße und API. Ein neues JSON Schema kann die erste Anfrage verzögern. Messen Sie die Antwortzeit in Ihrem Anwendungsfall.',
            },
            {
              q: 'Beeinflussen Constraints die Qualität der Ausgabe?',
              a: 'Sie können helfen, weil sie Mehrdeutigkeit abbauen. Zu enge Regeln kosten aber nützliche Details oder machen kreative Texte formelhaft. Vergleichen Sie Ausgaben mit und ohne die Regel.',
            },
            {
              q: 'Lässt sich Constrained Prompting mit Fine-Tuning kombinieren?',
              a: 'Ja. Fine-Tuning kann dem Modell Ihr Fachgebiet und Ihren Stil vermitteln, Constraints legen die Regeln je Anfrage fest. Prüfen Sie die Ausgabe in beiden Fällen.',
            },
            {
              q: 'Wie testet man Constraints mit PromptQuorum?',
              a: 'PromptQuorum sendet denselben Prompt an mehrere Modelle, sodass Sie vergleichen können, welche Regeln jedes befolgt. Schema-Prüfung und Überwachung im Betrieb erledigt Ihr eigener Code.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
            '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
            '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
            '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
            '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
            '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-es.webp',
      title: 'Constrained Prompting: Salidas estructuradas para respuestas fiables',
      intro: '**El constrained prompting es una técnica en la que le dices al modelo no solo qué hacer, sino también qué debe y no debe hacer — usando lenguaje como "debe", "no debe" y "solo" — para que las salidas permanezcan dentro de límites claramente definidos.** Es esencial cuando necesitas formatos fiables, contenido seguro o cumplimiento estricto de reglas internas.',
      leadAnswerBlock: '**El constrained prompting es la práctica de añadir reglas explícitas — formato, longitud, contenido y límites de seguridad — directamente en un prompt para hacer que la salida de la IA sea predecible y reutilizable.** En lugar de "escribe un resumen", especificas estructura exacta, contenido permitido y reglas de validación.',
      publishDate: '2026-03-26',
      readTime: '6 min de lectura',
      seoTitle: 'Constrained Prompting: Salidas de IA estructuradas',
      metaDescription: 'Domina el constrained prompting para que la IA produzca JSON, XML y formatos estructurados. 5 técnicas con ejemplos reales para GPT, Claude y Gemini.',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Constrained Prompting',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      audience: 'Desarrolladores, gestores de producto y equipos que construyen workflows impulsados por LLMs',
      next_refresh_due: '2027-04-01',
      aboutTopics: ['Constrained Prompting', 'Salida Estructurada', 'Prompt Engineering'],
      toc: [
        { label: 'Puntos clave', anchor: '#key-takeaways' },
        { label: 'Datos rápidos', anchor: '#quick-facts' },
        { label: '¿Qué es el constrained prompting?', anchor: '#what-is-constrained-prompting' },
        { label: '¿Por qué importa el constrained prompting?', anchor: '#why-does-constrained-prompting-matter' },
        { label: '¿Qué tipos de constraints puedes usar?', anchor: '#which-constraint-types-can-you-use' },
        { label: 'Prompt sin constraints vs con constraints: un ejemplo', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
        { label: '¿Cuándo debes usar constrained prompting?', anchor: '#when-should-you-use-constrained-prompting' },
        { label: '¿Cómo soporta PromptQuorum el constrained prompting?', anchor: '#how-does-promptquorum-support-constrained-prompting' },
        { label: 'Cómo usar constrained prompting', anchor: '#how-to-use-constrained-prompting' },
        { label: 'Aplicación de constraints a nivel de API', anchor: '#api-level-constraint-enforcement' },
        { label: 'Constrained prompting en entornos regulados', anchor: '#constrained-prompting-in-regulated-environments' },
        {
          label: '¿Cuándo fallan las restricciones?',
          anchor: '#when-constraints-fail',
        },
        { label: 'Errores comunes', anchor: '#common-mistakes' },
        { label: 'Lecturas relacionadas', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Fuentes', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '**El constrained prompting** añade reglas explícitas (estructura, contenido, longitud, seguridad) a un prompt para que la salida de la IA sea predecible en múltiples ejecuciones.',
            '5 tipos de constraints: estructural, contenido, estilo, longitud y seguridad — combínalos para el máximo control de salida.',
            'Usa lenguaje obligatorio: **"debe", "no debe", "solo".** Las directivas suaves como "intenta" se ignoran con frecuencia.',
            'Las constraints de formato funcionan mejor con un ejemplo: muestra al modelo el esquema JSON exacto o la estructura Markdown que necesitas.',
            'GPT-6.3 Astra, Claude Sonnet 5.5 y Gemini 4 soportan constrained prompting — además de la aplicación a nivel de API vía structured outputs — pero responden de forma diferente a las constraints a nivel de prompt. Prueba entre modelos.',
            'Los prompts con constraints ahorran tiempo de revisión: las salidas que ya coinciden con tu estructura requerida necesitan menos corrección humana.',
            'Usa [PromptQuorum](https://www.promptquorum.com/) para probar prompts con constraints en múltiples modelos lado a lado y comparar la adherencia a las constraints.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Datos rápidos',
          items: [
            '**5 tipos de constraints:** Estructural, Contenido, Estilo, Longitud, Seguridad',
            '**Comportamiento del modelo:** los resultados varían según modelo, versión y tarea; mide el cumplimiento con tus propios prompts',
            '**Cuántas restricciones:** mantén la lista corta y ordenada; el cumplimiento baja al aumentar las instrucciones',
            '**Consistencia de salida JSON:** sin un ejemplo de esquema, los nombres de claves pueden cambiar entre ejecuciones',
            '**Metodología de prueba:** Genera 10 salidas para verificar que todas respetan longitud, formato y límites de contenido',
            '**Validación:** analiza y comprueba cada salida con código; una regla en el prompt no es una garantía',
          ],
        },
        whatIsConstrained: {
          id: 'what-is-constrained-prompting',
          title: '¿Qué es el constrained prompting?',
          content: [
            '**El constrained prompting significa añadir reglas explícitas sobre contenido, estructura, longitud y comportamiento directamente en tu prompt.** En lugar de una instrucción vaga como "resume esto", especificas formatos permitidos, campos requeridos, temas prohibidos y reglas de validación. Esta es una técnica central de [prompt engineering](/prompt-engineering/what-is-prompt-engineering).',
            'Las constraints pueden incluir esquemas de salida (como JSON con claves fijas), límites de palabras, requisitos de tono y restricciones de seguridad como "no proporciones diagnósticos médicos". Al hacer que estas reglas sean parte del prompt, reduces la ambigüedad y facilitas la integración del modelo en workflows de producción.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'El constrained prompting es la práctica de añadir reglas explícitas — formato, longitud, contenido y límites de seguridad — directamente en un prompt para hacer que la salida de la IA sea predecible.' },
            { type: 'in-plain-terms', text: 'En lugar de pedirle a la IA que "escriba un resumen", le dices: máximo 150 palabras, usa puntos, no menciones competidores, incluye siempre una llamada a la acción. Cuanto más específicas sean las reglas, más consistente será la salida.' },
          ],
          callouts: [
            { type: 'note', label: 'Definición', text: 'El constrained prompting no es una función de API separada — es una técnica de prompting. Aplicas constraints en texto plano dentro del propio prompt. No se necesita sintaxis especial ni flags de API.' },
          ],
        },
        whyItMatters: {
          id: 'why-does-constrained-prompting-matter',
          title: '¿Por qué importa el constrained prompting?',
          content: [
            '**El constrained prompting importa siempre que la salida del modelo alimente a personas, procesos u otros sistemas que dependen de un comportamiento predecible.** Sin constraints, el mismo prompt puede producir estructuras o niveles de detalle diferentes entre ejecuciones.',
            'Las constraints claras te ayudan a:',
          ],
          items: [
            'Prevenir contenido o formato inesperados que rompan herramientas downstream.',
            'Aplicar directrices de marca, legales o de seguridad directamente a nivel del prompt.',
            'Reducir el tiempo de revisión porque las salidas ya coinciden con tu estructura requerida.',
          ],
          callouts: [
            { type: 'tip', label: 'Punto clave', text: 'Las salidas sin restricciones pueden variar mucho en estructura, longitud y tono. Las restricciones reducen esa variación y facilitan reutilizar la salida.' },
          ],
        },
        typesOfConstraints: {
          id: 'which-constraint-types-can-you-use',
          title: '¿Qué tipos de constraints puedes usar?',
          content: [
            '**Puedes restringir los prompts en varias dimensiones: estructura, contenido, estilo, longitud y seguridad.** Cuanto más preciso seas, más consistentes serán las salidas. Aprende cómo encajan en [prompts estructurados](/prompt-engineering/rtf-framework).',
            'Los tipos de constraints comunes incluyen:',
          ],
          items: [
            'Constraints estructurales: Encabezados requeridos, listas de puntos, tablas o JSON con claves específicas.',
            'Constraints de contenido: Secciones requeridas (como "Riesgos" o "Próximos pasos") y temas o frases prohibidos.',
            'Constraints de estilo: Tono ("formal", "neutral", "conversacional"), nivel de lectura o reglas de terminología.',
            'Constraints de longitud: Límites de palabras o caracteres, o un número fijo de puntos o secciones.',
            'Constraints de seguridad: Instrucciones para evitar datos personales, consejos médicos, conclusiones legales o categorías de contenido no permitidas.',
          ],
          columns: ['Tipo de constraint', 'Ejemplo', 'Cuándo usar'],
          rows: [
            { 'Tipo de constraint': 'Estructural', 'Ejemplo': '"Devuelve como JSON: {clave: valor}"', 'Cuándo usar': 'Integraciones de API, pipelines de datos' },
            { 'Tipo de constraint': 'Contenido', 'Ejemplo': '"Debe incluir sección de riesgos; no debe mencionar competidores"', 'Cuándo usar': 'Informes, comunicaciones con clientes' },
            { 'Tipo de constraint': 'Estilo', 'Ejemplo': '"Tono formal, sin contracciones, nivel de lectura 8"', 'Cuándo usar': 'Salidas controladas por marca' },
            { 'Tipo de constraint': 'Longitud', 'Ejemplo': '"≤150 palabras, exactamente 5 puntos"', 'Cuándo usar': 'Contenido con plantilla, resúmenes' },
            { 'Tipo de constraint': 'Seguridad', 'Ejemplo': '"No debe proporcionar diagnósticos médicos ni asesoramiento legal"', 'Cuándo usar': 'Industrias reguladas, cara al público' },
          ],
          callouts: [
            { type: 'tip', label: 'Consejo pro', text: 'Para salidas JSON, indica en el prompt los nombres exactos de las claves y los tipos. "Devuelve JSON" sin esquema puede dar nombres inconsistentes entre modelos.' },
            { type: 'insight', label: 'El cumplimiento varía', text: 'No existe una tasa única de cumplimiento para todos los modelos y tipos de restricción. Las funciones de esquema de la API controlan la estructura JSON; las reglas de contenido, tono y seguridad hay que probarlas. PromptQuorum no ha publicado tasas medidas sobre esto.' },
          ],
        },
        example: {
          id: 'unconstrained-vs-constrained-prompt-an-example',
          title: 'Prompt sin constraints vs con constraints: un ejemplo',
          content: [
            '**El impacto del constrained prompting es más fácil de ver cuando comparas un prompt sin constraints con uno con constraints para la misma tarea.** Aquí redactamos un breve resumen de producto.',
            '**Prompt sin constraints** (produce longitud, estructura y tono variables en cada ejecución):',
            '"Escribe un resumen de nuestra nueva función de análisis."',
            '**Versión con constraints** (define longitud, estructura, estilo y contenido requerido):',
            '"Eres un profesional de marketing B2B. Tarea: Escribe un resumen de nuestra nueva función de análisis para una página de producto. Constraints: Longitud: 120–160 palabras. Estructura: 1 párrafo de introducción corto, luego 3 puntos, luego 1 oración de cierre. Estilo: Tono claro, neutral-profesional. Sin palabras de hype como \'revolucionario\' o \'que cambia el juego\'. Contenido: Menciona el beneficio principal (información más rápida sobre el comportamiento del cliente) y un caso de uso concreto. Formato de salida: Markdown válido con puntos usando `-`."',
            'La versión con constraints define longitud, estructura, estilo y contenido requerido. La salida se vuelve predecible y reutilizable — adecuada para crear plantillas en workflows de equipo.',
            '**Ejemplo avanzado: extracción de datos estructurados de documentos legales**',
            'Para tareas más complejas, combina múltiples tipos de constraints con un esquema de salida estructurado:',
            '**Prompt:**',
            '"Eres un asistente de análisis de contratos. Tarea: Extrae los términos clave de la cláusula de contrato proporcionada. Constraints: (1) Devuelve SOLO JSON válido que coincida exactamente con este esquema: { \\"parties\\": [\\"string\\"], \\"obligation_type\\": \\"payment|delivery|confidentiality|termination\\", \\"deadline\\": \\"fecha ISO 8601 o null\\", \\"penalty_clause\\": true|false, \\"summary\\": \\"máx 50 palabras\\" } (2) Si no se puede encontrar un campo, usa null. (3) No inferir información no declarada explícitamente. (4) Devuelve SOLO el JSON — sin preámbulo, sin marcadores de código markdown, sin explicación. (5) Verifica que tu JSON es válido antes de devolver."',
            'Este ejemplo avanzado muestra cómo combinar constraints para uso en producción: aplicación de esquema (constraint de formato), requisitos de campos (constraint de contenido), regla sin inferencia (constraint de contenido) y validez JSON (constraint de seguridad).',
          ],
          callouts: [
            { type: 'practice', label: 'Regla', text: 'Añadir constraints puede reducir la varianza en la salida del modelo. Comienza con 1–2 constraints, prueba, luego añade más. Apilar muchas constraints a la vez aumenta el riesgo de que el modelo viole una silenciosamente. Para uso en producción, prueba en casos límite (cláusulas ambiguas, campos faltantes, condiciones de frontera).' },
          ],
        },
        whenToUse: {
          id: 'when-should-you-use-constrained-prompting',
          title: '¿Cuándo debes usar constrained prompting?',
          content: [
            '**Debes usar constrained prompting siempre que la corrección y la consistencia sean más importantes que la máxima creatividad.** Esto es especialmente válido en contextos operativos, analíticos y regulados. Combinado con [ejemplos few-shot](/prompt-engineering/zero-shot-vs-few-shot), las constraints se vuelven aún más potentes.',
            'Los casos de uso típicos incluyen:',
          ],
          items: [
            'Generar salidas JSON o en tabla que otros sistemas van a parsear.',
            'Crear informes, resúmenes o actualizaciones de estado estandarizados en todos los equipos.',
            'Redactar comunicaciones con clientes que deben seguir directrices de marca o legales.',
            'Extraer datos estructurados (incidencias, entidades, métricas) de texto no estructurado.',
          ],
          callouts: [
            { type: 'warning', label: 'Evitar', text: 'No apliques constraints de longitud o estructurales a tareas creativas abiertas (brainstorming, ideación). El exceso de constraints en prompts creativos produce salidas genéricas que marcan casillas en lugar de ideas genuinamente útiles.' },
          ],
        },
        howPQSupports: {
          id: 'how-does-promptquorum-support-constrained-prompting',
          title: '¿Cómo soporta PromptQuorum el constrained prompting?',
          content: [
            '**PromptQuorum es una herramienta de despacho de IA multi-modelo diseñada para trabajar bien con constrained prompting, permitiéndote definir, guardar y reutilizar frameworks de prompts estructurados.** Puedes combinar constraints con frameworks como [SPECS](/prompt-engineering/specs-framework), [RTF](/prompt-engineering/rtf-framework) o la Guía de Prompting de Google y enviarlos a varios modelos a la vez.',
            'En PromptQuorum puedes:',
          ],
          items: [
            'Codificar constraints estructurales y de contenido directamente en los frameworks para que cada ejecución siga las mismas reglas.',
            'Probar prompts con constraints en múltiples modelos lado a lado para ver qué proveedor se adhiere mejor a tus especificaciones. Por ejemplo, despacha la misma constraint de extracción JSON a GPT-6.3 Astra, Claude Sonnet 5.5 y Gemini 4 simultáneamente — luego compara qué modelo respeta más fiablemente tu esquema, límites de palabras y restricciones de contenido.',
            'Guardar prompts con constraints como plantillas para tareas recurrentes, asegurando que tu equipo siempre use los mismos patrones validados.',
            'Identificar qué modelo funciona mejor en tu caso y usarlo para esa tarea.',
          ],
          callouts: [
            { type: 'practice', label: 'Buena práctica', text: 'Prueba un prompt con restricciones en al menos 2 modelos antes de desplegarlo. Cada modelo puede interpretar la misma regla de otra manera.' },
          ],
        },
        howToStart: {
          id: 'how-to-use-constrained-prompting',
          title: 'Cómo usar constrained prompting',
          numberedItems: [
            '**Identifica las constraints de salida relevantes para tu tarea: longitud, formato, vocabulario, alcance, seguridad.** Ejemplo: \'La respuesta debe tener ≤100 palabras, formato JSON, usar solo términos técnicos, cubrir solo desarrollos recientes (2024+), no debe mencionar competidores.\'',
            '**Formula las constraints explícitamente usando lenguaje como "debe", "no debe" y "solo".** Evita directivas suaves como "intenta" o "apunta a". Las constraints estrictas son más fiables.',
            '**Para constraints de formato, proporciona un ejemplo del formato exacto que quieres.** Muéstrale al modelo: \'Devuelve como JSON: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\", \\"sources\\": [...] }\'',
            '**Para constraints de contenido, lista explícitamente qué incluir y excluir.** Ejemplo: \'Incluir: detalles técnicos, métricas de rendimiento. Excluir: lenguaje de marketing, nombres de competidores, precios.\'',
            '**Prueba los prompts con constraints en casos límite para asegurarte de que el modelo respeta todas las constraints.** Genera 10 salidas. Comprueba: ¿Respetan todas el límite de longitud? ¿Todas usan el formato correcto? ¿Hay alguna violación?',
          ],
          callouts: [
            { type: 'insight', label: 'Perspectiva', text: 'Indica las reglas de formato en el prompt y, si tu proveedor lo permite, pasa además un JSON Schema por la API. Después valida la salida con código, porque una estructura válida puede tener valores erróneos.' },
          ],
        },
        apiLevelEnforcement: {
          id: 'api-level-constraint-enforcement',
          title: 'Restricciones a nivel de API (más allá del texto del prompt)',
          content: [
            '**OpenAI, Anthropic y Google ofrecen salidas estructuradas a nivel de API, más estrictas que pedir un formato en el prompt.** Envías un JSON Schema con la solicitud y el proveedor limita la respuesta a ese esquema.',
            '**OpenAI:** `text.format` con `type: "json_schema"` y `strict: true` en la Responses API (`response_format` en Chat Completions).',
            '**Anthropic:** `output_config.format` con `type: "json_schema"`; `strict: true` en la definición de una herramienta cubre sus entradas.',
            '**Google Gemini:** un objeto `response_format` con `mime_type: "application/json"` y el JSON Schema en `schema`.',
            '**Límites:** cada proveedor admite solo una parte de JSON Schema. Un rechazo o una respuesta cortada por el límite de tokens puede no cumplir el esquema, y una estructura correcta no implica valores correctos. Compruébalo con código.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'Buena práctica',
              text: 'Usa el esquema de la API para la estructura y el prompt para contenido, tono y seguridad. Valida el resultado antes de que otro sistema lo use.',
            },
          ],
        },
        regionalContext: {
          id: 'constrained-prompting-in-regulated-environments',
          title: 'Constrained prompting en entornos regulados',
          content: [
            '**En trabajos regulados, las restricciones en el prompt pueden apoyar tus controles, pero no hacen que un sistema cumpla la ley.** Una regla puede ignorarse o eludirse, así que las obligaciones legales exigen también medidas técnicas y organizativas.',
            'Puntos para revisar con tu equipo legal o de privacidad:',
          ],
          items: [
            '**UE (RGPD):** evita datos personales en los prompts siempre que puedas. Si un proveedor trata datos personales por encargo tuyo, el artículo 28 exige un contrato de encargo.',
            '**EE. UU. (HIPAA/SOX):** un formato de salida fijo facilita revisar registros, pero no sustituye controles de acceso, auditorías ni acuerdos firmados.',
            '**Japón (APPI) y China (Ley de Seguridad de Datos):** dónde se tratan o adónde se envían los datos lo deciden la arquitectura y los contratos, no una frase del prompt.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Cumplimiento',
              text: 'No es asesoramiento legal. Anota las restricciones que usas, pruébalas, guarda los resultados y haz revisar por una persona cualificada las salidas importantes.',
            },
          ],
        },
        whenConstraintsFail: {
          id: 'when-constraints-fail',
          title: '¿Cuándo fallan las restricciones?',
          content: [
            '**Las restricciones fallan cuando son ambiguas, imposibles de cumplir a la vez o nadie las comprueba.** Un requisito dice qué debe aparecer; una restricción limita cómo puede aparecer. Ambos funcionan mejor si se pueden probar.',
            'Causas habituales y qué hacer:',
          ],
          items: [
            '**Conflicto:** "explica en detalle" y "menos de 50 palabras" no pueden cumplirse a la vez. Indica qué regla manda.',
            '**Límites irreales:** un plan sin presupuesto, sin personal y con un día de plazo invita a inventar. Permite que el modelo diga que no es posible.',
            '**Solo prohibiciones:** di también qué hacer en su lugar, por ejemplo "si falta el dato, escribe null".',
            '**Restricciones reales:** incluye presupuesto, plazo, tamaño del equipo o tecnología, y pide al modelo que señale lo que no pudo respetar.',
            '**Decodificación restringida:** es otro método que limita qué tokens puede generar el modelo. Una regla en el prompt es solo una instrucción.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes',
          mistakes: [
            {
              mistake: 'Usar lenguaje de constraint suave ("intenta", "apunta a")',
              problem: 'Los modelos pueden tratar las directivas suaves como sugerencias. "Intenta mantenerlo en menos de 200 palabras" deja el límite abierto y la longitud puede variar mucho.',
              fix: 'Usa lenguaje absoluto: "La respuesta debe tener 150–200 palabras. Sin excepciones."',
            },
            {
              mistake: 'Apilar demasiadas constraints sin orden de prioridad',
              problem: 'Con muchas restricciones o restricciones contradictorias, el modelo puede omitir o relajar algunas sin avisar.',
              fix: 'Lista las constraints en orden de prioridad. Añade: "Si las constraints entran en conflicto, aplícalas en este orden: (1) seguridad, (2) formato, (3) longitud."',
            },
            {
              mistake: 'No proporcionar un ejemplo de formato para salida JSON/estructurada',
              problem: '"Devuelve como JSON" puede producir claves y anidamiento inconsistentes entre modelos y ejecuciones.',
              fix: 'Muestra el esquema exacto en línea: "Devuelve JSON exactamente con esta estructura: { \\"finding\\": \\"...\\" }"',
            },
            {
              mistake: 'Aplicar constraints estructurales a tareas de generación creativa',
              problem: 'La estructura estricta en tareas abiertas produce salidas creativas formulaicas y de baja calidad.',
              fix: 'Reserva las constraints estructurales para tareas operativas. Usa solo constraints de tono/estilo para tareas creativas.',
            },
            {
              mistake: 'No probar las constraints entre modelos',
              problem: 'GPT-6.3 Astra, Claude Sonnet 5.5 y Gemini 4 pueden interpretar la misma constraint de forma diferente. Un prompt que funciona en uno puede fallar en otro.',
              fix: 'Prueba tu prompt con constraints en al menos 2 modelos antes de desplegarlo. Usa [PromptQuorum](https://www.promptquorum.com/) para comparaciones en paralelo.',
            },
            {
              mistake: 'No proporcionar un ejemplo junto con la constraint',
              problem: '"Devuelve JSON válido" sin un ejemplo de esquema puede producir claves y estructuras inconsistentes, porque el modelo tiene que adivinar los campos.',
              fix: 'Muestra siempre el esquema o formato exacto en línea: "Devuelve JSON exactamente con esta estructura: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\"  }"',
            },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[¿Qué es el prompt engineering?](/es/prompt-engineering/what-is-prompt-engineering) — Fundamentos antes de aplicar constraints.',
            '[Salida estructurada: modo JSON](/es/prompt-engineering/structured-output-and-json-mode) — Aplicación de esquemas de salida a nivel de API.',
            '[Framework RTF](/es/prompt-engineering/rtf-framework) — Role-Task-Format: un framework estructurado que se combina bien con constrained prompting.',
            '[Few-shot prompting](/es/prompt-engineering/zero-shot-vs-few-shot) — Proporcionar ejemplos es una forma de constraint implícita.',
            '[Cómo probar prompts entre modelos](/es/prompt-engineering/how-to-test-prompts-across-models) — Valida prompts con constraints en múltiples LLMs.',
            '[Prompt injection y seguridad](/es/prompt-engineering/prompt-injection-and-security) — Las constraints de seguridad defienden contra entradas adversariales.',
            '[Automatizaciones del hogar más inteligentes con un LLM local](/es/smart-home/ai-automations-local-llm) — constrained prompting en acción: define exactamente qué puede y no puede hacer tu LLM al controlar dispositivos del hogar',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué es el constrained prompting?', a: 'El constrained prompting es la práctica de añadir reglas explícitas — formato, longitud, contenido y límites de seguridad — directamente en un prompt para hacer que la salida de la IA sea predecible y reutilizable. En lugar de "escribe un resumen", especificas: 150 palabras, formato JSON, sin nombres de competidores, debe incluir una llamada a la acción.' },
            { q: '¿Cuáles son los cinco tipos de constraints?', a: 'Los cinco tipos principales son: (1) Estructural — encabezados obligatorios, tablas, JSON con claves específicas. (2) Contenido — secciones requeridas, temas prohibidos. (3) Estilo — tono, nivel de lectura, terminología. (4) Longitud — límites de palabras o caracteres. (5) Seguridad — evitar consejos médicos, datos personales, conclusiones legales.' },
            { q: '¿Cómo fuerzo a un modelo a producir JSON válido?', a: 'Incluye el esquema exacto en el prompt ("Devuelve JSON exactamente así: { \\"finding\\": \\"...\\" }") y añade "Responde solo con JSON". Si está disponible, usa la salida estructurada del proveedor con JSON Schema y valida el resultado con código.' },
            { q: '¿Funciona el constrained prompting en GPT-6.3 Astra, Claude y Gemini?', a: 'Sí. GPT, Claude y Gemini siguen restricciones explícitas y ofrecen salida estructurada a nivel de API. La fiabilidad con reglas de contenido, longitud o tono varía según modelo y versión, así que prueba tus prompts en cada modelo que vayas a usar.' },
            { q: '¿Cuál es la diferencia entre constrained prompting y few-shot prompting?', a: 'El constrained prompting añade reglas explícitas en forma de texto (formato, longitud, restricciones de contenido). El few-shot prompting proporciona ejemplos que muestran implícitamente al modelo qué producir. Los dos funcionan bien juntos: usa un ejemplo few-shot para mostrar el patrón de salida, luego añade constraints para una aplicación más estricta.' },
            { q: '¿Cuándo NO debes usar constrained prompting?', a: 'Evita las constraints estructurales en tareas creativas abiertas (brainstorming, ideación, ficción). El exceso de constraints en prompts creativos produce salidas formulaicas y de baja calidad. Usa constraints de tono y estilo para tareas creativas, pero permite libertad estructural.' },
            { q: '¿Cuántas constraints puedes apilar en un prompt?', a: 'No hay un límite fijo. Unas pocas reglas claras suelen ser más fáciles de cumplir y probar que una lista larga, y la investigación muestra que el cumplimiento baja al aumentar las instrucciones. Indica la prioridad: "Si hay conflicto, primero seguridad, luego formato y después longitud".' },
            {
              q: '¿Cuándo es más útil añadir restricciones a un prompt?',
              a: 'Cuando necesitas controlar los límites de la respuesta: un formato fijo que procesará un programa, un límite de longitud, contenido permitido o prohibido o una regla de seguridad. Para lluvia de ideas abierta, menos restricciones suelen dar más variedad.',
            },
            {
              q: '¿Qué diferencia hay entre una restricción en el prompt y la decodificación restringida?',
              a: 'La restricción en el prompt es una instrucción de texto que el modelo puede seguir o no. La decodificación restringida, incluida la salida estructurada con esquema, limita los tokens que se pueden generar: la estructura queda forzada, pero los valores hay que revisarlos.',
            },
            {
              q: '¿Qué diferencia hay entre requisito y restricción?',
              a: 'Un requisito indica qué debe incluir la respuesta, como un resumen y tres riesgos. Una restricción limita la forma, como 150 palabras o sin nombres de competidores. Redacta ambos de modo que se puedan comprobar.',
            },
            {
              q: '¿Las restricciones van en el prompt de sistema o en el de usuario?',
              a: 'Las reglas que valen para todas las solicitudes, como formato, tono y seguridad, van en el prompt de sistema. Los límites que dependen de la tarea o los datos van en el de usuario. Evita contradicciones entre ambos.',
            },
            {
              q: '¿Qué hacer si el modelo ignora una restricción?',
              a: 'Haz la regla concreta y comprobable, ponla en una lista visible, añade un ejemplo correcto y elimina reglas contradictorias. Para formatos, usa el esquema de la API. Si sigue fallando, valida con código y reintenta con el mensaje de error, o prueba otro modelo.',
            },
            {
              q: '¿Las restricciones ralentizan las respuestas?',
              a: 'A veces; depende del modelo, del tamaño del esquema y de la API. Un JSON Schema nuevo puede retrasar la primera solicitud. Mide el tiempo en tu propio caso.',
            },
            {
              q: '¿Afectan las restricciones a la calidad?',
              a: 'Pueden ayudar al quitar ambigüedad, pero reglas demasiado estrictas recortan detalles útiles o vuelven repetitivo el texto creativo. Compara salidas con y sin cada regla.',
            },
            {
              q: '¿Se puede combinar con el fine-tuning?',
              a: 'Sí. El fine-tuning puede enseñar tu dominio y estilo, y las restricciones fijan las reglas de cada solicitud. Valida la salida en ambos casos.',
            },
            {
              q: '¿Qué normas de privacidad importan?',
              a: 'Si los prompts contienen datos personales, se aplica la ley de protección de datos, por ejemplo el RGPD en la UE o las leyes nacionales de Latinoamérica. Una restricción no cambia eso.',
            },
            {
              q: '¿Cómo restringir prompts con datos financieros?',
              a: 'No incluyas números de cuenta ni nombres, enumera las categorías permitidas y exige null si faltan datos. Combínalo con control de acceso y registros de auditoría.',
            },
            {
              q: '¿Un ejemplo de restricción para contenido médico?',
              a: '"No des diagnósticos ni tratamientos; indica que se consulte a un médico." El modelo puede saltarse la regla, así que hace falta revisión profesional.',
            },
            {
              q: '¿Protegen contra la inyección de prompts?',
              a: 'Solo en parte. Un formato fijo y la validación por código detectan algunos efectos, pero un atacante puede eludir las reglas. Filtra entradas, limita permisos y exige aprobación humana en acciones críticas.',
            },
            {
              q: '¿Cómo ayuda PromptQuorum a probarlas?',
              a: 'PromptQuorum envía el mismo prompt a varios modelos para comparar qué reglas sigue cada uno. La validación de esquemas y la supervisión en producción van en tu propio código.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
            '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
            '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
            '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
            '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
            '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-ar.webp',
      title: 'الموجّهات المقيّدة: مخرجات منظّمة لاستجابات موثوقة',
      intro: '**الموجّهات المقيّدة تقنية تُخبر فيها النموذج ليس فقط بما يفعله، بل أيضًا بما يجب وما لا يجب فعله — باستخدام لغة مثل "يجب"، "لا يجب"، و"فقط" — حتى تظل المخرجات ضمن حدود محددة بوضوح.** إنها ضرورية عند الحاجة إلى تنسيقات موثوقة أو محتوى آمن أو امتثال صارم للقواعد الداخلية.',
      leadAnswerBlock: '**الموجّهات المقيّدة هي ممارسة إضافة قواعد صريحة — التنسيق والطول والمحتوى وحدود الأمان — مباشرةً في الموجّه لجعل مخرجات الذكاء الاصطناعي قابلة للتنبؤ وإعادة الاستخدام.** بدلًا من "اكتب ملخصًا"، تحدد البنية الدقيقة والمحتوى المسموح به وقواعد التحقق.',
      publishDate: '2026-03-26',
      readTime: '٦ دقائق للقراءة',
      seoTitle: 'الموجّهات المقيّدة: ⁨JSON⁩ و⁨XML⁩ من الذكاء الاصطناعي',
      metaDescription: '⁨5⁩ تقنيات للموجّهات المقيّدة تُجبر الذكاء الاصطناعي على إنتاج ⁨JSON⁩ و⁨XML⁩ وتنسيقات منظّمة. أمثلة حقيقية لـ⁨GPT⁩ و⁨Claude⁩ و⁨Gemini⁩.',
      educationalLevel: 'متوسط',
      primaryTerm: 'الموجّهات المقيّدة',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      audience: 'المطورون ومديرو المنتجات والفرق التي تبني سير عمل مدعومة بنماذج اللغة الكبيرة',
      next_refresh_due: '2027-04-01',
      aboutTopics: ['الموجّهات المقيّدة', 'المخرجات المنظّمة', 'هندسة الموجّهات'],
      toc: [
        { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
        { label: 'حقائق سريعة', anchor: '#quick-facts' },
        { label: 'ما هي الموجّهات المقيّدة؟', anchor: '#what-is-constrained-prompting' },
        { label: 'لماذا تهم الموجّهات المقيّدة؟', anchor: '#why-does-constrained-prompting-matter' },
        { label: 'ما أنواع القيود التي يمكنك استخدامها؟', anchor: '#which-constraint-types-can-you-use' },
        { label: 'موجّه بلا قيود مقابل موجّه بقيود: مثال', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
        { label: 'متى تستخدم الموجّهات المقيّدة؟', anchor: '#when-should-you-use-constrained-prompting' },
        { label: 'كيف تدعم PromptQuorum الموجّهات المقيّدة؟', anchor: '#how-does-promptquorum-support-constrained-prompting' },
        { label: 'كيف تستخدم الموجّهات المقيّدة', anchor: '#how-to-use-constrained-prompting' },
        { label: 'تطبيق القيود على مستوى API', anchor: '#api-level-constraint-enforcement' },
        { label: 'الموجّهات المقيّدة في البيئات المنظّمة', anchor: '#constrained-prompting-in-regulated-environments' },
        {
          label: 'متى تفشل القيود؟',
          anchor: '#when-constraints-fail',
        },
        { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
        { label: 'قراءات ذات صلة', anchor: '#related-reading' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'المصادر', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '**الموجّهات المقيّدة** تضيف قواعد صريحة (البنية والمحتوى والطول والأمان) إلى الموجّه لجعل مخرجات الذكاء الاصطناعي قابلة للتنبؤ عبر جلسات متعددة.',
            '5 أنواع من القيود: بنيوية ومحتوى وأسلوب وطول وأمان — ادمجها للتحكم الأقصى في المخرجات.',
            'استخدم لغة إلزامية: **"يجب"، "لا يجب"، "فقط".** التوجيهات اللينة مثل "حاول" تُتجاهل كثيرًا.',
            'قيود التنسيق تعمل بشكل أفضل مع مثال: أظهر للنموذج مخطط JSON الدقيق أو بنية Markdown التي تحتاجها.',
            'يدعم GPT-6.3 Astra وClaude Sonnet 5.5 وGemini 4 الموجّهات المقيّدة — بالإضافة إلى التطبيق على مستوى API — لكنها تستجيب بشكل مختلف. اختبر عبر النماذج.',
            'الموجّهات ذات القيود توفر وقت المراجعة: المخرجات التي تطابق بنيتك المطلوبة تحتاج تصحيحًا بشريًا أقل.',
            'استخدم [PromptQuorum](https://www.promptquorum.com/) لاختبار الموجّهات ذات القيود على نماذج متعددة جنبًا إلى جنب ومقارنة الالتزام بالقيود.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'حقائق سريعة',
          items: [
            '**5 أنواع من القيود:** بنيوية ومحتوى وأسلوب وطول وأمان',
            '**سلوك النماذج:** تختلف النتائج حسب النموذج والإصدار والمهمة، فقِس الالتزام بالقيود على موجّهاتك أنت',
            '**عدد القيود:** اجعل القائمة قصيرة ومرتّبة حسب الأولوية؛ يتراجع الالتزام كلما زادت التعليمات',
            '**اتساق مخرجات JSON:** بدون مثال على المخطط قد تختلف أسماء المفاتيح بين مرة وأخرى',
            '**منهجية الاختبار:** أنتج 10 مخرجات للتحقق من أن كلها تحترم حد الطول والتنسيق وحدود المحتوى',
            '**التحقق:** حلّل كل مخرج وافحصه برمجيًا؛ القاعدة في الموجّه وحدها ليست ضمانًا',
          ],
        },
        whatIsConstrained: {
          id: 'what-is-constrained-prompting',
          title: 'ما هي الموجّهات المقيّدة؟',
          content: [
            '**الموجّهات المقيّدة تعني إضافة قواعد صريحة حول المحتوى والبنية والطول والسلوك مباشرةً في موجّهك.** بدلًا من تعليمة مبهمة مثل "لخّص هذا"، تحدد التنسيقات المسموح بها والحقول المطلوبة والمواضيع المحظورة وقواعد التحقق. هذه تقنية محورية في [هندسة الموجّهات](/prompt-engineering/what-is-prompt-engineering).',
            'يمكن أن تتضمن القيود مخططات المخرجات (مثل JSON بمفاتيح ثابتة) وحدود الكلمات ومتطلبات النبرة وقيود الأمان مثل "لا تقدم تشخيصات طبية". بجعل هذه القواعد جزءًا من الموجّه، تقلل الغموض وتسهّل دمج النموذج في سير العمل الإنتاجية.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'الموجّهات المقيّدة هي ممارسة إضافة قواعد صريحة — التنسيق والطول والمحتوى وحدود الأمان — مباشرةً في الموجّه لجعل مخرجات الذكاء الاصطناعي قابلة للتنبؤ.' },
            { type: 'in-plain-terms', text: 'بدلًا من مطالبة الذكاء الاصطناعي بـ"كتابة ملخص"، تقول له: بحد أقصى 150 كلمة، استخدم نقاطًا، لا تذكر المنافسين، أدرج دائمًا دعوة للعمل. كلما كانت القواعد أكثر تحديدًا، كانت المخرجات أكثر اتساقًا.' },
          ],
          callouts: [
            { type: 'note', label: 'تعريف', text: 'الموجّهات المقيّدة ليست وظيفة API منفصلة — إنها تقنية موجّه. تطبّق القيود في نص عادي داخل الموجّه نفسه. لا حاجة لصياغة خاصة أو أعلام API.' },
          ],
        },
        whyItMatters: {
          id: 'why-does-constrained-prompting-matter',
          title: 'لماذا تهم الموجّهات المقيّدة؟',
          content: [
            '**تهم الموجّهات المقيّدة كلما أطعمت مخرجات النموذج أشخاصًا أو عمليات أو أنظمة أخرى تعتمد على سلوك قابل للتنبؤ.** بدون قيود، يمكن أن ينتج الموجّه ذاته بنى أو مستويات تفصيل مختلفة بين الجلسات.',
            'القيود الواضحة تساعدك على:',
          ],
          items: [
            'منع المحتوى أو التنسيق غير المتوقع الذي يكسر الأدوات النهائية.',
            'تطبيق إرشادات العلامة التجارية أو القانونية أو الأمان مباشرةً على مستوى الموجّه.',
            'تقليل وقت المراجعة لأن المخرجات تطابق بنيتك المطلوبة بالفعل.',
          ],
          callouts: [
            { type: 'tip', label: 'نقطة رئيسية', text: 'قد تتباين المخرجات بلا قيود كثيرًا في البنية والطول والنبرة. القيود تقلل هذا التباين وتسهّل إعادة استخدام المخرجات.' },
          ],
        },
        typesOfConstraints: {
          id: 'which-constraint-types-can-you-use',
          title: 'ما أنواع القيود التي يمكنك استخدامها؟',
          content: [
            '**يمكنك تقييد الموجّهات في أبعاد متعددة: البنية والمحتوى والأسلوب والطول والأمان.** كلما كنت أكثر دقة، كانت المخرجات أكثر اتساقًا.',
            'تشمل أنواع القيود الشائعة:',
          ],
          items: [
            'القيود البنيوية: عناوين مطلوبة وقوائم نقطية وجداول وJSON بمفاتيح محددة.',
            'قيود المحتوى: أقسام مطلوبة (مثل "المخاطر" أو "الخطوات التالية") ومواضيع أو عبارات محظورة.',
            'قيود الأسلوب: النبرة ("رسمية" أو "محايدة" أو "محادثاتية") ومستوى القراءة وقواعد المصطلحات.',
            'قيود الطول: حدود الكلمات أو الأحرف، أو عدد ثابت من النقاط أو الأقسام.',
            'قيود الأمان: تعليمات لتجنب البيانات الشخصية والنصائح الطبية والاستنتاجات القانونية وفئات المحتوى غير المسموح بها.',
          ],
          columns: ['نوع القيد', 'مثال', 'متى تستخدم'],
          rows: [
            { 'نوع القيد': 'بنيوي', 'مثال': '"أعِد كـJSON: {مفتاح: قيمة}"', 'متى تستخدم': 'تكاملات API وخطوط بيانات' },
            { 'نوع القيد': 'محتوى', 'مثال': '"يجب تضمين قسم المخاطر؛ لا يُذكر المنافسون"', 'متى تستخدم': 'التقارير والتواصل مع العملاء' },
            { 'نوع القيد': 'أسلوب', 'مثال': '"نبرة رسمية، بلا اختصارات، مستوى قراءة 8"', 'متى تستخدم': 'مخرجات تحكمها العلامة التجارية' },
            { 'نوع القيد': 'طول', 'مثال': '"≤150 كلمة، 5 نقاط بالضبط"', 'متى تستخدم': 'محتوى بقوالب وملخصات' },
            { 'نوع القيد': 'أمان', 'مثال': '"لا يجب تقديم تشخيصات طبية أو نصائح قانونية"', 'متى تستخدم': 'الصناعات المنظّمة والعامة' },
          ],
          callouts: [
            { type: 'tip', label: 'نصيحة احترافية', text: 'في مخرجات JSON اذكر أسماء المفاتيح وأنواع القيم بدقة. طلب JSON بلا مخطط قد ينتج أسماء غير متسقة عبر النماذج.' },
            { type: 'insight', label: 'الالتزام متفاوت', text: 'لا توجد نسبة التزام واحدة لكل النماذج وأنواع القيود. ميزات المخطط في API تضبط بنية JSON، أما قواعد المحتوى والنبرة والسلامة فيجب اختبارها. لم تنشر PromptQuorum نسبًا مقاسة لذلك.' },
          ],
        },
        example: {
          id: 'unconstrained-vs-constrained-prompt-an-example',
          title: 'موجّه بلا قيود مقابل موجّه بقيود: مثال',
          content: [
            '**تأثير الموجّهات المقيّدة أوضح ما يكون عند مقارنة موجّه غير مقيّد بموجّه مقيّد للمهمة ذاتها.** إليك مثالًا لكتابة ملخص منتج موجز.',
            '**موجّه غير مقيّد** (ينتج طولًا وبنية ونبرة متباينة في كل جلسة):',
            '"اكتب ملخصًا لميزة التحليلات الجديدة لدينا."',
            '**نسخة مقيّدة** (تحدد الطول والبنية والأسلوب والمحتوى المطلوب):',
            '"أنت متخصص تسويق B2B. المهمة: اكتب ملخصًا لميزة التحليلات الجديدة لدينا لصفحة منتج. القيود: الطول: 120-160 كلمة. البنية: فقرة مقدمة قصيرة، ثم 3 نقاط، ثم جملة ختامية. الأسلوب: نبرة واضحة ومحايدة-احترافية. بلا كلمات مبالغ فيها مثل \'ثوري\' أو \'يغيّر قواعد اللعبة\'. المحتوى: اذكر الفائدة الرئيسية وحالة استخدام ملموسة. تنسيق المخرجات: Markdown صالح مع نقاط تستخدم `-`."',
            'تحدد النسخة المقيّدة الطول والبنية والأسلوب والمحتوى المطلوب. تصبح المخرجات قابلة للتنبؤ وإعادة الاستخدام.',
          ],
          callouts: [
            { type: 'practice', label: 'قاعدة', text: 'قد تقلل القيود المضافة التباين في مخرجات النموذج. ابدأ بـ1-2 قيود، اختبر، ثم أضف المزيد. تكديس قيود كثيرة في آنٍ واحد يزيد من خطر تجاهل النموذج لأحدها بصمت.' },
          ],
        },
        whenToUse: {
          id: 'when-should-you-use-constrained-prompting',
          title: 'متى تستخدم الموجّهات المقيّدة؟',
          content: [
            '**استخدم الموجّهات المقيّدة كلما كانت الدقة والاتساق أهم من الإبداع الأقصى.** ينطبق هذا بشكل خاص في السياقات التشغيلية والتحليلية والمنظّمة. انظر أيضًا: [التوجيه الصفري مقابل التوجيه بأمثلة قليلة](/ar/prompt-engineering/zero-shot-vs-few-shot).',
            'تشمل حالات الاستخدام النموذجية:',
          ],
          items: [
            'توليد مخرجات JSON أو جداول ستقوم الأنظمة الأخرى بتحليلها.',
            'إنشاء تقارير أو ملخصات أو تحديثات حالة موحّدة عبر الفرق.',
            'صياغة تواصل مع العملاء يجب أن يتبع إرشادات العلامة التجارية أو القانونية.',
            'استخراج بيانات منظّمة (حوادث وكيانات ومقاييس) من نص غير منظّم.',
          ],
          callouts: [
            { type: 'warning', label: 'تجنّب', text: 'لا تطبّق قيود الطول أو البنيوية على المهام الإبداعية المفتوحة (العصف الذهني والإبداع). الإفراط في القيود في الموجّهات الإبداعية ينتج مخرجات قياسية تُعلّم الصناديق بدلًا من الأفكار الحقيقية.' },
          ],
        },
        howPQSupports: {
          id: 'how-does-promptquorum-support-constrained-prompting',
          title: 'كيف تدعم PromptQuorum الموجّهات المقيّدة؟',
          content: [
            '**PromptQuorum أداة إرسال ذكاء اصطناعي متعددة النماذج مصمّمة للعمل جيدًا مع الموجّهات المقيّدة، تتيح لك تعريف أطر الموجّهات المنظّمة وحفظها وإعادة استخدامها.** يمكنك دمج القيود مع أطر مثل [SPECS](/prompt-engineering/specs-framework) أو [RTF](/prompt-engineering/rtf-framework) وإرسالها إلى نماذج متعددة في آنٍ واحد.',
            'في PromptQuorum يمكنك:',
          ],
          items: [
            'ترميز القيود البنيوية والمحتوى مباشرةً في الأطر حتى تتبع كل جلسة نفس القواعد.',
            'اختبار الموجّهات المقيّدة على نماذج متعددة جنبًا إلى جنب لمعرفة أي مزوّد يلتزم أكثر بمواصفاتك.',
            'حفظ الموجّهات المقيّدة كقوالب للمهام المتكررة، مع ضمان استخدام فريقك دائمًا لنفس الأنماط المُتحقق منها.',
            'تحديد النموذج الأنسب لحالتك ثم استخدامه لتلك المهمة.',
          ],
          callouts: [
            { type: 'practice', label: 'ممارسة جيدة', text: 'اختبر الموجّه المقيّد على نموذجين على الأقل قبل النشر، فقد يفسّر كل نموذج القاعدة نفسها بطريقة مختلفة.' },
          ],
        },
        howToStart: {
          id: 'how-to-use-constrained-prompting',
          title: 'كيف تستخدم الموجّهات المقيّدة',
          numberedItems: [
            '**حدّد قيود المخرجات ذات الصلة بمهمتك: الطول والتنسيق والمفردات والنطاق والأمان.** مثال: "يجب أن تكون الاستجابة ≤100 كلمة، بتنسيق JSON، بمصطلحات تقنية فقط، تغطي التطورات الأخيرة فقط (2024+)، لا تذكر المنافسين."',
            '**صِغ القيود صراحةً باستخدام لغة مثل "يجب"، "لا يجب"، و"فقط".** تجنّب التوجيهات اللينة مثل "حاول" أو "اهدف". القيود الصارمة أكثر موثوقية.',
            '**لقيود التنسيق، قدّم مثالًا على التنسيق الدقيق الذي تريده.** أظهر للنموذج: "أعِد كـJSON: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\", \\"sources\\": [...] }"',
            '**لقيود المحتوى، أدرج صراحةً ما يجب تضمينه واستبعاده.** مثال: "أدرج: التفاصيل التقنية ومقاييس الأداء. استبعد: لغة التسويق وأسماء المنافسين والأسعار."',
            '**اختبر الموجّهات المقيّدة في الحالات الحدية لضمان احترام النموذج لجميع القيود.** أنتج 10 مخرجات. تحقق: هل يحترم كلٌّ منها حد الطول؟ هل كلها تستخدم التنسيق الصحيح؟',
          ],
          callouts: [
            { type: 'insight', label: 'نظرة ثاقبة', text: 'اذكر قواعد التنسيق في الموجّه، ومرّر أيضًا JSON Schema عبر API إن كان مزوّدك يدعم ذلك. ثم تحقق من المخرج برمجيًا، فالبنية الصحيحة قد تحمل قيمًا خاطئة.' },
          ],
        },
        apiLevelEnforcement: {
          id: 'api-level-constraint-enforcement',
          title: 'فرض القيود على مستوى API (بعيدًا عن نص الموجّه)',
          content: [
            '**توفّر OpenAI وAnthropic وGoogle مخرجات منظّمة على مستوى API، وهي أكثر صرامة من طلب التنسيق داخل الموجّه.** ترسل JSON Schema مع الطلب فيقيّد المزوّد الاستجابة به.',
            '**OpenAI:** الحقل `text.format` مع `type: "json_schema"` و`strict: true` في Responses API (و`response_format` في Chat Completions).',
            '**Anthropic:** الحقل `output_config.format` مع `type: "json_schema"`، أما `strict: true` في تعريف الأداة فيخص مدخلاتها.',
            '**Google Gemini:** كائن `response_format` مع `mime_type: "application/json"` ووضع JSON Schema في `schema`.',
            '**الحدود:** يدعم كل مزوّد جزءًا فقط من JSON Schema. قد لا تطابق المخططَ استجابةٌ مرفوضة أو مقطوعة عند حد الرموز، والبنية الصحيحة لا تعني قيمًا صحيحة. افحص هذه الحالات برمجيًا.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'أفضل ممارسة',
              text: 'استخدم مخطط API للبنية، والموجّه للمحتوى والنبرة والسلامة، وتحقق من النتيجة قبل أن يستخدمها نظام آخر.',
            },
          ],
        },
        regionalContext: {
          id: 'constrained-prompting-in-regulated-environments',
          title: 'الموجّهات المقيّدة في البيئات المنظَّمة',
          content: [
            '**في الأعمال الخاضعة للتنظيم قد تدعم القيودُ ضوابطَك، لكنها لا تجعل النظام ممتثلًا للقانون.** قد تُتجاهل القاعدة أو يُلتف عليها، لذا تحتاج الالتزامات القانونية أيضًا إلى تدابير تقنية وتنظيمية.',
            'نقاط تراجعها مع الفريق القانوني أو مسؤول الخصوصية:',
          ],
          items: [
            '**الخليج (مثل نظام حماية البيانات الشخصية السعودي):** تجنّب وضع البيانات الشخصية في الموجّهات قدر الإمكان، وحدّد مكان معالجتها.',
            '**الاتحاد الأوروبي (GDPR):** إذا عالج مزوّد بيانات شخصية نيابة عنك، تشترط المادة 28 اتفاقية معالجة بيانات.',
            '**الولايات المتحدة (HIPAA/SOX):** يسهّل التنسيق الثابت مراجعة السجلات، لكنه لا يغني عن ضبط الوصول وسجلات التدقيق والعقود.',
            '**اليابان (APPI) والصين (قانون أمن البيانات):** مكان المعالجة ونقل البيانات تحدده البنية والعقود، لا جملة في الموجّه.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'الامتثال',
              text: 'ليست هذه استشارة قانونية. دوّن القيود التي تستخدمها واختبرها واحتفظ بالنتائج، واطلب من شخص مؤهل مراجعة المخرجات المهمة.',
            },
          ],
        },
        whenConstraintsFail: {
          id: 'when-constraints-fail',
          title: 'متى تفشل القيود؟',
          content: [
            '**تفشل القيود حين تكون غامضة أو يستحيل تحقيقها معًا أو لا يتحقق منها أحد.** المتطلب يحدد ما يجب أن يظهر، والقيد يحدد كيف يجوز أن يظهر، وكلاهما أفضل حين يمكن اختباره.',
            'أسباب شائعة وما يمكن فعله:',
          ],
          items: [
            '**التعارض:** «اشرح بالتفصيل» و«أقل من 50 كلمة» لا يجتمعان. حدّد القاعدة الغالبة.',
            '**حدود غير واقعية:** خطة بلا ميزانية ولا فريق وبمهلة يوم واحد تدفع إلى الاختلاق. اسمح للنموذج بأن يقول إن ذلك غير ممكن.',
            '**المنع فقط:** اذكر أيضًا البديل المطلوب، مثل «إذا غابت المعلومة فاكتب null».',
            '**قيود الواقع:** اذكر الميزانية والمهلة وحجم الفريق أو التقنيات، واطلب من النموذج ذكر ما لم يستطع مراعاته.',
            '**فك الترميز المقيَّد:** أسلوب مختلف يحدد الرموز التي يمكن للنموذج إنتاجها. أما قاعدة الموجّه فمجرد تعليمة.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'الأخطاء الشائعة',
          mistakes: [
            {
              mistake: 'استخدام لغة قيود لينة ("حاول"، "اهدف")',
              problem: 'قد تتعامل النماذج مع التوجيهات اللينة كاقتراحات. عبارة «حاول إبقاءه أقل من 200 كلمة» تترك الحد مفتوحًا، فيتفاوت الطول كثيرًا.',
              fix: 'استخدم لغة مطلقة: "يجب أن تكون الاستجابة 150-200 كلمة. بلا استثناءات."',
            },
            {
              mistake: 'تكديس قيود كثيرة دون ترتيب أولوية',
              problem: 'عند كثرة القيود أو تعارضها قد يهمل النموذج بعضها أو يخففه دون أن يشير إلى ذلك.',
              fix: 'رتّب القيود حسب الأولوية. أضف: "إن تعارضت القيود، طبّقها بهذا الترتيب: (1) الأمان، (2) التنسيق، (3) الطول."',
            },
            {
              mistake: 'عدم تقديم مثال على التنسيق لمخرجات JSON/المنظّمة',
              problem: '«أعِد JSON» قد ينتج أسماء مفاتيح وتداخلًا غير متسق عبر النماذج والمرات.',
              fix: 'أظهر المخطط الدقيق مضمّنًا: "أعِد JSON بهذه البنية بالضبط: { \\"finding\\": \\"...\\" }"',
            },
            {
              mistake: 'تطبيق قيود بنيوية على مهام التوليد الإبداعي',
              problem: 'البنية الصارمة في المهام المفتوحة تنتج مخرجات إبداعية قياسية ومنخفضة الجودة.',
              fix: 'احتفظ بالقيود البنيوية للمهام التشغيلية. استخدم قيود النبرة/الأسلوب فقط للمهام الإبداعية.',
            },
            {
              mistake: 'عدم اختبار القيود عبر النماذج',
              problem: 'قد يفسّر GPT-6.3 Astra وClaude Sonnet 5.5 وGemini 4 نفس القيد بشكل مختلف. موجّه يعمل في أحدها قد يفشل في آخر.',
              fix: 'اختبر موجّهك المقيّد على نموذجين على الأقل قبل النشر. استخدم [PromptQuorum](https://www.promptquorum.com/) للمقارنات المتوازية.',
            },
            {
              mistake: 'عدم تقديم مثال مع القيد',
              problem: '«أعِد JSON صالحًا» بلا مثال مخطط قد ينتج مفاتيح وبنى غير متسقة لأن النموذج يخمّن أسماء الحقول.',
              fix: 'أظهر دائمًا المخطط أو التنسيق الدقيق مضمّنًا: "أعِد JSON بهذه البنية بالضبط: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\"  }"',
            },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[ما هي هندسة الموجّهات؟](/ar/prompt-engineering/what-is-prompt-engineering) — الأساسيات قبل تطبيق القيود.',
            '[المخرجات المنظّمة: وضع JSON](/ar/prompt-engineering/structured-output-and-json-mode) — تطبيق مخططات المخرجات على مستوى API.',
            '[إطار RTF](/ar/prompt-engineering/rtf-framework) — الدور-المهمة-التنسيق: إطار منظّم يتكامل جيدًا مع الموجّهات المقيّدة.',
            '[موجّهات القليل من الأمثلة](/ar/prompt-engineering/zero-shot-vs-few-shot) — تقديم الأمثلة هو شكل من أشكال القيود الضمنية.',
            '[كيفية اختبار الموجّهات عبر النماذج](/ar/prompt-engineering/how-to-test-prompts-across-models) — التحقق من صحة الموجّهات المقيّدة على نماذج لغة متعددة.',
            '[حقن الموجّهات والأمان](/ar/prompt-engineering/prompt-injection-and-security) — قيود الأمان تحمي من المدخلات المعادية.',
            '[أتمتة أذكى للمنزل مع نموذج LLM محلي](/ar/smart-home/ai-automations-local-llm) — الـ constrained prompting في التطبيق: حدد بدقة ما يمكن للنموذج فعله وما لا يمكنه عند التحكم في أجهزة المنزل',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ما هي الموجّهات المقيّدة؟', a: 'الموجّهات المقيّدة هي ممارسة إضافة قواعد صريحة — التنسيق والطول والمحتوى وحدود الأمان — مباشرةً في الموجّه لجعل مخرجات الذكاء الاصطناعي قابلة للتنبؤ وإعادة الاستخدام. بدلًا من "اكتب ملخصًا"، تحدد: 150 كلمة، تنسيق JSON، بلا أسماء منافسين، يجب تضمين دعوة للعمل.' },
            { q: 'ما أنواع القيود الخمسة؟', a: 'الأنواع الخمسة الرئيسية هي: (1) البنيوية — عناوين إلزامية وجداول وJSON. (2) المحتوى — أقسام مطلوبة ومواضيع محظورة. (3) الأسلوب — النبرة ومستوى القراءة والمصطلحات. (4) الطول — حدود الكلمات أو الأحرف. (5) الأمان — تجنب النصائح الطبية والبيانات الشخصية والاستنتاجات القانونية.' },
            { q: 'كيف أجبر النموذج على إنتاج JSON صالح؟', a: 'ضع المخطط الدقيق في الموجّه («أعد JSON بهذا الشكل تمامًا: { \\"finding\\": \\"...\\" }») وأضف «أخرج JSON فقط». استخدم المخرجات المنظّمة من المزوّد مع JSON Schema إن توفرت، ثم تحقق برمجيًا.' },
            { q: 'هل تعمل الموجّهات المقيّدة مع GPT-6.3 Astra وClaude وGemini؟', a: 'نعم. تتبع GPT وClaude وGemini القيود الصريحة وتوفر مخرجات منظّمة على مستوى API. تختلف موثوقية قواعد المحتوى أو الطول أو النبرة حسب النموذج والإصدار، فاختبر موجّهاتك على كل نموذج تنوي استخدامه.' },
            { q: 'ما الفرق بين الموجّهات المقيّدة وموجّهات القليل من الأمثلة؟', a: 'تضيف الموجّهات المقيّدة قواعد صريحة نصية. توفر موجّهات القليل من الأمثلة نماذج تُظهر ضمنيًا ما يجب إنتاجه. يعملان معًا جيدًا.' },
            { q: 'متى لا تستخدم الموجّهات المقيّدة؟', a: 'تجنّب القيود البنيوية في المهام الإبداعية المفتوحة. الإفراط في القيود في الموجّهات الإبداعية ينتج مخرجات قياسية منخفضة الجودة.' },
            { q: 'كم من القيود يمكنك تكديسها في موجّه؟', a: 'لا يوجد حد ثابت. القواعد القليلة الواضحة أسهل تنفيذًا واختبارًا من قائمة طويلة، وتُظهر الأبحاث تراجع الالتزام مع زيادة التعليمات. حدّد الأولوية: «عند التعارض: السلامة ثم التنسيق ثم الطول».' },
            {
              q: 'متى تكون إضافة القيود إلى الموجّه أكثر فائدة؟',
              a: 'حين تحتاج إلى ضبط حدود الإجابة: تنسيق ثابت يقرؤه برنامج، أو حد للطول، أو محتوى مسموح أو ممنوع، أو قاعدة سلامة. في العصف الذهني المفتوح تعطي القيود الأقل أفكارًا أكثر تنوعًا.',
            },
            {
              q: 'ما الفرق بين قيود الموجّه وفك الترميز المقيَّد؟',
              a: 'قيد الموجّه تعليمة نصية قد يتبعها النموذج أو لا. أما فك الترميز المقيَّد، ومنه المخرجات المنظّمة بالمخطط، فيحد الرموز القابلة للإنتاج، فتُفرض البنية وتبقى القيم بحاجة إلى فحص.',
            },
            {
              q: 'ما الفرق بين المتطلب والقيد؟',
              a: 'المتطلب يحدد ما يجب أن تتضمنه الإجابة، مثل ملخص وثلاثة مخاطر. والقيد يحدد الشكل، مثل 150 كلمة أو دون أسماء المنافسين. اكتب كليهما بصيغة يمكن التحقق منها.',
            },
            {
              q: 'هل توضع القيود في موجّه النظام أم موجّه المستخدم؟',
              a: 'القواعد التي تسري على كل طلب، مثل التنسيق والنبرة والسلامة، توضع في موجّه النظام. والحدود المرتبطة بالمهمة أو البيانات توضع في موجّه المستخدم. تجنّب التناقض بينهما.',
            },
            {
              q: 'ماذا تفعل إذا تجاهل النموذج قيدًا؟',
              a: 'اجعل القاعدة محددة وقابلة للفحص، وضعها في قائمة واضحة، وأضف مثالًا صحيحًا، واحذف القواعد المتعارضة. للتنسيق استخدم مخطط API. وإن استمر الفشل فتحقق برمجيًا وأعد المحاولة مع رسالة الخطأ أو جرّب نموذجًا آخر.',
            },
            {
              q: 'هل تبطئ القيود استجابة النماذج؟',
              a: 'أحيانًا، بحسب النموذج وحجم المخطط وواجهة API. وقد يؤخر JSON Schema جديد الطلب الأول. قِس زمن الاستجابة في حالتك.',
            },
            {
              q: 'هل تؤثر القيود في جودة المخرجات؟',
              a: 'قد تساعد بإزالة الغموض، لكن القواعد المشددة قد تحذف تفاصيل مفيدة أو تجعل النص الإبداعي نمطيًا. قارن المخرجات مع القاعدة ودونها.',
            },
            {
              q: 'هل يمكن الجمع بينها وبين fine-tuning؟',
              a: 'نعم. يعلّم fine-tuning النموذج مجالك وأسلوبك، وتحدد القيود قواعد كل طلب. تحقق من المخرج في الحالتين.',
            },
            {
              q: 'ما قواعد الخصوصية المهمة؟',
              a: 'إذا احتوت الموجّهات على بيانات شخصية انطبق قانون حماية البيانات، مثل نظام حماية البيانات الشخصية السعودي أو GDPR. القيد لا يغير ذلك.',
            },
            {
              q: 'كيف تقيّد موجّهات البيانات المالية؟',
              a: 'لا تضع أرقام الحسابات أو الأسماء، وحدّد الفئات المسموحة، واطلب null عند غياب البيانات. ادعم ذلك بضبط الوصول وسجلات التدقيق.',
            },
            {
              q: 'ما مثال على قيد للمحتوى الطبي؟',
              a: '«لا تقدم تشخيصًا أو علاجًا، وانصح بمراجعة الطبيب». قد يخالف النموذج القاعدة، لذا تبقى مراجعة المختصين ضرورية.',
            },
            {
              q: 'هل تحمي القيود من حقن الموجّهات؟',
              a: 'جزئيًا فقط. قد يكشف التنسيق الثابت والتحقق البرمجي بعض الآثار، لكن المهاجم قد يلتف على القواعد. افحص المدخلات وقيّد الصلاحيات واشترط موافقة بشرية للإجراءات الحساسة.',
            },
            {
              q: 'كيف تساعد PromptQuorum في الاختبار؟',
              a: 'ترسل PromptQuorum الموجّه نفسه إلى عدة نماذج لتقارن القواعد التي يتبعها كل منها. أما التحقق من المخطط ومراقبة الإنتاج ففي شيفرتك.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
            '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
            '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
            '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
            '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
            '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-pt.webp',
      title: 'Constrained Prompting: Saídas estruturadas para respostas confiáveis',
      intro: '**O constrained prompting é uma técnica em que você diz ao modelo não apenas o que fazer, mas também o que deve e não deve fazer — usando linguagem como "deve", "não deve" e "apenas" — para que as saídas permaneçam dentro de limites claramente definidos.** É essencial quando você precisa de formatos confiáveis, conteúdo seguro ou conformidade estrita com regras internas.',
      leadAnswerBlock: '**O constrained prompting é a prática de adicionar regras explícitas — formato, comprimento, conteúdo e limites de segurança — diretamente em um prompt para tornar a saída da IA previsível e reutilizável.** Em vez de "escreva um resumo", você especifica estrutura exata, conteúdo permitido e regras de validação.',
      publishDate: '2026-03-26',
      readTime: '6 min de leitura',
      seoTitle: 'Constrained Prompting: Saídas de IA estruturadas',
      metaDescription: 'Domine o constrained prompting para forçar a IA a produzir JSON, XML e formatos estruturados. 5 técnicas com exemplos reais para GPT, Claude e Gemini.',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Constrained Prompting',
      audience: 'Desenvolvedores, gerentes de produto e equipes que constroem workflows impulsados por LLMs',
      next_refresh_due: '2027-04-01',
      aboutTopics: ['Constrained Prompting', 'Saída Estruturada', 'Prompt Engineering'],
      toc: [
        { label: 'Pontos-chave', anchor: '#key-takeaways' },
        { label: 'Dados rápidos', anchor: '#quick-facts' },
        { label: 'O que é o constrained prompting?', anchor: '#what-is-constrained-prompting' },
        { label: 'Por que o constrained prompting importa?', anchor: '#why-does-constrained-prompting-matter' },
        { label: 'Quais tipos de restrições você pode usar?', anchor: '#which-constraint-types-can-you-use' },
        { label: 'Prompt sem restrições vs com restrições: um exemplo', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
        { label: 'Quando você deve usar constrained prompting?', anchor: '#when-should-you-use-constrained-prompting' },
        { label: 'Como o PromptQuorum suporta o constrained prompting?', anchor: '#how-does-promptquorum-support-constrained-prompting' },
        { label: 'Como usar constrained prompting', anchor: '#how-to-use-constrained-prompting' },
        { label: 'Aplicação de restrições no nível da API', anchor: '#api-level-constraint-enforcement' },
        { label: 'Constrained prompting em ambientes regulamentados', anchor: '#constrained-prompting-in-regulated-environments' },
        {
          label: 'Quando as restrições falham?',
          anchor: '#when-constraints-fail',
        },
        { label: 'Erros comuns', anchor: '#common-mistakes' },
        { label: 'Leituras relacionadas', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Fontes', anchor: '#sources' },
      ],
      dateModified: '2026-12-13',
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '**O constrained prompting** adiciona regras explícitas (estrutura, conteúdo, comprimento, segurança) a um prompt para que a saída da IA seja previsível em múltiplas execuções.',
            '5 tipos de restrições: estrutural, conteúdo, estilo, comprimento e segurança — combine-os para o máximo controle de saída.',
            'Use linguagem obrigatória: **"deve", "não deve", "apenas".** Diretivas suaves como "tente" são frequentemente ignoradas.',
            'As restrições de formato funcionam melhor com um exemplo: mostre ao modelo o esquema JSON exato ou a estrutura Markdown que você precisa.',
            'GPT-6.3 Astra, Claude Sonnet 5.5 e Gemini 4 suportam constrained prompting — além da aplicação no nível da API via structured outputs — mas respondem de forma diferente às restrições no nível do prompt. Teste entre modelos.',
            'Os prompts com restrições economizam tempo de revisão: as saídas que já correspondem à sua estrutura exigida precisam de menos correção humana.',
            'Use o [PromptQuorum](https://www.promptquorum.com/) para testar prompts com restrições em múltiplos modelos lado a lado e comparar a adesão às restrições.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Dados rápidos',
          items: [
            '**5 tipos de restrições:** Estrutural, Conteúdo, Estilo, Comprimento, Segurança',
            '**Comportamento do modelo:** os resultados variam por modelo, versão e tarefa; meça a aderência com os seus próprios prompts',
            '**Quantas restrições:** mantenha a lista curta e priorizada; a aderência cai quando as instruções aumentam',
            '**Consistência de saída JSON:** sem um exemplo de esquema, os nomes de chaves podem mudar entre execuções',
            '**Metodologia de teste:** Gere 10 saídas para verificar se todas respeitam comprimento, formato e limites de conteúdo',
            '**Validação:** analise e confira cada saída com código; uma regra no prompt não é garantia',
          ],
        },
        whatIsConstrained: {
          id: 'what-is-constrained-prompting',
          title: 'O que é o constrained prompting?',
          content: [
            '**O constrained prompting significa adicionar regras explícitas sobre conteúdo, estrutura, comprimento e comportamento diretamente em seu prompt.** Em vez de uma instrução vaga como "resuma isso", você especifica formatos permitidos, campos obrigatórios, tópicos proibidos e regras de validação. Veja também: [O que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering).',
            'As restrições podem incluir esquemas de saída (como JSON com chaves fixas), limites de palavras, requisitos de tom e restrições de segurança como "não forneça diagnósticos médicos". Ao tornar essas regras parte do prompt, você reduz a ambiguidade e facilita a integração do modelo em workflows de produção.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'O constrained prompting é a prática de adicionar regras explícitas — formato, comprimento, conteúdo e limites de segurança — diretamente em um prompt para tornar a saída da IA previsível.' },
            { type: 'in-plain-terms', text: 'Em vez de pedir à IA que "escreva um resumo", você diz: máximo 150 palavras, use marcadores, não mencione concorrentes, inclua sempre uma chamada para ação. Quanto mais específicas as regras, mais consistente será a saída.' },
          ],
          callouts: [
            { type: 'note', label: 'Definição', text: 'O constrained prompting não é um recurso de API separado — é uma técnica de prompting. Você aplica restrições em texto simples dentro do próprio prompt. Não é necessária sintaxe especial ou flags de API.' },
          ],
        },
        whyItMatters: {
          id: 'why-does-constrained-prompting-matter',
          title: 'Por que o constrained prompting importa?',
          content: [
            '**O constrained prompting importa sempre que a saída do modelo alimenta pessoas, processos ou outros sistemas que dependem de comportamento previsível.** Sem restrições, o mesmo prompt pode produzir estruturas ou níveis de detalhe diferentes entre execuções.',
            'Restrições claras ajudam você a:',
          ],
          items: [
            'Prevenir conteúdo ou formato inesperados que quebrem ferramentas downstream.',
            'Aplicar diretrizes de marca, legais ou de segurança diretamente no nível do prompt.',
            'Reduzir o tempo de revisão porque as saídas já correspondem à sua estrutura exigida.',
          ],
          callouts: [
            { type: 'tip', label: 'Ponto-chave', text: 'Saídas sem restrições podem variar muito em estrutura, tamanho e tom. As restrições reduzem essa variação e facilitam o reuso.' },
          ],
        },
        typesOfConstraints: {
          id: 'which-constraint-types-can-you-use',
          title: 'Quais tipos de restrições você pode usar?',
          content: [
            '**Você pode restringir prompts em várias dimensões: estrutura, conteúdo, estilo, comprimento e segurança.** Quanto mais preciso você for, mais consistentes serão as saídas. Veja também: [O Framework RTF](/pt/prompt-engineering/rtf-framework).',
            'Os tipos comuns de restrições incluem:',
          ],
          items: [
            'Restrições estruturais: Cabeçalhos obrigatórios, listas de marcadores, tabelas ou JSON com chaves específicas.',
            'Restrições de conteúdo: Seções obrigatórias (como "Riscos" ou "Próximos passos") e tópicos ou frases proibidos.',
            'Restrições de estilo: Tom ("formal", "neutro", "conversacional"), nível de leitura ou regras de terminologia.',
            'Restrições de comprimento: Limites de palavras ou caracteres, ou um número fixo de marcadores ou seções.',
            'Restrições de segurança: Instruções para evitar dados pessoais, conselhos médicos, conclusões legais ou categorias de conteúdo não permitidas.',
          ],
          columns: ['Tipo de restrição', 'Exemplo', 'Quando usar'],
          rows: [
            { 'Tipo de restrição': 'Estrutural', 'Exemplo': '"Retorne como JSON: {chave: valor}"', 'Quando usar': 'Integrações de API, pipelines de dados' },
            { 'Tipo de restrição': 'Conteúdo', 'Exemplo': '"Deve incluir seção de riscos; não deve mencionar concorrentes"', 'Quando usar': 'Relatórios, comunicações com clientes' },
            { 'Tipo de restrição': 'Estilo', 'Exemplo': '"Tom formal, sem contrações, nível de leitura 8"', 'Quando usar': 'Saídas controladas por marca' },
            { 'Tipo de restrição': 'Comprimento', 'Exemplo': '"≤150 palavras, exatamente 5 marcadores"', 'Quando usar': 'Conteúdo com modelo, resumos' },
            { 'Tipo de restrição': 'Segurança', 'Exemplo': '"Não deve fornecer diagnósticos médicos nem assessoria jurídica"', 'Quando usar': 'Setores regulamentados, voltados ao público' },
          ],
          callouts: [
            { type: 'tip', label: 'Dica profissional', text: 'Para saída JSON, informe no prompt os nomes exatos das chaves e os tipos. "Retorne JSON" sem esquema pode gerar nomes inconsistentes entre modelos.' },
            { type: 'insight', label: 'A aderência varia', text: 'Não existe uma taxa única de aderência para todos os modelos e tipos de restrição. Os recursos de esquema da API controlam a estrutura JSON; regras de conteúdo, tom e segurança precisam ser testadas. A PromptQuorum não publicou taxas medidas sobre isso.' },
          ],
        },
        example: {
          id: 'unconstrained-vs-constrained-prompt-an-example',
          title: 'Prompt sem restrições vs com restrições: um exemplo',
          content: [
            '**O impacto do constrained prompting é mais fácil de ver quando você compara um prompt sem restrições com um com restrições para a mesma tarefa.**',
            '**Prompt sem restrições** (produz comprimento, estrutura e tom variáveis em cada execução):',
            '"Escreva um resumo do nosso novo recurso de análise."',
            '**Versão com restrições** (define comprimento, estrutura, estilo e conteúdo obrigatório):',
            '"Você é um profissional de marketing B2B. Tarefa: Escreva um resumo do nosso novo recurso de análise para uma página de produto. Restrições: Comprimento: 120–160 palavras. Estrutura: 1 parágrafo de introdução curto, depois 3 marcadores, depois 1 frase de encerramento. Estilo: Tom claro, neutro-profissional. Sem palavras de hype como \'revolucionário\' ou \'que muda o jogo\'. Conteúdo: Mencione o benefício principal (insights mais rápidos sobre o comportamento do cliente) e um caso de uso concreto. Formato de saída: Markdown válido com marcadores usando `-`."',
            'A versão com restrições define comprimento, estrutura, estilo e conteúdo obrigatório. A saída se torna previsível e reutilizável.',
          ],
          callouts: [
            { type: 'practice', label: 'Regra', text: 'Restrições adicionais podem reduzir a variância na saída do modelo. Comece com 1–2 restrições, teste, depois adicione mais. Empilhar muitas restrições de uma vez aumenta o risco de o modelo violar uma silenciosamente.' },
          ],
        },
        whenToUse: {
          id: 'when-should-you-use-constrained-prompting',
          title: 'Quando você deve usar constrained prompting?',
          content: [
            '**Você deve usar constrained prompting sempre que a correção e a consistência sejam mais importantes do que a máxima criatividade.**. Veja também: [Zero-Shot vs. Few-Shot Prompting](/pt/prompt-engineering/zero-shot-vs-few-shot).',
            'Os casos de uso típicos incluem:',
          ],
          items: [
            'Gerar saídas JSON ou em tabela que outros sistemas vão processar.',
            'Criar relatórios, resumos ou atualizações de status padronizados em todas as equipes.',
            'Redigir comunicações com clientes que devem seguir diretrizes de marca ou legais.',
            'Extrair dados estruturados (incidências, entidades, métricas) de texto não estruturado.',
          ],
          callouts: [
            { type: 'warning', label: 'Evitar', text: 'Não aplique restrições de comprimento ou estruturais a tarefas criativas abertas (brainstorming, ideação). O excesso de restrições em prompts criativos produz saídas genéricas.' },
          ],
        },
        howPQSupports: {
          id: 'how-does-promptquorum-support-constrained-prompting',
          title: 'Como o PromptQuorum suporta o constrained prompting?',
          content: [
            '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo projetada para trabalhar bem com constrained prompting, permitindo que você defina, salve e reutilize frameworks de prompts estruturados.**. Veja também: [O Framework SPECS](/pt/prompt-engineering/specs-framework).',
            'No PromptQuorum você pode:',
          ],
          items: [
            'Codificar restrições estruturais e de conteúdo diretamente nos frameworks para que cada execução siga as mesmas regras.',
            'Testar prompts com restrições em múltiplos modelos lado a lado para ver qual provedor adere melhor às suas especificações.',
            'Salvar prompts com restrições como modelos para tarefas recorrentes, garantindo que sua equipe sempre use os mesmos padrões validados.',
            'Identificar qual modelo funciona melhor no seu caso e usá-lo nessa tarefa.',
          ],
          callouts: [
            { type: 'practice', label: 'Boa prática', text: 'Teste um prompt com restrições em pelo menos 2 modelos antes de colocá-lo em produção. Cada modelo pode interpretar a mesma regra de um jeito.' },
          ],
        },
        howToStart: {
          id: 'how-to-use-constrained-prompting',
          title: 'Como usar constrained prompting',
          numberedItems: [
            '**Identifique as restrições de saída relevantes para sua tarefa: comprimento, formato, vocabulário, escopo, segurança.** Exemplo: \'A resposta deve ter ≤100 palavras, formato JSON, usar apenas termos técnicos, cobrir apenas desenvolvimentos recentes (2024+), não deve mencionar concorrentes.\'',
            '**Formule as restrições explicitamente usando linguagem como "deve", "não deve" e "apenas".** Evite diretivas suaves como "tente" ou "aponte para". Restrições estritas são mais confiáveis.',
            '**Para restrições de formato, forneça um exemplo do formato exato que você quer.** Mostre ao modelo: \'Retorne como JSON: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\", \\"sources\\": [...] }\'',
            '**Para restrições de conteúdo, liste explicitamente o que incluir e excluir.** Exemplo: \'Incluir: detalhes técnicos, métricas de desempenho. Excluir: linguagem de marketing, nomes de concorrentes, preços.\'',
            '**Teste os prompts com restrições em casos extremos para garantir que o modelo respeite todas as restrições.** Gere 10 saídas. Verifique: todas respeitam o limite de comprimento? Todas usam o formato correto? Há alguma violação?',
          ],
          callouts: [
            { type: 'insight', label: 'Perspectiva', text: 'Informe as regras de formato no prompt e, se o provedor permitir, envie também um JSON Schema pela API. Depois valide a saída com código, pois uma estrutura válida pode ter valores errados.' },
          ],
        },
        apiLevelEnforcement: {
          id: 'api-level-constraint-enforcement',
          title: 'Restrições no nível da API (além do texto do prompt)',
          content: [
            '**OpenAI, Anthropic e Google oferecem saídas estruturadas na API, mais rígidas do que pedir um formato no prompt.** Você envia um JSON Schema na requisição e o provedor limita a resposta a ele.',
            '**OpenAI:** `text.format` com `type: "json_schema"` e `strict: true` na Responses API (`response_format` no Chat Completions).',
            '**Anthropic:** `output_config.format` com `type: "json_schema"`; `strict: true` na definição de uma ferramenta vale para as entradas dela.',
            '**Google Gemini:** um objeto `response_format` com `mime_type: "application/json"` e o JSON Schema em `schema`.',
            '**Limites:** cada provedor aceita só uma parte do JSON Schema. Uma recusa ou uma resposta cortada no limite de tokens pode não seguir o esquema, e estrutura correta não significa valores corretos. Verifique com código.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'Boa prática',
              text: 'Use o esquema da API para a estrutura e o prompt para conteúdo, tom e segurança. Valide o resultado antes que outro sistema o use.',
            },
          ],
        },
        regionalContext: {
          id: 'constrained-prompting-in-regulated-environments',
          title: 'Constrained prompting em ambientes regulados',
          content: [
            '**Em trabalhos regulados, as restrições podem apoiar seus controles, mas não tornam um sistema conforme à lei.** Uma regra pode ser ignorada ou contornada; as obrigações legais exigem também medidas técnicas e organizacionais.',
            'Pontos para revisar com o jurídico ou o encarregado de dados:',
          ],
          items: [
            '**Brasil (LGPD):** evite dados pessoais nos prompts sempre que possível e defina quem é controlador e operador ao usar um provedor.',
            '**UE (GDPR):** se um provedor trata dados pessoais por sua conta, o artigo 28 exige um contrato de tratamento.',
            '**EUA (HIPAA/SOX):** um formato fixo facilita revisar registros, mas não substitui controle de acesso, trilhas de auditoria nem contratos assinados.',
            '**Japão (APPI) e China (Lei de Segurança de Dados):** onde os dados são tratados depende da arquitetura e dos contratos, não de uma frase no prompt.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Conformidade',
              text: 'Não é aconselhamento jurídico. Registre as restrições usadas, teste-as, guarde os resultados e peça a uma pessoa qualificada que revise as saídas importantes.',
            },
          ],
        },
        whenConstraintsFail: {
          id: 'when-constraints-fail',
          title: 'Quando as restrições falham?',
          content: [
            '**Restrições falham quando são vagas, impossíveis de cumprir juntas ou ninguém as confere.** Um requisito diz o que deve aparecer; uma restrição limita como pode aparecer. Os dois funcionam melhor quando dá para testar.',
            'Causas comuns e o que fazer:',
          ],
          items: [
            '**Conflito:** "explique em detalhes" e "menos de 50 palavras" não cabem juntos. Diga qual regra vence.',
            '**Limites irreais:** um plano sem orçamento, sem equipe e com um dia de prazo convida à invenção. Permita que o modelo diga que não dá.',
            '**Só proibições:** diga também o que fazer, por exemplo "se faltar o dado, escreva null".',
            '**Restrições do mundo real:** informe orçamento, prazo, tamanho da equipe ou tecnologias e peça ao modelo que aponte o que não conseguiu respeitar.',
            '**Decodificação restrita:** é outro método, que limita quais tokens o modelo pode gerar. Uma regra no prompt é só uma instrução.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erros comuns',
          mistakes: [
            {
              mistake: 'Usar linguagem de restrição suave ("tente", "aponte para")',
              problem: 'Os modelos podem tratar diretivas suaves como sugestões. "Tente manter abaixo de 200 palavras" deixa o limite aberto, e o tamanho pode variar muito.',
              fix: 'Use linguagem absoluta: "A resposta deve ter 150–200 palavras. Sem exceções."',
            },
            {
              mistake: 'Empilhar muitas restrições sem ordem de prioridade',
              problem: 'Com muitas restrições ou restrições conflitantes, o modelo pode ignorar ou afrouxar algumas sem avisar.',
              fix: 'Liste as restrições em ordem de prioridade. Adicione: "Se as restrições entrarem em conflito, aplique-as nesta ordem: (1) segurança, (2) formato, (3) comprimento."',
            },
            {
              mistake: 'Não fornecer um exemplo de formato para saída JSON/estruturada',
              problem: '"Retorne como JSON" pode gerar chaves e aninhamento inconsistentes entre modelos e execuções.',
              fix: 'Mostre o esquema exato inline: "Retorne JSON exatamente com esta estrutura: { \\"finding\\": \\"...\\" }"',
            },
            {
              mistake: 'Aplicar restrições estruturais a tarefas de geração criativa',
              problem: 'Estrutura rígida em tarefas abertas produz saídas criativas formulaicas e de baixa qualidade.',
              fix: 'Reserve as restrições estruturais para tarefas operacionais. Use apenas restrições de tom/estilo para tarefas criativas.',
            },
            {
              mistake: 'Não testar as restrições entre modelos',
              problem: 'GPT-6.3 Astra, Claude Sonnet 5.5 e Gemini 4 podem interpretar a mesma restrição de forma diferente.',
              fix: 'Teste seu prompt com restrições em pelo menos 2 modelos antes de implantá-lo. Use o [PromptQuorum](https://www.promptquorum.com/) para comparações em paralelo.',
            },
            {
              mistake: 'Não fornecer um exemplo junto com a restrição',
              problem: '"Retorne JSON válido" sem um exemplo de esquema pode gerar chaves e estruturas inconsistentes, pois o modelo precisa adivinhar os campos.',
              fix: 'Sempre mostre o esquema ou formato exato inline: "Retorne JSON exatamente com esta estrutura: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\"  }"',
            },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[O que é prompt engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — Fundamentos antes de aplicar restrições.',
            '[Saída estruturada: modo JSON](/pt/prompt-engineering/structured-output-and-json-mode) — Aplicação de esquemas de saída no nível da API.',
            '[Framework RTF](/pt/prompt-engineering/rtf-framework) — Role-Task-Format: um framework estruturado que se combina bem com constrained prompting.',
            '[Few-shot prompting](/pt/prompt-engineering/zero-shot-vs-few-shot) — Fornecer exemplos é uma forma de restrição implícita.',
            '[Como testar prompts entre modelos](/pt/prompt-engineering/how-to-test-prompts-across-models) — Valide prompts com restrições em múltiplos LLMs.',
            '[Injeção de prompt e segurança](/pt/prompt-engineering/prompt-injection-and-security) — Restrições de segurança defendem contra entradas adversariais.',
            '[Automações domésticas mais inteligentes com um LLM local](/pt/smart-home/ai-automations-local-llm) — constrained prompting na prática: defina exatamente o que o LLM pode e não pode fazer ao controlar dispositivos domésticos',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que é o constrained prompting?', a: 'O constrained prompting é a prática de adicionar regras explícitas — formato, comprimento, conteúdo e limites de segurança — diretamente em um prompt para tornar a saída da IA previsível e reutilizável.' },
            { q: 'Quais são os cinco tipos de restrições?', a: 'Os cinco tipos principais são: (1) Estrutural — cabeçalhos obrigatórios, tabelas, JSON com chaves específicas. (2) Conteúdo — seções obrigatórias, tópicos proibidos. (3) Estilo — tom, nível de leitura, terminologia. (4) Comprimento — limites de palavras ou caracteres. (5) Segurança — evitar conselhos médicos, dados pessoais, conclusões legais.' },
            { q: 'Como forço um modelo a produzir JSON válido?', a: 'Coloque o esquema exato no prompt ("Retorne JSON exatamente assim: { \\"finding\\": \\"...\\" }") e acrescente "Responda somente com JSON". Se houver, use a saída estruturada do provedor com JSON Schema e valide o resultado com código.' },
            { q: 'O constrained prompting funciona no GPT-6.3 Astra, Claude e Gemini?', a: 'Sim. GPT, Claude e Gemini seguem restrições explícitas e oferecem saída estruturada na API. A confiabilidade em regras de conteúdo, tamanho ou tom varia por modelo e versão, então teste seus prompts em cada modelo que pretende usar.' },
            { q: 'Qual é a diferença entre constrained prompting e few-shot prompting?', a: 'O constrained prompting adiciona regras explícitas em forma de texto. O few-shot prompting fornece exemplos que mostram implicitamente ao modelo o que produzir. Os dois funcionam bem juntos.' },
            { q: 'Quando NÃO usar constrained prompting?', a: 'Evite restrições estruturais em tarefas criativas abertas (brainstorming, ideação, ficção). O excesso de restrições produz saídas formulaicas.' },
            { q: 'Quantas restrições você pode empilhar em um prompt?', a: 'Não há limite fixo. Poucas regras claras costumam ser mais fáceis de cumprir e testar que uma lista longa, e pesquisas mostram que a aderência cai quando as instruções aumentam. Defina a prioridade: "Em caso de conflito, segurança, depois formato, depois tamanho".' },
            {
              q: 'Quando é mais útil adicionar restrições a um prompt?',
              a: 'Quando você precisa controlar os limites da resposta: um formato fixo que um programa vai ler, um limite de tamanho, conteúdo permitido ou proibido ou uma regra de segurança. Em brainstorming aberto, menos restrições costumam gerar mais variedade.',
            },
            {
              q: 'Qual a diferença entre restrição no prompt e decodificação restrita?',
              a: 'A restrição no prompt é uma instrução em texto que o modelo pode seguir ou não. A decodificação restrita, incluindo a saída estruturada por esquema, limita os tokens gerados: a estrutura é imposta, mas os valores ainda precisam de conferência.',
            },
            {
              q: 'Qual a diferença entre requisito e restrição?',
              a: 'Um requisito diz o que a resposta deve conter, como um resumo e três riscos. Uma restrição limita a forma, como 150 palavras ou sem nomes de concorrentes. Escreva os dois de forma verificável.',
            },
            {
              q: 'As restrições vão no prompt de sistema ou no de usuário?',
              a: 'Regras válidas para toda requisição, como formato, tom e segurança, vão no prompt de sistema. Limites que dependem da tarefa ou dos dados vão no de usuário. Evite contradições entre os dois.',
            },
            {
              q: 'O que fazer se o modelo ignorar uma restrição?',
              a: 'Torne a regra específica e verificável, coloque-a numa lista visível, acrescente um exemplo correto e remova regras conflitantes. Para formatos, use o esquema da API. Se ainda falhar, valide com código e tente de novo com a mensagem de erro, ou teste outro modelo.',
            },
            {
              q: 'Restrições deixam as respostas mais lentas?',
              a: 'Às vezes; depende do modelo, do tamanho do esquema e da API. Um JSON Schema novo pode atrasar a primeira requisição. Meça no seu caso.',
            },
            {
              q: 'Restrições afetam a qualidade?',
              a: 'Podem ajudar ao reduzir ambiguidades, mas regras rígidas demais cortam detalhes úteis ou deixam o texto criativo repetitivo. Compare saídas com e sem cada regra.',
            },
            {
              q: 'Dá para combinar com fine-tuning?',
              a: 'Sim. O fine-tuning pode ensinar seu domínio e estilo, e as restrições definem as regras de cada requisição. Valide a saída nos dois casos.',
            },
            {
              q: 'Quais regras de privacidade importam?',
              a: 'Se os prompts contêm dados pessoais, aplica-se a lei de proteção de dados, como a LGPD no Brasil. Uma restrição não muda isso. Consulte o jurídico.',
            },
            {
              q: 'Como restringir prompts com dados financeiros?',
              a: 'Não inclua números de conta nem nomes, liste as categorias permitidas e exija null quando faltar dado. Combine com controle de acesso e trilhas de auditoria.',
            },
            {
              q: 'Qual um exemplo de restrição para conteúdo médico?',
              a: '"Não dê diagnóstico nem tratamento; oriente a procurar um médico." O modelo pode falhar nessa regra, então ainda é preciso revisão profissional.',
            },
            {
              q: 'Restrições protegem contra injeção de prompt?',
              a: 'Só em parte. Formato fixo e validação em código pegam alguns efeitos, mas um atacante pode contornar as regras. Filtre entradas, limite permissões e exija aprovação humana em ações críticas.',
            },
            {
              q: 'Como a PromptQuorum ajuda a testar?',
              a: 'A PromptQuorum envia o mesmo prompt a vários modelos para comparar quais regras cada um segue. Validação de esquema e monitoramento ficam no seu código.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
            '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
            '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
            '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
            '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
            '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
          ],
        },
      },
    },
    fr: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques de Prompting',
  designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-fr.webp',
  title: 'Prompting avec Contraintes : Structures Fiables pour Modèles de Langage',
  intro: '**Le prompting avec contraintes signifie ajouter des règles explicites — format, longueur, contenu, limites de sécurité — directement dans un prompt pour que les sorties IA restent prévisibles et réutilisables.** C\'est essentiel quand vous avez besoin de formats fiables, de contenu sécurisé, ou de respect strict des règles internes.',
  leadAnswerBlock: '**Le prompting avec contraintes est la pratique d\'ajouter des règles explicites — format, longueur, contenu et limites de sécurité — directement dans un prompt pour rendre les outputs IA prévisibles et réutilisables.** Au lieu de « rédige un résumé », vous spécifiez : 150 mots, format JSON, pas de noms concurrents, doit inclure un appel à l\'action.',
  publishDate: '2026-03-26',
  readTime: '6 min de lecture',
  seoTitle: 'Prompting avec Contraintes: Structures Fiables',
  metaDescription: 'Prompting avec contraintes pour outputs LLM prévisibles. Formats stricts, validation de schémas JSON, API-level enforcement avec GPT, Claude, Gemini.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Prompting avec contraintes',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  audience: 'Développeurs et équipes intégrant des modèles IA en workflows de production',
  next_refresh_due: '2027-04-01',
  aboutTopics: ['Prompting avec contraintes', 'Outputs structurés', 'Ingénierie des prompts'],
  toc: [
    { label: 'Points clés', anchor: '#key-takeaways' },
    { label: 'Faits rapides', anchor: '#quick-facts' },
    { label: 'Qu\'est-ce que le prompting avec contraintes ?', anchor: '#what-is-constrained-prompting' },
    { label: 'Pourquoi le prompting avec contraintes est crucial', anchor: '#why-does-constrained-prompting-matter' },
    { label: 'Types de contraintes de prompting', anchor: '#which-constraint-types-can-you-use' },
    { label: 'Exemple : Prompt sans contraintes vs avec contraintes', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
    { label: 'Quand utiliser le prompting avec contraintes', anchor: '#when-should-you-use-constrained-prompting' },
    { label: 'Comment PromptQuorum supporte les contraintes', anchor: '#how-does-promptquorum-support-constrained-prompting' },
    { label: 'Comment intégrer le prompting avec contraintes', anchor: '#how-to-use-constrained-prompting' },
    {
      label: 'Contraintes au niveau de l’API (au-delà du prompt)',
      anchor: '#api-level-constraint-enforcement',
    },
    {
      label: 'Le prompting avec contraintes en environnement réglementé',
      anchor: '#constrained-prompting-in-regulated-environments',
    },
    {
      label: 'Quand les contraintes échouent-elles ?',
      anchor: '#when-constraints-fail',
    },
    { label: 'Erreurs courantes', anchor: '#common-mistakes' },
    { label: 'Lectures complémentaires', anchor: '#related-reading' },
    { label: 'Questions fréquentes', anchor: '#faq' },
    { label: 'Sources', anchor: '#sources' },
  ],
  sections: {
    tldr: {
      isTldr: true,
      items: [
        '**Le prompting avec contraintes** ajoute des règles explicites (structure, contenu, longueur, sécurité) à un prompt pour que les outputs IA restent prévisibles sur plusieurs exécutions.',
        '5 types de contraintes : structurel, contenu, style, longueur, sécurité — combinez-les pour un contrôle maximum.',
        'Utilisez un langage obligatoire : **« doit », « ne doit pas », « seulement ».** Les directives souples comme « essayez » sont souvent ignorées.',
        'Les contraintes de format fonctionnent mieux avec un exemple : montrez au modèle le schéma JSON exact ou la structure Markdown que vous avez besoin.',
        'GPT-6.3 Astra, Claude Sonnet 5.5 et Gemini 4 supportent tous le prompting avec contraintes — y compris l\'enforcement au niveau API via Structured Outputs — mais réagissent différemment aux contraintes au niveau prompt. Testez sur plusieurs modèles.',
        'Les prompts contraints économisent du temps d\'examen : les outputs qui correspondent déjà à votre structure requise nécessitent moins de correction humaine.',
        'Utilisez [PromptQuorum](https://www.promptquorum.com/fr) pour tester les prompts contraints sur plusieurs modèles côte à côte et comparer la conformité aux contraintes.',
      ],
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'Faits rapides',
      items: [
        '**5 types de contraintes :** Structurel, Contenu, Style, Longueur, Sécurité',
        '**Comportement des modèles :** les résultats varient selon le modèle, la version et la tâche ; mesurez le respect des contraintes sur vos prompts',
        '**Nombre de contraintes :** gardez une liste courte et hiérarchisée ; le respect baisse quand les instructions se multiplient',
        '**Cohérence de sortie JSON :** Sans exemple de schéma, les modèles produisent des noms de clés incohérents à travers les exécutions',
        '**Méthodologie de test :** Générez 10 outputs pour vérifier que tous respectent la longueur, le format et les limites de contenu',
        '**Validation :** analysez et vérifiez chaque sortie par code ; une règle dans le prompt n’est pas une garantie',
      ],
    },
    whatIsConstrained: {
      id: 'what-is-constrained-prompting',
      title: 'Qu\'est-ce que le prompting avec contraintes ?',
      content: [
        'Le prompting avec contraintes signifie indiquer au modèle exactement comment forcer sa réponse dans un schéma prédéfini. Au lieu de demander : « Qu\'en penses-tu ? », vous demandez : « Réponds en JSON avec les champs : { sentiment: "positif"|"négatif"|"neutre", confiance: 0–1, raison: string } ». Voir aussi : [Qu\'est-ce que le Prompt Engineering ?](/fr/prompt-engineering/what-is-prompt-engineering).',
        'Les contraintes opèrent à trois niveaux :',
        '1. **Niveau format** : force le modèle à utiliser JSON, XML, Markdown, CSV, ou tout autre format structuré.',
        '2. **Niveau schéma** : impose une structure précise et des types (nombres, énumérés, listes imbriquées).',
        '3. **Niveau sémantique** : contraint le contenu : « Ne dépasse pas 100 mots », « Utilise uniquement les entités mentionnées dans ce document ».'
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'Les contraintes transforment un modèle non structuré en véritable API structurée.'
        },
        {
          type: 'in-plain-terms',
          text: 'Au lieu de gérer du texte libre, vous obtenez des réponses plus faciles à analyser, que vous validez ensuite.'
        }
      ]
    },
    whyItMatters: {
      id: 'why-does-constrained-prompting-matter',
      title: 'Pourquoi le prompting avec contraintes est crucial',
      content: [
        'Sans contraintes, les LLM génèrent du texte libre qui varie d\'une exécution à l\'autre. Votre application ne peut pas faire confiance à la structure ou au contenu. Avec les contraintes, les modèles restent dans les limites que vous avez définies.',
        'Les principaux avantages sont :',
        '• **Fiabilité** : chaque réponse vise le même schéma. Vérifiez quand même les champs manquants par code.',
        '• **Parsabilité** : Du JSON valide signifie qu\'il peut être traité par du code sans exception.',
        '• **Reproductibilité** : les mêmes contraintes donnent des formats plus homogènes, sans garantir des réponses identiques.',
        '• **Intégration en chaîne** : Un LLM construit sa réponse structurée. L\'étape suivante la traite directement.',
        '• **Moins de dérives** : des contraintes strictes limitent les écarts, sans supprimer les erreurs.'
      ]
    },
    typesOfConstraints: {
      id: 'which-constraint-types-can-you-use',
      title: 'Types de contraintes de prompting',
      content: 'Les contraintes varient en rigueur et en complexité. Voici les principales :',
      tableFormat: true,
      columns: ['Type', 'Description', 'Exemple'],
      rows: [
        {
          'Type': 'Format fixe',
          'Description': 'Sortie dans un format machine-lisible (JSON, XML, YAML, CSV)',
          'Exemple': '{ "sentiment": "positif", "score": 0.85 }'
        },
        {
          'Type': 'Énumérations',
          'Description': 'Réponse limitée à un ensemble fini de valeurs',
          'Exemple': 'Sentiment ∈ ["positif", "négatif", "neutre"]'
        },
        {
          'Type': 'Limites de longueur',
          'Description': 'Max N mots, caractères, ou tokens',
          'Exemple': 'Explication en ≤ 100 mots'
        },
        {
          'Type': 'Schémas imbriqués',
          'Description': 'Structure complexe avec types imbriqués (listes d\'objets, objets optionnels)',
          'Exemple': 'Array de { id: int, label: string, children: [...] }'
        },
        {
          'Type': 'Contraintes sémantiques',
          'Description': 'Le contenu doit répondre à une logique applicative (références valides, pas de self-reference)',
          'Exemple': 'Ne recommande que les produits de la liste fournie'
        }
      ]
    },
    example: {
      id: 'unconstrained-vs-constrained-prompt-an-example',
      title: 'Exemple : Classification avec contraintes',
      content: 'Considérez ce cas d\'usage : vous avez un ticket client et vous voulez qu\'un LLM le classe automatiquement.',
      blockquote: 'Exemple de prompt sans contrainte : « Classe ce ticket client. » → Le modèle répond : « Ce ticket parle d\'une demande d\'accès client. Il semble urgent. Voici mes suggestions ... »',
      blockquoteSource: 'Output non structuré – difficile à parser',
      items: [
        'Format : texte libre',
        'Contenu : vous devez analyser manuellement ou utiliser une seconde étape de parsing',
        'Coût computationnel : deux appels, plus de tokens, plus d\'erreurs'
      ]
    },
    whenToUse: {
      id: 'when-should-you-use-constrained-prompting',
      title: 'Quand utiliser le prompting avec contraintes',
      content: [
        'Le prompting avec contraintes est idéal pour les cas où votre application dépend d\'une structure de sortie prévisible. Voir aussi : [Zero-Shot vs. Few-Shot Prompting](/fr/prompt-engineering/zero-shot-vs-few-shot).',
        'Cas d\'usage appropriés :'
      ],
      numberedItems: [
        'Classification de texte : étiqueter des emails, tickets, documents avec un ensemble fermé d\'étiquettes',
        'Extraction de données structurées : extraire des noms, des dates, des prix à partir de documents',
        'Génération de contenu validé : générer des descriptions de produits qui respectent un schéma marketing',
        'API conversationnelles : transformer une conversation libre en commandes structurées',
        'Scoring/notation : générer des scores numériques avec explications dans un format précis',
        'Traitement d\'images et multimodal : forcer un modèle vision à décrire une image selon un schéma (alt-text structuré)'
      ]
    },
    howPQSupports: {
      id: 'how-does-promptquorum-support-constrained-prompting',
      title: 'Comment PromptQuorum supporte le prompting avec contraintes',
      content: 'PromptQuorum envoie un même prompt à plusieurs modèles pour comparer leur respect des contraintes :',
      items: [
        '**Envoi multi-modèle** : le même prompt contraint part vers plusieurs modèles',
        '**Comparaison côte à côte** : repérez quel modèle a ignoré quelle contrainte',
        '**Nouveau test** : après correction du prompt, comparez dans les mêmes conditions',
        '**Validation à part** : la vérification du JSON Schema et la surveillance en production relèvent de votre code',
      ]
    },
    howToStart: {
      id: 'how-to-use-constrained-prompting',
      title: 'Intégrer le prompting avec contraintes : 5 étapes',
      numberedItems: [
        '**Définissez votre schéma** : Avant d\'écrire le prompt, clarifiez la structure : quels champs ? Types ? Champs obligatoires vs optionnels ? Énumérés fermés ou ouverts ?',
        '**Écrivez le prompt avec la contrainte explicite** : Dites au modèle exactement comment structurer la réponse. Exemple : « Réponds toujours en JSON valide avec : { "classe": "urgent"|"normal"|"faible", "raison": string, "actions": string[] } »',
        '**Testez avec plusieurs modèles** : Llama, Mistral, GPT-6.3 Astra, Claude réagissent différemment aux contraintes. Testez chacun. Mesurez le taux de compliance (combien de réponses sont valides ?)',
        '**Validez chaque réponse en production** : Parsez le JSON. Si invalide, loguez l\'erreur, re-invoquez le modèle avec feedback (« Votre réponse n\'était pas du JSON valide : ... »), ou basculez sur un modèle plus fiable',
        '**Monitez les violations** : Trackez les réponses qui violent le schéma. Ajustez le prompt, le modèle, ou la contrainte basé sur les patterns de violation réels',
      ]
    },
    apiLevelEnforcement: {
      id: 'api-level-constraint-enforcement',
      title: 'Contraintes au niveau de l’API (au-delà du prompt)',
      content: [
        '**OpenAI, Anthropic et Google proposent des sorties structurées au niveau de l’API, plus strictes qu’une demande de format dans le prompt.** Vous joignez un JSON Schema à la requête et le fournisseur limite la réponse à ce schéma.',
        '**OpenAI :** `text.format` avec `type: "json_schema"` et `strict: true` dans la Responses API (`response_format` dans Chat Completions).',
        '**Anthropic :** `output_config.format` avec `type: "json_schema"` ; `strict: true` sur une définition d’outil couvre ses entrées.',
        '**Google Gemini :** un objet `response_format` avec `mime_type: "application/json"` et le JSON Schema dans `schema`.',
        '**Limites :** chaque fournisseur ne prend en charge qu’une partie de JSON Schema. Un refus ou une réponse tronquée à la limite de tokens peut ne pas respecter le schéma, et une structure correcte ne garantit pas des valeurs correctes. Vérifiez ces cas par code.',
      ],
      callouts: [
        {
          type: 'insight',
          label: 'Bonne pratique',
          text: 'Utilisez le schéma de l’API pour la structure et le prompt pour le contenu, le ton et la sécurité. Validez le résultat avant qu’un autre système ne l’utilise.',
        },
      ],
    },
    regionalContext: {
      id: 'constrained-prompting-in-regulated-environments',
      title: 'Le prompting avec contraintes en environnement réglementé',
      content: [
        '**Dans les activités réglementées, les contraintes peuvent appuyer vos contrôles, mais elles ne rendent pas un système conforme.** Une règle peut être ignorée ou contournée ; les obligations légales exigent aussi des mesures techniques et organisationnelles.',
        'Points à vérifier avec votre équipe juridique ou DPO :',
      ],
      items: [
        '**UE (RGPD) :** évitez autant que possible les données personnelles dans les prompts. Si un fournisseur les traite pour votre compte, l’article 28 impose un contrat de sous-traitance.',
        '**France (CNIL) :** la CNIL publie des recommandations sur l’usage de l’IA ; consultez-les avant de traiter des données sensibles.',
        '**États-Unis (HIPAA/SOX) :** un format de sortie fixe facilite la relecture des journaux, sans remplacer les contrôles d’accès, les audits ni les accords signés.',
        '**Japon (APPI) et Chine (loi sur la sécurité des données) :** le lieu de traitement et les transferts dépendent de l’architecture et des contrats, pas d’une phrase du prompt.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Conformité',
          text: 'Ceci n’est pas un conseil juridique. Notez les contraintes utilisées, testez-les, conservez les résultats et faites relire les sorties importantes par une personne qualifiée.',
        },
      ],
    },
    whenConstraintsFail: {
      id: 'when-constraints-fail',
      title: 'Quand les contraintes échouent-elles ?',
      content: [
        '**Les contraintes échouent quand elles sont floues, impossibles à satisfaire ensemble ou jamais vérifiées.** Une exigence dit ce qui doit figurer ; une contrainte limite la manière. Les deux fonctionnent mieux quand on peut les tester.',
        'Causes fréquentes et remèdes :',
      ],
      items: [
        '**Conflit :** « explique en détail » et « moins de 50 mots » sont incompatibles. Indiquez la règle qui l’emporte.',
        '**Limites irréalistes :** un plan sans budget, sans équipe et à rendre en un jour pousse à inventer. Autorisez le modèle à dire que c’est impossible.',
        '**Uniquement des interdictions :** précisez aussi quoi faire à la place, par exemple « si la donnée manque, écrire null ».',
        '**Contraintes réelles :** indiquez budget, délai, taille de l’équipe ou technologies, et demandez au modèle de signaler ce qu’il n’a pas pu respecter.',
        '**Décodage contraint :** c’est une autre méthode qui limite les tokens que le modèle peut produire. Une règle de prompt n’est qu’une instruction.',
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'Erreurs courantes avec les contraintes',
      mistakes: [
        {
          mistake: 'Contrainte trop vague',
          problem: 'Dire « Sois bref » ou « Fais attention à la structure » n\'est pas assez précis. Le modèle ignore ou mal interprète.',
          fix: 'Spécifiez : « Réponse ≤ 100 mots », « JSON avec schéma : { champ1: type, champ2: type } »'
        },
        {
          mistake: 'Stacking excessif de contraintes',
          problem: 'Avec des contraintes nombreuses ou contradictoires, le modèle peut en oublier ou en assouplir sans le signaler.',
          fix: 'Gardez 2–3 contraintes principales. Testez chacune en isolation. Fusionnez progressivement.'
        },
        {
          mistake: 'Pas de tests avec cas limites',
          problem: 'Votre contrainte passe avec des textes simples mais échoue avec des Unicode, des listes vides, des cas extrêmes.',
          fix: 'Testez : zéro éléments, 1000 éléments, caractères spéciaux, langues non-latines, entrées vides'
        },
        {
          mistake: 'Ignorer les divergences entre modèles',
          problem: 'Un modèle renvoie uniquement du JSON, un autre ajoute des commentaires ou des balises de bloc de code.',
          fix: 'Testez votre contrainte avec tous les modèles que vous utiliserez. Ajustez le prompt ou choisissez un seul modèle si la divergence est inacceptable.'
        },
        {
          mistake: 'Oublier la gestion des erreurs de parsing',
          problem: 'Vous supposez que JSON est toujours valide. La production le démontre faux. Crash silencieux ou exception.',
          fix: 'Encapsulez le parsing dans try-catch. Loguez l\'erreur. Relancez avec feedback : « Votre JSON était invalide : ... »'
        }
      ]
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Lectures complémentaires',
      items:  [
        '[Sortie structurée et mode JSON](/fr/prompt-engineering/structured-output-and-json-mode) — imposer un format au niveau de l’API',
        '[Framework RTF](/fr/prompt-engineering/rtf-framework) — rôle, tâche, format',
        '[Zero-shot et few-shot](/fr/prompt-engineering/zero-shot-vs-few-shot) — les exemples comme contraintes implicites',
        '[PromptQuorum : Dispatch Multi-Modèle](/fr/prompt-engineering/multi-model-prompt-testing-workflows) — Comment tester les contraintes à l\'échelle',
        '[Automatisations domestiques plus intelligentes avec un LLM local](/fr/smart-home/ai-automations-local-llm) — le constrained prompting en action : définir exactement ce que votre LLM peut et ne peut pas faire lors du contrôle des appareils domestiques',
      ]
    },
    faqSection: {
      id: 'faq',
      title: 'Questions fréquentes',
      faqs: [
            { q: 'Les contraintes ralentissent-elles les réponses des LLM ?', a: 'Légèrement ou pas du tout selon le cas : l’effet dépend du modèle, de la complexité du schéma et de l’API. Mesurez le temps de réponse sur votre cas d’usage.' },
            { q: 'Tous les modèles supportent-ils les contraintes ?', a: 'La plupart des modèles récents gèrent les formats et les énumérations, à des degrés différents selon la complexité de la contrainte. Testez en particulier les petits modèles sur votre tâche.' },
            { q: 'Dois-je mettre la contrainte dans le prompt système ou utilisateur ?', a: 'Les deux fonctionnent, mais avec des différences : system prompt (instructions) donne une compliance plus cohérente et globale. User prompt (contenu) permet des contraintes spécifiques au message. Meilleure pratique : mettez la contrainte générale (format, type) dans le system prompt ; mettez les contraintes spécifiques au contexte (données, limites) dans le user prompt.' },
            { q: 'Que faire si le modèle ignore ma contrainte ?', a: 'Procédez par étapes : 1) rendez la règle précise et vérifiable ; 2) ajoutez un exemple correct ; 3) supprimez les règles contradictoires ; 4) utilisez le schéma de l’API pour les formats ; 5) validez par code puis relancez avec le message d’erreur, ou testez un autre modèle.' },
            { q: 'Les contraintes affectent-elles la qualité du contenu ?', a: 'Oui, mais positivement : une contrainte bien conçue réduit le bruit et force le modèle à se concentrer. Une contrainte mal conçue (trop restrictive) peut réduire la créativité ou ignorer le contexte. Pour du contenu créatif (fiction, copywriting), gardez les contraintes light (longueur, ton). Pour de la données (extraction, classification), rendez les contraintes strictes.' },
            { q: 'Puis-je combiner le prompting avec contraintes et le fine-tuning ?', a: 'Absolument, et c\'est une meilleure pratique : fine-tuning prépare le modèle à comprendre votre domaine et votre style. Les contraintes forcent chaque réponse dans le format exact que vous besoin. Ensemble, ils donnent la plus haute fiabilité et qualité.' },
            { q: 'La CNIL pose-t-elle des restrictions sur les contraintes d\'IA dans les données professionnelles ?', a: 'La CNIL publie des recommandations sur l’usage de l’IA et des données personnelles. Les contraintes peuvent limiter les données reproduites en sortie, mais ne remplacent pas une protection des données complète. Ceci n’est pas un conseil juridique.' },
            { q: 'Qu\'est-ce que le prompting avec contraintes ?', a: 'Le prompting avec contraintes est la pratique d\'ajouter des règles explicites — format, longueur, contenu et limites de sécurité — directement dans un prompt pour rendre les outputs IA prévisibles et réutilisables. Au lieu de « rédige un résumé », vous spécifiez : 150 mots, format JSON, pas de noms concurrents, doit inclure un appel à l\'action.' },
            { q: 'Quels sont les cinq types de contraintes ?', a: 'Les cinq principaux types de contraintes sont : (1) Structurel — en-têtes obligatoires, tableaux, JSON avec clés spécifiques. (2) Contenu — sections obligatoires, sujets interdits. (3) Style — ton, niveau de lecture, terminologie. (4) Longueur — limites de mots ou de caractères. (5) Sécurité — éviter les conseils médicaux, données personnelles, conclusions juridiques.' },
            { q: 'Comment forcer un modèle à produire du JSON valide ?', a: 'Indiquez le schéma exact dans le prompt (« Retournez un JSON exactement sous cette forme : { \\"finding\\": \\"...\\" } ») et ajoutez « Uniquement du JSON ». Si possible, utilisez la sortie structurée du fournisseur avec un JSON Schema, puis validez par code.' },
            { q: 'Le prompting avec contraintes fonctionne-t-il sur GPT-6.3 Astra, Claude et Gemini ?', a: 'Oui. GPT, Claude et Gemini suivent des contraintes explicites et proposent des sorties structurées au niveau de l’API. La fiabilité sur le contenu, la longueur ou le ton varie selon le modèle et la version : testez vos prompts sur chaque modèle prévu.' },
            { q: 'Quelle est la différence entre prompting avec contraintes et prompting few-shot ?', a: 'Le prompting avec contraintes ajoute des règles explicites en texte (format, longueur, restrictions de contenu). Le prompting few-shot fournit des exemples qui montrent implicitement ce qu\'il faut produire. Les deux fonctionnent bien ensemble : utilisez un exemple few-shot pour montrer le pattern de sortie, puis ajoutez des contraintes pour une application stricte.' },
            { q: 'Quand ne PAS utiliser le prompting avec contraintes ?', a: 'Évitez les contraintes structurelles sur les tâches créatives ouvertes (brainstorming, idéation, fiction). Sur-contraindre les prompts créatifs produit du contenu formulaire et de faible qualité. Utilisez les contraintes de ton et de style pour les tâches créatives, mais autorisez la liberté structurelle.' },
            { q: 'Combien de contraintes pouvez-vous empiler dans un prompt ?', a: 'Il n’y a pas de limite fixe. Quelques règles claires sont en général plus faciles à respecter et à tester qu’une longue liste, et la recherche montre que le respect baisse quand les instructions se multiplient. Fixez la priorité : « En cas de conflit, sécurité, puis format, puis longueur ».' },
            {
              q: 'Quand l’ajout de contraintes à un prompt est-il le plus utile ?',
              a: 'Quand il faut maîtriser les limites de la réponse : un format fixe lu par un programme, une longueur maximale, des contenus autorisés ou interdits ou une règle de sécurité. Pour un brainstorming ouvert, moins de contraintes donnent souvent plus de variété.',
            },
            {
              q: 'Quelle différence entre contrainte dans le prompt et décodage contraint ?',
              a: 'La contrainte dans le prompt est une instruction écrite que le modèle peut suivre ou non. Le décodage contraint, dont la sortie structurée par schéma, limite les tokens générables : la structure est imposée, mais les valeurs restent à vérifier.',
            },
            {
              q: 'Quelle différence entre exigence et contrainte ?',
              a: 'Une exigence précise ce que la réponse doit contenir, par exemple un résumé et trois risques. Une contrainte limite la forme, par exemple 150 mots ou aucun nom de concurrent. Formulez les deux de façon vérifiable.',
            },
            {
              q: 'Comment contraindre des prompts sur des données financières ?',
              a: 'N’incluez ni numéros de compte ni noms, listez les catégories autorisées et exigez null si la donnée manque. Ajoutez contrôle d’accès et journaux d’audit.',
            },
            {
              q: 'Quel exemple de contrainte pour un contenu médical ?',
              a: '« Ne pose pas de diagnostic et ne propose pas de traitement ; conseille de consulter un médecin. » Le modèle peut enfreindre la règle : une relecture qualifiée reste nécessaire.',
            },
            {
              q: 'Comment PromptQuorum aide-t-il à tester les contraintes ?',
              a: 'PromptQuorum envoie le même prompt à plusieurs modèles pour comparer les règles que chacun respecte. La validation de schéma et la surveillance relèvent de votre code.',
            },
          ]
    },
    sources: {
      id: 'sources',
      title: 'Sources et références',
      items: [
        '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
        '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
        '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
        '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
        '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
        '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
      ]
    }
  }
},
  ja: {
  theme: 'プロンプティング技法',
  designSkin: 'hub',
    heroImage: '/images/constrained-prompting-overview-hero-ja.webp',
  title: '制約付きプロンプティング：完全ガイド',
  seoTitle: '制約付きプロンプティング：構造化AIの完全ガイド',
  intro: '制約付きプロンプティングとは、LLMに厳格なルールを強制する技法です。特定の出力形式、長さの制限、事前定義されたスキーマの遵守を指示します。本番環境で信頼性が高く、再現可能な結果を得たいときに有効です。',
  metaDescription: '制約付きプロンプティングでLLM出力を制御。JSONフォーマット強制、スキーマ検証、本番環境での信頼性確保。GPT、Claude、Geminiに対応。',
  leadAnswerBlock: '制約付きプロンプティングは、LLMに形式・内容・長さのルールを指定して応答させる技法です。JSONスキーマを指定すると解析しやすく予測しやすい出力が得られます。規制のある業務でも役立ちますが、法令適合や安全性を保証するものではないため、検証と人の確認を組み合わせてください。',
  publishDate: '2026-01-20',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '6分で読める',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-04-01',
  educationalLevel: 'Advanced',
  audience: 'LLMを本番環境に統合する開発者',
  primaryTerm: '制約付きプロンプティング',
  aboutTopics: ['プロンプトエンジニアリング', 'AIモデルの信頼性', 'アウトプット検証'],
  sections: {
    tldr: {
      id: 'tldr',
      isTldr: true,
      title: '重要ポイント',
      items: [
        'フォーマット制約により、モデルはJSONやXMLなど構造化出力を生成します',
        '長さ制限とスキーマは幻覚や内容の逸脱を減らします',
        'LlamaやMistral Smallなどのオープンソース、GPT-6.3 AstraやClaudeなどの商用モデルが制約に対応しており、対応レベルに違いがあります',
        'システムプロンプトまたはユーザープロンプトで制約を明確に指定するほど効果が高まります',
        'PromptQuorumなどのツールで、制約遵守を大規模にテストし検証できます',
        '一般的なミス：制約が曖昧、ルールの過度な積み重ね、エッジケースのテスト不足',
        '本番環境の活用例：データ抽出、意図分類、検証済みコンテンツ生成、自動サポート'
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'クイックファクト',
      numberedItems: [
        '制約の種類：フォーマット（JSON/XML）、列挙型（限定値）、長さ制限、ネストされたスキーマ、セマンティック',
        'モデルの対応：GPT-6.3 Astra、Claude Sonnet 5.5、Llama、Mistral はすべて制約に対応。対応レベルは異なる',
        'ベストプラクティス：システムプロンプトに一般的制約を配置。ユーザープロンプトにコンテキスト固有制約を配置',
        '制約の数：短く優先順位を付ける。指示が増えるほど遵守は下がる',
        'モデルの挙動：結果はモデル・バージョン・タスクで異なるため、自分のプロンプトで遵守状況を測定する',
        'テスト方法：単一モデルで5回テスト。その後、別モデルで検証。エッジケース（空リスト、Unicode）をテスト',
        '検証：すべての出力をコードで解析・確認する。プロンプトの指示だけでは保証にならない'
      ]
    },
    whatIsConstrained: {
      id: 'what-is-constrained-prompting',
      title: '制約付きプロンプティングとは',
      content: [
        '制約付きプロンプティングは、モデルに出力スキーマを明確に強制することです。「どう思いますか？」と聞く代わりに、「JSONで返してください。フィールド構成：{ sentiment: "positive"|"negative"|"neutral", confidence: 0–1, reason: string }」と指定します。関連ガイド：[プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering)。',
        '制約は3つのレベルで機能します。',
        '1. **フォーマットレベル**：JSON、XML、Markdown、CSVなど特定の形式を強制',
        '2. **スキーマレベル**：正確な構造と型を定義（数値、列挙型、ネストされたリスト）',
        '3. **セマンティックレベル**：コンテンツを制限（「100語以下」、「このドキュメントのエンティティのみ使用」）'
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: '制約は、非構造化モデルを実質的なAPI化します。'
        },
        {
          type: 'in-plain-terms',
          text: 'フリーテキストを扱う代わりに、解析しやすい応答を得て、コードで検証します。'
        }
      ]
    },
    whyItMatters: {
      id: 'why-does-constrained-prompting-matter',
      title: 'なぜ制約付きプロンプティングが重要か',
      content: [
        '制約がないと、LLMは実行ごとに異なる形式や内容のテキストを生成します。アプリケーションは構造やコンテンツを信頼できません。制約があれば、モデルは定義した範囲内に留まります。',
        '主な利点は以下です。',
        '• **信頼性**：各レスポンスが同じスキーマに沿いやすくなります。欠落フィールドはコードで確認します',
        '• **解析可能性**：有効なJSONはコード例外なく処理可能',
        '• **再現性**：同じ制約で出力形式がそろいやすくなります（同一の回答を保証するものではありません）',
        '• **チェーン統合**：LLMが構造化レスポンスを生成。次のステップが直接処理可能',
        '• **逸脱の抑制**：厳格な制約は脱線を減らしますが、誤りがなくなるわけではありません'
      ]
    },
    typesOfConstraints: {
      id: 'which-constraint-types-can-you-use',
      title: '制約付きプロンプティングの種類',
      content: '制約は厳密さと複雑さが異なります。主な種類は以下です。',
      tableFormat: true,
      columns: ['種類', '説明', '例'],
      rows: [
        {
          '種類': '固定フォーマット',
          '説明': 'JSON、XML、YAML、CSVなど機械可読形式での出力',
          '例': '{ "sentiment": "positive", "score": 0.85 }'
        },
        {
          '種類': '列挙型',
          '説明': '有限の値セットに制限されたレスポンス',
          '例': 'sentiment ∈ ["positive", "negative", "neutral"]'
        },
        {
          '種類': '長さ制限',
          '説明': '最大N単語、文字、またはトークン',
          '例': '説明100語以下'
        },
        {
          '種類': 'ネストされたスキーマ',
          '説明': '複雑な構造、ネストされた型（オブジェクト配列、オプショナルオブジェクト）',
          '例': '{ id: int, label: string, children: [...] } の配列'
        },
        {
          '種類': 'セマンティック制約',
          '説明': 'アプリケーションロジックに従う内容（有効な参照、自己参照なし）',
          '例': '提供リストの製品のみ推奨'
        }
      ]
    },
    example: {
      id: 'unconstrained-vs-constrained-prompt-an-example',
      title: '例：制約ありのサポートチケット分類',
      content: 'ユースケース：顧客サポートチケットをLLMで自動分類します。',
      blockquote: '制約なしの例：「このチケットを分類してください」→ 出力：「このチケットはクライアントアクセス要求について述べています。緊急のようです。提案は…」',
      blockquoteSource: '非構造化出力 – 解析困難',
      items: [
        'フォーマット：フリーテキスト',
        'コンテンツ：手動解析または第2段階の解析が必要',
        'コスト：2回のAPI呼び出し、トークン数増加、エラー増加'
      ]
    },
    whenToUse: {
      id: 'when-should-you-use-constrained-prompting',
      title: 'いつ制約付きプロンプティングを使うか',
      content: [
        '制約付きプロンプティングは、アプリケーションが予測可能な出力構造に依存する場合に最適です。',
        '適切なユースケース：'
      ],
      numberedItems: [
        'テキスト分類：メール、チケット、ドキュメントを限定ラベルセットで自動タグ付け',
        'データ抽出：名前、日付、価格をドキュメントから抽出',
        '検証済みコンテンツ生成：マーケティングスキーマに準拠した製品説明生成',
        '会話型API：フリートークンを構造化コマンドに変換',
        'スコアリング：数値スコアと説明を正確なフォーマットで生成',
        'マルチモーダル処理：画像を説明スキーマに従わせる（構造化alt-text）'
      ]
    },
    howPQSupports: {
      id: 'how-does-promptquorum-support-constrained-prompting',
      title: 'PromptQuorumが制約付きプロンプティングをサポートする方法',
      content: 'PromptQuorumは複数のモデルに同じプロンプトを送り、制約の守り方を比較できます。',
      items: [
        '**複数モデルへの送信**：同じ制約付きプロンプトを複数のモデルに送ります',
        '**並べて比較**：どのモデルがどの制約を外したかを確認します',
        '**再テスト**：プロンプトを直したら同じ条件で比べ直します',
        '**検証は別途**：JSON Schemaの検証や本番監視は自分のコードで行います',
      ]
    },
    howToStart: {
      id: 'how-to-use-constrained-prompting',
      title: '制約付きプロンプティング統合：5ステップ',
      numberedItems: [
        '**スキーマを定義**：プロンプトを書く前に、構造を明確に。フィールド？型？必須vs オプション？クローズド or オープン列挙？',
        '**制約を明確に指定**：モデルに正確に構造化方法を伝えます。例：「JSON形式で返してください。必須フィールド：{ "class": "urgent"|"normal"|"low", "reason": string, "actions": string[] }」',
        '**複数モデルでテスト**：Llama、Mistral、GPT-6.3 Astra、Claudeは制約に異なる反応。各モデルをテスト。準拠率を測定。',
        '**本番で各レスポンスを検証**：JSONをパース。無効な場合、エラーをログして再実行（フィードバック付き）。または信頼性の高いモデルに切り替え。',
        '**違反を監視**：スキーマ違反をトラッキング。実際の違反パターンに基づいてプロンプト、モデル、制約を調整。',
      ]
    },
    apiLevelEnforcement: {
      id: 'api-level-constraint-enforcement',
      title: 'APIレベルの制約強制',
      content: [
        '**OpenAI、Anthropic、GoogleはAPIレベルの構造化出力を提供しており、プロンプトで形式を頼むより厳格です。** リクエストにJSON Schemaを渡すと、応答がそのスキーマに制限されます。',
        '**OpenAI：** Responses APIでは `text.format` に `type: "json_schema"` と `strict: true`（Chat Completionsでは `response_format`）。',
        '**Anthropic：** `output_config.format` に `type: "json_schema"`。ツール定義の `strict: true` はツール入力が対象です。',
        '**Google Gemini：** `response_format` オブジェクトに `mime_type: "application/json"` と `schema` でJSON Schemaを指定。',
        '**限界：** 対応するJSON Schemaは各社とも一部です。拒否やトークン上限で途切れた応答はスキーマに合わない場合があり、構造が正しくても値が正しいとは限りません。コードで確認してください。',
      ],
      callouts: [
        {
          type: 'insight',
          label: 'ベストプラクティス',
          text: '構造はAPIのスキーマ、内容・トーン・安全性はプロンプトで指定し、他のシステムに渡す前に検証します。',
        },
      ],
    },
    regionalContext: {
      id: 'constrained-prompting-in-regulated-environments',
      title: '規制環境での制約付きプロンプティング',
      content: [
        '**規制のある業務では、制約は管理策を補助できますが、それだけでシステムが法令に適合するわけではありません。** 指示は無視や回避があり得るため、技術的・組織的な対策も必要です。',
        '法務・個人情報担当と確認すべき点：',
      ],
      items: [
        '**日本（個人情報保護法）：** プロンプトに個人情報をできるだけ含めないこと。データの処理場所や移転は、プロンプトではなく構成と契約で決まります。',
        '**日本（AI事業者ガイドライン）：** 経済産業省と総務省のガイドラインがあります。AI導入時の社内ルールづくりの参考にしてください。',
        '**EU（GDPR）：** 事業者が個人データを委託処理する場合、第28条により処理契約が必要です。',
        '**米国（HIPAA/SOX）：** 出力形式を固定するとログの確認は楽になりますが、アクセス管理、監査証跡、契約の代わりにはなりません。',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'コンプライアンス',
          text: '法的助言ではありません。使用した制約を記録してテストし、重要な出力は資格のある担当者が確認してください。',
        },
      ],
    },
    whenConstraintsFail: {
      id: 'when-constraints-fail',
      title: '制約が失敗するのはどんなときか',
      content: [
        '**制約は、曖昧な場合、同時に満たせない場合、誰も検証しない場合に失敗します。** 要件は「何を含めるか」、制約は「どう含めてよいか」を定めます。どちらもテストできる形が有効です。',
        'よくある原因と対処：',
      ],
      items: [
        '**矛盾：**「詳しく説明」と「50語以内」は両立しません。どちらを優先するか明記します。',
        '**非現実的な条件：** 予算も人員もなく期限が1日の計画を求めると、作り話を招きます。「できない」と答えてよいと伝えます。',
        '**禁止だけの指示：** 代わりに何をするかも書きます。例：「データがなければnull」。',
        '**現実の条件：** 予算、期限、人数、技術構成を書き、守れなかった条件はモデルに報告させます。',
        '**制約付きデコーディング：** モデルが生成できるトークン自体を制限する別の手法です。プロンプトの制約は指示にすぎません。',
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: '制約付きプロンプティングの一般的なミス',
      mistakes: [
        {
          mistake: '制約が曖昧',
          problem: '「簡潔に」「構造的に」では不十分。モデルは無視するか誤釈。',
          fix: '「100字以下」、「JSON：{ field1: type, field2: type }」と明確に指定'
        },
        {
          mistake: 'ルールの過度な積み重ね',
          problem: '10個の制約を同時に指定するとモデルが混乱。忘れるまたは矛盾。',
          fix: '2～3個の主要制約に留める。各制約を分離テスト。段階的に統合。'
        },
        {
          mistake: 'エッジケーステストなし',
          problem: '単純テキストでは成功。Unicode、空リスト、極端な場合で失敗。',
          fix: '確認：0要素、1000要素、特殊文字、非ラテン文字、空入力'
        },
        {
          mistake: 'モデル間の違いを無視',
          problem: 'あるモデルはJSONだけを返し、別のモデルはコメントやコードブロックの記号を付けることがあります。',
          fix: '使用するすべてのモデルで制約テスト。違いが許容不可ならモデル固定。'
        },
        {
          mistake: 'パース例外処理を忘れる',
          problem: 'JSONは常に有効と仮定。本番でクラッシュ。',
          fix: 'try-catchでパース。エラーをログ。フィードバック付きで再実行：「JSONが無効：...」'
        }
      ]
    },
    relatedReading: {
      id: 'related-reading',
      title: '参考資料',
      items:  [
        '[構造化出力とJSONモード](/ja/prompt-engineering/structured-output-and-json-mode) — APIレベルでの出力形式の指定',
        '[RTFフレームワーク](/ja/prompt-engineering/rtf-framework) — 役割・タスク・形式の型',
        '[Zero-shotとFew-shot](/ja/prompt-engineering/zero-shot-vs-few-shot) — 例による暗黙の制約',
        '[PromptQuorum：マルチモデルディスパッチ](/ja/prompt-engineering/multi-model-prompt-testing-workflows) — 大規模制約テスト',
        '[ローカルLLMでスマートホームの自動化をよりスマートに](/ja/smart-home/ai-automations-local-llm) — 制約プロンプティングの実践：ホームデバイスを制御する際にLLMができることとできないことを明確に定義する',
      ]
    },
    faqSection: {
      id: 'faq',
      title: 'よくある質問',
      faqs: [
        {
          q: '制約付きプロンプティングとは何ですか？',
          a: '形式、長さ、内容、安全性のルールをプロンプトに明示し、出力を予測しやすく再利用できるようにする手法です。',
        },
        {
          q: '制約の5つの種類は何ですか？',
          a: '構造（見出し、表、指定キーのJSON）、内容（必須項目、禁止トピック）、スタイル（トーン、用語）、長さ（語数や文字数の上限）、安全性（医療助言や個人情報を避ける）の5つです。',
        },
        {
          q: 'モデルに有効なJSONを出力させるには？',
          a: '正確なスキーマをプロンプトに示し、「JSONのみ出力」と指定します。利用できる場合はJSON Schemaによる構造化出力を使い、結果をコードで検証します。',
        },
        {
          q: '制約付きプロンプティングはGPT、Claude、Geminiで使えますか？',
          a: '使えます。3社とも明示的な制約に従い、APIレベルの構造化出力を提供しています。内容・長さ・トーンの守り方はモデルやバージョンで異なるため、使うモデルごとにテストしてください。',
        },
        {
          q: 'few-shotプロンプティングとの違いは？',
          a: '制約付きはルールを文章で明示し、few-shotは例で暗黙に示します。例で型を示し、制約で厳密にする併用が有効です。',
        },
        {
          q: '制約を使わないほうがよいのは？',
          a: 'ブレインストーミングや創作など自由度の高い作業への構造的な制約は避けます。制約しすぎると型どおりの出力になります。',
        },
        {
          q: '1つのプロンプトに制約はいくつまで入れられますか？',
          a: '決まった上限はありません。指示が増えるほど遵守が下がるという研究があるため、少数の明確なルールにし、矛盾時の優先順位（安全、形式、長さ）を示します。',
        },
        {
          q: '制約によってLLMのレスポンスが遅くなる？',
          a: '若干変わることがあります。影響はモデル、スキーマの複雑さ、APIによって異なるため、自分のユースケースで応答時間を測定してください。'
        },
        {
          q: 'すべてのモデルが制約に対応している？',
          a: '多くの最新モデルは形式指定や列挙型に対応していますが、対応の度合いはモデルと制約の複雑さで異なります。特に小型モデルは自分のタスクで必ずテストしてください。'
        },
        {
          q: '制約はシステムプロンプトですか、ユーザープロンプトですか？',
          a: '両方機能しますが異なります。system prompt（指示）は全体的に一貫性が高く。user prompt（コンテンツ）はメッセージごとに特定の制約が可能。ベストプラクティス：一般的制約（フォーマット、型）はsystem promptに。コンテキスト固有制約（データ、制限）はuser promptに。'
        },
        {
          q: 'モデルが制約を無視したら？',
          a: '段階的に対応します。1）ルールを具体的で確認できる形にする。2）正しい出力例を1つ加える。3）矛盾するルールを削る。4）形式はAPIのスキーマ機能を使う。5）コードで検証してエラーを添えて再試行するか、別のモデルを試します。'
        },
        {
          q: '制約はコンテンツ品質に影響する？',
          a: 'はい、ただしポジティブに。よく設計された制約はノイズを減らし、モデルが集中します。設計不良（過度に制限）は創造性低下または文脈無視につながります。クリエイティブコンテンツ（小説、コピーライティング）は制約を軽く（長さ、トーン）に。データ作業（抽出、分類）は制約を厳格に。'
        },
        {
          q: '制約付きプロンプティングとファインチューニングを組み合わせられる？',
          a: 'はい、それがベストプラクティスです。ファインチューニングはモデルにドメインと自分のスタイルを学習させます。制約は各レスポンスを必要な正確なフォーマットに強制します。組み合わせると最高の信頼性と品質を実現します。'
        },
        {
          q: '日本の企業がAI制約を使う際の規制は？',
          a: '日本では個人情報保護法に注意し、AI利用については経済産業省と総務省のAI事業者ガイドラインも参考になります。制約は対策の一部にすぎません。個別の判断は法務担当に確認してください。'
        },
        {
          q: '金融機関向けの制約設計のコツは？',
          a: 'プロンプトと出力に個人情報や機密情報を入れないことが基本です。制約例：「顧客名、口座番号、取引額は出力しない」。制約だけに頼らず、アクセス管理や監査ログと組み合わせます。'
        },
        {
          q: '医療向け制約の例は？',
          a: '例：「診断や治療の提案はしない。医師への相談を勧める」。制約は安全を保証しないため、専門家による確認が必要です。'
        },
        {
          q: 'PromptQuorumで制約テストを自動化できる？',
          a: 'PromptQuorumは同じプロンプトを複数のモデルに送り、回答を並べて比較する用途に使えます。スキーマの検証や本番監視は、ご自身のコードや監視ツールで行ってください。'
        },
        {
          q: 'プロンプトに制約を加えるのが最も役立つのはどんなときですか？',
          a: '応答の範囲を管理したいときです。プログラムが読み取る固定形式、長さの上限、許可・禁止する内容、安全ルールなどです。自由なアイデア出しでは、制約が少ないほど多様な案が出やすくなります。',
        },
        {
          q: 'プロンプトの制約と制約付きデコーディングの違いは何ですか？',
          a: 'プロンプトの制約は文章による指示で、モデルが従わないこともあります。制約付きデコーディング（スキーマによる構造化出力を含む）は生成できるトークンを制限するため構造は守られますが、値の確認は必要です。',
        },
        {
          q: '要件と制約の違いは何ですか？',
          a: '要件は応答に含めるべきもの（要約と3つのリスクなど）、制約は形の上限や禁止事項（150語、競合名を出さないなど）です。どちらも確認できる形で書きます。',
        },
      ]
    },
    sources: {
      id: 'sources',
      title: 'ソースと参考文献',
      items: [
        '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
        '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
        '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
        '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
        '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
        '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
      ]
    }
  },
  toc: [
    { label: '重要ポイント', anchor: '#tldr' },
    { label: 'クイックファクト', anchor: '#quick-facts' },
    { label: '制約付きプロンプティングとは', anchor: '#what-is-constrained-prompting' },
    { label: 'なぜ制約付きプロンプティングが重要か', anchor: '#why-does-constrained-prompting-matter' },
    { label: 'どの種類の制約が使えるか', anchor: '#which-constraint-types-can-you-use' },
    { label: '例：制約ありのサポートチケット分類', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
    { label: 'いつ制約付きプロンプティングを使うか', anchor: '#when-should-you-use-constrained-prompting' },
    { label: 'PromptQuorumが制約付きプロンプティングをサポートする方法', anchor: '#how-does-promptquorum-support-constrained-prompting' },
    { label: '制約付きプロンプティング統合：5ステップ', anchor: '#how-to-use-constrained-prompting' },
    { label: 'APIレベルの制約強制', anchor: '#api-level-constraint-enforcement' },
    { label: '規制環境での制約付きプロンプティング', anchor: '#constrained-prompting-in-regulated-environments' },
    {
      label: '制約が失敗するのはどんなときか',
      anchor: '#when-constraints-fail',
    },
    { label: '制約付きプロンプティングの一般的なミス', anchor: '#common-mistakes' },
    { label: '参考資料', anchor: '#related-reading' },
    { label: 'よくある質問', anchor: '#faq' },
    { label: 'ソースと参考文献', anchor: '#sources' }
  ],
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': '制約付きプロンプティングの種類',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': '固定フォーマット',
        'description': 'JSON、XML、YAML、CSVなど機械可読形式での出力'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': '列挙型',
        'description': '有限の値セットに制限されたレスポンス'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': '長さ制限',
        'description': '最大N単語、文字、またはトークン'
      },
      {
        '@type': 'ListItem',
        'position': 4,
        'name': 'ネストされたスキーマ',
        'description': '複雑な構造、ネストされた型（オブジェクト配列、オプショナルオブジェクト）'
      },
      {
        '@type': 'ListItem',
        'position': 5,
        'name': 'セマンティック制約',
        'description': 'アプリケーションロジックに従う内容（有効な参照、自己参照なし）'
      }
    ]
  }
},
    zh: {
  theme: '提示工程技术',
  designSkin: 'hub',
      heroImage: '/images/constrained-prompting-overview-hero-zh.webp',
  title: '受限提示：完整指南',
  seoTitle: '受限提示：结构化输出完整指南',
  intro: '受限提示强制LLM遵守严格规则：特定输出格式、长度限制或预定义架构遵守。在生产环境中需要可靠、可重现的结果时至关重要。',
  metaDescription: '学习受限提示强制LLM输出为JSON、XML等结构化格式。5种约束技术、API级别强制、生产环境实例。适配GPT、Claude、Gemini。',
  leadAnswerBlock: '受限提示是指给LLM写明格式、内容和长度规则的技术。指定JSON架构能让输出更易解析、更可预测。它在受监管行业同样有用，但不能保证合规或数据安全，应配合验证和人工复核。',
  publishDate: '2026-01-20',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '阅读约7分钟',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-04-01',
  educationalLevel: 'Advanced',
  audience: '将LLM集成到生产环境的开发者和企业',
  primaryTerm: '受限提示',
  aboutTopics: ['提示工程', 'AI模型可靠性', '输出验证'],
  sections: {
    tldr: {
      id: 'tldr',
      isTldr: true,
      title: '核心要点',
      items: [
        '格式约束强制模型生成JSON、XML等结构化输出，而非自由文本',
        '长度限制和架构减少幻觉和内容偏离',
        '开源模型（Llama、Mistral Small）和商用模型（GPT-6.3 Astra、Claude）均支持约束，但对应程度有差异',
        '在系统或用户提示中明确指定约束时效果最佳',
        'PromptQuorum等工具支持大规模测试和验证约束遵守',
        '常见错误：约束模糊、规则过度堆积、缺少边界情况测试',
        '生产环例：数据提取、意图分类、验证内容生成、自动化支持'
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: '快速事实',
      numberedItems: [
        '约束类型：格式（JSON/XML）、枚举（限制值）、长度限制、嵌套架构、语义约束',
        '模型支持：GPT-6.3 Astra、Claude Sonnet 5.5、Llama、Mistral 均支持约束。支持程度各异',
        '最佳实践：系统提示放一般约束。用户提示放上下文特定约束',
        '约束数量：保持简短并排好优先级；指令越多，遵守程度越低',
        '模型表现：结果因模型、版本和任务而异，请用自己的提示词测量约束遵守情况',
        '测试方法：单模型测试5次。跨模型验证。测试边界情况（空列表、Unicode）',
        '验证：用代码解析并检查每个输出；仅靠提示词规则并不构成保证'
      ]
    },
    whatIsConstrained: {
      id: 'what-is-constrained-prompting',
      title: '什么是受限提示',
      content: [
        '受限提示是指明确强制模型输出架构。与其问"你的想法是什么？"，你指定"以JSON返回。字段结构：{ sentiment: "positive"|"negative"|"neutral", confidence: 0–1, reason: string }"。另请参阅：[什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering)。',
        '约束在三个层级运作：',
        '1. **格式层**：强制JSON、XML、Markdown、CSV等特定格式',
        '2. **架构层**：定义精确结构和类型（数字、枚举、嵌套列表）',
        '3. **语义层**：限制内容（"不超过100字"、"仅使用文档中提到的实体"）'
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: '约束将非结构化模型转换为实质上的API。'
        },
        {
          type: 'in-plain-terms',
          text: '与其处理自由文本，你得到更易解析的响应，再用代码验证。'
        }
      ]
    },
    whyItMatters: {
      id: 'why-does-constrained-prompting-matter',
      title: '受限提示为什么重要',
      content: [
        '没有约束，LLM会生成执行之间格式和内容变化的自由文本。应用无法信任结构或内容。有了约束，模型保持在定义的范围内。',
        '主要优势：',
        '• **可靠性**：响应更容易遵循同一架构，缺失字段仍需用代码检查',
        '• **可解析性**：有效JSON可被代码无异常处理',
        '• **可重现性**：相同约束让输出格式更一致（不保证回答完全相同）',
        '• **链式集成**：LLM生成结构化响应。下一步直接处理',
        '• **减少跑题**：严格约束可减少偏离主题，但不能消除错误'
      ]
    },
    typesOfConstraints: {
      id: 'which-constraint-types-can-you-use',
      title: '受限提示的类型',
      content: '约束在严密性和复杂性上有所不同。主要类型如下：',
      tableFormat: true,
      columns: ['类型', '描述', '示例'],
      rows: [
        {
          '类型': '固定格式',
          '描述': 'JSON、XML、YAML、CSV等机器可读格式的输出',
          '示例': '{ "sentiment": "positive", "score": 0.85 }'
        },
        {
          '类型': '枚举',
          '描述': '响应限制在有限值集合内',
          '示例': 'sentiment ∈ ["positive", "negative", "neutral"]'
        },
        {
          '类型': '长度限制',
          '描述': '最多N个单词、字符或令牌',
          '示例': '解释不超过100字'
        },
        {
          '类型': '嵌套架构',
          '描述': '复杂结构含嵌套类型（对象数组、可选对象）',
          '示例': '{ id: int, label: string, children: [...] } 的数组'
        },
        {
          '类型': '语义约束',
          '描述': '内容遵守应用逻辑（有效参考、无自引用）',
          '示例': '仅推荐提供列表中的产品'
        }
      ]
    },
    example: {
      id: 'unconstrained-vs-constrained-prompt-an-example',
      title: '示例：客户支持工单分类',
      content: '用例：用LLM自动分类客户支持工单。',
      blockquote: '无约束示例："请分类这个工单。"→ 输出："此工单涉及客户访问请求。似乎很紧急。我的建议是..."',
      blockquoteSource: '非结构化输出 – 难以解析',
      items: [
        '格式：自由文本',
        '内容：需要手动解析或第二阶段处理',
        '成本：两次API调用、更多令牌、更多错误'
      ]
    },
    whenToUse: {
      id: 'when-should-you-use-constrained-prompting',
      title: '何时使用受限提示',
      content: [
        '受限提示最适合应用依赖可预测输出结构的情况。',
        '适用用例：'
      ],
      numberedItems: [
        '文本分类：用有限标签集自动标记电子邮件、工单、文档',
        '数据提取：从文档中提取名称、日期、价格',
        '验证内容生成：生成遵守营销架构的产品描述',
        '会话API：将自由对话转换为结构化命令',
        '评分：以精确格式生成数值分数和说明',
        '多模态处理：强制视觉模型按架构描述图像（结构化alt文本）'
      ]
    },
    howPQSupports: {
      id: 'how-does-promptquorum-support-constrained-prompting',
      title: 'PromptQuorum如何支持受限提示',
      content: 'PromptQuorum可以把同一提示词发给多个模型，比较它们如何遵守约束。',
      items: [
        '**多模型发送**：把同一受限提示发给多个模型',
        '**并排比较**：查看哪个模型漏掉了哪条约束',
        '**复测**：修改提示词后在相同条件下再次比较',
        '**另行验证**：JSON Schema验证和生产监控需用自己的代码完成',
      ]
    },
    howToStart: {
      id: 'how-to-use-constrained-prompting',
      title: '受限提示集成：5个步骤',
      numberedItems: [
        '**定义架构**：编写提示前，明确结构。哪些字段？什么类型？必需vs可选？封闭或开放枚举？',
        '**明确陈述约束**：准确告诉模型如何结构化响应。示例："始终以有效JSON返回：{ "class": "urgent"|"normal"|"low", "reason": string, "actions": string[] }"',
        '**在多个模型上测试**：Llama、Mistral、GPT-6.3 Astra、Claude对约束反应不同。测试每个。测量遵守率。',
        '**在生产中验证每个响应**：解析JSON。若无效，记录错误、带反馈重试（"你的响应不是有效JSON：..."），或切换到更可靠的模型。',
        '**监控违规**：跟踪架构违规。基于实际违规模式调整提示、模型或约束。',
      ]
    },
    apiLevelEnforcement: {
      id: 'api-level-constraint-enforcement',
      title: 'API级别的约束强制',
      content: [
        '**OpenAI、Anthropic和Google提供API级别的结构化输出，比在提示词里要求格式更严格。** 请求时传入JSON Schema，响应会被限制在该架构内。',
        '**OpenAI：** Responses API中使用 `text.format`，设置 `type: "json_schema"` 和 `strict: true`（Chat Completions中为 `response_format`）。',
        '**Anthropic：** 使用 `output_config.format`，设置 `type: "json_schema"`；工具定义上的 `strict: true` 针对工具输入。',
        '**Google Gemini：** `response_format` 对象，设置 `mime_type: "application/json"`，并在 `schema` 中给出JSON Schema。',
        '**限制：** 各家只支持JSON Schema的一部分。拒答或因令牌上限被截断的响应可能不符合架构，结构正确也不代表数值正确。请用代码检查这些情况。',
      ],
      callouts: [
        {
          type: 'insight',
          label: '最佳实践',
          text: '用API架构控制结构，用提示词控制内容、语气和安全规则，并在交给其他系统前验证结果。',
        },
      ],
    },
    regionalContext: {
      id: 'constrained-prompting-in-regulated-environments',
      title: '企业和合规环境',
      content: [
        '**在受监管的工作中，约束可以辅助管控措施，但不能让系统自动合规。** 提示词规则可能被忽略或绕过，还需要技术和组织措施。',
        '需要与法务或隐私负责人确认的事项：',
      ],
      items: [
        '**中国（《数据安全法》《个人信息保护法》）：** 尽量不要在提示词中放入个人信息；数据在哪里处理、是否出境，取决于系统架构和合同，而不是提示词里的一句话。',
        '**欧盟（GDPR）：** 供应商代为处理个人数据时，第28条要求签订数据处理协议。',
        '**美国（HIPAA/SOX）：** 固定输出格式便于审阅日志，但不能替代访问控制、审计记录和签署的协议。',
      ],
      callouts: [
        {
          type: 'warning',
          label: '合规',
          text: '本内容不构成法律意见。记录并测试所用约束，重要输出应由具备资质的人员复核。',
        },
      ],
    },
    whenConstraintsFail: {
      id: 'when-constraints-fail',
      title: '约束什么时候会失效？',
      content: [
        '**当约束含糊、无法同时满足或无人检查时，就会失效。** 要求说明必须包含什么，约束限定可以怎样包含；两者都应可测试。',
        '常见原因与处理方法：',
      ],
      items: [
        '**冲突：**“详细解释”与“少于50字”无法同时满足，应说明哪条优先。',
        '**不现实的限制：** 要求零预算、零人手、一天完成的计划，容易诱发编造。允许模型回答“做不到”。',
        '**只有禁止项：** 还要说明应当怎么做，例如“缺少数据时写null”。',
        '**现实条件：** 写明预算、期限、团队规模或技术栈，并让模型指出无法遵守的限制。',
        '**受限解码：** 这是另一种方法，直接限制模型能生成的令牌。提示词约束只是指令。',
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: '受限提示的常见错误',
      mistakes: [
        {
          mistake: '约束过于模糊',
          problem: '"简洁点"或"结构化"不够具体。模型忽略或误解。',
          fix: '明确指定："不超过100字"、"JSON：{ field1: type, field2: type }"'
        },
        {
          mistake: '约束过度堆积',
          problem: '同时指定10个约束令模型混乱。遗漏或矛盾。',
          fix: '保持2-3个主要约束。独立测试每个。逐步整合。'
        },
        {
          mistake: '缺少边界情况测试',
          problem: '简单文本成功。Unicode、空列表、极端情况失败。',
          fix: '测试：零元素、1000元素、特殊字符、非拉丁字符、空输入'
        },
        {
          mistake: '忽视模型间差异',
          problem: '有的模型只返回JSON，有的会附加说明或代码块标记。',
          fix: '在所有计划使用的模型上测试约束。差异不可接受则固定模型。'
        },
        {
          mistake: '遗漏解析异常处理',
          problem: '假设JSON总是有效。生产中崩溃。',
          fix: '用try-catch包裹解析。记录错误。带反馈重试："JSON无效：..."'
        }
      ]
    },
    relatedReading: {
      id: 'related-reading',
      title: '相关阅读',
      items:  [
        '[结构化输出与JSON模式](/zh/prompt-engineering/structured-output-and-json-mode) — API层面的格式约束',
        '[RTF框架](/zh/prompt-engineering/rtf-framework) — 角色、任务、格式',
        '[零样本与少样本](/zh/prompt-engineering/zero-shot-vs-few-shot) — 示例带来的隐性约束',
        '[PromptQuorum：多模型分发](/zh/prompt-engineering/multi-model-prompt-testing-workflows) — 大规模测试约束',
        '[用本地LLM实现更智能的家居自动化](/zh/smart-home/ai-automations-local-llm) — 约束提示词实践：精确定义LLM在控制家居设备时可以和不可以做什么',
      ]
    },
    faqSection: {
      id: 'faq',
      title: '常见问题',
      faqs: [
        {
          q: '什么是受限提示？',
          a: '在提示词中明确写出格式、长度、内容和安全规则，使输出更可预测、可复用。',
        },
        {
          q: '五种约束类型是什么？',
          a: '结构（标题、表格、指定键的JSON）、内容（必需部分、禁止话题）、风格（语气、术语）、长度（字数上限）和安全（避免医疗建议、个人信息）。',
        },
        {
          q: '如何让模型输出有效的JSON？',
          a: '在提示词中给出准确的架构并要求“只输出JSON”。如可用，使用带JSON Schema的结构化输出，并用代码验证结果。',
        },
        {
          q: '受限提示适用于GPT、Claude和Gemini吗？',
          a: '适用。三家都能遵循明确的约束，并提供API级结构化输出。对内容、长度或语气规则的遵守因模型和版本而异，请对每个要用的模型进行测试。',
        },
        {
          q: '受限提示和少样本提示有什么区别？',
          a: '受限提示用文字写明规则，少样本提示用示例隐含地展示。用示例展示样式，再用约束收紧，两者配合很好。',
        },
        {
          q: '什么时候不应使用受限提示？',
          a: '头脑风暴、创意写作等开放任务应避免结构约束。约束过度会让输出千篇一律。',
        },
        {
          q: '一个提示词里可以叠加多少约束？',
          a: '没有固定上限。研究显示指令越多遵守程度越低，因此应保持少而清晰，并写明冲突时的优先级（安全、格式、长度）。',
        },
        {
          q: '约束会减慢LLM响应吗？',
          a: '可能略有影响。具体取决于模型、架构复杂度和API，请在自己的用例上测量响应时间。'
        },
        {
          q: '所有模型都支持约束吗？',
          a: '多数新模型支持格式和枚举约束，但程度因模型和约束复杂度而异。小模型尤其要在自己的任务上测试。'
        },
        {
          q: '约束应在系统还是用户提示中？',
          a: '两者都行但有差异。系统提示（指令）整体一致性更高。用户提示（内容）允许每条消息特定约束。最佳实践：一般约束（格式、类型）在系统提示；上下文特定约束（数据、限制）在用户提示。'
        },
        {
          q: '模型忽略约束怎么办？',
          a: '分步处理：1）把规则写得具体可检查；2）加一个正确输出示例；3）删除冲突规则；4）格式问题使用API架构功能；5）用代码验证并附错误信息重试，或换一个模型测试。'
        },
        {
          q: '约束影响内容质量吗？',
          a: '是的，但积极影响。设计良好的约束减少噪音，使模型集中。设计不良（过度限制）可降低创意或忽视背景。创意内容（小说、文案）约束轻（长度、语气）。数据工作（提取、分类）约束严格。'
        },
        {
          q: '能结合受限提示和微调吗？',
          a: '是的，这是最佳实践。微调教会模型你的领域和风格。约束强制每个响应为精确所需格式。合并时可靠性和质量最高。'
        },
        {
          q: '中国企业使用AI约束的法规是什么？',
          a: '需关注《数据安全法》（2021）和《个人信息保护法》。约束只是措施之一，不能代替合规评估，请咨询法务。'
        },
        {
          q: '金融机构的约束设计技巧？',
          a: '基本原则是提示词和输出中不放个人信息和机密数据。示例约束：“不输出客户姓名、账号、交易金额”。还需配合访问控制和审计日志。'
        },
        {
          q: '医疗领域约束示例？',
          a: '示例：“不给出诊断或治疗建议，建议咨询医生”。约束不能保证安全，仍需专业人员审核。'
        },
        {
          q: 'PromptQuorum能自动化约束测试吗？',
          a: 'PromptQuorum可以把同一提示词发给多个模型并并排比较回答。架构验证和生产监控请用自己的代码或监控工具完成。'
        },
        {
          q: '什么时候给提示词添加约束最有用？',
          a: '当你需要控制回答边界时：供程序解析的固定格式、长度上限、允许或禁止的内容以及安全规则。开放式头脑风暴时，约束越少，想法通常越丰富。',
        },
        {
          q: '提示词约束和受限解码有什么区别？',
          a: '提示词约束是文字指令，模型可能不遵守。受限解码（包括基于架构的结构化输出）限制可生成的令牌，结构得到强制，但数值仍需检查。',
        },
        {
          q: '要求和约束有什么区别？',
          a: '要求指回答必须包含的内容，如摘要和三项风险；约束限定形式，如150字以内或不提竞争对手。两者都应写成可检查的形式。',
        },
      ]
    },
    sources: {
      id: 'sources',
      title: '来源和参考',
      items: [
        '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
        '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
        '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
        '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
        '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
        '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
      ]
    }
  },
  toc: [
    { label: '核心要点', anchor: '#tldr' },
    { label: '快速事实', anchor: '#quick-facts' },
    { label: '什么是受限提示', anchor: '#what-is-constrained-prompting' },
    { label: '受限提示为什么重要', anchor: '#why-does-constrained-prompting-matter' },
    { label: '受限提示的类型', anchor: '#which-constraint-types-can-you-use' },
    { label: '示例：客户支持工单分类', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
    { label: '何时使用受限提示', anchor: '#when-should-you-use-constrained-prompting' },
    { label: 'PromptQuorum如何支持受限提示', anchor: '#how-does-promptquorum-support-constrained-prompting' },
    { label: '受限提示集成：5个步骤', anchor: '#how-to-use-constrained-prompting' },
    { label: 'API级别的约束强制', anchor: '#api-level-constraint-enforcement' },
    { label: '企业和合规环境', anchor: '#constrained-prompting-in-regulated-environments' },
    {
      label: '约束什么时候会失效？',
      anchor: '#when-constraints-fail',
    },
    { label: '受限提示的常见错误', anchor: '#common-mistakes' },
    { label: '相关阅读', anchor: '#related-reading' },
    { label: '常见问题', anchor: '#faq' },
    { label: '来源和参考', anchor: '#sources' }
  ],
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': '受限提示的类型',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': '固定格式',
        'description': 'JSON、XML、YAML、CSV等机器可读格式的输出'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': '枚举',
        'description': '响应限制在有限值集合内'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': '长度限制',
        'description': '最多N个单词、字符或令牌'
      },
      {
        '@type': 'ListItem',
        'position': 4,
        'name': '嵌套架构',
        'description': '复杂结构含嵌套类型（对象数组、可选对象）'
      },
      {
        '@type': 'ListItem',
        'position': 5,
        'name': '语义约束',
        'description': '内容遵守应用逻辑（有效参考、无自引用）'
      }
    ]
  }
},
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/constrained-prompting-overview-hero-ko.webp',
    title: '제약 프롬프팅: 구조화된 AI 출력 완벽 가이드',
    intro: '**제약 프롬프팅은 모델에게 무엇을 해야 하는지뿐만 아니라 반드시 해야 할 것과 절대 해서는 안 되는 것을 명시적으로 지정하는 기법입니다. "반드시", "절대 안 됨", "오직"과 같은 언어를 사용하여 출력 결과가 명확히 정의된 경계 내에 머물도록 합니다.** 신뢰할 수 있는 형식, 안전한 콘텐츠, 또는 내부 규정의 엄격한 준수가 필요할 때 필수적인 기법입니다.',
    leadAnswerBlock: '제약 프롬프팅이란 형식, 길이, 콘텐츠, 안전 경계에 관한 명시적인 규칙을 프롬프트에 직접 추가하여 AI 출력을 예측 가능하고 재사용 가능하게 만드는 방법입니다. "요약을 작성하라" 대신 정확한 구조, 허용되는 콘텐츠, 검증 규칙을 지정합니다.',
    publishDate: '2026-03-26',
    readTime: '6분 읽기',
    seoTitle: '제약 프롬프팅: 구조화된 AI 출력 강제하기',
    metaDescription: '제약 프롬프팅을 마스터하여 AI가 JSON, XML 등 구조화된 형식으로 출력하도록 강제하십시오. GPT, Claude, Gemini를 위한 실제 예제와 5가지 기법을 소개합니다.',
    educationalLevel: 'Intermediate',
    primaryTerm: '제약 프롬프팅',
    dateModified: '2026-12-13',
    lastFactChecked: '2026-12-13',
    audience: 'LLM 기반 워크플로우를 구축하는 개발자, 제품 관리자 및 팀',
    next_refresh_due: '2027-04-01',
    aboutTopics: ['제약 프롬프팅', '구조화된 출력', '프롬프트 엔지니어링'],
    toc: [
      { label: '핵심 요점', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '제약 프롬프팅이란?', anchor: '#what-is-constrained-prompting' },
      { label: '제약 프롬프팅이 중요한 이유', anchor: '#why-does-constrained-prompting-matter' },
      { label: '사용할 수 있는 제약 유형', anchor: '#which-constraint-types-can-you-use' },
      { label: '제약 없는 프롬프트 vs 제약 있는 프롬프트: 예시', anchor: '#unconstrained-vs-constrained-prompt-an-example' },
      { label: '제약 프롬프팅을 언제 사용해야 하는가?', anchor: '#when-should-you-use-constrained-prompting' },
      { label: 'PromptQuorum이 제약 프롬프팅을 지원하는 방법', anchor: '#how-does-promptquorum-support-constrained-prompting' },
      { label: '제약 프롬프팅 사용 방법', anchor: '#how-to-use-constrained-prompting' },
      { label: 'API 수준 제약 적용', anchor: '#api-level-constraint-enforcement' },
      { label: '규제 환경에서의 제약 프롬프팅', anchor: '#constrained-prompting-in-regulated-environments' },
      {
        label: '제약은 언제 실패합니까?',
        anchor: '#when-constraints-fail',
      },
      { label: '일반적인 실수', anchor: '#common-mistakes' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '출처', anchor: '#sources' },
    ],
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**제약 프롬프팅**은 AI 출력이 여러 번의 실행에서 예측 가능하게 유지되도록 프롬프트에 명시적인 규칙(구조, 콘텐츠, 길이, 안전)을 추가합니다.',
          '5가지 제약 유형: 구조적, 콘텐츠, 스타일, 길이, 안전 — 최대한의 출력 제어를 위해 이들을 결합하십시오.',
          '의무적인 언어를 사용하십시오: **"반드시", "절대 안 됨", "오직".** "시도하라"와 같은 부드러운 지시어는 자주 무시됩니다.',
          '형식 제약은 예시와 함께 사용할 때 가장 효과적입니다: 필요한 정확한 JSON 스키마나 Markdown 구조를 모델에게 보여주십시오.',
          'GPT-6.3 Astra, Claude Sonnet 5.5, Gemini 4 모두 제약 프롬프팅을 지원합니다. 또한 구조화된 출력을 통한 API 수준 적용도 지원하지만, 프롬프트 수준 제약에 다르게 반응합니다. 여러 모델에서 테스트하십시오.',
          '제약 프롬프트는 검토 시간을 절약합니다: 이미 필요한 구조와 일치하는 출력은 인간의 수정이 덜 필요합니다.',
          '[PromptQuorum](https://www.promptquorum.com/)을 사용하여 여러 모델에서 제약 프롬프트를 나란히 테스트하고 제약 준수율을 비교하십시오.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**5가지 제약 유형:** 구조적, 콘텐츠, 스타일, 길이, 안전',
          '**모델 동작:** 결과는 모델, 버전, 작업에 따라 다르므로 직접 작성한 프롬프트로 준수 여부를 측정합니다',
          '**제약 개수:** 목록을 짧게 하고 우선순위를 정합니다. 지시가 늘수록 준수율은 떨어집니다',
          '**JSON 출력 일관성:** 스키마 예시가 없으면 실행마다 키 이름이 달라질 수 있습니다',
          '**테스트 방법론:** 10개의 출력을 생성하여 모든 출력이 길이, 형식, 콘텐츠 경계를 준수하는지 확인하십시오',
          '**검증:** 모든 출력을 코드로 파싱하고 확인합니다. 프롬프트 규칙만으로는 보장되지 않습니다',
        ],
      },
      whatIsConstrained: {
        id: 'what-is-constrained-prompting',
        title: '제약 프롬프팅이란?',
        content: [
          '**제약 프롬프팅이란 콘텐츠, 구조, 길이, 동작에 관한 명시적인 규칙을 프롬프트에 직접 추가하는 것을 의미합니다.** "이것을 요약하라"와 같은 느슨한 지시어 대신, 허용되는 형식, 필수 필드, 금지된 주제, 검증 규칙을 명시합니다. 이것은 핵심 [프롬프트 엔지니어링](/ko/prompt-engineering/what-is-prompt-engineering) 기법입니다.',
          '제약에는 출력 스키마(고정 키가 있는 JSON 등), 단어 제한, 어조 요구사항, "의료 진단을 제공하지 마십시오"와 같은 안전 제한이 포함될 수 있습니다. 이러한 규칙을 프롬프트의 일부로 만들면 모호성이 줄어들고 모델을 프로덕션 워크플로우에 더 쉽게 통합할 수 있습니다.',
        ],
        snippets: [
          { type: 'in-one-sentence', text: '제약 프롬프팅은 형식, 길이, 콘텐츠, 안전 경계에 관한 명시적인 규칙을 프롬프트에 직접 추가하여 AI 출력을 예측 가능하게 만드는 방법입니다.' },
          { type: 'in-plain-terms', text: 'AI에게 "요약을 작성하라"고 하는 대신, 최대 150단어, 글머리 기호 사용, 경쟁사 언급 금지, 항상 행동 촉구 포함이라고 지시하십시오. 규칙이 구체적일수록 출력이 일관됩니다.' },
        ],
        callouts: [
          { type: 'note', label: '정의', text: '제약 프롬프팅은 별도의 API 기능이 아닙니다 — 이것은 프롬프팅 기법입니다. 프롬프트 자체의 일반 텍스트로 제약을 적용합니다. 특별한 구문이나 API 플래그가 필요하지 않습니다.' },
        ],
      },
      whyItMatters: {
        id: 'why-does-constrained-prompting-matter',
        title: '제약 프롬프팅이 중요한 이유',
        content: [
          '**제약 프롬프팅은 모델 출력이 예측 가능한 동작에 의존하는 사람, 프로세스 또는 다른 시스템에 공급될 때마다 중요합니다.** 제약 없이는 동일한 프롬프트가 여러 실행에서 다른 구조나 세부 수준을 생성할 수 있습니다.',
          '명확한 제약은 다음에 도움이 됩니다:',
        ],
        items: [
          '다운스트림 도구를 손상시키는 예상치 못한 콘텐츠나 형식을 방지합니다.',
          '프롬프트 수준에서 직접 브랜드, 법적, 안전 지침을 적용합니다.',
          '출력이 이미 필요한 구조와 일치하므로 검토 시간을 줄입니다.',
        ],
        callouts: [
          { type: 'tip', label: '핵심 포인트', text: '제약이 없으면 구조, 길이, 어조가 크게 달라질 수 있습니다. 제약은 이 편차를 줄이고 출력을 재사용하기 쉽게 만듭니다.' },
        ],
      },
      typesOfConstraints: {
        id: 'which-constraint-types-can-you-use',
        title: '사용할 수 있는 제약 유형',
        content: [
          '**프롬프트를 여러 차원으로 제약할 수 있습니다: 구조, 콘텐츠, 스타일, 길이, 안전.** 더 정밀할수록 출력이 더 일관됩니다. 이것이 [구조화된 프롬프트](/ko/prompt-engineering/rtf-framework)에 어떻게 맞는지 알아보십시오.',
          '일반적인 제약 유형에는 다음이 포함됩니다:',
        ],
        items: [
          '구조적 제약: 필수 제목, 글머리 기호 목록, 표, 또는 특정 키가 있는 JSON.',
          '콘텐츠 제약: 필수 섹션(예: "위험" 또는 "다음 단계") 및 금지된 주제나 구문.',
          '스타일 제약: 어조("공식적", "중립적", "대화적"), 가독성 수준, 또는 용어 규칙.',
          '길이 제약: 단어 또는 문자 제한, 또는 고정된 글머리 기호나 섹션 수.',
          '안전 제약: 개인정보, 의료 조언, 법적 결론 또는 허용되지 않는 콘텐츠 카테고리를 피하라는 지시.',
        ],
        columns: ['제약 유형', '예시', '사용 시기'],
        rows: [
          { '제약 유형': '구조적', '예시': '"JSON으로 반환: {key: value}"', '사용 시기': 'API 통합, 데이터 파이프라인' },
          { '제약 유형': '콘텐츠', '예시': '"위험 섹션 포함 필수; 경쟁사 언급 금지"', '사용 시기': '보고서, 고객 커뮤니케이션' },
          { '제약 유형': '스타일', '예시': '"공식적 어조, 축약형 없음, 8학년 수준"', '사용 시기': '브랜드 제어 출력' },
          { '제약 유형': '길이', '예시': '"≤150단어, 정확히 5개 글머리 기호"', '사용 시기': '템플릿 콘텐츠, 요약' },
          { '제약 유형': '안전', '예시': '"의료 진단 또는 법적 조언 제공 금지"', '사용 시기': '규제 산업, 공개 배포' },
        ],
        callouts: [
          { type: 'tip', label: '전문가 팁', text: 'JSON 출력에는 정확한 키 이름과 값 유형을 프롬프트에 제시하십시오. 스키마 없이는 모델 간에 키 이름이 달라질 수 있습니다.' },
          { type: 'insight', label: '준수 정도의 차이', text: '모든 모델과 제약 유형에 적용되는 단일 준수율은 없습니다. API의 스키마 기능은 JSON 구조를 제어하지만 내용, 어조, 안전 규칙은 테스트해야 합니다. PromptQuorum은 이에 대한 측정치를 공개하지 않았습니다.' },
        ],
      },
      example: {
        id: 'unconstrained-vs-constrained-prompt-an-example',
        title: '제약 없는 프롬프트 vs 제약 있는 프롬프트: 예시',
        content: [
          '**제약 프롬프팅의 영향은 동일한 작업에 대해 제약 없는 프롬프트와 제약 있는 프롬프트를 비교할 때 가장 쉽게 볼 수 있습니다.** 여기서는 짧은 제품 요약을 작성합니다.',
          '**제약 없는 프롬프트** (매번 다른 길이, 구조, 어조 생성):',
          '"새로운 분석 기능에 대한 요약을 작성하십시오."',
          '**제약 있는 버전** (길이, 구조, 스타일, 필수 콘텐츠 정의):',
          '"당신은 B2B 제품 마케터입니다. 작업: 제품 페이지를 위한 새로운 분석 기능 요약을 작성하십시오. 제약: 길이: 120~160단어. 구조: 짧은 소개 단락 1개, 글머리 기호 3개, 마무리 문장 1개. 스타일: 명확하고 중립적-전문적 어조. \'혁명적\' 또는 \'게임 체인저\'와 같은 과장된 표현 없음. 콘텐츠: 주요 혜택(고객 행동에 대한 더 빠른 인사이트)과 구체적인 예시 사용 사례 언급. 출력 형식: `-`를 사용한 글머리 기호가 있는 유효한 Markdown."',
          '제약 있는 버전은 길이, 구조, 스타일, 필수 콘텐츠를 정의합니다. 출력이 예측 가능하고 재사용 가능해집니다 — 팀 워크플로우 전반에 걸쳐 템플릿으로 적합합니다.',
          '**고급 예시: 법적 문서에서 제약을 통한 데이터 추출**',
          '더 복잡한 작업의 경우, 구조화된 출력 스키마와 여러 제약 유형을 결합하십시오:',
          '**프롬프트:**',
          '"당신은 계약 분석 도우미입니다. 작업: 제공된 계약 조항에서 핵심 조건을 추출하십시오. 제약: (1) 이 정확한 스키마와 일치하는 유효한 JSON만 반환하십시오: { \\"parties\\": [\\"string\\"], \\"obligation_type\\": \\"payment|delivery|confidentiality|termination\\", \\"deadline\\": \\"ISO 8601 날짜 또는 null\\", \\"penalty_clause\\": true|false, \\"summary\\": \\"최대 50단어\\" } (2) 필드를 찾을 수 없으면 null을 사용하십시오. (3) 명시적으로 기재되지 않은 정보를 추론하지 마십시오. (4) JSON만 출력하십시오 — 서문, Markdown 코드 펜스, 설명 없음. (5) 반환하기 전에 JSON이 유효한지 확인하십시오."',
          '이 고급 예시는 프로덕션 사용을 위해 제약을 계층화하는 방법을 보여줍니다: 스키마 적용(형식 제약), 필드 요구사항(콘텐츠 제약), 추론 금지 규칙(콘텐츠 제약), JSON 유효성(안전 제약).',
        ],
        callouts: [
          { type: 'practice', label: '규칙', text: '제약을 추가하면 모델 출력의 분산이 줄어들 수 있습니다. 1~2개의 제약으로 시작하고, 테스트한 다음 더 추가하십시오. 한 번에 많은 제약을 쌓으면 모델이 하나를 자동으로 위반할 위험이 증가합니다. 프로덕션 사용의 경우, 엣지 케이스(모호한 조항, 누락된 필드, 경계 조건)에서 테스트하십시오.' },
        ],
      },
      whenToUse: {
        id: 'when-should-you-use-constrained-prompting',
        title: '제약 프롬프팅을 언제 사용해야 하는가?',
        content: [
          '**최대한의 창의성보다 정확성과 일관성이 더 중요할 때 제약 프롬프팅을 사용해야 합니다.** 이는 운영적, 분석적, 규제적 맥락에서 특히 사실입니다. [퓨샷 예시](/ko/prompt-engineering/zero-shot-vs-few-shot)와 결합하면 제약이 훨씬 더 강력해집니다.',
          '일반적인 사용 사례에는 다음이 포함됩니다:',
        ],
        items: [
          '다른 시스템이 파싱할 JSON 또는 표 출력 생성.',
          '팀 전반에 걸쳐 표준화된 보고서, 요약 또는 상태 업데이트 생성.',
          '브랜드 또는 법적 지침을 따라야 하는 고객 커뮤니케이션 초안 작성.',
          '비정형 텍스트에서 구조화된 데이터(문제, 엔티티, 지표) 추출.',
        ],
        callouts: [
          { type: 'warning', label: '피하십시오', text: '개방형 창의적 작업(브레인스토밍, 아이디어 도출)에는 길이 또는 구조적 제약을 적용하지 마십시오. 창의적 프롬프트를 과도하게 제약하면 진정으로 유용한 아이디어 대신 형식적이고 체크박스를 채우는 출력이 생성됩니다.' },
        ],
      },
      howPQSupports: {
        id: 'how-does-promptquorum-support-constrained-prompting',
        title: 'PromptQuorum이 제약 프롬프팅을 지원하는 방법',
        content: [
          '**PromptQuorum은 구조화된 프롬프트 프레임워크를 정의, 저장, 재사용할 수 있도록 하여 제약 프롬프팅과 잘 작동하도록 설계된 다중 모델 AI 디스패치 도구입니다.** [SPECS](/ko/prompt-engineering/specs-framework), [RTF](/ko/prompt-engineering/rtf-framework), 또는 Google의 프롬프팅 가이드와 같은 프레임워크와 제약을 결합하여 여러 모델에 동시에 전송할 수 있습니다.',
          'PromptQuorum에서 다음을 할 수 있습니다:',
        ],
        items: [
          '모든 실행이 동일한 규칙을 따르도록 구조적 및 콘텐츠 제약을 프레임워크에 직접 인코딩합니다.',
          '여러 모델에서 나란히 제약 프롬프트를 테스트하여 어떤 제공자가 사양을 가장 잘 따르는지 확인합니다. 예를 들어, 동일한 JSON 추출 제약을 GPT-6.3 Astra, Claude Sonnet 5.5, Gemini 4에 동시에 디스패치한 다음 어떤 모델이 스키마, 단어 제한, 콘텐츠 제한을 가장 안정적으로 준수하는지 비교합니다.',
          '반복 작업을 위한 템플릿으로 제약 프롬프트를 저장하여 팀이 항상 동일한 검증된 패턴을 사용하도록 합니다.',
          '사용 사례에 가장 적합한 모델을 찾아 해당 작업에 사용합니다.',
        ],
        callouts: [
          { type: 'practice', label: '모범 사례', text: '배포하기 전에 제약 프롬프트를 최소 2개 모델에서 테스트합니다. 모델마다 같은 규칙을 다르게 해석할 수 있습니다.' },
        ],
      },
      howToStart: {
        id: 'how-to-use-constrained-prompting',
        title: '제약 프롬프팅 사용 방법',
        numberedItems: [
          '**작업과 관련된 출력 제약을 식별하십시오: 길이, 형식, 어휘, 범위, 안전.** 예: \'응답은 ≤100단어, JSON 형식, 기술 용어만 사용, 최근 개발 사항(2024+)만 다루고, 경쟁사를 언급해서는 안 됩니다.\'',
          '**\'반드시\', \'절대 안 됨\', \'오직\'이라는 언어를 사용하여 제약을 명시적으로 기재하십시오.** \'시도하라\' 또는 \'목표로 하라\'와 같은 부드러운 지시어는 피하십시오. 강한 제약이 더 안정적입니다.',
          '**형식 제약의 경우, 원하는 정확한 형식의 예시를 제공하십시오.** 모델에게 보여주십시오: \'JSON으로 반환: { \"finding\": \"...\", \"confidence\": \"high|medium|low\", \"sources\": [...] }\'',
          '**콘텐츠 제약의 경우, 포함할 것과 제외할 것을 명시적으로 나열하십시오.** 예: \'포함: 기술 세부 정보, 성능 지표. 제외: 마케팅 언어, 경쟁사 이름, 가격.\'',
          '**엣지 케이스에서 제약 프롬프트를 테스트하여 모델이 모든 제약을 준수하는지 확인하십시오.** 10개의 출력을 생성하십시오. 확인: 모두 길이 제한을 준수하는가? 모두 올바른 형식을 사용하는가? 위반 사항이 있는가?',
        ],
        callouts: [
          { type: 'insight', label: '인사이트', text: '형식 규칙은 프롬프트에 명시하고, 제공업체가 지원하면 API로 JSON Schema도 전달합니다. 구조가 올바라도 값이 틀릴 수 있으므로 출력은 코드로 검증합니다.' },
        ],
      },
      apiLevelEnforcement: {
        id: 'api-level-constraint-enforcement',
        title: 'API 수준의 제약 적용 (프롬프트 텍스트를 넘어서)',
        content: [
          '**OpenAI, Anthropic, Google은 API 수준의 구조화된 출력을 제공하며, 이는 프롬프트에서 형식을 요청하는 것보다 엄격합니다.** 요청에 JSON Schema를 전달하면 응답이 그 스키마로 제한됩니다.',
          '**OpenAI:** Responses API에서는 `text.format`에 `type: "json_schema"`와 `strict: true`를 설정합니다(Chat Completions에서는 `response_format`).',
          '**Anthropic:** `output_config.format`에 `type: "json_schema"`를 설정합니다. 도구 정의의 `strict: true`는 도구 입력에 적용됩니다.',
          '**Google Gemini:** `response_format` 객체에 `mime_type: "application/json"`을 설정하고 `schema`에 JSON Schema를 넣습니다.',
          '**한계:** 제공업체마다 JSON Schema의 일부만 지원합니다. 거부되었거나 토큰 한도에서 잘린 응답은 스키마와 맞지 않을 수 있고, 구조가 맞아도 값이 맞는 것은 아닙니다. 코드로 확인하십시오.',
        ],
        callouts: [
          {
            type: 'insight',
            label: '모범 사례',
            text: '구조는 API 스키마로, 내용·어조·안전 규칙은 프롬프트로 지정하고, 다른 시스템이 사용하기 전에 결과를 검증합니다.',
          },
        ],
      },
      regionalContext: {
        id: 'constrained-prompting-in-regulated-environments',
        title: '규제 환경에서의 제약 프롬프팅',
        content: [
          '**규제 업무에서 제약 프롬프팅은 통제 수단을 보완할 수 있지만 시스템을 법규에 적합하게 만들지는 않습니다.** 규칙은 무시되거나 우회될 수 있으므로 기술적·조직적 조치가 함께 필요합니다.',
          '법무 또는 개인정보 담당자와 확인할 사항입니다.',
        ],
        items: [
          '**한국(개인정보 보호법):** 가능한 한 프롬프트에 개인정보를 넣지 말고, 처리 위치와 위탁 관계를 확인합니다.',
          '**EU(GDPR):** 제공업체가 개인정보를 대신 처리하면 제28조에 따라 처리 계약이 필요합니다.',
          '**미국(HIPAA/SOX):** 고정된 출력 형식은 기록 검토를 쉽게 하지만 접근 통제, 감사 기록, 서명된 계약을 대체하지 않습니다.',
          '**일본(APPI)과 중국(데이터 보안법):** 데이터 처리 위치와 이전은 프롬프트 문장이 아니라 아키텍처와 계약으로 결정됩니다.',
        ],
        callouts: [
          {
            type: 'warning',
            label: '규정 준수',
            text: '법률 자문이 아닙니다. 사용한 제약을 기록하고 테스트해 결과를 보관하며, 중요한 출력은 자격을 갖춘 사람이 검토하십시오.',
          },
        ],
      },
      whenConstraintsFail: {
        id: 'when-constraints-fail',
        title: '제약은 언제 실패합니까?',
        content: [
          '**제약은 모호하거나, 동시에 지킬 수 없거나, 아무도 확인하지 않을 때 실패합니다.** 요구 사항은 무엇이 들어가야 하는지, 제약은 어떻게 들어갈 수 있는지를 정합니다. 둘 다 테스트할 수 있어야 합니다.',
          '흔한 원인과 대처 방법입니다.',
        ],
        items: [
          '**충돌:** "자세히 설명"과 "50단어 미만"은 함께 지킬 수 없습니다. 어느 규칙이 우선인지 밝히십시오.',
          '**비현실적 조건:** 예산도 인력도 없이 하루 안에 끝내는 계획을 요구하면 지어낸 답이 나오기 쉽습니다. 불가능하다고 답해도 된다고 알려 주십시오.',
          '**금지만 하는 지시:** 대신 무엇을 할지도 적습니다. 예: "데이터가 없으면 null".',
          '**현실의 제약:** 예산, 기한, 팀 규모, 기술 스택을 적고, 지키지 못한 조건은 모델이 밝히도록 요청합니다.',
          '**제약 디코딩:** 모델이 생성할 수 있는 토큰 자체를 제한하는 다른 방법입니다. 프롬프트 제약은 지시일 뿐입니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '일반적인 실수',
        mistakes: [
          {
            mistake: '부드러운 제약 언어 사용 ("시도하라", "목표로 하라")',
            problem: '모델은 부드러운 지시어를 제안으로 받아들일 수 있습니다. "200단어 미만으로 유지하려고 노력하라"는 한계가 열려 있어 길이가 크게 달라질 수 있습니다.',
            fix: '절대적인 언어를 사용하십시오: "응답은 150~200단어이어야 합니다. 예외 없음."',
          },
          {
            mistake: '우선순위 없이 너무 많은 제약 쌓기',
            problem: '제약이 많거나 서로 충돌하면 모델이 일부를 알리지 않고 빠뜨리거나 느슨하게 적용할 수 있습니다.',
            fix: '제약을 우선순위 순서로 나열하십시오. 추가하십시오: "제약이 충돌하면 이 순서로 우선순위를 적용하십시오: (1) 안전, (2) 형식, (3) 길이."',
          },
          {
            mistake: 'JSON/구조화된 출력에 형식 예시를 제공하지 않음',
            problem: '"JSON으로 반환"만으로는 모델과 실행에 따라 키 이름과 중첩이 일관되지 않을 수 있습니다.',
            fix: '정확한 스키마를 인라인으로 보여주십시오: "이 구조와 정확히 일치하는 JSON을 반환하십시오: { \\"finding\\": \\"...\\" }"',
          },
          {
            mistake: '창의적 생성 작업에 구조적 제약 적용',
            problem: '개방형 작업에 엄격한 구조를 적용하면 형식적이고 품질이 낮은 창의적 출력이 생성됩니다.',
            fix: '구조적 제약은 운영적 작업을 위해 남겨두십시오. 창의적 작업에는 어조/스타일 제약만 사용하십시오.',
          },
          {
            mistake: '여러 모델에서 제약을 테스트하지 않음',
            problem: 'GPT-6.3 Astra, Claude Sonnet 5.5, Gemini 4는 동일한 제약을 서로 다르게 해석할 수 있습니다. 한 모델에서 작동하는 프롬프트가 다른 모델에서 실패할 수 있습니다.',
            fix: '배포하기 전에 최소 2개 모델에서 제약 프롬프트를 테스트하십시오. [PromptQuorum](https://www.promptquorum.com/)을 사용하여 병렬 비교를 실행하십시오.',
          },
          {
            mistake: '제약과 함께 예시를 제공하지 않음',
            problem: '스키마 예시 없이 "유효한 JSON 반환"이라고 하면 모델이 필드 이름을 추측해 구조가 일관되지 않을 수 있습니다.',
            fix: '항상 정확한 스키마나 형식을 인라인으로 보여주십시오: "이 구조와 정확히 일치하는 JSON을 반환하십시오: { \\"finding\\": \\"...\\" , \\"confidence\\": \\"high|medium|low\\"  }"',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 제약을 적용하기 전의 기초.',
          '[구조화된 출력: JSON 모드](/ko/prompt-engineering/structured-output-and-json-mode) — 출력 스키마의 API 수준 적용.',
          '[RTF 프레임워크](/ko/prompt-engineering/rtf-framework) — 역할-작업-형식: 제약 프롬프팅과 자연스럽게 결합되는 구조화된 프레임워크.',
          '[퓨샷 프롬프팅](/ko/prompt-engineering/zero-shot-vs-few-shot) — 예시 제공은 암묵적 제약의 한 형태입니다.',
          '[여러 모델에서 프롬프트를 테스트하는 방법](/ko/prompt-engineering/how-to-test-prompts-across-models) — 여러 LLM에서 제약 프롬프트 검증.',
          '[프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security) — 안전 제약이 적대적 입력을 방어합니다.',
          '[로컬 LLM으로 더 스마트한 홈 자동화](/ko/smart-home/ai-automations-local-llm) — 제약 프롬프팅 실제 적용: 홈 기기를 제어할 때 LLM이 할 수 있는 것과 할 수 없는 것을 정확하게 정의',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '제약 프롬프팅이란 무엇입니까?', a: '제약 프롬프팅은 형식, 길이, 콘텐츠, 안전 경계에 관한 명시적인 규칙을 프롬프트에 직접 추가하여 AI 출력을 예측 가능하고 재사용 가능하게 만드는 방법입니다. "요약을 작성하라" 대신 150단어, JSON 형식, 경쟁사 이름 제외, 행동 촉구 포함이라고 명시합니다.' },
          { q: '다섯 가지 제약 유형은 무엇입니까?', a: '다섯 가지 주요 제약 유형은 다음과 같습니다. (1) 구조적 — 필수 제목, 표, 특정 키가 있는 JSON. (2) 콘텐츠 — 필수 섹션, 금지 주제. (3) 스타일 — 어조, 가독성 수준, 용어. (4) 길이 — 단어 또는 문자 제한. (5) 안전 — 의료 조언, 개인정보, 법적 결론 금지.' },
          { q: '모델이 유효한 JSON을 출력하도록 강제하는 방법은 무엇입니까?', a: '정확한 스키마를 프롬프트에 제시하고("다음 형식의 JSON만 반환: { \\"finding\\": \\"...\\" }") "JSON만 출력"을 덧붙입니다. 가능하면 JSON Schema를 사용하는 구조화된 출력을 이용하고 결과를 코드로 검증합니다.' },
          { q: '제약 프롬프팅은 GPT-6.3 Astra, Claude, Gemini에서 작동합니까?', a: '예. GPT, Claude, Gemini는 명시적 제약을 따르며 API 수준의 구조화된 출력을 제공합니다. 내용, 길이, 어조 규칙의 안정성은 모델과 버전에 따라 다르므로 사용할 모델마다 테스트하십시오.' },
          { q: '제약 프롬프팅과 퓨샷 프롬프팅의 차이점은 무엇입니까?', a: '제약 프롬프팅은 텍스트 형식의 명시적인 규칙(형식, 길이, 콘텐츠 제한)을 추가합니다. 퓨샷 프롬프팅은 모델이 생성할 내용을 암묵적으로 보여주는 작업 예시를 제공합니다. 두 방법은 함께 잘 작동합니다: 퓨샷 예시를 사용하여 출력 패턴을 보여주고, 더 엄격한 적용을 위해 제약을 추가하십시오.' },
          { q: '제약 프롬프팅을 사용하지 말아야 할 때는 언제입니까?', a: '개방형 창의적 작업(브레인스토밍, 아이디어 도출, 소설)에는 구조적 제약을 피하십시오. 창의적 프롬프트를 과도하게 제약하면 형식적이고 품질이 낮은 출력이 생성됩니다. 창의적 작업에는 어조 및 스타일 제약만 사용하고 구조적 자유를 허용하십시오.' },
          { q: '하나의 프롬프트에 제약을 몇 개나 쌓을 수 있습니까?', a: '정해진 한도는 없습니다. 명확한 규칙 몇 개가 긴 목록보다 지키고 테스트하기 쉬우며, 지시가 늘수록 준수율이 떨어진다는 연구가 있습니다. "충돌 시 안전, 형식, 길이 순으로 적용"처럼 우선순위를 밝히십시오.' },
          {
            q: '프롬프트에 제약을 추가하는 것이 가장 유용한 때는 언제입니까?',
            a: '답변의 경계를 통제해야 할 때입니다. 프로그램이 읽는 고정 형식, 길이 제한, 허용하거나 금지하는 내용, 안전 규칙 등이 해당합니다. 자유로운 아이디어 발상에는 제약이 적을수록 다양한 결과가 나옵니다.',
          },
          {
            q: '프롬프트 제약과 제약 디코딩의 차이는 무엇입니까?',
            a: '프롬프트 제약은 모델이 따르지 않을 수도 있는 글로 된 지시입니다. 스키마 기반 구조화 출력을 포함한 제약 디코딩은 생성 가능한 토큰을 제한하므로 구조는 강제되지만 값은 확인해야 합니다.',
          },
          {
            q: '요구 사항과 제약의 차이는 무엇입니까?',
            a: '요구 사항은 답변에 꼭 들어가야 하는 것(요약과 위험 3가지 등)이고, 제약은 형태의 한계(150단어, 경쟁사 이름 금지 등)입니다. 둘 다 확인 가능한 형태로 작성하십시오.',
          },
          {
            q: '제약은 시스템 프롬프트와 사용자 프롬프트 중 어디에 둡니까?',
            a: '형식, 어조, 안전처럼 모든 요청에 적용되는 규칙은 시스템 프롬프트에 둡니다. 작업이나 데이터에 따라 달라지는 제한은 사용자 프롬프트에 둡니다. 둘이 모순되지 않게 하십시오.',
          },
          {
            q: '모델이 제약을 무시하면 어떻게 해야 합니까?',
            a: '규칙을 구체적이고 확인 가능하게 바꾸고, 눈에 띄는 목록으로 옮기고, 올바른 예시를 하나 더한 뒤 충돌하는 규칙을 지웁니다. 형식은 API 스키마 기능을 사용합니다. 그래도 실패하면 코드로 검증해 오류 메시지와 함께 재시도하거나 다른 모델을 시험합니다.',
          },
          {
            q: '제약이 응답 속도를 늦춥니까?',
            a: '때에 따라 다르며 모델, 스키마 크기, API의 영향을 받습니다. 새 JSON Schema는 첫 요청을 지연시킬 수 있습니다. 사용 사례에서 직접 측정하십시오.',
          },
          {
            q: '제약이 출력 품질에 영향을 줍니까?',
            a: '모호함을 줄여 도움이 될 수 있지만, 지나치게 엄격하면 유용한 내용이 빠지거나 창작 글이 틀에 박힙니다. 규칙이 있을 때와 없을 때를 비교하십시오.',
          },
          {
            q: '파인튜닝과 함께 사용할 수 있습니까?',
            a: '예. 파인튜닝은 분야와 문체를 학습시키고, 제약은 요청별 규칙을 정합니다. 어느 경우든 출력을 검증하십시오.',
          },
          {
            q: '어떤 개인정보 규정이 중요합니까?',
            a: '프롬프트에 개인정보가 있으면 한국의 개인정보 보호법이나 EU의 GDPR 같은 법이 적용됩니다. 제약을 넣어도 달라지지 않습니다.',
          },
          {
            q: '금융 데이터 프롬프트는 어떻게 제한합니까?',
            a: '계좌번호와 이름을 넣지 말고, 허용 항목을 나열하며, 데이터가 없으면 null을 요구합니다. 접근 통제와 감사 기록을 함께 사용하십시오.',
          },
          {
            q: '의료 콘텐츠 제약의 예는 무엇입니까?',
            a: '"진단이나 치료 조언을 하지 말고 의사와 상담하라고 안내할 것." 모델이 어길 수 있으므로 전문가 검토가 필요합니다.',
          },
          {
            q: '제약이 프롬프트 인젝션을 막습니까?',
            a: '일부만 막습니다. 고정 형식과 코드 검증이 일부 영향을 잡아내지만 공격자는 규칙을 우회할 수 있습니다. 입력을 검사하고 권한을 제한하며 중요한 작업에는 사람의 승인을 두십시오.',
          },
          {
            q: 'PromptQuorum은 테스트에 어떻게 도움이 됩니까?',
            a: 'PromptQuorum은 같은 프롬프트를 여러 모델에 보내 각 모델이 지키는 규칙을 비교할 수 있게 합니다. 스키마 검증과 운영 모니터링은 직접 작성한 코드로 처리하십시오.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '**OpenAI.** "Structured model outputs." [developers.openai.com/api/docs/guides/structured-outputs](https://developers.openai.com/api/docs/guides/structured-outputs)',
          '**Anthropic.** "Structured outputs." [platform.claude.com/docs/en/build-with-claude/structured-outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)',
          '**Google.** "Structured output," Gemini API. [aistudio.google.com/docs/structured-output](https://aistudio.google.com/docs/structured-output)',
          '**Jaroslawicz et al. (2025).** "How Many Instructions Can LLMs Follow at Once?" [arxiv.org/abs/2507.11538](https://arxiv.org/abs/2507.11538)',
          '**White et al. (2023).** "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." [arxiv.org/abs/2302.11382](https://arxiv.org/abs/2302.11382)',
          '**Zhou et al. (2022).** "Large Language Models Are Human-Level Prompt Engineers." [arxiv.org/abs/2211.01910](https://arxiv.org/abs/2211.01910)',
        ],
      },
    },
  },
};