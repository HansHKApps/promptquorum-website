import type { Language } from "@/lib/blog/blogContent";
import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";
import { authorPerson } from "@/lib/author";

const OG_SLUG = keyToSlug('pe-for-content-teams');

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automation',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-en.webp',
    title: 'Prompt Engineering for Content Teams: Templates, Review Flows, and Quality Checks',
    dateModified: '2026-12-14',
    seoTitle: 'Prompt Engineering for Content Teams: Templates & Reviews',
    metaDescription: 'Content team prompts: brand voice encoding, 5 reusable templates (blog, social, summary, SEO meta, email), editorial review workflow, quality scoring.',
    ogDescription: 'Content team PE guide: how to encode brand voice in prompts, 5 reusable templates (blog draft, social post, summary, SEO meta, email), editorial review workflow, and quality scoring.',
    twitterDescription: 'PE for content teams: brand voice encoding, 5 reusable templates, editorial review flow, quality scoring checklist. Cut review cycles by defining output requirements upfront.',
    intro: 'Content teams that adopt prompt engineering can reduce review cycles — not by accepting lower-quality AI output, but by encoding quality requirements directly into their prompts before generation starts. This guide covers how to specify brand voice, which templates to standardize, and how to score prompt quality systematically.',
    leadAnswerBlock: '**Content teams can reduce review cycles by encoding output requirements — tone, format, word count, and brand constraints — directly into their prompts.** A common content team PE failure is leaving quality criteria implicit and then reviewing for them manually after the fact.',
    quickFacts: [
      'Put tone, format, word count and brand limits into the prompt before generation, so reviewers check against written criteria',
      'Brand voice encoding requires 4 components: tone descriptors (3 adjectives), vocabulary list (5–10 terms), anti-list (words to avoid), and 3–5 reference examples',
      'Use the CRAFT framework (Context, Role, Audience, Format, Tone) as the base for all content prompts — it maps to the 5 dimensions most relevant to content',
      'Different content channels need different prompt templates: blog (H1/H2 structure, 800–1200 words), LinkedIn (150–300 words, no headers), email (subject + hook + body + CTA under 150 words)',
      'Editorial review has 3 stages: factual accuracy (skip for low-stakes content), brand compliance, final polish — define which stages apply before deployment',
      'Deploy only when a prompt averages 1.5+ score on a 0–2 scale per criterion across 10 test runs',
    ],
    toc: [
      { label: 'What Makes Content Team Prompting Different?', anchor: 'content-team-challenges' },
      { label: 'How to Encode Brand Voice in a Prompt', anchor: 'brand-voice-encoding' },
      { label: '5 Reusable Content Prompt Templates', anchor: 'five-templates' },
      { label: 'Channel Limits to Put in Your Templates', anchor: 'channel-limits' },
      { label: 'Example: A Filled LinkedIn Post Prompt', anchor: 'filled-example' },
      { label: 'Editorial Review Workflow for AI-Generated Content', anchor: 'review-workflow' },
      { label: 'Quality Scoring Checklist for Content Prompts', anchor: 'quality-scoring' },
      { label: 'Where to Keep the Templates: A Shared Prompt Library', anchor: 'shared-library' },
      { label: 'Common Mistakes in Content Team Prompts', anchor: 'common-mistakes' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Related Reading', anchor: 'related-reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Engineering for Content Teams',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'Prompt Engineering for Content Teams: Templates, Review Flows, and Quality Checks',
      description: 'How content teams encode brand voice, build reusable prompt templates for 5 content types, run editorial review workflows, and score prompt quality systematically.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'en'),
      inLanguage: 'en',
      keywords: ['prompt engineering', 'content teams', 'brand voice', 'content templates', 'editorial workflow', 'quality scoring'],
      proficiencyLevel: 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Content Marketing' },
        { '@type': 'Thing', name: 'Editorial Workflow' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'Key Takeaways',
        isTldr: true,
        items: [
          'Encode output requirements — tone, format, word count, and brand constraints — directly into the prompt before generation, not as post-generation review criteria.',
          'Brand voice encoding requires 4 components: tone descriptor (3 adjectives), vocabulary list (5–10 brand terms), anti-list (5–10 words to avoid), and 3–5 reference examples.',
          'Use the CRAFT framework (Context, Role, Audience, Format, Tone) as the base for all content prompts — it organizes the 5 dimensions most relevant to content outputs.',
          'A 3-stage editorial review (factual accuracy → brand compliance → final polish) applies to published articles. Skip stage 1 for low-stakes content like social posts.',
          'Deploy a prompt only if it achieves an average quality score of 1.5 or higher (on a 0–2 scale per criterion) across 10 test runs.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: 'What Makes Content Team Prompting Different?',
        snippets: [
          { type: 'in-one-sentence', text: 'Content teams need prompts that hold a brand voice across many writers and hundreds of pieces, so the hard problem is consistency and reuse rather than getting one good draft.' },
          { type: 'in-plain-terms', text: 'A single writer can just keep rewriting until it sounds right. A team cannot — five people improvising five prompts produce five different voices. The prompt becomes the style guide, which is why it has to be written down and shared.' },
        ],
        content: [
          '**Content team prompting differs from developer prompting because quality criteria are subjective, multi-stakeholder, and channel-dependent.** A developer tests a prompt against an exact output format. A content team tests a prompt against brand guidelines, editorial standards, and audience expectations — criteria that must be encoded explicitly or they will not be applied consistently.',
          'Three challenges specific to content team prompt engineering:',
        ],
        items: [
          '**Brand voice is difficult to specify precisely:** Generic instructions like "write in a friendly tone" are too vague for consistent output. Effective brand voice encoding requires specific adjectives from the style guide, a vocabulary list of preferred terms, an anti-list of words to avoid, and reference examples that demonstrate the target tone in context.',
          '**Output length and format vary by channel:** A blog draft requires H1 + H2 structure and 800–1200 words. A LinkedIn post requires 150–300 words and no H-tag structure. An email requires a subject line, hook, body, and CTA under 150 words. Each channel needs a channel-specific template — not a generic "write content" prompt.',
          '**Review workflows involve multiple stakeholders:** Content review typically involves an author (factual accuracy), a brand reviewer (brand compliance), and an editor (final polish). Prompts that leave quality criteria implicit force all three reviewers to apply their own standards — producing inconsistent feedback and longer revision cycles.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Framework Decision',
            text: 'Use the CRAFT framework (Context, Role, Audience, Format, Tone) as the base for all content prompts. CRAFT suits marketing and communication writing, where the reader and the voice matter. The built-in CRAFT option in PromptQuorum uses Context, Role, Action, Format, Target instead.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'How to Encode Brand Voice in a Prompt',
        content: [
          '**Brand voice encoding requires 4 components in the prompt: tone descriptor, vocabulary list, anti-list, and reference examples.** Test the encoding on your own briefs: tone adjectives alone leave more room for interpretation than approved examples.',
          'The 4 required components:',
        ],
        items: [
          '**Tone descriptor:** 3 adjectives from your style guide that describe the brand personality (e.g., "direct, practical, confident"). These adjectives compress the brand guidelines into a form the model can apply to every sentence.',
          '**Vocabulary list:** 5–10 brand-specific terms to use — product names, preferred verbs, characteristic phrases that define how the brand communicates (e.g., "build, ship, iterate" for a developer-focused brand).',
          '**Anti-list:** 5–10 words or phrases to avoid — typically corporate jargon, superlatives, clichés, or competitor terminology (e.g., avoid "innovative, leverage, seamless, game-changing").',
          '**Reference examples:** 3–5 approved content samples pasted directly into the prompt, the range [Anthropic\'s prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends. Vary them so the model does not copy one pattern, and take them from the same channel and content type as the target output.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'Test Your Encoding',
            text: 'Run the same brief with and without brand voice encoding, then have a human reviewer score both outputs on brand compliance. If encoding does not improve the score by at least 20%, your encoding components need revision — likely the reference examples are from the wrong channel or the vocabulary list is too generic.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 Reusable Content Prompt Templates',
        content: [
          '**Five content types cover much of a content team\'s routine output: blog drafts, social posts, content summaries, SEO meta tags, and emails.** Standardizing one template per type eliminates the per-task prompt improvisation that creates inconsistency.',
        ],
        numberedItems: [
          'Blog Draft: role=content strategist, brief=[topic+audience+angle], format=[H1+3 H2s+conclusion], word_count=[target], brand_voice=[3 tone adjectives], tone_examples=[2 approved samples from same channel]',
          'Social Post: role=social media manager, platform=[LinkedIn/X/Instagram], topic=[brief], character_limit=[platform limit: LinkedIn 3000, X 280, Instagram 2200], cta=[desired action], brand_voice=[3 tone adjectives]',
          'Content Summary: role=editor, source=[paste content here], output=[3-bullet executive summary + 1 tweet-length version under 280 characters], audience=[reader role], reading_level=[target grade level]',
          'SEO Meta: role=SEO writer, page_topic=[topic], primary_keyword=[keyword], title_max=60 characters, description_max=155 characters, include_keyword_in=[both title and description], avoid=[passive voice, filler phrases]',
          'Email: role=email copywriter, objective=[conversion goal], audience=[segment], subject_line_options=[3 options with different hooks], body_structure=[hook+value proposition+cta], word_count=[under 150 words for body]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'Channel Limits to Put in Your Templates',
        content: [
          '**Write the platform\'s published limit into the template as a ceiling, and set your own shorter target below it.** Limits come from the platforms\' own documentation; X counts Chinese, Japanese and Korean characters twice and every URL as 23 characters.',
        ],
        columns: [
          'Channel',
          'Published limit',
          'What to set in the template',
        ],
        rows: [
          { 'Channel': '[LinkedIn post](https://www.linkedin.com/help/linkedin/answer/a528176)', 'Published limit': '3,000 characters', 'What to set in the template': 'Your target length, e.g. 150–300 words' },
          { 'Channel': '[X post](https://docs.x.com/fundamentals/counting-characters)', 'Published limit': '280 weighted characters', 'What to set in the template': 'Lower target if a link is added' },
          { 'Channel': '[Instagram caption](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'Published limit': '2,200 characters, 30 hashtags', 'What to set in the template': 'Hashtag count you want' },
          { 'Channel': '[Google title link](https://developers.google.com/search/docs/appearance/title-link)', 'Published limit': 'No fixed limit, cut by width', 'What to set in the template': 'Your house target, e.g. 60' },
          { 'Channel': '[Meta description](https://developers.google.com/search/docs/appearance/snippet)', 'Published limit': 'No fixed limit, cut by width', 'What to set in the template': 'Your house target, e.g. 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'Example: A Filled LinkedIn Post Prompt',
        content: [
          '**A filled template replaces every bracket with a decision someone on the team has already made.** The product and the samples below are invented; replace them with your own approved material.',
        ],
        codeLanguage: 'text',
        codeBlock: `Context: We are announcing shared comment threads in our project tool.
Source material (use only these facts): [paste the approved release note]
Role: You are our social media editor.
Audience: Team leads who run weekly status meetings.
Format: LinkedIn post, 150-200 words, short paragraphs, one question at the end.
Tone: direct, practical, calm.
Use these terms: thread, decision log, handover.
Instead of "game-changing" or "seamless", name the concrete task that gets easier.
Examples of our voice:
<example>[approved LinkedIn post 1]</example>
<example>[approved LinkedIn post 2]</example>
<example>[approved LinkedIn post 3]</example>
Call to action: invite readers to read the release note.
If a fact is missing from the source material, write [MISSING] instead of guessing.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'Editorial Review Workflow for AI-Generated Content',
        content: [
          '**A 3-stage editorial review process applies consistent quality standards to AI-generated content without requiring each reviewer to define their own criteria.** The 3 stages map to the 3 quality dimensions where AI-generated content often fails: factual accuracy, brand compliance, and writing quality.',
          '3 review stages:',
        ],
        items: [
          '**Stage 1 — Factual accuracy (author):** The person who submitted the brief reviews the output for factual correctness. They check: are all product claims accurate? Are statistics and data points real and properly attributed? Are third-party names and details correct? This stage requires domain expertise, not editorial expertise.',
          '**Stage 2 — Brand compliance (brand reviewer):** A brand manager or senior content editor checks the output against the brand voice encoding components: does it match the tone descriptor? Does it use vocabulary list terms and avoid anti-list terms? Does the overall register match the reference examples?',
          '**Stage 3 — Final polish (editor):** An editor checks flow, transitions, readability, and CTA effectiveness. This is the stage where sentence-level editing happens.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'When to Skip Stage 1',
            text: 'Skip stage 1 (factual accuracy) for low-stakes content that makes no factual claims: social captions, CTAs, subject line options, and content summaries derived from a source document the author has already verified. Require all 3 stages for any content that will be published with factual claims about products, performance, or third parties.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'Quality Scoring Checklist for Content Prompts',
        content: [
          '**A 5-point quality scoring checklist applied across 10 test runs gives you a repeatable threshold for deciding whether to deploy a content prompt to your team.** Without a scoring system, prompt deployment decisions are based on whether the last test run looked good — which is too small a sample to be reliable.',
          'The 5 scoring criteria (score each 0–2 per run):',
        ],
        items: [
          '**Task complete (0–2):** Does the output answer the brief? Score 0 if the brief is not addressed, 1 if it is partially addressed, 2 if it fully addresses the brief including all requested sections and angles.',
          '**Format compliance (0–2):** Does the output match the specified structure — correct heading levels, word count within ±15% of target, correct number of bullets or sections?',
          '**Brand voice match (0–2):** Does the output use the tone descriptors and vocabulary list terms, and avoid the anti-list terms? Score 0 if the output sounds generic or uses banned phrases, 2 if it consistently matches the brand encoding.',
          '**Factual accuracy (0–2):** Are all factual claims in the output verifiable and accurate? Score 0 if there are unverified claims or hallucinated data, 2 if all claims are accurate or clearly framed as examples.',
          '**CTA/goal alignment (0–2):** Does the output include the required call to action and does the content lead toward the stated objective? Score 0 if the CTA is missing or misaligned, 2 if it is present and effective.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Deployment Threshold',
            text: 'Deploy the prompt if the average score across all 5 criteria across 10 test runs is 1.5 or higher (out of 2.0). A score below 1.5 means the prompt is producing too many partial or failing outputs to be reliable in production use without additional per-run review overhead.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'Where to Keep the Templates: A Shared Prompt Library',
        content: [
          '**Keep the templates in one shared place with a named owner for each, so a fix reaches every writer.** A shared document or database is enough to start; developer teams that call a model from code usually keep prompts in the code repository. Record these fields per template:',
        ],
        items: [
          '**Name and purpose:** which content type and channel the template serves.',
          '**Owner:** the person who approves changes and retires the template.',
          '**Inputs:** what the writer must supply, such as brief, audience and source material.',
          '**Prompt text and examples:** the full text plus the approved samples it refers to.',
          '**Version and change note:** what changed and why, so you can go back.',
          '**Last test:** date, model used and average rubric score. See [prompt version control](/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes in Content Team Prompts',
        content: [
          '**Most weak content prompts fail because a decision was left to the model.** Check for these:',
        ],
        items: [
          '**No source material:** the model fills gaps with plausible but unverified claims. Paste the approved facts and say what to do when one is missing.',
          '**Banned words without a replacement:** say what to write instead, not only what to avoid.',
          '**One template for every channel:** length and structure differ, so split the templates.',
          '**Untested edits:** rerun the 10 test runs after changing a template or switching models.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: 'Content teams can reduce review cycles by encoding quality requirements — tone, format, word count, and brand constraints — directly into their prompts. Use the CRAFT framework (Context, Role, Audience, Format, Tone) as the base for all content prompts. Brand voice encoding requires 4 components: 3 tone adjectives, a 5–10 term vocabulary list, a 5–10 term anti-list, and 3–5 reference examples. Different channels need different templates: blog (800–1200 words with H1/H2 structure), LinkedIn (150–300 words, no headers), email (subject + hook + body + CTA under 150 words). Run a 3-stage editorial review for published content (factual accuracy → brand compliance → final polish; skip stage 1 for low-stakes content). Deploy only when the average score on a 5-point rubric (task complete, format compliance, brand voice match, factual accuracy, CTA alignment) reaches 1.5 or higher across 10 test runs.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'How do content teams reduce AI review cycles with prompt engineering?', a: 'Content teams can reduce review cycles by encoding quality criteria — tone, format, word count, brand vocabulary, and anti-lists — directly into the prompt before generation. When the output requirements are explicit, AI-generated content arrives closer to the target and requires fewer revision rounds.' },
          { q: 'What is the CRAFT framework and when should content teams use it?', a: 'CRAFT stands for Context, Role, Audience, Format, and Tone. It is a structured prompt framework suited for creative and content work because it organizes the five dimensions most relevant to content outputs. Use it as the base structure for any content prompt that involves brand voice, format requirements, or multi-stakeholder review.' },
          { q: 'How many on-brand examples do I need in a brand voice prompt?', a: 'Start with 3 to 5 approved samples; Anthropic\'s prompting guide recommends that range. Make them differ in topic so the model picks up the voice rather than one structure, and take them from the target channel. Do not use a LinkedIn example for an email brief.' },
          { q: 'When should a content team skip the factual accuracy review stage?', a: 'Skip the factual accuracy stage only for low-stakes content that contains no factual claims — social media captions announcing an event, short CTAs, or format-only outputs like subject line options. Any content that makes claims about products, pricing, performance, or third parties requires a factual accuracy check before publication.' },
          { q: 'How do I set up a content template that works consistently across multiple models?', a: 'Test the same template on 2–3 models from different providers with 10+ test runs each. Use the 5-point quality scoring rubric to evaluate consistency. If all models score 1.5+, the template is portable. If one model falls below 1.5, revise the prompt rather than adopting a model-specific version.' },
          { q: 'What is the deployment threshold for a content prompt?', a: 'Deploy the prompt if the average score across all 5 criteria (task complete, format compliance, brand voice match, factual accuracy, CTA alignment) is 1.5 or higher (on a 0–2 scale) across 10 test runs. A score below 1.5 indicates too many partial or failing outputs for production use without review overhead.' },
          { q: 'What character limits should social media templates include?', a: 'LinkedIn posts allow up to 3,000 characters, X posts 280 weighted characters, and Instagram captions 2,200 characters with up to 30 hashtags. X counts Chinese, Japanese and Korean characters twice. Set your own shorter target below the platform limit.' },
          { q: 'Where should a content team store its prompt templates?', a: 'Store them in one shared document or database, or in the code repository if the prompts run from code. Give each template an owner, a version note, approved examples and the date of its last test.' },
          { q: 'Does AI-drafted content need human review before publishing?', a: 'Yes. Google\'s guidance on generative AI content says to fact-check and review it before publishing, including titles, meta descriptions, structured data and image alt text. It also warns that producing many pages without added value can breach its spam policy.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          { title: 'The CRAFT framework', url: '/frameworks/craft' },
          { title: 'How to encode brand voice in prompts', url: '/prompt-engineering/your-brand-voice-ai' },
          { title: 'Prompt library management for teams', url: '/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Prompt version control workflows', url: '/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Prompt review workflow for teams', url: '/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'Prompt framework selection for teams', url: '/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'Multi-model prompt testing workflows', url: '/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          { title: 'Anthropic: prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: prompt engineering guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Google Search: guidance on generative AI content', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Google Search: title links', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Google Search: meta descriptions and snippets', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'LinkedIn Help: post character limit', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: counting characters', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: Instagram media reference (caption limits)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  de: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automatisierung',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-de.webp',
    title: 'Prompt Engineering für Content-Teams: Templates, Review-Prozesse und Qualitätschecks',
    dateModified: '2026-12-14',
    seoTitle: 'Prompt Engineering für Content-Teams: Templates & Reviews',
    metaDescription: 'PE für Content-Teams: Brand-Voice-Encoding, 5 wiederverwendbare Templates (Blog, Social, Summary, SEO-Meta, E-Mail), Review-Workflow, Quality-Scoring.',
    ogDescription: 'Content-Team-PE-Leitfaden: Brand Voice in Prompts kodieren, 5 wiederverwendbare Templates, redaktioneller Review-Workflow und Qualitäts-Scoring.',
    twitterDescription: 'PE für Content-Teams: Brand-Voice-Kodierung, 5 Templates, redaktioneller Review-Workflow, Qualitäts-Scoring-Checkliste.',
    intro: 'Content-Teams, die Prompt Engineering einsetzen, können Review-Zyklen reduzieren — nicht durch das Akzeptieren schlechterer KI-Ausgaben, sondern durch das direkte Einbetten von Qualitätsanforderungen in Prompts, bevor die Generierung beginnt.',
    leadAnswerBlock: '**Content-Teams können Review-Zyklen reduzieren, indem sie Ausgabeanforderungen — Ton, Format, Wortzahl und Brand-Einschränkungen — direkt in ihre Prompts kodieren.** Ein häufiger PE-Fehler von Content-Teams ist, Qualitätskriterien implizit zu lassen und sie anschließend manuell zu reviewen.',
    quickFacts: [
      'Schreiben Sie Ton, Format, Wortzahl und Markengrenzen vor der Generierung in den Prompt, damit Reviews gegen feste Kriterien prüfen',
      'Brand-Voice-Kodierung braucht 4 Komponenten: 3 Ton-Adjektive, Vokabularliste (5–10 Begriffe), Anti-Liste und 3–5 freigegebene Beispiele',
      'Nutzen Sie CRAFT (Context, Role, Audience, Format, Tone) als Grundgerüst für Content-Prompts',
      'Jeder Kanal braucht ein eigenes Template: Blog (H1/H2, 800–1200 Wörter), LinkedIn (150–300 Wörter), E-Mail (unter 150 Wörter)',
      'Der redaktionelle Review hat 3 Stufen: Fakten, Brand-Compliance, Endschliff',
      'Deployen Sie erst ab einem Durchschnitt von 1,5 (Skala 0–2) über 10 Testläufe',
    ],
    toc: [
      { label: 'Was macht Content-Team-Prompting besonders?', anchor: 'content-team-challenges' },
      { label: 'Wie man Brand Voice in einem Prompt kodiert', anchor: 'brand-voice-encoding' },
      { label: '5 wiederverwendbare Content-Prompt-Templates', anchor: 'five-templates' },
      { label: 'Kanalgrenzen, die in Ihre Templates gehören', anchor: 'channel-limits' },
      { label: 'Beispiel: ein ausgefüllter Prompt für einen LinkedIn-Post', anchor: 'filled-example' },
      { label: 'Redaktioneller Review-Workflow für KI-generierte Inhalte', anchor: 'review-workflow' },
      { label: 'Qualitäts-Scoring-Checkliste für Content-Prompts', anchor: 'quality-scoring' },
      { label: 'Wo die Templates liegen: eine gemeinsame Prompt-Bibliothek', anchor: 'shared-library' },
      { label: 'Häufige Fehler in Content-Team-Prompts', anchor: 'common-mistakes' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Fortgeschritten',
    primaryTerm: 'Prompt Engineering für Content-Teams',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/de/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'Prompt Engineering für Content-Teams: Templates, Review-Prozesse und Qualitätschecks',
      description: 'Wie Content-Teams Brand Voice kodieren, wiederverwendbare Prompt-Templates für 5 Content-Typen aufbauen, redaktionelle Review-Workflows betreiben und Prompt-Qualität systematisch bewerten.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'de',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'de'),
      keywords: ['Prompt Engineering', 'Content-Teams', 'Brand Voice', 'Content-Templates', 'Redaktionsworkflow'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'Kodieren Sie Ausgabeanforderungen — Ton, Format, Wortzahl und Brand-Einschränkungen — direkt in den Prompt, nicht als nachträgliche Review-Kriterien.',
          'Brand-Voice-Kodierung erfordert 4 Komponenten: Ton-Descriptor (3 Adjektive), Vokabularliste (5–10 Brand-Begriffe), Anti-Liste (5–10 zu vermeidende Wörter) und 3–5 Referenzbeispiele.',
          'Verwenden Sie das CRAFT-Framework (Context, Role, Audience, Format, Tone) als Basis für alle Content-Prompts.',
          'Ein 3-stufiger redaktioneller Review (Faktgenauigkeit → Brand-Compliance → Endschliff) gilt für veröffentlichte Artikel. Überspringen Sie Stufe 1 für risikoarmen Content wie Social Posts.',
          'Deployen Sie einen Prompt nur, wenn er einen durchschnittlichen Qualitätsscore von 1,5 oder höher (auf einer 0–2-Skala pro Kriterium) über 10 Testläufe erreicht.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: 'Was macht Content-Team-Prompting besonders?',
        snippets: [
          { type: 'in-one-sentence', text: 'Content-Teams brauchen Prompts, die eine Markenstimme über viele Autorinnen und Hunderte Beiträge hinweg halten; das schwierige Problem ist daher Konsistenz und Wiederverwendung, nicht ein einzelner guter Entwurf.' },
          { type: 'in-plain-terms', text: 'Eine einzelne Autorin kann so lange umschreiben, bis es passt. Ein Team kann das nicht — fünf Personen, die fünf Prompts improvisieren, erzeugen fünf Stimmen. Der Prompt wird zum Styleguide, und genau deshalb muss er aufgeschrieben und geteilt werden.' },
        ],
        content: [
          '**Content-Team-Prompting unterscheidet sich von Entwickler-Prompting, weil Qualitätskriterien subjektiv, mehrstakeholder-orientiert und kanalabhängig sind.** Drei Herausforderungen spezifisch für Content-Teams:',
        ],
        items: [
          '**Brand Voice ist schwer präzise zu spezifizieren:** Generische Anweisungen wie "schreib in einem freundlichen Ton" sind zu vage für konsistente Ausgaben. Effektive Brand-Voice-Kodierung erfordert spezifische Adjektive, eine Vokabularliste und Referenzbeispiele.',
          '**Ausgabelänge und -format variieren je nach Kanal:** Ein Blog-Entwurf erfordert H1+H2-Struktur und 800–1200 Wörter. Ein LinkedIn-Post erfordert 150–300 Wörter. Jeder Kanal braucht ein kanalspezifisches Template.',
          '**Review-Workflows umfassen mehrere Stakeholder:** Content-Review umfasst typischerweise einen Autor (Faktgenauigkeit), einen Brand-Reviewer (Brand-Compliance) und einen Redakteur (Endschliff). Prompts, die Qualitätskriterien implizit lassen, erzwingen inkonsistentes Feedback.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Framework-Entscheidung',
            text: 'CRAFT (Context, Role, Audience, Format, Tone) eignet sich als Basis für Content-Prompts, weil Leserschaft und Ton eigene Felder haben. Die integrierte CRAFT-Option in PromptQuorum nutzt stattdessen Context, Role, Action, Format, Target.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'Wie man Brand Voice in einem Prompt kodiert',
        content: [
          '**Brand-Voice-Kodierung erfordert 4 Komponenten im Prompt: Ton-Descriptor, Vokabularliste, Anti-Liste und Referenzbeispiele.** Testen Sie die Kodierung an eigenen Briefs: Ton-Adjektive allein lassen mehr Auslegungsspielraum als freigegebene Beispiele.',
          'Die 4 Komponenten:',
        ],
        items: [
          '**Ton-Descriptor:** 3 Adjektive aus Ihrem Styleguide, die die Markenpersönlichkeit beschreiben (z.B. "direkt, praktisch, selbstbewusst").',
          '**Vokabularliste:** 5–10 markenspezifische Begriffe zur Verwendung — Produktnamen, bevorzugte Verben, charakteristische Phrasen.',
          '**Anti-Liste:** 5–10 zu vermeidende Wörter oder Phrasen — typischerweise Unternehmens-Jargon, Superlative oder Klischees.',
          '**Referenzbeispiele:** 3–5 freigegebene Content-Samples direkt im Prompt, so wie es der [Prompting-Leitfaden von Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) empfiehlt. Variieren Sie die Beispiele und nehmen Sie sie aus demselben Kanal und Content-Typ wie die Zielausgabe.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'Kodierung testen',
            text: 'Führen Sie denselben Brief mit und ohne Brand-Voice-Kodierung aus und lassen Sie beide Ausgaben bewerten. Verbessert sich der Wert nicht um mindestens 20 %, überarbeiten Sie Beispiele und Vokabular.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 wiederverwendbare Content-Prompt-Templates',
        content: [
          '**Fünf Content-Typen decken viele Routineaufgaben von Content-Teams ab: Blog-Entwürfe, Social Posts, Content-Zusammenfassungen, SEO-Meta-Tags und E-Mails.** Die Standardisierung eines Templates pro Typ eliminiert die Pro-Aufgaben-Prompt-Improvisation.',
        ],
        numberedItems: [
          'Blog-Entwurf: role=Content-Stratege, brief=[Thema+Zielgruppe+Winkel], format=[H1+3 H2s+Schluss], word_count=[Ziel], brand_voice=[3 Ton-Adjektive], ton_beispiele=[2 genehmigte Samples]',
          'Social Post: role=Social-Media-Manager, platform=[LinkedIn/X/Instagram], topic=[Brief], character_limit=[Plattformlimit: LinkedIn 3000, X 280, Instagram 2200], cta=[gewünschte Aktion], brand_voice=[3 Ton-Adjektive]',
          'Content-Zusammenfassung: role=Redakteur, source=[Inhalt einfügen], output=[3-Punkte-Zusammenfassung + 1 Tweet-Länge unter 280 Zeichen], audience=[Leserrolle], reading_level=[Zielniveau]',
          'SEO-Meta: role=SEO-Texter, page_topic=[Thema], primary_keyword=[Keyword], title_max=60 Zeichen, description_max=155 Zeichen, keyword_in=[Titel+Beschreibung]',
          'E-Mail: role=E-Mail-Texter, objective=[Konversionsziel], audience=[Segment], subject_line_options=[3 Optionen], body_structure=[Hook+Mehrwert+CTA], word_count=[unter 150 Wörter für Body]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'Kanalgrenzen, die in Ihre Templates gehören',
        content: [
          '**Schreiben Sie das veröffentlichte Plattformlimit als Obergrenze ins Template und setzen Sie darunter Ihr eigenes, kürzeres Ziel.** Die Limits stammen aus der Dokumentation der Plattformen; X zählt chinesische, japanische und koreanische Zeichen doppelt und jede URL als 23 Zeichen.',
        ],
        columns: [
          'Kanal',
          'Veröffentlichtes Limit',
          'Vorgabe im Template',
        ],
        rows: [
          { 'Kanal': '[LinkedIn-Post](https://www.linkedin.com/help/linkedin/answer/a528176)', 'Veröffentlichtes Limit': '3000 Zeichen', 'Vorgabe im Template': 'Ihre Ziellänge, z. B. 150–300 Wörter' },
          { 'Kanal': '[X-Post](https://docs.x.com/fundamentals/counting-characters)', 'Veröffentlichtes Limit': '280 gewichtete Zeichen', 'Vorgabe im Template': 'Kürzeres Ziel, wenn ein Link folgt' },
          { 'Kanal': '[Instagram-Caption](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'Veröffentlichtes Limit': '2200 Zeichen, 30 Hashtags', 'Vorgabe im Template': 'Gewünschte Zahl an Hashtags' },
          { 'Kanal': '[Google-Titellink](https://developers.google.com/search/docs/appearance/title-link)', 'Veröffentlichtes Limit': 'Kein festes Limit, Kürzung nach Breite', 'Vorgabe im Template': 'Eigene Vorgabe, z. B. 60' },
          { 'Kanal': '[Meta Description](https://developers.google.com/search/docs/appearance/snippet)', 'Veröffentlichtes Limit': 'Kein festes Limit, Kürzung nach Breite', 'Vorgabe im Template': 'Eigene Vorgabe, z. B. 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'Beispiel: ein ausgefüllter Prompt für einen LinkedIn-Post',
        content: [
          '**Ein ausgefülltes Template ersetzt jede Klammer durch eine Entscheidung, die im Team bereits gefallen ist.** Produkt und Beispiele sind erfunden; setzen Sie Ihr eigenes freigegebenes Material ein.',
        ],
        codeLanguage: 'text',
        codeBlock: `Kontext: Wir kündigen gemeinsame Kommentar-Threads in unserem Projekttool an.
Quellmaterial (nur diese Fakten verwenden): [freigegebene Release-Notiz einfügen]
Rolle: Du bist unsere Social-Media-Redaktion.
Zielgruppe: Teamleitungen, die wöchentliche Statusrunden führen.
Format: LinkedIn-Post, 150-200 Wörter, kurze Absätze, am Ende eine Frage.
Ton: direkt, praktisch, ruhig.
Verwende diese Begriffe: Thread, Entscheidungsprotokoll, Übergabe.
Statt "bahnbrechend" oder "nahtlos": nenne die konkrete Aufgabe, die leichter wird.
Beispiele für unsere Stimme:
<beispiel>[freigegebener LinkedIn-Post 1]</beispiel>
<beispiel>[freigegebener LinkedIn-Post 2]</beispiel>
<beispiel>[freigegebener LinkedIn-Post 3]</beispiel>
Call-to-Action: Lade dazu ein, die Release-Notiz zu lesen.
Fehlt eine Angabe im Quellmaterial, schreibe [FEHLT], statt zu raten.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'Redaktioneller Review-Workflow für KI-generierte Inhalte',
        content: [
          '**Ein 3-stufiger redaktioneller Review-Prozess wendet konsistente Qualitätsstandards auf KI-generierte Inhalte an, ohne dass jeder Reviewer seine eigenen Kriterien definieren muss.**',
          'Die 3 Review-Stufen:',
        ],
        items: [
          '**Stufe 1 — Faktgenauigkeit (Autor):** Der Auftraggeber des Briefs prüft die Ausgabe auf Faktenkorrektheit: Sind alle Produktaussagen akkurat? Sind Statistiken real und korrekt attribuiert?',
          '**Stufe 2 — Brand-Compliance (Brand-Reviewer):** Ein Brand-Manager prüft die Ausgabe gegen die Brand-Voice-Kodierungskomponenten: Stimmt der Ton überein? Werden Vokabularlisten-Begriffe verwendet und Anti-Listen-Begriffe vermieden?',
          '**Stufe 3 — Endschliff (Redakteur):** Ein Redakteur prüft Fluss, Übergänge, Lesbarkeit und CTA-Effektivität.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Wann Stufe 1 entfällt',
            text: 'Stufe 1 entfällt nur bei Content ohne Faktenbehauptungen, etwa kurzen CTAs oder Betreffzeilen. Aussagen zu Produkten, Leistung oder Dritten brauchen alle 3 Stufen.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'Qualitäts-Scoring-Checkliste für Content-Prompts',
        content: [
          '**Eine 5-Punkte-Qualitäts-Scoring-Checkliste über 10 Testläufe gibt Ihnen eine nachvollziehbare Schwelle für die Entscheidung, ob ein Content-Prompt an Ihr Team deployt werden soll.**',
          'Die 5 Bewertungskriterien (je 0–2 Punkte pro Lauf):',
        ],
        items: [
          '**Aufgabe erfüllt (0–2):** Beantwortet die Ausgabe den Brief vollständig mit allen angeforderten Abschnitten?',
          '**Formatkonformität (0–2):** Entspricht die Ausgabe der angegebenen Struktur — korrekte Überschriftenebenen, Wortzahl innerhalb ±15% des Ziels?',
          '**Brand-Voice-Übereinstimmung (0–2):** Verwendet die Ausgabe die Ton-Descriptors und Vokabularlisten-Begriffe und vermeidet Anti-Listen-Begriffe?',
          '**Faktgenauigkeit (0–2):** Sind alle Faktenbehauptungen in der Ausgabe überprüfbar und korrekt?',
          '**CTA/Zielausrichtung (0–2):** Enthält die Ausgabe den erforderlichen Call-to-Action und führt der Inhalt auf das formulierte Ziel hin?',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Deployment-Schwelle',
            text: 'Deployen Sie den Prompt, wenn der Durchschnittsscore über alle 5 Kriterien über 10 Testläufe 1,5 oder höher (von 2,0) beträgt.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'Wo die Templates liegen: eine gemeinsame Prompt-Bibliothek',
        content: [
          '**Legen Sie die Templates an einem gemeinsamen Ort mit einer verantwortlichen Person je Template ab, damit eine Korrektur alle Schreibenden erreicht.** Für den Start reicht ein geteiltes Dokument oder eine Datenbank; Entwicklungsteams, die Modelle aus Code aufrufen, halten Prompts meist im Code-Repository. Erfassen Sie je Template:',
        ],
        items: [
          '**Name und Zweck:** für welchen Content-Typ und Kanal das Template gedacht ist.',
          '**Verantwortlich:** wer Änderungen freigibt und das Template außer Betrieb nimmt.',
          '**Eingaben:** was geliefert werden muss, etwa Brief, Zielgruppe und Quellmaterial.',
          '**Prompt-Text und Beispiele:** der volle Text samt freigegebener Samples.',
          '**Version und Änderungsnotiz:** was sich warum geändert hat, damit Sie zurückkehren können.',
          '**Letzter Test:** Datum, verwendetes Modell und durchschnittlicher Score. Siehe [Versionskontrolle für Prompts](/de/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler in Content-Team-Prompts',
        content: [
          '**Schwache Content-Prompts scheitern meist daran, dass eine Entscheidung dem Modell überlassen wurde.** Prüfen Sie auf:',
        ],
        items: [
          '**Kein Quellmaterial:** Das Modell füllt Lücken mit plausiblen, aber ungeprüften Aussagen. Fügen Sie freigegebene Fakten ein und sagen Sie, was bei Lücken zu tun ist.',
          '**Verbotene Wörter ohne Ersatz:** Sagen Sie, was stattdessen geschrieben werden soll.',
          '**Ein Template für alle Kanäle:** Länge und Aufbau unterscheiden sich, also trennen.',
          '**Ungetestete Änderungen:** Wiederholen Sie die 10 Testläufe nach jeder Template- oder Modelländerung.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Wie reduzieren Content-Teams KI-Review-Zyklen mit Prompt Engineering?', a: 'Content-Teams können Review-Zyklen reduzieren, indem sie Qualitätskriterien — Ton, Format, Wortzahl, Brand-Vokabular und Anti-Listen — direkt vor der Generierung in den Prompt kodieren. Wenn die Ausgabeanforderungen explizit sind, kommt der KI-generierte Content näher am Ziel an und benötigt weniger Überarbeitungsrunden.' },
          { q: 'Was ist das CRAFT-Framework und wann sollten Content-Teams es einsetzen?', a: 'CRAFT steht für Context, Role, Audience, Format und Tone. Es ist ein strukturiertes Prompt-Framework für kreative und Content-Arbeit, weil es die fünf für Content-Ausgaben relevantesten Dimensionen organisiert. Verwenden Sie es als Basisstruktur für jeden Content-Prompt, der Brand Voice, Formatanforderungen oder Multi-Stakeholder-Review betrifft.' },
          { q: 'Wie viele Brand-Beispiele brauche ich in einem Brand-Voice-Prompt?', a: 'Beginnen Sie mit 3 bis 5 freigegebenen Samples; diese Spanne empfiehlt der Prompting-Leitfaden von Anthropic. Wählen Sie unterschiedliche Themen, damit das Modell die Stimme und nicht nur einen Aufbau übernimmt, und nehmen Sie Beispiele aus dem Zielkanal. Ein LinkedIn-Beispiel gehört nicht in einen E-Mail-Brief.' },
          { q: 'Wann sollte ein Content-Team die Faktgenauigkeits-Review-Stufe überspringen?', a: 'Überspringen Sie die Faktgenauigkeitsstufe nur für risikoarmen Content ohne Faktenbehauptungen — Social-Media-Captions, die ein Event ankündigen, kurze CTAs oder reine Formatausgaben wie Betreffzeilen-Optionen. Jeder Content mit Aussagen zu Produkten, Preisen, Leistung oder Dritten benötigt vor der Veröffentlichung eine Faktgenauigkeitsprüfung.' },
          { q: 'Wie richte ich ein Content-Template ein, das konsistent über mehrere Modelle funktioniert?', a: 'Testen Sie dasselbe Template an 2–3 Modellen verschiedener Anbieter mit jeweils 10+ Testläufen. Verwenden Sie die 5-Punkte-Qualitäts-Scoring-Checkliste zur Bewertung der Konsistenz. Wenn alle Modelle 1,5+ erreichen, ist das Template portabel. Fällt ein Modell unter 1,5, überarbeiten Sie den Prompt statt eine modellspezifische Version zu übernehmen.' },
          { q: 'Was ist die Deployment-Schwelle für einen Content-Prompt?', a: 'Deployen Sie den Prompt, wenn der Durchschnittsscore über alle 5 Kriterien (Aufgabe erfüllt, Formatkonformität, Brand-Voice-Übereinstimmung, Faktgenauigkeit, CTA-Ausrichtung) über 10 Testläufe 1,5 oder höher (auf einer Skala von 0–2) beträgt. Ein Score unter 1,5 deutet auf zu viele teilweise oder fehlerhafte Ausgaben für den Produktionseinsatz ohne zusätzlichen Review-Aufwand hin.' },
          { q: 'Welche Zeichenlimits gehören in Social-Media-Templates?', a: 'LinkedIn-Posts erlauben bis zu 3000 Zeichen, X-Posts 280 gewichtete Zeichen und Instagram-Captions 2200 Zeichen mit bis zu 30 Hashtags. X zählt chinesische, japanische und koreanische Zeichen doppelt. Setzen Sie Ihr eigenes, kürzeres Ziel darunter.' },
          { q: 'Wo sollte ein Content-Team seine Prompt-Templates speichern?', a: 'In einem gemeinsamen Dokument oder einer Datenbank, bei Aufruf aus Code im Code-Repository. Jedes Template braucht eine verantwortliche Person, eine Versionsnotiz, freigegebene Beispiele und das Datum des letzten Tests.' },
          { q: 'Braucht mit KI entworfener Content eine menschliche Prüfung vor der Veröffentlichung?', a: 'Ja. Laut den Google-Hinweisen zu generativen KI-Inhalten sollen Fakten vor der Veröffentlichung geprüft werden, auch in Titeln, Meta Descriptions, strukturierten Daten und Alt-Texten. Google warnt außerdem, dass viele Seiten ohne Mehrwert gegen die Spam-Richtlinie verstoßen können.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          { title: 'Das CRAFT-Framework', url: '/de/frameworks/craft' },
          { title: 'Markenstimme in Prompts kodieren', url: '/de/prompt-engineering/your-brand-voice-ai' },
          { title: 'Prompt-Bibliotheken für Teams verwalten', url: '/de/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Versionskontrolle für Prompts', url: '/de/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Review-Workflow für Prompts im Team', url: '/de/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'Prompt-Framework für Teams auswählen', url: '/de/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'Prompts mit mehreren Modellen testen', url: '/de/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          { title: 'Anthropic: Best Practices für Prompts', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: Leitfaden zum Prompt Engineering', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Google Suche: Hinweise zu generativen KI-Inhalten', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Google Suche: Titellinks', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Google Suche: Meta Descriptions und Snippets', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'LinkedIn-Hilfe: Zeichenlimit für Posts', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: Zeichen zählen', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: Instagram-Media-Referenz (Caption-Limits)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  es: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automatización',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-es.webp',
    title: 'Prompt engineering para equipos de contenido: plantillas, flujos de revisión y controles de calidad',
    dateModified: '2026-12-14',
    seoTitle: 'Prompt engineering para equipos de contenido: plantillas',
    metaDescription: 'Prompts para equipos de contenido: voz de marca, 5 plantillas reutilizables (blog, social, SEO, email), flujo de revisión y puntuación de calidad.',
    ogDescription: 'Guía de PE para equipos de contenido: cómo codificar la voz de marca en prompts, 5 plantillas reutilizables, flujo de revisión editorial y puntuación de calidad.',
    twitterDescription: 'PE para equipos de contenido: codificación de voz de marca, 5 plantillas, flujo de revisión editorial, checklist de puntuación de calidad.',
    intro: 'Los equipos de contenido que adoptan el prompt engineering pueden reducir los ciclos de revisión — no aceptando salidas de IA de menor calidad, sino codificando los requisitos de calidad directamente en sus prompts antes de que comience la generación. Esta guía cubre cómo especificar la voz de marca, qué plantillas estandarizar y cómo puntuar la calidad de los prompts de forma sistemática.',
    leadAnswerBlock: '**Los equipos de contenido pueden reducir los ciclos de revisión codificando los requisitos de salida — tono, formato, recuento de palabras y restricciones de marca — directamente en sus prompts.** Un fallo de PE habitual en equipos de contenido es dejar los criterios de calidad implícitos y luego revisarlos manualmente a posteriori.',
    quickFacts: [
      'Escribe tono, formato, extensión y límites de marca en el prompt antes de generar, para revisar contra criterios escritos',
      'Codificar la voz de marca requiere 4 componentes: 3 adjetivos de tono, lista de vocabulario (5–10 términos), lista negativa y 3–5 ejemplos aprobados',
      'Usa CRAFT (Context, Role, Audience, Format, Tone) como base de los prompts de contenido',
      'Cada canal necesita su plantilla: blog (H1/H2, 800–1200 palabras), LinkedIn (150–300 palabras), email (menos de 150 palabras)',
      'La revisión editorial tiene 3 fases: datos, marca y pulido final',
      'Despliega solo con una media de 1,5 o más (escala 0–2) en 10 ejecuciones',
    ],
    toc: [
      { label: '¿Qué hace diferente el prompting de equipos de contenido?', anchor: 'content-team-challenges' },
      { label: 'Cómo codificar la voz de marca en un prompt', anchor: 'brand-voice-encoding' },
      { label: '5 plantillas de prompts de contenido reutilizables', anchor: 'five-templates' },
      { label: 'Límites de cada canal para tus plantillas', anchor: 'channel-limits' },
      { label: 'Ejemplo: un prompt completo para una publicación de LinkedIn', anchor: 'filled-example' },
      { label: 'Flujo de revisión editorial para contenido generado por IA', anchor: 'review-workflow' },
      { label: 'Checklist de puntuación de calidad para prompts de contenido', anchor: 'quality-scoring' },
      { label: 'Dónde guardar las plantillas: una biblioteca de prompts compartida', anchor: 'shared-library' },
      { label: 'Errores frecuentes en los prompts de equipos de contenido', anchor: 'common-mistakes' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Engineering para equipos de contenido',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/es/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'Prompt engineering para equipos de contenido: plantillas, flujos de revisión y controles de calidad',
      description: 'Cómo los equipos de contenido codifican la voz de marca, construyen plantillas de prompts reutilizables para 5 tipos de contenido, ejecutan flujos de revisión editorial y puntúan la calidad de los prompts de forma sistemática.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'es',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'es'),
      keywords: ['prompt engineering', 'equipos de contenido', 'voz de marca', 'plantillas de contenido', 'flujo de trabajo editorial'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'Codifica los requisitos de salida — tono, formato, recuento de palabras y restricciones de marca — directamente en el prompt, no como criterios de revisión post-generación.',
          'La codificación de voz de marca requiere 4 componentes: descriptor de tono (3 adjetivos), lista de vocabulario (5–10 términos de marca), lista negativa (5–10 palabras a evitar) y 3–5 ejemplos de referencia.',
          'Usa el framework CRAFT (Context, Role, Audience, Format, Tone) como base para todos los prompts de contenido — organiza las 5 dimensiones más relevantes para las salidas de contenido.',
          'Una revisión editorial en 3 fases (precisión factual → cumplimiento de marca → pulido final) aplica a artículos publicados. Omite la fase 1 para contenido de bajo riesgo como publicaciones en redes sociales.',
          'Despliega un prompt solo si alcanza una puntuación media de calidad de 1.5 o superior (en escala 0–2 por criterio) en 10 ejecuciones de prueba.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: '¿Qué hace diferente el prompting de equipos de contenido?',
        snippets: [
          { type: 'in-one-sentence', text: 'Los equipos de contenido necesitan prompts que sostengan una voz de marca entre muchos redactores y cientos de piezas, así que el problema difícil es la consistencia y la reutilización, no conseguir un buen borrador.' },
          { type: 'in-plain-terms', text: 'Una sola redactora puede reescribir hasta que suene bien. Un equipo no: cinco personas improvisando cinco prompts producen cinco voces. El prompt se convierte en la guía de estilo, y por eso hay que escribirlo y compartirlo.' },
        ],
        content: [
          '**El prompting de equipos de contenido difiere del prompting de desarrolladores porque los criterios de calidad son subjetivos, multi-stakeholder y dependientes del canal.** Tres desafíos específicos del prompt engineering para equipos de contenido:',
        ],
        items: [
          '**La voz de marca es difícil de especificar con precisión:** Instrucciones genéricas como "escribe en un tono amigable" son demasiado vagas para salidas consistentes. La codificación efectiva de voz de marca requiere adjetivos específicos de la guía de estilo, una lista de vocabulario de términos preferidos, una lista negativa de palabras a evitar y ejemplos de referencia.',
          '**La longitud y el formato de salida varían por canal:** Un borrador de blog requiere estructura H1 + H2 y 800–1200 palabras. Una publicación de LinkedIn requiere 150–300 palabras y sin estructura de encabezados H. Un email requiere línea de asunto, gancho, cuerpo y CTA en menos de 150 palabras. Cada canal necesita una plantilla específica — no un prompt genérico de "escribe contenido".',
          '**Los flujos de revisión involucran múltiples stakeholders:** La revisión de contenido típicamente involucra a un autor (precisión factual), un revisor de marca (cumplimiento de marca) y un editor (pulido final). Los prompts que dejan los criterios de calidad implícitos obligan a los tres revisores a aplicar sus propios estándares — produciendo feedback inconsistente y ciclos de revisión más largos.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Decisión de framework',
            text: 'CRAFT (Context, Role, Audience, Format, Tone) sirve como base de los prompts de contenido porque el lector y el tono tienen campo propio. La opción CRAFT integrada en PromptQuorum usa en cambio Context, Role, Action, Format, Target.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'Cómo codificar la voz de marca en un prompt',
        content: [
          '**La codificación de voz de marca requiere 4 componentes en el prompt: descriptor de tono, lista de vocabulario, lista negativa y ejemplos de referencia.** Prueba la codificación con tus propios briefs: los adjetivos de tono dejan más margen de interpretación que los ejemplos aprobados.',
          'Los 4 componentes necesarios:',
        ],
        items: [
          '**Descriptor de tono:** 3 adjetivos de tu guía de estilo que describan la personalidad de la marca (p. ej., "directo, práctico, confiado"). Estos adjetivos comprimen las directrices de marca en una forma que el modelo puede aplicar a cada oración.',
          '**Lista de vocabulario:** 5–10 términos específicos de la marca a usar — nombres de productos, verbos preferidos, frases características que definen cómo se comunica la marca (p. ej., "construir, lanzar, iterar" para una marca orientada a desarrolladores).',
          '**Lista negativa:** 5–10 palabras o frases a evitar — típicamente jerga corporativa, superlativos, clichés o terminología de la competencia (p. ej., evitar "innovador, aprovechar, sin fricciones, revolucionario").',
          '**Ejemplos de referencia:** 3–5 muestras aprobadas pegadas directamente en el prompt, el rango que recomienda la [guía de prompting de Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). Varíalas y tómalas del mismo canal y tipo de contenido que la salida objetivo.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'Prueba tu codificación',
            text: 'Ejecuta el mismo brief con y sin codificación de voz y pide que se puntúen ambas salidas. Si la nota no mejora al menos un 20 %, revisa los ejemplos y el vocabulario.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 plantillas de prompts de contenido reutilizables',
        content: [
          '**Cinco tipos de contenido cubren buena parte del trabajo habitual de un equipo de contenido: borradores de blog, publicaciones sociales, resúmenes de contenido, etiquetas meta SEO y emails.** Estandarizar una plantilla por tipo elimina la improvisación de prompts por tarea que crea inconsistencia.',
        ],
        numberedItems: [
          'Borrador de blog: role=estratega de contenido, brief=[tema+audiencia+ángulo], format=[H1+3 H2s+conclusión], word_count=[objetivo], brand_voice=[3 adjetivos de tono], tone_examples=[2 muestras aprobadas del mismo canal]',
          'Publicación social: role=gestor de redes sociales, platform=[LinkedIn/X/Instagram], topic=[brief], character_limit=[límite de plataforma: LinkedIn 3000, X 280, Instagram 2200], cta=[acción deseada], brand_voice=[3 adjetivos de tono]',
          'Resumen de contenido: role=editor, source=[pega el contenido aquí], output=[resumen ejecutivo de 3 puntos + 1 versión de longitud de tweet en menos de 280 caracteres], audience=[rol del lector], reading_level=[nivel objetivo]',
          'SEO Meta: role=redactor SEO, page_topic=[tema], primary_keyword=[keyword], title_max=60 caracteres, description_max=155 caracteres, include_keyword_in=[tanto título como descripción], avoid=[voz pasiva, frases de relleno]',
          'Email: role=redactor de email, objective=[objetivo de conversión], audience=[segmento], subject_line_options=[3 opciones con diferentes ganchos], body_structure=[gancho+propuesta de valor+cta], word_count=[menos de 150 palabras para el cuerpo]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'Límites de cada canal para tus plantillas',
        content: [
          '**Escribe en la plantilla el límite publicado por la plataforma como techo y fija debajo tu propio objetivo, más corto.** Los límites proceden de la documentación de cada plataforma; X cuenta doble los caracteres chinos, japoneses y coreanos y cada URL como 23 caracteres.',
        ],
        columns: [
          'Canal',
          'Límite publicado',
          'Qué fijar en la plantilla',
        ],
        rows: [
          { 'Canal': '[Publicación de LinkedIn](https://www.linkedin.com/help/linkedin/answer/a528176)', 'Límite publicado': '3000 caracteres', 'Qué fijar en la plantilla': 'Tu longitud objetivo, p. ej. 150–300 palabras' },
          { 'Canal': '[Publicación en X](https://docs.x.com/fundamentals/counting-characters)', 'Límite publicado': '280 caracteres ponderados', 'Qué fijar en la plantilla': 'Objetivo menor si añades un enlace' },
          { 'Canal': '[Pie de foto de Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'Límite publicado': '2200 caracteres, 30 hashtags', 'Qué fijar en la plantilla': 'Número de hashtags que quieres' },
          { 'Canal': '[Título en Google](https://developers.google.com/search/docs/appearance/title-link)', 'Límite publicado': 'Sin límite fijo, corte por ancho', 'Qué fijar en la plantilla': 'Tu objetivo interno, p. ej. 60' },
          { 'Canal': '[Meta description](https://developers.google.com/search/docs/appearance/snippet)', 'Límite publicado': 'Sin límite fijo, corte por ancho', 'Qué fijar en la plantilla': 'Tu objetivo interno, p. ej. 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'Ejemplo: un prompt completo para una publicación de LinkedIn',
        content: [
          '**Una plantilla completa sustituye cada corchete por una decisión que el equipo ya ha tomado.** El producto y las muestras son inventados; usa tu propio material aprobado.',
        ],
        codeLanguage: 'text',
        codeBlock: `Contexto: Anunciamos hilos de comentarios compartidos en nuestra herramienta de proyectos.
Material fuente (usa solo estos datos): [pega la nota de versión aprobada]
Rol: Eres nuestro editor de redes sociales.
Audiencia: Responsables de equipo que dirigen reuniones semanales de seguimiento.
Formato: publicación de LinkedIn, 150-200 palabras, párrafos cortos, una pregunta al final.
Tono: directo, práctico, sereno.
Usa estos términos: hilo, registro de decisiones, traspaso.
En lugar de "revolucionario" o "sin fricciones", nombra la tarea concreta que se facilita.
Ejemplos de nuestra voz:
<ejemplo>[publicación aprobada 1]</ejemplo>
<ejemplo>[publicación aprobada 2]</ejemplo>
<ejemplo>[publicación aprobada 3]</ejemplo>
Llamada a la acción: invita a leer la nota de versión.
Si falta un dato en el material fuente, escribe [FALTA] en vez de suponerlo.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'Flujo de revisión editorial para contenido generado por IA',
        content: [
          '**Un proceso de revisión editorial en 3 fases aplica estándares de calidad consistentes al contenido generado por IA sin requerir que cada revisor defina sus propios criterios.** Las 3 fases se corresponden con las 3 dimensiones de calidad que con mayor frecuencia fallan en el contenido generado por IA: precisión factual, cumplimiento de marca y calidad de escritura.',
          'Las 3 fases de revisión:',
        ],
        items: [
          '**Fase 1 — Precisión factual (autor):** La persona que envió el brief revisa la salida para verificar la corrección factual. Comprueba: ¿son precisas todas las afirmaciones sobre el producto? ¿Son reales los estadísticos y datos y están correctamente atribuidos? ¿Son correctos los nombres y detalles de terceros? Esta fase requiere experiencia en el dominio, no experiencia editorial.',
          '**Fase 2 — Cumplimiento de marca (revisor de marca):** Un gestor de marca o editor de contenido senior comprueba la salida frente a los componentes de codificación de voz de marca: ¿coincide con el descriptor de tono? ¿Usa términos de la lista de vocabulario y evita los términos de la lista negativa? ¿El registro general coincide con los ejemplos de referencia?',
          '**Fase 3 — Pulido final (editor):** Un editor comprueba el flujo, las transiciones, la legibilidad y la efectividad de la CTA. Esta es la fase donde se produce la edición a nivel de oración.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Cuándo omitir la fase 1',
            text: 'Omite la fase 1 solo en contenido sin afirmaciones fácticas, como CTAs cortos o líneas de asunto. Lo que afirme algo sobre productos, rendimiento o terceros pasa las 3 fases.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'Checklist de puntuación de calidad para prompts de contenido',
        content: [
          '**Una checklist de puntuación de calidad de 5 puntos aplicada a 10 ejecuciones de prueba te da un umbral repetible para decidir si desplegar un prompt de contenido a tu equipo.** Sin un sistema de puntuación, las decisiones de despliegue de prompts se basan en si la última ejecución de prueba parecía buena — lo cual es una muestra demasiado pequeña para ser fiable.',
          'Los 5 criterios de puntuación (puntúa cada uno de 0–2 por ejecución):',
        ],
        items: [
          '**Tarea completa (0–2):** ¿La salida responde al brief? Puntúa 0 si el brief no está abordado, 1 si está parcialmente abordado, 2 si aborda completamente el brief incluyendo todas las secciones y ángulos solicitados.',
          '**Cumplimiento de formato (0–2):** ¿La salida coincide con la estructura especificada — niveles de encabezado correctos, recuento de palabras dentro del ±15% del objetivo, número correcto de viñetas o secciones?',
          '**Coincidencia de voz de marca (0–2):** ¿La salida usa los descriptores de tono y los términos de la lista de vocabulario, y evita los términos de la lista negativa? Puntúa 0 si la salida suena genérica o usa frases prohibidas, 2 si coincide consistentemente con la codificación de marca.',
          '**Precisión factual (0–2):** ¿Son verificables y precisas todas las afirmaciones fácticas en la salida? Puntúa 0 si hay afirmaciones no verificadas o datos alucinados, 2 si todas las afirmaciones son precisas o claramente enmarcadas como ejemplos.',
          '**Alineación CTA/objetivo (0–2):** ¿La salida incluye la llamada a la acción requerida y el contenido conduce hacia el objetivo declarado? Puntúa 0 si la CTA falta o está desalineada, 2 si está presente y es efectiva.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Umbral de despliegue',
            text: 'Despliega el prompt si la puntuación media en los 5 criterios a lo largo de 10 ejecuciones de prueba es 1.5 o superior (sobre 2.0). Una puntuación inferior a 1.5 significa que el prompt produce demasiadas salidas parciales o fallidas para ser fiable en producción sin sobrecarga adicional de revisión por ejecución.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'Dónde guardar las plantillas: una biblioteca de prompts compartida',
        content: [
          '**Guarda las plantillas en un único lugar compartido, con una persona responsable de cada una, para que una corrección llegue a todo el equipo.** Para empezar basta un documento o una base de datos compartida; los equipos de desarrollo que llaman al modelo desde código suelen guardar los prompts en el repositorio. Registra en cada plantilla:',
        ],
        items: [
          '**Nombre y finalidad:** a qué tipo de contenido y canal sirve.',
          '**Responsable:** quién aprueba cambios y retira la plantilla.',
          '**Entradas:** lo que debe aportar quien escribe: brief, audiencia y material fuente.',
          '**Texto del prompt y ejemplos:** el texto completo y las muestras aprobadas.',
          '**Versión y nota de cambio:** qué cambió y por qué, para poder volver atrás.',
          '**Última prueba:** fecha, modelo usado y puntuación media. Consulta el [control de versiones de prompts](/es/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'Errores frecuentes en los prompts de equipos de contenido',
        content: [
          '**La mayoría de los prompts de contenido flojos fallan porque se dejó una decisión al modelo.** Revisa estos puntos:',
        ],
        items: [
          '**Sin material fuente:** el modelo rellena huecos con afirmaciones verosímiles pero no verificadas. Pega los datos aprobados e indica qué hacer si falta alguno.',
          '**Palabras prohibidas sin alternativa:** di qué escribir en su lugar, no solo qué evitar.',
          '**Una plantilla para todos los canales:** longitud y estructura cambian, así que sepáralas.',
          '**Cambios sin probar:** repite las 10 ejecuciones tras cambiar la plantilla o el modelo.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: 'Los equipos de contenido pueden reducir los ciclos de revisión codificando los requisitos de calidad — tono, formato, recuento de palabras y restricciones de marca — directamente en sus prompts. Usa el framework CRAFT (Context, Role, Audience, Format, Tone) como base para todos los prompts de contenido. La codificación de voz de marca requiere 4 componentes: 3 adjetivos de tono, una lista de vocabulario de 5–10 términos, una lista negativa de 5–10 términos y 3–5 ejemplos de referencia. Los canales distintos necesitan plantillas distintas: blog (800–1200 palabras con estructura H1/H2), LinkedIn (150–300 palabras, sin encabezados), email (asunto + gancho + cuerpo + CTA en menos de 150 palabras). Ejecuta una revisión editorial en 3 fases para contenido publicado (precisión factual → cumplimiento de marca → pulido final; omite la fase 1 para contenido de bajo riesgo). Despliega solo cuando la puntuación media en una rúbrica de 5 puntos alcance 1.5 o superior en 10 ejecuciones de prueba.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Cómo reducen los equipos de contenido los ciclos de revisión de IA con el prompt engineering?', a: 'Los equipos de contenido pueden reducir los ciclos de revisión codificando los criterios de calidad — tono, formato, recuento de palabras, vocabulario de marca y listas negativas — directamente en el prompt antes de la generación. Cuando los requisitos de salida son explícitos, el contenido generado por IA llega más cerca del objetivo y requiere menos rondas de revisión.' },
          { q: '¿Qué es el framework CRAFT y cuándo deben usarlo los equipos de contenido?', a: 'CRAFT significa Context, Role, Audience, Format y Tone. Es un framework de prompts estructurado adecuado para trabajo creativo y de contenido porque organiza las cinco dimensiones más relevantes para las salidas de contenido. Úsalo como estructura base para cualquier prompt de contenido que involucre voz de marca, requisitos de formato o revisión multi-stakeholder.' },
          { q: '¿Cuántos ejemplos de marca necesito en un prompt de voz de marca?', a: 'Empieza con 3 a 5 muestras aprobadas; es el rango que recomienda la guía de prompting de Anthropic. Elige temas distintos para que el modelo capte la voz y no una sola estructura, y tómalas del canal objetivo. No uses un ejemplo de LinkedIn para un brief de email.' },
          { q: '¿Cuándo debe un equipo de contenido omitir la fase de revisión de precisión factual?', a: 'Omite la fase de precisión factual solo para contenido de bajo riesgo que no contiene afirmaciones fácticas — subtítulos de redes sociales que anuncian un evento, CTAs cortos, u opciones de línea de asunto. Cualquier contenido que haga afirmaciones sobre productos, precios, rendimiento o terceros requiere una verificación factual antes de la publicación.' },
          { q: '¿Cómo configuro una plantilla de contenido que funcione consistentemente en múltiples modelos?', a: 'Prueba la misma plantilla en 2–3 modelos de proveedores distintos con 10+ ejecuciones de prueba cada uno. Usa la rúbrica de puntuación de calidad de 5 puntos para evaluar la consistencia. Si todos los modelos obtienen 1.5+, la plantilla es portable. Si un modelo cae por debajo de 1.5, revisa el prompt en lugar de adoptar una versión específica del modelo.' },
          { q: '¿Cuál es el umbral de despliegue para un prompt de contenido?', a: 'Despliega el prompt si la puntuación media en todos los 5 criterios (tarea completa, cumplimiento de formato, coincidencia de voz de marca, precisión factual, alineación CTA) es 1.5 o superior (en escala 0–2) en 10 ejecuciones de prueba. Una puntuación inferior a 1.5 indica demasiadas salidas parciales o fallidas para uso en producción sin sobrecarga de revisión.' },
          { q: '¿Qué límites de caracteres deben incluir las plantillas para redes sociales?', a: 'LinkedIn admite hasta 3000 caracteres por publicación, X 280 caracteres ponderados e Instagram 2200 caracteres con hasta 30 hashtags. X cuenta doble los caracteres chinos, japoneses y coreanos. Fija tu propio objetivo por debajo del límite.' },
          { q: '¿Dónde debe guardar un equipo de contenido sus plantillas de prompts?', a: 'En un documento o base de datos compartida, o en el repositorio de código si los prompts se ejecutan desde código. Cada plantilla necesita responsable, nota de versión, ejemplos aprobados y la fecha de su última prueba.' },
          { q: '¿El contenido redactado con IA necesita revisión humana antes de publicarse?', a: 'Sí. La guía de Google sobre contenido generado con IA pide verificar los datos y revisarlo antes de publicar, incluidos títulos, meta descriptions, datos estructurados y texto alternativo. También advierte que producir muchas páginas sin valor añadido puede infringir su política de spam.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          { title: 'El framework CRAFT', url: '/es/frameworks/craft' },
          { title: 'Codificar la voz de marca en prompts', url: '/es/prompt-engineering/your-brand-voice-ai' },
          { title: 'Gestión de bibliotecas de prompts para equipos', url: '/es/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Control de versiones de prompts', url: '/es/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Flujo de revisión de prompts en equipo', url: '/es/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'Elegir un framework de prompts para equipos', url: '/es/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'Pruebas de prompts con varios modelos', url: '/es/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          { title: 'Anthropic: buenas prácticas de prompting', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: guía de prompt engineering', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Búsqueda de Google: contenido generado con IA', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Búsqueda de Google: títulos en los resultados', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Búsqueda de Google: meta descriptions y fragmentos', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'Ayuda de LinkedIn: límite de caracteres', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: recuento de caracteres', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: referencia de Instagram (límites de pie de foto)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automação',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-pt.webp',
    title: 'Prompt engineering para equipes de conteúdo: modelos, fluxos de revisão e controles de qualidade',
    dateModified: '2026-12-14',
    seoTitle: 'Prompts para equipes de conteúdo: modelos e revisão',
    metaDescription: 'Prompts para equipes de conteúdo: voz da marca, 5 modelos reutilizáveis (blog, social, SEO, email), fluxo de revisão e pontuação de qualidade.',
    ogDescription: 'Guia de PE para equipes de conteúdo: como codificar a voz da marca em prompts, 5 modelos reutilizáveis, fluxo de revisão editorial e pontuação de qualidade.',
    twitterDescription: 'PE para equipes de conteúdo: codificação de voz da marca, 5 modelos, fluxo de revisão editorial, checklist de pontuação de qualidade.',
    intro: 'As equipes de conteúdo que adotam o prompt engineering podem reduzir os ciclos de revisão — não aceitando saídas de IA de menor qualidade, mas codificando os requisitos de qualidade diretamente em seus prompts antes do início da geração. Este guia cobre como especificar a voz da marca, quais modelos padronizar e como pontuar a qualidade dos prompts de forma sistemática.',
    leadAnswerBlock: '**As equipes de conteúdo podem reduzir os ciclos de revisão codificando os requisitos de saída — tom, formato, contagem de palavras e restrições de marca — diretamente em seus prompts.** Uma falha de PE comum nas equipes de conteúdo é deixar os critérios de qualidade implícitos e então revisá-los manualmente após o fato.',
    quickFacts: [
      'Coloque tom, formato, tamanho e limites de marca no prompt antes de gerar, para revisar com base em critérios escritos',
      'Codificar a voz da marca exige 4 componentes: 3 adjetivos de tom, lista de vocabulário (5–10 termos), lista negativa e 3–5 exemplos aprovados',
      'Use o CRAFT (Context, Role, Audience, Format, Tone) como base dos prompts de conteúdo',
      'Cada canal precisa de um modelo: blog (H1/H2, 800–1200 palavras), LinkedIn (150–300 palavras), email (menos de 150 palavras)',
      'A revisão editorial tem 3 etapas: fatos, marca e polimento final',
      'Implante somente com média de 1,5 ou mais (escala 0–2) em 10 execuções',
    ],
    toc: [
      { label: 'O que torna o prompting de equipes de conteúdo diferente?', anchor: 'content-team-challenges' },
      { label: 'Como codificar a voz da marca em um prompt', anchor: 'brand-voice-encoding' },
      { label: '5 modelos de prompts de conteúdo reutilizáveis', anchor: 'five-templates' },
      { label: 'Limites de cada canal para colocar nos modelos', anchor: 'channel-limits' },
      { label: 'Exemplo: um prompt preenchido para um post no LinkedIn', anchor: 'filled-example' },
      { label: 'Fluxo de revisão editorial para conteúdo gerado por IA', anchor: 'review-workflow' },
      { label: 'Checklist de pontuação de qualidade para prompts de conteúdo', anchor: 'quality-scoring' },
      { label: 'Onde guardar os modelos: uma biblioteca de prompts compartilhada', anchor: 'shared-library' },
      { label: 'Erros comuns em prompts de equipes de conteúdo', anchor: 'common-mistakes' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Engineering para equipes de conteúdo',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/pt/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'Prompt engineering para equipes de conteúdo: modelos, fluxos de revisão e controles de qualidade',
      description: 'Como as equipes de conteúdo codificam a voz da marca, constroem modelos de prompts reutilizáveis para 5 tipos de conteúdo, executam fluxos de revisão editorial e pontuam a qualidade dos prompts de forma sistemática.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'pt-BR',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'pt'),
      keywords: ['prompt engineering', 'equipes de conteúdo', 'voz da marca', 'modelos de conteúdo', 'fluxo de trabalho editorial'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'Pontos-chave',
        isTldr: true,
        items: [
          'Codifique os requisitos de saída — tom, formato, contagem de palavras e restrições de marca — diretamente no prompt, não como critérios de revisão pós-geração.',
          'A codificação de voz da marca requer 4 componentes: descritor de tom (3 adjetivos), lista de vocabulário (5–10 termos de marca), lista negativa (5–10 palavras a evitar) e 3–5 exemplos de referência.',
          'Use o framework CRAFT (Context, Role, Audience, Format, Tone) como base para todos os prompts de conteúdo — ele organiza as 5 dimensões mais relevantes para as saídas de conteúdo.',
          'Uma revisão editorial em 3 etapas (precisão factual → conformidade de marca → polimento final) aplica-se a artigos publicados. Pule a etapa 1 para conteúdo de baixo risco como publicações em redes sociais.',
          'Implante um prompt apenas se ele atingir uma pontuação média de qualidade de 1,5 ou superior (na escala 0–2 por critério) em 10 execuções de teste.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: 'O que torna o prompting de equipes de conteúdo diferente?',
        snippets: [
          { type: 'in-one-sentence', text: 'Equipes de conteúdo precisam de prompts que sustentem uma voz de marca entre vários redatores e centenas de peças, então o problema difícil é consistência e reúso, não conseguir um bom rascunho.' },
          { type: 'in-plain-terms', text: 'Uma redatora sozinha pode reescrever até soar certo. Um time não: cinco pessoas improvisando cinco prompts produzem cinco vozes. O prompt vira o guia de estilo, e é por isso que ele precisa estar escrito e compartilhado.' },
        ],
        content: [
          '**O prompting de equipes de conteúdo difere do prompting de desenvolvedores porque os critérios de qualidade são subjetivos, multi-stakeholder e dependentes do canal.** Três desafios específicos do prompt engineering para equipes de conteúdo:',
        ],
        items: [
          '**A voz da marca é difícil de especificar com precisão:** Instruções genéricas como "escreva em um tom amigável" são muito vagas para saídas consistentes. A codificação eficaz de voz da marca requer adjetivos específicos do guia de estilo, uma lista de vocabulário de termos preferidos, uma lista negativa de palavras a evitar e exemplos de referência.',
          '**O comprimento e o formato da saída variam por canal:** Um rascunho de blog requer estrutura H1 + H2 e 800–1200 palavras. Uma publicação no LinkedIn requer 150–300 palavras e sem estrutura de cabeçalhos H. Um email requer linha de assunto, gancho, corpo e CTA em menos de 150 palavras. Cada canal precisa de um modelo específico — não um prompt genérico de "escreva conteúdo".',
          '**Os fluxos de revisão envolvem múltiplos stakeholders:** A revisão de conteúdo tipicamente envolve um autor (precisão factual), um revisor de marca (conformidade de marca) e um editor (polimento final). Os prompts que deixam os critérios de qualidade implícitos obrigam os três revisores a aplicar seus próprios padrões — produzindo feedback inconsistente e ciclos de revisão mais longos.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Decisão de framework',
            text: 'O CRAFT (Context, Role, Audience, Format, Tone) serve de base para prompts de conteúdo porque leitor e tom têm campos próprios. A opção CRAFT integrada no PromptQuorum usa, em vez disso, Context, Role, Action, Format, Target.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'Como codificar a voz da marca em um prompt',
        content: [
          '**A codificação de voz da marca requer 4 componentes no prompt: descritor de tom, lista de vocabulário, lista negativa e exemplos de referência.** Teste a codificação nos seus próprios briefs: adjetivos de tom deixam mais margem de interpretação do que exemplos aprovados.',
          'Os 4 componentes necessários:',
        ],
        items: [
          '**Descritor de tom:** 3 adjetivos do seu guia de estilo que descrevem a personalidade da marca (ex.: "direto, prático, confiante"). Esses adjetivos comprimem as diretrizes da marca em uma forma que o modelo pode aplicar a cada frase.',
          '**Lista de vocabulário:** 5–10 termos específicos da marca a usar — nomes de produtos, verbos preferidos, frases características que definem como a marca se comunica (ex.: "construir, lançar, iterar" para uma marca voltada a desenvolvedores).',
          '**Lista negativa:** 5–10 palavras ou frases a evitar — tipicamente jargão corporativo, superlativos, clichês ou terminologia da concorrência (ex.: evitar "inovador, aproveitar, sem atrito, revolucionário").',
          '**Exemplos de referência:** 3–5 amostras aprovadas coladas direto no prompt, a faixa recomendada pelo [guia de prompting da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). Varie os exemplos e use o mesmo canal e tipo de conteúdo da saída desejada.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'Teste sua codificação',
            text: 'Rode o mesmo brief com e sem a codificação de voz e peça uma nota para as duas saídas. Se a nota não melhorar pelo menos 20%, revise os exemplos e o vocabulário.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 modelos de prompts de conteúdo reutilizáveis',
        content: [
          '**Cinco tipos de conteúdo cobrem boa parte da rotina de uma equipe de conteúdo: rascunhos de blog, publicações sociais, resumos de conteúdo, tags meta SEO e emails.** Padronizar um modelo por tipo elimina a improvisação de prompts por tarefa que cria inconsistência.',
        ],
        numberedItems: [
          'Rascunho de blog: role=estrategista de conteúdo, brief=[tópico+audiência+ângulo], format=[H1+3 H2s+conclusão], word_count=[alvo], brand_voice=[3 adjetivos de tom], tone_examples=[2 amostras aprovadas do mesmo canal]',
          'Publicação social: role=gestor de redes sociais, platform=[LinkedIn/X/Instagram], topic=[brief], character_limit=[limite da plataforma: LinkedIn 3000, X 280, Instagram 2200], cta=[ação desejada], brand_voice=[3 adjetivos de tom]',
          'Resumo de conteúdo: role=editor, source=[cole o conteúdo aqui], output=[resumo executivo de 3 pontos + 1 versão de comprimento de tweet em menos de 280 caracteres], audience=[papel do leitor], reading_level=[nível alvo]',
          'SEO Meta: role=redator SEO, page_topic=[tópico], primary_keyword=[palavra-chave], title_max=60 caracteres, description_max=155 caracteres, include_keyword_in=[tanto título quanto descrição], avoid=[voz passiva, frases de preenchimento]',
          'Email: role=redator de email, objective=[objetivo de conversão], audience=[segmento], subject_line_options=[3 opções com diferentes ganchos], body_structure=[gancho+proposta de valor+cta], word_count=[menos de 150 palavras para o corpo]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'Limites de cada canal para colocar nos modelos',
        content: [
          '**Escreva no modelo o limite publicado pela plataforma como teto e defina abaixo dele sua própria meta, mais curta.** Os limites vêm da documentação das plataformas; o X conta em dobro os caracteres chineses, japoneses e coreanos e cada URL como 23 caracteres.',
        ],
        columns: [
          'Canal',
          'Limite publicado',
          'O que definir no modelo',
        ],
        rows: [
          { 'Canal': '[Post no LinkedIn](https://www.linkedin.com/help/linkedin/answer/a528176)', 'Limite publicado': '3000 caracteres', 'O que definir no modelo': 'Sua meta, ex.: 150–300 palavras' },
          { 'Canal': '[Post no X](https://docs.x.com/fundamentals/counting-characters)', 'Limite publicado': '280 caracteres ponderados', 'O que definir no modelo': 'Meta menor se houver link' },
          { 'Canal': '[Legenda no Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'Limite publicado': '2200 caracteres, 30 hashtags', 'O que definir no modelo': 'Quantidade de hashtags desejada' },
          { 'Canal': '[Título no Google](https://developers.google.com/search/docs/appearance/title-link)', 'Limite publicado': 'Sem limite fixo, corte pela largura', 'O que definir no modelo': 'Sua meta interna, ex.: 60' },
          { 'Canal': '[Meta description](https://developers.google.com/search/docs/appearance/snippet)', 'Limite publicado': 'Sem limite fixo, corte pela largura', 'O que definir no modelo': 'Sua meta interna, ex.: 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'Exemplo: um prompt preenchido para um post no LinkedIn',
        content: [
          '**Um modelo preenchido troca cada colchete por uma decisão que o time já tomou.** O produto e as amostras são fictícios; use o seu próprio material aprovado.',
        ],
        codeLanguage: 'text',
        codeBlock: `Contexto: Estamos anunciando threads de comentários compartilhadas na nossa ferramenta de projetos.
Material de origem (use somente estes fatos): [cole a nota de versão aprovada]
Papel: Você é nosso editor de redes sociais.
Público: Líderes de equipe que conduzem reuniões semanais de status.
Formato: post no LinkedIn, 150-200 palavras, parágrafos curtos, uma pergunta no final.
Tom: direto, prático, calmo.
Use estes termos: thread, registro de decisões, passagem de bastão.
Em vez de "revolucionário" ou "sem atrito", nomeie a tarefa concreta que fica mais fácil.
Exemplos da nossa voz:
<exemplo>[post aprovado 1]</exemplo>
<exemplo>[post aprovado 2]</exemplo>
<exemplo>[post aprovado 3]</exemplo>
Chamada para ação: convide a ler a nota de versão.
Se faltar um fato no material de origem, escreva [FALTA] em vez de supor.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'Fluxo de revisão editorial para conteúdo gerado por IA',
        content: [
          '**Um processo de revisão editorial em 3 etapas aplica padrões de qualidade consistentes ao conteúdo gerado por IA sem exigir que cada revisor defina seus próprios critérios.** As 3 etapas correspondem às 3 dimensões de qualidade que mais frequentemente falham no conteúdo gerado por IA: precisão factual, conformidade de marca e qualidade de escrita.',
          'As 3 etapas de revisão:',
        ],
        items: [
          '**Etapa 1 — Precisão factual (autor):** A pessoa que enviou o brief revisa a saída para verificar a correção factual. Verifica: todas as afirmações sobre o produto são precisas? As estatísticas e dados são reais e corretamente atribuídos? Os nomes e detalhes de terceiros estão corretos? Esta etapa requer expertise no domínio, não expertise editorial.',
          '**Etapa 2 — Conformidade de marca (revisor de marca):** Um gestor de marca ou editor de conteúdo sênior verifica a saída em relação aos componentes de codificação de voz da marca: corresponde ao descritor de tom? Usa termos da lista de vocabulário e evita os termos da lista negativa? O registro geral corresponde aos exemplos de referência?',
          '**Etapa 3 — Polimento final (editor):** Um editor verifica o fluxo, as transições, a legibilidade e a eficácia da CTA. Esta é a etapa onde ocorre a edição no nível da frase.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Quando pular a etapa 1',
            text: 'Pule a etapa 1 só em conteúdo sem afirmações factuais, como CTAs curtos ou linhas de assunto. O que afirma algo sobre produtos, desempenho ou terceiros passa pelas 3 etapas.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'Checklist de pontuação de qualidade para prompts de conteúdo',
        content: [
          '**Uma checklist de pontuação de qualidade de 5 pontos aplicada em 10 execuções de teste fornece um limite repetível para decidir se deve implantar um prompt de conteúdo para sua equipe.** Sem um sistema de pontuação, as decisões de implantação de prompts são baseadas em se a última execução de teste pareceu boa — o que é uma amostra pequena demais para ser confiável.',
          'Os 5 critérios de pontuação (pontue cada um de 0–2 por execução):',
        ],
        items: [
          '**Tarefa concluída (0–2):** A saída responde ao brief? Pontue 0 se o brief não for abordado, 1 se for parcialmente abordado, 2 se abordar completamente o brief incluindo todas as seções e ângulos solicitados.',
          '**Conformidade de formato (0–2):** A saída corresponde à estrutura especificada — níveis de cabeçalho corretos, contagem de palavras dentro de ±15% do alvo, número correto de marcadores ou seções?',
          '**Correspondência de voz da marca (0–2):** A saída usa os descritores de tom e os termos da lista de vocabulário, e evita os termos da lista negativa? Pontue 0 se a saída soar genérica ou usar frases proibidas, 2 se corresponder consistentemente à codificação da marca.',
          '**Precisão factual (0–2):** Todas as afirmações factuais na saída são verificáveis e precisas? Pontue 0 se houver afirmações não verificadas ou dados alucinados, 2 se todas as afirmações forem precisas ou claramente enquadradas como exemplos.',
          '**Alinhamento CTA/objetivo (0–2):** A saída inclui o call to action requerido e o conteúdo leva em direção ao objetivo declarado? Pontue 0 se a CTA estiver ausente ou desalinhada, 2 se estiver presente e for eficaz.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Limite de implantação',
            text: 'Implante o prompt se a pontuação média em todos os 5 critérios ao longo de 10 execuções de teste for 1,5 ou superior (de 2,0). Uma pontuação abaixo de 1,5 significa que o prompt está produzindo saídas parciais ou com falhas demais para ser confiável em produção sem sobrecarga adicional de revisão por execução.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'Onde guardar os modelos: uma biblioteca de prompts compartilhada',
        content: [
          '**Guarde os modelos em um único lugar compartilhado, com um responsável por cada um, para que uma correção chegue a todos os redatores.** Para começar, um documento ou banco de dados compartilhado basta; equipes de desenvolvimento que chamam o modelo pelo código costumam guardar os prompts no repositório. Registre em cada modelo:',
        ],
        items: [
          '**Nome e finalidade:** qual tipo de conteúdo e canal ele atende.',
          '**Responsável:** quem aprova mudanças e aposenta o modelo.',
          '**Entradas:** o que o redator precisa fornecer: brief, público e material de origem.',
          '**Texto do prompt e exemplos:** o texto completo e as amostras aprovadas.',
          '**Versão e nota de mudança:** o que mudou e por quê, para poder voltar atrás.',
          '**Último teste:** data, modelo usado e pontuação média. Veja [controle de versão de prompts](/pt/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns em prompts de equipes de conteúdo',
        content: [
          '**A maioria dos prompts de conteúdo fracos falha porque uma decisão ficou para o modelo.** Verifique:',
        ],
        items: [
          '**Sem material de origem:** o modelo preenche lacunas com afirmações plausíveis, mas não verificadas. Cole os fatos aprovados e diga o que fazer quando faltar um.',
          '**Palavras proibidas sem substituição:** diga o que escrever no lugar, não só o que evitar.',
          '**Um modelo para todos os canais:** tamanho e estrutura mudam, então separe.',
          '**Mudanças sem teste:** repita as 10 execuções depois de alterar o modelo de prompt ou o modelo de linguagem.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: 'As equipes de conteúdo podem reduzir os ciclos de revisão codificando os requisitos de qualidade — tom, formato, contagem de palavras e restrições de marca — diretamente em seus prompts. Use o framework CRAFT (Context, Role, Audience, Format, Tone) como base para todos os prompts de conteúdo. A codificação de voz da marca requer 4 componentes: 3 adjetivos de tom, uma lista de vocabulário de 5–10 termos, uma lista negativa de 5–10 termos e 3–5 exemplos de referência. Canais diferentes precisam de modelos diferentes: blog (800–1200 palavras com estrutura H1/H2), LinkedIn (150–300 palavras, sem cabeçalhos), email (assunto + gancho + corpo + CTA em menos de 150 palavras). Execute uma revisão editorial em 3 etapas para conteúdo publicado (precisão factual → conformidade de marca → polimento final; pule a etapa 1 para conteúdo de baixo risco). Implante apenas quando a pontuação média em uma rubrica de 5 pontos atingir 1,5 ou superior em 10 execuções de teste.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Como as equipes de conteúdo reduzem os ciclos de revisão de IA com o prompt engineering?', a: 'As equipes de conteúdo podem reduzir os ciclos de revisão codificando os critérios de qualidade — tom, formato, contagem de palavras, vocabulário de marca e listas negativas — diretamente no prompt antes da geração. Quando os requisitos de saída são explícitos, o conteúdo gerado por IA chega mais próximo do alvo e requer menos rodadas de revisão.' },
          { q: 'O que é o framework CRAFT e quando as equipes de conteúdo devem usá-lo?', a: 'CRAFT significa Context, Role, Audience, Format e Tone. É um framework de prompts estruturado adequado para trabalho criativo e de conteúdo porque organiza as cinco dimensões mais relevantes para saídas de conteúdo. Use-o como estrutura base para qualquer prompt de conteúdo que envolva voz da marca, requisitos de formato ou revisão multi-stakeholder.' },
          { q: 'Quantos exemplos de marca preciso em um prompt de voz da marca?', a: 'Comece com 3 a 5 amostras aprovadas; é a faixa que o guia de prompting da Anthropic recomenda. Escolha temas diferentes para o modelo captar a voz, e não uma única estrutura, e use amostras do canal alvo. Não use um exemplo do LinkedIn para um brief de email.' },
          { q: 'Quando uma equipe de conteúdo deve pular a etapa de revisão de precisão factual?', a: 'Pule a etapa de precisão factual apenas para conteúdo de baixo risco que não contém afirmações factuais — legendas de redes sociais anunciando um evento, CTAs curtos ou opções de linhas de assunto. Qualquer conteúdo que faça afirmações sobre produtos, preços, desempenho ou terceiros requer uma verificação factual antes da publicação.' },
          { q: 'Como configuro um modelo de conteúdo que funcione consistentemente em vários modelos?', a: 'Teste o mesmo modelo em 2–3 modelos de provedores diferentes com 10+ execuções de teste cada. Use a rubrica de pontuação de qualidade de 5 pontos para avaliar a consistência. Se todos os modelos pontuarem 1,5+, o modelo é portátil. Se um modelo cair abaixo de 1,5, revise o prompt em vez de adotar uma versão específica do modelo.' },
          { q: 'Qual é o limite de implantação para um prompt de conteúdo?', a: 'Implante o prompt se a pontuação média em todos os 5 critérios (tarefa concluída, conformidade de formato, correspondência de voz da marca, precisão factual, alinhamento CTA) for 1,5 ou superior (na escala 0–2) em 10 execuções de teste. Uma pontuação abaixo de 1,5 indica saídas parciais ou com falhas demais para uso em produção sem sobrecarga de revisão.' },
          { q: 'Quais limites de caracteres os modelos para redes sociais devem incluir?', a: 'Posts no LinkedIn aceitam até 3000 caracteres, posts no X 280 caracteres ponderados e legendas no Instagram 2200 caracteres com até 30 hashtags. O X conta em dobro os caracteres chineses, japoneses e coreanos. Defina sua própria meta abaixo do limite.' },
          { q: 'Onde uma equipe de conteúdo deve guardar seus modelos de prompt?', a: 'Em um documento ou banco de dados compartilhado, ou no repositório de código se os prompts rodam pelo código. Cada modelo precisa de responsável, nota de versão, exemplos aprovados e a data do último teste.' },
          { q: 'Conteúdo rascunhado com IA precisa de revisão humana antes de publicar?', a: 'Sim. A orientação do Google sobre conteúdo gerado por IA pede checagem de fatos e revisão antes da publicação, inclusive de títulos, meta descriptions, dados estruturados e texto alternativo. Ela também avisa que produzir muitas páginas sem valor adicional pode violar a política de spam.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          { title: 'O framework CRAFT', url: '/pt/frameworks/craft' },
          { title: 'Como codificar a voz da marca em prompts', url: '/pt/prompt-engineering/your-brand-voice-ai' },
          { title: 'Gestão de bibliotecas de prompts para equipes', url: '/pt/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Controle de versão de prompts', url: '/pt/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Fluxo de revisão de prompts em equipe', url: '/pt/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'Escolha de framework de prompts para equipes', url: '/pt/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'Testes de prompts com vários modelos', url: '/pt/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          { title: 'Anthropic: boas práticas de prompting', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: guia de prompt engineering', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Pesquisa Google: conteúdo gerado por IA', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Pesquisa Google: links de título', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Pesquisa Google: meta descriptions e snippets', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'Ajuda do LinkedIn: limite de caracteres', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: contagem de caracteres', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: referência do Instagram (limites de legenda)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automatisation',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-fr.webp',
    title: "Prompt Engineering pour les équipes contenu : templates, flux de validation et contrôles qualité",
    dateModified: '2026-12-14',
    seoTitle: 'Prompt Engineering : templates pour équipes contenu',
    metaDescription: 'Prompts pour équipes contenu : voix de marque, 5 templates (blog, social, résumé, SEO, email), limites des canaux, workflow de révision et scoring qualité.',
    ogDescription: "Guide PE équipes contenu : encoder la voix de marque dans les prompts, 5 templates réutilisables, workflow de révision éditoriale et scoring qualité.",
    twitterDescription: "PE pour équipes contenu : encodage voix de marque, 5 templates, flux de révision éditorial, checklist qualité.",
    intro: "Les équipes contenu qui adoptent le prompt engineering peuvent réduire leurs cycles de révision — non pas en acceptant une qualité inférieure, mais en encodant les exigences de qualité directement dans leurs prompts avant la génération.",
    leadAnswerBlock: "**Les équipes contenu peuvent réduire les cycles de révision en encodant les exigences de sortie — ton, format, nombre de mots et contraintes de marque — directement dans leurs prompts.** Une erreur de PE fréquente des équipes contenu est de laisser les critères qualité implicites puis de les vérifier manuellement après coup.",
    quickFacts: [
      'Inscrivez ton, format, longueur et limites de marque dans le prompt avant la génération, pour relire selon des critères écrits',
      'Encoder la voix de marque demande 4 composants : 3 adjectifs de ton, un vocabulaire (5–10 termes), une liste d\'exclusion et 3 à 5 exemples approuvés',
      'Utilisez CRAFT (Context, Role, Audience, Format, Tone) comme base des prompts contenu',
      'Chaque canal a son template : blog (H1/H2, 800–1200 mots), LinkedIn (150–300 mots), email (moins de 150 mots)',
      'La révision éditoriale compte 3 étapes : faits, marque, polish final',
      'Déployez à partir de 1,5 de moyenne (échelle 0–2) sur 10 tests',
    ],
    toc: [
      { label: "Qu'est-ce qui distingue le prompting des équipes contenu ?", anchor: 'content-team-challenges' },
      { label: "Comment encoder la voix de marque dans un prompt", anchor: 'brand-voice-encoding' },
      { label: '5 templates de prompts contenu réutilisables', anchor: 'five-templates' },
      { label: 'Les limites des canaux à inscrire dans vos templates', anchor: 'channel-limits' },
      { label: 'Exemple : un prompt rempli pour un post LinkedIn', anchor: 'filled-example' },
      { label: "Workflow de révision éditoriale pour le contenu généré par IA", anchor: 'review-workflow' },
      { label: "Checklist de scoring qualité pour les prompts contenu", anchor: 'quality-scoring' },
      { label: 'Où ranger les templates : une bibliothèque de prompts partagée', anchor: 'shared-library' },
      { label: 'Erreurs fréquentes dans les prompts des équipes contenu', anchor: 'common-mistakes' },
      { label: 'Questions fréquemment posées', anchor: 'faq' },
      { label: 'Lectures recommandées', anchor: 'related-reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermédiaire',
    primaryTerm: 'Prompt Engineering pour équipes contenu',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/fr/prompt-engineering/prompt-engineering-for-content-teams',
      headline: "Prompt Engineering pour les équipes contenu : templates, flux de validation et contrôles qualité",
      description: "Comment les équipes contenu encodent la voix de marque, construisent des templates réutilisables pour 5 types de contenu, opèrent des workflows de révision éditoriale et évaluent la qualité des prompts.",
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'fr',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'fr'),
      keywords: ['prompt engineering', 'équipes contenu', 'voix de marque', 'templates contenu', 'workflow éditorial'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'Points clés',
        isTldr: true,
        items: [
          "Encodez les exigences de sortie — ton, format, nombre de mots et contraintes de marque — directement dans le prompt, pas comme critères de révision post-génération.",
          "L'encodage de la voix de marque nécessite 4 composants : descripteur de ton (3 adjectifs), liste de vocabulaire (5–10 termes de marque), liste d'exclusion (5–10 mots à éviter) et 3–5 exemples de référence.",
          "Utilisez le framework CRAFT (Contexte, Rôle, Audience, Format, Ton) comme base pour tous les prompts contenu.",
          "Un processus de révision éditoriale en 3 étapes (exactitude factuelle → conformité marque → polish final) s'applique aux articles publiés. Ignorez l'étape 1 pour le contenu à faible enjeu.",
          "Déployez un prompt uniquement s'il atteint un score qualité moyen de 1,5 ou plus (sur une échelle 0–2 par critère) sur 10 tests.",
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: "Qu'est-ce qui distingue le prompting des équipes contenu ?",
        snippets: [
          { type: 'in-one-sentence', text: 'Les équipes contenu ont besoin de prompts capables de tenir une voix de marque sur de nombreux rédacteurs et des centaines de contenus : la difficulté tient à la cohérence et à la réutilisation, pas à obtenir un bon brouillon.' },
          { type: 'in-plain-terms', text: 'Une rédactrice seule peut réécrire jusqu\'à ce que le ton soit juste. Une équipe non : cinq personnes improvisant cinq prompts produisent cinq voix. Le prompt devient la charte éditoriale, d\'où la nécessité de l\'écrire et de le partager.' },
        ],
        content: [
          "**Le prompting des équipes contenu diffère du prompting des développeurs parce que les critères qualité sont subjectifs, multi-parties prenantes et dépendants du canal.** Trois défis spécifiques aux équipes contenu :",
        ],
        items: [
          "**La voix de marque est difficile à spécifier précisément :** Des instructions génériques comme «écris sur un ton amical» sont trop vagues pour des sorties cohérentes. Un encodage efficace requiert des adjectifs spécifiques, une liste de vocabulaire et des exemples de référence.",
          "**La longueur et le format varient selon le canal :** Un brouillon de blog nécessite une structure H1+H2 et 800–1200 mots. Un post LinkedIn nécessite 150–300 mots. Chaque canal a besoin d'un template spécifique.",
          "**Les workflows de révision impliquent plusieurs parties prenantes :** La révision contenu comprend typiquement un auteur (exactitude factuelle), un responsable marque (conformité marque) et un éditeur (polish final).",
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Choix du framework',
            text: 'CRAFT (Context, Role, Audience, Format, Tone) sert de base aux prompts contenu, car le lecteur et le ton y ont chacun leur champ. L\'option CRAFT intégrée à PromptQuorum utilise en revanche Context, Role, Action, Format, Target.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: "Comment encoder la voix de marque dans un prompt",
        content: [
          '**L\'encodage de la voix de marque nécessite 4 composants dans le prompt : descripteur de ton, liste de vocabulaire, liste d\'exclusion et exemples de référence.** Testez l\'encodage sur vos propres briefs : des adjectifs de ton seuls laissent plus de place à l\'interprétation que des exemples approuvés.',
          'Les 4 composants nécessaires :',
        ],
        items: [
          "**Descripteur de ton :** 3 adjectifs de votre charte de style décrivant la personnalité de la marque (ex. «direct, pratique, confiant»).",
          "**Liste de vocabulaire :** 5–10 termes spécifiques à la marque à utiliser — noms de produits, verbes préférés, phrases caractéristiques.",
          "**Liste d'exclusion :** 5–10 mots ou expressions à éviter — jargon d'entreprise, superlatifs, clichés.",
          '**Exemples de référence :** 3 à 5 échantillons approuvés collés directement dans le prompt, la fourchette recommandée par le [guide de prompting d\'Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). Variez-les et prenez-les dans le même canal et le même type de contenu que la sortie visée.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'Testez votre encodage',
            text: 'Lancez le même brief avec et sans encodage de la voix et faites noter les deux sorties. Si la note ne progresse pas d\'au moins 20 %, revoyez les exemples et le vocabulaire.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 templates de prompts contenu réutilisables',
        content: [
          "**Cinq types de contenu couvrent une bonne part du travail courant des équipes contenu : brouillons de blog, posts sociaux, résumés, balises SEO meta et emails.**",
        ],
        numberedItems: [
          "Brouillon de blog : role=stratège contenu, brief=[sujet+audience+angle], format=[H1+3 H2s+conclusion], word_count=[cible], brand_voice=[3 adjectifs de ton], exemples_ton=[2 samples approuvés]",
          "Post social : role=responsable social media, platform=[LinkedIn/X/Instagram], topic=[brief], character_limit=[limite plateforme : LinkedIn 3000, X 280, Instagram 2200], cta=[action souhaitée], brand_voice=[3 adjectifs de ton]",
          "Résumé contenu : role=éditeur, source=[coller contenu ici], output=[résumé 3 points + version longueur tweet sous 280 caractères], audience=[rôle lecteur], reading_level=[niveau cible]",
          "SEO Meta : role=rédacteur SEO, page_topic=[sujet], primary_keyword=[mot-clé], title_max=60 caractères, description_max=155 caractères, inclure_keyword_dans=[titre+description]",
          "Email : role=rédacteur email, objective=[objectif de conversion], audience=[segment], subject_line_options=[3 options], body_structure=[accroche+valeur+cta], word_count=[moins de 150 mots pour le corps]",
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'Les limites des canaux à inscrire dans vos templates',
        content: [
          '**Inscrivez dans le template la limite publiée par la plateforme comme plafond, puis fixez en dessous votre propre objectif, plus court.** Ces limites viennent de la documentation des plateformes ; X compte double les caractères chinois, japonais et coréens, et chaque URL pour 23 caractères.',
        ],
        columns: [
          'Canal',
          'Limite publiée',
          'À fixer dans le template',
        ],
        rows: [
          { 'Canal': '[Post LinkedIn](https://www.linkedin.com/help/linkedin/answer/a528176)', 'Limite publiée': '3 000 caractères', 'À fixer dans le template': 'Votre longueur cible, ex. 150–300 mots' },
          { 'Canal': '[Post X](https://docs.x.com/fundamentals/counting-characters)', 'Limite publiée': '280 caractères pondérés', 'À fixer dans le template': 'Objectif plus bas si un lien est ajouté' },
          { 'Canal': '[Légende Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'Limite publiée': '2 200 caractères, 30 hashtags', 'À fixer dans le template': 'Nombre de hashtags voulu' },
          { 'Canal': '[Titre dans Google](https://developers.google.com/search/docs/appearance/title-link)', 'Limite publiée': 'Pas de limite fixe, coupé selon la largeur', 'À fixer dans le template': 'Votre cible interne, ex. 60' },
          { 'Canal': '[Meta description](https://developers.google.com/search/docs/appearance/snippet)', 'Limite publiée': 'Pas de limite fixe, coupée selon la largeur', 'À fixer dans le template': 'Votre cible interne, ex. 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'Exemple : un prompt rempli pour un post LinkedIn',
        content: [
          '**Un template rempli remplace chaque crochet par une décision déjà prise dans l\'équipe.** Le produit et les exemples sont fictifs ; utilisez vos propres contenus approuvés.',
        ],
        codeLanguage: 'text',
        codeBlock: `Contexte : nous annonçons des fils de commentaires partagés dans notre outil de projet.
Sources (n'utiliser que ces faits) : [coller la note de version approuvée]
Rôle : tu es notre responsable des réseaux sociaux.
Public : des responsables d'équipe qui animent des points hebdomadaires.
Format : post LinkedIn, 150 à 200 mots, paragraphes courts, une question à la fin.
Ton : direct, pratique, calme.
Termes à employer : fil, journal des décisions, passation.
Au lieu de « révolutionnaire » ou « fluide », nomme la tâche concrète qui devient plus simple.
Exemples de notre voix :
<exemple>[post approuvé 1]</exemple>
<exemple>[post approuvé 2]</exemple>
<exemple>[post approuvé 3]</exemple>
Appel à l'action : inviter à lire la note de version.
S'il manque un fait dans les sources, écris [MANQUANT] au lieu de deviner.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: "Workflow de révision éditoriale pour le contenu généré par IA",
        content: [
          "**Un processus de révision éditoriale en 3 étapes applique des standards qualité cohérents au contenu généré par IA sans que chaque réviseur doive définir ses propres critères.**",
          'Les 3 étapes de révision :',
        ],
        items: [
          "**Étape 1 — Exactitude factuelle (auteur) :** L'auteur du brief vérifie l'exactitude factuelle : toutes les affirmations produits sont-elles exactes ? Les statistiques sont-elles réelles et correctement attribuées ?",
          "**Étape 2 — Conformité marque (responsable marque) :** Un responsable marque vérifie la sortie par rapport aux composants d'encodage de la voix de marque.",
          "**Étape 3 — Polish final (éditeur) :** Un éditeur vérifie le flux, les transitions, la lisibilité et l'efficacité du CTA.",
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Quand ignorer l\'étape 1',
            text: 'Ignorez l\'étape 1 uniquement pour un contenu sans affirmation factuelle, comme un CTA court ou un objet d\'email. Toute affirmation sur des produits, des performances ou des tiers passe les 3 étapes.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: "Checklist de scoring qualité pour les prompts contenu",
        content: [
          "**Une checklist de scoring qualité en 5 points appliquée sur 10 tests donne un seuil reproductible pour décider si un prompt contenu est prêt pour le déploiement en équipe.**",
          'Les 5 critères (notés de 0 à 2 à chaque test) :',
        ],
        items: [
          "**Tâche accomplie (0–2) :** La sortie répond-elle au brief, incluant toutes les sections et angles demandés ?",
          "**Conformité au format (0–2) :** La sortie correspond-elle à la structure spécifiée — niveaux de titres corrects, nombre de mots dans ±15% de la cible ?",
          "**Correspondance voix de marque (0–2) :** La sortie utilise-t-elle les descripteurs de ton et les termes de la liste de vocabulaire, et évite-t-elle les termes de la liste d'exclusion ?",
          "**Exactitude factuelle (0–2) :** Toutes les affirmations factuelles sont-elles vérifiables et exactes ?",
          "**Alignement CTA/objectif (0–2) :** La sortie inclut-elle le call to action requis et le contenu mène-t-il vers l'objectif déclaré ?",
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'Seuil de déploiement',
            text: 'Déployez le prompt si la moyenne des 5 critères sur 10 tests atteint au moins 1,5 sur 2.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'Où ranger les templates : une bibliothèque de prompts partagée',
        content: [
          '**Conservez les templates dans un seul espace partagé, avec un responsable pour chacun, afin qu\'une correction profite à toute l\'équipe.** Un document ou une base de données partagée suffit au départ ; les équipes de développement qui appellent le modèle depuis du code gardent souvent les prompts dans le dépôt. Notez pour chaque template :',
        ],
        items: [
          '**Nom et objectif :** le type de contenu et le canal visés.',
          '**Responsable :** la personne qui valide les changements et retire le template.',
          '**Entrées :** ce que le rédacteur doit fournir : brief, public et sources.',
          '**Texte du prompt et exemples :** le texte complet et les échantillons approuvés.',
          '**Version et note de changement :** ce qui a changé et pourquoi, pour pouvoir revenir en arrière.',
          '**Dernier test :** date, modèle utilisé et score moyen. Voir le [contrôle de version des prompts](/fr/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes dans les prompts des équipes contenu',
        content: [
          '**La plupart des prompts contenu faibles échouent parce qu\'une décision a été laissée au modèle.** Vérifiez ces points :',
        ],
        items: [
          '**Aucune source :** le modèle comble les vides avec des affirmations plausibles mais non vérifiées. Collez les faits approuvés et indiquez quoi faire s\'il en manque un.',
          '**Mots interdits sans remplacement :** dites quoi écrire à la place, pas seulement quoi éviter.',
          '**Un seul template pour tous les canaux :** longueur et structure diffèrent, séparez-les.',
          '**Modifications non testées :** relancez les 10 tests après avoir changé le template ou le modèle.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: 'Les équipes contenu peuvent réduire les cycles d\'examen en encodant les critères qualité — ton, format, nombre de mots, vocabulaire de marque — directement dans les prompts avant la génération. La structure CRAFT (Contexte, Rôle, Audience, Format, Ton) est la base de tous les prompts contenu. L\'encodage de la voix de marque requiert 4 composants : 3 adjectifs de ton, 5–10 termes de vocabulaire, 5–10 mots d\'exclusion, 3–5 exemples approuvés. Un processus de révision éditoriale en 3 étapes (exactitude factuelle → conformité marque → polish final) applique des standards cohérents. Déployez un prompt uniquement s\'il atteint un score qualité moyen de 1,5+ (sur une échelle 0–2 par critère) sur 10 tests.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: "Comment les équipes contenu réduisent-elles les cycles d'examen avec le prompt engineering ?", a: "Les équipes contenu peuvent réduire les cycles d'examen en encodant les critères qualité — ton, format, nombre de mots, vocabulaire de marque et listes d'exclusion — directement dans le prompt avant la génération." },
          { q: "Qu'est-ce que le framework CRAFT et quand les équipes contenu doivent-elles l'utiliser ?", a: "CRAFT signifie Contexte, Rôle, Audience, Format et Ton. C'est un framework structuré adapté au travail créatif et contenu car il organise les cinq dimensions les plus pertinentes pour les sorties contenu." },
          { q: "Combien d'exemples conformes à la marque faut-il dans un prompt de voix de marque ?", a: 'Commencez avec 3 à 5 exemples approuvés ; c\'est la fourchette recommandée par le guide de prompting d\'Anthropic. Choisissez des sujets différents pour que le modèle retienne la voix et non une seule structure, et prenez-les dans le canal visé. N\'utilisez pas un exemple LinkedIn pour un brief d\'email.' },
          { q: "Quand une équipe contenu peut-elle ignorer l'étape de vérification de l'exactitude factuelle ?", a: "Ignorez l'étape de vérification factuelle uniquement pour le contenu à faible enjeu sans affirmations factuelles — légendes social media, CTAs courts ou options de lignes d'objet. Tout contenu avec des affirmations sur des produits ou des performances nécessite une vérification factuelle." },
          { q: "Comment testez-vous un prompt contenu pour la cohérence sur plusieurs modèles ?", a: "Testez le même template sur 2–3 modèles de fournisseurs différents avec 10+ tests chacun. Utilisez la rubrique de scoring qualité en 5 points pour évaluer la cohérence. Si tous les modèles marquent 1,5+, le template est portable." },
          { q: "Quel est le seuil de déploiement pour un prompt contenu ?", a: "Déployez le prompt si le score moyen sur tous les 5 critères (tâche accomplie, conformité format, correspondance voix de marque, exactitude factuelle, alignement CTA) est 1,5 ou supérieur (sur une échelle 0–2) sur 10 tests." },
          { q: 'Quelles limites de caractères inscrire dans les templates réseaux sociaux ?', a: 'LinkedIn autorise 3 000 caractères par post, X 280 caractères pondérés et Instagram 2 200 caractères avec 30 hashtags au plus. X compte double les caractères chinois, japonais et coréens. Fixez votre propre objectif sous la limite.' },
          { q: 'Où une équipe contenu doit-elle stocker ses templates de prompts ?', a: 'Dans un document ou une base partagée, ou dans le dépôt de code si les prompts sont exécutés depuis du code. Chaque template a besoin d\'un responsable, d\'une note de version, d\'exemples approuvés et de la date du dernier test.' },
          { q: 'Un contenu rédigé avec l\'IA doit-il être relu par un humain avant publication ?', a: 'Oui. Les consignes de Google sur les contenus générés par IA demandent de vérifier les faits et de relire avant publication, y compris les titres, meta descriptions, données structurées et textes alternatifs. Elles avertissent aussi que produire de nombreuses pages sans valeur ajoutée peut enfreindre la politique anti-spam.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'Lectures recommandées',
        items: [
          { title: 'Le framework CRAFT', url: '/fr/frameworks/craft' },
          { title: 'Encoder la voix de marque dans les prompts', url: '/fr/prompt-engineering/your-brand-voice-ai' },
          { title: 'Gérer une bibliothèque de prompts en équipe', url: '/fr/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Contrôle de version des prompts', url: '/fr/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Workflow de revue des prompts en équipe', url: '/fr/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'Choisir un framework de prompts pour les équipes', url: '/fr/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'Tester ses prompts sur plusieurs modèles', url: '/fr/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          { title: 'Anthropic : bonnes pratiques de prompting', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI : guide du prompt engineering', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Recherche Google : contenus générés par IA', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Recherche Google : titres dans les résultats', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Recherche Google : meta descriptions et extraits', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'Aide LinkedIn : limite de caractères', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X : décompte des caractères', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta : référence Instagram (limites des légendes)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },


  ja: {
    freshness_tier: 'evergreen',
    theme: 'ワークフローと自動化',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-ja.webp',
    title: 'コンテンツチームのためのプロンプトエンジニアリング：テンプレート、レビューフロー、品質チェック',
    dateModified: '2026-12-14',
    seoTitle: 'コンテンツチーム向けプロンプト：テンプレートとレビュー',
    metaDescription: 'コンテンツチームのプロンプトエンジニアリング：ブランドボイスのエンコード、5つの再利用可能なコンテンツテンプレート（ブログ、SNS、要約、SEOメタ、メール）、編集レビューワークフロー、品質スコアリングチェックリスト。',
    ogDescription: 'コンテンツチームPEガイド：ブランドボイスをプロンプトにエンコードする方法、5つの再利用可能なテンプレート、編集レビューワークフロー、品質スコアリング。',
    twitterDescription: 'コンテンツチームのPE：ブランドボイスエンコード、5つのテンプレート、編集レビューフロー、品質スコアリングチェックリスト。',
    intro: 'プロンプトエンジニアリングを採用するコンテンツチームは、低品質なAI出力を受け入れることなく、生成前に品質要件を直接プロンプトに組み込むことでレビューサイクルを削減できます。',
    leadAnswerBlock: '**コンテンツチームは、トーン、フォーマット、文字数、ブランド制約などの出力要件をプロンプトに直接エンコードすることでレビューサイクルを削減できます。** コンテンツチームによくあるPEの失敗は、品質基準を暗黙的なままにし、事後に手動でレビューすることです。',
    quickFacts: [
      'トーン、形式、文字数、ブランド上の制約を生成前にプロンプトへ書き、レビューは明文化した基準で行う',
      'ブランドボイスのエンコードには4要素が必要です：トーン形容詞3つ、用語リスト5〜10語、禁止リスト、承認済みの例3〜5個',
      'コンテンツプロンプトの土台にCRAFT（Context、Role、Audience、Format、Tone）を使う',
      'チャネルごとにテンプレートを分ける：ブログ（H1/H2、800〜1200語）、LinkedIn（150〜300語）、メール（150語以内）',
      '編集レビューは3段階：事実確認、ブランド適合、最終仕上げ',
      '10回のテストで平均1.5以上（0〜2の尺度）になってから導入する',
    ],
    toc: [
      { label: 'コンテンツチームのプロンプティングが特別な理由は？', anchor: 'content-team-challenges' },
      { label: 'プロンプトにブランドボイスをエンコードする方法', anchor: 'brand-voice-encoding' },
      { label: '5つの再利用可能なコンテンツプロンプトテンプレート', anchor: 'five-templates' },
      { label: 'テンプレートに書き込むチャネル別の上限', anchor: 'channel-limits' },
      { label: '記入例：LinkedIn投稿用プロンプト', anchor: 'filled-example' },
      { label: 'AI生成コンテンツの編集レビューワークフロー', anchor: 'review-workflow' },
      { label: 'コンテンツプロンプトの品質スコアリングチェックリスト', anchor: 'quality-scoring' },
      { label: 'テンプレートの保管先：共有プロンプトライブラリ', anchor: 'shared-library' },
      { label: 'コンテンツチームのプロンプトによくある失敗', anchor: 'common-mistakes' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '関連資料', anchor: 'related-reading' },
      { label: 'ソース', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10分で読める',
    educationalLevel: '中級',
    primaryTerm: 'コンテンツチームのプロンプトエンジニアリング',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ja/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'コンテンツチームのためのプロンプトエンジニアリング：テンプレート、レビューフロー、品質チェック',
      description: 'コンテンツチームがブランドボイスをエンコードし、5つのコンテンツタイプの再利用可能なプロンプトテンプレートを構築し、編集レビューワークフローを運営する方法。',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'ja',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'ja'),
      keywords: ['プロンプトエンジニアリング', 'コンテンツチーム', 'ブランドボイス', 'コンテンツテンプレート', '編集ワークフロー'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'まとめ',
        isTldr: true,
        items: [
          '出力要件（トーン、フォーマット、文字数、ブランド制約）を事後のレビュー基準としてではなく、プロンプトに直接エンコードします。',
          'ブランドボイスエンコードには4つの要素が必要です：トーンディスクリプター（3つの形容詞）、ボキャブラリーリスト（5〜10のブランド用語）、禁止リスト（5〜10の避けるべき言葉）、参照例3〜5個。',
          'CRAFTフレームワーク（Context、Role、Audience、Format、Tone）をすべてのコンテンツプロンプトの基盤として使用します。',
          '3段階の編集レビュー（事実確認→ブランドコンプライアンス→最終磨き上げ）は公開記事に適用します。SNS投稿などリスクの低いコンテンツではステージ1をスキップします。',
          '10回のテスト実行で全5基準の平均スコアが1.5以上（0〜2スケール）の場合のみプロンプトをデプロイします。',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: 'コンテンツチームのプロンプティングが特別な理由は？',
        snippets: [
          { type: 'in-one-sentence', text: 'コンテンツチームには、多数の書き手と数百本の記事にわたってブランドの声を保てるプロンプトが必要であり、難しいのは一本の良い草稿を得ることではなく、一貫性と再利用です。' },
          { type: 'in-plain-terms', text: '書き手が一人なら、しっくりくるまで書き直せば済みます。チームではそうはいきません。五人が五つのプロンプトを即興で作れば、五つの声が生まれます。プロンプトそのものがスタイルガイドになるため、書き出して共有する必要があるのです。' },
        ],
        content: [
          '**コンテンツチームのプロンプティングが開発者のプロンプティングと異なるのは、品質基準が主観的で、複数のステークホルダーが関与し、チャネルに依存するためです。** コンテンツチームに特有の3つの課題：',
        ],
        items: [
          '**ブランドボイスを正確に指定することが難しい：** 「フレンドリーなトーンで書いて」のような一般的な指示は一貫した出力には漠然としすぎています。効果的なブランドボイスエンコードには、スタイルガイドからの特定の形容詞、ボキャブラリーリスト、参照例が必要です。',
          '**出力の長さとフォーマットはチャネルによって異なる：** ブログ記事のドラフトにはH1+H2の構造と800〜1200語が必要です。LinkedInの投稿には150〜300語が必要です。各チャネルにはチャネル固有のテンプレートが必要です。',
          '**レビューワークフローには複数のステークホルダーが関与する：** コンテンツレビューには通常、著者（事実確認）、ブランドレビュアー（ブランドコンプライアンス）、編集者（最終磨き上げ）が含まれます。',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'フレームワークの選択',
            text: 'CRAFT（Context、Role、Audience、Format、Tone）は読者とトーンに専用の項目があるため、コンテンツプロンプトの土台に向いています。 PromptQuorumに内蔵されたCRAFTは、Context、Role、Action、Format、Targetの5項目です。',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'プロンプトにブランドボイスをエンコードする方法',
        content: [
          '**ブランドボイスエンコードには、プロンプトに4つの要素が必要です：トーンディスクリプター、ボキャブラリーリスト、禁止リスト、参照例。** 自社のブリーフで試してください。トーンの形容詞だけでは、承認済みの例より解釈の幅が大きくなります。',
          '必要な4つの要素：',
        ],
        items: [
          '**トーンディスクリプター：** スタイルガイドからブランドパーソナリティを表す3つの形容詞（例：「直接的、実践的、自信に満ちた」）。',
          '**ボキャブラリーリスト：** 使用するブランド固有の用語5〜10個 — 製品名、好みの動詞、特徴的なフレーズ。',
          '**禁止リスト：** 避けるべき言葉またはフレーズ5〜10個 — 企業ジャーゴン、最上級表現、クリシェ。',
          '**参照例：** 承認済みサンプル3〜5個をプロンプトに直接貼り付けます。これは[Anthropicのプロンプトガイド](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)が推奨する数です。内容に変化をつけ、出力先と同じチャネル・コンテンツ種別から選びます。',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'エンコードを検証する',
            text: '同じブリーフをエンコードありとなしで実行し、両方の出力を採点してもらいます。20%以上改善しない場合は、例と用語を見直してください。',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5つの再利用可能なコンテンツプロンプトテンプレート',
        content: [
          '**コンテンツチームの日常業務の多くを占める5つのコンテンツタイプ：ブログドラフト、SNS投稿、コンテンツ要約、SEOメタタグ、メール。** タイプごとに1つのテンプレートを標準化することで、タスクごとの即興が排除されます。',
        ],
        numberedItems: [
          'ブログドラフト：role=コンテンツストラテジスト、brief=[トピック+対象読者+アングル]、format=[H1+3 H2s+結論]、word_count=[目標]、brand_voice=[3つのトーン形容詞]、tone_examples=[2つの承認済みサンプル]',
          'SNS投稿：role=ソーシャルメディアマネージャー、platform=[LinkedIn/X/Instagram]、topic=[ブリーフ]、character_limit=[プラットフォーム制限：LinkedIn 3000、X 280、Instagram 2200]、cta=[望む行動]、brand_voice=[3つのトーン形容詞]',
          'コンテンツ要約：role=編集者、source=[ここにコンテンツを貼り付け]、output=[3箇条要約+280文字以内のツイート版]、audience=[読者の役割]、reading_level=[目標レベル]',
          'SEOメタ：role=SEOライター、page_topic=[トピック]、primary_keyword=[キーワード]、title_max=60文字、description_max=155文字、keyword_in=[タイトルと説明の両方]',
          'メール：role=メールコピーライター、objective=[コンバージョン目標]、audience=[セグメント]、subject_line_options=[3オプション]、body_structure=[フック+価値提案+CTA]、word_count=[本文150語以内]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'テンプレートに書き込むチャネル別の上限',
        content: [
          '**プラットフォームが公開している上限を天井としてテンプレートに書き、その下に自社の短めの目標を設定します。** 上限は各社の公式ドキュメントに基づきます。Xは日本語・中国語・韓国語の文字を2文字分、URLを23文字として数えます。',
        ],
        columns: [
          'チャネル',
          '公開されている上限',
          'テンプレートで指定する内容',
        ],
        rows: [
          { 'チャネル': '[LinkedIn投稿](https://www.linkedin.com/help/linkedin/answer/a528176)', '公開されている上限': '3,000文字', 'テンプレートで指定する内容': '目標の長さ（例：150〜300語）' },
          { 'チャネル': '[Xの投稿](https://docs.x.com/fundamentals/counting-characters)', '公開されている上限': '重み付けで280文字', 'テンプレートで指定する内容': 'リンクを付けるなら目標を短く' },
          { 'チャネル': '[Instagramのキャプション](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', '公開されている上限': '2,200文字、ハッシュタグ30個', 'テンプレートで指定する内容': '付けたいハッシュタグの数' },
          { 'チャネル': '[Googleのタイトルリンク](https://developers.google.com/search/docs/appearance/title-link)', '公開されている上限': '固定の上限なし（表示幅で省略）', 'テンプレートで指定する内容': '社内目標（例：60文字）' },
          { 'チャネル': '[メタディスクリプション](https://developers.google.com/search/docs/appearance/snippet)', '公開されている上限': '固定の上限なし（表示幅で省略）', 'テンプレートで指定する内容': '社内目標（例：155文字）' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: '記入例：LinkedIn投稿用プロンプト',
        content: [
          '**記入済みのテンプレートでは、すべての角括弧がチームで決定済みの内容に置き換わります。** 以下の製品とサンプルは架空です。自社の承認済み素材に差し替えてください。',
        ],
        codeLanguage: 'text',
        codeBlock: `背景：プロジェクト管理ツールに共有コメントスレッドを追加することを告知します。
元資料（この事実だけを使う）：[承認済みのリリースノートを貼り付け]
役割：あなたは当社のSNS担当編集者です。
対象読者：週次の進捗会議を進行するチームリーダー。
形式：LinkedIn投稿、日本語400〜600文字、短い段落、最後に質問を1つ。
トーン：率直、実務的、落ち着いた。
使う用語：スレッド、決定ログ、引き継ぎ。
「画期的」「シームレス」の代わりに、楽になる具体的な作業を挙げる。
当社の文体の例：
<例>[承認済み投稿1]</例>
<例>[承認済み投稿2]</例>
<例>[承認済み投稿3]</例>
行動喚起：リリースノートを読むよう促す。
元資料にない事実は推測せず、[不明]と書く。`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'AI生成コンテンツの編集レビューワークフロー',
        content: [
          '**3段階の編集レビュープロセスは、各レビュアーが独自の基準を定義することなく、AI生成コンテンツに一貫した品質基準を適用します。**',
          '3つのレビュー段階：',
        ],
        items: [
          '**ステージ1 — 事実確認（著者）：** ブリーフを提出した人が事実の正確さを確認します：すべての製品主張は正確か？統計やデータポイントは実在し、適切に引用されているか？',
          '**ステージ2 — ブランドコンプライアンス（ブランドレビュアー）：** ブランドマネージャーがブランドボイスエンコード要素を確認します：トーンディスクリプターと一致しているか？禁止リストの言葉を避けているか？',
          '**ステージ3 — 最終磨き上げ（編集者）：** 編集者がフロー、移行、読みやすさ、CTAの効果を確認します。',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'ステージ1を省ける場合',
            text: '事実の主張がない短いCTAや件名案などに限り、ステージ1を省けます。製品、性能、第三者に触れる内容は3段階すべてを通します。',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'コンテンツプロンプトの品質スコアリングチェックリスト',
        content: [
          '**10回のテスト実行に適用される5点品質スコアリングチェックリストにより、コンテンツプロンプトをチームにデプロイするかどうかの再現可能な閾値が得られます。**',
          '5つの採点基準（各回0〜2点）：',
        ],
        items: [
          '**タスク完了（0〜2）：** 出力はブリーフに答えているか？すべての要求されたセクションとアングルを含んでいるか？',
          '**フォーマットコンプライアンス（0〜2）：** 出力は指定された構造（正しい見出しレベル、目標の±15%以内の文字数）と一致しているか？',
          '**ブランドボイスの一致（0〜2）：** 出力はトーンディスクリプターとボキャブラリーリスト用語を使用し、禁止リスト用語を避けているか？',
          '**事実の正確性（0〜2）：** 出力のすべての事実的主張は検証可能で正確か？',
          '**CTA/目標の整合（0〜2）：** 出力は必要なコールトゥアクションを含み、コンテンツは述べられた目標に向かっているか？',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '導入の基準',
            text: '10回のテストで5基準の平均が2点満点中1.5以上ならプロンプトを導入します。',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'テンプレートの保管先：共有プロンプトライブラリ',
        content: [
          '**テンプレートは1か所で共有し、それぞれに担当者を決めます。修正が全員に行き渡るからです。** 最初は共有ドキュメントやデータベースで十分です。コードからモデルを呼び出す開発チームは、プロンプトをコードリポジトリで管理するのが一般的です。テンプレートごとに次を記録します：',
        ],
        items: [
          '**名称と目的：** どのコンテンツ種別とチャネル向けか。',
          '**担当者：** 変更を承認し、廃止を決める人。',
          '**入力項目：** ブリーフ、対象読者、元資料など書き手が用意するもの。',
          '**本文と例：** プロンプト全文と参照する承認済みサンプル。',
          '**版と変更メモ：** 何をなぜ変えたか。前の版に戻せるようにします。',
          '**最終テスト：** 日付、使用モデル、平均スコア。[プロンプトのバージョン管理](/ja/prompt-engineering/prompt-version-control-workflows)を参照。',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'コンテンツチームのプロンプトによくある失敗',
        content: [
          '**弱いコンテンツプロンプトの多くは、決めるべきことをモデル任せにしています。** 次を確認してください：',
        ],
        items: [
          '**元資料がない：** モデルは空白をもっともらしい未確認の内容で埋めます。承認済みの事実を貼り、欠けている場合の対応を指示します。',
          '**禁止語に代わりがない：** 避ける言葉だけでなく、代わりに書く内容を示します。',
          '**全チャネルに1つのテンプレート：** 長さと構成が違うため分けます。',
          '**未テストの変更：** テンプレートやモデルを変えたら10回のテストをやり直します。',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: 'コンテンツチームは品質基準を生成前にプロンプトに直接エンコードすることで、レビューサイクルを短縮できます。CRAFT構造（Context、Role、Audience、Format、Tone）がすべてのコンテンツプロンプトの基礎です。ブランドボイスエンコーディングには4つのコンポーネントが必要：3つの語調形容詞、5–10のボキャブラリー用語、5–10の除外語、3〜5個の承認済みサンプル。3段階のエディトリアルレビュー（事実正確性→ブランドコンプライアンス→最終磨き）が一貫性のある基準を適用します。プロンプトをデプロイするのは、10のテスト実行にわたってすべての5つの基準（タスク完了、フォーマットコンプライアンス、ブランドボイスマッチ、事実正確性、CTA/目標整合）で平均1.5以上（0–2スケール）のスコアを達成する場合のみ。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'コンテンツチームはプロンプトエンジニアリングでレビューサイクルをどのように削減しますか？', a: 'コンテンツチームは品質基準—語調、フォーマット、文字数、ブランドボキャブラリー、除外リスト—をプロンプトに直接エンコードすることでレビューサイクルを削減できます。' },
          { q: 'CRAFTフレームワークとは何ですか。コンテンツチームはいつそれを使用すべきですか？', a: 'CRAFTは Context、Role、Audience、Format、Tone を表します。これはコンテンツ出力に最も関連のある5つの次元を整理するため、クリエイティブおよびコンテンツワーク向けの構造化フレームワークです。' },
          { q: 'ブランドボイスプロンプトに何個の承認済みサンプルが必要ですか？', a: '承認済みサンプル3〜5個から始めてください。Anthropicのプロンプトガイドが推奨する範囲です。題材を変えることで、モデルは1つの構成ではなく文体を学びます。対象チャネルの例を使い、メールのブリーフにLinkedInの例は使わないでください。' },
          { q: 'コンテンツチームは事実確認段階をスキップできますか？', a: 'ファクトチェック段階は、事実的主張を含まない低リスクコンテンツのみスキップしてください—ソーシャルキャプション、短いCTA、件名行オプション。製品またはパフォーマンスについての主張を含むコンテンツは公開前にファクトチェックが必要です。' },
          { q: 'コンテンツプロンプトを複数のモデルで一貫して機能するようテストしますか？', a: '異なるプロバイダーの2〜3個のモデルで同じテンプレートをテストして、各々10回以上のテスト実行を行います。5点品質スコアリングルーブリックを使用して一貫性を評価します。' },
          { q: 'コンテンツプロンプトのデプロイメント閾値は何ですか？', a: 'すべての5つの基準で平均スコアが1.5以上（0–2スケール）を10回のテスト実行で達成する場合、プロンプトをデプロイします。1.5未満は生産用途に多すぎる部分的またはフェイル出力を示します。' },
          { q: 'SNS用テンプレートにはどの文字数上限を入れるべきですか？', a: 'LinkedInの投稿は3,000文字、Xの投稿は重み付けで280文字、Instagramのキャプションは2,200文字・ハッシュタグ30個までです。Xは日本語を2文字分として数えるため、全角なら140文字が目安です。上限より短い自社目標を設定してください。' },
          { q: 'コンテンツチームはプロンプトテンプレートをどこに保管すべきですか？', a: '共有ドキュメントかデータベース、コードから実行する場合はコードリポジトリです。各テンプレートに担当者、版のメモ、承認済みの例、最終テスト日を付けます。' },
          { q: 'AIで下書きしたコンテンツは公開前に人の確認が必要ですか？', a: '必要です。Googleの生成AIコンテンツに関する指針は、タイトル、メタディスクリプション、構造化データ、代替テキストを含め、公開前の事実確認と見直しを求めています。付加価値のないページを大量に作るとスパムポリシー違反になり得るとも注意しています。' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          { title: 'CRAFTフレームワーク', url: '/ja/frameworks/craft' },
          { title: 'ブランドボイスをプロンプトにエンコードする方法', url: '/ja/prompt-engineering/your-brand-voice-ai' },
          { title: 'チーム向けプロンプトライブラリ管理', url: '/ja/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'プロンプトのバージョン管理', url: '/ja/prompt-engineering/prompt-version-control-workflows' },
          { title: 'チームのプロンプトレビュー手順', url: '/ja/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'チーム向けプロンプトフレームワークの選び方', url: '/ja/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: '複数モデルでのプロンプトテスト', url: '/ja/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          { title: 'Anthropic：プロンプトのベストプラクティス', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI：プロンプトエンジニアリングガイド', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Google検索：生成AIコンテンツに関する指針', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Google検索：タイトルリンク', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Google検索：メタディスクリプションとスニペット', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'LinkedInヘルプ：投稿の文字数上限', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X：文字数の数え方', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta：Instagramメディアのリファレンス（キャプション上限）', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'evergreen',
    theme: '工作流与自动化',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-zh.webp',
    title: '内容团队的提示词工程：模板、审核流程和质量检查',
    dateModified: '2026-12-14',
    seoTitle: '内容团队提示词工程：模板、审核流程与质量评分实用指南',
    metaDescription: '内容团队的提示词工程：品牌声音编码、5个可复用模板（博客、社交、摘要、SEO元标签、邮件）、各渠道字符上限、填写示例、共享提示词库、编辑审核工作流与质量评分清单。',
    ogDescription: '内容团队PE指南：如何在提示词中编码品牌声音、5个可复用模板、编辑审核工作流和质量评分。',
    twitterDescription: '内容团队PE：品牌声音编码、5个模板、编辑审核流程、质量评分清单。',
    intro: '采用提示词工程的内容团队通过在生成前将质量要求直接编入提示词来缩短审核周期，而不是接受低质量的AI输出。',
    leadAnswerBlock: '**内容团队通过将输出要求——语气、格式、字数和品牌约束——直接编入提示词，可以减少审核周期。** 内容团队常见的PE失败是将质量标准隐含化，然后在事后手动审核。',
    quickFacts: [
      '在生成前把语气、格式、字数和品牌约束写进提示词，让审核有书面标准可依',
      '品牌声音编码需要4个要素：3个语气形容词、5–10个词汇、禁用列表和3–5个获批示例',
      '以 CRAFT（Context、Role、Audience、Format、Tone）作为内容提示词的基础框架',
      '每个渠道单独设模板：博客（H1/H2，800–1200字）、LinkedIn（150–300字）、邮件（150字以内）',
      '编辑审核分3阶段：事实、品牌合规、最终润色',
      '10次测试平均分达到1.5（0–2分制）以上再部署',
    ],
    toc: [
      { label: '内容团队的提示词工程有何特别之处？', anchor: 'content-team-challenges' },
      { label: '如何在提示词中编码品牌声音', anchor: 'brand-voice-encoding' },
      { label: '5个可复用内容提示词模板', anchor: 'five-templates' },
      { label: '应写入模板的各渠道上限', anchor: 'channel-limits' },
      { label: '示例：填写完整的 LinkedIn 帖子提示词', anchor: 'filled-example' },
      { label: 'AI生成内容的编辑审核工作流', anchor: 'review-workflow' },
      { label: '内容提示词质量评分清单', anchor: 'quality-scoring' },
      { label: '模板放在哪里：团队共享提示词库', anchor: 'shared-library' },
      { label: '内容团队提示词的常见错误', anchor: 'common-mistakes' },
      { label: '常见问题', anchor: 'faq' },
      { label: '相关资料', anchor: 'related-reading' },
      { label: '来源', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10分钟阅读',
    educationalLevel: '中级',
    primaryTerm: '内容团队提示词工程',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/zh/prompt-engineering/prompt-engineering-for-content-teams',
      headline: '内容团队的提示词工程：模板、审核流程和质量检查',
      description: '内容团队如何编码品牌声音、为5种内容类型构建可复用提示词模板、运营编辑审核工作流并系统评估提示词质量。',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'zh',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'zh'),
      keywords: ['提示词工程', '内容团队', '品牌声音', '内容模板', '编辑工作流'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: '核心要点',
        isTldr: true,
        items: [
          '将输出要求（语气、格式、字数和品牌约束）直接编入提示词，而不是作为生成后的审核标准。',
          '品牌声音编码需要4个组成部分：语气描述符（3个形容词）、词汇列表（5-10个品牌术语）、禁用列表（5-10个避免的词）和3-5个参考示例。',
          '使用CRAFT框架（Context、Role、Audience、Format、Tone）作为所有内容提示词的基础。',
          '3阶段编辑审核（事实准确性→品牌合规→最终润色）适用于发布文章。对社交帖子等低风险内容跳过第1阶段。',
          '只有当提示词在10次测试中所有5个标准的平均质量分数达到1.5或更高（0-2分制）时才部署。',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: '内容团队的提示词工程有何特别之处？',
        snippets: [
          { type: 'in-one-sentence', text: '内容团队需要能在多位作者、数百篇稿件之间维持同一品牌声音的提示词，因此真正棘手的是一致性与复用，而不是写出一篇好初稿。' },
          { type: 'in-plain-terms', text: '一个人写稿，可以反复改到语感对为止；团队做不到——五个人临场写五条提示词，就会出现五种声音。提示词本身成了风格指南，所以它必须被写下来并共享。' },
        ],
        content: [
          '**内容团队的提示词工程与开发者提示词工程不同，因为质量标准是主观的、多方利益相关者的和渠道依赖的。** 内容团队提示词工程的3个特有挑战：',
        ],
        items: [
          '**品牌声音难以精确指定：** "用友好的语气写作"这样的一般性指示对于一致的输出来说太模糊了。有效的品牌声音编码需要风格指南中的具体形容词、词汇列表和参考示例。',
          '**输出长度和格式因渠道而异：** 博客草稿需要H1+H2结构和800-1200字。LinkedIn帖子需要150-300字。每个渠道需要特定渠道的模板。',
          '**审核工作流涉及多个利益相关者：** 内容审核通常涉及作者（事实准确性）、品牌审核员（品牌合规）和编辑（最终润色）。',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '框架选择',
            text: 'CRAFT（Context、Role、Audience、Format、Tone）为读者和语气单独设项，适合作为内容提示词的基础。PromptQuorum 内置的 CRAFT 选项则使用 Context、Role、Action、Format、Target。',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: '如何在提示词中编码品牌声音',
        content: [
          '**品牌声音编码需要提示词中的4个组成部分：语气描述符、词汇列表、禁用列表和参考示例。** 请用您自己的简介进行测试：只有语气形容词时，可解读的空间比给出获批示例时更大。',
          '4个必需要素：',
        ],
        items: [
          '**语气描述符：** 来自风格指南描述品牌个性的3个形容词（例如：「直接、实用、自信」）。',
          '**词汇列表：** 要使用的5-10个品牌特定术语——产品名称、首选动词、特征性短语。',
          '**禁用列表：** 要避免的5-10个词或短语——通常是企业术语、最高级、陈词滥调。',
          '**参考示例：** 将 3–5 个获批内容样本直接粘贴到提示词中，这是 [Anthropic 提示词指南](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)推荐的数量。样本应有所变化，并来自与目标输出相同的渠道和内容类型。',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: '测试编码效果',
            text: '用同一份简介分别在有、无品牌声音编码的情况下运行，并请人为两份输出评分。若得分提升不足20%，请修订示例和词汇。',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5个可复用内容提示词模板',
        content: [
          '**五种内容类型覆盖内容团队的许多日常工作：博客草稿、社交帖子、内容摘要、SEO元标签和电子邮件。** 每种类型标准化一个模板可以消除每次任务的即兴创作。',
        ],
        numberedItems: [
          '博客草稿：role=内容策略师，brief=[主题+受众+角度]，format=[H1+3个H2+结论]，word_count=[目标]，brand_voice=[3个语气形容词]，tone_examples=[2个已批准样本]',
          '社交帖子：role=社交媒体经理，platform=[LinkedIn/X/Instagram]，topic=[简介]，character_limit=[平台限制：LinkedIn 3000，X 280，Instagram 2200]，cta=[期望行动]，brand_voice=[3个语气形容词]',
          '内容摘要：role=编辑，source=[在此粘贴内容]，output=[3要点执行摘要+280字以内推文版本]，audience=[读者角色]，reading_level=[目标级别]',
          'SEO元标签：role=SEO写手，page_topic=[主题]，primary_keyword=[关键词]，title_max=60字符，description_max=155字符，include_keyword_in=[标题和描述]',
          '电子邮件：role=邮件文案写手，objective=[转化目标]，audience=[细分群体]，subject_line_options=[3个选项]，body_structure=[钩子+价值主张+CTA]，word_count=[正文150字以内]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: '应写入模板的各渠道上限',
        content: [
          '**把平台公布的上限作为天花板写进模板，再在其下设定更短的自定目标。** 上限来自各平台官方文档；X 将中文、日文和韩文字符按 2 个计数，每个网址按 23 个字符计数。',
        ],
        columns: [
          '渠道',
          '公布的上限',
          '模板中应设定的内容',
        ],
        rows: [
          { '渠道': '[LinkedIn 帖子](https://www.linkedin.com/help/linkedin/answer/a528176)', '公布的上限': '3,000 字符', '模板中应设定的内容': '目标长度，如 150–300 词' },
          { '渠道': '[X 帖子](https://docs.x.com/fundamentals/counting-characters)', '公布的上限': '280 个加权字符', '模板中应设定的内容': '附链接时目标应更短' },
          { '渠道': '[Instagram 配文](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', '公布的上限': '2,200 字符，30 个话题标签', '模板中应设定的内容': '希望使用的标签数量' },
          { '渠道': '[Google 标题链接](https://developers.google.com/search/docs/appearance/title-link)', '公布的上限': '无固定上限，按显示宽度截断', '模板中应设定的内容': '内部目标，如 60' },
          { '渠道': '[元描述](https://developers.google.com/search/docs/appearance/snippet)', '公布的上限': '无固定上限，按显示宽度截断', '模板中应设定的内容': '内部目标，如 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: '示例：填写完整的 LinkedIn 帖子提示词',
        content: [
          '**填写完整的模板，会把每个方括号换成团队已经做出的决定。** 下面的产品和样本均为虚构，请换成您自己的获批素材。',
        ],
        codeLanguage: 'text',
        codeBlock: `背景：我们要发布项目工具中的共享评论串功能。
原始资料（只能使用这些事实）：[粘贴已审批的版本说明]
角色：你是我们的社交媒体编辑。
受众：主持每周进度会的团队负责人。
格式：LinkedIn 帖子，300–400 字，短段落，结尾提一个问题。
语气：直接、务实、平和。
使用这些术语：评论串、决策记录、交接。
不写“颠覆性”“无缝”，改为说明哪项具体工作变得更容易。
我们的文风示例：
<示例>[获批帖子 1]</示例>
<示例>[获批帖子 2]</示例>
<示例>[获批帖子 3]</示例>
行动号召：邀请读者阅读版本说明。
原始资料中缺少的事实，请写 [缺失]，不要猜测。`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'AI生成内容的编辑审核工作流',
        content: [
          '**3阶段编辑审核流程为AI生成内容应用一致的质量标准，无需每位审核者定义自己的标准。**',
          '3个审核阶段：',
        ],
        items: [
          '**第1阶段——事实准确性（作者）：** 提交简介的人审核输出的事实正确性：所有产品主张是否准确？统计数据是否真实且正确引用？',
          '**第2阶段——品牌合规（品牌审核员）：** 品牌经理根据品牌声音编码组件检查输出：是否符合语气描述符？是否使用词汇列表术语并避免禁用列表术语？',
          '**第3阶段——最终润色（编辑）：** 编辑检查流畅度、过渡、可读性和CTA效果。',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '何时可跳过第1阶段',
            text: '仅对不含事实主张的内容跳过第1阶段，如简短CTA或邮件主题。涉及产品、性能或第三方的内容须经全部3个阶段。',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: '内容提示词质量评分清单',
        content: [
          '**在10次测试中应用的5点质量评分清单为决定是否将内容提示词部署到团队提供可重复的阈值。**',
          '5项评分标准（每次运行各0–2分）：',
        ],
        items: [
          '**任务完成（0-2）：** 输出是否回答了简介？是否包含所有要求的部分和角度？',
          '**格式合规（0-2）：** 输出是否符合指定结构——正确的标题级别、字数在目标的±15%以内？',
          '**品牌声音匹配（0-2）：** 输出是否使用语气描述符和词汇列表术语，并避免禁用列表术语？',
          '**事实准确性（0-2）：** 输出中的所有事实性主张是否可验证且准确？',
          '**CTA/目标对齐（0-2）：** 输出是否包含所需的行动号召，内容是否引导向声明目标？',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '部署阈值',
            text: '10次测试中5项标准的平均分达到1.5（满分2分）以上时部署提示词。',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: '模板放在哪里：团队共享提示词库',
        content: [
          '**把模板集中存放在一个共享位置，并为每个模板指定负责人，这样一次修正就能惠及所有作者。** 起步阶段用共享文档或数据库即可；通过代码调用模型的开发团队通常把提示词放在代码仓库中。每个模板记录以下字段：',
        ],
        items: [
          '**名称与用途：** 面向哪种内容类型和渠道。',
          '**负责人：** 批准修改、决定停用的人。',
          '**输入项：** 作者必须提供的内容，如简介、受众和原始资料。',
          '**提示词正文与示例：** 全文及其引用的获批样本。',
          '**版本与修改说明：** 改了什么、为什么改，便于回退。',
          '**最近一次测试：** 日期、所用模型和平均得分。参见[提示词版本管理](/zh/prompt-engineering/prompt-version-control-workflows)。',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: '内容团队提示词的常见错误',
        content: [
          '**多数效果差的内容提示词，是因为把本该确定的事交给了模型。** 请检查：',
        ],
        items: [
          '**没有原始资料：** 模型会用看似合理但未经核实的说法填补空白。请粘贴获批事实，并说明缺失时如何处理。',
          '**只禁词不给替代：** 要说明应该写什么，而不只是避免什么。',
          '**所有渠道共用一个模板：** 长度和结构不同，应分开。',
          '**改动未测试：** 修改模板或更换模型后，重新做 10 次测试。',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: '内容团队通过在生成前将质量标准——语气、格式、字数、品牌词汇——直接编码到提示词中，可以缩短审核周期。CRAFT框架（Context、Role、Audience、Format、Tone）是所有内容提示词的基础。品牌声音编码需要4个组件：3个语调形容词、5–10个词汇术语、5–10个禁用词、3–5个批准的样本。3阶段编辑审核流程（事实准确性→品牌合规→最终润色）应用一致的质量标准。仅在提示词在10次测试运行中所有5个标准（任务完成、格式合规、品牌声音匹配、事实准确性、CTA/目标对齐）的平均分数达到1.5或更高（0–2标度）时才部署提示词。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '内容团队如何通过提示词工程减少审核周期？', a: '内容团队通过将质量标准——语气、格式、字数、品牌词汇和禁用列表——直接编码到生成前的提示词中，可以减少审核周期。' },
          { q: '什么是CRAFT框架，内容团队何时应该使用它？', a: 'CRAFT代表Context、Role、Audience、Format和Tone。它是为创意和内容工作设计的结构化框架，因为它组织对内容输出最相关的五个维度。' },
          { q: '品牌声音提示词中需要多少个获批样本？', a: '建议从 3–5 个获批样本开始，这是 Anthropic 提示词指南推荐的范围。选择不同主题，让模型学到文风而不是某一种结构，并使用目标渠道的样本。不要把 LinkedIn 示例用于邮件简介。' },
          { q: '内容团队何时可以跳过事实准确性审核阶段？', a: '仅对不包含事实主张的低风险内容跳过事实检查阶段——社交媒体标题、短CTA或主题行选项。任何关于产品或性能的主张都需要发布前的事实检查。' },
          { q: '你如何测试内容提示词在多个模型中的一致性？', a: '在来自不同提供商的2-3个模型上测试相同的模板，每个10+次测试运行。使用5点质量评分标准评估一致性。' },
          { q: '内容提示词的部署阈值是什么？', a: '当所有5个标准（任务完成、格式合规、品牌声音匹配、事实准确性、CTA/目标对齐）的平均分数在10次测试运行中达到1.5或更高（0–2标度）时部署提示词。' },
          { q: '社交媒体模板应写入哪些字符上限？', a: 'LinkedIn 帖子最多 3,000 字符，X 帖子为 280 个加权字符，Instagram 配文最多 2,200 字符和 30 个话题标签。X 将中文按 2 个字符计数，纯中文约 140 字。请在平台上限之下设定自己的目标。' },
          { q: '内容团队应把提示词模板存放在哪里？', a: '放在共享文档或数据库中；如果提示词由代码运行，则放在代码仓库中。每个模板都应有负责人、版本说明、获批示例和最近测试日期。' },
          { q: 'AI 起草的内容发布前需要人工审核吗？', a: '需要。Google 关于生成式 AI 内容的指南要求发布前核实事实并审核，包括标题、元描述、结构化数据和图片替代文本。指南还提醒，批量生成没有附加价值的页面可能违反其垃圾内容政策。' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: '相关资料',
        items: [
          { title: 'CRAFT 框架', url: '/zh/frameworks/craft' },
          { title: '如何在提示词中编码品牌声音', url: '/zh/prompt-engineering/your-brand-voice-ai' },
          { title: '团队提示词库管理', url: '/zh/prompt-engineering/prompt-library-management-for-teams' },
          { title: '提示词版本管理', url: '/zh/prompt-engineering/prompt-version-control-workflows' },
          { title: '团队提示词评审流程', url: '/zh/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: '团队提示词框架选择', url: '/zh/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: '多模型提示词测试', url: '/zh/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          { title: 'Anthropic：提示词最佳实践', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI：提示词工程指南', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Google 搜索：生成式 AI 内容指南', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Google 搜索：标题链接', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Google 搜索：元描述与摘要', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'LinkedIn 帮助：帖子字符上限', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X：字符计数规则', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta：Instagram 媒体参考（配文上限）', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'evergreen',
    theme: 'Workflows & Automation',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-ar.webp',
    title: 'هندسة البرومبت لفرق المحتوى: القوالب وسير مراجعة المحتوى ومعايير الجودة',
    dateModified: '2026-12-14',
    seoTitle: 'هندسة البرومبت لفرق المحتوى: القوالب والمراجعة',
    metaDescription: 'هندسة البرومبت لفرق المحتوى: ترميز صوت العلامة التجارية، قوالب قابلة للإعادة للمدونة وSEO والبريد، سير مراجعة من ثلاث مراحل وتقييم الجودة.',
    ogDescription: 'دليل هندسة البرومبت لفرق المحتوى: كيفية ترميز صوت العلامة التجارية في البرومبتات، 5 قوالب قابلة للإعادة، سير مراجعة تحريري وتقييم الجودة.',
    twitterDescription: 'هندسة البرومبت لفرق المحتوى: ترميز صوت العلامة التجارية، ⁨5⁩ قوالب، سير المراجعة التحريرية، قائمة تحقق تقييم الجودة.',
    intro: 'يمكن لفرق المحتوى التي تتبنّى هندسة البرومبت تقليل دورات المراجعة — ليس بقبول مخرجات ذكاء اصطناعي أدنى جودة، بل بترميز متطلبات الجودة مباشرةً في برومبتاتها قبل بدء التوليد. يتناول هذا الدليل كيفية تحديد صوت العلامة التجارية، والقوالب التي ينبغي توحيدها، وكيفية تقييم جودة البرومبتات بمنهجية ممنهجة.',
    leadAnswerBlock: '**يمكن لفرق المحتوى تقليل دورات المراجعة بترميز متطلبات المخرجات — النبرة والتنسيق وعدد الكلمات وقيود العلامة التجارية — مباشرةً في برومبتاتها.** من أخطاء هندسة البرومبت الشائعة في فرق المحتوى ترك معايير الجودة ضمنيةً ثم مراجعتها يدوياً بعد التوليد.',
    quickFacts: [
      'اكتب النبرة والتنسيق وعدد الكلمات وقيود العلامة في البرومبت قبل التوليد، ليراجع المراجعون وفق معايير مكتوبة',
      'يتطلب ترميز صوت العلامة 4 مكوّنات: 3 صفات نبرة وقائمة مفردات (5–10 مصطلحات) وقائمة سلبية و3–5 أمثلة معتمدة',
      'استخدم إطار CRAFT (Context, Role, Audience, Format, Tone) أساساً لبرومبتات المحتوى',
      'لكل قناة قالبها: المدونة (H1/H2، 800–1200 كلمة) وLinkedIn (150–300 كلمة) والبريد (أقل من 150 كلمة)',
      'المراجعة التحريرية ثلاث مراحل: المعلومات ثم العلامة ثم التحرير النهائي',
      'انشر فقط عند متوسط 1.5 أو أعلى (مقياس 0–2) في 10 اختبارات',
    ],
    toc: [
      { label: 'ما الذي يجعل برومبتات فرق المحتوى مختلفة؟', anchor: 'content-team-challenges' },
      { label: 'كيفية ترميز صوت العلامة التجارية في برومبت', anchor: 'brand-voice-encoding' },
      { label: '5 قوالب برومبت محتوى قابلة للإعادة', anchor: 'five-templates' },
      { label: 'حدود القنوات التي ينبغي كتابتها في القوالب', anchor: 'channel-limits' },
      { label: 'مثال: برومبت مكتمل لمنشور على LinkedIn', anchor: 'filled-example' },
      { label: 'سير المراجعة التحريرية للمحتوى المُوّلَد بالذكاء الاصطناعي', anchor: 'review-workflow' },
      { label: 'قائمة تحقق تقييم الجودة لبرومبتات المحتوى', anchor: 'quality-scoring' },
      { label: 'أين تُحفظ القوالب: مكتبة برومبتات مشتركة', anchor: 'shared-library' },
      { label: 'أخطاء شائعة في برومبتات فرق المحتوى', anchor: 'common-mistakes' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'هندسة البرومبت لفرق المحتوى',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ar/prompt-engineering/prompt-engineering-for-content-teams',
      headline: 'هندسة البرومبت لفرق المحتوى: القوالب وسير مراجعة المحتوى ومعايير الجودة',
      description: 'كيف تُرمّز فرق المحتوى صوت العلامة التجارية، وتبني قوالب برومبتات قابلة للإعادة لـ5 أنواع من المحتوى، وتُدير سير المراجعة التحريرية وتُقيّم جودة البرومبتات بمنهجية ممنهجة.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      inLanguage: 'ar',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'ar'),
      keywords: ['هندسة البرومبت', 'فرق المحتوى', 'صوت العلامة التجارية', 'قوالب المحتوى', 'سير العمل التحريري'],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'رمّز متطلبات المخرجات — النبرة والتنسيق وعدد الكلمات وقيود العلامة التجارية — مباشرةً في البرومبت، لا كمعايير مراجعة بعد التوليد.',
          'يتطلب ترميز صوت العلامة التجارية 4 مكوّنات: واصف نبرة (3 صفات)، قائمة مفردات (5–10 مصطلحات للعلامة التجارية)، قائمة سلبية (5–10 كلمات للتجنّب) و3–5 أمثلة مرجعية.',
          'استخدم إطار CRAFT (السياق، الدور، الجمهور، التنسيق، النبرة) أساساً لجميع برومبتات المحتوى — ينظّم الأبعاد الخمس الأكثر أهميةً لمخرجات المحتوى.',
          'تنطبق المراجعة التحريرية ثلاثية المراحل (دقة المعلومات ← امتثال العلامة التجارية ← التحرير النهائي) على المقالات المنشورة. احذف المرحلة الأولى للمحتوى منخفض المخاطر كمنشورات وسائل التواصل الاجتماعي.',
          'انشر برومبتاً فقط إذا بلغ متوسط درجة الجودة 1.5 أو أعلى (على مقياس 0–2 لكل معيار) في 10 اختبارات تجريبية.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: 'ما الذي يجعل برومبتات فرق المحتوى مختلفة؟',
        snippets: [
          { type: 'in-one-sentence', text: 'تحتاج فرق المحتوى إلى برومبتات تحافظ على صوت العلامة عبر كتّاب كثر ومئات المواد، ولذلك تكمن الصعوبة في الاتساق وإعادة الاستخدام لا في الحصول على مسودة جيدة واحدة.' },
          { type: 'in-plain-terms', text: 'الكاتب الواحد يستطيع إعادة الصياغة حتى يستقيم الأسلوب. أما الفريق فلا: خمسة أشخاص يرتجلون خمسة برومبتات ينتجون خمسة أصوات. يصبح البرومبت نفسه دليل الأسلوب، ولهذا يجب تدوينه ومشاركته.' },
        ],
        content: [
          '**تختلف برومبتات فرق المحتوى عن برومبتات المطوّرين لأن معايير الجودة ذاتية ومتعددة الأطراف ومرتبطة بالقناة.** ثلاثة تحديات خاصة بهندسة البرومبت لفرق المحتوى:',
        ],
        items: [
          '**صوت العلامة التجارية يصعب تحديده بدقة:** تعليمات عامة كـ"اكتب بنبرة ودية" مبهمة جداً لتحقيق مخرجات متسقة. يتطلب الترميز الفعّال لصوت العلامة التجارية صفاتٍ محدّدة من دليل الأسلوب، وقائمة مفردات بالمصطلحات المفضّلة، وقائمة سلبية بالكلمات المُجتنَبة، وأمثلة مرجعية.',
          '**يتباين طول المخرجات وتنسيقها حسب القناة:** يستلزم مسودة مدونة هيكلاً بعنوان H1 وH2 و800–1200 كلمة. أما منشور LinkedIn فيحتاج 150–300 كلمة دون عناوين. والبريد الإلكتروني يستوجب سطر موضوع وخطافاً وجسماً وعبارة دعوة للتحرّك في أقل من 150 كلمة. كل قناة تحتاج قالباً مخصّصاً، لا برومبتاً عاماً لـ"كتابة المحتوى".',
          '**سير المراجعة يشمل أطرافاً متعددة:** تشمل مراجعة المحتوى عادةً مؤلّفاً (دقة المعلومات) ومراجع العلامة التجارية (الامتثال للعلامة) ومحرراً (التحرير النهائي). البرومبتات التي تترك معايير الجودة ضمنيةً تُلزم المراجعين الثلاثة بتطبيق معاييرهم الخاصة — مما يُنتج تعليقات متضاربة ودورات مراجعة أطول.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'الاختلاف الجوهري',
            text: 'المطوّرون يُحسّنون برومبتاتهم من أجل الأداء الوظيفي. أما فرق المحتوى فتُحسّن من أجل الانتساب — هل يبدو المحتوى وكأنه يصدر عن العلامة التجارية، وهل يُقنع الجمهور المستهدف بالتصرّف؟ هذا التمييز يُحدّد أي المكوّنات ينبغي تضمينها في البرومبت.',
          },
          {
            type: 'key-point',
            label: 'اختيار الإطار',
            text: 'إطار CRAFT (Context, Role, Audience, Format, Tone) مناسب أساساً لبرومبتات المحتوى لأن للقارئ وللنبرة حقلين مستقلين. أما خيار CRAFT المدمج في PromptQuorum فيستخدم Context وRole وAction وFormat وTarget.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: 'كيفية ترميز صوت العلامة التجارية في برومبت',
        content: [
          '**يستلزم ترميز صوت العلامة التجارية 4 مكوّنات في البرومبت: واصف النبرة، وقائمة المفردات، والقائمة السلبية، والأمثلة المرجعية.** اختبر الترميز على ملخصاتك أنت: صفات النبرة وحدها تترك مجالاً للتأويل أوسع من الأمثلة المعتمدة.',
          'المكوّنات الأربعة المطلوبة:',
        ],
        items: [
          '**واصف النبرة:** 3 صفات من دليل أسلوب علامتك التجارية تصف شخصيتها (مثلاً: "مباشر، عملي، واثق"). تختزل هذه الصفات إرشادات العلامة التجارية في صيغة يستطيع النموذج تطبيقها على كل جملة.',
          '**قائمة المفردات:** 5–10 مصطلحات خاصة بالعلامة التجارية للاستخدام — أسماء المنتجات والأفعال المفضّلة والعبارات المميّزة التي تُحدّد أسلوب تواصل العلامة (مثلاً: "ابنِ، أطلق، كرّر" لعلامة موجّهة نحو المطوّرين).',
          '**القائمة السلبية:** 5–10 كلمات أو عبارات للتجنّب — عادةً المصطلحات المؤسسية المبتذلة وعبارات التفضيل المطلق والتعابير المستهلكة ومصطلحات المنافسين (مثلاً: تجنّب "مبتكر، استثمر، سلس، ثوري").',
          '**الأمثلة المرجعية:** من 3 إلى 5 عيّنات محتوى معتمدة تُلصق مباشرةً في البرومبت، وهو العدد الذي يوصي به [دليل Anthropic للبرومبتات](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). نوّعها واختَرها من القناة ونوع المحتوى المستهدفَين.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: 'اختبر بمحتوى صعب',
            text: 'اختبر برومبت صوت العلامة التجارية على موضوعات صعبة — رسائل أزمات، محتوى تنافسي، نتائج اختبارات ضعيفة. النماذج أكثر عُرضةً لمخالفة قيود العلامة التجارية مع الموضوعات الحساسة. إن لم يصمد البرومبت عند هذه الاختبارات، فلن يصمد في الإنتاج.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5 قوالب برومبت محتوى قابلة للإعادة',
        content: [
          '**تغطي خمسة أنواع من المحتوى جانباً كبيراً من العمل المعتاد لفرق المحتوى: مسودات المدونة ومنشورات وسائل التواصل الاجتماعي وملخّصات المحتوى وعناصر SEO والبريد الإلكتروني.** توحيد قالب لكل نوع يُلغي الارتجال في كتابة البرومبتات مع كل مهمة، مما يُقلّل التذبذب.',
        ],
        numberedItems: [
          'مسودة مدونة: role=استراتيجي محتوى، brief=[موضوع+جمهور+زاوية]، format=[H1+3 H2+خاتمة]، word_count=[الهدف]، brand_voice=[3 صفات نبرة]، tone_examples=[عيّنتان معتمدتان من القناة ذاتها]',
          'منشور وسائل التواصل: role=مدير وسائل التواصل، platform=[LinkedIn/X/Instagram]، topic=[الملخص]، character_limit=[حد المنصة: LinkedIn 3000، X 280، Instagram 2200]، cta=[الإجراء المطلوب]، brand_voice=[3 صفات نبرة]',
          'ملخّص المحتوى: role=محرر، source=[الصق المحتوى هنا]، output=[ملخص تنفيذي من 3 نقاط + نسخة بطول تغريدة أقل من 280 حرفاً]، audience=[دور القارئ]، reading_level=[المستوى المستهدف]',
          'SEO Meta: role=كاتب SEO، page_topic=[الموضوع]، primary_keyword=[الكلمة المفتاحية]، title_max=60 حرفاً، description_max=155 حرفاً، include_keyword_in=[كل من العنوان والوصف]، avoid=[المبني للمجهول، العبارات الحشوية]',
          'بريد إلكتروني: role=كاتب بريد إلكتروني، objective=[هدف التحويل]، audience=[الشريحة]، subject_line_options=[3 خيارات بخطافات مختلفة]، body_structure=[خطاف+قيمة مقترحة+دعوة للتحرّك]، word_count=[أقل من 150 كلمة للجسم]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: 'حدود القنوات التي ينبغي كتابتها في القوالب',
        content: [
          '**اكتب الحد الذي تنشره المنصة سقفاً أعلى في القالب، ثم حدّد تحته هدفاً خاصاً أقصر.** هذه الحدود من توثيق المنصات نفسها؛ تحتسب X الأحرف الصينية واليابانية والكورية مضاعفة، وتحتسب كل رابط 23 حرفاً.',
        ],
        columns: [
          'القناة',
          'الحد المنشور',
          'ما يُحدَّد في القالب',
        ],
        rows: [
          { 'القناة': '[منشور LinkedIn](https://www.linkedin.com/help/linkedin/answer/a528176)', 'الحد المنشور': '3000 حرف', 'ما يُحدَّد في القالب': 'الطول المستهدف، مثلاً 150–300 كلمة' },
          { 'القناة': '[منشور X](https://docs.x.com/fundamentals/counting-characters)', 'الحد المنشور': '280 حرفاً موزوناً', 'ما يُحدَّد في القالب': 'هدف أقصر عند إضافة رابط' },
          { 'القناة': '[تعليق Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', 'الحد المنشور': '2200 حرف و30 وسماً', 'ما يُحدَّد في القالب': 'عدد الوسوم المطلوب' },
          { 'القناة': '[عنوان النتيجة في Google](https://developers.google.com/search/docs/appearance/title-link)', 'الحد المنشور': 'لا حد ثابت، يُقتطع حسب العرض', 'ما يُحدَّد في القالب': 'هدفك الداخلي، مثلاً 60' },
          { 'القناة': '[الوصف التعريفي](https://developers.google.com/search/docs/appearance/snippet)', 'الحد المنشور': 'لا حد ثابت، يُقتطع حسب العرض', 'ما يُحدَّد في القالب': 'هدفك الداخلي، مثلاً 155' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: 'مثال: برومبت مكتمل لمنشور على LinkedIn',
        content: [
          '**القالب المكتمل يستبدل بكل قوس قراراً اتخذه الفريق مسبقاً.** المنتج والعيّنات أدناه متخيَّلة؛ استخدم موادك المعتمدة.',
        ],
        codeLanguage: 'text',
        codeBlock: `السياق: نعلن عن سلاسل تعليقات مشتركة في أداة إدارة المشاريع لدينا.
المادة المصدر (استخدم هذه الحقائق فقط): [الصق ملاحظة الإصدار المعتمدة]
الدور: أنت محرر وسائل التواصل لدينا.
الجمهور: قادة الفرق الذين يديرون اجتماعات المتابعة الأسبوعية.
التنسيق: منشور LinkedIn من 150 إلى 200 كلمة، فقرات قصيرة، وسؤال في النهاية.
النبرة: مباشرة وعملية وهادئة.
استخدم هذه المصطلحات: سلسلة، سجل القرارات، تسليم المهام.
بدلاً من «ثوري» أو «سلس»، سمِّ المهمة المحددة التي تصبح أسهل.
أمثلة على أسلوبنا:
<مثال>[منشور معتمد 1]</مثال>
<مثال>[منشور معتمد 2]</مثال>
<مثال>[منشور معتمد 3]</مثال>
الدعوة للتحرّك: ادعُ القارئ إلى قراءة ملاحظة الإصدار.
إذا غابت معلومة عن المادة المصدر، فاكتب [ناقص] ولا تخمّن.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'سير المراجعة التحريرية للمحتوى المُوّلَد بالذكاء الاصطناعي',
        content: [
          '**تُطبّق عملية مراجعة تحريرية ثلاثية المراحل معايير جودة متسقة على المحتوى المُوّلَد بالذكاء الاصطناعي دون إلزام كل مراجع بتحديد معاييره الخاصة.** تتوافق المراحل الثلاث مع الأبعاد الثلاثة للجودة التي تفشل بها مخرجات الذكاء الاصطناعي في أغلب الأحيان: دقة المعلومات والامتثال للعلامة التجارية وجودة الكتابة.',
          'مراحل المراجعة الثلاث:',
        ],
        items: [
          '**المرحلة 1 — دقة المعلومات (المؤلّف):** يراجع مُقدِّم الملخّص المخرجات للتحقق من صحة المعلومات. يتحقق من: هل كل الادعاءات المتعلقة بالمنتج دقيقة؟ هل الإحصائيات والبيانات حقيقية ومنسوبة بشكل صحيح؟ هل أسماء الأطراف الثالثة وتفاصيلها صحيحة؟ تستلزم هذه المرحلة خبرة بالمجال، لا خبرة تحريرية.',
          '**المرحلة 2 — امتثال العلامة التجارية (مراجع العلامة التجارية):** يتحقق مدير العلامة التجارية أو المحرر الأول من المخرجات مقارنةً بمكوّنات ترميز صوت العلامة التجارية: هل تنسجم مع واصف النبرة؟ هل تستخدم مصطلحات قائمة المفردات وتتجنّب مصطلحات القائمة السلبية؟ هل تتوافق مع الأمثلة المرجعية؟',
          '**المرحلة 3 — التحرير النهائي (المحرر):** يفحص المحرر الانسياب والانتقالات والمقروئية وفعالية عبارة الدعوة للتحرّك. هذه المرحلة التي يجري فيها التحرير على مستوى الجملة.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'متى تُحذف المرحلة 1',
            text: 'احذف المرحلة الأولى فقط للمحتوى الخالي من الادعاءات الواقعية، مثل عبارات الدعوة القصيرة أو سطور الموضوع. أي ادعاء عن المنتجات أو الأداء أو أطراف ثالثة يمر بالمراحل الثلاث.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: 'قائمة تحقق تقييم الجودة لبرومبتات المحتوى',
        content: [
          '**تمنحك قائمة تحقق جودة من 5 معايير مُطبَّقة على 10 اختبارات تجريبية عتبةً قابلة للتكرار لتقرير نشر برومبت المحتوى لفريقك.** دون نظام تقييم، تستند قرارات نشر البرومبتات إلى ما إذا بدا آخر اختبار جيداً — وهذه عيّنة صغيرة جداً لتكون موثوقة.',
          'معايير التقييم الخمسة (قيّم كلاً من 0–2 لكل اختبار تجريبي):',
        ],
        items: [
          '**اكتمال المهمة (0–2):** هل تستجيب المخرجات للملخّص؟ 0 إذا لم يُعالَج، 1 إذا عُولج جزئياً، 2 إذا عُولج بالكامل شاملاً جميع الأقسام والزوايا المطلوبة.',
          '**امتثال التنسيق (0–2):** هل تتوافق المخرجات مع الهيكل المُحدَّد — مستويات العناوين الصحيحة وعدد الكلمات ضمن ±15% من الهدف والعدد الصحيح من النقاط أو الأقسام؟',
          '**توافق صوت العلامة التجارية (0–2):** هل تستخدم المخرجات واصفات النبرة ومصطلحات قائمة المفردات وتتجنّب مصطلحات القائمة السلبية؟ 0 إذا بدت المخرجات عامة أو استخدمت عبارات محظورة، 2 إذا توافقت باتساق مع ترميز العلامة التجارية.',
          '**دقة المعلومات (0–2):** هل جميع الادعاءات الواقعية في المخرجات قابلة للتحقق ودقيقة؟ 0 إذا وُجدت ادعاءات غير موثّقة أو بيانات مختلَقة، 2 إذا كانت جميع الادعاءات دقيقة أو إطارها مثال واضح.',
          '**توافق عبارة الدعوة/الهدف (0–2):** هل تتضمّن المخرجات عبارة الدعوة للتحرّك المطلوبة ويقود المحتوى نحو الهدف المُعلَن؟ 0 إذا غابت أو انحرفت، 2 إذا كانت حاضرة وفعّالة.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: 'عتبة النشر',
            text: 'انشر البرومبت إذا بلغ متوسط الدرجة عبر المعايير الخمسة في 10 اختبارات تجريبية 1.5 أو أعلى (من 2.0). ما دون 1.5 يعني أن البرومبت يُنتج مخرجات جزئية أو فاشلة بكثرة لتكون موثوقةً في الإنتاج دون عبء مراجعة إضافي لكل اختبار.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: 'أين تُحفظ القوالب: مكتبة برومبتات مشتركة',
        content: [
          '**احفظ القوالب في مكان مشترك واحد مع مسؤول عن كل قالب، حتى يصل أي تصحيح إلى جميع الكتّاب.** يكفي في البداية مستند أو قاعدة بيانات مشتركة؛ أما فرق التطوير التي تستدعي النموذج من الشيفرة فتحفظ البرومبتات عادةً في مستودع الشيفرة. سجّل لكل قالب:',
        ],
        items: [
          '**الاسم والغرض:** نوع المحتوى والقناة التي يخدمها.',
          '**المسؤول:** من يعتمد التغييرات ويقرر إيقاف القالب.',
          '**المدخلات:** ما يجب أن يقدّمه الكاتب: الملخص والجمهور والمادة المصدر.',
          '**نص البرومبت والأمثلة:** النص الكامل والعيّنات المعتمدة.',
          '**الإصدار وملاحظة التغيير:** ما الذي تغيّر ولماذا، لتتمكن من الرجوع.',
          '**آخر اختبار:** التاريخ والنموذج المستخدم ومتوسط الدرجة. راجع [التحكم في إصدارات البرومبت](/ar/prompt-engineering/prompt-version-control-workflows).',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة في برومبتات فرق المحتوى',
        content: [
          '**تفشل أغلب برومبتات المحتوى الضعيفة لأن قراراً تُرك للنموذج.** تحقّق مما يلي:',
        ],
        items: [
          '**غياب المادة المصدر:** يملأ النموذج الفراغات بادعاءات معقولة غير متحقق منها. الصق الحقائق المعتمدة وبيّن ما يجب فعله عند النقص.',
          '**كلمات محظورة بلا بديل:** اذكر ما يُكتب مكانها لا ما يُتجنّب فقط.',
          '**قالب واحد لكل القنوات:** يختلف الطول والبنية، ففصّل القوالب.',
          '**تعديلات دون اختبار:** أعد الاختبارات العشرة بعد تغيير القالب أو النموذج.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'ملخص',
        isTldr: true,
        content: 'يمكن لفرق المحتوى تقليل دورات المراجعة بترميز متطلبات الجودة — النبرة والتنسيق وعدد الكلمات وقيود العلامة التجارية — مباشرةً في برومبتاتها. استخدم إطار CRAFT (السياق، الدور، الجمهور، التنسيق، النبرة) أساساً لجميع برومبتات المحتوى. يتطلب ترميز صوت العلامة التجارية 4 مكوّنات: 3 صفات نبرة وقائمة مفردات من 5–10 مصطلحات وقائمة سلبية من 5–10 مصطلحات و3–5 أمثلة مرجعية. كل قناة تحتاج قالبها الخاص: المدونة (800–1200 كلمة بهيكل H1/H2)، LinkedIn (150–300 كلمة، دون عناوين)، البريد الإلكتروني (موضوع + خطاف + جسم + دعوة للتحرّك في أقل من 150 كلمة). طبّق مراجعة تحريرية ثلاثية المراحل للمحتوى المنشور (دقة المعلومات ← امتثال العلامة التجارية ← التحرير النهائي؛ احذف المرحلة الأولى للمحتوى منخفض المخاطر). انشر فقط حين يبلغ المتوسط في نظام تقييم من 5 معايير 1.5 أو أعلى في 10 اختبارات تجريبية.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'كيف تُقلّل فرق المحتوى دورات مراجعة الذكاء الاصطناعي بهندسة البرومبت؟', a: 'يمكن لفرق المحتوى تقليل دورات المراجعة بترميز معايير الجودة — النبرة والتنسيق وعدد الكلمات ومفردات العلامة التجارية والقوائم السلبية — مباشرةً في البرومبت قبل التوليد. حين تكون متطلبات المخرجات صريحة، يقترب المحتوى المُوّلَد بالذكاء الاصطناعي من الهدف ويستلزم جولات مراجعة أقل.' },
          { q: 'ما إطار CRAFT ومتى ينبغي لفرق المحتوى استخدامه؟', a: 'CRAFT اختصار لـ: السياق (Context) والدور (Role) والجمهور (Audience) والتنسيق (Format) والنبرة (Tone). إطار برومبت منظّم مناسب لعمل المحتوى الإبداعي لأنه ينظّم الأبعاد الخمس الأكثر أهميةً لمخرجاته. استخدمه هيكلاً أساسياً لأي برومبت محتوى يشمل صوت العلامة التجارية أو متطلبات تنسيق أو مراجعة متعددة الأطراف.' },
          { q: 'كم عدد الأمثلة المرجعية اللازمة في برومبت صوت العلامة التجارية؟', a: 'ابدأ بـ3 إلى 5 عيّنات معتمدة، وهو النطاق الذي يوصي به دليل Anthropic للبرومبتات. اجعل موضوعاتها مختلفة ليلتقط النموذج الأسلوب لا بنية واحدة، وخذها من القناة المستهدفة. لا تستخدم مثال LinkedIn لملخّص بريد إلكتروني.' },
          { q: 'متى ينبغي لفريق المحتوى حذف مرحلة مراجعة دقة المعلومات؟', a: 'احذف مرحلة دقة المعلومات للمحتوى منخفض المخاطر الخالي من الادعاءات الواقعية — تعليقات توضيحية لمنشورات وسائل التواصل، عبارات دعوة للتحرّك قصيرة أو خيارات سطر موضوع. أي محتوى يتضمّن ادعاءات عن المنتجات والأسعار والأداء والأطراف الثالثة يستلزم تحقق حقائق قبل النشر.' },
          { q: 'كيف أُعدّ قالب محتوى يعمل باتساق عبر نماذج متعددة؟', a: 'اختبر القالب ذاته على 2–3 نماذج من مزوّدين مختلفين بـ10+ اختبارات تجريبية لكل منها. استخدم نظام تقييم الجودة من 5 معايير لتقييم الاتساق. إذا حقق كل النماذج 1.5+، القالب قابل للنقل. إذا انخفض نموذج دون 1.5، راجع البرومبت بدلاً من تبنّي نسخة مخصّصة لنموذج بعينه.' },
          { q: 'ما عتبة نشر برومبت المحتوى؟', a: 'انشر البرومبت إذا بلغ متوسط الدرجة عبر المعايير الخمسة (اكتمال المهمة، امتثال التنسيق، توافق صوت العلامة التجارية، دقة المعلومات، توافق عبارة الدعوة) 1.5 أو أعلى (على مقياس 0–2) في 10 اختبارات تجريبية. ما دون 1.5 يُشير إلى مخرجات جزئية أو فاشلة بكثرة للاستخدام الإنتاجي دون عبء مراجعة إضافي.' },
          { q: 'ما حدود الأحرف التي ينبغي تضمينها في قوالب وسائل التواصل؟', a: 'يسمح LinkedIn بما يصل إلى 3000 حرف للمنشور، وتسمح X بـ280 حرفاً موزوناً، ويسمح Instagram بـ2200 حرف للتعليق مع 30 وسماً كحد أقصى. تحتسب X الأحرف الصينية واليابانية والكورية مضاعفة. حدّد هدفاً خاصاً أقل من حد المنصة.' },
          { q: 'أين ينبغي لفريق المحتوى حفظ قوالب البرومبت؟', a: 'في مستند أو قاعدة بيانات مشتركة، أو في مستودع الشيفرة إذا كانت البرومبتات تُشغَّل من الشيفرة. يحتاج كل قالب إلى مسؤول وملاحظة إصدار وأمثلة معتمدة وتاريخ آخر اختبار.' },
          { q: 'هل يحتاج المحتوى المصاغ بالذكاء الاصطناعي إلى مراجعة بشرية قبل النشر؟', a: 'نعم. تطلب إرشادات Google بشأن المحتوى المولَّد بالذكاء الاصطناعي التحقق من الحقائق ومراجعته قبل النشر، بما في ذلك العناوين والأوصاف التعريفية والبيانات المنظمة والنص البديل للصور. وتنبّه أيضاً إلى أن إنتاج صفحات كثيرة بلا قيمة مضافة قد يخالف سياسة البريد المزعج لديها.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          { title: 'إطار CRAFT', url: '/ar/frameworks/craft' },
          { title: 'ترميز صوت العلامة التجارية في البرومبتات', url: '/ar/prompt-engineering/your-brand-voice-ai' },
          { title: 'إدارة مكتبة البرومبتات للفرق', url: '/ar/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'التحكم في إصدارات البرومبت', url: '/ar/prompt-engineering/prompt-version-control-workflows' },
          { title: 'سير مراجعة البرومبتات في الفريق', url: '/ar/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: 'اختيار إطار البرومبت للفرق', url: '/ar/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: 'اختبار البرومبتات على عدة نماذج', url: '/ar/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          { title: 'Anthropic: أفضل ممارسات البرومبت', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: دليل هندسة البرومبت', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'بحث Google: إرشادات المحتوى المولَّد بالذكاء الاصطناعي', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'بحث Google: روابط العناوين', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'بحث Google: الأوصاف التعريفية والمقتطفات', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'مساعدة LinkedIn: حد أحرف المنشور', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: احتساب الأحرف', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: مرجع وسائط Instagram (حدود التعليق)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'evergreen',
    theme: '워크플로우 및 자동화',
    designSkin: 'hub',
    heroImage: '/images/pe-for-content-teams-overview-hero-ko.webp',
    title: '콘텐츠 팀을 위한 프롬프트 엔지니어링: 템플릿, 검토 흐름 및 품질 점검',
    dateModified: '2026-12-14',
    seoTitle: '콘텐츠 팀을 위한 프롬프트 엔지니어링: 템플릿 및 검토',
    metaDescription: '콘텐츠 팀 프롬프트: 브랜드 보이스 인코딩, 5가지 재사용 가능한 템플릿(블로그, 소셜, 요약, SEO 메타, 이메일), 편집 검토 워크플로우, 품질 점수화.',
    ogDescription: '콘텐츠 팀 PE 가이드: 프롬프트에 브랜드 보이스를 인코딩하는 방법, 5가지 재사용 가능한 템플릿(블로그 초안, 소셜 포스트, 요약, SEO 메타, 이메일), 편집 검토 워크플로우 및 품질 점수화.',
    twitterDescription: '콘텐츠 팀을 위한 PE: 브랜드 보이스 인코딩, 5가지 재사용 가능한 템플릿, 편집 검토 흐름, 품질 점수화 체크리스트. 출력 요구사항을 사전에 정의하여 검토 주기를 단축하십시오.',
    intro: '프롬프트 엔지니어링을 도입한 콘텐츠 팀은 검토 주기를 단축할 수 있습니다 — 낮은 품질의 AI 출력을 수용하는 것이 아니라, 생성 시작 전에 품질 요구사항을 프롬프트에 직접 인코딩함으로써 가능합니다. 이 가이드는 브랜드 보이스를 지정하는 방법, 표준화할 템플릿, 그리고 프롬프트 품질을 체계적으로 점수화하는 방법을 다룹니다.',
    leadAnswerBlock: '**콘텐츠 팀은 출력 요구사항 — 톤, 형식, 단어 수, 브랜드 제약 조건 — 을 프롬프트에 직접 인코딩함으로써 검토 주기를 단축할 수 있습니다.** 콘텐츠 팀 PE에서 흔한 실패는 품질 기준을 암묵적으로 남겨 두고 나중에 수동으로 검토하는 것입니다.',
    quickFacts: [
      '톤, 형식, 분량, 브랜드 제약을 생성 전에 프롬프트에 적어 검토자가 문서화된 기준으로 확인하게 하십시오',
      '브랜드 보이스 인코딩에는 4가지 구성 요소가 필요합니다: 톤 설명자(형용사 3개), 어휘 목록(5~10개 용어), 금지 목록(피해야 할 단어), 참조 예시 3~5개',
      'CRAFT 프레임워크(Context, Role, Audience, Format, Tone)를 모든 콘텐츠 프롬프트의 기반으로 사용하십시오 — 콘텐츠와 가장 관련성 높은 5가지 차원을 매핑합니다',
      '콘텐츠 채널마다 다른 프롬프트 템플릿이 필요합니다: 블로그(H1/H2 구조, 800~1200단어), LinkedIn(150~300단어, 헤더 없음), 이메일(제목 + 도입부 + 본문 + CTA, 150단어 이하)',
      '편집 검토는 3단계로 이루어집니다: 사실 정확성(저위험 콘텐츠는 건너뜀), 브랜드 준수, 최종 다듬기 — 배포 전에 적용할 단계를 정의하십시오',
      '프롬프트가 10회 테스트 실행에 걸쳐 각 기준에서 0~2점 척도 평균 1.5점 이상을 달성할 때만 배포하십시오',
    ],
    toc: [
      { label: '콘텐츠 팀 프롬프팅이 다른 이유는 무엇입니까?', anchor: 'content-team-challenges' },
      { label: '프롬프트에 브랜드 보이스를 인코딩하는 방법', anchor: 'brand-voice-encoding' },
      { label: '5가지 재사용 가능한 콘텐츠 프롬프트 템플릿', anchor: 'five-templates' },
      { label: '템플릿에 적어 둘 채널별 한도', anchor: 'channel-limits' },
      { label: '예시: 빈칸을 모두 채운 LinkedIn 게시물 프롬프트', anchor: 'filled-example' },
      { label: 'AI 생성 콘텐츠를 위한 편집 검토 워크플로우', anchor: 'review-workflow' },
      { label: '콘텐츠 프롬프트를 위한 품질 점수화 체크리스트', anchor: 'quality-scoring' },
      { label: '템플릿 보관 위치: 공유 프롬프트 라이브러리', anchor: 'shared-library' },
      { label: '콘텐츠 팀 프롬프트의 흔한 실수', anchor: 'common-mistakes' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '관련 읽기', anchor: 'related-reading' },
      { label: '출처', anchor: 'sources' },
    ],
    publishDate: '2026-05-02',
    readTime: '10분 읽기',
    educationalLevel: '중급',
    primaryTerm: '콘텐츠 팀을 위한 프롬프트 엔지니어링',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/prompt-engineering-for-content-teams',
      headline: '콘텐츠 팀을 위한 프롬프트 엔지니어링: 템플릿, 검토 흐름 및 품질 점검',
      description: '콘텐츠 팀이 브랜드 보이스를 인코딩하고, 5가지 콘텐츠 유형에 대한 재사용 가능한 프롬프트 템플릿을 구축하며, 편집 검토 워크플로우를 운영하고, 프롬프트 품질을 체계적으로 점수화하는 방법.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'ko'),
      inLanguage: 'ko',
      keywords: ['프롬프트 엔지니어링', '콘텐츠 팀', '브랜드 보이스', '콘텐츠 템플릿', '편집 워크플로우', '품질 점수화'],
      proficiencyLevel: 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Content Marketing' },
        { '@type': 'Thing', name: 'Editorial Workflow' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    sections: {
      key_takeaways: {
        title: '핵심 요점',
        isTldr: true,
        items: [
          '출력 요구사항 — 톤, 형식, 단어 수, 브랜드 제약 조건 — 을 생성 후 검토 기준이 아닌 프롬프트에 직접 인코딩하십시오.',
          '브랜드 보이스 인코딩에는 4가지 구성 요소가 필요합니다: 톤 설명자(형용사 3개), 어휘 목록(브랜드 용어 5~10개), 금지 목록(피해야 할 단어 5~10개), 참조 예시 3~5개.',
          'CRAFT 프레임워크(Context, Role, Audience, Format, Tone)를 모든 콘텐츠 프롬프트의 기반으로 사용하십시오 — 콘텐츠 출력에 가장 관련성 높은 5가지 차원을 구성합니다.',
          '게시된 기사에는 3단계 편집 검토를 적용하십시오(사실 정확성 → 브랜드 준수 → 최종 다듬기; 소셜 포스트와 같은 저위험 콘텐츠는 1단계를 건너뜁니다).',
          '10회 테스트 실행에 걸쳐 5점 루브릭(작업 완료, 형식 준수, 브랜드 보이스 일치, 사실 정확성, CTA 정렬)의 평균 품질 점수가 1.5점 이상인 경우에만 프롬프트를 배포하십시오.',
        ],
      },
      content_team_challenges: {
        id: 'content-team-challenges',
        title: '콘텐츠 팀 프롬프팅이 다른 이유는 무엇입니까?',
        snippets: [
          { type: 'in-one-sentence', text: '콘텐츠 팀에는 여러 작성자와 수백 건의 콘텐츠에 걸쳐 브랜드 보이스를 유지하는 프롬프트가 필요하며, 따라서 어려운 문제는 좋은 초안 하나를 얻는 것이 아니라 일관성과 재사용입니다.' },
          { type: 'in-plain-terms', text: '혼자 쓴다면 마음에 들 때까지 고쳐 쓰면 됩니다. 팀은 그럴 수 없습니다. 다섯 사람이 다섯 개의 프롬프트를 즉흥으로 만들면 목소리도 다섯 개가 됩니다. 프롬프트 자체가 스타일 가이드가 되므로 반드시 문서로 남기고 공유해야 합니다.' },
        ],
        content: [
          '**콘텐츠 팀 프롬프팅은 품질 기준이 주관적이고 다중 이해관계자적이며 채널에 따라 다르기 때문에 개발자 프롬프팅과 다릅니다.** 개발자는 정확한 출력 형식에 대해 프롬프트를 테스트합니다. 콘텐츠 팀은 브랜드 지침, 편집 기준, 청중 기대치에 대해 프롬프트를 테스트합니다 — 이 기준들은 명시적으로 인코딩하지 않으면 일관되게 적용되지 않습니다.',
          '콘텐츠 팀 프롬프트 엔지니어링에 특유한 세 가지 도전:',
        ],
        items: [
          '**브랜드 보이스는 정확하게 지정하기 어렵습니다:** "친근한 톤으로 작성하세요"와 같은 일반적인 지침은 일관된 출력을 위해 너무 모호합니다. 효과적인 브랜드 보이스 인코딩에는 스타일 가이드의 구체적인 형용사, 선호 용어의 어휘 목록, 피해야 할 단어의 금지 목록, 그리고 맥락 내에서 목표 톤을 보여주는 참조 예시가 필요합니다.',
          '**출력 길이와 형식은 채널에 따라 다릅니다:** 블로그 초안에는 H1 + H2 구조와 800~1200단어가 필요합니다. LinkedIn 포스트에는 150~300단어와 H 태그 구조가 필요하지 않습니다. 이메일에는 제목 줄, 도입부, 본문, 150단어 이하의 CTA가 필요합니다. 각 채널에는 채널별 템플릿이 필요합니다 — "콘텐츠를 작성하세요"라는 일반적인 프롬프트가 아닙니다.',
          '**검토 워크플로우에는 여러 이해관계자가 참여합니다:** 콘텐츠 검토에는 일반적으로 작성자(사실 정확성), 브랜드 검토자(브랜드 준수), 편집자(최종 다듬기)가 참여합니다. 품질 기준을 암묵적으로 남겨 두는 프롬프트는 세 검토자 모두가 자신의 기준을 적용하도록 강요하여 일관되지 않은 피드백과 더 긴 수정 주기를 초래합니다.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '프레임워크 결정',
            text: 'CRAFT 프레임워크(Context, Role, Audience, Format, Tone)를 모든 콘텐츠 프롬프트의 기반으로 사용하십시오. CRAFT는 독자와 문체가 중요한 마케팅·커뮤니케이션 글쓰기에 적합합니다. PromptQuorum에 내장된 CRAFT 옵션은 Context, Role, Action, Format, Target을 사용합니다.',
          },
        ],
      },
      brand_voice_encoding: {
        id: 'brand-voice-encoding',
        title: '프롬프트에 브랜드 보이스를 인코딩하는 방법',
        content: [
          '**브랜드 보이스 인코딩에는 프롬프트에 4가지 구성 요소가 필요합니다: 톤 설명자, 어휘 목록, 금지 목록, 참조 예시.** 자체 브리프로 시험해 보십시오. 톤 형용사만으로는 승인된 예시를 줄 때보다 해석의 여지가 큽니다.',
          '4가지 필수 구성 요소:',
        ],
        items: [
          '**톤 설명자:** 브랜드 개성을 설명하는 스타일 가이드의 형용사 3개(예: "직접적, 실용적, 자신감 있는"). 이 형용사들은 브랜드 지침을 모델이 모든 문장에 적용할 수 있는 형태로 압축합니다.',
          '**어휘 목록:** 사용할 브랜드별 용어 5~10개 — 제품 이름, 선호 동사, 브랜드가 소통하는 방식을 정의하는 특징적인 구절(예: 개발자 중심 브랜드의 경우 "build, ship, iterate").',
          '**금지 목록:** 피해야 할 단어나 구절 5~10개 — 일반적으로 기업 전문 용어, 과대한 표현, 진부한 표현, 또는 경쟁사 용어(예: "innovative, leverage, seamless, game-changing" 피하기).',
          '**참조 예시:** 승인된 콘텐츠 샘플 3~5개를 프롬프트에 직접 붙여넣으십시오. [Anthropic 프롬프트 가이드](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)가 권장하는 개수입니다. 내용을 다양하게 하고 목표 출력과 같은 채널·콘텐츠 유형에서 고르십시오.',
        ],
        callouts: [
          {
            type: 'pro-tip',
            label: '인코딩 테스트하기',
            text: '브랜드 보이스 인코딩이 있는 경우와 없는 경우 동일한 브리프를 실행한 후 인간 검토자가 브랜드 준수 측면에서 두 출력을 점수화하도록 하십시오. 인코딩이 점수를 최소 20% 개선하지 않는다면 인코딩 구성 요소를 수정해야 합니다 — 참조 예시가 잘못된 채널에서 왔거나 어휘 목록이 너무 일반적인 경우가 많습니다.',
          },
        ],
      },
      five_templates: {
        id: 'five-templates',
        title: '5가지 재사용 가능한 콘텐츠 프롬프트 템플릿',
        content: [
          '**5가지 콘텐츠 유형이 콘텐츠 팀의 일상 업무 상당 부분을 차지합니다: 블로그 초안, 소셜 포스트, 콘텐츠 요약, SEO 메타 태그, 이메일.** 유형별로 하나의 템플릿을 표준화하면 불일치를 초래하는 작업별 프롬프트 즉흥 작성이 제거됩니다.',
        ],
        numberedItems: [
          '블로그 초안: role=콘텐츠 전략가, brief=[주제+청중+각도], format=[H1+H2 3개+결론], word_count=[목표], brand_voice=[톤 형용사 3개], tone_examples=[같은 채널의 승인된 샘플 2개]',
          '소셜 포스트: role=소셜 미디어 관리자, platform=[LinkedIn/X/Instagram], topic=[브리프], character_limit=[플랫폼 제한: LinkedIn 3000, X 280, Instagram 2200], cta=[원하는 행동], brand_voice=[톤 형용사 3개]',
          '콘텐츠 요약: role=편집자, source=[여기에 콘텐츠 붙여넣기], output=[3줄 요약(임원용) + 280자 이하 트윗 길이 버전 1개], audience=[독자 역할], reading_level=[목표 학년 수준]',
          'SEO 메타: role=SEO 작성자, page_topic=[주제], primary_keyword=[키워드], title_max=60자, description_max=155자, include_keyword_in=[제목과 설명 모두], avoid=[수동태, 채움 구절]',
          '이메일: role=이메일 카피라이터, objective=[전환 목표], audience=[세그먼트], subject_line_options=[서로 다른 도입부를 가진 옵션 3개], body_structure=[도입부+가치 제안+CTA], word_count=[본문 150단어 이하]',
        ],
      },
      channel_limits: {
        id: 'channel-limits',
        title: '템플릿에 적어 둘 채널별 한도',
        content: [
          '**플랫폼이 공개한 한도를 상한으로 템플릿에 적고, 그보다 짧은 자체 목표를 정하십시오.** 한도는 각 플랫폼의 공식 문서를 따릅니다. X는 한글·중국어·일본어 문자를 2자로, URL은 23자로 계산합니다.',
        ],
        columns: [
          '채널',
          '공개된 한도',
          '템플릿에서 지정할 값',
        ],
        rows: [
          { '채널': '[LinkedIn 게시물](https://www.linkedin.com/help/linkedin/answer/a528176)', '공개된 한도': '3,000자', '템플릿에서 지정할 값': '목표 길이(예: 150~300단어)' },
          { '채널': '[X 게시물](https://docs.x.com/fundamentals/counting-characters)', '공개된 한도': '가중치 기준 280자', '템플릿에서 지정할 값': '링크를 넣으면 목표를 더 짧게' },
          { '채널': '[Instagram 캡션](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)', '공개된 한도': '2,200자, 해시태그 30개', '템플릿에서 지정할 값': '원하는 해시태그 수' },
          { '채널': '[Google 제목 링크](https://developers.google.com/search/docs/appearance/title-link)', '공개된 한도': '고정 한도 없음, 너비에 따라 잘림', '템플릿에서 지정할 값': '내부 목표(예: 60자)' },
          { '채널': '[메타 설명](https://developers.google.com/search/docs/appearance/snippet)', '공개된 한도': '고정 한도 없음, 너비에 따라 잘림', '템플릿에서 지정할 값': '내부 목표(예: 155자)' },
        ],
      },
      filled_example: {
        id: 'filled-example',
        title: '예시: 빈칸을 모두 채운 LinkedIn 게시물 프롬프트',
        content: [
          '**채워진 템플릿은 모든 대괄호를 팀이 이미 내린 결정으로 바꿉니다.** 아래 제품과 샘플은 가상의 것이므로 승인된 자체 자료로 바꾸십시오.',
        ],
        codeLanguage: 'text',
        codeBlock: `맥락: 프로젝트 도구에 공유 댓글 스레드 기능이 추가된 것을 알립니다.
원본 자료(이 사실만 사용): [승인된 릴리스 노트 붙여넣기]
역할: 당신은 우리 회사의 소셜 미디어 편집자입니다.
독자: 주간 현황 회의를 진행하는 팀장.
형식: LinkedIn 게시물, 400~600자, 짧은 문단, 마지막에 질문 1개.
톤: 직접적이고 실용적이며 차분하게.
사용할 용어: 스레드, 결정 기록, 인수인계.
"혁신적인", "매끄러운" 대신 더 쉬워지는 구체적인 업무를 적으십시오.
우리 문체 예시:
<예시>[승인된 게시물 1]</예시>
<예시>[승인된 게시물 2]</예시>
<예시>[승인된 게시물 3]</예시>
행동 촉구: 릴리스 노트를 읽어 보도록 안내합니다.
원본 자료에 없는 사실은 추측하지 말고 [누락]이라고 적으십시오.`,
      },
      review_workflow: {
        id: 'review-workflow',
        title: 'AI 생성 콘텐츠를 위한 편집 검토 워크플로우',
        content: [
          '**3단계 편집 검토 프로세스는 각 검토자가 자신의 기준을 정의하도록 요구하지 않고 AI 생성 콘텐츠에 일관된 품질 기준을 적용합니다.** 3단계는 AI 생성 콘텐츠에서 가장 실패하기 쉬운 3가지 품질 차원에 매핑됩니다: 사실 정확성, 브랜드 준수, 작성 품질.',
          '3가지 검토 단계:',
        ],
        items: [
          '**1단계 — 사실 정확성(작성자):** 브리프를 제출한 사람이 사실 정확성을 위해 출력을 검토합니다. 확인 사항: 모든 제품 주장이 정확합니까? 통계와 데이터 포인트가 실제이고 적절히 귀속됩니까? 제3자 이름과 세부 정보가 정확합니까? 이 단계는 편집 전문성이 아닌 도메인 전문성이 필요합니다.',
          '**2단계 — 브랜드 준수(브랜드 검토자):** 브랜드 관리자 또는 수석 콘텐츠 편집자가 브랜드 보이스 인코딩 구성 요소와 비교하여 출력을 확인합니다: 톤 설명자와 일치합니까? 어휘 목록 용어를 사용하고 금지 목록 용어를 피합니까? 전반적인 어조가 참조 예시와 일치합니까?',
          '**3단계 — 최종 다듬기(편집자):** 편집자가 흐름, 전환, 가독성, CTA 효과성을 확인합니다. 이것이 문장 수준의 편집이 이루어지는 단계입니다.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '1단계를 건너뛸 때',
            text: '사실적 주장을 하지 않는 저위험 콘텐츠의 경우 1단계(사실 정확성)를 건너뛰십시오: 이벤트를 알리는 소셜 캡션, 짧은 CTA, 제목 줄 옵션, 작성자가 이미 확인한 출처 문서에서 파생된 콘텐츠 요약. 제품, 성능 또는 제3자에 대한 사실적 주장을 포함하는 콘텐츠는 게시 전에 모든 3단계를 요구하십시오.',
          },
        ],
      },
      quality_scoring: {
        id: 'quality-scoring',
        title: '콘텐츠 프롬프트를 위한 품질 점수화 체크리스트',
        content: [
          '**10회 테스트 실행에 걸쳐 적용되는 5점 품질 점수화 체크리스트는 콘텐츠 프롬프트를 팀에 배포할지 여부를 결정하기 위한 반복 가능한 기준값을 제공합니다.** 점수화 시스템이 없으면 프롬프트 배포 결정은 마지막 테스트 실행이 좋아 보였는지에 근거하게 됩니다 — 이는 신뢰하기에 너무 작은 샘플입니다.',
          '5가지 점수화 기준(실행당 0~2점으로 점수화):',
        ],
        items: [
          '**작업 완료(0~2점):** 출력이 브리프에 답합니까? 브리프가 다루어지지 않으면 0점, 부분적으로 다루어지면 1점, 요청된 모든 섹션과 각도를 포함하여 완전히 다루어지면 2점.',
          '**형식 준수(0~2점):** 출력이 지정된 구조와 일치합니까 — 올바른 제목 수준, 목표의 ±15% 내 단어 수, 올바른 수의 글머리 기호 또는 섹션?',
          '**브랜드 보이스 일치(0~2점):** 출력이 톤 설명자와 어휘 목록 용어를 사용하고 금지 목록 용어를 피합니까? 출력이 일반적으로 들리거나 금지된 구절을 사용하면 0점, 브랜드 인코딩과 일관되게 일치하면 2점.',
          '**사실 정확성(0~2점):** 출력의 모든 사실적 주장이 검증 가능하고 정확합니까? 검증되지 않은 주장이나 환각된 데이터가 있으면 0점, 모든 주장이 정확하거나 예시로 명확하게 표시되면 2점.',
          '**CTA/목표 정렬(0~2점):** 출력에 필요한 행동 촉구가 포함되어 있고 콘텐츠가 명시된 목표를 향해 이어집니까? CTA가 없거나 정렬되지 않으면 0점, 있고 효과적이면 2점.',
        ],
        callouts: [
          {
            type: 'key-point',
            label: '배포 임계값',
            text: '10회 테스트 실행에 걸쳐 5가지 기준 전체의 평균 점수가 1.5점 이상(2.0점 만점)이면 프롬프트를 배포하십시오. 1.5점 미만의 점수는 추가적인 실행별 검토 부담 없이 프로덕션 사용에 안정적으로 사용하기에 너무 많은 부분적 또는 실패한 출력이 발생하고 있음을 의미합니다.',
          },
        ],
      },
      shared_library: {
        id: 'shared-library',
        title: '템플릿 보관 위치: 공유 프롬프트 라이브러리',
        content: [
          '**템플릿은 한곳에 공유하고 각 템플릿의 담당자를 정하십시오. 그래야 수정 사항이 모든 작성자에게 전달됩니다.** 처음에는 공유 문서나 데이터베이스로 충분하며, 코드에서 모델을 호출하는 개발 팀은 보통 프롬프트를 코드 저장소에 둡니다. 템플릿마다 다음을 기록하십시오.',
        ],
        items: [
          '**이름과 목적:** 어떤 콘텐츠 유형과 채널을 위한 것인지.',
          '**담당자:** 변경을 승인하고 폐기를 결정하는 사람.',
          '**입력값:** 브리프, 독자, 원본 자료 등 작성자가 제공할 항목.',
          '**프롬프트 본문과 예시:** 전체 문구와 참조하는 승인 샘플.',
          '**버전과 변경 메모:** 무엇을 왜 바꿨는지 남겨 되돌릴 수 있게 합니다.',
          '**마지막 테스트:** 날짜, 사용 모델, 평균 점수. [프롬프트 버전 관리](/ko/prompt-engineering/prompt-version-control-workflows)를 참고하십시오.',
        ],
      },
      common_mistakes: {
        id: 'common-mistakes',
        title: '콘텐츠 팀 프롬프트의 흔한 실수',
        content: [
          '**성능이 낮은 콘텐츠 프롬프트는 대부분 정해야 할 것을 모델에 맡겨서 생깁니다.** 다음을 확인하십시오.',
        ],
        items: [
          '**원본 자료 없음:** 모델이 그럴듯하지만 확인되지 않은 내용으로 빈칸을 채웁니다. 승인된 사실을 붙여넣고 누락 시 처리 방법을 지시하십시오.',
          '**대체어 없는 금지어:** 피할 말뿐 아니라 대신 쓸 내용을 알려 주십시오.',
          '**모든 채널에 템플릿 하나:** 길이와 구조가 다르므로 나누십시오.',
          '**테스트 없는 수정:** 템플릿이나 모델을 바꾸면 10회 테스트를 다시 실행하십시오.',
        ],
      },
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        content: '콘텐츠 팀은 품질 요구사항 — 톤, 형식, 단어 수, 브랜드 제약 조건 — 을 프롬프트에 직접 인코딩함으로써 검토 주기를 단축할 수 있습니다. CRAFT 프레임워크(Context, Role, Audience, Format, Tone)를 모든 콘텐츠 프롬프트의 기반으로 사용하십시오. 브랜드 보이스 인코딩에는 4가지 구성 요소가 필요합니다: 톤 형용사 3개, 어휘 목록 5~10개 용어, 금지 목록 5~10개 용어, 참조 예시 3~5개. 채널마다 다른 템플릿이 필요합니다: 블로그(H1/H2 구조와 함께 800~1200단어), LinkedIn(150~300단어, 헤더 없음), 이메일(제목 + 도입부 + 본문 + CTA, 150단어 이하). 게시된 콘텐츠에 대해 3단계 편집 검토를 실행하십시오(사실 정확성 → 브랜드 준수 → 최종 다듬기; 저위험 콘텐츠는 1단계를 건너뜁니다). 5점 루브릭(작업 완료, 형식 준수, 브랜드 보이스 일치, 사실 정확성, CTA 정렬)의 평균 점수가 10회 테스트 실행에 걸쳐 1.5점 이상에 도달할 때만 배포하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '콘텐츠 팀은 프롬프트 엔지니어링으로 AI 검토 주기를 어떻게 단축합니까?', a: '콘텐츠 팀은 품질 기준 — 톤, 형식, 단어 수, 브랜드 어휘, 금지 목록 — 을 생성 전에 프롬프트에 직접 인코딩함으로써 검토 주기를 단축할 수 있습니다. 출력 요구사항이 명시적일 때 AI 생성 콘텐츠는 목표에 더 가깝게 도달하고 더 적은 수정 회차가 필요합니다.' },
          { q: 'CRAFT 프레임워크란 무엇이며 콘텐츠 팀은 언제 사용해야 합니까?', a: 'CRAFT는 Context(맥락), Role(역할), Audience(독자), Format(형식), Tone(톤)의 약자입니다. 콘텐츠 출력에 가장 관련성 높은 다섯 가지 차원을 구성하기 때문에 창의적이고 콘텐츠 중심의 작업에 적합한 구조화된 프롬프트 프레임워크입니다. 브랜드 보이스, 형식 요구사항 또는 다중 이해관계자 검토가 포함된 콘텐츠 프롬프트의 기본 구조로 사용하십시오.' },
          { q: '브랜드 보이스 프롬프트에 온브랜드 예시가 몇 개나 필요합니까?', a: '승인된 샘플 3~5개로 시작하십시오. Anthropic 프롬프트 가이드가 권장하는 범위입니다. 주제를 다르게 해야 모델이 한 가지 구조가 아니라 문체를 익힙니다. 목표 채널의 예시를 사용하고, 이메일 브리프에 LinkedIn 예시를 쓰지 마십시오.' },
          { q: '콘텐츠 팀은 언제 사실 정확성 검토 단계를 건너뛰어야 합니까?', a: '사실적 주장이 없는 저위험 콘텐츠에 대해서만 사실 정확성 단계를 건너뛰십시오 — 이벤트를 알리는 소셜 미디어 캡션, 짧은 CTA, 또는 제목 줄 옵션과 같은 형식 전용 출력. 제품, 가격, 성능 또는 제3자에 대한 주장을 하는 모든 콘텐츠는 게시 전에 사실 정확성 확인이 필요합니다.' },
          { q: '여러 모델에서 일관되게 작동하는 콘텐츠 템플릿을 어떻게 설정합니까?', a: '각각 10회 이상의 테스트 실행으로 서로 다른 제공업체의 2~3개 모델에서 동일한 템플릿을 테스트하십시오. 5점 품질 점수화 루브릭을 사용하여 일관성을 평가하십시오. 모든 모델이 1.5점 이상을 달성하면 템플릿은 이식 가능합니다. 한 모델이 1.5점 미만으로 떨어지면 모델별 버전을 채택하는 대신 프롬프트를 수정하십시오.' },
          { q: '콘텐츠 프롬프트의 배포 임계값은 무엇입니까?', a: '10회 테스트 실행에 걸쳐 5가지 기준(작업 완료, 형식 준수, 브랜드 보이스 일치, 사실 정확성, CTA 정렬) 전체의 평균 점수가 1.5점 이상(0~2점 척도)이면 프롬프트를 배포하십시오. 1.5점 미만의 점수는 검토 부담 없이 프로덕션 사용에 너무 많은 부분적 또는 실패한 출력이 있음을 나타냅니다.' },
          { q: '소셜 미디어 템플릿에는 어떤 글자 수 한도를 넣어야 합니까?', a: 'LinkedIn 게시물은 3,000자, X 게시물은 가중치 기준 280자, Instagram 캡션은 2,200자와 해시태그 30개까지입니다. X는 한글을 2자로 계산합니다. 플랫폼 한도보다 짧은 자체 목표를 정하십시오.' },
          { q: '콘텐츠 팀은 프롬프트 템플릿을 어디에 보관해야 합니까?', a: '공유 문서나 데이터베이스에 보관하고, 코드에서 실행한다면 코드 저장소에 두십시오. 템플릿마다 담당자, 버전 메모, 승인된 예시, 마지막 테스트 날짜가 필요합니다.' },
          { q: 'AI로 초안을 작성한 콘텐츠는 게시 전에 사람의 검토가 필요합니까?', a: '필요합니다. 생성형 AI 콘텐츠에 관한 Google 지침은 제목, 메타 설명, 구조화 데이터, 이미지 대체 텍스트를 포함해 게시 전에 사실을 확인하고 검토하라고 안내합니다. 가치 없는 페이지를 대량으로 만들면 스팸 정책에 위반될 수 있다고도 경고합니다.' },
        ],
      },
      related_reading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          { title: 'CRAFT 프레임워크', url: '/ko/frameworks/craft' },
          { title: '프롬프트에 브랜드 보이스를 인코딩하는 방법', url: '/ko/prompt-engineering/your-brand-voice-ai' },
          { title: '팀을 위한 프롬프트 라이브러리 관리', url: '/ko/prompt-engineering/prompt-library-management-for-teams' },
          { title: '프롬프트 버전 관리', url: '/ko/prompt-engineering/prompt-version-control-workflows' },
          { title: '팀 프롬프트 검토 워크플로우', url: '/ko/prompt-engineering/prompt-review-workflow-for-teams' },
          { title: '팀을 위한 프롬프트 프레임워크 선택', url: '/ko/prompt-engineering/prompt-framework-selection-for-teams' },
          { title: '여러 모델로 프롬프트 테스트하기', url: '/ko/prompt-engineering/multi-model-prompt-testing-workflows' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          { title: 'Anthropic: 프롬프트 모범 사례', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
          { title: 'OpenAI: 프롬프트 엔지니어링 가이드', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
          { title: 'Google 검색: 생성형 AI 콘텐츠 지침', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
          { title: 'Google 검색: 제목 링크', url: 'https://developers.google.com/search/docs/appearance/title-link' },
          { title: 'Google 검색: 메타 설명과 스니펫', url: 'https://developers.google.com/search/docs/appearance/snippet' },
          { title: 'LinkedIn 고객센터: 게시물 글자 수 한도', url: 'https://www.linkedin.com/help/linkedin/answer/a528176' },
          { title: 'X: 글자 수 계산', url: 'https://docs.x.com/fundamentals/counting-characters' },
          { title: 'Meta: Instagram 미디어 참조 문서(캡션 한도)', url: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media' },
        ],
      },
    },
  },
};