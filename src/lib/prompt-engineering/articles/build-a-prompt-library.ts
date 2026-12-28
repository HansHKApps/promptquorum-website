// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: build-a-prompt-library
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-en.webp',
      title: 'How to Build a Prompt Library: 8-Field Template, Governance, and Team Adoption Guide',
      intro: 'A prompt library is a team-wide collection of tested instructions. Done well, each entry works like a small tool: pick it up, adapt the inputs, and get consistent results.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '10 min read',
      seoTitle: 'Build a Prompt Library: Reusable AI Templates for Teams',
      metaDescription: 'Build a shared prompt library with 8-field metadata, Draft→Approved governance, and monthly pruning. Template, structured example, storage comparison, and team adoption playbook.',
      ogDescription: 'Stop losing great prompts in private chats. Build a team prompt library with structured templates, version control, and light governance — so anyone can reuse what works.',
      twitterDescription: 'Prompt library = recipe box for AI. 8-field template, step-by-step build guide, storage comparison, and governance that doesn\'t kill adoption.',
      educationalLevel: 'Beginner',
      audience: 'Team leads and practitioners adopting AI tools',
      leadAnswerBlock: '**A prompt library is a shared collection of tested prompts with structured metadata — title, inputs, expected output format, owner, and version — so your team can reuse working instructions instead of starting from scratch every time.**',
      quickFacts: [
        '8 metadata fields recommended per prompt entry (title, goal, body, inputs, model guidance, output format, tags, owner/version)',
        'Start with 5–10 real prompts from everyday work — 1 to 2 weeks of collection',
        'Monthly review to find unused and drifting prompts and mark them Deprecated',
        '10 approved prompts is a practical first milestone for a shared library',
        'Draft → Approved → Deprecated: 3-status lifecycle keeps quality high',
      ],
      toc: [
        { label: 'What Is a Prompt Library?', anchor: '#what-is-a-prompt-library' },
        { label: 'Why Build a Prompt Library?', anchor: '#why-build-a-prompt-library' },
        { label: 'What to Store for Each Prompt', anchor: '#what-to-store' },
        { label: 'How to Build Step by Step', anchor: '#how-to-build' },
        { label: 'Templates by Team', anchor: '#reusable-templates-by-team' },
        { label: 'Naming and Tagging', anchor: '#name-tag-document' },
        { label: 'Where to Store It', anchor: '#where-to-store' },
        { label: 'How Do Storage Options Compare?', anchor: '#storage-options-comparison' },
        { label: 'Maturity Levels', anchor: '#maturity-levels' },
        { label: 'Versioning & Quality', anchor: '#versioning' },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
        { label: 'Regional Considerations', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            'A prompt library is a structured repository with metadata, not just a list of cool prompts you find online.',
            'Each entry needs a title, prompt body, inputs, output format, tags, owner, and version — so anyone on your team can use it reliably.',
            'Build bottom-up: harvest real prompts from everyday work first, then normalize them into a common template.',
            'Organize by task or function (e.g., summarise, code-review, plan), not by model; model specifics go in metadata.',
            'Light governance keeps quality high: mark prompts as Draft → Approved → Deprecated; never remove working prompts without marking them Deprecated first.',
            'Version explicitly (v1.0, v1.1) with one-line change notes; keep prior versions rollback-able.',
            'Monthly review cadence: retire low-use prompts and promote improved ones as model defaults evolve.',
          ],
        },
        whatIsLibrary: {
          id: 'what-is-a-prompt-library',
          title: 'What Is a Prompt Library (and What Is It Not)?',
          content: [
            '**A prompt library is a structured repository of prompts, each with a defined purpose, inputs, and expected output; it is not just a long list of cool prompts copied from the internet.**',
            'Each entry should read more like a small tool than a snippet of text. Think of it like a recipe card: one person tests the [prompt template](/prompt-engineering/fundamentals-of-prompt-optimization) with 3–5 real inputs, documents what works, and publishes it to the team. A useful prompt record typically includes:',
          ],
          items: [
            'A clear title ("Summarise stakeholder interviews into risks and actions").',
            'A one-line use case (what problem it solves).',
            'The full prompt body, including placeholders for inputs.',
            'Inputs required (e.g. transcript, user story, Git diff).',
            'Recommended model / parameters if relevant.',
            'Expected output format (email, JSON, bullets, table).',
            'Tags (e.g. #research, #marketing, #support, #code-review).',
            'Owner and a simple version ("v1.2 – updated for new model").',
          ],
          snippets: [
            {
              type: 'in-one-sentence',
              text: 'A prompt library stores tested instructions as structured, reusable assets with enough metadata that any team member can reproduce results without the original author.',
            },
          ],
          callouts: [
            {
              type: 'tip',
              label: 'Template over one-off',
              text: 'A prompt designed as a reusable template — with clear placeholders and an expected output format — takes a little longer to write once and saves the next person from starting over.',
            },
          ],
        },
        libraryAsset: {
          content: [
            'This turns each prompt into a reusable asset someone else can pick up and use with minimal explanation.',
          ],
        },
        whyBuildOne: {
          id: 'why-build-a-prompt-library',
          title: 'Why Should Your Team Build a Prompt Library?',
          content: [
            '**A prompt library saves time, reduces variability between people, and gives you a safe place to refine prompts instead of losing them in private chat logs.**',
            'When a colleague figures out the right [chain-of-thought approach](/prompt-engineering/chain-of-thought-prompting) for a task, that insight disappears without a library. With one, it compounds. Typical benefits:',
          ],
          items: [
            'Speed: People start from a tested template, not a blank box.',
            'Consistency: Similar tasks (summaries, briefs, code reviews) follow consistent patterns, tone, and structure.',
            'Quality: Prompts improve over time as you record what works and retire what doesn\'t.',
            'Onboarding: New colleagues can browse examples and get productive quickly instead of guessing how to "talk to the AI."',
            'Governance: Sensitive areas (legal, HR, finance, compliance) use reviewed prompts instead of ad-hoc instructions.',
          ],
          callouts: [
            {
              type: 'insight',
              label: 'Team efficiency signal',
              text: 'With a shared library, people adapt a tested template instead of prompting from scratch. Track how long common tasks take before and after, so you can show the effect with your own numbers.',
            },
          ],
        },
        sharedSystem: {
          content: [
            'Instead of each person maintaining a private prompt stash in notes, you end up with one shared system that represents how your organisation actually wants to use AI.',
          ],
        },
        whatToStore: {
          id: 'what-to-store',
          title: 'What Should You Store for Each Prompt?',
          content: [
            '**Every prompt should capture enough context that another person can reproduce your results reliably, even months later.**',
            'A practical schema:',
          ],
        },
        schemaBreakdown: {
          items: [
            'Title: Short, task-oriented (e.g., "Meeting notes – action list," "Bug report triage classifier").',
            'Goal / description: One or two sentences explaining what it does.',
            'Prompt body: The full instruction text, with placeholders like <PASTE_NOTES_HERE> and any system-style guidance.',
            'Inputs: What the user must provide (e.g., "Zoom transcript," "Jira ticket list").',
            'Model guidance: Recommended models and settings if important.',
            'Output format: For example, "Markdown bullet list," "2-column table," or "Valid JSON array."',
            'Tags / category: For example, #summarisation, #planning, #analysis, plus functional tags.',
            'Owner / version / last updated: Who maintains it, version string, and date of last change.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Vague prompts don\'t improve with storage',
              text: 'Before saving a prompt, test it 3 times with different inputs. If the output varies too much, rewrite the prompt first. A library of inconsistent prompts creates false confidence.',
            },
          ],
          promptExamples: [
            {
              badLabel: 'Unstructured prompt (not library-ready)',
              bad: 'Summarise this meeting',
              goodLabel: 'Structured prompt with placeholders (library-ready)',
              good: `You are a senior project manager. Summarise the following meeting transcript into:\n1. Key decisions (3–5 bullet points)\n2. Action items — each with owner name and due date\n3. Open questions that need follow-up\n\nOutput format: Markdown. Keep each section under 100 words.\n\nTranscript:\n<PASTE_TRANSCRIPT_HERE>`,
            },
          ],
        },
        optionalFields: {
          content: [
            'Optional but valuable:',
          ],
          items: [
            'Example input and output: One realistic input and a good output so users can judge fit at a glance.',
          ],
          callouts: [
            {
              type: 'tip',
              label: 'Pro Tip: Add just ONE realistic example',
              text: 'The most commonly skipped field is "Example input and output." One realistic example per entry helps new colleagues see exactly what "good" looks like before adapting the template.',
            },
          ],
        },
        howToStart: {
          id: 'how-to-build',
          title: 'How Do You Build a Prompt Library Step by Step?',
          content: [
            '**The fastest way to build a usable prompt library is to harvest real prompts from everyday work, normalize them into a common template, and then add light governance.**',
            'A practical approach:',
          ],
          snippets: [
            {
              type: 'in-plain-terms',
              text: 'Think of it like a recipe box: one person tests a recipe, writes it down with exact ingredients and steps, and now the whole team can cook the same dish — even if the original cook is on holiday.',
            },
          ],
          callouts: [
            {
              type: 'practice',
              label: 'Start with your inbox',
              text: 'For one week, copy any prompt that produced a great result into a single shared doc. Don\'t edit yet — just collect. You need raw material before you can normalize it into templates.',
            },
          ],
          numberedItems: [
            'Start with real, high-value use cases: Pick 3–5 repetitive tasks where AI already helps (meeting summaries, support replies, code review comments, campaign drafts). These will give you prompts people actually use.',
            'Capture prompts that already work: For one to two weeks, whenever you get a great result, save it to an "inbox" section. Focus only on prompts used more than once with reliably good output.',
            'Normalize into a standard template: Rewrite each good prompt with clear title, goal, prompt body, placeholders, tags, owner, and version. Learning to [control the output format](/prompt-engineering/control-the-output) at this stage is especially valuable.',
            'Organize by task, not by model: Group prompts by what they help you do (summarise, plan, analyse, generate, review code). Model specifics belong in metadata.',
            'Add ownership and minimal review: Assign a person responsible for each category. They review new or changed prompts quickly for clarity and fit before marking them "Approved."',
            'Review and prune regularly: On a monthly cadence, look at usage patterns, rarely-used prompts, and places where people keep editing the same prompt ad-hoc.',
          ],
        },
        timelyRefinement: {
          content: [
            'Over time, this turns scattered instructions into a curated toolkit that reflects how your team actually works.',
          ],
        },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'What Do Reusable Prompt Templates Look Like for Different Teams?',
          content: ['**A reusable team template keeps the rules of the job fixed and leaves a few named slots for what changes each time.** The outlines below are starting points, not tested results. Put them where people already type, so reuse takes less effort than rewriting.'],
          columns: ['Team or use', 'Keep fixed', 'Slots to fill'],
          rows: [
            { 'Team or use': 'Content and marketing', 'Keep fixed': 'Brand voice, audience rules, banned claims, output format', 'Slots to fill': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { 'Team or use': 'Legal', 'Keep fixed': 'Review checklist, house style, "flag it, do not decide" rule', 'Slots to fill': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { 'Team or use': 'Brand visuals', 'Keep fixed': 'Palette with hex codes, lighting, camera angle, background rule', 'Slots to fill': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { 'Team or use': 'Text-to-3D assets', 'Keep fixed': 'Style, polygon budget, export format, constraints', 'Slots to fill': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { 'Team or use': 'HR, finance, support', 'Keep fixed': 'Tone, escalation rule, data that must not be pasted', 'Slots to fill': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'Sensitive output needs a human', text: 'Legal, HR and finance drafts need review by a qualified person before anyone relies on them. A template standardises the request, not the correctness of the answer.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'How Should You Name, Tag, and Document Prompts for Cross-Team Reuse?',
          content: ['**Use one naming pattern, a short fixed tag list, and the same few notes on every entry, so people outside your team can find a prompt and trust it.**'],
          items: [
            'Name: task, output, and version, for example `meeting-notes-action-list-v1.2`. Avoid names like "best prompt".',
            'Tags: agree on a small list, such as task, team, language, and data sensitivity. Add new tags deliberately, not ad hoc.',
            'Document: purpose in one line, inputs, an example, tested models, date last tested, owner, and a change note.',
            'Localized libraries: keep one record per language under a shared ID, and log test results per language instead of pooling them.',
            'AI-assisted tagging: let a model suggest tags from your fixed list only, and have the owner confirm them.',
          ],
        },
        whereToStore: {
          id: 'where-to-store',
          title: 'Where Should You Store a Prompt Library?',
          content: [
            '**You can implement a prompt library in anything from a Git repo to a shared list; the important part is searchable fields, easy editing, and some history of changes.**',
            'When evaluating options, use the same criteria you would for [selecting between any AI tools](/prompt-engineering/open-source-vs-proprietary-llms): accessibility, governance, and fit for your team\'s workflow.',
          ],
        },
        storageOptions: {
          content: ['Common, effective options:'],
          items: [
            'Markdown files in a repo: One file per category, metadata in frontmatter blocks. Benefits: version control, code review, diffs, branches.',
            'Tables or lists (Notion, Airtable, Sheets): Columns for title, prompt, category, tags, model, owner, status. Easy filter and search for non-technical users.',
            'Dedicated prompt management tools such as PromptHub: often add shared access, versioning, and APIs. Check which access controls your plan includes.',
          ],
          callouts: [
            {
              type: 'note',
              label: 'Tool choice matters less than adoption',
              text: 'A well-maintained Notion table beats a sophisticated prompt management tool that nobody uses. Start with whatever is already open in your team\'s browser; upgrade when the volume justifies it.',
            },
          ],
        },
        structureApproach: {
          content: [
            'For structure, a simple hybrid works well:',
          ],
          items: [
            'Categories by function: Marketing, Sales, Support, Product, Engineering, Ops.',
            'Sub-categories or tags by task: summarise, plan, rewrite, analyse, classify, code-generate, code-review.',
            'Status: Draft, Approved, Deprecated.',
          ],
        },
        structureFlexibility: {
          content: [
            'Categories give structure; tags keep it flexible as your usage evolves.',
          ],
        },
        storageTableNote: {
          callouts: [
            {
              type: 'tip',
              label: 'EU data residency check',
              text: 'Notion offers EU data residency on its Enterprise plan and Airtable on Enterprise Scale, and some data can still be stored elsewhere. Check this before putting sensitive data subject to GDPR into a cloud tool.',
            },
          ],
        },
        storageTable: {
          id: 'storage-options-comparison',
          title: 'How Do Storage Options Compare?',
          columns: ['Tool/Format', 'Best for', 'Version control', 'Search', 'Governance'],
          rows: [
            {
              'Tool/Format': 'Markdown files in Git',
              'Best for': 'Engineering teams, code review workflows',
              'Version control': '✓ Native',
              'Search': '✓ CLI tools',
              'Governance': '✓ PR reviews',
            },
            {
              'Tool/Format': 'Notion / Airtable / Sheets',
              'Best for': 'Mixed teams, non-technical users',
              'Version control': '✓ Limited history',
              'Search': '✓ Full-text filters',
              'Governance': '✓ Permissions & roles',
            },
            {
              'Tool/Format': 'Prompt management platforms (e.g. PromptHub)',
              'Best for': 'Teams needing shared access and versioning',
              'Version control': '✓ Usually built in',
              'Search': '✓ Usually tags and metadata',
              'Governance': '✓ Varies by product and plan',
            },
          ],
          tableFormat: true,
        },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'Prompt Library Maturity Levels',
          content: [
            'As your organization grows, your prompt library matures through predictable stages. Level 2 is a sensible first target; Level 3–4 only makes sense when prompt volume and team size justify the overhead.',
          ],
          columns: ['Maturity Level', 'Entries', 'Governance', 'Tooling', 'Team Size'],
          rows: [
            {
              'Maturity Level': 'Level 0: Ad hoc',
              'Entries': '0',
              'Governance': 'None — prompts in private chats',
              'Tooling': 'Chat history',
              'Team Size': '1 person',
            },
            {
              'Maturity Level': 'Level 1: Collection',
              'Entries': '5–10',
              'Governance': 'Shared doc, no review',
              'Tooling': 'Google Doc / Notion page',
              'Team Size': '2–5 people',
            },
            {
              'Maturity Level': 'Level 2: Structured',
              'Entries': '10–30',
              'Governance': 'Draft/Approved status, owner assigned',
              'Tooling': 'Notion/Airtable with fields',
              'Team Size': '5–15 people',
            },
            {
              'Maturity Level': 'Level 3: Managed',
              'Entries': '30–100',
              'Governance': 'Version control, monthly reviews, test cases',
              'Tooling': 'Git repo or dedicated tool',
              'Team Size': '15–50 people',
            },
            {
              'Maturity Level': 'Level 4: Product',
              'Entries': '100+',
              'Governance': 'Approval workflows, analytics, rollback',
              'Tooling': 'Dedicated platform (PromptHub)',
              'Team Size': '50+ people',
            },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'Where Does PromptQuorum Fit in a Prompt Library?',
          content: [
            'PromptQuorum is a browser-based tool that sends one prompt to several AI models so you can compare the answers; your API keys stay in your browser. Use it to test a library prompt before you mark it Approved, then record in the entry which model handled it best. Keep the library itself, with owners, roles, and approvals, in your repository, table, or prompt management platform.',
          ],
        },
        versioning: {
          id: 'versioning',
          title: 'How Do You Version Prompts and Maintain Quality?',
          content: [
            '**Without versioning and basic testing, a prompt library turns into a junk drawer; with light governance, it becomes a reliable internal product.**',
            'Major AI models periodically update their instruction-following behavior, which means prompts written for earlier versions may need adjustment for newer releases. Different models handle system prompts differently — always version-tag when you retest against a new model. Practical habits:',
          ],
          items: [
            'Version prompts explicitly: Use a simple scheme like v1.0 – v1.1. Add a one-line change note (e.g., "v1.1 – added JSON output format; reduced hallucinations for dates").',
            'Attach test cases to important prompts: For high-impact prompts, keep 3–5 test inputs and expected output patterns. [Testing prompts across multiple models](/prompt-engineering/how-to-test-prompts-across-models) before promoting to "Approved" catches model-specific breakage early. After editing or changing models, run those tests.',
            'Track usage and feedback: Even a simple "stars" rating or comment helps you see which prompts work and which need attention.',
            'Plan for rollback: Always keep the previous version accessible so you can revert if needed.',
            'Retire prompts intentionally: When a prompt is outdated, mark it as Deprecated and explain why, so people know not to use it.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Model upgrades break prompts silently',
              text: 'When your team upgrades to a new model version, run your full set of "Approved" prompts against it before switching. Output format and instruction-following behavior shift between versions.',
            },
            {
              type: 'warning',
              label: 'Version control is non-negotiable',
              text: 'A prompt library without version control becomes a liability, not an asset. When a model update changes output behavior and nobody knows which prompt version was used, you can\'t diagnose what broke. Even a simple "v1.0 → v1.1 – added JSON format" change note prevents hours of debugging.',
            },
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'What Are Common Mistakes When Building a Prompt Library?',
          callouts: [
            {
              type: 'practice',
              label: 'Retiring a prompt? Test it one last time.',
              text: 'Before marking a prompt Deprecated, run it with a recent input. If it still fails: deprecate with a reason. If it passes: the prompt just needs updating, not retiring.',
            },
          ],
          mistakes: [
            {
              mistake: 'Storing prompts in personal notes or private chat logs.',
              problem: 'Knowledge stays siloed; others can\'t find or reuse what you discovered. New colleagues rebuild the same prompts from scratch.',
              fix: 'Use a shared, searchable system (Git repo, Airtable, dedicated tool). Treat it as a team asset, not personal notes.',
            },
            {
              mistake: 'Writing prompts without input placeholders (e.g., hardcoding specific names or numbers).',
              problem: 'Prompts aren\'t reusable; you have to edit the whole prompt each time instead of swapping inputs.',
              fix: 'Always mark dynamic parts as `<PLACEHOLDER_NAME>` or `[VARIABLE]`. Make the prompt a template, not a one-off instruction.',
            },
            {
              mistake: 'Over-engineering governance at launch (elaborate approval workflows, steering committees).',
              problem: 'Overhead kills adoption; people default to personal prompts instead of contributing to the library.',
              fix: 'Start simple: just Draft and Approved. Add process only when your team > 5 or when sensitive areas (legal, HR) need it.',
            },
            {
              mistake: 'Skipping version history — no change notes or prior versions kept.',
              problem: 'When a new model breaks a prompt, you can\'t easily revert or understand what changed.',
              fix: 'Add one-line change notes per version (e.g., "v1.2 – updated for new model version, removed temperature override"). Keep prior versions accessible.',
            },
            {
              mistake: 'Never retiring deprecated prompts — library grows with dead weight.',
              problem: 'Harder to find useful prompts; unclear which versions are actually maintained.',
              fix: 'Mark outdated prompts as Deprecated with a reason (e.g., "The current default model handles this case natively"). Remove from default views; archive for audit trails.',
            },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'Are There Regional or Compliance Considerations?',
          content: [
            'This is general information, not legal advice; confirm your obligations with your privacy or compliance adviser.',
            '**Data residency and compliance requirements affect where and how you store prompts, especially when prompt bodies include sensitive customer data as placeholders.**',
            'The main constraints by region:',
          ],
          items: [
            'EU / GDPR: If templates include or reference personal data, the storage tool must meet GDPR requirements. Notion offers EU data residency on its Enterprise plan and Airtable on Enterprise Scale; some data can still be stored outside the region.',
            'US vendor reviews: If customers require vendor assurance, ask each provider for its current SOC 2 Type II report. It is an audit report, not a certification, and its scope differs by vendor and plan.',
            'Regulated industries (healthcare, finance, legal): prompts that include patient identifiers or financial records should stay in infrastructure your compliance team has approved, such as a Git-based or self-hosted store.',
            'Tip: Separate sensitive prompts (those that accept PII as inputs) from general-purpose prompts. Apply stricter access controls and shorter retention to the sensitive group.',
          ],
          callouts: [
            {
              type: 'warning',
              label: 'Never store real PII in a prompt body',
              text: 'Prompt templates should use placeholders like <CUSTOMER_NAME> — never real names, emails, or record IDs. Real data belongs only in the runtime input, not in the stored template.',
            },
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What is a prompt library?', a: 'A prompt library is a structured collection of tested prompts with metadata (inputs, model guidance, expected output, version, owner). Unlike a list of cool prompts copied from the internet, a prompt library is an internal product your team maintains and reuses for consistency and speed.' },
            { q: 'When should we use a prompt library instead of just keeping personal notes?', a: 'As soon as you have 3+ team members and 2+ prompts you use more than once. Personal notes work for one person; libraries work for teams. A library cuts task setup time, onboards new people faster, and prevents duplicate work.' },
            { q: 'How long does it take to build a usable prompt library from scratch?', a: 'Start small: 1–2 weeks to harvest 5–10 real prompts from everyday work, normalize them into a template, and upload them to a shared system. Then grow it over months as you add more prompts. Governance and tooling improve over time; start simple.' },
            { q: 'How do I get my team to actually contribute to a shared prompt library?', a: 'Make contribution easy and frictionless. Start with 3–5 champion prompts you create yourself so people see examples. Keep approval lightweight (one person, 5 minutes). Showcase wins ("This library saved us 10 hours this month"). Never make contribution mandatory; make it the path of least resistance.' },
            { q: 'Is a prompt library the same as a system prompt?', a: 'No. A system prompt is a single persistent instruction that sets the LLM\'s behavior for one conversation. A prompt library is a collection of prompts (each with context and metadata) shared across your team for many use cases. A system prompt might live in your library as one entry.' },
            { q: 'How often should we review and prune a prompt library?', a: 'Monthly at minimum. Look for: prompts nobody uses, prompts that drift (people keep editing the same one ad-hoc), and opportunities to consolidate. Mark unused prompts as Deprecated; retire them after 3 months of no activity. Actively used prompts stay fresh and useful.' },
            { q: 'How do you handle prompts that work on one model but not another?', a: 'Tag each prompt with tested models in metadata. When a prompt fails on a new model, create a variant — for example "Meeting summary – Model A" and "Meeting summary – Model B" — rather than forcing one prompt to work everywhere. Multi-model testing tools let you compare output across models before promoting a prompt to Approved status.' },
            { q: 'What is the difference between a prompt library and a prompt management platform?', a: 'A prompt library is a collection of structured prompt records your team maintains — it can live in a Git repo, a spreadsheet, or a dedicated tool. A prompt management platform adds execution, analytics, version control, and collaboration features on top of the library concept. Start with a simple library and upgrade to a platform when volume or governance needs justify it.' },
            { q: 'Can a prompt library contain personal data?', a: 'Keep real personal data out of stored prompts and use placeholders such as <CUSTOMER_NAME>. If entries or example outputs still contain personal data, data protection law such as the GDPR applies to the storage tool, so check the vendor contract and settings with your privacy contact.' },
            { q: 'Can we run sensitive library prompts with a local model?', a: 'Yes. A library entry is plain text, so the same template can run with a local model, for example through Ollama or LM Studio. Test it again on that model, and remember that where the library itself is stored is a separate decision.' },
            { q: 'What tool lets a whole team reuse a prompt that worked well?', a: 'Any shared, searchable store with edit history works: a Git repository, a Notion or Airtable table, or a prompt management platform such as PromptHub. Choose by where your team already works, then add an owner and a version to each prompt.' },
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            { title: 'Prompt Engineering Fundamentals', url: '/prompt-engineering' },
            { title: 'Few-Shot Prompting: Give Examples', url: '/prompt-engineering/zero-shot-vs-few-shot' },
            { title: 'Chain-of-Thought: Reasoning Step-by-Step', url: '/prompt-engineering/chain-of-thought-prompting' },
            { title: 'How to Test Prompts Across Models', url: '/prompt-engineering/how-to-test-prompts-across-models' },
            { title: 'PromptQuorum: How It Works', url: '/pq-apps#how-it-works' },
            { title: 'Best Prompt Optimization Tools for Teams', url: '/prompt-engineering/best-prompt-optimization-tools-for-teams' },
            { title: 'Persona Prompting', url: '/prompt-engineering/persona-prompting' },
            { title: 'Constrained Prompting', url: '/prompt-engineering/constrained-prompting' },
            { title: '5 Building Blocks Every Prompt Needs', url: '/prompt-engineering/5-building-blocks-every-prompt-needs' },
            { title: 'Braintrust vs PromptHub vs Vellum vs Promptfoo', url: '/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo' },
          ],
        },
        sources: {
          title: 'Sources & Further Reading',
          items: [
            { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
            { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
            { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
            { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT" — arXiv:2302.11382', url: 'https://arxiv.org/abs/2302.11382' },
            { title: 'Notion Help: Data residency', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Airtable Support: Data residency', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
          ],
        },
      },
    },
    de: {
  theme: 'Grundlagen',
  designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-de.webp',
  title: 'Erstelle eine Prompt-Bibliothek, die Zeit spart',
  intro: 'Eine Prompt-Bibliothek ist eine teamweite Sammlung getesteter Anweisungen mit Metadaten, die Ihrem Team hilft, Prompts zu standardisieren, zu teilen und zu verbessern. Richtig aufgebaut, verkürzt sie die Vorbereitung, erleichtert das Onboarding und verhindert, dass bewährte Prompts in persönlichen Notizen verloren gehen. Dieses 6-Schritte-Framework zeigt, wie Sie eine Prompt-Bibliothek bauen, die Ihr Team tatsächlich nutzt.',
  seoTitle: 'Prompt-Bibliothek erstellen: Wiederverwendbare KI-Vorlagen',
  metaDescription: 'Prompt-Bibliothek mit 8-Feld-Metadaten und Governance aufbauen. Getestete Prompts projektübergreifend wiederverwenden. Mit Vorlage und Beispiel.',
  ogDescription: 'Ihr Team schreibt dieselben KI-Prompts jeden Tag neu. Eine gemeinsame Prompt-Bibliothek mit getesteten Vorlagen, klarer Zuständigkeit und Versionskontrolle löst genau dieses Problem.',
  twitterDescription: 'Prompt-Bibliothek → getestete Vorlagen → konsistente KI-Ergebnisse. In einer Woche aufbauen. Schritt-für-Schritt-Anleitung.',
  publishDate: '2026-03-24',
  dateModified: '2026-12-13',
  readTime: '12 Min. Lesezeit',
  educationalLevel: 'Beginner',
  audience: 'Teamleiter und Praktiker, die KI-Tools einführen',
  leadAnswerBlock: 'Eine Prompt-Bibliothek ist eine strukturierte, durchsuchbare Sammlung von Prompts mit Metadaten — nicht nur eine Liste. Sie spart Vorbereitungszeit und erleichtert das Onboarding. Dieses Framework zeigt die 6 Schritte, um eine Bibliothek zu starten, die Ihr Team tatsächlich nutzt.',
  quickFacts: [
    'Eine Prompt-Bibliothek erspart es, jeden Prompt neu zu erfinden.',
    'Jeder Prompt braucht mindestens: Titel, Body, Input-Variablen, erwartetes Output-Format, Tags, Besitzer, Version.',
    'Die beste Organisationsstruktur: nach Aufgabe/Funktion (nicht nach Modell); Modell-Details gehören in die Metadaten.',
    'Leichte Governance (Draft → Approved → Deprecated) verhindert Qualitätsverlust und hält die Bibliothek nutzbar.',
    'Versionierung ist kritisch: v1.0, v1.1 mit Änderungsnotizen; Rollback muss möglich sein.',
  ],
  toc: [
    { label: 'Was ist eine Prompt-Bibliothek?', anchor: 'what-is-library' },
    { label: 'Warum sollte Ihr Team eine bauen?', anchor: 'why-build-one' },
    { label: 'Was sollte man speichern?', anchor: 'what-to-store' },
    { label: 'Wie fängst du an?', anchor: 'how-to-start' },
    { label: 'Vorlagen nach Team', anchor: 'reusable-templates-by-team' },
    { label: 'Benennen und Taggen', anchor: 'name-tag-document' },
    { label: 'Reifegrade', anchor: 'maturity-levels' },
    { label: 'Versionierung und Qualitätskontrolle', anchor: 'versioning' },
    { label: 'Wo sollte man speichern?', anchor: 'where-to-store' },
    { label: 'Häufige Fehler', anchor: 'common-mistakes' },
    { label: 'Regionale und Compliance-Überlegungen', anchor: 'regional-considerations' },
    { label: 'Häufig gestellte Fragen', anchor: 'faq-section' },
    { label: 'Weiterführende Literatur', anchor: 'related-reading' },
  ],
  sections: {
    tldr: {
      isTldr: true,
      items: [
        'Eine Prompt-Bibliothek = strukturiertes Repository mit Metadaten, nicht nur eine Liste von Prompts',
        'Jeder Eintrag braucht: Titel, Prompt-Body, Input-Variablen, Output-Format, Tags, Besitzer, Version',
        'Bauen Sie bottom-up: sammeln Sie echte Prompts erst, normalisieren Sie sie dann in Templates',
        'Organisieren Sie nach Aufgabe/Funktion (nicht nach Modell); Modell-Details gehören in Metadaten',
        'Leichte Governance (Draft → Approved → Deprecated) verhindert Qualitätsverlust',
        'Versionieren Sie explizit (v1.0, v1.1) mit Change Notes; Rollback muss möglich sein',
        'Monatliche Reviews: Retire low-use Prompts, promote improved versions',
      ],
    },
    whatIsLibrary: {
      id: 'what-is-library',
      title: 'Was ist eine Prompt-Bibliothek?',
      content: [
        'Eine Prompt-Bibliothek ist eine strukturierte, durchsuchbare Sammlung von Prompts, die Ihr Team als eine centrale Quelle der Wahrheit verwaltet. Jeder Prompt ist ein Datensatz mit Metadaten (Titel, Besitzer, Version, Tags, getestete Modelle), nicht nur Text in einem Dokument.',
        'Die Bibliothek lebt irgendwo — in einem Git-Repo, einer Notion-Datenbank, Airtable, einer Google Sheet oder einer Prompt-Management-Plattform wie PromptHub. Das Wichtigste: Sie ist durchsuchbar, versioniert und mit Team-Zugriff geteilt. Siehe auch: [So optimierst du Prompts](/de/prompt-engineering/fundamentals-of-prompt-optimization).',
        'Das Ziel: Ihr Team spart Zeit (Prompts nicht neu erfinden), onboardet schneller (neue Mitarbeiter nutzen bewährte Prompts statt bei null anzufangen), und verhindert Qualitätsverlust (schlechte Prompts werden aussortiert, gute werden verbessert).',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Nicht nur eine Liste',
          text: 'Eine Prompt-Sammlung in einer Slack-Nachricht oder einem Google Doc ist ein Start — aber keine echte Bibliothek. Eine Bibliothek ist durchsuchbar, versioniert und hat Metadaten.',
        },
      ],
    },
    libraryAsset: {
      id: 'library-asset',
      title: 'Warum ist eine Prompt-Bibliothek ein digitales Asset?',
      content: 'Eine bewährte Prompt-Bibliothek ist wie ein Code-Repository — ein Wissens-Asset, das Wiederverwertung ermöglicht, Qualität verbessert und Onboarding beschleunigt. Wenn die beste Person Ihr Unternehmen verlässt, gehen ihre bewährten Prompts nicht mit ihnen weg.',
    },
    whyBuildOne: {
      id: 'why-build-one',
      title: 'Warum sollte Ihr Team eine Prompt-Bibliothek bauen?',
      items: [
        'Zeit sparen: Neue Prompts entstehen oft durch Ausprobieren. Eine Bibliothek liefert einen getesteten Startpunkt.',
        'Schneller onboarden: Neue Mitarbeiter nutzen bewährte Prompts am ersten Tag statt eigene zu erfinden.',
        'Qualitätskontrolle: Schwache Prompts lassen sich aussortieren, gute gezielt verbessern.',
        'Wissen behalten: Wenn jemand das Team verlässt, gehen seine bewährten Prompts nicht mit ihm weg.',
        'A/B-Testing ermöglichen: Versionen (v1.0 vs. v1.1) vergleichen und sehen, welche besser funktioniert.',
        'Modellvergleiche vereinfachen: Testen Sie denselben Prompt auf mehreren Modellen und halten Sie fest, welches am besten passt.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Ohne Bibliothek: Chaos am Scale',
          text: 'Ohne Bibliothek drohen: doppelte Arbeit (jeder erfindet die gleiche Prompt neu), Qualitätsverlust (schlechte Prompts kursieren), langes Onboarding (neue Mitarbeiter haben keinen Startpunkt).',
        },
      ],
    },
    sharedSystem: {
      id: 'shared-system',
      title: 'Eine Prompt-Bibliothek ist ein System, das das Team teilt',
      content: 'Das Wichtigste: Es ist nicht Top-Down erzwungen, sondern Bottom-Up gebaut. Ihr Team liefert die echten Prompts. Sie normalisieren und verwalten sie gemeinsam. Die Governance ist leicht — nur genug Struktur um Chaos zu vermeiden, nicht so viel, dass Beiträge unmöglich werden.',
    },
    whatToStore: {
      id: 'what-to-store',
      title: 'Was sollte man in einer Prompt-Bibliothek speichern?',
      content: 'Nicht jeden Prompt, den jemand je geschrieben hat — nur Prompts, die wiederverwendbar sind und Geschäftsergebnisse antreiben.',
      items: [
        'Task-spezifische Prompts: "Meeting Summaries", "Email Draft", "Code Review", "Customer Q&A"',
        'Getestete Prompts: Die Prompt muss in Produktion getestet sein und dokumentierte Ergebnisse haben',
        'Team-Prompts: Prompts die mehr als eine Person nutzt. Private Prompts sind nicht nötig (die bleiben lokal).',
        'Wiederverwendbare Prompts: Solche, die auf verschiedene Eingaben anwendbar sind (nicht eine Einweg-Prompt für ein einzelnes Dokument).',
      ],
    },
    schemaBreakdown: {
      id: 'schema-breakdown',
      title: 'Was gehört in jede Prompt-Bibliotheks-Eintrag?',
      items: [
        '**Titel**: kurz und beschreibend („Meeting Summary v1.1“, nicht „My Best Prompt“)',
        '**Ziel**: ein Satz, was der Prompt leisten soll und für wen',
        '**Prompt-Body**: der eigentliche Text mit Platzhaltern (<MEETING_TRANSCRIPT>, <TONE>)',
        '**Eingaben**: welche Werte sich ändern (<LANGUAGE>, <CUSTOMER_TYPE>, <FORMAT>)',
        '**Modellhinweis**: getestete Modelle und bekannte Einschränkungen',
        '**Ausgabeformat**: JSON, Markdown, Fließtext oder Liste',
        '**Tags**: Kategorien für die Suche („sales“, „support“, „legal“)',
        '**Besitzer und Version**: wer pflegt ihn, plus v1.0, v1.1 mit Change Note',
        'Zusätzlich ein **Status**: Draft, Approved, Deprecated',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Inputs als Platzhalter speichern',
          text: 'Speichern Sie immer `<VARIABLE>` nicht echte Daten im Prompt-Body. Real data gehört nur in Runtime Input, nicht im Template.',
        },
      ],
      promptExamples: [
        {
          bad: 'Meeting Summary Prompt\n\nMy meeting with Sarah Johnson on March 24 was about Q2 budget planning. Here\'s what happened: ....',
          good: 'Meeting Summary (v1.1 – Claude)\n\nInput: <MEETING_TRANSCRIPT>\nOutput: JSON with {summary: string, action_items: string[], duration_minutes: number}\n\nPrompt: Zusammenfasse die folgende Besprechung...',
          badLabel: '❌ Persönliche Daten im Body, keine Struktur, keine Variablen',
          goodLabel: '✅ Platzhalter, klares Format, versioniert, modellspezifisch',
        },
      ],
    },
    optionalFields: {
      id: 'optional-fields',
      title: 'Optionale Felder (später hinzufügen)',
      content: 'Fangen Sie mit den 8 Feldern aus Titel, Ziel, Prompt-Body, Eingaben, Modellhinweis, Ausgabeformat, Tags und Besitzer/Version an. Später können Sie hinzufügen:',
      items: [
        '**Kostennotizen**: selbst gemessene Kosten pro Aufruf, mit Modell und Datum',
        '**Performance-Metriken**: "Latency: <2 seconds", "Token count: ~500"',
        '**Lektionen gelernt**: "Tried few-shot — doesn\'t improve accuracy for this task"',
        '**Abhängigkeiten**: "Needs retrieval_context input (from RAG system)"',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'Wie fängst du an: Ein 6-Schritte-Framework',
      numberedItems: [
        {
          title: 'Sammeln Sie echte Prompts',
          whyItMatters: 'Fragen Sie jeden auf dem Team: "Was sind die Top 3 Prompts, die Sie regelmäßig nutzen?" Sammeln Sie 10–15 echte Prompts. Dies ist Ihre Gründungsbibliothek — nicht theoretisch, sondern real in Produktion.',
        },
        {
          title: 'Normalisieren Sie die Struktur',
          whyItMatters: 'Nutzen Sie die 8 Felder (Titel, Ziel, Body mit Platzhaltern, Eingaben, Modellhinweis, Ausgabeformat, Tags, Besitzer/Version) und ergänzen Sie den Status. Alle Prompts sollten die gleiche Struktur haben.',
        },
        {
          title: 'Organisieren Sie nach Aufgabe',
          whyItMatters: 'Struktur: "Sales" (Email Draft, Objection Handling, Proposal Review) statt "Claude Prompts" (durcheinander). Modell-Details gehören in Metadaten, nicht in Folder-Namen.',
        },
        {
          title: 'Einführen Sie leichte Governance',
          whyItMatters: 'Draft → Approved → Deprecated. Neue Prompts starten als Draft. Nach Test + Team-Feedback: Approved. Alte Prompts: Deprecated (nicht gelöscht). Diese einfache Struktur verhindert schlechte Prompts in Produktion.',
        },
        {
          title: 'Versionieren Sie explizit',
          whyItMatters: 'Jede Änderung erhält v1.0, v1.1, v2.0 mit einer Change Note: "v1.1: Verbesserte Halluzination-Reduktion durch 3 Beispiele statt 1". Dies macht Rollback einfach.',
        },
        {
          title: 'Starten Sie monatliche Reviews',
          whyItMatters: 'Jeden Monat: Welche Prompts sind beliebt? Welche wurden nie genutzt? Bessere Versionen promovieren. Deprecated markieren. Dies hält die Bibliothek lean und nützlich.',
        },
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'Bottom-up bauen (echte Prompts sammeln), normalisieren, leicht regieren, monatlich reviewen.',
        },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Nicht zu viel Engineering von Anfang an',
          text: 'Eine Google Sheet reicht für 1–20 Prompts. Erst wechseln Sie zu Notion, Airtable oder einer Prompt-Management-Plattform, wenn Sie 30+ Prompts haben oder wenn Sie API-Zugriff brauchen.',
        },
      ],
    },
    timelyRefinement: {
      id: 'timely-refinement',
      title: 'Kontinuierliche Verbesserung: Die Bibliothek wächst stärker, wenn Sie sie nutzen',
      content: [
        'Die erste Version Ihrer Bibliothek ist draft. Real value kommt von kontinuierlicher Nutzung und monatlichen Verbesserungen.',
        'Nach einer Woche: Welche Prompts nutzt das Team am häufigsten? Welche Probleme sind aufgetaucht? Diese Feedback-Loop-Daten teilen Sie in Ihre nächsten Versionen ein.',
      ],
    },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'Wie sehen wiederverwendbare Prompt-Vorlagen für verschiedene Teams aus?',
          content: ['**Eine wiederverwendbare Team-Vorlage hält die Regeln der Aufgabe fest und lässt wenige benannte Platzhalter für das, was sich jedes Mal ändert.** Die folgenden Gerüste sind Ausgangspunkte, keine getesteten Ergebnisse. Legen Sie sie dort ab, wo Ihr Team ohnehin tippt, damit Wiederverwenden weniger Aufwand ist als Neuschreiben.'],
          columns: ['Team oder Zweck', 'Bleibt fest', 'Platzhalter'],
          rows: [
            { 'Team oder Zweck': 'Content und Marketing', 'Bleibt fest': 'Markenton, Zielgruppenregeln, verbotene Aussagen, Ausgabeformat', 'Platzhalter': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { 'Team oder Zweck': 'Recht', 'Bleibt fest': 'Prüfliste, Hausstil, Regel „markieren, nicht entscheiden“', 'Platzhalter': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { 'Team oder Zweck': 'Markenbilder', 'Bleibt fest': 'Farbpalette mit Hex-Codes, Licht, Blickwinkel, Hintergrundregel', 'Platzhalter': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { 'Team oder Zweck': 'Text-zu-3D', 'Bleibt fest': 'Stil, Polygonbudget, Exportformat, Einschränkungen', 'Platzhalter': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { 'Team oder Zweck': 'HR, Finanzen, Support', 'Bleibt fest': 'Tonfall, Eskalationsregel, Daten, die nicht hineingehören', 'Platzhalter': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'Sensible Ergebnisse brauchen einen Menschen', text: 'Entwürfe aus Recht, HR und Finanzen muss eine qualifizierte Person prüfen, bevor sich jemand darauf verlässt. Die Vorlage vereinheitlicht die Anfrage, nicht die Richtigkeit der Antwort.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'Wie benennt, taggt und dokumentiert man Prompts für die teamübergreifende Nutzung?',
          content: ['**Ein Namensmuster, eine kurze feste Tag-Liste und dieselben wenigen Angaben in jedem Eintrag helfen auch Personen außerhalb des Teams, einen Prompt zu finden und ihm zu vertrauen.**'],
          items: [
            'Name: Aufgabe, Ergebnis und Version, zum Beispiel `meeting-notes-action-list-v1.2`. Namen wie „bester Prompt“ vermeiden.',
            'Tags: eine kleine Liste vereinbaren, etwa Aufgabe, Team, Sprache und Datensensibilität. Neue Tags bewusst ergänzen, nicht spontan.',
            'Dokumentation: Zweck in einer Zeile, Eingaben, Beispiel, getestete Modelle, Datum des letzten Tests, Besitzer, Change Note.',
            'Mehrsprachige Bibliotheken: je Sprache ein Eintrag unter gemeinsamer ID, Testergebnisse pro Sprache festhalten statt zusammenzuwerfen.',
            'KI-gestütztes Taggen: Ein Modell darf nur Tags aus Ihrer festen Liste vorschlagen, der Besitzer bestätigt sie.',
          ],
        },
    whereToStore: {
      id: 'where-to-store',
      title: 'Wo sollte man eine Prompt-Bibliothek speichern?',
      content: 'Die Wahl hängt von Teamgröße, Governance-Anforderungen und Integration ab. Es gibt 3 gängige Optionen:',
    },
    storageOptions: {
      id: 'storage-options',
      items: [
        '**Markdown in Git-Repo** — beste Wahl für Teams <5. Kostenlos, versioniert, Code-nah. Einschränkung: Volltextsuche, aber keine komfortablen Filter nach Feldern.',
        '**Notion oder Airtable** — passt zu Teams von 5–20. Durchsuchbar, grafische Oberfläche, einfache Zusammenarbeit. Prüfen Sie, welche Rechte und API-Grenzen Ihr Tarif hat.',
        '**Prompt-Management-Plattform (z. B. PromptHub)** — passt, wenn Sie gemeinsamen Zugriff, Versionierung und API-Zugriff brauchen.',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Fangen Sie klein an',
          text: 'Git-Repo reicht für die erste Woche. Erst wenn Ihr Team >5 ist oder wenn Sie häufig suchbar zugreifen müssen, wechseln Sie zu Notion, Airtable oder einer Prompt-Management-Plattform.',
        },
      ],
    },
    structureApproach: {
      id: 'structure-approach',
      title: 'Organisationsstruktur',
      content: 'Egal wo Sie speichern: die Struktur sollte nach **Aufgabe/Funktion** sein, nicht nach Modell.',
      items: [
        '✅ Richtig: Sales → Email Draft (v1.0 Claude, v1.0 GPT) → Customer Objection Handling (v1.1 Claude)',
        '❌ Falsch: Claude → Sales Prompts → Email Draft',
      ],
    },
    structureFlexibility: {
      id: 'structure-flexibility',
      title: 'Warum Aufgabe statt Modell?',
      content: 'Wenn Sie nach Modell organisieren, passiert folgendes: Irgendwann möchten Sie einen Prompt auf einem anderen Modell testen. Jetzt müssen Sie die Prompt-Datei kopieren, umbenennen, beide Versionen synchron halten. Das ist Fehler-anfällig und langweilig.',
      items: [
        'Wenn Sie nach Aufgabe organisieren: "Email Draft" hat Varianten (Claude v1.0, GPT v1.0) als klare Einträge. Leicht zu vergleichen, leicht zu aktualisieren.',
      ],
    },
    storageTableNote: {
      id: 'storage-table-note',
      title: 'Vergleich der 3 Speicheroptionen',
      callouts: [
        {
          type: 'info',
          label: 'Tabelle unten',
          text: 'Wählen Sie die Speicheroption basierend auf Teamgröße, Durchsuchbarkeit und ob Sie eine API brauchen.',
        },
      ],
    },
    storageTable: {
      id: 'storage-table',
      tableFormat: true,
      columns: ['Option', 'Best für', 'Versionskontrolle', 'Suche', 'Governance'],
      rows: [
        {
          'Option': 'Markdown in Git',
          'Best für': 'Teams <5, Engineering-nah',
          'Versionskontrolle': 'Nativ (Git)',
          'Suche': 'Volltextsuche',
          'Governance': 'Manuell (Pull Request Review)',
        },
        {
          'Option': 'Notion / Airtable',
          'Best für': 'Teams 5–20, Non-technical Zugang wichtig',
          'Versionskontrolle': 'Built-in (aber basic)',
          'Suche': 'Nativ (Tags/Suche)',
          'Governance': 'Rechte; Audit-Logs je nach Tarif',
        },
        {
          'Option': 'Plattform (z. B. PromptHub)',
          'Best für': 'Teams mit Bedarf an Zugriff und Versionen',
          'Versionskontrolle': 'Meist eingebaut',
          'Suche': 'Meist Tags und Metadaten',
          'Governance': 'Je nach Produkt und Tarif',
        },
      ],
    },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'Reifegrade einer Prompt-Bibliothek',
          content: ['Prompt-Bibliotheken entwickeln sich meist in Stufen. Ein sinnvolles erstes Ziel ist Stufe 2; die Stufen 3 und 4 lohnen sich erst, wenn Prompt-Menge und Teamgröße den Aufwand rechtfertigen. Die Zahlen sind Richtwerte.'],
          columns: ['Stufe', 'Einträge', 'Governance', 'Werkzeug', 'Teamgröße'],
          rows: [
            { 'Stufe': 'Stufe 0: Ad hoc', 'Einträge': '0', 'Governance': 'Keine — Prompts in privaten Chats', 'Werkzeug': 'Chatverlauf', 'Teamgröße': '1 Person' },
            { 'Stufe': 'Stufe 1: Sammlung', 'Einträge': '5–10', 'Governance': 'Geteiltes Dokument, keine Prüfung', 'Werkzeug': 'Google Doc / Notion-Seite', 'Teamgröße': '2–5 Personen' },
            { 'Stufe': 'Stufe 2: Strukturiert', 'Einträge': '10–30', 'Governance': 'Status Draft/Approved, Besitzer benannt', 'Werkzeug': 'Notion/Airtable mit Feldern', 'Teamgröße': '5–15 Personen' },
            { 'Stufe': 'Stufe 3: Gesteuert', 'Einträge': '30–100', 'Governance': 'Versionierung, monatliche Reviews, Testfälle', 'Werkzeug': 'Git-Repo oder eigenes Tool', 'Teamgröße': '15–50 Personen' },
            { 'Stufe': 'Stufe 4: Produkt', 'Einträge': '100+', 'Governance': 'Freigabeprozesse, Analysen, Rollback', 'Werkzeug': 'Eigene Plattform (z. B. PromptHub)', 'Teamgröße': '50+ Personen' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'Wo passt PromptQuorum zu einer Prompt-Bibliothek?',
          content: ['PromptQuorum ist ein browserbasiertes Tool, das einen Prompt an mehrere KI-Modelle sendet, damit Sie die Antworten vergleichen können; Ihre API-Schlüssel bleiben im Browser. Testen Sie damit einen Bibliotheks-Prompt, bevor Sie ihn als Approved markieren, und notieren Sie im Eintrag, welches Modell ihn am besten gelöst hat. Die Bibliothek selbst mit Besitzern, Rollen und Freigaben führen Sie in Repo, Tabelle oder Prompt-Management-Plattform.'],
        },
    versioning: {
      id: 'versioning',
      title: 'Wie man Prompts versioniert und Qualität aufrechterhält',
      content: 'Versionierung ist das Rückgrat einer funktionierenden Bibliothek. Ohne explizite Versionen passiert folgendes: Jemand ändert einen Prompt, bricht unbeabsichtigt ein Production System, und niemand weiß warum.',
      items: [
        '**v1.0**: Erste stabile Version. Production ready. Hat getestete Ergebnisse.',
        '**v1.1**: Minor-Verbesserung. Gleiche Logik, bessere Ergebnisse (z.B. "v1.1: +2 Examples zur Halluzination-Reduktion"). Siehe auch: [Prompts über mehrere Modelle testen](/de/prompt-engineering/how-to-test-prompts-across-models).',
        '**v2.0**: Major-Überarbitung. Änderung der Logik, Input-Variablen, oder Output-Format. Große Versionen sind selten.',
        '**Change Notes**: Immer dokumentieren WAS sich geändert hat ("Bessere Customer Tone durch Style Guide hinzufügt") — nicht nur "updated".',
        '**Rollback-Möglich**: Keep alte Versionen zugänglich. Wenn v1.1 besser nicht läuft, rollback zu v1.0.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Keine "Latest" ohne Versionsnummer',
          text: 'Wenn Ihr System immer "Latest" nutzt und jemand ändert einen Prompt, können Production-Systeme ausfallen. Nutzen Sie immer explizite Versionen (v1.0, v1.1, v2.0).',
        },
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'Häufige Fehler und wie man sie vermeidet',
      mistakes: [
        {
          mistake: 'Echte Daten im Prompt-Body speichern',
          problem: 'Beispiel: "Mein Kunde Sarah Johnson...". Wenn dieser Prompt geteilt wird oder in Git geht, sind echte persönliche Daten leicht auffindbar.',
          fix: 'Immer Platzhalter nutzen: <CUSTOMER_NAME>. Real data gehört nur in Runtime Input.',
        },
        {
          mistake: 'Keine Input-Variablen definieren',
          problem: 'Jemand nutzt einen Prompt lokal mit "Mein Meeting war heute um 10 Uhr..." — aber hat nicht dokumentiert WELCHE Variablen sich ändern können. Später nutzen andere den Prompt mit harten Codedaten.',
          fix: 'Dokumentieren Sie jede Variable: <MEETING_TIME>, <PARTICIPANT_COUNT>, <FOCUS>. Zeigen Sie, wie man sie ersetzt.',
        },
        {
          mistake: 'Überwertung von Governance von Anfang an',
          problem: 'Teams starten mit komplexem Approval Workflow (3 Reviewer, Change Control Boards). Nach 2 Wochen: Niemand trägt Prompts bei.',
          fix: 'Start mit Draft → Approved → Deprecated. Nur das. Komplexere Workflows später, wenn Teams >15.',
        },
        {
          mistake: 'Veraltete Prompts nicht Deprecated markieren',
          problem: 'Alte Versionen sammeln sich an. Teams sind verwirrt: "Nutze ich v1.0 oder v1.1?" Production-Systeme enden mit schlechten alten Versionen.',
          fix: 'Monatliche Reviews: Prompts, die nie nutzt werden, Deprecated markieren (nicht löschen — Referenzen in Code könnten brechen). Mit Grund ("übertroffen durch v1.2").',
        },
        {
          mistake: 'Nie reviewen, nie verbessern',
          problem: 'Bibliothek stagniert. Schlechte Prompts werden nicht gefixed. Bessere Versionen werden nie promoviert. Team verliert Vertrauen.',
          fix: 'Monatliche 1-Stunden-Reviews: Top-Use Prompts analysieren, Feedback umschreiben, Besseres zu Approved promovieren. Kontinuierliche Verbesserung zeigt, dass die Bibliothek lebendig ist.',
        },
      ],
    },
    regionalConsiderations: {
      id: 'regional-considerations',
      title: 'Regionale und Compliance-Überlegungen',
      content: [
            'Dies sind allgemeine Hinweise und keine Rechtsberatung; klären Sie Ihre Pflichten mit Datenschutz- oder Rechtsberatung.',
        '**Datenspeicherung und Compliance-Anforderungen beeinflussen, wo und wie Sie Prompts speichern, besonders wenn Prompt-Bodies sensitive Kundendaten als Platzhalter enthalten.**',
        'Die wichtigsten Punkte nach Region:',
      ],
      items: [
        '**EU / DSGVO**: Enthalten oder referenzieren Vorlagen personenbezogene Daten, muss das Speichertool die DSGVO erfüllen. EU-Datenresidenz gibt es bei Notion im Enterprise-Tarif und bei Airtable in Enterprise Scale; einzelne Daten können dennoch außerhalb liegen. Für Auftragsverarbeiter ist ein Vertrag nach Art. 28 DSGVO nötig. Für die technische Absicherung bietet der BSI IT-Grundschutz einen Rahmen.',
        '**Anbieterprüfung (US SOC 2)**: Verlangen Kunden Nachweise, fordern Sie beim Anbieter den aktuellen SOC-2-Type-II-Bericht an. Er ist ein Prüfbericht, kein Zertifikat, und sein Umfang hängt von Anbieter und Tarif ab.',
        '**Regulierte Branchen (Gesundheit, Finanzen, Recht)**: Prompts mit Patienten-IDs oder Aktenzeichen gehören in eine Infrastruktur, die Ihre Compliance freigegeben hat, etwa Git-basiert oder selbst gehostet.',
        '**Tipp**: Trennen Sie sensitive Prompts (solche, die PII als Inputs akzeptieren) von allgemein nutzbaren Prompts. Wenden Sie strengere Zugriffskontrolle und kürzere Aufbewahrung auf die sensitive Gruppe an.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Speichern Sie NIE echte PII im Prompt-Body',
          text: 'Prompt-Templates sollten Platzhalter nutzen wie <CUSTOMER_NAME> — nie echte Namen, Emails oder Datensatz-IDs. Real data gehört nur in den Runtime Input, nicht in das gespeicherte Template.',
        },
      ],
    },
    faqSection: {
      id: 'faq-section',
      title: 'Häufig gestellte Fragen',
      faqs: [
            { q: 'Was ist eine Prompt-Bibliothek?', a: 'Eine Prompt-Bibliothek ist eine strukturierte, durchsuchbare Sammlung von Prompts, die Ihr Team als eine zentrale Quelle der Wahrheit verwaltet. Sie kann in einem Git-Repo, einer Notion-Datenbank, Airtable, einer Google Sheet oder einem dedizierten Tool leben. Das Ziel: Wiederverwendung ermöglichen, Qualität verbessern, schneller onboarden.' },
            { q: 'Wann sollte unser Team eine Prompt-Bibliothek statt persönlicher Notizen verwenden?', a: 'Sobald mehr als eine Person die gleichen Prompts nutzt. Persönliche Notizen funktionieren für Einzelne — aber wenn Ihr Team skaliert, verlieren Sie bewährte Prompts und verschwenden Zeit mit Doppelarbeit.' },
            { q: 'Wie lange dauert es, eine brauchbare Prompt-Bibliothek von Grund auf zu erstellen?', a: 'Fangen Sie klein an: 1–2 Wochen, um 5–10 echte Prompts aus dem Alltag zu sammeln, sie in eine Vorlage zu bringen und in ein gemeinsames System zu laden. Danach wächst die Bibliothek über Monate.' },
            { q: 'Wie bringe ich mein Team dazu, tatsächlich zu einer gemeinsamen Prompt-Bibliothek beizutragen?', a: 'Machen Sie den Beitrag so einfach wie möglich: ein Formular oder Git-Template, klare Metadaten-Anforderungen, und monatliche Reviews. Das Wichtigste: Zeigen Sie Mehrwert — Teams tragen bei, wenn sie sehen, dass ihre Prompts genutzt und verbessert werden.' },
            { q: 'Ist eine Prompt-Bibliothek dasselbe wie ein System-Prompt?', a: 'Nein. Ein System-Prompt sind Regeln, die Sie einmal definieren und auf alle Eingaben anwenden. Eine Prompt-Bibliothek ist eine Sammlung von verschiedenen Prompts für verschiedene Aufgaben — jeder mit eigenen Metadaten und Versionen.' },
            { q: 'Wie oft sollte Ihr Team eine Prompt-Bibliothek überprüfen und bereinigen?', a: 'Mindestens monatlich. Markieren Sie selten genutzte Prompts als Deprecated, befördern Sie verbesserte Versionen zu Approved und prüfen Sie Prompts, die ständig ad hoc geändert werden.' },
            { q: 'Wie handhabe ich Prompts, die auf einem Modell funktionieren, aber nicht auf einem anderen?', a: 'Taggen Sie jeden Prompt mit den getesteten Modellen. Funktioniert er auf einem neuen Modell nicht, legen Sie eine Variante an, zum Beispiel „Meeting Summary – Modell A“ und „Meeting Summary – Modell B“, und vergleichen Sie die Ausgaben, bevor Sie sie auf Approved setzen.' },
            { q: 'Was ist der Unterschied zwischen einer Prompt-Bibliothek und einer Prompt-Management-Plattform?', a: 'Eine Prompt-Bibliothek ist eine Sammlung strukturierter Prompt-Einträge, die Ihr Team verwaltet — sie kann in einem Git-Repo, einer Tabelle oder einem dedizierten Tool leben. Eine Prompt-Management-Plattform fügt Ausführung, Analysen, Versionskontrolle und Zusammenarbeits-Features auf top der Bibliothek hinzu. Starten Sie mit einer einfachen Bibliothek und upgraden Sie zu einer Plattform, wenn Volumen oder Governance es rechtfertigen.' },
            { q: 'Muss ich bei der Verwendung von PromptQuorum die DSGVO beachten?', a: 'Wenn Prompts oder Beispielausgaben personenbezogene Daten enthalten, gilt die DSGVO auch für das Speichertool. Speichern Sie keine echten Daten im Prompt, nutzen Sie Platzhalter wie <CUSTOMER_NAME> und klären Sie den Auftragsverarbeitungsvertrag (Art. 28) und die Einstellungen mit Ihrem Datenschutz.' },
            { q: 'Ist PromptQuorum für den deutschen Mittelstand geeignet?', a: 'PromptQuorum ist ein Werkzeug, um Prompts an mehreren Modellen zu vergleichen, keine Teambibliothek mit Freigaben. Ein mittelständisches Unternehmen kann die Bibliothek in Git oder einer Tabelle führen und sensible Prompts mit einem lokalen Modell ausführen. Compliance-Anforderungen prüfen Sie für Ihren Fall selbst.' },
            { q: 'Mit welchem Tool kann ein ganzes Team einen gut funktionierenden Prompt wiederverwenden?', a: 'Jeder gemeinsame, durchsuchbare Speicher mit Änderungsverlauf eignet sich: ein Git-Repo, eine Notion- oder Airtable-Tabelle oder eine Prompt-Management-Plattform wie PromptHub. Wählen Sie dort, wo Ihr Team ohnehin arbeitet, und geben Sie jedem Prompt Besitzer und Version.' },
          ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Weiterführende Literatur',
      items: [
        { title: 'Prompt Engineering Fundamentals', url: '/de/prompt-engineering/fundamentals-of-prompt-optimization' },
        { title: 'Few-Shot Prompting: Mit Beispielen besser prompten', url: '/de/prompt-engineering/zero-shot-vs-few-shot' },
        { title: 'Chain-of-Thought Prompting: Step-by-Step Reasoning', url: '/de/prompt-engineering/chain-of-thought-prompting' },
        { title: 'PromptQuorum: Funktionen', url: '/de/pq-apps#features' },
        { title: 'System-Prompt vs. User-Prompt: Was ist der Unterschied?', url: '/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
        { title: 'Prompt Testing und Optimization', url: '/de/prompt-engineering/best-prompt-testing-evaluation-tools' },
      ],
    },
    sources: {
      id: 'sources',
      title: 'Quellen & Weiterführende Literatur',
      items: [
        { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
        { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
        { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Notion Hilfe: Datenresidenz', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Airtable Support: Datenresidenz', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
      ],
    },
  },
  freshness_tier: 'monthly',
  next_refresh_due: '2027-04-01',
},
    es: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-es.webp',
      title: 'Cómo construir una biblioteca de prompts: plantilla de 8 campos, gobernanza y guía de adopción para equipos',
      intro: 'Una biblioteca de prompts es una colección de instrucciones probadas para todo el equipo. Bien construida, cada entrada funciona como una pequeña herramienta: tómala, adapta las entradas y obtén resultados consistentes.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '10 min de lectura',
      seoTitle: 'Biblioteca de prompts: plantillas de IA reutilizables',
      metaDescription: 'Crea una biblioteca de prompts compartida con metadatos, gobernanza Borrador→Aprobado y poda mensual. Incluye plantilla, ejemplo y guía de adopción.',
      ogDescription: 'Deja de perder buenos prompts en chats privados. Construye una biblioteca de prompts de equipo con plantillas estructuradas, control de versiones y gobernanza ligera — para que cualquiera pueda reutilizar lo que funciona.',
      twitterDescription: 'Biblioteca de prompts = caja de recetas para IA. Plantilla de 8 campos, guía de construcción paso a paso, comparación de almacenamiento y gobernanza que no mata la adopción.',
      educationalLevel: 'Beginner',
      audience: 'Líderes de equipo y profesionales que adoptan herramientas de IA',
      leadAnswerBlock: '**Una biblioteca de prompts es una colección compartida de prompts probados con metadatos estructurados — título, entradas, formato de salida esperado, propietario y versión — para que tu equipo pueda reutilizar instrucciones que funcionan en lugar de empezar desde cero cada vez.**',
      quickFacts: [
        '8 campos de metadatos recomendados por entrada de prompt (título, objetivo, cuerpo, entradas, guía de modelo, formato de salida, etiquetas, propietario/versión)',
        'Empieza con 5–10 prompts reales del trabajo diario — 1 a 2 semanas de recolección',
        'Revisión mensual para detectar prompts sin uso o desviados y marcarlos como Obsoletos',
        '10 prompts aprobados son un primer hito práctico para una biblioteca compartida',
        'Borrador → Aprobado → Obsoleto: ciclo de vida de 3 estados mantiene la calidad alta',
      ],
      toc: [
        { label: '¿Qué es una biblioteca de prompts?', anchor: '#what-is-a-prompt-library' },
        { label: '¿Por qué construir una biblioteca de prompts?', anchor: '#why-build-a-prompt-library' },
        { label: 'Qué almacenar para cada prompt', anchor: '#what-to-store' },
        { label: 'Cómo construir paso a paso', anchor: '#how-to-build' },
        { label: 'Plantillas por equipo', anchor: '#reusable-templates-by-team' },
        { label: 'Nombrar y etiquetar', anchor: '#name-tag-document' },
        { label: 'Dónde almacenarla', anchor: '#where-to-store' },
        { label: '¿Cómo se comparan las opciones de almacenamiento?', anchor: '#storage-options-comparison' },
        { label: 'Niveles de madurez', anchor: '#maturity-levels' },
        { label: 'Versiones y calidad', anchor: '#versioning' },
        { label: 'Errores comunes', anchor: '#common-mistakes' },
        { label: 'Consideraciones regionales', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            'Una biblioteca de prompts es un repositorio estructurado con metadatos, no solo una lista de prompts interesantes que encuentras en línea.',
            'Cada entrada necesita un título, cuerpo del prompt, entradas, formato de salida, etiquetas, propietario y versión — para que cualquiera en tu equipo pueda usarla de forma fiable.',
            'Construye de abajo hacia arriba: primero recolecta prompts reales del trabajo diario, luego normalízalos en una plantilla común.',
            'Organiza por tarea o función (ej. resumir, revisión de código, planificar), no por modelo; los detalles del modelo van en los metadatos.',
            'La gobernanza ligera mantiene la calidad alta: marca los prompts como Borrador → Aprobado → Obsoleto; nunca elimines prompts que funcionan sin marcarlos como Obsoletos primero.',
            'Versiona explícitamente (v1.0, v1.1) con notas de cambio de una línea; mantén las versiones anteriores accesibles para reversión.',
            'Cadencia de revisión mensual: retira los prompts de bajo uso y promueve los mejorados a medida que evolucionan los modelos predeterminados.',
          ],
        },
        whatIsLibrary: {
          id: 'what-is-a-prompt-library',
          title: '¿Qué es una biblioteca de prompts (y qué no es)?',
          content: [
            '**Una biblioteca de prompts es un repositorio estructurado de prompts, cada uno con un propósito definido, entradas y salida esperada; no es solo una larga lista de prompts interesantes copiados de internet.**',
            'Cada entrada debe leerse más como una pequeña herramienta que como un fragmento de texto. Piénsalo como una tarjeta de receta: una persona prueba la plantilla del prompt con 3–5 entradas reales, documenta lo que funciona y la publica para el equipo. Un registro de prompt útil típicamente incluye:. Consulta también: [Cómo optimizar prompts](/es/prompt-engineering/fundamentals-of-prompt-optimization).',
          ],
          items: [
            'Un título claro ("Resumir entrevistas con partes interesadas en riesgos y acciones").',
            'Un caso de uso de una línea (qué problema resuelve).',
            'El cuerpo completo del prompt, incluyendo marcadores de posición para las entradas.',
            'Entradas requeridas (ej. transcripción, historia de usuario, diff de Git).',
            'Modelo recomendado / parámetros si es relevante.',
            'Formato de salida esperado (email, JSON, viñetas, tabla).',
            'Etiquetas (ej. #investigación, #marketing, #soporte, #revisión-de-código).',
            'Propietario y una versión simple ("v1.2 – actualizado para nuevo modelo").',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Una biblioteca de prompts almacena instrucciones probadas como activos estructurados y reutilizables con suficientes metadatos para que cualquier miembro del equipo pueda reproducir resultados sin el autor original.' },
          ],
        },
        libraryAsset: {
          content: [
            'Esto convierte cada prompt en un activo reutilizable que alguien más puede tomar y usar con una explicación mínima.',
          ],
        },
        whyBuildOne: {
          id: 'why-build-a-prompt-library',
          title: '¿Por qué debería tu equipo construir una biblioteca de prompts?',
          content: [
            '**Una biblioteca de prompts ahorra tiempo, reduce la variabilidad entre personas y te da un lugar seguro para refinar prompts en lugar de perderlos en registros de chat privados.**',
            'Cuando un colega descubre el enfoque correcto de chain-of-thought para una tarea, ese conocimiento desaparece sin una biblioteca. Con una, se acumula. Beneficios típicos:. Consulta también: [Chain-of-Thought Prompting](/es/prompt-engineering/chain-of-thought-prompting).',
          ],
          items: [
            'Velocidad: Las personas empiezan desde una plantilla probada, no desde una caja en blanco.',
            'Consistencia: Tareas similares (resúmenes, briefings, revisiones de código) siguen patrones, tono y estructura consistentes.',
            'Calidad: Los prompts mejoran con el tiempo a medida que registras lo que funciona y retiras lo que no.',
            'Incorporación: Los nuevos colegas pueden explorar ejemplos y ser productivos rápidamente en lugar de adivinar cómo "hablar con la IA".',
            'Gobernanza: Las áreas sensibles (legal, RRHH, finanzas, cumplimiento) usan prompts revisados en lugar de instrucciones ad-hoc.',
          ],
        },
        sharedSystem: {
          content: [
            'En lugar de que cada persona mantenga un almacén privado de prompts en notas, acabas con un sistema compartido que representa cómo tu organización realmente quiere usar la IA.',
          ],
        },
        whatToStore: {
          id: 'what-to-store',
          title: '¿Qué deberías almacenar para cada prompt?',
          content: [
            '**Cada prompt debe capturar suficiente contexto para que otra persona pueda reproducir tus resultados de forma fiable, incluso meses después.**',
            'Un esquema práctico:',
          ],
        },
        schemaBreakdown: {
          items: [
            'Título: Corto, orientado a la tarea (ej. "Notas de reunión – lista de acciones", "Clasificador de triaje de informes de errores").',
            'Objetivo / descripción: Una o dos oraciones que explican qué hace.',
            'Cuerpo del prompt: El texto completo de la instrucción, con marcadores de posición como <PEGAR_NOTAS_AQUÍ> y cualquier guía de estilo de sistema.',
            'Entradas: Lo que el usuario debe proporcionar (ej. "Transcripción de Zoom", "Lista de tickets de Jira").',
            'Guía de modelo: Modelos y configuraciones recomendados si es importante.',
            'Formato de salida: Por ejemplo, "Lista de viñetas en Markdown", "Tabla de 2 columnas" o "Array JSON válido".',
            'Etiquetas / categoría: Por ejemplo, #resumen, #planificación, #análisis, más etiquetas funcionales.',
            'Propietario / versión / última actualización: Quién lo mantiene, cadena de versión y fecha del último cambio.',
          ],
          promptExamples: [
            {
              badLabel: 'Prompt sin estructura (no listo para biblioteca)',
              bad: 'Resume esta reunión',
              goodLabel: 'Prompt estructurado con marcadores de posición (listo para biblioteca)',
              good: `Eres un gestor de proyecto senior. Resume la siguiente transcripción de reunión en:\n1. Decisiones clave (3–5 viñetas)\n2. Elementos de acción — cada uno con nombre del propietario y fecha límite\n3. Preguntas abiertas que necesitan seguimiento\n\nFormato de salida: Markdown. Mantén cada sección por debajo de 100 palabras.\n\nTranscripción:\n<PEGAR_TRANSCRIPCIÓN_AQUÍ>`,
            },
          ],
        },
        optionalFields: {
          content: [
            'Opcional pero valioso:',
          ],
          items: [
            'Ejemplo de entrada y salida: Una entrada realista y una buena salida para que los usuarios puedan juzgar la adecuación de un vistazo.',
          ],
        },
        howToStart: {
          id: 'how-to-build',
          title: '¿Cómo construyes una biblioteca de prompts paso a paso?',
          content: [
            '**La forma más rápida de construir una biblioteca de prompts usable es recolectar prompts reales del trabajo diario, normalizarlos en una plantilla común y luego añadir gobernanza ligera.**',
            'Un enfoque práctico:',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Piénsalo como una caja de recetas: una persona prueba una receta, la escribe con ingredientes y pasos exactos, y ahora todo el equipo puede cocinar el mismo plato — incluso si el cocinero original está de vacaciones.' },
          ],
          numberedItems: [
            'Empieza con casos de uso reales y de alto valor: Elige 3–5 tareas repetitivas donde la IA ya ayuda (resúmenes de reuniones, respuestas de soporte, comentarios de revisión de código, borradores de campaña).',
            'Captura los prompts que ya funcionan: Durante una a dos semanas, cada vez que obtengas un gran resultado, guárdalo en una sección de "bandeja de entrada". Céntrate solo en prompts usados más de una vez con salida consistentemente buena.',
            'Normaliza en una plantilla estándar: Reescribe cada buen prompt con título claro, objetivo, cuerpo del prompt, marcadores de posición, etiquetas, propietario y versión. Consulta también: [Controla la salida](/es/prompt-engineering/control-the-output).',
            'Organiza por tarea, no por modelo: Agrupa los prompts por lo que te ayudan a hacer (resumir, planificar, analizar, generar, revisar código). Los detalles del modelo pertenecen a los metadatos.',
            'Añade propiedad y revisión mínima: Asigna una persona responsable de cada categoría. Revisan prompts nuevos o modificados rápidamente para claridad y adecuación antes de marcarlos como "Aprobado".',
            'Revisa y poda regularmente: En una cadencia mensual, observa los patrones de uso, los prompts raramente usados, y los lugares donde la gente sigue editando el mismo prompt ad-hoc.',
          ],
        },
        timelyRefinement: {
          content: [
            'Con el tiempo, esto convierte las instrucciones dispersas en un kit de herramientas curado que refleja cómo tu equipo realmente trabaja.',
          ],
        },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: '¿Cómo son las plantillas de prompts reutilizables para distintos equipos?',
          content: ['**Una plantilla de equipo reutilizable mantiene fijas las reglas del trabajo y deja unos pocos huecos con nombre para lo que cambia cada vez.** Los esquemas siguientes son puntos de partida, no resultados probados. Ponlos donde la gente ya escribe, para que reutilizar cueste menos que reescribir.'],
          columns: ['Equipo o uso', 'Parte fija', 'Campos a rellenar'],
          rows: [
            { 'Equipo o uso': 'Contenidos y marketing', 'Parte fija': 'Voz de marca, reglas de audiencia, afirmaciones prohibidas, formato', 'Campos a rellenar': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { 'Equipo o uso': 'Legal', 'Parte fija': 'Lista de revisión, estilo interno, regla «señala, no decidas»', 'Campos a rellenar': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { 'Equipo o uso': 'Imágenes de marca', 'Parte fija': 'Paleta con códigos hex, iluminación, ángulo de cámara, fondo', 'Campos a rellenar': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { 'Equipo o uso': 'Texto a 3D', 'Parte fija': 'Estilo, presupuesto de polígonos, formato de exportación, límites', 'Campos a rellenar': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { 'Equipo o uso': 'RR. HH., finanzas, soporte', 'Parte fija': 'Tono, regla de escalado, datos que no se deben pegar', 'Campos a rellenar': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'Lo sensible necesita a una persona', text: 'Los borradores legales, de RR. HH. y de finanzas deben revisarlos una persona cualificada antes de confiar en ellos. La plantilla estandariza la petición, no la exactitud de la respuesta.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: '¿Cómo nombrar, etiquetar y documentar prompts para reutilizarlos entre equipos?',
          content: ['**Usa un único patrón de nombres, una lista corta y fija de etiquetas y las mismas pocas notas en cada entrada, para que personas de otros equipos encuentren un prompt y confíen en él.**'],
          items: [
            'Nombre: tarea, resultado y versión, por ejemplo `meeting-notes-action-list-v1.2`. Evita nombres como «mejor prompt».',
            'Etiquetas: acordad una lista pequeña, como tarea, equipo, idioma y sensibilidad de los datos. Añadid etiquetas nuevas con criterio.',
            'Documentación: propósito en una línea, entradas, ejemplo, modelos probados, fecha de la última prueba, propietario y nota de cambio.',
            'Bibliotecas en varios idiomas: un registro por idioma bajo un ID común, y resultados de prueba anotados por idioma, sin mezclarlos.',
            'Etiquetado con IA: deja que un modelo proponga etiquetas solo de tu lista fija y que el propietario las confirme.',
          ],
        },
        whereToStore: {
          id: 'where-to-store',
          title: '¿Dónde deberías almacenar una biblioteca de prompts?',
          content: [
            '**Puedes implementar una biblioteca de prompts en cualquier cosa, desde un repositorio Git hasta una lista compartida; lo importante son los campos con capacidad de búsqueda, la edición fácil y algún historial de cambios.**',
          ],
        },
        storageOptions: {
          content: ['Opciones comunes y efectivas:'],
          items: [
            'Archivos Markdown en un repositorio: Un archivo por categoría, metadatos en bloques frontmatter. Beneficios: control de versiones, revisión de código, diffs, ramas.',
            'Tablas o listas (Notion, Airtable, Sheets): Columnas para título, prompt, categoría, etiquetas, modelo, propietario, estado. Fácil de filtrar y buscar para usuarios no técnicos.',
            'Herramientas dedicadas de gestión de prompts: A menudo añaden ejecución con un clic, análisis por prompt y control de acceso. Útiles para muchos usuarios no técnicos y gobernanza estricta.',
          ],
        },
        structureApproach: {
          content: [
            'Para la estructura, un híbrido simple funciona bien:',
          ],
          items: [
            'Categorías por función: Marketing, Ventas, Soporte, Producto, Ingeniería, Operaciones.',
            'Subcategorías o etiquetas por tarea: resumir, planificar, reescribir, analizar, clasificar, generar-código, revisar-código.',
            'Estado: Borrador, Aprobado, Obsoleto.',
          ],
        },
        structureFlexibility: {
          content: [
            'Las categorías dan estructura; las etiquetas la mantienen flexible a medida que evoluciona tu uso.',
          ],
        },
        storageTable: {
          id: 'storage-options-comparison',
          title: '¿Cómo se comparan las opciones de almacenamiento?',
          columns: ['Herramienta/Formato', 'Mejor para', 'Control de versiones', 'Búsqueda', 'Gobernanza'],
          rows: [
            { 'Herramienta/Formato': 'Archivos Markdown en Git', 'Mejor para': 'Equipos de ingeniería, flujos de trabajo de revisión de código', 'Control de versiones': '✓ Nativo', 'Búsqueda': '✓ Herramientas CLI', 'Gobernanza': '✓ Revisiones de PR' },
            { 'Herramienta/Formato': 'Notion / Airtable / Sheets', 'Mejor para': 'Equipos mixtos, usuarios no técnicos', 'Control de versiones': '✓ Historial limitado', 'Búsqueda': '✓ Filtros de texto completo', 'Gobernanza': '✓ Permisos y roles' },
            { 'Herramienta/Formato': 'Plataformas de gestión de prompts (ej. PromptHub)', 'Mejor para': 'Equipos que necesitan acceso compartido y versiones', 'Control de versiones': '✓ Normalmente incluido', 'Búsqueda': '✓ Normalmente etiquetas y metadatos', 'Gobernanza': '✓ Varía según producto y plan' },
          ],
          tableFormat: true,
        },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'Niveles de madurez de la biblioteca de prompts',
          content: [
            'A medida que tu organización crece, tu biblioteca de prompts madura a través de etapas predecibles. Un primer objetivo razonable es el Nivel 2.',
          ],
          columns: ['Nivel de madurez', 'Entradas', 'Gobernanza', 'Herramientas', 'Tamaño del equipo'],
          rows: [
            { 'Nivel de madurez': 'Nivel 0: Ad hoc', 'Entradas': '0', 'Gobernanza': 'Ninguna — prompts en chats privados', 'Herramientas': 'Historial de chat', 'Tamaño del equipo': '1 persona' },
            { 'Nivel de madurez': 'Nivel 1: Colección', 'Entradas': '5–10', 'Gobernanza': 'Documento compartido, sin revisión', 'Herramientas': 'Google Doc / página de Notion', 'Tamaño del equipo': '2–5 personas' },
            { 'Nivel de madurez': 'Nivel 2: Estructurado', 'Entradas': '10–30', 'Gobernanza': 'Estado Borrador/Aprobado, propietario asignado', 'Herramientas': 'Notion/Airtable con campos', 'Tamaño del equipo': '5–15 personas' },
            { 'Nivel de madurez': 'Nivel 3: Gestionado', 'Entradas': '30–100', 'Gobernanza': 'Control de versiones, revisiones mensuales, casos de prueba', 'Herramientas': 'Repositorio Git o herramienta dedicada', 'Tamaño del equipo': '15–50 personas' },
            { 'Nivel de madurez': 'Nivel 4: Producto', 'Entradas': '100+', 'Gobernanza': 'Flujos de aprobación, análisis, reversión', 'Herramientas': 'Plataforma dedicada (PromptHub)', 'Tamaño del equipo': '50+ personas' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: '¿Dónde encaja PromptQuorum en una biblioteca de prompts?',
          content: [
            'PromptQuorum es una herramienta en el navegador que envía un mismo prompt a varios modelos de IA para comparar las respuestas; tus claves API permanecen en el navegador. Úsalo para probar un prompt de la biblioteca antes de marcarlo como Aprobado y anota en la entrada qué modelo lo resolvió mejor. Lleva la biblioteca, con propietarios, roles y aprobaciones, en tu repositorio, tabla o plataforma de gestión de prompts.',
          ],
        },
        versioning: {
          id: 'versioning',
          title: '¿Cómo versionas los prompts y mantienes la calidad?',
          content: [
            '**Sin versiones y pruebas básicas, una biblioteca de prompts se convierte en un cajón de basura; con gobernanza ligera, se convierte en un producto interno fiable.**',
            'Los principales modelos de IA actualizan periódicamente su comportamiento de seguimiento de instrucciones, lo que significa que los prompts escritos para versiones anteriores pueden necesitar ajuste para las más nuevas. Hábitos prácticos:',
          ],
          items: [
            'Versiona los prompts explícitamente: Usa un esquema simple como v1.0 – v1.1. Añade una nota de cambio de una línea (ej. "v1.1 – añadido formato de salida JSON; reducidas alucinaciones para fechas").',
            'Adjunta casos de prueba a los prompts importantes: Para prompts de alto impacto, mantén 3–5 entradas de prueba y patrones de salida esperados. Después de editar o cambiar modelos, ejecuta esas pruebas. Consulta también: [Cómo probar prompts entre modelos](/es/prompt-engineering/how-to-test-prompts-across-models).',
            'Rastrea el uso y los comentarios: Incluso un simple sistema de "estrellas" o comentario te ayuda a ver qué prompts funcionan y cuáles necesitan atención.',
            'Planifica para la reversión: Siempre mantén la versión anterior accesible para que puedas revertir si es necesario.',
            'Retira los prompts intencionalmente: Cuando un prompt está desactualizado, márcalo como Obsoleto y explica por qué, para que la gente sepa no usarlo.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '¿Cuáles son los errores comunes al construir una biblioteca de prompts?',
          mistakes: [
            { mistake: 'Almacenar prompts en notas personales o registros de chat privados.', problem: 'El conocimiento permanece en silos; otros no pueden encontrar o reutilizar lo que descubriste. Los nuevos colegas reconstruyen los mismos prompts desde cero.', fix: 'Usa un sistema compartido con capacidad de búsqueda (repositorio Git, Airtable, herramienta dedicada). Trátalo como un activo del equipo, no como notas personales.' },
            { mistake: 'Escribir prompts sin marcadores de posición de entrada (ej. codificar nombres o números específicos).', problem: 'Los prompts no son reutilizables; tienes que editar todo el prompt cada vez en lugar de intercambiar entradas.', fix: 'Siempre marca las partes dinámicas como `<NOMBRE_DE_MARCADOR>` o `[VARIABLE]`. Haz que el prompt sea una plantilla, no una instrucción de un solo uso.' },
            { mistake: 'Sobre-ingeniería de la gobernanza al lanzar (flujos de aprobación elaborados, comités directivos).', problem: 'La sobrecarga mata la adopción; la gente vuelve a los prompts personales en lugar de contribuir a la biblioteca.', fix: 'Empieza simple: solo Borrador y Aprobado. Añade proceso solo cuando tu equipo > 5 o cuando las áreas sensibles (legal, RRHH) lo necesiten.' },
            { mistake: 'Omitir el historial de versiones — sin notas de cambio ni versiones anteriores guardadas.', problem: 'Cuando un nuevo modelo rompe un prompt, no puedes revertir fácilmente o entender qué cambió.', fix: 'Añade notas de cambio de una línea por versión (ej. "v1.2 – actualizado para nueva versión del modelo, eliminada anulación de temperatura"). Mantén las versiones anteriores accesibles.' },
            { mistake: 'Nunca retirar los prompts obsoletos — la biblioteca crece con peso muerto.', problem: 'Es más difícil encontrar prompts útiles; no está claro qué versiones están realmente mantenidas.', fix: 'Marca los prompts desactualizados como Obsoletos con una razón. Elimínalos de las vistas predeterminadas; archívalos para pistas de auditoría.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '¿Hay consideraciones regionales o de cumplimiento?',
          content: [
            'Esto es información general y no asesoramiento legal; confirma tus obligaciones con tu responsable de privacidad o asesor jurídico.',
            '**Los requisitos de residencia de datos y cumplimiento afectan dónde y cómo almacenas los prompts, especialmente cuando los cuerpos de los prompts incluyen datos sensibles de clientes como marcadores de posición.**',
            'Las principales restricciones por región:',
          ],
          items: [
            'UE / RGPD: si las plantillas incluyen o mencionan datos personales, la herramienta de almacenamiento debe cumplir el RGPD. Notion ofrece residencia de datos en la UE en el plan Enterprise y Airtable en Enterprise Scale; parte de los datos puede seguir fuera de la región.',
            'Revisiones de proveedores en EE. UU.: si tus clientes exigen garantías, pide a cada proveedor su informe SOC 2 Tipo II vigente. Es un informe de auditoría, no una certificación, y su alcance varía según proveedor y plan.',
            'Industrias reguladas (salud, finanzas, legal): Los system prompts que incluyen identificadores de pacientes o registros financieros deben permanecer en tu propia infraestructura. Usa almacenamiento basado en Git o una opción autohospedada.',
            'Consejo: Separa los prompts sensibles (los que aceptan PII como entradas) de los prompts de uso general. Aplica controles de acceso más estrictos y retención más corta al grupo sensible.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué es una biblioteca de prompts?', a: 'Una biblioteca de prompts es una colección estructurada de prompts probados con metadatos (entradas, guía de modelo, salida esperada, versión, propietario). A diferencia de una lista de prompts copiados de internet, una biblioteca de prompts es un producto interno que tu equipo mantiene y reutiliza para consistencia y velocidad.' },
            { q: '¿Cuándo debería un equipo usar una biblioteca de prompts en lugar de notas personales?', a: 'Tan pronto como tengas 3+ miembros del equipo y 2+ prompts que uses más de una vez. Las notas personales funcionan para una persona; las bibliotecas funcionan para equipos.' },
            { q: '¿Cuánto tiempo lleva construir una biblioteca de prompts usable desde cero?', a: 'Empieza pequeño: 1–2 semanas para recolectar 5–10 prompts reales del trabajo diario, normalizarlos en una plantilla y subirlos a un sistema compartido.' },
            { q: '¿Cómo consigo que mi equipo contribuya a una biblioteca de prompts compartida?', a: 'Haz que la contribución sea fácil y sin fricción. Empieza con 3–5 prompts campeones que crees tú mismo. Mantén la aprobación ligera. Muestra victorias. Nunca hagas la contribución obligatoria.' },
            { q: '¿Es una biblioteca de prompts lo mismo que un system prompt?', a: 'No. Un system prompt es una instrucción persistente única para una conversación. Una biblioteca de prompts es una colección de prompts compartida en tu equipo para muchos casos de uso.' },
            { q: '¿Con qué frecuencia debemos revisar y podar una biblioteca de prompts?', a: 'Mensualmente como mínimo. Busca prompts que nadie usa y oportunidades de consolidar. Marca los prompts sin uso como Obsoletos.' },
            { q: '¿Cómo manejas prompts que funcionan en un modelo pero no en otro?', a: 'Etiqueta cada prompt con los modelos probados en los metadatos. Cuando un prompt falla en un nuevo modelo, crea una variante en lugar de forzar un prompt a funcionar en todas partes.' },
            { q: '¿Cuál es la diferencia entre una biblioteca de prompts y una plataforma de gestión de prompts?', a: 'Una biblioteca de prompts es una colección de registros de prompts estructurados. Una plataforma de gestión de prompts añade ejecución, análisis y control de versiones encima del concepto de biblioteca. Empieza con una biblioteca simple.' },
            { q: '¿Puede una biblioteca de prompts contener datos personales?', a: 'No guardes datos personales reales y usa marcadores como <CUSTOMER_NAME>. Si aun así las entradas o los ejemplos de salida contienen datos personales, la normativa de protección de datos (como el RGPD) se aplica a la herramienta de almacenamiento; revisa contrato y ajustes con tu responsable de privacidad.' },
            { q: '¿Podemos ejecutar prompts sensibles con un modelo local?', a: 'Sí. Una entrada es texto, así que la misma plantilla puede ejecutarse con un modelo local, por ejemplo con Ollama o LM Studio. Vuelve a probarla con ese modelo; dónde se guarda la biblioteca es una decisión aparte.' },
            { q: '¿Qué herramienta permite a todo un equipo reutilizar un prompt que funcionó?', a: 'Sirve cualquier almacén compartido, con búsqueda e historial: un repositorio Git, una tabla de Notion o Airtable, o una plataforma de gestión de prompts como PromptHub. Elige según dónde trabaja ya tu equipo y añade propietario y versión a cada prompt.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            { title: 'Fundamentos de prompt engineering', url: '/es/prompt-engineering/fundamentals-of-prompt-optimization' },
            { title: 'Few-Shot Prompting: mejora tus prompts con ejemplos', url: '/es/prompt-engineering/zero-shot-vs-few-shot' },
            { title: 'Chain-of-Thought Prompting: razonamiento paso a paso', url: '/es/prompt-engineering/chain-of-thought-prompting' },
            { title: 'PromptQuorum: funciones', url: '/es/pq-apps#features' },
            { title: 'System Prompt vs. User Prompt: ¿cuál es la diferencia?', url: '/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
            { title: 'Pruebas y optimización de prompts', url: '/es/prompt-engineering/best-prompt-testing-evaluation-tools' },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes y lecturas adicionales',
          items: [
            { title: 'Guía de prompt engineering de OpenAI', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
            { title: 'Anthropic: resumen de prompt engineering', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
            { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
            { title: 'Google DeepMind: Estrategias de prompting', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Ayuda de Notion: residencia de datos', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Soporte de Airtable: residencia de datos', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-ar.webp',
      title: 'كيفية بناء مكتبة تعليمات: قالب ⁨8⁩ حقول والحوكمة ودليل التبني للفرق',
      intro: 'مكتبة التعليمات هي مجموعة من التعليمات المختبرة لكامل الفريق. حين تُبنى بشكل صحيح، كل إدخال يعمل كأداة صغيرة: خذها وكيِّف المدخلات واحصل على نتائج متسقة.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '١٠ دقائق للقراءة',
      seoTitle: 'بناء مكتبة ⁨Prompts⁩: قوالب ⁨AI⁩ لإعادة الاستخدام',
      metaDescription: '⁨8⁩ حقول بيانات لكل ⁨prompt⁩ وحوكمة مسودة→معتمدة ومراجعة شهرية. قالب جاهز وأمثلة للتسمية والوسوم ومقارنة خيارات التخزين ودليل بناء للفريق.',
      ogDescription: 'توقَّف عن فقدان التعليمات الجيدة في المحادثات الخاصة. ابنِ مكتبة تعليمات للفريق بقوالب منظمة والتحكم في الإصدارات وحوكمة خفيفة — حتى يتمكن الجميع من إعادة استخدام ما يجدي.',
      twitterDescription: 'مكتبة التعليمات = صندوق وصفات للذكاء الاصطناعي. قالب ⁨8⁩ حقول ودليل بناء خطوة بخطوة ومقارنة التخزين وحوكمة لا تقتل التبني.',
      educationalLevel: 'مبتدئ',
      audience: 'قادة الفرق والمهنيون الذين يتبنون أدوات الذكاء الاصطناعي',
      leadAnswerBlock: '**مكتبة التعليمات هي مجموعة مشتركة من التعليمات المختبرة مع معادن بيانات منظمة — عنوان ومدخلات وتنسيق المخرجات المتوقع ومالك ونسخة — حتى يتمكن فريقك من إعادة استخدام التعليمات التي تجدي بدلًا من البدء من الصفر في كل مرة.**',
      quickFacts: [
        '8 حقول معادن بيانات موصى بها لكل إدخال تعليمة (عنوان وهدف وجسم ومدخلات ودليل نموذج وتنسيق مخرجات وعلامات ومالك/نسخة)',
        'ابدأ بـ 5 إلى 10 تعليمات حقيقية من العمل اليومي — أسبوع إلى أسبوعين للجمع',
        'مراجعة شهرية لرصد التعليمات غير المستخدمة أو المنحرفة ووسمها متقادمة',
        '10 تعليمات معتمدة محطة أولى عملية لمكتبة مشتركة',
        'مسودة → معتمدة → متقادمة: دورة حياة بثلاثة حالات تحافظ على جودة عالية',
      ],
      toc: [
        { label: 'ما هي مكتبة التعليمات؟', anchor: '#what-is-a-prompt-library' },
        { label: 'لماذا تبني مكتبة تعليمات؟', anchor: '#why-build-a-prompt-library' },
        { label: 'ما الذي يجب تخزينه لكل تعليمة', anchor: '#what-to-store' },
        { label: 'كيفية البناء خطوة بخطوة', anchor: '#how-to-build' },
        { label: 'قوالب حسب الفريق', anchor: '#reusable-templates-by-team' },
        { label: 'التسمية والوسوم', anchor: '#name-tag-document' },
        { label: 'أين تخزنها', anchor: '#where-to-store' },
        { label: 'كيف تُقارَن خيارات التخزين؟', anchor: '#storage-options-comparison' },
        { label: 'مستويات النضج', anchor: '#maturity-levels' },
        { label: 'الإصدارات والجودة', anchor: '#versioning' },
        { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
        { label: 'الاعتبارات الإقليمية', anchor: '#regional-considerations' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            'مكتبة التعليمات هي مستودع منظم بمعادن بيانات، وليس مجرد قائمة تعليمات مثيرة للاهتمام تجدها على الإنترنت.',
            'كل إدخال يحتاج عنوانًا وجسم تعليمة ومدخلات وتنسيق مخرجات وعلامات ومالك ونسخة — حتى يتمكن أي شخص في فريقك من استخدامه بشكل موثوق.',
            'ابنِ من الأسفل إلى الأعلى: أولًا اجمع تعليمات حقيقية من العمل اليومي، ثم طبِّعها في قالب مشترك.',
            'نظِّم حسب المهمة أو الوظيفة (مثل تلخيص ومراجعة كود وتخطيط)، لا حسب النموذج؛ تفاصيل النموذج تذهب في معادن البيانات.',
            'الحوكمة الخفيفة تحافظ على جودة عالية: ضَعْ علامة على التعليمات كمسودة → معتمدة → متقادمة؛ لا تحذف التعليمات التي تجدي بدون وضع علامة متقادمة أولًا.',
            'أصدِر نسخًا صراحةً (v1.0 وv1.1) بملاحظات تغيير من سطر واحد؛ احتفظ بالإصدارات السابقة في متناول اليد للتراجع.',
            'دورة المراجعة الشهرية: اسحب التعليمات قليلة الاستخدام وروِّج المحسَّنة مع تطور النماذج الافتراضية.',
          ],
        },
        whatIsLibrary: {
          id: 'what-is-a-prompt-library',
          title: 'ما هي مكتبة التعليمات (وما ليست كذلك)؟',
          content: [
            '**مكتبة التعليمات هي مستودع منظم للتعليمات، كل منها بغرض محدد ومدخلات ومخرجات متوقعة؛ ليست مجرد قائمة طويلة من التعليمات المثيرة المنسوخة من الإنترنت.**',
            'يجب أن تُقرأ كل إدخال أشبه بأداة صغيرة من قطعة نصية. فكِّر فيه كبطاقة وصفة: يختبر شخص قالب التعليمة مع 3 إلى 5 مدخلات حقيقية، يوثِّق ما يجدي ويُنشره للفريق. سجل التعليمة المفيد يتضمن عادةً:. انظر أيضًا: [كيفية تحسين الموجّهات](/ar/prompt-engineering/fundamentals-of-prompt-optimization).',
          ],
          items: [
            'عنوان واضح ("تلخيص مقابلات أصحاب المصلحة في المخاطر والإجراءات").',
            'حالة استخدام من سطر واحد (ما المشكلة التي يحلها).',
            'الجسم الكامل للتعليمة، بما يشمل عناصر نائبة للمدخلات.',
            'المدخلات المطلوبة (مثل نص محادثة وقصة مستخدم وفرق Git).',
            'النموذج الموصى به / المعاملات إن كان ذا صلة.',
            'تنسيق المخرجات المتوقع (بريد إلكتروني أو JSON أو نقاط أو جدول).',
            'علامات (مثل #بحث و#تسويق و#دعم و#مراجعة-كود).',
            'مالك ونسخة بسيطة ("v1.2 – محدَّثة للنموذج الجديد").',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'مكتبة التعليمات تُخزِّن التعليمات المختبرة كأصول منظمة قابلة لإعادة الاستخدام بمعادن بيانات كافية حتى يتمكن أي عضو في الفريق من إعادة إنتاج النتائج بدون المؤلف الأصلي.' },
          ],
        },
        libraryAsset: {
          content: [
            'هذا يحوِّل كل تعليمة إلى أصل قابل لإعادة الاستخدام يمكن لشخص آخر أخذه واستخدامه بشرح دنيا.',
          ],
        },
        whyBuildOne: {
          id: 'why-build-a-prompt-library',
          title: 'لماذا يجب على فريقك بناء مكتبة تعليمات؟',
          content: [
            '**مكتبة التعليمات توفِّر الوقت وتُقلِّل التباين بين الأشخاص وتمنحك مكانًا آمنًا لتحسين التعليمات بدلًا من فقدانها في سجلات المحادثة الخاصة.**',
            'حين يكتشف زميل النهج الصحيح لسلسلة التفكير لمهمة ما، هذه المعرفة تختفي بدون مكتبة. معها، تتراكم. الفوائد النموذجية:. انظر أيضًا: [توجيه سلسلة الأفكار](/ar/prompt-engineering/chain-of-thought-prompting).',
          ],
          items: [
            'السرعة: يبدأ الناس من قالب مختبر، لا من صندوق فارغ.',
            'الاتساق: المهام المتشابهة (الملخصات والإحاطات ومراجعات الكود) تتبع أنماطًا ونبرة وهيكلًا متسقة.',
            'الجودة: التعليمات تتحسن مع الوقت مع تسجيل ما يجدي وسحب ما لا يجدي.',
            'الإعداد: يمكن للزملاء الجدد استكشاف الأمثلة والإنتاجية بسرعة بدلًا من التخمين في كيفية "التحدث مع الذكاء الاصطناعي".',
            'الحوكمة: المجالات الحساسة (قانوني وموارد بشرية ومالية وامتثال) تستخدم تعليمات مراجَعة بدلًا من تعليمات مخصصة.',
          ],
        },
        sharedSystem: {
          content: [
            'بدلًا من الاحتفاظ لكل شخص بمخزن تعليمات خاص في الملاحظات، تنتهي بنظام مشترك يُمثِّل كيف تريد مؤسستك فعليًا استخدام الذكاء الاصطناعي.',
          ],
        },
        whatToStore: {
          id: 'what-to-store',
          title: 'ما الذي يجب تخزينه لكل تعليمة؟',
          content: [
            '**يجب أن تلتقط كل تعليمة سياقًا كافيًا حتى يتمكن شخص آخر من إعادة إنتاج نتائجك بشكل موثوق، حتى بعد أشهر.**',
            'مخطط عملي:',
          ],
        },
        schemaBreakdown: {
          items: [
            'العنوان: قصير موجَّه للمهمة (مثل "ملاحظات الاجتماع – قائمة الإجراءات"، "مُصنِّف فرز تقارير الأخطاء").',
            'الهدف / الوصف: جملة أو جملتان تشرحان ما الذي يفعله.',
            'جسم التعليمة: النص الكامل للتعليمة، مع عناصر نائبة مثل <الصق_الملاحظات_هنا> وأي إرشادات أسلوب النظام.',
            'المدخلات: ما يجب على المستخدم توفيره (مثل "نص Zoom"، "قائمة تذاكر Jira").',
            'دليل النموذج: النماذج والإعدادات الموصى بها إن كان ذلك مهمًا.',
            'تنسيق المخرجات: مثلًا "قائمة نقاط Markdown"، "جدول عمودين" أو "مصفوفة JSON صالحة".',
            'العلامات / الفئة: مثلًا #تلخيص، #تخطيط، #تحليل، بالإضافة إلى علامات وظيفية.',
            'المالك / النسخة / آخر تحديث: من يصونه وسلسلة النسخة وتاريخ آخر تغيير.',
          ],
          promptExamples: [
            {
              badLabel: 'تعليمة بدون هيكل (غير جاهزة للمكتبة)',
              bad: 'لخِّص هذا الاجتماع',
              goodLabel: 'تعليمة منظمة مع عناصر نائبة (جاهزة للمكتبة)',
              good: `أنت مدير مشروع كبير. لخِّص نص الاجتماع التالي في:\n1. القرارات الرئيسية (3 إلى 5 نقاط)\n2. عناصر الإجراء — كل منها باسم المالك والموعد النهائي\n3. الأسئلة المفتوحة التي تحتاج متابعة\n\nتنسيق المخرجات: Markdown. احتفظ بكل قسم تحت 100 كلمة.\n\nالنص:\n<الصق_النص_هنا>`,
            },
          ],
        },
        optionalFields: {
          content: [
            'اختياري لكن ذو قيمة:',
          ],
          items: [
            'مثال مدخل ومخرج: مدخل واقعي ومخرج جيد حتى يتمكن المستخدمون من الحكم على الملاءمة بنظرة خاطفة.',
          ],
        },
        howToStart: {
          id: 'how-to-build',
          title: 'كيف تبني مكتبة تعليمات خطوة بخطوة؟',
          content: [
            '**أسرع طريقة لبناء مكتبة تعليمات قابلة للاستخدام هي جمع التعليمات الحقيقية من العمل اليومي وتطبيعها في قالب مشترك ثم إضافة حوكمة خفيفة.**',
            'نهج عملي:',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'فكِّر فيه كصندوق وصفات: يختبر شخص وصفة ويكتبها بالمكونات والخطوات الدقيقة، والآن يمكن لكامل الفريق طهي نفس الطبق — حتى لو كان الطاهي الأصلي في إجازة.' },
          ],
          numberedItems: [
            'ابدأ بحالات الاستخدام الحقيقية عالية القيمة: اختَر 3 إلى 5 مهام متكررة حيث الذكاء الاصطناعي يساعد بالفعل (ملخصات الاجتماعات وردود الدعم وتعليقات مراجعة الكود ومسودات الحملات).',
            'التقط التعليمات التي تجدي بالفعل: خلال أسبوع إلى أسبوعين، في كل مرة تحصل فيها على نتيجة رائعة، احفظها في قسم "صندوق الوارد". ركِّز فقط على التعليمات المستخدمة أكثر من مرة بمخرجات جيدة باستمرار.',
            'طبِّعها في قالب قياسي: أعِد كتابة كل تعليمة جيدة بعنوان واضح وهدف وجسم تعليمة وعناصر نائبة وعلامات ومالك ونسخة. انظر أيضًا: [التحكم في المخرجات](/ar/prompt-engineering/control-the-output).',
            'نظِّم حسب المهمة وليس النموذج: جمِّع التعليمات حسب ما تساعدك على القيام به (تلخيص وتخطيط وتحليل وتوليد ومراجعة كود). تفاصيل النموذج تنتمي إلى معادن البيانات.',
            'أضف ملكية ومراجعة دنيا: عيِّن شخصًا مسؤولًا لكل فئة. يراجع التعليمات الجديدة أو المعدَّلة بسرعة للوضوح والملاءمة قبل وضع علامة "معتمدة".',
            'راجع واقلِّص بانتظام: في دورة شهرية، انظر إلى أنماط الاستخدام والتعليمات نادرة الاستخدام والأماكن التي يواصل الناس تعديل نفس التعليمة بشكل مخصص.',
          ],
        },
        timelyRefinement: {
          content: [
            'بمرور الوقت، يحوِّل هذا التعليمات المتفرقة إلى مجموعة أدوات مُنقَّحة تعكس كيف يعمل فريقك فعليًا.',
          ],
        },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'كيف تبدو قوالب التعليمات القابلة لإعادة الاستخدام لفرق مختلفة؟',
          content: ['**قالب الفريق القابل لإعادة الاستخدام يثبّت قواعد المهمة ويترك خانات قليلة مسمّاة لما يتغير في كل مرة.** الهياكل التالية نقاط بداية وليست نتائج مختبرة. ضعها حيث يكتب الناس أصلًا حتى تكون إعادة الاستخدام أسهل من إعادة الكتابة.'],
          columns: ['الفريق أو الاستخدام', 'الجزء الثابت', 'الخانات المتغيرة'],
          rows: [
            { 'الفريق أو الاستخدام': 'المحتوى والتسويق', 'الجزء الثابت': 'نبرة العلامة، قواعد الجمهور، الادعاءات الممنوعة، تنسيق المخرجات', 'الخانات المتغيرة': '<TOPIC> و<CHANNEL> و<SOURCE_NOTES>' },
            { 'الفريق أو الاستخدام': 'الشؤون القانونية', 'الجزء الثابت': 'قائمة المراجعة، أسلوب المؤسسة، قاعدة «أشِر ولا تقرّر»', 'الخانات المتغيرة': '<DOCUMENT_TYPE> و<CLAUSE_TEXT> و<JURISDICTION>' },
            { 'الفريق أو الاستخدام': 'صور العلامة', 'الجزء الثابت': 'لوحة ألوان برموز hex، الإضاءة، زاوية الكاميرا، قاعدة الخلفية', 'الخانات المتغيرة': '<SUBJECT> و<FORMAT> و<ASPECT_RATIO>' },
            { 'الفريق أو الاستخدام': 'من النص إلى 3D', 'الجزء الثابت': 'الأسلوب، حد المضلعات، صيغة التصدير، القيود', 'الخانات المتغيرة': '<OBJECT> و<MATERIAL> و<SCALE>' },
            { 'الفريق أو الاستخدام': 'الموارد البشرية والمالية والدعم', 'الجزء الثابت': 'النبرة، قاعدة التصعيد، البيانات التي يُمنع لصقها', 'الخانات المتغيرة': '<CASE_SUMMARY> و<POLICY_EXCERPT> و<LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'المخرجات الحساسة تحتاج إلى إنسان', text: 'يجب أن يراجع شخص مؤهل المسودات القانونية ومسودات الموارد البشرية والمالية قبل الاعتماد عليها. القالب يوحّد الطلب لا صحة الإجابة.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'كيف تسمّي التعليمات وتضع لها وسومًا وتوثّقها لإعادة استخدامها بين الفرق؟',
          content: ['**استخدم نمط تسمية واحدًا وقائمة وسوم قصيرة ثابتة والملاحظات القليلة نفسها في كل إدخال، ليتمكن من هم خارج فريقك من العثور على التعليمة والثقة بها.**'],
          items: [
            'الاسم: المهمة ثم المخرج ثم الإصدار، مثل `meeting-notes-action-list-v1.2`. تجنّب أسماء مثل «أفضل تعليمة».',
            'الوسوم: اتفقوا على قائمة صغيرة، مثل المهمة والفريق واللغة وحساسية البيانات، وأضيفوا الوسوم الجديدة عن قصد.',
            'التوثيق: الغرض في سطر، المدخلات، مثال، النماذج المختبرة، تاريخ آخر اختبار، المالك، وملاحظة التغيير.',
            'المكتبات متعددة اللغات: سجل لكل لغة تحت معرّف مشترك، مع تدوين نتائج الاختبار لكل لغة دون دمجها.',
            'الوسم بمساعدة الذكاء الاصطناعي: اسمح للنموذج باقتراح وسوم من قائمتك الثابتة فقط، ثم يؤكدها المالك.',
          ],
        },
        whereToStore: {
          id: 'where-to-store',
          title: 'أين يجب تخزين مكتبة التعليمات؟',
          content: [
            '**يمكنك تطبيق مكتبة تعليمات على أي شيء من مستودع Git إلى قائمة مشتركة؛ المهم هو الحقول القابلة للبحث والتحرير السهل وبعض تاريخ التغييرات.**',
          ],
        },
        storageOptions: {
          content: ['الخيارات الشائعة والفعَّالة:'],
          items: [
            'ملفات Markdown في مستودع: ملف واحد لكل فئة ومعادن بيانات في كتل frontmatter. الفوائد: التحكم في الإصدارات ومراجعة الكود والفروقات والفروع.',
            'جداول أو قوائم (Notion وAirtable وSheets): أعمدة للعنوان والتعليمة والفئة والعلامات والنموذج والمالك والحالة. سهل الفلترة والبحث للمستخدمين غير التقنيين.',
            'أدوات إدارة التعليمات المخصصة: غالبًا تضيف تنفيذًا بنقرة واحدة وتحليلات لكل تعليمة والتحكم في الوصول. مفيدة لكثير من المستخدمين غير التقنيين والحوكمة الصارمة.',
          ],
        },
        structureApproach: {
          content: [
            'للهيكل، يعمل هجين بسيط بشكل جيد:',
          ],
          items: [
            'فئات حسب الوظيفة: التسويق والمبيعات والدعم والمنتج والهندسة والعمليات.',
            'فئات فرعية أو علامات حسب المهمة: تلخيص وتخطيط وإعادة كتابة وتحليل وتصنيف وتوليد-كود ومراجعة-كود.',
            'الحالة: مسودة ومعتمدة ومتقادمة.',
          ],
        },
        structureFlexibility: {
          content: [
            'الفئات تمنح الهيكل؛ العلامات تحافظ عليه مرنًا مع تطور استخدامك.',
          ],
        },
        storageTable: {
          id: 'storage-options-comparison',
          title: 'كيف تُقارَن خيارات التخزين؟',
          columns: ['الأداة/الشكل', 'الأفضل لـ', 'التحكم في الإصدارات', 'البحث', 'الحوكمة'],
          rows: [
            { 'الأداة/الشكل': 'ملفات Markdown في Git', 'الأفضل لـ': 'فرق الهندسة وسير عمل مراجعة الكود', 'التحكم في الإصدارات': '✓ أصلي', 'البحث': '✓ أدوات CLI', 'الحوكمة': '✓ مراجعات PR' },
            { 'الأداة/الشكل': 'Notion / Airtable / Sheets', 'الأفضل لـ': 'الفرق المختلطة والمستخدمون غير التقنيون', 'التحكم في الإصدارات': '✓ تاريخ محدود', 'البحث': '✓ فلاتر النص الكامل', 'الحوكمة': '✓ أذونات وأدوار' },
            { 'الأداة/الشكل': 'منصات إدارة التعليمات (مثل PromptHub)', 'الأفضل لـ': 'الفرق التي تحتاج وصولًا مشتركًا وإصدارات', 'التحكم في الإصدارات': '✓ مدمج عادةً', 'البحث': '✓ وسوم ومعادن بيانات عادةً', 'الحوكمة': '✓ يختلف حسب المنتج والباقة' },
          ],
          tableFormat: true,
        },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'مستويات نضج مكتبة التعليمات',
          content: [
            'مع نمو مؤسستك تمر مكتبة التعليمات بمراحل متوقعة. المستوى 2 هدف أول معقول، أما المستويان 3 و4 فلا يلزمان إلا حين يبرر عدد التعليمات وحجم الفريق الجهد.',
          ],
          columns: ['مستوى النضج', 'الإدخالات', 'الحوكمة', 'الأدوات', 'حجم الفريق'],
          rows: [
            { 'مستوى النضج': 'المستوى 0: مخصص', 'الإدخالات': '0', 'الحوكمة': 'لا شيء — التعليمات في المحادثات الخاصة', 'الأدوات': 'تاريخ المحادثة', 'حجم الفريق': 'شخص واحد' },
            { 'مستوى النضج': 'المستوى 1: مجموعة', 'الإدخالات': '5 إلى 10', 'الحوكمة': 'مستند مشترك بلا مراجعة', 'الأدوات': 'Google Doc / صفحة Notion', 'حجم الفريق': '2 إلى 5 أشخاص' },
            { 'مستوى النضج': 'المستوى 2: منظم', 'الإدخالات': '10 إلى 30', 'الحوكمة': 'حالة مسودة/معتمدة ومالك مُعيَّن', 'الأدوات': 'Notion/Airtable بحقول', 'حجم الفريق': '5 إلى 15 شخصًا' },
            { 'مستوى النضج': 'المستوى 3: مُدار', 'الإدخالات': '30 إلى 100', 'الحوكمة': 'التحكم في الإصدارات ومراجعات شهرية وحالات اختبار', 'الأدوات': 'مستودع Git أو أداة مخصصة', 'حجم الفريق': '15 إلى 50 شخصًا' },
            { 'مستوى النضج': 'المستوى 4: منتج', 'الإدخالات': '100+', 'الحوكمة': 'سير عمل موافقة وتحليلات وتراجع', 'الأدوات': 'منصة مخصصة (PromptHub)', 'حجم الفريق': '50+ شخص' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'أين يقع PromptQuorum ضمن مكتبة التعليمات؟',
          content: [
            'PromptQuorum أداة تعمل في المتصفح ترسل التعليمة نفسها إلى عدة نماذج ذكاء اصطناعي لتقارن الإجابات، وتبقى مفاتيح API في متصفحك. استخدمها لاختبار تعليمة من المكتبة قبل وسمها معتمدة، ثم دوّن في الإدخال أي نموذج تعامل معها أفضل. أما المكتبة نفسها بمالكيها وأدوارها وموافقاتها فاحفظها في مستودعك أو جدولك أو منصة إدارة التعليمات.',
          ],
        },
        versioning: {
          id: 'versioning',
          title: 'كيف تُصدِر التعليمات نسخًا وتحافظ على الجودة؟',
          content: [
            '**بدون إصدارات واختبار أساسي، تتحوَّل مكتبة التعليمات إلى درج فوضوي؛ مع حوكمة خفيفة، تتحوَّل إلى منتج داخلي موثوق.**',
            'النماذج الرئيسية للذكاء الاصطناعي تُحدِّث سلوك اتباع التعليمات بشكل دوري، مما يعني أن التعليمات المكتوبة للإصدارات القديمة قد تحتاج تعديلًا للإصدارات الجديدة. عادات عملية:',
          ],
          items: [
            'أصدِر التعليمات نسخًا صراحةً: استخدم مخططًا بسيطًا مثل v1.0 إلى v1.1. أضف ملاحظة تغيير من سطر واحد (مثل "v1.1 – أضيف تنسيق مخرجات JSON؛ قُلِّلت الهلوسة للتواريخ").',
            'أرفق حالات اختبار بالتعليمات المهمة: للتعليمات عالية التأثير، احتفظ بـ 3 إلى 5 مدخلات اختبار وأنماط مخرجات متوقعة. بعد التحرير أو تغيير النماذج، شغِّل تلك الاختبارات. انظر أيضًا: [كيفية اختبار البرومبتات عبر النماذج](/ar/prompt-engineering/how-to-test-prompts-across-models).',
            'تتبَّع الاستخدام والتغذية الراجعة: حتى نظام "نجوم" أو تعليق بسيط يساعدك على رؤية التعليمات التي تجدي وأيها يحتاج اهتمامًا.',
            'خطِّط للتراجع: احتفظ دائمًا بالإصدار السابق في متناول اليد حتى تتمكن من التراجع إذا لزم.',
            'اسحب التعليمات بقصد: حين تكون تعليمة ما قديمة، ضَعْ عليها علامة متقادمة واشرح لماذا، حتى يعرف الناس عدم استخدامها.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'ما هي الأخطاء الشائعة في بناء مكتبة التعليمات؟',
          mistakes: [
            { mistake: 'تخزين التعليمات في ملاحظات شخصية أو سجلات محادثة خاصة.', problem: 'تبقى المعرفة في صوامع؛ لا يمكن للآخرين إيجاد أو إعادة استخدام ما اكتشفته. الزملاء الجدد يُعيدون بناء نفس التعليمات من الصفر.', fix: 'استخدم نظامًا مشتركًا قابلًا للبحث (مستودع Git وAirtable وأداة مخصصة). عامِله كأصل للفريق، لا ملاحظات شخصية.' },
            { mistake: 'كتابة التعليمات بدون عناصر نائبة للمدخلات (مثل ترميز أسماء أو أرقام محددة).', problem: 'التعليمات غير قابلة لإعادة الاستخدام؛ يجب تحرير كامل التعليمة في كل مرة بدلًا من تبادل المدخلات.', fix: 'ضَعْ دائمًا علامة على الأجزاء الديناميكية كـ `<اسم_العنصر_النائب>` أو `[متغير]`. اجعل التعليمة قالبًا، لا تعليمة لمرة واحدة.' },
            { mistake: 'المبالغة في هندسة الحوكمة عند الإطلاق (سير عمل موافقة مفصَّلة ولجان توجيهية).', problem: 'الحمل الزائد يقتل التبني؛ يعود الناس إلى التعليمات الشخصية بدلًا من المساهمة في المكتبة.', fix: 'ابدأ بسيطًا: مسودة ومعتمدة فقط. أضف العملية فقط حين يزيد فريقك عن 5 أشخاص أو حين تحتاجه المجالات الحساسة (قانوني وموارد بشرية).' },
            { mistake: 'إغفال تاريخ الإصدارات — بلا ملاحظات تغيير ولا إصدارات سابقة محفوظة.', problem: 'حين يكسر نموذج جديد تعليمة، لا يمكنك التراجع بسهولة أو فهم ما تغيَّر.', fix: 'أضف ملاحظات تغيير من سطر واحد لكل إصدار (مثل "v1.2 – محدَّثة للإصدار الجديد من النموذج، حُذِف تجاوز درجة الحرارة"). احتفظ بالإصدارات السابقة في متناول اليد.' },
            { mistake: 'عدم سحب التعليمات المتقادمة أبدًا — تنمو المكتبة بوزن ميت.', problem: 'يصعب إيجاد التعليمات المفيدة؛ غير واضح أي الإصدارات مصونة فعليًا.', fix: 'ضَعْ علامة متقادمة على التعليمات القديمة مع سبب. أزلها من العروض الافتراضية؛ أرشفها للتدقيق.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'هل هناك اعتبارات إقليمية أو امتثال؟',
          content: [
            'هذه معلومات عامة وليست استشارة قانونية؛ تأكد من التزاماتك مع مستشار الخصوصية أو الامتثال.',
            '**متطلبات إقامة البيانات والامتثال تؤثر على أين وكيف تُخزِّن التعليمات، خاصةً حين تتضمن أجسام التعليمات بيانات عملاء حساسة كعناصر نائبة.**',
            'القيود الرئيسية حسب المنطقة:',
          ],
          items: [
            'الاتحاد الأوروبي / GDPR: إذا تضمنت القوالب بيانات شخصية أو أشارت إليها، فيجب أن تلتزم أداة التخزين بمتطلبات GDPR. تتيح Notion إقامة البيانات في الاتحاد الأوروبي في باقة Enterprise، وAirtable في Enterprise Scale، وقد تُخزَّن بعض البيانات خارج المنطقة.',
            'مراجعة الموردين في الولايات المتحدة: إذا طلب عملاؤك ضمانات من الموردين، فاطلب من كل مورد تقرير SOC 2 Type II الحالي. إنه تقرير تدقيق وليس شهادة، ويختلف نطاقه حسب المورد والباقة.',
            'الصناعات المنظَّمة (صحة ومالية وقانونية): system prompts التي تتضمن معرِّفات المرضى أو السجلات المالية يجب أن تبقى في بنيتك التحتية الخاصة. استخدم التخزين القائم على Git أو خيارًا ذاتي الاستضافة.',
            'نصيحة: افصل التعليمات الحساسة (تلك التي تقبل PII كمدخلات) عن التعليمات للأغراض العامة. طبِّق ضوابط وصول أكثر صرامة واحتفاظًا أقصر على المجموعة الحساسة.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ما هي مكتبة التعليمات؟', a: 'مكتبة التعليمات هي مجموعة منظمة من التعليمات المختبرة مع معادن بيانات (مدخلات ودليل نموذج ومخرجات متوقعة ونسخة ومالك). على عكس قائمة التعليمات المنسوخة من الإنترنت، مكتبة التعليمات هي منتج داخلي يصونه فريقك ويعيد استخدامه للاتساق والسرعة.' },
            { q: 'متى يجب أن يستخدم الفريق مكتبة تعليمات بدلًا من الملاحظات الشخصية؟', a: 'بمجرد أن يكون لديك 3+ أعضاء في الفريق و2+ تعليمات تستخدمها أكثر من مرة. الملاحظات الشخصية تصلح لشخص واحد؛ المكتبات تصلح للفرق.' },
            { q: 'كم يستغرق بناء مكتبة تعليمات قابلة للاستخدام من الصفر؟', a: 'ابدأ صغيرًا: أسبوع إلى أسبوعين لجمع 5 إلى 10 تعليمات حقيقية من العمل اليومي وتطبيعها في قالب ورفعها إلى نظام مشترك.' },
            { q: 'كيف أحصل على مساهمة فريقي في مكتبة تعليمات مشتركة؟', a: 'اجعل المساهمة سهلة وبلا احتكاك. ابدأ بـ 3 إلى 5 تعليمات بطلة تنشئها أنت. اجعل الموافقة خفيفة. أظهر المكاسب. لا تجعل المساهمة إلزامية أبدًا.' },
            { q: 'هل مكتبة التعليمات هي نفس system prompt؟', a: 'لا. system prompt هو تعليمة مستمرة واحدة لمحادثة ما. مكتبة التعليمات هي مجموعة من التعليمات مشتركة في فريقك لحالات استخدام كثيرة.' },
            { q: 'كم مرة يجب أن نراجع مكتبة التعليمات ونقلصها؟', a: 'شهريًا كحد أدنى. ابحث عن التعليمات التي لا أحد يستخدمها وفرص الدمج. ضَعْ علامة "متقادمة" على التعليمات غير المستخدمة.' },
            { q: 'كيف تتعامل مع التعليمات التي تجدي في نموذج ولا تجدي في آخر؟', a: 'ضَعْ علامة على كل تعليمة بالنماذج المختبرة في معادن البيانات. حين تفشل تعليمة في نموذج جديد، أنشئ متغيرًا بدلًا من إجبار تعليمة على العمل في كل مكان.' },
            { q: 'ما الفرق بين مكتبة التعليمات ومنصة إدارة التعليمات؟', a: 'مكتبة التعليمات هي مجموعة من سجلات التعليمات المنظمة. منصة إدارة التعليمات تضيف التنفيذ والتحليلات والتحكم في الإصدارات فوق مفهوم المكتبة. ابدأ بمكتبة بسيطة.' },
            { q: 'هل يمكن أن تحتوي مكتبة التعليمات على بيانات شخصية؟', a: 'لا تخزّن بيانات شخصية حقيقية واستخدم خانات مثل <CUSTOMER_NAME>. وإذا احتوت الإدخالات أو أمثلة المخرجات على بيانات شخصية رغم ذلك، فإن قوانين حماية البيانات مثل GDPR تنطبق على أداة التخزين، فراجع العقد والإعدادات مع مسؤول الخصوصية.' },
            { q: 'هل يمكن تشغيل التعليمات الحساسة على نموذج محلي؟', a: 'نعم. الإدخال نص عادي، لذا يمكن تشغيل القالب نفسه على نموذج محلي، مثلًا عبر Ollama أو LM Studio. اختبره من جديد على ذلك النموذج، أما مكان تخزين المكتبة نفسها فقرار منفصل.' },
            { q: 'ما الأداة التي تتيح للفريق كله إعادة استخدام تعليمة نجحت؟', a: 'يصلح أي مخزن مشترك قابل للبحث مع سجل تعديلات: مستودع Git، أو جدول في Notion أو Airtable، أو منصة لإدارة التعليمات مثل PromptHub. اختر حيث يعمل فريقك أصلًا، ثم أضف مالكًا وإصدارًا لكل تعليمة.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            { title: 'أساسيات هندسة التعليمات', url: '/ar/prompt-engineering/fundamentals-of-prompt-optimization' },
            { title: 'Few-Shot Prompting: حسِّن تعليماتك بأمثلة', url: '/ar/prompt-engineering/zero-shot-vs-few-shot' },
            { title: 'صياغة سلسلة التفكير: استدلال خطوة بخطوة', url: '/ar/prompt-engineering/chain-of-thought-prompting' },
            { title: 'PromptQuorum: الميزات', url: '/ar/pq-apps#features' },
            { title: 'System Prompt مقابل User Prompt: ما الفرق؟', url: '/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
            { title: 'اختبار التعليمات وتحسينها', url: '/ar/prompt-engineering/best-prompt-testing-evaluation-tools' },
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر والقراءات الإضافية',
          items: [
            { title: 'دليل هندسة التعليمات من OpenAI', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
            { title: 'Anthropic: نظرة عامة على هندسة التعليمات', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
            { title: 'Lilian Weng: هندسة التعليمات (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
            { title: 'Google DeepMind: استراتيجيات التعليمات', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'مساعدة Notion: إقامة البيانات', url: 'https://www.notion.com/help/data-residency' },
            { title: 'دعم Airtable: إقامة البيانات', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-pt.webp',
      title: 'Como construir uma biblioteca de prompts: modelo de 8 campos, governança e guia de adoção para equipes',
      intro: 'Uma biblioteca de prompts é uma coleção de instruções testadas para toda a equipe. Bem construída, cada entrada funciona como uma pequena ferramenta: pegue-a, adapte as entradas e obtenha resultados consistentes.',
      publishDate: '2026-03-24',
      readTime: '10 min de leitura',
      seoTitle: 'Biblioteca de prompts: modelos de IA reutilizáveis para equipes',
      metaDescription: 'Crie uma biblioteca de prompts compartilhada com metadados, governança Rascunho→Aprovado e revisão mensal. Inclui modelo, exemplo e guia de adoção para equipes.',
      ogDescription: 'Pare de perder bons prompts em chats privados. Construa uma biblioteca de prompts para equipes com modelos estruturados, controle de versão e governança leve — para que todos possam reutilizar o que funciona.',
      twitterDescription: 'Biblioteca de prompts = caixa de receitas para IA. Modelo de 8 campos, guia passo a passo, comparação de armazenamento e governança que não mata a adoção.',
      educationalLevel: 'Beginner',
      audience: 'Líderes de equipe e profissionais que adotam ferramentas de IA',
      leadAnswerBlock: '**Uma biblioteca de prompts é uma coleção compartilhada de prompts testados com metadados estruturados — título, entradas, formato de saída esperado, responsável e versão — para que sua equipe possa reutilizar instruções que funcionam em vez de começar do zero a cada vez.**',
      quickFacts: [
        '8 campos de metadados recomendados por entrada de prompt (título, objetivo, corpo, entradas, orientação de modelo, formato de saída, tags, responsável/versão)',
        'Comece com 5–10 prompts reais do trabalho diário — 1 a 2 semanas de coleta',
        'Revisão mensal para achar prompts sem uso ou desatualizados e marcá-los como Obsoletos',
        '10 prompts aprovados são um primeiro marco prático para uma biblioteca compartilhada',
        'Rascunho → Aprovado → Obsoleto: ciclo de vida de 3 estados mantém a qualidade alta',
      ],
      toc: [
        { label: 'O que é uma biblioteca de prompts?', anchor: '#what-is-a-prompt-library' },
        { label: 'Por que construir uma biblioteca de prompts?', anchor: '#why-build-a-prompt-library' },
        { label: 'O que armazenar para cada prompt', anchor: '#what-to-store' },
        { label: 'Como construir passo a passo', anchor: '#how-to-build' },
        { label: 'Modelos por equipe', anchor: '#reusable-templates-by-team' },
        { label: 'Nomear e etiquetar', anchor: '#name-tag-document' },
        { label: 'Onde armazenar', anchor: '#where-to-store' },
        { label: 'Como comparar as opções de armazenamento?', anchor: '#storage-options-comparison' },
        { label: 'Níveis de maturidade', anchor: '#maturity-levels' },
        { label: 'Versões e qualidade', anchor: '#versioning' },
        { label: 'Erros comuns', anchor: '#common-mistakes' },
        { label: 'Considerações regionais', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            'Uma biblioteca de prompts é um repositório estruturado com metadados, não apenas uma lista de prompts interessantes que você encontra online.',
            'Cada entrada precisa de título, corpo do prompt, entradas, formato de saída, tags, responsável e versão — para que qualquer pessoa na sua equipe possa usá-la de forma confiável.',
            'Construa de baixo para cima: primeiro colete prompts reais do trabalho diário, depois normalize-os em um modelo comum.',
            'Organize por tarefa ou função (ex: resumir, revisão de código, planejar), não por modelo; os detalhes do modelo vão nos metadados.',
            'A governança leve mantém a qualidade alta: marque prompts como Rascunho → Aprovado → Obsoleto; nunca remova prompts que funcionam sem marcá-los como Obsoletos primeiro.',
            'Versione explicitamente (v1.0, v1.1) com notas de alteração de uma linha; mantenha versões anteriores acessíveis para reversão.',
            'Cadência de revisão mensal: retire prompts de baixo uso e promova os melhorados à medida que os padrões de modelo evoluem.',
          ],
        },
        whatIsLibrary: {
          id: 'what-is-a-prompt-library',
          title: 'O que é uma biblioteca de prompts (e o que não é)?',
          content: [
            '**Uma biblioteca de prompts é um repositório estruturado de prompts, cada um com um propósito definido, entradas e saída esperada; não é apenas uma longa lista de prompts interessantes copiados da internet.**',
            'Cada entrada deve ser lida mais como uma pequena ferramenta do que como um trecho de texto. Pense nisso como um cartão de receita: uma pessoa testa o modelo de prompt com 3–5 entradas reais, documenta o que funciona e publica para a equipe. Um registro de prompt útil normalmente inclui:. Veja também: [Como otimizar prompts](/pt/prompt-engineering/fundamentals-of-prompt-optimization).',
          ],
          items: [
            'Um título claro ("Resumir entrevistas com partes interessadas em riscos e ações").',
            'Um caso de uso de uma linha (qual problema resolve).',
            'O corpo completo do prompt, incluindo marcadores de posição para as entradas.',
            'Entradas necessárias (ex: transcrição, história de usuário, diff de Git).',
            'Modelo recomendado / parâmetros se relevante.',
            'Formato de saída esperado (e-mail, JSON, marcadores, tabela).',
            'Tags (ex: #pesquisa, #marketing, #suporte, #revisão-de-código).',
            'Responsável e uma versão simples ("v1.2 – atualizado para novo modelo").',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Uma biblioteca de prompts armazena instruções testadas como ativos estruturados e reutilizáveis com metadados suficientes para que qualquer membro da equipe possa reproduzir resultados sem o autor original.' },
          ],
        },
        libraryAsset: {
          content: [
            'Isso transforma cada prompt em um ativo reutilizável que outra pessoa pode pegar e usar com explicação mínima.',
          ],
        },
        whyBuildOne: {
          id: 'why-build-a-prompt-library',
          title: 'Por que sua equipe deveria construir uma biblioteca de prompts?',
          content: [
            '**Uma biblioteca de prompts economiza tempo, reduz a variabilidade entre pessoas e oferece um lugar seguro para refinar prompts em vez de perdê-los em registros de chat privados.**',
            'Quando um colega descobre a abordagem correta de chain-of-thought para uma tarefa, esse conhecimento desaparece sem uma biblioteca. Com uma, ele se acumula. Benefícios típicos:. Veja também: [Chain-of-Thought Prompting](/pt/prompt-engineering/chain-of-thought-prompting).',
          ],
          items: [
            'Velocidade: as pessoas começam a partir de um modelo testado, não de uma caixa em branco.',
            'Consistência: tarefas similares (resumos, briefings, revisões de código) seguem padrões, tom e estrutura consistentes.',
            'Qualidade: os prompts melhoram com o tempo à medida que você registra o que funciona e retira o que não funciona.',
            'Integração: novos colegas podem navegar pelos exemplos e ser produtivos rapidamente em vez de adivinhar como "falar com a IA".',
            'Governança: áreas sensíveis (jurídico, RH, finanças, conformidade) usam prompts revisados em vez de instruções ad hoc.',
          ],
        },
        sharedSystem: {
          content: [
            'Em vez de cada pessoa manter um estoque privado de prompts em anotações, você acaba com um sistema compartilhado que representa como sua organização realmente quer usar a IA.',
          ],
        },
        whatToStore: {
          id: 'what-to-store',
          title: 'O que você deve armazenar para cada prompt?',
          content: [
            '**Cada prompt deve capturar contexto suficiente para que outra pessoa possa reproduzir seus resultados de forma confiável, mesmo meses depois.**',
            'Um esquema prático:',
          ],
        },
        schemaBreakdown: {
          items: [
            'Título: Curto, orientado a tarefas (ex: "Notas de reunião – lista de ações", "Classificador de triagem de relatórios de bugs").',
            'Objetivo / descrição: Uma ou duas frases explicando o que faz.',
            'Corpo do prompt: O texto completo da instrução, com marcadores de posição como <COLAR_NOTAS_AQUI> e qualquer orientação de estilo de sistema.',
            'Entradas: O que o usuário deve fornecer (ex: "Transcrição do Zoom", "Lista de tickets do Jira").',
            'Orientação de modelo: Modelos e configurações recomendados se importante.',
            'Formato de saída: Por exemplo, "Lista de marcadores em Markdown", "Tabela de 2 colunas" ou "Array JSON válido".',
            'Tags / categoria: Por exemplo, #resumo, #planejamento, #análise, mais tags funcionais.',
            'Responsável / versão / última atualização: Quem mantém, string de versão e data da última alteração.',
          ],
          promptExamples: [
            {
              badLabel: 'Prompt sem estrutura (não pronto para biblioteca)',
              bad: 'Resuma esta reunião',
              goodLabel: 'Prompt estruturado com marcadores de posição (pronto para biblioteca)',
              good: `Você é um gerente de projeto sênior. Resuma a seguinte transcrição de reunião em:\n1. Decisões principais (3–5 marcadores)\n2. Itens de ação — cada um com nome do responsável e prazo\n3. Questões abertas que precisam de acompanhamento\n\nFormato de saída: Markdown. Mantenha cada seção abaixo de 100 palavras.\n\nTranscrição:\n<COLAR_TRANSCRIÇÃO_AQUI>`,
            },
          ],
        },
        optionalFields: {
          content: [
            'Opcional mas valioso:',
          ],
          items: [
            'Exemplo de entrada e saída: Uma entrada realista e uma boa saída para que os usuários possam avaliar a adequação de uma vez.',
          ],
        },
        howToStart: {
          id: 'how-to-build',
          title: 'Como você constrói uma biblioteca de prompts passo a passo?',
          content: [
            '**A maneira mais rápida de construir uma biblioteca de prompts utilizável é coletar prompts reais do trabalho diário, normalizá-los em um modelo comum e depois adicionar governança leve.**',
            'Uma abordagem prática:',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Pense nisso como uma caixa de receitas: uma pessoa testa uma receita, escreve com ingredientes e passos exatos, e agora toda a equipe pode cozinhar o mesmo prato — mesmo que o cozinheiro original esteja de férias.' },
          ],
          numberedItems: [
            'Comece com casos de uso reais e de alto valor: Escolha 3–5 tarefas repetitivas onde a IA já ajuda (resumos de reuniões, respostas de suporte, comentários de revisão de código, rascunhos de campanha).',
            'Capture os prompts que já funcionam: Durante uma a duas semanas, sempre que obtiver um ótimo resultado, salve-o em uma seção de "caixa de entrada". Concentre-se apenas em prompts usados mais de uma vez com saída consistentemente boa.',
            'Normalize em um modelo padrão: Reescreva cada bom prompt com título claro, objetivo, corpo do prompt, marcadores de posição, tags, responsável e versão. Veja também: [Controle a saída](/pt/prompt-engineering/control-the-output).',
            'Organize por tarefa, não por modelo: Agrupe os prompts pelo que eles ajudam você a fazer (resumir, planejar, analisar, gerar, revisar código). Os detalhes do modelo pertencem aos metadados.',
            'Adicione responsabilidade e revisão mínima: Atribua uma pessoa responsável por cada categoria. Ela revisa prompts novos ou alterados rapidamente quanto à clareza e adequação antes de marcá-los como "Aprovado".',
            'Revise e pode regularmente: Em uma cadência mensal, observe os padrões de uso, prompts raramente usados e lugares onde as pessoas continuam editando o mesmo prompt ad hoc.',
          ],
        },
        timelyRefinement: {
          content: [
            'Com o tempo, isso transforma instruções dispersas em um kit de ferramentas curado que reflete como sua equipe realmente trabalha.',
          ],
        },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'Como são os modelos de prompt reutilizáveis para equipes diferentes?',
          content: ['**Um modelo de equipe reutilizável mantém fixas as regras da tarefa e deixa poucos campos nomeados para o que muda a cada vez.** Os esboços abaixo são pontos de partida, não resultados testados. Coloque-os onde as pessoas já digitam, para que reutilizar dê menos trabalho que reescrever.'],
          columns: ['Equipe ou uso', 'Parte fixa', 'Campos a preencher'],
          rows: [
            { 'Equipe ou uso': 'Conteúdo e marketing', 'Parte fixa': 'Voz da marca, regras de público, alegações proibidas, formato', 'Campos a preencher': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { 'Equipe ou uso': 'Jurídico', 'Parte fixa': 'Checklist de revisão, estilo da casa, regra "sinalize, não decida"', 'Campos a preencher': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { 'Equipe ou uso': 'Visuais de marca', 'Parte fixa': 'Paleta com códigos hex, iluminação, ângulo de câmera, fundo', 'Campos a preencher': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { 'Equipe ou uso': 'Texto para 3D', 'Parte fixa': 'Estilo, limite de polígonos, formato de exportação, restrições', 'Campos a preencher': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { 'Equipe ou uso': 'RH, finanças, suporte', 'Parte fixa': 'Tom, regra de escalonamento, dados que não se deve colar', 'Campos a preencher': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'Conteúdo sensível precisa de uma pessoa', text: 'Rascunhos jurídicos, de RH e de finanças precisam ser revisados por uma pessoa qualificada antes de alguém confiar neles. O modelo padroniza o pedido, não a exatidão da resposta.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'Como nomear, etiquetar e documentar prompts para reutilização entre equipes?',
          content: ['**Use um único padrão de nomes, uma lista curta e fixa de tags e as mesmas poucas anotações em cada entrada, para que pessoas de outras equipes encontrem um prompt e confiem nele.**'],
          items: [
            'Nome: tarefa, resultado e versão, por exemplo `meeting-notes-action-list-v1.2`. Evite nomes como "melhor prompt".',
            'Tags: combinem uma lista pequena, como tarefa, equipe, idioma e sensibilidade dos dados. Crie tags novas de propósito, não no improviso.',
            'Documentação: objetivo em uma linha, entradas, exemplo, modelos testados, data do último teste, responsável e nota de alteração.',
            'Bibliotecas multilíngues: um registro por idioma sob um ID comum, com resultados de teste anotados por idioma, sem misturar.',
            'Tags com IA: deixe um modelo sugerir apenas tags da sua lista fixa e peça a confirmação do responsável.',
          ],
        },
        whereToStore: {
          id: 'where-to-store',
          title: 'Onde você deve armazenar uma biblioteca de prompts?',
          content: [
            '**Você pode implementar uma biblioteca de prompts em qualquer coisa, desde um repositório Git até uma lista compartilhada; o importante são os campos pesquisáveis, a edição fácil e algum histórico de alterações.**',
          ],
        },
        storageOptions: {
          content: ['Opções comuns e eficazes:'],
          items: [
            'Arquivos Markdown em um repositório: Um arquivo por categoria, metadados em blocos frontmatter. Benefícios: controle de versão, revisão de código, diffs, branches.',
            'Tabelas ou listas (Notion, Airtable, Sheets): Colunas para título, prompt, categoria, tags, modelo, responsável, status. Fácil de filtrar e pesquisar para usuários não técnicos.',
            'Ferramentas dedicadas de gestão de prompts: Muitas vezes adicionam execução com um clique, análises por prompt e controle de acesso. Úteis para muitos usuários não técnicos e governança rigorosa.',
          ],
        },
        structureApproach: {
          content: [
            'Para estrutura, um híbrido simples funciona bem:',
          ],
          items: [
            'Categorias por função: Marketing, Vendas, Suporte, Produto, Engenharia, Operações.',
            'Subcategorias ou tags por tarefa: resumir, planejar, reescrever, analisar, classificar, gerar-código, revisar-código.',
            'Status: Rascunho, Aprovado, Obsoleto.',
          ],
        },
        structureFlexibility: {
          content: [
            'As categorias dão estrutura; as tags a mantêm flexível à medida que seu uso evolui.',
          ],
        },
        storageTable: {
          id: 'storage-options-comparison',
          title: 'Como se comparam as opções de armazenamento?',
          columns: ['Ferramenta/Formato', 'Melhor para', 'Controle de versão', 'Pesquisa', 'Governança'],
          rows: [
            { 'Ferramenta/Formato': 'Arquivos Markdown no Git', 'Melhor para': 'Equipes de engenharia, fluxos de trabalho de revisão de código', 'Controle de versão': '✓ Nativo', 'Pesquisa': '✓ Ferramentas CLI', 'Governança': '✓ Revisões de PR' },
            { 'Ferramenta/Formato': 'Notion / Airtable / Sheets', 'Melhor para': 'Equipes mistas, usuários não técnicos', 'Controle de versão': '✓ Histórico limitado', 'Pesquisa': '✓ Filtros de texto completo', 'Governança': '✓ Permissões e funções' },
            { 'Ferramenta/Formato': 'Plataformas de gestão de prompts (ex: PromptHub)', 'Melhor para': 'Equipes que precisam de acesso compartilhado e versões', 'Controle de versão': '✓ Geralmente incluído', 'Pesquisa': '✓ Geralmente tags e metadados', 'Governança': '✓ Varia por produto e plano' },
          ],
          tableFormat: true,
        },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'Níveis de maturidade da biblioteca de prompts',
          content: [
            'À medida que sua organização cresce, sua biblioteca de prompts amadurece por estágios previsíveis. Uma primeira meta razoável é o Nível 2.',
          ],
          columns: ['Nível de maturidade', 'Entradas', 'Governança', 'Ferramentas', 'Tamanho da equipe'],
          rows: [
            { 'Nível de maturidade': 'Nível 0: Ad hoc', 'Entradas': '0', 'Governança': 'Nenhuma — prompts em chats privados', 'Ferramentas': 'Histórico de chat', 'Tamanho da equipe': '1 pessoa' },
            { 'Nível de maturidade': 'Nível 1: Coleção', 'Entradas': '5–10', 'Governança': 'Documento compartilhado, sem revisão', 'Ferramentas': 'Google Doc / página do Notion', 'Tamanho da equipe': '2–5 pessoas' },
            { 'Nível de maturidade': 'Nível 2: Estruturado', 'Entradas': '10–30', 'Governança': 'Status Rascunho/Aprovado, responsável atribuído', 'Ferramentas': 'Notion/Airtable com campos', 'Tamanho da equipe': '5–15 pessoas' },
            { 'Nível de maturidade': 'Nível 3: Gerenciado', 'Entradas': '30–100', 'Governança': 'Controle de versão, revisões mensais, casos de teste', 'Ferramentas': 'Repositório Git ou ferramenta dedicada', 'Tamanho da equipe': '15–50 pessoas' },
            { 'Nível de maturidade': 'Nível 4: Produto', 'Entradas': '100+', 'Governança': 'Fluxos de aprovação, análises, reversão', 'Ferramentas': 'Plataforma dedicada (PromptHub)', 'Tamanho da equipe': '50+ pessoas' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'Onde o PromptQuorum entra em uma biblioteca de prompts?',
          content: [
            'O PromptQuorum é uma ferramenta no navegador que envia um mesmo prompt a vários modelos de IA para você comparar as respostas; suas chaves de API ficam no navegador. Use-o para testar um prompt da biblioteca antes de marcá-lo como Aprovado e registre na entrada qual modelo lidou melhor com ele. Mantenha a biblioteca em si, com responsáveis, funções e aprovações, no seu repositório, tabela ou plataforma de gestão de prompts.',
          ],
        },
        versioning: {
          id: 'versioning',
          title: 'Como você versiona prompts e mantém a qualidade?',
          content: [
            '**Sem versões e testes básicos, uma biblioteca de prompts se transforma em uma gaveta de lixo; com governança leve, ela se torna um produto interno confiável.**',
            'Os principais modelos de IA atualizam periodicamente seu comportamento de seguimento de instruções, o que significa que prompts escritos para versões anteriores podem precisar de ajuste para versões mais novas. Hábitos práticos:',
          ],
          items: [
            'Versione prompts explicitamente: Use um esquema simples como v1.0 – v1.1. Adicione uma nota de alteração de uma linha (ex: "v1.1 – adicionado formato de saída JSON; reduzidas alucinações para datas").',
            'Anexe casos de teste a prompts importantes: Para prompts de alto impacto, mantenha 3–5 entradas de teste e padrões de saída esperados. Após editar ou alterar modelos, execute esses testes. Veja também: [Como testar prompts entre modelos](/pt/prompt-engineering/how-to-test-prompts-across-models).',
            'Rastreie uso e feedback: Até mesmo um simples sistema de "estrelas" ou comentário ajuda a ver quais prompts funcionam e quais precisam de atenção.',
            'Planeje para reversão: Sempre mantenha a versão anterior acessível para que você possa reverter se necessário.',
            'Retire prompts intencionalmente: Quando um prompt estiver desatualizado, marque-o como Obsoleto e explique o motivo, para que as pessoas saibam não usá-lo.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Quais são os erros comuns ao construir uma biblioteca de prompts?',
          mistakes: [
            { mistake: 'Armazenar prompts em anotações pessoais ou registros de chat privados.', problem: 'O conhecimento fica isolado; outros não conseguem encontrar ou reutilizar o que você descobriu. Novos colegas reconstroem os mesmos prompts do zero.', fix: 'Use um sistema compartilhado e pesquisável (repositório Git, Airtable, ferramenta dedicada). Trate-o como um ativo da equipe, não como anotações pessoais.' },
            { mistake: 'Escrever prompts sem marcadores de posição de entrada (ex: codificar nomes ou números específicos).', problem: 'Os prompts não são reutilizáveis; você tem que editar o prompt inteiro a cada vez em vez de trocar as entradas.', fix: 'Sempre marque as partes dinâmicas como `<NOME_DO_MARCADOR>` ou `[VARIÁVEL]`. Torne o prompt um modelo, não uma instrução única.' },
            { mistake: 'Excesso de engenharia na governança no lançamento (fluxos de aprovação elaborados, comitês diretivos).', problem: 'A sobrecarga mata a adoção; as pessoas voltam a prompts pessoais em vez de contribuir para a biblioteca.', fix: 'Comece simples: apenas Rascunho e Aprovado. Adicione processo apenas quando sua equipe > 5 ou quando áreas sensíveis (jurídico, RH) precisarem.' },
            { mistake: 'Pular o histórico de versões — sem notas de alteração ou versões anteriores mantidas.', problem: 'Quando um novo modelo quebra um prompt, você não consegue reverter facilmente ou entender o que mudou.', fix: 'Adicione notas de alteração de uma linha por versão (ex: "v1.2 – atualizado para nova versão do modelo, removida substituição de temperatura"). Mantenha versões anteriores acessíveis.' },
            { mistake: 'Nunca retirar prompts obsoletos — a biblioteca cresce com peso morto.', problem: 'É mais difícil encontrar prompts úteis; não está claro quais versões estão realmente sendo mantidas.', fix: 'Marque prompts desatualizados como Obsoletos com um motivo. Remova-os das visualizações padrão; arquive-os para trilhas de auditoria.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'Há considerações regionais ou de conformidade?',
          content: [
            'Estas são informações gerais, não aconselhamento jurídico; confirme suas obrigações com o responsável por privacidade ou um advogado.',
            '**Os requisitos de residência de dados e conformidade afetam onde e como você armazena prompts, especialmente quando os corpos dos prompts incluem dados confidenciais de clientes como marcadores de posição.**',
            'As principais restrições por região:',
          ],
          items: [
            'Brasil / LGPD: se os modelos incluem ou citam dados pessoais, a ferramenta de armazenamento precisa atender à LGPD. Verifique onde os dados ficam: a residência na UE, por exemplo, exige o plano Enterprise no Notion e o Enterprise Scale no Airtable.',
            'Avaliação de fornecedores nos EUA: se clientes exigirem garantias, peça a cada fornecedor o relatório SOC 2 Tipo II atual. É um relatório de auditoria, não uma certificação, e o escopo varia por fornecedor e plano.',
            'Setores regulamentados (saúde, finanças, jurídico): System prompts que incluem identificadores de pacientes ou registros financeiros devem permanecer em sua própria infraestrutura. Use armazenamento baseado em Git ou uma opção auto-hospedada.',
            'Dica: Separe prompts sensíveis (os que aceitam dados pessoais como entradas) de prompts de uso geral. Aplique controles de acesso mais rígidos e retenção mais curta ao grupo sensível.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que é uma biblioteca de prompts?', a: 'Uma biblioteca de prompts é uma coleção estruturada de prompts testados com metadados (entradas, orientação de modelo, saída esperada, versão, responsável). Ao contrário de uma lista de prompts da internet, uma biblioteca de prompts é um produto interno que sua equipe mantém e reutiliza para consistência e velocidade.' },
            { q: 'Quando uma equipe deve usar uma biblioteca de prompts em vez de anotações pessoais?', a: 'Assim que você tiver 3+ membros na equipe e 2+ prompts que usa mais de uma vez. Anotações pessoais funcionam para uma pessoa; bibliotecas funcionam para equipes. Uma biblioteca reduz o tempo de configuração, integra pessoas mais rapidamente e evita trabalho duplicado.' },
            { q: 'Quanto tempo leva para construir uma biblioteca de prompts utilizável do zero?', a: 'Comece pequeno: 1–2 semanas para coletar 5–10 prompts reais do trabalho diário, normalizá-los em um modelo e carregá-los em um sistema compartilhado. Depois cresça ao longo dos meses.' },
            { q: 'Como faço para que minha equipe realmente contribua para uma biblioteca de prompts compartilhada?', a: 'Torne a contribuição fácil e sem atrito. Comece com 3–5 prompts campeões que você mesmo cria. Mantenha a aprovação leve. Mostre vitórias. Nunca torne a contribuição obrigatória; torne-a o caminho de menor resistência.' },
            { q: 'Uma biblioteca de prompts é o mesmo que um system prompt?', a: 'Não. Um system prompt é uma instrução persistente única para uma conversa. Uma biblioteca de prompts é uma coleção de prompts compartilhada em sua equipe para muitos casos de uso.' },
            { q: 'Com que frequência devemos revisar e podar uma biblioteca de prompts?', a: 'Mensalmente no mínimo. Procure prompts que ninguém usa e oportunidades de consolidar. Marque prompts não utilizados como Obsoletos; retire-os após 3 meses de inatividade.' },
            { q: 'Como você lida com prompts que funcionam em um modelo mas não em outro?', a: 'Marque cada prompt com os modelos testados nos metadados. Quando um prompt falha em um novo modelo, crie uma variante em vez de forçar um prompt a funcionar em todo lugar.' },
            { q: 'Qual é a diferença entre uma biblioteca de prompts e uma plataforma de gestão de prompts?', a: 'Uma biblioteca de prompts é uma coleção de registros de prompts estruturados. Uma plataforma de gestão de prompts adiciona execução, análises e controle de versão sobre o conceito de biblioteca. Comece com uma biblioteca simples.' },
            { q: 'Uma biblioteca de prompts pode conter dados pessoais?', a: 'Não armazene dados pessoais reais; use marcadores como <CUSTOMER_NAME>. Se ainda assim as entradas ou os exemplos de saída tiverem dados pessoais, a lei de proteção de dados (como a LGPD) vale para a ferramenta de armazenamento; revise contrato e configurações com o responsável por privacidade.' },
            { q: 'Podemos rodar prompts sensíveis com um modelo local?', a: 'Sim. Uma entrada é texto, então o mesmo modelo de prompt pode rodar em um modelo local, por exemplo com Ollama ou LM Studio. Teste de novo nesse modelo; onde a biblioteca fica armazenada é outra decisão.' },
            { q: 'Que ferramenta permite a uma equipe inteira reutilizar um prompt que funcionou?', a: 'Serve qualquer repositório compartilhado, pesquisável e com histórico: um repositório Git, uma tabela no Notion ou Airtable, ou uma plataforma de gestão de prompts como o PromptHub. Escolha onde a equipe já trabalha e adicione responsável e versão a cada prompt.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            { title: 'Fundamentos de prompt engineering', url: '/pt/prompt-engineering/fundamentals-of-prompt-optimization' },
            { title: 'Few-Shot Prompting: melhore seus prompts com exemplos', url: '/pt/prompt-engineering/zero-shot-vs-few-shot' },
            { title: 'Chain-of-Thought Prompting: raciocínio passo a passo', url: '/pt/prompt-engineering/chain-of-thought-prompting' },
            { title: 'PromptQuorum: recursos', url: '/pt/pq-apps#features' },
            { title: 'System Prompt vs. User Prompt: qual é a diferença?', url: '/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
            { title: 'Testes e otimização de prompts', url: '/pt/prompt-engineering/best-prompt-testing-evaluation-tools' },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes e leituras adicionais',
          items: [
            { title: 'Guia de prompt engineering da OpenAI', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
            { title: 'Anthropic: visão geral de prompt engineering', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
            { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
            { title: 'Google DeepMind: Estratégias de prompting', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Ajuda do Notion: residência de dados', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Suporte do Airtable: residência de dados', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
          ],
        },
      },
    },
    fr: {
  theme: 'Fondamentaux',
  designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-fr.webp',
  title: 'Créer une bibliothèque de prompts qui fait gagner du temps',
  intro: 'Une bibliothèque de prompts est une collection d\'instructions testées avec métadonnées que votre équipe partage et améliore ensemble. Bien construite, elle raccourcit la préparation, facilite l\'intégration et évite que les bons prompts se perdent dans des notes personnelles. Ce cadre en 6 étapes montre comment construire une bibliothèque que votre équipe utilise réellement.',
  seoTitle: 'Créer une bibliothèque de prompts : modèles IA réutilisables',
  metaDescription: 'Créez une bibliothèque de prompts avec métadonnées, versionnage et gouvernance d\'équipe. Réutilisez des prompts IA testés sur tous vos projets. Guide étape par étape.',
  ogDescription: 'Votre équipe réécrit les mêmes prompts IA chaque jour. Une bibliothèque partagée avec des modèles testés, un propriétaire clair et un contrôle de version résout ce problème.',
  twitterDescription: 'Bibliothèque de prompts → modèles testés → résultats IA cohérents. Construisez la vôtre en une semaine. Guide complet inclus.',
  publishDate: '2026-03-24',
  dateModified: '2026-12-13',
  readTime: '10 min de lecture',
  educationalLevel: 'Beginner',
  audience: 'Responsables d\'équipes et praticiens adoptant les outils IA',
  leadAnswerBlock: 'Une bibliothèque de prompts est une collection structurée et consultable de prompts avec métadonnées — pas juste une liste. Elle fait gagner du temps de préparation et facilite l\'intégration. Ce cadre montre les 6 étapes pour lancer une bibliothèque que votre équipe utilise vraiment.',
  quickFacts: [
    'Une bibliothèque de prompts évite de réinventer chaque prompt.',
    'Chaque prompt a besoin au minimum : titre, contenu, variables d\'entrée, format de sortie attendu, étiquettes, propriétaire, version.',
    'La meilleure structure : par tâche/fonction (non par modèle) ; les détails du modèle vont dans les métadonnées.',
    'Une gouvernance légère (Brouillon → Approuvé → Déprécié) prévient la dérive de qualité et garde la bibliothèque utile.',
    'La versioning est critique : v1.0, v1.1 avec notes de changement ; le retour en arrière doit être possible.',
  ],
  toc: [
    { label: 'Qu\'est-ce qu\'une bibliothèque de prompts ?', anchor: 'what-is-library' },
    { label: 'Pourquoi votre équipe devrait-elle en créer une ?', anchor: 'why-build-one' },
    { label: 'Qu\'est-ce qu\'il faut stocker ?', anchor: 'what-to-store' },
    { label: 'Comment commencer ?', anchor: 'how-to-start' },
    { label: 'Modèles par équipe', anchor: 'reusable-templates-by-team' },
    { label: 'Nommer et étiqueter', anchor: 'name-tag-document' },
    { label: 'Niveaux de maturité', anchor: 'maturity-levels' },
    { label: 'Versioning et contrôle de qualité', anchor: 'versioning' },
    { label: 'Où stocker ?', anchor: 'where-to-store' },
    { label: 'Erreurs courantes', anchor: 'common-mistakes' },
    { label: 'Considérations régionales et conformité', anchor: 'regional-considerations' },
    { label: 'Questions fréquemment posées', anchor: 'faq-section' },
    { label: 'Lectures complémentaires', anchor: 'related-reading' },
  ],
  sections: {
    tldr: {
      isTldr: true,
      items: [
        'Bibliothèque de prompts = dépôt structuré avec métadonnées, pas juste une liste',
        'Chaque entrée a besoin : titre, contenu, variables d\'entrée, format de sortie, étiquettes, propriétaire, version',
        'Construisez de bas en haut : rassemblez d\'abord les vrais prompts, puis normalisez-les en templates',
        'Organisez par tâche/fonction (pas par modèle) ; les détails du modèle vont dans les métadonnées',
        'Gouvernance légère (Brouillon → Approuvé → Déprécié) prévient la dérive de qualité',
        'Versionnez explicitement (v1.0, v1.1) avec notes de changement ; le retour arrière doit être possible',
        'Examens mensuels : retirer les prompts peu utilisés, promouvoir les versions améliorées',
      ],
    },
    whatIsLibrary: {
      id: 'what-is-library',
      title: 'Qu\'est-ce qu\'une bibliothèque de prompts ?',
      content: [
        'Une bibliothèque de prompts est une collection structurée et consultable de prompts que votre équipe gère comme une source unique de vérité. Chaque prompt est un enregistrement avec métadonnées (titre, propriétaire, version, étiquettes, modèles testés), pas juste du texte dans un document.',
        'La bibliothèque vit quelque part — dans un repo Git, une base de données Notion, Airtable, une Google Sheet ou une plateforme de gestion de prompts comme PromptHub. L\'important : elle est consultable, versionnée et partagée avec l\'accès de l\'équipe. Voir aussi : [Fondamentaux de l\'optimisation des prompts](/fr/prompt-engineering/fundamentals-of-prompt-optimization).',
        'L\'objectif : votre équipe gagne du temps (les prompts ne sont pas réinventés), intègre plus vite (les nouveaux arrivants utilisent les meilleurs prompts au lieu de commencer à zéro), et évite la dérive de qualité (les mauvais prompts sont éliminés, les bons sont améliorés).',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Pas juste une liste',
          text: 'Une collection de prompts dans un message Slack ou un Google Doc est un début — mais pas une vraie bibliothèque. Une bibliothèque est consultable, versionnée et a des métadonnées.',
        },
      ],
    },
    libraryAsset: {
      id: 'library-asset',
      title: 'Pourquoi une bibliothèque de prompts est-elle un atout numérique ?',
      content: 'Une bibliothèque de prompts éprouvée est comme un dépôt de code — un atout de connaissance qui permet la réutilisation, améliore la qualité et accélère l\'intégration. Si la meilleure personne quitte votre équipe, ses meilleurs prompts ne disparaissent pas avec elle.',
    },
    whyBuildOne: {
      id: 'why-build-one',
      title: 'Pourquoi votre équipe devrait-elle en créer une ?',
      items: [
        'Gagnez du temps : un nouveau prompt demande souvent des essais. Une bibliothèque offre un point de départ testé.',
        'Intégrez plus vite : les nouveaux collaborateurs utilisent les meilleurs prompts le premier jour au lieu d\'en inventer.',
        'Contrôle de qualité : les mauvais prompts sont rejetés, les bons sont améliorés. La qualité s\'améliore continuellement.',
        'Retenez la connaissance : quand quelqu\'un quitte, ses meilleurs prompts restent.',
        'Testez A/B : comparez les versions (v1.0 vs v1.1), voyez laquelle fonctionne mieux.',
        'Simplifiez les comparaisons : testez le même prompt sur plusieurs modèles et notez lequel convient le mieux.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Sans bibliothèque : le chaos au scale',
          text: 'Sans bibliothèque, les risques sont : double travail (chacun réinvente le même prompt), dérive de qualité (les mauvais prompts circulent), intégration lente (les nouveaux n\'ont aucun point de départ).',
        },
      ],
    },
    sharedSystem: {
      id: 'shared-system',
      title: 'Une bibliothèque de prompts est un système que l\'équipe partage',
      content: 'L\'important : ce n\'est pas imposé de haut en bas, c\'est construit de bas en haut. Votre équipe fournit les vrais prompts. Vous les normalisez et les gérez ensemble. La gouvernance est légère — juste assez de structure pour éviter le chaos, pas assez pour que les contributions soient impossibles.',
    },
    whatToStore: {
      id: 'what-to-store',
      title: 'Qu\'est-ce qu\'il faut stocker dans une bibliothèque de prompts ?',
      content: 'Pas tous les prompts que quelqu\'un a jamais écrits — uniquement les prompts réutilisables qui génèrent des résultats métier.',
      items: [
        'Prompts spécifiques à la tâche : « Résumés de réunion », « Brouillon d\'email », « Code Review », « Q&A Client »',
        'Prompts testés : le prompt doit être testé en production avec des résultats documentés',
        'Prompts d\'équipe : ceux qu\'utilisent plus d\'une personne. Les prompts privés ne sont pas nécessaires (ils restent locaux).',
        'Prompts réutilisables : ceux applicables à différentes entrées (pas un prompt unique pour un seul document).',
      ],
    },
    schemaBreakdown: {
      id: 'schema-breakdown',
      title: 'Qu\'est-ce qui doit être dans chaque entrée de bibliothèque ?',
      items: [
        '**Titre** : court et descriptif (« Meeting Summary v1.1 », pas « My Best Prompt »)',
        '**Objectif** : une phrase sur ce que le prompt doit produire et pour qui',
        '**Contenu** : le texte réel avec des champs (<MEETING_TRANSCRIPT>, <TONE>)',
        '**Entrées** : les valeurs qui changent (<LANGUAGE>, <CUSTOMER_TYPE>, <FORMAT>)',
        '**Modèle conseillé** : modèles testés et limites connues',
        '**Format de sortie** : JSON, Markdown, texte ou liste',
        '**Étiquettes** : catégories de recherche (« sales », « support », « legal »)',
        '**Propriétaire et version** : qui le maintient, puis v1.0, v1.1 avec note de changement',
        'En plus, un **statut** : Brouillon, Approuvé, Déprécié',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Stockez les entrées comme placeholders',
          text: 'Utilisez toujours `<VARIABLE>` et non de vraies données dans le contenu du prompt. Les vraies données ne vont que dans l\'entrée à l\'exécution, pas dans le template.',
        },
      ],
      promptExamples: [
        {
          bad: 'Meeting Summary Prompt\n\nMy meeting with Sarah Johnson on March 24 was about Q2 budget planning. Here\'s what happened: ....',
          good: 'Meeting Summary (v1.1 – Claude)\n\nInput: <MEETING_TRANSCRIPT>\nOutput: JSON with {summary: string, action_items: string[], duration_minutes: number}\n\nPrompt: Résumez la réunion suivante...',
          badLabel: '❌ Données personnelles dans le contenu, pas de structure, pas de variables',
          goodLabel: '✅ Placeholders, format clair, versionné, spécifique au modèle',
        },
      ],
    },
    optionalFields: {
      id: 'optional-fields',
      title: 'Champs optionnels (à ajouter plus tard)',
      content: 'Commencez avec les 8 champs : titre, objectif, contenu, entrées, modèle conseillé, format de sortie, étiquettes et propriétaire/version. Vous pourrez ajouter plus tard :',
      items: [
        '**Notes de coût** : coût par appel mesuré par vos soins, avec le modèle et la date',
        '**Métriques de performance** : « Latence : <2 secondes », « Nombre de tokens : ~500 »',
        '**Leçons apprises** : « Few-shot testé — n\'améliore pas la précision pour cette tâche »',
        '**Dépendances** : « Needs retrieval_context input (from RAG system) »',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'Comment commencer : un cadre en 6 étapes',
      numberedItems: [
        {
          title: 'Rassemblez les vrais prompts',
          whyItMatters: 'Demandez à chacun : « Quels sont les 3 meilleurs prompts que vous utilisez régulièrement ? » Rassemblez 10–15 vrais prompts. C\'est votre bibliothèque fondatrice — pas théorique, mais réelle en production.',
        },
        {
          title: 'Normalisez la structure',
          whyItMatters: 'Utilisez les 8 champs (titre, objectif, contenu avec placeholders, entrées, modèle conseillé, format de sortie, étiquettes, propriétaire/version) et ajoutez le statut. Tous les prompts doivent avoir la même structure.',
        },
        {
          title: 'Organisez par tâche',
          whyItMatters: 'Structure : « Ventes » (Brouillon d\'email, Gestion d\'objections, Révision de proposition) au lieu de « Prompts Claude » (chaotique). Les détails du modèle vont dans les métadonnées, pas dans les noms de dossiers.',
        },
        {
          title: 'Introduisez une gouvernance légère',
          whyItMatters: 'Brouillon → Approuvé → Déprécié. Les nouveaux prompts commencent comme Brouillon. Après test + feedback : Approuvé. Anciens : Déprécié (non supprimés). Cela empêche les mauvais prompts d\'entrer en production.',
        },
        {
          title: 'Versionnez explicitement',
          whyItMatters: 'Chaque changement obtient v1.0, v1.1, v2.0 avec une note de changement : « v1.1 : réduction améliorée de l\'hallucination avec 3 exemples au lieu de 1 ». Cela rend le retour arrière facile.',
        },
        {
          title: 'Commencez les examens mensuels',
          whyItMatters: 'Chaque mois : quels prompts sont populaires ? Lesquels n\'ont jamais été utilisés ? Promovez les meilleures versions. Marquez comme Déprécié. Cela garde la bibliothèque utile.',
        },
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'Construire de bas en haut (rassembler les vrais prompts), normaliser, gouverner légèrement, examiner mensuellement.',
        },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Pas trop d\'ingénierie au début',
          text: 'Une Google Sheet suffit pour 1–20 prompts. Passez à Notion, Airtable ou une plateforme de gestion quand vous avez 30+ prompts ou quand vous avez besoin d\'accès API.',
        },
      ],
    },
    timelyRefinement: {
      id: 'timely-refinement',
      title: 'Amélioration continue : la bibliothèque grandit plus fort si vous l\'utilisez',
      content: [
        'La première version de votre bibliothèque est brouillon. La vraie valeur vient de l\'utilisation continue et des améliorations mensuelles.',
        'Après une semaine : quels prompts l\'équipe utilise le plus ? Quels problèmes sont survenus ? Intégrez ce feedback dans vos prochaines versions.',
      ],
    },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'À quoi ressemblent des modèles de prompts réutilisables selon les équipes ?',
          content: ['**Un modèle d’équipe réutilisable fige les règles de la tâche et laisse quelques champs nommés pour ce qui change à chaque fois.** Les trames ci-dessous sont des points de départ, pas des résultats testés. Placez-les là où l’équipe écrit déjà, pour que réutiliser coûte moins que réécrire.'],
          columns: ['Équipe ou usage', 'Partie fixe', 'Champs à remplir'],
          rows: [
            { 'Équipe ou usage': 'Contenu et marketing', 'Partie fixe': 'Ton de marque, règles d’audience, affirmations interdites, format', 'Champs à remplir': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { 'Équipe ou usage': 'Juridique', 'Partie fixe': 'Liste de relecture, style maison, règle « signaler, ne pas trancher »', 'Champs à remplir': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { 'Équipe ou usage': 'Visuels de marque', 'Partie fixe': 'Palette avec codes hex, lumière, angle de vue, règle de fond', 'Champs à remplir': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { 'Équipe ou usage': 'Texte vers 3D', 'Partie fixe': 'Style, budget de polygones, format d’export, contraintes', 'Champs à remplir': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { 'Équipe ou usage': 'RH, finance, support', 'Partie fixe': 'Ton, règle d’escalade, données à ne pas coller', 'Champs à remplir': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: 'Le sensible exige une relecture humaine', text: 'Les brouillons juridiques, RH et financiers doivent être relus par une personne qualifiée avant qu’on s’y fie. Le modèle standardise la demande, pas l’exactitude de la réponse.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'Comment nommer, étiqueter et documenter les prompts pour les réutiliser entre équipes ?',
          content: ['**Un seul modèle de nom, une courte liste fixe d’étiquettes et les mêmes quelques notes sur chaque fiche permettent à d’autres équipes de trouver un prompt et de s’y fier.**'],
          items: [
            'Nom : tâche, résultat et version, par exemple `meeting-notes-action-list-v1.2`. Évitez des noms comme « meilleur prompt ».',
            'Étiquettes : convenez d’une petite liste, par exemple tâche, équipe, langue et sensibilité des données. Ajoutez-en avec méthode.',
            'Documentation : objectif en une ligne, entrées, exemple, modèles testés, date du dernier test, propriétaire et note de changement.',
            'Bibliothèques multilingues : une fiche par langue sous un identifiant commun, résultats de test notés par langue et non mélangés.',
            'Étiquetage assisté par IA : le modèle propose uniquement des étiquettes de votre liste, le propriétaire les valide.',
          ],
        },
    whereToStore: {
      id: 'where-to-store',
      title: 'Où devriez-vous stocker une bibliothèque de prompts ?',
      content: 'Le choix dépend de la taille de l\'équipe, des exigences de gouvernance et de l\'intégration. Il y a 3 options courantes :',
    },
    storageOptions: {
      id: 'storage-options',
      items: [
        '**Markdown dans Git** — meilleur pour équipes <5. Gratuit, versionné, proche du code. Limite : recherche en texte intégral, sans filtres pratiques par champ.',
        '**Notion ou Airtable** — adapté aux équipes de 5–20. Recherche, interface graphique, collaboration simple. Vérifiez les droits et les limites d\'API de votre offre.',
        '**Plateforme de gestion de prompts (p. ex. PromptHub)** — utile pour l\'accès partagé, les versions et l\'accès par API.',
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Commencez petit',
          text: 'Git suffit la première semaine. Passez à Notion, Airtable ou une plateforme de gestion quand votre équipe >5 ou quand vous avez besoin de consultabilité fréquente.',
        },
      ],
    },
    structureApproach: {
      id: 'structure-approach',
      title: 'Structure organisationnelle',
      content: 'Où que vous stockiez : la structure doit être par **tâche/fonction**, pas par modèle.',
      items: [
        '✅ Correct : Ventes → Brouillon d\'email (v1.0 Claude, v1.0 GPT) → Gestion d\'objections (v1.1 Claude)',
        '❌ Incorrect : Claude → Prompts de ventes → Brouillon d\'email',
      ],
    },
    structureFlexibility: {
      id: 'structure-flexibility',
      title: 'Pourquoi tâche plutôt que modèle ?',
      content: 'Si vous organisez par modèle, voici ce qui se passe : à un moment donné, vous voudrez tester un prompt sur un modèle différent. Maintenant vous devez copier le fichier prompt, le renommer, garder les deux versions synchrones. C\'est source d\'erreurs et ennuyeux.',
      items: [
        'Si vous organisez par tâche : « Brouillon d\'email » a des variantes (Claude v1.0, GPT v1.0) comme des entrées claires. Facile à comparer, facile à mettre à jour.',
      ],
    },
    storageTableNote: {
      id: 'storage-table-note',
      title: 'Comparaison des 3 options de stockage',
      callouts: [
        {
          type: 'info',
          label: 'Tableau ci-dessous',
          text: 'Choisissez l\'option de stockage en fonction de la taille de l\'équipe, de la consultabilité et du besoin d\'une API.',
        },
      ],
    },
    storageTable: {
      id: 'storage-table',
      tableFormat: true,
      columns: ['Option', 'Meilleur pour', 'Contrôle de version', 'Recherche', 'Gouvernance'],
      rows: [
        {
          'Option': 'Markdown dans Git',
          'Meilleur pour': 'Équipes <5, ingénierie-proche',
          'Contrôle de version': 'Natif (Git)',
          'Recherche': 'Grep seulement',
          'Gouvernance': 'Manuel (révision PR)',
        },
        {
          'Option': 'Notion / Airtable',
          'Meilleur pour': 'Équipes 5–20, accès non-technique important',
          'Contrôle de version': 'Intégré (mais basique)',
          'Recherche': 'Natif (Tag/Search)',
          'Gouvernance': 'Droits ; journaux d\'audit selon l\'offre',
        },
        {
          'Option': 'Plateforme (p. ex. PromptHub)',
          'Meilleur pour': 'Équipes : accès partagé et versions',
          'Contrôle de version': 'Souvent inclus',
          'Recherche': 'Souvent étiquettes et métadonnées',
          'Gouvernance': 'Selon le produit et l\'offre',
        },
      ],
    },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'Niveaux de maturité d’une bibliothèque de prompts',
          content: ['Une bibliothèque de prompts évolue généralement par étapes. Le niveau 2 est un premier objectif raisonnable ; les niveaux 3 et 4 ne valent la peine que si le volume de prompts et la taille de l’équipe le justifient. Les chiffres sont indicatifs.'],
          columns: ['Niveau', 'Fiches', 'Gouvernance', 'Outils', 'Équipe'],
          rows: [
            { 'Niveau': 'Niveau 0 : au fil de l’eau', 'Fiches': '0', 'Gouvernance': 'Aucune — prompts dans des chats privés', 'Outils': 'Historique de chat', 'Équipe': '1 personne' },
            { 'Niveau': 'Niveau 1 : collection', 'Fiches': '5–10', 'Gouvernance': 'Document partagé, sans relecture', 'Outils': 'Google Doc / page Notion', 'Équipe': '2–5 personnes' },
            { 'Niveau': 'Niveau 2 : structuré', 'Fiches': '10–30', 'Gouvernance': 'Statut Brouillon/Approuvé, propriétaire désigné', 'Outils': 'Notion/Airtable avec champs', 'Équipe': '5–15 personnes' },
            { 'Niveau': 'Niveau 3 : géré', 'Fiches': '30–100', 'Gouvernance': 'Versions, revues mensuelles, cas de test', 'Outils': 'Dépôt Git ou outil dédié', 'Équipe': '15–50 personnes' },
            { 'Niveau': 'Niveau 4 : produit', 'Fiches': '100+', 'Gouvernance': 'Circuits d’approbation, analyses, retour arrière', 'Outils': 'Plateforme dédiée (p. ex. PromptHub)', 'Équipe': '50+ personnes' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'Quelle place pour PromptQuorum dans une bibliothèque de prompts ?',
          content: ['PromptQuorum est un outil dans le navigateur qui envoie un même prompt à plusieurs modèles d’IA pour comparer les réponses ; vos clés API restent dans le navigateur. Utilisez-le pour tester un prompt avant de le passer en Approuvé, puis notez dans la fiche le modèle qui l’a le mieux traité. La bibliothèque elle-même, avec propriétaires, rôles et approbations, reste dans votre dépôt, votre tableau ou votre plateforme de gestion de prompts.'],
        },
    versioning: {
      id: 'versioning',
      title: 'Comment versioner les prompts et maintenir la qualité',
      content: 'La versioning est la colonne vertébrale d\'une bibliothèque qui fonctionne. Sans versions explicites, voici ce qui se passe : quelqu\'un change un prompt, casse accidentellement un système de production, et personne ne sait pourquoi.',
      items: [
        '**v1.0** : première version stable. Production ready. Résultats testés.',
        '**v1.1** : amélioration mineure. Même logique, meilleurs résultats (par exemple « v1.1 : +2 exemples pour réduire l\'hallucination »). Voir aussi : [Tester des prompts sur plusieurs modèles](/fr/prompt-engineering/how-to-test-prompts-across-models).',
        '**v2.0** : refonte majeure. Changement de logique, variables d\'entrée, ou format de sortie. Les grandes versions sont rares.',
        '**Notes de changement** : toujours documenter CE QUI a changé (« Meilleur ton client par ajout d\'un guide de style ») — pas juste « mis à jour ».',
        '**Retour possible** : gardez les anciennes versions accessibles. Si v1.1 ne fonctionne pas mieux, retournez à v1.0.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Pas de « Latest » sans numéro de version',
          text: 'Si votre système utilise toujours « Latest » et que quelqu\'un change un prompt, des systèmes de production peuvent casser. Utilisez toujours des versions explicites (v1.0, v1.1, v2.0).',
        },
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'Erreurs courantes et comment les éviter',
      mistakes: [
        {
          mistake: 'Stocker des vraies données dans le contenu du prompt',
          problem: 'Exemple : « Mon client Sarah Johnson... ». Si ce prompt est partagé ou va dans Git, les vraies données personnelles sont facilement trouvables.',
          fix: 'Utilisez toujours des placeholders : <CUSTOMER_NAME>. Les vraies données ne vont que dans l\'entrée à l\'exécution.',
        },
        {
          mistake: 'Ne pas définir les variables d\'entrée',
          problem: 'Quelqu\'un utilise un prompt localement avec « Ma réunion était aujourd\'hui à 10h... » — mais n\'a pas documenté QUELLES variables pourraient changer. Plus tard, d\'autres utilisent le prompt avec des données en dur.',
          fix: 'Documentez chaque variable : <MEETING_TIME>, <PARTICIPANT_COUNT>, <FOCUS>. Montrez comment les remplacer.',
        },
        {
          mistake: 'Sur-estimer la gouvernance au début',
          problem: 'Les équipes commencent avec un workflow d\'approbation complexe (3 réviseurs, comités de contrôle). Après 2 semaines : personne ne contribue.',
          fix: 'Commencez avec Brouillon → Approuvé → Déprécié. C\'est tout. Workflows plus complexes plus tard, si l\'équipe >15.',
        },
        {
          mistake: 'Ne pas marquer les anciens prompts comme Dépréciés',
          problem: 'Les anciennes versions s\'accumulent. Les équipes sont confuses : « Dois-je utiliser v1.0 ou v1.1 ? » Les systèmes de production finissent avec les mauvaises anciennes versions.',
          fix: 'Examens mensuels : les prompts jamais utilisés, marquez comme Déprécié (ne supprimez pas — les références dans le code pourraient casser). Avec raison (« remplacé par v1.2 »).',
        },
        {
          mistake: 'Ne jamais examiner, ne jamais améliorer',
          problem: 'La bibliothèque stagne. Les mauvais prompts ne sont pas corrigés. Les meilleures versions ne sont jamais promues. L\'équipe perd confiance.',
          fix: 'Examens mensuels d\'1 heure : analysez les prompts les plus utilisés, intégrez le feedback, promovez le mieux en Approuvé. L\'amélioration continue montre que la bibliothèque est vivante.',
        },
      ],
    },
    regionalConsiderations: {
      id: 'regional-considerations',
      title: 'Considérations régionales et conformité',
      content: [
            'Ces informations sont générales et ne constituent pas un conseil juridique ; vérifiez vos obligations avec un conseil spécialisé.',
        '**La résidence des données et les exigences de conformité affectent où et comment vous stockez les prompts, surtout si les corps de prompts contiennent des données client sensibles comme placeholders.**',
        'Les principaux points par région :',
      ],
      items: [
        '**UE / RGPD** : si les modèles contiennent ou citent des données personnelles, l\'outil de stockage doit respecter le RGPD. La résidence des données dans l\'UE existe chez Notion avec l\'offre Enterprise et chez Airtable avec Enterprise Scale ; certaines données peuvent rester hors de la région. La **CNIL** publie des recommandations sur l\'IA et les données personnelles.',
        '**Évaluation des fournisseurs (US SOC 2)** : si vos clients exigent des garanties, demandez à chaque fournisseur son rapport SOC 2 Type II à jour. C\'est un rapport d\'audit, pas une certification, et son périmètre varie selon le fournisseur et l\'offre.',
        '**Secteurs réglementés (santé, finance, droit)** : les prompts contenant des identifiants de patients ou des numéros de dossier doivent rester dans une infrastructure validée par votre conformité, par exemple un dépôt Git ou un hébergement interne.',
        '**Conseil** : séparez les prompts sensibles (ceux qui acceptent les PII en entrée) des prompts à usage général. Appliquez un contrôle d\'accès plus strict et une rétention plus courte au groupe sensible.',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'Ne stockez JAMAIS les vraies PII dans le contenu du prompt',
          text: 'Les templates de prompts doivent utiliser des placeholders comme <CUSTOMER_NAME> — jamais les vrais noms, emails ou IDs de dossier. Les vraies données ne vont que dans l\'entrée à l\'exécution, pas dans le template stocké.',
        },
      ],
    },
    faqSection: {
      id: 'faq-section',
      title: 'Questions fréquemment posées',
      faqs: [
            { q: 'Qu\'est-ce qu\'une bibliothèque de prompts ?', a: 'Une bibliothèque de prompts est une collection structurée et consultable de prompts que votre équipe gère comme une source unique de vérité. Elle peut vivre dans un repo Git, une base de données Notion, Airtable, une Google Sheet ou un outil dédié. L\'objectif : permettre la réutilisation, améliorer la qualité, intégrer plus vite.' },
            { q: 'Quand notre équipe devrait-elle utiliser une bibliothèque plutôt que des notes personnelles ?', a: 'Dès que plus d\'une personne utilise les mêmes prompts. Les notes personnelles fonctionnent pour les individus — mais quand votre équipe se développe, vous perdez les meilleurs prompts et gaspillez du temps en double travail.' },
            { q: 'Combien de temps faut-il pour créer une bibliothèque utilisable ?', a: 'Commencez petit : 1 à 2 semaines pour recueillir 5 à 10 vrais prompts du quotidien, les mettre au même format et les déposer dans un espace partagé. La bibliothèque grandit ensuite au fil des mois.' },
            { q: 'Comment amener mon équipe à contribuer réellement ?', a: 'Rendez la contribution aussi simple que possible : un formulaire ou modèle Git, des exigences de métadonnées claires, et des examens mensuels. Le plus important : montrez la valeur — les équipes contribuent quand elles voient que leurs prompts sont utilisés et améliorés.' },
            { q: 'Une bibliothèque de prompts est-elle la même qu\'un system prompt ?', a: 'Non. Un system prompt est un ensemble de règles que vous définissez une fois et appliquez à toutes les entrées. Une bibliothèque de prompts est une collection de différents prompts pour différentes tâches — chacun avec ses propres métadonnées et versions.' },
            { q: 'À quelle fréquence une équipe doit-elle examiner et nettoyer ?', a: 'Au moins une fois par mois. Marquez les prompts peu utilisés comme Dépréciés, passez les versions améliorées en Approuvé et surveillez les prompts modifiés sans cesse à la main.' },
            { q: 'Comment gérer les prompts qui fonctionnent sur un modèle mais pas sur un autre ?', a: 'Étiquetez chaque prompt avec les modèles testés. S’il échoue sur un nouveau modèle, créez une variante, par exemple « Résumé de réunion – Modèle A » et « Résumé de réunion – Modèle B », et comparez les résultats avant de l’approuver.' },
            { q: 'Quelle est la différence entre une bibliothèque de prompts et une plateforme de gestion ?', a: 'Une bibliothèque de prompts est une collection d\'entrées structurées que votre équipe gère — elle peut vivre dans un repo Git, une feuille de calcul ou un outil dédié. Une plateforme de gestion ajoute l\'exécution, les analyses, le contrôle de version et les fonctionnalités de collaboration en plus du concept de bibliothèque. Commencez avec une bibliothèque simple et mettez à niveau vers une plateforme quand le volume ou la gouvernance le justifie.' },
            { q: 'Une bibliothèque de prompts peut-elle contenir des données personnelles ?', a: 'N’enregistrez pas de vraies données personnelles : utilisez des champs comme <CUSTOMER_NAME>. Si des fiches ou des exemples de sortie en contiennent malgré tout, le RGPD s’applique à l’outil de stockage ; vérifiez contrat et paramètres avec votre référent protection des données.' },
            { q: 'Peut-on exécuter des prompts sensibles avec un modèle local ?', a: 'Oui. Une fiche est du texte : le même modèle de prompt peut être exécuté avec un modèle local, par exemple via Ollama ou LM Studio. Testez-le de nouveau sur ce modèle ; le lieu de stockage de la bibliothèque reste une décision distincte.' },
            { q: 'Quel outil permet à toute une équipe de réutiliser un prompt qui a bien marché ?', a: 'Tout espace partagé, consultable et avec historique convient : un dépôt Git, une table Notion ou Airtable, ou une plateforme de gestion de prompts comme PromptHub. Choisissez là où l’équipe travaille déjà, puis ajoutez un propriétaire et une version à chaque prompt.' },
          ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Lectures complémentaires',
      items: [
        { title: 'Fondamentaux du Prompt Engineering', url: '/fr/prompt-engineering/fundamentals-of-prompt-optimization' },
        { title: 'Few-Shot Prompting : Mieux prompter avec des exemples', url: '/fr/prompt-engineering/zero-shot-vs-few-shot' },
        { title: 'Chain-of-Thought Prompting : Raisonnement étape par étape', url: '/fr/prompt-engineering/chain-of-thought-prompting' },
        { title: 'PromptQuorum : fonctionnalités', url: '/fr/pq-apps#features' },
        { title: 'System Prompt vs User Prompt : Quelle est la différence ?', url: '/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
        { title: 'Test et optimisation de prompts', url: '/fr/prompt-engineering/best-prompt-testing-evaluation-tools' },
      ],
    },
    sources: {
      id: 'sources',
      title: 'Sources & Lectures complémentaires',
      items: [
        { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
        { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
        { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Aide Notion : résidence des données', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Support Airtable : résidence des données', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
      ],
    },
  },
  freshness_tier: 'monthly',
  next_refresh_due: '2027-04-01',
},
    ja: {
  theme: '基礎知識',
  designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-ja.webp',
  title: 'プロンプトライブラリを構築して時間を節約する',
  intro: 'プロンプトライブラリは、テストされたプロンプトをメタデータとともに保存し、チームで共有・改善するための構造化された集約です。適切に構築すれば、プロンプトセットアップの時間を短縮し、新しいチームメンバーのオンボーディングを加速させ、価値あるプロンプトが散逸するのを防ぎます。本フレームワークは、チームが実際に使用するプロンプトライブラリを構築するための6ステップガイドです。',
  seoTitle: 'プロンプトライブラリの作り方：チーム向けAIテンプレート管理',
  metaDescription: 'メタデータ・バージョン管理・チームガバナンスを備えたプロンプトライブラリの構築方法。テスト済みAIプロンプトをモデル横断で再利用。テンプレート付きステップバイステップガイド。',
  ogDescription: 'チームが毎日同じAIプロンプトをゼロから書いている問題を解決。テスト済みテンプレート、明確なオーナーシップ、バージョン管理を備えた共有プロンプトライブラリの構築ガイド。',
  twitterDescription: 'プロンプトライブラリ → テスト済みテンプレート → 一貫したAI出力。1週間で構築。ステップバイステップガイド。',
  publishDate: '2026-03-24',
  dateModified: '2026-12-13',
  readTime: '11分で読める',
  educationalLevel: 'Beginner',
  audience: 'AIツール導入を進めるチームリーダーと実践者',
  leadAnswerBlock: 'プロンプトライブラリは、単なるプロンプトのリストではなく、メタデータを含む構造化された検索可能な集約です。チームが適切に構築すれば、プロンプトの準備時間を短縮でき、新しいメンバーのオンボーディングが早くなります。本ガイドは、チームが実際に活用するプロンプトライブラリを立ち上げるための6ステップを解説しています。',
  quickFacts: [
    'プロンプトライブラリがあれば、毎回プロンプトを作り直さずに済みます。',
    '各プロンプトは最小限：タイトル、本体、入力変数、出力形式、タグ、所有者、バージョン。',
    '最適な組織構造：モデル別ではなくタスク/機能別；モデル詳細はメタデータに記載。',
    'シンプルなガバナンス（下書き→承認済み→廃止予定）が品質低下を防止し、ライブラリを実用的に保ちます。',
    'バージョン管理が重要：v1.0, v1.1 に変更ノート付き；ロールバック可能であること。',
  ],
  toc: [
    { label: 'プロンプトライブラリとは？', anchor: 'what-is-library' },
    { label: 'チームが構築する理由', anchor: 'why-build-one' },
    { label: '何を保存するか', anchor: 'what-to-store' },
    { label: '始める方法', anchor: 'how-to-start' },
    { label: 'チーム別テンプレート', anchor: 'reusable-templates-by-team' },
    { label: '命名とタグ付け', anchor: 'name-tag-document' },
    { label: '成熟度レベル', anchor: 'maturity-levels' },
    { label: 'バージョン管理と品質管理', anchor: 'versioning' },
    { label: '保存場所の選択', anchor: 'where-to-store' },
    { label: 'よくある間違い', anchor: 'common-mistakes' },
    { label: '地域別・コンプライアンス上の考慮事項', anchor: 'regional-considerations' },
    { label: 'よくある質問', anchor: 'faq-section' },
    { label: '関連資料', anchor: 'related-reading' },
  ],
  sections: {
    tldr: {
      isTldr: true,
      items: [
        'プロンプトライブラリ = メタデータ付き構造化リポジトリ（単なるリストではない）',
        '各エントリ：タイトル、本体、入力変数、出力形式、タグ、所有者、バージョン必須',
        'ボトムアップ構築：最初に実プロンプトを収集し、その後テンプレートに正規化',
        'タスク/機能別の整理（モデル別は避ける）；モデル詳細はメタデータ内',
        'シンプルなガバナンス（下書き→承認済み→廃止予定）で品質低下を防止',
        'バージョンを明示的に管理（v1.0、v1.1）；ロールバックは常に可能に',
        '月次レビュー：低使用度プロンプトを廃止、改善版を昇格させる',
      ],
    },
    whatIsLibrary: {
      id: 'what-is-library',
      title: 'プロンプトライブラリとは',
      content: [
        'プロンプトライブラリは、チームが唯一の情報源として管理する構造化・検索可能なプロンプト集約です。各プロンプトはドキュメントではなく、メタデータ（タイトル、所有者、バージョン、タグ、テスト済みモデル）付きのレコードです。',
        'ライブラリはどこかに存在します — Git リポジトリ、Notion、Airtable、Google Sheet、または PromptHub のような管理プラットフォーム。重要：検索可能、バージョン管理可能、チームアクセス可能であること。関連ガイド：[プロンプト最適化の基礎](/ja/prompt-engineering/fundamentals-of-prompt-optimization)。',
        '目標：チームが時間を節約（プロンプトの再発明なし）、素早くオンボード（新規者が最初からテスト済みプロンプトを使用）、品質低下を防止（悪いプロンプトは廃止、良いものは改善）。',
      ],
      callouts: [
        {
          type: 'tip',
          label: '単なるリストではない',
          text: 'Slack メッセージや Google Doc 内のプロンプト集約は出発点ですが、本当のライブラリではありません。ライブラリは検索可能、バージョン管理可能、メタデータを持ちます。',
        },
      ],
    },
    libraryAsset: {
      id: 'library-asset',
      title: 'プロンプトライブラリが組織資産である理由',
      content: 'テスト済みのプロンプトライブラリはコードリポジトリのようなもの — 再利用を可能にし、品質を向上させ、オンボーディングを加速させるナレッジアセットです。最優秀者がチームを離れても、彼らのテスト済みプロンプトは残ります。',
    },
    whyBuildOne: {
      id: 'why-build-one',
      title: 'チームがプロンプトライブラリを構築する理由',
      items: [
        '時間節約：新しいプロンプトは試行錯誤が必要です。ライブラリがあればテスト済みの出発点が手に入ります。',
        '速いオンボーディング：新メンバーが初日から実証済みプロンプトを使用可能。',
        '品質管理：弱いプロンプトは外し、良いものは改善していけます。',
        'ナレッジ保持：メンバーが去ってもテスト済みプロンプトは残存。',
        'A/B テスト対応：バージョン比較（v1.0 vs v1.1）で効果的なプロンプトを特定。',
        'モデル比較：同じプロンプトを複数のモデルで試し、どれが合うかを記録します。',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'ライブラリなしの場合：スケール時の混乱',
          text: 'チームが成長すると：重複作業（同じプロンプトを何度も作成）、品質低下（悪いプロンプト流通）、遅いオンボーディング（新規者に出発点がない）。',
        },
      ],
    },
    sharedSystem: {
      id: 'shared-system',
      title: 'プロンプトライブラリはチームが共有するシステム',
      content: '重要：トップダウンで押し付けるのではなく、ボトムアップで構築します。チームが本当のプロンプトを提供し、一緒に正規化・管理します。ガバナンスは軽量 — 混乱を避ける程度の構造。貢献を不可能にするほど複雑ではありません。',
    },
    whatToStore: {
      id: 'what-to-store',
      title: '何をプロンプトライブラリに保存するか',
      content: '誰かが書いたすべてのプロンプトではなく、再利用可能で実ビジネス価値を生む、テスト済みプロンプトのみです。',
      items: [
        'タスク固有プロンプト：「会議要約」「メールドラフト」「コードレビュー」「カスタマーQ&A」',
        'テスト済みプロンプト：本番環境で検証済みで、ドキュメント化された結果がある',
        'チームプロンプト：複数人が使用するもの。個人プロンプトは必要なし（ローカルのままで良い）',
        '再利用可能プロンプト：複数の入力に適用可能（単一ドキュメント向け一回限りではなく）',
      ],
    },
    schemaBreakdown: {
      id: 'schema-breakdown',
      title: 'プロンプトライブラリのエントリに必須な情報',
      items: [
        '**タイトル**：短く内容がわかる名前（「My Best Prompt」ではなく「Meeting Summary v1.1」）',
        '**目的**：何を誰のために出力するかを1文で',
        '**本体**：プレースホルダー付きの実際の文面（<MEETING_TRANSCRIPT>、<TONE>）',
        '**入力**：毎回変わる値（<LANGUAGE>、<CUSTOMER_TYPE>、<FORMAT>）',
        '**推奨モデル**：テスト済みモデルと既知の制限',
        '**出力形式**：JSON、Markdown、文章、箇条書きなど',
        '**タグ**：検索用の分類（「sales」「support」「legal」）',
        '**所有者とバージョン**：管理者と、変更メモ付きのv1.0、v1.1',
        '加えて **ステータス**：下書き、承認済み、廃止予定',
      ],
      callouts: [
        {
          type: 'tip',
          label: '入力をプレースホルダーで保存',
          text: 'プロンプト本体には実データではなく常に `<VARIABLE>` を使用。本物のデータは実行時入力のみ。',
        },
      ],
      promptExamples: [
        {
          bad: 'Meeting Summary Prompt\n\nMy meeting with Sarah Johnson on March 24 was about Q2 budget planning. Here\'s what happened: ....',
          good: 'Meeting Summary (v1.1 – Claude)\n\nInput: <MEETING_TRANSCRIPT>\nOutput: JSON with {summary: string, action_items: string[], duration_minutes: number}\n\nPrompt: 以下の会議を要約してください...',
          badLabel: '❌ 個人情報が本体内に、構造なし、変数なし',
          goodLabel: '✅ プレースホルダー、明確な形式、バージョン付き、モデル固有',
        },
      ],
    },
    optionalFields: {
      id: 'optional-fields',
      title: 'オプションフィールド（後で追加可能）',
      content: 'まずは8項目（タイトル、目的、本体、入力、推奨モデル、出力形式、タグ、所有者・バージョン）から始め、後で次を追加できます：',
      items: [
        '**コスト注記**：自分で計測した1回あたりの費用（モデルと日付を併記）',
        '**パフォーマンスメトリクス**：「レイテンシ：<2秒」「トークン数：~500」',
        '**習得事項**：「Few-shot 試験 — このタスクの精度改善なし」',
        '**依存関係**：「RAG システムからの retrieval_context 入力が必要」',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: '始める方法：6ステップフレームワーク',
      numberedItems: [
        {
          title: '本物のプロンプトを収集する',
          whyItMatters: '各チームメンバーに「定期的に使用している上位3つのプロンプトは？」と聞き、10～15個の本当のプロンプトを集めてください。これが創設ライブラリになります。',
        },
        {
          title: '構造を正規化する',
          whyItMatters: '8項目（タイトル、目的、プレースホルダー付き本体、入力、推奨モデル、出力形式、タグ、所有者・バージョン）を使い、ステータスを追加します。全プロンプト同じ構造。',
        },
        {
          title: 'タスク別に整理',
          whyItMatters: '「営業」（メール下書き、異議処理、提案レビュー）ではなく「Claude プロンプト」（混乱）。モデル詳細はメタデータへ。',
        },
        {
          title: 'シンプルなガバナンス導入',
          whyItMatters: '下書き→承認済み→廃止予定。新規は下書きで開始。テスト+フィードバック後が承認済み。古いものは廃止予定（削除はしない）。',
        },
        {
          title: 'バージョン管理を明示的に',
          whyItMatters: 'v1.0、v1.1、v2.0 に変更ノート：「v1.1：3例で幻覚を削減」。ロールバックが簡単、改善が理解しやすい。',
        },
        {
          title: '月次レビューサイクル開始',
          whyItMatters: '毎月：人気プロンプト？使用されていない？改善版を昇格。これがライブラリを実用的に保ちます。',
        },
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'ボトムアップ（本物のプロンプト収集）→正規化→シンプルなガバナンス→月次レビュー。',
        },
      ],
      callouts: [
        {
          type: 'tip',
          label: '最初から過度なエンジニアリングはしない',
          text: 'Google Sheet は1～20プロンプト向けで十分。30+ プロンプトやAPI アクセスが必要になったら Notion、Airtable、または管理プラットフォーム へ。',
        },
      ],
    },
    timelyRefinement: {
      id: 'timely-refinement',
      title: '継続的改善：ライブラリは使用で成長する',
      content: [
        'ライブラリの最初版は下書き。本当の価値は継続的使用と月次改善から生まれます。',
        '1週間後：チームは何を最も使用？問題は？そのフィードバックを次バージョンに統合。',
      ],
    },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: 'チームごとの再利用可能なプロンプトテンプレートはどんな形ですか？',
          content: ['**再利用できるテンプレートは、仕事のルールを固定し、毎回変わる部分だけを名前付きの入力欄にします。** 以下は出発点となる骨組みで、検証済みの結果ではありません。普段入力する場所に置くと、書き直すより再利用する方が楽になります。'],
          columns: ['チーム・用途', '固定する内容', '入力欄'],
          rows: [
            { 'チーム・用途': 'コンテンツ・マーケティング', '固定する内容': 'ブランドの口調、読者ルール、禁止表現、出力形式', '入力欄': '<TOPIC>、<CHANNEL>、<SOURCE_NOTES>' },
            { 'チーム・用途': '法務', '固定する内容': '確認項目、社内の文体、「指摘のみで判断しない」ルール', '入力欄': '<DOCUMENT_TYPE>、<CLAUSE_TEXT>、<JURISDICTION>' },
            { 'チーム・用途': 'ブランド画像', '固定する内容': '16進コード付き配色、照明、カメラ角度、背景ルール', '入力欄': '<SUBJECT>、<FORMAT>、<ASPECT_RATIO>' },
            { 'チーム・用途': 'テキストから3D', '固定する内容': 'スタイル、ポリゴン数の上限、書き出し形式、制約', '入力欄': '<OBJECT>、<MATERIAL>、<SCALE>' },
            { 'チーム・用途': '人事・経理・サポート', '固定する内容': '口調、エスカレーション条件、貼り付けてはいけないデータ', '入力欄': '<CASE_SUMMARY>、<POLICY_EXCERPT>、<LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: '重要な出力は人が確認する', text: '法務・人事・経理の下書きは、利用する前に有資格者や担当者の確認が必要です。テンプレートが揃えるのは依頼内容で、回答の正しさではありません。' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: 'チーム間で再利用するには、プロンプトをどう命名・タグ付け・記録すればよいですか？',
          content: ['**命名規則を一つに決め、短い固定タグ一覧と毎回同じ数項目の記録をそろえると、他チームの人もプロンプトを見つけて安心して使えます。**'],
          items: [
            '名前：作業・出力・バージョン。例：`meeting-notes-action-list-v1.2`。「最強プロンプト」のような名前は避けます。',
            'タグ：作業、チーム、言語、データの機密度など小さな一覧を決め、新しいタグは意図して追加します。',
            '記録：目的（1行）、入力、例、テスト済みモデル、最終テスト日、所有者、変更メモ。',
            '多言語ライブラリ：共通IDの下に言語ごとの記録を持ち、テスト結果は言語別に残して混ぜません。',
            'AIによるタグ付け：モデルには固定一覧から提案させるだけにし、所有者が確認します。',
          ],
        },
    whereToStore: {
      id: 'where-to-store',
      title: 'プロンプトライブラリをどこに保存するか',
      content: 'チームサイズ、ガバナンス要件、統合によって異なります。3つの一般的なオプション：',
    },
    storageOptions: {
      id: 'storage-options',
      items: [
        '**Git 内 Markdown** — チーム <5 最適。無料、バージョン管理、コード近い。制限：全文検索はできますが、項目での絞り込みは手間がかかります。',
        '**Notion または Airtable** — 5～20人のチーム向き。検索でき、画面で操作でき、共同作業が簡単。利用プランの権限とAPI制限を確認してください。',
        '**プロンプト管理プラットフォーム（例：PromptHub）** — 共有アクセス、バージョン管理、API利用が必要な場合に適します。',
      ],
      callouts: [
        {
          type: 'tip',
          label: '小さく始める',
          text: 'Git で十分（最初の週）。チーム >5 または頻繁な検索が必要になったら Notion、Airtable、または管理プラットフォーム へアップグレード。',
        },
      ],
    },
    structureApproach: {
      id: 'structure-approach',
      title: '組織構造',
      content: 'どこに保存するにせよ：構造は **タスク/機能別** であり、モデル別ではありません。',
      items: [
        '✅ 正解：営業 → メールドラフト (v1.0 Claude、v1.0 GPT) → 異議処理 (v1.1 Claude)',
        '❌ 不正解：Claude → 営業プロンプト → メールドラフト',
      ],
    },
    structureFlexibility: {
      id: 'structure-flexibility',
      title: 'タスク別の理由',
      content: 'モデル別に整理すると：別モデルでプロンプトをテストしたくなったとき、ファイルをコピー、リネーム、両バージョン同期が必要。エラー源でつまらない。',
      items: [
        'タスク別なら：「メールドラフト」にバリエーション（Claude v1.0、GPT v1.0）が明確なエントリ。比較・更新が簡単。',
      ],
    },
    storageTableNote: {
      id: 'storage-table-note',
      title: '3つの保存オプション比較',
      callouts: [
        {
          type: 'info',
          label: '以下の表',
          text: 'チームサイズ、検索性、API 要否でオプション選択。',
        },
      ],
    },
    storageTable: {
      id: 'storage-table',
      tableFormat: true,
      columns: ['オプション', '最適対象', 'バージョン管理', '検索', 'ガバナンス'],
      rows: [
        {
          'オプション': 'Git 内 Markdown',
          '最適対象': 'チーム <5、エンジニア向け',
          'バージョン管理': 'ネイティブ (Git)',
          '検索': '全文検索',
          'ガバナンス': '手動 (PR レビュー)',
        },
        {
          'オプション': 'Notion / Airtable',
          '最適対象': 'チーム 5～20、非技術的アクセス重要',
          'バージョン管理': '組込（基本的）',
          '検索': 'ネイティブ (タグ/検索)',
          'ガバナンス': '権限管理あり、監査ログはプラン次第',
        },
        {
          'オプション': '管理基盤（例：PromptHub）',
          '最適対象': '共有アクセスと版管理が必要なチーム',
          'バージョン管理': '多くは標準搭載',
          '検索': '多くはタグとメタデータ',
          'ガバナンス': '製品とプランによる',
        },
      ],
    },
        maturityLevels: {
          id: 'maturity-levels',
          title: 'プロンプトライブラリの成熟度レベル',
          content: ['プロンプトライブラリはたいてい段階的に育ちます。最初の現実的な目標はレベル2で、レベル3と4はプロンプト数とチーム規模が見合う場合にだけ必要です。数値は目安です。'],
          columns: ['レベル', '件数', 'ガバナンス', 'ツール', 'チーム規模'],
          rows: [
            { 'レベル': 'レベル0：場当たり', '件数': '0', 'ガバナンス': 'なし（個人チャット内）', 'ツール': 'チャット履歴', 'チーム規模': '1人' },
            { 'レベル': 'レベル1：収集', '件数': '5～10', 'ガバナンス': '共有ドキュメント、レビューなし', 'ツール': 'Google Doc／Notionページ', 'チーム規模': '2～5人' },
            { 'レベル': 'レベル2：構造化', '件数': '10～30', 'ガバナンス': '下書き・承認済みの状態、所有者あり', 'ツール': 'Notion／Airtableの項目管理', 'チーム規模': '5～15人' },
            { 'レベル': 'レベル3：管理', '件数': '30～100', 'ガバナンス': 'バージョン管理、月次レビュー、テストケース', 'ツール': 'Gitリポジトリか専用ツール', 'チーム規模': '15～50人' },
            { 'レベル': 'レベル4：製品化', '件数': '100以上', 'ガバナンス': '承認フロー、分析、ロールバック', 'ツール': '専用基盤（例：PromptHub）', 'チーム規模': '50人以上' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'プロンプトライブラリの中でPromptQuorumが役立つ場面は？',
          content: ['PromptQuorumはブラウザー上で動くツールで、一つのプロンプトを複数のAIモデルに送り、回答を比較できます。APIキーはブラウザー内に保存されます。ライブラリのプロンプトを承認済みにする前のテストに使い、最も良かったモデルをエントリに記録してください。所有者、権限、承認を含むライブラリ本体は、リポジトリ、表、またはプロンプト管理基盤で管理します。'],
        },
    versioning: {
      id: 'versioning',
      title: 'プロンプトのバージョン管理と品質維持',
      content: 'バージョン管理は機能するライブラリの骨格。明示的なバージョンなしは：誰かがプロンプト変更→本番環境が壊れる→誰も原因が分からない',
      items: [
        '**v1.0**：初版で安定。本番環境対応。テスト済み結果あり。',
        '**v1.1**：小変更。同じロジック、良い結果（例：「v1.1：+2例で幻覚削減」）。',
        '**v2.0**：大改修。ロジック、入力変数、出力形式変更。大版は稀。',
        '**変更ノート**：何が変わったかドキュメント（「顧客トーン改善でスタイルガイド追加」）— 「更新」だけじゃなく。',
        '**ロールバック可能**：古バージョンは利用可能に。v1.1 が良くなければ v1.0 に戻します。',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'バージョンなしの「最新」はダメ',
          text: 'システムが常に「最新」を使ってて誰かが変更したら、本番環境が壊れるおそれがある。常に明示バージョン（v1.0、v1.1、v2.0）を使用。',
        },
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'よくある間違いと回避方法',
      mistakes: [
        {
          mistake: '本物データをプロンプト本体に保存',
          problem: '例：「Sarah Johnson の会議...」。シェア・Git 保存で個人情報が簡単にさらされる。',
          fix: 'プレースホルダーのみ：<CUSTOMER_NAME>。本物は実行時入力。',
        },
        {
          mistake: '入力変数を定義しない',
          problem: '誰かが「今日 10 時の会議...」で使用 — 何が変わるか不明。他者は硬いデータで使用。',
          fix: '変数ドキュメント：<MEETING_TIME>、<PARTICIPANT_COUNT>、<FOCUS>。置換方法を表示。',
        },
        {
          mistake: '最初から過度なガバナンス',
          problem: '複雑なワークフロー（3 レビュー、統制委員会）から開始。2 週後：誰も投稿しない。',
          fix: '下書き→承認済み→廃止予定のみ。複雑さはチーム >15 で後。',
        },
        {
          mistake: '古いプロンプトを廃止予定にしない',
          problem: '古バージョンが蓄積。「v1.0 か v1.1 どれ？」。本番が悪い古版を使用。',
          fix: '月次レビュー：未使用を廃止予定（削除なし — コード参照が壊れる可能性）。理由付き。',
        },
        {
          mistake: 'レビューなし、改善なし',
          problem: 'ライブラリが停滞。悪いプロンプトは修正されない。良いバージョンは昇格されない。信頼喪失。',
          fix: '月次 1 時間レビュー：人気プロンプト分析、フィードバック統合、最良を承認済みに。改善で生きているライブラリ。',
        },
      ],
    },
    regionalConsiderations: {
      id: 'regional-considerations',
      title: '地域別・コンプライアンス上の考慮事項',
      content: [
            '以下は一般的な情報であり、法的助言ではありません。自社の義務は個人情報保護の担当者や専門家に確認してください。',
        '**データ拠点とコンプライアンス要件がプロンプト保存場所・方法に影響。特にプロンプト本体が機密顧客データをプレースホルダーとして含む場合。**',
        '地域別の主なポイント：',
      ],
      items: [
        '**日本**：経済産業省と総務省の「AI事業者ガイドライン」を参照し、個人情報保護法に沿って保存場所とアクセス権を決めてください。クラウドツールのデータ保存地域はプランごとに確認が必要です。',
        '**米国の委託先確認（SOC 2）**：顧客が保証を求める場合は、各社に最新のSOC 2 Type II報告書を依頼してください。これは認証ではなく監査報告書で、対象範囲は事業者とプランで異なります。',
        '**規制業界（医療、金融、法務）**：患者IDや財務記録の識別子を含むプロンプトは、コンプライアンス部門が承認した環境（Gitやセルフホストなど）に置いてください。',
        '**アドバイス**：機密プロンプト（PII を入力として受け付ける）と汎用プロンプトを分離。機密グループにはより強いアクセス管理と短い保存期間。',
      ],
      callouts: [
        {
          type: 'warning',
          label: 'プロンプト本体に本物 PII は絶対保存禁止',
          text: 'テンプレートは <CUSTOMER_NAME> などプレースホルダー — 本物の名前、メール、ID は不可。本物は実行時入力のみ。',
        },
      ],
    },
    faqSection: {
      id: 'faq-section',
      title: 'よくある質問',
      faqs: [
            { q: 'プロンプトライブラリとは何ですか？', a: 'プロンプトライブラリは、チームが唯一の情報源として管理する構造化・検索可能なプロンプト集約。Git リポジトリ、Notion、Airtable、Google Sheet、または専用ツール内に保存可能。目標は再利用、品質向上、速いオンボーディング。' },
            { q: '個人的なメモではなくライブラリを使う時期はいつ？', a: '複数人が同じプロンプト使用時。個人的なメモは個人向け — チーム成長時に優れたプロンプト消失・二重作業が生じる。' },
            { q: '使用可能なプロンプトライブラリを最初から構築するのに何日必要？', a: '小さく始めます。1～2週間で日常業務の実際のプロンプトを5～10個集め、同じ形式に整えて共有の場所に登録します。その後、数か月かけて増やします。' },
            { q: 'チームに本当に貢献させるには？', a: '貢献を可能な限りシンプルに：フォーム・Git テンプレート、明確なメタデータ、月次レビュー。最重要：価値を示す — チームはプロンプト使用・改善を見れば投稿。' },
            { q: 'プロンプトライブラリはシステムプロンプトと同じ？', a: 'いいえ。システムプロンプトは一度定義した規則（全入力に適用）。ライブラリは異タスク向け異なるプロンプト集約（各々にメタデータ・バージョン）。' },
            { q: '確認・整理の頻度は？', a: '少なくとも月1回です。使われないプロンプトは廃止予定にし、改善版は承認済みに昇格させ、その場しのぎで何度も書き換えられているものを見直します。' },
            { q: 'あるモデルで機能するが別では機能しないプロンプトは？', a: 'テスト済みモデルをタグに記録します。新しいモデルで失敗する場合は「会議要約 – モデルA」「会議要約 – モデルB」のように別版を作り、出力を比べてから承認します。' },
            { q: 'プロンプトライブラリとプロンプト管理プラットフォームの違い？', a: 'ライブラリはチーム管理の構造化プロンプトレコード集約（Git・スプレッドシート・専用ツール）。プラットフォームはライブラリの上に実行・分析・バージョン管理・協業機能追加。シンプルから開始し、ボリューム・ガバナンスでアップグレード。' },
            { q: 'METI AI ガバナンス対応は？', a: '経済産業省と総務省の「AI事業者ガイドライン」を参照し、個人情報を含む可能性がある場合は個人情報保護法に沿った扱いを社内の担当者と確認してください。ツールを選ぶだけで準拠になるわけではありません。' },
            { q: 'エンタープライズセキュリティ下でローカル推論は？', a: 'ローカルモデル（OllamaやLM Studioなど）なら、機密プロンプトを社内の端末やサーバーで実行できます。ライブラリの保存場所は別途決めてください。PromptQuorumは回答の比較用ツールで、承認機能を備えたチームライブラリではありません。' },
            { q: 'うまくいったプロンプトをチーム全員が再利用するには、どのツールが必要ですか？', a: '検索でき、変更履歴が残る共有の保存先であれば十分です。Gitリポジトリ、NotionやAirtableの表、PromptHubのようなプロンプト管理プラットフォームなどがあります。チームが普段使う場所を選び、各プロンプトに所有者とバージョンを付けてください。' },
          ],
    },
    relatedReading: {
      id: 'related-reading',
      title: '関連資料',
      items: [
        { title: 'プロンプトエンジニアリングの基礎', url: '/ja/prompt-engineering/fundamentals-of-prompt-optimization' },
        { title: 'Few-Shot プロンプティング：例を使った効果的なプロンプト', url: '/ja/prompt-engineering/zero-shot-vs-few-shot' },
        { title: 'Chain-of-Thought プロンプティング：ステップバイステップ推論', url: '/ja/prompt-engineering/chain-of-thought-prompting' },
        { title: 'PromptQuorum：機能', url: '/ja/pq-apps#features' },
        { title: 'システムプロンプト vs ユーザープロンプト：何が違う？', url: '/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
        { title: 'プロンプトのテストと最適化', url: '/ja/prompt-engineering/best-prompt-testing-evaluation-tools' },
      ],
    },
    sources: {
      id: 'sources',
      title: 'ソース＆関連資料',
      items: [
        { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
        { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
        { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Notionヘルプ：データレジデンシー', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Airtableサポート：データレジデンシー', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
      ],
    },
  },
  freshness_tier: 'monthly',
  next_refresh_due: '2027-04-01',
},
    zh: {
  theme: '基础知识',
  designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-zh.webp',
  title: '构建提示词库，节省时间',
  intro: '提示词库是一个包含元数据的、经过测试的指令集合，您的团队可以共享和改进。构建得当，它成为团队的第二大脑：减少设置时间、加速新员工入职、防止优质提示词丢失。本指南提供了6步框架，帮助您构建团队真正会使用的提示词库。',
  seoTitle: '构建提示词库：团队可复用的AI模板管理指南',
  metaDescription: '构建包含元数据、版本管理和团队治理的提示词库。跨模型、跨项目复用经过测试的AI提示词。含模板的分步指南。',
  ogDescription: '你的团队每天都在从零开始重写相同的AI提示词。一个包含测试模板、明确归属和版本控制的共享提示词库可以解决这个问题。以下是构建方法。',
  twitterDescription: '提示词库 → 测试模板 → 一致的AI输出。一周内为团队搭建完成。分步框架指南。',
  publishDate: '2026-03-24',
  dateModified: '2026-12-13',
  readTime: '阅读约10分钟',
  educationalLevel: 'Beginner',
  audience: '采用AI工具的团队负责人和从业者',
  leadAnswerBlock: '提示词库是包含元数据的结构化、可搜索的提示词集合——不仅仅是一个列表。构建得当的提示词库能为团队节省数小时的提示词设置时间，并加快新员工入职。本指南涵盖构建团队真正使用的提示词库的12个关键步骤。',
  quickFacts: [
    '提示词库将新提示词的设置时间从多小时缩短至几分钟。',
    '每个提示词至少需要：标题、内容、输入变量、输出格式、标签、所有者、版本。',
    '最优组织方式：按任务/功能（不按模型）；模型详情在元数据中。',
    '轻量级治理（草稿→已批准→已弃用）防止质量下降，保持库的可用性。',
    '版本控制至关重要：v1.0、v1.1 附带更改说明；必须支持回滚。',
  ],
  toc: [
    { label: '什么是提示词库？', anchor: 'what-is-library' },
    { label: '团队为什么要构建？', anchor: 'why-build-one' },
    { label: '应该存储什么？', anchor: 'what-to-store' },
    { label: '如何开始？', anchor: 'how-to-start' },
    { label: '分团队模板', anchor: 'reusable-templates-by-team' },
    { label: '命名与标签', anchor: 'name-tag-document' },
    { label: '成熟度等级', anchor: 'maturity-levels' },
    { label: '版本控制和质量管理', anchor: 'versioning' },
    { label: '存储位置选择', anchor: 'where-to-store' },
    { label: '常见错误', anchor: 'common-mistakes' },
    { label: '地区和合规考虑', anchor: 'regional-considerations' },
    { label: '常见问题', anchor: 'faq-section' },
    { label: '延伸阅读', anchor: 'related-reading' },
  ],
  sections: {
    tldr: {
      isTldr: true,
      items: [
        '提示词库 = 有元数据的结构化库，不仅仅是列表',
        '每个条目需要：标题、正文、输入变量、输出格式、标签、所有者、版本',
        '自下而上构建：先收集真实提示词，再标准化为模板',
        '按任务/功能组织（不按模型）；模型详情在元数据中',
        '轻量级治理（草稿→已批准→已弃用）防止质量下降',
        '明确版本管理（v1.0、v1.1）附带更改说明；支持回滚',
        '月度审查：淘汰低使用提示词，升级改进版本',
      ],
    },
    whatIsLibrary: {
      id: 'what-is-library',
      title: '什么是提示词库？',
      content: [
        '提示词库是您的团队作为唯一信息源管理的结构化、可搜索的提示词集合。每个提示词都是带有元数据（标题、所有者、版本、标签、已测试模型）的记录，不只是文档中的文本。',
        '库可以存储在任何地方——Git仓库、Notion、Airtable、Google Sheet或 PromptHub 等管理平台。关键：它是可搜索的、有版本管理的、团队可访问的。另请参阅：[如何优化提示词](/zh/prompt-engineering/fundamentals-of-prompt-optimization)。',
        '目标：团队节省时间（不重新发明提示词）、快速入职（新员工使用已验证的提示词而不是从零开始）、防止质量下降（坏提示词被排除，好的被改进）。',
      ],
      callouts: [
        {
          type: 'tip',
          label: '不仅仅是列表',
          text: 'Slack消息或Google Doc中的提示词集合是开始——但不是真正的库。真正的库是可搜索的、有版本管理的、带有元数据的。',
        },
      ],
    },
    libraryAsset: {
      id: 'library-asset',
      title: '为什么提示词库是数字资产？',
      content: '一个经过验证的提示词库就像代码库——它是一个知识资产，支持重用、提高质量、加速入职。当最优秀的人离开时，他们经过测试的提示词不会随之消失。',
    },
    whyBuildOne: {
      id: 'why-build-one',
      title: '团队为什么要构建？',
      items: [
        '节省时间：新提示词往往需要反复试错。提示词库提供经过测试的起点。',
        '快速入职：新员工第一天就用验证的提示词，不用从头开始。',
        '质量控制：可以淘汰效果差的提示词，持续改进好的。',
        '保留知识：当人离开时，他们验证的提示词保留在库中。',
        'A/B测试：比较版本（v1.0 vs v1.1），看哪个效果更好。',
        '简化模型对比：在多个模型上测试同一提示词，记录哪个最合适。',
      ],
      callouts: [
        {
          type: 'warning',
          label: '无库时的扩展混乱',
          text: '无库的团队遭遇：重复工作（每人重新发明相同提示词）、质量下降（坏提示词流传）、缓慢入职（新员工无起点）。',
        },
      ],
    },
    sharedSystem: {
      id: 'shared-system',
      title: '提示词库是团队共享的系统',
      content: '关键：不是自上而下强制，而是自下而上构建。您的团队提供真实提示词。您一起标准化和管理它们。治理很轻——足够的结构防止混乱，但不会使贡献不可能。',
    },
    whatToStore: {
      id: 'what-to-store',
      title: '提示词库中应该存储什么？',
      content: '不是任何人曾经写过的每个提示词——只是可重用的、驱动业务成果的提示词。',
      items: [
        '特定任务提示词：「会议总结」「邮件草稿」「代码审查」「客户Q&A」',
        '已测试提示词：在生产环境中验证过，有文档记录的结果',
        '团队提示词：多人使用的。个人提示词无需保存（保持本地）',
        '可重用提示词：适用于不同输入的（不是针对单个文档的一次性提示词）',
      ],
    },
    schemaBreakdown: {
      id: 'schema-breakdown',
      title: '每个条目应该包含什么？',
      items: [
        '**标题**：简短且说明内容（用“Meeting Summary v1.1”，不要用“My Best Prompt”）',
        '**目标**：用一句话说明要为谁产出什么',
        '**正文**：带占位符的实际提示词（<MEETING_TRANSCRIPT>、<TONE>）',
        '**输入**：每次变化的值（<LANGUAGE>、<CUSTOMER_TYPE>、<FORMAT>）',
        '**推荐模型**：已测试的模型和已知限制',
        '**输出格式**：JSON、Markdown、纯文本或列表',
        '**标签**：用于搜索的分类（“sales”“support”“legal”）',
        '**所有者与版本**：谁维护，以及带更改说明的 v1.0、v1.1',
        '另加**状态**：草稿、已批准、已弃用',
      ],
      callouts: [
        {
          type: 'tip',
          label: '将输入存储为占位符',
          text: '在提示词正文中始终使用`<VARIABLE>`，不用真实数据。真实数据仅在运行时输入，不在模板中。',
        },
      ],
      promptExamples: [
        {
          bad: 'Meeting Summary Prompt\n\nMy meeting with Sarah Johnson on March 24 was about Q2 budget planning. Here\'s what happened: ....',
          good: 'Meeting Summary (v1.1 – Claude)\n\nInput: <MEETING_TRANSCRIPT>\nOutput: JSON with {summary: string, action_items: string[], duration_minutes: number}\n\nPrompt: 总结以下会议...',
          badLabel: '❌ 正文中个人数据、无结构、无变量',
          goodLabel: '✅ 占位符、清晰格式、版本控制、模型特定',
        },
      ],
    },
    optionalFields: {
      id: 'optional-fields',
      title: '可选字段（后来添加）',
      content: '先从 8 个字段开始（标题、目标、正文、输入、推荐模型、输出格式、标签、所有者/版本），之后可以补充：',
      items: [
        '**成本说明**：自己实测的单次调用成本，并注明模型和日期',
        '**性能指标**：「延迟：<2秒」「令牌计数：~500」',
        '**学到的教训**：「尝试少样本——不改进此任务的准确性」',
        '**依赖关系**：「需要retrieval_context输入（来自RAG系统）」',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: '开始方式：6步框架',
      numberedItems: [
        {
          title: '收集真实提示词',
          whyItMatters: '问每个人："您定期使用的3个最佳提示词是什么？"收集10-15个真实提示词。这成为您的基础库——不是理论性的，而是生产中实际使用的。',
        },
        {
          title: '标准化结构',
          whyItMatters: '使用 8 个字段（标题、目标、带占位符的正文、输入、推荐模型、输出格式、标签、所有者/版本），并加上状态。所有提示词应有相同结构。',
        },
        {
          title: '按任务组织',
          whyItMatters: '结构：「销售」（邮件草稿、异议处理、提议审查）而不是「Claude提示词」（混乱）。模型详情在元数据中，不在文件夹名称中。',
        },
        {
          title: '引入轻量级治理',
          whyItMatters: '草稿→已批准→已弃用。新提示词从草稿开始。测试+反馈后变为已批准。旧的变为已弃用（不删除）。这防止坏提示词进入生产。',
        },
        {
          title: '明确版本',
          whyItMatters: 'v1.0、v1.1、v2.0附带更改说明。示例：v1.1「通过3个例子减少幻觉」。回滚容易，改进清晰。',
        },
        {
          title: '启动月度审查',
          whyItMatters: '每月：哪些提示词受欢迎？哪些未使用？升级改进版本、标记已弃用。这保持库精瘦且有用。',
        },
      ],
      snippets: [
        {
          type: 'in-one-sentence',
          text: '自下而上构建（收集真实提示词）→标准化→轻量级治理→月度审查。',
        },
      ],
      callouts: [
        {
          type: 'tip',
          label: '初期不要过度工程化',
          text: 'Google Sheet适用于1-20个提示词。当您有30+个或需要API访问时，升级到Notion、Airtable 或管理平台。',
        },
      ],
    },
    timelyRefinement: {
      id: 'timely-refinement',
      title: '持续改进：库通过使用而增长更强',
      content: [
        '您库的第一版是草稿。真正的价值来自持续使用和月度改进。',
        '一周后：团队最常用什么？出现了什么问题？将该反馈融入下一版本。',
      ],
    },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: '不同团队的可复用提示词模板是什么样的？',
          content: ['**可复用的团队模板会固定任务规则，只为每次变化的内容保留少量命名占位符。** 下面的框架只是起点，并非经过测试的结果。把它们放在大家本来就输入内容的地方，让复用比重写更省力。'],
          columns: ['团队或用途', '固定部分', '待填写项'],
          rows: [
            { '团队或用途': '内容与营销', '固定部分': '品牌语气、受众规则、禁用表述、输出格式', '待填写项': '<TOPIC>、<CHANNEL>、<SOURCE_NOTES>' },
            { '团队或用途': '法务', '固定部分': '审查清单、内部文风、“只标记、不下结论”规则', '待填写项': '<DOCUMENT_TYPE>、<CLAUSE_TEXT>、<JURISDICTION>' },
            { '团队或用途': '品牌视觉', '固定部分': '带十六进制色值的配色、光线、镜头角度、背景规则', '待填写项': '<SUBJECT>、<FORMAT>、<ASPECT_RATIO>' },
            { '团队或用途': '文本生成 3D', '固定部分': '风格、面数上限、导出格式、限制条件', '待填写项': '<OBJECT>、<MATERIAL>、<SCALE>' },
            { '团队或用途': '人事、财务、客服', '固定部分': '语气、升级处理规则、禁止粘贴的数据', '待填写项': '<CASE_SUMMARY>、<POLICY_EXCERPT>、<LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: '敏感内容必须由人把关', text: '法务、人事和财务草稿在被采用前，需由具备资质的人员审阅。模板统一的是提问方式，而不是答案的正确性。' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: '如何为提示词命名、打标签和编写说明，方便跨团队复用？',
          content: ['**统一一种命名格式、一份简短固定的标签清单，并让每个条目记录同样几项信息，团队以外的人也能找到并放心使用提示词。**'],
          items: [
            '名称：任务、输出和版本，例如 `meeting-notes-action-list-v1.2`。避免“最佳提示词”之类的名字。',
            '标签：约定一份小清单，例如任务、团队、语言和数据敏感度。新增标签应经过确认，不随手添加。',
            '说明：一句话用途、输入、示例、已测试模型、最近测试日期、所有者和更改说明。',
            '多语言库：同一 ID 下每种语言单独建一条记录，测试结果按语言分别记录，不要合并。',
            'AI 辅助打标签：只让模型从固定清单中建议标签，再由所有者确认。',
          ],
        },
    whereToStore: {
      id: 'where-to-store',
      title: '应该在哪里存储？',
      content: '选择取决于团队规模、治理要求和集成。有3个常见选项：',
    },
    storageOptions: {
      id: 'storage-options',
      items: [
        '**Git中的Markdown** ——最适合<5人团队。免费、有版本、接近代码。限制：可全文搜索，但按字段筛选不方便。',
        '**Notion 或 Airtable**——适合 5–20 人团队。可搜索、有图形界面、协作方便。请确认所用套餐的权限和 API 限制。',
        '**提示词管理平台（如 PromptHub）**——适合需要共享访问、版本管理和 API 访问的团队。',
      ],
      callouts: [
        {
          type: 'tip',
          label: '小规模开始',
          text: 'Git第一周足够。当团队>5或需要频繁搜索时，升级到Notion、Airtable 或管理平台。',
        },
      ],
    },
    structureApproach: {
      id: 'structure-approach',
      title: '组织结构',
      content: '无论存储在哪里：结构应按**任务/功能**，不是按模型。',
      items: [
        '✅ 正确：销售→邮件草稿(v1.0 Claude、v1.0 GPT)→异议处理(v1.1 Claude)',
        '❌ 错误：Claude→销售提示词→邮件草稿',
      ],
    },
    structureFlexibility: {
      id: 'structure-flexibility',
      title: '为什么按任务而非模型？',
      content: '如果按模型组织，会发生这种情况：您想在另一模型上测试提示词。现在您需要复制、重命名、保持两个版本同步。这容易出错且乏味。',
      items: [
        '按任务：「邮件草稿」有变体（Claude v1.0、GPT v1.0）作为清晰条目。易于比较、易于更新。',
      ],
    },
    storageTableNote: {
      id: 'storage-table-note',
      title: '3个存储选项比较',
      callouts: [
        {
          type: 'info',
          label: '下表',
          text: '根据团队大小、可搜索性、API需求选择选项。',
        },
      ],
    },
    storageTable: {
      id: 'storage-table',
      tableFormat: true,
      columns: ['选项', '最适合', '版本控制', '搜索', '治理'],
      rows: [
        {
          '选项': 'Git中的Markdown',
          '最适合': '<5人团队、工程导向',
          '版本控制': '原生(Git)',
          '搜索': '全文搜索',
          '治理': '手动(PR审查)',
        },
        {
          '选项': 'Notion / Airtable',
          '最适合': '5-20人团队、非技术访问重要',
          '版本控制': '内置(基本)',
          '搜索': '原生(标签/搜索)',
          '治理': '有权限管理，审计日志视套餐而定',
        },
        {
          '选项': '管理平台（如 PromptHub）',
          '最适合': '需要共享访问和版本管理的团队',
          '版本控制': '通常内置',
          '搜索': '通常支持标签和元数据',
          '治理': '视产品和套餐而定',
        },
      ],
    },
        maturityLevels: {
          id: 'maturity-levels',
          title: '提示词库成熟度等级',
          content: ['提示词库通常分阶段发展。第 2 级是合理的首个目标；只有当提示词数量和团队规模足以支撑投入时，才需要第 3、4 级。数字仅供参考。'],
          columns: ['成熟度', '条目数', '治理方式', '工具', '团队规模'],
          rows: [
            { '成熟度': '第0级：随意', '条目数': '0', '治理方式': '无——提示词散落在私人聊天中', '工具': '聊天记录', '团队规模': '1人' },
            { '成熟度': '第1级：收集', '条目数': '5–10', '治理方式': '共享文档，不做审查', '工具': 'Google Doc / Notion 页面', '团队规模': '2–5人' },
            { '成熟度': '第2级：结构化', '条目数': '10–30', '治理方式': '草稿/已批准状态，指定所有者', '工具': '带字段的 Notion/Airtable', '团队规模': '5–15人' },
            { '成熟度': '第3级：受管', '条目数': '30–100', '治理方式': '版本控制、月度审查、测试用例', '工具': 'Git 仓库或专用工具', '团队规模': '15–50人' },
            { '成熟度': '第4级：产品化', '条目数': '100+', '治理方式': '审批流程、分析、回滚', '工具': '专用平台（如 PromptHub）', '团队规模': '50人以上' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'PromptQuorum 在提示词库中起什么作用？',
          content: ['PromptQuorum 是一款在浏览器中运行的工具，可把同一提示词发送给多个 AI 模型，方便对比回答；API 密钥保存在你的浏览器中。把库中提示词标记为已批准之前，可用它测试，并在条目中记录哪个模型处理得最好。带所有者、角色和审批的库本身，请放在代码仓库、表格或提示词管理平台中。'],
        },
    versioning: {
      id: 'versioning',
      title: '版本控制和质量维持',
      content: '版本控制是运作良好的库的支柱。没有明确版本会发生这种情况：有人改提示词→生产系统破裂→没人知道为什么。',
      items: [
        '**v1.0**：首个稳定版。生产就绪。测试过的结果。',
        '**v1.1**：小改进。同样逻辑、更好结果（如「v1.1：+2示例减少幻觉」）。',
        '**v2.0**：大重写。逻辑、输入变量或输出格式改变。大版本罕见。',
        '**更改说明**：总是记录改了什么（「通过添加风格指南改进客户语气」）——不只是「更新」。',
        '**回滚可能**：保持旧版本可访问。如果v1.1不如预期，回退到 v1.0。',
      ],
      callouts: [
        {
          type: 'warning',
          label: '无版本的「最新」不行',
          text: '如果系统总是用「最新」且有人改提示词，生产系统可能出错。始终用明确版本(v1.0、v1.1、v2.0)。',
        },
      ],
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: '常见错误和回避方法',
      mistakes: [
        {
          mistake: '在提示词正文中存储真实数据',
          problem: '例子：「Sarah Johnson的会议...」。分享或Git上传时，真实个人数据容易暴露。',
          fix: '始终用占位符：<CUSTOMER_NAME>。真实数据仅在运行时输入。',
        },
        {
          mistake: '不定义输入变量',
          problem: '某人用「我今天10点的会议...」——但未记录什么可能改变。其他人用硬编码数据用提示词。',
          fix: '记录每个变量：<MEETING_TIME>、<PARTICIPANT_COUNT>、<FOCUS>。显示如何替换。',
        },
        {
          mistake: '初期过度治理',
          problem: '从复杂批准工作流（3审查人、控制委员会）开始。2周后：没人贡献。',
          fix: '从草稿→已批准→已弃用开始。仅此。复杂工作流后来，如果团队>15。',
        },
        {
          mistake: '不标记旧提示词为已弃用',
          problem: '旧版本堆积。团队困惑：「用v1.0还是v1.1？」生产用旧的坏版本。',
          fix: '月度审查：未使用的标记为已弃用(不删除——代码中的引用可能破裂)。附带理由。',
        },
        {
          mistake: '从不审查、从不改进',
          problem: '库停滞。坏提示词未修复。好版本未升级。团队失信。',
          fix: '月度1小时审查：分析最用的提示词、整合反馈、升级最佳为已批准。改进显示库活跃。',
        },
      ],
    },
    regionalConsiderations: {
      id: 'regional-considerations',
      title: '地区和合规考虑',
      content: [
            '以下为一般性信息，不构成法律建议；请向隐私或合规顾问确认贵方义务。',
        '**数据驻留和合规要求影响您存储提示词的位置和方式，特别是当提示词正文包含敏感客户数据作为占位符时。**',
        '按地区划分的主要注意点：',
      ],
      items: [
        '**中国**：《数据安全法》《个人信息保护法》可能适用于包含敏感数据或个人信息的提示词；是否必须境内存储取决于数据类别和处理者身份，请向法务确认。敏感内容可用本地模型（如 LM Studio、Ollama）处理。',
        '**美国供应商审查（SOC 2）**：客户要求保证时，向各供应商索取最新的 SOC 2 Type II 报告。它是审计报告而非认证，范围因供应商和套餐而异。',
        '**跨境数据**：提示词模板若含个人信息，向境外传输前应按《个人信息保护法》评估并完成所需手续。',
        '**建议**：分离敏感提示词（接受PII作为输入）和通用提示词。对敏感组应用更强访问控制和更短保留期。',
      ],
      callouts: [
        {
          type: 'warning',
          label: '绝不在提示词正文中存储真实PII',
          text: '模板应用占位符如<CUSTOMER_NAME>——绝不用真实名称、邮件、ID。真实数据仅在运行时输入，不在存储的模板中。',
        },
      ],
    },
    faqSection: {
      id: 'faq-section',
      title: '常见问题',
      faqs: [
            { q: '什么是提示词库？', a: '提示词库是您的团队作为唯一信息源管理的结构化、可搜索的提示词集合。可以存储在Git仓库、Notion、Airtable、Google Sheet或专用工具中。目标是重用、改进质量、加快入职。' },
            { q: '何时用库而不是个人笔记？', a: '一旦多个人使用相同提示词。个人笔记对个人有效——但团队增长时丢失优质提示词，浪费时间重复工作。' },
            { q: '从零构建可用库需多久？', a: '从小处开始：用 1–2 周从日常工作中收集 5–10 个真实提示词，整理成统一模板并放到共享系统中，之后再用几个月逐步扩充。' },
            { q: '如何让团队真实贡献？', a: '让贡献尽简单：表单或Git模板、清晰元数据要求、月审查。最重要：显示价值——团队看到提示词被用和改进时会贡献。' },
            { q: '库与系统提示词相同吗？', a: '不同。系统提示词是一次定义应用到全部输入的规则。库是不同任务的不同提示词集合——各有元数据和版本。' },
            { q: '多久审查和整理一次库？', a: '至少每月一次。把少用的提示词标记为已弃用，将改进版本升级为已批准，并检查那些总被临时改写的提示词。' },
            { q: '一个模型有效但另一个无效的提示词如何处理？', a: '在元数据中标记已测试模型。若在新模型上失败，建立变体（如「总结-模型A」和「总结-模型B」），对比输出后再批准。' },
            { q: '库和管理平台有何区别？', a: '库是团队管理的结构化提示词记录集合(可在Git、表格、专用工具中)。平台在库基础加执行、分析、版本管理、协作。从简单库开始，需要时升级到平台。' },
            { q: '使用PromptQuorum需遵守数据安全法吗？', a: '提示词或示例中含个人信息或重要数据时，相关法律同样适用于存储工具。请用占位符代替真实数据，并向法务确认存储与出境要求。选用某个工具本身并不等于合规。' },
            { q: '企业合规下如何用本地推论？', a: '用本地模型（LM Studio、Ollama 等）可在自有设备上运行敏感提示词；库存放在哪里需另行决定。PromptQuorum 用于对比多个模型的回答，并不是带审批功能的团队提示词库。' },
            { q: '什么工具能让整个团队复用效果好的提示词？', a: '任何可搜索、带修改记录的共享存储都可以：Git 仓库、Notion 或 Airtable 表格，或 PromptHub 之类的提示词管理平台。优先选团队本来就在用的地方，并为每个提示词注明所有者和版本。' },
          ],
    },
    relatedReading: {
      id: 'related-reading',
      title: '延伸阅读',
      items: [
        { title: '提示词工程基础', url: '/zh/prompt-engineering/fundamentals-of-prompt-optimization' },
        { title: '少样本提示词：用示例更好地提示', url: '/zh/prompt-engineering/zero-shot-vs-few-shot' },
        { title: '思路链提示词：逐步推理', url: '/zh/prompt-engineering/chain-of-thought-prompting' },
        { title: 'PromptQuorum：功能', url: '/zh/pq-apps#features' },
        { title: '系统提示词 vs 用户提示词：有何区别？', url: '/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference' },
        { title: '提示词测试和优化', url: '/zh/prompt-engineering/best-prompt-testing-evaluation-tools' },
      ],
    },
    sources: {
      id: 'sources',
      title: '来源和延伸阅读',
      items: [
        { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
        { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
        { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Notion 帮助：数据驻留', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Airtable 支持：数据驻留', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
      ],
    },
  },
  freshness_tier: 'monthly',
  next_refresh_due: '2027-04-01',
},
    ko: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-a-prompt-library-overview-hero-ko.webp',
      title: '프롬프트 라이브러리 구축 방법: 8가지 필드 템플릿, 거버넌스 및 팀 도입 가이드',
      intro: '프롬프트 라이브러리는 팀 전체가 공유하는 검증된 지시문 모음입니다. 올바르게 구축되면 각 항목은 작은 도구처럼 작동합니다. 가져와서 입력값을 조정하면 일관된 결과를 얻을 수 있습니다.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      next_refresh_due: '2027-04-01',
      readTime: '10분 분량',
      seoTitle: '프롬프트 라이브러리 구축: 팀을 위한 재사용 가능한 AI 템플릿',
      metaDescription: '8가지 메타데이터 필드, 초안 거버넌스, 월별 정리 기능을 갖춘 공유 프롬프트 라이브러리를 구축하십시오. 템플릿, 구조화된 예시, 스토리지 비교 및 팀 도입 가이드를 포함합니다.',
      ogDescription: '개인 채팅에서 좋은 프롬프트를 잃지 마십시오. 구조화된 템플릿, 버전 관리 및 가벼운 거버넌스를 갖춘 팀 프롬프트 라이브러리를 구축하여 누구나 효과적인 것을 재사용할 수 있습니다.',
      twitterDescription: '프롬프트 라이브러리 = AI용 레시피 박스. 8가지 필드 템플릿, 단계별 구축 가이드, 스토리지 비교, 도입을 방해하지 않는 거버넌스.',
      educationalLevel: 'Beginner',
      audience: 'AI 도구를 도입하는 팀 리더 및 실무자',
      leadAnswerBlock: '**프롬프트 라이브러리는 구조화된 메타데이터를 갖춘 검증된 프롬프트의 공유 모음으로, 팀이 매번 처음부터 시작하는 대신 효과적인 지시문을 재사용할 수 있도록 합니다.**',
      quickFacts: [
        '프롬프트 항목당 권장 8가지 메타데이터 필드(제목, 목표, 본문, 입력값, 모델 가이드, 출력 형식, 태그, 담당자/버전)',
        '일상 업무에서 실제 프롬프트 5~10개로 시작 — 수집에 1~2주 소요',
        '사용되지 않거나 변질된 프롬프트를 찾아 폐기됨으로 표시하는 월별 검토',
        '승인된 프롬프트 10개가 공유 라이브러리의 현실적인 첫 목표',
        '초안 → 승인됨 → 폐기됨: 3단계 수명 주기로 높은 품질 유지',
      ],
      toc: [
        { label: '프롬프트 라이브러리란?', anchor: '#what-is-a-prompt-library' },
        { label: '프롬프트 라이브러리를 구축해야 하는 이유', anchor: '#why-build-a-prompt-library' },
        { label: '각 프롬프트에 저장할 내용', anchor: '#what-to-store' },
        { label: '단계별 구축 방법', anchor: '#how-to-build' },
        { label: '팀별 템플릿', anchor: '#reusable-templates-by-team' },
        { label: '이름과 태그', anchor: '#name-tag-document' },
        { label: '저장 위치', anchor: '#where-to-store' },
        { label: '스토리지 옵션 비교', anchor: '#storage-options-comparison' },
        { label: '성숙도 수준', anchor: '#maturity-levels' },
        { label: '버전 관리 및 품질', anchor: '#versioning' },
        { label: '일반적인 실수', anchor: '#common-mistakes' },
        { label: '지역별 고려사항', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          items: [
            '프롬프트 라이브러리는 메타데이터가 있는 구조화된 저장소로, 인터넷에서 찾은 흥미로운 프롬프트 목록이 아닙니다.',
            '각 항목에는 제목, 프롬프트 본문, 입력값, 출력 형식, 태그, 담당자, 버전이 필요합니다. 팀의 누구나 안정적으로 사용할 수 있어야 합니다.',
            '아래에서 위로 구축하십시오. 먼저 일상 업무에서 실제 프롬프트를 수집한 다음 공통 템플릿으로 정규화하십시오.',
            '모델이 아닌 작업이나 기능(예: 요약, 코드 검토, 계획)별로 구성하십시오. 모델 세부 정보는 메타데이터에 들어갑니다.',
            '가벼운 거버넌스로 높은 품질을 유지하십시오. 프롬프트를 초안에서 승인됨, 폐기됨으로 표시하십시오.',
            '명시적으로 버전을 관리하십시오(v1.0, v1.1). 한 줄 변경 메모와 함께 이전 버전을 롤백을 위해 유지하십시오.',
            '월별 검토 주기: 사용량이 적은 프롬프트를 폐기하고 기본 모델이 발전함에 따라 개선된 프롬프트를 승격하십시오.',
          ],
        },
        whatIsLibrary: {
          id: 'what-is-a-prompt-library',
          title: '프롬프트 라이브러리란 무엇입니까(그리고 무엇이 아닙니까)?',
          content: [
            '**프롬프트 라이브러리는 각각 정의된 목적, 입력값 및 예상 출력을 갖춘 프롬프트의 구조화된 저장소입니다. 인터넷에서 복사한 흥미로운 프롬프트의 긴 목록이 아닙니다.**',
            '각 항목은 텍스트 조각이 아닌 작은 도구처럼 읽혀야 합니다. 레시피 카드처럼 생각하십시오. 한 사람이 3~5개의 실제 입력값으로 프롬프트 템플릿을 테스트하고, 효과적인 것을 문서화하여 팀에 게시합니다. 유용한 프롬프트 레코드에는 일반적으로 다음이 포함됩니다. 함께 보기: [프롬프트 최적화 방법](/ko/prompt-engineering/fundamentals-of-prompt-optimization).',
          ],
          items: [
            '명확한 제목("이해관계자 인터뷰를 위험과 액션으로 요약하기").',
            '한 줄 사용 사례(어떤 문제를 해결하는지).',
            '입력값을 위한 플레이스홀더를 포함한 전체 프롬프트 본문.',
            '필수 입력값(예: 대화록, 사용자 스토리, Git diff).',
            '관련 경우 권장 모델 / 매개변수.',
            '예상 출력 형식(이메일, JSON, 글머리 기호, 표).',
            '태그(예: #조사, #마케팅, #지원, #코드-검토).',
            '담당자 및 간단한 버전("v1.2 - 새 모델용으로 업데이트됨").',
          ],
          snippets: [
            { type: 'in-one-sentence', text: '프롬프트 라이브러리는 팀의 모든 구성원이 원작자 없이도 결과를 재현할 수 있도록 충분한 메타데이터를 갖춘 구조화된 재사용 가능한 자산으로 검증된 프롬프트를 저장합니다.' },
            { type: 'in-plain-terms', text: '레시피 박스처럼 생각하십시오. 한 사람이 레시피를 테스트하고 정확한 재료와 단계를 적어두면, 이제 팀 전체가 같은 요리를 만들 수 있습니다. 원래 요리사가 휴가 중이어도 괜찮습니다.' },
          ],
        },
        libraryAsset: {
          content: [
            '이렇게 하면 각 프롬프트가 최소한의 설명으로 다른 사람이 가져와 사용할 수 있는 재사용 가능한 자산이 됩니다.',
          ],
        },
        whyBuildOne: {
          id: 'why-build-a-prompt-library',
          title: '팀이 프롬프트 라이브러리를 구축해야 하는 이유는 무엇입니까?',
          content: [
            '**프롬프트 라이브러리는 시간을 절약하고, 사람 간의 변동성을 줄이며, 개인 채팅 기록에서 프롬프트를 잃는 대신 다듬을 수 있는 안전한 장소를 제공합니다.**',
            '동료가 작업에 대한 올바른 chain-of-thought 접근 방식을 발견하면, 라이브러리 없이는 그 지식이 사라집니다. 라이브러리가 있으면 축적됩니다. 일반적인 이점:. 함께 보기: [Chain-of-Thought 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting).',
          ],
          items: [
            '속도: 사람들이 빈 박스가 아닌 검증된 템플릿에서 시작합니다.',
            '일관성: 유사한 작업(요약, 브리핑, 코드 검토)이 일관된 패턴, 어조 및 구조를 따릅니다.',
            '품질: 효과적인 것을 기록하고 효과 없는 것을 폐기하면서 시간이 지남에 따라 프롬프트가 개선됩니다.',
            '온보딩: 새 동료가 AI와 대화하는 방법을 추측하는 대신 예시를 탐색하고 빠르게 생산적이 될 수 있습니다.',
            '거버넌스: 민감한 영역(법무, 인사, 재무, 컴플라이언스)에서 임시 지시문 대신 검토된 프롬프트를 사용합니다.',
          ],
        },
        sharedSystem: {
          content: [
            '각 사람이 메모에서 개인 프롬프트 저장소를 유지하는 대신, 조직이 AI를 실제로 사용하려는 방식을 나타내는 공유 시스템이 생깁니다.',
          ],
        },
        whatToStore: {
          id: 'what-to-store',
          title: '각 프롬프트에 무엇을 저장해야 합니까?',
          content: [
            '**각 프롬프트는 몇 달 후에도 다른 사람이 결과를 안정적으로 재현할 수 있을 만큼 충분한 컨텍스트를 캡처해야 합니다.**',
            '실용적인 스키마:',
          ],
        },
        schemaBreakdown: {
          items: [
            '제목: 짧고 작업 중심(예: "회의 메모 - 액션 항목", "버그 보고서 분류 분류기").',
            '목표/설명: 무엇을 하는지 설명하는 한두 문장.',
            '프롬프트 본문: 플레이스홀더와 시스템 스타일 가이드를 포함한 전체 지시문 텍스트.',
            '입력값: 사용자가 제공해야 하는 것(예: "Zoom 대화록", "Jira 티켓 목록").',
            '모델 가이드: 중요한 경우 권장 모델 및 설정.',
            '출력 형식: 예를 들어 "Markdown 글머리 기호 목록", "2열 표" 또는 "유효한 JSON 배열".',
            '태그/카테고리: 예를 들어 #요약, #계획, #분석, 기능 태그 포함.',
            '담당자/버전/최종 업데이트: 누가 유지 관리하는지, 버전 문자열, 마지막 변경 날짜.',
          ],
          promptExamples: [
            {
              badLabel: '구조 없는 프롬프트(라이브러리 준비 안 됨)',
              bad: '이 회의를 요약해 줘',
              goodLabel: '플레이스홀더가 있는 구조화된 프롬프트(라이브러리 준비 완료)',
              good: '당신은 시니어 프로젝트 관리자입니다. 다음 회의 대화록을 요약하십시오:\n1. 주요 결정사항 (3-5개 글머리 기호)\n2. 액션 항목 - 각각 담당자 이름과 기한 포함\n3. 후속 조치가 필요한 미결 질문\n\n출력 형식: Markdown. 각 섹션을 100단어 이내로 유지하십시오.\n\n대화록:\n<여기에_대화록_붙여넣기>',
            },
          ],
        },
        optionalFields: {
          content: [
            '선택적이지만 유용한 항목:',
          ],
          items: [
            '입력/출력 예시: 사용자가 한 눈에 적합성을 판단할 수 있도록 실제 입력과 좋은 출력 예시.',
          ],
        },
        howToStart: {
          id: 'how-to-build',
          title: '프롬프트 라이브러리를 단계별로 어떻게 구축합니까?',
          content: [
            '**사용 가능한 프롬프트 라이브러리를 구축하는 가장 빠른 방법은 일상 업무에서 실제 프롬프트를 수집하고, 공통 템플릿으로 정규화한 다음, 가벼운 거버넌스를 추가하는 것입니다.**',
            '실용적인 접근 방법:',
          ],
          snippets: [
            { type: 'in-one-sentence', text: '프롬프트 라이브러리는 팀이 효과적인 것을 재사용할 수 있도록 명확한 메타데이터를 갖춘 검증된 프롬프트의 구조화된 저장소입니다.' },
            { type: 'in-plain-terms', text: '레시피 박스처럼 생각하십시오. 한 사람이 레시피를 테스트하고 정확한 재료와 단계를 적어두면 팀 전체가 같은 요리를 만들 수 있습니다. 원래 요리사가 휴가 중이어도 괜찮습니다.' },
          ],
          numberedItems: [
            '실제 고가치 사용 사례로 시작하십시오: AI가 이미 도움이 되는 반복적인 작업 3~5개를 선택하십시오(회의 요약, 지원 응답, 코드 검토 댓글, 캠페인 초안).',
            '이미 효과적인 프롬프트를 수집하십시오: 1~2주 동안 훌륭한 결과를 얻을 때마다 수신함 섹션에 저장하십시오. 일관되게 좋은 출력으로 두 번 이상 사용된 프롬프트에만 집중하십시오.',
            '표준 템플릿으로 정규화하십시오: 각 좋은 프롬프트를 명확한 제목, 목표, 프롬프트 본문, 플레이스홀더, 태그, 담당자, 버전으로 다시 작성하십시오. 함께 보기: [AI 출력 제어](/ko/prompt-engineering/control-the-output).',
            '모델이 아닌 작업별로 구성하십시오: 프롬프트를 수행하는 작업(요약, 계획, 분석, 생성, 코드 검토)별로 그룹화하십시오. 모델 세부 정보는 메타데이터에 속합니다.',
            '소유권 및 최소 검토를 추가하십시오: 각 카테고리에 책임자를 한 명 지정하십시오. 승인됨으로 표시하기 전에 새 프롬프트나 수정된 프롬프트를 명확성과 적합성을 위해 신속히 검토합니다.',
            '정기적으로 검토하고 정리하십시오: 월별 주기로 사용 패턴, 거의 사용되지 않는 프롬프트, 사람들이 같은 프롬프트를 임시로 계속 편집하는 곳을 살펴보십시오.',
          ],
        },
        timelyRefinement: {
          content: [
            '시간이 지남에 따라 이것은 분산된 지시문을 팀이 실제로 작동하는 방식을 반영하는 큐레이션된 도구 키트로 변환합니다.',
          ],
        },
        teamTemplates: {
          id: 'reusable-templates-by-team',
          title: '팀마다 재사용 가능한 프롬프트 템플릿은 어떤 모습입니까?',
          content: ['**재사용 가능한 팀 템플릿은 업무 규칙은 고정하고, 매번 달라지는 부분만 이름 있는 입력 칸으로 둡니다.** 아래 틀은 출발점이며 검증된 결과가 아닙니다. 사람들이 이미 입력하는 곳에 두어야 새로 쓰는 것보다 재사용이 쉬워집니다.'],
          columns: ['팀 또는 용도', '고정할 내용', '입력 칸'],
          rows: [
            { '팀 또는 용도': '콘텐츠·마케팅', '고정할 내용': '브랜드 어조, 대상 독자 규칙, 금지 표현, 출력 형식', '입력 칸': '<TOPIC>, <CHANNEL>, <SOURCE_NOTES>' },
            { '팀 또는 용도': '법무', '고정할 내용': '검토 체크리스트, 사내 문체, "표시만 하고 판단하지 않기" 규칙', '입력 칸': '<DOCUMENT_TYPE>, <CLAUSE_TEXT>, <JURISDICTION>' },
            { '팀 또는 용도': '브랜드 이미지', '고정할 내용': '16진수 색상 코드 팔레트, 조명, 카메라 각도, 배경 규칙', '입력 칸': '<SUBJECT>, <FORMAT>, <ASPECT_RATIO>' },
            { '팀 또는 용도': '텍스트-3D', '고정할 내용': '스타일, 폴리곤 한도, 내보내기 형식, 제약 조건', '입력 칸': '<OBJECT>, <MATERIAL>, <SCALE>' },
            { '팀 또는 용도': '인사·재무·고객지원', '고정할 내용': '어조, 상위 보고 규칙, 붙여 넣으면 안 되는 데이터', '입력 칸': '<CASE_SUMMARY>, <POLICY_EXCERPT>, <LANGUAGE>' },
          ],
          tableFormat: true,
          callouts: [{ type: 'note', label: '민감한 결과물은 사람이 확인', text: '법무, 인사, 재무 초안은 사용하기 전에 자격 있는 담당자가 검토해야 합니다. 템플릿은 요청 방식을 표준화할 뿐 답의 정확성을 보장하지 않습니다.' }],
        },
        namingTagging: {
          id: 'name-tag-document',
          title: '팀 간 재사용을 위해 프롬프트의 이름, 태그, 문서를 어떻게 정해야 합니까?',
          content: ['**이름 규칙 하나, 짧게 고정한 태그 목록, 모든 항목에 똑같이 적는 몇 가지 기록을 두면 다른 팀도 프롬프트를 찾고 믿을 수 있습니다.**'],
          items: [
            '이름: 작업, 결과물, 버전 순. 예: `meeting-notes-action-list-v1.2`. "최고의 프롬프트" 같은 이름은 피합니다.',
            '태그: 작업, 팀, 언어, 데이터 민감도처럼 작은 목록을 정하고, 새 태그는 합의해서 추가합니다.',
            '문서: 한 줄 목적, 입력값, 예시, 테스트한 모델, 마지막 테스트 날짜, 담당자, 변경 메모.',
            '다국어 라이브러리: 공통 ID 아래 언어별 기록을 두고, 테스트 결과는 합치지 말고 언어별로 남깁니다.',
            'AI 태그 지원: 모델은 고정 목록 안에서만 태그를 제안하고, 담당자가 확인합니다.',
          ],
        },
        whereToStore: {
          id: 'where-to-store',
          title: '프롬프트 라이브러리를 어디에 저장해야 합니까?',
          content: [
            '**Git 저장소에서 공유 목록까지 무엇이든 프롬프트 라이브러리를 구현할 수 있습니다. 중요한 것은 검색 가능한 필드, 쉬운 편집, 변경 기록입니다.**',
          ],
        },
        storageOptions: {
          content: ['일반적이고 효과적인 옵션:'],
          items: [
            '저장소의 Markdown 파일: 카테고리당 하나의 파일, frontmatter 블록의 메타데이터. 이점: 버전 관리, 코드 검토, diff, 브랜치.',
            '테이블 또는 목록(Notion, Airtable, Sheets): 제목, 프롬프트, 카테고리, 태그, 모델, 담당자, 상태 열. 비기술 사용자를 위한 쉬운 필터링 및 검색.',
            '전용 프롬프트 관리 도구: 종종 원클릭 실행, 프롬프트별 분석, 액세스 제어를 추가합니다. 많은 비기술 사용자와 엄격한 거버넌스에 유용합니다.',
          ],
        },
        structureApproach: {
          content: [
            '구조를 위해 간단한 하이브리드가 잘 작동합니다:',
          ],
          items: [
            '기능별 카테고리: 마케팅, 영업, 지원, 제품, 엔지니어링, 운영.',
            '작업별 하위 카테고리 또는 태그: 요약, 계획, 재작성, 분석, 분류, 코드-생성, 코드-검토.',
            '상태: 초안, 승인됨, 폐기됨.',
          ],
        },
        structureFlexibility: {
          content: [
            '카테고리가 구조를 제공하고, 태그는 사용이 발전함에 따라 유연성을 유지합니다.',
          ],
        },
        storageTable: {
          id: 'storage-options-comparison',
          title: '스토리지 옵션을 어떻게 비교합니까?',
          columns: ['도구/형식', '최적 대상', '버전 관리', '검색', '거버넌스'],
          rows: [
            { '도구/형식': 'Git의 Markdown 파일', '최적 대상': '엔지니어링 팀, 코드 검토 워크플로우', '버전 관리': '✓ 기본 지원', '검색': '✓ CLI 도구', '거버넌스': '✓ PR 검토' },
            { '도구/형식': 'Notion / Airtable / Sheets', '최적 대상': '혼합 팀, 비기술 사용자', '버전 관리': '✓ 제한된 기록', '검색': '✓ 전문 텍스트 필터', '거버넌스': '✓ 권한 및 역할' },
            { '도구/형식': '프롬프트 관리 플랫폼(예: PromptHub)', '최적 대상': '공유 접근과 버전 관리가 필요한 팀', '버전 관리': '✓ 보통 내장', '검색': '✓ 보통 태그와 메타데이터', '거버넌스': '✓ 제품과 요금제에 따라 다름' },
          ],
          tableFormat: true,
        },
        maturityLevels: {
          id: 'maturity-levels',
          title: '프롬프트 라이브러리 성숙도 수준',
          content: [
            '조직이 성장하면서 프롬프트 라이브러리는 단계적으로 성숙합니다. 레벨 2가 합리적인 첫 목표이며, 레벨 3~4는 프롬프트 수와 팀 규모가 뒷받침할 때만 필요합니다.',
          ],
          columns: ['성숙도 수준', '항목 수', '거버넌스', '도구', '팀 규모'],
          rows: [
            { '성숙도 수준': '레벨 0: 임시', '항목 수': '0', '거버넌스': '없음 - 개인 채팅의 프롬프트', '도구': '채팅 기록', '팀 규모': '1명' },
            { '성숙도 수준': '레벨 1: 수집', '항목 수': '5~10', '거버넌스': '공유 문서, 검토 없음', '도구': 'Google Doc / Notion 페이지', '팀 규모': '2~5명' },
            { '성숙도 수준': '레벨 2: 구조화', '항목 수': '10~30', '거버넌스': '초안/승인됨 상태, 지정 담당자', '도구': '필드가 있는 Notion/Airtable', '팀 규모': '5~15명' },
            { '성숙도 수준': '레벨 3: 관리됨', '항목 수': '30~100', '거버넌스': '버전 관리, 월별 검토, 테스트 케이스', '도구': 'Git 저장소 또는 전용 도구', '팀 규모': '15~50명' },
            { '성숙도 수준': '레벨 4: 제품화', '항목 수': '100+', '거버넌스': '승인 워크플로우, 분석, 롤백', '도구': '전용 플랫폼(PromptHub)', '팀 규모': '50명+' },
          ],
          tableFormat: true,
        },
        promptQuorumFit: {
          id: 'prompt-quorum-fit',
          title: 'PromptQuorum은 프롬프트 라이브러리에서 어떤 역할을 합니까?',
          content: [
            'PromptQuorum은 브라우저에서 실행되는 도구로, 하나의 프롬프트를 여러 AI 모델에 보내 답변을 비교할 수 있으며 API 키는 브라우저에 보관됩니다. 라이브러리 프롬프트를 승인됨으로 표시하기 전에 테스트하고, 어떤 모델이 가장 잘 처리했는지 항목에 기록하십시오. 담당자, 역할, 승인을 포함한 라이브러리 자체는 저장소, 표 또는 프롬프트 관리 플랫폼에서 관리하십시오.',
          ],
        },
        versioning: {
          id: 'versioning',
          title: '프롬프트를 어떻게 버전 관리하고 품질을 유지합니까?',
          content: [
            '**버전 관리와 기본 테스트 없이는 프롬프트 라이브러리가 서랍처럼 되지만, 가벼운 거버넌스가 있으면 신뢰할 수 있는 내부 제품이 됩니다.**',
            '주요 AI 모델은 주기적으로 지시문 준수 동작을 업데이트하므로, 이전 버전용으로 작성된 프롬프트는 새 버전에 맞게 조정이 필요할 수 있습니다. 실용적인 습관:',
          ],
          items: [
            '프롬프트를 명시적으로 버전 관리하십시오: v1.0 - v1.1과 같은 간단한 스키마를 사용하십시오. 한 줄 변경 메모를 추가하십시오(예: "v1.1 - JSON 출력 형식 추가됨; 날짜에 대한 환각 감소").',
            '중요한 프롬프트에 테스트 케이스를 첨부하십시오: 영향이 큰 프롬프트의 경우 3~5개의 테스트 입력값과 예상 출력 패턴을 유지하십시오. 편집하거나 모델을 변경한 후 해당 테스트를 실행하십시오. 함께 보기: [여러 모델에서 프롬프트 테스트하는 방법](/ko/prompt-engineering/how-to-test-prompts-across-models).',
            '사용량과 피드백을 추적하십시오: 간단한 별점 시스템이나 댓글로도 어떤 프롬프트가 효과적이고 어떤 것이 주의가 필요한지 파악하는 데 도움이 됩니다.',
            '롤백을 계획하십시오: 필요할 때 되돌릴 수 있도록 항상 이전 버전을 유지하십시오.',
            '의도적으로 프롬프트를 폐기하십시오: 프롬프트가 오래되면 폐기됨으로 표시하고 이유를 설명하여 사람들이 사용하지 않도록 하십시오.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '프롬프트 라이브러리를 구축할 때 일반적인 실수는 무엇입니까?',
          mistakes: [
            { mistake: '개인 메모나 개인 채팅 기록에 프롬프트를 저장하기.', problem: '지식이 사일로에 남아 있어 다른 사람이 발견한 것을 찾거나 재사용할 수 없습니다. 새 동료는 같은 프롬프트를 처음부터 다시 구축합니다.', fix: '검색 가능한 공유 시스템(Git 저장소, Airtable, 전용 도구)을 사용하십시오. 개인 메모가 아닌 팀 자산으로 취급하십시오.' },
            { mistake: '입력 플레이스홀더 없이 프롬프트 작성하기(예: 특정 이름이나 숫자 하드코딩).', problem: '프롬프트를 재사용할 수 없어 입력값을 교체하는 대신 매번 전체 프롬프트를 편집해야 합니다.', fix: '항상 동적 부분을 플레이스홀더로 표시하십시오. 프롬프트를 일회용 지시문이 아닌 템플릿으로 만드십시오.' },
            { mistake: '출시 시 거버넌스를 과도하게 설계하기(정교한 승인 워크플로우, 운영 위원회).', problem: '오버헤드가 도입을 방해합니다. 사람들이 라이브러리에 기여하는 대신 개인 프롬프트로 돌아갑니다.', fix: '단순하게 시작하십시오: 초안과 승인됨만. 팀이 5명을 초과하거나 민감한 영역(법무, 인사)에서 필요한 경우에만 프로세스를 추가하십시오.' },
            { mistake: '버전 기록 생략하기 - 변경 메모 없고 이전 버전 저장 없음.', problem: '새 모델이 프롬프트를 망가뜨렸을 때 쉽게 롤백하거나 무엇이 변경되었는지 이해할 수 없습니다.', fix: '버전당 한 줄 변경 메모를 추가하십시오. 이전 버전을 유지하십시오.' },
            { mistake: '오래된 프롬프트를 절대 폐기하지 않기 - 라이브러리에 죽은 무게가 쌓임.', problem: '유용한 프롬프트를 찾기 어렵고, 어떤 버전이 실제로 유지 관리되는지 불명확합니다.', fix: '오래된 프롬프트를 이유와 함께 폐기됨으로 표시하십시오. 기본 보기에서 제거하고 감사 추적을 위해 보관하십시오.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '지역별 또는 컴플라이언스 고려사항이 있습니까?',
          content: [
            '이 내용은 일반 정보이며 법률 자문이 아닙니다. 구체적인 의무는 개인정보 또는 컴플라이언스 담당 전문가에게 확인하십시오.',
            '**데이터 거주 요건과 컴플라이언스는 특히 프롬프트 본문에 민감한 고객 데이터가 플레이스홀더로 포함된 경우 프롬프트를 저장하는 위치와 방법에 영향을 미칩니다.**',
            '지역별 주요 제한사항:',
          ],
          items: [
            'EU / GDPR: 템플릿에 개인 데이터가 포함되거나 참조되면 저장 도구는 GDPR 요건을 충족해야 합니다. EU 데이터 상주는 Notion은 Enterprise 요금제, Airtable은 Enterprise Scale에서 제공하며, 일부 데이터는 해당 지역 밖에 저장될 수 있습니다.',
            '미국 공급업체 검토: 고객이 공급업체 보증을 요구하면 각 업체에 최신 SOC 2 Type II 보고서를 요청하십시오. 이는 인증이 아닌 감사 보고서이며 범위는 업체와 요금제마다 다릅니다.',
            '규제 산업(의료, 금융, 법률): 환자 식별자나 재무 기록을 포함하는 system prompt는 자체 인프라에 있어야 합니다. Git 기반 스토리지 또는 자체 호스팅 옵션을 사용하십시오.',
            '팁: 민감한 프롬프트(PII를 입력으로 허용하는 것)를 범용 프롬프트와 분리하십시오. 민감한 그룹에 더 엄격한 액세스 제어와 더 짧은 보존을 적용하십시오.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            { q: '프롬프트 라이브러리란 무엇입니까?', a: '프롬프트 라이브러리는 메타데이터(입력값, 모델 가이드, 예상 출력, 버전, 담당자)를 갖춘 검증된 프롬프트의 구조화된 모음입니다. 인터넷에서 복사한 프롬프트 목록과 달리, 팀이 일관성과 속도를 위해 유지 관리하고 재사용하는 내부 제품입니다.' },
            { q: '팀이 개인 메모 대신 프롬프트 라이브러리를 언제 사용해야 합니까?', a: '팀원이 3명 이상이고 두 번 이상 사용하는 프롬프트가 2개 이상인 즉시입니다. 개인 메모는 한 사람에게 유효하지만 라이브러리는 팀에 유효합니다.' },
            { q: '처음부터 사용 가능한 프롬프트 라이브러리를 구축하는 데 얼마나 걸립니까?', a: '작게 시작하십시오. 일상 업무에서 실제 프롬프트 5~10개를 수집하여 템플릿으로 정규화하고 공유 시스템에 업로드하는 데 1~2주가 걸립니다.' },
            { q: '팀이 공유 프롬프트 라이브러리에 기여하도록 하려면 어떻게 해야 합니까?', a: '기여를 쉽고 마찰 없이 만드십시오. 직접 3~5개의 대표 프롬프트를 만드십시오. 승인을 가볍게 유지하십시오. 성과를 보여주십시오. 기여를 절대 의무화하지 마십시오.' },
            { q: '프롬프트 라이브러리는 system prompt와 같습니까?', a: '아닙니다. system prompt는 대화의 단일 영구 지시문입니다. 프롬프트 라이브러리는 많은 사용 사례를 위해 팀 전체에 공유되는 프롬프트 모음입니다.' },
            { q: '프롬프트 라이브러리를 얼마나 자주 검토하고 정리해야 합니까?', a: '최소 월 1회입니다. 아무도 사용하지 않는 프롬프트와 통합 기회를 찾으십시오. 미사용 프롬프트를 폐기됨으로 표시하십시오.' },
            { q: '한 모델에서는 작동하지만 다른 모델에서는 작동하지 않는 프롬프트는 어떻게 처리합니까?', a: '메타데이터에서 각 프롬프트에 테스트된 모델을 태그하십시오. 새 모델에서 프롬프트가 실패하면 프롬프트를 모든 곳에서 작동하도록 강제하는 대신 변형을 만드십시오.' },
            { q: '프롬프트 라이브러리와 프롬프트 관리 플랫폼의 차이는 무엇입니까?', a: '프롬프트 라이브러리는 팀이 유지 관리하는 구조화된 프롬프트 레코드 모음입니다. 프롬프트 관리 플랫폼은 라이브러리 개념 위에 실행, 분석, 버전 관리를 추가합니다. 간단한 라이브러리로 시작하십시오.' },
            { q: '프롬프트 라이브러리에 개인정보를 담아도 됩니까?', a: '실제 개인정보는 저장하지 말고 <CUSTOMER_NAME> 같은 플레이스홀더를 사용하십시오. 항목이나 출력 예시에 개인정보가 남아 있다면 개인정보 보호법 등 관련 법이 저장 도구에도 적용되므로, 개인정보 담당자와 계약 및 설정을 확인하십시오.' },
            { q: '민감한 프롬프트를 로컬 모델로 실행할 수 있습니까?', a: '가능합니다. 항목은 일반 텍스트이므로 같은 템플릿을 Ollama나 LM Studio 같은 도구의 로컬 모델에서 실행할 수 있습니다. 해당 모델에서 다시 테스트하고, 라이브러리를 어디에 저장할지는 별도로 정하십시오.' },
            { q: '잘 작동한 프롬프트를 팀 전체가 재사용하려면 어떤 도구가 필요합니까?', a: '검색과 수정 기록이 되는 공유 저장소면 됩니다. Git 저장소, Notion이나 Airtable 표, PromptHub 같은 프롬프트 관리 플랫폼 등이 있습니다. 팀이 이미 일하는 곳을 고른 뒤 각 프롬프트에 담당자와 버전을 붙이십시오.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 읽기',
          items: [
            '[프롬프트 엔지니어링 기초](/ko/prompt-engineering/fundamentals-of-prompt-optimization)',
            '[Few-Shot Prompting: 예시로 프롬프트 개선하기](/ko/prompt-engineering/zero-shot-vs-few-shot)',
            '[Chain-of-Thought Prompting: 단계별 추론](/ko/prompt-engineering/chain-of-thought-prompting)',
            '[PromptQuorum: 기능](/ko/pq-apps#features)',
            '[System Prompt vs. User Prompt: 차이점은?](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)',
            '[프롬프트 테스트 및 최적화](/ko/prompt-engineering/best-prompt-testing-evaluation-tools)',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처 및 추가 읽기',
          items: [
            { title: 'OpenAI Prompt Engineering Guide', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
            { title: 'Anthropic: Prompt Engineering Overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
            { title: 'Lilian Weng: Prompt Engineering (2023)', url: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },
            { title: 'Google DeepMind: Prompting Strategies', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
            { title: 'Notion 도움말: 데이터 상주', url: 'https://www.notion.com/help/data-residency' },
            { title: 'Airtable 지원: 데이터 상주', url: 'https://support.airtable.com/articles/3345708696-data-residency-at-airtable' },
          ],
        },
      },
    },
  };
