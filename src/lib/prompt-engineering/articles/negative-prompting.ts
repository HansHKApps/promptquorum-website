// Auto-generated from src/lib/prompt-engineering/content.original.ts
// Slug: negative-prompting
// Generated: 2026-05-04T21:46:38.302Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/content";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-en.webp',
      title: 'Negative Prompting: Tell the AI What NOT to Do',
      intro: 'Negative prompting is a technique where you tell the model what it must avoid—content, style, structure, or behaviors—so outputs stay inside clear boundaries. It acts as a "guardrail layer" on top of your normal instructions.',
      seoTitle: 'Negative Prompting 2026: Guard Against Bad AI Outputs',
      metaDescription: 'Negative prompting tells AI what to avoid: content, style, structure, behaviors. Prevent unwanted outputs. Full technique guide with prompt examples.',
      publishDate: '2026-03-26',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      readTime: '13 min read',
      next_refresh_due: '2027-06-13',
      educationalLevel: 'Intermediate',
      audience: 'Developers, content teams, and enterprise prompt engineers building AI guardrails',
      primaryTerm: 'Negative Prompting',
      aboutTopics: ['Negative Prompting', 'Prompt Engineering', 'AI Guardrails'],
      leadAnswerBlock: '**Negative prompting means adding explicit "do not" rules to a prompt: constrain content, style, structure, and behavior. Every AI failure you have seen can become a permanent guardrail. Pair 3–5 clear negative constraints with positive instructions for the tightest prompt specification.**',
      quickFacts: ["Negative prompting covers 4 dimensions: content, style, structure and behavior", "A \"do not\" rule works best when it names what to do instead", "Start with 3–5 specific rules; this is a working heuristic, not a measured limit", "State rules plainly; capital letters and threats are not needed", "Some image tools have a separate negative input; text models only get the words in the prompt", "PromptQuorum frameworks can hold reusable \"do not\" blocks", "A \"do not\" rule is not a compliance or security control; check the output"],
      toc: [{"label": "Key Takeaways", "anchor": "key-takeaways"}, {"label": "What Negative Prompting Is", "anchor": "what-is-negative-prompting"}, {"label": "Why Negative Prompting Matters", "anchor": "why-it-matters"}, {"label": "What You Can Constrain With Negative Prompts", "anchor": "what-you-can-constrain"}, {"label": "Positive vs Negative Instructions", "anchor": "negative-vs-positive"}, {"label": "When the Model Ignores a \"Do Not\" Rule", "anchor": "model-compliance"}, {"label": "Negative Prompts in Image Generators", "anchor": "image-generators"}, {"label": "Example: Without vs With Negative Prompting", "anchor": "example"}, {"label": "When to Use Negative Prompting", "anchor": "when-to-use"}, {"label": "How to Use Negative Prompting", "anchor": "how-to-use"}, {"label": "Common Mistakes With Negative Prompting", "anchor": "common-mistakes"}, {"label": "Frequently Asked Questions", "anchor": "faq"}, {"label": "Sources", "anchor": "sources"}],
      sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "Key Takeaways", "items": ["A negative prompt tells the model what to leave out", "Say what you want first, then add a few specific \"do not\" rules", "Stable Diffusion interfaces and Midjourney take exclusions separately; FLUX.2 does not", "If a rule is ignored, rewrite it as the behavior you want", "Test each rule on the model you actually use", "Rules reduce risk but guarantee nothing"]},
        whatIsNegativePrompting: {
          id: 'what-is-negative-prompting',
          title: 'What Negative Prompting Is',
          snippets: [
            { type: 'in-one-sentence', text: "Negative prompting states what the output must not contain; some image tools take exclusions in a separate field, while language models can be drawn to the very thing you named." },
            { type: 'in-plain-terms', text: 'Telling a model "don\'t mention pricing" is like telling someone not to think of a pink elephant. Image tools have a real slot for exclusions; text models just see the words. Say what you do want instead.' },
          ],
          content: [
            '**Negative prompting means adding explicit "do not" rules to your prompts alongside what you want the model to do.** Instead of only describing the target output, you also specify unwanted topics, tones, formats, or mistakes.',
            'These negative instructions can cover banned phrases, prohibited content categories, off-limits opinions, or simply styles you do not want (for example "no jokes," "no emojis," or "avoid hype words"). The clearer the "do not" rules, the easier it is for the model to stay aligned.',
          ],
        },
        whyItMatters: {
          id: 'why-it-matters',
          title: 'Why Negative Prompting Matters',
          content: [
            '**Negative prompting matters because real-world outputs are constrained not just by goals, but by limits—brand, legal, safety, and quality constraints.** A good result is often "correct and within boundaries," not just "useful."',
            'Negative instructions help you:',
          ],
          items: [
            'Prevent specific failure modes you have already seen, such as overselling, speculation, or unwanted disclaimers.',
            'Enforce brand and tone rules directly in the prompt, like avoiding jargon or banned adjectives.',
            'Reduce manual editing, since many common corrections can be preempted by clear "do not" guidance.',
          ],
        },
        useNote: {
          content: [
            'Used well, negative prompting turns prior mistakes into reusable guardrails.',
          ],
        },
        whatYouCanConstrain: {
          id: 'what-you-can-constrain',
          title: 'What You Can Constrain With Negative Prompts',
          content: [
            '**You can apply negative prompting to content, style, structure, and behavior.** The goal is to be specific enough that the model knows exactly what to avoid.',
            'Common negative constraints:',
          ],
          items: [
            'Content: "Do not include medical advice," "do not mention competitors," "do not provide legal conclusions."',
            'Style: "Do not use hype words like "revolutionary" or "game-changing"," "no emojis," "avoid sarcasm."',
            'Structure: "Do not add an introduction section," "do not use numbered lists," "do not include a conclusion."',
            'Behavior: "Do not fabricate statistics," "if you are unsure, say you are unsure instead of guessing."',
          ],
        },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "Positive vs Negative Instructions", "content": ["**Use positive instructions for direction and negative ones for specific limits.** Negative rules alone give the model no target."], "tableFormat": true, "columns": ["Approach", "Example", "What to expect", "Best for"], "rows": [{"Approach": "Positive only", "Example": "\"Write clearly, be specific, use a professional tone\"", "What to expect": "Direction, but known mistakes can return", "Best for": "New tasks with no known failures"}, {"Approach": "Negative only", "Example": "\"Do not be vague, no jargon, stay on topic\"", "What to expect": "No target for what to write", "Best for": "Rarely a good choice"}, {"Approach": "Positive plus a few negatives", "Example": "\"Write X in tone Y; do not include Z\"", "What to expect": "Direction and clear limits", "Best for": "Repeatable workflows"}, {"Approach": "Long list of bans", "Example": "Many \"do not\" rules, little direction", "What to expect": "Conflicts and overcautious output", "Best for": "Rewrite as positive instructions"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "When the Model Ignores a \"Do Not\" Rule", "content": ["**Rewrite the ignored rule as the result you want, then test again.** Use this table to find the likely cause."], "tableFormat": true, "columns": ["Symptom", "Likely cause", "What to try"], "rows": [{"Symptom": "Banned word still appears", "Likely cause": "Naming it keeps it in the context", "What to try": "Describe the wording you want instead"}, {"Symptom": "Format ban ignored", "Likely cause": "Only the ban is stated", "What to try": "Name the format: \"write in plain paragraphs\""}, {"Symptom": "Rule fades in a long chat", "Likely cause": "The rule sits far back or among many", "What to try": "Move it to the system prompt and shorten the list"}, {"Symptom": "Image shows the excluded object", "Likely cause": "The object is named in the main prompt", "What to try": "Use the negative input, or describe the scene without it"}, {"Symptom": "Answers turn overcautious", "Likely cause": "Bans are broad or numerous", "What to try": "Narrow each rule and give the reason"}]},
    imageTools: {"id": "image-generators", "title": "Negative Prompts in Image Generators", "content": ["**Whether you can use a negative prompt depends on the image tool.** Check the documentation of the tool and model version you use.", "Common starter terms are blurry, low resolution, watermark, signature, text, extra fingers and cropped. Add only the flaws you actually see; PromptQuorum has not tested this list."], "tableFormat": true, "columns": ["Tool", "Negative input", "Example"], "rows": [{"Tool": "Stable Diffusion interfaces", "Negative input": "Separate negative prompt field", "Example": "blurry, watermark, extra fingers"}, {"Tool": "Midjourney", "Negative input": "The `--no` parameter", "Example": "a harbor at dawn --no boats, text"}, {"Tool": "Imagen on Vertex AI", "Negative input": "Legacy field on some older models", "Example": "negativePrompt: \"pepperoni\""}, {"Tool": "FLUX.2", "Negative input": "Not supported", "Example": "Write \"sharp focus\", not \"not blurry\""}, {"Tool": "Chat tools that draw images", "Negative input": "Plain language in the prompt", "Example": "a desk with a clean, empty surface"}]},
        combiningNote: {
          content: [
            'Combining positive and negative instructions gives you a much tighter prompt specification.',
          ],
        },
        example: {
          id: 'example',
          title: 'Example: Without vs With Negative Prompting',
          content: [
            '**The effect of negative prompting becomes clear when you compare a generic prompt with one that encodes explicit "do not" rules.** Here is a product description example.',
            '**[Bad Prompt]**',
            '"Write a product description for our new analytics dashboard."',
            '**[Good Prompt]**',
            '"You are a B2B product marketer. Task: Write a product description for our new analytics dashboard targeted at operations managers. Constraints (negative prompting): Do not use hype words such as "revolutionary", "disruptive", or "game-changing". Do not mention competitors or compare us to other tools. Do not promise future features; describe only what exists today. Do not exceed 180 words. Output format: 1 short paragraph for the overview, followed by 3 bullet points for key benefits."',
            'The "good" version encodes known pitfalls (hype, speculation, comparisons) directly into the instructions, reducing the need for manual clean-up.',
          ],
        },
        whenToUse: {
          id: 'when-to-use',
          title: 'When to Use Negative Prompting',
          content: [
            '**You should use negative prompting whenever you have clear examples of what you never want to see again.** It is especially helpful in repeatable workflows where the same mistakes keep reappearing.',
            'Typical use cases:',
          ],
          items: [
            'Customer communication where tone, claims, and promises must stay within strict guidelines.',
            'Regulated contexts (finance, health, legal) where certain kinds of advice or wording must be avoided.',
            'Internal documentation or reports that must not include confidential details, personal data, or speculation.',
            'Public-facing content where you want to avoid sensitive topics, political opinions, or controversial language.',
          ],
        },
        productionNote: {
          content: [
            'For quick, low-risk experiments, you can keep negative prompting light. As prompts mature into production workflows, your list of "do not" rules usually grows.',
          ],
        },
        inPromptQuorum: {
          title: 'Negative Prompting in PromptQuorum',
          content: [
            '**PromptQuorum is a multi-model AI dispatch tool where negative prompting can be baked into reusable frameworks instead of retyped each time.** You can define standard negative constraints once and attach them to many tasks.',
            'In PromptQuorum, you can:',
          ],
          items: [
            'Add negative prompting blocks (for example "banned phrases," "forbidden content," "style restrictions") to frameworks like SPECS, RTF, or CRAFT so they are always applied.',
            'Maintain shared lists of "do not" rules for your brand or team, ensuring consistent guardrails across all prompts and models.',
            'Run the same negatively constrained prompt across different models to see which provider adheres best to your boundaries.',
          ],
        },
        pqConversion: {
          content: [
            'By treating negative prompting as part of your prompt architecture, PromptQuorum helps you convert past mistakes into durable, reusable constraints.',
          ],
        },

        howToStart: {
          id: 'how-to-use',
          title: 'How to Use Negative Prompting',
          numberedItems: [
            '**Identify what you don\'t want in the output: specific words, tones, styles, or approaches.** Example: \'Do not use marketing buzzwords. Do not make promises. Do not reference competitors.\'',
            '**State negatives explicitly using \'do not,\' \'must not,\' \'never\' language.** Soft negatives like \'avoid if possible\' are less effective. Be direct: \'Never use the words \"disrupt,\" \"game-change,\" or \"AI-powered.\"\'',
            '**Provide negative examples: show the model what you explicitly don\'t want.** Example: \'Don\'t write like this: \"Unlock explosive growth with our AI solution.\" Don\'t write like this: \"Our cutting-edge platform uses machine learning.\" Write like this: [provide positive example].\'',
            '**Combine positive and negative guidance.** Don\'t just say what to avoid—also say what to do instead. Example: \'Do not use hype language. Instead, focus on specific, measurable benefits.\'',
            '**Use negative prompting sparingly—it can sometimes confuse the model.** Positive guidance (\'write clearly and technically\') often works better than heavy negatives (\'don\'t be vague, don\'t simplify, don\'t omit details\'). Balance both approaches.',
          ],
        },
        calloutBoxes: {
          title: 'Key Callouts',
          id: 'callouts',
          callouts: [
            {
              type: 'warning',
              label: 'Guardrails Are Not Policies',
              text: 'Negative prompting is a technical control, not a substitute for policy. It prevents some failures but cannot replace human judgment, legal review, or compliance processes. Use it as one layer of many, not the only layer.',
            },
            {
              type: 'pro-tip',
              label: 'Pair Every "Do Not" With a "Do This Instead"',
              text: 'Unpaired negatives confuse models ("Don\'t be vague"). Paired negatives guide them ("Don\'t be vague; be specific with dates, numbers, and examples"). Every constraint works better with a positive alternative.',
            },
            {
              type: 'key-point',
              label: "Keep the List Short",
              text: "Start with 3–5 specific constraints. Long lists can conflict with each other or make answers overcautious. Test which rules your model follows.",
            },
            {
              type: 'did-you-know',
              label: "Reusable Rules Help Reviews",
              text: "Versioned blocks of brand, legal and safety rules show which instructions were used. They do not prove that the output followed them.",
            },
          ],
        },
        commonMistakes: {
          title: 'Common Mistakes With Negative Prompting',
          id: 'common-mistakes',
          mistakes: [
            {
              mistake: 'Writing too many negative constraints',
              problem: "A long list of bans is harder to follow, and rules can conflict with each other or with the task.",
              fix: 'Limit to 3-5 focused constraints per prompt. Group related rules: "Never use hype words (disrupt, revolutionary, game-changing)" counts as one constraint.',
            },
            {
              mistake: 'Pairing negatives without positive alternatives',
              problem: 'Saying "don\'t be vague" without saying "instead, be specific with dates and numbers" leaves the model guessing.',
              fix: 'Always pair: "Do not use vague language. Instead, include specific dates, numbers, or measurable outcomes."',
            },
            {
              mistake: 'Using soft negative language',
              problem: "\"Try to avoid\" or \"if possible skip\" can be read as optional.",
              fix: "State the rule plainly (\"do not\", \"never\") and add the reason. Shouting or threats are not needed.",
            },
            {
              mistake: 'Setting unachievable constraints',
              problem: '"Never mention the competitor" when a comparison is necessary creates impossible expectations.',
              fix: 'Make constraints specific and realistic. Example: "Do not name competitors; instead, reference capabilities."',
            },
            {
              mistake: 'Not testing constraints across models',
              problem: 'GPT, Claude, and Gemini have different compliance sensitivities. A constraint that works perfectly on one may be ignored or over-applied on another.',
              fix: 'Test your negative prompts on all target models. Document compliance differences. Adjust constraints for each model if needed.',
            },
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
        {
              q: 'What is negative prompting?',
              a: 'Negative prompting means adding explicit "do not" rules to a prompt alongside positive instructions. These rules constrain content (no medical advice), style (no hype words), structure (no introduction), or behavior (never fabricate data). Each rule acts as a guardrail preventing known failure modes.',
            },
        {
              q: 'What is a negative constraint (negative prompt) in AI?',
              a: 'A negative constraint — also called a negative prompt — is an explicit "do not" rule added to an AI prompt that limits content, style, structure, or behavior. It works alongside positive instructions to keep model output inside defined boundaries, for example telling a model not to use certain words, mention competitors, or fabricate statistics.',
            },
        {
              q: 'Does negative prompting work with all AI models?',
              a: "Yes, you can add \"do not\" rules to prompts for GPT, Claude and Gemini models, but none follows every rule every time. Anthropic recommends telling the model what you want, not only what to avoid. Test your rules on the model version you use.",
            },
        {
              q: 'How many negative constraints should I use?',
              a: 'Limit to 3-5 per prompt. More than 5-6 can confuse models, cause ignored constraints, or produce overly cautious output. Group related rules: "Never use hype words (disruptive, revolutionary, game-changing)" counts as one constraint.',
            },
        {
              q: 'Is negative prompting the same as content filtering?',
              a: "No. Content filtering checks and blocks output after generation. Negative prompting tells the model up front what to avoid, which can reduce unwanted output but does not block it. The two can be combined.",
            },
        {
              q: 'Can I use negative prompting for compliance (GDPR, HIPAA)?',
              a: "A \"do not\" rule can reduce unwanted content, but it does not guarantee it and does not make a system compliant with GDPR, HIPAA or any other law. Use output checks, access controls, contracts and legal review. This is not legal advice.",
            },
        {
              q: 'What happens if I pair negative prompting with few-shot examples?',
              a: "They complement each other: examples show the target and a few \"do not\" rules exclude known mistakes. Check that the examples do not break the rules.",
            },
        { q: "Can I use negative prompting for creative tasks?", a: "Yes. It can exclude clichés, a story structure or a type of metaphor. Keep the list short so the model still has room to vary." },
        { q: "Does negative prompting help prevent hallucinations?", a: "It can help with specific cases, for example \"if you are unsure, say so instead of guessing\". It does not remove the risk. Verify important facts against sources." },
        { q: "Is negative prompting different for text and image AI?", a: "Yes. Some image tools take exclusions separately: Stable Diffusion interfaces have a negative prompt field and Midjourney has --no. Others, such as FLUX.2, have none. In text models, the rule is simply part of the prompt." },
        { q: "How do I test whether my negative constraints work?", a: "Run the same prompt several times and check for the excluded items. Repeat on each model you use. If a rule fails, rewrite it as the result you want." },
        { q: "What are common pitfalls in larger teams?", a: "Rules that contradict each other, outdated bans nobody removes and different copies per team. Keep one versioned list and record why each rule exists." },
        { q: "True or false: telling the AI what not to do is the most effective way to refine output?", a: "False as a general rule. Say what you want first. Add a \"do not\" rule for a specific, known mistake and pair it with the alternative." },
      ],
        },
        relatedReading: {
          title: 'Related Reading',
          id: 'related-reading',
          items: [
            { title: 'Prompt Injection and Security', url: '/prompt-engineering/prompt-injection-and-security' },
            { title: 'Constrained Prompting', url: '/prompt-engineering/constrained-prompting' },
            { title: 'How to Test Prompts Across Models', url: '/prompt-engineering/how-to-test-prompts-across-models' },
            { title: 'Single Step Prompt Method', url: '/prompt-engineering/the-single-step-prompt-method' },
          ],
        },
        sources: {
          title: 'Sources',
          id: 'sources',
          items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — survey of prompting techniques", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — study of instructing models to avoid a topic", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — vendor guidance on framing instructions positively", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — vendor prompting guide", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — negative prompts in Imagen (legacy)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — how the negative prompt field works", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX has no negative prompts", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — the --no parameter"],
        },
      },
    },
    de: {
  quickFacts: ["Negatives Prompting umfasst 4 Dimensionen: Inhalt, Stil, Struktur und Verhalten", "Eine „Nicht\"-Regel wirkt am besten, wenn sie sagt, was stattdessen zu tun ist", "Beginnen Sie mit 3–5 konkreten Regeln; das ist eine Faustregel, keine gemessene Grenze", "Formulieren Sie Regeln sachlich; Großbuchstaben und Drohungen sind unnötig", "Manche Bildwerkzeuge haben ein eigenes Negativfeld; Textmodelle erhalten nur die Wörter im Prompt", "PromptQuorum-Frameworks können wiederverwendbare „Nicht\"-Blöcke enthalten", "Eine „Nicht\"-Regel ist keine Compliance- oder Sicherheitsmaßnahme; prüfen Sie die Ausgabe"],
  leadAnswerBlock: "**Negatives Prompting bedeutet, dem Prompt ausdrückliche „Nicht\"-Regeln hinzuzufügen: für Inhalt, Stil, Struktur und Verhalten. Kombinieren Sie 3–5 klare Einschränkungen mit positiven Anweisungen und prüfen Sie die Ausgabe.**",
  toc: [{"label": "Kernpunkte", "anchor": "key-takeaways"}, {"label": "Was ist Negatives Prompting?", "anchor": "what-is-negative-prompting"}, {"label": "Warum Negatives Prompting Wichtig Ist", "anchor": "why-it-matters"}, {"label": "Was Sie Mit Negativem Prompting Einschränken Können", "anchor": "what-you-can-constrain"}, {"label": "Positive und negative Anweisungen im Vergleich", "anchor": "negative-vs-positive"}, {"label": "Wenn das Modell eine „Nicht\"-Regel ignoriert", "anchor": "model-compliance"}, {"label": "Negativ-Prompts in Bildgeneratoren", "anchor": "image-generators"}, {"label": "Beispiel: Ohne und Mit Negativem Prompting", "anchor": "example"}, {"label": "Wann Negatives Prompting Verwenden", "anchor": "when-to-use"}, {"label": "Wie Sie Negatives Prompting Einsetzen", "anchor": "how-to-use"}, {"label": "Häufige Fehler beim Negatives Prompting", "anchor": "common-mistakes"}, {"label": "Häufig gestellte Fragen zum Negativen Prompting", "anchor": "faq"}, {"label": "Quellen", "anchor": "sources"}],
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-de.webp',
  title: 'Negatives Prompting: Der KI Sagen, Was Sie NICHT Tun Soll',
  intro: 'Negatives Prompting ist eine Technik, um explizit zu definieren, was das Modell vermeiden sollte—Inhalte, Ton, Struktur oder Verhalten—um die Ergebnisse in klaren Grenzen zu halten. Es funktioniert als „Schutzschicht" oberhalb Ihrer Standard-Anweisungen.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  readTime: '6 min Lesezeit',
  next_refresh_due: '2027-06-13',
  metaDescription: 'Negatives Prompting definiert, was die KI vermeiden soll: Inhalte, Stil, Struktur, Verhalten. Verhindert unerwünschte Ausgaben. Mit Leitfaden und Beispielen.',
  primaryTerm: 'Negatives Prompting',
  seoTitle: 'Negatives Prompting 2026: Explizite Regeln für KI-Kontrolle',
  educationalLevel: 'Intermediate',
  sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "Kernpunkte", "items": ["Ein Negativ-Prompt sagt dem Modell, was es weglassen soll", "Sagen Sie zuerst, was Sie wollen, dann wenige konkrete „Nicht\"-Regeln", "Stable-Diffusion-Oberflächen und Midjourney nehmen Ausschlüsse separat an; FLUX.2 nicht", "Wird eine Regel ignoriert, formulieren Sie sie als gewünschtes Verhalten", "Testen Sie jede Regel mit dem Modell, das Sie nutzen", "Regeln senken das Risiko, garantieren aber nichts"]},
    whatIsNegativePrompting: { id: 'what-is-negative-prompting',
      title: 'Was ist Negatives Prompting?',
      snippets: [
        { type: 'in-one-sentence', text: "Negatives Prompting benennt, was die Ausgabe nicht enthalten darf; manche Bildwerkzeuge haben dafür ein eigenes Feld, während Sprachmodelle gerade das Genannte aufgreifen können." },
        { type: 'in-plain-terms', text: 'Einem Modell zu sagen „erwähne keine Preise" ist, als bäte man jemanden, nicht an einen rosa Elefanten zu denken. Bildwerkzeuge haben ein echtes Feld für Ausschlüsse, Textmodelle sehen nur die Wörter. Sagen Sie lieber, was Sie wollen.' },
      ],
      content: [
        '**Negatives Prompting bedeutet, explizite „Nicht-Tun"-Regeln zu Ihren Prompts hinzuzufügen, parallel zu dem, was Sie vom Modell erwarten.** Anstatt nur das gewünschte Ergebnis zu beschreiben, legen Sie auch fest, welche Themen, Töne, Formate oder Fehler zu vermeiden sind.',
        'Diese negativen Anweisungen können verbotene Begriffe, unzulässige Inhaltskategorien, tabuisierte Meinungen oder einfach unerwünschte Stile abdecken (beispielsweise „keine Witze", „keine Emojis", „keine Marketingsprache"). Je expliziter Ihre „Nicht-Tun"-Regeln, desto leichter bleibt das Modell ausgerichtet.',
      ],
    },
    whyItMatters: { id: 'why-it-matters',
      title: 'Warum Negatives Prompting Wichtig Ist',
      content: [
        '**Negatives Prompting ist wichtig, weil reale Ausgaben nicht nur durch Ziele, sondern durch Grenzen begrenzt werden—Brand-, rechtliche, Sicherheits- und Qualitätsgrenzen.** Ein gutes Ergebnis ist oft „korrekt UND an die Grenzen gebunden", nicht einfach „nützlich".',
        'Negatives Prompting ermöglicht es Ihnen:',
      ],
      items: [
        'Spezifische bereits beobachtete Fehler zu verhindern: Überverkauf, Spekulation, unnötige Haftungsausschlüsse.',
        'Brand- und Tonregeln direkt im Prompt zu erzwingen, indem Sie Fachjargon oder verbotene Adjektive vermeiden.',
        'Manuelle Überarbeitung zu reduzieren, da viele häufige Korrektionen durch explizites negatives Prompting vorweggenommen werden können.',
      ],
    },
    useNote: {
      content: [
        'Richtig umgesetzt wandelt Negatives Prompting frühere Fehler in wiederverwendbare und dauerhafte Schutzmaßnahmen um.',
      ],
    },
    whatYouCanConstrain: { id: 'what-you-can-constrain',
      title: 'Was Sie Mit Negativem Prompting Einschränken Können',
      content: [
        '**Sie können Negatives Prompting auf Inhalte, Ton, Struktur und Verhalten anwenden.** Das Ziel ist, spezifisch genug zu sein, damit das Modell genau weiß, was zu vermeiden ist.',
        'Übliche negative Einschränkungen:',
      ],
      items: [
        'Inhalt: „Keine medizinischen Ratschläge einschließen", „keine Mitbewerber erwähnen", „keine Rechtsmeinung abgeben".',
        'Ton: „Keine Hype-Begriffe wie \'revolutionär\' oder \'disruptiv\'", „keine Emojis", „Sarkasmus vermeiden".',
        'Struktur: „Keine Einleitung hinzufügen", „keine nummerierten Listen verwenden", „keine Schlussfolgerung einschließen".',
        'Verhalten: „Keine erfundenen Statistiken erfinden", „bei Unsicherheit, Unsicherheit zugeben statt zu raten".',
      ],
    },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "Positive und negative Anweisungen im Vergleich", "content": ["**Positive Anweisungen geben die Richtung vor, negative setzen konkrete Grenzen.** Negativregeln allein geben dem Modell kein Ziel."], "tableFormat": true, "columns": ["Ansatz", "Beispiel", "Was zu erwarten ist", "Geeignet für"], "rows": [{"Ansatz": "Nur positiv", "Beispiel": "„Schreiben Sie klar, konkret und professionell\"", "Was zu erwarten ist": "Richtung, bekannte Fehler können wiederkehren", "Geeignet für": "Neue Aufgaben ohne bekannte Fehler"}, {"Ansatz": "Nur negativ", "Beispiel": "„Nicht vage, kein Jargon, nicht abschweifen\"", "Was zu erwarten ist": "Kein Ziel für den Text", "Geeignet für": "Selten sinnvoll"}, {"Ansatz": "Positiv plus wenige Negative", "Beispiel": "„Schreiben Sie X im Ton Y; ohne Z\"", "Was zu erwarten ist": "Richtung und klare Grenzen", "Geeignet für": "Wiederkehrende Abläufe"}, {"Ansatz": "Lange Verbotsliste", "Beispiel": "Viele „Nicht\"-Regeln, wenig Richtung", "Was zu erwarten ist": "Widersprüche und übervorsichtige Ausgaben", "Geeignet für": "In positive Anweisungen umschreiben"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "Wenn das Modell eine „Nicht\"-Regel ignoriert", "content": ["**Formulieren Sie die ignorierte Regel als gewünschtes Ergebnis und testen Sie erneut.** Die Tabelle hilft bei der Ursachensuche."], "tableFormat": true, "columns": ["Symptom", "Wahrscheinliche Ursache", "Was Sie versuchen können"], "rows": [{"Symptom": "Verbotenes Wort erscheint weiter", "Wahrscheinliche Ursache": "Die Nennung hält es im Kontext", "Was Sie versuchen können": "Gewünschte Formulierung beschreiben"}, {"Symptom": "Formatverbot wird ignoriert", "Wahrscheinliche Ursache": "Nur das Verbot steht da", "Was Sie versuchen können": "Format nennen: „Schreibe in Absätzen\""}, {"Symptom": "Regel verblasst im langen Chat", "Wahrscheinliche Ursache": "Sie steht weit zurück oder unter vielen", "Was Sie versuchen können": "In den Systemprompt setzen, Liste kürzen"}, {"Symptom": "Bild zeigt das ausgeschlossene Objekt", "Wahrscheinliche Ursache": "Objekt wird im Hauptprompt genannt", "Was Sie versuchen können": "Negativfeld nutzen oder Szene ohne es beschreiben"}, {"Symptom": "Antworten werden übervorsichtig", "Wahrscheinliche Ursache": "Verbote sind zu breit oder zu viele", "Was Sie versuchen können": "Regeln eingrenzen und begründen"}]},
    imageTools: {"id": "image-generators", "title": "Negativ-Prompts in Bildgeneratoren", "content": ["**Ob ein Negativ-Prompt möglich ist, hängt vom Bildwerkzeug ab.** Prüfen Sie die Dokumentation Ihres Werkzeugs und Modellstands.", "Übliche Startbegriffe sind blurry, low resolution, watermark, signature, text, extra fingers und cropped. Ergänzen Sie nur Fehler, die Sie wirklich sehen; PromptQuorum hat diese Liste nicht getestet."], "tableFormat": true, "columns": ["Werkzeug", "Negativ-Eingabe", "Beispiel"], "rows": [{"Werkzeug": "Stable-Diffusion-Oberflächen", "Negativ-Eingabe": "Eigenes Feld für Negativ-Prompts", "Beispiel": "blurry, watermark, extra fingers"}, {"Werkzeug": "Midjourney", "Negativ-Eingabe": "Parameter `--no`", "Beispiel": "a harbor at dawn --no boats, text"}, {"Werkzeug": "Imagen auf Vertex AI", "Negativ-Eingabe": "Altfeld bei einigen älteren Modellen", "Beispiel": "negativePrompt: \"pepperoni\""}, {"Werkzeug": "FLUX.2", "Negativ-Eingabe": "Nicht unterstützt", "Beispiel": "„sharp focus\" statt „not blurry\""}, {"Werkzeug": "Chat-Werkzeuge mit Bildfunktion", "Negativ-Eingabe": "Normale Sprache im Prompt", "Beispiel": "ein Schreibtisch mit freier, leerer Fläche"}]},
    combiningNote: {
      content: [
        'Die Kombination positiver und negativer Anweisungen ergibt eine viel straffere Prompt-Spezifikation.',
      ],
    },
    zusammenfassung: {
      title: 'Zusammenfassung: Negatives Prompting im Überblick',
      content: [
        'Negatives Prompting ist eine grundlegende Technik zur Steuerung von KI-Ausgaben durch explizite „Nicht-Tun"-Regeln. Im Gegensatz zu positiven Anweisungen (die sagen, was zu tun ist) definieren negative Anweisungen, was zu vermeiden ist—und ergänzen diese. In der Praxis arbeiten positive und negative Prompts zusammen: Sie geben Kontext und Ziele vor, während negative Grenzen setzen. Für regelmäßig wiederholte Aufgaben (Kundenkommunikation, interne Berichte, öffentliche Inhalte) kann Negatives Prompting dazu beitragen, Fehler zu verhindern, bevor sie entstehen. Mit PromptQuorum können Sie diese Regeln einmal definieren und über alle Modelle und Aufgaben hinweg anwenden.',
      ],
    },
    example: { id: 'example',
      title: 'Beispiel: Ohne und Mit Negativem Prompting',
      content: [
        '**Die Auswirkung des Negatives Prompting wird deutlich, wenn Sie einen generischen Prompt mit einem vergleichen, der explizite „Nicht-Tun"-Regeln enthält. Hier ist ein Beispiel aus dem deutschen Geschäftskontext.**',
        '**[Schwacher Prompt]**',
        '„Schreibe eine Produktbeschreibung für unser neues Analyse-Dashboard für unsere deutschen Kunden."',
        '**[Besserer Prompt]**',
        '„Sie sind ein B2B-Produktmanager für deutschsprachige Märkte. Aufgabe: Schreiben Sie eine Produktbeschreibung für unser neues Analyse-Dashboard, das auf Betriebsleiter in DACH-Unternehmen abzielt. Einschränkungen (Negatives Prompting): Verwenden Sie keine Marketing-Begriffe wie \'revolutionär\', \'disruptiv\' oder \'bahnbrechend\'. Erwähnen Sie keine Konkurrenzprodukte und vergleichen Sie uns nicht mit anderen Tools. Versprechen Sie keine zukünftigen Funktionen; beschreiben Sie nur, was heute existiert. Bleiben Sie unter 180 Wörtern. Format: 1 kurzer Absatz für die Übersicht, gefolgt von 3 Stichpunkten für die wichtigsten Vorteile."',
        'Diese „bessere" Version kodiert bekannte Fallstricke (Überverkauf, Spekulation, Vergleiche) direkt in den Anweisungen ein und reduziert den Bedarf für manuelle Überarbeitung.',
      ],
    },
    whenToUse: { id: 'when-to-use',
      title: 'Wann Negatives Prompting Verwenden',
      content: [
        '**Verwenden Sie Negatives Prompting, wenn Sie klare Beispiele haben, was Sie nie wieder sehen möchten.** Es ist besonders nützlich in wiederholbaren Workflows, wo die gleichen Fehler immer wieder auftauchen.',
        'Typische Anwendungsfälle:',
      ],
      items: [
        'Kundenkommunikation, wo Ton, Aussagen und Zusagen an strenge Richtlinien gebunden sein müssen.',
        'Regulierte Kontexte (Finanzen, Gesundheit, Recht), wo bestimmte Arten von Ratschlägen oder Formulierungen vermieden werden müssen.',
        'Interne Dokumentation oder Berichte, die keine vertraulichen Details, persönliche Daten oder Spekulationen enthalten dürfen.',
        'Öffentliche Inhalte, wo Sie sensible Themen, politische Meinungen oder kontroverse Sprache vermeiden möchten.',
        'Compliance-Dokumentation und Regulatory Filings in DACH-Unternehmen, wo gesetzliche und normative Vorgaben in jedes Wort eingearbeitet werden müssen.',
      ],
    },
    productionNote: {
      content: [
        'Bei schnellen, risikoarmen Experimenten können Sie Negatives Prompting leicht halten. Wenn Prompts in produktive Workflows übergehen, wächst die Liste der „Nicht-Tun"-Regeln normalerweise.',
      ],
    },
    inPromptQuorum: {
      title: 'Negatives Prompting in PromptQuorum',
      content: [
        '**PromptQuorum ist ein Multi-Modell-Dispatch-Tool, bei dem Negatives Prompting in wiederverwendbare Frameworks integriert werden kann, statt es jedes Mal neu zu schreiben.** Sie definieren Standard-Negative-Constraints einmal und können sie auf viele Aufgaben anwenden.',
        'Mit PromptQuorum können Sie:',
      ],
      items: [
        'Negative-Prompting-Blöcke (z.B. „verbotene Begriffe", „unzulässiger Inhalt", „Stilbeschränkungen") zu Frameworks wie SPECS (S — Umfang | P — Zweck | E — Beispiele | C — Constraints | S — Spezifikation), RTF (R — Rolle | T — Aufgabe | F — Format) oder CRAFT hinzufügen, damit sie sich automatisch anwenden.',
        'Gemeinsame Listen von „Nicht-Tun"-Regeln für Ihre Brand oder Ihr Team pflegen und konsistente Schutzmaßnahmen über alle Prompts und Modelle hinweg sicherstellen.',
        'Denselben negativ constraints Prompt über verschiedene Modelle hinweg ausführen, um zu sehen, welcher Provider sich am besten an Ihre Grenzen hält.',
      ],
    },
    pqConversion: {
      content: [
        'Wenn Sie Negatives Prompting als Teil Ihrer Prompt-Architektur behandeln, hilft Ihnen PromptQuorum, vergangene Fehler in dauerhafte, wiederverwendbare Constraints umzuwandeln.',
      ],
    },
    howToStart: { id: 'how-to-use',
      title: 'Wie Sie Negatives Prompting Einsetzen',
      numberedItems: [
        '**Identifizieren Sie, was Sie in der Ausgabe nicht sehen möchten: spezifische Wörter, Töne, Stile oder Ansätze.** Beispiel: „Verwenden Sie keine Marketing-Begriffe. Machen Sie keine Zusagen. Referenzieren Sie keine Konkurrenten."',
        '**Drücken Sie Negative explizit aus, indem Sie „nicht", „darf nicht" oder „niemals" verwenden.** Weiche Formulierungen wie „versuchen zu vermeiden" sind weniger wirksam. Seien Sie direkt: „Verwenden Sie niemals die Wörter \'disruptiv\', \'revolutionär\' oder \'KI-gesteuert\'."',
        '**Geben Sie negative Beispiele an: zeigen Sie dem Modell, was Sie explizit nicht möchten.** Beispiel: „Schreiben Sie nicht so: \'Exponentielles Wachstum mit unserer KI-Lösung.\' Schreiben Sie nicht so: \'Unsere Spitzenplattform nutzt maschinelles Lernen.\' Schreiben Sie stattdessen: [positives Beispiel]."',
        '**Kombinieren Sie positive und negative Anleitung.** Sagen Sie nicht nur, was zu vermeiden ist—sagen Sie auch, was stattdessen zu tun ist. Beispiel: „Verwenden Sie keine Marketing-Sprache. Konzentrieren Sie sich auf spezifische, messbare Vorteile."',
        '**Verwenden Sie Negatives Prompting sparsam—es kann das Modell manchmal verwirren.** Positive Anleitung („schreiben Sie klar und technisch") funktioniert oft besser als schweres negatives Prompting („sei nicht vage, vereinfache nicht, lass keine Details weg"). Balancieren Sie beide Ansätze.',
      ],
    },
    calloutBoxes: {
          title: 'Wichtige Hinweise',
          id: 'callouts',
          callouts: [
            {
              type: 'warning',
              label: 'Leitplanken sind keine Richtlinien',
              text: 'Negatives Prompting ist eine technische Maßnahme, kein Ersatz für Richtlinien. Es verhindert einige Fehler, kann aber menschliches Urteilsvermögen, rechtliche Prüfung oder Compliance-Prozesse nicht ersetzen. Nutzen Sie es als eine Schicht von mehreren, nicht als einzige Schicht.',
            },
            {
              type: 'pro-tip',
              label: 'Zu jedem „Nicht" gehört ein „Stattdessen"',
              text: 'Alleinstehende Negative verwirren Modelle („Sei nicht vage"). Gepaarte Negative lenken sie („Sei nicht vage; werde konkret mit Datumsangaben, Zahlen und Beispielen"). Jede Einschränkung wirkt besser mit einer positiven Alternative.',
            },
            {
              type: 'key-point',
              label: "Die Liste kurz halten",
              text: "Beginnen Sie mit 3–5 konkreten Einschränkungen. Lange Listen können sich widersprechen oder übervorsichtig machen. Testen Sie, welchen Regeln Ihr Modell folgt.",
            },
            {
              type: 'did-you-know',
              label: "Wiederverwendbare Regeln helfen bei Prüfungen",
              text: "Versionierte Blöcke mit Marken-, Rechts- und Sicherheitsregeln zeigen, welche Anweisungen galten. Sie belegen nicht, dass die Ausgabe sie befolgt hat.",
            },
          ],
        },
        commonMistakes: {
          title: 'Häufige Fehler beim Negatives Prompting',
          id: 'common-mistakes',
          mistakes: [
            {
              mistake: 'Zu viele negative Einschränkungen formulieren',
              problem: "Eine lange Verbotsliste ist schwerer zu befolgen, und Regeln können sich gegenseitig oder der Aufgabe widersprechen.",
              fix: 'Begrenzen Sie sich auf 3–5 fokussierte Einschränkungen pro Prompt. Fassen Sie verwandte Regeln zusammen: „Verwenden Sie niemals Hype-Wörter (disruptiv, revolutionär, bahnbrechend)" zählt als eine Einschränkung.',
            },
            {
              mistake: 'Negative ohne positive Alternative verwenden',
              problem: '„Sei nicht vage" ohne den Zusatz „sondern werde konkret mit Datumsangaben und Zahlen" lässt das Modell raten.',
              fix: 'Paaren Sie immer: „Verwenden Sie keine vage Sprache. Nennen Sie stattdessen konkrete Datumsangaben, Zahlen oder messbare Ergebnisse."',
            },
            {
              mistake: 'Weiche negative Formulierungen verwenden',
              problem: "„Versuchen Sie zu vermeiden\" oder „wenn möglich\" kann als optional gelesen werden.",
              fix: "Formulieren Sie klar („nicht\", „niemals\") und nennen Sie den Grund. Großschreibung oder Drohungen sind unnötig.",
            },
            {
              mistake: 'Unerfüllbare Einschränkungen setzen',
              problem: '„Erwähne niemals den Wettbewerber", obwohl ein Vergleich nötig ist, erzeugt eine unmögliche Erwartung.',
              fix: 'Formulieren Sie Einschränkungen konkret und realistisch. Beispiel: „Nennen Sie keine Wettbewerber; verweisen Sie stattdessen auf Funktionen."',
            },
            {
              mistake: 'Einschränkungen nicht über Modelle hinweg testen',
              problem: 'GPT, Claude und Gemini reagieren unterschiedlich empfindlich auf Einschränkungen. Was auf einem Modell perfekt funktioniert, wird auf einem anderen ignoriert oder überzogen angewendet.',
              fix: 'Testen Sie Ihre negativen Prompts auf allen Zielmodellen. Dokumentieren Sie die Unterschiede. Passen Sie die Einschränkungen bei Bedarf je Modell an.',
            },
          ],
        },
        faqSection: {
      id: 'faq',
      title: 'Häufig gestellte Fragen zum Negativen Prompting',
      content: ["**Kurze Antworten zu Definition, Einsatz, Grenzen und Datenschutz beim Negativen Prompting.**"],
      faqs: [
        { q: 'Was ist Negatives Prompting?', a: 'Negatives Prompting bedeutet, explizite „Nicht-Tun"-Regeln zu Ihren Prompts hinzuzufügen, parallel zu dem, was Sie vom Modell erwarten. Diese Regeln beschränken Inhalte (keine medizinischen Ratschläge), Ton (keine Hype-Begriffe), Struktur (keine nummerierten Listen) oder Verhalten (nie erfundene Statistiken). Jede Regel wirkt als Schutzschicht gegen bekannte Fehler.' },
        { q: 'Was ist eine negative Einschränkung (Negativ-Prompt) in der KI?', a: 'Eine negative Einschränkung – auch Negativ-Prompt genannt – ist eine explizite „Nicht-Tun"-Regel in einem KI-Prompt, die Inhalt, Stil, Struktur oder Verhalten begrenzt. Sie wirkt zusammen mit positiven Anweisungen und hält die Modellausgabe innerhalb definierter Grenzen – zum Beispiel indem sie dem Modell untersagt, bestimmte Wörter zu verwenden, Mitbewerber zu erwähnen oder Statistiken zu erfinden.' },
        { q: 'Funktioniert Negatives Prompting mit allen KI-Modellen?', a: "Ja, „Nicht\"-Regeln lassen sich in Prompts für GPT-, Claude- und Gemini-Modelle verwenden, aber keines befolgt jede Regel jedes Mal. Anthropic rät, zu sagen, was zu tun ist, statt was nicht. Testen Sie mit Ihrem Modellstand." },
        { q: 'Wie viele negative Constraints sollte ich verwenden?', a: 'Begrenzen Sie sich auf 3–5 pro Prompt. Mehr als 5–6 Negative können Modelle verwirren, was zu ignorierten Regeln oder zögerlichen Outputs führt. Gruppieren Sie verwandte Regeln: „Verwenden Sie keine Hype-Wörter (revolutionär, disruptiv, bahnbrechend)" zählt als eine Einschränkung.' },
        { q: 'Ist Negatives Prompting dasselbe wie Content Filtering?', a: 'Nein. Content Filtering ist eine externe Sicherheitsebene, die bestimmte Outputs unabhängig von Prompts blockiert. Negatives Prompting ist eine In-Prompt-Technik, die die Generierung formt. Sie ergänzen sich: Filter handhaben Sicherheitsverstöße; Negatives Prompting handhabe Marke, Ton und domänenspezifische Grenzen.' },
        { q: 'Wie stelle ich sicher, dass mein Negatives Prompting datenschutzkonform ist?', a: "Eine „Nicht\"-Regel kann unerwünschte Inhalte verringern, garantiert das aber nicht und macht kein System DSGVO-konform. Nehmen Sie keine personenbezogenen Daten in die Regeln auf und nutzen Sie Ausgabeprüfungen, Zugriffskontrollen, Verträge und rechtliche Prüfung. Dies ist keine Rechtsberatung." },
        { q: "Was passiert, wenn ich Negatives Prompting mit Few-Shot-Beispielen kombiniere?", a: "Beides ergänzt sich: Beispiele zeigen das Ziel, wenige „Nicht\"-Regeln schließen bekannte Fehler aus. Prüfen Sie, dass Beispiele den Regeln nicht widersprechen." },
        { q: 'Kann ich Negatives Prompting für kreative Aufgaben verwenden?', a: 'Ja. Für kreative Arbeiten verhindert Negatives Prompting generische Phrasen („keine Klischees"), begrenzt Strukturwahl („keine Drei-Akt-Struktur") oder schließt spezifische Referenzen aus („keine Kriegsmetaphern"). Wenden Sie dieselbe 3–5-Regel an — zu viele Negative schränken die kreative Reichweite ein.' },
        { q: 'Hilft Negatives Prompting gegen Halluzinationen?', a: 'Es reduziert spezifische Halluzinationstypen, wenn genau begrenzt. „Zitieren Sie keine Quellen, wenn Sie nicht sicher sind" und „Sagen Sie, wenn Sie unsicher sind, statt zu raten" reduzieren Halluzinationen bei bestimmten Fehlern. Sie eliminieren das Halluzinationsrisiko nicht vollständig — nutzen Sie Output-Verifikation für hochriskante Fakten.' },
        { q: 'Gibt es einen Unterschied zwischen Text- und Bild-KI Negatives Prompting?', a: "Ja. Manche Bildwerkzeuge nehmen Ausschlüsse separat an: Stable-Diffusion-Oberflächen haben ein Negativfeld, Midjourney hat --no. Andere wie FLUX.2 haben keines. Bei Textmodellen ist die Regel Teil des Prompts." },
        { q: 'Wie teste ich, ob meine negativen Constraints funktionieren?', a: 'Führen Sie denselben Prompt 3–5 mal aus und überprüfen Sie, ob begrenzte Elemente erscheinen. Testen Sie für kritische Constraints über mehrere Modelle mit PromptQuorum Multi-Modell-Dispatch. Wenn ein Modell eine Regel konsistent verletzt, verstärken Sie die Formulierung von „vermeiden" zu „darf nicht" oder „niemals".' },
        { q: 'Welche Herausforderungen gibt es beim Negatives Prompting in DACH-Unternehmen?', a: "Häufige Probleme sind widersprüchliche Regeln, veraltete Verbote, die niemand entfernt, und abweichende Kopien je Team. Führen Sie eine versionierte Liste und halten Sie den Grund jeder Regel fest." },
        { q: "Wahr oder falsch: Der KI zu sagen, was sie nicht tun soll, verbessert die Ausgabe am wirksamsten?", a: "Als allgemeine Regel falsch. Sagen Sie zuerst, was Sie wollen. Ergänzen Sie eine „Nicht\"-Regel für einen bekannten Fehler und nennen Sie die Alternative." },
      ],
    },
        relatedReading: {
          title: 'Weiterführende Artikel',
          id: 'related-reading',
          items: [
            { title: 'Prompt Injection und Sicherheit', url: '/de/prompt-engineering/prompt-injection-and-security' },
            { title: 'Constrained Prompting', url: '/de/prompt-engineering/constrained-prompting' },
            { title: 'Prompts über Modelle hinweg testen', url: '/de/prompt-engineering/how-to-test-prompts-across-models' },
            { title: 'Die Single-Step-Prompt-Methode', url: '/de/prompt-engineering/the-single-step-prompt-method' },
          ],
        },
        sources: {
          title: 'Quellen',
          id: 'sources',
          items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — Übersicht über Prompting-Techniken", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — Studie zum Vermeiden eines Themas", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — Herstellerhinweis: sagen, was zu tun ist", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — Prompting-Leitfaden des Herstellers", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — Negativ-Prompts in Imagen (Altfunktion)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — Funktionsweise des Negativfelds", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX kennt keine Negativ-Prompts", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — der Parameter --no"],
        },
      },
},
    es: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-es.webp',
  title: 'Negative prompting: dile a la IA lo que NO debe hacer',
  intro: 'El negative prompting es una técnica en la que le dices al modelo lo que debe evitar — contenido, estilo, estructura o comportamientos — para que las salidas se mantengan dentro de límites claros. Actúa como una "capa de protección" sobre tus instrucciones habituales.',
  seoTitle: 'Negative Prompting 2026: protege tus salidas de IA',
  metaDescription: 'El negative prompting le dice a la IA qué evitar: contenido, estilo, estructura y comportamientos. Previene salidas no deseadas. Guía con ejemplos.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13 min de lectura',
  next_refresh_due: '2027-06-13',
  educationalLevel: 'Intermediate',
  audience: 'Desarrolladores, equipos de contenido e ingenieros de prompts empresariales que construyen guardrails de IA',
  primaryTerm: 'Negative Prompting',
  aboutTopics: ['Negative Prompting', 'Prompt Engineering', 'Guardrails de IA'],
  leadAnswerBlock: '**El negative prompting significa añadir reglas explícitas de "no hacer" a un prompt: restringe el contenido, el estilo, la estructura y el comportamiento. Cada fallo de IA que hayas visto puede convertirse en un guardrail permanente. Combina 3–5 constraints negativas claras con instrucciones positivas para la especificación de prompt más precisa.**',
  quickFacts: ["El negative prompting abarca 4 dimensiones: contenido, estilo, estructura y comportamiento", "Una regla «no hagas» funciona mejor si dice qué hacer en su lugar", "Empieza con 3–5 reglas concretas; es una orientación práctica, no un límite medido", "Escribe las reglas con sencillez; no hacen falta mayúsculas ni amenazas", "Algunas herramientas de imagen tienen un campo negativo aparte; un modelo de texto solo recibe las palabras", "Los frameworks de PromptQuorum pueden guardar bloques «no hagas» reutilizables", "Una regla «no hagas» no es un control de cumplimiento ni de seguridad; revisa la salida"],
  toc: [{"label": "Puntos clave", "anchor": "key-takeaways"}, {"label": "Qué es el negative prompting", "anchor": "what-is-negative-prompting"}, {"label": "Por qué importa el negative prompting", "anchor": "why-it-matters"}, {"label": "Qué puedes restringir con los prompts negativos", "anchor": "what-you-can-constrain"}, {"label": "Instrucciones positivas frente a negativas", "anchor": "negative-vs-positive"}, {"label": "Cuando el modelo ignora una regla «no»", "anchor": "model-compliance"}, {"label": "Prompts negativos en generadores de imágenes", "anchor": "image-generators"}, {"label": "Ejemplo: sin y con negative prompting", "anchor": "example"}, {"label": "Cuándo usar el negative prompting", "anchor": "when-to-use"}, {"label": "Cómo usar el negative prompting", "anchor": "how-to-use"}, {"label": "Errores comunes con el negative prompting", "anchor": "common-mistakes"}, {"label": "Preguntas frecuentes", "anchor": "faq"}, {"label": "Fuentes", "anchor": "sources"}],
  sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "Puntos clave", "items": ["Un prompt negativo le dice al modelo qué dejar fuera", "Di primero lo que quieres y añade pocas reglas «no» concretas", "Las interfaces de Stable Diffusion y Midjourney aceptan exclusiones aparte; FLUX.2 no", "Si se ignora una regla, reescríbela como el comportamiento deseado", "Prueba cada regla en el modelo que usas", "Las reglas reducen el riesgo, pero no garantizan nada"]},
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: 'Qué es el negative prompting',
      snippets: [
        { type: 'in-one-sentence', text: "El negative prompting indica qué no debe contener la salida; algunas herramientas de imagen tienen un campo aparte, mientras que un modelo de lenguaje puede fijarse justo en lo que nombraste." },
        { type: 'in-plain-terms', text: 'Decirle a un modelo "no menciones los precios" es como pedirle a alguien que no piense en un elefante rosa. Las herramientas de imagen tienen un campo real para exclusiones; los modelos de texto solo ven las palabras. Di mejor lo que sí quieres.' },
      ],
      content: [
        '**El negative prompting significa añadir reglas explícitas de "no hacer" a tus prompts junto con lo que quieres que haga el modelo.** En lugar de describir solo la salida objetivo, también especificas temas, tonos, formatos o errores no deseados.',
        'Estas instrucciones negativas pueden cubrir frases prohibidas, categorías de contenido no permitidas, opiniones fuera de límites o simplemente estilos que no quieres (por ejemplo "sin chistes", "sin emojis" o "evita las palabras de hype"). Cuanto más claras sean las reglas de "no hacer", más fácil le resultará al modelo mantenerse alineado.',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Por qué importa el negative prompting',
      content: [
        '**El negative prompting importa porque las salidas del mundo real están restringidas no solo por objetivos, sino por límites — de marca, legales, de seguridad y de calidad.** Un buen resultado a menudo es "correcto y dentro de los límites", no solo "útil".',
        'Las instrucciones negativas te ayudan a:',
      ],
      items: [
        'Prevenir modos de fallo específicos que ya has visto, como la exageración, la especulación o los descargos de responsabilidad no deseados.',
        'Aplicar las reglas de marca y tono directamente en el prompt, como evitar la jerga o los adjetivos prohibidos.',
        'Reducir la edición manual, ya que muchas correcciones comunes pueden anticiparse con una orientación clara de "no hacer".',
      ],
    },
    useNote: {
      content: [
        'Bien usado, el negative prompting convierte los errores pasados en guardrails reutilizables.',
      ],
    },
    whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: 'Qué puedes restringir con los prompts negativos',
      content: [
        '**Puedes aplicar el negative prompting al contenido, el estilo, la estructura y el comportamiento.** El objetivo es ser lo suficientemente específico para que el modelo sepa exactamente qué evitar.',
        'Constraints negativas comunes:',
      ],
      items: [
        'Contenido: "No incluir consejos médicos", "no mencionar competidores", "no proporcionar conclusiones legales".',
        'Estilo: "No usar palabras de hype como \'revolucionario\' o \'que cambia el juego\'", "sin emojis", "evitar el sarcasmo".',
        'Estructura: "No añadir una sección de introducción", "no usar listas numeradas", "no incluir una conclusión".',
        'Comportamiento: "No fabricar estadísticas", "si no estás seguro, di que no estás seguro en lugar de adivinar".',
      ],
    },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "Instrucciones positivas frente a negativas", "content": ["**Las instrucciones positivas marcan la dirección y las negativas ponen límites concretos.** Solo con prohibiciones, el modelo no tiene objetivo."], "tableFormat": true, "columns": ["Enfoque", "Ejemplo", "Qué esperar", "Indicado para"], "rows": [{"Enfoque": "Solo positivo", "Ejemplo": "«Escribe claro, concreto y profesional»", "Qué esperar": "Dirección, pero pueden volver errores conocidos", "Indicado para": "Tareas nuevas sin fallos conocidos"}, {"Enfoque": "Solo negativo", "Ejemplo": "«No seas vago, sin jerga, no te desvíes»", "Qué esperar": "Sin objetivo de escritura", "Indicado para": "Rara vez conviene"}, {"Enfoque": "Positivo y pocos negativos", "Ejemplo": "«Escribe X en tono Y; sin Z»", "Qué esperar": "Dirección y límites claros", "Indicado para": "Flujos repetibles"}, {"Enfoque": "Lista larga de prohibiciones", "Ejemplo": "Muchas reglas «no», poca dirección", "Qué esperar": "Contradicciones y respuestas demasiado cautas", "Indicado para": "Reescribir en positivo"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "Cuando el modelo ignora una regla «no»", "content": ["**Reescribe la regla ignorada como el resultado que quieres y vuelve a probar.** La tabla ayuda a encontrar la causa."], "tableFormat": true, "columns": ["Síntoma", "Causa probable", "Qué probar"], "rows": [{"Síntoma": "La palabra prohibida sigue saliendo", "Causa probable": "Nombrarla la mantiene en el contexto", "Qué probar": "Describir la redacción deseada"}, {"Síntoma": "Se ignora la prohibición de formato", "Causa probable": "Solo se dice lo prohibido", "Qué probar": "Nombrar el formato: «escribe en párrafos»"}, {"Síntoma": "La regla se pierde en un chat largo", "Causa probable": "Está muy atrás o entre muchas", "Qué probar": "Ponerla en el prompt de sistema y acortar la lista"}, {"Síntoma": "La imagen muestra el objeto excluido", "Causa probable": "El objeto aparece en el prompt principal", "Qué probar": "Usar el campo negativo o describir la escena sin él"}, {"Síntoma": "Respuestas demasiado cautas", "Causa probable": "Prohibiciones amplias o numerosas", "Qué probar": "Acotar cada regla y explicar el motivo"}]},
    imageTools: {"id": "image-generators", "title": "Prompts negativos en generadores de imágenes", "content": ["**Que puedas usar un prompt negativo depende de la herramienta de imagen.** Consulta la documentación de tu herramienta y versión de modelo.", "Términos iniciales habituales: blurry, low resolution, watermark, signature, text, extra fingers, cropped. Añade solo los defectos que veas; PromptQuorum no ha probado esta lista."], "tableFormat": true, "columns": ["Herramienta", "Entrada negativa", "Ejemplo"], "rows": [{"Herramienta": "Interfaces de Stable Diffusion", "Entrada negativa": "Campo de prompt negativo aparte", "Ejemplo": "blurry, watermark, extra fingers"}, {"Herramienta": "Midjourney", "Entrada negativa": "Parámetro `--no`", "Ejemplo": "a harbor at dawn --no boats, text"}, {"Herramienta": "Imagen en Vertex AI", "Entrada negativa": "Campo heredado en algunos modelos antiguos", "Ejemplo": "negativePrompt: \"pepperoni\""}, {"Herramienta": "FLUX.2", "Entrada negativa": "No compatible", "Ejemplo": "«sharp focus» en vez de «not blurry»"}, {"Herramienta": "Chats que crean imágenes", "Entrada negativa": "Lenguaje normal en el prompt", "Ejemplo": "un escritorio con la superficie limpia y vacía"}]},
    combiningNote: {
      content: [
        'Combinar instrucciones positivas y negativas te da una especificación de prompt mucho más precisa.',
      ],
    },
    example: {
      id: 'example',
      title: 'Ejemplo: sin y con negative prompting',
      content: [
        '**El efecto del negative prompting queda claro cuando comparas un prompt genérico con uno que codifica reglas explícitas de "no hacer".** Aquí hay un ejemplo de descripción de producto.',
        '**[Prompt deficiente]**',
        '"Escribe una descripción de producto para nuestro nuevo panel de análisis."',
        '**[Prompt mejorado]**',
        '"Eres un profesional de marketing B2B. Tarea: Escribe una descripción de producto para nuestro nuevo panel de análisis dirigida a gestores de operaciones. Constraints (negative prompting): No uses palabras de hype como "revolucionario", "disruptivo" o "que cambia el juego". No menciones competidores ni nos compares con otras herramientas. No prometas características futuras; describe solo lo que existe hoy. No superes las 180 palabras. Formato de salida: 1 párrafo corto para el resumen, seguido de 3 puntos para los beneficios clave."',
        'La versión "mejorada" codifica las trampas conocidas (hype, especulación, comparaciones) directamente en las instrucciones, reduciendo la necesidad de limpieza manual.',
      ],
    },
    whenToUse: {
      id: 'when-to-use',
      title: 'Cuándo usar el negative prompting',
      content: [
        '**Debes usar el negative prompting siempre que tengas ejemplos claros de lo que nunca quieres volver a ver.** Es especialmente útil en workflows repetibles donde siguen apareciendo los mismos errores.',
        'Casos de uso típicos:',
      ],
      items: [
        'Comunicación con clientes donde el tono, las afirmaciones y las promesas deben mantenerse dentro de directrices estrictas.',
        'Contextos regulados (finanzas, salud, legal) donde ciertos tipos de consejos o formulaciones deben evitarse.',
        'Documentación interna o informes que no deben incluir detalles confidenciales, datos personales o especulaciones.',
        'Contenido de cara al público donde quieres evitar temas sensibles, opiniones políticas o lenguaje controvertido.',
      ],
    },
    productionNote: {
      content: [
        'Para experimentos rápidos y de bajo riesgo, puedes mantener el negative prompting ligero. A medida que los prompts maduran hacia workflows de producción, tu lista de reglas de "no hacer" suele crecer.',
      ],
    },
    inPromptQuorum: {
      title: 'Negative prompting en PromptQuorum',
      content: [
        '**PromptQuorum es una herramienta de despacho de IA multi-modelo donde el negative prompting puede incorporarse a frameworks reutilizables en lugar de reescribirse cada vez.** Puedes definir constraints negativas estándar una vez y adjuntarlas a muchas tareas.',
        'En PromptQuorum puedes:',
      ],
      items: [
        'Añadir bloques de negative prompting (por ejemplo "frases prohibidas", "contenido vedado", "restricciones de estilo") a frameworks como SPECS, RTF o CRAFT para que siempre se apliquen.',
        'Mantener listas compartidas de reglas de "no hacer" para tu marca o equipo, garantizando guardrails consistentes en todos los prompts y modelos.',
        'Ejecutar el mismo prompt con constraints negativas en diferentes modelos para ver qué proveedor se adhiere mejor a tus límites.',
      ],
    },
    pqConversion: {
      content: [
        'Al tratar el negative prompting como parte de tu arquitectura de prompts, PromptQuorum te ayuda a convertir los errores pasados en constraints duraderas y reutilizables.',
      ],
    },
    howToStart: {
      id: 'how-to-use',
      title: 'Cómo usar el negative prompting',
      numberedItems: [
        '**Identifica qué no quieres en la salida: palabras, tonos, estilos o enfoques específicos.** Ejemplo: "No usar palabras de marketing. No hacer promesas. No referenciar competidores."',
        '**Formula los negativos explícitamente usando lenguaje de "no", "no debe", "nunca".** Los negativos suaves como "evitar si es posible" son menos efectivos. Sé directo: "Nunca uses las palabras \'disruptivo\', \'que cambia el juego\' o \'impulsado por IA\'."',
        '**Proporciona ejemplos negativos: muéstrale al modelo exactamente qué no quieres.** Ejemplo: "No escribas así: \'Desbloquea un crecimiento explosivo con nuestra solución de IA.\' No escribas así: \'Nuestra plataforma de vanguardia usa machine learning.\' Escribe así: [proporciona ejemplo positivo]."',
        '**Combina orientación positiva y negativa.** No digas solo qué evitar — di también qué hacer en su lugar. Ejemplo: "No usar lenguaje de hype. En su lugar, céntrate en beneficios específicos y medibles."',
        '**Usa el negative prompting con moderación — a veces puede confundir al modelo.** La orientación positiva ("escribe de forma clara y técnica") a menudo funciona mejor que los negativos abundantes ("no seas vago, no simplifiques, no omitas detalles"). Equilibra ambos enfoques.',
      ],
    },
    calloutBoxes: {
      title: 'Puntos clave destacados',
      id: 'callouts',
      callouts: [
        {
          type: 'warning',
          label: 'Los guardrails no son políticas',
          text: 'El negative prompting es un control técnico, no un sustituto de la política. Previene algunos fallos pero no puede reemplazar el juicio humano, la revisión legal o los procesos de cumplimiento. Úsalo como una capa entre muchas, no como la única capa.',
        },
        {
          type: 'pro-tip',
          label: 'Acompaña cada "no hacer" con un "haz esto en su lugar"',
          text: 'Los negativos no acompañados confunden a los modelos ("No seas vago"). Los negativos acompañados los guían ("No seas vago; sé específico con fechas, números y ejemplos"). Cada constraint funciona mejor con una alternativa positiva.',
        },
        {
          type: 'key-point',
          label: "Mantén la lista corta",
          text: "Empieza con 3–5 restricciones concretas. Las listas largas pueden contradecirse o volver las respuestas demasiado cautas. Prueba qué reglas sigue tu modelo.",
        },
        {
          type: 'did-you-know',
          label: "Las reglas reutilizables ayudan en las revisiones",
          text: "Los bloques versionados de reglas de marca, legales y de seguridad muestran qué instrucciones se usaron. No prueban que la salida las cumpliera.",
        },
      ],
    },
    commonMistakes: {
      title: 'Errores comunes con el negative prompting',
      id: 'common-mistakes',
      mistakes: [
        {
          mistake: 'Escribir demasiadas constraints negativas',
          problem: "Una lista larga de prohibiciones es más difícil de seguir, y las reglas pueden chocar entre sí o con la tarea.",
          fix: 'Limita a 3-5 constraints enfocadas por prompt. Agrupa reglas relacionadas: "Nunca uses palabras de hype (disruptivo, revolucionario, que cambia el juego)" cuenta como una constraint.',
        },
        {
          mistake: 'Combinar negativos sin alternativas positivas',
          problem: 'Decir "no seas vago" sin decir "en su lugar, sé específico con fechas y números" deja al modelo adivinando.',
          fix: 'Siempre acompaña: "No uses lenguaje vago. En su lugar, incluye fechas, números o resultados medibles específicos."',
        },
        {
          mistake: 'Usar lenguaje negativo suave',
          problem: "«Intenta evitar» o «si es posible» puede leerse como opcional.",
          fix: "Di la regla con claridad («no», «nunca») y añade el motivo. No hacen falta gritos ni amenazas.",
        },
        {
          mistake: 'Establecer constraints inalcanzables',
          problem: '"Nunca menciones al competidor" cuando es necesaria una comparación crea expectativas imposibles.',
          fix: 'Haz que las constraints sean específicas y realistas. Ejemplo: "No nombres competidores; en su lugar, haz referencia a las capacidades."',
        },
        {
          mistake: 'No probar las constraints entre modelos',
          problem: 'GPT, Claude y Gemini tienen diferentes sensibilidades de cumplimiento. Una constraint que funciona perfectamente en uno puede ignorarse o sobre-aplicarse en otro.',
          fix: 'Prueba tus prompts negativos en todos los modelos objetivo. Documenta las diferencias de cumplimiento. Ajusta las constraints para cada modelo si es necesario.',
        },
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Preguntas frecuentes',
      faqs: [
        { q: '¿Qué es el negative prompting?', a: 'El negative prompting significa añadir reglas explícitas de "no hacer" a un prompt junto con instrucciones positivas. Estas reglas restringen el contenido (sin consejos médicos), el estilo (sin palabras de hype), la estructura (sin introducción) o el comportamiento (nunca fabricar datos). Cada regla actúa como un guardrail que previene modos de fallo conocidos.' },
        { q: '¿Qué es una constraint negativa (negative prompt) en la IA?', a: 'Una constraint negativa —también llamada negative prompt— es una regla explícita de "no hacer" añadida a un prompt de IA que limita el contenido, el estilo, la estructura o el comportamiento. Funciona junto con las instrucciones positivas para mantener la salida del modelo dentro de límites definidos, por ejemplo indicándole al modelo que no use ciertas palabras, no mencione competidores o no invente estadísticas.' },
        { q: '¿Funciona el negative prompting con todos los modelos de IA?', a: "Sí, puedes usar reglas «no» con modelos GPT, Claude y Gemini, pero ninguno las cumple siempre. Anthropic aconseja decir qué hacer en lugar de qué no hacer. Pruébalas en tu versión del modelo." },
        { q: '¿Cuántas constraints negativas debo usar?', a: 'Limita a 3-5 por prompt. Más de 5-6 puede confundir a los modelos, provocar constraints ignoradas o una salida excesivamente cautelosa. Agrupa reglas relacionadas: "Nunca uses palabras de hype (disruptivo, revolucionario, que cambia el juego)" cuenta como una constraint.' },
        { q: '¿El negative prompting es lo mismo que el filtrado de contenido?', a: "No. El filtrado de contenido revisa y bloquea la salida después de generarla. El negative prompting indica de antemano qué evitar; puede reducir salidas no deseadas, pero no las bloquea. Se pueden combinar." },
        { q: '¿Puedo usar el negative prompting para el cumplimiento (RGPD, HIPAA)?', a: "Una regla «no» puede reducir el contenido no deseado, pero no lo garantiza ni hace que un sistema cumpla el RGPD u otra ley. Usa revisión de salidas, control de accesos, contratos y revisión legal. Esto no es asesoramiento legal." },
        { q: '¿Qué ocurre si combino negative prompting con ejemplos few-shot?', a: "Se complementan: los ejemplos muestran el objetivo y unas pocas reglas «no» excluyen errores conocidos. Comprueba que los ejemplos no incumplan las reglas." },
        { q: "¿Puedo usar negative prompting en tareas creativas?", a: "Sí. Sirve para excluir clichés, una estructura narrativa o un tipo de metáfora. Mantén la lista corta para que el modelo pueda variar." },
        { q: "¿El negative prompting ayuda a evitar alucinaciones?", a: "Ayuda en casos concretos, por ejemplo «si no estás seguro, dilo en vez de adivinar». No elimina el riesgo. Verifica los datos importantes." },
        { q: "¿Cambia el negative prompting entre texto e imagen?", a: "Sí. Algunas herramientas de imagen reciben las exclusiones aparte: las interfaces de Stable Diffusion tienen un campo negativo y Midjourney tiene --no. Otras, como FLUX.2, no. En un modelo de texto, la regla es parte del prompt." },
        { q: "¿Cómo compruebo que mis restricciones funcionan?", a: "Ejecuta el mismo prompt varias veces y busca lo excluido. Repite en cada modelo. Si una regla falla, reescríbela como el resultado que quieres." },
        { q: "¿Qué problemas son habituales en equipos grandes?", a: "Reglas contradictorias, prohibiciones antiguas que nadie quita y copias distintas por equipo. Mantén una lista versionada y anota el motivo de cada regla." },
        { q: "¿Verdadero o falso: decir a la IA qué no hacer es lo más eficaz para afinar la salida?", a: "Falso como norma general. Di primero lo que quieres. Añade una regla «no» para un error conocido, con la alternativa." },
      ],
    },
    relatedReading: {
      title: 'Lecturas relacionadas',
      id: 'related-reading',
      items: [
        { title: 'Prompt injection y seguridad', url: '/es/prompt-engineering/prompt-injection-and-security' },
        { title: 'Constrained prompting', url: '/es/prompt-engineering/constrained-prompting' },
        { title: 'Cómo probar prompts entre modelos', url: '/es/prompt-engineering/how-to-test-prompts-across-models' },
        { title: 'Método de prompt de un solo paso', url: '/es/prompt-engineering/the-single-step-prompt-method' },
      ],
    },
    sources: {
      title: 'Fuentes',
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — estudio general de técnicas de prompting", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — estudio sobre evitar un tema", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — guía del proveedor: decir qué hacer", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — guía de prompting del proveedor", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — prompts negativos en Imagen (heredado)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — cómo funciona el campo negativo", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX no admite prompts negativos", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — el parámetro --no"],
    },
  },
},
    ar: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-ar.webp',
  title: 'البرومبت السلبي: قل للذكاء الاصطناعي ما لا يجب فعله',
  intro: 'البرومبت السلبي هو أسلوب تخبر فيه النموذج بما يجب تجنبه — من محتوى وأسلوب وبنية وسلوكيات — حتى تظل المخرجات ضمن حدود واضحة. يعمل كـ"طبقة حماية" فوق تعليماتك المعتادة.',
  seoTitle: 'البرومبت السلبي ⁨2026⁩: حدّد ما يتجنبه النموذج',
  metaDescription: 'البرومبت السلبي يحدّد للنموذج ما يجب تجنبه: المحتوى والأسلوب والبنية والسلوكيات. يمنع ⁨4⁩ فئات من المخرجات غير المرغوبة. دليل شامل مع أمثلة.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '١٣ دقيقة للقراءة',
  next_refresh_due: '2027-06-13',
  educationalLevel: 'متوسط',
  audience: 'المطورون وفرق المحتوى ومهندسو البرومبتات المؤسسيون الذين يبنون ضمانات الذكاء الاصطناعي',
  primaryTerm: 'البرومبت السلبي',
  aboutTopics: ['البرومبت السلبي', 'هندسة البرومبت', 'ضمانات الذكاء الاصطناعي'],
  leadAnswerBlock: '**البرومبت السلبي يعني إضافة قواعد "لا تفعل" صريحة إلى برومبت: يقيّد المحتوى والأسلوب والبنية والسلوك. كل فشل للذكاء الاصطناعي رأيته يمكن تحويله إلى ضمان دائم. اجمع 3–5 قيود سلبية واضحة مع التعليمات الإيجابية للحصول على مواصفات برومبت أكثر دقة.**',
  quickFacts: ["يشمل البرومبت السلبي 4 أبعاد: المحتوى والأسلوب والبنية والسلوك", "تكون قاعدة «لا تفعل» أفضل عندما تذكر ما يجب فعله بدلاً منها", "ابدأ بـ3–5 قواعد محددة؛ هذه قاعدة عملية وليست حداً مقاساً", "اكتب القواعد ببساطة؛ لا حاجة إلى التهديد أو المبالغة", "لبعض أدوات الصور حقل سلبي مستقل؛ أما النموذج النصي فلا يتلقى إلا الكلمات", "يمكن لأطر PromptQuorum حفظ كتل «لا تفعل» قابلة لإعادة الاستخدام", "قاعدة «لا تفعل» ليست ضابط امتثال أو أمان؛ افحص المخرجات"],
  toc: [{"label": "النقاط الرئيسية", "anchor": "key-takeaways"}, {"label": "ما هو البرومبت السلبي", "anchor": "what-is-negative-prompting"}, {"label": "لماذا يهم البرومبت السلبي", "anchor": "why-it-matters"}, {"label": "ما الذي يمكنك تقييده بالبرومبتات السلبية", "anchor": "what-you-can-constrain"}, {"label": "التعليمات الإيجابية مقابل السلبية", "anchor": "negative-vs-positive"}, {"label": "عندما يتجاهل النموذج قاعدة «لا تفعل»", "anchor": "model-compliance"}, {"label": "البرومبت السلبي في مولدات الصور", "anchor": "image-generators"}, {"label": "مثال: بدون وبوجود البرومبت السلبي", "anchor": "example"}, {"label": "متى تستخدم البرومبت السلبي", "anchor": "when-to-use"}, {"label": "كيفية استخدام البرومبت السلبي", "anchor": "how-to-use"}, {"label": "الأخطاء الشائعة في البرومبت السلبي", "anchor": "common-mistakes"}, {"label": "الأسئلة الشائعة", "anchor": "faq"}, {"label": "المصادر", "anchor": "sources"}],
  sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "النقاط الرئيسية", "items": ["البرومبت السلبي يخبر النموذج بما يتركه", "قل أولاً ما تريد ثم أضف قواعد قليلة ومحددة", "واجهات Stable Diffusion وMidjourney تقبل الاستثناءات منفصلة، وFLUX.2 لا يقبلها", "إذا تجاهل النموذج قاعدة فأعد صياغتها كسلوك مطلوب", "اختبر كل قاعدة على النموذج الذي تستخدمه", "القواعد تقلل المخاطر لكنها لا تضمن شيئاً"]},
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: 'ما هو البرومبت السلبي',
      snippets: [
        { type: 'in-one-sentence', text: "يحدد البرومبت السلبي ما يجب ألا تحتويه المخرجات؛ لبعض أدوات الصور حقل مخصص لذلك، بينما قد ينجذب النموذج اللغوي إلى ما سميته تحديداً." },
        { type: 'in-plain-terms', text: 'أن تقول للنموذج «لا تذكر الأسعار» أشبه بأن تطلب من أحدهم ألا يفكر في فيل وردي. أدوات الصور لديها حقل فعلي للاستثناءات، أما نماذج النصوص فلا ترى سوى الكلمات. قل ما تريده بدلاً من ذلك.' },
      ],
      content: [
        '**البرومبت السلبي يعني إضافة قواعد "لا تفعل" صريحة إلى برومبتاتك جنبًا إلى جنب مع ما تريد من النموذج فعله.** بدلًا من وصف المخرجات المستهدفة فقط، تُحدّد أيضًا المواضيع والنبرات والتنسيقات أو الأخطاء غير المرغوبة.',
        'يمكن أن تغطي هذه التعليمات السلبية العبارات المحظورة وفئات المحتوى غير المسموح بها والآراء الخارجة عن النطاق أو ببساطة الأساليب التي لا تريدها (مثل "بدون نكات"، "بدون رموز تعبيرية"، أو "تجنب الكليشيهات"). كلما كانت قواعد "لا تفعل" أوضح، كان من الأسهل على النموذج البقاء ملتزمًا.',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'لماذا يهم البرومبت السلبي',
      content: [
        '**البرومبت السلبي مهم لأن مخرجات العالم الحقيقي لا تقيّدها الأهداف فحسب، بل الحدود أيضًا — حدود العلامة التجارية والقانون والسلامة والجودة.** النتيجة الجيدة غالبًا ما تكون "صحيحة وضمن الحدود"، لا مجرد "مفيدة".',
        'التعليمات السلبية تساعدك على:',
      ],
      items: [
        'منع أوضاع الفشل المحددة التي رأيتها بالفعل، مثل المبالغة والتخمين والإخلاء من المسؤولية غير المرغوب فيه.',
        'تطبيق قواعد العلامة التجارية والنبرة مباشرةً في البرومبت، مثل تجنب المصطلحات المحظورة.',
        'تقليل التحرير اليدوي، إذ يمكن توقع كثير من التصحيحات الشائعة مسبقًا بتوجيه واضح "لا تفعل".',
      ],
    },
    useNote: {
      content: [
        'عند الاستخدام الصحيح، يحوّل البرومبت السلبي الأخطاء السابقة إلى ضمانات قابلة لإعادة الاستخدام.',
      ],
    },
    whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: 'ما الذي يمكنك تقييده بالبرومبتات السلبية',
      content: [
        '**يمكنك تطبيق البرومبت السلبي على المحتوى والأسلوب والبنية والسلوك.** الهدف أن تكون محددًا بما يكفي حتى يعرف النموذج بالضبط ما يجب تجنبه.',
        'القيود السلبية الشائعة:',
      ],
      items: [
        'المحتوى: "لا تضمّن نصائح طبية"، "لا تذكر المنافسين"، "لا تقدّم استنتاجات قانونية".',
        'الأسلوب: "لا تستخدم مصطلحات مبالغًا فيها مثل \'ثوري\' أو \'يغيّر قواعد اللعبة\'"، "بدون رموز تعبيرية"، "تجنب السخرية".',
        'البنية: "لا تضف قسم مقدمة"، "لا تستخدم قوائم مرقمة"، "لا تضمّن خاتمة".',
        'السلوك: "لا تختلق إحصائيات"، "إذا لم تكن متأكدًا، قل إنك غير متأكد بدلًا من التخمين".',
      ],
    },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "التعليمات الإيجابية مقابل السلبية", "content": ["**التعليمات الإيجابية تحدد الاتجاه والسلبية تضع حدوداً محددة.** مع المحظورات وحدها لا يملك النموذج هدفاً."], "tableFormat": true, "columns": ["النهج", "مثال", "المتوقع", "يناسب"], "rows": [{"النهج": "إيجابي فقط", "مثال": "«اكتب بوضوح وتحديد ونبرة مهنية»", "المتوقع": "اتجاه، وقد تعود أخطاء معروفة", "يناسب": "مهام جديدة بلا أخطاء معروفة"}, {"النهج": "سلبي فقط", "مثال": "«لا غموض ولا مصطلحات ولا خروج عن الموضوع»", "المتوقع": "لا هدف للكتابة", "يناسب": "نادراً ما يفيد"}, {"النهج": "إيجابي مع قليل من السلبي", "مثال": "«اكتب X بنبرة Y دون Z»", "المتوقع": "اتجاه وحدود واضحة", "يناسب": "سير العمل المتكرر"}, {"النهج": "قائمة حظر طويلة", "مثال": "قواعد كثيرة واتجاه قليل", "المتوقع": "تعارض وحذر مفرط", "يناسب": "أعد الصياغة بصيغة إيجابية"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "عندما يتجاهل النموذج قاعدة «لا تفعل»", "content": ["**أعد صياغة القاعدة المتجاهلة كنتيجة مطلوبة ثم اختبر مجدداً.** يساعد الجدول على معرفة السبب."], "tableFormat": true, "columns": ["العرَض", "السبب المحتمل", "ما يمكن تجربته"], "rows": [{"العرَض": "الكلمة المحظورة ما زالت تظهر", "السبب المحتمل": "ذكرها يبقيها في السياق", "ما يمكن تجربته": "صف الصياغة المطلوبة"}, {"العرَض": "تجاهل حظر التنسيق", "السبب المحتمل": "ذُكر الحظر فقط", "ما يمكن تجربته": "سمّ التنسيق: «اكتب في فقرات»"}, {"العرَض": "القاعدة تضعف في محادثة طويلة", "السبب المحتمل": "بعيدة أو بين قواعد كثيرة", "ما يمكن تجربته": "ضعها في برومبت النظام وقصّر القائمة"}, {"العرَض": "الصورة تُظهر العنصر المستبعد", "السبب المحتمل": "العنصر مذكور في البرومبت الأساسي", "ما يمكن تجربته": "استخدم الحقل السلبي أو صف المشهد دونه"}, {"العرَض": "ردود حذرة أكثر من اللازم", "السبب المحتمل": "حظر واسع أو كثير", "ما يمكن تجربته": "ضيّق كل قاعدة واذكر السبب"}]},
    imageTools: {"id": "image-generators", "title": "البرومبت السلبي في مولدات الصور", "content": ["**إمكانية استخدام برومبت سلبي تعتمد على أداة الصور.** راجع وثائق أداتك وإصدار النموذج.", "كلمات بداية شائعة: blurry, low resolution, watermark, signature, text, extra fingers, cropped. أضف العيوب التي تراها فعلاً فقط؛ لم يختبر PromptQuorum هذه القائمة."], "tableFormat": true, "columns": ["الأداة", "المدخل السلبي", "مثال"], "rows": [{"الأداة": "واجهات Stable Diffusion", "المدخل السلبي": "حقل مستقل للبرومبت السلبي", "مثال": "blurry, watermark, extra fingers"}, {"الأداة": "Midjourney", "المدخل السلبي": "المعامل `--no`", "مثال": "a harbor at dawn --no boats, text"}, {"الأداة": "Imagen على Vertex AI", "المدخل السلبي": "حقل قديم في بعض النماذج الأقدم", "مثال": "negativePrompt: \"pepperoni\""}, {"الأداة": "FLUX.2", "المدخل السلبي": "غير مدعوم", "مثال": "«sharp focus» بدل «not blurry»"}, {"الأداة": "أدوات المحادثة التي ترسم", "المدخل السلبي": "لغة عادية داخل البرومبت", "مثال": "مكتب بسطح نظيف وفارغ"}]},
    combiningNote: {
      content: [
        'الجمع بين التعليمات الإيجابية والسلبية يمنحك مواصفات برومبت أكثر دقة بكثير.',
      ],
    },
    example: {
      id: 'example',
      title: 'مثال: بدون وبوجود البرومبت السلبي',
      content: [
        '**يتضح تأثير البرومبت السلبي حين تقارن برومبتًا عامًا بآخر يتضمن قواعد "لا تفعل" صريحة.** إليك مثالًا على وصف المنتج.',
        '**[برومبت ضعيف]**',
        '"اكتب وصفًا للمنتج لوحة التحليلات الجديدة لدينا."',
        '**[برومبت محسّن]**',
        '"أنت متخصص تسويق B2B. المهمة: اكتب وصفًا للمنتج لوحة التحليلات الجديدة لدينا موجهًا لمديري العمليات. القيود (البرومبت السلبي): لا تستخدم مصطلحات مبالغًا فيها مثل \'ثوري\' أو \'تخريبي\' أو \'يغيّر قواعد اللعبة\'. لا تذكر المنافسين أو تقارننا بأدوات أخرى. لا تعِد بمزايا مستقبلية؛ صِف فقط ما هو موجود الآن. لا تتجاوز 180 كلمة. تنسيق المخرجات: فقرة قصيرة واحدة للملخص، تليها 3 نقاط للمزايا الرئيسية."',
        'النسخة "المحسّنة" تُرسّخ المخاطر المعروفة (المبالغة والتخمين والمقارنات) مباشرةً في التعليمات، مما يقلل الحاجة إلى التنظيف اليدوي.',
      ],
    },
    whenToUse: {
      id: 'when-to-use',
      title: 'متى تستخدم البرومبت السلبي',
      content: [
        '**يجب استخدام البرومبت السلبي كلما كانت لديك أمثلة واضحة على ما لا تريد رؤيته مطلقًا.** وهو مفيد بشكل خاص في سير العمل المتكررة حيث تظهر الأخطاء ذاتها باستمرار.',
        'حالات الاستخدام النمطية:',
      ],
      items: [
        'التواصل مع العملاء حيث يجب أن تبقى النبرة والادعاءات والوعود ضمن مبادئ توجيهية صارمة.',
        'السياقات المنظّمة (المالية والصحية والقانونية) حيث يجب تجنب أنواع معينة من المشورة أو الصياغة.',
        'الوثائق الداخلية أو التقارير التي يجب ألا تتضمن تفاصيل سرية أو بيانات شخصية أو تخمينات.',
        'المحتوى الموجّه للجمهور العام حيث تريد تجنب المواضيع الحساسة أو الآراء السياسية أو اللغة المثيرة للجدل.',
      ],
    },
    productionNote: {
      content: [
        'للتجارب السريعة ومنخفضة المخاطر، يمكنك إبقاء البرومبت السلبي خفيفًا. مع نضج البرومبتات نحو سير عمل الإنتاج، تنمو قائمة قواعد "لا تفعل" عادةً.',
      ],
    },
    inPromptQuorum: {
      title: 'البرومبت السلبي في PromptQuorum',
      content: [
        '**PromptQuorum هو أداة إرسال ذكاء اصطناعي متعددة النماذج حيث يمكن دمج البرومبت السلبي في أطر قابلة لإعادة الاستخدام بدلًا من إعادة كتابته في كل مرة.** يمكنك تحديد القيود السلبية القياسية مرة واحدة وإرفاقها بمهام عديدة.',
        'في PromptQuorum يمكنك:',
      ],
      items: [
        'إضافة كتل برومبت سلبي (مثل "العبارات المحظورة"، "المحتوى الممنوع"، "قيود الأسلوب") إلى أطر مثل SPECS وRTF وCRAFT لتطبيقها دائمًا.',
        'الاحتفاظ بقوائم مشتركة من قواعد "لا تفعل" لعلامتك التجارية أو فريقك، مما يضمن ضمانات متسقة عبر جميع البرومبتات والنماذج.',
        'تشغيل البرومبت ذاته مع القيود السلبية عبر نماذج مختلفة لترى أي مزوّد يلتزم بحدودك بشكل أفضل.',
      ],
    },
    pqConversion: {
      content: [
        'بمعاملة البرومبت السلبي كجزء من بنية برومبتاتك، يساعدك PromptQuorum على تحويل الأخطاء السابقة إلى قيود دائمة وقابلة لإعادة الاستخدام.',
      ],
    },
    howToStart: {
      id: 'how-to-use',
      title: 'كيفية استخدام البرومبت السلبي',
      numberedItems: [
        '**حدّد ما لا تريده في المخرجات: كلمات أو نبرات أو أساليب أو مقاربات محددة.** مثال: "لا تستخدم مصطلحات تسويقية. لا تقطع وعودًا. لا تشر إلى المنافسين."',
        '**صِغ النفي بصراحة باستخدام لغة "لا"، "لا يجب"، "أبدًا".** النفي اللطيف مثل "تجنب إذا أمكن" أقل فعالية. كن مباشرًا: "لا تستخدم أبدًا كلمات \'تخريبي\' أو \'يغيّر قواعد اللعبة\' أو \'مدفوع بالذكاء الاصطناعي\'."',
        '**قدّم أمثلة سلبية: أرِ النموذج بالضبط ما لا تريده.** مثال: "لا تكتب هكذا: \'افتح نموًا انفجاريًا مع حلنا الذكي.\' لا تكتب هكذا: \'منصتنا الرائدة تستخدم التعلم الآلي.\' اكتب هكذا: [قدّم مثالًا إيجابيًا]."',
        '**اجمع التوجيه الإيجابي والسلبي.** لا تقل فقط ما يجب تجنبه — قل أيضًا ماذا تفعل بدلًا من ذلك. مثال: "لا تستخدم لغة مبالغًا فيها. بدلًا من ذلك، ركّز على فوائد محددة وقابلة للقياس."',
        '**استخدم البرومبت السلبي بمعتدلية — أحيانًا قد يُربك النموذج.** التوجيه الإيجابي ("اكتب بوضوح وبشكل تقني") يعمل أحيانًا بشكل أفضل من النفي المفرط. وازن بين الأسلوبين.',
      ],
    },
    calloutBoxes: {
      title: 'النقاط الرئيسية المميزة',
      id: 'callouts',
      callouts: [
        {
          type: 'warning',
          label: 'الضمانات ليست سياسات',
          text: 'البرومبت السلبي هو ضبط تقني، لا بديل عن السياسة. يمنع بعض الأعطال لكنه لا يمكن أن يحل محل الحكم البشري أو المراجعة القانونية أو إجراءات الامتثال. استخدمه كطبقة من بين طبقات عديدة، لا كطبقة وحيدة.',
        },
        {
          type: 'pro-tip',
          label: 'أرفق كل "لا تفعل" بـ"افعل هذا بدلًا من ذلك"',
          text: 'النفي غير المصحوب بتوجيه يُربك النماذج ("لا تكن مبهمًا"). النفي المصحوب بتوجيه يرشدها ("لا تكن مبهمًا؛ كن محددًا بالتواريخ والأرقام والأمثلة"). كل قيد يعمل بشكل أفضل مع بديل إيجابي.',
        },
        {
          type: 'key-point',
          label: "اجعل القائمة قصيرة",
          text: "ابدأ بـ3–5 قيود محددة. القوائم الطويلة قد تتعارض أو تجعل الردود حذرة أكثر من اللازم. اختبر القواعد التي يتبعها نموذجك.",
        },
        {
          type: 'did-you-know',
          label: "القواعد القابلة لإعادة الاستخدام تسهّل المراجعة",
          text: "كتل القواعد ذات الإصدارات تبين التعليمات المستخدمة، لكنها لا تثبت أن المخرجات التزمت بها.",
        },
      ],
    },
    commonMistakes: {
      title: 'الأخطاء الشائعة في البرومبت السلبي',
      id: 'common-mistakes',
      mistakes: [
        {
          mistake: 'كتابة قيود سلبية كثيرة جدًا',
          problem: "قائمة الحظر الطويلة أصعب في الاتباع، وقد تتعارض القواعد مع بعضها أو مع المهمة.",
          fix: 'حدّ بـ3-5 قيود مركّزة لكل برومبت. جمّع القواعد ذات الصلة: "لا تستخدم مصطلحات مبالغًا فيها (تخريبي، ثوري، يغيّر قواعد اللعبة)" تُعدّ قيدًا واحدًا.',
        },
        {
          mistake: 'الجمع بين النفي دون بدائل إيجابية',
          problem: 'قول "لا تكن مبهمًا" دون قول "بدلًا من ذلك، كن محددًا بالتواريخ والأرقام" يترك النموذج يخمّن.',
          fix: 'أرفق دائمًا: "لا تستخدم لغة مبهمة. بدلًا من ذلك، ضمّن تواريخ أو أرقامًا أو نتائج قابلة للقياس."',
        },
        {
          mistake: 'استخدام لغة نفي لطيفة',
          problem: "عبارة «حاول تجنب» أو «إن أمكن» قد تُفهم على أنها اختيارية.",
          fix: "اذكر القاعدة بوضوح («لا»، «أبداً») مع سببها. لا حاجة إلى التهديد.",
        },
        {
          mistake: 'وضع قيود غير قابلة للتحقيق',
          problem: '"لا تذكر المنافس أبدًا" حين تكون المقارنة ضرورية يخلق توقعات مستحيلة.',
          fix: 'اجعل القيود محددة وواقعية. مثال: "لا تُسمِّ المنافسين؛ بدلًا من ذلك، أشر إلى القدرات."',
        },
        {
          mistake: 'عدم اختبار القيود عبر النماذج',
          problem: 'GPT وClaude وGemini لها حساسيات امتثال مختلفة. قيد يعمل بشكل مثالي في أحدها قد يُهمَل أو يُطبَّق بإفراط في آخر.',
          fix: 'اختبر برومبتاتك السلبية عبر جميع النماذج المستهدفة. وثّق فروق الامتثال. اضبط القيود لكل نموذج إذا لزم.',
        },
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'الأسئلة الشائعة',
      faqs: [
        { q: 'ما هو البرومبت السلبي؟', a: 'البرومبت السلبي يعني إضافة قواعد "لا تفعل" صريحة إلى برومبت جنبًا إلى جنب مع التعليمات الإيجابية. هذه القواعد تقيّد المحتوى (بدون نصائح طبية)، والأسلوب (بدون مصطلحات مبالغًا فيها)، والبنية (بدون مقدمة)، والسلوك (لا تختلق بيانات). كل قاعدة تعمل كضمان يمنع أوضاع الفشل المعروفة.' },
        { q: 'ما هو القيد السلبي (البرومبت السلبي) في الذكاء الاصطناعي؟', a: 'القيد السلبي — ويُسمى أيضًا البرومبت السلبي — هو قاعدة صريحة من نوع "لا تفعل" تُضاف إلى برومبت الذكاء الاصطناعي لتحدّ من المحتوى أو الأسلوب أو البنية أو السلوك. يعمل جنبًا إلى جنب مع التعليمات الإيجابية للحفاظ على مخرجات النموذج ضمن حدود محددة، مثل توجيه النموذج بعدم استخدام كلمات معينة، أو عدم ذكر المنافسين، أو عدم اختلاق إحصاءات.' },
        { q: 'هل يعمل البرومبت السلبي مع جميع نماذج الذكاء الاصطناعي؟', a: "نعم، يمكن استخدام قواعد «لا تفعل» مع نماذج GPT وClaude وGemini، لكن لا يلتزم أي منها بكل قاعدة دائماً. تنصح Anthropic بذكر ما يجب فعله بدل ما لا يجب. اختبرها على إصدارك." },
        { q: 'كم قيدًا سلبيًا يجب استخدامي؟', a: 'حدّ بـ3-5 لكل برومبت. أكثر من 5-6 قد يُربك النماذج ويؤدي إلى تجاهل القيود أو مخرجات حذرة بشكل مفرط. جمّع القواعد ذات الصلة: "لا تستخدم مصطلحات مبالغًا فيها (تخريبي، ثوري، يغيّر قواعد اللعبة)" تُعدّ قيدًا واحدًا.' },
        { q: 'هل البرومبت السلبي هو نفسه تصفية المحتوى؟', a: "لا. تصفية المحتوى تفحص المخرجات وتحجبها بعد توليدها. أما البرومبت السلبي فيخبر النموذج مسبقاً بما يتجنبه، وقد يقلل المخرجات غير المرغوبة لكنه لا يحجبها. ويمكن الجمع بينهما." },
        { q: 'هل يمكنني استخدام البرومبت السلبي للامتثال (GDPR، HIPAA)؟', a: "قد تقلل قاعدة «لا تفعل» المحتوى غير المرغوب لكنها لا تضمن ذلك ولا تجعل النظام ممتثلاً لنظام حماية البيانات الشخصية أو أي قانون. استخدم فحص المخرجات وضوابط الوصول والعقود والمراجعة القانونية. هذا ليس استشارة قانونية." },
        { q: 'ماذا يحدث إذا جمعت البرومبت السلبي مع أمثلة few-shot؟', a: "يكمل أحدهما الآخر: الأمثلة تبين الهدف، وقواعد حظر قليلة تستبعد الأخطاء المعروفة. تأكد من أن الأمثلة لا تخالف القواعد." },
        { q: "هل يمكن استخدام البرومبت السلبي في المهام الإبداعية؟", a: "نعم، لاستبعاد العبارات المبتذلة أو بنية سردية أو نوع من الاستعارات. اجعل القائمة قصيرة ليبقى مجال للتنوع." },
        { q: "هل يساعد البرومبت السلبي على منع الهلوسة؟", a: "يساعد في حالات محددة، مثل «إذا لم تكن متأكداً فقل ذلك ولا تخمّن». لا يزيل الخطر، فتحقق من المعلومات المهمة." },
        { q: "هل يختلف البرومبت السلبي بين النص والصور؟", a: "نعم. بعض أدوات الصور تستقبل الاستثناءات منفصلة: لواجهات Stable Diffusion حقل سلبي ولدى Midjourney المعامل --no، بينما لا يدعم FLUX.2 ذلك. في النماذج النصية تكون القاعدة جزءاً من البرومبت." },
        { q: "كيف أختبر أن القيود السلبية تعمل؟", a: "شغّل البرومبت نفسه عدة مرات وابحث عن المستبعد، وكرر ذلك على كل نموذج. إذا فشلت قاعدة فأعد صياغتها كنتيجة مطلوبة." },
        { q: "ما المشكلات الشائعة في الفرق الكبيرة؟", a: "قواعد متعارضة، ومحظورات قديمة لا يحذفها أحد، ونسخ مختلفة لكل فريق. احتفظ بقائمة ذات إصدارات وسجّل سبب كل قاعدة." },
        { q: "صح أم خطأ: إخبار الذكاء الاصطناعي بما لا يفعله هو أنجع طريقة لتحسين المخرجات؟", a: "خطأ كقاعدة عامة. قل أولاً ما تريد، ثم أضف قاعدة حظر لخطأ معروف مع ذكر البديل." },
      ],
    },
    relatedReading: {
      title: 'قراءات ذات صلة',
      id: 'related-reading',
      items: [
        { title: 'حقن البرومبت والأمان', url: '/ar/prompt-engineering/prompt-injection-and-security' },
        { title: 'البرومبت المقيّد', url: '/ar/prompt-engineering/constrained-prompting' },
        { title: 'كيفية اختبار البرومبتات عبر النماذج', url: '/ar/prompt-engineering/how-to-test-prompts-across-models' },
        { title: 'أسلوب برومبت الخطوة الواحدة', url: '/ar/prompt-engineering/the-single-step-prompt-method' },
      ],
    },
    sources: {
      title: 'المصادر',
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — مسح لأساليب كتابة البرومبت", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — دراسة حول تجنب موضوع معين", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — إرشاد المزود: اذكر ما يجب فعله", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — دليل المزود لكتابة البرومبت", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — البرومبت السلبي في Imagen (ميزة قديمة)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — طريقة عمل الحقل السلبي", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX لا يدعم البرومبت السلبي", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — المعامل --no"],
    },
  },
},
    pt: {
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-pt.webp',
  title: 'Negative Prompting: diga à IA o que ela NÃO deve fazer',
  intro: 'O negative prompting é uma técnica em que você diz ao modelo o que ele deve evitar — conteúdo, estilo, estrutura ou comportamentos — para que as saídas se mantenham dentro de limites claros. Ele atua como uma "camada de proteção" sobre suas instruções habituais.',
  seoTitle: 'Negative Prompting 2026: proteja suas saídas de IA',
  metaDescription: 'O negative prompting diz à IA o que evitar: conteúdo, estilo, estrutura e comportamentos. Previne saídas indesejadas. Guia completo com exemplos de prompts.',
  publishDate: '2026-03-26',
  readTime: '13 min de leitura',
  educationalLevel: 'Intermediate',
  audience: 'Desenvolvedores, equipes de conteúdo e engenheiros de prompts empresariais que constroem guardrails de IA',
  primaryTerm: 'Negative Prompting',
  aboutTopics: ['Negative Prompting', 'Prompt Engineering', 'Guardrails de IA'],
  leadAnswerBlock: '**O negative prompting significa adicionar regras explícitas de "não fazer" a um prompt: restringe o conteúdo, o estilo, a estrutura e o comportamento. Cada falha de IA que você já viu pode se tornar um guardrail permanente. Combine 3–5 restrições negativas claras com instruções positivas para a especificação de prompt mais precisa.**',
  quickFacts: ["O negative prompting abrange 4 dimensões: conteúdo, estilo, estrutura e comportamento", "Uma regra \"não faça\" funciona melhor quando diz o que fazer no lugar", "Comece com 3–5 regras específicas; é uma orientação prática, não um limite medido", "Escreva as regras com simplicidade; maiúsculas e ameaças são desnecessárias", "Algumas ferramentas de imagem têm um campo negativo separado; um modelo de texto recebe apenas as palavras", "Os frameworks do PromptQuorum podem guardar blocos \"não faça\" reutilizáveis", "Uma regra \"não faça\" não é controle de conformidade nem de segurança; confira a saída"],
  toc: [{"label": "Pontos principais", "anchor": "key-takeaways"}, {"label": "O que é o negative prompting", "anchor": "what-is-negative-prompting"}, {"label": "Por que o negative prompting importa", "anchor": "why-it-matters"}, {"label": "O que você pode restringir com prompts negativos", "anchor": "what-you-can-constrain"}, {"label": "Instruções positivas e negativas comparadas", "anchor": "negative-vs-positive"}, {"label": "Quando o modelo ignora uma regra \"não\"", "anchor": "model-compliance"}, {"label": "Prompts negativos em geradores de imagem", "anchor": "image-generators"}, {"label": "Exemplo: sem e com negative prompting", "anchor": "example"}, {"label": "Quando usar o negative prompting", "anchor": "when-to-use"}, {"label": "Como usar o negative prompting", "anchor": "how-to-use"}, {"label": "Erros comuns com o negative prompting", "anchor": "common-mistakes"}, {"label": "Perguntas frequentes", "anchor": "faq"}, {"label": "Fontes", "anchor": "sources"}],
  sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "Pontos principais", "items": ["Um prompt negativo diz ao modelo o que deixar de fora", "Diga primeiro o que você quer e acrescente poucas regras \"não\" específicas", "Interfaces do Stable Diffusion e o Midjourney aceitam exclusões à parte; o FLUX.2 não", "Se uma regra for ignorada, reescreva-a como o comportamento desejado", "Teste cada regra no modelo que você usa", "Regras reduzem o risco, mas não garantem nada"]},
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: 'O que é o negative prompting',
      snippets: [
        { type: 'in-one-sentence', text: "O negative prompting indica o que a saída não deve conter; algumas ferramentas de imagem têm um campo separado, enquanto um modelo de linguagem pode se prender justamente ao que você citou." },
        { type: 'in-plain-terms', text: 'Dizer a um modelo "não mencione preços" é como pedir para alguém não pensar em um elefante rosa. Ferramentas de imagem têm um campo de verdade para exclusões; modelos de texto só enxergam as palavras. Diga o que você quer, em vez disso.' },
      ],
      content: [
        '**O negative prompting significa adicionar regras explícitas de "não fazer" aos seus prompts junto com o que você quer que o modelo faça.** Em vez de descrever apenas a saída desejada, você também especifica tópicos, tons, formatos ou erros indesejados.',
        'Essas instruções negativas podem cobrir frases proibidas, categorias de conteúdo não permitidas, opiniões fora dos limites ou simplesmente estilos que você não quer (por exemplo "sem piadas", "sem emojis" ou "evite palavras de hype"). Quanto mais claras as regras de "não fazer", mais fácil será para o modelo se manter alinhado.',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Por que o negative prompting importa',
      content: [
        '**O negative prompting importa porque as saídas do mundo real são restringidas não apenas por objetivos, mas por limites — de marca, legais, de segurança e de qualidade.** Um bom resultado frequentemente é "correto e dentro dos limites", não apenas "útil".',
        'As instruções negativas ajudam você a:',
      ],
      items: [
        'Prevenir modos de falha específicos que você já viu, como exagero, especulação ou avisos de isenção de responsabilidade indesejados.',
        'Aplicar regras de marca e tom diretamente no prompt, como evitar jargão ou adjetivos proibidos.',
        'Reduzir a edição manual, já que muitas correções comuns podem ser antecipadas com uma orientação clara de "não fazer".',
      ],
    },
    useNote: {
      content: [
        'Bem utilizado, o negative prompting converte erros passados em guardrails reutilizáveis.',
      ],
    },
    whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: 'O que você pode restringir com prompts negativos',
      content: [
        '**Você pode aplicar o negative prompting ao conteúdo, ao estilo, à estrutura e ao comportamento.** O objetivo é ser específico o suficiente para que o modelo saiba exatamente o que evitar.',
        'Restrições negativas comuns:',
      ],
      items: [
        'Conteúdo: "Não incluir conselhos médicos", "não mencionar concorrentes", "não fornecer conclusões legais".',
        'Estilo: "Não usar palavras de hype como \'revolucionário\' ou \'que muda o jogo\'", "sem emojis", "evitar o sarcasmo".',
        'Estrutura: "Não adicionar uma seção de introdução", "não usar listas numeradas", "não incluir uma conclusão".',
        'Comportamento: "Não fabricar estatísticas", "se não tiver certeza, diga que não tem certeza em vez de adivinhar".',
      ],
    },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "Instruções positivas e negativas comparadas", "content": ["**Instruções positivas dão a direção e as negativas impõem limites específicos.** Só com proibições, o modelo fica sem objetivo."], "tableFormat": true, "columns": ["Abordagem", "Exemplo", "O que esperar", "Indicado para"], "rows": [{"Abordagem": "Só positivo", "Exemplo": "\"Escreva com clareza, detalhe e tom profissional\"", "O que esperar": "Direção, mas erros conhecidos podem voltar", "Indicado para": "Tarefas novas sem falhas conhecidas"}, {"Abordagem": "Só negativo", "Exemplo": "\"Não seja vago, sem jargão, não fuja do tema\"", "O que esperar": "Sem objetivo de escrita", "Indicado para": "Raramente vale a pena"}, {"Abordagem": "Positivo e poucos negativos", "Exemplo": "\"Escreva X no tom Y; sem Z\"", "O que esperar": "Direção e limites claros", "Indicado para": "Fluxos repetíveis"}, {"Abordagem": "Lista longa de proibições", "Exemplo": "Muitas regras \"não\", pouca direção", "O que esperar": "Contradições e respostas cautelosas demais", "Indicado para": "Reescrever de forma positiva"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "Quando o modelo ignora uma regra \"não\"", "content": ["**Reescreva a regra ignorada como o resultado desejado e teste de novo.** A tabela ajuda a achar a causa."], "tableFormat": true, "columns": ["Sintoma", "Causa provável", "O que tentar"], "rows": [{"Sintoma": "A palavra proibida continua aparecendo", "Causa provável": "Citá-la a mantém no contexto", "O que tentar": "Descrever a redação desejada"}, {"Sintoma": "A proibição de formato é ignorada", "Causa provável": "Só a proibição foi dita", "O que tentar": "Nomear o formato: \"escreva em parágrafos\""}, {"Sintoma": "A regra se perde em conversa longa", "Causa provável": "Está muito atrás ou entre muitas", "O que tentar": "Colocar no prompt de sistema e encurtar a lista"}, {"Sintoma": "A imagem mostra o objeto excluído", "Causa provável": "O objeto está citado no prompt principal", "O que tentar": "Usar o campo negativo ou descrever a cena sem ele"}, {"Sintoma": "Respostas cautelosas demais", "Causa provável": "Proibições amplas ou numerosas", "O que tentar": "Restringir cada regra e explicar o motivo"}]},
    imageTools: {"id": "image-generators", "title": "Prompts negativos em geradores de imagem", "content": ["**Poder usar um prompt negativo depende da ferramenta de imagem.** Consulte a documentação da sua ferramenta e versão do modelo.", "Termos iniciais comuns: blurry, low resolution, watermark, signature, text, extra fingers, cropped. Acrescente só os defeitos que você vê; o PromptQuorum não testou esta lista."], "tableFormat": true, "columns": ["Ferramenta", "Entrada negativa", "Exemplo"], "rows": [{"Ferramenta": "Interfaces do Stable Diffusion", "Entrada negativa": "Campo de prompt negativo separado", "Exemplo": "blurry, watermark, extra fingers"}, {"Ferramenta": "Midjourney", "Entrada negativa": "Parâmetro `--no`", "Exemplo": "a harbor at dawn --no boats, text"}, {"Ferramenta": "Imagen no Vertex AI", "Entrada negativa": "Campo legado em alguns modelos antigos", "Exemplo": "negativePrompt: \"pepperoni\""}, {"Ferramenta": "FLUX.2", "Entrada negativa": "Sem suporte", "Exemplo": "\"sharp focus\" em vez de \"not blurry\""}, {"Ferramenta": "Chats que criam imagens", "Entrada negativa": "Linguagem comum no prompt", "Exemplo": "uma mesa com a superfície limpa e vazia"}]},
    combiningNote: {
      content: [
        'Combinar instruções positivas e negativas dá a você uma especificação de prompt muito mais precisa.',
      ],
    },
    example: {
      id: 'example',
      title: 'Exemplo: sem e com negative prompting',
      content: [
        '**O efeito do negative prompting fica claro quando você compara um prompt genérico com um que codifica regras explícitas de "não fazer".** Aqui está um exemplo de descrição de produto.',
        '**[Prompt deficiente]**',
        '"Escreva uma descrição de produto para nosso novo painel de análise."',
        '**[Prompt melhorado]**',
        '"Você é um profissional de marketing B2B. Tarefa: Escreva uma descrição de produto para nosso novo painel de análise voltado a gestores de operações. Restrições (negative prompting): Não use palavras de hype como "revolucionário", "disruptivo" ou "que muda o jogo". Não mencione concorrentes nem nos compare com outras ferramentas. Não prometa funcionalidades futuras; descreva apenas o que existe hoje. Não exceda 180 palavras. Formato de saída: 1 parágrafo curto para o resumo, seguido de 3 pontos para os principais benefícios."',
        'A versão "melhorada" codifica as armadilhas conhecidas (hype, especulação, comparações) diretamente nas instruções, reduzindo a necessidade de limpeza manual.',
      ],
    },
    whenToUse: {
      id: 'when-to-use',
      title: 'Quando usar o negative prompting',
      content: [
        '**Você deve usar o negative prompting sempre que tiver exemplos claros do que nunca mais quer ver.** É especialmente útil em workflows repetíveis onde os mesmos erros continuam aparecendo.',
        'Casos de uso típicos:',
      ],
      items: [
        'Comunicação com clientes onde o tom, as afirmações e as promessas devem se manter dentro de diretrizes estritas.',
        'Contextos regulamentados (finanças, saúde, jurídico) onde certos tipos de conselhos ou formulações devem ser evitados.',
        'Documentação interna ou relatórios que não devem incluir detalhes confidenciais, dados pessoais ou especulações.',
        'Conteúdo público onde você quer evitar tópicos sensíveis, opiniões políticas ou linguagem controversa.',
      ],
    },
    productionNote: {
      content: [
        'Para experimentos rápidos e de baixo risco, você pode manter o negative prompting leve. À medida que os prompts amadurecem para workflows de produção, sua lista de regras de "não fazer" geralmente cresce.',
      ],
    },
    inPromptQuorum: {
      title: 'Negative prompting no PromptQuorum',
      content: [
        '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo onde o negative prompting pode ser incorporado a frameworks reutilizáveis em vez de ser reescrito a cada vez.** Você pode definir restrições negativas padrão uma vez e aplicá-las a muitas tarefas.',
        'No PromptQuorum você pode:',
      ],
      items: [
        'Adicionar blocos de negative prompting (por exemplo "frases proibidas", "conteúdo vedado", "restrições de estilo") a frameworks como SPECS, RTF ou CRAFT para que sempre sejam aplicados.',
        'Manter listas compartilhadas de regras de "não fazer" para sua marca ou equipe, garantindo guardrails consistentes em todos os prompts e modelos.',
        'Executar o mesmo prompt com restrições negativas em diferentes modelos para ver qual provedor adere melhor aos seus limites.',
      ],
    },
    pqConversion: {
      content: [
        'Ao tratar o negative prompting como parte de sua arquitetura de prompts, o PromptQuorum ajuda você a converter erros passados em restrições duradouras e reutilizáveis.',
      ],
    },
    howToStart: {
      id: 'how-to-use',
      title: 'Como usar o negative prompting',
      numberedItems: [
        '**Identifique o que você não quer na saída: palavras, tons, estilos ou abordagens específicos.** Exemplo: "Não usar palavras de marketing. Não fazer promessas. Não referenciar concorrentes."',
        '**Formule os negativos explicitamente usando linguagem de "não", "não deve", "nunca".** Os negativos suaves como "evitar se possível" são menos eficazes. Seja direto: "Nunca use as palavras \'disruptivo\', \'que muda o jogo\' ou \'impulsionado por IA\'."',
        '**Forneça exemplos negativos: mostre ao modelo exatamente o que você não quer.** Exemplo: "Não escreva assim: \'Desbloqueie um crescimento explosivo com nossa solução de IA.\' Não escreva assim: \'Nossa plataforma de ponta usa machine learning.\' Escreva assim: [forneça exemplo positivo]."',
        '**Combine orientação positiva e negativa.** Não diga apenas o que evitar — diga também o que fazer em vez disso. Exemplo: "Não use linguagem de hype. Em vez disso, foque em benefícios específicos e mensuráveis."',
        '**Use o negative prompting com moderação — às vezes pode confundir o modelo.** A orientação positiva ("escreva de forma clara e técnica") frequentemente funciona melhor do que os negativos abundantes ("não seja vago, não simplifique, não omita detalhes"). Equilibre ambas as abordagens.',
      ],
    },
    calloutBoxes: {
      title: 'Pontos-chave em destaque',
      id: 'callouts',
      callouts: [
        {
          type: 'warning',
          label: 'Os guardrails não são políticas',
          text: 'O negative prompting é um controle técnico, não um substituto para política. Ele previne algumas falhas, mas não pode substituir o julgamento humano, a revisão jurídica ou os processos de conformidade. Use-o como uma camada entre muitas, não como a única camada.',
        },
        {
          type: 'pro-tip',
          label: 'Acompanhe cada "não fazer" com um "faça isso em vez disso"',
          text: 'Os negativos sem acompanhamento confundem os modelos ("Não seja vago"). Os negativos acompanhados os orientam ("Não seja vago; seja específico com datas, números e exemplos"). Cada restrição funciona melhor com uma alternativa positiva.',
        },
        {
          type: 'key-point',
          label: "Mantenha a lista curta",
          text: "Comece com 3–5 restrições específicas. Listas longas podem se contradizer ou deixar as respostas cautelosas demais. Teste quais regras seu modelo segue.",
        },
        {
          type: 'did-you-know',
          label: "Regras reutilizáveis ajudam nas revisões",
          text: "Blocos versionados de regras de marca, jurídicas e de segurança mostram quais instruções foram usadas. Não provam que a saída as cumpriu.",
        },
      ],
    },
    commonMistakes: {
      title: 'Erros comuns com o negative prompting',
      id: 'common-mistakes',
      mistakes: [
        {
          mistake: 'Escrever muitas restrições negativas',
          problem: "Uma lista longa de proibições é mais difícil de seguir, e as regras podem conflitar entre si ou com a tarefa.",
          fix: 'Limite a 3-5 restrições focadas por prompt. Agrupe regras relacionadas: "Nunca use palavras de hype (disruptivo, revolucionário, que muda o jogo)" conta como uma restrição.',
        },
        {
          mistake: 'Combinar negativos sem alternativas positivas',
          problem: 'Dizer "não seja vago" sem dizer "em vez disso, seja específico com datas e números" deixa o modelo adivinhando.',
          fix: 'Sempre acompanhe: "Não use linguagem vaga. Em vez disso, inclua datas, números ou resultados mensuráveis específicos."',
        },
        {
          mistake: 'Usar linguagem negativa suave',
          problem: "\"Tente evitar\" ou \"se possível\" pode ser lido como opcional.",
          fix: "Diga a regra com clareza (\"não\", \"nunca\") e acrescente o motivo. Não é preciso gritar nem ameaçar.",
        },
        {
          mistake: 'Definir restrições inatingíveis',
          problem: '"Nunca mencione o concorrente" quando uma comparação é necessária cria expectativas impossíveis.',
          fix: 'Torne as restrições específicas e realistas. Exemplo: "Não nomeie concorrentes; em vez disso, faça referência às capacidades."',
        },
        {
          mistake: 'Não testar as restrições entre modelos',
          problem: 'GPT, Claude e Gemini têm diferentes sensibilidades de conformidade. Uma restrição que funciona perfeitamente em um pode ser ignorada ou super-aplicada em outro.',
          fix: 'Teste seus prompts negativos em todos os modelos-alvo. Documente as diferenças de conformidade. Ajuste as restrições para cada modelo se necessário.',
        },
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Perguntas frequentes',
      faqs: [
        { q: 'O que é o negative prompting?', a: 'O negative prompting significa adicionar regras explícitas de "não fazer" a um prompt junto com instruções positivas. Essas regras restringem o conteúdo (sem conselhos médicos), o estilo (sem palavras de hype), a estrutura (sem introdução) ou o comportamento (nunca fabricar dados). Cada regra atua como um guardrail que previne modos de falha conhecidos.' },
        { q: 'O que é uma restrição negativa (negative prompt) em IA?', a: 'Uma restrição negativa — também chamada de negative prompt — é uma regra explícita de "não fazer" adicionada a um prompt de IA que limita o conteúdo, o estilo, a estrutura ou o comportamento. Ela funciona junto com as instruções positivas para manter a saída do modelo dentro de limites definidos, por exemplo, dizendo ao modelo para não usar certas palavras, não mencionar concorrentes ou não inventar estatísticas.' },
        { q: 'O negative prompting funciona com todos os modelos de IA?', a: "Sim, você pode usar regras \"não\" com modelos GPT, Claude e Gemini, mas nenhum as cumpre sempre. A Anthropic recomenda dizer o que fazer em vez do que não fazer. Teste na sua versão do modelo." },
        { q: 'Quantas restrições negativas devo usar?', a: 'Limite a 3-5 por prompt. Mais de 5-6 pode confundir os modelos, provocar restrições ignoradas ou uma saída excessivamente cautelosa. Agrupe regras relacionadas: "Nunca use palavras de hype (disruptivo, revolucionário, que muda o jogo)" conta como uma restrição.' },
        { q: 'O negative prompting é o mesmo que filtragem de conteúdo?', a: "Não. A filtragem de conteúdo verifica e bloqueia a saída depois de gerada. O negative prompting diz antes o que evitar; pode reduzir saídas indesejadas, mas não as bloqueia. Os dois podem ser combinados." },
        { q: 'Posso usar o negative prompting para conformidade (LGPD, HIPAA)?', a: "Uma regra \"não\" pode reduzir conteúdo indesejado, mas não garante isso nem torna um sistema adequado à LGPD ou a outra lei. Use revisão das saídas, controle de acesso, contratos e análise jurídica. Isto não é aconselhamento jurídico." },
        { q: 'O que acontece se eu combinar negative prompting com exemplos few-shot?', a: "Eles se complementam: os exemplos mostram o alvo e poucas regras \"não\" excluem erros conhecidos. Confira se os exemplos não violam as regras." },
        { q: "Posso usar negative prompting em tarefas criativas?", a: "Sim. Serve para excluir clichês, uma estrutura narrativa ou um tipo de metáfora. Mantenha a lista curta para o modelo poder variar." },
        { q: "O negative prompting ajuda a evitar alucinações?", a: "Ajuda em casos específicos, por exemplo \"se não tiver certeza, diga em vez de adivinhar\". Não elimina o risco. Verifique os fatos importantes." },
        { q: "O negative prompting é diferente em texto e imagem?", a: "Sim. Algumas ferramentas de imagem recebem as exclusões à parte: interfaces do Stable Diffusion têm um campo negativo e o Midjourney tem --no. Outras, como o FLUX.2, não têm. Em um modelo de texto, a regra faz parte do prompt." },
        { q: "Como testo se minhas restrições funcionam?", a: "Rode o mesmo prompt várias vezes e procure o que foi excluído. Repita em cada modelo. Se uma regra falhar, reescreva-a como o resultado desejado." },
        { q: "Quais problemas são comuns em equipes grandes?", a: "Regras contraditórias, proibições antigas que ninguém remove e cópias diferentes por equipe. Mantenha uma lista versionada e registre o motivo de cada regra." },
        { q: "Verdadeiro ou falso: dizer à IA o que não fazer é o jeito mais eficaz de refinar a saída?", a: "Falso como regra geral. Diga primeiro o que você quer. Acrescente uma regra \"não\" para um erro conhecido, com a alternativa." },
      ],
    },
    relatedReading: {
      title: 'Leitura relacionada',
      id: 'related-reading',
      items: [
        { title: 'Prompt injection e segurança', url: '/pt/prompt-engineering/prompt-injection-and-security' },
        { title: 'Constrained prompting', url: '/pt/prompt-engineering/constrained-prompting' },
        { title: 'Como testar prompts entre modelos', url: '/pt/prompt-engineering/how-to-test-prompts-across-models' },
        { title: 'Método de prompt de etapa única', url: '/pt/prompt-engineering/the-single-step-prompt-method' },
      ],
    },
    sources: {
      title: 'Fontes',
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — levantamento de técnicas de prompting", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — estudo sobre evitar um tema", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — orientação do fornecedor: dizer o que fazer", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — guia de prompting do fornecedor", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — prompts negativos no Imagen (legado)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — como funciona o campo negativo", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX não tem prompts negativos", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — o parâmetro --no"],
    },
  },
},
    fr: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-fr.webp',
  title: 'Guidage Négatif : Dire à l\'IA Ce qu\'Elle NE Doit PAS Faire',
  intro: 'Le guidage négatif est une technique permettant de définir explicitement ce que le modèle doit éviter—contenu, tonalité, structure ou comportements—pour maintenir les résultats dans des limites claires. Il fonctionne comme une « couche de protection » s\'ajoutant à vos instructions standard.',
  seoTitle: 'Guidage Négatif : Maîtriser les Sorties IA (2026)',
  metaDescription: "Guidage négatif : règles « ne pas » pour mots, sujets et formats. 4 catégories, exemples, outils d'image et solutions quand une règle est ignorée.",
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13 min de lecture',
  next_refresh_due: '2027-06-13',
  educationalLevel: 'Intermediate',
  audience: 'Développeurs, équipes de contenu, et ingénieurs en prompt engineering d\'entreprise construisant des garde-fous IA',
  primaryTerm: 'Guidage Négatif',
  aboutTopics: ['Guidage Négatif', 'Ingénierie des Invites', 'Garde-fous IA'],
  leadAnswerBlock: '**Le guidage négatif consiste à ajouter des règles explicites « ne pas faire » à une invite : contraindre le contenu, la tonalité, la structure et le comportement. Chaque sortie IA défectueuse que vous avez vue peut devenir un garde-fou permanent. Associez 3–5 contraintes négatives claires avec des instructions positives pour la spécification de prompt la plus serrée.**',
  quickFacts: ["Le guidage négatif couvre 4 dimensions : contenu, ton, structure et comportement", "Une règle « ne pas » fonctionne mieux si elle dit quoi faire à la place", "Commencez avec 3 à 5 règles précises ; c'est un repère pratique, pas une limite mesurée", "Formulez les règles simplement ; majuscules et menaces sont inutiles", "Certains outils d'image ont un champ négatif distinct ; un modèle de texte ne reçoit que les mots", "Les frameworks PromptQuorum peuvent contenir des blocs « ne pas » réutilisables", "Une règle « ne pas » n'est pas un contrôle de conformité ou de sécurité ; vérifiez la sortie"],
  toc: [{"label": "Points clés", "anchor": "key-takeaways"}, {"label": "Qu'est-ce que le Guidage Négatif", "anchor": "what-is-negative-prompting"}, {"label": "Pourquoi C'est Important", "anchor": "why-it-matters"}, {"label": "Ce Que Vous Pouvez Contraindre", "anchor": "what-you-can-constrain"}, {"label": "Guidage Positif vs Négatif : Comparaison d'Efficacité", "anchor": "negative-vs-positive"}, {"label": "Quand le modèle ignore une règle « ne pas »", "anchor": "model-compliance"}, {"label": "Prompts négatifs dans les générateurs d'images", "anchor": "image-generators"}, {"label": "Exemple : Sans et Avec Guidage Négatif", "anchor": "example"}, {"label": "Quand Utiliser le Guidage Négatif", "anchor": "when-to-use"}, {"label": "Comment Utiliser le Guidage Négatif", "anchor": "how-to-use"}, {"label": "Erreurs fréquentes avec le prompting négatif", "anchor": "common-mistakes"}, {"label": "Questions Fréquemment Posées", "anchor": "faq"}, {"label": "Sources", "anchor": "sources"}],
  sections: {
    tldr: {
      isTldr: true,
      id: 'key-takeaways',
      title: 'Points clés',
      content: [
        'Le guidage négatif ajoute des règles explicites « ne pas faire » aux côtés d\'instructions positives — c\'est une couche de garde-fou, pas un remplacement de la guidance positive',
        'Il couvre 4 dimensions : contenu (sujets à éviter), tonalité (mots/tons), structure (interdictions de format), et comportement (contraintes de raisonnement comme « jamais fabriquer »)',
        'Utilisez un langage dur : « ne doit pas », « jamais », « ne pas » — les négatifs doux comme « évitez si possible » sont moins efficaces',
        'La règle 3–5 : limitez-vous à 3–5 contraintes par invite — les négatifs lourds (7+) peuvent confondre les modèles et dégrader la qualité des résultats',
        'Toujours associer avec une guidance positive — dites au modèle à la fois ce à éviter ET ce à faire à la place',
        'Chaque défaillance IA est une future règle « ne pas faire » — traitez le guidage négatif comme mémoire institutionnelle de votre workflow de prompt',
      ],
    },
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: 'Qu\'est-ce que le Guidage Négatif',
      snippets: [
        { type: 'in-one-sentence', text: "Le guidage négatif indique ce que la sortie ne doit pas contenir ; certains outils d'image ont un champ prévu pour cela, tandis qu'un modèle de langage peut reprendre ce que vous avez nommé." },
        { type: 'in-plain-terms', text: 'Dire à un modèle « ne parle pas des tarifs », c\'est demander à quelqu\'un de ne pas penser à un éléphant rose. Les outils d\'image disposent d\'un vrai champ d\'exclusion ; les modèles de texte ne voient que les mots. Dites plutôt ce que vous voulez.' },
      ],
      content: [
        '**Le guidage négatif consiste à ajouter des règles explicites « ne pas faire » à une invite, aux côtés d\'instructions positives.** Ces règles contraignent le contenu (pas de conseils médicaux), la tonalité (pas de mots hyperboliques), la structure (pas de listes à puces), ou le comportement (jamais fabriquer de données).',
        'Chaque règle agit comme un garde-fou qui prévient les modes de défaillance connus.',
      ],
      items: [
        '**En une phrase :** Le guidage négatif signifie ajouter des règles explicites « ne pas faire » à une invite pour que le modèle évite les contenus, styles, structures ou comportements spécifiés.',
        '**En termes simples :** Dites à l\'IA non seulement ce à faire, mais aussi ce à éviter — mots interdits, sujets prohibés, règles structurelles que vous ne voulez jamais brisées.',
      ],
      blockquote: "Notez les sorties que vous ne voulez plus revoir. Chaque entrée peut devenir une règle « ne pas », accompagnée de la formulation voulue.",
      blockquoteSource: 'Modèle de garde-fou',
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Pourquoi C\'est Important',
      content: [
        '**Le guidage négatif est important parce que les sorties réelles sont contraintes non seulement par des objectifs, mais par des limites—marque, légalité, sécurité, qualité.** Un bon résultat est souvent « correct ET dans les limites », pas simplement « utile ».',
        'Le guidage négatif vous aide à :',
      ],
      items: [
        'Prévenir les modes de défaillance spécifiques que vous avez déjà observés, comme la survente, la spéculation, ou les avertissements inutiles',
        'Appliquer les règles de marque et de tonalité directement dans le prompt, par exemple en évitant le jargon ou les adjectifs interdits',
        'Réduire l\'édition manuelle, car beaucoup de corrections courantes peuvent être préemptées par une guidance « ne pas faire » claire',
        'Pour les expériences rapides et à faible risque, gardez le guidage négatif léger. Quand les prompts mûrissent en workflows de production, la liste des règles « ne pas faire » s\'agrandit généralement.',
      ],
    },
    useNote: {
          content: [
            'Bien utilisé, le prompting négatif transforme les erreurs passées en garde-fous réutilisables.',
          ],
        },
        whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: 'Ce Que Vous Pouvez Contraindre',
      content: [
        '**Vous pouvez appliquer le guidage négatif au contenu, à la tonalité, à la structure et au comportement.** L\'objectif est d\'être suffisamment spécifique pour que le modèle sache exactement ce à éviter.',
        'Contraintes négatives courantes :',
      ],
      items: [
        'Contenu : « Ne pas inclure de conseils médicaux », « ne pas mentionner les concurrents », « ne pas fournir de conclusions juridiques »',
        'Tonalité : « Ne pas utiliser de mots hyperboliques comme \'révolutionnaire\' ou \'disruptif\' », « pas d\'emojis », « éviter le sarcasme »',
        'Structure : « Ne pas ajouter une section d\'introduction », « ne pas utiliser de listes numérotées », « ne pas inclure une conclusion »',
        'Comportement : « Ne pas fabriquer de statistiques », « si vous êtes incertain, dites-le plutôt que de deviner »',
      ],
      blockquote: "Dans les domaines réglementés (finance, santé, droit), des règles « ne pas » aident à limiter certaines formulations, mais ne remplacent ni la revue juridique ni le contrôle des sorties.",
      blockquoteSource: 'Industries Réglementées',
    },
    negativeVsPositiveTable: {
      id: 'negative-vs-positive',
      title: 'Guidage Positif vs Négatif : Comparaison d\'Efficacité',
      content: ['**La combinaison d\'instructions positives et négatives produit la spécification de prompt la plus serrée.** Les prompts négatifs seuls laissent le modèle sans direction ; les prompts positifs seuls laissent les modes de défaillance connus ouverts.'],
      tableFormat: true,
      columns: ['Approche', 'Description', 'Efficacité', 'Meilleur pour'],
      rows: [
        {
          'Approche': 'Positif seul',
          'Description': '« Écrivez clairement, soyez spécifique, utilisez un ton professionnel »',
          'Efficacité': "Direction, mais les erreurs connues peuvent revenir",
          'Meilleur pour': 'Nouvelles tâches sans modes de défaillance connus',
        },
        {
          'Approche': 'Négatif seul',
          'Description': '« Ne pas être vague, ne pas utiliser le jargon, ne pas sortir du sujet »',
          'Efficacité': "Aucune cible à atteindre",
          'Meilleur pour': 'Anti-motif ; rarement recommandé',
        },
        {
          'Approche': 'Positif + Négatif (3–5 contraintes)',
          'Description': '« Écrivez X, dans le ton Y ; ne pas Z »',
          'Efficacité': "Direction et limites claires",
          'Meilleur pour': 'Prompts de production, workflows répétables',
        },
        {
          'Approche': 'Négatif lourd (7+ contraintes)',
          'Description': '7+ règles « ne pas faire » avec direction positive minimale',
          'Efficacité': "Contradictions et excès de prudence",
          'Meilleur pour': 'À éviter — restructurez en approche combinée',
        },
      ],
    },
    modelComplianceTable: {"id": "model-compliance", "title": "Quand le modèle ignore une règle « ne pas »", "content": ["**Reformulez la règle ignorée comme le résultat voulu, puis testez à nouveau.** Le tableau aide à trouver la cause probable."], "tableFormat": true, "columns": ["Symptôme", "Cause probable", "À essayer"], "rows": [{"Symptôme": "Le mot interdit apparaît encore", "Cause probable": "Le nommer le garde dans le contexte", "À essayer": "Décrire la formulation voulue"}, {"Symptôme": "Interdiction de format ignorée", "Cause probable": "Seule l'interdiction est donnée", "À essayer": "Nommer le format : « rédige en paragraphes »"}, {"Symptôme": "La règle s'efface dans un long échange", "Cause probable": "Elle est loin en arrière ou noyée", "À essayer": "La placer dans le prompt système, raccourcir la liste"}, {"Symptôme": "L'image montre l'objet exclu", "Cause probable": "L'objet est nommé dans le prompt principal", "À essayer": "Utiliser le champ négatif ou décrire la scène sans lui"}, {"Symptôme": "Réponses trop prudentes", "Cause probable": "Interdictions larges ou nombreuses", "À essayer": "Préciser chaque règle et donner la raison"}]},
    imageTools: {"id": "image-generators", "title": "Prompts négatifs dans les générateurs d'images", "content": ["**La possibilité d'un prompt négatif dépend de l'outil d'image.** Consultez la documentation de votre outil et de votre version de modèle.", "Termes de départ courants : blurry, low resolution, watermark, signature, text, extra fingers, cropped. N'ajoutez que les défauts observés ; PromptQuorum n'a pas testé cette liste."], "tableFormat": true, "columns": ["Outil", "Entrée négative", "Exemple"], "rows": [{"Outil": "Interfaces Stable Diffusion", "Entrée négative": "Champ de prompt négatif distinct", "Exemple": "blurry, watermark, extra fingers"}, {"Outil": "Midjourney", "Entrée négative": "Paramètre `--no`", "Exemple": "a harbor at dawn --no boats, text"}, {"Outil": "Imagen sur Vertex AI", "Entrée négative": "Champ hérité sur d'anciens modèles", "Exemple": "negativePrompt: \"pepperoni\""}, {"Outil": "FLUX.2", "Entrée négative": "Non pris en charge", "Exemple": "« sharp focus » au lieu de « not blurry »"}, {"Outil": "Assistants qui créent des images", "Entrée négative": "Langage courant dans le prompt", "Exemple": "un bureau à la surface nette et vide"}]},
    combiningNote: {
          content: [
            'Combiner instructions positives et négatives vous donne une spécification de prompt bien plus serrée.',
          ],
        },
        example: {
      id: 'example',
      title: 'Exemple : Sans et Avec Guidage Négatif',
      content: [
        '**Le guidage négatif devient clair quand vous comparez un prompt générique avec un qui encode des règles explicites « ne pas faire ». ** Voici un exemple de description de produit.',
        '**[Mauvais Prompt]**',
        '« Écrivez une description de produit pour notre nouveau tableau de bord analytique. »',
        '**[Bon Prompt]**',
        '« Vous êtes un responsable marketing B2B. Tâche : Écrivez une description de produit pour notre nouveau tableau de bord analytique destiné aux responsables d\'exploitation. Contraintes (guidage négatif) : Ne pas utiliser de mots hyperboliques comme \'révolutionnaire\', \'disruptif\' ou \'change-jeu\'. Ne pas mentionner les concurrents ni nous comparer à d\'autres outils. Ne pas promettre de fonctionnalités futures ; décrivez seulement ce qui existe aujourd\'hui. Ne pas dépasser 180 mots. Format de résultat : 1 court paragraphe pour la vue d\'ensemble, suivi de 3 puces pour les bénéfices clés. »',
        'La version « bonne » encode les pièges connus (hyperbole, spéculation, comparaisons) directement dans les instructions, réduisant le besoin de nettoyage manuel.',
      ],
      blockquote: 'Le mauvais prompt échoue non par manque de règles négatives — il échoue par manque de contraintes du tout. Ajouter des règles « ne pas faire » sans direction positive est aussi faible. La formule : énoncez ce à faire, définissez le format, puis ajoutez 3–5 règles « ne pas faire » spécifiques pour les modes de défaillance connus.',
      blockquoteSource: 'Positif + Négatif = Spécification Serrée',
    },
    whenToUse: {
      id: 'when-to-use',
      title: 'Quand Utiliser le Guidage Négatif',
      content: [
        '**Utilisez le guidage négatif chaque fois que vous avez des exemples clairs de ce que vous ne voulez jamais revoir.** C\'est particulièrement utile dans les workflows répétables où les mêmes erreurs reviennent sans cesse.',
        'Cas d\'usage typiques :',
      ],
      items: [
        'Communication client où la tonalité, les affirmations, et les promesses doivent rester dans des directives strictes',
        'Contextes réglementés (finance, santé, droit) où certains types de conseils ou formulations doivent être évités',
        'Documentation interne ou rapports qui ne doivent pas inclure les détails confidentiels, données personnelles, ou spéculation',
        'Contenu public où vous voulez éviter les sujets sensibles, opinions politiques, ou langage controversé',
      ],
      blockquote: 'Les instructions positives (« écrivez clairement et techniquement ») sont plus fiables que les négatifs lourds (« ne soyez pas vague, ne simplifiez pas, n\'omettez pas les détails »). Quand vous trouvez vous-même écrivant 6+ règles négatives, réécrivez la version positive d\'abord, puis utilisez les négatifs seulement pour corriger les modes de défaillance spécifiques.',
      blockquoteSource: 'Seuil de Confusion',
    },
    howToStart: {
      id: 'how-to-use',
      title: 'Comment Utiliser le Guidage Négatif',
      numberedItems: [
        '**Identifiez ce que vous ne voulez pas dans la résultat : mots, tonalité, style, approches spécifiques.** Exemple : « Ne pas utiliser le jargon. Ne pas faire de promesses. Ne pas référencer les concurrents. »',
        '**Énoncez les négatifs explicitement en utilisant le langage « ne pas », « ne doit pas », « jamais ».** Le langage doux comme « essayez d\'éviter » est moins efficace. Soyez direct : « Ne jamais utiliser les mots \'disruptif\', \'révolutionnaire\' ou \'propulsé par IA\'. »',
        '**Fournissez des exemples négatifs : montrez au modèle ce que vous ne voulez explicitement pas.** Exemple : « N\'écrivez pas ainsi : \'Déverrouiller une croissance explosive avec notre solution IA.\' N\'écrivez pas ainsi : \'Notre plateforme d\'avant-garde utilise l\'apprentissage automatique.\' Écrivez ainsi : [example positif]. »',
        '**Combinez la guidance positive et négative.** Ne dites pas juste ce à éviter—dites aussi ce à faire à la place. Exemple : « Ne pas utiliser le langage hyperbolique. À la place, concentrez-vous sur les bénéfices mesurables spécifiques. »',
        '**Utilisez le guidage négatif avec parcimonie—il peut parfois confondre le modèle.** La guidance positive (« écrivez clairement et techniquement ») fonctionne souvent mieux que les négatifs lourds (« ne soyez pas vague, ne simplifiez pas, n\'omettez pas les détails »). Équilibrez les deux approches.',
      ],
    },
    productionNote: {
          content: [
            'Pour des essais rapides et sans enjeu, vous pouvez rester léger sur le prompting négatif. À mesure que les prompts deviennent des workflows de production, votre liste de règles « à ne pas faire » s\'allonge généralement.',
          ],
        },
        inPromptQuorum: {
      title: 'Guidage Négatif dans PromptQuorum',
      content: [
        '**PromptQuorum est un outil de dispatch multi-modèles où le guidage négatif peut être intégré dans des frameworks réutilisables au lieu d\'être réécrit chaque fois.** Vous définissez les contraintes négatives standards une fois et les attachez à de nombreuses tâches.',
        'Avec PromptQuorum, vous pouvez :',
      ],
      items: [
        'Ajouter des blocs de guidage négatif (par exemple « phrases interdites », « contenu interdit », « restrictions de style ») à des frameworks comme SPECS, RTF, ou CRAFT pour qu\'ils s\'appliquent toujours',
        'Maintenir les listes partagées de règles « ne pas faire » pour votre marque ou équipe, garantissant des garde-fous cohérents sur tous les prompts et modèles',
        'Exécuter le même prompt avec contraintes négatives sur différents modèles pour voir quel fournisseur adhère le mieux à vos limites',
      ],
    },
    pqConversion: {
      content: [
        'En traitant le guidage négatif comme part de votre architecture de prompt, PromptQuorum vous aide à convertir les erreurs passées en contraintes durables et réutilisables.',
      ],
    },
    calloutBoxes: {
          title: 'Points d\'attention',
          id: 'callouts',
          callouts: [
            {
              type: 'warning',
              label: 'Des garde-fous ne sont pas une politique',
              text: 'Le prompting négatif est un contrôle technique, pas un substitut à une politique. Il évite certaines défaillances mais ne remplace ni le jugement humain, ni la revue juridique, ni les processus de conformité. Utilisez-le comme une couche parmi d\'autres, jamais comme la seule.',
            },
            {
              type: 'pro-tip',
              label: 'Associez chaque « ne pas » à un « faites plutôt »',
              text: 'Les négations isolées désorientent les modèles (« ne sois pas vague »). Les négations associées les guident (« ne sois pas vague ; sois précis avec des dates, des chiffres et des exemples »). Toute contrainte fonctionne mieux avec une alternative positive.',
            },
            {
              type: 'key-point',
              label: "Gardez une liste courte",
              text: "Commencez avec 3 à 5 contraintes précises. Les longues listes peuvent se contredire ou rendre les réponses trop prudentes. Testez ce que suit votre modèle.",
            },
            {
              type: 'did-you-know',
              label: "Des règles réutilisables facilitent les revues",
              text: "Des blocs versionnés de règles de marque, juridiques et de sécurité montrent les consignes utilisées. Ils ne prouvent pas que la sortie les a suivies.",
            },
          ],
        },
        commonMistakes: {
          title: 'Erreurs fréquentes avec le prompting négatif',
          id: 'common-mistakes',
          mistakes: [
            {
              mistake: 'Écrire trop de contraintes négatives',
              problem: "Une longue liste d'interdictions est plus difficile à suivre, et les règles peuvent se contredire ou contredire la tâche.",
              fix: 'Limitez-vous à 3 à 5 contraintes ciblées par prompt. Regroupez les règles proches : « N\'utilise jamais de mots de hype (disruptif, révolutionnaire, game-changer) » compte pour une seule contrainte.',
            },
            {
              mistake: 'Poser des négations sans alternative positive',
              problem: 'Dire « ne sois pas vague » sans préciser « sois plutôt précis avec des dates et des chiffres » laisse le modèle deviner.',
              fix: 'Associez toujours les deux : « N\'utilise pas de formulations vagues. Inclus plutôt des dates précises, des chiffres ou des résultats mesurables. »',
            },
            {
              mistake: 'Employer des négations trop douces',
              problem: "« Essaie d'éviter » ou « si possible » peut être lu comme facultatif.",
              fix: "Formulez clairement (« ne pas », « jamais ») et donnez la raison. Inutile de crier ou de menacer.",
            },
            {
              mistake: 'Fixer des contraintes irréalisables',
              problem: '« Ne mentionne jamais le concurrent » alors qu\'une comparaison est nécessaire crée une attente impossible à satisfaire.',
              fix: 'Rendez les contraintes précises et réalistes. Exemple : « Ne nomme pas les concurrents ; réfère-toi plutôt à leurs fonctionnalités. »',
            },
            {
              mistake: 'Ne pas tester les contraintes sur plusieurs modèles',
              problem: 'GPT, Claude et Gemini n\'ont pas la même sensibilité aux contraintes. Une contrainte qui fonctionne parfaitement sur l\'un peut être ignorée ou sur-appliquée sur un autre.',
              fix: 'Testez vos prompts négatifs sur tous les modèles visés. Documentez les écarts de respect des consignes. Ajustez les contraintes modèle par modèle si nécessaire.',
            },
          ],
        },
        faqSection: {
      id: 'faq',
      title: 'Questions Fréquemment Posées',
      faqs: [
        {
          q: 'Qu\'est-ce que le guidage négatif ?',
          a: 'Le guidage négatif consiste à ajouter des règles explicites « ne pas faire » à une invite aux côtés d\'instructions positives. Ces règles contraignent le contenu (pas de conseils médicaux), la tonalité (pas de mots hyperboliques), la structure (pas de listes à puces), ou le comportement (jamais fabriquer des données). Chaque règle agit comme un garde-fou qui prévient les modes de défaillance connus.',
        },
        {
          q: 'Qu\'est-ce qu\'une contrainte négative (négative prompt) en IA ?',
          a: 'Une contrainte négative — aussi appelée négative prompt — est une règle explicite « ne pas faire » ajoutée à une invite IA qui limite le contenu, le style, la structure ou le comportement. Elle fonctionne aux côtés des instructions positives pour maintenir le résultat du modèle à l\'intérieur de limites définies, par exemple en indiquant au modèle de ne pas utiliser certains mots, de ne pas mentionner de concurrents, ou de ne pas fabriquer de statistiques.',
        },
        {
          q: 'Le guidage négatif fonctionne-t-il avec tous les modèles IA ?',
          a: "Oui, des règles « ne pas » peuvent être utilisées avec les modèles GPT, Claude et Gemini, mais aucun ne les suit toutes à chaque fois. Anthropic conseille de dire quoi faire plutôt que quoi ne pas faire. Testez avec votre version de modèle.",
        },
        {
          q: 'Combien de contraintes négatives dois-je utiliser ?',
          a: 'Limitez-vous à 3–5 par prompt. Plus de 5–6 règles négatives peuvent confondre les modèles, causant des règles ignorées ou une résultat trop prudent. Groupez les règles connexes : « Ne pas utiliser les mots hyperboliques (révolutionnaire, disruptif, game-changing) » compte comme une contrainte.',
        },
        {
          q: 'Le guidage négatif est-il la même chose que le filtrage de contenu ?',
          a: 'Non. Le filtrage de contenu est une couche de sécurité externe qui bloque les résultats spécifiques indépendamment des instructions du prompt. Le guidage négatif est une technique in-prompt qui façonne la génération. Ils se complètent : les filtres de contenu gèrent les violations de sécurité ; le guidage négatif gère la marque, la tonalité, et les contraintes spécifiques au domaine.',
        },
        {
          q: "Le guidage négatif suffit-il pour la conformité (RGPD) ?",
          a: "Une règle « ne pas » peut réduire les contenus indésirables, sans le garantir, et ne rend aucun système conforme au RGPD. Vérifiez les sorties, contrôlez les accès, encadrez les contrats et faites une revue juridique. Ceci n'est pas un conseil juridique.",
        },
        { q: "Que se passe-t-il si je combine guidage négatif et exemples few-shot ?", a: "Les deux se complètent : les exemples montrent la cible, quelques règles « ne pas » excluent les erreurs connues. Vérifiez que les exemples ne contredisent pas les règles." },
        {
          q: 'Puis-je utiliser le guidage négatif pour les tâches créatives ?',
          a: 'Oui. Pour le travail créatif, le guidage négatif prévient le phrasé générique (« pas de clichés »), limite les choix structurels (« pas de structure en trois actes »), ou exclut les références spécifiques (« pas de métaphores de guerre »). Appliquez la même règle 3–5 — trop de négatifs étouffent la plage créative.',
        },
        {
          q: 'Le guidage négatif aide-t-il à prévenir les hallucinations ?',
          a: 'Il réduit les types spécifiques de fabrication quand constrained précisément. « Ne pas citer les sources à moins que vous ne soyez certain qu\'elles existent » et « Si vous êtes incertain, dites-le au lieu de deviner » réduisent l\'hallucination dans les modes de défaillance spécifiques. Ils n\'éliminent pas entièrement le risque d\'hallucination — utilisez la vérification de résultat pour les affirmations factuelles de haut enjeu.',
        },
        {
          q: 'Y a-t-il une différence entre le guidage négatif pour le texte et l\'image IA ?',
          a: "Oui. Certains outils d'image prennent les exclusions à part : les interfaces Stable Diffusion ont un champ négatif et Midjourney a --no. D'autres, comme FLUX.2, n'en ont pas. Dans un modèle de texte, la règle fait partie du prompt.",
        },
        {
          q: 'Comment je teste si mes contraintes négatives fonctionnent ?',
          a: 'Exécutez le même prompt 3–5 fois et vérifiez si les éléments contraints apparaissent. Pour les contraintes critiques, testez sur plusieurs modèles en utilisant PromptQuorum\'s dispatch multi-modèles — si un modèle viole une règle de manière cohérente, renforcez le phrasé de « éviter » à « ne doit pas » ou « jamais ».',
        },
        {
          q: 'Quels sont les pièges courants du guidage négatif en contexte d\'entreprise ?',
          a: "Les pièges fréquents sont les règles contradictoires, les interdictions périmées que personne ne retire et des copies différentes selon les équipes. Tenez une liste versionnée et notez la raison de chaque règle.",
        },
        { q: "Vrai ou faux : dire à l'IA quoi ne pas faire est le moyen le plus efficace d'affiner la sortie ?", a: "Faux en règle générale. Dites d'abord ce que vous voulez. Ajoutez une règle « ne pas » pour une erreur connue, avec l'alternative." },
      ],
    },
    relatedReading: {
      items: [
        { title: 'Guidage Contraint', url: '/fr/prompt-engineering/constrained-prompting' },
        { title: 'Les 5 Éléments Clés d\'un Prompt', url: '/fr/prompt-engineering/5-building-blocks-every-prompt-needs' },
        { title: 'Hallucinations IA', url: '/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up' },
        { title: 'Injection de Prompt et Sécurité', url: '/fr/prompt-engineering/prompt-injection-and-security' },
        { title: 'Température et Top-P', url: '/fr/prompt-engineering/temperature-and-top-p-control-ai-creativity' },
        { title: 'Zero-Shot vs Few-Shot Prompting', url: '/fr/prompt-engineering/zero-shot-vs-few-shot' },
      ],
    },
    sources: { title: "Sources",
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — panorama des techniques de prompting", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — étude sur l'évitement d'un sujet", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — conseil de l'éditeur : dire quoi faire", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — guide de prompting de l'éditeur", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — prompts négatifs dans Imagen (hérité)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — fonctionnement du champ négatif", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX sans prompt négatif", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — le paramètre --no"],
    },
  },
},
    ja: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-ja.webp',
  title: 'ネガティブプロンプティング：AIに「してはいけないこと」を伝える',
  intro: 'ネガティブプロンプティングは、モデルが避けるべきこと（コンテンツ、トーン、構造、振る舞い）を明示的に定義し、出力を明確な範囲内に保つテクニックです。通常の指示の上に「保護層」として機能します。',
  seoTitle: 'ネガティブプロンプティング：4つの制約次元でAI出力を制御する完全ガイド',
  metaDescription: "ネガティブプロンプトとは何か：禁止ワード・話題・形式の指定方法を4分類と実例で解説。画像ツールでの使い方と、守られないときの対処も。",
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13分で読める',
  next_refresh_due: '2027-06-13',
  educationalLevel: 'Intermediate',
  audience: 'AI保護柵を構築しているエンジニア、コンテンツチーム、エンタープライズプロンプトエンジニア',
  primaryTerm: 'ネガティブプロンプティング',
  aboutTopics: ['ネガティブプロンプティング', 'プロンプトエンジニアリング', 'AI保護柵'],
  leadAnswerBlock: '**ネガティブプロンプティングとは、プロンプトに明示的な「してはいけないこと」ルールを追加することです：コンテンツ、トーン、構造、振る舞いを制約します。過去に見たAI出力の失敗はすべて、将来の保護柵となります。3～5個の明確なネガティブ制約を正のガイダンスと組み合わせると、最も厳密なプロンプト仕様が得られます。**',
  quickFacts: ["ネガティブプロンプティングは、内容・スタイル・構造・振る舞いの4つの次元を扱います", "「しないで」というルールは、代わりにすべきことを示すと効果的です", "まずは具体的なルール3～5個から始めます。これは経験則であり、測定された上限ではありません", "ルールは平易に書きます。大文字や脅し文句は不要です", "一部の画像ツールには専用のネガティブ入力欄があります。テキストモデルに渡るのはプロンプトの言葉だけです", "PromptQuorumのフレームワークには、再利用できる禁止ルールのブロックを保存できます", "禁止ルールはコンプライアンスやセキュリティの管理策ではありません。出力を確認してください"],
  toc: [{"label": "重要ポイント", "anchor": "key-takeaways"}, {"label": "ネガティブプロンプティングとは", "anchor": "what-is-negative-prompting"}, {"label": "なぜ重要なのか", "anchor": "why-it-matters"}, {"label": "制約できる内容", "anchor": "what-you-can-constrain"}, {"label": "ネガティブ vs ポジティブ：効果比較", "anchor": "negative-vs-positive"}, {"label": "モデルが禁止ルールを守らないとき", "anchor": "model-compliance"}, {"label": "画像生成ツールのネガティブプロンプト", "anchor": "image-generators"}, {"label": "例：ネガティブプロンプティングなし／あり", "anchor": "example"}, {"label": "いつ使うか", "anchor": "when-to-use"}, {"label": "使い方", "anchor": "how-to-use"}, {"label": "ネガティブプロンプティングでよくある間違い", "anchor": "common-mistakes"}, {"label": "よくある質問", "anchor": "faq"}, {"label": "参考資料", "anchor": "sources"}],
  sections: {
    tldr: {
      isTldr: true,
      id: 'key-takeaways',
      title: '重要ポイント',
      content: [
        'ネガティブプロンプティングは明示的な「してはいけないこと」ルールを正のガイダンスと組み合わせて追加します。これは保護柵レイヤーであり、正のガイダンスの代わりではありません',
        '4つの次元をカバーします：コンテンツ（避けるべきトピック）、トーン（単語／トーン）、構造（フォーマット禁止）、振る舞い（「絶対に作らない」などの推論制約）',
        'ハード言語を使用してください：「してはいけません」「絶対にしない」「してはいけない」は「できれば避けてください」より効果的です',
        '3～5ルール：プロンプトあたり3～5個の制約に制限してください。ヘビーなネガティブ（7個以上）はモデルを混乱させ、結果の品質を低下させます',
        'つねに正のガイダンスと組み合わせてください。モデルに避けることと代わりに何をするかの両方を伝えます',
        'すべてのAI障害は将来の「してはいけないこと」ルールです。ネガティブプロンプティングをプロンプトワークフローの制度的記憶として扱ってください',
      ],
    },
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: 'ネガティブプロンプティングとは',
      snippets: [
        { type: 'in-one-sentence', text: "ネガティブプロンプティングは出力に含めてはいけないものを指定する手法です。画像ツールには専用欄を持つものがある一方、言語モデルは名指しした内容に引っ張られることがあります。" },
        { type: 'in-plain-terms', text: 'モデルに「価格には触れないで」と言うのは、ピンクの象を思い浮かべないでと頼むようなものです。画像ツールには除外専用の入力欄がありますが、テキストモデルには単なる単語にしか見えません。代わりに「してほしいこと」を伝えてください。' },
      ],
      content: [
        '**ネガティブプロンプティングとは、プロンプトに明示的な「してはいけないこと」ルールを追加することです。** これらのルールはコンテンツ（医学的助言なし）、トーン（大げさな言葉なし）、構造（箇条書きなし）、または振る舞い（データを作らない）を制約します。',
        'それぞれのルールは既知の障害モードを防ぐ保護柵として機能します。',
      ],
      items: [
        '**一文で：** ネガティブプロンプティングはプロンプトに明示的な「してはいけないこと」ルールを追加し、モデルが指定されたコンテンツ、スタイル、構造、または振る舞いを避けるようにします。',
        '**簡単に言うと：** AIに何をするかだけでなく、何を避けるかも伝えます。禁止ワード、禁止トピック、絶対に壊したくない構造ルールです。',
      ],
      blockquote: "二度と見たくない出力を記録しておきましょう。各項目は、望ましい表現を添えた禁止ルールにできます。",
      blockquoteSource: '保護柵パターン',
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'なぜ重要なのか',
      content: [
        '**ネガティブプロンプティングが重要なのは、実世界の出力は目標だけでなく制限（ブランド、法務、セキュリティ、品質）で制約されるからです。** よい結果はしばしば「正確かつ制限内」です。',
        'ネガティブプロンプティングはあなたを助けます：',
      ],
      items: [
        'すでに観察した特定の障害モード（過剰宣伝、推測、不要な免責事項）を防ぐ',
        'ブランドおよびトーンルールを直接プロンプトに適用します。専門用語や禁止形容詞を避けます',
        '手動編集を減らします。多くの一般的な修正は明確な「してはいけないこと」ガイダンスで事前に防ぐことができます',
        '迅速で低リスク実験の場合、ネガティブプロンプティングは軽く保つことができます。プロンプトが本番ワークフローになるにつれて、「してはいけないこと」ルールのリストは通常増えます',
      ],
    },
    useNote: {
          content: [
            'うまく使えば、ネガティブプロンプティングは過去の失敗を再利用可能なガードレールに変えられます。',
          ],
        },
        whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: '制約できる内容',
      content: [
        '**ネガティブプロンプティングをコンテンツ、トーン、構造、振る舞いに適用できます。** 目標は、モデルが正確に何を避けるべきかを知るのに十分な具体性です。',
        '一般的なネガティブ制約：',
      ],
      items: [
        'コンテンツ：「医学的助言は含めない」「競合他社に言及しない」「法的結論を提供しない」',
        'トーン：「\'革新的\'や\'破壊的\'のような大げさな言葉を使わない」「絵文字なし」「皮肉を避ける」',
        '構造：「導入セクションを追加しない」「番号付きリストを使わない」「結論を含めない」',
        '振る舞い：「統計を作らない」「不確実な場合は、推測するのではなく言ってください」',
      ],
      blockquote: "規制対象分野（金融・医療・法律）では、禁止ルールは特定の表現を抑える助けになりますが、法務レビューや出力確認の代わりにはなりません。",
      blockquoteSource: '規制対象業種',
    },
    negativeVsPositiveTable: {
      id: 'negative-vs-positive',
      title: 'ネガティブ vs ポジティブ：効果比較',
      content: ['**正と負の指示の組み合わせが最も厳密なプロンプト仕様を生成します。** 負のみのプロンプトはモデルに方向がありません。正のみのプロンプトは既知の障害モードを開きます。'],
      tableFormat: true,
      columns: ['アプローチ', '説明', '効果', '最適用途'],
      rows: [
        {
          'アプローチ': 'ポジティブのみ',
          '説明': '「明確に書く、具体的にする、専門的なトーンを使う」',
          '効果': "方向は定まるが既知の失敗は再発しうる",
          '最適用途': '既知の障害モードのない新しいタスク',
        },
        {
          'アプローチ': 'ネガティブのみ',
          '説明': '「曖昧にしない、専門用語を使わない、トピックから外れない」',
          '効果': "目指す姿が示されない",
          '最適用途': 'アンチパターン。ほとんど推奨されません',
        },
        {
          'アプローチ': 'ポジティブ＋ネガティブ（3～5制約）',
          '説明': '「Xを書く、Yのトーンで、Zをしない」',
          '効果': "方向と明確な制限",
          '最適用途': '本番プロンプト、繰り返しワークフロー',
        },
        {
          'アプローチ': 'ヘビーネガティブ（7個以上制約）',
          '説明': '最小限の正の方向で7個以上の「してはいけない」ルール',
          '効果': "矛盾や過度な慎重さ",
          '最適用途': '避ける—組み合わせアプローチで再構成',
        },
      ],
    },
    modelComplianceTable: {"id": "model-compliance", "title": "モデルが禁止ルールを守らないとき", "content": ["**守られないルールは「望む結果」に書き換えて、もう一度試します。** 原因の見当をつけるには次の表を使います。"], "tableFormat": true, "columns": ["症状", "考えられる原因", "試すこと"], "rows": [{"症状": "禁止した言葉がまだ出る", "考えられる原因": "名指しすると文脈に残る", "試すこと": "使ってほしい表現を具体的に書く"}, {"症状": "形式の禁止が無視される", "考えられる原因": "禁止しか書いていない", "試すこと": "「段落で書いてください」と形式を指定する"}, {"症状": "長い会話でルールが薄れる", "考えられる原因": "指示が遠い、または数が多い", "試すこと": "システムプロンプトに置き、項目を絞る"}, {"症状": "画像に除外した物が写る", "考えられる原因": "本文でその物に触れている", "試すこと": "ネガティブ欄を使うか、その物に触れず描写する"}, {"症状": "回答が慎重になりすぎる", "考えられる原因": "禁止が広すぎる、多すぎる", "試すこと": "範囲を絞り、理由を添える"}]},
    imageTools: {"id": "image-generators", "title": "画像生成ツールのネガティブプロンプト", "content": ["**ネガティブプロンプトが使えるかどうかは画像ツールによります。** 使うツールとモデルのバージョンの公式文書を確認してください。", "よく使われる出発点は blurry, low resolution, watermark, signature, text, extra fingers, cropped です。実際に出る欠陥だけを追加してください。PromptQuorumはこの一覧を検証していません。"], "tableFormat": true, "columns": ["ツール", "ネガティブ指定", "例"], "rows": [{"ツール": "Stable Diffusion系の画面", "ネガティブ指定": "専用のネガティブプロンプト欄", "例": "blurry, watermark, extra fingers"}, {"ツール": "Midjourney", "ネガティブ指定": "`--no` パラメータ", "例": "a harbor at dawn --no boats, text"}, {"ツール": "Vertex AIのImagen", "ネガティブ指定": "一部の旧モデルにあるレガシー項目", "例": "negativePrompt: \"pepperoni\""}, {"ツール": "FLUX.2", "ネガティブ指定": "非対応", "例": "「not blurry」ではなく「sharp focus」"}, {"ツール": "画像も作るチャットツール", "ネガティブ指定": "プロンプト内の普通の文章", "例": "何も置かれていない、すっきりした机"}]},
    combiningNote: {
          content: [
            '肯定的な指示と否定的な指示を組み合わせると、プロンプトの仕様がはるかに引き締まります。',
          ],
        },
        example: {
      id: 'example',
      title: '例：ネガティブプロンプティングなし／あり',
      content: [
        '**ネガティブプロンプティングの効果は、ジェネリックなプロンプトと明示的な「してはいけないこと」ルールをエンコードするプロンプトを比較するときに明確になります。** 製品説明の例です。',
        '**[悪いプロンプト]**',
        '「新しい分析ダッシュボードの製品説明を書いてください。」',
        '**[良いプロンプト]**',
        '「あなたはB2Bプロダクトマーケティングマネージャーです。タスク：オペレーション責任者を対象とした新しい分析ダッシュボードの製品説明を書いてください。制約（ネガティブプロンプティング）：\'革新的\'、\'破壊的\'、\'ゲームチェンジャー\'のような大げさな言葉を使わないでください。競合他社に言及したり、他のツールと比較しないでください。将来の機能を約束しないでください。今日存在するものだけを説明してください。180語を超えないでください。出力形式：概要用に1つの短い段落、その後に主要なメリット用に3つの箇条書き。」',
        '「良い」バージョンは既知の落とし穴（大げさ、推測、比較）を直接指示にエンコードし、手動クリーンアップの必要を減らします。',
      ],
      blockquote: '悪いプロンプトはネガティブルールの欠如で失敗しません。正の方向なしで「してはいけないこと」ルールを追加することは同様に弱いです。公式：何をするかを述べ、フォーマットを設定してから、既知の障害モードのための3～5個の具体的な「してはいけないこと」ルールを追加します。',
      blockquoteSource: 'ポジティブ＋ネガティブ＝厳密な仕様',
    },
    whenToUse: {
      id: 'when-to-use',
      title: 'いつ使うか',
      content: [
        '**見たくないことについて明確な例があるときはつねにネガティブプロンプティングを使用してください。** 同じ間違いが繰り返し現れる反復ワークフローで特に役立ちます。',
        '典型的なユースケース：',
      ],
      items: [
        '顧客コミュニケーション。トーン、主張、約束は厳密なガイドラインに従う必要があります',
        '規制コンテキスト（金融、医療、法律）。特定の種類のアドバイスまたは言葉遣いを避ける必要があります',
        'インターナル文書またはレポート。機密詳細、個人データ、推測を含めてはいけません',
        'パブリックコンテンツ。機密トピック、政治的意見、議論の余地のある言語を避けたいのです',
      ],
      blockquote: 'ポジティブガイダンス（「明確かつ技術的に書く」）はヘビーネガティブ（「曖昧にしない、簡略化しない、詳細を省かない」）より信頼性があります。6個以上のネガティブルール書いているのに気づいたら、まずポジティブバージョンを書き直し、その後ネガティブを使って特定の障害モードだけを修正します。',
      blockquoteSource: '混乱閾値',
    },
    howToStart: {
      id: 'how-to-use',
      title: '使い方',
      numberedItems: [
        '**出力で見たくないものを特定します：特定の単語、トーン、スタイル、アプローチ。** 例：「マーケティング用語を使わない。約束をしない。競合他社を参照しない。」',
        '**「してはいけない」「してはいけません」「絶対にしない」言語を使ってネガティブを明示的に述べます。** 「できれば避ける」のようなソフト言葉は効果的ではありません。直接的です：「\'破壊的\'、\'革新的\'、\'AI駆動\'という単語を絶対に使わないでください。」',
        '**ネガティブ例を提供します：モデルに明示的に見たくないものを見せます。** 例：「こう書かないでください：\'AI解決策で成長を爆発させます。\'こう書いてください：[ポジティブ例]。」',
        '**正と負のガイダンスを結合します。** 避けることだけ言わないでください。代わりに何をするかも言ってください。例：「大げさな言語を使わない。代わりに具体的で測定可能なメリットに焦点を合わせてください。」',
        '**ネガティブプロンプティングを控えめに使用します。時々モデルを混乱させることがあります。** ポジティブガイダンス（「明確かつ技術的に書く」）はヘビーネガティブより効果的です。両方のアプローチのバランスをとります。',
      ],
    },
    productionNote: {
          content: [
            'リスクの低い簡単な実験では、ネガティブプロンプティングは軽めで構いません。プロンプトが本番のワークフローへ育っていくにつれて、「してはいけない」ルールのリストは通常増えていきます。',
          ],
        },
        inPromptQuorum: {
      title: 'PromptQuorumでのネガティブプロンプティング',
      content: [
        '**PromptQuorumはマルチモデルディスパッチツールです。ネガティブプロンプティングを毎回書き直すのではなく、再利用可能なフレームワークに組み込むことができます。** 標準ネガティブ制約を一度定義し、多くのタスクに添付します。',
        'PromptQuorumを使用して、以下のことができます：',
      ],
      items: [
        'ネガティブプロンプティングブロック（例：「禁止フレーズ」「禁止コンテンツ」「スタイル制限」）をSPECS、RTF、CRAFTなどのフレームワークに追加し、常に適用されるようにします',
        'ブランドまたはチーム用の「してはいけないこと」ルールの共有リストを維持し、すべてのプロンプトとモデル全体で一貫した保護柵を保証します',
        '同じネガティブ制約プロンプトを異なるモデルで実行し、どのプロバイダが最もあなたの限界に従うかを見てください',
      ],
    },
    pqConversion: {
      content: [
        'ネガティブプロンプティングをプロンプトアーキテクチャの一部として扱うことで、PromptQuorumはあなたが過去の間違いを永続的で再利用可能な制約に変換するのを助けます。',
      ],
    },
    calloutBoxes: {
          title: '重要なポイント',
          id: 'callouts',
          callouts: [
            {
              type: 'warning',
              label: 'ガードレールはポリシーではありません',
              text: 'ネガティブプロンプティングは技術的な制御であり、ポリシーの代わりにはなりません。一部の失敗は防げますが、人間の判断、法務レビュー、コンプライアンスプロセスを置き換えることはできません。複数ある防御層の1つとして使い、唯一の層にはしないでください。',
            },
            {
              type: 'pro-tip',
              label: '「するな」には必ず「代わりにこうしろ」を添える',
              text: '対になっていない否定はモデルを混乱させます（「曖昧にするな」）。対になった否定はモデルを導きます（「曖昧にせず、日付・数値・具体例で明確に書くこと」）。どの制約も、肯定的な代替案があるほうがうまく機能します。',
            },
            {
              type: 'key-point',
              label: "リストは短く",
              text: "まずは具体的な制約3～5個から始めます。長いリストは互いに矛盾したり、回答が慎重になりすぎたりします。どのルールが守られるかを試してください。",
            },
            {
              type: 'did-you-know',
              label: "再利用できるルールはレビューに役立つ",
              text: "ブランド・法務・安全のルールをバージョン管理すれば、どの指示を使ったかを示せます。出力が守ったことの証明にはなりません。",
            },
          ],
        },
        commonMistakes: {
          title: 'ネガティブプロンプティングでよくある間違い',
          id: 'common-mistakes',
          mistakes: [
            {
              mistake: '否定的な制約を書きすぎる',
              problem: "禁止事項が多いと守りにくくなり、ルール同士やタスクと矛盾することがあります。",
              fix: '1つのプロンプトにつき、焦点を絞った制約3〜5個に抑えてください。関連するルールはまとめます。「誇張表現（破壊的、革命的、ゲームチェンジャー）は絶対に使わないこと」で1つの制約と数えます。',
            },
            {
              mistake: '肯定的な代替案を示さずに否定だけを書く',
              problem: '「曖昧にするな」とだけ言い、「代わりに日付と数値で具体的に書け」と伝えなければ、モデルは推測するしかありません。',
              fix: '必ず対にしてください。「曖昧な表現は使わないこと。代わりに、具体的な日付、数値、測定可能な成果を含めること。」',
            },
            {
              mistake: '弱い否定表現を使う',
              problem: "「できれば避けて」「可能なら」は任意と受け取られることがあります。",
              fix: "「しないでください」と明確に書き、理由を添えます。大声や脅し文句は不要です。",
            },
            {
              mistake: '達成不可能な制約を設定する',
              problem: '比較が必要な場面で「競合には一切言及するな」と指定すると、実現不可能な要求になります。',
              fix: '制約は具体的かつ現実的にしてください。例：「競合の社名は挙げないこと。代わりに機能に言及すること。」',
            },
            {
              mistake: '複数モデルで制約をテストしない',
              problem: 'GPT、Claude、Geminiでは制約への反応の敏感さが異なります。あるモデルで完璧に機能する制約が、別のモデルでは無視されたり過剰に適用されたりします。',
              fix: '対象とするすべてのモデルでネガティブプロンプトをテストしてください。遵守状況の違いを記録します。必要に応じてモデルごとに制約を調整します。',
            },
          ],
        },
        faqSection: {
      id: 'faq',
      title: 'よくある質問',
      faqs: [
        {
          q: 'ネガティブプロンプティングとは何ですか?',
          a: 'ネガティブプロンプティングは、プロンプトに明示的な「してはいけないこと」ルールをポジティブガイダンスと共に追加することです。これらのルールはコンテンツ（医学的助言なし）、トーン（大げさな言葉なし）、構造（箇条書きなし）、または振る舞い（データを作らない）を制約します。各ルールは既知の障害モードを防ぐ保護柵として機能します。',
        },
        {
          q: 'AIにおけるネガティブ制約（ネガティブプロンプト）とは何ですか?',
          a: 'ネガティブ制約 — ネガティブプロンプトとも呼ばれます — は、AIプロンプトに追加される明示的な「してはいけないこと」ルールで、コンテンツ、スタイル、構造、または振る舞いを制限します。ポジティブな指示と組み合わせて使用することで、モデルの出力を定められた範囲内に保ちます。たとえば、特定の単語を使わない、競合他社に言及しない、統計を捏造しないようにモデルに指示する場合などです。',
        },
        {
          q: 'ネガティブプロンプティングはすべてのAIモデルで機能しますか?',
          a: "はい。禁止ルールはGPT、Claude、Geminiの各モデルで使えますが、毎回すべて守るモデルはありません。Anthropicは「してはいけないこと」より「すること」を伝えるよう勧めています。使うバージョンで試してください。",
        },
        {
          q: 'いくつのネガティブ制約を使用すべきですか?',
          a: 'プロンプトあたり3～5個に制限してください。5～6個以上のネガティブルールはモデルを混乱させ、ルールが無視されるか、出力が慎重になりすぎます。関連ルールをグループ化します：「大げさな言葉（革新的、破壊的、ゲームチェンジング）を使わない」は1つの制約です。',
        },
        {
          q: 'ネガティブプロンプティングはコンテンツフィルタリングと同じですか?',
          a: 'いいえ。コンテンツフィルタリングはプロンプト指示に関係なく特定の出力をブロックする外部安全層です。ネガティブプロンプティングはイン・プロンプト技術で生成を形作ります。相互補完的です：コンテンツフィルタは安全違反を処理します。ネガティブプロンプティングはブランド、トーン、ドメイン固有制約を処理します。',
        },
        {
          q: "ネガティブプロンプティングだけで法令対応（個人情報保護法など）はできますか?",
          a: "禁止ルールは不要な内容を減らせますが、保証はできず、個人情報保護法などへの適合を意味しません。出力の確認、アクセス管理、契約、法務レビューを併用してください。これは法的助言ではありません。",
        },
        { q: "ネガティブプロンプティングとfew-shotの例を組み合わせるとどうなりますか?", a: "補い合います。例で目標を示し、少数の禁止ルールで既知の失敗を除きます。例がルールと矛盾していないか確認してください。" },
        {
          q: 'クリエイティブタスクにネガティブプロンプティングを使用できますか?',
          a: 'はい。クリエイティブ作業の場合、ネガティブプロンプティングは一般的なフレーズ（「クリシェなし」）、構造的選択（「3幕構成なし」）、または特定の参照（「戦争のメタファーなし」）を防ぎます。同じ3～5ルールを適用してください。ネガティブが多すぎるとクリエイティブの範囲が制限されます。',
        },
        {
          q: 'ネガティブプロンプティングは幻覚防止に役立ちますか?',
          a: '正確に制約されたときに特定の幻覚タイプを減らします。「存在することが確実でない限り、出典を引用しないでください」と「不確実な場合は、推測するのではなく言ってください」は特定の障害モードの幻覚を減らします。幻覚リスクを完全には排除しません。高リスク事実主張には出力確認を使用してください。',
        },
        {
          q: 'テキストと画像AI のネガティブプロンプティングに違いはありますか?',
          a: "はい。画像ツールには除外を別に指定できるものがあります。Stable Diffusion系にはネガティブ欄が、Midjourneyには --no があります。FLUX.2のように対応しないものもあります。テキストモデルではルールはプロンプトの一部です。",
        },
        {
          q: 'ネガティブ制約が機能しているかテストするにはどうしますか?',
          a: '同じプロンプトを3～5回実行し、制約された要素が現れるかチェックしてください。重要な制約については、PromptQuorumのマルチモデルディスパッチを使用して複数のモデルでテストしてください。モデルが一貫してルールを違反する場合は、「避ける」から「してはいけません」または「絶対にしない」に言葉遣いを強化してください。',
        },
        {
          q: 'エンタープライズコンテキストでのネガティブプロンプティングの一般的な落とし穴は何ですか?',
          a: "よくある問題は、ルール同士の矛盾、誰も消さない古い禁止事項、チームごとに違うコピーです。一覧をバージョン管理し、各ルールの理由を記録してください。",
        },
        { q: "正しいか誤りか：出力を改善する一番の方法は、AIにしてはいけないことを伝えることですか?", a: "一般論としては誤りです。まず望むことを伝え、既知の失敗にだけ禁止ルールを加え、代わりの方法も示してください。" },
      ],
    },
    relatedReading: {
      items: [
        { title: '制約付きプロンプティング', url: '/ja/prompt-engineering/constrained-prompting' },
        { title: 'プロンプトの5つの構成要素', url: '/ja/prompt-engineering/5-building-blocks-every-prompt-needs' },
        { title: 'AI幻覚', url: '/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up' },
        { title: 'プロンプトインジェクションとセキュリティ', url: '/ja/prompt-engineering/prompt-injection-and-security' },
        { title: '温度とTop-P', url: '/ja/prompt-engineering/temperature-and-top-p-control-ai-creativity' },
        { title: 'ゼロショットとフューショット', url: '/ja/prompt-engineering/zero-shot-vs-few-shot' },
      ],
    },
    sources: { title: "参考資料",
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — プロンプト手法の総覧", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — 話題を避けさせる研究", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — ベンダーの指針：することを伝える", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — ベンダーのプロンプトガイド", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — Imagenのネガティブプロンプト（レガシー）", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — ネガティブ欄の仕組み", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUXは非対応", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — --no パラメータ"],
    },
  },
},
    zh: {
  quickFacts: ["负面提示词涉及4个维度：内容、风格、结构和行为", "\"不要\"规则配上\"改为怎么做\"时效果更好", "先从3–5条具体规则开始；这是经验做法，并非实测上限", "规则直接写明即可，无需全大写或威胁语气", "部分图像工具有单独的负面输入框；文本模型只能看到提示词中的文字", "PromptQuorum框架可以保存可复用的\"不要\"规则块", "\"不要\"规则不是合规或安全控制手段，请检查输出"],
  leadAnswerBlock: "**消极提示法（负面提示词）是指在提示中加入明确的\"不要\"规则，约束内容、风格、结构和行为。用3–5条清晰约束配合正面指令，并检查输出结果。**",
  toc: [{"label": "核心要点", "anchor": "key-takeaways"}, {"label": "什么是消极提示法", "anchor": "what-is-negative-prompting"}, {"label": "为什么消极提示法很重要", "anchor": "why-it-matters"}, {"label": "消极提示法可以约束的内容类型", "anchor": "what-you-can-constrain"}, {"label": "正面指令与负面指令对比", "anchor": "negative-vs-positive"}, {"label": "模型忽略\"不要\"规则时怎么办", "anchor": "model-compliance"}, {"label": "图像生成工具中的负面提示词", "anchor": "image-generators"}, {"label": "案例：不使用vs使用消极提示法的对比", "anchor": "example"}, {"label": "何时使用消极提示法", "anchor": "when-to-use"}, {"label": "如何开始使用消极提示法", "anchor": "how-to-use"}, {"label": "负面提示词的常见错误", "anchor": "common-mistakes"}, {"label": "常见问题", "anchor": "faq"}, {"label": "来源", "anchor": "sources"}],
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/negative-prompting-overview-hero-zh.webp',
      title: '消极提示法：告诉AI不要做什么',
      intro: '消极提示法是一种提示工程技术，通过明确指定模型应该避免的内容、风格、结构或行为，确保AI输出保持在明确的边界范围内。它充当您正常指令之上的"安全保护层"。',
      publishDate: '2026-03-26',
      dateModified: '2026-12-13',
      readTime: '阅读约13分钟',
      next_refresh_due: '2027-06-13',
      metaDescription: "负面提示词是什么：用\"不要\"规则限制词汇、话题和格式。含4类约束、示例、图像工具用法，以及规则被忽略时的处理办法。",
      primaryTerm: '消极提示法',
      seoTitle: '消极提示法完全指南：用4类禁止规则控制AI输出',
      educationalLevel: 'Intermediate',
      sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "核心要点", "items": ["负面提示词告诉模型要省略什么", "先说清想要什么，再加少量具体的\"不要\"规则", "Stable Diffusion界面和Midjourney可单独指定排除项；FLUX.2不支持", "规则被忽略时，改写成期望的行为", "在实际使用的模型上测试每条规则", "规则能降低风险，但不提供任何保证"]},
        whatIsNegativePrompting: { id: 'what-is-negative-prompting', snippets: [{"type": "in-one-sentence", "text": "负面提示词说明输出中不能出现什么；一些图像工具有专门的输入框，而语言模型反而可能被您点名的内容带偏。"}], title: '什么是消极提示法', content: ['**消极提示法是指在提示中添加明确的"不要做"规则，与您期望模型执行的内容并行。** 与其仅描述目标输出，您还需指定不要涉及的主题、语气、格式或常见错误。', '这些负面指令可涵盖：禁用词汇、不能涉及的内容类别、禁区观点或您不需要的特定风格（例如"不要使用笑话""不要用emoji"或"避免营销用语"）。消极规则越清晰，模型越容易保持对齐。'] },
        whyItMatters: { id: 'why-it-matters', title: '为什么消极提示法很重要', content: ['**消极提示法很重要，因为现实中的AI输出不仅受目标限制，更受品牌、法律、安全和质量约束的限制。** 一个好的结果通常是"准确且符合边界"，而不仅仅是"有用"。', '消极提示法帮助您：'], items: ['防止已经出现过的特定问题，如过度销售、臆断或不必要的免责声明。', '直接在提示中执行品牌和语气规则，例如避免行业术语或禁用形容词。', '减少人工编辑需求，因为许多常见修正都可通过明确的"不要"指导预先排除。'] },
        useNote: { content: ['正确使用消极提示法，可以将过去的错误转化为可复用的防护机制。'] },
        whatYouCanConstrain: { id: 'what-you-can-constrain', title: '消极提示法可以约束的内容类型', content: ['**您可以将消极提示法应用于内容、语气、结构和行为。** 关键是要足够具体，让模型清楚地知道要避免什么。', '常见的负面约束：'], items: ['内容：不能提供医学建议、不能提及竞争对手、不能给出法律结论。', '语气：不能使用"革命性""颠覆性"等夸大词汇、禁用emoji、避免讽刺语气。', '结构：不能添加前言部分、不能使用序号列表、不能包含总结。', '行为：不能编造数据统计、不能凭空猜测——当不确定时应明确表示。'] },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "正面指令与负面指令对比", "content": ["**正面指令指明方向，负面指令划定具体界限。** 只有禁令时，模型没有目标。"], "tableFormat": true, "columns": ["方式", "示例", "预期效果", "适用场景"], "rows": [{"方式": "仅正面", "示例": "\"写得清晰、具体、专业\"", "预期效果": "有方向，但已知错误可能重现", "适用场景": "尚无已知问题的新任务"}, {"方式": "仅负面", "示例": "\"不要含糊、不要术语、不要跑题\"", "预期效果": "没有写作目标", "适用场景": "很少适用"}, {"方式": "正面加少量负面", "示例": "\"以Y语气写X；不要包含Z\"", "预期效果": "有方向也有界限", "适用场景": "可重复的工作流"}, {"方式": "很长的禁令清单", "示例": "大量\"不要\"，缺少方向", "预期效果": "规则冲突、回答过度谨慎", "适用场景": "改写为正面指令"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "模型忽略\"不要\"规则时怎么办", "content": ["**把被忽略的规则改写成想要的结果，然后重新测试。** 下表可帮助查找原因。"], "tableFormat": true, "columns": ["现象", "可能原因", "可尝试的做法"], "rows": [{"现象": "禁用词仍然出现", "可能原因": "点名会让它留在上下文中", "可尝试的做法": "描述希望使用的措辞"}, {"现象": "格式禁令被忽略", "可能原因": "只写了禁止项", "可尝试的做法": "指明格式：\"请用段落书写\""}, {"现象": "长对话中规则失效", "可能原因": "规则位置太靠前或规则太多", "可尝试的做法": "放入系统提示并缩短清单"}, {"现象": "图片出现了排除的物体", "可能原因": "主提示中提到了该物体", "可尝试的做法": "使用负面输入，或描述场景时不提它"}, {"现象": "回答变得过度谨慎", "可能原因": "禁令过宽或过多", "可尝试的做法": "缩小每条规则范围并说明理由"}]},
    imageTools: {"id": "image-generators", "title": "图像生成工具中的负面提示词", "content": ["**能否使用负面提示词取决于图像工具。** 请查阅所用工具和模型版本的文档。", "常见起步词：blurry, low resolution, watermark, signature, text, extra fingers, cropped。只添加实际看到的缺陷；PromptQuorum未测试过该清单。"], "tableFormat": true, "columns": ["工具", "负面输入方式", "示例"], "rows": [{"工具": "Stable Diffusion界面", "负面输入方式": "单独的负面提示词框", "示例": "blurry, watermark, extra fingers"}, {"工具": "Midjourney", "负面输入方式": "`--no` 参数", "示例": "a harbor at dawn --no boats, text"}, {"工具": "Vertex AI上的Imagen", "负面输入方式": "部分旧模型的遗留字段", "示例": "negativePrompt: \"pepperoni\""}, {"工具": "FLUX.2", "负面输入方式": "不支持", "示例": "用\"sharp focus\"代替\"not blurry\""}, {"工具": "能画图的聊天工具", "负面输入方式": "在提示中用日常语言", "示例": "桌面干净、空无一物的书桌"}]},
        combiningNote: { content: ['将正面和负面指导结合，可以显著提高提示的精确性和有效性。'] },
        example: { id: 'example', title: '案例：不使用vs使用消极提示法的对比', content: ['**通过对比通用提示与编码明确"不要"规则的提示，消极提示法的效果就变得清晰了。** 以下是一个针对中国市场的产品描述案例。', '**【弱提示】**', '"为我们的新分析仪表板写一份产品描述。"', '**【好提示】**', '"您是一名B2B产品营销经理，面向国内大中型企业服务。任务：为我们的新数据分析仪表板撰写产品描述，目标受众是互联网和制造业的运营总监。约束条件（消极提示）：不能使用"革命性""突破性""AI赋能"等营销夸大词汇。不能提及竞争对手或进行产品对比。不能承诺未来功能——仅描述现有功能。字数不超过180字。格式要求：1个简洁概览段落+3个核心优势要点。"', '这个"好"提示版本将已知陷阱（营销言语、过度承诺、产品对标）直接编码进指令中，大幅减少了人工修改的必要。'] },
        whenToUse: { id: 'when-to-use', title: '何时使用消极提示法', content: ['**当您有明确的例子说明绝对不想看到的输出时，就应该使用消极提示法。** 它在需要重复执行、容易出现相同错误的工作流中特别有效。', '典型应用场景：'], items: ['客户沟通——语气、声明和承诺必须遵守严格规范。', '受管制领域（金融、医疗、法律）——必须避免特定类型的建议或措辞。', '内部文档或报告——不能包含机密内容、个人数据或未经证实的观点。', '对外内容——需避免敏感话题、政治观点或争议性表述。'] },
        productionNote: { content: ['对于快速、低风险的试验，消极提示法可保持简洁。随着提示逐步进入生产环境，您的"不要"规则列表通常会不断扩展。'] },
        inPromptQuorum: { title: 'PromptQuorum中的消极提示法', content: ['**PromptQuorum是一个多模型AI调度工具，可将消极提示法内置于可复用的框架中，而无需每次重新编写。** 您可以定义一次标准的负面约束，然后将其附加到多个任务中。', 'PromptQuorum让您能够：'], items: ['向SPECS（范围-目标-案例-约束-说明）、RTF或CRAFT等框架添加消极提示模块（如"禁用词""禁止内容""风格限制"），确保始终应用这些规则。', '为您的品牌或团队维护共享的"不要"规则列表，确保所有提示和模型中的防护机制保持一致。', '在不同模型上运行相同的负面约束提示，查看哪个模型最好地遵守您的边界限制。'] },
        pqConversion: { content: ['通过将消极提示法视为提示架构的组成部分，PromptQuorum帮助您将过往错误转化为持久可复用的约束条件。'] },
        practicalSuggestions: { title: '实用建议：在中国商业环境中的应用', content: ['消极提示法在国内商业场景中特别有价值。以下是几个务实的建议，帮助您在SaaS、电商、金融科技和供应链等领域有效应用：'], items: ['在SaaS销售描述中：禁用"最先进""全球领先"等绝对化表述。使用"支持""可以帮助"等更保守的措辞，符合国内消费者预期。', '在电商文案中：不能涉及"包治百病"等医疗声称、避免"国外品质"暗示、禁用虚假折扣承诺。', '在金融内容中：不能给出个人投资建议、避免"稳赚不赔"表述、必须清晰标注风险信息。', '在供应链和企业服务中：不能夸大效率提升比例（如"提升300%"）、避免未经验证的案例数字、明确标注假设条件。', '在API文档和开发者指南中：禁止模糊的技术描述、要求所有性能声明必须附带基准数据、避免与开源项目的不当对标。'] },
        howToStart: { id: 'how-to-use', title: '如何开始使用消极提示法', numberedItems: ['**第一步：列出您不要的具体内容——特定词汇、语气、风格或做法。** 例如：不使用营销术语、不做虚假承诺、不提及竞争对手品牌。', '**第二步：用明确的禁止性语言表述规则——"不要""必须不""永远不要"。** 模糊的表述如"尽量避免"效果较差。应该直接说："永远不要使用"颠覆""改变游戏规则"或"AI赋能"这样的词。"', '**第三步：提供反面案例——展示给模型看您明确不要什么样的输出。** 例如："不要这样写：\'用我们的AI方案突飞猛进。\'不要这样：\'我们的尖端平台采用机器学习。\'应该这样：[给出正面范文]。"', '**第四步：正负指导相结合——不仅说要避免什么，还要说做什么。** 例如："不要用营销语言。改为专注于具体、可量化的业务收益。"', '**第五步：适度使用消极提示——过多的禁止规则可能混淆模型。** 正面指导（"用清晰、专业的技术语言"）通常比严苛的禁令（"不要含糊、不要简化、不要遗漏细节"）更有效。要在两者之间找到平衡。'] },
        implementationChecklist: { title: '实施清单：确保消极提示法有效执行', content: ['为了确保消极提示法真正有效，建议按照以下清单逐项检查：'], items: ['□ 列出过去出现过至少2-3次的具体错误或不符合预期的输出。', '□ 将这些错误翻译成明确的"不要"规则，用中文直接、无歧义地表述。', '□ 对每条规则提供至少一个反面例子（错误的做法）和一个正面例子（正确的做法）。', '□ 在提示中同时包含3-5条正面指导（您期望看到的做法）。', '□ 在生产前用2-3个实际工作任务测试这些规则，验证模型的遵守程度。', '□ 定期回顾输出结果，如发现新的错误模式，及时补充和更新"不要"规则。'] },
        calloutBoxes: {
          title: '重点提示',
          id: 'callouts',
          callouts: [
            {
              type: 'warning',
              label: '护栏不等于制度',
              text: '负面提示词是一种技术手段，不能替代制度。它能防止部分失误，但无法取代人的判断、法务审查或合规流程。请把它当作多层防护中的一层，而不是唯一一层。',
            },
            {
              type: 'pro-tip',
              label: '每条"不要"都要配一条"改为这样做"',
              text: '孤立的否定会让模型困惑（"不要含糊"）。成对的否定则能给出方向（"不要含糊；请给出具体的日期、数字和示例"）。每条约束配上正面替代方案后效果都更好。',
            },
            {
              type: 'key-point',
              label: "清单保持简短",
              text: "先从3–5条具体约束开始。长清单容易相互矛盾或让回答过度谨慎。请测试模型实际遵守哪些规则。",
            },
            {
              type: 'did-you-know',
              label: "可复用规则便于审查",
              text: "对品牌、法律和安全规则做版本管理，可以说明使用了哪些指令，但不能证明输出遵守了它们。",
            },
          ],
        },
        commonMistakes: {
          title: '负面提示词的常见错误',
          id: 'common-mistakes',
          mistakes: [
            {
              mistake: '写了过多负面约束',
              problem: "禁令清单过长会更难遵守，规则之间或与任务之间还可能冲突。",
              fix: '每条提示词限制在3–5条聚焦的约束内。把相关规则合并："绝不使用夸大词汇（颠覆、革命性、划时代）"算作一条约束。',
            },
            {
              mistake: '只给否定却不给正面替代方案',
              problem: '只说"不要含糊"，却不说"改为给出具体日期和数字"，会让模型只能靠猜。',
              fix: '始终成对给出："不要使用含糊的表述。请改为写出具体的日期、数字或可衡量的结果。"',
            },
            {
              mistake: '使用语气偏软的否定表述',
              problem: "\"尽量避免\"或\"可以的话\"可能被理解为可选。",
              fix: "用明确措辞（\"不要\"\"绝不\"）写出规则并说明理由，无需喊叫或威胁。",
            },
            {
              mistake: '设置无法达成的约束',
              problem: '在必须做对比时却要求"绝不提及竞争对手"，会造成不可能实现的预期。',
              fix: '让约束具体且现实。示例："不要点名竞争对手；改为描述其能力。"',
            },
            {
              mistake: '没有跨模型测试约束',
              problem: 'GPT、Claude和Gemini对约束的敏感度不同。在一个模型上完美生效的约束，在另一个模型上可能被忽略或过度执行。',
              fix: '在所有目标模型上测试你的负面提示词。记录各模型的遵守差异。必要时为每个模型分别调整约束。',
            },
          ],
        },
        faqSection: {
          id: 'faq',
          title: '常见问题',
          faqs: [
        {
              q: '什么是消极提示法？',
              a: '消极提示法是指在提示中与正面指令并列添加明确的"不要做"规则。这些规则可约束内容（不提供医学建议）、语气（不使用夸大词汇）、结构（不加前言）或行为（不能编造数据）。每条规则都相当于一道防护栏，用于预防已知的失败模式。',
            },
        { q: "AI中的负面约束（负面提示词）是什么？", a: "负面约束是提示中明确的\"不要\"规则，用于限制内容、风格、结构或行为，例如不使用某些词、不提竞争对手或不编造数据。" },
        {
              q: '消极提示法适用于所有AI模型吗？',
              a: "可以。GPT、Claude和Gemini模型都可以使用\"不要\"规则，但没有模型能每次全部遵守。Anthropic建议说明要做什么，而不是不要做什么。请在所用版本上测试。",
            },
        {
              q: '一个提示中应该使用多少条消极约束？',
              a: '每个提示建议限制在3-5条以内。超过5-6条可能使模型产生混淆，导致约束被忽略或输出过度谨慎。可将相关规则归并为一条，例如"禁止使用夸大词汇（颠覆性、革命性、改变游戏规则）"算作一条约束。',
            },
        {
              q: '消极提示法与内容过滤相同吗？',
              a: "不同。内容过滤是在生成之后检查并拦截输出；负面提示词是事先告诉模型要避免什么，可以减少不需要的内容，但不会拦截。两者可以结合使用。",
            },
        { q: "负面提示词能满足合规要求吗？", a: "\"不要\"规则可以减少不需要的内容，但无法保证，也不代表系统符合《个人信息保护法》或其他法律。还应配合输出检查、访问控制、合同与法律审查。本文不构成法律意见。" },
        { q: "负面提示词与少样本示例结合会怎样？", a: "两者互补：示例展示目标，少量\"不要\"规则排除已知错误。请确认示例没有违反规则。" },
        { q: "创意任务可以使用负面提示词吗？", a: "可以，例如排除陈词滥调、某种叙事结构或比喻。清单要短，给模型留出变化空间。" },
        { q: "负面提示词能防止幻觉吗？", a: "对特定情况有帮助，例如\"不确定时请说明，不要猜测\"。它不能消除风险，重要事实需核对来源。" },
        { q: "文本AI和图像AI的负面提示词有区别吗？", a: "不同。部分图像工具可单独指定排除项：Stable Diffusion界面有负面提示词框，Midjourney有--no；FLUX.2等则不支持。在文本模型中，规则就是提示词的一部分。" },
        { q: "如何测试负面约束是否有效？", a: "多次运行同一提示，检查排除项是否出现，并在每个模型上重复。若某条规则无效，改写成想要的结果。" },
        { q: "大型团队常见的问题有哪些？", a: "规则相互矛盾、无人删除的过时禁令、各团队版本不一。请维护一份版本化清单并记录每条规则的原因。" },
        { q: "判断对错：告诉AI不要做什么是优化输出最有效的方法？", a: "作为通则是错的。先说明想要什么，再针对已知错误添加\"不要\"规则并给出替代做法。" },
      ],
        },
        relatedReading: {
          title: '延伸阅读',
          id: 'related-reading',
          items: [
            { title: '提示词注入与安全', url: '/zh/prompt-engineering/prompt-injection-and-security' },
            { title: '受约束的提示词', url: '/zh/prompt-engineering/constrained-prompting' },
            { title: '如何跨模型测试提示词', url: '/zh/prompt-engineering/how-to-test-prompts-across-models' },
            { title: '单步提示词方法', url: '/zh/prompt-engineering/the-single-step-prompt-method' },
          ],
        },
        sources: {
          title: '来源',
          id: 'sources',
          items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — 提示技术综述", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — 让模型回避话题的研究", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — 厂商建议：说明要做什么", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — 厂商提示工程指南", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — Imagen中的负面提示词（遗留功能）", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — 负面提示词框的原理", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX不支持负面提示词", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — --no 参数"],
        },
      },
    },
  ko: {
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
  designSkin: 'hub',
    heroImage: '/images/negative-prompting-overview-hero-ko.webp',
  title: '네거티브 프롬프팅: AI에게 하지 말아야 할 것을 알려주십시오',
  intro: '네거티브 프롬프팅은 모델이 반드시 피해야 할 것—내용, 스타일, 구조 또는 동작—을 명시하여 출력이 명확한 경계 안에 머물도록 하는 기법입니다. 일반 지시문 위에 "가드레일 레이어"로 작동합니다.',
  seoTitle: '네거티브 프롬프팅 2026: 잘못된 AI 출력을 방지하십시오',
  metaDescription: '네거티브 프롬프팅은 AI에게 피해야 할 것을 알려줍니다: 내용, 스타일, 구조, 동작. 원하지 않는 출력을 방지하십시오. 프롬프트 예시가 포함된 전체 기법 가이드.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13분 읽기',
  next_refresh_due: '2027-06-13',
  educationalLevel: 'Intermediate',
  audience: 'AI 가드레일을 구축하는 개발자, 콘텐츠 팀 및 엔터프라이즈 프롬프트 엔지니어',
  primaryTerm: '네거티브 프롬프팅',
  aboutTopics: ['네거티브 프롬프팅', '프롬프트 엔지니어링', 'AI 가드레일'],
  leadAnswerBlock: '**네거티브 프롬프팅이란 프롬프트에 명시적인 "금지" 규칙을 추가하는 것을 의미합니다: 내용, 스타일, 구조, 동작을 제한합니다. 지금까지 경험한 모든 AI 실패 사례는 영구적인 가드레일이 될 수 있습니다. 가장 엄밀한 프롬프트 명세를 위해 3~5개의 명확한 네거티브 제약을 긍정적인 지시문과 함께 사용하십시오.**',
  quickFacts: ["네거티브 프롬프팅은 내용, 스타일, 구조, 동작의 4가지 차원을 다룹니다", "\"하지 마십시오\" 규칙은 대신 할 일을 함께 알려줄 때 더 효과적입니다", "구체적인 규칙 3~5개로 시작하십시오. 경험칙이며 측정된 한계가 아닙니다", "규칙은 평이하게 쓰면 되며 대문자나 위협 표현은 필요 없습니다", "일부 이미지 도구에는 별도의 네거티브 입력란이 있지만, 텍스트 모델은 프롬프트의 단어만 받습니다", "PromptQuorum 프레임워크에는 재사용 가능한 \"금지\" 블록을 저장할 수 있습니다", "\"금지\" 규칙은 컴플라이언스나 보안 통제 수단이 아니므로 출력을 확인하십시오"],
  toc: [{"label": "핵심 내용", "anchor": "key-takeaways"}, {"label": "네거티브 프롬프팅이란", "anchor": "what-is-negative-prompting"}, {"label": "네거티브 프롬프팅이 중요한 이유", "anchor": "why-it-matters"}, {"label": "네거티브 프롬프트로 제한할 수 있는 것", "anchor": "what-you-can-constrain"}, {"label": "긍정 지시와 네거티브 지시 비교", "anchor": "negative-vs-positive"}, {"label": "모델이 \"금지\" 규칙을 무시할 때", "anchor": "model-compliance"}, {"label": "이미지 생성 도구의 네거티브 프롬프트", "anchor": "image-generators"}, {"label": "예시: 네거티브 프롬프팅 전후 비교", "anchor": "example"}, {"label": "네거티브 프롬프팅 사용 시기", "anchor": "when-to-use"}, {"label": "네거티브 프롬프팅 사용 방법", "anchor": "how-to-use"}, {"label": "네거티브 프롬프팅의 일반적인 실수", "anchor": "common-mistakes"}, {"label": "자주 묻는 질문", "anchor": "faq"}, {"label": "출처", "anchor": "sources"}],
  sections: {
    tldr: {"isTldr": true, "id": "key-takeaways", "title": "핵심 내용", "items": ["네거티브 프롬프트는 모델에게 무엇을 빼야 하는지 알려주는 지시입니다", "먼저 원하는 것을 말하고 구체적인 금지 규칙을 몇 개만 더하십시오", "Stable Diffusion 인터페이스와 Midjourney는 제외 항목을 따로 받지만 FLUX.2는 지원하지 않습니다", "규칙이 무시되면 원하는 동작으로 바꿔 쓰십시오", "실제 사용하는 모델에서 규칙을 테스트하십시오", "규칙은 위험을 줄이지만 아무것도 보장하지 않습니다"]},
    whatIsNegativePrompting: {
      id: 'what-is-negative-prompting',
      title: '네거티브 프롬프팅이란',
      snippets: [
        { type: 'in-one-sentence', text: "네거티브 프롬프팅은 결과물에 포함되면 안 되는 것을 지정합니다. 일부 이미지 도구에는 전용 입력란이 있지만, 언어 모델은 지목한 대상에 오히려 끌릴 수 있습니다." },
        { type: 'in-plain-terms', text: '모델에게 "가격은 언급하지 마세요"라고 말하는 것은 분홍 코끼리를 떠올리지 말라고 부탁하는 것과 같습니다. 이미지 도구에는 제외 항목을 넣는 실제 입력란이 있지만, 텍스트 모델에게는 그저 단어로 보일 뿐입니다. 대신 원하는 것을 말씀하십시오.' },
      ],
      content: [
        '**네거티브 프롬프팅이란 모델에게 원하는 것을 지시하는 것과 함께 프롬프트에 명시적인 "금지" 규칙을 추가하는 것을 의미합니다.** 목표 출력만 설명하는 대신, 원하지 않는 주제, 어조, 형식 또는 실수도 지정합니다.',
        '이러한 네거티브 지시문은 금지 문구, 금지 콘텐츠 범주, 허용되지 않는 의견 또는 단순히 원하지 않는 스타일(예: "농담 금지", "이모지 금지", "과장 표현 피하기")을 다룰 수 있습니다. "금지" 규칙이 명확할수록 모델이 정렬을 유지하기 쉬워집니다.',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: '네거티브 프롬프팅이 중요한 이유',
      content: [
        '**네거티브 프롬프팅이 중요한 이유는 실제 출력이 목표뿐만 아니라 한계—브랜드, 법적, 안전 및 품질 제약—에 의해서도 제한되기 때문입니다.** 좋은 결과는 종종 "단순히 유용한" 것이 아니라 "정확하고 경계 내에" 있는 것입니다.',
        '네거티브 지시문은 다음에 도움이 됩니다:',
      ],
      items: [
        '과장 판매, 추측 또는 원치 않는 면책 조항과 같이 이미 경험한 특정 실패 모드를 방지합니다.',
        '전문 용어 또는 금지된 형용사 사용 회피와 같은 브랜드 및 어조 규칙을 프롬프트에 직접 적용합니다.',
        '명확한 "금지" 지침으로 많은 일반적인 수정 사항을 사전에 방지하여 수동 편집을 줄입니다.',
      ],
    },
    useNote: {
      content: [
        '잘 활용하면, 네거티브 프롬프팅은 이전 실수를 재사용 가능한 가드레일로 전환합니다.',
      ],
    },
    whatYouCanConstrain: {
      id: 'what-you-can-constrain',
      title: '네거티브 프롬프트로 제한할 수 있는 것',
      content: [
        '**네거티브 프롬프팅을 내용, 스타일, 구조 및 동작에 적용할 수 있습니다.** 목표는 모델이 정확히 무엇을 피해야 하는지 알 수 있을 만큼 구체적이어야 한다는 것입니다.',
        '일반적인 네거티브 제약:',
      ],
      items: [
        '내용: "의료 조언을 포함하지 마십시오", "경쟁사를 언급하지 마십시오", "법적 결론을 제공하지 마십시오".',
        '스타일: "혁명적" 또는 "게임 체인저"와 같은 과장 표현을 사용하지 마십시오", "이모지 금지", "빈정거림 피하기".',
        '구조: "서론 섹션을 추가하지 마십시오", "번호 목록을 사용하지 마십시오", "결론을 포함하지 마십시오".',
        '동작: "통계를 날조하지 마십시오", "확실하지 않으면 추측하는 대신 확실하지 않다고 말하십시오".',
      ],
    },
    negativeVsPositiveTable: {"id": "negative-vs-positive", "title": "긍정 지시와 네거티브 지시 비교", "content": ["**긍정 지시는 방향을, 네거티브 지시는 구체적인 한계를 정합니다.** 금지만 있으면 모델에게 목표가 없습니다."], "tableFormat": true, "columns": ["방식", "예시", "예상 결과", "적합한 경우"], "rows": [{"방식": "긍정만", "예시": "\"명확하고 구체적이며 전문적으로 작성\"", "예상 결과": "방향은 있으나 알려진 실수가 재발 가능", "적합한 경우": "알려진 문제가 없는 새 작업"}, {"방식": "네거티브만", "예시": "\"모호함, 전문 용어, 주제 이탈 금지\"", "예상 결과": "작성 목표가 없음", "적합한 경우": "거의 권장하지 않음"}, {"방식": "긍정 + 소수의 네거티브", "예시": "\"Y 어조로 X 작성, Z 제외\"", "예상 결과": "방향과 명확한 한계", "적합한 경우": "반복 업무"}, {"방식": "긴 금지 목록", "예시": "금지는 많고 방향은 적음", "예상 결과": "규칙 충돌과 지나친 조심", "적합한 경우": "긍정 지시로 다시 작성"}]},
    modelComplianceTable: {"id": "model-compliance", "title": "모델이 \"금지\" 규칙을 무시할 때", "content": ["**무시된 규칙을 원하는 결과로 바꿔 쓴 뒤 다시 테스트하십시오.** 아래 표로 원인을 찾으십시오."], "tableFormat": true, "columns": ["증상", "가능한 원인", "시도할 방법"], "rows": [{"증상": "금지한 단어가 계속 나옴", "가능한 원인": "단어를 언급해 맥락에 남음", "시도할 방법": "원하는 표현을 설명"}, {"증상": "형식 금지가 무시됨", "가능한 원인": "금지만 제시함", "시도할 방법": "형식 지정: \"문단으로 작성하십시오\""}, {"증상": "긴 대화에서 규칙이 약해짐", "가능한 원인": "규칙이 멀리 있거나 너무 많음", "시도할 방법": "시스템 프롬프트에 두고 목록 축소"}, {"증상": "이미지에 제외한 대상이 나옴", "가능한 원인": "본 프롬프트에 대상을 언급함", "시도할 방법": "네거티브 입력란 사용 또는 대상 없이 묘사"}, {"증상": "답변이 지나치게 조심스러움", "가능한 원인": "금지가 넓거나 많음", "시도할 방법": "규칙 범위를 좁히고 이유 설명"}]},
    imageTools: {"id": "image-generators", "title": "이미지 생성 도구의 네거티브 프롬프트", "content": ["**네거티브 프롬프트 사용 가능 여부는 이미지 도구에 따라 다릅니다.** 사용하는 도구와 모델 버전의 문서를 확인하십시오.", "자주 쓰는 네거티브 프롬프트 모음: blurry, low resolution, watermark, signature, text, extra fingers, cropped. 실제로 나타나는 결함만 추가하십시오. PromptQuorum은 이 목록을 테스트하지 않았습니다."], "tableFormat": true, "columns": ["도구", "네거티브 입력 방식", "예시"], "rows": [{"도구": "Stable Diffusion 인터페이스", "네거티브 입력 방식": "별도의 네거티브 프롬프트 입력란", "예시": "blurry, watermark, extra fingers"}, {"도구": "Midjourney", "네거티브 입력 방식": "`--no` 파라미터", "예시": "a harbor at dawn --no boats, text"}, {"도구": "Vertex AI의 Imagen", "네거티브 입력 방식": "일부 이전 모델의 레거시 필드", "예시": "negativePrompt: \"pepperoni\""}, {"도구": "FLUX.2", "네거티브 입력 방식": "지원하지 않음", "예시": "\"not blurry\" 대신 \"sharp focus\""}, {"도구": "이미지를 만드는 채팅 도구", "네거티브 입력 방식": "프롬프트에 일상 언어로 작성", "예시": "깨끗하고 비어 있는 책상"}]},
    combiningNote: {
      content: [
        '긍정적인 지시문과 네거티브 지시문을 결합하면 훨씬 엄밀한 프롬프트 명세를 얻을 수 있습니다.',
      ],
    },
    example: {
      id: 'example',
      title: '예시: 네거티브 프롬프팅 전후 비교',
      content: [
        '**네거티브 프롬프팅의 효과는 일반적인 프롬프트와 명시적인 "금지" 규칙을 인코딩한 프롬프트를 비교할 때 명확해집니다.** 다음은 제품 설명 예시입니다.',
        '**[나쁜 프롬프트]**',
        '"새로운 분석 대시보드에 대한 제품 설명을 작성하십시오."',
        '**[좋은 프롬프트]**',
        '"당신은 B2B 제품 마케터입니다. 과제: 운영 관리자를 대상으로 한 새로운 분석 대시보드의 제품 설명을 작성하십시오. 제약 사항(네거티브 프롬프팅): "혁명적", "파괴적" 또는 "게임 체인저"와 같은 과장 표현을 사용하지 마십시오. 경쟁사를 언급하거나 다른 도구와 비교하지 마십시오. 미래 기능을 약속하지 마십시오; 오늘 존재하는 것만 설명하십시오. 180단어를 초과하지 마십시오. 출력 형식: 개요를 위한 1개의 짧은 단락, 그 다음 핵심 이점을 위한 3개의 글머리 기호."',
        '"좋은" 버전은 알려진 함정(과장, 추측, 비교)을 지시문에 직접 인코딩하여 수동 정리의 필요성을 줄입니다.',
      ],
    },
    whenToUse: {
      id: 'when-to-use',
      title: '네거티브 프롬프팅 사용 시기',
      content: [
        '**다시는 보고 싶지 않은 것에 대한 명확한 예시가 있을 때마다 네거티브 프롬프팅을 사용해야 합니다.** 같은 실수가 계속 반복되는 반복 가능한 워크플로에서 특히 유용합니다.',
        '일반적인 사용 사례:',
      ],
      items: [
        '어조, 주장 및 약속이 엄격한 지침 내에 머물러야 하는 고객 커뮤니케이션.',
        '특정 종류의 조언이나 표현을 피해야 하는 규제 맥락(금융, 건강, 법률).',
        '기밀 세부 정보, 개인 데이터 또는 추측을 포함하지 않아야 하는 내부 문서 또는 보고서.',
        '민감한 주제, 정치적 의견 또는 논란이 되는 언어를 피하고 싶은 공개 콘텐츠.',
      ],
    },
    productionNote: {
      content: [
        '빠르고 위험이 낮은 실험의 경우 네거티브 프롬프팅을 가볍게 유지할 수 있습니다. 프롬프트가 프로덕션 워크플로로 성숙함에 따라 "금지" 규칙 목록은 일반적으로 늘어납니다.',
      ],
    },
    inPromptQuorum: {
      title: 'PromptQuorum에서의 네거티브 프롬프팅',
      content: [
        '**PromptQuorum은 네거티브 프롬프팅을 매번 재입력하는 대신 재사용 가능한 프레임워크에 내장할 수 있는 멀티 모델 AI 디스패치 도구입니다.** 표준 네거티브 제약을 한 번 정의하고 많은 작업에 첨부할 수 있습니다.',
        'PromptQuorum에서 다음을 수행할 수 있습니다:',
      ],
      items: [
        '네거티브 프롬프팅 블록(예: "금지 문구", "금지 콘텐츠", "스타일 제한")을 SPECS, RTF 또는 CRAFT와 같은 프레임워크에 추가하여 항상 적용되도록 합니다.',
        '브랜드나 팀을 위한 "금지" 규칙의 공유 목록을 유지하여 모든 프롬프트와 모델에서 일관된 가드레일을 보장합니다.',
        '다양한 모델에서 동일한 네거티브 제약 프롬프트를 실행하여 어느 제공업체가 경계를 가장 잘 준수하는지 확인합니다.',
      ],
    },
    pqConversion: {
      content: [
        '네거티브 프롬프팅을 프롬프트 아키텍처의 일부로 취급함으로써, PromptQuorum은 과거의 실수를 지속 가능하고 재사용 가능한 제약으로 전환하는 데 도움을 줍니다.',
      ],
    },
    howToStart: {
      id: 'how-to-use',
      title: '네거티브 프롬프팅 사용 방법',
      numberedItems: [
        '**출력에서 원하지 않는 것을 파악하십시오: 특정 단어, 어조, 스타일 또는 접근 방식.** 예시: \'마케팅 전문 용어를 사용하지 마십시오. 약속을 하지 마십시오. 경쟁사를 언급하지 마십시오.\'',
        '**\'do not\', \'must not\', \'never\' 언어를 사용하여 네거티브를 명시적으로 표현하십시오.** \'가능하면 피하십시오\'와 같은 부드러운 네거티브는 덜 효과적입니다. 직접적으로 말하십시오: \'Never use the words "disrupt," "game-change," or "AI-powered."\'',
        '**네거티브 예시를 제공하십시오: 명시적으로 원하지 않는 것을 모델에게 보여주십시오.** 예시: \'이렇게 쓰지 마십시오: "AI 솔루션으로 폭발적인 성장을 잠금 해제하십시오." 이렇게 쓰지 마십시오: "첨단 플랫폼은 머신 러닝을 사용합니다." 이렇게 쓰십시오: [긍정적 예시 제공].\'',
        '**긍정적 지침과 네거티브 지침을 결합하십시오.** 피해야 할 것만 말하지 말고, 대신 무엇을 해야 하는지도 말하십시오. 예시: \'과장 언어를 사용하지 마십시오. 대신 구체적이고 측정 가능한 이점에 집중하십시오.\'',
        '**네거티브 프롬프팅을 아껴 사용하십시오 — 때로는 모델을 혼란시킬 수 있습니다.** 긍정적 지침(\'명확하고 기술적으로 작성하십시오\')이 강한 네거티브(\'모호하지 마십시오, 단순화하지 마십시오, 세부 사항을 생략하지 마십시오\')보다 효과적인 경우가 많습니다. 두 가지 접근 방식을 균형 있게 사용하십시오.',
      ],
    },
    calloutBoxes: {
      title: '핵심 참고 사항',
      id: 'callouts',
      callouts: [
        {
          type: 'warning',
          label: '가드레일은 정책이 아닙니다',
          text: '네거티브 프롬프팅은 기술적 제어이지, 정책의 대체물이 아닙니다. 일부 실패를 방지하지만 인간의 판단, 법적 검토 또는 컴플라이언스 프로세스를 대체할 수 없습니다. 유일한 레이어가 아닌 여러 레이어 중 하나로 사용하십시오.',
        },
        {
          type: 'pro-tip',
          label: '모든 "금지"에 "대신 이렇게 하십시오"를 짝짓기',
          text: '짝이 없는 네거티브는 모델을 혼란시킵니다("모호하게 하지 마십시오"). 짝이 있는 네거티브는 모델을 안내합니다("모호하게 하지 마십시오; 날짜, 숫자 및 예시로 구체적으로 하십시오"). 모든 제약은 긍정적 대안이 있을 때 더 잘 작동합니다.',
        },
        {
          type: 'key-point',
          label: "목록은 짧게 유지하십시오",
          text: "구체적인 제약 3~5개로 시작하십시오. 긴 목록은 서로 충돌하거나 답변을 지나치게 조심스럽게 만들 수 있습니다. 어떤 규칙이 지켜지는지 테스트하십시오.",
        },
        {
          type: 'did-you-know',
          label: "재사용 규칙은 검토에 도움이 됩니다",
          text: "브랜드, 법률, 안전 규칙을 버전 관리하면 어떤 지시를 썼는지 보여줄 수 있습니다. 출력이 따랐다는 증명은 아닙니다.",
        },
      ],
    },
    commonMistakes: {
      title: '네거티브 프롬프팅의 일반적인 실수',
      id: 'common-mistakes',
      mistakes: [
        {
          mistake: '너무 많은 네거티브 제약 작성',
          problem: "금지 목록이 길면 지키기 어렵고, 규칙끼리 또는 작업과 충돌할 수 있습니다.",
          fix: '프롬프트당 3-5개의 집중된 제약으로 제한하십시오. 관련 규칙을 그룹화하십시오: "Never use hype words (disrupt, revolutionary, game-changing)"는 하나의 제약으로 계산됩니다.',
        },
        {
          mistake: '긍정적 대안 없이 네거티브 짝짓기',
          problem: '"모호하게 하지 마십시오" 대신 "구체적인 날짜와 숫자를 포함하십시오"를 말하지 않으면 모델이 추측하게 됩니다.',
          fix: '항상 짝짓기하십시오: "모호한 언어를 사용하지 마십시오. 대신 구체적인 날짜, 숫자 또는 측정 가능한 결과를 포함하십시오."',
        },
        {
          mistake: '부드러운 네거티브 언어 사용',
          problem: "\"가능하면 피하십시오\" 같은 표현은 선택 사항으로 읽힐 수 있습니다.",
          fix: "\"하지 마십시오\"라고 분명히 쓰고 이유를 덧붙이십시오. 강한 위협 표현은 필요 없습니다.",
        },
        {
          mistake: '달성 불가능한 제약 설정',
          problem: '"경쟁사를 절대 언급하지 마십시오"라는 요구가 비교가 필요한 경우 불가능한 기대를 만듭니다.',
          fix: '제약을 구체적이고 현실적으로 만드십시오. 예시: "경쟁사 이름을 대지 마십시오; 대신 역량을 참조하십시오."',
        },
        {
          mistake: '여러 모델에서 제약을 테스트하지 않음',
          problem: 'GPT, Claude 및 Gemini는 컴플라이언스 민감도가 다릅니다. 한 모델에서 완벽하게 작동하는 제약이 다른 모델에서는 무시되거나 과도하게 적용될 수 있습니다.',
          fix: '모든 대상 모델에서 네거티브 프롬프트를 테스트하십시오. 컴플라이언스 차이를 문서화하십시오. 필요한 경우 각 모델에 맞게 제약을 조정하십시오.',
        },
      ],
    },
    faqSection: {
      id: 'faq',
      title: '자주 묻는 질문',
      faqs: [
        {
          q: '네거티브 프롬프팅이란 무엇입니까?',
          a: '네거티브 프롬프팅이란 긍정적인 지시문과 함께 프롬프트에 명시적인 "금지" 규칙을 추가하는 것을 의미합니다. 이러한 규칙은 내용(의료 조언 금지), 스타일(과장 표현 금지), 구조(서론 금지) 또는 동작(데이터 날조 금지)을 제한합니다. 각 규칙은 알려진 실패 모드를 방지하는 가드레일로 작동합니다.',
        },
        {
          q: 'AI에서 네거티브 제약(네거티브 프롬프트)이란 무엇입니까?',
          a: '네거티브 제약 — 네거티브 프롬프트라고도 함 — 은 AI 프롬프트에 추가되는 명시적인 "금지" 규칙으로, 내용, 스타일, 구조 또는 동작을 제한합니다. 긍정적인 지시문과 함께 작동하여 모델 출력을 정의된 경계 내에 유지합니다. 예를 들어 특정 단어를 사용하지 않거나, 경쟁사를 언급하지 않거나, 통계를 날조하지 않도록 모델에 지시하는 것입니다.',
        },
        {
          q: '네거티브 프롬프팅은 모든 AI 모델에서 작동합니까?',
          a: "예. GPT, Claude, Gemini 모델에 \"금지\" 규칙을 사용할 수 있지만 모든 규칙을 항상 지키는 모델은 없습니다. Anthropic은 하지 말 것보다 할 것을 말하라고 권합니다. 사용하는 버전에서 테스트하십시오.",
        },
        {
          q: '네거티브 제약은 몇 개를 사용해야 합니까?',
          a: '프롬프트당 3-5개로 제한하십시오. 5-6개 이상은 모델을 혼란시키거나, 제약을 무시하거나, 과도하게 조심스러운 출력을 생성할 수 있습니다. 관련 규칙을 그룹화하십시오: "Never use hype words (disruptive, revolutionary, game-changing)"는 하나의 제약으로 계산됩니다.',
        },
        {
          q: '네거티브 프롬프팅은 콘텐츠 필터링과 같습니까?',
          a: "아닙니다. 콘텐츠 필터링은 생성된 출력을 검사해 차단합니다. 네거티브 프롬프팅은 피할 것을 미리 알려주므로 원치 않는 출력을 줄일 수 있지만 차단하지는 않습니다. 두 방법은 함께 쓸 수 있습니다.",
        },
        {
          q: '컴플라이언스(GDPR, HIPAA)에 네거티브 프롬프팅을 사용할 수 있습니까?',
          a: "\"금지\" 규칙은 원치 않는 내용을 줄일 수 있지만 보장하지 않으며, 개인정보 보호법 등 법령 준수를 의미하지 않습니다. 출력 점검, 접근 통제, 계약, 법률 검토를 함께 하십시오. 법률 자문이 아닙니다.",
        },
        {
          q: '네거티브 프롬프팅을 퓨샷 예시와 결합하면 어떻게 됩니까?',
          a: "서로 보완합니다. 예시는 목표를 보여주고 몇 가지 금지 규칙은 알려진 실수를 제외합니다. 예시가 규칙을 어기지 않는지 확인하십시오.",
        },
        { q: "창의적인 작업에도 사용할 수 있습니까?", a: "예. 진부한 표현, 특정 이야기 구조나 비유를 제외할 수 있습니다. 모델이 다양하게 쓸 수 있도록 목록을 짧게 유지하십시오." },
        { q: "네거티브 프롬프팅이 환각 방지에 도움이 됩니까?", a: "\"확실하지 않으면 추측하지 말고 말하십시오\"처럼 특정 경우에는 도움이 됩니다. 위험을 없애지는 못하므로 중요한 사실은 확인하십시오." },
        { q: "텍스트 AI와 이미지 AI에서 다릅니까?", a: "예. 일부 이미지 도구는 제외 항목을 따로 받습니다. Stable Diffusion 인터페이스에는 네거티브 입력란이, Midjourney에는 --no가 있습니다. FLUX.2처럼 없는 도구도 있습니다. 텍스트 모델에서는 규칙이 프롬프트의 일부입니다." },
        { q: "네거티브 제약이 작동하는지 어떻게 테스트합니까?", a: "같은 프롬프트를 여러 번 실행해 제외 항목을 확인하고 모델마다 반복하십시오. 실패한 규칙은 원하는 결과로 다시 쓰십시오." },
        { q: "큰 팀에서 흔한 문제는 무엇입니까?", a: "서로 모순되는 규칙, 아무도 지우지 않는 오래된 금지, 팀마다 다른 사본입니다. 버전 관리되는 목록을 두고 규칙의 이유를 기록하십시오." },
        { q: "참 또는 거짓: AI에게 하지 말 것을 알려주는 것이 출력을 다듬는 가장 효과적인 방법입니까?", a: "일반 원칙으로는 거짓입니다. 먼저 원하는 것을 말하고, 알려진 실수에만 금지 규칙과 대안을 추가하십시오." },
      ],
    },
    relatedReading: {
      title: '관련 읽기',
      id: 'related-reading',
      items: [
        { title: '프롬프트 인젝션 및 보안', url: '/ko/prompt-engineering/prompt-injection-and-security' },
        { title: '제약된 프롬프팅', url: '/ko/prompt-engineering/constrained-prompting' },
        { title: '여러 모델에서 프롬프트를 테스트하는 방법', url: '/ko/prompt-engineering/how-to-test-prompts-across-models' },
        { title: '단일 단계 프롬프트 방법', url: '/ko/prompt-engineering/the-single-step-prompt-method' },
      ],
    },
    sources: {
      title: '출처',
      id: 'sources',
      items: ["Schulhoff, S., et al. (2024). \"The Prompt Report\". [arXiv:2406.06608](https://arxiv.org/abs/2406.06608) — 프롬프트 기법 종합 조사", "Castricato, L., et al. (2024). \"Suppressing Pink Elephants with Direct Principle Feedback\". [arXiv:2402.07896](https://arxiv.org/abs/2402.07896) — 특정 주제 회피 연구", "Anthropic. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — 공급사 지침: 할 일을 말하기", "OpenAI. [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — 공급사 프롬프트 가이드", "Google Cloud. [Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt) — Imagen의 네거티브 프롬프트(레거시)", "AUTOMATIC1111. [Negative prompt wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Negative-prompt) — 네거티브 입력란의 작동 방식", "Black Forest Labs. [Working without negative prompts](https://docs.bfl.ai/guides/prompting_guide_t2i_negative) — FLUX는 네거티브 프롬프트 미지원", "Midjourney. [No parameter](https://docs.midjourney.com/docs/no) — --no 파라미터"],
    },
  },
},
};