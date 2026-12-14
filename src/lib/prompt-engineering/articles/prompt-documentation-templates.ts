import type { Language } from "@/lib/blog/blogContent";
import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";
import { authorPerson } from "@/lib/author";

const COPY_TEMPLATE = `# Prompt: support-ticket-summary
Purpose: summarise a support ticket in 3 bullet points
Owner: <name>
Target model: <model ID>
Created: <date>   Version: 1.2
Input variables: {ticket_text}, {language}
Expected output: 3 bullets, each under 20 words

## Version block
What changed:
Why:
Test result:

## Test suite header
Pass criteria:
Golden examples (input -> output):
Known failure modes:

## Decision log
Decision / alternatives / reason / date:

## Change rationale
Problem / change / expected / measured:

## API config
reasoning effort, max tokens, stop sequences,
temperature and top_p (only if accepted),
system prompt version, user prompt version

## Review trigger
Model change, failed test, or a new input type
`;

const FILLED_EXAMPLE = `# Prompt: support-ticket-summary (illustrative example)
Purpose: summarise a support ticket in 3 bullet points
Owner: support tooling team
Target model: <model ID>
Version: 1.1

## Inputs
ticket_text: plain text, required
language: language code, optional, default "en"

## Output
3 bullets, each under 20 words: problem, what was tried, next step

## Bad input
ticket_text is empty -> reply NO_CONTENT
Text is not a support ticket -> reply NOT_A_TICKET

## Non-goals
No reply drafting, no priority score, no guessing the cause

## Version 1.1
What changed: added the "what was tried" bullet
Why: the person taking over needs it before escalating
Test result: <passed> of <total> golden examples

## Review trigger
Model change, failed golden example, new ticket channel
`;

const OG_SLUG = keyToSlug('prompt-documentation-templates');

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Team Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-en.webp',
    title: 'Prompt Documentation Templates: 6 Reusable Formats for Teams',
    seoTitle: 'Prompt Documentation Templates: 6 Formats for Teams',
    intro: 'Undocumented prompts break silently, get duplicated, and can\'t be audited. Six reusable documentation templates cover every prompt lifecycle stage — from single-use one-liners to versioned production prompts with review history.',
    metaDescription: '6 prompt documentation templates: One-Liner Card, Version Block, Test Suite Header, Decision Log, Change Rationale, API Config. Under 10 minutes each.',
    ogDescription: 'Document prompts in 6 formats: from one-liner cards for quick saves to API config blocks for production. Store alongside prompts, not separately.',
    twitterDescription: 'Undocumented prompts break silently. 6 templates, under 10 minutes each. One-Liner Card to API Config Block.',
    publishDate: '2026-05-02',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Documentation',
    leadAnswerBlock: '**Prompt documentation is the structured record of what a prompt does, why it was written that way, and what tests it must pass.** Without it, prompts are unreviewable, unrollbackable, and irreproducible when the author leaves the team.',
    quickFacts: [
      '6 templates covering the full prompt lifecycle: One-Liner Card to API Config Block',
      'One-Liner Card takes under 2 minutes and prevents a common documentation failure',
      'Store documentation alongside the prompt — not in a separate system',
      'The "why" field (change rationale) is the most important field in any template',
      'Version Block + Change Rationale required for every production prompt modification',
      'PromptHub keeps prompt versions and logs parameter changes, which covers much of the Version Block',
    ],
    toc: [
      { label: 'Why Undocumented Prompts Break Teams', anchor: 'why_documentation' },
      { label: '6 Prompt Documentation Templates', anchor: 'six_templates' },
      { label: 'A Copyable Prompt Documentation Template', anchor: 'copy_template' },
      { label: "A Filled-In Prompt Documentation Example", anchor: 'filled_example' },
      { label: 'Where to Store Prompt Documentation', anchor: 'storage_options' },
      { label: 'Common Documentation Mistakes', anchor: 'common_doc_mistakes' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Related Reading', anchor: 'related_reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'en',
      headline: 'Prompt Documentation Templates: 6 Reusable Formats for Teams',
      description: '6 prompt documentation templates: One-Liner Card, Version Block, Test Suite Header, Decision Log, Change Rationale, API Config Block. Under 10 minutes each.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['prompt documentation', 'prompt templates', 'prompt management', 'prompt engineering team', 'prompt version control'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'en'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'Six templates cover the full prompt lifecycle: One-Liner Card (2 minutes, prevents purpose loss), Version Block (tracks changes), Test Suite Header (defines pass criteria), Decision Log (records design choices), Change Rationale (explains why), API Config Block (production parameters). Store documentation with the prompt — never separately.',
        ],
      },
      key_takeaways: {
        title: 'Key Takeaways',
        items: [
          'Every production prompt needs at minimum a One-Liner Card (purpose, model, date, author)',
          'Every modified prompt needs a Version Block (what changed, why, test result)',
          'Every tested prompt needs a Test Suite Header (pass criteria, golden examples, failure modes)',
          'Store documentation in the same system as the prompt — separate docs get abandoned',
          'The change rationale ("why") is the most important field: teams that skip it revert to old patterns when the author leaves',
          'PromptHub offers built-in version history and review; Git works for engineering teams with good commit discipline',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'Why Undocumented Prompts Break Teams',
        snippets: [
          { type: 'in-one-sentence', text: 'Undocumented prompts break teams through silent regression, duplication, and knowledge loss — each preventable with 5–10 minutes of documentation per prompt.' },
          { type: 'in-plain-terms', text: 'When a prompt has no record of what it does or why it was written that way, the team can\'t safely change it, recover it after an edit, or hand it off to a new member without context.' },
        ],
        content: [
          '**Undocumented prompts break teams in three ways: silent regression (no record of what changed), duplication (teams re-write existing prompts because they can\'t find them), and knowledge loss (prompts become unmaintainable when the author leaves).** Each failure is preventable with 5–10 minutes of documentation per prompt.',
          'Silent regression is often the costliest failure. A team modifies a production prompt to fix one issue, inadvertently breaks another, and has no baseline to compare against. Without version history and a test suite header, diagnosing the regression requires manual comparison and guesswork.',
          'Use documentation for every prompt used more than once, stored in shared infrastructure, or deployed to production. Skip it for one-time exploratory prompts used in a single session.',
        ],
        callouts: [
          { type: 'warning', label: 'Silent regression risk', text: 'Without a Version Block and golden examples, a team modifying a production prompt has no baseline. Every edit is a guess about what the previous state was.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 Prompt Documentation Templates',
        content: [
          '**Six templates cover the full prompt lifecycle from first draft to production retirement.** Each template is designed to take under 10 minutes to complete and provide the minimum information required for each lifecycle stage.',
        ],
        numberedItems: [
          { title: 'One-Liner Card', whyItMatters: 'Purpose: capture the minimum viable record for any reused prompt. Fields: prompt name, purpose (1 sentence), target model, date created, author. Use when: a prompt is saved for the first time. Storage: any shared tool (Notion, Git, PromptHub).' },
          { title: 'Version Block', whyItMatters: 'Purpose: track prompt history for prompts that change over time. Fields: version number, date modified, author, what changed (1 sentence), reason for change (1 sentence), test result summary. Use when: a prompt is modified. Storage: Git commit message or PromptHub version entry.' },
          { title: 'Test Suite Header', whyItMatters: 'Purpose: define the acceptance criteria before writing tests. Fields: test goal (what the prompt must do), pass criteria (what output characteristics define success), golden examples (2–3 input/output pairs), known failure modes. Use when: a prompt enters the test suite. Storage: alongside the test file in Git or Braintrust project.' },
          { title: 'Decision Log', whyItMatters: 'Purpose: record design decisions that aren\'t obvious from the prompt text. Fields: decision made, alternatives considered, reason this option was chosen, date. Use when: a non-obvious design choice is made (e.g., why a specific effort level or temperature was set, why a particular constraint was added). Storage: doc linked from version block.' },
          { title: 'Change Rationale', whyItMatters: 'Purpose: explain why a prompt was changed in terms that allow the change to be reversed or replicated. Fields: problem statement (what was wrong), change made, expected improvement, measured result. Use when: a prompt is modified in response to a failure or regression. Storage: Git commit body or PromptHub change note.' },
          { title: 'API Config Block', whyItMatters: 'Purpose: record the model parameters used in production. Fields: model (e.g., GPT-6.2 Sol, Claude Sonnet 5.5), reasoning effort, temperature and top_p where the model accepts them, max tokens, stop sequences, system prompt version, user prompt version. Use when: a prompt is deployed to production. Storage: deployment config file, referenced in version block.' },
        ],
        callouts: [
          { type: 'insight', label: 'Template selection guide', text: 'New prompt → One-Liner Card. Modified prompt → Version Block. Tested prompt → Test Suite Header. Design decision made → Decision Log. Changed after failure → Change Rationale. Deployed to production → API Config Block.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'A Copyable Prompt Documentation Template',
        content: [
          '**One Markdown file per prompt can hold all six templates.** Keep it next to the prompt, fill the header first and add the other blocks when they apply.',
          'Besides the six blocks, record the input variables, the expected output format, one named owner and what triggers a review, for example a model change. If your model rejects sampling settings, leave them out: [Claude Sonnet 5.5 returns an error](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide) for temperature, top_p and top_k.',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "A Filled-In Prompt Documentation Example",
        content: [
          "**A filled-in record shows how much detail is enough: one line per field, and two extra blocks for bad input and non-goals.** The example below is illustrative; replace the placeholders in angle brackets with your own model ID and test counts.",
          "The bad-input block says what the prompt should return when the input is empty or off-topic, so a tester can check it. The non-goals block lists what the prompt should not do, which helps a later editor avoid widening its job by accident.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Where to Store Prompt Documentation',
        content: [
          '**Store prompt documentation in the same system as the prompt.** If the prompt lives in code, store docs in Git. If it lives in a GUI tool, store docs in that tool\'s notes or linked doc.',
        ],
        items: [
          'Git: best for engineering teams with prompts stored as files. Commit messages serve as version blocks. Free. Requires discipline. No built-in reviewer workflow.',
          'PromptHub: prompt management with version history and merge requests for team review. USD list prices on 13 December 2026, monthly billing: Free $0 (public prompts only), Pro $12 per month (one user), Team $20 per user per month (adds evaluations and CI pipelines). Yearly billing: $9 and $15.',
          'Notion: works for teams managing prompts as documents rather than code. Easy to set up. It keeps page version history but has no prompt-specific testing — treat as a documentation layer, not a source of truth.',
          'Braintrust: runs evaluations with datasets and scorers and supports prompt versioning. Keep the Test Suite Header next to the evaluation results there.',
          'PromptQuorum: [prompt optimization platform](/features) for sending documented prompts to 25+ AI models at once. Use it to check whether a documented prompt holds up across models before committing a version. Free public beta.',
        ],
        callouts: [
          { type: 'tip', label: 'Co-locate documentation', text: 'Documentation stored in a separate system (Notion, Confluence, Google Docs) from the prompt tends to go stale. Documentation that lives with the prompt is far easier to keep current.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'Common Documentation Mistakes',
        mistakes: [
          {
            mistake: 'No documentation at all',
            problem: 'Prompts can\'t be recovered after edits, team can\'t understand why a prompt was written a certain way',
            fix: 'Use at minimum the One-Liner Card template — 3 fields, under 2 minutes',
          },
          {
            mistake: 'Documentation stored separately from the prompt',
            problem: 'Documentation goes stale as prompts change; teams forget to update it',
            fix: 'Store documentation in the same file or Git commit as the prompt itself',
          },
          {
            mistake: 'Missing "why" field — only describes what the prompt does',
            problem: 'Future editors don\'t know constraints, can\'t safely refactor',
            fix: 'Add a "rationale" field to every template: 1-2 sentences on why this structure was chosen',
          },
          {
            mistake: 'No version block',
            problem: 'No way to know if the prompt running in production matches the documented version',
            fix: 'Add version and dateModified to every production prompt file',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Why do prompts need documentation?', a: 'Prompts without documentation can\'t be reviewed, audited, or reproduced. When the author changes the prompt and leaves no record, the team can\'t diagnose regressions, can\'t roll back to a known-good version, and can\'t onboard new members.' },
          { q: 'What is the minimum documentation a prompt needs?', a: 'The minimum is a one-liner card: prompt purpose (one sentence), target model, date created, and author. This takes 2 minutes to write and prevents a common documentation failure — prompts whose purpose is unknown 6 months later.' },
          { q: 'Where should prompt documentation be stored?', a: 'Store prompt documentation in the same location as the prompt itself. Git works for prompts stored as code files. PromptHub provides structured storage with version history and merge requests for review. Notion works for teams managing prompts as documents; it keeps page history but is not built for prompt versioning.' },
          { q: 'How detailed does a change rationale need to be?', a: 'Three lines: what changed (one sentence), why (the problem the change solves), and what test confirmed it worked. Teams that skip the "why" tend to revert to the previous pattern after the author leaves.' },
          { q: 'Which documentation template should I use for a new prompt?', a: 'Start with the One-Liner Card. If the prompt goes to production, upgrade to a Version Block. If it has multiple test cases, add a Test Suite Header. If it required a non-obvious design decision, add a Decision Log.' },
          { q: 'How often should I update prompt documentation?', a: 'Update whenever the prompt text changes. Add a version bump and a Change Rationale entry for every substantive edit. Do not update documentation retroactively.' },
          { q: 'What is a prompt documentation template?', a: 'A fixed set of fields you fill in for each prompt: purpose, target model, author, date, input variables, expected output, test criteria and change history. It documents a prompt; it is not the prompt itself.' },
          { q: 'Can I use these templates in PromptHub?', a: 'Yes. PromptHub keeps version history and logs changes to prompts, parameters and models when you open a merge request. Keep the fields it does not have, such as the change rationale, in your own template or the merge request discussion.' },
          { q: 'Can I use these templates for prompts that generate code documentation?', a: 'Yes. A prompt that writes docstrings or README text is documented like any other: record the input (file or function), the required output format, a few golden input and output pairs, and known failure modes such as describing behaviour the code does not have.' },
          { q: "Should prompt documentation record non-goals and bad input?", a: "Yes, for prompts that are reused or run in production. Write one line on what the prompt returns for empty or off-topic input and one line on what it should not do. Both give a reviewer something concrete to check." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'Related Reading',
        items: [
          { title: 'Prompt Version Control', url: '/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Prompt Governance in Production', url: '/prompt-engineering/prompt-governance-in-production' },
          { title: 'Prompt Library Management for Teams', url: '/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Build a Prompt Library', url: '/prompt-engineering/build-a-prompt-library' },
          { title: 'Prompt Review Workflow for Teams', url: '/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Team-Steuerung',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-de.webp',
    title: 'Prompt-Dokumentationsvorlagen: 6 wiederverwendbare Formate',
    seoTitle: 'Prompt-Dokumentationsvorlagen: 6 Formate für Teams',
    intro: 'Undokumentierte Prompts scheitern lautlos, werden dupliziert und können nicht auditiert werden. Sechs wiederverwendbare Dokumentationsvorlagen decken jeden Lebenszyklus-Abschnitt ab — von einfachen Einzeilern bis zu versionierten Produktions-Prompts mit Prüfverlauf.',
    metaDescription: '6 Prompt-Dokumentationsvorlagen: Einzeiler-Karte, Versionsblock, Testsuite-Header, Entscheidungsprotokoll, Änderungsbegründung, API-Block. In 10 Minuten.',
    ogDescription: 'Prompts in 6 Formaten dokumentieren: von Einzeiler-Karten für schnelle Speicherungen bis zu API-Konfigurationsblöcken für die Produktion. Dokumentation direkt beim Prompt aufbewahren.',
    twitterDescription: 'Undokumentierte Prompts scheitern lautlos. 6 Vorlagen, jeweils unter 10 Minuten. Von der Einzeiler-Karte bis zum API-Konfigurationsblock.',
    publishDate: '2026-05-02',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt-Dokumentation',
    leadAnswerBlock: '**Prompt-Dokumentation ist die strukturierte Aufzeichnung dessen, was ein Prompt tut, warum er so geschrieben wurde und welche Tests er bestehen muss.** Ohne sie sind Prompts nicht überprüfbar, nicht zurückrollbar und nicht reproduzierbar.',
    quickFacts: [
      '6 Vorlagen für den vollständigen Prompt-Lebenszyklus: Einzeiler-Karte bis API-Konfigurationsblock',
      'Einzeiler-Karte dauert unter 2 Minuten und verhindert einen häufigen Dokumentationsfehler',
      'Dokumentation direkt beim Prompt speichern — nicht in einem separaten System',
      'Das „Warum"-Feld (Änderungsbegründung) ist das wichtigste Feld jeder Vorlage',
      'Versionsblock + Änderungsbegründung für jede Produktions-Prompt-Änderung erforderlich',
      'PromptHub speichert Versionen und protokolliert Parameteränderungen, was viele Felder des Versionsblocks abdeckt',
    ],
    toc: [
      { label: 'Warum undokumentierte Prompts Teams zerstören', anchor: 'why_documentation' },
      { label: '6 Prompt-Dokumentationsvorlagen', anchor: 'six_templates' },
      { label: 'Vorlage zur Prompt-Dokumentation zum Kopieren', anchor: 'copy_template' },
      { label: "Ausgefülltes Beispiel einer Prompt-Dokumentation", anchor: 'filled_example' },
      { label: 'Wo Prompt-Dokumentation gespeichert werden soll', anchor: 'storage_options' },
      { label: 'Häufige Dokumentationsfehler', anchor: 'common_doc_mistakes' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Weiterführende Artikel', anchor: 'related_reading' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/de/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'de',
      headline: 'Prompt-Dokumentationsvorlagen: 6 wiederverwendbare Formate',
      description: '6 Prompt-Dokumentationsvorlagen: Einzeiler-Karte, Versionsblock, Testsuite-Header, Entscheidungsprotokoll, Änderungsbegründung und API-Konfigurationsblock.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['Prompt-Dokumentation', 'Prompt-Vorlagen', 'Prompt-Management', 'Prompt-Engineering-Team'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'de'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'Sechs Vorlagen decken den vollständigen Prompt-Lebenszyklus ab: Einzeiler-Karte (2 Minuten, verhindert Zweckverlust), Versionsblock (verfolgt Änderungen), Testsuite-Header (definiert Abnahmekriterien), Entscheidungsprotokoll (erfasst Designentscheidungen), Änderungsbegründung (erklärt Warum), API-Konfigurationsblock (Produktionsparameter). Dokumentation direkt beim Prompt speichern — niemals getrennt.',
        ],
      },
      key_takeaways: {
        title: 'Wichtigste Erkenntnisse',
        items: [
          'Jeder Produktions-Prompt benötigt mindestens eine Einzeiler-Karte (Zweck, Modell, Datum, Autor)',
          'Jeder geänderte Prompt benötigt einen Versionsblock (Was geändert wurde, warum, Testergebnis)',
          'Jeder getestete Prompt benötigt einen Testsuite-Header (Erfolgskriterien, Golden-Examples, Fehlermuster)',
          'Dokumentation am selben Ort wie der Prompt speichern — separate Dokumente werden aufgegeben',
          'Die Änderungsbegründung ("Warum") ist das wichtigste Feld',
          'PromptHub bringt Versionsverlauf und Prüfung mit; Git passt für Entwicklerteams mit guter Commit-Disziplin',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'Warum undokumentierte Prompts Teams zerstören',
        snippets: [
          { type: 'in-one-sentence', text: 'Undokumentierte Prompts zerstören Teams durch stille Regression, Duplizierung und Wissensverlust — jedes durch 5–10 Minuten Dokumentation pro Prompt vermeidbar.' },
          { type: 'in-plain-terms', text: 'Wenn ein Prompt keine Aufzeichnung darüber hat, was er tut oder warum er so geschrieben wurde, kann das Team ihn nicht sicher ändern, nach einer Bearbeitung nicht wiederherstellen oder ohne Kontext an ein neues Mitglied weitergeben.' },
        ],
        content: [
          '**Undokumentierte Prompts scheitern auf drei Arten: stille Regression (kein Nachweis, was sich geändert hat), Duplizierung und Wissensverlust.** Jeder Fehler ist mit 5–10 Minuten Dokumentation pro Prompt vermeidbar.',
          'Stille Regression ist oft die teuerste Fehlerart. Ein Team ändert einen Produktions-Prompt, um ein Problem zu beheben, beschädigt dabei unbeabsichtigt ein anderes und hat keine Ausgangsbasis für den Vergleich.',
          'Dokumentieren Sie jeden Prompt, der mehr als einmal verwendet, in gemeinsamer Infrastruktur gespeichert oder in der Produktion eingesetzt wird. Einmalige Versuchs-Prompts in einer einzigen Sitzung brauchen das nicht.',
        ],
        callouts: [
          { type: 'warning', label: 'Risiko stiller Regression', text: 'Ohne Versionsblock und Golden Examples hat ein Team, das einen Produktions-Prompt modifiziert, keine Basislinie. Jede Bearbeitung ist eine Vermutung über den vorherigen Zustand.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 Prompt-Dokumentationsvorlagen',
        content: [
          '**Sechs Vorlagen decken den gesamten Prompt-Lebenszyklus ab.** Jede Vorlage ist so konzipiert, dass sie in unter 10 Minuten ausgefüllt werden kann.',
        ],
        numberedItems: [
          { title: 'Einzeiler-Karte', whyItMatters: 'Zweck: minimaler Nachweis für jeden wiederverwendeten Prompt. Felder: Prompt-Name, Zweck (1 Satz), Zielmodell, Erstellungsdatum, Autor. Einsatz: wenn ein Prompt erstmals gespeichert wird. Ablage: ein gemeinsames Werkzeug (Notion, Git, PromptHub).' },
          { title: 'Versionsblock', whyItMatters: 'Zweck: Prompt-Verlauf verfolgen. Felder: Versionsnummer, Änderungsdatum, Autor, Was geändert wurde (1 Satz), Grund für die Änderung (1 Satz), Testergebnis-Zusammenfassung. Einsatz: wenn ein Prompt geändert wird. Ablage: Git-Commit-Nachricht oder Versionseintrag in PromptHub.' },
          { title: 'Testsuite-Header', whyItMatters: 'Zweck: Abnahmekriterien vor dem Schreiben von Tests definieren. Felder: Testziel, Erfolgskriterien, Golden-Examples (2–3 Ein-/Ausgabe-Paare), bekannte Fehlermuster. Einsatz: wenn ein Prompt in die Testsuite aufgenommen wird. Ablage: neben der Testdatei in Git oder im Braintrust-Projekt.' },
          { title: 'Entscheidungsprotokoll', whyItMatters: 'Zweck: Designentscheidungen aufzeichnen, die nicht offensichtlich sind. Felder: getroffene Entscheidung, betrachtete Alternativen, Begründung, Datum. Einsatz: bei einer nicht offensichtlichen Entscheidung (etwa zur Reasoning-Stufe oder Temperatur). Ablage: Dokument, auf das der Versionsblock verweist.' },
          { title: 'Änderungsbegründung', whyItMatters: 'Zweck: erklären, warum ein Prompt geändert wurde. Felder: Problembeschreibung, vorgenommene Änderung, erwartete Verbesserung, gemessenes Ergebnis. Einsatz: wenn ein Prompt nach einem Fehler oder einer Regression geändert wird. Ablage: Git-Commit-Text oder Änderungsnotiz in PromptHub.' },
          { title: 'API-Konfigurationsblock', whyItMatters: 'Zweck: Modellparameter in der Produktion aufzeichnen. Felder: Modell (z. B. GPT-6.2 Sol, Claude Sonnet 5.5), Reasoning-Stufe, Temperatur und Top-P, sofern das Modell sie annimmt, Max-Tokens, Stop-Sequenzen, System-Prompt-Version, User-Prompt-Version. Einsatz: beim Produktivsetzen. Ablage: Deployment-Konfigurationsdatei, im Versionsblock referenziert.' },
        ],
        callouts: [
          { type: 'insight', label: 'Vorlagenauswahl-Leitfaden', text: 'Neuer Prompt → Einzeiler-Karte. Geänderter Prompt → Versionsblock. Getesteter Prompt → Testsuite-Header. Designentscheidung getroffen → Entscheidungsprotokoll. Nach Ausfall geändert → Änderungsbegründung. In Produktion deployt → API-Konfigurationsblock.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'Vorlage zur Prompt-Dokumentation zum Kopieren',
        content: [
          '**Eine Markdown-Datei pro Prompt kann alle sechs Vorlagen aufnehmen.** Legen Sie sie neben den Prompt, füllen Sie zuerst den Kopf aus und ergänzen Sie die übrigen Blöcke bei Bedarf.',
          'Halten Sie zusätzlich die Eingabevariablen, das erwartete Ausgabeformat, eine verantwortliche Person und den Auslöser für eine Überprüfung fest, etwa einen Modellwechsel. Lehnt Ihr Modell Sampling-Einstellungen ab, lassen Sie sie weg: [Claude Sonnet 5.5 gibt bei temperature, top_p und top_k einen Fehler zurück](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide).',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "Ausgefülltes Beispiel einer Prompt-Dokumentation",
        content: [
          "**Ein ausgefüllter Eintrag zeigt, wie viel Detail genügt: eine Zeile pro Feld und zwei Zusatzblöcke für fehlerhafte Eingaben und Nicht-Ziele.** Das folgende Beispiel dient der Veranschaulichung; ersetzen Sie die Platzhalter in spitzen Klammern durch Ihre Modell-ID und Ihre Testzahlen.",
          "Der Block zu fehlerhaften Eingaben legt fest, was der Prompt bei leerer oder themenfremder Eingabe zurückgeben soll, damit es sich testen lässt. Der Block „Nicht-Ziele“ nennt, was der Prompt nicht tun soll, und hilft späteren Bearbeitern, seine Aufgabe nicht versehentlich auszuweiten.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Wo Prompt-Dokumentation gespeichert werden soll',
        content: [
          '**Speichern Sie die Prompt-Dokumentation im selben System wie den Prompt.**',
        ],
        items: [
          'Git: am besten für Engineering-Teams mit Prompts als Dateien. Commit-Nachrichten dienen als Versionsblöcke. Kostenlos.',
          'PromptHub: Prompt-Management mit Versionsverlauf und Merge-Requests für die Prüfung im Team. Listenpreise in US-Dollar am 13. Dezember 2026 bei monatlicher Abrechnung: Free 0 $ (nur öffentliche Prompts), Pro 12 $ pro Monat (ein Nutzer), Team 20 $ pro Nutzer und Monat (zusätzlich Evaluierungen und CI-Pipelines). Bei jährlicher Abrechnung 9 $ bzw. 15 $.',
          'Notion: für Teams, die Prompts als Dokumente verwalten. Einfach einzurichten. Es gibt einen Seitenverlauf, aber keine auf Prompts zugeschnittenen Tests.',
          'Braintrust: führt Evaluierungen mit Datensätzen und Scorern aus und unterstützt Prompt-Versionierung. Dort kann der Testsuite-Header neben den Ergebnissen liegen.',
          'PromptQuorum: [Plattform zur Prompt-Optimierung](/de/features), die dokumentierte Prompts gleichzeitig an mehr als 25 KI-Modelle sendet. So prüfen Sie vor dem Festschreiben einer Version, ob der Prompt modellübergreifend funktioniert. Kostenlose öffentliche Beta.',
        ],
        callouts: [
          { type: 'tip', label: 'Dokumentation gemeinsam aufbewahren', text: 'Dokumentation in einem separaten System (Notion, Confluence, Google Docs) wird meist schnell veraltet. Dokumentation beim Prompt lässt sich viel leichter aktuell halten.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'Häufige Dokumentationsfehler',
        mistakes: [
          {
            mistake: 'Gar keine Dokumentation',
            problem: 'Prompts können nach Bearbeitungen nicht wiederhergestellt werden; das Team versteht nicht, warum ein Prompt so geschrieben wurde',
            fix: 'Verwenden Sie mindestens die Einzeiler-Karte — 3 Felder, unter 2 Minuten',
          },
          {
            mistake: 'Dokumentation getrennt vom Prompt gespeichert',
            problem: 'Dokumentation veraltet, wenn sich Prompts ändern; Teams vergessen, sie zu aktualisieren',
            fix: 'Dokumentation in derselben Datei oder demselben Git-Commit wie den Prompt speichern',
          },
          {
            mistake: 'Fehlendes „Warum"-Feld — beschreibt nur, was der Prompt tut',
            problem: 'Zukünftige Bearbeiter kennen keine Einschränkungen und können nicht sicher refaktorieren',
            fix: 'Ein „Begründung"-Feld zu jeder Vorlage hinzufügen: 1–2 Sätze, warum diese Struktur gewählt wurde',
          },
          {
            mistake: 'Kein Versionsblock',
            problem: 'Kein Weg zu wissen, ob der in der Produktion laufende Prompt mit der dokumentierten Version übereinstimmt',
            fix: 'Version und Änderungsdatum zu jeder Produktions-Prompt-Datei hinzufügen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Warum brauchen Prompts eine Dokumentation?', a: 'Prompts ohne Dokumentation können nicht geprüft, auditiert oder reproduziert werden. Das Team kann keine Regressionen diagnostizieren und nicht auf bekannte gute Versionen zurückrollen.' },
          { q: 'Was ist die Mindestdokumentation für einen Prompt?', a: 'Das Minimum ist eine Einzeiler-Karte: Prompt-Zweck (ein Satz), Zielmodell, Erstellungsdatum, Autor. Dauert 2 Minuten und verhindert einen häufigen Dokumentationsfehler.' },
          { q: 'Wo soll Prompt-Dokumentation gespeichert werden?', a: 'Am selben Ort wie der Prompt selbst. Git für Code-Dateien, PromptHub für strukturierte Speicherung mit Versionsverlauf.' },
          { q: 'Wie detailliert muss eine Änderungsbegründung sein?', a: 'Drei Zeilen: Was geändert wurde, warum, und welcher Test bestätigt hat, dass es funktioniert.' },
          { q: 'Welche Vorlage für einen neuen Prompt?', a: 'Mit der Einzeiler-Karte beginnen. Bei Produktion: Versionsblock hinzufügen. Bei mehreren Tests: Testsuite-Header. Bei nicht offensichtlicher Designentscheidung: Entscheidungsprotokoll.' },
          { q: 'Wie oft soll die Dokumentation aktualisiert werden?', a: 'Bei jeder Änderung des Prompt-Texts. Versions-Bump und Änderungsbegründung für jede wesentliche Bearbeitung. Nicht rückwirkend aktualisieren.' },
          { q: 'Kann ich diese Vorlagen in PromptHub verwenden?', a: 'Ja. PromptHub führt einen Versionsverlauf und protokolliert bei einem Merge-Request Änderungen an Prompt, Parametern und Modell. Felder, die dort fehlen, etwa die Änderungsbegründung, halten Sie in Ihrer Vorlage oder in der Diskussion zum Merge-Request fest.' },
          { q: 'Was ist eine Vorlage für die Prompt-Dokumentation?', a: 'Ein fester Satz von Feldern, die Sie für jeden Prompt ausfüllen: Zweck, Zielmodell, Autor, Datum, Eingabevariablen, erwartete Ausgabe, Testkriterien und Änderungsverlauf. Sie dokumentiert einen Prompt und ist nicht der Prompt selbst.' },
          { q: 'Eignen sich die Vorlagen auch für Prompts, die Code-Dokumentation erzeugen?', a: 'Ja. Ein Prompt, der Docstrings oder README-Texte schreibt, wird wie jeder andere dokumentiert: Eingabe (Datei oder Funktion), geforderte Ausgabeform, einige Golden-Examples und bekannte Fehlermuster, etwa beschriebenes Verhalten, das der Code nicht hat.' },
          { q: "Gehören Nicht-Ziele und fehlerhafte Eingaben in die Prompt-Dokumentation?", a: "Ja, bei Prompts, die wiederverwendet werden oder produktiv laufen. Halten Sie in je einer Zeile fest, was der Prompt bei leerer oder themenfremder Eingabe zurückgibt und was er nicht tun soll. Beides gibt Prüfern etwas Konkretes zum Kontrollieren." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'Weiterführende Artikel',
        items: [
          { title: 'Versionskontrolle für Prompts', url: '/de/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Prompt-Governance in der Produktion', url: '/de/prompt-engineering/prompt-governance-in-production' },
          { title: 'Prompt-Bibliotheken für Teams verwalten', url: '/de/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Eine Prompt-Bibliothek aufbauen', url: '/de/prompt-engineering/build-a-prompt-library' },
          { title: 'Prompt-Review-Workflow für Teams', url: '/de/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Team Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-es.webp',
    title: 'Plantillas de documentación de prompts: 6 formatos reutilizables para equipos',
    seoTitle: 'Documentación de prompts: 6 plantillas para equipos',
    intro: 'Los prompts sin documentar fallan en silencio, se duplican y no pueden auditarse. Seis plantillas de documentación reutilizables cubren cada etapa del ciclo de vida de un prompt — desde one-liners de un solo uso hasta prompts de producción versionados con historial de revisiones.',
    metaDescription: '6 plantillas de documentación de prompts: Tarjeta One-Liner, Bloque de Versión, Suite de Pruebas, Registro de Decisiones y Config API. Menos de 10 min.',
    ogDescription: 'Documenta prompts en 6 formatos: desde tarjetas one-liner para guardado rápido hasta bloques de configuración API para producción. Almacena junto a los prompts, no por separado.',
    twitterDescription: 'Los prompts sin documentar fallan en silencio. 6 plantillas, menos de 10 minutos cada una. De la Tarjeta One-Liner al Bloque de Config API.',
    publishDate: '2026-05-02',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Documentation',
    leadAnswerBlock: '**La documentación de prompts es el registro estructurado de qué hace un prompt, por qué se escribió así y qué pruebas debe superar.** Sin ella, los prompts no pueden revisarse, revertirse ni reproducirse cuando el autor abandona el equipo.',
    quickFacts: [
      '6 plantillas que cubren el ciclo de vida completo del prompt: de la Tarjeta One-Liner al Bloque de Config API',
      'La Tarjeta One-Liner tarda menos de 2 minutos y previene un fallo de documentación frecuente',
      'Almacena la documentación junto al prompt — no en un sistema separado',
      'El campo "por qué" (justificación de cambio) es el campo más importante en cualquier plantilla',
      'Bloque de Versión + Justificación de Cambio requeridos para cada modificación de prompt en producción',
      'PromptHub guarda versiones y registra cambios de parámetros, lo que cubre buena parte del Bloque de Versión',
    ],
    toc: [
      { label: 'Por qué los prompts sin documentar rompen los equipos', anchor: 'why_documentation' },
      { label: '6 plantillas de documentación de prompts', anchor: 'six_templates' },
      { label: 'Plantilla de documentación de prompts para copiar', anchor: 'copy_template' },
      { label: "Ejemplo completado de documentación de un prompt", anchor: 'filled_example' },
      { label: 'Dónde almacenar la documentación de prompts', anchor: 'storage_options' },
      { label: 'Errores comunes de documentación', anchor: 'common_doc_mistakes' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Lectura relacionada', anchor: 'related_reading' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/es/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'es',
      headline: 'Plantillas de documentación de prompts: 6 formatos reutilizables para equipos',
      description: '6 plantillas de documentación de prompts: Tarjeta One-Liner, Bloque de Versión, Encabezado de Suite de Pruebas, Registro de Decisiones, Justificación de Cambio, Bloque de Config API.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['documentación de prompts', 'plantillas de prompts', 'gestión de prompts', 'equipo de prompt engineering'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'es'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'Seis plantillas cubren el ciclo de vida completo del prompt: Tarjeta One-Liner (2 minutos, previene la pérdida de propósito), Bloque de Versión (rastrea cambios), Encabezado de Suite de Pruebas (define criterios de éxito), Registro de Decisiones (registra elecciones de diseño), Justificación de Cambio (explica el por qué), Bloque de Config API (parámetros de producción). Almacena la documentación con el prompt — nunca por separado.',
        ],
      },
      key_takeaways: {
        title: 'Puntos clave',
        items: [
          'Todo prompt de producción necesita como mínimo una Tarjeta One-Liner (propósito, modelo, fecha, autor)',
          'Todo prompt modificado necesita un Bloque de Versión (qué cambió, por qué, resultado de prueba)',
          'Todo prompt probado necesita un Encabezado de Suite de Pruebas (criterios de éxito, ejemplos golden, modos de fallo)',
          'Almacena la documentación en el mismo sistema que el prompt — los docs separados quedan abandonados',
          'La justificación del cambio ("por qué") es el campo más importante: los equipos que la omiten vuelven a los patrones anteriores cuando el autor se va',
          'PromptHub incluye historial de versiones y revisión; Git funciona para equipos de ingeniería con buena disciplina de commits',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'Por qué los prompts sin documentar rompen los equipos',
        snippets: [
          { type: 'in-one-sentence', text: 'Los prompts sin documentar rompen los equipos mediante regresión silenciosa, duplicación y pérdida de conocimiento — cada una prevenible con 5–10 minutos de documentación por prompt.' },
          { type: 'in-plain-terms', text: 'Cuando un prompt no tiene registro de qué hace ni por qué se escribió así, el equipo no puede cambiarlo de forma segura, recuperarlo después de una edición ni entregárselo a un nuevo miembro sin contexto.' },
        ],
        content: [
          '**Los prompts sin documentar rompen los equipos de tres maneras: regresión silenciosa (sin registro de qué cambió), duplicación (los equipos reescriben prompts existentes porque no los encuentran) y pérdida de conocimiento (los prompts se vuelven imposibles de mantener cuando el autor se va).** Cada fallo es prevenible con 5–10 minutos de documentación por prompt.',
          'La regresión silenciosa suele ser el fallo más costoso. Un equipo modifica un prompt de producción para solucionar un problema, inadvertidamente rompe otro, y no tiene un baseline con el que comparar. Sin historial de versiones y un encabezado de suite de pruebas, diagnosticar la regresión requiere comparación manual y suposiciones.',
          'Usa documentación para todo prompt utilizado más de una vez, almacenado en infraestructura compartida o desplegado en producción. Omítela para prompts exploratorios de un solo uso en una única sesión.',
        ],
        callouts: [
          { type: 'warning', label: 'Riesgo de regresión silenciosa', text: 'Sin un Bloque de Versión y ejemplos golden, un equipo que modifica un prompt de producción no tiene baseline. Cada edición es una suposición sobre cuál era el estado anterior.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 plantillas de documentación de prompts',
        content: [
          '**Seis plantillas cubren el ciclo de vida completo del prompt desde el primer borrador hasta la retirada en producción.** Cada plantilla está diseñada para completarse en menos de 10 minutos y proporcionar la información mínima requerida para cada etapa del ciclo de vida.',
        ],
        numberedItems: [
          { title: 'Tarjeta One-Liner', whyItMatters: 'Propósito: capturar el registro mínimo para cualquier prompt reutilizado. Campos: nombre del prompt, propósito (1 oración), modelo objetivo, fecha de creación, autor. Úsala cuando: un prompt se guarda por primera vez. Almacenamiento: cualquier herramienta compartida (Notion, Git, PromptHub).' },
          { title: 'Bloque de Versión', whyItMatters: 'Propósito: rastrear el historial de prompts que cambian con el tiempo. Campos: número de versión, fecha de modificación, autor, qué cambió (1 oración), razón del cambio (1 oración), resumen del resultado de prueba. Úsalo cuando: se modifica un prompt. Almacenamiento: mensaje de commit de Git o entrada de versión en PromptHub.' },
          { title: 'Encabezado de Suite de Pruebas', whyItMatters: 'Propósito: definir los criterios de aceptación antes de escribir las pruebas. Campos: objetivo de la prueba (qué debe hacer el prompt), criterios de éxito (qué características de salida definen el éxito), ejemplos golden (2–3 pares entrada/salida), modos de fallo conocidos. Úsalo cuando: un prompt entra en la suite de pruebas. Almacenamiento: junto al archivo de prueba en Git o en el proyecto de Braintrust.' },
          { title: 'Registro de Decisiones', whyItMatters: 'Propósito: registrar decisiones de diseño que no son obvias en el texto del prompt. Campos: decisión tomada, alternativas consideradas, razón por la que se eligió esta opción, fecha. Úsalo cuando: se toma una decisión de diseño no obvia (por ejemplo, por qué se fijó un nivel de razonamiento o una temperatura). Almacenamiento: doc enlazado desde el bloque de versión.' },
          { title: 'Justificación de Cambio', whyItMatters: 'Propósito: explicar por qué se cambió un prompt en términos que permitan revertir o replicar el cambio. Campos: descripción del problema (qué estaba mal), cambio realizado, mejora esperada, resultado medido. Úsalo cuando: se modifica un prompt en respuesta a un fallo o regresión. Almacenamiento: cuerpo del commit de Git o nota de cambio en PromptHub.' },
          { title: 'Bloque de Config API', whyItMatters: 'Propósito: registrar los parámetros del modelo utilizados en producción. Campos: modelo (por ejemplo, GPT-6.2 Sol, Claude Sonnet 5.5), nivel de razonamiento, temperatura y top_p si el modelo los admite, max tokens, stop sequences, versión del system prompt, versión del user prompt. Úsalo cuando: se despliega un prompt en producción. Almacenamiento: archivo de configuración de despliegue, referenciado en el bloque de versión.' },
        ],
        callouts: [
          { type: 'insight', label: 'Guía de selección de plantilla', text: 'Nuevo prompt → Tarjeta One-Liner. Prompt modificado → Bloque de Versión. Prompt probado → Encabezado de Suite de Pruebas. Decisión de diseño tomada → Registro de Decisiones. Cambiado tras un fallo → Justificación de Cambio. Desplegado en producción → Bloque de Config API.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'Plantilla de documentación de prompts para copiar',
        content: [
          '**Un archivo Markdown por prompt puede reunir las seis plantillas.** Guárdalo junto al prompt, rellena primero la cabecera y añade los demás bloques cuando correspondan.',
          'Anota además las variables de entrada, el formato de salida esperado, una persona responsable y qué activa una revisión, por ejemplo un cambio de modelo. Si tu modelo rechaza los ajustes de muestreo, omítelos: [Claude Sonnet 5.5 devuelve un error](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide) con temperature, top_p y top_k.',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "Ejemplo completado de documentación de un prompt",
        content: [
          "**Una ficha completada muestra cuánto detalle basta: una línea por campo y dos bloques adicionales para entradas erróneas y no objetivos.** El ejemplo siguiente es ilustrativo; sustituye los marcadores entre corchetes angulares por tu ID de modelo y tus recuentos de pruebas.",
          "El bloque de entradas erróneas indica qué debe devolver el prompt cuando la entrada está vacía o es ajena al tema, de modo que se pueda probar. El bloque de no objetivos enumera lo que el prompt no debe hacer y ayuda a que un editor posterior no amplíe su tarea sin querer.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Dónde almacenar la documentación de prompts',
        content: [
          '**Almacena la documentación de prompts en el mismo sistema que el prompt.** Si el prompt vive en código, almacena los docs en Git. Si vive en una herramienta GUI, almacena los docs en las notas de esa herramienta o en un doc enlazado.',
        ],
        items: [
          'Git: mejor para equipos de ingeniería con prompts almacenados como archivos. Los mensajes de commit sirven como bloques de versión. Gratuito. Requiere disciplina. Sin flujo de trabajo de revisión incorporado.',
          'PromptHub: gestión de prompts con historial de versiones y merge requests para la revisión en equipo. Precios de lista en dólares el 13 de diciembre de 2026, facturación mensual: Free $0 (solo prompts públicos), Pro $12 al mes (un usuario), Team $20 por usuario al mes (añade evaluaciones y pipelines de CI). Con facturación anual: $9 y $15.',
          'Notion: funciona para equipos que gestionan prompts como documentos en lugar de código. Fácil de configurar. Guarda el historial de páginas, pero no incluye pruebas específicas para prompts — trátalo como capa de documentación, no como fuente de verdad.',
          'Braintrust: ejecuta evaluaciones con datasets y scorers y admite versionado de prompts. Allí el Encabezado de Suite de Pruebas puede quedar junto a los resultados.',
          'PromptQuorum: [plataforma de optimización de prompts](/es/features) para enviar prompts documentados a más de 25 modelos de IA a la vez. Úsala para comprobar si un prompt documentado se sostiene entre modelos antes de confirmar una versión. Beta pública gratuita.',
        ],
        callouts: [
          { type: 'tip', label: 'Co-localiza la documentación', text: 'La documentación almacenada en un sistema separado (Notion, Confluence, Google Docs) del prompt suele quedar obsoleta. La que vive con el prompt es mucho más fácil de mantener al día.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'Errores comunes de documentación',
        mistakes: [
          {
            mistake: 'Sin documentación en absoluto',
            problem: 'Los prompts no pueden recuperarse tras ediciones, el equipo no puede entender por qué se escribió un prompt de cierta manera',
            fix: 'Usa como mínimo la plantilla Tarjeta One-Liner — 3 campos, menos de 2 minutos',
          },
          {
            mistake: 'Documentación almacenada por separado del prompt',
            problem: 'La documentación queda obsoleta a medida que cambian los prompts; los equipos olvidan actualizarla',
            fix: 'Almacena la documentación en el mismo archivo o commit de Git que el prompt',
          },
          {
            mistake: 'Campo "por qué" ausente — solo describe qué hace el prompt',
            problem: 'Los editores futuros no conocen las restricciones, no pueden refactorizar de forma segura',
            fix: 'Añade un campo "justificación" a cada plantilla: 1-2 oraciones sobre por qué se eligió esta estructura',
          },
          {
            mistake: 'Sin bloque de versión',
            problem: 'Sin forma de saber si el prompt que corre en producción coincide con la versión documentada',
            fix: 'Añade versión y dateModified a cada archivo de prompt de producción',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Por qué los prompts necesitan documentación?', a: 'Los prompts sin documentación no pueden revisarse, auditarse ni reproducirse. Cuando el autor cambia el prompt y no deja ningún registro, el equipo no puede diagnosticar regresiones, no puede volver a una versión conocida como buena ni puede incorporar a nuevos miembros.' },
          { q: '¿Cuál es la documentación mínima que necesita un prompt?', a: 'El mínimo es una tarjeta one-liner: propósito del prompt (una oración), modelo objetivo, fecha de creación y autor. Esto tarda 2 minutos en escribirse y previene un fallo de documentación frecuente — prompts cuyo propósito es desconocido 6 meses después.' },
          { q: '¿Dónde debe almacenarse la documentación de prompts?', a: 'Almacena la documentación de prompts en la misma ubicación que el prompt. Git funciona para prompts almacenados como archivos de código. PromptHub proporciona almacenamiento estructurado con historial de versiones y merge requests para la revisión. Notion funciona para equipos que gestionan prompts como documentos, guarda el historial de páginas, pero no está pensado para versionar prompts.' },
          { q: '¿Qué tan detallada debe ser una justificación de cambio?', a: 'Tres líneas: qué cambió (una oración), por qué (el problema que resuelve el cambio) y qué prueba confirmó que funcionó. Los equipos que omiten el "por qué" suelen volver al patrón anterior cuando el autor se va.' },
          { q: '¿Qué plantilla debo usar para un nuevo prompt?', a: 'Comienza con la Tarjeta One-Liner. Si el prompt va a producción, actualiza a un Bloque de Versión. Si tiene múltiples casos de prueba, añade un Encabezado de Suite de Pruebas. Si requirió una decisión de diseño no obvia, añade un Registro de Decisiones.' },
          { q: '¿Con qué frecuencia debo actualizar la documentación de prompts?', a: 'Actualiza cada vez que cambie el texto del prompt. Añade un incremento de versión y una entrada de Justificación de Cambio para cada edición sustancial. No actualices la documentación de forma retroactiva.' },
          { q: '¿Puedo usar estas plantillas en PromptHub?', a: 'Sí. PromptHub guarda el historial de versiones y, al abrir una merge request, registra los cambios en prompts, parámetros y modelos. Los campos que no tenga, como la justificación del cambio, anótalos en tu plantilla o en la discusión de la merge request.' },
          { q: '¿Qué es una plantilla de documentación de prompts?', a: 'Un conjunto fijo de campos que se rellena para cada prompt: propósito, modelo objetivo, autor, fecha, variables de entrada, salida esperada, criterios de prueba e historial de cambios. No es lo mismo que una plantilla de prompts: documenta el prompt, no lo sustituye.' },
          { q: '¿Sirven estas plantillas para prompts que generan documentación de código?', a: 'Sí. Un prompt que escribe docstrings o un README se documenta como cualquier otro: la entrada (archivo o función), el formato de salida exigido, algunos ejemplos golden y los modos de fallo conocidos, como describir un comportamiento que el código no tiene.' },
          { q: "¿La documentación de un prompt debe recoger los no objetivos y las entradas erróneas?", a: "Sí, en los prompts que se reutilizan o se ejecutan en producción. Escribe una línea sobre qué devuelve el prompt ante una entrada vacía o ajena al tema y otra sobre lo que no debe hacer. Ambas dan al revisor algo concreto que comprobar." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'Lectura relacionada',
        items: [
          { title: 'Control de versiones de prompts', url: '/es/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Governance de prompts en producción', url: '/es/prompt-engineering/prompt-governance-in-production' },
          { title: 'Gestión de biblioteca de prompts para equipos', url: '/es/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Construye una biblioteca de prompts', url: '/es/prompt-engineering/build-a-prompt-library' },
          { title: 'Flujo de revisión de prompts para equipos', url: '/es/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Team Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-ar.webp',
    title: 'قوالب توثيق الأوامر: ⁨6⁩ تنسيقات قابلة لإعادة الاستخدام للفرق',
    seoTitle: 'قوالب توثيق البرومبتات: ⁨6⁩ تنسيقات لتوثيق الفرق',
    intro: 'الأوامر غير الموثقة تفشل في صمت، وتُكرَّر، ولا يمكن تدقيقها. ستة قوالب توثيق قابلة لإعادة الاستخدام تغطي كل مرحلة من مراحل دورة حياة الأمر — من الأسطر الأحادية للاستخدام الفردي إلى الأوامر الإنتاجية ذات الإصدارات وسجل المراجعات.',
    metaDescription: '⁨6⁩ قوالب لتوثيق البرومبتات: بطاقة السطر الواحد، كتلة الإصدار، رأس مجموعة الاختبار، سجل القرارات، تهيئة ⁨API⁩. أقل من ⁨10⁩ دقائق.',
    ogDescription: 'وثّق الأوامر بـ6 تنسيقات: من بطاقات الأسطر الأحادية للحفظ السريع إلى كتل تهيئة API للإنتاج. احتفظ بالتوثيق بجانب الأوامر، لا بصورة منفصلة.',
    twitterDescription: 'الأوامر غير الموثقة تفشل في صمت. ⁨6⁩ قوالب، أقل من ⁨10⁩ دقائق لكل منها. من بطاقة السطر الواحد إلى كتلة تهيئة ⁨API⁩.',
    publishDate: '2026-05-02',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'توثيق الأوامر',
    leadAnswerBlock: '**توثيق الأوامر هو السجل المنظم لما يفعله الأمر، ولماذا كُتب بهذه الطريقة، وما هي الاختبارات التي يجب أن يجتازها.** بدونه، تصبح الأوامر غير قابلة للمراجعة والتراجع عنها، وغير قابلة للإعادة عند مغادرة مؤلفها للفريق.',
    quickFacts: [
      '6 قوالب تغطي دورة حياة الأمر بالكامل: من بطاقة السطر الواحد إلى كتلة تهيئة API',
      'تستغرق بطاقة السطر الواحد أقل من دقيقتين وتمنع أحد إخفاقات التوثيق الشائعة',
      'احتفظ بالتوثيق بجانب الأمر — لا في نظام منفصل',
      'حقل "السبب" (مبرر التغيير) هو أهم حقل في أي قالب',
      'كتلة الإصدار + مبرر التغيير مطلوبان لكل تعديل على أمر إنتاجي',
      'يحفظ PromptHub الإصدارات ويسجل تغييرات المعاملات، وهو ما يغطي جزءاً كبيراً من كتلة الإصدار',
    ],
    toc: [
      { label: 'لماذا تُدمِّر الأوامر غير الموثقة الفرق', anchor: 'why_documentation' },
      { label: '6 قوالب لتوثيق الأوامر', anchor: 'six_templates' },
      { label: 'قالب توثيق أوامر جاهز للنسخ', anchor: 'copy_template' },
      { label: "مثال معبأ لتوثيق أمر", anchor: 'filled_example' },
      { label: 'أين تحفظ توثيق الأوامر', anchor: 'storage_options' },
      { label: 'أخطاء التوثيق الشائعة', anchor: 'common_doc_mistakes' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'قراءة ذات صلة', anchor: 'related_reading' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ar/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'ar',
      headline: 'قوالب توثيق الأوامر: 6 تنسيقات قابلة لإعادة الاستخدام للفرق',
      description: '6 قوالب لتوثيق الأوامر: بطاقة السطر الواحد، كتلة الإصدار، رأس مجموعة الاختبار، سجل القرارات، مبرر التغيير، كتلة تهيئة API.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['توثيق الأوامر', 'قوالب الأوامر', 'إدارة الأوامر', 'فرق هندسة الأوامر'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'ar'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'ستة قوالب تغطي دورة حياة الأمر بالكامل: بطاقة السطر الواحد (دقيقتان، تمنع ضياع الغرض)، كتلة الإصدار (تتتبع التغييرات)، رأس مجموعة الاختبار (يحدد معايير القبول)، سجل القرارات (يسجل خيارات التصميم)، مبرر التغيير (يشرح السبب)، كتلة تهيئة API (معاملات الإنتاج). احتفظ بالتوثيق مع الأمر — لا بصورة منفصلة أبداً.',
        ],
      },
      key_takeaways: {
        title: 'النقاط الرئيسية',
        items: [
          'كل أمر إنتاجي يحتاج كحد أدنى إلى بطاقة سطر واحد (الغرض، النموذج، التاريخ، المؤلف)',
          'كل أمر معدَّل يحتاج إلى كتلة إصدار (ما الذي تغير، لماذا، نتيجة الاختبار)',
          'كل أمر مختبَر يحتاج إلى رأس مجموعة اختبار (معايير النجاح، الأمثلة الذهبية، أوضاع الفشل)',
          'احتفظ بالتوثيق في النظام ذاته الذي يحتوي على الأمر — الوثائق المنفصلة تُهجر',
          'مبرر التغيير ("السبب") هو أهم حقل: الفرق التي تتجاهله تعود إلى الأنماط القديمة عند مغادرة المؤلف',
          'يوفر PromptHub سجل إصدارات ومراجعة مدمجين؛ يعمل Git لفرق الهندسة ذات الانضباط الجيد في الالتزامات',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'لماذا تُدمِّر الأوامر غير الموثقة الفرق',
        snippets: [
          { type: 'in-one-sentence', text: 'الأوامر غير الموثقة تُدمِّر الفرق من خلال التراجع الصامت والتكرار وفقدان المعرفة — وكل ذلك قابل للوقاية بـ5-10 دقائق توثيق لكل أمر.' },
          { type: 'in-plain-terms', text: 'عندما لا يكون للأمر سجل بما يفعله أو بالسبب الذي كُتب به بتلك الطريقة، لا يستطيع الفريق تغييره بأمان، أو استعادته بعد تعديل، أو تسليمه لعضو جديد دون سياق.' },
        ],
        content: [
          '**الأوامر غير الموثقة تُدمِّر الفرق بثلاث طرق: التراجع الصامت (لا سجل لما تغير)، التكرار (الفرق تعيد كتابة الأوامر الموجودة لأنها لا تجدها)، وفقدان المعرفة (تصبح الأوامر غير قابلة للصيانة عند مغادرة المؤلف).** كل إخفاق قابل للوقاية بـ5-10 دقائق توثيق لكل أمر.',
          'غالباً ما يكون التراجع الصامت هو الإخفاق الأكثر تكلفة. يعدّل فريق ما أمراً إنتاجياً لحل مشكلة، فيكسر عن غير قصد مشكلة أخرى، ولا يملك خطاً أساسياً للمقارنة. بدون سجل إصدارات ورأس مجموعة اختبار، يتطلب تشخيص التراجع مقارنة يدوية وتخمينات.',
          'استخدم التوثيق لكل أمر يُستخدم أكثر من مرة، أو يُخزَّن في بنية أساسية مشتركة، أو يُنشر في الإنتاج. أغفله للأوامر الاستكشافية أحادية الاستخدام في جلسة واحدة.',
        ],
        callouts: [
          { type: 'warning', label: 'خطر التراجع الصامت', text: 'بدون كتلة إصدار وأمثلة ذهبية، لا يملك الفريق الذي يعدّل أمراً إنتاجياً خطاً أساسياً. كل تعديل هو تخمين حول الحالة السابقة.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 قوالب لتوثيق الأوامر',
        content: [
          '**ستة قوالب تغطي دورة حياة الأمر الكاملة من المسودة الأولى إلى التقاعد في الإنتاج.** كل قالب مصمَّم ليكتمل في أقل من 10 دقائق ويوفر الحد الأدنى من المعلومات المطلوبة لكل مرحلة من مراحل دورة الحياة.',
        ],
        numberedItems: [
          { title: 'بطاقة السطر الواحد', whyItMatters: 'الغرض: التقاط السجل الأدنى لأي أمر مُعاد استخدامه. الحقول: اسم الأمر، الغرض (جملة واحدة)، النموذج المستهدف، تاريخ الإنشاء، المؤلف. متى تستخدمه: عند حفظ أمر لأول مرة. التخزين: أي أداة مشتركة (Notion، Git، PromptHub).' },
          { title: 'كتلة الإصدار', whyItMatters: 'الغرض: تتبع سجل الأوامر التي تتغير بمرور الوقت. الحقول: رقم الإصدار، تاريخ التعديل، المؤلف، ما الذي تغير (جملة واحدة)، سبب التغيير (جملة واحدة)، ملخص نتيجة الاختبار. متى تستخدمه: عند تعديل أمر. التخزين: رسالة الالتزام في Git أو إدخال الإصدار في PromptHub.' },
          { title: 'رأس مجموعة الاختبار', whyItMatters: 'الغرض: تحديد معايير القبول قبل كتابة الاختبارات. الحقول: هدف الاختبار (ما يجب أن يفعله الأمر)، معايير النجاح (ما هي خصائص الإخراج التي تحدد النجاح)، الأمثلة الذهبية (2-3 أزواج إدخال/إخراج)، أوضاع الفشل المعروفة. متى تستخدمه: عند دخول أمر إلى مجموعة الاختبار. التخزين: بجانب ملف الاختبار في Git أو في مشروع Braintrust.' },
          { title: 'سجل القرارات', whyItMatters: 'الغرض: تسجيل قرارات التصميم غير الواضحة في نص الأمر. الحقول: القرار المتخذ، البدائل المدروسة، سبب اختيار هذا الخيار، التاريخ. متى تستخدمه: عند اتخاذ قرار تصميم غير واضح (مثلاً، لماذا تم تعيين مستوى جهد أو درجة حرارة معينة). التخزين: مستند مرتبط من كتلة الإصدار.' },
          { title: 'مبرر التغيير', whyItMatters: 'الغرض: شرح سبب تغيير أمر بمصطلحات تسمح بالتراجع عن التغيير أو تكراره. الحقول: وصف المشكلة (ما كان خاطئاً)، التغيير المُجرى، التحسين المتوقع، النتيجة المقيسة. متى تستخدمه: عند تعديل أمر استجابةً لإخفاق أو تراجع. التخزين: نص الالتزام في Git أو ملاحظة التغيير في PromptHub.' },
          { title: 'كتلة تهيئة API', whyItMatters: 'الغرض: تسجيل معاملات النموذج المستخدمة في الإنتاج. الحقول: النموذج (مثلاً GPT-6.2 Sol، Claude Sonnet 5.5)، مستوى جهد الاستدلال، درجة الحرارة وtop_p إن كان النموذج يقبلهما، الحد الأقصى للرموز، تسلسلات الإيقاف، إصدار أمر النظام، إصدار أمر المستخدم. متى تستخدمه: عند نشر أمر في الإنتاج. التخزين: ملف تهيئة النشر، مشار إليه من كتلة الإصدار.' },
        ],
        callouts: [
          { type: 'insight', label: 'دليل اختيار القالب', text: 'أمر جديد ← بطاقة السطر الواحد. أمر معدَّل ← كتلة الإصدار. أمر مختبَر ← رأس مجموعة الاختبار. قرار تصميم مُتخذ ← سجل القرارات. تغيير بعد إخفاق ← مبرر التغيير. نشر في الإنتاج ← كتلة تهيئة API.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'قالب توثيق أوامر جاهز للنسخ',
        content: [
          '**يمكن لملف Markdown واحد لكل أمر أن يضم القوالب الستة.** احفظه بجانب الأمر، واملأ الترويسة أولاً ثم أضف الكتل الأخرى عند الحاجة.',
          'سجّل أيضاً متغيرات الإدخال، وصيغة المخرجات المتوقعة، ومسؤولاً واحداً محدداً، وما يستدعي المراجعة مثل تغيير النموذج. وإذا كان نموذجك يرفض إعدادات أخذ العينات فاحذفها: [يعيد Claude Sonnet 5.5 خطأً](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide) عند إرسال temperature أو top_p أو top_k.',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "مثال معبأ لتوثيق أمر",
        content: [
          "**يوضح السجل المعبأ مقدار التفصيل الكافي: سطر واحد لكل حقل، مع كتلتين إضافيتين للإدخال غير الصالح ولما لا يُطلب من الأمر.** المثال أدناه للتوضيح فقط؛ استبدل العناصر النائبة بين قوسي الزاوية بمعرّف النموذج وأعداد الاختبارات لديك.",
          "تحدد كتلة الإدخال غير الصالح ما ينبغي أن يعيده الأمر عندما يكون الإدخال فارغاً أو خارج الموضوع، ليتمكن المختبِر من التحقق منه. وتسرد كتلة غير المطلوب ما لا ينبغي للأمر فعله، مما يساعد من يعدّله لاحقاً على تجنب توسيع مهمته دون قصد.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'أين تحفظ توثيق الأوامر',
        content: [
          '**احتفظ بتوثيق الأوامر في النظام ذاته الذي يحتوي على الأمر.** إذا كان الأمر يعيش في الكود، احتفظ بالوثائق في Git. وإذا كان يعيش في أداة واجهة رسومية، احتفظ بالوثائق في ملاحظات تلك الأداة أو في مستند مرتبط.',
        ],
        items: [
          'Git: الأفضل لفرق الهندسة التي تخزّن الأوامر كملفات. رسائل الالتزام تعمل ككتل إصدار. مجاني. يتطلب انضباطاً. لا يوجد سير عمل مراجعة مدمج.',
          'PromptHub: إدارة الأوامر مع سجل الإصدارات وطلبات الدمج لمراجعة الفريق. أسعار القائمة بالدولار الأمريكي بتاريخ 13 ديسمبر 2026 مع الفوترة الشهرية: Free مقابل 0 دولار (أوامر عامة فقط)، وPro مقابل 12 دولاراً شهرياً (مستخدم واحد)، وTeam مقابل 20 دولاراً لكل مستخدم شهرياً (يضيف التقييمات وخطوط CI). ومع الفوترة السنوية: 9 و15 دولاراً.',
          'Notion: يعمل للفرق التي تدير الأوامر كوثائق بدلاً من الكود. سهل الإعداد. يحتفظ بسجل إصدارات الصفحات لكنه لا يوفر اختباراً خاصاً بالأوامر — تعامل معه كطبقة توثيق، لا كمصدر حقيقة.',
          'Braintrust: يشغّل التقييمات باستخدام مجموعات البيانات ومقاييس التقييم ويدعم إصدارات الأوامر. يمكن حفظ رأس مجموعة الاختبار هناك بجانب النتائج.',
          'PromptQuorum: [منصة تحسين الأوامر](/ar/features) لإرسال الأوامر الموثقة إلى أكثر من 25 نموذج ذكاء اصطناعي في آنٍ واحد. استخدمها للتحقق من صمود الأمر الموثق عبر النماذج قبل تثبيت الإصدار. نسخة تجريبية عامة مجانية.',
        ],
        callouts: [
          { type: 'tip', label: 'ضع التوثيق في مكان الأمر', text: 'التوثيق المخزَّن في نظام منفصل (Notion، Confluence، Google Docs) عن الأمر غالباً ما يصبح قديماً. أما ما يعيش مع الأمر فتحديثه أسهل بكثير.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'أخطاء التوثيق الشائعة',
        mistakes: [
          {
            mistake: 'لا توثيق على الإطلاق',
            problem: 'لا يمكن استعادة الأوامر بعد التعديلات، ولا يفهم الفريق سبب كتابة أمر بطريقة معينة',
            fix: 'استخدم على الأقل قالب بطاقة السطر الواحد — 3 حقول، أقل من دقيقتين',
          },
          {
            mistake: 'توثيق مخزَّن بصورة منفصلة عن الأمر',
            problem: 'يصبح التوثيق قديماً مع تغير الأوامر؛ الفرق تنسى تحديثه',
            fix: 'احتفظ بالتوثيق في ملف Git ذاته أو في الالتزام ذاته الذي يحتوي على الأمر',
          },
          {
            mistake: 'حقل "السبب" غائب — يصف فقط ما يفعله الأمر',
            problem: 'المحررون المستقبليون لا يعرفون القيود، ولا يستطيعون إعادة الهيكلة بأمان',
            fix: 'أضف حقل "مبرر" لكل قالب: 1-2 جمل عن سبب اختيار هذا الهيكل',
          },
          {
            mistake: 'لا توجد كتلة إصدار',
            problem: 'لا توجد طريقة لمعرفة ما إذا كان الأمر الجاري في الإنتاج يطابق الإصدار الموثق',
            fix: 'أضف الإصدار وتاريخ التعديل إلى كل ملف أمر إنتاجي',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'لماذا تحتاج الأوامر إلى توثيق؟', a: 'الأوامر غير الموثقة لا يمكن مراجعتها أو تدقيقها أو إعادة إنتاجها. عندما يغير المؤلف الأمر دون ترك أي سجل، لا يستطيع الفريق تشخيص التراجعات، ولا العودة إلى إصدار معروف بأنه جيد، ولا استقطاب أعضاء جدد.' },
          { q: 'ما هو الحد الأدنى من التوثيق الذي يحتاجه الأمر؟', a: 'الحد الأدنى هو بطاقة سطر واحد: غرض الأمر (جملة واحدة)، النموذج المستهدف، تاريخ الإنشاء، والمؤلف. تستغرق دقيقتين للكتابة وتمنع أحد إخفاقات التوثيق الشائعة — الأوامر التي يكون غرضها مجهولاً بعد 6 أشهر.' },
          { q: 'أين يجب تخزين توثيق الأوامر؟', a: 'خزّن توثيق الأوامر في الموقع ذاته الذي يوجد فيه الأمر. يعمل Git للأوامر المخزنة كملفات كود. يوفر PromptHub تخزيناً منظماً مع سجل الإصدارات وطلبات الدمج للمراجعة. يعمل Notion للفرق التي تدير الأوامر كوثائق، ويحتفظ بسجل الصفحات لكنه غير مصمم لإدارة إصدارات الأوامر.' },
          { q: 'ما مدى التفصيل الذي يجب أن يكون عليه مبرر التغيير؟', a: 'ثلاثة أسطر: ما الذي تغير (جملة واحدة)، السبب (المشكلة التي يحلها التغيير)، والاختبار الذي أكد أنه نجح. الفرق التي تتجاهل "السبب" تميل إلى العودة إلى النمط القديم عند مغادرة المؤلف.' },
          { q: 'ما القالب الذي يجب أن أستخدمه لأمر جديد؟', a: 'ابدأ ببطاقة السطر الواحد. إذا ذهب الأمر إلى الإنتاج، انتقل إلى كتلة الإصدار. إذا كان لديه حالات اختبار متعددة، أضف رأس مجموعة الاختبار. إذا كان يتطلب قراراً غير واضح في التصميم، أضف سجل القرارات.' },
          { q: 'كم مرة يجب أن أحدّث توثيق الأوامر؟', a: 'حدّثه في كل مرة يتغير فيها نص الأمر. أضف زيادة في الإصدار وإدخال مبرر تغيير لكل تعديل جوهري. لا تحدّث التوثيق بأثر رجعي.' },
          { q: 'هل يمكنني استخدام هذه القوالب في PromptHub؟', a: 'نعم. يحفظ PromptHub سجل الإصدارات ويسجل تغييرات الأوامر والمعاملات والنماذج عند فتح طلب دمج. أما الحقول غير المتوفرة فيه، مثل مبرر التغيير، فاحتفظ بها في قالبك أو في نقاش طلب الدمج.' },
          { q: 'ما هو قالب توثيق الأوامر؟', a: 'مجموعة ثابتة من الحقول تملؤها لكل أمر: الغرض، النموذج المستهدف، المؤلف، التاريخ، متغيرات الإدخال، المخرجات المتوقعة، معايير الاختبار وسجل التغييرات. القالب يوثق الأمر وليس هو الأمر نفسه.' },
          { q: 'هل تصلح هذه القوالب للأوامر التي تولّد توثيق الشيفرة؟', a: 'نعم. الأمر الذي يكتب docstrings أو ملف README يوثَّق مثل غيره: الإدخال (ملف أو دالة)، صيغة المخرجات المطلوبة، بعض الأمثلة الذهبية، وأوضاع الفشل المعروفة مثل وصف سلوك لا وجود له في الشيفرة.' },
          { q: "هل يجب أن يسجل توثيق الأمر ما ليس مطلوباً منه وكيفية التعامل مع الإدخال غير الصالح؟", a: "نعم، للأوامر المعاد استخدامها أو العاملة في الإنتاج. اكتب سطراً عما يعيده الأمر عند إدخال فارغ أو خارج الموضوع، وسطراً عما لا ينبغي له فعله. كلاهما يمنح المراجع شيئاً محدداً للتحقق منه." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'قراءة ذات صلة',
        items: [
          { title: 'التحكم في إصدارات الأوامر', url: '/ar/prompt-engineering/prompt-version-control-workflows' },
          { title: 'حوكمة الأوامر في الإنتاج', url: '/ar/prompt-engineering/prompt-governance-in-production' },
          { title: 'إدارة مكتبة الأوامر للفرق', url: '/ar/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'بناء مكتبة أوامر', url: '/ar/prompt-engineering/build-a-prompt-library' },
          { title: 'سير عمل مراجعة الأوامر للفرق', url: '/ar/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Team Governance',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-pt.webp',
    title: 'Modelos de documentação de prompts: 6 formatos reutilizáveis para equipes',
    seoTitle: 'Documentação de prompts: 6 modelos para sua equipe',
    intro: 'Os prompts sem documentação falham silenciosamente, são duplicados e não podem ser auditados. Seis modelos de documentação reutilizáveis cobrem cada etapa do ciclo de vida de um prompt — de one-liners de uso único a prompts de produção versionados com histórico de revisões.',
    metaDescription: '6 modelos de documentação de prompts: Cartão One-Liner, Bloco de Versão, Suite de Testes, Registro de Decisões e Config API. Com exemplo já preenchido.',
    ogDescription: 'Documente prompts em 6 formatos: de cartões one-liner para salvamento rápido a blocos de configuração API para produção. Armazene junto aos prompts, não separadamente.',
    twitterDescription: 'Os prompts sem documentação falham silenciosamente. 6 modelos, menos de 10 minutos cada. Do Cartão One-Liner ao Bloco de Config API.',
    publishDate: '2026-05-02',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt Documentation',
    leadAnswerBlock: '**A documentação de prompts é o registro estruturado do que um prompt faz, por que foi escrito assim e quais testes deve passar.** Sem ela, os prompts não podem ser revisados, revertidos nem reproduzidos quando o autor sai da equipe.',
    quickFacts: [
      '6 modelos que cobrem o ciclo de vida completo do prompt: do Cartão One-Liner ao Bloco de Config API',
      'O Cartão One-Liner leva menos de 2 minutos e previne uma falha de documentação comum',
      'Armazene a documentação junto ao prompt — não em um sistema separado',
      'O campo "por que" (justificativa de mudança) é o campo mais importante em qualquer modelo',
      'Bloco de Versão + Justificativa de Mudança obrigatórios para cada modificação de prompt em produção',
      'O PromptHub guarda versões e registra mudanças de parâmetros, o que cobre boa parte do Bloco de Versão',
    ],
    toc: [
      { label: 'Por que os prompts sem documentação quebram as equipes', anchor: 'why_documentation' },
      { label: '6 modelos de documentação de prompts', anchor: 'six_templates' },
      { label: 'Modelo de documentação de prompts para copiar', anchor: 'copy_template' },
      { label: "Exemplo preenchido de documentação de prompt", anchor: 'filled_example' },
      { label: 'Onde armazenar a documentação de prompts', anchor: 'storage_options' },
      { label: 'Erros comuns de documentação', anchor: 'common_doc_mistakes' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Leitura relacionada', anchor: 'related_reading' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/pt/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'pt-BR',
      headline: 'Modelos de documentação de prompts: 6 formatos reutilizáveis para equipes',
      description: '6 modelos de documentação de prompts: Cartão One-Liner, Bloco de Versão, Cabeçalho de Suite de Testes, Registro de Decisões, Justificativa de Mudança, Bloco de Config API.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['documentação de prompts', 'modelos de prompts', 'gerenciamento de prompts', 'equipe de prompt engineering'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'pt'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'Seis modelos cobrem o ciclo de vida completo do prompt: Cartão One-Liner (2 minutos, previne a perda de propósito), Bloco de Versão (rastreia mudanças), Cabeçalho de Suite de Testes (define critérios de sucesso), Registro de Decisões (registra escolhas de design), Justificativa de Mudança (explica o por quê), Bloco de Config API (parâmetros de produção). Armazene a documentação com o prompt — nunca separadamente.',
        ],
      },
      key_takeaways: {
        title: 'Pontos-chave',
        items: [
          'Todo prompt de produção precisa no mínimo de um Cartão One-Liner (propósito, modelo, data, autor)',
          'Todo prompt modificado precisa de um Bloco de Versão (o que mudou, por que, resultado do teste)',
          'Todo prompt testado precisa de um Cabeçalho de Suite de Testes (critérios de sucesso, exemplos golden, modos de falha)',
          'Armazene a documentação no mesmo sistema que o prompt — os docs separados ficam abandonados',
          'A justificativa da mudança ("por que") é o campo mais importante: as equipes que a omitem voltam aos padrões anteriores quando o autor sai',
          'O PromptHub traz histórico de versões e revisão; o Git funciona para equipes de engenharia com boa disciplina de commits',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'Por que os prompts sem documentação quebram as equipes',
        snippets: [
          { type: 'in-one-sentence', text: 'Os prompts sem documentação quebram as equipes por meio de regressão silenciosa, duplicação e perda de conhecimento — cada um prevenível com 5–10 minutos de documentação por prompt.' },
          { type: 'in-plain-terms', text: 'Quando um prompt não tem registro do que faz nem por que foi escrito assim, a equipe não pode alterá-lo com segurança, recuperá-lo após uma edição nem entregá-lo a um novo membro sem contexto.' },
        ],
        content: [
          '**Os prompts sem documentação quebram as equipes de três maneiras: regressão silenciosa (sem registro do que mudou), duplicação (as equipes reescrevem prompts existentes porque não os encontram) e perda de conhecimento (os prompts se tornam impossíveis de manter quando o autor sai).** Cada falha é prevenível com 5–10 minutos de documentação por prompt.',
          'A regressão silenciosa costuma ser a falha mais custosa. Uma equipe modifica um prompt de produção para resolver um problema, inadvertidamente quebra outro, e não tem uma linha de base para comparar. Sem histórico de versões e um cabeçalho de suite de testes, diagnosticar a regressão requer comparação manual e suposições.',
          'Use documentação para todo prompt utilizado mais de uma vez, armazenado em infraestrutura compartilhada ou implantado em produção. Omita para prompts exploratórios de uso único em uma única sessão.',
        ],
        callouts: [
          { type: 'warning', label: 'Risco de regressão silenciosa', text: 'Sem um Bloco de Versão e exemplos golden, uma equipe que modifica um prompt de produção não tem linha de base. Cada edição é uma suposição sobre qual era o estado anterior.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 modelos de documentação de prompts',
        content: [
          '**Seis modelos cobrem o ciclo de vida completo do prompt desde o primeiro rascunho até a aposentadoria em produção.** Cada modelo foi projetado para ser concluído em menos de 10 minutos e fornecer as informações mínimas necessárias para cada etapa do ciclo de vida.',
        ],
        numberedItems: [
          { title: 'Cartão One-Liner', whyItMatters: 'Propósito: capturar o registro mínimo para qualquer prompt reutilizado. Campos: nome do prompt, propósito (1 frase), modelo alvo, data de criação, autor. Use quando: um prompt é salvo pela primeira vez. Armazenamento: qualquer ferramenta compartilhada (Notion, Git, PromptHub).' },
          { title: 'Bloco de Versão', whyItMatters: 'Propósito: rastrear o histórico de prompts que mudam com o tempo. Campos: número de versão, data de modificação, autor, o que mudou (1 frase), razão da mudança (1 frase), resumo do resultado do teste. Use quando: um prompt é modificado. Armazenamento: mensagem de commit do Git ou entrada de versão no PromptHub.' },
          { title: 'Cabeçalho de Suite de Testes', whyItMatters: 'Propósito: definir os critérios de aceitação antes de escrever os testes. Campos: objetivo do teste (o que o prompt deve fazer), critérios de sucesso (quais características de saída definem o sucesso), exemplos golden (2–3 pares entrada/saída), modos de falha conhecidos. Use quando: um prompt entra na suite de testes. Armazenamento: junto ao arquivo de teste no Git ou no projeto do Braintrust.' },
          { title: 'Registro de Decisões', whyItMatters: 'Propósito: registrar decisões de design que não são óbvias no texto do prompt. Campos: decisão tomada, alternativas consideradas, razão pela qual esta opção foi escolhida, data. Use quando: uma decisão de design não óbvia é tomada (por exemplo, por que um nível de raciocínio ou uma temperatura foi definido). Armazenamento: doc vinculado ao bloco de versão.' },
          { title: 'Justificativa de Mudança', whyItMatters: 'Propósito: explicar por que um prompt foi alterado em termos que permitem reverter ou replicar a mudança. Campos: descrição do problema (o que estava errado), mudança realizada, melhoria esperada, resultado medido. Use quando: um prompt é modificado em resposta a uma falha ou regressão. Armazenamento: corpo do commit do Git ou nota de mudança no PromptHub.' },
          { title: 'Bloco de Config API', whyItMatters: 'Propósito: registrar os parâmetros do modelo usados em produção. Campos: modelo (por exemplo, GPT-6.2 Sol, Claude Sonnet 5.5), nível de raciocínio, temperatura e top_p quando o modelo aceitar, max tokens, stop sequences, versão do system prompt, versão do user prompt. Use quando: um prompt é implantado em produção. Armazenamento: arquivo de configuração de implantação, referenciado no bloco de versão.' },
        ],
        callouts: [
          { type: 'insight', label: 'Guia de seleção de modelo', text: 'Novo prompt → Cartão One-Liner. Prompt modificado → Bloco de Versão. Prompt testado → Cabeçalho de Suite de Testes. Decisão de design tomada → Registro de Decisões. Alterado após uma falha → Justificativa de Mudança. Implantado em produção → Bloco de Config API.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'Modelo de documentação de prompts para copiar',
        content: [
          '**Um arquivo Markdown por prompt pode reunir os seis modelos.** Guarde-o junto ao prompt, preencha primeiro o cabeçalho e acrescente os outros blocos quando se aplicarem.',
          'Registre também as variáveis de entrada, o formato de saída esperado, uma pessoa responsável e o que dispara uma revisão, por exemplo uma troca de modelo. Se o seu modelo rejeita ajustes de amostragem, omita-os: [o Claude Sonnet 5.5 retorna erro](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide) para temperature, top_p e top_k.',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "Exemplo preenchido de documentação de prompt",
        content: [
          "**Um registro preenchido mostra quanto detalhe basta: uma linha por campo e dois blocos extras para entradas inválidas e não objetivos.** O exemplo abaixo é ilustrativo; substitua os marcadores entre sinais de menor e maior pelo ID do seu modelo e pelas suas contagens de testes.",
          "O bloco de entrada inválida diz o que o prompt deve retornar quando a entrada está vazia ou fora do assunto, para que isso possa ser testado. O bloco de não objetivos lista o que o prompt não deve fazer e ajuda quem editar depois a não ampliar a tarefa sem querer.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Onde armazenar a documentação de prompts',
        content: [
          '**Armazene a documentação de prompts no mesmo sistema que o prompt.** Se o prompt está no código, armazene os docs no Git. Se está em uma ferramenta GUI, armazene os docs nas notas dessa ferramenta ou em um doc vinculado.',
        ],
        items: [
          'Git: melhor para equipes de engenharia com prompts armazenados como arquivos. As mensagens de commit servem como blocos de versão. Gratuito. Requer disciplina. Sem fluxo de trabalho de revisão incorporado.',
          'PromptHub: gerenciamento de prompts com histórico de versões e merge requests para revisão em equipe. Preços de tabela em dólares em 13 de dezembro de 2026, cobrança mensal: Free US$ 0 (somente prompts públicos), Pro US$ 12 por mês (um usuário), Team US$ 20 por usuário por mês (inclui avaliações e pipelines de CI). Na cobrança anual: US$ 9 e US$ 15.',
          'Notion: funciona para equipes que gerenciam prompts como documentos em vez de código. Fácil de configurar. Guarda o histórico de páginas, mas não traz testes específicos para prompts — trate-o como camada de documentação, não como fonte da verdade.',
          'Braintrust: executa avaliações com datasets e scorers e oferece versionamento de prompts. Lá o Cabeçalho de Suite de Testes pode ficar junto aos resultados.',
          'PromptQuorum: [plataforma de otimização de prompts](/pt/features) para enviar prompts documentados a mais de 25 modelos de IA ao mesmo tempo. Use-a para verificar se um prompt documentado se sustenta entre modelos antes de confirmar uma versão. Beta pública gratuita.',
        ],
        callouts: [
          { type: 'tip', label: 'Co-localize a documentação', text: 'A documentação armazenada em um sistema separado (Notion, Confluence, Google Docs) do prompt costuma ficar desatualizada. A que vive com o prompt é muito mais fácil de manter em dia.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'Erros comuns de documentação',
        mistakes: [
          {
            mistake: 'Sem documentação alguma',
            problem: 'Os prompts não podem ser recuperados após edições, a equipe não consegue entender por que um prompt foi escrito de determinada forma',
            fix: 'Use no mínimo o modelo Cartão One-Liner — 3 campos, menos de 2 minutos',
          },
          {
            mistake: 'Documentação armazenada separadamente do prompt',
            problem: 'A documentação fica desatualizada à medida que os prompts mudam; as equipes esquecem de atualizá-la',
            fix: 'Armazene a documentação no mesmo arquivo ou commit do Git que o prompt',
          },
          {
            mistake: 'Campo "por que" ausente — apenas descreve o que o prompt faz',
            problem: 'Os editores futuros não conhecem as restrições, não conseguem refatorar com segurança',
            fix: 'Adicione um campo "justificativa" a cada modelo: 1-2 frases sobre por que esta estrutura foi escolhida',
          },
          {
            mistake: 'Sem bloco de versão',
            problem: 'Sem forma de saber se o prompt que está rodando em produção corresponde à versão documentada',
            fix: 'Adicione versão e dateModified a cada arquivo de prompt de produção',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Por que os prompts precisam de documentação?', a: 'Os prompts sem documentação não podem ser revisados, auditados nem reproduzidos. Quando o autor altera o prompt e não deixa nenhum registro, a equipe não consegue diagnosticar regressões, não consegue voltar a uma versão conhecida como boa nem consegue integrar novos membros.' },
          { q: 'Qual é a documentação mínima que um prompt precisa?', a: 'O mínimo é um cartão one-liner: propósito do prompt (uma frase), modelo alvo, data de criação e autor. Isso leva 2 minutos para escrever e previne uma falha de documentação comum — prompts cujo propósito é desconhecido 6 meses depois.' },
          { q: 'Onde deve ser armazenada a documentação de prompts?', a: 'Armazene a documentação de prompts na mesma localização que o prompt. O Git funciona para prompts armazenados como arquivos de código. O PromptHub fornece armazenamento estruturado com histórico de versões e merge requests para revisão. O Notion funciona para equipes que gerenciam prompts como documentos, guarda o histórico de páginas, mas não foi feito para versionar prompts.' },
          { q: 'Quão detalhada deve ser uma justificativa de mudança?', a: 'Três linhas: o que mudou (uma frase), por que (o problema que a mudança resolve) e que teste confirmou que funcionou. As equipes que omitem o "por que" tendem a voltar ao padrão anterior quando o autor sai.' },
          { q: 'Qual modelo devo usar para um novo prompt?', a: 'Comece com o Cartão One-Liner. Se o prompt vai para produção, atualize para um Bloco de Versão. Se tem vários casos de teste, adicione um Cabeçalho de Suite de Testes. Se exigiu uma decisão de design não óbvia, adicione um Registro de Decisões.' },
          { q: 'Com que frequência devo atualizar a documentação de prompts?', a: 'Atualize sempre que o texto do prompt mudar. Adicione um incremento de versão e uma entrada de Justificativa de Mudança para cada edição substancial. Não atualize a documentação retroativamente.' },
          { q: 'Posso usar esses modelos no PromptHub?', a: 'Sim. O PromptHub mantém o histórico de versões e, ao abrir uma merge request, registra as mudanças em prompts, parâmetros e modelos. Campos que ele não tenha, como a justificativa da mudança, registre no seu modelo ou na discussão da merge request.' },
          { q: 'O que é um modelo de documentação de prompts?', a: 'Um conjunto fixo de campos preenchido para cada prompt: propósito, modelo alvo, autor, data, variáveis de entrada, saída esperada, critérios de teste e histórico de mudanças. Ele documenta o prompt; não é o próprio prompt.' },
          { q: 'Esses modelos servem para prompts que geram documentação de código?', a: 'Sim. Um prompt que escreve docstrings ou um README é documentado como qualquer outro: a entrada (arquivo ou função), o formato de saída exigido, alguns exemplos golden e os modos de falha conhecidos, como descrever um comportamento que o código não tem.' },
          { q: "A documentação de prompts deve registrar não objetivos e entradas inválidas?", a: "Sim, para prompts reutilizados ou em produção. Escreva uma linha sobre o que o prompt retorna para uma entrada vazia ou fora do assunto e outra sobre o que ele não deve fazer. As duas dão ao revisor algo concreto para verificar." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'Leitura relacionada',
        items: [
          { title: 'Controle de versões de prompts', url: '/pt/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Governança de prompts em produção', url: '/pt/prompt-engineering/prompt-governance-in-production' },
          { title: 'Gerenciamento de biblioteca de prompts para equipes', url: '/pt/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Construa uma biblioteca de prompts', url: '/pt/prompt-engineering/build-a-prompt-library' },
          { title: 'Fluxo de revisão de prompts para equipes', url: '/pt/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'Gouvernance d\'équipe',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-fr.webp',
    title: 'Modèles de documentation des prompts : 6 formats réutilisables pour les équipes',
    seoTitle: 'Modèles de documentation des prompts : 6 formats',
    intro: 'Les prompts non documentés échouent silencieusement, sont dupliqués et ne peuvent pas être audités. Six modèles de documentation réutilisables couvrent chaque étape du cycle de vie d\'un prompt.',
    metaDescription: '6 modèles de documentation : fiche one-liner, bloc de version, en-tête de test, journal de décision, justification et bloc API. Moins de 10 minutes.',
    ogDescription: 'Documenter les prompts en 6 formats : des fiches one-liner pour la sauvegarde rapide aux blocs de config API pour la production. Stocker avec les prompts, pas séparément.',
    twitterDescription: 'Les prompts non documentés échouent silencieusement. 6 modèles, moins de 10 minutes chacun. De la fiche one-liner au bloc de config API.',
    publishDate: '2026-05-02',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Documentation des prompts',
    leadAnswerBlock: '**La documentation des prompts est la trace structurée de ce que fait un prompt, pourquoi il a été écrit ainsi et quels tests il doit passer.** Sans elle, les prompts ne peuvent être ni révisés, ni annulés, ni reproduits.',
    quickFacts: [
      '6 modèles couvrant le cycle de vie complet des prompts : Fiche one-liner au Bloc de config API',
      'La fiche one-liner prend moins de 2 minutes et prévient un échec de documentation courant',
      'Stocker la documentation avec le prompt — pas dans un système séparé',
      'Le champ « pourquoi » (justification de changement) est le champ le plus important de tout modèle',
      'Bloc de version + Justification de changement requis pour toute modification de prompt en production',
      'PromptHub conserve les versions et journalise les changements de paramètres, ce qui couvre une bonne partie du bloc de version',
    ],
    toc: [
      { label: 'Pourquoi les prompts non documentés font échouer les équipes', anchor: 'why_documentation' },
      { label: '6 modèles de documentation des prompts', anchor: 'six_templates' },
      { label: 'Un modèle de documentation de prompt à copier', anchor: 'copy_template' },
      { label: "Exemple rempli de documentation d’un prompt", anchor: 'filled_example' },
      { label: 'Où stocker la documentation des prompts', anchor: 'storage_options' },
      { label: 'Erreurs courantes de documentation', anchor: 'common_doc_mistakes' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Lectures complémentaires', anchor: 'related_reading' },
      { label: 'Sources', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/fr/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'fr',
      headline: 'Modèles de documentation des prompts : 6 formats réutilisables pour les équipes',
      description: '6 modèles de documentation des prompts : Fiche one-liner, Bloc de version, En-tête de suite de tests, Journal de décision, Justification de changement, Bloc de config API.',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['documentation des prompts', 'modèles de prompts', 'gestion des prompts', 'équipe prompt engineering'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'fr'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          'Six modèles couvrent le cycle de vie complet des prompts : Fiche one-liner (2 minutes, prévient la perte de l\'objectif), Bloc de version (suit les changements), En-tête de suite de tests (définit les critères de réussite), Journal de décision (enregistre les choix de conception), Justification de changement (explique le pourquoi), Bloc de config API (paramètres de production). Stocker la documentation avec le prompt — jamais séparément.',
        ],
      },
      key_takeaways: {
        title: 'Points clés',
        items: [
          'Tout prompt de production nécessite au minimum une fiche one-liner (objectif, modèle, date, auteur)',
          'Tout prompt modifié nécessite un bloc de version (ce qui a changé, pourquoi, résultat de test)',
          'Tout prompt testé nécessite un en-tête de suite de tests',
          'Stocker la documentation au même endroit que le prompt',
          'La justification du changement (« pourquoi ») est le champ le plus important',
          'PromptHub intègre historique des versions et relecture ; Git convient aux équipes techniques rigoureuses sur les commits',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: 'Pourquoi les prompts non documentés font échouer les équipes',
        snippets: [
          { type: 'in-one-sentence', text: 'Les prompts non documentés font échouer les équipes par régression silencieuse, duplication et perte de connaissances — chacun évitable avec 5 à 10 minutes de documentation par prompt.' },
          { type: 'in-plain-terms', text: 'Quand un prompt n\'a aucune trace de ce qu\'il fait ou pourquoi il a été écrit ainsi, l\'équipe ne peut pas le modifier en toute sécurité, le récupérer après une édition, ou le transmettre à un nouveau membre sans contexte.' },
        ],
        content: [
          '**Les prompts non documentés font échouer les équipes de trois façons : régression silencieuse, duplication et perte de connaissances.** Chaque échec est évitable avec 5 à 10 minutes de documentation par prompt.',
          'La régression silencieuse est souvent l\'échec le plus coûteux. Une équipe modifie un prompt de production, casse inadvertamment autre chose, et n\'a pas de référence pour comparer.',
          'Documentez chaque prompt utilisé plus d\'une fois, stocké dans une infrastructure partagée ou déployé en production. Les prompts exploratoires à usage unique peuvent s\'en passer.',
        ],
        callouts: [
          { type: 'warning', label: 'Risque de régression silencieuse', text: 'Sans bloc de version et exemples golden, une équipe modifiant un prompt de production n\'a pas de référence. Chaque modification est une supposition sur l\'état précédent.' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6 modèles de documentation des prompts',
        content: [
          '**Six modèles couvrent l\'intégralité du cycle de vie des prompts.** Chaque modèle est conçu pour être complété en moins de 10 minutes.',
        ],
        numberedItems: [
          { title: 'Fiche one-liner', whyItMatters: 'Objectif : enregistrement minimum pour tout prompt réutilisé. Champs : nom du prompt, objectif (1 phrase), modèle cible, date de création, auteur. À utiliser : au premier enregistrement d\'un prompt. Stockage : un outil partagé (Notion, Git, PromptHub).' },
          { title: 'Bloc de version', whyItMatters: 'Objectif : suivre l\'historique du prompt. Champs : numéro de version, date de modification, auteur, ce qui a changé (1 phrase), raison du changement (1 phrase), résumé des résultats de test. À utiliser : quand un prompt est modifié. Stockage : message de commit Git ou entrée de version PromptHub.' },
          { title: 'En-tête de suite de tests', whyItMatters: 'Objectif : définir les critères d\'acceptation avant d\'écrire les tests. Champs : objectif du test, critères de réussite, exemples golden (2–3 paires entrée/sortie), modes d\'échec connus. À utiliser : quand un prompt entre dans la suite de tests. Stockage : à côté du fichier de test dans Git ou dans le projet Braintrust.' },
          { title: 'Journal de décision', whyItMatters: 'Objectif : enregistrer les décisions de conception non évidentes. Champs : décision prise, alternatives considérées, raison du choix, date. À utiliser : pour un choix non évident (niveau de raisonnement ou température, par exemple). Stockage : document lié depuis le bloc de version.' },
          { title: 'Justification de changement', whyItMatters: 'Objectif : expliquer pourquoi un prompt a été modifié. Champs : énoncé du problème, changement effectué, amélioration attendue, résultat mesuré. À utiliser : quand un prompt est modifié après un échec ou une régression. Stockage : corps du commit Git ou note de changement PromptHub.' },
          { title: 'Bloc de configuration API', whyItMatters: 'Objectif : enregistrer les paramètres du modèle en production. Champs : modèle (par ex. GPT-6.2 Sol, Claude Sonnet 5.5), niveau de raisonnement, température et top_p si le modèle les accepte, max tokens, séquences d\'arrêt, version du system prompt, version du user prompt. À utiliser : lors de la mise en production. Stockage : fichier de configuration de déploiement, référencé dans le bloc de version.' },
        ],
        callouts: [
          { type: 'insight', label: 'Guide de sélection des modèles', text: 'Nouveau prompt → Fiche one-liner. Prompt modifié → Bloc de version. Prompt testé → En-tête de suite de tests. Décision de conception prise → Journal de décision. Modifié après échec → Justification de changement. Déployé en production → Bloc de config API.' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'Un modèle de documentation de prompt à copier',
        content: [
          '**Un fichier Markdown par prompt peut réunir les six modèles.** Placez-le à côté du prompt, remplissez d\'abord l\'en-tête puis ajoutez les autres blocs au besoin.',
          'Notez aussi les variables d\'entrée, le format de sortie attendu, une personne responsable et ce qui déclenche une relecture, par exemple un changement de modèle. Si votre modèle refuse les réglages d\'échantillonnage, retirez-les : [Claude Sonnet 5.5 renvoie une erreur](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide) pour temperature, top_p et top_k.',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "Exemple rempli de documentation d’un prompt",
        content: [
          "**Une fiche remplie montre le niveau de détail suffisant : une ligne par champ, plus deux blocs pour les entrées incorrectes et les non-objectifs.** L’exemple ci-dessous est illustratif ; remplacez les éléments entre chevrons par l’identifiant de votre modèle et vos nombres de tests.",
          "Le bloc sur les entrées incorrectes indique ce que le prompt doit renvoyer quand l’entrée est vide ou hors sujet, afin que cela puisse être testé. Le bloc des non-objectifs liste ce que le prompt ne doit pas faire et évite qu’une modification ultérieure élargisse sa tâche par accident.",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Où stocker la documentation des prompts',
        content: [
          '**Stockez la documentation des prompts dans le même système que le prompt.**',
        ],
        items: [
          'Git : idéal pour les équipes d\'ingénierie avec des prompts stockés comme fichiers. Les messages de commit servent de blocs de version. Gratuit.',
          'PromptHub : gestion des prompts avec historique des versions et merge requests pour la relecture en équipe. Tarifs publics en dollars au 13 décembre 2026, facturation mensuelle : Free 0 $ (prompts publics uniquement), Pro 12 $ par mois (un utilisateur), Team 20 $ par utilisateur et par mois (avec évaluations et pipelines CI). En facturation annuelle : 9 $ et 15 $.',
          'Notion : pour les équipes gérant les prompts comme des documents. Facile à configurer ; historique des pages, mais pas de tests propres aux prompts.',
          'Braintrust : exécute des évaluations avec jeux de données et scorers et gère le versionnage des prompts. L\'en-tête de suite de tests peut y accompagner les résultats.',
          'PromptQuorum : [plateforme d\'optimisation de prompts](/fr/features) qui envoie des prompts documentés à plus de 25 modèles d\'IA à la fois. Elle permet de vérifier qu\'un prompt tient d\'un modèle à l\'autre avant de valider une version. Bêta publique gratuite.',
        ],
        callouts: [
          { type: 'tip', label: 'Colocaliser la documentation', text: 'La documentation stockée dans un système séparé (Notion, Confluence, Google Docs) du prompt devient souvent obsolète. Celle qui vit avec le prompt est bien plus facile à tenir à jour.' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'Erreurs courantes de documentation',
        mistakes: [
          {
            mistake: 'Aucune documentation',
            problem: 'Les prompts ne peuvent pas être récupérés après modifications, l\'équipe ne comprend pas pourquoi un prompt a été écrit d\'une certaine façon',
            fix: 'Utiliser au minimum la fiche one-liner — 3 champs, moins de 2 minutes',
          },
          {
            mistake: 'Documentation stockée séparément du prompt',
            problem: 'La documentation devient obsolète quand les prompts changent ; les équipes oublient de la mettre à jour',
            fix: 'Stocker la documentation dans le même fichier ou commit Git que le prompt',
          },
          {
            mistake: 'Champ « pourquoi » manquant — décrit seulement ce que fait le prompt',
            problem: 'Les futurs éditeurs ne connaissent pas les contraintes, ne peuvent pas refactoriser en toute sécurité',
            fix: 'Ajouter un champ « justification » à chaque modèle : 1 à 2 phrases expliquant pourquoi cette structure a été choisie',
          },
          {
            mistake: 'Pas de bloc de version',
            problem: 'Impossible de savoir si le prompt en production correspond à la version documentée',
            fix: 'Ajouter version et dateModified à chaque fichier de prompt de production',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Pourquoi les prompts ont-ils besoin de documentation ?', a: 'Les prompts sans documentation ne peuvent être ni révisés, ni audités, ni reproduits. L\'équipe ne peut pas diagnostiquer les régressions ni revenir à une version fonctionnelle.' },
          { q: 'Quelle est la documentation minimale ?', a: 'Le minimum est une fiche one-liner : objectif, modèle cible, date de création, auteur. Cela prend 2 minutes.' },
          { q: 'Où stocker la documentation ?', a: 'Au même endroit que le prompt. Git pour les fichiers de code, PromptHub pour la gestion structurée avec historique.' },
          { q: 'Quel modèle pour un nouveau prompt ?', a: 'Commencez par la fiche one-liner. En production → Bloc de version. Tests multiples → En-tête de suite de tests. Décision non évidente → Journal de décision.' },
          { q: 'À quelle fréquence mettre à jour ?', a: 'À chaque modification du texte du prompt. Ajoutez version et justification pour chaque changement substantiel.' },
          { q: 'Puis-je utiliser ces modèles dans PromptHub ?', a: 'Oui. PromptHub conserve l\'historique des versions et, à l\'ouverture d\'une merge request, journalise les changements de prompts, paramètres et modèles. Les champs absents, comme la justification du changement, se notent dans votre modèle ou dans la discussion de la merge request.' },
          { q: 'Quel niveau de détail pour une justification de changement ?', a: 'Trois lignes : ce qui a changé, pourquoi (le problème résolu) et quel test a confirmé le résultat. Sans le « pourquoi », une équipe revient souvent à l\'ancien modèle après le départ de l\'auteur.' },
          { q: 'Qu\'est-ce qu\'un modèle de documentation de prompt ?', a: 'Un ensemble fixe de champs à remplir pour chaque prompt : objectif, modèle cible, auteur, date, variables d\'entrée, sortie attendue, critères de test et historique des changements. Il documente le prompt, il n\'est pas le prompt.' },
          { q: 'Ces modèles conviennent-ils aux prompts qui génèrent de la documentation de code ?', a: 'Oui. Un prompt qui rédige des docstrings ou un README se documente comme les autres : l\'entrée (fichier ou fonction), le format de sortie exigé, quelques exemples golden et les modes d\'échec connus, comme la description d\'un comportement absent du code.' },
          { q: "Faut-il documenter les non-objectifs et les entrées incorrectes d’un prompt ?", a: "Oui, pour les prompts réutilisés ou en production. Notez en une ligne ce que le prompt renvoie pour une entrée vide ou hors sujet, et en une autre ce qu’il ne doit pas faire. Le relecteur dispose ainsi d’éléments concrets à vérifier." },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: 'Lectures complémentaires',
        items: [
          { title: 'Contrôle de version des prompts', url: '/fr/prompt-engineering/prompt-version-control-workflows' },
          { title: 'Gouvernance des prompts en production', url: '/fr/prompt-engineering/prompt-governance-in-production' },
          { title: 'Gérer une bibliothèque de prompts en équipe', url: '/fr/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Créer une bibliothèque de prompts', url: '/fr/prompt-engineering/build-a-prompt-library' },
          { title: 'Processus de relecture des prompts en équipe', url: '/fr/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: 'チームガバナンス',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-ja.webp',
    title: 'Prompt文書化テンプレート：チーム向け6つの再利用可能フォーマット',
    seoTitle: 'Prompt文書化テンプレート：チーム向け6種類のフォーマット',
    intro: '文書化されていないPromptは静かに失敗し、重複され、監査できません。6つの再利用可能な文書化テンプレートがPromptのライフサイクル全段階をカバーします。',
    metaDescription: 'チーム向け6つのPrompt文書化テンプレート：ワンライナーカード、バージョンブロック、テストスイートヘッダー、決定ログ、変更理由、APIコンフィグブロック。それぞれ10分以内。',
    ogDescription: '6つのフォーマットでPromptを文書化：クイック保存のワンライナーカードから本番用APIコンフィグブロックまで。Promptと一緒に保存（別々ではなく）。',
    twitterDescription: '文書化されていないPromptは静かに失敗します。6テンプレート、それぞれ10分以内。ワンライナーカードからAPIコンフィグブロックまで。',
    publishDate: '2026-05-02',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt文書化',
    leadAnswerBlock: '**Prompt文書化とは、Promptが何をするか、なぜそのように書かれたか、どのテストに合格しなければならないかの構造化された記録です。** なければPromptはレビューも、ロールバックも、再現もできません。',
    quickFacts: [
      '6テンプレートがPromptの完全なライフサイクルをカバー：ワンライナーカードからAPIコンフィグブロックまで',
      'ワンライナーカードは2分以内でよくある文書化の失敗を防ぐ',
      'Promptと一緒に文書化を保存する — 別のシステムには保存しない',
      '「なぜ」フィールド（変更理由）はすべてのテンプレートで最も重要なフィールド',
      'バージョンブロック + 変更理由はすべての本番Prompt変更に必要',
      'PromptHubはバージョンを保存しパラメータ変更を記録するため、バージョンブロックの多くをカバー',
    ],
    toc: [
      { label: '文書化されていないPromptがなぜチームを失敗させるか', anchor: 'why_documentation' },
      { label: '6つのPrompt文書化テンプレート', anchor: 'six_templates' },
      { label: 'コピーして使えるPrompt文書化テンプレート', anchor: 'copy_template' },
      { label: "記入済みのプロンプト文書化の例", anchor: 'filled_example' },
      { label: 'Prompt文書化の保存場所', anchor: 'storage_options' },
      { label: 'よくある文書化の間違い', anchor: 'common_doc_mistakes' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '関連記事', anchor: 'related_reading' },
      { label: '情報源', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ja/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'ja',
      headline: 'Prompt文書化テンプレート：チーム向け6つの再利用可能フォーマット',
      description: 'チーム向け6つのPrompt文書化テンプレート：ワンライナーカード、バージョンブロック、テストスイートヘッダー、決定ログ、変更理由、APIコンフィグブロック。',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['Prompt文書化', 'Promptテンプレート', 'Prompt管理', 'チームプロンプトエンジニアリング'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'ja'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          '6つのテンプレートがPromptのライフサイクル全体をカバーします：ワンライナーカード（2分、目的の喪失を防ぐ）、バージョンブロック（変更を追跡）、テストスイートヘッダー（合格基準を定義）、決定ログ（設計選択を記録）、変更理由（なぜを説明）、APIコンフィグブロック（本番パラメータ）。文書化はPromptと一緒に保存—別々には保存しない。',
        ],
      },
      key_takeaways: {
        title: '重要なポイント',
        items: [
          'すべての本番Promptは最低限ワンライナーカード（目的、モデル、日付、作成者）が必要',
          'すべての変更されたPromptはバージョンブロックが必要',
          'すべてのテストされたPromptはテストスイートヘッダーが必要',
          'Promptと同じ場所に文書化を保存する — 別ドキュメントは放置される',
          '変更理由（「なぜ」）が最も重要なフィールド',
          'PromptHubはバージョン履歴とレビュー機能を内蔵。Gitはコミット規律のあるエンジニアリングチーム向き',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: '文書化されていないPromptがなぜチームを失敗させるのか',
        snippets: [
          { type: 'in-one-sentence', text: '文書化されていないPromptは静かな回帰、重複、知識の損失によってチームを失敗させます — Promptごとに5〜10分の文書化で各々防げます。' },
          { type: 'in-plain-terms', text: 'Promptに何をするか、なぜそのように書かれたかの記録がない場合、チームはそれを安全に変更したり、編集後に回復したり、コンテキストなしで新しいメンバーに引き渡すことができません。' },
        ],
        content: [
          '**文書化されていないPromptは3つの方法でチームを失敗させます：静かな回帰（何が変わったかの記録なし）、重複、知識の損失。** 各失敗はPromptあたり5〜10分の文書化で防げます。',
          '静かな回帰は、最もコストがかかる失敗になりがちです。チームが本番Promptを修正して一つの問題を解決し、意図せず別の問題を引き起こし、比較する基準点がありません。',
          '複数回使用する、共有インフラに保存する、または本番にデプロイするすべてのPromptを文書化します。1回のセッションだけの試行Promptは不要です。',
        ],
        callouts: [
          { type: 'warning', label: '静かな回帰リスク', text: 'バージョンブロックとゴールデンサンプルなしでは、本番Promptを変更するチームには基準がありません。すべての編集は以前の状態についての推測です。' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6つのPrompt文書化テンプレート',
        content: [
          '**6つのテンプレートがPromptのライフサイクル全体をカバーします。** 各テンプレートは10分以内に記入できるように設計されています。',
        ],
        numberedItems: [
          { title: 'ワンライナーカード', whyItMatters: '目的：再利用されるPromptの最小限の記録。フィールド：Prompt名、目的（1文）、対象モデル、作成日、作成者。使う場面：Promptを初めて保存するとき。保存先：共有ツール（Notion、Git、PromptHub）。' },
          { title: 'バージョンブロック', whyItMatters: '目的：変更されるPromptの履歴を追跡。フィールド：バージョン番号、変更日、作成者、変更内容（1文）、変更理由（1文）、テスト結果サマリー。使う場面：Promptを変更するとき。保存先：Gitのコミットメッセージ、またはPromptHubのバージョン項目。' },
          { title: 'テストスイートヘッダー', whyItMatters: '目的：テスト作成前に受入基準を定義。フィールド：テスト目標、合格基準、ゴールデンサンプル（2〜3の入出力ペア）、既知の失敗モード。使う場面：Promptをテストスイートに入れるとき。保存先：GitまたはBraintrustプロジェクトのテストファイルの隣。' },
          { title: '決定ログ', whyItMatters: '目的：Promptテキストから明らかでない設計決定を記録。フィールド：決定事項、検討した代替案、この選択の理由、日付。使う場面：自明でない設計判断をしたとき（推論エフォートやtemperatureの設定など）。保存先：バージョンブロックからリンクした文書。' },
          { title: '変更理由', whyItMatters: '目的：Promptが変更された理由を説明。フィールド：問題の説明、変更内容、期待される改善点、測定された結果。使う場面：失敗や回帰への対応で変更したとき。保存先：Gitのコミット本文、またはPromptHubの変更メモ。' },
          { title: 'APIコンフィグブロック', whyItMatters: '目的：本番で使用するモデルパラメータを記録。フィールド：モデル（例：GPT-6.2 Sol、Claude Sonnet 5.5）、推論エフォート、モデルが受け付ける場合はtemperatureとtop_p、max_tokens、stop_sequences、システムPromptバージョン、ユーザーPromptバージョン。使う場面：本番にデプロイするとき。保存先：デプロイ設定ファイル（バージョンブロックから参照）。' },
        ],
        callouts: [
          { type: 'insight', label: 'テンプレート選択ガイド', text: '新しいPrompt → ワンライナーカード。変更されたPrompt → バージョンブロック。テストされたPrompt → テストスイートヘッダー。設計決定が行われた → 決定ログ。失敗後に変更 → 変更理由。本番にデプロイ → APIコンフィグブロック。' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: 'コピーして使えるPrompt文書化テンプレート',
        content: [
          '**PromptごとのMarkdownファイル1つに、6つのテンプレートをまとめられます。** Promptの隣に置き、まず冒頭部分を記入して、他のブロックは必要になったら追加します。',
          'あわせて入力変数、期待する出力形式、担当者1名、見直しのきっかけ（モデル変更など）も記録します。モデルがサンプリング設定を受け付けない場合は省きます。[Claude Sonnet 5.5はtemperature、top_p、top_kを送るとエラーを返します](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide)。',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "記入済みのプロンプト文書化の例",
        content: [
          "**記入済みの例を見ると、必要な詳しさがわかります。項目ごとに1行と、不正な入力と対象外を記す2つの追加ブロックです。** 以下はあくまで例示です。山括弧のプレースホルダーは、ご自身のモデルIDとテスト件数に置き換えてください。",
          "不正な入力のブロックには、入力が空または無関係な場合にプロンプトが何を返すべきかを書き、テストできるようにします。対象外のブロックにはプロンプトがしないことを列挙します。後の編集者が意図せず役割を広げてしまうことを防ぎやすくなります。",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Prompt文書化の保存場所',
        content: [
          '**Promptと同じシステムにPrompt文書化を保存します。**',
        ],
        items: [
          'Git：ファイルとして保存されるPromptを持つエンジニアリングチームに最適。コミットメッセージがバージョンブロックとして機能します。無料。',
          'PromptHub：バージョン履歴と、チームレビュー用のマージリクエストを備えたPrompt管理。2026年12月13日時点の米ドル定価（月払い）：Free 0ドル（公開Promptのみ）、Pro 月12ドル（1ユーザー）、Team 1ユーザーあたり月20ドル（評価とCIパイプラインを追加）。年払いでは9ドルと15ドルです。',
          'Notion：Promptをドキュメントとして管理するチームに適しています。ページの変更履歴はありますが、Prompt向けのテスト機能はありません。',
          'Braintrust：データセットとスコアラーで評価を実行し、Promptのバージョン管理にも対応。テストスイートヘッダーを評価結果の隣に置けます。',
          'PromptQuorum：文書化したPromptを25以上のAIモデルへ同時に送る[Prompt最適化プラットフォーム](/ja/features)。バージョンを確定する前に、モデルをまたいで通用するか確認できます。無料の公開ベータ版です。',
        ],
        callouts: [
          { type: 'tip', label: '文書化を共存させる', text: 'Promptとは別のシステム（Notion、Confluence、Google Docs）に保存された文書化は陳腐化しがちです。Promptと一緒にある文書のほうが、はるかに最新に保ちやすくなります。' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: 'よくある文書化の間違い',
        mistakes: [
          {
            mistake: '文書化が全くない',
            problem: '編集後にPromptを回復できず、チームはなぜPromptがそのように書かれたかを理解できない',
            fix: '最低限ワンライナーカードテンプレートを使用する — 3フィールド、2分未満',
          },
          {
            mistake: 'Promptとは別に保存された文書化',
            problem: 'Promptが変更されると文書化が陳腐化し、チームは更新を忘れる',
            fix: '文書化をPrompt自体と同じファイルまたはGitコミットに保存する',
          },
          {
            mistake: '「なぜ」フィールドの欠如 — Promptが何をするかのみ記述',
            problem: '将来の編集者は制約を知らず、安全にリファクタリングできない',
            fix: 'すべてのテンプレートに「理由」フィールドを追加：なぜこの構造が選ばれたかについての1〜2文',
          },
          {
            mistake: 'バージョンブロックがない',
            problem: '本番で動いているPromptが文書化されたバージョンと一致しているかを知る方法がない',
            fix: 'すべての本番Promptファイルにバージョンと更新日を追加する',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'なぜPromptには文書化が必要ですか？', a: '文書化されていないPromptはレビュー、監査、再現ができません。回帰を診断できず、既知の良い状態にロールバックできません。' },
          { q: '最低限の文書化は何ですか？', a: 'ワンライナーカード：目的（1文）、対象モデル、作成日、作成者。2分で書け、よくある失敗を防ぎます。' },
          { q: '文書化はどこに保存すべきですか？', a: 'Promptと同じ場所に。GitはコードファイルのPromptに最適。PromptHubはバージョン履歴付き構造化ストレージを提供。' },
          { q: '新しいPromptにはどのテンプレートを使うべきですか？', a: 'ワンライナーカードから始めます。本番 → バージョンブロック。複数のテスト → テストスイートヘッダー。非明白な設計決定 → 決定ログ。' },
          { q: '文書化の更新頻度は？', a: 'Promptテキストが変更されるたびに更新します。すべての実質的な編集にバージョンバンプと変更理由を追加します。' },
          { q: 'これらのテンプレートをPromptHubで使用できますか？', a: 'はい。PromptHubはバージョン履歴を保持し、マージリクエストを開くとPrompt、パラメータ、モデルの変更を記録します。変更理由などPromptHubにない項目は、自分のテンプレートやマージリクエストの議論に残してください。' },
          { q: '変更理由はどの程度詳しく書くべきですか？', a: '3行で十分です。何を変えたか、なぜか（解決する問題）、どのテストで効果を確認したか。「なぜ」を省くと、作成者の離脱後に以前の形へ戻りがちです。' },
          { q: 'Prompt文書化テンプレートとは何ですか？', a: 'Promptごとに記入する固定の項目一式です。目的、対象モデル、作成者、日付、入力変数、期待する出力、テスト基準、変更履歴を含みます。Promptを記録するもので、Promptそのものではありません。' },
          { q: 'コードの文書を生成するPromptにも使えますか？', a: '使えます。docstringやREADMEを書くPromptも同じように記録します。入力（ファイルや関数）、求める出力形式、ゴールデンサンプル数件、そしてコードにない挙動を説明するといった既知の失敗モードです。' },
          { q: "プロンプトの文書には、対象外の事項や不正な入力の扱いも記録すべきですか？", a: "はい。再利用するプロンプトや本番で動くプロンプトでは記録します。入力が空または無関係な場合に何を返すかを1行、何をしてはいけないかを1行で書いてください。どちらもレビュー担当者が具体的に確認できる項目になります。" },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: '関連記事',
        items: [
          { title: 'Promptのバージョン管理', url: '/ja/prompt-engineering/prompt-version-control-workflows' },
          { title: '本番環境のPromptガバナンス', url: '/ja/prompt-engineering/prompt-governance-in-production' },
          { title: 'チーム向けPromptライブラリ管理', url: '/ja/prompt-engineering/prompt-library-management-for-teams' },
          { title: 'Promptライブラリを構築する', url: '/ja/prompt-engineering/build-a-prompt-library' },
          { title: 'チーム向けPromptレビューの流れ', url: '/ja/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    theme: '团队治理',
    designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-zh.webp',
    title: 'Prompt文档化模板：团队可复用的6种格式',
    seoTitle: 'Prompt文档化模板：团队可复用的6种格式与示例',
    intro: '未经文档化的Prompt会悄无声息地失败、被重复创建，且无法审计。6个可复用的文档化模板覆盖了Prompt的完整生命周期——从一次性单行提示词到带有审查记录的版本化生产Prompt。',
    metaDescription: '6种Prompt文档化模板覆盖完整生命周期：单行卡片、版本块、测试套件头、决策日志、变更理由和API配置块，附填写示例。每个模板10分钟内即可完成。',
    ogDescription: '以6种格式记录Prompt：从快速保存的单行卡片到生产环境的API配置块。将文档与Prompt一起存储，而不是分开存放。',
    twitterDescription: '未文档化的Prompt会悄无声息地失败。6个模板，每种不超过10分钟。从单行卡片到API配置块。',
    publishDate: '2026-05-02',
    readTime: '10分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt文档化',
    leadAnswerBlock: '**Prompt文档化是关于Prompt功能、编写方式和必须通过的测试的结构化记录。** 没有它，Prompt无法被审查、回滚或在作者离开后重现。',
    quickFacts: [
      '6个模板覆盖Prompt完整生命周期：从单行卡片到API配置块',
      '单行卡片不到2分钟，可预防常见的文档化失败',
      '将文档与Prompt一起存储——不要存放在单独的系统中',
      '"为什么"字段（变更理由）是每个模板中最重要的字段',
      '每次生产Prompt修改都需要版本块 + 变更理由',
      'PromptHub保存版本并记录参数变更，可覆盖版本块的大部分内容',
    ],
    toc: [
      { label: '未文档化的Prompt为何让团队陷入困境', anchor: 'why_documentation' },
      { label: '6种Prompt文档化模板', anchor: 'six_templates' },
      { label: '可直接复制的Prompt文档模板', anchor: 'copy_template' },
      { label: "填写完整的提示词文档示例", anchor: 'filled_example' },
      { label: 'Prompt文档的存储位置', anchor: 'storage_options' },
      { label: '常见文档化错误', anchor: 'common_doc_mistakes' },
      { label: '常见问题', anchor: 'faq' },
      { label: '相关阅读', anchor: 'related_reading' },
      { label: '参考来源', anchor: 'sources' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/zh/prompt-engineering/prompt-documentation-templates',
      inLanguage: 'zh',
      headline: 'Prompt文档化模板：团队可复用的6种格式',
      description: '6种Prompt文档化模板：单行卡片、版本块、测试套件头、决策日志、变更理由和API配置块。',
      datePublished: '2026-05-02',
      dateModified: '2026-12-14',
      keywords: ['Prompt文档化', 'Prompt模板', 'Prompt管理', '团队提示词工程'],
      mentions: [
        { '@type': 'Thing', name: 'PromptHub' },
        { '@type': 'Thing', name: 'Git' },
        { '@type': 'Thing', name: 'Notion' },
        { '@type': 'Thing', name: 'Braintrust' },
        { '@type': 'Thing', name: 'GPT-6.2 Sol' },
        { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
      ],
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
      image: buildOgImageObject(OG_SLUG, 'zh'),
      'proficiencyLevel': 'Intermediate',
    },
    sections: {
      tldr: {
        isTldr: true,
        content: [
          '6个模板覆盖Prompt的完整生命周期：单行卡片（2分钟，防止目的丢失）、版本块（追踪变更）、测试套件头（定义通过标准）、决策日志（记录设计选择）、变更理由（解释为什么）、API配置块（生产参数）。将文档与Prompt一起存储——绝不分开。',
        ],
      },
      key_takeaways: {
        title: '关键要点',
        items: [
          '每个生产Prompt至少需要一张单行卡片（用途、模型、日期、作者）',
          '每个被修改的Prompt需要一个版本块',
          '每个被测试的Prompt需要一个测试套件头',
          '将文档存储在与Prompt相同的位置——单独的文档会被遗弃',
          '变更理由（"为什么"）是最重要的字段',
          'PromptHub内置版本历史和评审；Git适合提交习惯良好的工程团队',
        ],
      },
      why_documentation: {
        id: 'why_documentation',
        title: '未文档化的Prompt为何让团队陷入困境',
        snippets: [
          { type: 'in-one-sentence', text: '未文档化的Prompt以三种方式让团队失败：静默回归、重复创建和知识流失——每种都可以通过每个Prompt5至10分钟的文档化来预防。' },
          { type: 'in-plain-terms', text: '当Prompt没有关于它做什么或为什么这样写的记录时，团队无法安全地修改它、在编辑后恢复它，或在没有上下文的情况下将其移交给新成员。' },
        ],
        content: [
          '**未文档化的Prompt以三种方式让团队失败：静默回归（无变更记录）、重复创建和知识流失。** 每种失败都可以通过每个Prompt5至10分钟的文档化来预防。',
          '静默回归往往是代价最高的失败。团队修改生产Prompt以修复一个问题，无意中破坏了另一个，却没有基准进行对比。',
          '为每个使用超过一次、存储在共享基础设施中或部署到生产环境的Prompt建立文档。只在单次会话中试用的一次性Prompt可以省略。',
        ],
        callouts: [
          { type: 'warning', label: '静默回归风险', text: '没有版本块和黄金样例，修改生产Prompt的团队没有基准。每次编辑都是对之前状态的猜测。' },
        ],
      },
      six_templates: {
        id: 'six_templates',
        title: '6种Prompt文档化模板',
        content: [
          '**6个模板覆盖了Prompt的完整生命周期。** 每个模板设计为10分钟以内可完成填写。',
        ],
        numberedItems: [
          { title: '单行卡片', whyItMatters: '目的：为任何复用Prompt提供最基础的记录。字段：Prompt名称、用途（1句话）、目标模型、创建日期、作者。使用时机：首次保存Prompt时。存放：任意共享工具（Notion、Git、PromptHub）。' },
          { title: '版本块', whyItMatters: '目的：跟踪随时间变化的Prompt历史。字段：版本号、修改日期、作者、变更内容（1句话）、变更原因（1句话）、测试结果摘要。使用时机：修改Prompt时。存放：Git提交信息或PromptHub版本条目。' },
          { title: '测试套件头', whyItMatters: '目的：在编写测试前定义验收标准。字段：测试目标、通过标准、黄金样例（2至3个输入/输出对）、已知失败模式。使用时机：Prompt进入测试套件时。存放：Git中测试文件旁或Braintrust项目中。' },
          { title: '决策日志', whyItMatters: '目的：记录从Prompt文本中不明显的设计决策。字段：已做出的决策、考虑过的替代方案、选择此方案的原因、日期。使用时机：做出不明显的设计选择时（如推理强度或temperature的设定）。存放：版本块链接的文档。' },
          { title: '变更理由', whyItMatters: '目的：说明Prompt被修改的原因。字段：问题陈述、所做变更、预期改进、实测结果。使用时机：因故障或回归而修改时。存放：Git提交正文或PromptHub变更说明。' },
          { title: 'API配置块', whyItMatters: '目的：记录生产环境中使用的模型参数。字段：模型（如GPT-6.2 Sol、Claude Sonnet 5.5）、推理强度、模型接受时的temperature和top_p、max_tokens、stop_sequences、system prompt版本、user prompt版本。使用时机：部署到生产环境时。存放：部署配置文件，由版本块引用。' },
        ],
        callouts: [
          { type: 'insight', label: '模板选择指南', text: '新Prompt → 单行卡片。修改的Prompt → 版本块。测试的Prompt → 测试套件头。做出设计决策 → 决策日志。失败后修改 → 变更理由。部署到生产 → API配置块。' },
        ],
      },
      copy_template: {
        id: 'copy_template',
        title: '可直接复制的Prompt文档模板',
        content: [
          '**每个Prompt一个Markdown文件，即可容纳全部6个模板。** 放在Prompt旁边，先填写文件头，其他区块在适用时再补充。',
          '另外记录输入变量、预期输出格式、一位明确的负责人，以及触发复查的条件（如更换模型）。如果模型不接受采样参数，就不要填写：[Claude Sonnet 5.5收到temperature、top_p和top_k会返回错误](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide)。',
        ],
        codeLanguage: 'markdown',
        codeBlock: COPY_TEMPLATE,
      },
      filled_example: {
        id: 'filled_example',
        title: "填写完整的提示词文档示例",
        content: [
          "**一份填写好的记录能说明写到什么程度就够了：每个字段一行，再加“异常输入”和“非目标”两个区块。** 下面的示例仅作说明；请把尖括号中的占位符换成你自己的模型ID和测试数量。",
          "异常输入区块写明当输入为空或与主题无关时提示词应返回什么，便于测试。非目标区块列出提示词不应做的事，有助于后续编辑者避免无意中扩大它的职责。",
        ],
        codeLanguage: 'markdown',
        codeBlock: FILLED_EXAMPLE,
      },
      storage_options: {
        id: 'storage_options',
        title: 'Prompt文档的存储位置',
        content: [
          '**将Prompt文档存储在与Prompt相同的系统中。**',
        ],
        items: [
          'Git：适合将Prompt存储为文件的工程团队。提交消息作为版本块。免费。',
          'PromptHub：带版本历史和团队评审用合并请求的Prompt管理工具。2026年12月13日的美元标价（按月付费）：Free $0（仅公开Prompt），Pro 每月$12（单用户），Team 每用户每月$20（增加评估和CI流水线）。按年付费时为$9和$15。',
          'Notion：适合将Prompt作为文档管理的团队。有页面版本历史，但没有针对Prompt的测试功能。',
          'Braintrust：使用数据集和评分器运行评估，并支持Prompt版本管理。可以把测试套件头放在评估结果旁边。',
          'PromptQuorum：可将已文档化的Prompt同时发送给25个以上AI模型的[Prompt优化平台](/zh/features)。在提交版本前用它检查Prompt能否跨模型适用。免费公开测试版。',
        ],
        callouts: [
          { type: 'tip', label: '共同存放文档', text: '存储在单独系统（Notion、Confluence、Google Docs）中的文档往往很快过时。与Prompt放在一起的文档更容易保持最新。' },
        ],
      },
      common_doc_mistakes: {
        id: 'common_doc_mistakes',
        title: '常见文档化错误',
        mistakes: [
          {
            mistake: '完全没有文档',
            problem: 'Prompt在编辑后无法恢复，团队无法理解为什么Prompt以特定方式编写',
            fix: '至少使用单行卡片模板——3个字段，不到2分钟',
          },
          {
            mistake: '文档与Prompt分开存储',
            problem: 'Prompt变更时文档变得陈旧；团队忘记更新',
            fix: '将文档存储在与Prompt本身相同的文件或Git提交中',
          },
          {
            mistake: '缺少"为什么"字段——只描述Prompt做什么',
            problem: '未来的编辑者不了解约束条件，无法安全重构',
            fix: '为每个模板添加"理由"字段：1-2句话说明为什么选择这种结构',
          },
          {
            mistake: '没有版本块',
            problem: '无法知道生产环境中运行的Prompt是否与文档化版本匹配',
            fix: '为每个生产Prompt文件添加版本和修改日期',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '为什么Prompt需要文档化？', a: '没有文档的Prompt无法被审查、审计或重现。团队无法诊断回归问题，无法回滚到已知可用的版本。' },
          { q: '最少文档是什么？', a: '单行卡片：用途（一句话）、目标模型、创建日期、作者。填写只需2分钟。' },
          { q: 'Prompt文档应该存储在哪里？', a: '与Prompt本身相同的位置。Git适用于代码文件，PromptHub提供内置版本历史的结构化存储。' },
          { q: '新Prompt应该使用哪个模板？', a: '从单行卡片开始。进入生产 → 版本块。多个测试用例 → 测试套件头。非显而易见的设计决策 → 决策日志。' },
          { q: '应该多久更新一次文档？', a: '每次Prompt文本更改时更新。每次实质性编辑都要添加版本号递增和变更理由。' },
          { q: '可以在PromptHub中使用这些模板吗？', a: '可以。PromptHub保存版本历史，并在发起合并请求时记录Prompt、参数和模型的变更。它没有的字段（如变更理由），请写在自己的模板或合并请求的讨论中。' },
          { q: 'Prompt文档变更理由需要多详细？', a: '三行：变更了什么（一句话）、为什么（变更解决的问题）、以及哪个测试确认它有效。' },
          { q: '什么是Prompt文档化模板？', a: '为每个Prompt填写的一组固定字段：用途、目标模型、作者、日期、输入变量、预期输出、测试标准和变更历史。它用来记录Prompt，本身并不是Prompt。' },
          { q: '文档生成类的Prompt模板可以这样记录吗？', a: '可以。生成docstring或README的文档生成提示词与其他Prompt一样记录：输入（文件或函数）、要求的输出格式、几组黄金样例，以及已知失败模式，例如描述了代码并不具备的行为。' },
          { q: "提示词文档需要记录非目标和异常输入吗？", a: "对于会重复使用或在生产环境运行的提示词，需要记录。用一行写明输入为空或无关时返回什么，再用一行写明它不应做什么。这两项都让审核者有具体内容可查。" },
        ],
      },
      related_reading: {
        id: 'related_reading',
        title: '相关阅读',
        items: [
          { title: 'Prompt版本控制', url: '/zh/prompt-engineering/prompt-version-control-workflows' },
          { title: '生产环境中的Prompt治理', url: '/zh/prompt-engineering/prompt-governance-in-production' },
          { title: '团队Prompt库管理', url: '/zh/prompt-engineering/prompt-library-management-for-teams' },
          { title: '构建Prompt库', url: '/zh/prompt-engineering/build-a-prompt-library' },
          { title: '团队Prompt评审流程', url: '/zh/prompt-engineering/prompt-review-workflow-for-teams' },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
          { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
          { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
          { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
          { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
          { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
          { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
        ],
      },
    },
  },

  ko: {
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-13',
  theme: '팀 거버넌스',
  designSkin: 'hub',
    heroImage: '/images/prompt-documentation-templates-overview-hero-ko.webp',
  title: '프롬프트 문서화 템플릿: 팀을 위한 6가지 재사용 가능한 형식',
  seoTitle: '프롬프트 문서화 템플릿: 팀이 바로 쓰는 6가지 형식',
  intro: '문서화되지 않은 프롬프트는 조용히 고장 나고, 중복 작성되며, 감사가 불가능합니다. 6가지 재사용 가능한 문서화 템플릿이 단일 사용 한 줄짜리부터 검토 이력이 있는 버전 관리된 프로덕션 프롬프트까지 모든 프롬프트 수명 주기 단계를 다룹니다.',
  metaDescription: '프롬프트 문서화 템플릿 6가지: 한 줄 카드, 버전 블록, 테스트 헤더, 결정 로그, 변경 근거, API 설정. 복사해 쓸 수 있는 작성 예시를 함께 제공합니다.',
  ogDescription: '6가지 형식으로 프롬프트를 문서화하세요: 빠른 저장을 위한 One-Liner Card부터 프로덕션용 API Config Block까지. 별도 시스템이 아닌 프롬프트와 함께 저장하세요.',
  twitterDescription: '문서화되지 않은 프롬프트는 조용히 고장 납니다. 6가지 템플릿, 각각 10분 이내. One-Liner Card부터 API Config Block까지.',
  publishDate: '2026-05-02',
  readTime: '10분 읽기',
  educationalLevel: 'Intermediate',
  primaryTerm: '프롬프트 문서화',
  leadAnswerBlock: '**프롬프트 문서화는 프롬프트가 무엇을 하는지, 왜 그렇게 작성되었는지, 어떤 테스트를 통과해야 하는지에 대한 구조화된 기록입니다.** 이것이 없으면 프롬프트는 검토 불가능하고, 롤백 불가능하며, 작성자가 팀을 떠날 때 재현이 불가능합니다.',
  quickFacts: [
    'One-Liner Card부터 API Config Block까지 전체 프롬프트 수명 주기를 다루는 6가지 템플릿',
    'One-Liner Card는 2분 이내에 작성 가능하며 흔한 문서화 실패를 예방합니다',
    '문서화는 별도 시스템이 아닌 프롬프트와 함께 저장하세요',
    '"why" 필드(변경 이유)는 모든 템플릿에서 가장 중요한 필드입니다',
    'Version Block + Change Rationale은 모든 프로덕션 프롬프트 수정에 필수입니다',
    'PromptHub는 버전을 저장하고 파라미터 변경을 기록하므로 Version Block의 상당 부분을 다룹니다',
  ],
  toc: [
    { label: '문서화되지 않은 프롬프트가 팀을 망가뜨리는 이유', anchor: 'why_documentation' },
    { label: '6가지 프롬프트 문서화 템플릿', anchor: 'six_templates' },
    { label: '복사해서 쓰는 프롬프트 문서화 템플릿', anchor: 'copy_template' },
    { label: "작성 완료된 프롬프트 문서화 예시", anchor: 'filled_example' },
    { label: '프롬프트 문서화 저장 위치', anchor: 'storage_options' },
    { label: '일반적인 문서화 실수', anchor: 'common_doc_mistakes' },
    { label: '자주 묻는 질문', anchor: 'faq' },
    { label: '관련 읽기', anchor: 'related_reading' },
    { label: '출처', anchor: 'sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/ko/prompt-engineering/prompt-documentation-templates',
    inLanguage: 'ko',
    headline: '프롬프트 문서화 템플릿: 팀을 위한 6가지 재사용 가능한 형식',
    description: '6가지 프롬프트 문서화 템플릿: One-Liner Card, Version Block, Test Suite Header, Decision Log, Change Rationale, API Config Block. 각각 10분 이내.',
    datePublished: '2026-05-02',
    dateModified: '2026-12-14',
    keywords: ['프롬프트 문서화', '프롬프트 템플릿', '프롬프트 관리', '프롬프트 엔지니어링 팀', '프롬프트 버전 관리'],
    mentions: [
      { '@type': 'Thing', name: 'PromptHub' },
      { '@type': 'Thing', name: 'Git' },
      { '@type': 'Thing', name: 'Notion' },
      { '@type': 'Thing', name: 'Braintrust' },
      { '@type': 'Thing', name: 'GPT-6.2 Sol' },
      { '@type': 'Thing', name: 'Claude Sonnet 5.5' },
    ],
    author: authorPerson(),
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
    image: buildOgImageObject(OG_SLUG, 'ko'),
    'proficiencyLevel': 'Intermediate',
  },
  sections: {
    tldr: {
      isTldr: true,
      content: [
        '6가지 템플릿이 전체 프롬프트 수명 주기를 다룹니다: One-Liner Card(2분, 목적 손실 예방), Version Block(변경 추적), Test Suite Header(통과 기준 정의), Decision Log(설계 결정 기록), Change Rationale(이유 설명), API Config Block(프로덕션 파라미터). 문서화는 프롬프트와 함께 저장하세요 — 별도로 저장하지 마세요.',
      ],
    },
    key_takeaways: {
      title: '핵심 내용',
      items: [
        '모든 프로덕션 프롬프트는 최소한 One-Liner Card(목적, 모델, 날짜, 작성자)가 필요합니다',
        '모든 수정된 프롬프트는 Version Block(변경 내용, 이유, 테스트 결과)이 필요합니다',
        '모든 테스트된 프롬프트는 Test Suite Header(통과 기준, 골든 예제, 실패 모드)가 필요합니다',
        '문서화를 프롬프트와 동일한 시스템에 저장하세요 — 별도 문서는 방치됩니다',
        '변경 이유("why")가 가장 중요한 필드입니다: 이를 건너뛰는 팀은 작성자가 떠난 후 이전 패턴으로 되돌아갑니다',
        'PromptHub는 버전 이력과 검토 기능을 제공합니다; Git은 좋은 커밋 규율을 갖춘 엔지니어링 팀에 적합합니다',
      ],
    },
    why_documentation: {
      id: 'why_documentation',
      title: '문서화되지 않은 프롬프트가 팀을 망가뜨리는 이유',
      snippets: [
        { type: 'in-one-sentence', text: '문서화되지 않은 프롬프트는 조용한 회귀, 중복 작성, 지식 손실을 통해 팀을 망가뜨립니다 — 각각 프롬프트당 5~10분의 문서화로 예방할 수 있습니다.' },
        { type: 'in-plain-terms', text: '프롬프트에 무엇을 하는지 또는 왜 그렇게 작성되었는지에 대한 기록이 없으면, 팀은 안전하게 변경할 수 없고, 수정 후 복구할 수 없으며, 새 팀원에게 맥락 없이 인계할 수 없습니다.' },
      ],
      content: [
        '**문서화되지 않은 프롬프트는 세 가지 방식으로 팀을 망가뜨립니다: 조용한 회귀(변경 기록 없음), 중복(팀이 기존 프롬프트를 찾지 못해 다시 작성), 지식 손실(작성자가 떠나면 프롬프트를 유지 관리할 수 없음).** 각 실패는 프롬프트당 5~10분의 문서화로 예방할 수 있습니다.',
        '조용한 회귀는 가장 비용이 많이 드는 실패인 경우가 많습니다. 팀이 하나의 문제를 수정하기 위해 프로덕션 프롬프트를 수정했다가 의도치 않게 다른 문제를 발생시키고, 비교할 기준선이 없습니다. 버전 이력과 Test Suite Header 없이는 회귀를 진단하려면 수동 비교와 추측이 필요합니다.',
        '한 번 이상 사용되거나, 공유 인프라에 저장되거나, 프로덕션에 배포되는 모든 프롬프트에 문서화를 사용하세요. 단일 세션에서 사용하는 일회성 탐색 프롬프트는 건너뛰어도 됩니다.',
      ],
      callouts: [
        { type: 'warning', label: '조용한 회귀 위험', text: 'Version Block과 골든 예제가 없으면, 프로덕션 프롬프트를 수정하는 팀에게는 기준선이 없습니다. 모든 수정은 이전 상태가 어떠했는지에 대한 추측입니다.' },
      ],
    },
    six_templates: {
      id: 'six_templates',
      title: '6가지 프롬프트 문서화 템플릿',
      content: [
        '**6가지 템플릿이 첫 번째 초안부터 프로덕션 폐기까지 전체 프롬프트 수명 주기를 다룹니다.** 각 템플릿은 완성하는 데 10분 이내가 걸리도록 설계되었으며, 각 수명 주기 단계에 필요한 최소한의 정보를 제공합니다.',
      ],
      numberedItems: [
        { title: 'One-Liner Card', whyItMatters: '목적: 재사용되는 모든 프롬프트에 대한 최소한의 실행 가능한 기록을 캡처합니다. 필드: 프롬프트 이름, 목적(1문장), 대상 모델, 생성 날짜, 작성자. 사용 시기: 프롬프트가 처음 저장될 때. 저장: 모든 공유 도구(Notion, Git, PromptHub).' },
        { title: 'Version Block', whyItMatters: '목적: 시간이 지남에 따라 변경되는 프롬프트의 이력을 추적합니다. 필드: 버전 번호, 수정 날짜, 작성자, 변경 내용(1문장), 변경 이유(1문장), 테스트 결과 요약. 사용 시기: 프롬프트가 수정될 때. 저장: Git 커밋 메시지 또는 PromptHub 버전 항목.' },
        { title: 'Test Suite Header', whyItMatters: '목적: 테스트 작성 전에 허용 기준을 정의합니다. 필드: 테스트 목표(프롬프트가 해야 할 것), 통과 기준(성공을 정의하는 출력 특성), 골든 예제(2~3개의 입력/출력 쌍), 알려진 실패 모드. 사용 시기: 프롬프트가 테스트 스위트에 들어갈 때. 저장: Git 또는 Braintrust 프로젝트의 테스트 파일과 함께.' },
        { title: 'Decision Log', whyItMatters: '목적: 프롬프트 텍스트에서 명확하지 않은 설계 결정을 기록합니다. 필드: 내린 결정, 고려한 대안, 이 옵션을 선택한 이유, 날짜. 사용 시기: 비명확한 설계 선택이 이루어질 때(예: 특정 effort 수준이나 temperature가 설정된 이유, 특정 제약이 추가된 이유). 저장: Version Block에서 링크된 문서.' },
        { title: 'Change Rationale', whyItMatters: '목적: 변경을 되돌리거나 복제할 수 있는 방식으로 프롬프트가 변경된 이유를 설명합니다. 필드: 문제 진술(무엇이 잘못됐는지), 변경 내용, 예상 개선 사항, 측정된 결과. 사용 시기: 실패 또는 회귀에 대응하여 프롬프트가 수정될 때. 저장: Git 커밋 본문 또는 PromptHub 변경 노트.' },
        { title: 'API Config Block', whyItMatters: '목적: 프로덕션에서 사용된 모델 파라미터를 기록합니다. 필드: 모델(예: GPT-6.2 Sol, Claude Sonnet 5.5), 추론 강도(effort), 모델이 허용하는 경우 temperature와 top_p, max tokens, stop sequences, 시스템 프롬프트 버전, 사용자 프롬프트 버전. 사용 시기: 프롬프트가 프로덕션에 배포될 때. 저장: 배포 구성 파일, Version Block에서 참조.' },
      ],
      callouts: [
        { type: 'insight', label: '템플릿 선택 가이드', text: '새 프롬프트 → One-Liner Card. 수정된 프롬프트 → Version Block. 테스트된 프롬프트 → Test Suite Header. 설계 결정 → Decision Log. 실패 후 변경 → Change Rationale. 프로덕션 배포 → API Config Block.' },
      ],
    },
    copy_template: {
      id: 'copy_template',
      title: '복사해서 쓰는 프롬프트 문서화 템플릿',
      content: [
        '**프롬프트당 Markdown 파일 하나에 6가지 템플릿을 모두 담을 수 있습니다.** 프롬프트 옆에 두고 헤더부터 채운 뒤, 나머지 블록은 해당될 때 추가하세요.',
        '입력 변수, 기대 출력 형식, 담당자 1명, 검토를 시작하는 조건(모델 변경 등)도 함께 기록하세요. 모델이 샘플링 설정을 받지 않으면 빼야 합니다. [Claude Sonnet 5.5는 temperature, top_p, top_k에 오류를 반환합니다](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide).',
      ],
      codeLanguage: 'markdown',
      codeBlock: COPY_TEMPLATE,
    },
    filled_example: {
      id: 'filled_example',
      title: "작성 완료된 프롬프트 문서화 예시",
      content: [
        "**작성된 기록을 보면 어느 정도의 상세함이면 충분한지 알 수 있습니다. 필드당 한 줄, 그리고 잘못된 입력과 비목표를 위한 블록 두 개입니다.** 아래는 설명용 예시이므로 꺾쇠괄호 안의 자리표시자는 사용하는 모델 ID와 테스트 수로 바꾸어 주십시오.",
        "잘못된 입력 블록에는 입력이 비어 있거나 주제와 무관할 때 프롬프트가 무엇을 반환해야 하는지 적어 테스트할 수 있게 합니다. 비목표 블록에는 프롬프트가 하지 말아야 할 일을 나열하며, 이후 편집자가 실수로 역할을 넓히는 것을 막는 데 도움이 됩니다.",
      ],
      codeLanguage: 'markdown',
      codeBlock: FILLED_EXAMPLE,
    },
    storage_options: {
      id: 'storage_options',
      title: '프롬프트 문서화 저장 위치',
      content: [
        '**프롬프트 문서화를 프롬프트와 동일한 시스템에 저장하세요.** 프롬프트가 코드에 있다면 Git에 문서를 저장하세요. GUI 도구에 있다면 해당 도구의 노트나 링크된 문서에 저장하세요.',
      ],
      items: [
        'Git: 파일로 저장된 프롬프트가 있는 엔지니어링 팀에 최적입니다. 커밋 메시지가 Version Block 역할을 합니다. 무료. 규율이 필요합니다. 내장 리뷰어 워크플로우가 없습니다.',
        'PromptHub: 버전 이력과 팀 검토용 머지 요청을 제공하는 프롬프트 관리 도구입니다. 2026년 12월 13일 기준 미국 달러 정가(월 결제): Free $0(공개 프롬프트만), Pro 월 $12(1명), Team 사용자당 월 $20(평가와 CI 파이프라인 추가). 연 결제 시 $9와 $15입니다.',
        'Notion: 코드가 아닌 문서로 프롬프트를 관리하는 팀에 적합합니다. 설정하기 쉽습니다. 페이지 버전 기록은 있지만 프롬프트 전용 테스트는 없습니다 — 진실의 원천이 아닌 문서화 레이어로 취급하세요.',
        'Braintrust: 데이터셋과 채점기로 평가를 실행하며 프롬프트 버전 관리를 지원합니다. Test Suite Header를 평가 결과 옆에 둘 수 있습니다.',
        'PromptQuorum: 문서화한 프롬프트를 25개 이상의 AI 모델에 동시에 보내는 [프롬프트 최적화 플랫폼](/ko/features)입니다. 버전을 확정하기 전에 여러 모델에서 통하는지 확인하세요. 무료 공개 베타입니다.',
      ],
      callouts: [
        { type: 'tip', label: '문서화를 함께 저장하세요', text: '프롬프트와 별도 시스템(Notion, Confluence, Google Docs)에 저장된 문서화는 쉽게 구식이 됩니다. 프롬프트와 함께 있는 문서가 최신 상태를 유지하기 훨씬 쉽습니다.' },
      ],
    },
    common_doc_mistakes: {
      id: 'common_doc_mistakes',
      title: '일반적인 문서화 실수',
      mistakes: [
        {
          mistake: '문서화 전혀 없음',
          problem: '수정 후 프롬프트를 복구할 수 없고, 팀이 프롬프트가 특정 방식으로 작성된 이유를 이해할 수 없습니다',
          fix: '최소한 One-Liner Card 템플릿을 사용하세요 — 3개 필드, 2분 이내',
        },
        {
          mistake: '프롬프트와 별도로 저장된 문서화',
          problem: '프롬프트가 변경됨에 따라 문서화가 구식이 되며, 팀이 업데이트하는 것을 잊습니다',
          fix: '프롬프트 자체와 동일한 파일 또는 Git 커밋에 문서화를 저장하세요',
        },
        {
          mistake: '"why" 필드 없음 — 프롬프트가 무엇을 하는지만 설명',
          problem: '미래 편집자가 제약 조건을 모르고, 안전하게 리팩터링할 수 없습니다',
          fix: '모든 템플릿에 "rationale" 필드를 추가하세요: 이 구조가 선택된 이유에 대한 1~2문장',
        },
        {
          mistake: 'Version Block 없음',
          problem: '프로덕션에서 실행 중인 프롬프트가 문서화된 버전과 일치하는지 알 방법이 없습니다',
          fix: '모든 프로덕션 프롬프트 파일에 version과 dateModified를 추가하세요',
        },
      ],
    },
    faq: {
      id: 'faq',
      title: '자주 묻는 질문',
      faqs: [
        { q: '프롬프트에 왜 문서화가 필요합니까?', a: '문서화가 없는 프롬프트는 검토, 감사, 재현이 불가능합니다. 작성자가 프롬프트를 변경하고 기록을 남기지 않으면, 팀은 회귀를 진단할 수 없고, 알려진 정상 버전으로 롤백할 수 없으며, 새 팀원을 온보딩할 수 없습니다.' },
        { q: '프롬프트에 필요한 최소한의 문서화는 무엇입니까?', a: '최소한은 One-Liner Card입니다: 프롬프트 목적(한 문장), 대상 모델, 생성 날짜, 작성자. 작성하는 데 2분이 걸리며 흔한 문서화 실패 — 6개월 후 목적을 알 수 없는 프롬프트 — 를 예방합니다.' },
        { q: '프롬프트 문서화는 어디에 저장해야 합니까?', a: '프롬프트 자체와 동일한 위치에 프롬프트 문서화를 저장하세요. Git은 코드 파일로 저장된 프롬프트에 적합합니다. PromptHub는 버전 이력과 검토용 머지 요청을 갖춘 구조화된 저장소를 제공합니다. Notion은 문서로 프롬프트를 관리하는 팀에 적합합니다. 페이지 기록은 남지만 프롬프트 버전 관리용 도구는 아닙니다.' },
        { q: 'Change Rationale은 얼마나 상세해야 합니까?', a: '세 줄: 변경된 내용(한 문장), 이유(변경이 해결하는 문제), 어떤 테스트가 효과를 확인했는지. "why"를 건너뛰는 팀은 작성자가 떠난 후 이전 패턴으로 되돌아가는 경향이 있습니다.' },
        { q: '새 프롬프트에 어떤 문서화 템플릿을 사용해야 합니까?', a: 'One-Liner Card로 시작하세요. 프롬프트가 프로덕션에 가면 Version Block으로 업그레이드하세요. 여러 테스트 케이스가 있으면 Test Suite Header를 추가하세요. 비명확한 설계 결정이 필요했다면 Decision Log를 추가하세요.' },
        { q: '프롬프트 문서화를 얼마나 자주 업데이트해야 합니까?', a: '프롬프트 텍스트가 변경될 때마다 업데이트하세요. 모든 실질적인 수정에 대해 버전 번호를 올리고 Change Rationale 항목을 추가하세요. 문서화를 소급하여 업데이트하지 마세요.' },
        { q: '프롬프트 문서화 템플릿이란 무엇입니까?', a: '프롬프트마다 채우는 고정 필드 묶음입니다. 목적, 대상 모델, 작성자, 날짜, 입력 변수, 기대 출력, 테스트 기준, 변경 이력을 담습니다. 프롬프트를 기록하는 양식이며 프롬프트 자체는 아닙니다.' },
        { q: 'PromptHub에서 이 템플릿을 사용할 수 있습니까?', a: '예. PromptHub는 버전 이력을 보관하고, 머지 요청을 열면 프롬프트, 파라미터, 모델 변경을 기록합니다. 변경 이유처럼 없는 필드는 자체 템플릿이나 머지 요청 토론에 남기세요.' },
        { q: '코드 문서를 생성하는 프롬프트에도 이 템플릿을 쓸 수 있습니까?', a: '예. docstring이나 README를 작성하는 프롬프트도 똑같이 기록합니다. 입력(파일 또는 함수), 요구하는 출력 형식, 골든 예제 몇 개, 그리고 코드에 없는 동작을 설명하는 것 같은 알려진 실패 모드를 적습니다.' },
        { q: "프롬프트 문서에 비목표와 잘못된 입력도 기록해야 합니까?", a: "재사용하거나 프로덕션에서 실행하는 프롬프트라면 기록해야 합니다. 입력이 비어 있거나 무관할 때 무엇을 반환하는지 한 줄, 하지 말아야 할 일을 한 줄로 적으십시오. 두 가지 모두 검토자가 구체적으로 확인할 수 있는 항목이 됩니다." },
      ],
    },
    related_reading: {
      id: 'related_reading',
      title: '관련 읽기',
      items: [
        { title: '프롬프트 버전 관리', url: '/ko/prompt-engineering/prompt-version-control-workflows' },
        { title: '프로덕션에서의 프롬프트 거버넌스', url: '/ko/prompt-engineering/prompt-governance-in-production' },
        { title: '팀을 위한 프롬프트 라이브러리 관리', url: '/ko/prompt-engineering/prompt-library-management-for-teams' },
        { title: '프롬프트 라이브러리 구축', url: '/ko/prompt-engineering/build-a-prompt-library' },
        { title: '팀을 위한 프롬프트 검토 워크플로우', url: '/ko/prompt-engineering/prompt-review-workflow-for-teams' },
      ],
    },
    sources: {
      id: 'sources',
      title: '출처',
      items: [
        { title: 'Git Documentation: Version Control', url: 'https://git-scm.com/doc' },
        { title: 'Braintrust: Prompt Management Docs', url: 'https://docs.braintrust.dev/' },
        { title: 'Notion Help: Version history', url: 'https://www.notion.com/help/duplicate-delete-and-restore-content' },
        { title: 'PromptHub: Pricing', url: 'https://www.prompthub.us/pricing' },
        { title: 'PromptHub: Prompt Versioning', url: 'https://www.prompthub.us/features/prompt-versioning' },
        { title: 'Anthropic: Claude Sonnet 5.5 migration guide', url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide' },
        { title: 'OpenAI: Models', url: 'https://developers.openai.com/api/docs/models' },
      ],
    },
  },
},
};