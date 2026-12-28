// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: teaching-with-ai
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('teaching-with-ai');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'annual',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-en.webp',
      title: 'Teaching With AI in 2026: Harvard Study Shows 2× Learning Gains — Tools, Prompts & EU AI Act Guide',
      intro: '**To teach effectively with AI in 2026: use a structured five-component prompt (role, objective, student context, constraints, output format), choose a tool matched to the task (Khanmigo for tutoring, MagicSchool for lesson planning, Claude or ChatGPT for content drafts), keep temperature low for factual content where your tool lets you set it, and — for EU schools — support staff AI literacy under Article 4 of the EU AI Act.** A Harvard randomized controlled trial run with 194 physics students found median learning gains with an AI tutor more than double those of an active learning class, with a median 49 minutes on task against a 60-minute class. In the 2024–25 school year, 85% of surveyed US teachers and 86% of students used AI (Center for Democracy & Technology). The challenge is structure: vague prompts produce generic drafts, teachers who use AI weekly estimate saving 5.9 hours a week (Gallup–Walton survey), and EU schools have duties under the AI Act.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '8 min read',
      seoTitle: 'Teaching With AI in 2026: 2× Learning Gains Guide',
      metaDescription: 'Harvard study: an AI tutor more than doubled median learning gains. Khanmigo, MagicSchool, Claude, teacher prompts, AI detection limits and the EU AI Act.',
      educationalLevel: 'Beginner',
      audience: 'Teachers, school administrators, and education professionals using AI tools',
      aboutTopics: ['AI in education', 'Khanmigo', 'EU AI Act'],
      howToName: 'How to Teach With AI',
      specific_year: 2026,
      next_refresh_due: '2027-05-04',
      ogDescription: '85% of surveyed US teachers used AI in 2024–25. A Harvard trial found AI tutoring more than doubled median learning gains. Here is the 5-part teacher prompt framework plus EU AI Act duties for schools.',
      twitterDescription: 'AI tutoring: 2× learning gains, 18% less study time (Harvard RCT, n=194). Best tools + prompt framework for teachers.',
      toc: [
        { label: 'What AI Teaching Tools Actually Do', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: 'Which AI Tools Should Teachers Use in 2026?', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: 'How to Write Prompts for Teaching Tasks', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: 'The Five-Component Teacher Prompt', anchor: '#the-five-component-teacher-prompt' },
        { label: 'How Do You Prompt AI for Assessment Feedback?', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: 'Copy-Ready AI Prompts for Everyday Teaching Tasks', anchor: '#ready-ai-prompts-for-teachers' },
        { label: 'Does AI Tutoring Improve Learning Outcomes?', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: 'How Detectable Is AI Cheating in Schools?', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: 'How Does the EU AI Act Affect Schools?', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: 'Common Mistakes When Using AI in Education', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: 'Step-by-Step: Integrating AI Into Your Teaching', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: 'Related Reading', anchor: '#related-reading' },
        { label: 'Frequently Asked Questions', anchor: '#frequently-asked-questions' },
        { label: 'Sources & Further Reading', anchor: '#sources-further-reading' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/prompt-engineering/teaching-with-ai',
        inLanguage: 'en',
        headline: 'Teaching With AI in 2026: Harvard Study Shows 2× Learning Gains — Tools, Prompts & EU AI Act Guide',
        description: 'Harvard RCT: an AI tutor more than doubled median learning gains in one physics course. Tools for teachers, a 5-part prompt framework and EU AI Act school duties.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Beginner',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        about: [
          { '@type': 'Thing', name: 'AI in education' },
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'Legislation', name: 'EU AI Act' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways'],
        },
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'Teacher',
          audienceType: 'Teachers, school administrators, education professionals',
        },
        educationalLevel: 'K-12, Higher Education',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.promptquorum.com/logo.svg',
          },
        },
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['AI tutoring', 'AI in education', 'Khanmigo', 'lesson planning', 'ChatGPT for teachers', 'Claude education', 'prompt engineering teaching'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'SoftwareApplication', name: 'MagicSchool' },
          { '@type': 'SoftwareApplication', name: 'ChatGPT' },
          { '@type': 'SoftwareApplication', name: 'Claude' },
          { '@type': 'SoftwareApplication', name: 'Gemini' },
          { '@type': 'SoftwareApplication', name: 'Gemini Notebook' },
          { '@type': 'Organization', name: 'Harvard University' },
          { '@type': 'Organization', name: 'Khan Academy' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en',
        mainEntity: [{ '@type': 'Question', name: 'Do AI tutors actually improve learning outcomes?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, in the studies so far, with limits. A Harvard randomized trial with 194 physics students found median learning gains with an AI tutor more than double those of an active learning class, with a median 49 minutes on task against a 60-minute class. A 2025 systematic review of 21 studies reports gains of 15% to 35% with AI-supported learning.' } }, { '@type': 'Question', name: 'What is the best AI tool for teachers in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the task. Khanmigo is built for student tutoring by Socratic questioning and is free for teachers. MagicSchool covers teacher workflows such as lesson plans, IEP drafts and parent messages. ChatGPT and Claude are flexible for content drafts, and Gemini Notebook answers from documents you upload.' } }, { '@type': 'Question', name: 'How much time can AI save teachers per week?', acceptedAnswer: { '@type': 'Answer', text: 'In a Gallup–Walton survey, teachers who use AI at least weekly estimated they save 5.9 hours a week. This is self-reported. In the same survey 64% of teachers who use AI said their modified materials are better.' } }, { '@type': 'Question', name: 'Is AI in education legal under EU regulations?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, under conditions. AI that evaluates learning outcomes, decides admission or monitors tests is high-risk under Annex III, with duties applying from 2 December 2027. Staff AI literacy measures (Article 4) apply since February 2025, and emotion recognition in schools is banned except for medical or safety reasons. GDPR applies to student data.' } }, { '@type': 'Question', name: 'Does AI detection software reliably catch academic cheating?', acceptedAnswer: { '@type': 'Answer', text: 'No, not reliably enough to decide a case alone. In a 2023 study, seven detectors wrongly flagged on average 61% of essays by non-native English writers. Use a score only as one signal, next to drafts, sources and a talk with the student.' } }, { '@type': 'Question', name: 'What temperature setting should teachers use for AI lesson planning?', acceptedAnswer: { '@type': 'Answer', text: 'Where your tool or API offers the setting, use a low value for factual content such as rubrics and curriculum alignment, and a higher one for brainstorming. Many chat apps and some newer models do not let you set it. Low temperature reduces variation but does not guarantee facts.' } }, { '@type': 'Question', name: 'Can AI tools help with differentiated instruction?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. An AI model can rewrite the same content at several reading levels in seconds. Prompt: "Rewrite this passage at a Grade [N] reading level. Preserve all factual content. Replace complex vocabulary with simpler equivalents. Keep the same paragraph structure." Check that no fact was lost.' } }, { '@type': 'Question', name: 'How should schools handle AI literacy for staff under the EU AI Act?', acceptedAnswer: { '@type': 'Answer', text: 'Article 4 of the EU AI Act asks deployers, including schools, to take measures that support AI literacy of staff who work with AI, matched to their knowledge and the context. Practical topics: how the tool fails, when a human must decide, and how to document AI-assisted decisions. Keep a record of the training.' } }, { '@type': 'Question', name: 'What is Khanmigo and how is it different from ChatGPT for students?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo is Khan Academy\'s AI tutor and teaching assistant. It guides students with questions instead of handing over the answer. ChatGPT answers directly by default, which is quick but can reduce the effort that supports learning. For teacher content drafts, a general assistant is more flexible.' } }, { '@type': 'Question', name: 'How do I create an AI use policy for my school?', acceptedAnswer: { '@type': 'Answer', text: 'Define four things: (1) tasks where AI is permitted (brainstorming, practice problems, draft feedback), (2) tasks that need disclosure, (3) prohibited uses (exam answers, plagiarism), (4) how to attribute AI-generated content. Add rules for student data, review the policy every six months, and in the EU cover Article 4 literacy and Annex III duties.' } }, { '@type': 'Question', name: 'Can teachers put student data into AI tools?', acceptedAnswer: { '@type': 'Answer', text: 'Only into tools your school has approved under its data protection rules. In the EU this usually needs a data processing agreement with the provider (GDPR Article 28); in the US, check FERPA and district policy. Leave out names, grades and special-needs records, and use placeholders.' } }, { '@type': 'Question', name: 'Which AI tools are free for teachers?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo is free for teachers (families pay $4 a month or $44 a year). MagicSchool has a free plan, and Plus costs $8.33 a month billed annually. OpenAI offers ChatGPT for Teachers free through June 2028 to US K–12 educators who pass verification.' } }, { '@type': 'Question', name: 'Can small schools without much IT staff use AI?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Browser tools need no own servers. Start with one task, train staff, write down the rules, check the provider\'s data protection terms and keep student names out. A local model keeps prompts on a school computer but needs some IT skill.' } }],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'en',
        name: 'How to Integrate AI Into Your Teaching',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Define learning objectives and assessments before introducing AI',
            text: 'Specify what students must know and how you will assess it. Then design where AI strengthens instruction.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Use AI for personalized practice and immediate feedback, not for grading',
            text: 'AI excels at generating practice problems and providing instant feedback. Avoid using AI for subjective grading without human review.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Teach students how to verify AI outputs and detect hallucinations',
            text: 'Show students multi-model cross-checking and fact-checking against primary sources to build critical thinking and AI literacy.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Create a structured prompt template students use for all AI interactions',
            text: 'Use Role → Objective → Scope → Output Format → Verification Method. Practice this template together until students recognize when vague prompts produce vague answers.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Set clear policies on AI use for specific tasks',
            text: 'Be explicit about which tasks allow AI (brainstorming, practice problems) and which do not (exam answers, code without attribution).',
          },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'en',
        'name': 'AI Tools for Teachers 2026',
        'description': 'Comparing AI teaching tools for classroom use',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Khanmigo', 'description': 'Student tutoring via Socratic questioning. Teachers free; families $44/year.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'MagicSchool', 'description': 'Lesson planning and classroom management. K-12 teachers. Free plan.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'ChatGPT', 'description': 'Flexible content creation and drafting. Any level, any subject. Free tier.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Claude', 'description': 'Analysis, reasoning and writing support. Post-secondary and complex tasks. Free tier.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Gemini Notebook', 'description': 'Source-grounded Q&A on uploaded materials. Formerly NotebookLM. Free tier.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'Gemini', 'description': 'Large document analysis. District administrators. Free tier.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'AI tutors produced learning gains more than twice those of active learning classrooms in Harvard\'s 2024 RCT (194 students; effect size 0.73–1.3 SD) in 18% less study time',
            '85% of surveyed US teachers and 86% of students used AI in the 2024–25 school year (Center for Democracy & Technology survey)',
            'Teachers who use AI at least weekly estimate they save 5.9 hours per week (Gallup–Walton survey); a structured prompt cuts rework on drafts',
            'AI detectors can wrongly flag human writing: one 2023 study of seven detectors found a 61% average false positive rate on essays by non-native English writers',
            'The EU AI Act asks schools to support staff AI literacy (Article 4, since February 2025); high-risk rules for AI that assesses learners apply from 2 December 2027',
            'A 2025 systematic review of 21 studies reports performance gains of 15% to 35% with AI-supported learning; results vary by context and subject',
            'Current GPT-6, Claude 5.5 and Gemini 4 models offer context windows of about 1 million tokens, so length limits rarely decide the choice for classroom work',
          ],
        },
        quickFacts: {
          title: '⚡ Quick Facts',
          items: [
            '**Harvard RCT result:** AI tutoring produced 0.73–1.3 SD learning gains vs active learning classrooms, in 18% less time (n=194, p < 10⁻⁸)',
            '**Teacher adoption:** 85% of surveyed US teachers used AI in the 2024–25 school year',
            '**Time saved:** weekly AI users estimate 5.9 hours per week (Gallup–Walton, self-reported)',
            '**AI detection problem:** detectors can flag human writing as AI, especially by non-native writers',
            '**EU AI Act:** staff AI literacy duty (Article 4); assessment AI is high-risk (Annex III, rules apply from 2 December 2027); emotion recognition in schools is banned, with medical and safety exceptions',
            '**Tools:** Khanmigo (tutoring), MagicSchool (lesson plans), ChatGPT/Claude (flexible content), Gemini Notebook (source-grounded research)',
          ],
        },
        definition: {
          title: 'What AI Teaching Tools Actually Do',
          content: [
            '**AI teaching tools perform four distinct functions: personalized tutoring, lesson plan generation, automated assessment feedback, and administrative task reduction — each requiring a different tool and a different prompt structure.**',
            'Intelligent Tutoring Systems (ITS) — the technical category for tools like Khanmigo — adapt difficulty, provide immediate feedback, and guide students through Socratic questioning rather than supplying direct answers. General-purpose LLMs (Large Language Models) such as ChatGPT (OpenAI) and Claude (Anthropic) handle lesson plan drafts, rubric creation and differentiated materials. Administrative AI tools handle attendance summaries, parent communication drafts and progress reports.',
            'In one sentence: prompt engineering for education is not one tool — it is a stack, where each layer serves a specific role in the teaching workflow.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'AI teaching tools include tutoring systems (Khanmigo), lesson planners (ChatGPT, Claude), and administrative assistants — each optimized for different classroom tasks.' },
          ],
        },
        toolComparison: {
          title: 'Which AI Tools Should Teachers Use in 2026?',
          content: [
            '**Khanmigo (Khan Academy), MagicSchool, and ChatGPT (OpenAI) each serve distinct classroom functions — choosing the wrong tool for the task wastes both time and opportunity.**',
            'Khanmigo is Khan Academy\'s AI teaching assistant. It uses Socratic questioning to guide students toward answers rather than providing them directly, and it works with Khan Academy courses. Teachers get it free; learners and families pay $4 a month or $44 a year (US prices, 13 December 2026).',
            'MagicSchool offers a broad educator toolset — lesson planning, classroom templates, IEP draft help and parent communication; its Plus plan costs $8.33 a month billed annually. ChatGPT is a flexible general assistant, and OpenAI offers ChatGPT for Teachers free through June 2028 to US K–12 educators who pass verification. Both need clear prompts and a teacher check.',
          ],
          callouts: [
            { type: '💡', label: 'Pro Tip', text: 'No single tool does everything. A common setup is one tool for student tutoring (Khanmigo), one for planning (MagicSchool) and a general assistant for drafts.' },
          ],
          columns: ['Tool', 'Best For', 'Context', 'Free Tier'],
          rows: [
            {
              Tool: '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)',
              'Best For': 'Student tutoring; Socratic learning',
              Context: 'K-12, Khan Academy ecosystem',
              'Free Tier': 'Teachers free; families $44/year',
            },
            {
              Tool: '[MagicSchool](https://www.magicschool.ai)',
              'Best For': 'Lesson planning; classroom management',
              Context: 'K-12 teachers',
              'Free Tier': 'Yes; Plus $8.33/month (annual)',
            },
            {
              Tool: '[ChatGPT (OpenAI)](https://chatgpt.com)',
              'Best For': 'Flexible content creation; drafting',
              Context: 'Any level, any subject',
              'Free Tier': 'Yes; US K–12 teacher plan free',
            },
            {
              Tool: '[Claude (Anthropic)](https://claude.ai)',
              'Best For': 'Deep analysis, careful reasoning, writing quality',
              Context: 'Post-secondary; complex tasks',
              'Free Tier': 'Yes (limited)',
            },
            {
              Tool: '[Gemini Notebook, ex NotebookLM (Google)](https://notebooklm.google.com)',
              'Best For': 'Source-grounded Q&A on uploaded course materials',
              Context: 'University; research contexts',
              'Free Tier': 'Yes; more in paid plans',
            },
            {
              Tool: '[Gemini (Google)](https://gemini.google.com)',
              'Best For': 'Large document analysis; policy review',
              Context: 'District administrators',
              'Free Tier': 'Yes (limited)',
            },
          ],
        },
        toolUseCaseMapping: {
          title: 'AI in Education: Use Case to Tool Mapping',
          content: [
            '**Not all tools fit all tasks. Choose the right tool for each specific use case — different models excel at different constraints (context window, temperature, cost, speed).**',
          ],
          columns: ['Use Case', 'Recommended Tool', 'Temperature (API)', 'Check before use'],
          rows: [
            { 'Use Case': 'Lesson plan creation', 'Recommended Tool': 'MagicSchool / ChatGPT', 'Temperature (API)': '0.1–0.2', 'Check before use': 'Facts, timing, standards' },
            { 'Use Case': 'Differentiated reading levels', 'Recommended Tool': 'Claude', 'Temperature (API)': '0.1–0.2', 'Check before use': 'Facts kept, level fits' },
            { 'Use Case': 'Student tutoring (Socratic)', 'Recommended Tool': 'Khanmigo', 'Temperature (API)': 'n/a (preset)', 'Check before use': 'Student data settings' },
            { 'Use Case': 'Rubric-aligned feedback', 'Recommended Tool': 'Claude', 'Temperature (API)': '0.2', 'Check before use': 'Scores and quoted lines' },
            { 'Use Case': 'Parent communication drafts', 'Recommended Tool': 'ChatGPT', 'Temperature (API)': '0.3–0.5', 'Check before use': 'Names, tone, dates' },
            { 'Use Case': 'Curriculum / policy review', 'Recommended Tool': 'Gemini', 'Temperature (API)': '0.1', 'Check before use': 'Quotes against the source' },
          ],
        },
        localLLMs: {
          title: 'Private School AI: Local LLMs for Data Privacy',
          content: [
            'For schools with strict data privacy requirements — particularly EU schools under GDPR — local LLMs via [Ollama](/local-llms/how-to-install-ollama) are an option: prompts are processed on the school\'s own computer instead of being sent to a cloud provider. A laptop with 16 GB RAM can run an 8B-class model such as Qwen3 8B for lesson drafts and formative feedback. PromptQuorum has not tested this for classroom use, and quality is usually below large cloud models. See [What Are Local LLMs?](/local-llms/what-are-local-llms) for setup guidance.',
          ],
        },
        promptStructure: {
          title: 'How to Write Prompts for Teaching Tasks',
          content: [
            '**A structured teacher prompt — grade level, subject, learning objective, prior knowledge, time limit and output format — gives a draft much closer to usable; an unstructured prompt gives a generic draft that needs heavy revision. Review every output before class.**',
            '[Prompt engineering](/prompt-engineering/what-is-prompt-engineering) is the practice of crafting precise, structured instructions that guide AI output. For teachers, the difference between a usable and unusable AI output is almost always in the specificity of the prompt, not the capability of the model.',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Think of AI prompts like recipes: vague prompts ("make something tasty") produce inconsistent results; detailed prompts ("bake a chocolate cake at 350°F for 35 minutes with dark chocolate") produce reliable outcomes.' },
          ],
        },
        promptFramework: {
          title: 'Bad vs. Good: Lesson Planning Prompts',
          content: [
            '**Specific, context-rich prompts reduce rework on lesson planning. The bad version gives a generic outline; the good version gives a structured draft you can check and adjust.**',
            'Bad prompt — generic output:',
          ],
          blockquote: 'Make a lesson on adding fractions for 5th graders.',
          items: [
            'This produces a vague outline with no time allocation, no alignment to standards, no differentiation, and no exit ticket. Most of the output gets discarded.',
          ],
        },
        goodExample: {
          title: 'The Five-Component Teacher Prompt',
          content: [
            'Good prompt — five-component structure:',
          ],
          blockquote: 'You are an experienced 5th-grade math teacher. Create a 45-minute lesson on adding fractions with unlike denominators. Students understand equivalent fractions but have not combined them yet. Include: a 10-minute warm-up using visual models, 15 minutes of direct instruction with three worked examples, 15 minutes of partner practice, and a 5-minute exit ticket. Align to Common Core 5.NF.A.1. Output only the lesson plan with section headers, time allocations, and a materials list.',
          items: [
            'The structured version produces a document with rubric-aligned sections, time-boxed activities, and a materials list. Ready to use or refine — not rewrite.',
          ],
          callouts: [
            { type: '📌', label: 'Key Point', text: 'The five components are: (1) Role, (2) Objective, (3) Student context, (4) Constraints, (5) Output format. Using all five consistently means less rework.' },
          ],
        },
        assessmentPrompt: {
          title: 'How Do You Prompt AI for Assessment Feedback?',
          content: [
            '**For formative assessment, include your rubric criteria directly in the prompt so the AI understands your grading standards and applies them consistently across all student submissions.**',
            'Large [context windows](/prompt-engineering/context-windows-explained-why-ai-forgets) (about 1 million tokens in current Claude and GPT-6 models) can hold a full class set of essays. Smaller batches are easier to check. Remove student names before you upload work, and use only tools your school has approved.',
          ],
          blockquote: 'You are an experienced 7th-grade English teacher. Analyze this student argumentative essay using this rubric: clear thesis (4 pts), three supporting arguments with evidence (12 pts), acknowledgment of counterargument (4 pts), formal transitions (3 pts), conclusion that reinforces thesis (3 pts). For each criterion: state the score, quote the relevant sentence, and write one specific improvement suggestion. Total score out of 26.',
          callouts: [
            { type: '⚠️', label: 'Warning', text: 'AI can\'t assess voice, originality, or subjective writing quality reliably — always use AI feedback for mechanics and structure, not for holistic rubric scores on subjective criteria. Keep the final summative grade human.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'Copy-Ready AI Prompts for Everyday Teaching Tasks', content: ['**Give the role, class, goal and output format, then refine with follow-up prompts. Do not paste names, grades or special-needs records of identifiable students into a tool your school has not approved.**'], items: ['**Unit plan:** "Plan a 4-lesson unit on [topic] for [grade]. For each lesson give the goal, one activity, one check for understanding and the materials."', '**Quiz:** "Write 10 multiple-choice questions on [topic] for [grade]: 4 easy, 4 medium, 2 hard. Mark the correct answer and explain each wrong option."', '**Reading levels:** "Rewrite this text at a Grade [N] level. Keep all facts and key terms."', '**Parent message:** "Draft a friendly 100-word note to parents about [event]. Use no student names."', '**Follow up:** split big tasks into steps, then ask "Make it shorter", "Add an example" or "Which claims should I verify?"', '**Save context:** keep class level, curriculum and style in a project or custom instructions, without personal student data.'] },
        learningOutcomes: {
          title: 'Does AI Tutoring Improve Learning Outcomes?',
          content: [
            '**A 2025 systematic review of 21 studies reports performance gains of 15% to 35% with AI-supported learning, with results that depend on context, implementation and subject.**',
            'The strongest evidence comes from a 2024 randomized controlled trial led by Gregory Kestin and Kelly Miller at Harvard University, involving 194 undergraduate physics students. The study used a crossover design where each student experienced both AI tutoring (via "PS2 Pal," powered by GPT-4) and traditional active learning across two topics. Key findings:',
          ],
          callouts: [
            { type: '🔍', label: 'Did You Know?', text: 'Students in the Harvard trial reported higher engagement and motivation with the AI tutor. It was one course at one university, so do not assume the same result for every subject or age.' },
          ],
          items: [
            'AI-tutored students scored significantly higher on post-tests — effect size between 0.73 and 1.3 standard deviations',
            'Median study time: **49 minutes** (AI group) vs. **60 minutes** (classroom group)',
            'Students reported higher engagement and motivation in AI sessions',
            'Statistical significance: p < 10−8',
            'The review by Kwak (2025) covers adaptive platforms and tutoring systems. A separate Stanford-led study (2025) found that usage logs from the first few hours with a tutoring tool predicted later test scores about as well as a pre-test.',
          ],
        },
        integrityProblem: {
          title: 'How Detectable Is AI Cheating in Schools?',
          content: [
            '**AI detection tools can flag human writing as AI-generated, so a detector score alone is not proof of misconduct. In a 2023 study, seven detectors wrongly flagged on average 61% of 91 essays by non-native English writers, while being near-accurate on essays by US eighth-graders.**',
            'Academic integrity is a central challenge in AI-assisted education. Student use is widespread (86% in the CDT survey for 2024–25), and school policies differ on which uses are permitted.',
            'The detection problem has three critical layers:',
          ],
          items: [
            '**False positives** — research has found non-native English writers flagged far more often than native writers',
            '**Hybrid text** — AI drafts that students edit heavily are harder to detect',
            '**Policy gap** — some universities are moving from outright bans to disclosure rules that ask students to cite AI assistance',
          ],
          callouts: [
            { type: '⚠️', label: 'Warning', text: 'Non-native English writers have been flagged at much higher rates in research. Never accuse a student on detector output alone; talk to the student and look at drafts and sources.' },
          ],
        },
        integrityCloser: {
          content: [
            'Detector results are not final proof. Many institutions combine human review with rules that ask students to disclose AI use.',
          ],
        },
        regulatoryContext: {
          title: 'How Does the EU AI Act Affect Schools?',
          content: [
            '**The EU AI Act treats AI used to decide admission, evaluate learning outcomes, assign an education level or monitor cheating in tests as "high-risk". Those obligations apply from 2 December 2027, after a 2026 amendment.**',
            'Annex III of the EU AI Act lists these education uses. A school that runs such a system is a "deployer". From 2 December 2027 this includes:',
          ],
          items: [
            'Human oversight of high-risk AI by trained staff',
            'Keeping the system logs, generally for at least six months',
            'Telling students when a high-risk system makes or helps make decisions about them',
            'Giving an explanation of an AI-assisted decision when a student asks for it',
          ],
          callouts: [
            { type: '📌', label: 'Key Point', text: 'Since 2 February 2025, schools that use AI must take measures to support AI literacy among staff (Article 4, amended in 2026; no specific level is guaranteed). Article 4 has no fine of its own in Article 99; other deployer breaches can cost up to €15 million or 3% of turnover. This is not legal advice.' },
          ],
        },
        regulatoryRegionalContext: {
          title: 'Global Educational AI Regulations',
          content: [
            'The EU AI Act bans emotion-recognition systems in education and workplaces, except for medical or safety reasons. China has required labels on AI-generated content since 1 September 2025 under its labelling measures. Japan\'s Ministry of Education (MEXT) updated its school guidance on generative AI in December 2024: it neither bans nor requires its use and stresses safety, data protection and copyright.',
          ],
        },
        commonMistakes: {
          title: 'Common Mistakes When Using AI in Education',
          content: [
            '**These six pitfalls cost teachers time and can create legal or ethical problems — each can be avoided with a clear process.**',
          ],
          items: [
            '**Using AI as a grading replacement rather than a feedback tool:** AI generates plausible rubric scores but cannot reliably assess originality, voice, or argumentation quality in extended writing. Use AI for formative feedback on low-stakes work; keep summative judgment human.',
            '**Unstructured prompts for lesson planning:** "Make a lesson on photosynthesis" produces a generic draft that needs a lot of editing. Always specify grade level, prior knowledge, time constraints, and output format.',
            '**Over-relying on AI detectors for academic integrity:** detectors can flag human writing, especially by non-native English writers. Treat a score as a reason to talk, not as proof.',
            '**Ignoring EU AI Act duties in EU schools:** staff AI literacy (Article 4) applies now; AI that assesses learners or steers admission becomes subject to high-risk duties from 2 December 2027.',
            '**Using high randomness for factual content:** where your tool or API lets you set temperature, use a low value for facts and rubrics. It reduces variation but does not remove errors, so check the facts.',
            '**Not teaching students how to prompt AI effectively:** Students who type "write my essay on photosynthesis" learn nothing. Students who type "explain photosynthesis at a Grade 8 level, then quiz me on the three key concepts" learn actively. Create a classroom prompt template students must use for all AI interactions. Require them to specify their learning objective, what they already know, and what format they want the answer in. This turns AI from a shortcut into a learning tool.',
          ],
          callouts: [
            { type: '🛠️', label: 'Best Practice', text: 'Write down which tool you used, for what task and with which settings. It helps you improve your prompts and supports the record-keeping duties of the EU AI Act.' },
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — the foundational principles behind effective AI instructions',
            '[Write Better Code With AI](/prompt-engineering/write-better-code-with-ai) — how structured prompts produce reliable AI output, applicable to lesson plan and assessment generation',
            '[AI Limitations — What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — why AI hallucination affects educational tools and how to design around it',
            '[AI-Powered Research](/prompt-engineering/ai-powered-research) — verification workflows for AI-generated content applicable to student and teacher research tasks',
            '[Persona Prompting](/prompt-engineering/persona-prompting) — how role definitions like "experienced 5th-grade teacher" change AI output quality and consistency',
            '[Chain-of-Thought Prompting](/prompt-engineering/chain-of-thought-prompting) — the reasoning technique behind Socratic AI tutors like Khanmigo',
            '[Constrained Prompting](/prompt-engineering/constrained-prompting) — essential for controlling AI output format in educational materials',
            '[Extract and Summarise](/prompt-engineering/extract-and-summarise) — techniques for AI-assisted reading comprehension and document analysis in classrooms',
            '[5 Building Blocks Every Prompt Needs](/prompt-engineering/5-building-blocks-every-prompt-needs) — the universal prompt structure that the teacher prompt framework builds on',
          ],
        },
        howToStart: {
          title: 'Step-by-Step: Integrating AI Into Your Teaching',
          content: [
            '**These five steps help you bring AI into your teaching with less risk to learning and academic integrity.**',
          ],
          numberedItems: [
            'Define learning objectives and assessments before introducing AI.',
            'Use AI for personalized practice and immediate feedback, not for grading judgment calls.',
            'Teach students how to verify AI outputs and detect hallucinations.',
            'Create a structured prompt template students use for all AI interactions.',
            'Set clear policies on AI use for specific tasks.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          items: [],
          faqs: [
            {
              q: 'Do AI tutors actually improve learning outcomes?',
              a: 'Yes, in the studies so far, with limits. A Harvard randomized trial with 194 physics students found median learning gains with an AI tutor more than double those of an active learning class, with a median 49 minutes on task against a 60-minute class. A 2025 systematic review of 21 studies reports gains of 15% to 35% with AI-supported learning.',
            },
            {
              q: 'What is the best AI tool for teachers in 2026?',
              a: 'It depends on the task. Khanmigo is built for student tutoring by Socratic questioning and is free for teachers. MagicSchool covers teacher workflows such as lesson plans, IEP drafts and parent messages. ChatGPT and Claude are flexible for content drafts, and Gemini Notebook answers from documents you upload.',
            },
            {
              q: 'How much time can AI save teachers per week?',
              a: 'In a Gallup–Walton survey, teachers who use AI at least weekly estimated they save 5.9 hours a week. This is self-reported. In the same survey 64% of teachers who use AI said their modified materials are better.',
            },
            {
              q: 'Is AI in education legal under EU regulations?',
              a: 'Yes, under conditions. AI that evaluates learning outcomes, decides admission or monitors tests is high-risk under Annex III, with duties applying from 2 December 2027. Staff AI literacy measures (Article 4) apply since February 2025, and emotion recognition in schools is banned except for medical or safety reasons. GDPR applies to student data.',
            },
            {
              q: 'Does AI detection software reliably catch academic cheating?',
              a: 'No, not reliably enough to decide a case alone. In a 2023 study, seven detectors wrongly flagged on average 61% of essays by non-native English writers. Use a score only as one signal, next to drafts, sources and a talk with the student.',
            },
            {
              q: 'What temperature setting should teachers use for AI lesson planning?',
              a: 'Where your tool or API offers the setting, use a low value for factual content such as rubrics and curriculum alignment, and a higher one for brainstorming. Many chat apps and some newer models do not let you set it. Low temperature reduces variation but does not guarantee facts.',
            },
            {
              q: 'Can AI tools help with differentiated instruction?',
              a: 'Yes. An AI model can rewrite the same content at several reading levels in seconds. Prompt: "Rewrite this passage at a Grade [N] reading level. Preserve all factual content. Replace complex vocabulary with simpler equivalents. Keep the same paragraph structure." Check that no fact was lost.',
            },
            {
              q: 'How should schools handle AI literacy for staff under the EU AI Act?',
              a: 'Article 4 of the EU AI Act asks deployers, including schools, to take measures that support AI literacy of staff who work with AI, matched to their knowledge and the context. Practical topics: how the tool fails, when a human must decide, and how to document AI-assisted decisions. Keep a record of the training.',
            },
            {
              q: 'What is Khanmigo and how is it different from ChatGPT for students?',
              a: 'Khanmigo is Khan Academy\'s AI tutor and teaching assistant. It guides students with questions instead of handing over the answer. ChatGPT answers directly by default, which is quick but can reduce the effort that supports learning. For teacher content drafts, a general assistant is more flexible.',
            },
            {
              q: 'How do I create an AI use policy for my school?',
              a: 'Define four things: (1) tasks where AI is permitted (brainstorming, practice problems, draft feedback), (2) tasks that need disclosure, (3) prohibited uses (exam answers, plagiarism), (4) how to attribute AI-generated content. Add rules for student data, review the policy every six months, and in the EU cover Article 4 literacy and Annex III duties.',
            },
            { q: 'Can teachers put student data into AI tools?', a: 'Only into tools your school has approved under its data protection rules. In the EU this usually needs a data processing agreement with the provider (GDPR Article 28); in the US, check FERPA and district policy. Leave out names, grades and special-needs records, and use placeholders.' },
            { q: 'Which AI tools are free for teachers?', a: 'Khanmigo is free for teachers (families pay $4 a month or $44 a year). MagicSchool has a free plan, and Plus costs $8.33 a month billed annually. OpenAI offers ChatGPT for Teachers free through June 2028 to US K–12 educators who pass verification.' },
            { q: 'Can small schools without much IT staff use AI?', a: 'Yes. Browser tools need no own servers. Start with one task, train staff, write down the rules, check the provider\'s data protection terms and keep student names out. A local model keeps prompts on a school computer but needs some IT skill.' },
          ],
        },
        sources: {
          title: 'Sources & Further Reading',
          content: [
            '**The figures in this article come from the sources below: research papers, surveys, official texts and vendor pricing pages.**',
          ],
          items: [
            '[Kestin & Miller, 2024. "AI tutoring outperforms in-class active learning: an RCT"](https://www.nature.com/articles/s41598-025-97652-6) — randomized controlled trial with 194 students; effect size 0.73–1.3 SD',
            '[Kwak, 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — systematic review of 21 studies; 15–35% performance gains',
            '[EU AI Act, 2024. Annex III — High-Risk AI Systems in Education](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — classifies educational assessment AI as high-risk with mandatory oversight requirements',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — AI use by US teachers and students in 2024–25',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — self-reported time saved by teachers who use AI weekly',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — false positives of seven AI detectors',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — AI literacy duty, amended text',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — application dates, including 2 December 2027 for Annex III',
            '[Khanmigo pricing](https://www.khanmigo.ai/pricing), [MagicSchool pricing](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — plans and prices',
          ],
        },
      },
    },
    de: {
      freshness_tier: 'annual',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-de.webp',
      title: 'Mit KI unterrichten 2026: Harvard-Studie zeigt 2× Lernzuwachs — Tools, Prompts & EU AI Act Leitfaden',
      intro: '**So unterrichten Sie 2026 wirksam mit KI: Nutzen Sie einen strukturierten fünfteiligen Prompt (Rolle, Ziel, Schülerkontext, Einschränkungen, Ausgabeformat), wählen Sie das Tool passend zur Aufgabe (Khanmigo für Nachhilfe, MagicSchool für Unterrichtsplanung, Claude oder ChatGPT für Materialentwürfe), halten Sie die Temperatur bei Faktenthemen niedrig, sofern Ihr Tool das zulässt, und fördern Sie an EU-Schulen die KI-Kompetenz des Personals nach Artikel 4 der KI-Verordnung.** In einer randomisierten Studie der Harvard University mit 194 Physikstudierenden lag der mittlere Lernzuwachs mit KI-Tutor mehr als doppelt so hoch wie im aktiven Unterricht, bei im Median 49 Minuten Lernzeit gegenüber 60 Minuten Unterricht. Im Schuljahr 2024–25 nutzten 85 % der befragten US-Lehrkräfte und 86 % der Schülerinnen und Schüler KI (Center for Democracy & Technology). Entscheidend ist die Struktur: Vage Prompts liefern beliebige Entwürfe, Lehrkräfte mit wöchentlicher KI-Nutzung schätzen ihre Ersparnis auf 5,9 Stunden pro Woche (Gallup-Walton-Umfrage), und EU-Schulen haben Pflichten aus der KI-Verordnung.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 Min. Lesezeit',
      seoTitle: 'Mit KI unterrichten 2026: Lernzuwachs verdoppeln',
      metaDescription: 'Harvard-Studie: KI-Tutor brachte mehr als doppelten Lernzuwachs. Tools: Khanmigo, MagicSchool, Claude. Lehrer-Prompts, KI-Detektoren und EU AI Act.',
      educationalLevel: 'Anfänger',
      audience: 'Lehrkräfte, Schuladministratoren und Fachleute im Bildungswesen, die KI-Tools nutzen',
      aboutTopics: ['KI im Bildungswesen', 'Khanmigo', 'EU AI Act'],
      howToName: 'So unterrichten Sie mit KI',
      specific_year: 2026,
      next_refresh_due: '2027-05-04',
      primaryTerm: 'Mit KI unterrichten',
      ogDescription: '85 % der befragten US-Lehrkräfte nutzten 2024–25 KI. Eine Harvard-Studie fand mehr als doppelten Lernzuwachs mit KI-Tutor. Dazu: das fünfteilige Prompt-Schema und die Pflichten aus dem EU AI Act.',
      twitterDescription: 'KI-Tutoring: 2× Lernzuwachs, 18 % weniger Lernzeit (Harvard RCT, n=194). Beste Tools und Prompt-Framework für Lehrkräfte.',
      toc: [
        { label: 'Was KI-Lehrkräfte-Tools wirklich tun', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: 'Welche KI-Tools sollten Lehrkräfte 2026 nutzen?', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: 'Wie schreibe ich Prompts für Unterrichtsaufgaben', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: 'Der fünfteilige Lehrkräfte-Prompt', anchor: '#the-five-component-teacher-prompt' },
        { label: 'Wie schreibe ich KI-Prompts für Bewertungsfeedback?', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: 'KI-Prompts für den Unterricht zum Kopieren', anchor: '#ready-ai-prompts-for-teachers' },
        { label: 'Verbessert KI-Nachhilfe wirklich die Lernergebnisse?', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: 'Wie erkennbar ist KI-Betrug in Schulen?', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: 'Wie wirkt sich der EU AI Act auf Schulen aus?', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: 'Häufige Fehler bei der Verwendung von KI im Bildungswesen', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: 'Schritt für Schritt: KI in den Unterricht integrieren', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: 'Weiterführende Literatur', anchor: '#related-reading' },
        { label: 'Häufig gestellte Fragen', anchor: '#faq' },
        { label: 'Quellen und weitere Ressourcen', anchor: '#sources-further-reading' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/de/prompt-engineering/teaching-with-ai',
        inLanguage: 'de',
        headline: 'Mit KI unterrichten 2026: Harvard-Studie zeigt 2× Lernzuwachs — Tools, Prompts & EU AI Act Leitfaden',
        description: 'Harvard-Studie: Ein KI-Tutor brachte in einem Physikkurs mehr als den doppelten mittleren Lernzuwachs. Tools für Lehrkräfte, fünfteiliger Prompt und Pflichten aus dem EU AI Act.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Anfänger',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        about: [
          { '@type': 'Thing', name: 'KI im Bildungswesen' },
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'Legislation', name: 'EU AI Act' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways'],
        },
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'Teacher',
          audienceType: 'Lehrkräfte, Schuladministratoren, Fachleute im Bildungswesen',
        },
        educationalLevel: 'K-12, Hochschule',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.promptquorum.com/logo.svg',
          },
        },
        image: buildOgImageObject(OG_SLUG, 'de'),
        keywords: ['KI-Nachhilfe', 'KI im Bildungswesen', 'Khanmigo', 'Unterrichtsplanung', 'ChatGPT für Lehrkräfte', 'Claude Bildung', 'Prompt-Engineering Unterricht'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'SoftwareApplication', name: 'MagicSchool' },
          { '@type': 'SoftwareApplication', name: 'ChatGPT' },
          { '@type': 'SoftwareApplication', name: 'Claude' },
          { '@type': 'SoftwareApplication', name: 'Gemini' },
          { '@type': 'SoftwareApplication', name: 'Gemini Notebook' },
          { '@type': 'Organization', name: 'Harvard University' },
          { '@type': 'Organization', name: 'Khan Academy' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'de',
        mainEntity: [{ '@type': 'Question', name: 'Verbessern KI-Tutoren wirklich die Lernergebnisse?', acceptedAnswer: { '@type': 'Answer', text: 'Nach den bisherigen Studien ja, mit Grenzen. In einer randomisierten Harvard-Studie mit 194 Physikstudierenden lag der mittlere Lernzuwachs mit KI-Tutor mehr als doppelt so hoch wie im aktiven Unterricht, bei im Median 49 Minuten gegenüber 60 Minuten Unterricht. Eine Übersicht von 2025 über 21 Studien berichtet Zuwächse von 15 % bis 35 %.' } }, { '@type': 'Question', name: 'Welches ist das beste KI-Tool für Lehrkräfte 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Das hängt von der Aufgabe ab. Khanmigo ist für sokratische Nachhilfe gebaut und für Lehrkräfte kostenlos. MagicSchool deckt Lehreraufgaben wie Unterrichtspläne, Förderplan-Entwürfe und Elternschreiben ab. ChatGPT und Claude sind flexibel bei Materialentwürfen, Gemini Notebook antwortet aus hochgeladenen Dokumenten.' } }, { '@type': 'Question', name: 'Wie viel Zeit kann KI Lehrkräften pro Woche sparen?', acceptedAnswer: { '@type': 'Answer', text: 'In einer Gallup-Walton-Umfrage schätzten Lehrkräfte, die KI mindestens wöchentlich nutzen, ihre Ersparnis auf 5,9 Stunden pro Woche. Das ist eine Selbstauskunft. In derselben Umfrage sagten 64 % der KI nutzenden Lehrkräfte, ihre angepassten Materialien seien besser.' } }, { '@type': 'Question', name: 'Ist KI im Bildungswesen rechtlich unter EU-Bestimmungen zulässig?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, unter Bedingungen. KI, die Lernergebnisse bewertet, über Zulassung entscheidet oder Prüfungen überwacht, ist nach Anhang III hochriskant, mit Pflichten ab dem 2. Dezember 2027. Maßnahmen zur KI-Kompetenz (Artikel 4) gelten seit Februar 2025, und Emotionserkennung in Schulen ist verboten, außer aus medizinischen oder Sicherheitsgründen. Für Schülerdaten gilt die DSGVO.' } }, { '@type': 'Question', name: 'Erkennt KI-Erkennungssoftware zuverlässig akademisches Betrügen?', acceptedAnswer: { '@type': 'Answer', text: 'Nein, nicht zuverlässig genug, um allein über einen Fall zu entscheiden. In einer Studie von 2023 markierten sieben Detektoren im Schnitt 61 % der Aufsätze von Nicht-Muttersprachlern falsch. Nutzen Sie einen Wert nur als ein Signal neben Entwürfen, Quellen und einem Gespräch.' } }, { '@type': 'Question', name: 'Welche Temperatureinstellung sollten Lehrkräfte für KI-Unterrichtsplanung verwenden?', acceptedAnswer: { '@type': 'Answer', text: 'Wo Tool oder API die Einstellung bieten, wählen Sie für sachliche Inhalte wie Raster und Lehrplanbezug einen niedrigen Wert und für Ideenfindung einen höheren. Viele Chat-Apps und manche neueren Modelle erlauben keine Einstellung. Eine niedrige Temperatur verringert Schwankungen, garantiert aber keine Fakten.' } }, { '@type': 'Question', name: 'Können KI-Tools bei differenziertem Unterricht helfen?', acceptedAnswer: { '@type': 'Answer', text: 'Ja. Ein KI-Modell kann denselben Inhalt in Sekunden auf mehreren Leseniveaus umschreiben. Prompt: „Schreiben Sie diesen Abschnitt auf Niveau Klassenstufe [N] um. Bewahren Sie alle Fakten. Ersetzen Sie schwierige Wörter durch einfachere. Behalten Sie die Absatzstruktur bei." Prüfen Sie, dass nichts verloren ging.' } }, { '@type': 'Question', name: 'Wie sollten Schulen KI-Kompetenz für Lehrkräfte unter dem EU AI Act handhaben?', acceptedAnswer: { '@type': 'Answer', text: 'Artikel 4 der KI-Verordnung verlangt von Betreibern, also auch Schulen, Maßnahmen, die die KI-Kompetenz des mit KI arbeitenden Personals fördern, passend zu Vorwissen und Einsatz. Praktische Themen: typische Fehler des Tools, wann ein Mensch entscheiden muss und wie KI-gestützte Entscheidungen dokumentiert werden. Halten Sie die Schulung fest.' } }, { '@type': 'Question', name: 'Was ist Khanmigo und wie unterscheidet es sich von ChatGPT für Schüler?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo ist der KI-Tutor und Lehrassistent der Khan Academy. Er führt Lernende mit Fragen zur Lösung, statt sie vorzugeben. ChatGPT antwortet standardmäßig direkt, was schnell ist, aber die lernfördernde Eigenleistung verringern kann. Für Materialentwürfe der Lehrkraft ist ein Allzweckassistent flexibler.' } }, { '@type': 'Question', name: 'Wie erstelle ich eine KI-Nutzungsrichtlinie für meine Schule?', acceptedAnswer: { '@type': 'Answer', text: 'Legen Sie vier Dinge fest: (1) wofür KI erlaubt ist (Brainstorming, Übungsaufgaben, Feedbackentwürfe), (2) was offengelegt werden muss, (3) was verboten ist (Prüfungsantworten, Plagiate), (4) wie KI-Inhalte gekennzeichnet werden. Ergänzen Sie Regeln für Schülerdaten, prüfen Sie die Richtlinie halbjährlich und decken Sie Artikel 4 und Anhang III ab.' } }, { '@type': 'Question', name: 'Muss ich bei der Verwendung von KI-Lehrkräfte-Tools die DSGVO beachten?', acceptedAnswer: { '@type': 'Answer', text: 'Ja. Verarbeiten KI-Tools an Ihrer Schule in der EU oder im EWR Schülerdaten, gilt die DSGVO. Handelt die Plattform als Auftragsverarbeiter, brauchen Sie nach Artikel 28 einen Auftragsverarbeitungsvertrag; fragen Sie den Anbieter. Lassen Sie Namen, Noten und Förderdaten weg. Lokale Modelle über Ollama oder LM Studio verringern das Risiko, weil die Daten auf eigenen Rechnern verarbeitet werden. Keine Rechtsberatung.' } }, { '@type': 'Question', name: 'Ist KI-Unterrichtstechnologie für den deutschen Mittelstand geeignet?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, auch für kleinere Schulen. Browser-Tools wie ChatGPT, Claude oder Khanmigo brauchen keine eigene Server-Infrastruktur. Wichtig sind: Dokumentation der KI-Nutzung, kurze Schulungen zur Prompt-Struktur, ein datenschutzkonformer Umgang mit Schülerdaten (lokale Modelle als Option) und menschliche Kontrolle bei Bewertungen.' } }, { '@type': 'Question', name: 'Welche KI-Tools sind für Lehrkräfte kostenlos?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo ist für Lehrkräfte kostenlos (Familien zahlen 4 US-Dollar pro Monat oder 44 US-Dollar pro Jahr). MagicSchool hat einen Gratistarif, Plus kostet 8,33 US-Dollar pro Monat bei Jahreszahlung. OpenAI bietet „ChatGPT for Teachers" US-Lehrkräften nach Nachweis bis Juni 2028 kostenlos an.' } }],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'de',
        name: 'So integrieren Sie KI in Ihren Unterricht',
        url: 'https://www.promptquorum.com/de/prompt-engineering/teaching-with-ai',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Definieren Sie Lernziele und Bewertungen, bevor Sie KI einführen',
            text: 'Geben Sie an, was Schüler wissen müssen und wie Sie es bewerten werden. Entwerfen Sie dann, wo KI den Unterricht verstärkt.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Nutzen Sie KI für personalisierte Übung und sofortiges Feedback, nicht zur Benotung',
            text: 'KI glänzt bei der Erstellung von Übungsproblemen und der Bereitstellung von sofortigem Feedback. Vermeiden Sie die Verwendung von KI für subjektive Benotung ohne menschliche Überprüfung.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Unterrichten Sie Schüler, wie sie KI-Outputs überprüfen und Halluzinationen erkennen',
            text: 'Zeigen Sie Schülern Multi-Modell-Validierung und Faktenprüfung gegen primäre Quellen, um kritisches Denken und KI-Kompetenz aufzubauen.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Erstellen Sie eine strukturierte Prompt-Vorlage, die Schüler für alle KI-Interaktionen verwenden',
            text: 'Nutzen Sie Rolle → Ziel → Umfang → Ausgabeformat → Validierungsmethode. Üben Sie diese Vorlage zusammen, bis Schüler erkennen, wenn vage Prompts vage Antworten produzieren.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Legen Sie klare Richtlinien zur KI-Nutzung für bestimmte Aufgaben fest',
            text: 'Seien Sie explizit darüber, welche Aufgaben KI erlauben (Brainstorming, Übungsprobleme) und welche nicht (Prüfungsantworten, Code ohne Quellangabe).',
          },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'de',
        name: 'KI-Tools für Lehrkräfte 2026',
        description: 'Vergleich von KI-Lehrkräfte-Tools für den Klasseneinsatz',
        url: 'https://www.promptquorum.com/de/prompt-engineering/teaching-with-ai',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Khanmigo', description: 'Nachhilfe mit sokratischen Fragen. Lehrkräfte gratis; Familien 44 US-$/Jahr.' },
          { '@type': 'ListItem', position: 2, name: 'MagicSchool', description: 'Unterrichtsplanung und Klassenorganisation. Gratistarif.' },
          { '@type': 'ListItem', position: 3, name: 'ChatGPT', description: 'Flexible Materialentwürfe. Alle Fächer. Gratistarif.' },
          { '@type': 'ListItem', position: 4, name: 'Claude', description: 'Analyse und Schreibhilfe. Hochschule und komplexe Aufgaben. Gratistarif.' },
          { '@type': 'ListItem', position: 5, name: 'Gemini Notebook', description: 'Antworten aus hochgeladenen Materialien. Früher NotebookLM. Gratistarif.' },
          { '@type': 'ListItem', position: 6, name: 'Gemini', description: 'Analyse großer Dokumente. Schulverwaltung. Gratistarif.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Wichtigste Erkenntnisse',
          isTldr: true,
          items: [
            'KI-Tutoren produzierten Lernzuwächse, die mehr als doppelt so hoch waren wie in aktiven Lernklassenzimmern in Harvards randomisierter kontrollierter Studie von 2024 (194 Schüler; Effektstärke 0,73–1,3 SD) in 18 % weniger Lernzeit',
            '85 % der befragten US-Lehrkräfte und 86 % der Schüler nutzten KI im Schuljahr 2024–25 (Umfrage des Center for Democracy & Technology)',
            'Lehrkräfte, die KI mindestens wöchentlich nutzen, schätzen ihre Ersparnis auf 5,9 Stunden pro Woche (Gallup-Walton-Umfrage); strukturierte Prompts verringern Nacharbeit',
            'KI-Detektoren können Menschentexte fälschlich markieren: In einer Studie von 2023 lag die mittlere Falsch-Positiv-Rate von sieben Detektoren bei Aufsätzen von Nicht-Muttersprachlern bei 61 %',
            'Der EU AI Act verlangt Maßnahmen zur KI-Kompetenz des Personals (Artikel 4, seit Februar 2025); Hochrisiko-Regeln für bewertende KI gelten ab 2. Dezember 2027',
            'Eine systematische Übersicht von 2025 über 21 Studien berichtet Leistungszuwächse von 15 % bis 35 % mit KI-gestütztem Lernen, je nach Kontext und Fach',
            'Aktuelle Modelle der Reihen GPT-6, Claude 5.5 und Gemini 4 bieten Kontextfenster von rund 1 Million Token, die Länge entscheidet im Unterricht selten über die Wahl',
          ],
        },
        quickFacts: {
          title: '⚡ Schnelle Fakten',
          items: [
            '**Harvard RCT Ergebnis:** KI-Nachhilfe produzierte 0,73–1,3 SD Lernzuwächse im Vergleich zu aktiven Lernklassenzimmern in 18 % weniger Zeit (n=194, p < 10⁻⁸)',
            '**KI bei Lehrkräften:** 85 % der befragten US-Lehrkräfte nutzten KI im Schuljahr 2024–25',
            '**Zeitersparnis:** Wöchentliche Nutzer schätzen 5,9 Stunden pro Woche (Gallup-Walton, Selbstauskunft)',
            '**KI-Erkennung:** Detektoren können Menschentexte als KI markieren, besonders bei Nicht-Muttersprachlern',
            '**EU AI Act:** Pflicht zur Förderung der KI-Kompetenz (Artikel 4); bewertende KI ist hochriskant (Anhang III, Regeln ab 2. Dezember 2027); Emotionserkennung in Schulen ist verboten, außer aus medizinischen oder Sicherheitsgründen',
            '**Tools:** Khanmigo (Nachhilfe), MagicSchool (Unterrichtspläne), ChatGPT/Claude (flexible Inhalte), Gemini Notebook (quellengestützte Recherche)',
          ],
        },
        definition: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'Was KI-Lehrkräfte-Tools wirklich tun',
          content: [
            '**KI-Tools für den Unterricht erfüllen vier Funktionen: personalisierte Nachhilfe, Unterrichtsplanung, automatisiertes Feedback und Entlastung bei Verwaltungsaufgaben – jede braucht ein anderes Tool und eine andere Prompt-Struktur.**',
            'Intelligente Tutorsysteme (ITS), zu denen Tools wie Khanmigo zählen, passen den Schwierigkeitsgrad an, geben sofort Feedback und führen mit sokratischen Fragen zur Lösung, statt Antworten vorzugeben. Allgemeine Sprachmodelle wie ChatGPT (OpenAI) und Claude (Anthropic) entwerfen Unterrichtspläne, Bewertungsraster und differenzierte Materialien. Verwaltungstools unterstützen bei Anwesenheitsübersichten, Elternschreiben und Lernstandsberichten.',
            'In einem Satz: [KI im Unterricht](/de/prompt-engineering/what-is-prompt-engineering) ist nicht ein Tool — es ist ein Stack, wo jede Schicht eine bestimmte Rolle im Unterrichts-Workflow erfüllt.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'KI-Lehrkräfte-Tools umfassen Tutorialsysteme (Khanmigo), Unterrichtsplaner (ChatGPT, Claude) und Verwaltungsassistenten — jedes optimiert für verschiedene Klassenzimmeraufgaben.' },
          ],
        },
        toolComparison: {
          id: 'which-ai-tools-should-teachers-use-in-2026',
          title: 'Welche KI-Tools sollten Lehrkräfte 2026 nutzen?',
          content: [
            '**Khanmigo (Khan Academy), MagicSchool und ChatGPT (OpenAI) erfüllen jeweils unterschiedliche Klassenzimmerfunktionen — die Wahl des falschen Tools für die Aufgabe verschwendet Zeit und Chancen.**',
            'Khanmigo ist der KI-Lehrassistent der Khan Academy. Er führt Lernende mit sokratischen Fragen zur Antwort und arbeitet mit den Kursen der Khan Academy. Für Lehrkräfte ist er kostenlos; Lernende und Familien zahlen 4 US-Dollar pro Monat oder 44 US-Dollar pro Jahr (US-Preise, Stand 13. Dezember 2026).',
            'MagicSchool bietet ein breites Werkzeugpaket für Lehrkräfte: Unterrichtsplanung, Vorlagen, Hilfe bei Förderplänen und Elternschreiben; der Plus-Tarif kostet 8,33 US-Dollar pro Monat bei Jahreszahlung. ChatGPT ist ein flexibler Allzweckassistent; OpenAI bietet „ChatGPT for Teachers" US-Lehrkräften (K–12) nach Nachweis bis Juni 2028 kostenlos an. Beide brauchen klare Prompts und eine Prüfung durch die Lehrkraft.',
          ],
          callouts: [
            { type: '💡', label: 'Profi-Tipp', text: 'Kein Tool macht alles. Verbreitet ist eine Kombination: ein Tool für Schülernachhilfe (Khanmigo), eines für die Planung (MagicSchool) und ein Allzweckassistent für Entwürfe.' },
          ],
          columns: ['Tool', 'Am besten für', 'Kontext', 'Kostenlose Version'],
          rows: [
            {
              Tool: '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)',
              'Am besten für': 'Schülernachhilfe; sokratisches Lernen',
              Kontext: 'K-12, Khan Academy Ökosystem',
              'Kostenlose Version': 'Lehrkräfte gratis; Familien 44 US-$/Jahr',
            },
            {
              Tool: '[MagicSchool](https://www.magicschool.ai)',
              'Am besten für': 'Unterrichtsplanung; Klassenverwaltung',
              Kontext: 'K-12-Lehrkräfte',
              'Kostenlose Version': 'Ja; Plus 8,33 US-$/Monat (jährlich)',
            },
            {
              Tool: '[ChatGPT (OpenAI)](https://chatgpt.com)',
              'Am besten für': 'Flexible Inhalterstellung; Entwurfserstellung',
              Kontext: 'Jede Ebene, jedes Fach',
              'Kostenlose Version': 'Ja; US-Lehrerplan gratis',
            },
            {
              Tool: '[Claude (Anthropic)](https://claude.ai)',
              'Am besten für': 'Langform-Lehrplandesign; Dokumentenanalyse',
              Kontext: 'Hochschule; komplexe Aufgaben',
              'Kostenlose Version': 'Ja (begrenzt)',
            },
            {
              Tool: '[Gemini Notebook, ex NotebookLM (Google)](https://notebooklm.google.com)',
              'Am besten für': 'Quellengestützte Fragen und Antworten zu hochgeladenen Klassenmaterialien',
              Kontext: 'Universität; Forschungskontexte',
              'Kostenlose Version': 'Ja; mehr in Bezahltarifen',
            },
            {
              Tool: '[Gemini (Google)](https://gemini.google.com)',
              'Am besten für': 'Große Dokumentenanalyse; Richtlinienüberprüfung',
              Kontext: 'Schuldistrikt-Administratoren',
              'Kostenlose Version': 'Ja (begrenzt)',
            },
          ],
        },
        toolUseCaseMapping: {
          title: 'KI im Bildungswesen: Einsatzfall zu Tool-Zuordnung',
          content: [
            '**Nicht alle Tools passen zu allen Aufgaben. Wählen Sie das richtige Tool für jeden spezifischen Einsatzfall — verschiedene Modelle glänzen bei verschiedenen Einschränkungen (Kontextfenster, Temperatur, Kosten, Geschwindigkeit).**',
          ],
          columns: ['Einsatzfall', 'Empfohlenes Tool', 'Temperatur (API)', 'Vor Nutzung prüfen'],
          rows: [
            { Einsatzfall: 'Unterrichtsplan-Erstellung', 'Empfohlenes Tool': 'MagicSchool / ChatGPT', 'Temperatur (API)': '0,1–0,2', 'Vor Nutzung prüfen': 'Fakten, Zeitplan, Lehrplan' },
            { Einsatzfall: 'Differenzierte Lesefähigkeitsstufen', 'Empfohlenes Tool': 'Claude', 'Temperatur (API)': '0,1–0,2', 'Vor Nutzung prüfen': 'Fakten erhalten, Niveau passt' },
            { Einsatzfall: 'Schülernachhilfe (sokratisch)', 'Empfohlenes Tool': 'Khanmigo', 'Temperatur (API)': 'n/v (voreingestellt)', 'Vor Nutzung prüfen': 'Datenschutzeinstellungen' },
            { Einsatzfall: 'Rubrik-ausgerichtetes Feedback', 'Empfohlenes Tool': 'Claude', 'Temperatur (API)': '0,2', 'Vor Nutzung prüfen': 'Punkte und Zitate' },
            { Einsatzfall: 'Elternkommunikations-Entwürfe', 'Empfohlenes Tool': 'ChatGPT', 'Temperatur (API)': '0,3–0,5', 'Vor Nutzung prüfen': 'Namen, Ton, Termine' },
            { Einsatzfall: 'Lehrbuch-/Richtlinienüberprüfung', 'Empfohlenes Tool': 'Gemini', 'Temperatur (API)': '0,1', 'Vor Nutzung prüfen': 'Zitate gegen die Quelle' },
          ],
        },
        localLLMs: {
          title: 'Private Schul-KI: Lokale LLMs für Datenschutz',
          content: [
            'Für Schulen mit strengen Datenschutzanforderungen, besonders unter der DSGVO, sind lokale LLMs über [Ollama](/de/local-llms/how-to-install-ollama) eine Option: Die Prompts werden auf dem eigenen Schulrechner verarbeitet und nicht an einen Cloud-Anbieter gesendet. Ein Laptop mit 16 GB RAM kann ein Modell der 8B-Klasse wie Qwen3 8B für Unterrichtsentwürfe und formatives Feedback ausführen. PromptQuorum hat das nicht für den Schuleinsatz getestet, und die Qualität liegt meist unter großen Cloud-Modellen. Siehe [Was sind lokale LLMs?](/de/local-llms/what-are-local-llms).',
          ],
        },
        promptStructure: {
          id: 'how-to-write-prompts-for-teaching-tasks',
          title: 'Wie schreibe ich Prompts für Unterrichtsaufgaben',
          content: [
            '**Ein strukturierter Lehrer-Prompt mit Klassenstufe, Fach, Lernziel, Vorwissen, Zeitrahmen und Ausgabeformat liefert einen deutlich brauchbareren Entwurf; ein unstrukturierter liefert Beliebiges mit viel Nacharbeit. Prüfen Sie jede Ausgabe vor dem Unterricht.**',
            '[Prompt-Engineering](/de/prompt-engineering/what-is-prompt-engineering) ist die Praktik der Erstellung präziser, strukturierter Anweisungen, die KI-Output leiten. Für Lehrkräfte ist der Unterschied zwischen einem nutzbaren und unnutzbaren KI-Output fast immer in der Spezifität des Prompts, nicht in der Fähigkeit des Modells.',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Denken Sie an KI-Prompts wie an Rezepte: vage Prompts („machen Sie etwas Leckeres\") produzieren inkonsistente Ergebnisse; detaillierte Prompts („backen Sie einen Schokoladenkuchen bei 175°C für 35 Minuten mit Zartbitterschokolade\") produzieren zuverlässige Ergebnisse.' },
          ],
        },
        promptFramework: {
          title: 'Schlecht vs. Gut: Prompts für Unterrichtsplanung',
          content: [
            '**Präzise, kontextreiche Prompts verringern die Nacharbeit bei der Unterrichtsplanung. Die schlechte Version liefert eine beliebige Gliederung, die gute einen strukturierten Entwurf zum Prüfen und Anpassen.**',
            'Schlechter Prompt — generischer Output:',
          ],
          blockquote: 'Erstelle eine Unterrichtsstunde über Bruchadditionen für Fünftklässler.',
          items: [
            'Dies erzeugt einen vagen Überblick ohne Zeitzuordnung, keine Standards-Ausrichtung, keine Differenzierung und kein Abschluss-Ticket. Der meiste Output wird verworfen.',
          ],
        },
        goodExample: {
          id: 'the-five-component-teacher-prompt',
          title: 'Der fünfteilige Lehrkräfte-Prompt',
          content: [
            'Guter Prompt — fünfteilige Struktur:',
          ],
          blockquote: 'Du bist ein erfahrener Mathematik-Lehrer der fünften Klasse. Erstelle eine 45-minütige Unterrichtsstunde über Bruchadditionen mit ungleichen Nennern. Die Schüler verstehen äquivalente Brüche, haben sie aber noch nicht kombiniert. Bitte: einen 10-minütigen Warm-up mit visuellen Modellen, 15 Minuten direkte Unterrichtung mit drei durchgearbeiteten Beispielen, 15 Minuten Partner-Praxis, und ein 5-minütiges Abschluss-Ticket. Ausrichtung an Common Core 5.NF.A.1. Geben Sie nur den Unterrichtsplan mit Abschnittsköpfen, Zeitzuordnungen und einer Materialienliste aus.',
          items: [
            'Die strukturierte Version erzeugt ein Dokument mit rubrik-ausgerichteten Abschnitten, zeitgesteuerten Aktivitäten und einer Materialienliste. Einsatzbereit oder zu verfeinern — nicht komplett umzuschreiben.',
          ],
          callouts: [
            { type: '📌', label: 'Wichtiger Punkt', text: 'Die fünf Komponenten sind: (1) Rolle, (2) Ziel, (3) Schülerkontext, (4) Einschränkungen, (5) Ausgabeformat. Wer alle fünf nutzt, muss weniger nacharbeiten.' },
          ],
        },
        assessmentPrompt: {
          id: 'how-do-you-prompt-ai-for-assessment-feedback',
          title: 'Wie schreibe ich KI-Prompts für Bewertungsfeedback?',
          content: [
            '**Für Formativ-Bewertung: Inkludieren Sie Ihre Rubrik-Kriterien direkt im Prompt, damit die KI Ihre Benotungsstandards versteht und sie konsistent über alle Schülereinreichungen anwendet.**',
            'Große [Kontextfenster](/de/prompt-engineering/context-windows-explained-why-ai-forgets) (rund 1 Million Token bei aktuellen Claude- und GPT-6-Modellen) fassen einen kompletten Klassensatz. Kleinere Stapel lassen sich leichter prüfen. Entfernen Sie vor dem Hochladen die Namen und nutzen Sie nur von der Schule freigegebene Tools.',
          ],
          blockquote: 'Du bist eine erfahrene Englisch-Lehrerin der siebten Klasse. Analysiere diesen Schüler-Überzeugungsessay unter Verwendung dieser Rubrik: klare These (4 Punkte), drei stützende Argumente mit Belegen (12 Punkte), Anerkennung des Gegenarguments (4 Punkte), formale Übergänge (3 Punkte), Schlussfolgerung, die These verstärkt (3 Punkte). Für jedes Kriterium: geben Sie die Bewertung an, zitieren Sie den relevanten Satz, und schreiben Sie einen spezifischen Verbesserungsvorschlag. Gesamtbewertung von 26 Punkten.',
          callouts: [
            { type: '⚠️', label: 'Warnung', text: 'KI kann Stimme, Originalität oder Schreibqualität zuverlässig nicht beurteilen — verwenden Sie KI-Feedback immer für Mechanik und Struktur, nicht für holistischen Rubrik-Scores bei subjektiven Kriterien. Behalten Sie die endgültige Summativ-Bewertung bei Menschen.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'KI-Prompts für den Unterricht zum Kopieren', content: ['**Nennen Sie Rolle, Klasse, Ziel und Ausgabeformat und verfeinern Sie mit Nachfragen. Geben Sie keine Namen, Noten oder Förderdaten identifizierbarer Schüler in ein Tool ein, das Ihre Schule nicht freigegeben hat.**'], items: ['**Unterrichtsreihe:** „Plane eine Unterrichtsreihe mit 4 Stunden zu [Thema] für [Klasse]. Nenne je Stunde Ziel, eine Aktivität, eine Verständniskontrolle und das Material."', '**Test:** „Schreibe 10 Multiple-Choice-Fragen zu [Thema] für [Klasse]: 4 leicht, 4 mittel, 2 schwer. Markiere die richtige Antwort und erkläre jede falsche."', '**Leseniveau:** „Schreibe diesen Text auf Niveau Klasse [N] um. Behalte alle Fakten und Fachbegriffe."', '**Elternschreiben:** „Entwirf eine freundliche Nachricht an Eltern (100 Wörter) zu [Anlass]. Keine Schülernamen."', '**Nachfragen:** Teilen Sie große Aufgaben in Schritte und bitten Sie: „Kürzer", „Ergänze ein Beispiel" oder „Welche Aussagen sollte ich prüfen?"', '**Kontext speichern:** Klassenstufe, Lehrplan und Stil in einem Projekt oder in den Anweisungen hinterlegen, ohne personenbezogene Schülerdaten.'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: 'Verbessert KI-Nachhilfe wirklich die Lernergebnisse?',
          content: [
            '**Eine systematische Übersicht von 2025 über 21 Studien berichtet Leistungszuwächse von 15 % bis 35 % mit KI-gestütztem Lernen; die Ergebnisse hängen von Kontext, Umsetzung und Fach ab.**',
            'Die stärkste Evidenz kommt von einer 2024 randomisierten kontrollierten Studie, geleitet von Gregory Kestin und Kelly Miller an der Harvard University, mit 194 Studierenden der Physik. Die Studie nutzte ein Crossover-Design, wo jeder Studierende sowohl KI-Nachhilfe (über „PS2 Pal\", betrieben durch GPT-4) als auch traditionelle aktive Lernmethoden über zwei Themen erlebte. Wichtige Befunde:',
          ],
          callouts: [
            { type: '🔍', label: 'Wussten Sie schon?', text: 'In der Harvard-Studie berichteten die Studierenden mit KI-Tutor von mehr Engagement und Motivation. Es war ein Kurs an einer Universität, übertragen Sie das Ergebnis also nicht auf jedes Fach und Alter.' },
          ],
          items: [
            'KI-unterrichtete Schüler erzielen signifikant höhere Ergebnisse bei Nach-Tests — Effektstärke zwischen 0,73 und 1,3 Standardabweichungen',
            'Mittlere Lernzeit: **49 Minuten** (KI-Gruppe) vs. **60 Minuten** (Klassenzimmer-Gruppe)',
            'Schüler berichteten über höhere Motivation und Engagement in KI-Sitzungen',
            'Statistische Signifikanz: p < 10−8',
            'Die Übersicht von Kwak (2025) betrachtet adaptive Lernplattformen und Tutorsysteme. Eine eigene, von Stanford geleitete Studie (2025) fand, dass Nutzungsdaten aus den ersten Stunden mit einem Tutorsystem spätere Testergebnisse etwa so gut vorhersagen wie ein Vortest.',
          ],
        },
        integrityProblem: {
          id: 'how-detectable-is-ai-cheating-in-schools',
          title: 'Wie erkennbar ist KI-Betrug in Schulen?',
          content: [
            '**KI-Detektoren können von Menschen verfasste Texte als KI-generiert markieren, ein Detektorwert allein ist daher kein Beweis. In einer Studie von 2023 markierten sieben Detektoren im Schnitt 61 % von 91 Aufsätzen von Nicht-Muttersprachlern falsch, bei Aufsätzen von US-Achtklässlern lagen sie fast immer richtig.**',
            'Akademische Integrität ist eine zentrale Herausforderung im KI-gestützten Unterricht. Die Nutzung ist weit verbreitet (86 % der Schüler in der CDT-Umfrage 2024–25), und die Regeln der Schulen unterscheiden sich.',
            'Das Erkennungsproblem hat drei kritische Schichten:',
          ],
          items: [
            '**Falsch-positive Ergebnisse** – Studien fanden, dass Nicht-Muttersprachler deutlich häufiger markiert werden als Muttersprachler',
            '**Mischtexte** – stark von Lernenden überarbeitete KI-Entwürfe sind schwerer zu erkennen',
            '**Richtlinienlücke** – einige Hochschulen wechseln von pauschalen Verboten zu Offenlegungsregeln, nach denen Studierende KI-Hilfe angeben',
          ],
          callouts: [
            { type: '⚠️', label: 'Warnung', text: 'Nicht-Muttersprachler wurden in der Forschung deutlich häufiger markiert. Beschuldigen Sie niemanden allein wegen eines Detektorwerts; sprechen Sie mit den Lernenden und prüfen Sie Entwürfe und Quellen.' },
          ],
        },
        integrityCloser: {
          content: [
            'Detektorergebnisse sind kein abschließender Beweis. Viele Einrichtungen verbinden menschliche Prüfung mit Regeln zur Offenlegung der KI-Nutzung.',
          ],
        },
        regulatoryContext: {
          id: 'how-does-the-eu-ai-act-affect-schools',
          title: 'Wie wirkt sich der EU AI Act auf Schulen aus?',
          content: [
            '**Die KI-Verordnung stuft KI, die über Zulassung entscheidet, Lernergebnisse bewertet, das Bildungsniveau einstuft oder Prüfungsbetrug überwacht, als „hochriskant" ein. Diese Pflichten gelten nach einer Änderung von 2026 ab dem 2. Dezember 2027.**',
            'Anhang III der KI-Verordnung nennt diese Einsatzbereiche. Eine Schule, die ein solches System betreibt, ist „Betreiber". Ab dem 2. Dezember 2027 gehört dazu:',
          ],
          items: [
            'Menschliche Aufsicht über Hochrisiko-KI durch geschultes Personal',
            'Aufbewahrung der Systemprotokolle, in der Regel mindestens sechs Monate',
            'Information der Lernenden, wenn ein Hochrisiko-System über sie entscheidet oder mitentscheidet',
            'Erklärung einer KI-gestützten Entscheidung, wenn Betroffene sie verlangen',
          ],
          callouts: [
            { type: '📌', label: 'Wichtiger Punkt', text: 'Seit dem 2. Februar 2025 müssen Schulen, die KI einsetzen, Maßnahmen zur Förderung der KI-Kompetenz ihres Personals ergreifen (Artikel 4, 2026 geändert; ein bestimmtes Niveau wird nicht garantiert). Für Artikel 4 nennt Artikel 99 kein eigenes Bußgeld; andere Betreiberverstöße können bis zu 15 Millionen Euro oder 3 % des Umsatzes kosten. Keine Rechtsberatung.' },
          ],
        },
        regulatoryRegionalContext: {
          title: 'Globale Bildungs-KI-Bestimmungen',
          content: [
            'Die KI-Verordnung verbietet Emotionserkennung in Bildungseinrichtungen und am Arbeitsplatz, außer aus medizinischen oder Sicherheitsgründen. China verlangt seit dem 1. September 2025 die Kennzeichnung KI-generierter Inhalte. Japans Bildungsministerium (MEXT) hat seine Schulleitlinie zu generativer KI im Dezember 2024 aktualisiert: Sie verbietet oder verlangt die Nutzung nicht und betont Sicherheit, Datenschutz und Urheberrecht.',
          ],
        },
        regionalContext: {
          title: 'Im DACH-Kontext: KI in Schulen und Bildungsinstitutionen',
          content: [
            '**Der Einsatz von KI in deutschen, österreichischen und schweizer Schulen und Bildungsinstitutionen erfordert sorgfältige Beachtung von DSGVO-Compliance, IT-Sicherheit (etwa nach dem BSI-Grundschutz) und Dokumentation für Schulbehörden. Voraussetzung sind klare Strukturen und Regeln.**',
            'KI im deutschsprachigen Bildungskontext bietet einzigartige Möglichkeiten und Herausforderungen:',
          ],
          items: [
            '**DSGVO und Artikel 28:** Verarbeitet eine KI-Plattform (z. B. ChatGPT, Claude, Khanmigo) Schülerdaten im Auftrag der Schule, ist ein Auftragsverarbeitungsvertrag nötig. Prüfen Sie, ob der Anbieter ihn für Schulen anbietet. Lokale Lösungen (Ollama, LM Studio) verringern das Risiko, weil Daten auf eigenen Rechnern verarbeitet werden. Keine Rechtsberatung.',
            '**BSI-Grundschutz:** Das BSI beschreibt mit dem IT-Grundschutz Maßnahmen für sichere IT-Systeme. Orientieren Sie sich bei Anmeldung, Verschlüsselung und Zugriffsrechten daran und dokumentieren Sie die Konfiguration Ihrer KI-Tools.',
            '**Dokumentation:** Vorgaben unterscheiden sich je nach Land und Schulträger. Halten Sie KI-Einsätze bei Bewertungen, verwendete Prompts und Einstellungen sowie Schulungen fest.',
            '**Lokale Modelle:** Für Schulen mit knappem Budget oder hohen Datenschutzanforderungen sind lokale Open-Source-Modelle (Ollama, LM Studio, llama.cpp) eine Option. Sie brauchen IT-Grundkenntnisse; die Verarbeitung bleibt auf eigenen Rechnern.',
            '**Fünf Grundlagen für kleine und mittlere Schulen:** Schulung der Lehrkräfte, schriftliche Regeln zu erlaubten Aufgaben, Vertrag zur Auftragsverarbeitung mit den Anbietern, regelmäßige Prüfung der Ergebnisse und Information der Eltern.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes-when-using-ai-in-education',
          title: 'Häufige Fehler bei der Verwendung von KI im Bildungswesen',
          content: [
            '**Diese sechs Fallstricke kosten Zeit und können rechtliche oder ethische Probleme schaffen – jeder lässt sich mit einem klaren Ablauf vermeiden.**',
          ],
          items: [
            '**KI als Benotungs-Ersatz statt Feedback-Tool nutzen:** KI generiert plausible Rubrik-Scores, kann aber Originalität, Stimme oder Argumentationsqualität in längeren Schriften nicht zuverlässig bewerten. Verwenden Sie KI für Formativ-Feedback bei niedrig-riskanten Arbeiten; behalten Sie Summativ-Beurteilung als Mensch.',
            '**Unstrukturierte Prompts für die Unterrichtsplanung:** „Erstelle eine Lektion über Photosynthese" liefert einen beliebigen Entwurf mit viel Nacharbeit. Nennen Sie immer Klassenstufe, Vorwissen, Zeitrahmen und Ausgabeformat.',
            '**Sich auf KI-Detektoren verlassen:** Detektoren können Menschentexte markieren, besonders von Nicht-Muttersprachlern. Ein Wert ist Anlass zum Gespräch, kein Beweis.',
            '**Pflichten aus dem EU AI Act ignorieren:** Die KI-Kompetenzpflicht (Artikel 4) gilt bereits; für bewertende oder über Zulassung entscheidende KI gelten die Hochrisiko-Pflichten ab dem 2. Dezember 2027.',
            '**Hohe Zufälligkeit bei Fakten:** Wo Tool oder API die Temperatur einstellen lassen, wählen Sie für Fakten und Raster einen niedrigen Wert. Das verringert Schwankungen, verhindert aber keine Fehler, prüfen Sie also die Fakten.',
            '**Schüler nicht beibringen, wie sie KI-Tools effektiv einsetzen können:** Schüler, die „schreib meinen Aufsatz über Photosynthese\" tippen, lernen nichts. Schüler, die „erkläre Photosynthese auf Klassenstufe 8 Niveau, dann teste mich auf die drei Schlüsselkonzepte\" tippen, lernen aktiv. Erstellen Sie eine Klassenzimmer-Prompt-Vorlage, die Schüler für alle KI-Interaktionen verwenden müssen. Fordern Sie sie auf, ihre Lernziele anzugeben, was sie bereits wissen und in welchem Format sie die Antwort möchten. Dies macht KI von einer Abkürzung zu einem Lerntool.',
          ],
          callouts: [
            { type: '🛠️', label: 'Best Practice', text: 'Halten Sie fest, welches Tool Sie wofür und mit welchen Einstellungen genutzt haben. Das hilft, Prompts zu verbessern, und stützt die Dokumentationspflichten der KI-Verordnung.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Literatur',
          items: [
            '[Was ist Prompt-Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — die grundlegenden Prinzipien hinter effektiven KI-Anweisungen',
            '[Schreiben Sie besseren Code mit KI](/de/prompt-engineering/write-better-code-with-ai) — wie strukturierte Prompts zuverlässige KI-Ausgaben erzeugen — anwendbar auf Unterrichtsplanung und Bewertungsgenerierung',
            '[KI-Einschränkungen — Was LLMs nicht können](/de/prompt-engineering/ai-limitations-what-llms-cant-do) — warum KI-Halluzination Lehrkräfte-Tools beeinflusst und wie man drumherum entwirft',
            '[KI-gestützte Forschung](/de/prompt-engineering/ai-powered-research) — Validierungs-Workflows für KI-generierte Inhalte, anwendbar auf Schüler- und Lehrkräfte-Forschungsaufgaben',
            '[Persona-Prompting](/de/prompt-engineering/persona-prompting) — wie Rollen-Definitionen wie „erfahrener Fünftklasse-Mathematik-Lehrer\" KI-Output-Qualität und Konsistenz ändern',
            '[Chain-of-Thought-Prompting](/de/prompt-engineering/chain-of-thought-prompting) — die Reasoning-Technik hinter sokratischen KI-Tutoren wie Khanmigo',
            '[Constrained Prompting](/de/prompt-engineering/constrained-prompting) — wesentlich zur Kontrolle des KI-Output-Formats in Unterrichtsmaterialien',
            '[Extract and Summarise](/de/prompt-engineering/extract-and-summarise) — Techniken für KI-unterstütztes Leseverständnis und Dokumentenanalyse in Klassenzimmern',
            '[5 Building Blocks Every Prompt Needs](/de/prompt-engineering/5-building-blocks-every-prompt-needs) — die universelle Prompt-Struktur, auf der das Lehrkräfte-Prompt-Framework aufbaut',
          ],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: 'Schritt für Schritt: KI in den Unterricht integrieren',
          content: [
            '**Diese fünf Schritte helfen, KI mit weniger Risiko für Lernen und akademische Integrität in den Unterricht zu bringen.**',
          ],
          numberedItems: [
            'Definieren Sie Lernziele und Bewertungen, bevor Sie KI einführen.',
            'Nutzen Sie KI für personalisierte Übung und sofortiges Feedback, nicht für Benotungsurteile.',
            'Unterrichten Sie Schüler, wie sie KI-Outputs überprüfen und Halluzinationen erkennen.',
            'Erstellen Sie eine strukturierte Prompt-Vorlage, die Schüler für alle KI-Interaktionen verwenden.',
            'Legen Sie klare Richtlinien zur KI-Nutzung für bestimmte Aufgaben fest.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          items: [],
          faqs: [
            {
              q: 'Verbessern KI-Tutoren wirklich die Lernergebnisse?',
              a: 'Nach den bisherigen Studien ja, mit Grenzen. In einer randomisierten Harvard-Studie mit 194 Physikstudierenden lag der mittlere Lernzuwachs mit KI-Tutor mehr als doppelt so hoch wie im aktiven Unterricht, bei im Median 49 Minuten gegenüber 60 Minuten Unterricht. Eine Übersicht von 2025 über 21 Studien berichtet Zuwächse von 15 % bis 35 %.',
            },
            {
              q: 'Welches ist das beste KI-Tool für Lehrkräfte 2026?',
              a: 'Das hängt von der Aufgabe ab. Khanmigo ist für sokratische Nachhilfe gebaut und für Lehrkräfte kostenlos. MagicSchool deckt Lehreraufgaben wie Unterrichtspläne, Förderplan-Entwürfe und Elternschreiben ab. ChatGPT und Claude sind flexibel bei Materialentwürfen, Gemini Notebook antwortet aus hochgeladenen Dokumenten.',
            },
            {
              q: 'Wie viel Zeit kann KI Lehrkräften pro Woche sparen?',
              a: 'In einer Gallup-Walton-Umfrage schätzten Lehrkräfte, die KI mindestens wöchentlich nutzen, ihre Ersparnis auf 5,9 Stunden pro Woche. Das ist eine Selbstauskunft. In derselben Umfrage sagten 64 % der KI nutzenden Lehrkräfte, ihre angepassten Materialien seien besser.',
            },
            {
              q: 'Ist KI im Bildungswesen rechtlich unter EU-Bestimmungen zulässig?',
              a: 'Ja, unter Bedingungen. KI, die Lernergebnisse bewertet, über Zulassung entscheidet oder Prüfungen überwacht, ist nach Anhang III hochriskant, mit Pflichten ab dem 2. Dezember 2027. Maßnahmen zur KI-Kompetenz (Artikel 4) gelten seit Februar 2025, und Emotionserkennung in Schulen ist verboten, außer aus medizinischen oder Sicherheitsgründen. Für Schülerdaten gilt die DSGVO.',
            },
            {
              q: 'Erkennt KI-Erkennungssoftware zuverlässig akademisches Betrügen?',
              a: 'Nein, nicht zuverlässig genug, um allein über einen Fall zu entscheiden. In einer Studie von 2023 markierten sieben Detektoren im Schnitt 61 % der Aufsätze von Nicht-Muttersprachlern falsch. Nutzen Sie einen Wert nur als ein Signal neben Entwürfen, Quellen und einem Gespräch.',
            },
            {
              q: 'Welche Temperatureinstellung sollten Lehrkräfte für KI-Unterrichtsplanung verwenden?',
              a: 'Wo Tool oder API die Einstellung bieten, wählen Sie für sachliche Inhalte wie Raster und Lehrplanbezug einen niedrigen Wert und für Ideenfindung einen höheren. Viele Chat-Apps und manche neueren Modelle erlauben keine Einstellung. Eine niedrige Temperatur verringert Schwankungen, garantiert aber keine Fakten.',
            },
            {
              q: 'Können KI-Tools bei differenziertem Unterricht helfen?',
              a: 'Ja. Ein KI-Modell kann denselben Inhalt in Sekunden auf mehreren Leseniveaus umschreiben. Prompt: „Schreiben Sie diesen Abschnitt auf Niveau Klassenstufe [N] um. Bewahren Sie alle Fakten. Ersetzen Sie schwierige Wörter durch einfachere. Behalten Sie die Absatzstruktur bei." Prüfen Sie, dass nichts verloren ging.',
            },
            {
              q: 'Wie sollten Schulen KI-Kompetenz für Lehrkräfte unter dem EU AI Act handhaben?',
              a: 'Artikel 4 der KI-Verordnung verlangt von Betreibern, also auch Schulen, Maßnahmen, die die KI-Kompetenz des mit KI arbeitenden Personals fördern, passend zu Vorwissen und Einsatz. Praktische Themen: typische Fehler des Tools, wann ein Mensch entscheiden muss und wie KI-gestützte Entscheidungen dokumentiert werden. Halten Sie die Schulung fest.',
            },
            {
              q: 'Was ist Khanmigo und wie unterscheidet es sich von ChatGPT für Schüler?',
              a: 'Khanmigo ist der KI-Tutor und Lehrassistent der Khan Academy. Er führt Lernende mit Fragen zur Lösung, statt sie vorzugeben. ChatGPT antwortet standardmäßig direkt, was schnell ist, aber die lernfördernde Eigenleistung verringern kann. Für Materialentwürfe der Lehrkraft ist ein Allzweckassistent flexibler.',
            },
            {
              q: 'Wie erstelle ich eine KI-Nutzungsrichtlinie für meine Schule?',
              a: 'Legen Sie vier Dinge fest: (1) wofür KI erlaubt ist (Brainstorming, Übungsaufgaben, Feedbackentwürfe), (2) was offengelegt werden muss, (3) was verboten ist (Prüfungsantworten, Plagiate), (4) wie KI-Inhalte gekennzeichnet werden. Ergänzen Sie Regeln für Schülerdaten, prüfen Sie die Richtlinie halbjährlich und decken Sie Artikel 4 und Anhang III ab.',
            },
            {
              q: 'Muss ich bei der Verwendung von KI-Lehrkräfte-Tools die DSGVO beachten?',
              a: 'Ja. Verarbeiten KI-Tools an Ihrer Schule in der EU oder im EWR Schülerdaten, gilt die DSGVO. Handelt die Plattform als Auftragsverarbeiter, brauchen Sie nach Artikel 28 einen Auftragsverarbeitungsvertrag; fragen Sie den Anbieter. Lassen Sie Namen, Noten und Förderdaten weg. Lokale Modelle über Ollama oder LM Studio verringern das Risiko, weil die Daten auf eigenen Rechnern verarbeitet werden. Keine Rechtsberatung.',
            },
            {
              q: 'Ist KI-Unterrichtstechnologie für den deutschen Mittelstand geeignet?',
              a: 'Ja, auch für kleinere Schulen. Browser-Tools wie ChatGPT, Claude oder Khanmigo brauchen keine eigene Server-Infrastruktur. Wichtig sind: Dokumentation der KI-Nutzung, kurze Schulungen zur Prompt-Struktur, ein datenschutzkonformer Umgang mit Schülerdaten (lokale Modelle als Option) und menschliche Kontrolle bei Bewertungen.',
            },
            { q: 'Welche KI-Tools sind für Lehrkräfte kostenlos?', a: 'Khanmigo ist für Lehrkräfte kostenlos (Familien zahlen 4 US-Dollar pro Monat oder 44 US-Dollar pro Jahr). MagicSchool hat einen Gratistarif, Plus kostet 8,33 US-Dollar pro Monat bei Jahreszahlung. OpenAI bietet „ChatGPT for Teachers" US-Lehrkräften nach Nachweis bis Juni 2028 kostenlos an.' },
          ],
        },
        sources: {
          id: 'sources-further-reading',
          title: 'Quellen und weitere Ressourcen',
          content: [
            '**Die Zahlen in diesem Artikel stammen aus den folgenden Quellen: Studien, Umfragen, amtlichen Texten und Preisseiten der Anbieter.**',
          ],
          items: [
            '[Kestin & Miller, 2024. \"AI tutoring outperforms in-class active learning: an RCT\"](https://www.nature.com/articles/s41598-025-97652-6) — randomisierte kontrollierte Studie mit 194 Schülern; Effektstärke 0,73–1,3 SD',
            '[Kwak, 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — systematische Überprüfung von 21 Studien; 15–35 % Leistungsgewinne',
            '[EU AI Act, 2024. Anhang III — Hochrisiko-KI-Systeme in der Bildung](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — klassifiziert Bildungs-Bewertungs-KI als hochriskant mit obligatorischen Überwachungsanforderungen',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — KI-Nutzung von US-Lehrkräften und Schülern 2024–25',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — selbst geschätzte Zeitersparnis bei wöchentlicher KI-Nutzung',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — Falsch-Positive bei sieben KI-Detektoren',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — Pflicht zur KI-Kompetenz, geänderter Text',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — Anwendungstermine, darunter 2. Dezember 2027 für Anhang III',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — Tarife und Preise',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'annual',
      specific_year: 2026,
      next_refresh_due: '2027-05-04',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-es.webp',
      title: 'Enseñar con IA en 2026: Estudio Harvard Muestra 2× Más Aprendizaje — Herramientas, Prompts y Guía Ley de IA de la UE',
      intro: '**Para enseñar bien con IA en 2026: usa un prompt estructurado de cinco componentes (rol, objetivo, contexto del alumnado, restricciones y formato de salida), elige la herramienta según la tarea (Khanmigo para tutoría, MagicSchool para planificar clases, Claude o ChatGPT para borradores), mantén baja la temperatura en contenidos factuales si tu herramienta lo permite y, en centros de la UE, fomenta la alfabetización en IA del personal según el artículo 4 del Reglamento de IA.** Un ensayo aleatorizado de Harvard con 194 estudiantes de física halló que la mediana de la ganancia de aprendizaje con un tutor de IA fue más del doble que en una clase de aprendizaje activo, con 49 minutos de mediana frente a una clase de 60. En el curso 2024–25, el 85 % del profesorado y el 86 % del alumnado encuestados en EE. UU. usaron IA (Center for Democracy & Technology). La clave es la estructura: los prompts vagos dan borradores genéricos, quienes usan IA cada semana estiman ahorrar 5,9 horas semanales (encuesta Gallup-Walton) y los centros de la UE tienen obligaciones por el Reglamento de IA.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '8 min de lectura',
      seoTitle: 'Enseñar con IA en 2026: Guía 2× Más Aprendizaje',
      metaDescription: 'Estudio de Harvard: un tutor de IA más que duplicó la ganancia de aprendizaje. Khanmigo, MagicSchool, Claude, prompts para docentes y Reglamento de IA.',
      educationalLevel: 'Beginner',
      audience: 'Docentes, directores escolares y profesionales de la educación que usan herramientas de IA',
      aboutTopics: ['IA en la educación', 'Khanmigo', 'Ley de IA de la UE'],
      howToName: 'Cómo enseñar con IA',
      ogDescription: 'El 85 % del profesorado encuestado en EE. UU. usó IA en 2024–25. Harvard halló que un tutor de IA más que duplicó la ganancia mediana. Incluye el prompt docente de 5 partes y el Reglamento de IA.',
      twitterDescription: 'Tutoría con IA: 2× más ganancias de aprendizaje, 18 % menos de tiempo de estudio (ECA de Harvard, n=194). Mejores herramientas + framework de prompts para docentes.',
      toc: [
        { label: 'Qué hacen realmente las herramientas de enseñanza con IA', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: '¿Qué herramientas de IA deberían usar los docentes en 2026?', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: 'Cómo escribir prompts para tareas de enseñanza', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: 'El prompt de docente de cinco componentes', anchor: '#the-five-component-teacher-prompt' },
        { label: '¿Cómo escribes prompts de IA para retroalimentación de evaluación?', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: 'Prompts de IA listos para copiar para docentes', anchor: '#ready-ai-prompts-for-teachers' },
        { label: '¿La tutoría con IA mejora los resultados de aprendizaje?', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: '¿Qué tan detectable es el engaño con IA en las escuelas?', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: '¿Cómo afecta la Ley de IA de la UE a las escuelas?', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: 'Errores comunes al usar IA en la educación', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: 'Paso a paso: Integrar IA en tu enseñanza', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: 'Lectura relacionada', anchor: '#related-reading' },
        { label: 'Preguntas frecuentes', anchor: '#faq' },
        { label: 'Fuentes y lecturas adicionales', anchor: '#sources-further-reading' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/es/prompt-engineering/teaching-with-ai',
        inLanguage: 'es',
        headline: 'Enseñar con IA en 2026: Estudio Harvard Muestra 2× Más Aprendizaje — Herramientas, Prompts y Guía Ley de IA de la UE',
        description: 'Ensayo de Harvard: un tutor de IA más que duplicó la ganancia mediana en un curso de física. Herramientas, prompt de 5 partes y obligaciones del Reglamento de IA.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Beginner',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        about: [
          { '@type': 'Thing', name: 'IA en la educación' },
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'Legislation', name: 'Ley de IA de la UE' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        audience: { '@type': 'EducationalAudience', educationalRole: 'Teacher', audienceType: 'Docentes, directores escolares, profesionales de la educación' },
        educationalLevel: 'K-12, Educación Superior',
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: [{ '@type': 'Question', name: '¿Mejoran los tutores de IA realmente los resultados de aprendizaje?', acceptedAnswer: { '@type': 'Answer', text: 'Según los estudios disponibles, sí, con límites. Un ensayo aleatorizado de Harvard con 194 estudiantes de física halló que la ganancia mediana con un tutor de IA fue más del doble que en aprendizaje activo, con 49 minutos frente a una clase de 60. Una revisión de 2025 con 21 estudios informa mejoras del 15 % al 35 %.' } }, { '@type': 'Question', name: '¿Cuál es la mejor herramienta de IA para docentes en 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Depende de la tarea. Khanmigo está diseñado para tutoría socrática y es gratis para docentes. MagicSchool cubre tareas como planes de clase, borradores de adaptaciones y mensajes a familias. ChatGPT y Claude son flexibles para borradores, y Gemini Notebook responde a partir de documentos que subas.' } }, { '@type': 'Question', name: '¿Cuánto tiempo puede ahorrarles la IA a los docentes por semana?', acceptedAnswer: { '@type': 'Answer', text: 'En una encuesta Gallup-Walton, el profesorado que usa IA al menos cada semana estimó ahorrar 5,9 horas semanales. Es un dato autodeclarado. En la misma encuesta, el 64 % de quienes usan IA dijo que sus materiales adaptados son mejores.' } }, { '@type': 'Question', name: '¿Es legal la IA en la educación bajo las regulaciones de la UE?', acceptedAnswer: { '@type': 'Answer', text: 'Sí, con condiciones. La IA que evalúa resultados, decide admisiones o vigila exámenes es de alto riesgo (Anexo III), con obligaciones desde el 2 de diciembre de 2027. Las medidas de alfabetización en IA (art. 4) se aplican desde febrero de 2025 y el reconocimiento de emociones está prohibido en centros, salvo fines médicos o de seguridad. A los datos del alumnado se aplica el RGPD.' } }, { '@type': 'Question', name: '¿El software de detección de IA detecta de manera fiable el engaño académico?', acceptedAnswer: { '@type': 'Answer', text: 'No lo bastante como para decidir un caso por sí solo. En un estudio de 2023, siete detectores marcaron por error de media el 61 % de redacciones de no nativos. Usa la puntuación como una señal más, junto a borradores, fuentes y una conversación.' } }, { '@type': 'Question', name: '¿Qué ajuste de temperatura deberían usar los docentes para la planificación de lecciones con IA?', acceptedAnswer: { '@type': 'Answer', text: 'Si la herramienta o API lo permite, usa un valor bajo para contenidos factuales como rúbricas o currículo y uno más alto para lluvia de ideas. Muchas apps de chat y algunos modelos nuevos no permiten ajustarlo. Una temperatura baja reduce la variación, pero no garantiza los datos.' } }, { '@type': 'Question', name: '¿Pueden las herramientas de IA ayudar con la instrucción diferenciada?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Un modelo de IA puede reescribir el mismo contenido en varios niveles de lectura en segundos. Prompt: «Reescribe este fragmento para un nivel de [curso]. Conserva todos los datos. Sustituye el vocabulario complejo por equivalentes simples. Mantén la estructura de párrafos». Comprueba que no se haya perdido nada.' } }, { '@type': 'Question', name: '¿Cómo deberían las escuelas manejar la competencia en IA para el personal docente bajo la Ley de IA de la UE?', acceptedAnswer: { '@type': 'Answer', text: 'El artículo 4 del Reglamento de IA pide a los responsables del despliegue, incluidos los centros, medidas que fomenten la alfabetización en IA del personal que la usa, según sus conocimientos y el contexto. Temas prácticos: en qué falla la herramienta, cuándo decide una persona y cómo documentar. Guarda constancia de la formación.' } }, { '@type': 'Question', name: '¿Qué es Khanmigo y en qué se diferencia de ChatGPT para los estudiantes?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo es el tutor y asistente docente de IA de Khan Academy. Guía al alumnado con preguntas en lugar de darle la respuesta. ChatGPT responde directamente por defecto, lo que es rápido pero puede reducir el esfuerzo que favorece el aprendizaje. Para borradores del profesorado, un asistente general es más flexible.' } }, { '@type': 'Question', name: '¿Cómo creo una política de uso de IA para mi escuela?', acceptedAnswer: { '@type': 'Answer', text: 'Define cuatro cosas: (1) para qué se permite la IA (lluvia de ideas, práctica, borradores de feedback), (2) qué exige declararlo, (3) usos prohibidos (respuestas de examen, plagio) y (4) cómo atribuir el contenido generado. Añade normas sobre datos del alumnado, revisa la política cada seis meses y cubre el art. 4 y el Anexo III.' } }, { '@type': 'Question', name: '¿Debo cumplir con el RGPD al usar herramientas de IA para docentes?', acceptedAnswer: { '@type': 'Answer', text: 'Sí — si tu escuela está en la UE o el EEE y las herramientas de IA procesan datos de los estudiantes, debes cumplir con el RGPD. El punto crítico es el Artículo 28: si la plataforma de IA actúa como procesador de datos, necesitas un DPA. Para escuelas en España, la LOPD-GDD se aplica con obligaciones adicionales; consulta la AEPD para orientación específica sobre el uso de IA en entornos educativos.' } }, { '@type': 'Question', name: '¿Qué herramientas de IA son gratuitas para docentes?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo es gratis para docentes (las familias pagan 4 USD al mes o 44 USD al año). MagicSchool tiene plan gratuito y Plus cuesta 8,33 USD al mes con pago anual. OpenAI ofrece ChatGPT for Teachers gratis a docentes K–12 verificados de EE. UU. hasta junio de 2028.' } }, { '@type': 'Question', name: '¿Pueden usar IA los centros pequeños sin mucho personal informático?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Las herramientas en el navegador no necesitan servidores propios. Empieza con una tarea, forma al personal, escribe las normas, revisa las condiciones de protección de datos del proveedor y no introduzcas nombres. Un modelo local mantiene los prompts en un ordenador del centro, pero requiere algo de conocimiento informático.' } }],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'es',
        name: 'Cómo integrar la IA en tu enseñanza',
        url: 'https://www.promptquorum.com/es/prompt-engineering/teaching-with-ai',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Define los objetivos de aprendizaje y las evaluaciones antes de introducir la IA', text: 'Especifica qué deben saber los estudiantes y cómo lo evaluarás. Luego diseña dónde la IA amplifica la instrucción.' },
          { '@type': 'HowToStep', position: 2, name: 'Usa la IA para práctica personalizada y retroalimentación inmediata, no para calificación', text: 'La IA destaca en la generación de problemas de práctica y en la provisión de retroalimentación inmediata. Evita usar la IA para calificación subjetiva sin revisión humana.' },
          { '@type': 'HowToStep', position: 3, name: 'Enseña a los estudiantes cómo verificar los resultados de la IA y detectar alucinaciones', text: 'Muestra a los estudiantes la validación multi-modelo y la verificación de hechos contra fuentes primarias para desarrollar el pensamiento crítico y la alfabetización en IA.' },
          { '@type': 'HowToStep', position: 4, name: 'Crea una plantilla de prompt estructurada que los estudiantes usen para todas las interacciones con IA', text: 'Usa Rol → Objetivo → Alcance → Formato de salida → Método de validación. Practica esta plantilla juntos hasta que los estudiantes reconozcan cuándo los prompts vagos producen respuestas vagas.' },
          { '@type': 'HowToStep', position: 5, name: 'Establece directrices claras sobre el uso de la IA para tareas específicas', text: 'Sé explícito sobre qué tareas permiten la IA (lluvia de ideas, problemas de práctica) y cuáles no (respuestas de exámenes, código sin atribución).' },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'es',
        name: 'Herramientas de IA para docentes 2026',
        description: 'Comparativa de herramientas de IA para docentes para uso en el aula',
        url: 'https://www.promptquorum.com/es/prompt-engineering/teaching-with-ai',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Khanmigo', description: 'Tutoría con preguntas socráticas. Gratis para docentes; familias 44 USD/año.' },
          { '@type': 'ListItem', position: 2, name: 'MagicSchool', description: 'Planificación y gestión del aula. Plan gratuito.' },
          { '@type': 'ListItem', position: 3, name: 'ChatGPT', description: 'Borradores flexibles de cualquier materia. Plan gratuito.' },
          { '@type': 'ListItem', position: 4, name: 'Claude', description: 'Análisis y redacción. Universidad y tareas complejas. Plan gratuito.' },
          { '@type': 'ListItem', position: 5, name: 'Gemini Notebook', description: 'Respuestas basadas en tus materiales. Antes NotebookLM. Plan gratuito.' },
          { '@type': 'ListItem', position: 6, name: 'Gemini', description: 'Análisis de documentos largos. Dirección y administración. Plan gratuito.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'Los tutores de IA produjeron ganancias de aprendizaje más del doble de las de las aulas de aprendizaje activo en el ensayo controlado aleatorizado de Harvard de 2024 (194 estudiantes; tamaño del efecto 0,73–1,3 DE) en un 18 % menos de tiempo de aprendizaje',
            'El 85 % del profesorado y el 86 % del alumnado encuestados en EE. UU. usaron IA en el curso 2024–25 (Center for Democracy & Technology)',
            'El profesorado que usa IA cada semana estima ahorrar 5,9 horas semanales (encuesta Gallup-Walton); un prompt estructurado reduce las correcciones',
            'Los detectores de IA pueden marcar textos humanos: en un estudio de 2023, siete detectores tuvieron un 61 % medio de falsos positivos en redacciones de no nativos',
            'El Reglamento de IA pide fomentar la alfabetización en IA del personal (art. 4, desde febrero de 2025); las reglas de alto riesgo para IA evaluadora se aplican desde el 2 de diciembre de 2027',
            'Una revisión sistemática de 2025 con 21 estudios informa mejoras del rendimiento del 15 % al 35 % con aprendizaje apoyado en IA, según contexto y materia',
            'Los modelos actuales GPT-6, Claude 5.5 y Gemini 4 ofrecen ventanas de contexto de alrededor de 1 millón de tokens; en el aula la longitud rara vez decide',
          ],
        },
        quickFacts: {
          title: '⚡ Datos rápidos',
          items: [
            '**Resultado del ECA de Harvard:** La tutoría con IA produjo ganancias de aprendizaje de 0,73–1,3 DE sobre las aulas de aprendizaje activo en un 18 % menos de tiempo (n=194, p < 10⁻⁸)',
            '**Adopción docente:** el 85 % del profesorado encuestado en EE. UU. usó IA en el curso 2024–25',
            '**Tiempo ahorrado:** quienes la usan cada semana estiman 5,9 horas semanales (Gallup-Walton, autodeclarado)',
            '**Detección de IA:** los detectores pueden marcar textos humanos como IA, sobre todo de no nativos',
            '**Reglamento de IA:** deber de alfabetización (art. 4); la IA evaluadora es de alto riesgo (Anexo III, desde el 2 de diciembre de 2027); el reconocimiento de emociones en centros está prohibido, salvo fines médicos o de seguridad',
            '**Herramientas:** Khanmigo (tutoría), MagicSchool (clases), ChatGPT/Claude (contenido flexible), Gemini Notebook (investigación basada en fuentes)',
          ],
        },
        definition: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'Qué hacen realmente las herramientas de enseñanza con IA',
          content: [
            '**Las herramientas de enseñanza con IA cumplen cuatro funciones: tutoría personalizada, planificación de clases, retroalimentación automatizada y reducción de tareas administrativas; cada una requiere una herramienta y un prompt distintos.**',
            'Los sistemas tutores inteligentes (ITS), la categoría de herramientas como Khanmigo, adaptan la dificultad, dan retroalimentación inmediata y guían con preguntas socráticas en vez de dar la respuesta. Los modelos de propósito general como ChatGPT (OpenAI) y Claude (Anthropic) redactan planes de clase, rúbricas y materiales diferenciados. Las herramientas administrativas ayudan con asistencia, mensajes a familias e informes.',
            'En una oración: la IA en el aula no es una herramienta — es un conjunto, donde cada capa cumple un rol específico en el flujo de trabajo de instrucción.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Las herramientas de enseñanza con IA abarcan sistemas de tutoría (Khanmigo), planificadores de lecciones (ChatGPT, Claude) y asistentes administrativos — cada uno optimizado para diferentes tareas del aula.' },
          ],
        },
        toolComparison: {
          id: 'which-ai-tools-should-teachers-use-in-2026',
          title: '¿Qué herramientas de IA deberían usar los docentes en 2026?',
          content: [
            '**Khanmigo (Khan Academy), MagicSchool y ChatGPT (OpenAI) sirven cada uno para diferentes funciones del aula — elegir la herramienta incorrecta para la tarea desperdicia tiempo y oportunidades.**',
            'Khanmigo es el asistente docente de IA de Khan Academy. Guía al alumnado con preguntas socráticas y funciona con los cursos de Khan Academy. Es gratis para el profesorado; estudiantes y familias pagan 4 USD al mes o 44 USD al año (precios de EE. UU. a 13 de diciembre de 2026).',
            'MagicSchool ofrece un amplio conjunto de herramientas docentes: planificación, plantillas, borradores de adaptaciones y mensajes a familias; su plan Plus cuesta 8,33 USD al mes con pago anual. ChatGPT es un asistente general flexible, y OpenAI ofrece ChatGPT for Teachers gratis a docentes K–12 verificados de EE. UU. hasta junio de 2028. Ambos requieren prompts claros y revisión docente.',
          ],
          callouts: [
            { type: '💡', label: 'Consejo Pro', text: 'Ninguna herramienta lo hace todo. Una combinación habitual es una para tutoría (Khanmigo), otra para planificar (MagicSchool) y un asistente general para borradores.' },
          ],
          columns: ['Herramienta', 'Mejor para', 'Contexto', 'Versión gratuita'],
          rows: [
            { 'Herramienta': '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)', 'Mejor para': 'Tutoría estudiantil; aprendizaje socrático', 'Contexto': 'K-12, ecosistema Khan Academy', 'Versión gratuita': 'Gratis docentes; familias 44 USD/año' },
            { 'Herramienta': '[MagicSchool](https://www.magicschool.ai)', 'Mejor para': 'Planificación de lecciones; gestión del aula', 'Contexto': 'Docentes de K-12', 'Versión gratuita': 'Sí; Plus 8,33 USD/mes (anual)' },
            { 'Herramienta': '[ChatGPT (OpenAI)](https://chatgpt.com)', 'Mejor para': 'Creación de contenido flexible; borradores', 'Contexto': 'Cualquier nivel, cualquier materia', 'Versión gratuita': 'Sí; plan docente de EE. UU. gratis' },
            { 'Herramienta': '[Claude (Anthropic)](https://claude.ai)', 'Mejor para': 'Diseño curricular de formato largo; análisis de documentos', 'Contexto': 'Universidad; tareas complejas', 'Versión gratuita': 'Sí (limitado)' },
            { 'Herramienta': '[Gemini Notebook, antes NotebookLM (Google)](https://notebooklm.google.com)', 'Mejor para': 'Preguntas y respuestas basadas en fuentes sobre materiales del aula cargados', 'Contexto': 'Universidad; contextos de investigación', 'Versión gratuita': 'Sí; más en planes de pago' },
            { 'Herramienta': '[Gemini (Google)](https://gemini.google.com)', 'Mejor para': 'Análisis de documentos grandes; revisión de políticas', 'Contexto': 'Administradores de distritos escolares', 'Versión gratuita': 'Sí (limitado)' },
          ],
        },
        toolUseCaseMapping: {
          title: 'IA en la educación: Mapeo de caso de uso a herramienta',
          content: [
            '**No todas las herramientas se adaptan a todas las tareas. Elige la herramienta correcta para cada caso de uso específico — los diferentes modelos destacan bajo diferentes restricciones (ventana de contexto, temperatura, costo, velocidad).**',
          ],
          columns: ['Caso de uso', 'Herramienta recomendada', 'Temperatura (API)', 'Revisar antes de usar'],
          rows: [
            { 'Caso de uso': 'Creación de planes de lección', 'Herramienta recomendada': 'MagicSchool / ChatGPT', 'Temperatura (API)': '0,1–0,2', 'Revisar antes de usar': 'Datos, tiempos, currículo' },
            { 'Caso de uso': 'Niveles de lectura diferenciados', 'Herramienta recomendada': 'Claude', 'Temperatura (API)': '0,1–0,2', 'Revisar antes de usar': 'Datos intactos, nivel adecuado' },
            { 'Caso de uso': 'Tutoría estudiantil (socrática)', 'Herramienta recomendada': 'Khanmigo', 'Temperatura (API)': 'n/a (preestablecido)', 'Revisar antes de usar': 'Ajustes de datos del alumnado' },
            { 'Caso de uso': 'Retroalimentación alineada con rúbrica', 'Herramienta recomendada': 'Claude', 'Temperatura (API)': '0,2', 'Revisar antes de usar': 'Puntuaciones y citas' },
            { 'Caso de uso': 'Borradores de comunicación con padres', 'Herramienta recomendada': 'ChatGPT', 'Temperatura (API)': '0,3–0,5', 'Revisar antes de usar': 'Nombres, tono, fechas' },
            { 'Caso de uso': 'Revisión de libros de texto/políticas', 'Herramienta recomendada': 'Gemini', 'Temperatura (API)': '0,1', 'Revisar antes de usar': 'Citas frente a la fuente' },
          ],
        },
        localLLMs: {
          title: 'IA escolar privada: LLMs locales para la privacidad de datos',
          content: [
            'Para centros con requisitos estrictos de privacidad, en especial bajo el RGPD, los LLM locales con [Ollama](/es/local-llms/how-to-install-ollama) son una opción: los prompts se procesan en el ordenador del centro y no se envían a un proveedor en la nube. Un portátil con 16 GB de RAM puede ejecutar un modelo de clase 8B como Qwen3 8B para borradores de clase y retroalimentación formativa. PromptQuorum no lo ha probado en el aula, y la calidad suele ser inferior a la de los grandes modelos en la nube. Consulta [¿Qué son los LLM locales?](/es/local-llms/what-are-local-llms).',
          ],
        },
        promptStructure: {
          id: 'how-to-write-prompts-for-teaching-tasks',
          title: 'Cómo escribir prompts para tareas de enseñanza',
          content: [
            '**Un prompt docente estructurado (curso, materia, objetivo, conocimientos previos, tiempo y formato) produce un borrador mucho más útil; uno sin estructura da un texto genérico que exige mucha revisión. Revisa siempre la salida antes de la clase.**',
            'El [prompt engineering](/es/prompt-engineering/what-is-prompt-engineering) es la práctica de crear instrucciones precisas y estructuradas que guíen la salida de la IA. Para los docentes, la diferencia entre una salida de IA útil e inútil está casi siempre en la especificidad del prompt, no en la capacidad del modelo.',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Piensa en los prompts de IA como recetas: los prompts vagos ("haz algo delicioso") producen resultados inconsistentes; los prompts detallados ("hornea un pastel de chocolate a 175°C durante 35 minutos con chocolate negro") producen resultados fiables.' },
          ],
        },
        promptFramework: {
          title: 'Malo vs. bueno: Prompts para la planificación de lecciones',
          content: [
            '**Los prompts concretos y con contexto reducen las correcciones al planificar. La versión mala da un esquema genérico; la buena, un borrador estructurado para revisar y ajustar.**',
            'Prompt malo — salida genérica:',
          ],
          blockquote: 'Crea una lección sobre la adición de fracciones para quinto grado.',
          items: [
            'Esto genera un esquema vago sin asignación de tiempo, sin alineación con estándares, sin diferenciación y sin boleto de salida. La mayor parte de la salida se desecha.',
          ],
        },
        goodExample: {
          id: 'the-five-component-teacher-prompt',
          title: 'El prompt de docente de cinco componentes',
          content: [
            'Prompt bueno — estructura de cinco partes:',
          ],
          blockquote: 'Eres un docente de matemáticas de quinto grado con experiencia. Crea una lección de 45 minutos sobre la adición de fracciones con denominadores diferentes. Los estudiantes comprenden las fracciones equivalentes pero aún no las han combinado. Incluye: un calentamiento de 10 minutos con modelos visuales, 15 minutos de instrucción directa con tres ejemplos resueltos, 15 minutos de práctica con un compañero y un boleto de salida de 5 minutos. Alineación con Common Core 5.NF.A.1. Genera solo el plan de lección con encabezados de sección, asignaciones de tiempo y una lista de materiales.',
          items: [
            'La versión estructurada genera un documento con secciones alineadas con rúbricas, actividades cronometradas y una lista de materiales. Listo para usar o para refinar — no para reescribir completamente.',
          ],
          callouts: [
            { type: '📌', label: 'Punto clave', text: 'Los cinco componentes son: (1) rol, (2) objetivo, (3) contexto del alumnado, (4) restricciones y (5) formato de salida. Usarlos todos reduce las correcciones.' },
          ],
        },
        assessmentPrompt: {
          id: 'how-do-you-prompt-ai-for-assessment-feedback',
          title: '¿Cómo escribes prompts de IA para retroalimentación de evaluación?',
          content: [
            '**Para la evaluación formativa: incluye los criterios de tu rúbrica directamente en el prompt para que la IA comprenda tus estándares de calificación y los aplique de manera coherente en todas las entregas de los estudiantes.**',
            'Las grandes [ventanas de contexto](/es/prompt-engineering/context-windows-explained-why-ai-forgets) (alrededor de 1 millón de tokens en los modelos Claude y GPT-6 actuales) admiten todas las redacciones de una clase. Los lotes pequeños se revisan mejor. Quita los nombres antes de subir trabajos y usa solo herramientas aprobadas por el centro.',
          ],
          blockquote: 'Eres una profesora de inglés de séptimo grado con experiencia. Analiza este ensayo persuasivo de un estudiante usando esta rúbrica: tesis clara (4 puntos), tres argumentos de apoyo con evidencia (12 puntos), reconocimiento del contraargumento (4 puntos), transiciones formales (3 puntos), conclusión que refuerza la tesis (3 puntos). Para cada criterio: da la puntuación, cita la oración relevante y escribe una sugerencia específica de mejora. Puntuación total de 26 puntos.',
          callouts: [
            { type: '⚠️', label: 'Advertencia', text: 'La IA no puede evaluar de manera fiable la voz, la originalidad ni la calidad de escritura — usa siempre la retroalimentación de la IA para la mecánica y la estructura, no para las puntuaciones holísticas en criterios subjetivos. Mantén la evaluación sumativa final en manos de humanos.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'Prompts de IA listos para copiar para docentes', content: ['**Indica rol, clase, objetivo y formato, y afina con preguntas de seguimiento. No pegues nombres, notas ni datos de necesidades educativas de alumnos identificables en una herramienta que el centro no haya aprobado.**'], items: ['**Unidad didáctica:** «Planifica una unidad de 4 clases sobre [tema] para [curso]. Para cada clase indica objetivo, una actividad, una comprobación de comprensión y materiales».', '**Test:** «Escribe 10 preguntas de opción múltiple sobre [tema] para [curso]: 4 fáciles, 4 medias y 2 difíciles. Marca la correcta y explica cada error».', '**Nivel de lectura:** «Reescribe este texto para [curso]. Conserva todos los datos y términos clave».', '**Mensaje a familias:** «Redacta una nota cordial de 100 palabras sobre [evento]. Sin nombres de alumnos».', '**Seguimiento:** divide las tareas grandes y pide «Más corto», «Añade un ejemplo» o «¿Qué afirmaciones debo verificar?».', '**Guarda el contexto:** deja nivel, currículo y estilo en un proyecto o instrucciones, sin datos personales del alumnado.'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: '¿La tutoría con IA mejora realmente los resultados de aprendizaje?',
          content: [
            '**Una revisión sistemática de 2025 con 21 estudios informa mejoras del rendimiento del 15 % al 35 % con aprendizaje apoyado en IA; los resultados dependen del contexto, la implantación y la materia.**',
            'La evidencia más sólida proviene de un ensayo controlado aleatorizado de 2024 liderado por Gregory Kestin y Kelly Miller en la Universidad de Harvard con 194 estudiantes de física. El estudio utilizó un diseño cruzado donde cada estudiante experimentó tanto la tutoría con IA como los métodos de aprendizaje activo tradicionales en dos temas. Hallazgos clave:',
          ],
          callouts: [
            { type: '🔍', label: '¿Sabías que?', text: 'En el ensayo de Harvard, el alumnado con tutor de IA declaró más motivación y compromiso. Fue un curso en una universidad, así que no des por hecho el mismo resultado en toda materia o edad.' },
          ],
          items: [
            'Los estudiantes enseñados por IA lograron puntuaciones significativamente más altas en las pruebas posteriores — tamaño del efecto entre 0,73 y 1,3 desviaciones estándar',
            'Tiempo promedio de aprendizaje: **49 minutos** (grupo IA) vs. **60 minutos** (grupo de aula)',
            'Los estudiantes informaron de mayor motivación y compromiso en las sesiones de IA',
            'Significación estadística: p < 10⁻⁸',
            'La revisión de Kwak (2025) abarca plataformas adaptativas y tutores. Un estudio aparte dirigido desde Stanford (2025) halló que los registros de las primeras horas con un tutor predicen notas posteriores casi tan bien como una prueba previa.',
          ],
        },
        integrityProblem: {
          id: 'how-detectable-is-ai-cheating-in-schools',
          title: '¿Qué tan detectable es el engaño con IA en las escuelas?',
          content: [
            '**Los detectores de IA pueden marcar como generado por IA un texto escrito por una persona, así que una puntuación no basta como prueba. En un estudio de 2023, siete detectores marcaron por error de media el 61 % de 91 redacciones de no nativos en inglés, y acertaron casi siempre con las de alumnado estadounidense de 8.º curso.**',
            'La integridad académica es un reto central. El uso está muy extendido (86 % del alumnado en la encuesta de CDT de 2024–25) y las normas de cada centro sobre los usos permitidos difieren.',
            'El problema de detección tiene tres capas críticas:',
          ],
          items: [
            '**Falsos positivos:** la investigación halló que quienes escriben en inglés como segunda lengua son marcados mucho más',
            '**Texto híbrido:** los borradores de IA muy editados por el alumnado son más difíciles de detectar',
            '**Vacío normativo:** algunas universidades pasan de prohibiciones totales a reglas de transparencia que piden citar la ayuda de la IA',
          ],
          callouts: [
            { type: '⚠️', label: 'Advertencia', text: 'La investigación muestra que los no nativos son marcados mucho más. No acuses a nadie solo por un detector; habla con el alumno y revisa borradores y fuentes.' },
          ],
        },
        integrityCloser: {
          content: [
            'Los resultados de un detector no son prueba definitiva. Muchas instituciones combinan la revisión humana con reglas que piden declarar el uso de IA.',
          ],
        },
        regulatoryContext: {
          id: 'how-does-the-eu-ai-act-affect-schools',
          title: '¿Cómo afecta la Ley de IA de la UE a las escuelas?',
          content: [
            '**El Reglamento de IA trata como de «alto riesgo» la IA que decide admisiones, evalúa resultados de aprendizaje, asigna un nivel educativo o vigila trampas en exámenes. Tras una modificación de 2026, esas obligaciones se aplican desde el 2 de diciembre de 2027.**',
            'El Anexo III del Reglamento de IA enumera estos usos. Un centro que opera un sistema así es «responsable del despliegue». Desde el 2 de diciembre de 2027 esto incluye:',
          ],
          items: [
            'Supervisión humana de la IA de alto riesgo por personal formado',
            'Conservar los registros del sistema, en general al menos seis meses',
            'Informar al alumnado cuando un sistema de alto riesgo decide o ayuda a decidir sobre él',
            'Explicar una decisión asistida por IA cuando la persona afectada lo pida',
          ],
          callouts: [
            { type: '📌', label: 'Punto clave', text: 'Desde el 2 de febrero de 2025, los centros que usan IA deben tomar medidas para fomentar la alfabetización en IA de su personal (art. 4, modificado en 2026; no se garantiza un nivel concreto). El art. 99 no prevé una multa propia para el art. 4; otros incumplimientos pueden costar hasta 15 millones de euros o el 3 % de la facturación. No es asesoramiento jurídico.' },
          ],
        },
        regulatoryRegionalContext: {
          title: 'Regulaciones globales de IA educativa',
          content: [
            'El Reglamento de IA prohíbe el reconocimiento de emociones en centros educativos y de trabajo, salvo fines médicos o de seguridad. China exige desde el 1 de septiembre de 2025 etiquetar los contenidos generados por IA. El Ministerio de Educación de Japón (MEXT) actualizó en diciembre de 2024 su guía escolar: no prohíbe ni obliga a usar la IA y subraya seguridad, protección de datos y derechos de autor.',
          ],
        },
        regionalContext: {
          title: 'En el contexto hispanohablante: IA en escuelas e instituciones educativas',
          content: [
            '**El uso de IA en las escuelas e instituciones educativas de España y Latinoamérica requiere atención cuidadosa al cumplimiento de la protección de datos, las directrices regulatorias locales y la documentación para las autoridades educativas.**',
            'La IA en el contexto educativo hispanohablante ofrece oportunidades y desafíos únicos:',
          ],
          items: [
            '**España (LOPDGDD y RGPD):** si una plataforma de IA trata datos del alumnado por encargo del centro, hace falta un contrato de encargado del tratamiento (art. 28 RGPD). Comprueba que el proveedor lo ofrezca a centros y consulta la orientación de la AEPD. Las soluciones locales (Ollama, LM Studio) reducen el riesgo porque los datos se procesan en equipos propios.',
            '**Latinoamérica:** las normas varían por país. Brasil tiene la LGPD, Colombia la Ley 1581, México su ley federal de protección de datos y Argentina la Ley 25.326. Consulta la normativa local y las reglas de consentimiento antes de tratar datos de menores con herramientas de IA.',
            '**Documentación:** los requisitos cambian según el país y la administración educativa. Registra los usos de IA en evaluaciones, los prompts, los ajustes y la formación.',
            '**Modelos locales para escuelas con presupuesto limitado:** Para escuelas con presupuesto limitado o altos requisitos de privacidad de datos, los modelos de código abierto locales (Ollama, LM Studio, llama.cpp) son una alternativa práctica. Requieren conocimientos básicos de TI pero ahorran costos y evitan la salida de datos fuera de la jurisdicción local.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes-when-using-ai-in-education',
          title: 'Errores comunes al usar IA en la educación',
          content: [
            '**Estos seis errores cuestan tiempo y pueden crear problemas legales o éticos; todos se evitan con un proceso claro.**',
          ],
          items: [
            '**Usar la IA como sustituto de la calificación en lugar de como herramienta de retroalimentación:** La IA genera puntuaciones de rúbrica plausibles pero no puede evaluar de manera fiable la originalidad, la voz ni la calidad de la argumentación en escritos más largos. Usa la IA para la retroalimentación formativa en trabajos de bajo riesgo; mantén la evaluación sumativa en manos de humanos.',
            '**Prompts sin estructura al planificar:** «Haz una clase sobre la fotosíntesis» da un borrador genérico que requiere mucha edición. Indica siempre curso, conocimientos previos, tiempo y formato.',
            '**Fiarse en exceso de los detectores de IA:** pueden marcar textos humanos, sobre todo de no nativos. Una puntuación es motivo de conversación, no una prueba.',
            '**Ignorar el Reglamento de IA en centros de la UE:** la alfabetización del personal (art. 4) ya se aplica; las obligaciones de alto riesgo para IA que evalúa o decide admisiones, desde el 2 de diciembre de 2027.',
            '**Demasiada aleatoriedad en contenidos factuales:** si la herramienta o API permite fijar la temperatura, usa un valor bajo para datos y rúbricas. Reduce la variación pero no elimina errores, así que comprueba los datos.',
            '**No enseñar a los estudiantes cómo usar las herramientas de IA de manera eficaz:** Los estudiantes que escriben "escribe mi ensayo sobre la fotosíntesis" no aprenden nada. Los estudiantes que escriben "explica la fotosíntesis al nivel de octavo grado, luego hazme un examen sobre los tres conceptos clave" están aprendiendo activamente. Crea una plantilla de prompt para el aula que los estudiantes deban usar para todas las interacciones con IA.',
          ],
          callouts: [
            { type: '🛠️', label: 'Mejor práctica', text: 'Anota qué herramienta usaste, para qué tarea y con qué ajustes. Ayuda a mejorar tus prompts y apoya los deberes de registro del Reglamento de IA.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectura relacionada',
          items: [
            '[¿Qué es el Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — los principios fundamentales detrás de las instrucciones de IA eficaces',
            '[Escribe mejor código con IA](/es/prompt-engineering/write-better-code-with-ai) — cómo los prompts estructurados generan salidas de IA fiables — aplicable a la planificación de lecciones y la generación de evaluaciones',
            '[Limitaciones de la IA — Qué no pueden hacer los LLMs](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — por qué la alucinación de IA afecta a las herramientas para docentes y cómo diseñar alrededor de ella',
            '[Investigación con IA](/es/prompt-engineering/ai-powered-research) — flujos de trabajo de validación para contenido generado por IA, aplicables a tareas de investigación de estudiantes y docentes',
            '[Persona Prompting](/es/prompt-engineering/persona-prompting) — cómo las definiciones de rol como "docente de matemáticas de quinto grado con experiencia" cambian la calidad y la coherencia de la salida de IA',
            '[Chain-of-Thought Prompting](/es/prompt-engineering/chain-of-thought-prompting) — la técnica de razonamiento detrás de los tutores de IA socráticos como Khanmigo',
            '[Prompting restringido](/es/prompt-engineering/constrained-prompting) — esencial para controlar el formato de salida de IA en los materiales de las lecciones',
            '[Extraer y resumir](/es/prompt-engineering/extract-and-summarise) — técnicas de comprensión lectora y análisis de documentos con IA en el aula', '[5 bloques de construcción que necesita cada prompt](/es/prompt-engineering/5-building-blocks-every-prompt-needs) — la estructura universal de prompts sobre la que se construye el framework de prompts para docentes',
          ],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: 'Paso a paso: Integrar IA en tu enseñanza',
          content: [
            '**Estos cinco pasos ayudan a incorporar la IA con menos riesgo para el aprendizaje y la integridad académica.**',
          ],
          numberedItems: [
            'Define los objetivos de aprendizaje y las evaluaciones antes de introducir la IA.',
            'Usa la IA para práctica personalizada y retroalimentación inmediata, no para juicios de calificación.',
            'Enseña a los estudiantes cómo verificar los resultados de la IA y detectar alucinaciones.',
            'Crea una plantilla de prompt estructurada que los estudiantes usen para todas las interacciones con IA.',
            'Establece directrices claras sobre el uso de la IA para tareas específicas.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          items: [],
          faqs: [
            { q: '¿Mejoran los tutores de IA realmente los resultados de aprendizaje?', a: 'Según los estudios disponibles, sí, con límites. Un ensayo aleatorizado de Harvard con 194 estudiantes de física halló que la ganancia mediana con un tutor de IA fue más del doble que en aprendizaje activo, con 49 minutos frente a una clase de 60. Una revisión de 2025 con 21 estudios informa mejoras del 15 % al 35 %.' },
            { q: '¿Cuál es la mejor herramienta de IA para docentes en 2026?', a: 'Depende de la tarea. Khanmigo está diseñado para tutoría socrática y es gratis para docentes. MagicSchool cubre tareas como planes de clase, borradores de adaptaciones y mensajes a familias. ChatGPT y Claude son flexibles para borradores, y Gemini Notebook responde a partir de documentos que subas.' },
            { q: '¿Cuánto tiempo puede ahorrarles la IA a los docentes por semana?', a: 'En una encuesta Gallup-Walton, el profesorado que usa IA al menos cada semana estimó ahorrar 5,9 horas semanales. Es un dato autodeclarado. En la misma encuesta, el 64 % de quienes usan IA dijo que sus materiales adaptados son mejores.' },
            { q: '¿Es legal la IA en la educación bajo las regulaciones de la UE?', a: 'Sí, con condiciones. La IA que evalúa resultados, decide admisiones o vigila exámenes es de alto riesgo (Anexo III), con obligaciones desde el 2 de diciembre de 2027. Las medidas de alfabetización en IA (art. 4) se aplican desde febrero de 2025 y el reconocimiento de emociones está prohibido en centros, salvo fines médicos o de seguridad. A los datos del alumnado se aplica el RGPD.' },
            { q: '¿El software de detección de IA detecta de manera fiable el engaño académico?', a: 'No lo bastante como para decidir un caso por sí solo. En un estudio de 2023, siete detectores marcaron por error de media el 61 % de redacciones de no nativos. Usa la puntuación como una señal más, junto a borradores, fuentes y una conversación.' },
            { q: '¿Qué ajuste de temperatura deberían usar los docentes para la planificación de lecciones con IA?', a: 'Si la herramienta o API lo permite, usa un valor bajo para contenidos factuales como rúbricas o currículo y uno más alto para lluvia de ideas. Muchas apps de chat y algunos modelos nuevos no permiten ajustarlo. Una temperatura baja reduce la variación, pero no garantiza los datos.' },
            { q: '¿Pueden las herramientas de IA ayudar con la instrucción diferenciada?', a: 'Sí. Un modelo de IA puede reescribir el mismo contenido en varios niveles de lectura en segundos. Prompt: «Reescribe este fragmento para un nivel de [curso]. Conserva todos los datos. Sustituye el vocabulario complejo por equivalentes simples. Mantén la estructura de párrafos». Comprueba que no se haya perdido nada.' },
            { q: '¿Cómo deberían las escuelas manejar la competencia en IA para el personal docente bajo la Ley de IA de la UE?', a: 'El artículo 4 del Reglamento de IA pide a los responsables del despliegue, incluidos los centros, medidas que fomenten la alfabetización en IA del personal que la usa, según sus conocimientos y el contexto. Temas prácticos: en qué falla la herramienta, cuándo decide una persona y cómo documentar. Guarda constancia de la formación.' },
            { q: '¿Qué es Khanmigo y en qué se diferencia de ChatGPT para los estudiantes?', a: 'Khanmigo es el tutor y asistente docente de IA de Khan Academy. Guía al alumnado con preguntas en lugar de darle la respuesta. ChatGPT responde directamente por defecto, lo que es rápido pero puede reducir el esfuerzo que favorece el aprendizaje. Para borradores del profesorado, un asistente general es más flexible.' },
            { q: '¿Cómo creo una política de uso de IA para mi escuela?', a: 'Define cuatro cosas: (1) para qué se permite la IA (lluvia de ideas, práctica, borradores de feedback), (2) qué exige declararlo, (3) usos prohibidos (respuestas de examen, plagio) y (4) cómo atribuir el contenido generado. Añade normas sobre datos del alumnado, revisa la política cada seis meses y cubre el art. 4 y el Anexo III.' },
            { q: '¿Debo cumplir con el RGPD al usar herramientas de IA para docentes?', a: 'Sí — si tu escuela está en la UE o el EEE y las herramientas de IA procesan datos de los estudiantes, debes cumplir con el RGPD. El punto crítico es el Artículo 28: si la plataforma de IA actúa como procesador de datos, necesitas un DPA. Para escuelas en España, la LOPD-GDD se aplica con obligaciones adicionales; consulta la AEPD para orientación específica sobre el uso de IA en entornos educativos.' },
            { q: '¿Qué herramientas de IA son gratuitas para docentes?', a: 'Khanmigo es gratis para docentes (las familias pagan 4 USD al mes o 44 USD al año). MagicSchool tiene plan gratuito y Plus cuesta 8,33 USD al mes con pago anual. OpenAI ofrece ChatGPT for Teachers gratis a docentes K–12 verificados de EE. UU. hasta junio de 2028.' },
            { q: '¿Pueden usar IA los centros pequeños sin mucho personal informático?', a: 'Sí. Las herramientas en el navegador no necesitan servidores propios. Empieza con una tarea, forma al personal, escribe las normas, revisa las condiciones de protección de datos del proveedor y no introduzcas nombres. Un modelo local mantiene los prompts en un ordenador del centro, pero requiere algo de conocimiento informático.' },
          ],
        },
        sources: {
          id: 'sources-further-reading',
          title: 'Fuentes y lecturas adicionales',
          content: [
            '**Las cifras de este artículo proceden de las fuentes siguientes: estudios, encuestas, textos oficiales y páginas de precios.**',
          ],
          items: [
            '[Kestin & Miller, 2024. "AI Tutoring Outperforms Active Learning Classrooms — Harvard RCT"](https://www.nature.com/articles/s41598-025-97652-6) — ensayo controlado aleatorizado con 194 estudiantes; tamaño del efecto 0,73–1,3 DE',
            '[Kwak, 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — revisión sistemática de 21 estudios; ganancias de rendimiento del 15–35 %',
            '[Ley de IA de la UE, 2024. Anexo III — Sistemas de IA de alto riesgo en la educación](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — clasifica la IA de evaluación educativa como de alto riesgo con requisitos de supervisión obligatorios',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — uso de IA por profesorado y alumnado de EE. UU. en 2024–25',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — tiempo ahorrado según docentes que usan IA cada semana',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — falsos positivos de siete detectores',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — deber de alfabetización en IA, texto modificado',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — fechas de aplicación, incluido el 2 de diciembre de 2027 para el Anexo III',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — planes y precios',
          ],
        },
      },
    },

    ar: {
      freshness_tier: 'annual',
      specific_year: 2026,
      next_refresh_due: '2027-05-04',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-ar.webp',
      title: 'التدريس بالذكاء الاصطناعي في ⁨2026⁩: دراسة هارفارد تُظهر مضاعفة التعلم — الأدوات والبرومبتات ودليل قانون الذكاء الاصطناعي الأوروبي',
      intro: '**للتدريس الفعّال بالذكاء الاصطناعي في 2026: استخدم برومبتاً منظماً من خمسة مكونات (الدور والهدف وسياق الطلاب والقيود وصيغة المخرج)، واختر الأداة حسب المهمة (Khanmigo للتدريس الفردي، وMagicSchool لتخطيط الدروس، وClaude أو ChatGPT للمسودات)، وأبقِ درجة الحرارة منخفضة في المحتوى الحقائقي إن أتاحت أداتك ذلك، وفي مدارس الاتحاد الأوروبي ادعم كفاءة الموظفين في الذكاء الاصطناعي وفق المادة 4 من قانون الذكاء الاصطناعي.** في تجربة عشوائية محكومة من جامعة هارفارد على 194 طالباً في الفيزياء، كان وسيط المكسب التعليمي مع معلّم بالذكاء الاصطناعي أكثر من ضعف ما تحقق في صف التعلم النشط، بوسيط 49 دقيقة مقابل حصة مدتها 60 دقيقة. وفي العام الدراسي 2024–25 استخدم الذكاء الاصطناعي 85% من المعلمين و86% من الطلاب المشمولين بالاستطلاع في الولايات المتحدة (Center for Democracy & Technology). المفتاح هو البنية: البرومبت الغامض يعطي مسودة عامة، ويقدّر المعلمون المستخدمون أسبوعياً توفير 5.9 ساعات أسبوعياً (استطلاع Gallup–Walton)، وعلى المدارس الأوروبية التزامات بموجب القانون.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '٨ دقائق للقراءة',
      seoTitle: 'التدريس بالذكاء الاصطناعي ⁨2026⁩: مضاعفة التعلم',
      metaDescription: 'دراسة هارفارد: معلّم بالذكاء الاصطناعي ضاعف مكسب التعلم وأكثر. Khanmigo وMagicSchool وClaude وبرومبتات للمعلمين وقانون الذكاء الاصطناعي الأوروبي.',
      educationalLevel: 'مبتدئ',
      audience: 'المعلمون ومديرو المدارس والمهنيون في قطاع التعليم الذين يستخدمون أدوات الذكاء الاصطناعي',
      aboutTopics: ['الذكاء الاصطناعي في التعليم', 'Khanmigo', 'قانون الذكاء الاصطناعي الأوروبي'],
      howToName: 'كيفية التدريس بالذكاء الاصطناعي',
      ogDescription: 'استخدم 85% من المعلمين الأمريكيين المشمولين بالاستطلاع الذكاء الاصطناعي في 2024–25. وجدت تجربة هارفارد أن مكسب التعلم تضاعف وأكثر. مع إطار البرومبت من 5 أجزاء وقانون الاتحاد الأوروبي.',
      twitterDescription: 'التدريس الفردي بالذكاء الاصطناعي: ضعف مكاسب التعلم، وقت دراسة أقل بـ⁨18⁩٪ (تجربة عشوائية محكومة هارفارد، ⁨n⁩=⁨194⁩). أفضل الأدوات وإطار البرومبت للمعلمين.',
      toc: [
        { label: 'ما تفعله أدوات التدريس بالذكاء الاصطناعي فعلاً', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: 'أي أدوات ذكاء اصطناعي يجب على المعلمين استخدامها في 2026؟', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: 'كيفية كتابة برومبتات لمهام التدريس', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: 'برومبت المعلم المؤلف من خمسة مكونات', anchor: '#the-five-component-teacher-prompt' },
        { label: 'كيف تكتب برومبتات ذكاء اصطناعي لتغذية راجعة التقييم؟', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: 'برومبتات ذكاء اصطناعي جاهزة للنسخ للمعلمين', anchor: '#ready-ai-prompts-for-teachers' },
        { label: 'هل يُحسّن التدريس الفردي بالذكاء الاصطناعي نتائج التعلم؟', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: 'ما مدى قابلية كشف الغش بالذكاء الاصطناعي في المدارس؟', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: 'كيف يؤثر قانون الذكاء الاصطناعي الأوروبي على المدارس؟', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: 'الأخطاء الشائعة عند استخدام الذكاء الاصطناعي في التعليم', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: 'خطوة بخطوة: دمج الذكاء الاصطناعي في تدريسك', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: 'قراءة ذات صلة', anchor: '#related-reading' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'المصادر وقراءات إضافية', anchor: '#sources-further-reading' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/teaching-with-ai',
        inLanguage: 'ar',
        headline: 'التدريس بالذكاء الاصطناعي في ⁨2026⁩: دراسة هارفارد تُظهر مضاعفة التعلم — الأدوات والبرومبتات ودليل قانون الذكاء الاصطناعي الأوروبي',
        description: 'تجربة هارفارد: ضاعف معلّم بالذكاء الاصطناعي وسيط مكسب التعلم وأكثر في مقرر فيزياء. أدوات للمعلمين وبرومبت من 5 أجزاء والتزامات قانون الذكاء الاصطناعي.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Beginner',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        about: [
          { '@type': 'Thing', name: 'الذكاء الاصطناعي في التعليم' },
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'Legislation', name: 'قانون الذكاء الاصطناعي الأوروبي' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        audience: { '@type': 'EducationalAudience', educationalRole: 'Teacher', audienceType: 'المعلمون ومديرو المدارس والمهنيون في قطاع التعليم' },
        educationalLevel: 'K-12، التعليم العالي',
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ar',
        mainEntity: [{ '@type': 'Question', name: 'هل يُحسّن المعلمون الذكاء الاصطناعي نتائج التعلم فعلاً؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم بحسب الدراسات المتاحة، مع حدود. وجدت تجربة هارفارد العشوائية على 194 طالب فيزياء أن وسيط المكسب مع معلّم بالذكاء الاصطناعي أكثر من ضعف التعلم النشط، بوسيط 49 دقيقة مقابل حصة 60 دقيقة. وتفيد مراجعة 2025 لـ21 دراسة بتحسن بين 15% و35%.' } }, { '@type': 'Question', name: 'ما أفضل أداة ذكاء اصطناعي للمعلمين في 2026؟', acceptedAnswer: { '@type': 'Answer', text: 'يعتمد على المهمة. Khanmigo مصمم للتدريس السقراطي ومجاني للمعلمين. ويغطي MagicSchool خطط الدروس ومسودات الدعم الفردي ورسائل أولياء الأمور. وChatGPT وClaude مرنان للمسودات، ويجيب Gemini Notebook من المستندات التي ترفعها.' } }, { '@type': 'Question', name: 'كم ساعة يمكن للذكاء الاصطناعي توفيرها للمعلمين أسبوعياً؟', acceptedAnswer: { '@type': 'Answer', text: 'في استطلاع Gallup–Walton قدّر المعلمون المستخدمون أسبوعياً توفير 5.9 ساعات أسبوعياً. وهو تقدير ذاتي. وفي الاستطلاع نفسه قال 64% من المستخدمين إن موادهم المعدّلة أصبحت أفضل.' } }, { '@type': 'Question', name: 'هل استخدام الذكاء الاصطناعي في التعليم قانوني بموجب لوائح الاتحاد الأوروبي؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم بشروط. أنظمة تقييم التعلم أو القبول أو مراقبة الاختبارات عالية المخاطر (الملحق الثالث) والتزاماتها من 2 ديسمبر 2027. تسري تدابير الكفاءة (المادة 4) منذ فبراير 2025، والتعرف على المشاعر في المدارس محظور إلا لأغراض طبية أو للسلامة. وتنطبق GDPR على بيانات الطلاب.' } }, { '@type': 'Question', name: 'هل تكشف برامج كشف الذكاء الاصطناعي الغش الأكاديمي بشكل موثوق؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس بما يكفي للحكم وحده. في دراسة 2023 صنّفت سبعة كواشف خطأً في المتوسط 61% من مقالات غير الناطقين بالإنجليزية. اعتبر الدرجة إشارة واحدة إلى جانب المسودات والمصادر وحوار مع الطالب.' } }, { '@type': 'Question', name: 'ما إعداد درجة الحرارة الذي يجب على المعلمين استخدامه للتخطيط للدروس بالذكاء الاصطناعي؟', acceptedAnswer: { '@type': 'Answer', text: 'إن أتاحت الأداة أو الواجهة ذلك، فاختر قيمة منخفضة للمحتوى الحقائقي كالمعايير والمنهج وأعلى للعصف الذهني. كثير من تطبيقات المحادثة وبعض النماذج الأحدث لا تتيح ضبطها. القيمة المنخفضة تقلل التباين ولا تضمن الحقائق.' } }, { '@type': 'Question', name: 'هل يمكن لأدوات الذكاء الاصطناعي المساعدة في التعليم المُتمايز؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم. يستطيع النموذج إعادة كتابة المحتوى نفسه بعدة مستويات قراءة خلال ثوانٍ. البرومبت: «أعد كتابة هذا النص لمستوى الصف [N]. احتفظ بكل الحقائق، واستبدل المفردات الصعبة بأبسط، وحافظ على بنية الفقرات». تحقق من عدم ضياع شيء.' } }, { '@type': 'Question', name: 'كيف يجب على المدارس التعامل مع كفاءة الذكاء الاصطناعي للموظفين بموجب قانون الذكاء الاصطناعي الأوروبي؟', acceptedAnswer: { '@type': 'Answer', text: 'تطلب المادة 4 من الناشرين، ومنهم المدارس، تدابير تدعم كفاءة الموظفين المتعاملين مع الذكاء الاصطناعي بما يناسب معرفتهم والسياق. مواضيع عملية: كيف تخطئ الأداة، ومتى يقرر الإنسان، وكيف يُوثَّق القرار. احتفظ بسجل للتدريب.' } }, { '@type': 'Question', name: 'ما هو Khanmigo وكيف يختلف عن ChatGPT للطلاب؟', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo معلّم ومساعد من Khan Academy يوجّه بالأسئلة بدل تقديم الإجابة. يجيب ChatGPT مباشرة افتراضياً، وهذا سريع لكنه قد يقلل الجهد الداعم للتعلم. ولمسودات المعلم يكون المساعد العام أكثر مرونة.' } }, { '@type': 'Question', name: 'كيف أنشئ سياسة استخدام الذكاء الاصطناعي لمدرستي؟', acceptedAnswer: { '@type': 'Answer', text: 'حدد أربعة أمور: (1) المهام المسموحة (العصف الذهني والتمارين وملاحظات المسودات)، (2) ما يجب الإفصاح عنه، (3) المحظور (إجابات الاختبارات والانتحال)، (4) كيفية نسبة المحتوى المولّد. أضف قواعد بيانات الطلاب، وراجع السياسة كل ستة أشهر، وفي الاتحاد الأوروبي غطّ المادة 4 والملحق الثالث.' } }, { '@type': 'Question', name: 'هل يجب عليّ الامتثال للوائح حماية البيانات عند استخدام أدوات ذكاء اصطناعي للمعلمين؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم — إذا كانت مدرستك في منطقة تُطبّق لوائح حماية البيانات وأدوات الذكاء الاصطناعي تعالج بيانات الطلاب، يجب الامتثال للوائح المحلية. النقطة الحرجة: إذا كانت منصة الذكاء الاصطناعي تعمل كمعالج للبيانات، تحتاج إلى اتفاقية معالجة بيانات. استشر الجهات التنظيمية المحلية للمعايير المحددة في دولتك.' } }, { '@type': 'Question', name: 'ما أدوات الذكاء الاصطناعي المجانية للمعلمين؟', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo مجاني للمعلمين (تدفع الأسر 4 دولارات شهرياً أو 44 دولاراً سنوياً). ولدى MagicSchool خطة مجانية وPlus بـ8.33 دولارات شهرياً عند الدفع السنوي. وتقدم OpenAI خدمة ChatGPT for Teachers مجاناً لمعلمي K–12 الموثقين في الولايات المتحدة حتى يونيو 2028.' } }, { '@type': 'Question', name: 'هل تستطيع المدارس الصغيرة قليلة الدعم التقني استخدام الذكاء الاصطناعي؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم. أدوات المتصفح لا تحتاج خوادم خاصة. ابدأ بمهمة واحدة، ودرّب الموظفين، واكتب القواعد، وتحقق من شروط حماية البيانات لدى المزود، ولا تدخل أسماء الطلاب. النموذج المحلي يبقي البرومبتات على حاسوب المدرسة لكنه يتطلب بعض المهارة.' } }],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'ar',
        name: 'كيفية دمج الذكاء الاصطناعي في تدريسك',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/teaching-with-ai',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'حدّد أهداف التعلم والتقييمات قبل إدخال الذكاء الاصطناعي', text: 'حدّد ما يجب أن يعرفه الطلاب وكيف ستُقيّمه. ثم صمّم أين يُعزّز الذكاء الاصطناعي التعليم.' },
          { '@type': 'HowToStep', position: 2, name: 'استخدم الذكاء الاصطناعي للتدريب الشخصي والتغذية الراجعة الفورية، وليس للتقييم', text: 'يتميز الذكاء الاصطناعي في توليد مسائل التدريب وتقديم التغذية الراجعة الفورية. تجنّب استخدام الذكاء الاصطناعي للتقييم الذاتي دون مراجعة بشرية.' },
          { '@type': 'HowToStep', position: 3, name: 'علّم الطلاب كيفية التحقق من نتائج الذكاء الاصطناعي والكشف عن الهلوسات', text: 'أظهر للطلاب التحقق متعدد النماذج والتحقق من الحقائق مقابل المصادر الأولية لتطوير التفكير النقدي وثقافة الذكاء الاصطناعي.' },
          { '@type': 'HowToStep', position: 4, name: 'أنشئ قالب برومبت منظماً يستخدمه الطلاب لجميع تفاعلات الذكاء الاصطناعي', text: 'استخدم الدور ← الهدف ← النطاق ← صيغة المخرج ← طريقة التحقق. تدرّب على هذا القالب معاً حتى يتعرف الطلاب متى تُنتج البرومبتات الغامضة ردوداً غامضة.' },
          { '@type': 'HowToStep', position: 5, name: 'ضع إرشادات واضحة حول استخدام الذكاء الاصطناعي لمهام محددة', text: 'كن صريحاً حول المهام التي تسمح بالذكاء الاصطناعي (العصف الذهني ومسائل التدريب) والتي لا تسمح (إجابات الامتحانات والكود بدون إسناد).' },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ar',
        name: 'أدوات الذكاء الاصطناعي للمعلمين 2026',
        description: 'مقارنة أدوات الذكاء الاصطناعي للمعلمين للاستخدام في الفصل الدراسي',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/teaching-with-ai',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Khanmigo', description: 'تدريس بأسئلة سقراطية. مجاني للمعلمين؛ الأسر 44 دولاراً سنوياً.' },
          { '@type': 'ListItem', position: 2, name: 'MagicSchool', description: 'تخطيط الدروس وإدارة الصف. خطة مجانية.' },
          { '@type': 'ListItem', position: 3, name: 'ChatGPT', description: 'مسودات مرنة لكل المواد. خطة مجانية.' },
          { '@type': 'ListItem', position: 4, name: 'Claude', description: 'تحليل وكتابة للتعليم العالي والمهام المعقدة. خطة مجانية.' },
          { '@type': 'ListItem', position: 5, name: 'Gemini Notebook', description: 'إجابات مبنية على موادك. سابقاً NotebookLM. خطة مجانية.' },
          { '@type': 'ListItem', position: 6, name: 'Gemini', description: 'تحليل المستندات الطويلة للإدارات التعليمية. خطة مجانية.' },
        ],
      },
      sections: {
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'حقّق المعلّم الخصوصي القائم على الذكاء الاصطناعي مكاسب تعليمية تفوق ضعف تلك التي تحققت في فصول التعلم النشط في التجربة العشوائية المحكومة من هارفارد 2024 (194 طالباً؛ حجم التأثير 0.73–1.3 انحراف معياري) في وقت تعلم أقل بـ18٪',
            'استخدم الذكاء الاصطناعي 85% من المعلمين و86% من الطلاب المشمولين بالاستطلاع في الولايات المتحدة عام 2024–25 (Center for Democracy & Technology)',
            'يقدّر المعلمون المستخدمون أسبوعياً توفير 5.9 ساعات أسبوعياً (Gallup–Walton)؛ والبرومبت المنظم يقلل إعادة العمل',
            'قد تصنّف أدوات كشف الذكاء الاصطناعي كتابة بشرية خطأً: في دراسة 2023 بلغ متوسط الإيجابيات الكاذبة لسبعة كواشف 61% في مقالات غير الناطقين بالإنجليزية',
            'يطلب قانون الذكاء الاصطناعي الأوروبي دعم كفاءة الموظفين (المادة 4 منذ فبراير 2025)؛ وتسري قواعد المخاطر العالية على أنظمة تقييم المتعلمين من 2 ديسمبر 2027',
            'تفيد مراجعة منهجية عام 2025 لـ21 دراسة بتحسن الأداء بين 15% و35% مع التعلم المدعوم بالذكاء الاصطناعي، حسب السياق والمادة',
            'توفر نماذج GPT-6 وClaude 5.5 وGemini 4 الحالية نوافذ سياق تقارب مليون رمز، لذا نادراً ما يحسم الطول الاختيار في العمل المدرسي',
          ],
        },
        quickFacts: {
          title: '⚡ حقائق سريعة',
          items: [
            '**نتيجة التجربة العشوائية المحكومة من هارفارد:** التدريس الفردي بالذكاء الاصطناعي أنتج مكاسب تعليمية بحجم 0.73–1.3 انحراف معياري فوق فصول التعلم النشط في وقت أقل بـ18٪ (n=194، p < 10⁻⁸)',
            '**استخدام المعلمين:** 85% من المعلمين الأمريكيين المشمولين بالاستطلاع استخدموه في 2024–25',
            '**توفير الوقت:** يقدّر المستخدمون أسبوعياً 5.9 ساعات أسبوعياً (Gallup–Walton، تقدير ذاتي)',
            '**مشكلة الكشف:** قد تصنّف الكواشف نصاً بشرياً على أنه آلي، خاصة لغير الناطقين بالإنجليزية',
            '**القانون الأوروبي:** التزام بدعم الكفاءة (المادة 4)؛ أنظمة التقييم عالية المخاطر (الملحق الثالث من 2 ديسمبر 2027)؛ التعرف على المشاعر في المدارس محظور إلا لأغراض طبية أو للسلامة',
            '**الأدوات:** Khanmigo (تدريس فردي)، MagicSchool (خطط دروس)، ChatGPT/Claude (محتوى مرن)، Gemini Notebook (بحث مبني على المصادر)',
          ],
        },
        definition: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'ما تفعله أدوات التدريس بالذكاء الاصطناعي فعلاً',
          content: [
            '**تؤدي أدوات التدريس بالذكاء الاصطناعي أربع وظائف: التدريس الفردي وتخطيط الدروس والتغذية الراجعة الآلية وتقليل المهام الإدارية، ولكل منها أداة وبرومبت مختلفان.**',
            'أنظمة التدريس الذكية (ITS)، وهي فئة أدوات مثل Khanmigo، تكيّف مستوى الصعوبة وتقدم تغذية راجعة فورية وتوجّه الطالب بأسئلة سقراطية بدل إعطائه الإجابة. أما النماذج العامة مثل ChatGPT (OpenAI) وClaude (Anthropic) فتكتب مسودات خطط الدروس ومعايير التقييم والمواد المتمايزة. وتساعد الأدوات الإدارية في الحضور ورسائل أولياء الأمور وتقارير التقدم.',
            'في جملة واحدة: الذكاء الاصطناعي في الفصل الدراسي ليس أداةً — بل مجموعة أدوات، كل طبقة تؤدي دوراً محدداً في سير عمل التعليم.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'أدوات التدريس بالذكاء الاصطناعي تشمل أنظمة تدريس فردي (Khanmigo) ومخططي دروس (ChatGPT وClaude) ومساعدين إداريين — كل منها مُحسَّن لمهام فصل دراسي مختلفة.' },
          ],
        },
        toolComparison: {
          id: 'which-ai-tools-should-teachers-use-in-2026',
          title: 'أي أدوات ذكاء اصطناعي يجب على المعلمين استخدامها في 2026؟',
          content: [
            '**Khanmigo (Khan Academy) وMagicSchool وChatGPT (OpenAI) يخدمون كل منهم وظائف مختلفة في الفصل — اختيار الأداة الخاطئة للمهمة يُهدر الوقت والفرص.**',
            'Khanmigo هو مساعد التدريس بالذكاء الاصطناعي من Khan Academy. يوجّه الطلاب بأسئلة سقراطية ويعمل مع دورات Khan Academy. وهو مجاني للمعلمين، ويدفع المتعلمون والأسر 4 دولارات شهرياً أو 44 دولاراً سنوياً (أسعار الولايات المتحدة في 13 ديسمبر 2026).',
            'يقدم MagicSchool مجموعة أدوات واسعة للمعلمين: تخطيط الدروس والقوالب ومسودات خطط الدعم الفردي ورسائل أولياء الأمور؛ وخطة Plus بسعر 8.33 دولارات شهرياً عند الدفع السنوي. وChatGPT مساعد عام مرن، وتقدم OpenAI خدمة ChatGPT for Teachers مجاناً لمعلمي K–12 الموثقين في الولايات المتحدة حتى يونيو 2028. وكلاهما يحتاج إلى برومبت واضح ومراجعة المعلم.',
          ],
          callouts: [
            { type: '💡', label: 'نصيحة احترافية', text: 'لا توجد أداة تفعل كل شيء. من الشائع استخدام أداة للتدريس الفردي (Khanmigo) وأخرى للتخطيط (MagicSchool) ومساعد عام للمسودات.' },
          ],
          columns: ['الأداة', 'الأفضل لـ', 'السياق', 'نسخة مجانية'],
          rows: [
            { 'الأداة': '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)', 'الأفضل لـ': 'تدريس الطلاب فردياً؛ التعلم السقراطي', 'السياق': 'K-12، نظيرة بيئة Khan Academy', 'نسخة مجانية': 'مجاني للمعلمين؛ الأسر 44$ سنوياً' },
            { 'الأداة': '[MagicSchool](https://www.magicschool.ai)', 'الأفضل لـ': 'التخطيط للدروس؛ إدارة الفصل', 'السياق': 'معلمو K-12', 'نسخة مجانية': 'نعم؛ Plus بـ8.33$ شهرياً (سنوياً)' },
            { 'الأداة': '[ChatGPT (OpenAI)](https://chatgpt.com)', 'الأفضل لـ': 'إنشاء محتوى مرن؛ مسودات', 'السياق': 'أي مستوى، أي مادة', 'نسخة مجانية': 'نعم؛ خطة المعلمين الأمريكيين مجانية' },
            { 'الأداة': '[Claude (Anthropic)](https://claude.ai)', 'الأفضل لـ': 'تصميم مناهج طويلة؛ تحليل مستندات', 'السياق': 'الجامعة؛ المهام المعقدة', 'نسخة مجانية': 'نعم (محدود)' },
            { 'الأداة': '[Gemini Notebook، سابقاً NotebookLM (Google)](https://notebooklm.google.com)', 'الأفضل لـ': 'أسئلة وأجوبة مستندة إلى المصادر على مواد الفصل المُحمَّلة', 'السياق': 'الجامعة؛ سياقات البحث', 'نسخة مجانية': 'نعم؛ المزيد في الخطط المدفوعة' },
            { 'الأداة': '[Gemini (Google)](https://gemini.google.com)', 'الأفضل لـ': 'تحليل المستندات الكبيرة؛ مراجعة السياسات', 'السياق': 'مديرو المقاطعات المدرسية', 'نسخة مجانية': 'نعم (محدود)' },
          ],
        },
        toolUseCaseMapping: {
          title: 'الذكاء الاصطناعي في التعليم: ربط حالة الاستخدام بالأداة',
          content: [
            '**ليست كل الأدوات مناسبة لكل المهام. اختر الأداة الصحيحة لكل حالة استخدام محددة — النماذج المختلفة تتميز في ظروف مختلفة (نافذة السياق ودرجة الحرارة والتكلفة والسرعة).**',
          ],
          columns: ['حالة الاستخدام', 'الأداة الموصى بها', 'درجة الحرارة (API)', 'تحقق قبل الاستخدام'],
          rows: [
            { 'حالة الاستخدام': 'إنشاء خطط الدروس', 'الأداة الموصى بها': 'MagicSchool / ChatGPT', 'درجة الحرارة (API)': '0.1–0.2', 'تحقق قبل الاستخدام': 'الحقائق والتوقيت والمنهج' },
            { 'حالة الاستخدام': 'مستويات القراءة المُتمايزة', 'الأداة الموصى بها': 'Claude', 'درجة الحرارة (API)': '0.1–0.2', 'تحقق قبل الاستخدام': 'بقاء الحقائق وملاءمة المستوى' },
            { 'حالة الاستخدام': 'التدريس الفردي للطلاب (سقراطي)', 'الأداة الموصى بها': 'Khanmigo', 'درجة الحرارة (API)': 'غير متاح (مُضبط مسبقاً)', 'تحقق قبل الاستخدام': 'إعدادات بيانات الطلاب' },
            { 'حالة الاستخدام': 'تغذية راجعة مُحاذِية لمعايير التقييم', 'الأداة الموصى بها': 'Claude', 'درجة الحرارة (API)': '0.2', 'تحقق قبل الاستخدام': 'الدرجات والجمل المقتبسة' },
            { 'حالة الاستخدام': 'مسودات التواصل مع الأولياء', 'الأداة الموصى بها': 'ChatGPT', 'درجة الحرارة (API)': '0.3–0.5', 'تحقق قبل الاستخدام': 'الأسماء والنبرة والتواريخ' },
            { 'حالة الاستخدام': 'مراجعة الكتب المدرسية/السياسات', 'الأداة الموصى بها': 'Gemini', 'درجة الحرارة (API)': '0.1', 'تحقق قبل الاستخدام': 'مطابقة الاقتباس للمصدر' },
          ],
        },
        localLLMs: {
          title: 'الخصوصية المدرسية: النماذج اللغوية المحلية لخصوصية البيانات',
          content: [
            'للمدارس ذات متطلبات خصوصية صارمة، خاصة الخاضعة للائحة GDPR، تُعد النماذج المحلية عبر [Ollama](/ar/local-llms/how-to-install-ollama) خياراً: تُعالَج البرومبتات على حاسوب المدرسة بدل إرسالها إلى مزود سحابي. يمكن لحاسوب محمول بذاكرة 16 غيغابايت تشغيل نموذج من فئة 8B مثل Qwen3 8B لمسودات الدروس والتغذية الراجعة التكوينية. لم تختبر PromptQuorum ذلك في الفصول، وجودته عادة أقل من النماذج السحابية الكبيرة. راجع [ما هي النماذج المحلية؟](/ar/local-llms/what-are-local-llms).',
          ],
        },
        promptStructure: {
          id: 'how-to-write-prompts-for-teaching-tasks',
          title: 'كيفية كتابة برومبتات لمهام التدريس',
          content: [
            '**البرومبت المنظم (الصف والمادة والهدف والمعرفة السابقة والوقت وصيغة المخرج) يعطي مسودة أقرب بكثير للاستخدام؛ والبرومبت غير المنظم يعطي نصاً عاماً يحتاج تعديلاً كبيراً. راجع كل مخرج قبل الحصة.**',
            'هندسة البرومبت هي ممارسة إنشاء تعليمات دقيقة ومنظمة تُرشد مخرجات الذكاء الاصطناعي. للمعلمين، الفرق بين مخرج ذكاء اصطناعي مفيد وغير مفيد يكمن تقريباً دائماً في تحديد البرومبت وليس في قدرة النموذج. انظر أيضًا: [ما هي هندسة الطلبات؟](/ar/prompt-engineering/what-is-prompt-engineering).',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'فكّر في برومبتات الذكاء الاصطناعي كوصفات: البرومبتات الغامضة ("اصنع شيئاً لذيذاً") تُنتج نتائج غير متسقة؛ البرومبتات المفصّلة ("اخبز كعكة شوكولاتة على 175 درجة لمدة 35 دقيقة بشوكولاتة داكنة") تُنتج نتائج موثوقة.' },
          ],
        },
        promptFramework: {
          title: 'سيئ مقابل جيد: البرومبتات للتخطيط للدروس',
          content: [
            '**البرومبتات المحددة الغنية بالسياق تقلل إعادة العمل. النسخة السيئة تعطي مخططاً عاماً، والجيدة تعطي مسودة منظمة تراجعها وتعدلها.**',
            'برومبت سيئ — مخرج عام:',
          ],
          blockquote: 'أنشئ درساً عن جمع الكسور للصف الخامس.',
          items: [
            'هذا يُولّد مخططاً غامضاً بدون تخصيص وقت وبدون محاذاة المعايير وبدون تمايز وبدون بطاقة خروج. معظم المخرج يُستهلك.',
          ],
        },
        goodExample: {
          id: 'the-five-component-teacher-prompt',
          title: 'برومبت المعلم المؤلف من خمسة مكونات',
          content: [
            'برومبت جيد — بنية من خمسة أجزاء:',
          ],
          blockquote: 'أنت معلم رياضيات من الصف الخامس ذو خبرة. أنشئ درساً مدته 45 دقيقة عن جمع الكسور ذات المقامات المختلفة. الطلاب يفهمون الكسور المتكافئة لكنهم لم يجمعوها بعد. أدرج: إحماء مدته 10 دقائق بنماذج بصرية و15 دقيقة تعليم مباشر مع ثلاثة أمثلة محلولة و15 دقيقة تدريب مع شريك وبطاقة خروج مدتها 5 دقائق. محاذاة مع Common Core 5.NF.A.1. أنشئ خطة الدرس فقط مع عناوين الأقسام وتخصيصات الوقت وقائمة المواد.',
          items: [
            'تُولّد النسخة المنظمة مستنداً بأقسام محاذِية للمعايير وأنشطة مُوقَّتة وقائمة مواد. جاهز للاستخدام أو التطوير — وليس لإعادة الكتابة من الصفر.',
          ],
          callouts: [
            { type: '📌', label: 'نقطة رئيسية', text: 'المكونات الخمسة: (1) الدور، (2) الهدف، (3) سياق الطلاب، (4) القيود، (5) صيغة المخرج. استخدامها كلها يقلل إعادة العمل.' },
          ],
        },
        assessmentPrompt: {
          id: 'how-do-you-prompt-ai-for-assessment-feedback',
          title: 'كيف تكتب برومبتات ذكاء اصطناعي لتغذية راجعة التقييم؟',
          content: [
            '**للتقييم التكويني: أدرج معايير معيارك مباشرةً في البرومبت حتى يفهم الذكاء الاصطناعي معايير تقييمك ويطبّقها باتساق على جميع تسليمات الطلاب.**',
            'تستوعب [نوافذ السياق](/ar/prompt-engineering/context-windows-explained-why-ai-forgets) الكبيرة (نحو مليون رمز في نماذج Claude وGPT-6 الحالية) مقالات صف كامل. والدفعات الصغيرة أسهل في المراجعة. احذف الأسماء قبل الرفع واستخدم الأدوات المعتمدة من المدرسة فقط.',
          ],
          blockquote: 'أنت معلمة لغة عربية من الصف السابع ذات خبرة. حلّل هذه المقالة الإقناعية لطالب باستخدام هذا المعيار: أطروحة واضحة (4 نقاط) وثلاث حجج داعمة بأدلة (12 نقطة) واعتراف بالحجة المضادة (4 نقاط) وانتقالات رسمية (3 نقاط) وخاتمة تُعزّز الأطروحة (3 نقاط). لكل معيار: أعطِ الدرجة واستشهد بالجملة ذات الصلة واكتب اقتراح تحسين محدداً. مجموع الدرجات 26 نقطة.',
          callouts: [
            { type: '⚠️', label: 'تحذير', text: 'الذكاء الاصطناعي لا يستطيع تقييم الصوت والأصالة وجودة الكتابة بشكل موثوق — استخدم دائماً تغذية الذكاء الاصطناعي الراجعة للميكانيكا والبنية، وليس للدرجات الشاملة على معايير ذاتية. احتفظ بالتقييم الختامي النهائي في أيدي البشر.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'برومبتات ذكاء اصطناعي جاهزة للنسخ للمعلمين', content: ['**حدّد الدور والصف والهدف وصيغة المخرج ثم حسّن بأسئلة متابعة. لا تلصق أسماء طلاب يمكن التعرف عليهم أو درجاتهم أو سجلات دعمهم في أداة لم تعتمدها المدرسة.**'], items: ['**خطة وحدة:** «خطط وحدة من 4 حصص عن [الموضوع] للصف [الصف]. لكل حصة: الهدف ونشاط واحد وتحقق من الفهم والمواد».', '**اختبار:** «اكتب 10 أسئلة اختيار من متعدد عن [الموضوع] للصف [الصف]: 4 سهلة و4 متوسطة و2 صعبة. حدد الصحيح واشرح كل خطأ».', '**مستوى القراءة:** «أعد كتابة هذا النص لمستوى الصف [N] مع الحفاظ على الحقائق والمصطلحات».', '**رسالة لأولياء الأمور:** «اكتب رسالة ودية من 100 كلمة عن [الحدث] دون أسماء طلاب».', '**المتابعة:** قسّم المهام الكبيرة واسأل «اختصر» أو «أضف مثالاً» أو «ما الادعاءات التي يجب التحقق منها؟».', '**احفظ السياق:** المستوى والمنهج والأسلوب في مشروع أو تعليمات مخصصة دون بيانات شخصية.'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: 'هل يُحسّن التدريس الفردي بالذكاء الاصطناعي نتائج التعلم فعلاً؟',
          content: [
            '**تفيد مراجعة منهجية عام 2025 لـ21 دراسة بتحسن الأداء بين 15% و35% مع التعلم المدعوم بالذكاء الاصطناعي، وتتوقف النتائج على السياق والتطبيق والمادة.**',
            'أقوى دليل يأتي من تجربة عشوائية محكومة عام 2024 بقيادة Gregory Kestin وKelly Miller في جامعة هارفارد مع 194 طالب فيزياء. استخدمت الدراسة تصميماً تقاطعياً حيث تعرّض كل طالب للتدريس الفردي بالذكاء الاصطناعي وللطرق التقليدية للتعلم النشط في موضوعَين. النتائج الرئيسية:',
          ],
          callouts: [
            { type: '🔍', label: 'هل تعلم؟', text: 'أفاد الطلاب في تجربة هارفارد بدافعية وتفاعل أعلى مع المعلّم الآلي. كانت مقرراً واحداً في جامعة واحدة، فلا تفترض النتيجة نفسها لكل مادة وعمر.' },
          ],
          items: [
            'الطلاب المدرَّسون بالذكاء الاصطناعي حققوا درجات أعلى بشكل ملحوظ في الاختبارات اللاحقة — حجم التأثير بين 0.73 و1.3 انحراف معياري',
            'متوسط وقت التعلم: **49 دقيقة** (مجموعة الذكاء الاصطناعي) مقابل **60 دقيقة** (مجموعة الفصل)',
            'أفاد الطلاب بدافعية وتفاعل أعلى في جلسات الذكاء الاصطناعي',
            'الأهمية الإحصائية: p < 10⁻⁸',
            'تشمل مراجعة Kwak (2025) المنصات التكيفية وأنظمة التدريس. ووجدت دراسة منفصلة بقيادة ستانفورد (2025) أن سجلات الساعات الأولى مع أداة تدريس تتنبأ بالنتائج اللاحقة بقدر دقة اختبار قبلي تقريباً.',
          ],
        },
        integrityProblem: {
          id: 'how-detectable-is-ai-cheating-in-schools',
          title: 'ما مدى قابلية كشف الغش بالذكاء الاصطناعي في المدارس؟',
          content: [
            '**قد تصنّف أدوات الكشف نصاً بشرياً على أنه مولّد آلياً، لذا لا تكفي الدرجة وحدها دليلاً. في دراسة 2023 صنّفت سبعة كواشف خطأً في المتوسط 61% من 91 مقالاً لغير الناطقين بالإنجليزية، وكانت شبه دقيقة في مقالات طلاب الصف الثامن الأمريكيين.**',
            'النزاهة الأكاديمية تحدٍّ محوري. الاستخدام واسع (86% من الطلاب في استطلاع CDT لعام 2024–25) وتختلف قواعد المدارس بشأن المسموح.',
            'مشكلة الكشف لها ثلاث طبقات حرجة:',
          ],
          items: [
            '**الإيجابيات الكاذبة** — وجدت الأبحاث أن غير الناطقين بالإنجليزية يُصنَّفون أكثر بكثير',
            '**النص المختلط** — المسودات الآلية التي يعدلها الطلاب كثيراً أصعب في الكشف',
            '**فجوة السياسات** — تنتقل بعض الجامعات من الحظر الكامل إلى قواعد إفصاح تطلب من الطلاب ذكر مساعدة الذكاء الاصطناعي',
          ],
          callouts: [
            { type: '⚠️', label: 'تحذير', text: 'أظهرت الأبحاث أن غير الناطقين بالإنجليزية يُصنَّفون بمعدل أعلى بكثير. لا تتهم طالباً بناءً على الكاشف وحده؛ تحدث معه وراجع المسودات والمصادر.' },
          ],
        },
        integrityCloser: {
          content: [
            'نتائج الكواشف ليست دليلاً نهائياً. وتجمع مؤسسات كثيرة بين المراجعة البشرية وقواعد الإفصاح عن استخدام الذكاء الاصطناعي.',
          ],
        },
        regulatoryContext: {
          id: 'how-does-the-eu-ai-act-affect-schools',
          title: 'كيف يؤثر قانون الذكاء الاصطناعي الأوروبي على المدارس؟',
          content: [
            '**يعدّ قانون الذكاء الاصطناعي الأوروبي «عالي المخاطر» كل نظام يقرر القبول أو يقيّم نواتج التعلم أو يحدد المستوى التعليمي أو يراقب الغش في الاختبارات. وبعد تعديل 2026 تسري هذه الالتزامات من 2 ديسمبر 2027.**',
            'يسرد الملحق الثالث هذه الاستخدامات. والمدرسة التي تشغّل نظاماً كهذا هي «ناشِر» (deployer). ومن 2 ديسمبر 2027 يشمل ذلك:',
          ],
          items: [
            'إشراف بشري على الأنظمة عالية المخاطر من موظفين مدرَّبين',
            'حفظ سجلات النظام، عادةً لستة أشهر على الأقل',
            'إبلاغ الطلاب عندما يتخذ نظام عالي المخاطر قراراً بشأنهم أو يساعد فيه',
            'تقديم تفسير للقرار المدعوم بالذكاء الاصطناعي عند طلب المعني',
          ],
          callouts: [
            { type: '📌', label: 'نقطة رئيسية', text: 'منذ 2 فبراير 2025 على المدارس التي تستخدم الذكاء الاصطناعي اتخاذ تدابير لدعم كفاءة موظفيها (المادة 4 المعدلة في 2026؛ دون ضمان مستوى محدد). لا تنص المادة 99 على غرامة خاصة بالمادة 4، وقد تبلغ مخالفات الناشر الأخرى 15 مليون يورو أو 3% من حجم الأعمال. هذا ليس استشارة قانونية.' },
          ],
        },
        regulatoryRegionalContext: {
          title: 'لوائح الذكاء الاصطناعي التعليمي العالمية',
          content: [
            'يحظر القانون الأوروبي التعرف على المشاعر في التعليم وأماكن العمل، إلا لأسباب طبية أو للسلامة. وتشترط الصين منذ 1 سبتمبر 2025 وسم المحتوى المولّد بالذكاء الاصطناعي. وحدّثت وزارة التعليم اليابانية (MEXT) إرشاداتها المدرسية في ديسمبر 2024: لا تحظر الاستخدام ولا تفرضه، وتؤكد السلامة وحماية البيانات وحقوق النشر.',
          ],
        },
        regionalContext: {
          title: 'في السياق العربي: الذكاء الاصطناعي في المدارس والمؤسسات التعليمية',
          content: [
            '**استخدام الذكاء الاصطناعي في المدارس والمؤسسات التعليمية بالدول العربية يستلزم اهتماماً دقيقاً بالامتثال لحماية البيانات والإرشادات التنظيمية المحلية والتوثيق للجهات التعليمية.**',
            'الذكاء الاصطناعي في السياق التعليمي العربي يُقدّم فرصاً وتحديات فريدة:',
          ],
          items: [
            '**دول مجلس التعاون الخليجي:** لدى الإمارات والسعودية وقطر أطر لحماية البيانات والذكاء الاصطناعي. تحقق من قانون حماية البيانات وتوجيهات وزارة التعليم في بلدك، ومن مكان معالجة البيانات لدى المزود.',
            '**مصر والمغرب وشمال أفريقيا:** اللوائح تتطور. تحقق من المتطلبات المحلية لمعالجة بيانات الطلاب. وعند الشك يمكن للنماذج المحلية (Ollama وLM Studio) معالجة البيانات على أجهزة المدرسة.',
            '**التوثيق:** تختلف المتطلبات بين البلدان والإدارات. سجّل استخدامات الذكاء الاصطناعي في التقييم والبرومبتات والإعدادات والتدريب.',
            '**النماذج المحلية للمدارس ذات الميزانية المحدودة أو متطلبات الخصوصية العالية:** النماذج مفتوحة المصدر المحلية (Ollama وLM Studio وllama.cpp) هي بديل عملي. تتطلب مهارات تقنية أساسية لكنها توفّر التكاليف وتمنع تسرّب البيانات خارج الولاية القضائية المحلية.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes-when-using-ai-in-education',
          title: 'الأخطاء الشائعة عند استخدام الذكاء الاصطناعي في التعليم',
          content: [
            '**هذه الأخطاء الستة تهدر الوقت وقد تسبب مشكلات قانونية أو أخلاقية، ويمكن تجنب كل منها بخطوات واضحة.**',
          ],
          items: [
            '**استخدام الذكاء الاصطناعي كبديل للتقييم بدلاً من أداة تغذية راجعة:** الذكاء الاصطناعي يُولّد درجات معايير معقولة لكنه لا يستطيع تقييم الأصالة والصوت وجودة الحجة في الكتابات الطويلة بشكل موثوق. استخدم الذكاء الاصطناعي للتغذية الراجعة التكوينية في الأعمال منخفضة المخاطر؛ احتفظ بالتقييم الختامي في أيدي البشر.',
            '**برومبتات غير منظمة لتخطيط الدروس:** «أعدّ درساً عن التمثيل الضوئي» يعطي مسودة عامة تحتاج تعديلاً كبيراً. حدد دائماً الصف والمعرفة السابقة والوقت وصيغة المخرج.',
            '**الاعتماد المفرط على كواشف الذكاء الاصطناعي:** قد تصنّف نصاً بشرياً، خاصة لغير الناطقين بالإنجليزية. الدرجة مدخل للحوار لا دليل.',
            '**تجاهل القانون الأوروبي في مدارس الاتحاد:** التزام الكفاءة (المادة 4) سارٍ الآن، والتزامات المخاطر العالية لأنظمة التقييم أو القبول من 2 ديسمبر 2027.',
            '**عشوائية عالية في المحتوى الحقائقي:** إن أتاحت الأداة أو الواجهة ضبط درجة الحرارة فاختر قيمة منخفضة للحقائق والمعايير. تقلل التباين ولا تزيل الأخطاء، فتحقق.',
            '**عدم تعليم الطلاب كيفية استخدام أدوات الذكاء الاصطناعي بفاعلية:** الطلاب الذين يكتبون "اكتب مقالتي عن التمثيل الضوئي" لا يتعلمون شيئاً. الطلاب الذين يكتبون "اشرح التمثيل الضوئي لمستوى الصف الثامن ثم اختبرني على المفاهيم الثلاثة الرئيسية" يتعلمون بنشاط. أنشئ قالب برومبت للفصل يجب على الطلاب استخدامه لجميع تفاعلات الذكاء الاصطناعي.',
          ],
          callouts: [
            { type: '🛠️', label: 'أفضل ممارسة', text: 'دوّن الأداة والمهمة والإعدادات المستخدمة. يساعد ذلك على تحسين البرومبتات ويدعم التزامات التوثيق في القانون.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءة ذات صلة',
          items: [
            '[ما هي هندسة البرومبت؟](/ar/prompt-engineering/what-is-prompt-engineering) — المبادئ الأساسية وراء تعليمات الذكاء الاصطناعي الفعّالة',
            '[اكتب كوداً أفضل بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai) — كيف تُولّد البرومبتات المنظمة مخرجات ذكاء اصطناعي موثوقة — قابل للتطبيق على التخطيط للدروس وتوليد التقييمات',
            '[قيود الذكاء الاصطناعي — ما لا تستطيع النماذج اللغوية فعله](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — لماذا هلوسة الذكاء الاصطناعي تؤثر على أدوات المعلمين وكيفية التصميم حولها',
            '[البحث بالذكاء الاصطناعي](/ar/prompt-engineering/ai-powered-research) — سير عمل التحقق للمحتوى المُنتج بالذكاء الاصطناعي، قابل للتطبيق على مهام بحث الطلاب والمعلمين',
            '[برومبت الشخصية](/ar/prompt-engineering/persona-prompting) — كيف تُغيّر تعريفات الدور مثل "معلم رياضيات من الصف الخامس ذو خبرة" جودة واتساق مخرجات الذكاء الاصطناعي',
            '[برومبت سلسلة الأفكار](/ar/prompt-engineering/chain-of-thought-prompting) — تقنية الاستدلال وراء المعلمين الذكاء الاصطناعي السقراطيين كـKhanmigo',
            '[البرومبت المُقيَّد](/ar/prompt-engineering/constrained-prompting) — ضروري للتحكم في صيغة مخرجات الذكاء الاصطناعي في مواد الدروس',
            '[الاستخلاص والتلخيص](/ar/prompt-engineering/extract-and-summarise) — تقنيات لفهم النصوص وتحليل المستندات بمساعدة الذكاء الاصطناعي داخل الصف', '[5 لبنات بناء يحتاجها كل برومبت](/ar/prompt-engineering/5-building-blocks-every-prompt-needs) — بنية البرومبت العالمية التي يُبنى عليها إطار البرومبت للمعلمين',
          ],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: 'خطوة بخطوة: دمج الذكاء الاصطناعي في تدريسك',
          content: [
            '**تساعد هذه الخطوات الخمس على إدخال الذكاء الاصطناعي بمخاطر أقل على التعلم والنزاهة الأكاديمية.**',
          ],
          numberedItems: [
            'حدّد أهداف التعلم والتقييمات قبل إدخال الذكاء الاصطناعي.',
            'استخدم الذكاء الاصطناعي للتدريب الشخصي والتغذية الراجعة الفورية، وليس لأحكام التقييم.',
            'علّم الطلاب كيفية التحقق من نتائج الذكاء الاصطناعي والكشف عن الهلوسات.',
            'أنشئ قالب برومبت منظماً يستخدمه الطلاب لجميع تفاعلات الذكاء الاصطناعي.',
            'ضع إرشادات واضحة حول استخدام الذكاء الاصطناعي لمهام محددة.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          items: [],
          faqs: [
            { q: 'هل يُحسّن المعلمون الذكاء الاصطناعي نتائج التعلم فعلاً؟', a: 'نعم بحسب الدراسات المتاحة، مع حدود. وجدت تجربة هارفارد العشوائية على 194 طالب فيزياء أن وسيط المكسب مع معلّم بالذكاء الاصطناعي أكثر من ضعف التعلم النشط، بوسيط 49 دقيقة مقابل حصة 60 دقيقة. وتفيد مراجعة 2025 لـ21 دراسة بتحسن بين 15% و35%.' },
            { q: 'ما أفضل أداة ذكاء اصطناعي للمعلمين في 2026؟', a: 'يعتمد على المهمة. Khanmigo مصمم للتدريس السقراطي ومجاني للمعلمين. ويغطي MagicSchool خطط الدروس ومسودات الدعم الفردي ورسائل أولياء الأمور. وChatGPT وClaude مرنان للمسودات، ويجيب Gemini Notebook من المستندات التي ترفعها.' },
            { q: 'كم ساعة يمكن للذكاء الاصطناعي توفيرها للمعلمين أسبوعياً؟', a: 'في استطلاع Gallup–Walton قدّر المعلمون المستخدمون أسبوعياً توفير 5.9 ساعات أسبوعياً. وهو تقدير ذاتي. وفي الاستطلاع نفسه قال 64% من المستخدمين إن موادهم المعدّلة أصبحت أفضل.' },
            { q: 'هل استخدام الذكاء الاصطناعي في التعليم قانوني بموجب لوائح الاتحاد الأوروبي؟', a: 'نعم بشروط. أنظمة تقييم التعلم أو القبول أو مراقبة الاختبارات عالية المخاطر (الملحق الثالث) والتزاماتها من 2 ديسمبر 2027. تسري تدابير الكفاءة (المادة 4) منذ فبراير 2025، والتعرف على المشاعر في المدارس محظور إلا لأغراض طبية أو للسلامة. وتنطبق GDPR على بيانات الطلاب.' },
            { q: 'هل تكشف برامج كشف الذكاء الاصطناعي الغش الأكاديمي بشكل موثوق؟', a: 'ليس بما يكفي للحكم وحده. في دراسة 2023 صنّفت سبعة كواشف خطأً في المتوسط 61% من مقالات غير الناطقين بالإنجليزية. اعتبر الدرجة إشارة واحدة إلى جانب المسودات والمصادر وحوار مع الطالب.' },
            { q: 'ما إعداد درجة الحرارة الذي يجب على المعلمين استخدامه للتخطيط للدروس بالذكاء الاصطناعي؟', a: 'إن أتاحت الأداة أو الواجهة ذلك، فاختر قيمة منخفضة للمحتوى الحقائقي كالمعايير والمنهج وأعلى للعصف الذهني. كثير من تطبيقات المحادثة وبعض النماذج الأحدث لا تتيح ضبطها. القيمة المنخفضة تقلل التباين ولا تضمن الحقائق.' },
            { q: 'هل يمكن لأدوات الذكاء الاصطناعي المساعدة في التعليم المُتمايز؟', a: 'نعم. يستطيع النموذج إعادة كتابة المحتوى نفسه بعدة مستويات قراءة خلال ثوانٍ. البرومبت: «أعد كتابة هذا النص لمستوى الصف [N]. احتفظ بكل الحقائق، واستبدل المفردات الصعبة بأبسط، وحافظ على بنية الفقرات». تحقق من عدم ضياع شيء.' },
            { q: 'كيف يجب على المدارس التعامل مع كفاءة الذكاء الاصطناعي للموظفين بموجب قانون الذكاء الاصطناعي الأوروبي؟', a: 'تطلب المادة 4 من الناشرين، ومنهم المدارس، تدابير تدعم كفاءة الموظفين المتعاملين مع الذكاء الاصطناعي بما يناسب معرفتهم والسياق. مواضيع عملية: كيف تخطئ الأداة، ومتى يقرر الإنسان، وكيف يُوثَّق القرار. احتفظ بسجل للتدريب.' },
            { q: 'ما هو Khanmigo وكيف يختلف عن ChatGPT للطلاب؟', a: 'Khanmigo معلّم ومساعد من Khan Academy يوجّه بالأسئلة بدل تقديم الإجابة. يجيب ChatGPT مباشرة افتراضياً، وهذا سريع لكنه قد يقلل الجهد الداعم للتعلم. ولمسودات المعلم يكون المساعد العام أكثر مرونة.' },
            { q: 'كيف أنشئ سياسة استخدام الذكاء الاصطناعي لمدرستي؟', a: 'حدد أربعة أمور: (1) المهام المسموحة (العصف الذهني والتمارين وملاحظات المسودات)، (2) ما يجب الإفصاح عنه، (3) المحظور (إجابات الاختبارات والانتحال)، (4) كيفية نسبة المحتوى المولّد. أضف قواعد بيانات الطلاب، وراجع السياسة كل ستة أشهر، وفي الاتحاد الأوروبي غطّ المادة 4 والملحق الثالث.' },
            { q: 'هل يجب عليّ الامتثال للوائح حماية البيانات عند استخدام أدوات ذكاء اصطناعي للمعلمين؟', a: 'نعم — إذا كانت مدرستك في منطقة تُطبّق لوائح حماية البيانات وأدوات الذكاء الاصطناعي تعالج بيانات الطلاب، يجب الامتثال للوائح المحلية. النقطة الحرجة: إذا كانت منصة الذكاء الاصطناعي تعمل كمعالج للبيانات، تحتاج إلى اتفاقية معالجة بيانات. استشر الجهات التنظيمية المحلية للمعايير المحددة في دولتك.' },
            { q: 'ما أدوات الذكاء الاصطناعي المجانية للمعلمين؟', a: 'Khanmigo مجاني للمعلمين (تدفع الأسر 4 دولارات شهرياً أو 44 دولاراً سنوياً). ولدى MagicSchool خطة مجانية وPlus بـ8.33 دولارات شهرياً عند الدفع السنوي. وتقدم OpenAI خدمة ChatGPT for Teachers مجاناً لمعلمي K–12 الموثقين في الولايات المتحدة حتى يونيو 2028.' },
            { q: 'هل تستطيع المدارس الصغيرة قليلة الدعم التقني استخدام الذكاء الاصطناعي؟', a: 'نعم. أدوات المتصفح لا تحتاج خوادم خاصة. ابدأ بمهمة واحدة، ودرّب الموظفين، واكتب القواعد، وتحقق من شروط حماية البيانات لدى المزود، ولا تدخل أسماء الطلاب. النموذج المحلي يبقي البرومبتات على حاسوب المدرسة لكنه يتطلب بعض المهارة.' },
          ],
        },
        sources: {
          id: 'sources-further-reading',
          title: 'المصادر وقراءات إضافية',
          content: [
            '**تأتي أرقام هذا المقال من المصادر أدناه: دراسات واستطلاعات ونصوص رسمية وصفحات الأسعار.**',
          ],
          items: [
            '[Kestin & Miller، 2024. "AI Tutoring Outperforms Active Learning Classrooms — Harvard RCT"](https://www.nature.com/articles/s41598-025-97652-6) — تجربة عشوائية محكومة مع 194 طالباً؛ حجم التأثير 0.73–1.3 انحراف معياري',
            '[Kwak، 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — مراجعة منهجية لـ21 دراسة؛ مكاسب أداء 15–35٪',
            '[قانون الذكاء الاصطناعي الأوروبي، 2024. الملحق الثالث — أنظمة الذكاء الاصطناعي عالية المخاطر في التعليم](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — يُصنّف ذكاء اصطناعي التقييم التعليمي عالي المخاطر مع متطلبات إشراف إلزامية',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — استخدام المعلمين والطلاب الأمريكيين للذكاء الاصطناعي في 2024–25',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — الوقت الموفَّر بحسب تقدير المستخدمين أسبوعياً',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — الإيجابيات الكاذبة لسبعة كواشف',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — التزام الكفاءة، النص المعدّل',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — تواريخ السريان ومنها 2 ديسمبر 2027 للملحق الثالث',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — الخطط والأسعار',
          ],
        },
      },
    },
    pt: {
      specific_year: 2026,
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-pt.webp',
      title: 'Ensinar com IA em 2026: Estudo Harvard Mostra 2× Mais Aprendizado — Ferramentas, Prompts e Guia da Lei de IA da UE',
      intro: '**Para ensinar bem com IA em 2026: use um prompt estruturado de cinco componentes (papel, objetivo, contexto do aluno, restrições e formato de saída), escolha a ferramenta conforme a tarefa (Khanmigo para tutoria, MagicSchool para planejar aulas, Claude ou ChatGPT para rascunhos) e mantenha a temperatura baixa em conteúdo factual quando a ferramenta permitir.** Um ensaio randomizado de Harvard com 194 estudantes de física constatou que o ganho mediano de aprendizado com um tutor de IA foi mais que o dobro do obtido em aula ativa, com 49 minutos de mediana contra uma aula de 60. No ano letivo 2024–25, 85% dos professores e 86% dos alunos pesquisados nos EUA usaram IA (Center for Democracy & Technology). O ponto central é a estrutura: prompts vagos geram rascunhos genéricos, e professores que usam IA semanalmente estimam economizar 5,9 horas por semana (pesquisa Gallup-Walton).',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '8 min de leitura',
      seoTitle: 'Ensinar com IA em 2026: Guia de 2× Mais Aprendizado',
      metaDescription: 'Estudo de Harvard: tutor de IA mais que dobrou o ganho de aprendizado. Khanmigo, MagicSchool, Claude, prompts para professores, LGPD e Lei de IA da UE.',
      educationalLevel: 'Beginner',
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'pt-BR',
        mainEntity: [{ '@type': 'Question', name: 'Os tutores de IA realmente melhoram os resultados de aprendizado?', acceptedAnswer: { '@type': 'Answer', text: 'Segundo os estudos disponíveis, sim, com limites. Um ensaio randomizado de Harvard com 194 estudantes de física constatou ganho mediano mais que o dobro do da aula ativa, em 49 minutos contra 60. Uma revisão de 2025 com 21 estudos relata ganhos de 15% a 35%.' } }, { '@type': 'Question', name: 'Qual é a melhor ferramenta de IA para professores em 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Depende da tarefa. O Khanmigo foi feito para tutoria socrática e é gratuito para professores. O MagicSchool cobre planos de aula, planos individualizados e mensagens às famílias. ChatGPT e Claude são flexíveis para rascunhos, e o Gemini Notebook responde com base nos documentos enviados.' } }, { '@type': 'Question', name: 'Quanto tempo a IA pode economizar dos professores por semana?', acceptedAnswer: { '@type': 'Answer', text: 'Na pesquisa Gallup-Walton, professores que usam IA ao menos semanalmente estimaram economizar 5,9 horas por semana. É um dado autodeclarado. Na mesma pesquisa, 64% dos que usam IA disseram que os materiais adaptados ficaram melhores.' } }, { '@type': 'Question', name: 'O uso de IA na educação é legal segundo as regulamentações da UE e a LGPD brasileira?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, com condições. IA que avalia aprendizagem, decide admissões ou fiscaliza provas é de alto risco (Anexo III da Lei de IA), com obrigações a partir de 2 de dezembro de 2027; o letramento em IA (art. 4) vale desde fevereiro de 2025. No Brasil, a LGPD (art. 14) rege o tratamento de dados de crianças e adolescentes.' } }, { '@type': 'Question', name: 'Softwares de detecção de IA identificam de forma confiável a cola acadêmica?', acceptedAnswer: { '@type': 'Answer', text: 'Não o suficiente para decidir sozinhos. Em um estudo de 2023, sete detectores marcaram por engano em média 61% de redações de não nativos. Use a pontuação como um sinal entre outros: rascunhos, fontes e conversa com o aluno.' } }, { '@type': 'Question', name: 'Qual configuração de temperatura os professores devem usar no planejamento de aulas com IA?', acceptedAnswer: { '@type': 'Answer', text: 'Se a ferramenta ou API permitir, use valor baixo em conteúdo factual, como rubricas e currículo, e mais alto para ideias. Muitos aplicativos de chat e alguns modelos novos não permitem ajuste. Temperatura baixa reduz a variação, mas não garante os fatos.' } }, { '@type': 'Question', name: 'As ferramentas de IA ajudam na instrução diferenciada?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. Um modelo de IA reescreve o mesmo conteúdo em vários níveis de leitura em segundos. Prompt: "Reescreva este trecho no nível da série [N]. Preserve os fatos. Troque palavras difíceis por mais simples. Mantenha a estrutura dos parágrafos." Confira se nada se perdeu.' } }, { '@type': 'Question', name: 'Qual deve ser o primeiro passo de uma escola brasileira para adotar IA em conformidade com a LGPD?', acceptedAnswer: { '@type': 'Answer', text: 'Antes de usar qualquer ferramenta de IA com dados de alunos, verifique os termos de serviço e as políticas de dados de menores de cada fornecedor. O art. 14 da LGPD exige que o tratamento atenda ao melhor interesse da criança e do adolescente e, para crianças, consentimento específico de um dos pais ou responsável. Não insira nomes completos nem dados de planos de ensino individualizado sem um acordo de tratamento de dados (DPA) adequado. Isto não é aconselhamento jurídico.' } }, { '@type': 'Question', name: 'Como as escolas devem tratar o letramento em IA previsto na Lei de IA da UE?', acceptedAnswer: { '@type': 'Answer', text: 'O art. 4 pede que os implantadores, inclusive escolas, adotem medidas que apoiem o letramento em IA do pessoal que usa IA, conforme seus conhecimentos e o contexto. Temas práticos: como a ferramenta erra, quando uma pessoa deve decidir e como registrar decisões. Guarde o registro do treinamento.' } }, { '@type': 'Question', name: 'O que é o Khanmigo e como difere do ChatGPT para alunos?', acceptedAnswer: { '@type': 'Answer', text: 'O Khanmigo é o tutor e assistente de IA da Khan Academy, que guia com perguntas em vez de entregar a resposta. O ChatGPT responde diretamente por padrão, o que é rápido, mas pode reduzir o esforço que favorece o aprendizado.' } }, { '@type': 'Question', name: 'Como criar uma política de uso de IA para a escola?', acceptedAnswer: { '@type': 'Answer', text: 'Defina quatro pontos: (1) tarefas permitidas, (2) o que precisa ser declarado, (3) usos proibidos, como respostas de prova e plágio, e (4) como atribuir conteúdo gerado. Acrescente regras sobre dados de alunos e revise a cada seis meses.' } }, { '@type': 'Question', name: 'Quais ferramentas de IA são gratuitas para professores?', acceptedAnswer: { '@type': 'Answer', text: 'O Khanmigo é gratuito para professores (famílias pagam US$ 4 por mês ou US$ 44 por ano). O MagicSchool tem plano gratuito e o Plus custa US$ 8,33 por mês no pagamento anual. A OpenAI oferece o ChatGPT for Teachers gratuitamente a professores K–12 verificados dos EUA até junho de 2028.' } }, { '@type': 'Question', name: 'Escolas pequenas sem muita equipe de TI podem usar IA?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. Ferramentas no navegador não exigem servidores próprios. Comece por uma tarefa, treine a equipe, escreva as regras, confira os termos de proteção de dados do fornecedor e não insira nomes de alunos. Um modelo local mantém os prompts no computador da escola, mas pede algum conhecimento técnico.' } }],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'pt-BR',
        'name': 'Ferramentas de IA para Professores 2026',
        'description': 'Comparação de ferramentas de ensino com IA mencionadas neste guia',
        'numberOfItems': 3,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Khanmigo', 'description': 'Tutoria socrática. Grátis para professores; famílias US$ 44/ano.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'MagicSchool', 'description': 'Planejamento e gestão de sala. Plano gratuito.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'ChatGPT', 'description': 'Rascunhos flexíveis de qualquer disciplina. Plano gratuito.' },
        ],
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Ensinar com IA em 2026: Estudo Harvard Mostra 2× Mais Aprendizado',
        description: 'Ensaio de Harvard: um tutor de IA mais que dobrou o ganho mediano em um curso de física. Ferramentas, prompt de 5 partes e regras para escolas.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/teaching-with-ai',
        inLanguage: 'pt-BR',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        keywords: ['IA na educação', 'Khanmigo', 'MagicSchool', 'tutoria com IA', 'prompt engineering para educadores', '2026'],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Principais Conclusões',
          isTldr: true,
          items: [
            'Tutoria com IA produziu ganhos de aprendizado mais do dobro dos de salas de aula de aprendizado ativo, em 18% menos tempo de estudo (ECA Harvard, n=194, 2024).',
            '85% dos professores e 86% dos alunos pesquisados nos EUA usaram IA no ano letivo 2024–25 (Center for Democracy & Technology).',
            'Professores que usam IA semanalmente estimam economizar 5,9 horas por semana (Gallup-Walton); prompts estruturados reduzem retrabalho.',
            'Prompt de cinco componentes para professores: Papel, Objetivo, Contexto do aluno, Restrições, Formato de saída.',
            'Para escolas brasileiras: verifique os termos de serviço de cada ferramenta e as políticas de processamento de dados de menores conforme a LGPD (Lei 13.709/2018).',
            'Detectores de IA podem marcar texto humano: em um estudo de 2023, sete detectores tiveram em média 61% de falsos positivos em redações de não nativos.',
            'Uma revisão sistemática de 2025 com 21 estudos relata ganhos de desempenho de 15% a 35% com aprendizagem apoiada por IA, conforme contexto e disciplina.',
          ],
        },
        quickFacts: {
          title: '⚡ Fatos rápidos',
          items: [
            '**Resultado do ECA de Harvard:** a tutoria com IA produziu ganhos de aprendizado de 0,73–1,3 DP em relação a salas de aula de aprendizado ativo, em 18% menos tempo (n=194, p < 10⁻⁸)',
            '**Adoção por professores:** 85% dos professores pesquisados nos EUA usaram IA no ano letivo 2024-25',
            '**Tempo economizado:** quem usa semanalmente estima 5,9 horas por semana (Gallup-Walton, autodeclarado)',
            '**Detecção de IA:** detectores podem marcar texto humano como IA, sobretudo de não nativos',
            '**Lei de IA da UE:** dever de letramento em IA (art. 4); IA de avaliação é de alto risco (Anexo III, a partir de 2 de dezembro de 2027); reconhecimento de emoções em escolas é proibido, salvo fins médicos ou de segurança',
            '**Ferramentas:** Khanmigo (tutoria), MagicSchool (aulas), ChatGPT/Claude (conteúdo flexível), Gemini Notebook (pesquisa em fontes)',
          ],
        },
        definition: {
          title: 'O que as ferramentas de ensino com IA realmente fazem',
          content: [
            '**As ferramentas de ensino com IA cumprem quatro funções distintas: tutoria personalizada, geração de planos de aula, feedback automatizado de avaliação e redução de tarefas administrativas — cada uma exige uma ferramenta diferente e uma estrutura de prompt diferente.**',
            'Os Sistemas Tutores Inteligentes (ITS), categoria de ferramentas como o Khanmigo, adaptam a dificuldade, dão feedback imediato e conduzem com perguntas socráticas em vez de entregar a resposta. Modelos de propósito geral como ChatGPT (OpenAI) e Claude (Anthropic) rascunham planos de aula, rubricas e materiais diferenciados. Ferramentas administrativas ajudam com frequência, mensagens às famílias e relatórios.',
            'Em uma frase: prompt engineering para educação não é uma ferramenta, é uma pilha, na qual cada camada cumpre um papel específico no fluxo de trabalho docente.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'As ferramentas de ensino com IA incluem sistemas de tutoria (Khanmigo), planejadores de aula (ChatGPT, Claude) e assistentes administrativos — cada um otimizado para tarefas diferentes em sala de aula.' },
          ],
        },
        toolComparison: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'O que as ferramentas de ensino com IA realmente fazem',
          content: [
            '**As ferramentas de IA para ensino fazem três coisas: tutoria adaptativa, suporte ao professor e administração.** Elas não substituem professores — elas amplificam a capacidade do professor de fornecer instrução personalizada em escala.',
          ],
        columns: ['Ferramenta', 'Melhor para', 'Contexto', 'Versão gratuita'],
        rows: [{ Ferramenta: '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)', 'Melhor para': 'Tutoria de alunos, método socrático', Contexto: 'Educação básica', 'Versão gratuita': 'Grátis p/ professores; famílias US$ 44/ano' }, { Ferramenta: '[MagicSchool](https://www.magicschool.ai)', 'Melhor para': 'Planejamento e gestão de sala', Contexto: 'Professores K-12', 'Versão gratuita': 'Sim; Plus US$ 8,33/mês (anual)' }, { Ferramenta: '[ChatGPT (OpenAI)](https://chatgpt.com)', 'Melhor para': 'Criação flexível de conteúdo', Contexto: 'Qualquer nível', 'Versão gratuita': 'Sim; plano docente dos EUA grátis' }, { Ferramenta: '[Claude (Anthropic)](https://claude.ai)', 'Melhor para': 'Análise e escrita', Contexto: 'Ensino superior', 'Versão gratuita': 'Sim (limitado)' }, { Ferramenta: '[Gemini Notebook, ex NotebookLM (Google)](https://notebooklm.google.com)', 'Melhor para': 'Perguntas sobre seus materiais', Contexto: 'Pesquisa', 'Versão gratuita': 'Sim; mais nos planos pagos' }, { Ferramenta: '[Gemini (Google)](https://gemini.google.com)', 'Melhor para': 'Análise de documentos longos', Contexto: 'Gestão escolar', 'Versão gratuita': 'Sim (limitado)' }],
          items: [
            '**Khanmigo:** tutoria socrática para alunos da educação básica. Evita dar respostas diretas e guia o raciocínio. Gratuito para professores; famílias pagam US$ 4 por mês ou US$ 44 por ano (preços dos EUA em 13 de dezembro de 2026).',
            '**MagicSchool:** ferramentas para professores: diferenciação, planejamento, comunicação com famílias e planos individualizados. Plano gratuito; Plus por US$ 8,33 por mês no pagamento anual.',
            '**Claude e ChatGPT:** modelos de propósito geral, mais flexíveis e sem proteções próprias para uso estudantil. A OpenAI oferece o ChatGPT for Teachers gratuitamente a professores K–12 verificados dos EUA até junho de 2028.',
          ],
        },
        toolUseCaseMapping: {
          title: 'IA na educação: mapa de caso de uso para ferramenta',
          content: [
            '**Nem toda ferramenta serve para toda tarefa. Escolha a ferramenta certa para cada caso de uso — modelos diferentes se destacam sob restrições diferentes (janela de contexto, temperatura, custo, velocidade).**',
          ],
          columns: ['Caso de uso', 'Ferramenta recomendada', 'Temperatura (API)', 'Verificar antes de usar'],
          rows: [
            { 'Caso de uso': 'Criação de plano de aula', 'Ferramenta recomendada': 'MagicSchool / ChatGPT', 'Temperatura (API)': '0.1–0.2', 'Verificar antes de usar': 'Fatos, tempo, BNCC' },
            { 'Caso de uso': 'Níveis de leitura diferenciados', 'Ferramenta recomendada': 'Claude', 'Temperatura (API)': '0.1–0.2', 'Verificar antes de usar': 'Fatos mantidos, nível certo' },
            { 'Caso de uso': 'Tutoria de alunos (socrática)', 'Ferramenta recomendada': 'Khanmigo', 'Temperatura (API)': 'n/a (predefinido)', 'Verificar antes de usar': 'Configurações de dados' },
            { 'Caso de uso': 'Feedback alinhado à rubrica', 'Ferramenta recomendada': 'Claude', 'Temperatura (API)': '0.2', 'Verificar antes de usar': 'Notas e trechos citados' },
            { 'Caso de uso': 'Rascunhos de comunicação com famílias', 'Ferramenta recomendada': 'ChatGPT', 'Temperatura (API)': '0.3–0.5', 'Verificar antes de usar': 'Nomes, tom, datas' },
            { 'Caso de uso': 'Revisão de currículo ou de políticas', 'Ferramenta recomendada': 'Gemini', 'Temperatura (API)': '0.1', 'Verificar antes de usar': 'Citações contra a fonte' },
          ],
        },
        localLLMs: {
          title: 'IA em escolas privadas: LLMs locais para privacidade de dados',
          content: [
            'Para escolas com exigências rígidas de privacidade, sob a LGPD ou o GDPR, LLMs locais via [Ollama](/pt/local-llms/how-to-install-ollama) são uma opção: os prompts são processados no computador da escola, sem envio a um provedor de nuvem. Um notebook com 16 GB de RAM roda um modelo da classe 8B, como o Qwen3 8B, para rascunhos de aula e feedback formativo. A PromptQuorum não testou isso em sala de aula, e a qualidade costuma ser inferior à dos grandes modelos na nuvem. Veja [O que são LLMs locais?](/pt/local-llms/what-are-local-llms).',
          ],
        },
        promptStructure: {
          title: 'Como escrever prompts para tarefas de ensino',
          content: [
            '**Um prompt estruturado (ano, disciplina, objetivo, conhecimento prévio, tempo e formato) gera um rascunho bem mais utilizável; sem estrutura, sai um texto genérico que exige muita revisão. Revise sempre antes da aula.**',
            '[Prompt engineering](/pt/prompt-engineering/what-is-prompt-engineering) é a prática de elaborar instruções precisas e estruturadas que orientam a saída da IA. Para professores, a diferença entre um resultado utilizável e um inutilizável está quase sempre na especificidade do prompt, não na capacidade do modelo.',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'Pense nos prompts de IA como receitas: prompts vagos ("faça algo gostoso") geram resultados inconsistentes; prompts detalhados ("asse um bolo de chocolate a 180°C por 35 minutos com chocolate meio amargo") geram resultados confiáveis.' },
          ],
        },
        promptFramework: {
          id: 'the-five-component-teacher-prompt',
          title: 'O Prompt de Professor de Cinco Componentes',
          content: [
            '**Um prompt de professor eficaz inclui cinco componentes que juntos eliminam a ambiguidade e produzem materiais utilizáveis.**',
          ],
          numberedItems: [
            '**Papel:** "Você é um professor experiente do ensino fundamental focado em matemática do 5º ano."',
            '**Objetivo:** "Crie um plano de aula de 45 minutos sobre frações."',
            '**Contexto do aluno:** "Turma de 28 alunos, nível misto, 6 alunos abaixo do nível de série em operações numéricas."',
            '**Restrições:** "Sem tecnologia — sem vídeos, sem quizzes online. Apenas recursos impressos."',
            '**Formato de saída:** "Markdown: Objetivos (3 pontos), Materiais, Sequência de atividades (cronometradas), Verificações de avaliação."',
          ],
        },
        goodExample: {
          title: 'O prompt de professor de cinco componentes',
          content: [
            'Prompt bom — estrutura de cinco componentes:',
          ],
          blockquote: 'Você é um professor experiente de matemática do 5º ano. Crie uma aula de 45 minutos sobre adição de frações com denominadores diferentes. Os alunos entendem frações equivalentes, mas ainda não as somaram. Inclua: um aquecimento de 10 minutos com modelos visuais, 15 minutos de instrução direta com três exemplos resolvidos, 15 minutos de prática em duplas e um bilhete de saída de 5 minutos. Alinhe à habilidade EF05MA07 da BNCC. Gere apenas o plano de aula, com títulos de seção, distribuição de tempo e lista de materiais.',
          items: [
            'A versão estruturada produz um documento com seções alinhadas à rubrica, atividades com tempo definido e lista de materiais. Pronto para usar ou refinar — não para reescrever.',
          ],
          callouts: [
            { type: '📌', label: 'Ponto-chave', text: 'Os cinco componentes são: (1) Papel, (2) Objetivo, (3) Contexto do aluno, (4) Restrições, (5) Formato de saída. Usar os cinco reduz o retrabalho.' },
          ],
        },
        assessmentPrompt: {
          title: 'Como usar prompts de IA para feedback de avaliação?',
          content: [
            '**Para avaliação formativa, inclua os critérios da sua rubrica diretamente no prompt, para que a IA compreenda seus padrões de correção e os aplique de forma consistente a todas as produções dos alunos.**',
            'As grandes [janelas de contexto](/pt/prompt-engineering/context-windows-explained-why-ai-forgets) (cerca de 1 milhão de tokens nos modelos Claude e GPT-6 atuais) comportam as redações de uma turma inteira. Lotes menores são mais fáceis de conferir. Retire os nomes antes de enviar e use só ferramentas aprovadas pela escola.',
          ],
          blockquote: 'Você é um professor experiente de Língua Portuguesa do 7º ano. Analise esta redação argumentativa de aluno usando esta rubrica: tese clara (4 pts), três argumentos de apoio com evidências (12 pts), reconhecimento de contra-argumento (4 pts), transições formais (3 pts), conclusão que reforça a tese (3 pts). Para cada critério: informe a pontuação, cite a frase relevante e escreva uma sugestão específica de melhoria. Pontuação total de 26.',
          callouts: [
            { type: '⚠️', label: 'Atenção', text: 'A IA não avalia voz, originalidade ou qualidade subjetiva da escrita de forma confiável — use o feedback da IA para mecânica e estrutura, nunca para notas holísticas de rubrica em critérios subjetivos. Mantenha a nota somativa final humana.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'Prompts de IA prontos para copiar para professores', content: ['**Informe papel, turma, objetivo e formato e refine com perguntas de seguimento. Não cole nomes, notas ou registros de necessidades especiais de alunos identificáveis em ferramenta não aprovada pela escola.**'], items: ['**Unidade didática:** "Planeje uma unidade de 4 aulas sobre [tema] para o [ano]. Para cada aula dê objetivo, uma atividade, uma checagem de compreensão e materiais."', '**Teste:** "Escreva 10 questões de múltipla escolha sobre [tema] para o [ano]: 4 fáceis, 4 médias e 2 difíceis. Marque a correta e explique cada erro."', '**Nível de leitura:** "Reescreva este texto para o [ano], mantendo fatos e termos-chave."', '**Recado às famílias:** "Redija um recado cordial de 100 palavras sobre [evento], sem nomes de alunos."', '**Seguimento:** divida tarefas grandes e peça "Mais curto", "Adicione um exemplo" ou "Que afirmações devo verificar?".', '**Salve o contexto:** ano, currículo e estilo em um projeto ou instruções, sem dados pessoais de alunos.'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: 'A tutoria com IA melhora os resultados de aprendizado?',
          content: [
            '**Os estudos disponíveis indicam que sim, com limites.** O ensaio randomizado de Harvard (Kestin et al., 194 estudantes de física) constatou ganho mediano de aprendizado mais que o dobro do da aula ativa, com efeito de 0,73 a 1,3 desvio-padrão. Uma revisão sistemática de 2025 com 21 estudos relata ganhos de 15% a 35%.',
          ],
        items: ['Ganho mediano mais que dobrado no grupo com tutor de IA', 'Tempo mediano de 49 minutos (IA) contra 60 minutos (aula ativa)', 'Alunos relataram mais engajamento e motivação', 'Significância estatística: p < 10⁻⁸'],
        },
        integrityProblem: {
          title: 'Quão detectável é o uso indevido de IA nas escolas?',
          content: [
            '**Detectores de IA podem marcar texto humano como gerado por IA; uma pontuação sozinha não prova má conduta. Em um estudo de 2023, sete detectores marcaram por engano em média 61% de 91 redações de não nativos em inglês, e acertaram quase sempre nas de alunos do 8º ano dos EUA.**',
            'A integridade acadêmica é um desafio central. O uso é amplo (86% dos alunos na pesquisa CDT de 2024–25), e as regras de cada escola sobre o que é permitido variam.',
            'O problema da detecção tem três camadas críticas:',
          ],
          items: [
            '**Falsos positivos** — pesquisas mostram que quem escreve em inglês como segunda língua é marcado muito mais',
            '**Texto híbrido** — rascunhos de IA muito editados pelo aluno são mais difíceis de detectar',
            '**Lacuna de políticas** — algumas universidades estão trocando proibições totais por regras de divulgação que pedem para citar a ajuda da IA',
          ],
          callouts: [
            { type: '⚠️', label: 'Atenção', text: 'Pesquisas mostram que não nativos são marcados muito mais. Nunca acuse um aluno só pelo detector; converse e confira rascunhos e fontes.' },
          ],
        },
        integrityCloser: {
          content: [
            'Resultados de detectores não são prova definitiva. Muitas instituições combinam revisão humana com regras de divulgação do uso de IA.',
          ],
        },
        regulatoryContext: {
          id: 'eu-ai-act-schools',
          title: 'Conformidade Legal para Escolas (LGPD e Lei de IA da UE)',
          content: [
            '**Para escolas brasileiras:** a LGPD (Lei 13.709/2018, art. 14) exige que o tratamento de dados de crianças e adolescentes atenda ao melhor interesse deles; para crianças, há consentimento específico e em destaque de um dos pais ou responsável. Isto não é aconselhamento jurídico.',
            '**Para escolas da UE:** a Lei de IA classifica como de alto risco a IA que decide admissões, avalia resultados de aprendizagem, define o nível de ensino ou fiscaliza provas. Após alteração de 2026, essas obrigações valem a partir de 2 de dezembro de 2027: supervisão humana, guarda de registros (em geral por ao menos seis meses), informação e explicação aos alunos. O dever de letramento em IA (art. 4) vale desde fevereiro de 2025.',
          ],
        items: ['Supervisão humana da IA de alto risco por pessoal treinado', 'Guardar os registros do sistema, em geral por ao menos seis meses', 'Informar os alunos quando um sistema de alto risco decide ou ajuda a decidir sobre eles', 'Explicar uma decisão apoiada por IA quando a pessoa pedir'],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: 'Passo a Passo: Integrar IA no Seu Ensino',
          numberedItems: [
            '**Comece com geração de conteúdo, não com avaliação.** O menor risco de IA na educação é gerar rascunhos de materiais que você revisa antes do uso.',
            '**Use o prompt de cinco componentes para cada solicitação.** Papel + Objetivo + Contexto do aluno + Restrições + Formato.',
            '**Use temperatura baixa em conteúdo factual quando a ferramenta permitir.** Para ciências, matemática ou história, isso reduz a variação, mas confira os fatos.',
            '**Verifique a conformidade com LGPD antes de compartilhar dados de alunos com qualquer ferramenta.** Nunca insira nomes completos de alunos ou informações de IEP/504 em ferramentas de IA a menos que haja DPA adequado.',
            '**Itere sobre prompts que não funcionam.** Se a saída for genérica, adicione mais contexto do aluno.',
          ],
        },
        regulatoryRegionalContext: {
          title: 'Regulamentações globais de IA na educação',
          content: [
            'A Lei de IA da UE proíbe o reconhecimento de emoções em escolas e locais de trabalho, salvo por motivos médicos ou de segurança. A China exige desde 1º de setembro de 2025 a identificação de conteúdo gerado por IA. O Ministério da Educação do Japão (MEXT) atualizou em dezembro de 2024 sua orientação escolar: não proíbe nem obriga o uso e destaca segurança, proteção de dados e direitos autorais. No Brasil, o PL 2338/2023 segue em tramitação; o tratamento de dados segue a LGPD.',
          ],
        },
        commonMistakes: {
          title: 'Erros comuns ao usar IA na educação',
          content: [
            '**Estes seis erros custam tempo e podem criar problemas legais ou éticos; todos se evitam com um processo claro.**',
          ],
          items: [
            '**Usar IA como substituta da correção em vez de ferramenta de feedback:** a IA gera notas de rubrica plausíveis, mas não avalia de forma confiável originalidade, voz ou qualidade da argumentação em textos longos. Use IA para feedback formativo em trabalhos de baixo impacto; mantenha o julgamento somativo humano.',
            '**Prompts sem estrutura no planejamento:** "faça uma aula sobre fotossíntese" gera um rascunho genérico que exige muita edição. Informe sempre ano, conhecimento prévio, tempo e formato.',
            '**Depender demais de detectores de IA:** eles podem marcar texto humano, sobretudo de não nativos. A pontuação é motivo de conversa, não prova.',
            '**Ignorar a LGPD e a Lei de IA da UE:** no Brasil, dados de menores exigem cuidado conforme o art. 14 da LGPD; na UE, o letramento em IA (art. 4) já vale, e a IA que avalia ou decide admissões tem deveres de alto risco a partir de 2 de dezembro de 2027.',
            '**Aleatoriedade alta em conteúdo factual:** se a ferramenta ou API permitir ajustar a temperatura, use valor baixo para fatos e rubricas. Isso reduz a variação, mas não elimina erros; confira.',
            '**Não ensinar os alunos a usar prompts de forma eficaz:** alunos que digitam "escreva minha redação sobre fotossíntese" não aprendem nada. Alunos que digitam "explique fotossíntese em nível de 8º ano e depois me faça perguntas sobre os três conceitos principais" aprendem ativamente. Crie um modelo de prompt de sala de aula que os alunos devam usar em todas as interações com IA. Exija que informem o objetivo de aprendizagem, o que já sabem e em que formato querem a resposta. Isso transforma a IA de atalho em ferramenta de aprendizagem.',
          ],
          callouts: [
            { type: '🛠️', label: 'Boa prática', text: 'Anote qual ferramenta usou, para qual tarefa e com quais ajustes. Ajuda a melhorar os prompts e apoia os deveres de registro da Lei de IA e a responsabilização da LGPD.' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'Os tutores de IA realmente melhoram os resultados de aprendizado?', a: 'Segundo os estudos disponíveis, sim, com limites. Um ensaio randomizado de Harvard com 194 estudantes de física constatou ganho mediano mais que o dobro do da aula ativa, em 49 minutos contra 60. Uma revisão de 2025 com 21 estudos relata ganhos de 15% a 35%.' },
            { q: 'Qual é a melhor ferramenta de IA para professores em 2026?', a: 'Depende da tarefa. O Khanmigo foi feito para tutoria socrática e é gratuito para professores. O MagicSchool cobre planos de aula, planos individualizados e mensagens às famílias. ChatGPT e Claude são flexíveis para rascunhos, e o Gemini Notebook responde com base nos documentos enviados.' },
            { q: 'Quanto tempo a IA pode economizar dos professores por semana?', a: 'Na pesquisa Gallup-Walton, professores que usam IA ao menos semanalmente estimaram economizar 5,9 horas por semana. É um dado autodeclarado. Na mesma pesquisa, 64% dos que usam IA disseram que os materiais adaptados ficaram melhores.' },
            { q: 'O uso de IA na educação é legal segundo as regulamentações da UE e a LGPD brasileira?', a: 'Sim, com condições. IA que avalia aprendizagem, decide admissões ou fiscaliza provas é de alto risco (Anexo III da Lei de IA), com obrigações a partir de 2 de dezembro de 2027; o letramento em IA (art. 4) vale desde fevereiro de 2025. No Brasil, a LGPD (art. 14) rege o tratamento de dados de crianças e adolescentes.' },
            { q: 'Softwares de detecção de IA identificam de forma confiável a cola acadêmica?', a: 'Não o suficiente para decidir sozinhos. Em um estudo de 2023, sete detectores marcaram por engano em média 61% de redações de não nativos. Use a pontuação como um sinal entre outros: rascunhos, fontes e conversa com o aluno.' },
            { q: 'Qual configuração de temperatura os professores devem usar no planejamento de aulas com IA?', a: 'Se a ferramenta ou API permitir, use valor baixo em conteúdo factual, como rubricas e currículo, e mais alto para ideias. Muitos aplicativos de chat e alguns modelos novos não permitem ajuste. Temperatura baixa reduz a variação, mas não garante os fatos.' },
            { q: 'As ferramentas de IA ajudam na instrução diferenciada?', a: 'Sim. Um modelo de IA reescreve o mesmo conteúdo em vários níveis de leitura em segundos. Prompt: "Reescreva este trecho no nível da série [N]. Preserve os fatos. Troque palavras difíceis por mais simples. Mantenha a estrutura dos parágrafos." Confira se nada se perdeu.' },
            { q: 'Qual deve ser o primeiro passo de uma escola brasileira para adotar IA em conformidade com a LGPD?', a: 'Antes de usar qualquer ferramenta de IA com dados de alunos, verifique os termos de serviço e as políticas de dados de menores de cada fornecedor. O art. 14 da LGPD exige que o tratamento atenda ao melhor interesse da criança e do adolescente e, para crianças, consentimento específico de um dos pais ou responsável. Não insira nomes completos nem dados de planos de ensino individualizado sem um acordo de tratamento de dados (DPA) adequado. Isto não é aconselhamento jurídico.' },
            { q: 'Como as escolas devem tratar o letramento em IA previsto na Lei de IA da UE?', a: 'O art. 4 pede que os implantadores, inclusive escolas, adotem medidas que apoiem o letramento em IA do pessoal que usa IA, conforme seus conhecimentos e o contexto. Temas práticos: como a ferramenta erra, quando uma pessoa deve decidir e como registrar decisões. Guarde o registro do treinamento.' },
            { q: 'O que é o Khanmigo e como difere do ChatGPT para alunos?', a: 'O Khanmigo é o tutor e assistente de IA da Khan Academy, que guia com perguntas em vez de entregar a resposta. O ChatGPT responde diretamente por padrão, o que é rápido, mas pode reduzir o esforço que favorece o aprendizado.' },
            { q: 'Como criar uma política de uso de IA para a escola?', a: 'Defina quatro pontos: (1) tarefas permitidas, (2) o que precisa ser declarado, (3) usos proibidos, como respostas de prova e plágio, e (4) como atribuir conteúdo gerado. Acrescente regras sobre dados de alunos e revise a cada seis meses.' },
            { q: 'Quais ferramentas de IA são gratuitas para professores?', a: 'O Khanmigo é gratuito para professores (famílias pagam US$ 4 por mês ou US$ 44 por ano). O MagicSchool tem plano gratuito e o Plus custa US$ 8,33 por mês no pagamento anual. A OpenAI oferece o ChatGPT for Teachers gratuitamente a professores K–12 verificados dos EUA até junho de 2028.' },
            { q: 'Escolas pequenas sem muita equipe de TI podem usar IA?', a: 'Sim. Ferramentas no navegador não exigem servidores próprios. Comece por uma tarefa, treine a equipe, escreva as regras, confira os termos de proteção de dados do fornecedor e não insira nomes de alunos. Um modelo local mantém os prompts no computador da escola, mas pede algum conhecimento técnico.' },
          ],
        },
        relatedReading: {
          title: 'Leituras Relacionadas',
          items: [{ title: 'O que é Prompt Engineering?', url: '/pt/prompt-engineering/what-is-prompt-engineering' }, { title: 'Temperatura e Top-P', url: '/pt/prompt-engineering/temperature-and-top-p-control-ai-creativity' }, { title: 'Persona Prompting', url: '/pt/prompt-engineering/persona-prompting' }, { title: 'Chain-of-Thought', url: '/pt/prompt-engineering/chain-of-thought-prompting' }, { title: 'Prompt com restrições', url: '/pt/prompt-engineering/constrained-prompting' }, { title: 'Extrair e resumir', url: '/pt/prompt-engineering/extract-and-summarise' }, { title: 'Pesquisa com IA', url: '/pt/prompt-engineering/ai-powered-research' }, { title: 'Limitações da IA', url: '/pt/prompt-engineering/ai-limitations-what-llms-cant-do' }, { title: 'Os 5 blocos de um prompt', url: '/pt/prompt-engineering/5-building-blocks-every-prompt-needs' }],
        },
        sources: {
          title: 'Fontes',
          items: [
            '[Kestin et al. "AI tutoring outperforms in-class active learning", Scientific Reports](https://www.nature.com/articles/s41598-025-97652-6) — ensaio randomizado com 194 estudantes',
            '[Kwak, 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — revisão sistemática de 21 estudos',
            '[Regulamento (UE) 2024/1689, Lei de IA](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — texto original do regulamento',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — uso de IA por professores e alunos dos EUA em 2024–25',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — tempo economizado segundo quem usa IA semanalmente',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — falsos positivos de sete detectores',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — dever de letramento em IA, texto alterado',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — datas de aplicação, incluindo 2 de dezembro de 2027 para o Anexo III',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — planos e preços',
          ],
        },
      },
    },

    fr: {
  freshness_tier: 'annual',
  theme: 'Use Cases',
  designSkin: 'hub',
  heroImage: '/images/teaching-with-ai-overview-hero-fr.webp',
  title: 'Enseigner avec l\'IA en 2026 : étude Harvard révèle un gain de 2× — outils, prompts et guide loi IA de l\'UE',
  intro: '**Pour bien enseigner avec l\'IA en 2026 : utilisez un prompt structuré en cinq composants (rôle, objectif, contexte des élèves, contraintes, format de sortie), choisissez l\'outil selon la tâche (Khanmigo pour le tutorat, MagicSchool pour préparer les cours, Claude ou ChatGPT pour les brouillons), gardez une température basse pour les contenus factuels si l\'outil le permet et, dans les établissements de l\'UE, soutenez la maîtrise de l\'IA du personnel au titre de l\'article 4 du règlement IA.** Un essai randomisé de Harvard auprès de 194 étudiants en physique a mesuré un gain d\'apprentissage médian plus que doublé avec un tuteur IA par rapport à un cours en pédagogie active, avec une durée médiane de 49 minutes contre un cours de 60 minutes. En 2024–2025, 85 % des enseignants et 86 % des élèves américains interrogés ont utilisé l\'IA (Center for Democracy & Technology). L\'enjeu est la structure : un prompt vague donne un brouillon générique, les enseignants qui utilisent l\'IA chaque semaine estiment gagner 5,9 heures par semaine (enquête Gallup-Walton) et les établissements de l\'UE ont des obligations au titre du règlement IA.',
  publishDate: '2026-03-23',
  dateModified: '2026-12-13',
  readTime: '8 min de lecture',
  seoTitle: 'Enseigner avec l\'IA en 2026: Doubler les résultats',
  metaDescription: 'Étude Harvard : un tuteur IA a plus que doublé le gain d\'apprentissage. Khanmigo, MagicSchool, Claude, prompts pour enseignants et règlement IA.',
  educationalLevel: 'Débutant',
  audience: 'Enseignants, administrateurs scolaires et professionnels de l\'éducation utilisant des outils IA',
  aboutTopics: ['IA en éducation', 'Khanmigo', 'Loi IA de l\'UE'],
  howToName: 'Comment enseigner avec l\'IA',
  specific_year: 2026,
  next_refresh_due: '2027-05-04',
  primaryTerm: 'Enseigner avec l\'IA',
  ogDescription: '85 % des enseignants américains interrogés ont utilisé l\'IA en 2024–2025. Selon Harvard, un tuteur IA a plus que doublé le gain médian. Avec le prompt en 5 parties et le règlement IA.',
  twitterDescription: 'Tutorat IA : gains 2×, 18 % moins de temps d\'études (Harvard RCT, n=194). Meilleurs outils et framework de prompt pour enseignants.',
  toc: [
    { label: 'Ce que les outils pédagogiques IA font vraiment', anchor: '#what-ai-teaching-tools-actually-do' },
    { label: 'Quels outils IA les enseignants doivent-ils utiliser en 2026 ?', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
    { label: 'Comment rédiger des prompts pour les tâches pédagogiques', anchor: '#how-to-write-prompts-for-teaching-tasks' },
    { label: 'Le prompt pédagogue à cinq composants', anchor: '#the-five-component-teacher-prompt' },
    { label: 'Comment rédiger des prompts IA pour les commentaires d\'évaluation ?', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: 'Prompts IA prêts à copier pour les enseignants', anchor: '#ready-ai-prompts-for-teachers' },
    { label: 'Le tutorat par IA améliore-t-il vraiment les résultats ?', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
    { label: 'La triche par IA est-elle détectable dans les écoles ?', anchor: '#how-detectable-is-ai-cheating-in-schools' },
    { label: 'Comment la Loi IA de l\'UE affecte-t-elle les écoles ?', anchor: '#how-does-the-eu-ai-act-affect-schools' },
    { label: 'Erreurs courantes dans l\'utilisation de l\'IA en éducation', anchor: '#common-mistakes-when-using-ai-in-education' },
    { label: 'Étape par étape : intégrer l\'IA dans l\'enseignement', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
    { label: 'Lectures complémentaires', anchor: '#related-reading' },
    { label: 'Questions fréquemment posées', anchor: '#faq' },
    { label: 'Sources et ressources supplémentaires', anchor: '#sources-further-reading' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/fr/prompt-engineering/teaching-with-ai',
    inLanguage: 'fr',
    headline: 'Enseigner avec l\'IA en 2026 : étude Harvard révèle un gain de 2× — outils, prompts et guide loi IA de l\'UE',
    description: 'Essai de Harvard : un tuteur IA a plus que doublé le gain médian dans un cours de physique. Outils, prompt en 5 parties et obligations du règlement IA.',
    datePublished: '2026-03-23',
    dateModified: '2026-12-13',
    proficiencyLevel: 'Débutant',
    author: {
      '@type': 'Person',
      name: 'Hans Kuepper',
      sameAs: 'https://www.linkedin.com/in/hanskuepper/',
    },
    about: [
      { '@type': 'Thing', name: 'IA en éducation' },
      { '@type': 'SoftwareApplication', name: 'Khanmigo' },
      { '@type': 'Legislation', name: 'Loi IA de l\'UE' },
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'Teacher',
      audienceType: 'Enseignants, administrateurs scolaires, professionnels de l\'éducation',
    },
    educationalLevel: 'K-12, Enseignement supérieur',
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.promptquorum.com/logo.svg',
      },
    },
    image: buildOgImageObject(OG_SLUG, 'fr'),
    keywords: ['IA tutoring', 'IA en éducation', 'Khanmigo', 'planification pédagogique', 'ChatGPT enseignants', 'Claude éducation', 'engineering des prompts enseignement'],
    mentions: [
      { '@type': 'SoftwareApplication', name: 'Khanmigo' },
      { '@type': 'SoftwareApplication', name: 'MagicSchool' },
      { '@type': 'SoftwareApplication', name: 'ChatGPT' },
      { '@type': 'SoftwareApplication', name: 'Claude' },
      { '@type': 'SoftwareApplication', name: 'Gemini' },
      { '@type': 'SoftwareApplication', name: 'Gemini Notebook' },
      { '@type': 'Organization', name: 'Harvard University' },
      { '@type': 'Organization', name: 'Khan Academy' },
      { '@type': 'Organization', name: 'PromptQuorum' },
    ],
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'fr',
    mainEntity: [{ '@type': 'Question', name: 'Le tutorat par IA améliore-t-il vraiment les résultats d\'apprentissage ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui d\'après les études disponibles, avec des limites. Un essai randomisé de Harvard sur 194 étudiants en physique a mesuré un gain médian plus que doublé avec un tuteur IA, en 49 minutes contre un cours de 60. Une revue de 2025 de 21 études rapporte des gains de 15 % à 35 %.' } }, { '@type': 'Question', name: 'Quel est le meilleur outil IA pour les enseignants en 2026 ?', acceptedAnswer: { '@type': 'Answer', text: 'Cela dépend de la tâche. Khanmigo est conçu pour le tutorat socratique et gratuit pour les enseignants. MagicSchool couvre plans de cours, aménagements et messages aux familles. ChatGPT et Claude sont souples pour les brouillons, et Gemini Notebook répond à partir de vos documents.' } }, { '@type': 'Question', name: 'Combien de temps l\'IA peut-elle économiser aux enseignants chaque semaine ?', acceptedAnswer: { '@type': 'Answer', text: 'Dans une enquête Gallup-Walton, les enseignants qui utilisent l\'IA au moins chaque semaine estiment gagner 5,9 heures par semaine. C\'est déclaratif. Dans la même enquête, 64 % des utilisateurs jugent leurs supports adaptés meilleurs.' } }, { '@type': 'Question', name: 'L\'IA en éducation est-elle juridiquement autorisée selon la législation de l\'UE ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui, sous conditions. L\'IA qui évalue des acquis, décide d\'admissions ou surveille des examens est à haut risque (annexe III), avec des obligations à partir du 2 décembre 2027. Les mesures de maîtrise de l\'IA (art. 4) s\'appliquent depuis février 2025 et la reconnaissance des émotions est interdite à l\'école, sauf raisons médicales ou de sécurité. Le RGPD s\'applique aux données des élèves.' } }, { '@type': 'Question', name: 'Le logiciel de détection d\'IA détecte-t-il fiablement la triche académique ?', acceptedAnswer: { '@type': 'Answer', text: 'Pas assez pour trancher seuls. En 2023, sept détecteurs ont signalé à tort en moyenne 61 % de rédactions de non-natifs. Traitez un score comme un indice parmi d\'autres, avec les brouillons, les sources et un échange.' } }, { '@type': 'Question', name: 'Quel réglage de température les enseignants doivent-ils utiliser pour la planification pédagogique IA ?', acceptedAnswer: { '@type': 'Answer', text: 'Si l\'outil ou l\'API le permet, une valeur basse pour les contenus factuels (grilles, programme) et plus haute pour le remue-méninges. Beaucoup d\'applications de chat et certains modèles récents ne le permettent pas. Une température basse réduit la variation sans garantir les faits.' } }, { '@type': 'Question', name: 'L\'IA peut-elle aider à la pédagogie différenciée ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. Un modèle d\'IA peut réécrire le même contenu à plusieurs niveaux de lecture en quelques secondes. Prompt : « Réécris ce passage pour le niveau [N]. Conserve tous les faits. Remplace le vocabulaire complexe par des équivalents simples. Garde la structure des paragraphes. » Vérifiez que rien n\'a disparu.' } }, { '@type': 'Question', name: 'Comment les écoles doivent-elles gérer les compétences IA pour les enseignants selon la Loi IA de l\'UE ?', acceptedAnswer: { '@type': 'Answer', text: 'L\'article 4 du règlement IA demande aux déployeurs, dont les écoles, des mesures qui soutiennent la maîtrise de l\'IA du personnel concerné, selon ses connaissances et le contexte. Thèmes pratiques : les erreurs de l\'outil, quand un humain doit décider, comment documenter. Gardez une trace de la formation.' } }, { '@type': 'Question', name: 'Qu\'est-ce que Khanmigo et comment diffère-t-il de ChatGPT pour les élèves ?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo est le tuteur et assistant IA de Khan Academy. Il guide par des questions au lieu de donner la réponse. ChatGPT répond directement par défaut, ce qui est rapide mais peut réduire l\'effort utile à l\'apprentissage. Pour les brouillons de l\'enseignant, un assistant généraliste est plus souple.' } }, { '@type': 'Question', name: 'Comment créer une politique d\'utilisation d\'IA pour mon école ?', acceptedAnswer: { '@type': 'Answer', text: 'Définissez quatre points : (1) les tâches autorisées (remue-méninges, exercices, retours), (2) ce qui doit être déclaré, (3) les usages interdits (réponses d\'examen, plagiat), (4) l\'attribution des contenus générés. Ajoutez des règles sur les données des élèves, révisez tous les six mois et couvrez l\'article 4 et l\'annexe III.' } }, { '@type': 'Question', name: 'Peut-on saisir des données d\'élèves dans un outil d\'IA ?', acceptedAnswer: { '@type': 'Answer', text: 'Uniquement dans les outils approuvés par l\'établissement selon ses règles de protection des données. Dans l\'UE, cela suppose en général un contrat de sous-traitance avec le fournisseur (article 28 du RGPD). Retirez noms, notes et dossiers d\'aménagement, et utilisez des pseudonymes.' } }, { '@type': 'Question', name: 'Quels outils d\'IA sont gratuits pour les enseignants ?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo est gratuit pour les enseignants (les familles paient 4 USD par mois ou 44 USD par an). MagicSchool a une offre gratuite et Plus coûte 8,33 USD par mois en paiement annuel. OpenAI offre ChatGPT for Teachers aux enseignants K–12 américains vérifiés jusqu\'en juin 2028.' } }, { '@type': 'Question', name: 'Les petits établissements sans équipe informatique peuvent-ils utiliser l\'IA ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. Les outils en navigateur ne demandent aucun serveur. Commencez par une tâche, formez le personnel, écrivez les règles, vérifiez les conditions de protection des données et n\'entrez pas de noms. Un modèle local garde les prompts sur un ordinateur de l\'établissement mais demande quelques compétences.' } }],
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    inLanguage: 'fr',
    name: 'Comment intégrer l\'IA dans l\'enseignement',
    url: 'https://www.promptquorum.com/fr/prompt-engineering/teaching-with-ai',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Définissez les objectifs d\'apprentissage et les évaluations avant d\'introduire l\'IA',
        text: 'Spécifiez ce que les élèves doivent savoir et comment vous l\'évaluerez. Concevez ensuite où l\'IA amplifie l\'enseignement.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Utilisez l\'IA pour la pratique personnalisée et la rétroaction immédiate, pas pour la notation',
        text: 'L\'IA excelle dans la création de problèmes pratiques et la fourniture de rétroaction immédiate. Évitez d\'utiliser l\'IA pour la notation subjective sans révision humaine.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Enseignez aux élèves à valider les résultats d\'IA et à reconnaître les hallucinations',
        text: 'Montrez aux élèves la validation multi-modèle et la vérification des faits par rapport aux sources primaires pour développer la pensée critique et les compétences IA.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Créez un modèle de prompt structuré que les élèves utilisent pour toutes les interactions IA',
        text: 'Utilisez Rôle → Objectif → Portée → Format de sortie → Méthode de validation. Pratiquez ce modèle ensemble jusqu\'à ce que les élèves reconnaissent que les prompts vagues produisent des réponses vagues.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Établissez des directives claires pour l\'utilisation d\'IA pour des tâches spécifiques',
        text: 'Soyez explicite sur les tâches où l\'IA est autorisée (remue-méninges, problèmes pratiques) et où elle ne l\'est pas (réponses aux examens, code sans attribution).',
      },
    ],
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'fr',
    name: 'Outils IA pour enseignants 2026',
    description: 'Comparaison des outils pédagogiques IA pour utilisation en classe',
    url: 'https://www.promptquorum.com/fr/prompt-engineering/teaching-with-ai',
    numberOfItems: 6,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Khanmigo', description: 'Tutorat socratique. Gratuit pour les enseignants ; familles 44 USD/an.' },
      { '@type': 'ListItem', position: 2, name: 'MagicSchool', description: 'Préparation des cours et gestion de classe. Offre gratuite.' },
      { '@type': 'ListItem', position: 3, name: 'ChatGPT', description: 'Brouillons souples, toutes matières. Offre gratuite.' },
      { '@type': 'ListItem', position: 4, name: 'Claude', description: 'Analyse et rédaction. Supérieur et tâches complexes. Offre gratuite.' },
      { '@type': 'ListItem', position: 5, name: 'Gemini Notebook', description: 'Réponses fondées sur vos documents. Ex-NotebookLM. Offre gratuite.' },
      { '@type': 'ListItem', position: 6, name: 'Gemini', description: 'Analyse de longs documents. Direction d\'établissement. Offre gratuite.' },
    ],
  },
  sections: {
    tldr: {
      title: 'Points clés',
      isTldr: true,
      items: [
        'Les tuteurs IA ont produit des gains d\'apprentissage plus que deux fois supérieurs aux salles de classe d\'apprentissage actif dans l\'étude randomisée contrôlée de Harvard 2024 (194 élèves ; taille d\'effet 0,73–1,3 SD) en 18 % moins de temps',
        '85 % des enseignants et 86 % des élèves américains interrogés ont utilisé l\'IA en 2024–2025 (Center for Democracy & Technology)',
        'Les enseignants qui utilisent l\'IA chaque semaine estiment gagner 5,9 heures par semaine (Gallup-Walton) ; un prompt structuré réduit les retouches',
        'Les détecteurs d\'IA peuvent signaler à tort des textes humains : en 2023, sept détecteurs ont eu 61 % de faux positifs en moyenne sur des rédactions de non-natifs',
        'Le règlement IA demande de soutenir la maîtrise de l\'IA du personnel (art. 4, depuis février 2025) ; les règles « à haut risque » pour l\'IA d\'évaluation s\'appliquent à partir du 2 décembre 2027',
        'Une revue systématique de 2025 portant sur 21 études rapporte des gains de 15 % à 35 % avec un apprentissage assisté par IA, selon le contexte et la matière',
        'Les modèles actuels GPT-6, Claude 5.5 et Gemini 4 offrent des fenêtres de contexte d\'environ 1 million de tokens ; en classe, la longueur décide rarement du choix',
      ],
    },
    quickFacts: {
      title: '⚡ Faits rapides',
      items: [
        '**Résultat de l\'essai randomisé Harvard :** Le tutorat par IA a produit des gains d\'apprentissage de 0,73–1,3 SD par rapport aux salles de classe d\'apprentissage actif en 18 % moins de temps (n=194, p < 10⁻⁸)',
        '**Adoption :** 85 % des enseignants américains interrogés ont utilisé l\'IA en 2024–2025',
        '**Temps gagné :** les utilisateurs hebdomadaires estiment 5,9 heures par semaine (Gallup-Walton, déclaratif)',
        '**Détection :** les détecteurs peuvent prendre un texte humain pour de l\'IA, surtout celui d\'un non-natif',
        '**Règlement IA :** devoir de maîtrise de l\'IA (art. 4) ; l\'IA d\'évaluation est à haut risque (annexe III, dès le 2 décembre 2027) ; la reconnaissance des émotions à l\'école est interdite, sauf raisons médicales ou de sécurité',
        '**Outils :** Khanmigo (tutorat), MagicSchool (cours), ChatGPT/Claude (contenus), Gemini Notebook (recherche sur sources)',
      ],
    },
    definition: {
      id: 'what-ai-teaching-tools-actually-do',
      title: 'Ce que les outils pédagogiques IA font vraiment',
      content: [
        '**Les outils pédagogiques IA remplissent quatre fonctions : tutorat personnalisé, préparation de cours, retour automatisé et allègement administratif ; chacune demande un outil et un prompt différents.**',
        'Les systèmes tutoriels intelligents (ITS), catégorie d\'outils comme Khanmigo, adaptent la difficulté, donnent un retour immédiat et guident par des questions socratiques au lieu de livrer la réponse. Les modèles généralistes comme ChatGPT (OpenAI) et Claude (Anthropic) rédigent des plans de cours, des grilles et des supports différenciés. Les outils administratifs aident pour les présences, les messages aux familles et les bilans.',
        'En une phrase : [l\'IA en enseignement](/fr/prompt-engineering/what-is-prompt-engineering) n\'est pas un seul outil — c\'est une pile où chaque couche joue un rôle spécifique dans le flux de travail pédagogique.',
      ],
      snippets: [
        { type: 'in-one-sentence', text: 'Les outils pédagogiques IA comprennent des systèmes tutoriels (Khanmigo), des planificateurs de cours (ChatGPT, Claude) et des assistants administratifs — chacun optimisé pour différentes tâches en classe.' },
      ],
    },
    toolComparison: {
      id: 'which-ai-tools-should-teachers-use-in-2026',
      title: 'Quels outils IA les enseignants doivent-ils utiliser en 2026 ?',
      content: [
        '**Khanmigo (Khan Academy), MagicSchool et ChatGPT (OpenAI) remplissent chacun des fonctions de classe distinctes — choisir le mauvais outil pour la tâche gaspille temps et opportunités.**',
        'Khanmigo est l\'assistant pédagogique IA de Khan Academy. Il guide l\'élève par des questions socratiques et fonctionne avec les cours de Khan Academy. Il est gratuit pour les enseignants ; élèves et familles paient 4 USD par mois ou 44 USD par an (tarifs américains au 13 décembre 2026).',
            'MagicSchool propose une large boîte à outils : préparation, modèles, aide aux plans d\'accompagnement et messages aux familles ; l\'offre Plus coûte 8,33 USD par mois en paiement annuel. ChatGPT est un assistant généraliste souple, et OpenAI offre ChatGPT for Teachers aux enseignants K–12 américains vérifiés jusqu\'en juin 2028. Les deux demandent des prompts clairs et une relecture.',
      ],
      callouts: [
        { type: '💡', label: 'Conseil pro', text: 'Aucun outil ne fait tout. Une combinaison courante : un outil pour le tutorat (Khanmigo), un pour la préparation (MagicSchool) et un assistant généraliste pour les brouillons.' },
      ],
      columns: ['Outil', 'Meilleur pour', 'Contexte', 'Version gratuite'],
      rows: [
        {
          'Outil': '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)',
          'Meilleur pour': 'Tutorat d\'élève ; apprentissage socratique',
          'Contexte': 'K-12, écosystème Khan Academy',
          'Version gratuite': 'Gratuit enseignants ; familles 44 USD/an',
        },
        {
          'Outil': '[MagicSchool](https://www.magicschool.ai)',
          'Meilleur pour': 'Planification pédagogique ; gestion de classe',
          'Contexte': 'Enseignants K-12',
          'Version gratuite': 'Oui ; Plus 8,33 USD/mois (annuel)',
        },
        {
          'Outil': '[ChatGPT (OpenAI)](https://chatgpt.com)',
          'Meilleur pour': 'Création de contenu flexible ; rédaction de brouillons',
          'Contexte': 'Tous les niveaux, toutes les matières',
          'Version gratuite': 'Oui ; offre enseignants US gratuite',
        },
        {
          'Outil': '[Claude (Anthropic)](https://claude.ai)',
          'Meilleur pour': 'Conception de plans d\'études à long terme ; analyse de documents',
          'Contexte': 'Enseignement supérieur ; tâches complexes',
          'Version gratuite': 'Oui (limité)',
        },
        {
          'Outil': '[Gemini Notebook, ex-NotebookLM (Google)](https://notebooklm.google.com)',
          'Meilleur pour': 'Questions et réponses basées sur sources pour matériels de classe téléchargés',
          'Contexte': 'Université ; contextes de recherche',
          'Version gratuite': 'Oui ; plus en offres payantes',
        },
        {
          'Outil': '[Gemini (Google)](https://gemini.google.com)',
          'Meilleur pour': 'Analyse de documents volumineux ; examen de directives',
          'Contexte': 'Administrateurs de districts scolaires',
          'Version gratuite': 'Oui (limité)',
        },
      ],
    },
    toolUseCaseMapping: {
      title: 'IA en éducation : mappage cas d\'utilisation à outil',
      content: [
        '**Pas tous les outils conviennent à toutes les tâches. Sélectionnez le bon outil pour chaque cas d\'utilisation spécifique — différents modèles excèlent avec différentes contraintes (fenêtre de contexte, température, coût, vitesse).**',
      ],
      columns: ['Cas d\'utilisation', 'Outil recommandé', 'Température (API)', 'À vérifier'],
      rows: [
        { 'Cas d\'utilisation': 'Création de plan d\'études', 'Outil recommandé': 'MagicSchool / ChatGPT', 'Température (API)': '0,1–0,2', 'À vérifier': 'Faits, durée, programme' },
        { 'Cas d\'utilisation': 'Niveaux de lecture différenciés', 'Outil recommandé': 'Claude', 'Température (API)': '0,1–0,2', 'À vérifier': 'Faits conservés, bon niveau' },
        { 'Cas d\'utilisation': 'Tutorat d\'élève (socratique)', 'Outil recommandé': 'Khanmigo', 'Température (API)': 'n/v (préconfiguré)', 'À vérifier': 'Réglages des données élèves' },
        { 'Cas d\'utilisation': 'Rétroaction alignée sur rubrique', 'Outil recommandé': 'Claude', 'Température (API)': '0,2', 'À vérifier': 'Notes et citations' },
        { 'Cas d\'utilisation': 'Brouillons de communication parentale', 'Outil recommandé': 'ChatGPT', 'Température (API)': '0,3–0,5', 'À vérifier': 'Noms, ton, dates' },
        { 'Cas d\'utilisation': 'Examen de manuel/directives', 'Outil recommandé': 'Gemini', 'Température (API)': '0,1', 'À vérifier': 'Citations face à la source' },
      ],
    },
    localLLMs: {
      title: 'IA scolaire privée : LLM locaux pour confidentialité des données',
      content: [
        'Pour les établissements aux exigences fortes en matière de données, notamment sous le RGPD, les LLM locaux avec [Ollama](/fr/local-llms/how-to-install-ollama) sont une option : les prompts sont traités sur l\'ordinateur de l\'établissement et non envoyés à un fournisseur cloud. Un portable de 16 Go de RAM peut exécuter un modèle de classe 8B comme Qwen3 8B pour des brouillons de cours et des retours formatifs. PromptQuorum ne l\'a pas testé en classe, et la qualité reste en général inférieure à celle des grands modèles cloud. Voir [Que sont les LLM locaux ?](/fr/local-llms/what-are-local-llms).',
      ],
    },
    promptStructure: {
      id: 'how-to-write-prompts-for-teaching-tasks',
      title: 'Comment rédiger des prompts pour les tâches pédagogiques',
      content: [
        '**Un prompt structuré (niveau, matière, objectif, acquis, durée, format) donne un brouillon bien plus exploitable ; un prompt sans structure donne un texte générique à retravailler. Relisez toujours avant le cours.**',
        '[L\'engineering des prompts](/fr/prompt-engineering/what-is-prompt-engineering) est la pratique de créer des instructions précises et structurées qui guident la sortie d\'IA. Pour les enseignants, la différence entre une sortie utilisable et inutilisable réside presque toujours dans la spécificité du prompt, non dans les capacités du modèle.',
      ],
      snippets: [
        { type: 'in-plain-terms', text: 'Pensez aux prompts IA comme à des recettes : les prompts vagues (« cuisinez quelque chose de délicieux ») produisent des résultats incohérents ; les prompts détaillés (« préparez un gâteau au chocolat à 175°C pendant 35 minutes avec du chocolat noir ») produisent des résultats fiables.' },
      ],
    },
    promptFramework: {
      title: 'Mauvais vs. Bon : Prompts pour planification pédagogique',
      content: [
        '**Des prompts précis et contextualisés réduisent les retouches. La mauvaise version donne un plan générique ; la bonne, un brouillon structuré à vérifier et ajuster.**',
        'Mauvais prompt — sortie générique :',
      ],
      blockquote: 'Créez une leçon sur l\'addition de fractions pour des élèves de cinquième année.',
      items: [
        'Cela produit un aperçu vague sans allocation de temps, sans alignement sur les normes, sans différenciation et sans billet de sortie. La plupart de la sortie est abandonnée.',
      ],
    },
    goodExample: {
      id: 'the-five-component-teacher-prompt',
      title: 'Le prompt pédagogue à cinq composants',
      content: [
        'Bon prompt — structure à cinq composants :',
      ],
      blockquote: 'Tu es un enseignant expérimenté de mathématiques en cinquième année. Crée une leçon de 45 minutes sur l\'addition de fractions avec des dénominateurs différents. Les élèves comprennent les fractions équivalentes mais ne les ont pas encore combinées. Fournis : un échauffement de 10 minutes avec modèles visuels, 15 minutes d\'enseignement direct avec trois exemples travaillés, 15 minutes de pratique en paires, et un billet de sortie de 5 minutes. Alignement programme de CM2, Domaine Nombres et calculs. Donne uniquement le plan de leçon avec en-têtes de section, allocations de temps et une liste de matériaux.',
      items: [
        'La version structurée produit un document avec des sections alignées sur rubrique, des activités chronométrées et une liste de matériaux. Prêt à utiliser ou à affiner — pas complet à réécrire.',
      ],
      callouts: [
        { type: '📌', label: 'Point clé', text: 'Les cinq composants sont : (1) rôle, (2) objectif, (3) contexte des élèves, (4) contraintes, (5) format de sortie. Les utiliser tous réduit les retouches.' },
      ],
    },
    assessmentPrompt: {
      id: 'how-do-you-prompt-ai-for-assessment-feedback',
      title: 'Comment rédiger des prompts IA pour les commentaires d\'évaluation ?',
      content: [
        '**Pour l\'évaluation formative : incluez vos critères de rubrique directement dans le prompt, afin que l\'IA comprenne vos normes de notation et les applique régulièrement à tous les travaux des élèves.**',
        'Les grandes [fenêtres de contexte](/fr/prompt-engineering/context-windows-explained-why-ai-forgets) (environ 1 million de tokens pour les modèles Claude et GPT-6 actuels) contiennent les copies de toute une classe. De petits lots se vérifient mieux. Retirez les noms avant l\'envoi et n\'utilisez que des outils approuvés par l\'établissement.',
      ],
      blockquote: 'Tu es une enseignante expérimentée d\'anglais en septième année. Analyse cet essai persuasif d\'élève en utilisant cette rubrique : thèse claire (4 points), trois arguments avec preuves (12 points), reconnaissance du contre-argument (4 points), transitions formelles (3 points), conclusion renforçant la thèse (3 points). Pour chaque critère : donne la note, cite la phrase pertinente et écris une suggestion d\'amélioration spécifique. Score total sur 26 points.',
      callouts: [
        { type: '⚠️', label: 'Avertissement', text: 'L\'IA ne peut pas évaluer la voix, l\'originalité ou la qualité d\'écriture de manière fiable — utilisez toujours la rétroaction IA pour la mécanique et la structure, jamais pour les scores holistiques. Gardez l\'évaluation sommative finale en mains humaines.' },
      ],
    },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: 'Prompts IA prêts à copier pour les enseignants', content: ['**Indiquez rôle, classe, objectif et format, puis affinez par des relances. Ne collez pas de noms, notes ou dossiers d\'aménagement d\'élèves identifiables dans un outil non approuvé par l\'établissement.**'], items: ['**Séquence :** « Prépare une séquence de 4 séances sur [thème] pour [classe]. Pour chacune : objectif, une activité, une vérification de la compréhension et le matériel. »', '**Quiz :** « Écris 10 QCM sur [thème] pour [classe] : 4 faciles, 4 moyens, 2 difficiles. Indique la bonne réponse et explique chaque erreur. »', '**Niveau de lecture :** « Réécris ce texte pour [classe]. Conserve les faits et les termes clés. »', '**Message aux familles :** « Rédige un mot cordial de 100 mots sur [événement]. Sans noms d\'élèves. »', '**Relances :** découpez les grandes tâches et demandez « Plus court », « Ajoute un exemple » ou « Quelles affirmations dois-je vérifier ? »', '**Mémorisez le contexte :** niveau, programme et style dans un projet ou des instructions, sans données personnelles.'] },
    learningOutcomes: {
      id: 'does-ai-tutoring-improve-learning-outcomes',
      title: 'Le tutorat par IA améliore-t-il vraiment les résultats ?',
      content: [
        '**Une revue systématique de 2025 portant sur 21 études rapporte des gains de 15 % à 35 % avec un apprentissage assisté par IA ; les résultats dépendent du contexte, de la mise en œuvre et de la matière.**',
        'La preuve la plus solide provient d\'une étude randomisée contrôlée de 2024 dirigée par Gregory Kestin et Kelly Miller à l\'Université Harvard, avec 194 étudiants en physique. L\'étude utilisant un plan croisé où chaque étudiant a expérimenté à la fois le tutorat IA (via « PS2 Pal », alimenté par GPT-4) et les méthodes d\'apprentissage actif traditionnelles sur deux sujets. Résultats clés :',
      ],
      callouts: [
        { type: '🔍', label: 'Le saviez-vous ?', text: 'Dans l\'essai de Harvard, les étudiants avec le tuteur IA ont déclaré plus d\'engagement et de motivation. Il s\'agissait d\'un cours dans une université : ne généralisez pas à toutes les matières ou tous les âges.' },
      ],
      items: [
        'Les élèves enseignés par IA obtiennent des résultats significativement plus élevés aux tests — taille d\'effet entre 0,73 et 1,3 écarts-types',
        'Temps d\'apprentissage médian : **49 minutes** (groupe IA) vs. **60 minutes** (groupe classe)',
        'Les élèves ont signalé motivation et engagement plus élevés dans les sessions IA',
        'Signification statistique : p < 10−8',
        'La revue de Kwak (2025) porte sur les plateformes adaptatives et les tuteurs. Une étude distincte menée par Stanford (2025) montre que les données des premières heures d\'usage d\'un tuteur prédisent les résultats ultérieurs à peu près aussi bien qu\'un pré-test.',
      ],
    },
    integrityProblem: {
      id: 'how-detectable-is-ai-cheating-in-schools',
      title: 'La triche par IA est-elle détectable dans les établissements scolaires ?',
      content: [
        '**Les détecteurs d\'IA peuvent attribuer à l\'IA un texte humain : un score seul ne prouve rien. En 2023, sept détecteurs ont signalé à tort en moyenne 61 % de 91 rédactions de non-natifs, contre presque aucune erreur sur des rédactions d\'élèves américains de 8e année.**',
        'L\'intégrité académique est un enjeu central. L\'usage est très répandu (86 % des élèves dans l\'enquête CDT 2024–2025) et les règles des établissements diffèrent.',
        'Le problème de détection a trois couches critiques :',
      ],
      items: [
        '**Faux positifs** : la recherche a montré que les non-natifs sont bien plus souvent signalés',
        '**Textes hybrides** : les brouillons d\'IA très retravaillés par les élèves sont plus difficiles à détecter',
        '**Vide réglementaire :** certaines universités passent de l\'interdiction à des règles de transparence imposant de citer l\'aide de l\'IA',
      ],
      callouts: [
        { type: '⚠️', label: 'Avertissement', text: 'La recherche montre que les non-natifs sont bien plus souvent signalés. N\'accusez jamais sur la seule base d\'un détecteur ; parlez avec l\'élève et regardez brouillons et sources.' },
      ],
    },
    integrityCloser: {
      content: [
        'Le résultat d\'un détecteur n\'est pas une preuve. De nombreux établissements combinent relecture humaine et obligation de déclarer l\'usage de l\'IA.',
      ],
    },
    regulatoryContext: {
      id: 'how-does-the-eu-ai-act-affect-schools',
      title: 'Comment la Loi IA de l\'UE affecte-t-elle les écoles ?',
      content: [
        '**Le règlement IA classe « à haut risque » l\'IA qui décide d\'une admission, évalue des acquis, fixe un niveau d\'enseignement ou surveille la triche aux examens. Après une modification de 2026, ces obligations s\'appliquent à partir du 2 décembre 2027.**',
        'L\'annexe III du règlement IA énumère ces usages. Un établissement qui exploite un tel système est « déployeur ». À partir du 2 décembre 2027, cela comprend :',
      ],
      items: [
        'Une supervision humaine de l\'IA à haut risque par du personnel formé',
        'La conservation des journaux du système, en général au moins six mois',
        'L\'information des élèves lorsqu\'un système à haut risque décide ou aide à décider à leur sujet',
        'Une explication d\'une décision assistée par IA à la demande de la personne concernée',
      ],
      callouts: [
        { type: '📌', label: 'Point clé', text: 'Depuis le 2 février 2025, les établissements qui utilisent l\'IA doivent prendre des mesures pour soutenir la maîtrise de l\'IA du personnel (art. 4, modifié en 2026 ; aucun niveau précis n\'est garanti). L\'article 99 ne prévoit pas d\'amende propre à l\'article 4 ; d\'autres manquements peuvent coûter jusqu\'à 15 millions d\'euros ou 3 % du chiffre d\'affaires. Ceci n\'est pas un conseil juridique.' },
      ],
    },
    regulatoryRegionalContext: {
      title: 'Réglementations pédagogiques IA mondiales',
      content: [
        'Le règlement IA interdit la reconnaissance des émotions dans l\'enseignement et au travail, sauf raisons médicales ou de sécurité. La Chine impose depuis le 1er septembre 2025 l\'étiquetage des contenus générés par IA. Le ministère japonais de l\'Éducation (MEXT) a actualisé sa directive scolaire en décembre 2024 : elle n\'interdit ni n\'impose l\'IA et insiste sur la sécurité, les données et le droit d\'auteur.',
      ],
    },
    commonMistakes: {
      id: 'common-mistakes-when-using-ai-in-education',
      title: 'Erreurs courantes dans l\'utilisation de l\'IA en éducation',
      content: [
        '**Ces six pièges coûtent du temps et peuvent créer des problèmes juridiques ou éthiques ; chacun s\'évite avec une méthode claire.**',
      ],
      items: [
        '**Utiliser l\'IA comme remplacement de notation plutôt que comme outil de rétroaction :** L\'IA génère des scores de rubrique plausibles, mais ne peut pas évaluer fiablement l\'originalité, la voix ou la qualité d\'argument dans les longs textes. Utilisez l\'IA pour la rétroaction formative sur les travaux à faible risque ; gardez l\'évaluation sommative en mains humaines.',
        '**Prompts sans structure pour préparer un cours :** « Fais un cours sur la photosynthèse » donne un brouillon générique à beaucoup retravailler. Précisez toujours niveau, acquis, durée et format.',
        '**Se fier aux détecteurs d\'IA :** ils peuvent signaler des textes humains, surtout ceux de non-natifs. Un score ouvre une discussion, il ne prouve rien.',
        '**Ignorer le règlement IA dans l\'UE :** la maîtrise de l\'IA du personnel (art. 4) s\'applique déjà ; les obligations à haut risque pour l\'IA d\'évaluation ou d\'admission, dès le 2 décembre 2027.',
        '**Trop de hasard pour des faits :** si l\'outil ou l\'API permet de régler la température, choisissez une valeur basse pour les faits et les grilles. Cela réduit la variation sans supprimer les erreurs : vérifiez.',
        '**Ne pas enseigner aux élèves comment formuler des prompts IA efficaces :** Les élèves qui tapent « écris mon essai sur la photosynthèse » n\'apprennent rien. Les élèves qui tapent « explique la photosynthèse à un niveau classe 8, puis teste-moi sur les trois concepts clés » apprennent activement. Créez un modèle de prompt que les élèves doivent utiliser pour toutes les interactions IA. Demandez-leur de spécifier leur objectif d\'apprentissage, ce qu\'ils savent déjà et le format qu\'ils veulent pour la réponse. Cela transforme l\'IA d\'un raccourci à un véritable outil pédagogique.',
      ],
      callouts: [
        { type: '🛠️', label: 'Bonne pratique', text: 'Notez l\'outil, la tâche et les réglages utilisés. Cela aide à améliorer vos prompts et soutient les obligations de traçabilité du règlement IA.' },
      ],
    },
    howToStart: {
      id: 'step-by-step-integrating-ai-into-your-teaching',
      title: 'Étape par étape : intégrer l\'IA dans l\'enseignement',
      content: [
        '**Ces cinq étapes aident à intégrer l\'IA avec moins de risques pour l\'apprentissage et l\'intégrité académique.**',
      ],
      numberedItems: [
        'Définissez les objectifs d\'apprentissage et les évaluations avant d\'introduire l\'IA.',
        'Utilisez l\'IA pour la pratique personnalisée et la rétroaction immédiate, pas pour les jugements de notation.',
        'Enseignez aux élèves à valider les résultats d\'IA et à reconnaître les hallucinations.',
        'Créez un modèle de prompt structuré que les élèves utilisent pour toutes les interactions IA.',
        'Établissez des directives claires pour l\'utilisation d\'IA sur des tâches spécifiques.',
      ],
      callouts: [
        { type: '✨', label: 'Avantage immédiat', text: 'Commencez par une tâche récurrente, comme un quiz ou un message aux familles, et vérifiez chaque résultat avant de l\'utiliser.' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Lectures complémentaires',
      items: [
        '[Qu\'est-ce que l\'engineering des prompts ?](/fr/prompt-engineering/what-is-prompt-engineering) — les principes fondamentaux derrière les instructions IA efficaces',
        '[Écrivez un meilleur code avec l\'IA](/fr/prompt-engineering/write-better-code-with-ai) — comment des prompts structurés produisent des résultats IA fiables — applicable à la planification des cours et la génération d\'évaluations',
        '[Limitations de l\'IA — Ce que les LLM ne peuvent pas faire](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — pourquoi l\'hallucination d\'IA affecte les outils pédagogiques et comment en tenir compte',
        '[Recherche assistée par IA](/fr/prompt-engineering/ai-powered-research) — flux de validation pour le contenu généré par IA, applicable aux tâches de recherche des élèves et enseignants',
        '[Prompting par persona](/fr/prompt-engineering/persona-prompting) — comment les définitions de rôle comme « enseignant de mathématiques de cinquième année expérimenté » changent la qualité et la cohérence de la sortie IA',
        '[Prompting par chaîne de pensée](/fr/prompt-engineering/chain-of-thought-prompting) — la technique de raisonnement derrière les tuteurs IA socratiques comme Khanmigo',
        '[Prompting contraint](/fr/prompt-engineering/constrained-prompting) — essentiel pour contrôler le format de sortie IA dans les matériels pédagogiques',
        '[Extraire et résumer](/fr/prompt-engineering/extract-and-summarise) — techniques de compréhension de lecture assistée par IA et analyse de documents en classe',
        '[5 briques élémentaires chaque prompt doit avoir](/fr/prompt-engineering/5-building-blocks-every-prompt-needs) — la structure universelle de prompt sur laquelle le framework de prompt pédagogique s\'appuie',
      ],
    },
    faq: {
      id: 'faq',
      title: 'Questions fréquemment posées',
      items: [],
      faqs: [
        {
          q: 'Le tutorat par IA améliore-t-il vraiment les résultats d\'apprentissage ?',
          a: 'Oui d\'après les études disponibles, avec des limites. Un essai randomisé de Harvard sur 194 étudiants en physique a mesuré un gain médian plus que doublé avec un tuteur IA, en 49 minutes contre un cours de 60. Une revue de 2025 de 21 études rapporte des gains de 15 % à 35 %.',
        },
        {
          q: 'Quel est le meilleur outil IA pour les enseignants en 2026 ?',
          a: 'Cela dépend de la tâche. Khanmigo est conçu pour le tutorat socratique et gratuit pour les enseignants. MagicSchool couvre plans de cours, aménagements et messages aux familles. ChatGPT et Claude sont souples pour les brouillons, et Gemini Notebook répond à partir de vos documents.',
        },
        {
          q: 'Combien de temps l\'IA peut-elle économiser aux enseignants chaque semaine ?',
          a: 'Dans une enquête Gallup-Walton, les enseignants qui utilisent l\'IA au moins chaque semaine estiment gagner 5,9 heures par semaine. C\'est déclaratif. Dans la même enquête, 64 % des utilisateurs jugent leurs supports adaptés meilleurs.',
        },
        {
          q: 'L\'IA en éducation est-elle juridiquement autorisée selon la législation de l\'UE ?',
          a: 'Oui, sous conditions. L\'IA qui évalue des acquis, décide d\'admissions ou surveille des examens est à haut risque (annexe III), avec des obligations à partir du 2 décembre 2027. Les mesures de maîtrise de l\'IA (art. 4) s\'appliquent depuis février 2025 et la reconnaissance des émotions est interdite à l\'école, sauf raisons médicales ou de sécurité. Le RGPD s\'applique aux données des élèves.',
        },
        {
          q: 'Le logiciel de détection d\'IA détecte-t-il fiablement la triche académique ?',
          a: 'Pas assez pour trancher seuls. En 2023, sept détecteurs ont signalé à tort en moyenne 61 % de rédactions de non-natifs. Traitez un score comme un indice parmi d\'autres, avec les brouillons, les sources et un échange.',
        },
        {
          q: 'Quel réglage de température les enseignants doivent-ils utiliser pour la planification pédagogique IA ?',
          a: 'Si l\'outil ou l\'API le permet, une valeur basse pour les contenus factuels (grilles, programme) et plus haute pour le remue-méninges. Beaucoup d\'applications de chat et certains modèles récents ne le permettent pas. Une température basse réduit la variation sans garantir les faits.',
        },
        {
          q: 'L\'IA peut-elle aider à la pédagogie différenciée ?',
          a: 'Oui. Un modèle d\'IA peut réécrire le même contenu à plusieurs niveaux de lecture en quelques secondes. Prompt : « Réécris ce passage pour le niveau [N]. Conserve tous les faits. Remplace le vocabulaire complexe par des équivalents simples. Garde la structure des paragraphes. » Vérifiez que rien n\'a disparu.',
        },
        {
          q: 'Comment les écoles doivent-elles gérer les compétences IA pour les enseignants selon la Loi IA de l\'UE ?',
          a: 'L\'article 4 du règlement IA demande aux déployeurs, dont les écoles, des mesures qui soutiennent la maîtrise de l\'IA du personnel concerné, selon ses connaissances et le contexte. Thèmes pratiques : les erreurs de l\'outil, quand un humain doit décider, comment documenter. Gardez une trace de la formation.',
        },
        {
          q: 'Qu\'est-ce que Khanmigo et comment diffère-t-il de ChatGPT pour les élèves ?',
          a: 'Khanmigo est le tuteur et assistant IA de Khan Academy. Il guide par des questions au lieu de donner la réponse. ChatGPT répond directement par défaut, ce qui est rapide mais peut réduire l\'effort utile à l\'apprentissage. Pour les brouillons de l\'enseignant, un assistant généraliste est plus souple.',
        },
        {
          q: 'Comment créer une politique d\'utilisation d\'IA pour mon école ?',
          a: 'Définissez quatre points : (1) les tâches autorisées (remue-méninges, exercices, retours), (2) ce qui doit être déclaré, (3) les usages interdits (réponses d\'examen, plagiat), (4) l\'attribution des contenus générés. Ajoutez des règles sur les données des élèves, révisez tous les six mois et couvrez l\'article 4 et l\'annexe III.',
        },
            { q: 'Peut-on saisir des données d\'élèves dans un outil d\'IA ?', a: 'Uniquement dans les outils approuvés par l\'établissement selon ses règles de protection des données. Dans l\'UE, cela suppose en général un contrat de sous-traitance avec le fournisseur (article 28 du RGPD). Retirez noms, notes et dossiers d\'aménagement, et utilisez des pseudonymes.' },
            { q: 'Quels outils d\'IA sont gratuits pour les enseignants ?', a: 'Khanmigo est gratuit pour les enseignants (les familles paient 4 USD par mois ou 44 USD par an). MagicSchool a une offre gratuite et Plus coûte 8,33 USD par mois en paiement annuel. OpenAI offre ChatGPT for Teachers aux enseignants K–12 américains vérifiés jusqu\'en juin 2028.' },
            { q: 'Les petits établissements sans équipe informatique peuvent-ils utiliser l\'IA ?', a: 'Oui. Les outils en navigateur ne demandent aucun serveur. Commencez par une tâche, formez le personnel, écrivez les règles, vérifiez les conditions de protection des données et n\'entrez pas de noms. Un modèle local garde les prompts sur un ordinateur de l\'établissement mais demande quelques compétences.' },
      ],
    },
    sources: {
      id: 'sources-further-reading',
      title: 'Sources et ressources supplémentaires',
      content: [
        '**Les chiffres de cet article viennent des sources ci-dessous : études, enquêtes, textes officiels et pages de tarifs.**',
      ],
      items: [
        '[Kestin & Miller, 2024. « Le tutorat IA surpasse l\'apprentissage actif en classe — Essai contrôlé randomisé Harvard »](https://www.nature.com/articles/s41598-025-97652-6) — étude randomisée contrôlée avec 194 élèves ; taille d\'effet 0,73–1,3 SD',
        '[Kwak, 2025. « The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes »](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — examen systématique de 21 études ; gains de performance 15–35 %',
        '[Loi IA de l\'UE, 2024. Annexe III — Systèmes IA à Haut Risque en Éducation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — classifie l\'IA d\'évaluation éducative comme haut risque avec obligations de supervision obligatoires',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — usage de l\'IA par les enseignants et élèves américains en 2024–2025',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — temps gagné déclaré par les utilisateurs hebdomadaires',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — faux positifs de sept détecteurs',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — obligation de maîtrise de l\'IA, texte modifié',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — dates d\'application, dont le 2 décembre 2027 pour l\'annexe III',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — offres et tarifs',
      ],
    },
  },
},
    ja: {
  freshness_tier: 'annual',
  theme: 'Use Cases',
  designSkin: 'hub',
  heroImage: '/images/teaching-with-ai-overview-hero-ja.webp',
  title: 'AIで教える 2026：ハーバード研究が示す学習効果2倍—ツール・プロンプト・EU AI法ガイド',
  intro: '**2026年にAIで効果的に教えるには、5要素の構造化プロンプト(役割・目標・生徒の状況・制約・出力形式)を使い、作業に合うツールを選びます(個別指導はKhanmigo、授業設計はMagicSchool、下書き作成はClaudeやChatGPT)。事実を扱う内容では、設定できる場合は温度を低くし、EUの学校ではAI法第4条に基づき職員のAIリテラシーを支援します。** 物理の学生194人を対象にしたハーバード大学の無作為化比較試験では、AIチューターを使った場合の学習の伸び(中央値)は能動的学習の授業の2倍超で、学習時間の中央値は49分(授業は60分)でした。2024〜25年度には、調査対象の米国の教員の85%、生徒の86%がAIを使っています(Center for Democracy & Technology)。鍵は構造です。あいまいな指示は一般的な下書きになり、AIを毎週使う教員は週5.9時間の節約と自己評価しています(Gallup・Walton調査)。EUの学校にはAI法上の義務があります。',
  publishDate: '2026-03-23',
  dateModified: '2026-12-13',
  readTime: '9分で読める',
  seoTitle: 'AIで教える 2026：教育者向けツール・プロンプト・学習成果ガイド',
  metaDescription: 'ハーバード大の研究では、AIチューターで学習の伸びが2倍超に。Khanmigo、MagicSchool、Claude、教員向けプロンプト、AI検出の限界、EU AI法を解説。',
  educationalLevel: '初級',
  audience: 'AIツールを使用する教師、学校管理者、教育専門家',
  aboutTopics: ['教育とAI', 'Khanmigo', 'EU AI法'],
  howToName: 'AIで教える方法',
  next_refresh_due: '2027-05-04',
  primaryTerm: 'AIで教える',
  toc: [
    { label: '教育用AIツールが実際に行うこと', anchor: '#what-ai-teaching-tools-actually-do' },
    { label: '2026年に教師が使うべきAIツール', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
    { label: '教育タスク向けプロンプトの書き方', anchor: '#how-to-write-prompts-for-teaching-tasks' },
    { label: '5つのコンポーネント教師プロンプト', anchor: '#the-five-component-teacher-prompt' },
    { label: '評価フィードバック向けAIプロンプト', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: '教員向けのそのまま使えるAIプロンプト', anchor: '#ready-ai-prompts-for-teachers' },
    { label: 'AIチューターは学習成果を本当に向上させるか', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
    { label: '学校におけるAI不正はどの程度検出可能か', anchor: '#how-detectable-is-ai-cheating-in-schools' },
    { label: 'EU AI法が学校にどう影響するか', anchor: '#how-does-the-eu-ai-act-affect-schools' },
    { label: '教育でのAI使用における一般的な落とし穴', anchor: '#common-mistakes-when-using-ai-in-education' },
    { label: 'ステップバイステップ：AIを指導に統合する', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
    { label: '関連リソース', anchor: '#related-reading' },
    { label: 'よくある質問', anchor: '#faq' },
    { label: 'ソースと参考資料', anchor: '#sources-further-reading' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/ja/prompt-engineering/teaching-with-ai',
    inLanguage: 'ja',
    headline: 'AIで教える：教育者向けのツール、成果、プロンプト 2026',
    description: 'ハーバード大の試験:物理の授業でAIチューターは学習の伸び(中央値)を2倍超に。ツール、5要素プロンプト、EU AI法の学校の義務。',
    datePublished: '2026-03-23',
    dateModified: '2026-12-13',
    proficiencyLevel: '初級',
    author: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
    },
    about: [
      { '@type': 'Thing', name: '教育とAI' },
      { '@type': 'SoftwareApplication', name: 'Khanmigo' },
      { '@type': 'Legislation', name: 'EU AI法' },
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'Teacher',
      audienceType: '教師、学校管理者、教育専門家',
    },
    educationalLevel: 'K-12、高等教育',
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.promptquorum.com/logo.svg',
      },
    },
    image: buildOgImageObject(OG_SLUG, 'ja'),
    keywords: ['AIチューター', '教育とAI', 'Khanmigo', '教育計画', 'ChatGPT教師', 'Claude教育', 'プロンプト工学教育'],
    mentions: [
      { '@type': 'SoftwareApplication', name: 'Khanmigo' },
      { '@type': 'SoftwareApplication', name: 'MagicSchool' },
      { '@type': 'SoftwareApplication', name: 'ChatGPT' },
      { '@type': 'SoftwareApplication', name: 'Claude' },
      { '@type': 'SoftwareApplication', name: 'Gemini' },
      { '@type': 'SoftwareApplication', name: 'Gemini Notebook' },
      { '@type': 'Organization', name: 'ハーバード大学' },
      { '@type': 'Organization', name: 'Khan Academy' },
      { '@type': 'Organization', name: 'PromptQuorum' },
    ],
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ja',
    mainEntity: [{ '@type': 'Question', name: 'AIチューターは本当に学習成果を向上させるのか', acceptedAnswer: { '@type': 'Answer', text: 'これまでの研究ではあります。ただし限界もあります。194人の物理の学生を対象にしたハーバード大の無作為化試験では、AIチューターの学習の伸び(中央値)は能動的学習の2倍超で、時間の中央値は49分(授業60分)でした。21件の研究の2025年レビューは15〜35%の向上を報告しています。' } }, { '@type': 'Question', name: '2026年の教師にとって最高のAIツール', acceptedAnswer: { '@type': 'Answer', text: '作業によります。Khanmigoはソクラテス式の個別指導向けで教員は無料です。MagicSchoolは授業案、支援計画の下書き、保護者連絡などに対応します。ChatGPTとClaudeは下書き作成に柔軟で、Gemini Notebookはアップロードした資料から回答します。' } }, { '@type': 'Question', name: '毎週AIで教師が時間を節約できるか', acceptedAnswer: { '@type': 'Answer', text: 'Gallup・Waltonの調査では、AIを週1回以上使う教員は週5.9時間の節約と推定しました。これは自己申告です。同調査ではAI利用教員の64%が、調整した教材の質が上がったと答えています。' } }, { '@type': 'Question', name: '教育でのAIはEU法で法的に許可されているか', acceptedAnswer: { '@type': 'Answer', text: '条件付きで合法です。学習成果の評価、入学判定、試験監視のAIは附属書IIIの高リスクで、義務は2027年12月2日から適用されます。AIリテラシーの措置(第4条)は2025年2月から、学校での感情認識は医療・安全目的を除き禁止です。生徒データにはGDPRが適用されます。' } }, { '@type': 'Question', name: 'AI検出ソフトウェアは学業不正を確実に検出するか', acceptedAnswer: { '@type': 'Answer', text: '単独で判断できるほどではありません。2023年の研究では、7つの検出器が非母語話者の作文の平均61%を誤判定しました。下書き、出典、本人との対話と合わせ、一つの参考にとどめてください。' } }, { '@type': 'Question', name: '教師は教育計画AIにどの温度設定を使うべきか', acceptedAnswer: { '@type': 'Answer', text: 'ツールやAPIで設定できる場合、ルーブリックやカリキュラムなど事実中心の内容は低め、アイデア出しは高めにします。多くのチャットアプリや一部の新しいモデルは設定できません。低い温度はばらつきを減らしますが、事実を保証しません。' } }, { '@type': 'Question', name: 'AIは差別化教育を支援できるか', acceptedAnswer: { '@type': 'Answer', text: 'できます。AIは同じ内容を数秒で複数の読解レベルに書き換えられます。プロンプト例:「この文章を[N]年生向けに書き換えてください。事実はすべて保ち、難しい語を易しい語にし、段落構成は変えないでください。」抜けがないか確認しましょう。' } }, { '@type': 'Question', name: 'EU AI法によると学校は教師のAIスキルをどう管理すべきか', acceptedAnswer: { '@type': 'Answer', text: 'AI法第4条は、学校を含む導入者に、AIを扱う職員の知識や状況に応じたAIリテラシー支援の措置を求めます。内容の例:ツールの誤り方、人が判断すべき場面、AI支援の判断の記録方法。研修の記録を残しましょう。' } }, { '@type': 'Question', name: 'Khanmigoとは何か、学生向けChatGPTとどう異なるか', acceptedAnswer: { '@type': 'Answer', text: 'KhanmigoはKhan AcademyのAIチューター兼アシスタントで、答えを渡さず問いで導きます。ChatGPTは通常すぐに答えるため速い反面、学びを支える思考の手間が減ることがあります。教員の下書き作成には汎用アシスタントの方が柔軟です。' } }, { '@type': 'Question', name: '学校のためのAI使用ポリシーを作成するには', acceptedAnswer: { '@type': 'Answer', text: '次の4点を定めます:(1)AIを認める作業(アイデア出し、練習問題、下書きへの助言)、(2)開示が必要な作業、(3)禁止事項(試験の解答、剽窃)、(4)AI生成物の明記方法。生徒データの規則を加え、半年ごとに見直し、EUでは第4条と附属書IIIにも触れます。' } }, { '@type': 'Question', name: '生徒のデータをAIツールに入力してもよいですか?', acceptedAnswer: { '@type': 'Answer', text: '学校がデータ保護ルールに基づいて承認したツールに限ります。EUでは通常、提供事業者とのデータ処理契約(GDPR第28条)が必要です。氏名、成績、支援に関する記録は入れず、仮の名前を使ってください。' } }, { '@type': 'Question', name: '教員が無料で使えるAIツールはありますか?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigoは教員は無料です(家庭は月4米ドルまたは年44米ドル)。MagicSchoolには無料プランがあり、Plusは年払いで月8.33米ドルです。OpenAIは認証された米国のK–12教員に2028年6月までChatGPT for Teachersを無料提供しています。' } }, { '@type': 'Question', name: 'IT担当が少ない小規模校でもAIを使えますか?', acceptedAnswer: { '@type': 'Answer', text: '使えます。ブラウザー型ツールは自前のサーバーが不要です。一つの作業から始め、研修を行い、ルールを文書化し、事業者のデータ保護条件を確認し、生徒の氏名は入力しないでください。ローカルモデルはプロンプトを学校内に保てますが、ある程度の知識が必要です。' } }],
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    inLanguage: 'ja',
    name: 'AIを指導に統合する方法',
    url: 'https://www.promptquorum.com/ja/prompt-engineering/teaching-with-ai',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'AIを導入する前に学習目標と評価を定義する', text: '生徒が何を知る必要があるか、どう評価するかを指定してください。それからAIが教えを増幅する場所を設計します。' },
      { '@type': 'HowToStep', position: 2, name: 'パーソナライズ実践と即座フィードバック向けAI、採点ではなく', text: 'AIは練習問題作成と即座フィードバック提供が得意です。人間査読なしの主観的採点にAIを使うのは避けてください。' },
      { '@type': 'HowToStep', position: 3, name: '生徒にAI結果を検証し幻覚を認識する方法を教える', text: 'マルチモデル検証と一次ソースに対するファクト確認を生徒に示し、批判的思考とAIスキルを構築します。' },
      { '@type': 'HowToStep', position: 4, name: 'すべてのAI交互作用用に生徒が使う構造化プロンプトテンプレートを作成する', text: '役割→目標→スコープ→出力形式→検証方法を使用します。曖昧なプロンプトが曖昧な答えを生むことを生徒が認識するまでこのテンプレートを練習します。' },
      { '@type': 'HowToStep', position: 5, name: '特定タスク向けのAI使用について明確なガイドラインを確立する', text: 'AIが許可される（ブレーンストーミング、練習問題）タスクと許可されない（試験答、帰属なしコード）タスクについて明示的に述べてください。' },
    ],
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'ja',
    name: '2026年教師向けAIツール',
    description: '教室使用向けAI教育ツールの比較',
    url: 'https://www.promptquorum.com/ja/prompt-engineering/teaching-with-ai',
    numberOfItems: 6,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Khanmigo', description: 'ソクラテス式の個別指導。教員無料、家庭は年44米ドル。' },
      { '@type': 'ListItem', position: 2, name: 'MagicSchool', description: '授業設計と学級運営。無料プランあり。' },
      { '@type': 'ListItem', position: 3, name: 'ChatGPT', description: '全科目の下書き作成。無料枠あり。' },
      { '@type': 'ListItem', position: 4, name: 'Claude', description: '分析と文章支援。高等教育や複雑な作業向け。無料枠あり。' },
      { '@type': 'ListItem', position: 5, name: 'Gemini Notebook', description: 'アップロード資料に基づく回答。旧NotebookLM。無料枠あり。' },
      { '@type': 'ListItem', position: 6, name: 'Gemini', description: '長い文書の分析。教育行政向け。無料枠あり。' },
    ],
  },
  sections: {
    tldr: {
      title: '重要ポイント',
      isTldr: true,
      items: [
        'AIチューターは2024年ハーバード大学ランダム化比較試験で従来のアクティブラーニング教室の2倍以上の学習成果を生み出し（194生徒；効果量0.73～1.3 SD）、18%少ない時間で達成',
        '調査対象の米国の教員の85%、生徒の86%が2024〜25年度にAIを利用(Center for Democracy & Technology調査)',
        'AIを週1回以上使う教員は週5.9時間の節約と推定(Gallup・Walton調査)。構造化プロンプトは手直しを減らす',
        'AI検出ツールは人が書いた文章を誤判定することがある:2023年の研究では非英語母語話者の作文で7つの検出器の平均偽陽性率は61%',
        'EU AI法は職員のAIリテラシー支援を求める(第4条、2025年2月から)。学習者を評価するAIの高リスク規定は2027年12月2日から適用',
        '21件の研究を扱う2025年の系統的レビューは、AI支援学習で15〜35%の成績向上を報告。文脈や科目で差がある',
        '現行のGPT-6、Claude 5.5、Gemini 4は約100万トークンのコンテキストウィンドウを持ち、授業用途では長さが決め手になることはまれ',
      ],
    },
    quickFacts: {
      title: '⚡ クイックファクト',
      items: [
        '**ハーバード大学ランダム化試験結果：** AI個別指導は従来のアクティブラーニング教室より0.73～1.3 SD学習成果を生み出し、18%少ない時間で達成（n=194、p < 10⁻⁸）',
        '**教員の利用:** 調査対象の米国教員の85%が2024〜25年度にAIを利用',
        '**時間の節約:** 毎週使う教員は週5.9時間と推定(Gallup・Walton、自己申告)',
        '**AI検出の問題:** 検出ツールは人の文章をAIと判定することがある(特に非母語話者)',
        '**EU AI法:** AIリテラシー支援の義務(第4条)。評価を行うAIは高リスク(附属書III、2027年12月2日から)。学校での感情認識は医療・安全目的を除き禁止',
        '**ツール:** Khanmigo(個別指導)、MagicSchool(授業案)、ChatGPT/Claude(柔軟な作成)、Gemini Notebook(資料に基づく調査)',
      ],
    },
    definition: {
      id: 'what-ai-teaching-tools-actually-do',
      title: '教育用AIツールが実際に行うこと',
      content: [
        '**教育用AIツールには、個別指導、授業計画、自動フィードバック、事務の軽減という4つの役割があり、それぞれ違うツールとプロンプトが必要です。**',
        'Khanmigoのような知的チュータリングシステム(ITS)は、難易度を調整し、すぐにフィードバックを返し、答えを与えずにソクラテス式の問いで導きます。ChatGPT(OpenAI)やClaude(Anthropic)などの汎用モデルは、授業案、ルーブリック、習熟度別教材の下書きを作ります。事務支援ツールは出欠の要約、保護者への連絡文、進度報告を手伝います。',
        '一文で：[教育におけるAI](/ja/prompt-engineering/what-is-prompt-engineering)は1つのツールではなく—各レイヤーが教育ワークフロー内で特定の役割を遂行するスタック。',
      ],
      snippets: [
        { type: 'in-one-sentence', text: '教育用AIツールはチューターシステム（Khanmigo）、コース計画機（ChatGPT、Claude）、管理アシスタント—各異なる教室タスク向けに最適化されています。' },
      ],
    },
    toolComparison: {
      id: 'which-ai-tools-should-teachers-use-in-2026',
      title: '2026年に教師が使うべきAIツール',
      content: [
        '**Khanmigo（Khan Academy）、MagicSchool、ChatGPT（OpenAI）は各異なる教室機能を遂行します—タスク向けの間違ったツール選択は時間と機会を浪費します。**',
        'KhanmigoはKhan AcademyのAI学習アシスタントです。ソクラテス式の問いで生徒を導き、Khan Academyの講座と連携します。教員は無料で、学習者・家庭向けは月4米ドルまたは年44米ドルです(米国価格、2026年12月13日時点)。',
            'MagicSchoolは授業設計、テンプレート、個別支援計画の下書き、保護者連絡など幅広い教員向け機能を備え、Plusは年払いで月8.33米ドルです。ChatGPTは柔軟な汎用アシスタントで、OpenAIは認証された米国のK–12教員に「ChatGPT for Teachers」を2028年6月まで無料提供しています。どちらも明確な指示と教員の確認が必要です。',
      ],
      callouts: [
        { type: '💡', label: 'プロティップ', text: '1つのツールですべては足りません。個別指導(Khanmigo)、授業設計(MagicSchool)、下書き用の汎用アシスタントを組み合わせるのが一般的です。' },
      ],
      columns: ['ツール', '最適な用途', 'コンテキスト', '無料版'],
      rows: [
        { 'ツール': '[Khanmigo（Khan Academy）](https://www.khanmigo.ai)', '最適な用途': '生徒チューター；ソクラテス的学習', 'コンテキスト': 'K-12、Khan Academy エコシステム', '無料版': '教員無料/家庭は年44米ドル' },
        { 'ツール': '[MagicSchool](https://www.magicschool.ai)', '最適な用途': '教育計画；教室管理', 'コンテキスト': 'K-12教師向け', '無料版': 'あり(Plusは月8.33米ドル・年払い)' },
        { 'ツール': '[ChatGPT(OpenAI)](https://chatgpt.com)', '最適な用途': '柔軟なコンテンツ作成；草案', 'コンテキスト': 'すべてのレベル、すべての対象', '無料版': 'あり(米教員向け無料枠)' },
        { 'ツール': '[Claude(Anthropic)](https://claude.ai)', '最適な用途': '長形式カリキュラム設計；文書分析', 'コンテキスト': '高等教育；複雑タスク', '無料版': 'あり(制限)' },
        { 'ツール': '[Gemini Notebook、旧NotebookLM(Google)](https://notebooklm.google.com)', '最適な用途': 'アップロード教室資料へのソースベースQ&A', 'コンテキスト': '大学；研究コンテキスト', '無料版': 'あり(有料で拡張)' },
        { 'ツール': '[Gemini(Google)](https://gemini.google.com)', '最適な用途': '大型文書分析；ポリシー査閲', 'コンテキスト': '学区管理者向け', '無料版': 'あり(制限)' },
      ],
    },
    toolUseCaseMapping: {
      title: 'AI教育：ユースケースからツールへのマッピング',
      content: [
        '**すべてのツールがすべてのタスクに適しているわけではありません。各特定のユースケース向けに正しいツール選択してください—異なるモデルは異なる制約（コンテキストウィンドウ、温度、コスト、速度）で秀でます。**',
      ],
      columns: ['ユースケース', '推奨ツール', '温度(API)', '使う前の確認'],
      rows: [
        { 'ユースケース': 'カリキュラム計画作成', '推奨ツール': 'MagicSchool / ChatGPT', '温度(API)': '0.1–0.2', '使う前の確認': '事実、時間配分、指導要領' },
        { 'ユースケース': '差別化読解レベル', '推奨ツール': 'Claude', '温度(API)': '0.1–0.2', '使う前の確認': '事実の保持と難易度' },
        { 'ユースケース': '生徒チューター（ソクラテス的）', '推奨ツール': 'Khanmigo', '温度(API)': 'n/a（プリセット）', '使う前の確認': '生徒データの設定' },
        { 'ユースケース': 'ルーブリック整列フィードバック', '推奨ツール': 'Claude', '温度(API)': '0.2', '使う前の確認': '点数と引用箇所' },
        { 'ユースケース': '親通信草案', '推奨ツール': 'ChatGPT', '温度(API)': '0.3–0.5', '使う前の確認': '氏名、口調、日付' },
        { 'ユースケース': 'テキスト/ポリシー査閲', '推奨ツール': 'Gemini', '温度(API)': '0.1', '使う前の確認': '原文との引用照合' },
      ],
    },
    localLLMs: {
      title: 'プライベート学校AI：データプライバシー向けローカルLLM',
      content: [
        'データ保護の要件が厳しい学校(特にGDPRの対象となるEUの学校)では、[Ollama](/ja/local-llms/how-to-install-ollama)によるローカルLLMも選択肢です。プロンプトはクラウド事業者に送られず、学校のコンピューター上で処理されます。RAM 16GBのノートPCでQwen3 8Bのような8Bクラスのモデルを動かし、授業案や形成的フィードバックの下書きに使えます。PromptQuorumは授業利用を検証しておらず、品質は一般に大規模クラウドモデルに劣ります。[ローカルLLMとは](/ja/local-llms/what-are-local-llms)もご覧ください。',
      ],
    },
    promptStructure: {
      id: 'how-to-write-prompts-for-teaching-tasks',
      title: '教育タスク向けプロンプトの書き方',
      content: [
        '**学年、科目、学習目標、既習事項、時間、出力形式を指定した構造化プロンプトは、ずっと使いやすい下書きになります。指定がないと一般的な内容になり大幅な手直しが必要です。授業前に必ず確認しましょう。**',
        '[プロンプト工学](/ja/prompt-engineering/what-is-prompt-engineering)は正確で構造化された指示を作成し、AIの結果を導く実践。教師にとって、使用可能と使用不可能な結果の違いはほぼ常にプロンプト特異性にあります、モデル能力ではなく。',
      ],
      snippets: [
        { type: 'in-plain-terms', text: 'AIプロンプトをレシピとして考えてください：曖昧なプロンプト（「何かおいしい調理」）は不安定な結果を生み出します；詳細なプロンプト（「175℃で35分、ダークチョコレート使用してチョコレートケーキ調理」）は信頼できる結果を生み出します。' },
      ],
    },
    promptFramework: {
      title: '悪いプロンプト対良いプロンプト：教育計画向け',
      content: [
        '**具体的で状況を含むプロンプトは手直しを減らします。悪い例は漠然とした構成、良い例は確認して調整できる下書きになります。**',
        '悪いプロンプト—汎用結果：',
      ],
      blockquote: '5年生のための分数加算レッスンを作成してください。',
      items: [
        'これは時間割なし、標準整列なし、差別化なし、終了チケットなしの曖昧な概要を生み出します。ほとんどの結果は破棄されます。',
      ],
    },
    goodExample: {
      id: 'the-five-component-teacher-prompt',
      title: '5つのコンポーネント教師プロンプト',
      content: [
        '良いプロンプト—5コンポーネント構造：',
      ],
      blockquote: 'あなたは経験豊かな5年生算数教師です。異なる分母での分数加算について45分レッスンを作成してください。生徒は同等分数を理解していますが、これらをまだ組み合わせていません。提供：10分ウォームアップ（視覚モデル付き）、15分直接指導（3つの作業例付き）、15分パートナー練習、5分終了チケット。Common Core 5.NF.A.1整列。セクションヘッダー、時間割、資料リスト付きレッスンプランのみ。',
      items: [
        '構造化バージョンはルーブリック整列セクション、時間ベース活動、資料リスト付きドキュメントを生み出します。使用対応またはリファイン—完全に書き直さない。',
      ],
      callouts: [
        { type: '📌', label: 'キーポイント', text: '5要素は(1)役割、(2)目標、(3)生徒の状況、(4)制約、(5)出力形式です。すべて使うと手直しが減ります。' },
      ],
    },
    assessmentPrompt: {
      id: 'how-do-you-prompt-ai-for-assessment-feedback',
      title: '評価フィードバック向けAIプロンプトの書き方',
      content: [
        '**形成評価向け：ルーブリック基準をプロンプトに直接含めます、AIがあなたの採点基準を理解し、すべての生徒作業に一貫して適用できるように。**',
        '大きな[コンテキストウィンドウ](/ja/prompt-engineering/context-windows-explained-why-ai-forgets)(現行のClaudeやGPT-6は約100万トークン)なら学級全員の作文を扱えます。小分けにすると確認しやすくなります。アップロード前に氏名を消し、学校が承認したツールだけを使ってください。',
      ],
      blockquote: 'あなたは経験豊かな7年生英語教師です。このルーブリック使用しこの学生説得エッセイを分析：明確なテーゼ（4ポイント）、証拠3つの議論（12ポイント）、反論認識（4ポイント）、形式的移行（3ポイント）、テーゼを補強する結論（3ポイント）。各基準向けに：スコアを与え、関連文を引用、特定改善提案を書いてください。26ポイント満点。',
      callouts: [
        { type: '⚠️', label: '警告', text: 'AIは声、独自性、または長い文書での議論質を確実に評価できません—常にAIフィードバックを力学と構造に、全体的ルーブリック採点ではなく使用します。最終サマティブ評価は人間の手で保持します。' },
      ],
    },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: '教員向けのそのまま使えるAIプロンプト', content: ['**役割、学級、目標、出力形式を示し、追加の指示で磨きます。学校が承認していないツールに、特定できる生徒の氏名、成績、支援記録を入力しないでください。**'], items: ['**単元計画:** 「[学年]向けに[テーマ]の4時間の単元を計画して。各時間の目標、活動1つ、理解確認1つ、教材を示して。」', '**小テスト:** 「[学年]向けに[テーマ]の4択問題を10問。易4、中4、難2。正解を示し、誤りの選択肢を解説して。」', '**読解レベル:** 「この文章を[学年]向けに書き換えて。事実と重要語は残して。」', '**保護者連絡:** 「[行事]について100字程度の丁寧な連絡文を作って。生徒の名前は使わない。」', '**追加指示:** 大きな作業は分け、「短くして」「例を加えて」「確認すべき主張はどれ?」と続けて聞く。', '**状況の保存:** 学年、カリキュラム、文体をプロジェクトや指示欄に保存する(生徒の個人情報は入れない)。'] },
    learningOutcomes: {
      id: 'does-ai-tutoring-improve-learning-outcomes',
      title: 'AIチューターは本当に学習成果を向上させるか',
      content: [
        '**21件の研究を扱う2025年の系統的レビューは、AI支援学習で15〜35%の成績向上を報告しています。結果は文脈、運用、科目に左右されます。**',
        '最強エビデンスはGregory KestinとKelly Millerが率いる2024ランダム化比較試験からハーバード大学での物理の学生194名から。研究は2つの対象で両方AIチューター（「PS2 Pal」、GPT-4搭載）と従来のアクティブラーニング方法を体験した各学生とのクロスオーバー設計を使用。主な結果：',
      ],
      callouts: [
        { type: '🔍', label: '知っていました？', text: 'ハーバード大の試験では、AIチューターの学生は関与と意欲が高いと回答しました。一つの大学の一科目の結果なので、すべての科目や年齢に当てはまるとは限りません。' },
      ],
      items: [
        'AI教えられた生徒はテストで有意に高いスコア達成—効果量0.73から1.3標準偏差間',
        '中央学習時間：**49分**（AIグループ）対**60分**（クラスグループ）',
        '生徒はAIセッションで高い動機と関与を報告',
        '統計有意性：p < 10−8',
        'Kwak(2025)のレビューは適応型プラットフォームとチュータリングシステムが対象です。別のスタンフォード主導の研究(2025)では、チュータリングツールの最初の数時間の利用ログから、事前テストと同程度の精度で後の成績を予測できました。',
      ],
    },
    integrityProblem: {
      id: 'how-detectable-is-ai-cheating-in-schools',
      title: '学校におけるAI不正はどの程度検出可能か',
      content: [
        '**AI検出ツールは人が書いた文章をAI生成と判定することがあるため、スコアだけでは不正の証拠になりません。2023年の研究では、7つの検出器が非英語母語話者の作文91本の平均61%を誤判定し、米国の8年生の作文ではほぼ正確でした。**',
        '学業の公正さは大きな課題です。利用は広く(CDT調査では2024〜25年度に生徒の86%)、どの使い方を認めるかは学校ごとに異なります。',
      ],
      items: [
        '**偽陽性** — 研究では、非英語母語話者は母語話者よりはるかに多く誤判定されました',
        '**混合文章** — 生徒が大きく手直ししたAIの下書きは検出が難しくなります',
        '**方針の空白** — 一部の大学は全面禁止から、AIの利用を明記させる開示ルールへ移行しています',
      ],
      callouts: [
        { type: '⚠️', label: '警告', text: '研究では非母語話者の誤判定が大幅に多いことが示されています。検出結果だけで生徒を疑わず、本人と話し、下書きと出典を確認してください。' },
      ],
    },
    integrityCloser: {
      content: [
        '検出結果は決定的な証拠ではありません。多くの機関は人による確認と、AI利用の開示ルールを組み合わせています。',
      ],
    },
    regulatoryContext: {
      id: 'how-does-the-eu-ai-act-affect-schools',
      title: 'EU AI法が学校にどう影響するか',
      content: [
        '**EU AI法は、入学の判定、学習成果の評価、教育段階の割り当て、試験中の不正監視に使うAIを「高リスク」とします。2026年の改正により、これらの義務は2027年12月2日から適用されます。**',
        'AI法の附属書IIIがこれらの用途を列挙しています。そうしたシステムを使う学校は「導入者(deployer)」です。2027年12月2日からは次が含まれます:',
      ],
      items: [
        '研修を受けた職員による高リスクAIの人間の監督',
        'システムのログの保存(原則6か月以上)',
        '高リスクシステムが本人に関する判断を行う・支援する場合の生徒への通知',
        '本人の求めに応じたAI支援による判断の説明',
      ],
      callouts: [
        { type: '📌', label: 'キーポイント', text: '2025年2月2日から、AIを使う学校は職員のAIリテラシーを支援する措置が必要です(第4条、2026年改正。特定の水準は保証しない)。第99条に第4条固有の罰金はありませんが、他の導入者の違反は最大1500万ユーロまたは売上高の3%となり得ます。法的助言ではありません。' },
      ],
    },
    regulatoryRegionalContext: {
      title: 'グローバルAI教育規制',
      content: [
        'EU AI法は、医療・安全目的を除き、教育現場と職場での感情認識を禁止しています。中国は2025年9月1日からAI生成コンテンツの表示を義務付けています。日本の文部科学省は2024年12月に学校向けの生成AIガイドラインを改訂しました。利用を一律に禁止も義務化もせず、安全、情報保護、著作権を重視しています。',
      ],
    },
    commonMistakes: {
      id: 'common-mistakes-when-using-ai-in-education',
      title: '教育でのAI使用における一般的な落とし穴',
      content: [
        '**次の6つの落とし穴は時間を奪い、法的・倫理的な問題を招くことがあります。いずれも手順を決めれば避けられます。**',
      ],
      items: [
        '**フィードバックツールより採点置き換えとしてAI使用：** AIは説得力ラブリック採点を生成しますが、長い文書でのオリジナリティ、声、議論質を確実に評価できません。低リスク作業での形成フィードバック向けAI使用；サマティブ評価を人間の手で保持。',
        '**構造のない授業設計プロンプト:**「光合成の授業を作って」では一般的な下書きになり、多くの手直しが必要です。学年、既習事項、時間、出力形式を必ず指定してください。',
        '**AI検出ツールに頼りすぎる:** 人の文章、特に非母語話者の文章を誤判定することがあります。スコアは対話のきっかけで、証拠ではありません。',
        '**EUの学校でAI法を無視する:** 職員のAIリテラシー(第4条)はすでに適用中です。評価や入学判定のAIの高リスク義務は2027年12月2日から適用されます。',
        '**事実内容で高い温度を使う:** ツールやAPIで設定できるなら、事実やルーブリックには低い値を使います。ばらつきは減りますが誤りはなくならないので確認してください。',
        '**生徒にAI効果的プロンプティング方法を教えない：** 「AIにエッセイを書かせて」と入力する生徒は何も習得しません。「光合成を8年生レベルで説明してから3つの重要概念について私をテストして」と入力する生徒は積極的に習得。すべてのAI交互作用で生徒が使う必要があるクラスロームプロンプトテンプレート作成。彼らが学習目標、何を既に知っているか、彼らが答えにどんな形式を望むかを指定する必要があります。これはAIショートカットから真のアクティブラーニングツール変形。',
      ],
      callouts: [
        { type: '🛠️', label: 'ベストプラクティス', text: 'どのツールを何の作業にどの設定で使ったかを記録しましょう。プロンプトの改善に役立ち、AI法の記録義務にもつながります。' },
      ],
    },
    howToStart: {
      id: 'step-by-step-integrating-ai-into-your-teaching',
      title: 'ステップバイステップ：AIを指導に統合する',
      content: [
        '**次の5つの手順で、学習と学業の公正さへのリスクを抑えながらAIを取り入れられます。**',
      ],
      numberedItems: [
        'AIを導入する前に学習目標と評価を定義する。',
        'パーソナライズ練習と即座フィードバック向けAI、採点判断ではなく。',
        '生徒にAI結果を検証し幻覚を認識する方法を教える。',
        'すべてのAI交互作用向けに生徒が使う構造化プロンプトテンプレートを作成する。',
        '特定タスク向けのAI使用について明確なガイドラインを確立する。',
      ],
      callouts: [
        { type: '✨', label: '即座の利益', text: '小テストや保護者への連絡など、繰り返し行う作業を一つ選んで始め、出力は使う前に必ず確認してください。' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: '関連リソース',
      items: [
        '[プロンプト工学とは何か](/ja/prompt-engineering/what-is-prompt-engineering) — 効果的なAI指示の背後にある基本的原理',
        '[AIでより良いコードを書く](/ja/prompt-engineering/write-better-code-with-ai) — 構造化されたプロンプトが信頼性の高いAI出力を生成する方法 — 授業計画と評価生成に適用可能',
        '[AI制限—LLMができないこと](/ja/prompt-engineering/ai-limitations-what-llms-cant-do) — AIハルシネーション教育ツールに影響する理由と計画方法',
        '[AI支援研究](/ja/prompt-engineering/ai-powered-research) — AIで生成コンテンツ検証フロー、生徒と教師研究タスク適用可能',
        '[ペルソナプロンプティング](/ja/prompt-engineering/persona-prompting) — 「経験豊かな5年生算数教師」のような役割定義がAI出力品質と一貫性を変える方法',
        '[チェーン・オブ・シンク・プロンプティング](/ja/prompt-engineering/chain-of-thought-prompting) — Khanmigoのようなソクラテス的AIチューターの背後の推理技術',
        '[プロンプティングを制約する](/ja/prompt-engineering/constrained-prompting) — 教育資料のAI出力形式の制御に不可欠',
        '[抽出と要約](/ja/prompt-engineering/extract-and-summarise) — 教室での読書理解と文書分析をAIで支援する技術',
        '[すべてのプロンプトが持つべき5つの構成要素](/ja/prompt-engineering/5-building-blocks-every-prompt-needs) — 教師プロンプトフレームワークが構築される普遍的プロンプト構造',
      ],
    },
    faq: {
      id: 'faq',
      title: 'よくある質問',
      items: [],
      faqs: [
        { q: 'AIチューターは本当に学習成果を向上させるのか', a: 'これまでの研究ではあります。ただし限界もあります。194人の物理の学生を対象にしたハーバード大の無作為化試験では、AIチューターの学習の伸び(中央値)は能動的学習の2倍超で、時間の中央値は49分(授業60分)でした。21件の研究の2025年レビューは15〜35%の向上を報告しています。' },
        { q: '2026年の教師にとって最高のAIツール', a: '作業によります。Khanmigoはソクラテス式の個別指導向けで教員は無料です。MagicSchoolは授業案、支援計画の下書き、保護者連絡などに対応します。ChatGPTとClaudeは下書き作成に柔軟で、Gemini Notebookはアップロードした資料から回答します。' },
        { q: '毎週AIで教師が時間を節約できるか', a: 'Gallup・Waltonの調査では、AIを週1回以上使う教員は週5.9時間の節約と推定しました。これは自己申告です。同調査ではAI利用教員の64%が、調整した教材の質が上がったと答えています。' },
        { q: '教育でのAIはEU法で法的に許可されているか', a: '条件付きで合法です。学習成果の評価、入学判定、試験監視のAIは附属書IIIの高リスクで、義務は2027年12月2日から適用されます。AIリテラシーの措置(第4条)は2025年2月から、学校での感情認識は医療・安全目的を除き禁止です。生徒データにはGDPRが適用されます。' },
        { q: 'AI検出ソフトウェアは学業不正を確実に検出するか', a: '単独で判断できるほどではありません。2023年の研究では、7つの検出器が非母語話者の作文の平均61%を誤判定しました。下書き、出典、本人との対話と合わせ、一つの参考にとどめてください。' },
        { q: '教師は教育計画AIにどの温度設定を使うべきか', a: 'ツールやAPIで設定できる場合、ルーブリックやカリキュラムなど事実中心の内容は低め、アイデア出しは高めにします。多くのチャットアプリや一部の新しいモデルは設定できません。低い温度はばらつきを減らしますが、事実を保証しません。' },
        { q: 'AIは差別化教育を支援できるか', a: 'できます。AIは同じ内容を数秒で複数の読解レベルに書き換えられます。プロンプト例:「この文章を[N]年生向けに書き換えてください。事実はすべて保ち、難しい語を易しい語にし、段落構成は変えないでください。」抜けがないか確認しましょう。' },
        { q: 'EU AI法によると学校は教師のAIスキルをどう管理すべきか', a: 'AI法第4条は、学校を含む導入者に、AIを扱う職員の知識や状況に応じたAIリテラシー支援の措置を求めます。内容の例:ツールの誤り方、人が判断すべき場面、AI支援の判断の記録方法。研修の記録を残しましょう。' },
        { q: 'Khanmigoとは何か、学生向けChatGPTとどう異なるか', a: 'KhanmigoはKhan AcademyのAIチューター兼アシスタントで、答えを渡さず問いで導きます。ChatGPTは通常すぐに答えるため速い反面、学びを支える思考の手間が減ることがあります。教員の下書き作成には汎用アシスタントの方が柔軟です。' },
        { q: '学校のためのAI使用ポリシーを作成するには', a: '次の4点を定めます:(1)AIを認める作業(アイデア出し、練習問題、下書きへの助言)、(2)開示が必要な作業、(3)禁止事項(試験の解答、剽窃)、(4)AI生成物の明記方法。生徒データの規則を加え、半年ごとに見直し、EUでは第4条と附属書IIIにも触れます。' },
            { q: '生徒のデータをAIツールに入力してもよいですか?', a: '学校がデータ保護ルールに基づいて承認したツールに限ります。EUでは通常、提供事業者とのデータ処理契約(GDPR第28条)が必要です。氏名、成績、支援に関する記録は入れず、仮の名前を使ってください。' },
            { q: '教員が無料で使えるAIツールはありますか?', a: 'Khanmigoは教員は無料です(家庭は月4米ドルまたは年44米ドル)。MagicSchoolには無料プランがあり、Plusは年払いで月8.33米ドルです。OpenAIは認証された米国のK–12教員に2028年6月までChatGPT for Teachersを無料提供しています。' },
            { q: 'IT担当が少ない小規模校でもAIを使えますか?', a: '使えます。ブラウザー型ツールは自前のサーバーが不要です。一つの作業から始め、研修を行い、ルールを文書化し、事業者のデータ保護条件を確認し、生徒の氏名は入力しないでください。ローカルモデルはプロンプトを学校内に保てますが、ある程度の知識が必要です。' },
      ],
    },
    sources: {
      id: 'sources-further-reading',
      title: 'ソースと参考資料',
      content: [
        '**本記事の数値は、以下の研究、調査、公式文書、料金ページに基づいています。**',
      ],
      items: [
        '[Kestin & Miller, 2024. 「AIチュータリングが対面アクティブラーニングを上回る — ハーバード大RCT」](https://www.nature.com/articles/s41598-025-97652-6) — 194生徒でのランダム化比較試験；効果量0.73～1.3 SD',
        '[Kwak, 2025. 「The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes」](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — 21研究の体系的レビュー；性能利益15～35%',
        '[EU AI法、2024。附属書III — 教育における高リスクAIシステム](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — 教育評価AIを高リスクとして分類、強制監督要件付き',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — 2024〜25年度の米国の教員と生徒のAI利用',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — 毎週使う教員の自己申告による節約時間',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — 7つの検出器の偽陽性',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — 改正後のAIリテラシー義務',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — 適用日(附属書IIIは2027年12月2日)',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — プランと料金',
      ],
    },
  },
},
    zh: {
      freshness_tier: 'annual',
      theme: '应用案例',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-zh.webp',
      title: '2026年用AI教学：哈佛研究证明学习效果提升2倍——工具、提示词与EU AI法合规指南',
      intro: '**2026年要用AI有效教学:使用五要素结构化提示词(角色、目标、学生背景、约束条件、输出格式),按任务选工具(辅导用Khanmigo,备课用MagicSchool,草稿用Claude或ChatGPT),对事实性内容在工具允许时调低温度;欧盟学校还应按《AI法案》第4条支持教职工的AI素养。** 哈佛大学一项针对194名物理专业学生的随机对照试验发现,使用AI导师时学习增益中位数超过主动学习课堂的两倍,学习时间中位数为49分钟(课堂为60分钟)。2024–25学年,受访美国教师的85%和学生的86%使用过AI(Center for Democracy & Technology)。关键在于结构:含糊的提示词只会产出笼统的草稿;每周使用AI的教师自评每周节省5.9小时(Gallup-Walton调查);欧盟学校依《AI法案》负有义务。',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '阅读约8分钟',
      seoTitle: '2026年用AI教学：教育工作者工具、提示词与学习成效指南',
      metaDescription: '哈佛研究:AI导师使学习增益翻倍以上。涵盖Khanmigo、MagicSchool、Claude、教师提示词、AI检测的局限与欧盟AI法案。',
      educationalLevel: 'Beginner',
      audience: '使用AI工具的教师、学校管理人员和教育专业人士',
      aboutTopics: ['教育中的AI', 'Khanmigo', 'EU AI Act'],
      howToName: '如何用AI进行教学',
      next_refresh_due: '2027-05-04',
      toc: [
        { label: 'AI教学工具的实际功能', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: '2026年教师应该选择哪些AI工具？', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: '如何为教学任务编写提示词', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: '五步教师提示词框架', anchor: '#the-five-component-teacher-prompt' },
        { label: '如何用AI生成评估反馈？', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: '可直接复制的教师AI提示词', anchor: '#ready-ai-prompts-for-teachers' },
        { label: 'AI辅导是否真的能改善学习成效？', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: '学校的AI作弊检测有多可靠？', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: '中国、亚太和企业的AI监管', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: 'AI在教学中的常见误区', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: '分步指南：将AI融入教学实践', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: '相关资源', anchor: '#related-reading' },
        { label: '常见问题', anchor: '#faq' },
        { label: '信息来源', anchor: '#sources-further-reading' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/teaching-with-ai',
        inLanguage: 'zh',
        headline: '2026年用AI教学：哈佛研究证明学习效果提升2倍——工具、提示词与EU AI法合规指南',
        description: '哈佛试验:在一门物理课中,AI导师使学习增益中位数翻倍以上。教师工具、五要素提示词与欧盟AI法案的学校义务。',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Beginner',
        author: {
          '@type': 'Organization',
          name: 'PromptQuorum',
        },
        about: [
          { '@type': 'Thing', name: '教育中的AI' },
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'Legislation', name: 'EU AI Act' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways'],
        },
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: '教师',
          audienceType: '教师、学校管理人员、教育专业人士',
        },
        educationalLevel: 'K-12、高等教育',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.promptquorum.com/logo.svg',
          },
        },
        image: buildOgImageObject(OG_SLUG, 'zh'),
        keywords: ['AI辅导', '教育中的AI', 'Khanmigo', '课程规划', '教师ChatGPT', 'Claude教育', '提示词工程教学'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Khanmigo' },
          { '@type': 'SoftwareApplication', name: 'MagicSchool' },
          { '@type': 'SoftwareApplication', name: 'ChatGPT' },
          { '@type': 'SoftwareApplication', name: 'Claude' },
          { '@type': 'SoftwareApplication', name: 'Gemini' },
          { '@type': 'SoftwareApplication', name: 'Gemini Notebook' },
          { '@type': 'Organization', name: '哈佛大学' },
          { '@type': 'Organization', name: 'Khan Academy' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'zh',
        mainEntity: [{ '@type': 'Question', name: 'AI辅导是否真的能改善学习成效？', acceptedAnswer: { '@type': 'Answer', text: '现有研究表明有帮助,但有边界。哈佛大学针对194名物理学生的随机对照试验发现,AI导师的学习增益中位数超过主动学习课堂的两倍,时间中位数49分钟(课堂60分钟)。2025年一项21项研究的综述报告提升15%至35%。' } }, { '@type': 'Question', name: '2026年教师最好的AI工具是什么？', acceptedAnswer: { '@type': 'Answer', text: '取决于任务。Khanmigo面向苏格拉底式辅导,对教师免费;MagicSchool覆盖教案、个别化计划草稿和家长沟通;ChatGPT和Claude适合内容草稿;Gemini Notebook基于你上传的资料回答。' } }, { '@type': 'Question', name: 'AI每周能为教师节省多少时间？', acceptedAnswer: { '@type': 'Answer', text: '在Gallup-Walton调查中,每周使用AI的教师估计每周节省5.9小时(自我报告)。同一调查中,使用AI的教师有64%认为改编的教材质量更好。' } }, { '@type': 'Question', name: '教育中的AI在欧盟法律下是否合法？', acceptedAnswer: { '@type': 'Answer', text: '可以,但有条件。评估学习成果、决定录取或监考的AI属于附录III高风险,义务自2027年12月2日起适用;AI素养措施(第4条)自2025年2月起适用;学校禁止情感识别(医疗和安全用途除外)。学生数据适用GDPR。' } }, { '@type': 'Question', name: 'AI检测软件是否能可靠地发现学业不诚实？', acceptedAnswer: { '@type': 'Answer', text: '不足以单独定论。2023年研究中,7款检测器平均把61%的非英语母语者作文误判。请把分数当作一个线索,结合草稿、来源和与学生交谈。' } }, { '@type': 'Question', name: '教师应该为AI课程规划使用什么温度设置？', acceptedAnswer: { '@type': 'Answer', text: '工具或API支持时,评分标准、课程对齐等事实内容用低值,头脑风暴用高值。很多聊天应用和部分新模型无法设置。低温度减少波动,但不保证事实正确。' } }, { '@type': 'Question', name: 'AI工具能帮助进行差异化教学吗？', acceptedAnswer: { '@type': 'Answer', text: '能。AI可在几秒内把同一内容改写为多个阅读水平。提示词:「请把这段文字改写为[N]年级水平,保留所有事实,用更简单的词替换难词,保持段落结构。」请检查是否遗漏。' } }, { '@type': 'Question', name: '学校应如何根据EU AI法处理员工AI素养？', acceptedAnswer: { '@type': 'Answer', text: '《AI法案》第4条要求部署者(包括学校)采取措施支持使用AI的教职工提升AI素养,结合其知识和使用场景。内容可包括:工具如何出错、何时必须由人决定、如何记录。请保留培训记录。' } }, { '@type': 'Question', name: 'Khanmigo是什么，它与学生用的ChatGPT有何不同？', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo是Khan Academy的AI导师和教学助手,用提问引导学生,不直接给答案。ChatGPT默认直接回答,快捷但可能减少有益于学习的思考。教师起草内容时,通用助手更灵活。' } }, { '@type': 'Question', name: '我如何为学校制定AI使用政策？', acceptedAnswer: { '@type': 'Answer', text: '明确四点:(1)允许使用AI的任务(头脑风暴、练习、草稿反馈),(2)需要披露的任务,(3)禁止事项(考试答案、抄袭),(4)AI生成内容的标注方式。再加上学生数据规则,每半年复审;欧盟学校还应涵盖第4条和附录III。' } }, { '@type': 'Question', name: '教师可以把学生数据输入AI工具吗?', acceptedAnswer: { '@type': 'Answer', text: '只能用于学校按数据保护规定批准的工具。欧盟通常要求与服务商签订数据处理协议(GDPR第28条)。不要输入姓名、成绩和特殊需求记录,使用代号。' } }, { '@type': 'Question', name: '哪些AI工具对教师免费?', acceptedAnswer: { '@type': 'Answer', text: 'Khanmigo对教师免费(家庭每月4美元或每年44美元)。MagicSchool有免费版,Plus年付为每月8.33美元。OpenAI向经验证的美国K–12教师免费提供ChatGPT for Teachers至2028年6月。' } }, { '@type': 'Question', name: 'IT人员少的小学校能用AI吗?', acceptedAnswer: { '@type': 'Answer', text: '可以。浏览器工具无需自建服务器。从一个任务开始,培训教师,写明规则,核实服务商的数据保护条款,不输入学生姓名。本地模型可让提示词留在校内电脑,但需要一定技术能力。' } }],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'zh',
        name: '如何将AI融入教学实践',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: '在引入AI前定义学习目标和评估',
            text: '明确说明学生必须了解什么以及如何评估。然后设计AI在哪里加强教学。',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: '将AI用于个性化练习和即时反馈，而非评分',
            text: 'AI擅长生成练习题和提供即时反馈。避免在无人工审查的情况下使用AI进行主观评分。',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: '为每个任务类型构建结构化提示词框架',
            text: '不同的教学任务需要不同的提示词结构。为课程规划、反馈、创意想法和分析创建模板。',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: '教导学生验证AI输出并识别幻觉',
            text: '不要将学生设定为AI输出的被动消费者。建立课堂练习，学生检查事实、识别错误、识别偏见。',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: '为所有AI交互创建学生用提示词模板',
            text: '给学生一个他们在所有任务中可以使用的结构化提示词模板。这训练批判性思维，确保一致的输出质量。',
          },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'zh',
        name: '2026年教学AI工具对比',
        description: '为教师提供的6款领先AI工具的比较：功能、用例、定价、学习曲线。',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Khanmigo',
            description: '苏格拉底式辅导。教师免费;家庭每年44美元。',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'MagicSchool',
            description: '备课与课堂管理。有免费版。',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'ChatGPT',
            description: '各科内容草稿。有免费额度。',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Claude',
            description: '分析与写作辅助,适合高等教育和复杂任务。有免费额度。',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemini Notebook',
            description: '基于上传资料问答。原NotebookLM。有免费额度。',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Gemini',
            description: '长文档分析,适合教育管理者。有免费额度。',
          },
        ],
      },
      sections: {
        tldr: {
          title: '核心要点',
          isTldr: true,
          items: [
            'AI辅导系统在2024年哈佛随机对照试验中产生了比传统主动学习课堂超过两倍的学习成效，用时减少18%（194名学生；效果量0.73–1.3 SD）',
            '受访美国教师的85%、学生的86%在2024–25学年使用过AI(Center for Democracy & Technology调查)',
            '每周使用AI的教师估计每周节省5.9小时(Gallup-Walton调查);结构化提示词可减少返工',
            'AI检测工具可能把人写的文字误判为AI:2023年研究中,7款检测器对非英语母语者作文的平均误报率为61%',
            '欧盟《AI法案》要求支持教职工AI素养(第4条,2025年2月起);评估学习者的AI高风险规则自2027年12月2日起适用',
            '2025年一项涵盖21项研究的系统综述报告,AI辅助学习的成绩提升为15%至35%,因情境和学科而异',
            '当前GPT-6、Claude 5.5和Gemini 4模型提供约100万token的上下文窗口,课堂场景下长度很少成为选择依据',
          ],
        },
        quickFacts: {
          title: '⚡ 快速事实',
          items: [
            '**哈佛随机对照试验结果：** AI辅导与传统主动学习课堂相比产生0.73-1.3 SD学习成效，用时减少18%（n=194，p < 10⁻⁸）',
            '**教师使用:** 受访美国教师85%在2024–25学年使用过AI',
            '**节省时间:** 每周使用者估计每周节省5.9小时(Gallup-Walton,自我报告)',
            '**AI检测问题:** 检测器可能把人写的文字判为AI,尤其是非母语者',
            '**欧盟AI法案:** 支持AI素养的义务(第4条);评估类AI属高风险(附录III,2027年12月2日起);学校禁止情感识别,医疗和安全用途除外',
            '**工具:** Khanmigo(辅导)、MagicSchool(备课)、ChatGPT/Claude(灵活内容)、Gemini Notebook(基于资料的研究)',
          ],
        },
        toolUseCaseMapping: {
          title: '教育中的AI：使用场景与工具对照',
          content: [
            '**并非所有工具都适合所有任务。请为每个具体场景选择合适的工具——不同模型在不同约束下各有所长（上下文窗口、温度、成本、速度）。**',
          ],
          columns: ['使用场景', '推荐工具', '温度(API)', '使用前检查'],
          rows: [
            { '使用场景': '编写教案', '推荐工具': 'MagicSchool / ChatGPT', '温度(API)': '0.1–0.2', '使用前检查': '事实、课时、课标' },
            { '使用场景': '分层阅读难度', '推荐工具': 'Claude', '温度(API)': '0.1–0.2', '使用前检查': '事实保留、难度合适' },
            { '使用场景': '学生辅导（苏格拉底式）', '推荐工具': 'Khanmigo', '温度(API)': '不适用（预设）', '使用前检查': '学生数据设置' },
            { '使用场景': '对齐评分量表的反馈', '推荐工具': 'Claude', '温度(API)': '0.2', '使用前检查': '分数与引文' },
            { '使用场景': '家校沟通草稿', '推荐工具': 'ChatGPT', '温度(API)': '0.3–0.5', '使用前检查': '姓名、语气、日期' },
            { '使用场景': '课程/政策审阅', '推荐工具': 'Gemini', '温度(API)': '0.1', '使用前检查': '引文对照原文' },
          ],
        },
        localLLMs: {
          title: '私密学校AI：本地LLM用于数据隐私',
          content: [
            '对数据保护要求严格的学校(尤其受GDPR约束者),可考虑通过[Ollama](/zh/local-llms/how-to-install-ollama)运行本地LLM:提示词在学校自己的电脑上处理,不发送给云服务商。16GB内存的笔记本可运行Qwen3 8B等8B级模型,用于教案草稿和形成性反馈。PromptQuorum未在课堂场景中测试过,质量通常低于大型云端模型。参见[什么是本地LLM](/zh/local-llms/what-are-local-llms)。',
          ],
        },
        definition: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'AI教学工具的实际功能',
          content: ['**AI教学工具不替代教师,而是提高特定任务的效率。** 它适合备课、评估反馈草稿、个性化练习和内容改写;主观评分和面向学生的开放对话需要人工审核。', 'Khanmigo等智能辅导系统通过苏格拉底式提问引导学生,而不是直接给答案。ChatGPT默认直接回答,教师使用很方便,学生使用时可能减少思考投入。', '用好AI的关键是结构:明确的提示词、具体的学生背景和所需输出格式。「生成一张5年级乘法练习」只得到笼统内容;加上学生水平、情境和限制才有针对性。'],
        },
        toolComparison: {
          id: 'which-ai-tools-should-teachers-use-in-2026',
          title: '2026年教师应该选择哪些AI工具？',
          content: ['**不同AI工具在教学中用途不同。** 按任务(备课还是辅导)、所需功能和预算来选择。', '以下对比六款常见教学工具。Khanmigo对教师免费,学习者和家庭每月4美元或每年44美元;MagicSchool Plus年付为每月8.33美元;OpenAI向经验证的美国K–12教师免费提供ChatGPT for Teachers至2028年6月(美国价格,2026年12月13日)。'],
          tableFormat: true,
          columns: ['工具', '定价', '最佳用途', '学习曲线', '高风险功能'],
          rows: [
            {
              '工具': '[Khanmigo](https://www.khanmigo.ai)',
              '定价': '$44/年',
              '最佳用途': '学生数学/科学辅导（苏格拉底式）',
              '学习曲线': '教师免费;家庭每年44美元',
              '高风险功能': '否；仅供学生使用',
            },
            {
              '工具': '[MagicSchool](https://www.magicschool.ai)',
              '定价': '$199/年',
              '最佳用途': '课程计划、差异化、IEP协助',
              '学习曲线': '有;Plus每月8.33美元(年付)',
              '高风险功能': '是；生成评估内容',
            },
            {
              '工具': '[ChatGPT(OpenAI)](https://chatgpt.com)',
              '定价': '$20/月或按需',
              '最佳用途': '内容生成、论文反馈、研究摘要',
              '学习曲线': '有;美国教师版免费',
              '高风险功能': '是；用于评估反馈',
            },
            {
              '工具': '[Claude(Anthropic)](https://claude.ai)',
              '定价': '$20/月 Pro或按需',
              '最佳用途': '长文档分析、复杂反馈、课程改编',
              '学习曲线': '有(有限)',
              '高风险功能': '是；复杂评估分析',
            },
            {
              '工具': '[Gemini Notebook,原NotebookLM(Google)](https://notebooklm.google.com)',
              '定价': '免费+Pro',
              '最佳用途': '多模态（图像、语音、文本）资源',
              '学习曲线': '有;付费版更多',
              '高风险功能': '否；主要用于资源生成',
            },
            {
              '工具': '[Gemini(Google)](https://gemini.google.com)',
              '定价': '免费（谷歌）',
              '最佳用途': '教科书/讲座→笔记、学习指南、播客',
              '学习曲线': '有(有限)',
              '高风险功能': '否；学生学习资源',
            },
          ],
        },
        promptStructure: {
          id: 'how-to-write-prompts-for-teaching-tasks',
          title: '如何为教学任务编写提示词',
          content: [
            '**结构化提示词的五个要素产生可预测的、高质量的教学AI输出：** 角色（「你是一位有15年经验的高中化学教师」）、目标（「创建一个关于分子键的引入课程」）、学生背景（「适合11年级，包括2名有学习障碍的学生」）、约束条件（「避免方程——侧重概念」）和输出格式（「Markdown大纲，包括引入钩子、主要概念、检查理解问题」）。',
            '不含这五个要素的提示词导致通用、不适用的输出。例如，「为生物学创建一个课程」可能产生一个包含26个科目的100页教材。「为11年级生物学创建一个90分钟的课程，关于光合作用，包括15分钟的动手活动、概念检查问题和差异化练习集（高级和基础读者版本）」产生有针对性的、立即可用的教学资源。另请参阅：[什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering)。',
            '整个学年使用一致的提示词框架,能让学生知道预期、输出保持一致,并把AI使用变成教学流程的一部分。',
          ],
        },
        promptFramework: {
          id: 'the-five-component-teacher-prompt',
          title: '五步教师提示词框架',
          content: ['**这个提示词框架适用于教案、反馈、素材生成或辅导等任务。复制模板,按学生和目标调整。每次输出都要检查。**'],
          codeBlock: `你是一个有[X年]经验的[科目]教师，专门教授[学生群体]。

目标：[创建...]/[评估...]/[提供反馈...] 关于 [具体概念]

学生背景：
- 年级/年龄：[具体]
- 学习风格：[视觉/听觉/动觉/混合]
- 特殊需求：[包括任何IEP考虑因素]
- 先验知识：[他们已知的]

约束条件：
- 长度：[例如，90秒解释]
- 避免：[例如，方程式、技术术语、PDF格式]
- 包括：[例如，真实例子、视觉元素]
- 风格：[例如，对话、正式、以故事为中心]

输出格式：
[选择一个：单个段落] / [3点项目符号] / [分步说明] / [对话脚本] / [Markdown大纲]`,
          codeLanguage: 'plaintext',
        },
        goodExample: {
          title: '教师提示词的五个组成部分',
          content: [
            '优秀的提示词——五段式结构：',
          ],
          blockquote: '你是一位经验丰富的五年级数学教师。请设计一节45分钟的课，主题是异分母分数加法。学生已经理解等值分数，但尚未做过分数相加。内容包括：10分钟的可视化模型热身、15分钟的直接讲授（含三个例题精讲）、15分钟的同伴练习，以及5分钟的出门测。对齐Common Core 5.NF.A.1标准。只输出教案本身，包含小节标题、时间分配和教具清单。',
          items: [
            '这个结构化版本会生成一份带有对齐评分量表的分节内容、限定时长的活动安排和教具清单的文档。可以直接使用或稍作打磨——而不需要重写。',
          ],
          callouts: [
            { type: '📌', label: '关键要点', text: '这五个组成部分是:(1)角色,(2)目标,(3)学生情况,(4)约束条件,(5)输出格式。持续使用全部五项可减少返工。' },
          ],
        },
        assessmentPrompt: {
          id: 'how-do-you-prompt-ai-for-assessment-feedback',
          title: '如何用AI生成评估反馈？',
          content: ['**有效的评估反馈需要三点:明确的标准、具体的证据和可行的改进方向。** 把评分标准写进提示词,AI才能按你的要求给反馈。', '用以下结构为任何科目的作文、测验或项目生成反馈:', '[学生年级和科目的背景]', '[学生提交的工作（粘贴正文或描述）]', '[分配的标准或评分标准]', '请：', '1. 识别学生做对的三件事（具体的例子）', '2. 确定一个改进的关键领域（最重要的概念或技能）', '3. 提供一个明确的、可行的后续步骤（「改写第2段以……」）', '4. 用学生能理解的语言（不要用教师术语）', '5. 提供一个提问而非陈述的反问（苏格拉底式方法：「你认为这句话如何支持你的论点？」）', '将输出格式为直接可用的学生反馈。'],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: '可直接复制的教师AI提示词', content: ['**写清角色、班级、目标和输出格式,再用追问打磨。不要把可识别学生的姓名、成绩或特殊需求记录粘贴到学校未批准的工具中。**'], items: ['**单元设计:** 「为[年级]设计关于[主题]的4课时单元,每课给出目标、一个活动、一个理解检查和所需材料。」', '**测验:** 「为[年级]出10道关于[主题]的选择题:4易4中2难,标出正确答案并解释错误选项。」', '**阅读分级:** 「把这段文字改写为[年级]水平,保留事实和关键术语。」', '**家长通知:** 「就[活动]写一段100字左右的友好通知,不出现学生姓名。」', '**追问:** 把大任务拆开,再问「更短一些」「加一个例子」「哪些说法需要核实?」', '**保存背景:** 把年级、课标和风格写进项目或自定义指令,不含学生个人信息。'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: 'AI辅导是否真的能改善学习成效？',
          content: ['**现有研究支持AI辅导的效果,但有边界。** 2024年哈佛大学一项针对194名本科物理学生的随机对照试验发现,AI导师的学习增益中位数超过主动学习课堂的两倍,且用时更短。', '这项研究的主要发现:', '- 效果量为0.73至1.3个标准差(分位数回归估计)', '- AI组学习时间中位数为49分钟,课堂为60分钟', '- 研究仅涉及大学物理的两个单元,不能直接推广到所有学科和年龄', '- AI组学生报告的投入度和动力更高', '2025年一项涵盖21项研究的系统综述报告,成绩提升为15%至35%。', '效果取决于工具是否用提问引导学生思考(Khanmigo采用苏格拉底式提问),以及学生是否主动参与。'],
        },
        integrityProblem: {
          id: 'how-detectable-is-ai-cheating-in-schools',
          title: '学校的AI作弊检测有多可靠？',
          content: ['**AI检测工具可能误判人写的文字,单凭检测分数不能认定作弊。** 2023年一项研究中,7款检测器对91篇非英语母语者作文的平均误报率为61%,而对美国8年级学生作文几乎全部判对。', '要点:', '- 检测结果是线索,不是证据', '- 非母语者被误判的比例在研究中明显更高', '- 经学生大幅修改的AI草稿很难识别', '- 使用AI帮助理解与直接提交AI作业,仅凭文本难以区分', '部分高校正从「全面禁止」转向「披露与引用」要求:学生可以使用AI,但需说明其作用。', '对中小学:与其依赖检测器,不如建立清晰规则,例如「可用于头脑风暴和草稿反馈,终稿须体现学生本人思考」。'],
        },
        integrityCloser: {
          content: [
            '检测结果不是最终证据。不少机构把人工复核与披露AI使用的规则结合起来。',
          ],
        },
        regulatoryContext: {
          id: 'how-does-the-eu-ai-act-affect-schools',
          title: '中国、亚太和企业的AI监管',
          content: ['**不同地区对教育AI的监管不同,学校应了解所在地的要求。** 以下不是法律意见。', '### 欧盟(AI法案)', '决定录取、评估学习成果、确定教育层级或监考的AI属于高风险(附录III),相关义务经2026年修订后自2027年12月2日起适用:人工监督、日志保存(一般至少6个月)、告知受影响学生并应请求解释。', '支持教职工AI素养的义务(第4条)自2025年2月2日起适用;学校中的情感识别被禁止,医疗和安全用途除外。', '### 中国', '《数据安全法》和《个人信息保护法》要求依法处理学生数据;处理不满14周岁未成年人个人信息须取得监护人同意。', '自2025年9月1日起,《人工智能生成合成内容标识办法》要求对AI生成内容进行标识。', '### 其他地区', '日本文部科学省2024年12月更新了学校生成式AI指南,不一律禁止或强制使用,强调安全、信息保护和版权。数据跨境规则因国家而异,使用前请核实服务商的数据存放地点。', '### 学校与机构部署', '建议保持:', '- 使用记录(谁用AI、做什么、何时)', '- 人工监督(AI不作最终评分)', '- 透明政策(学生和家长了解如何使用AI)', '- 出错时的申诉和处理流程'],
        },
        regulatoryRegionalContext: {
          title: '全球教育AI监管概览',
          content: [
            '欧盟《人工智能法案》禁止在教育和工作场所使用情绪识别系统,医疗和安全用途除外。中国自2025年9月1日起要求标识AI生成内容。日本文部科学省2024年12月更新了学校生成式AI指南,不一律禁止或强制使用,强调安全、信息保护和版权。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes-when-using-ai-in-education',
          title: 'AI在教学中的常见误区',
          content: ['**误区1:直接把AI答案给学生。** 学习靠动脑。改为让AI生成多个提纲供学生选择和改进。', '**误区2:用AI给主观作业打分。** AI难以可靠评价创造性和论证。改为生成初步反馈,由教师评定最终分数。', '**误区3:事实内容用高温度。** 在工具或API允许时,事实内容用低温度,创意活动用较高值;低温度不能消除错误,仍需核对。', '**误区4:不教学生核查AI输出。** 安排学生查证AI答案对错的课堂练习。', '**误区5:所有任务用同一个提示词。** 按任务、年级和学习特点定制提示词。', '**误区6:不教学生如何提问。** 只输入「帮我写论文」学不到东西;「用8年级水平解释光合作用,再就三个关键概念考我」才是主动学习。建立课堂提示词模板,要求写明目标、已知内容和答案格式。', '**忽视欧盟AI法案:** 欧盟学校现在就应支持教职工AI素养;评估和录取类AI的高风险义务自2027年12月2日起适用。'],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: '分步指南：将AI融入教学实践',
          content: ['**开始用AI教学最稳妥的方法:从一个小任务做起,再逐步扩大。** 分步流程如下:', '1. **明确学习目标。** 先想清学生要学什么,AI只能帮助实现目标。', '2. **选定一个教学任务。** 备课、反馈还是练习生成,策略各不相同。', '3. **编写提示词。** 用五要素框架,试两三次并调整,保存有效版本。', '4. **评估输出。** 检查事实是否准确、能否用于课堂,不合适就改提示词。', '5. **用起来。** 在实践中继续改进。', '6. **扩展到新任务。** 熟练后再做反馈、分层教学和素材生成。', '记录哪些提示词好用,可在之后的学期重复使用。'],
          callouts: [
            { type: '✨', label: '立即收益', text: '先从一个常做的任务开始,如测验或家长通知,每次输出都核对后再使用。' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关资源',
          items: [
            '[什么是提示词工程](/zh/prompt-engineering/what-is-prompt-engineering) — 有效AI指令背后的基本原理',
            '[用AI写更好的代码](/zh/prompt-engineering/write-better-code-with-ai) — 结构化提示词如何产生可靠的AI输出 — 适用于课程规划和评估生成',
            '[AI局限——LLM无法做什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do) — AI幻觉如何影响教学工具以及如何规划',
            '[AI支持的研究](/zh/prompt-engineering/ai-powered-research) — AI生成内容验证工作流，可应用于学生和教师研究任务',
            '[角色提示词](/zh/prompt-engineering/persona-prompting) — 角色定义（如「经验丰富的五年级数学教师」）如何改变AI输出质量和一致性',
            '[链式思维提示词](/zh/prompt-engineering/chain-of-thought-prompting) — Khanmigo等苏格拉底式AI导师背后的推理技术',
            '[约束提示词](/zh/prompt-engineering/constrained-prompting) — 在教育材料中控制AI输出格式的必要工具',
            '[提取与总结](/zh/prompt-engineering/extract-and-summarise) — 教室中AI辅助阅读理解和文档分析的技术',
            '[每个提示词需要的5个构建块](/zh/prompt-engineering/5-building-blocks-every-prompt-needs) — 教师提示词框架所基于的通用提示词结构',
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          items: [],
          faqs: [
            { q: 'AI辅导是否真的能改善学习成效？', a: '现有研究表明有帮助,但有边界。哈佛大学针对194名物理学生的随机对照试验发现,AI导师的学习增益中位数超过主动学习课堂的两倍,时间中位数49分钟(课堂60分钟)。2025年一项21项研究的综述报告提升15%至35%。' },
            { q: '2026年教师最好的AI工具是什么？', a: '取决于任务。Khanmigo面向苏格拉底式辅导,对教师免费;MagicSchool覆盖教案、个别化计划草稿和家长沟通;ChatGPT和Claude适合内容草稿;Gemini Notebook基于你上传的资料回答。' },
            { q: 'AI每周能为教师节省多少时间？', a: '在Gallup-Walton调查中,每周使用AI的教师估计每周节省5.9小时(自我报告)。同一调查中,使用AI的教师有64%认为改编的教材质量更好。' },
            { q: '教育中的AI在欧盟法律下是否合法？', a: '可以,但有条件。评估学习成果、决定录取或监考的AI属于附录III高风险,义务自2027年12月2日起适用;AI素养措施(第4条)自2025年2月起适用;学校禁止情感识别(医疗和安全用途除外)。学生数据适用GDPR。' },
            { q: 'AI检测软件是否能可靠地发现学业不诚实？', a: '不足以单独定论。2023年研究中,7款检测器平均把61%的非英语母语者作文误判。请把分数当作一个线索,结合草稿、来源和与学生交谈。' },
            { q: '教师应该为AI课程规划使用什么温度设置？', a: '工具或API支持时,评分标准、课程对齐等事实内容用低值,头脑风暴用高值。很多聊天应用和部分新模型无法设置。低温度减少波动,但不保证事实正确。' },
            { q: 'AI工具能帮助进行差异化教学吗？', a: '能。AI可在几秒内把同一内容改写为多个阅读水平。提示词:「请把这段文字改写为[N]年级水平,保留所有事实,用更简单的词替换难词,保持段落结构。」请检查是否遗漏。' },
            { q: '学校应如何根据EU AI法处理员工AI素养？', a: '《AI法案》第4条要求部署者(包括学校)采取措施支持使用AI的教职工提升AI素养,结合其知识和使用场景。内容可包括:工具如何出错、何时必须由人决定、如何记录。请保留培训记录。' },
            { q: 'Khanmigo是什么，它与学生用的ChatGPT有何不同？', a: 'Khanmigo是Khan Academy的AI导师和教学助手,用提问引导学生,不直接给答案。ChatGPT默认直接回答,快捷但可能减少有益于学习的思考。教师起草内容时,通用助手更灵活。' },
            { q: '我如何为学校制定AI使用政策？', a: '明确四点:(1)允许使用AI的任务(头脑风暴、练习、草稿反馈),(2)需要披露的任务,(3)禁止事项(考试答案、抄袭),(4)AI生成内容的标注方式。再加上学生数据规则,每半年复审;欧盟学校还应涵盖第4条和附录III。' },
            { q: '教师可以把学生数据输入AI工具吗?', a: '只能用于学校按数据保护规定批准的工具。欧盟通常要求与服务商签订数据处理协议(GDPR第28条)。不要输入姓名、成绩和特殊需求记录,使用代号。' },
            { q: '哪些AI工具对教师免费?', a: 'Khanmigo对教师免费(家庭每月4美元或每年44美元)。MagicSchool有免费版,Plus年付为每月8.33美元。OpenAI向经验证的美国K–12教师免费提供ChatGPT for Teachers至2028年6月。' },
            { q: 'IT人员少的小学校能用AI吗?', a: '可以。浏览器工具无需自建服务器。从一个任务开始,培训教师,写明规则,核实服务商的数据保护条款,不输入学生姓名。本地模型可让提示词留在校内电脑,但需要一定技术能力。' },
          ],
        },
        sources: {
          id: 'sources-further-reading',
          title: '信息来源',
          content: [
            '**本文数据来自以下研究、调查、官方文本和价格页面。**',
          ],
          items: [
            '[Kestin & Miller, 2024. 《AI辅导优于课堂主动学习 — 哈佛随机对照试验》](https://www.nature.com/articles/s41598-025-97652-6) — 194名学生的随机对照试验；效果量0.73–1.3 SD',
            '[Kwak, 2025. 「The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes」](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — 21项研究的系统综述；性能增益15–35%',
            '[欧盟AI法案，2024。附件III——教育中的高风险AI系统](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — 将教育评估AI分类为高风险，强制监督要求',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — 2024–25学年美国教师和学生的AI使用',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — 每周使用者自我报告的节省时间',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — 7款检测器的误报',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — 修订后的AI素养义务',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — 适用日期(附录III为2027年12月2日)',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — 方案与价格',
          ],
        },
      },
    },
  ko: {
      freshness_tier: 'annual',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/teaching-with-ai-overview-hero-ko.webp',
      title: '2026년 AI를 활용한 교육: 하버드 연구, 학습 효과 2배 — 도구, 프롬프트 및 EU AI Act 가이드',
      intro: '**2026년에 AI로 효과적으로 가르치려면 다섯 요소 구조화 프롬프트(역할, 목표, 학생 맥락, 제약, 출력 형식)를 쓰고, 작업에 맞는 도구를 고르세요(튜터링은 Khanmigo, 수업 설계는 MagicSchool, 초안은 Claude나 ChatGPT). 사실 중심 내용은 설정할 수 있다면 temperature를 낮게 두고, EU 학교는 EU AI법 제4조에 따라 교직원의 AI 리터러시를 지원해야 합니다.** 물리학 수강생 194명을 대상으로 한 하버드대 무작위 대조 시험에서 AI 튜터를 쓴 경우 학습 향상(중앙값)은 능동 학습 수업의 두 배가 넘었고, 학습 시간 중앙값은 49분(수업은 60분)이었습니다. 2024–25학년도에 조사 대상 미국 교사의 85%, 학생의 86%가 AI를 사용했습니다(Center for Democracy & Technology). 핵심은 구조입니다. 막연한 프롬프트는 일반적인 초안을 만들고, AI를 매주 쓰는 교사는 주당 5.9시간 절약을 추정하며(Gallup–Walton 조사), EU 학교에는 AI법상 의무가 있습니다.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '8분 읽기',
      seoTitle: '2026년 AI를 활용한 교육: 학습 효과 2배 가이드',
      metaDescription: '하버드 연구: AI 튜터로 학습 향상이 두 배 이상. Khanmigo, MagicSchool, Claude, 교사용 프롬프트, AI 탐지의 한계, EU AI법 안내.',
      educationalLevel: '초급',
      audience: 'AI 도구를 사용하는 교사, 학교 관리자 및 교육 전문가',
      aboutTopics: ['교육에서의 AI', 'Khanmigo', 'EU AI Act'],
      howToName: 'AI를 활용한 교육 방법',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ko',
        'name': '2026년 교사를 위한 AI 도구',
        'description': '교실에서 사용하는 AI 교육 도구 비교',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Khanmigo', 'description': '소크라테스식 튜터링. 교사 무료, 가정 연 44달러.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'MagicSchool', 'description': '수업 설계와 학급 운영. 무료 요금제.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'ChatGPT', 'description': '모든 과목의 초안 작성. 무료 구간.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Claude', 'description': '분석과 글쓰기 지원. 고등교육·복잡한 작업. 무료 구간.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Gemini Notebook', 'description': '업로드 자료 기반 답변. 구 NotebookLM. 무료 구간.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'Gemini', 'description': '긴 문서 분석. 교육 행정. 무료 구간.' },
        ],
      },
      specific_year: 2026,
      next_refresh_due: '2027-05-04',
      ogDescription: '조사 대상 미국 교사의 85%가 2024–25학년도에 AI를 사용했습니다. 하버드 시험에서 AI 튜터의 학습 향상은 두 배 이상. 교사용 5요소 프롬프트와 EU AI법 의무도 정리했습니다.',
      twitterDescription: 'AI 튜터링: 학습 효과 2배, 학습 시간 18% 단축(하버드 RCT, n=194). 교사를 위한 최고의 도구 및 프롬프트 프레임워크.',
      toc: [
        { label: 'AI 교육 도구가 실제로 하는 일', anchor: '#what-ai-teaching-tools-actually-do' },
        { label: '2026년 교사가 사용해야 할 AI 도구는?', anchor: '#which-ai-tools-should-teachers-use-in-2026' },
        { label: '교육 과제에 맞는 프롬프트 작성 방법', anchor: '#how-to-write-prompts-for-teaching-tasks' },
        { label: '5가지 구성 요소 교사 프롬프트', anchor: '#the-five-component-teacher-prompt' },
        { label: '평가 피드백을 위한 AI 프롬프트 작성 방법', anchor: '#how-do-you-prompt-ai-for-assessment-feedback' },
        { label: '바로 복사해 쓰는 교사용 AI 프롬프트', anchor: '#ready-ai-prompts-for-teachers' },
        { label: 'AI 튜터링이 학습 성과를 향상시키는가?', anchor: '#does-ai-tutoring-improve-learning-outcomes' },
        { label: '학교에서 AI 부정행위는 얼마나 탐지 가능한가?', anchor: '#how-detectable-is-ai-cheating-in-schools' },
        { label: 'EU AI Act가 학교에 미치는 영향', anchor: '#how-does-the-eu-ai-act-affect-schools' },
        { label: '교육에서 AI 사용 시 흔한 실수', anchor: '#common-mistakes-when-using-ai-in-education' },
        { label: '단계별: AI를 교육에 통합하기', anchor: '#step-by-step-integrating-ai-into-your-teaching' },
        { label: '관련 자료', anchor: '#related-reading' },
        { label: '자주 묻는 질문', anchor: '#faq' },
        { label: '출처 및 추가 자료', anchor: '#sources-further-reading' },
      ],
      leadAnswerBlock: 'AI 튜터는 하버드 RCT(n=194)에서 학습 향상 중앙값을 능동 학습 수업의 두 배 이상으로 높였습니다. 역할, 목표, 학생 맥락, 제약 조건, 출력 형식의 5요소 프롬프트는 수정 작업을 줄입니다. AI 탐지기의 한계와 EU AI법 의무도 확인하세요.',
      sections: {
        tldr: {
          title: '핵심 요약',
          isTldr: true,
          items: [
            'AI 튜터는 하버드의 2024년 RCT(194명 학생, 효과 크기 0.73–1.3 SD)에서 18% 적은 학습 시간으로 능동적 학습 교실보다 두 배 이상의 학습 효과를 산출했습니다',
            '조사 대상 미국 교사의 85%, 학생의 86%가 2024–25학년도에 AI를 사용(Center for Democracy & Technology 조사)',
            'AI를 매주 이상 쓰는 교사는 주당 5.9시간 절약을 추정(Gallup–Walton 조사). 구조화 프롬프트는 수정 작업을 줄임',
            'AI 탐지기는 사람이 쓴 글을 잘못 표시할 수 있음: 2023년 연구에서 비영어권 작성자의 에세이에 대한 탐지기 7종의 평균 오탐률은 61%',
            'EU AI법은 교직원 AI 리터러시 지원을 요구(제4조, 2025년 2월부터). 학습자를 평가하는 AI의 고위험 규정은 2027년 12월 2일부터 적용',
            '21개 연구를 다룬 2025년 체계적 고찰은 AI 지원 학습에서 15~35%의 성취 향상을 보고. 맥락과 과목에 따라 다름',
            '현재 GPT-6, Claude 5.5, Gemini 4 모델은 약 100만 토큰의 컨텍스트 창을 제공해 수업 용도에서 길이가 선택을 좌우하는 일은 드묾',
          ],
        },
        quickFacts: {
          title: '⚡ 빠른 사실',
          items: [
            '**하버드 RCT 결과:** AI 튜터링은 18% 적은 시간으로 능동적 학습 교실 대비 0.73–1.3 SD의 학습 효과를 기록했습니다(n=194, p < 10⁻⁸)',
            '**교사 사용:** 조사 대상 미국 교사의 85%가 2024–25학년도에 AI 사용',
            '**시간 절약:** 매주 사용하는 교사는 주당 5.9시간 추정(Gallup–Walton, 자기 보고)',
            '**AI 탐지 문제:** 탐지기는 사람 글을 AI로 표시할 수 있음, 특히 비영어권 작성자',
            '**EU AI법:** AI 리터러시 지원 의무(제4조). 평가 AI는 고위험(부속서 III, 2027년 12월 2일부터). 학교 내 감정 인식은 의료·안전 목적 외 금지',
            '**도구:** Khanmigo(튜터링), MagicSchool(수업안), ChatGPT/Claude(유연한 콘텐츠), Gemini Notebook(자료 기반 조사)',
          ],
        },
        definition: {
          id: 'what-ai-teaching-tools-actually-do',
          title: 'AI 교육 도구가 실제로 하는 일',
          content: [
            '**AI 교육 도구는 개인화 튜터링, 수업 계획, 자동 피드백, 행정 업무 경감의 네 가지 기능을 하며 각각 다른 도구와 프롬프트가 필요합니다.**',
            'Khanmigo 같은 지능형 튜터링 시스템(ITS)은 난이도를 조정하고 즉시 피드백을 주며, 답을 주는 대신 소크라테스식 질문으로 이끕니다. ChatGPT(OpenAI)와 Claude(Anthropic) 같은 범용 모델은 수업안, 채점 기준표, 수준별 자료의 초안을 만듭니다. 행정 도구는 출결 요약, 학부모 안내문, 진도 보고를 돕습니다.',
            '한 문장으로: 교육을 위한 프롬프트 엔지니어링은 하나의 도구가 아닙니다 — 각 계층이 교육 워크플로우에서 특정 역할을 하는 스택입니다.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'AI 교육 도구에는 튜터링 시스템(Khanmigo), 수업 계획 도구(ChatGPT, Claude), 행정 보조 도구가 포함되며, 각각 서로 다른 교실 과제에 최적화되어 있습니다.' },
          ],
        },
        toolComparison: {
          id: 'which-ai-tools-should-teachers-use-in-2026',
          title: '2026년 교사가 사용해야 할 AI 도구는?',
          content: [
            '**Khanmigo(Khan Academy), MagicSchool, ChatGPT(OpenAI)는 각각 서로 다른 교실 기능을 제공합니다 — 과제에 맞지 않는 도구를 선택하면 시간과 기회를 낭비합니다.**',
            'Khanmigo는 Khan Academy의 AI 교수 도우미입니다. 소크라테스식 질문으로 학생을 이끌며 Khan Academy 강좌와 함께 작동합니다. 교사는 무료이고 학습자·가정은 월 4달러 또는 연 44달러입니다(미국 가격, 2026년 12월 13일 기준).',
            'MagicSchool은 수업 설계, 템플릿, 개별화 계획 초안, 학부모 안내 등 폭넓은 교사 도구를 제공하며 Plus는 연간 결제 시 월 8.33달러입니다. ChatGPT는 유연한 범용 도우미이며, OpenAI는 인증된 미국 K–12 교사에게 ChatGPT for Teachers를 2028년 6월까지 무료로 제공합니다. 둘 다 명확한 프롬프트와 교사의 확인이 필요합니다.',
          ],
          callouts: [
            { type: '💡', label: '프로 팁', text: '모든 것을 하는 단일 도구는 없습니다. 튜터링(Khanmigo), 수업 설계(MagicSchool), 초안용 범용 도우미를 조합하는 방식이 흔합니다.' },
          ],
          columns: ['도구', '최적 용도', '맥락', '무료 티어'],
          rows: [
            {
              '도구': '[Khanmigo (Khan Academy)](https://www.khanmigo.ai)',
              '최적 용도': '학생 튜터링; 소크라테스식 학습',
              '맥락': 'K-12, Khan Academy 생태계',
              '무료 티어': '교사 무료, 가정 연 44달러',
            },
            {
              '도구': '[MagicSchool](https://www.magicschool.ai)',
              '최적 용도': '수업 계획; 교실 관리',
              '맥락': 'K-12 교사',
              '무료 티어': '있음; Plus 월 8.33달러(연간)',
            },
            {
              '도구': '[ChatGPT (OpenAI)](https://chatgpt.com)',
              '최적 용도': '유연한 콘텐츠 생성; 초안 작성',
              '맥락': '모든 수준, 모든 과목',
              '무료 티어': '있음; 미국 교사 요금제 무료',
            },
            {
              '도구': '[Claude (Anthropic)](https://claude.ai)',
              '최적 용도': '심층 분석, 신중한 추론, 작문 품질',
              '맥락': '고등 교육 이상; 복잡한 과제',
              '무료 티어': '있음(제한)',
            },
            {
              '도구': '[Gemini Notebook, 구 NotebookLM (Google)](https://notebooklm.google.com)',
              '최적 용도': '업로드된 강의 자료에 대한 출처 기반 Q&A',
              '맥락': '대학; 연구 맥락',
              '무료 티어': '있음; 유료 요금제 확장',
            },
            {
              '도구': '[Gemini (Google)](https://gemini.google.com)',
              '최적 용도': '대용량 문서 분석; 정책 검토',
              '맥락': '교육구 관리자',
              '무료 티어': '있음(제한)',
            },
          ],
        },
        toolUseCaseMapping: {
          title: '교육에서의 AI: 사용 사례와 도구 매핑',
          content: [
            '**모든 도구가 모든 과제에 적합하지는 않습니다. 각 특정 사용 사례에 맞는 도구를 선택하세요 — 컨텍스트 창, temperature, 비용, 속도 등 다양한 제약 조건에서 서로 다른 모델이 탁월합니다.**',
          ],
          columns: ['사용 사례', '권장 도구', 'Temperature (API)', '사용 전 확인'],
          rows: [
            { '사용 사례': '수업 계획 작성', '권장 도구': 'MagicSchool / ChatGPT', 'Temperature (API)': '0.1–0.2', '사용 전 확인': '사실, 시간 배분, 교육과정' },
            { '사용 사례': '차별화된 읽기 수준', '권장 도구': 'Claude', 'Temperature (API)': '0.1–0.2', '사용 전 확인': '사실 유지, 수준 적합' },
            { '사용 사례': '학생 튜터링 (소크라테스식)', '권장 도구': 'Khanmigo', 'Temperature (API)': 'n/a (사전 설정)', '사용 전 확인': '학생 데이터 설정' },
            { '사용 사례': '루브릭 기반 피드백', '권장 도구': 'Claude', 'Temperature (API)': '0.2', '사용 전 확인': '점수와 인용 문장' },
            { '사용 사례': '학부모 소통 초안', '권장 도구': 'ChatGPT', 'Temperature (API)': '0.3–0.5', '사용 전 확인': '이름, 어조, 날짜' },
            { '사용 사례': '교육과정 / 정책 검토', '권장 도구': 'Gemini', 'Temperature (API)': '0.1', '사용 전 확인': '원문과 인용 대조' },
          ],
        },
        localLLMs: {
          title: '사립학교 AI: 데이터 프라이버시를 위한 로컬 LLM',
          content: [
            '데이터 보호 요건이 엄격한 학교, 특히 GDPR 적용을 받는 EU 학교에는 [Ollama](/ko/local-llms/how-to-install-ollama)를 이용한 로컬 LLM도 선택지입니다. 프롬프트는 클라우드 업체로 보내지 않고 학교 컴퓨터에서 처리됩니다. RAM 16GB 노트북에서 Qwen3 8B 같은 8B급 모델로 수업 초안과 형성 평가 피드백을 만들 수 있습니다. PromptQuorum은 수업 사용을 시험하지 않았으며, 품질은 대체로 대형 클라우드 모델보다 낮습니다. [로컬 LLM이란?](/ko/local-llms/what-are-local-llms)을 참고하세요.',
          ],
        },
        promptStructure: {
          id: 'how-to-write-prompts-for-teaching-tasks',
          title: '교육 과제에 맞는 프롬프트 작성 방법',
          content: [
            '**학년, 과목, 학습 목표, 사전 지식, 시간, 출력 형식을 지정한 구조화 프롬프트는 훨씬 쓸 만한 초안을 만듭니다. 구조가 없으면 일반적인 글이 나와 많이 고쳐야 합니다. 수업 전에 반드시 확인하세요.**',
            '[프롬프트 엔지니어링](/ko/prompt-engineering/what-is-prompt-engineering)은 AI 출력을 안내하는 정확하고 구조화된 지침을 작성하는 기술입니다. 교사에게 있어 사용 가능한 AI 결과물과 사용할 수 없는 결과물의 차이는 거의 항상 모델의 역량이 아니라 프롬프트의 구체성에 있습니다.',
          ],
          snippets: [
            { type: 'in-plain-terms', text: 'AI 프롬프트는 요리 레시피와 같이 생각하세요: 모호한 프롬프트("맛있는 것 만들어줘")는 일관성 없는 결과를 낳고; 상세한 프롬프트("다크 초콜릿으로 350°F에서 35분 동안 초콜릿 케이크 굽기")는 신뢰할 수 있는 결과를 낳습니다.' },
          ],
        },
        promptFramework: {
          title: '나쁜 예 vs 좋은 예: 수업 계획 프롬프트',
          content: [
            '**구체적이고 맥락이 있는 프롬프트는 수정 작업을 줄입니다. 나쁜 예는 일반적인 개요를, 좋은 예는 확인하고 다듬을 수 있는 구조화된 초안을 만듭니다.**',
            '나쁜 프롬프트 — 일반적인 결과물:',
          ],
          blockquote: '5학년생을 위한 분수 덧셈 수업을 만들어줘.',
          items: [
            '이 프롬프트는 시간 배분, 기준 정렬, 차별화, 출구 카드가 없는 모호한 개요를 생성합니다. 대부분의 결과물은 폐기됩니다.',
          ],
        },
        goodExample: {
          id: 'the-five-component-teacher-prompt',
          title: '5가지 구성 요소 교사 프롬프트',
          content: [
            '좋은 프롬프트 — 5가지 구성 요소 구조:',
          ],
          blockquote: '당신은 경험 많은 5학년 수학 교사입니다. 분모가 다른 분수 덧셈에 관한 45분 수업을 만들어 주세요. 학생들은 동치 분수를 이해하지만 아직 결합하지 않았습니다. 포함 사항: 시각적 모델을 활용한 10분 워밍업, 3가지 풀이 예제가 포함된 15분 직접 교수, 15분 짝 연습, 5분 출구 카드. Common Core 5.NF.A.1에 맞추어 주세요. 섹션 헤더, 시간 배분, 자료 목록이 포함된 수업 계획만 출력하세요.',
          items: [
            '구조화된 버전은 루브릭에 맞는 섹션, 시간 배분된 활동, 자료 목록이 포함된 문서를 생성합니다. 수정이 아닌 사용 또는 정제 준비 완료.',
          ],
          callouts: [
            { type: '📌', label: '핵심 포인트', text: '다섯 요소는 (1) 역할, (2) 목표, (3) 학생 맥락, (4) 제약, (5) 출력 형식입니다. 모두 사용하면 수정 작업이 줄어듭니다.' },
          ],
        },
        assessmentPrompt: {
          id: 'how-do-you-prompt-ai-for-assessment-feedback',
          title: '평가 피드백을 위한 AI 프롬프트 작성 방법',
          content: [
            '**형성 평가를 위해서는 루브릭 기준을 프롬프트에 직접 포함하여 AI가 귀하의 채점 기준을 이해하고 모든 학생 제출물에 일관되게 적용하도록 하십시오.**',
            '큰 [컨텍스트 창](/ko/prompt-engineering/context-windows-explained-why-ai-forgets)(현재 Claude와 GPT-6 모델은 약 100만 토큰)은 한 학급의 에세이를 담을 수 있습니다. 작게 나누면 확인하기 쉽습니다. 업로드 전에 이름을 지우고 학교가 승인한 도구만 사용하세요.',
          ],
          blockquote: '당신은 경험 많은 7학년 영어 교사입니다. 이 루브릭을 사용하여 이 학생의 논증 에세이를 분석하세요: 명확한 논제(4점), 증거가 있는 세 가지 지지 논거(12점), 반론 인정(4점), 형식적 전환(3점), 논제를 강화하는 결론(3점). 각 기준에 대해: 점수를 명시하고, 관련 문장을 인용하며, 하나의 구체적인 개선 제안을 작성하세요. 26점 만점 총점.',
          callouts: [
            { type: '⚠️', label: '경고', text: 'AI는 목소리, 독창성, 주관적인 작문 품질을 신뢰할 수 있게 평가할 수 없습니다 — AI 피드백은 항상 전체적인 루브릭 점수가 아닌 기계적인 요소와 구조에 사용하십시오. 최종 종합 점수는 인간이 내리도록 하십시오.' },
          ],
        },
        teacherPrompts: { id: 'ready-ai-prompts-for-teachers', title: '바로 복사해 쓰는 교사용 AI 프롬프트', content: ['**역할, 학급, 목표, 출력 형식을 알려 주고 후속 질문으로 다듬으세요. 학교가 승인하지 않은 도구에 식별 가능한 학생의 이름, 성적, 지원 기록을 붙여 넣지 마세요.**'], items: ['**단원 계획:** "[학년]용 [주제] 4차시 단원을 설계해 주세요. 차시마다 목표, 활동 1개, 이해 확인 1개, 준비물을 제시해 주세요."', '**퀴즈:** "[학년]용 [주제] 객관식 10문항(쉬움 4, 보통 4, 어려움 2)을 만들고 정답과 오답 해설을 달아 주세요."', '**읽기 수준:** "이 글을 [학년] 수준으로 다시 써 주세요. 사실과 핵심 용어는 유지해 주세요."', '**학부모 안내:** "[행사]에 대한 100단어 분량의 친절한 안내문을 작성해 주세요. 학생 이름은 쓰지 마세요."', '**후속 지시:** 큰 작업은 단계로 나누고 "더 짧게", "예시 추가", "확인해야 할 주장은?"이라고 물으세요.', '**맥락 저장:** 학년, 교육과정, 문체를 프로젝트나 지침에 저장하되 학생 개인정보는 넣지 마세요.'] },
        learningOutcomes: {
          id: 'does-ai-tutoring-improve-learning-outcomes',
          title: 'AI 튜터링이 학습 성과를 향상시키는가?',
          content: [
            '**21개 연구를 다룬 2025년 체계적 고찰은 AI 지원 학습에서 15~35%의 성취 향상을 보고합니다. 결과는 맥락, 운영 방식, 과목에 따라 다릅니다.**',
            '가장 강력한 증거는 하버드 대학교의 Gregory Kestin과 Kelly Miller가 이끈 2024년 무작위 대조 시험에서 나왔습니다. 194명의 학부 물리학 학생들을 대상으로 한 이 연구는 교차 설계를 사용하여 각 학생이 두 가지 주제에 걸쳐 AI 튜터링("PS2 Pal", GPT-4로 구동)과 전통적인 능동적 학습을 모두 경험했습니다. 주요 결과:',
          ],
          callouts: [
            { type: '🔍', label: '알고 계셨나요?', text: '하버드 시험에서 AI 튜터를 쓴 학생은 참여도와 동기가 더 높았다고 답했습니다. 한 대학의 한 과목이므로 모든 과목과 연령에 그대로 적용하지 마세요.' },
          ],
          items: [
            'AI 튜터를 받은 학생들은 사후 테스트에서 현저히 높은 점수를 기록했습니다 — 효과 크기 0.73에서 1.3 표준편차',
            '중앙값 학습 시간: **49분**(AI 그룹) 대 **60분**(교실 그룹)',
            '학생들은 AI 세션에서 더 높은 참여도와 동기 부여를 보고했습니다',
            '통계적 유의성: p < 10−8',
            'Kwak(2025)의 고찰은 적응형 플랫폼과 튜터링 시스템을 다룹니다. 별도의 스탠퍼드 주도 연구(2025)에서는 튜터링 도구 첫 몇 시간의 사용 기록이 사전 시험만큼 이후 성적을 예측했습니다.',
          ],
        },
        integrityProblem: {
          id: 'how-detectable-is-ai-cheating-in-schools',
          title: '학교에서 AI 부정행위는 얼마나 탐지 가능한가?',
          content: [
            '**AI 탐지 도구는 사람이 쓴 글을 AI 생성으로 표시할 수 있어 점수만으로는 부정행위의 증거가 되지 않습니다. 2023년 연구에서 탐지기 7종은 비영어권 작성자 에세이 91편 중 평균 61%를 잘못 표시했고, 미국 8학년 에세이에서는 거의 정확했습니다.**',
            '학업 윤리는 핵심 과제입니다. 사용은 매우 널리 퍼졌고(CDT 조사에서 2024–25학년도 학생의 86%), 허용 범위는 학교마다 다릅니다.',
            '탐지 문제에는 세 가지 중요한 층위가 있습니다:',
          ],
          items: [
            '**오탐** — 연구에서 비영어권 작성자는 훨씬 자주 잘못 표시되었습니다',
            '**혼합 글** — 학생이 많이 고친 AI 초안은 탐지하기 더 어렵습니다',
            '**정책 공백** — 일부 대학은 전면 금지에서 AI 도움을 밝히도록 하는 공개 규칙으로 옮겨가고 있습니다',
          ],
          callouts: [
            { type: '⚠️', label: '경고', text: '연구에서 비영어권 작성자는 훨씬 자주 표시되었습니다. 탐지 결과만으로 학생을 지목하지 말고 학생과 이야기하고 초안과 출처를 확인하세요.' },
          ],
        },
        integrityCloser: {
          content: [
            '탐지 결과는 최종 증거가 아닙니다. 많은 기관이 사람의 검토와 AI 사용 공개 규칙을 함께 씁니다.',
          ],
        },
        regulatoryContext: {
          id: 'how-does-the-eu-ai-act-affect-schools',
          title: 'EU AI Act가 학교에 미치는 영향',
          content: [
            '**EU AI법은 입학 결정, 학습 성과 평가, 교육 수준 배정, 시험 부정 감시에 쓰이는 AI를 "고위험"으로 분류합니다. 2026년 개정으로 이 의무는 2027년 12월 2일부터 적용됩니다.**',
            'AI법 부속서 III이 이러한 용도를 열거합니다. 이런 시스템을 운영하는 학교는 "배포자(deployer)"입니다. 2027년 12월 2일부터는 다음이 포함됩니다:',
          ],
          items: [
            '훈련받은 직원의 고위험 AI 인간 감독',
            '시스템 로그 보관(원칙적으로 6개월 이상)',
            '고위험 시스템이 학생에 대한 결정을 내리거나 돕는 경우 학생에게 알림',
            '당사자가 요청하면 AI 지원 결정에 대한 설명',
          ],
          callouts: [
            { type: '📌', label: '핵심 포인트', text: '2025년 2월 2일부터 AI를 사용하는 학교는 교직원의 AI 리터러시를 지원하는 조치를 해야 합니다(제4조, 2026년 개정; 특정 수준을 보장하지는 않음). 제99조에는 제4조만의 과태료가 없지만, 다른 배포자 의무 위반은 최대 1,500만 유로 또는 매출의 3%에 이를 수 있습니다. 법률 자문이 아닙니다.' },
          ],
        },
        regulatoryRegionalContext: {
          title: '글로벌 교육 AI 규정',
          content: [
            'EU AI법은 의료·안전 목적을 제외하고 교육 현장과 직장에서의 감정 인식을 금지합니다. 중국은 2025년 9월 1일부터 AI 생성 콘텐츠 표시를 의무화했습니다. 일본 문부과학성은 2024년 12월 학교용 생성형 AI 지침을 개정했습니다. 사용을 일괄 금지하거나 의무화하지 않고 안전, 정보 보호, 저작권을 강조합니다.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes-when-using-ai-in-education',
          title: '교육에서 AI 사용 시 흔한 실수',
          content: [
            '**다음 여섯 가지 함정은 시간을 낭비하고 법적·윤리적 문제를 만들 수 있으며, 명확한 절차로 피할 수 있습니다.**',
          ],
          items: [
            '**AI를 피드백 도구가 아닌 채점 대체물로 사용:** AI는 그럴듯한 루브릭 점수를 생성하지만 장문 작문에서 독창성, 목소리, 논증 품질을 신뢰할 수 있게 평가할 수 없습니다. 저위험 작업에 대한 형성 피드백에 AI를 사용하고; 종합적 판단은 인간이 내리도록 하십시오.',
            '**구조 없는 수업 설계 프롬프트:** "광합성 수업을 만들어 줘"는 일반적인 초안을 만들어 많이 고쳐야 합니다. 학년, 사전 지식, 시간, 출력 형식을 항상 지정하세요.',
            '**AI 탐지기에 과도하게 의존:** 사람 글, 특히 비영어권 작성자의 글을 잘못 표시할 수 있습니다. 점수는 대화의 계기이지 증거가 아닙니다.',
            '**EU 학교의 AI법 의무 무시:** 교직원 AI 리터러시(제4조)는 이미 적용 중이고, 평가·입학 결정 AI의 고위험 의무는 2027년 12월 2일부터입니다.',
            '**사실 콘텐츠에 높은 무작위성:** 도구나 API에서 temperature를 설정할 수 있다면 사실과 채점 기준에는 낮은 값을 쓰세요. 변동은 줄지만 오류가 없어지지는 않으니 확인하세요.',
            '**학생들에게 AI 프롬프트 방법을 가르치지 않음:** "광합성에 관한 에세이를 써줘"라고 입력하는 학생은 아무것도 배우지 못합니다. "광합성을 8학년 수준으로 설명한 다음, 3가지 핵심 개념에 대해 나를 테스트해줘"라고 입력하는 학생은 능동적으로 학습합니다. 학생들이 모든 AI 상호 작용에 사용해야 하는 교실 프롬프트 템플릿을 만드십시오. 학습 목표, 이미 알고 있는 것, 원하는 답변 형식을 명시하도록 요구하십시오. 이렇게 하면 AI가 지름길이 아닌 학습 도구로 변모합니다.',
          ],
          callouts: [
            { type: '🛠️', label: '모범 사례', text: '어떤 도구를 어떤 작업에 어떤 설정으로 썼는지 기록하세요. 프롬프트 개선에 도움이 되고 AI법의 기록 의무에도 보탬이 됩니다.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 자료',
          items: [
            '[프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 효과적인 AI 지침 뒤에 있는 기본 원칙',
            '[AI로 더 나은 코드 작성하기](/ko/prompt-engineering/write-better-code-with-ai) — 구조화된 프롬프트가 신뢰할 수 있는 AI 결과물을 생성하는 방법, 수업 계획 및 평가 생성에 적용 가능',
            '[AI 한계 — LLM이 할 수 없는 것](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — AI 환각이 교육 도구에 영향을 미치는 이유와 이를 극복하는 방법',
            '[AI 기반 연구](/ko/prompt-engineering/ai-powered-research) — 학생 및 교사 연구 과제에 적용 가능한 AI 생성 콘텐츠 검증 워크플로우',
            '[페르소나 프롬프팅](/ko/prompt-engineering/persona-prompting) — "경험 많은 5학년 교사"와 같은 역할 정의가 AI 결과물 품질과 일관성을 변화시키는 방법',
            '[사고 연쇄 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting) — Khanmigo와 같은 소크라테스식 AI 튜터의 기반이 되는 추론 기술',
            '[제약 프롬프팅](/ko/prompt-engineering/constrained-prompting) — 교육 자료에서 AI 출력 형식 제어에 필수적',
            '[추출 및 요약](/ko/prompt-engineering/extract-and-summarise) — 교실에서 AI 지원 읽기 이해 및 문서 분석 기술',
            '[모든 프롬프트에 필요한 5가지 구성 요소](/ko/prompt-engineering/5-building-blocks-every-prompt-needs) — 교사 프롬프트 프레임워크가 기반하는 보편적인 프롬프트 구조',
          ],
        },
        howToStart: {
          id: 'step-by-step-integrating-ai-into-your-teaching',
          title: '단계별: AI를 교육에 통합하기',
          content: [
            '**다음 다섯 단계는 학습과 학업 윤리에 대한 위험을 줄이며 AI를 도입하는 데 도움이 됩니다.**',
          ],
          numberedItems: [
            'AI를 도입하기 전에 학습 목표와 평가를 정의하십시오.',
            '채점 판단이 아닌 개인화된 연습과 즉각적인 피드백에 AI를 사용하십시오.',
            '학생들에게 AI 결과물을 검증하고 환각을 탐지하는 방법을 가르치십시오.',
            '학생들이 모든 AI 상호 작용에 사용하는 구조화된 프롬프트 템플릿을 만드십시오.',
            '특정 과제에 대한 AI 사용에 관한 명확한 정책을 설정하십시오.',
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          items: [],
          faqs: [
            {
              q: 'AI 튜터가 실제로 학습 성과를 향상시키는가?',
              a: '지금까지의 연구로는 그렇습니다. 다만 한계가 있습니다. 물리학 수강생 194명의 하버드대 무작위 시험에서 AI 튜터의 학습 향상 중앙값은 능동 학습 수업의 두 배가 넘었고, 시간 중앙값은 49분(수업 60분)이었습니다. 21개 연구의 2025년 고찰은 15~35% 향상을 보고합니다.',
            },
            {
              q: '2026년 교사를 위한 최고의 AI 도구는 무엇인가?',
              a: '작업에 따라 다릅니다. Khanmigo는 소크라테스식 튜터링용이며 교사는 무료입니다. MagicSchool은 수업안, 개별화 계획 초안, 학부모 안내를 다룹니다. ChatGPT와 Claude는 초안 작성에 유연하고, Gemini Notebook은 업로드한 자료를 바탕으로 답합니다.',
            },
            {
              q: 'AI는 교사의 주당 얼마나 많은 시간을 절약할 수 있는가?',
              a: 'Gallup–Walton 조사에서 AI를 매주 이상 쓰는 교사는 주당 5.9시간 절약을 추정했습니다. 자기 보고 수치입니다. 같은 조사에서 AI 사용 교사의 64%가 수정한 자료가 더 좋아졌다고 답했습니다.',
            },
            {
              q: 'EU 규정에 따라 교육에서 AI 사용은 합법인가?',
              a: '조건부로 가능합니다. 학습 성과 평가, 입학 결정, 시험 감시 AI는 부속서 III 고위험이며 의무는 2027년 12월 2일부터 적용됩니다. AI 리터러시 조치(제4조)는 2025년 2월부터 적용되고, 학교 내 감정 인식은 의료·안전 목적 외에는 금지입니다. 학생 데이터에는 GDPR이 적용됩니다.',
            },
            {
              q: 'AI 탐지 소프트웨어가 학업 부정행위를 신뢰할 수 있게 탐지하는가?',
              a: '단독으로 판단할 만큼 정확하지 않습니다. 2023년 연구에서 탐지기 7종은 비영어권 작성자 에세이의 평균 61%를 잘못 표시했습니다. 초안, 출처, 대화와 함께 하나의 신호로만 보세요.',
            },
            {
              q: '수업 계획을 위한 AI temperature 설정은 어떻게 해야 하는가?',
              a: '도구나 API가 지원하면 채점 기준이나 교육과정 같은 사실 콘텐츠에는 낮게, 아이디어 발상에는 높게 설정하세요. 많은 채팅 앱과 일부 최신 모델은 설정할 수 없습니다. 낮은 값은 변동을 줄이지만 사실을 보장하지 않습니다.',
            },
            {
              q: 'AI 도구가 차별화 교수법에 도움이 될 수 있는가?',
              a: '됩니다. AI는 같은 내용을 몇 초 만에 여러 읽기 수준으로 다시 쓸 수 있습니다. 프롬프트: "이 글을 [N]학년 수준으로 다시 써 주세요. 사실은 모두 유지하고 어려운 단어는 쉬운 말로 바꾸며 문단 구조는 유지해 주세요." 빠진 내용이 없는지 확인하세요.',
            },
            {
              q: 'EU AI Act에 따라 학교는 직원 AI 리터러시를 어떻게 처리해야 하는가?',
              a: 'AI법 제4조는 학교를 포함한 배포자에게 AI를 다루는 직원의 지식과 상황에 맞춰 AI 리터러시를 지원하는 조치를 요구합니다. 주제 예: 도구가 틀리는 방식, 사람이 결정해야 할 때, AI 지원 결정의 기록. 연수 기록을 남기세요.',
            },
            {
              q: 'Khanmigo란 무엇이며 학생들을 위한 ChatGPT와 어떻게 다른가?',
              a: 'Khanmigo는 Khan Academy의 AI 튜터이자 도우미로, 답을 주지 않고 질문으로 이끕니다. ChatGPT는 기본적으로 바로 답해 빠르지만 학습을 돕는 노력이 줄 수 있습니다. 교사의 자료 초안에는 범용 도우미가 더 유연합니다.',
            },
            {
              q: '학교의 AI 사용 정책을 어떻게 만드는가?',
              a: '네 가지를 정하세요: (1) AI를 허용하는 작업(브레인스토밍, 연습 문제, 초안 피드백), (2) 공개가 필요한 작업, (3) 금지 사항(시험 답안, 표절), (4) AI 생성물 표기 방법. 학생 데이터 규칙을 추가하고 6개월마다 검토하며 EU에서는 제4조와 부속서 III도 다루세요.',
            },
            { q: '학생 데이터를 AI 도구에 입력해도 되나요?', a: '학교가 데이터 보호 규정에 따라 승인한 도구에만 가능합니다. EU에서는 보통 제공업체와의 데이터 처리 계약(GDPR 제28조)이 필요합니다. 이름, 성적, 특수교육 기록은 빼고 가명을 사용하세요.' },
            { q: '교사가 무료로 쓸 수 있는 AI 도구는?', a: 'Khanmigo는 교사에게 무료입니다(가정은 월 4달러 또는 연 44달러). MagicSchool은 무료 요금제가 있고 Plus는 연간 결제 시 월 8.33달러입니다. OpenAI는 인증된 미국 K–12 교사에게 2028년 6월까지 ChatGPT for Teachers를 무료 제공합니다.' },
            { q: 'IT 인력이 적은 작은 학교도 AI를 쓸 수 있나요?', a: '쓸 수 있습니다. 브라우저 도구는 자체 서버가 필요 없습니다. 한 가지 작업부터 시작하고, 연수를 하고, 규칙을 문서화하며, 업체의 데이터 보호 조건을 확인하고 학생 이름은 입력하지 마세요. 로컬 모델은 프롬프트를 학교 컴퓨터에 두지만 어느 정도의 IT 지식이 필요합니다.' },
          ],
        },
        sources: {
          id: 'sources-further-reading',
          title: '출처 및 추가 자료',
          content: [
            '**이 글의 수치는 아래의 연구, 조사, 공식 문서, 요금 페이지에서 가져왔습니다.**',
          ],
          items: [
            '[Kestin & Miller, 2024. "AI tutoring outperforms in-class active learning: an RCT"](https://www.nature.com/articles/s41598-025-97652-6) — 194명 학생을 대상으로 한 무작위 대조 시험; 효과 크기 0.73–1.3 SD',
            '[Kwak, 2025. "The Effectiveness of AI-Driven Tools in Improving Student Learning Outcomes"](https://iacis.org/iis/2025/4_iis_2025_233-247.pdf) — 21개 연구의 체계적 검토; 15–35% 성과 향상',
            '[EU AI Act, 2024. Annex III — High-Risk AI Systems in Education](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) — 교육 평가 AI를 의무적인 감독 요구 사항이 있는 고위험으로 분류',
            '[Center for Democracy & Technology, 2025. "Hand in Hand"](https://cdt.org/insights/cdt-survey-research-finds-use-of-ai-in-k-12-schools-connected-to-negative-effects-on-students-including-their-real-life-relationships/) — 2024–25학년도 미국 교사·학생의 AI 사용',
            '[Gallup–Walton Family Foundation, 2025](https://nextgeninsights.waltonfamilyfoundation.org/resources/how-ai-gives-teachers-time-back/) — 매주 사용하는 교사의 자기 보고 절약 시간',
            '[Liang et al., 2023. "GPT detectors are biased against non-native English writers"](https://arxiv.org/abs/2304.02819) — 탐지기 7종의 오탐',
            '[EU AI Act, Article 4](https://artificialintelligenceact.eu/article/4/) — 개정된 AI 리터러시 의무',
            '[EU AI Act, Article 113](https://artificialintelligenceact.eu/article/113/) — 적용일(부속서 III는 2027년 12월 2일)',
            '[Khanmigo](https://www.khanmigo.ai/pricing), [MagicSchool](https://www.magicschool.ai/pricing), [ChatGPT for Teachers](https://openai.com/index/chatgpt-for-teachers/) — 요금제와 가격',
          ],
        },
      },
    },
  };
