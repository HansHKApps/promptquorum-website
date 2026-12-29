// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: craft-framework
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      last_full_refresh: '2026-12-13',
      next_refresh_due: '2027-06-13',
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'The CRAFT Framework is a prompt template with five fields: Context, Role, Audience, Format, and Tone. It suits marketing and communication writing where the reader and the voice matter.',
      title: 'The CRAFT Framework',
      intro: 'The CRAFT Framework is a prompt structure designed to produce targeted, audience-aware content by focusing on Context, Role, Audience, Format, and Tone in a single, well-formed instruction. PromptQuorum has a built-in CRAFT option, but its five fields are Context, Role, Action, Format, Target, which differs from the version on this page.',
      publishDate: '2026-03-24',
      readTime: '9 min read',
      educationalLevel: 'Intermediate',
      seoTitle: 'The CRAFT Framework: Context, Role, Audience 2026',
      metaDescription: 'CRAFT framework (Context, Role, Audience, Format, Tone): write on-brand AI copy with 5 structured fields. Templates, examples, and vs CO-STAR.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'The CRAFT Framework',
        description: 'How the CRAFT Framework for Context, Role, Audience, Format, and Tone works, when to use it, and how PromptQuorum offers CRAFT as a built-in option.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        'url': 'https://www.promptquorum.com/prompt-engineering/craft-framework',
        keywords: ['CRAFT Framework', 'prompt frameworks', 'prompt engineering', 'creative prompts', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Prompt Frameworks' },
          { '@type': 'Thing', name: 'Large Language Models' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra', url: 'https://openai.com' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5', url: 'https://www.anthropic.com' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon', url: 'https://deepmind.google' },
        ],
      },
      sections: {
        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            '**CRAFT means Context, Role, Audience, Format, Tone** on this page: one line per field is enough to start.',
            '**Use it for audience-facing writing** such as emails, social posts, and landing pages. For strict output formats, look at [SPECS](/prompt-engineering/specs-framework).',
            '**The letters vary between sources:** some guides use the A for Action instead of Audience, so name both the task and the reader.',
            '**Check the result field by field** on a few examples before you reuse the prompt.',
          ],
        },
        whatIsCRAFT: {
          title: 'What the CRAFT Framework Is',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT is a prompt template for creative and marketing work that forces you to state who the model is writing as, who it is writing for, and what the finished output should look like.' },
            { type: 'in-plain-terms', text: 'It is the difference between telling a copywriter "write something about our product" and giving them a real brief. Name the voice, name the reader, name the format — and you get copy you can reuse instead of something you rewrite from scratch.' },
          ],
          content: [
            '**The CRAFT Framework is a prompt template for creative and marketing tasks that makes large language models specify who they are writing as, who they are writing for, and how the output should look.** Instead of sending a vague request like "write a post about our product," you define each CRAFT element so models such as GPT-6.3 Astra, Claude Opus 5.5, and Gemini 4 Argon can produce consistent, reusable copy. If you\'re new to structured prompting, see [What is Prompt Engineering](/prompt-engineering/what-is-prompt-engineering) for foundational concepts.',
            'The acronym typically expands as:',
          ],
          items: [
            'Context: Background information about the product, situation, or campaign.',
            'Role: The voice or professional perspective the model should adopt.',
            'Audience: The target reader and their needs or pain points.',
            'Format: The concrete output structure, such as "LinkedIn post" or "landing page hero section."',
            'Tone: The style of writing, from formal to conversational, plus any style constraints.',
          ],
        },
        whyCRAFTWorks: {
          title: 'Why the CRAFT Framework Works for Creative Tasks',
          content: [
            '**The CRAFT Framework works well for creative and marketing prompts because it encodes the same fields that human copywriters use in real briefs.** When models see explicit context, audience, and tone, they spend less effort guessing and more effort tailoring language to your goals.',
            'This structure is especially helpful when you:',
          ],
          items: [
            'Need to maintain a consistent brand voice across many pieces of content.',
            'Want to compare how different models handle the same creative brief.',
            'Work in a team where prompts must be understandable and editable by non-technical colleagues.',
          ],
        },
        fiveComponents: {
          title: 'The Five CRAFT Components in Detail',
          content: [
            '**A strong CRAFT prompt includes clear instructions for each of the five components so that nothing important is left implicit.** You can phrase them as labeled lines or as a compact paragraph; the key is that each part is present.',
            'Typical component descriptions:',
          ],
          items: [
            'Context: What is being promoted, what it does, and any key facts the model must respect.',
            'Role: For example "You are a B2B SaaS copywriter" or "You are a senior growth marketer."',
            'Audience: Who will read this, such as "technical founders at seed-stage startups" or "HR managers in large enterprises."',
            'Format: The final artifact, like "Twitter thread with 5 tweets," "email follow-up," or "product announcement blog intro."',
            'Tone: Style constraints, such as "professional but approachable," "no hype words," or "plain language with short sentences."',
          ],
        },
        badVsGoodExample: {
          title: 'Example: Bad vs Good CRAFT Prompt',
          content: [
            '**The difference between an unstructured creative prompt and a CRAFT-based prompt is easiest to see on the same task.** Below is a simple example for a LinkedIn post about a new feature.',
            '**[Bad Prompt]**',
            '"Write a LinkedIn post about our new AI feature."',
            '**[Good Prompt]**',
            '"Context: We are launching a new AI feature that automatically summarizes weekly customer support tickets into a one-page report for managers. It integrates with existing helpdesk tools and reduces manual reporting time. Role: You are a B2B SaaS copywriter. Audience: Busy customer support leaders in mid-size companies who struggle to keep an overview of recurring issues. Format: LinkedIn post with 3 short paragraphs and 3 bullet points. Maximum 180 words. Tone: Professional but conversational. Avoid hype words like \'revolutionary\' or \'game-changing\'. End with a clear call to action to book a demo."',
            'The CRAFT version behaves like a mini creative brief: any model receiving it can produce on-brand copy with less trial and error.',
          ],
        },
        whenToUse: {
          title: 'When to Use the CRAFT Framework',
          content: [
            '**You should use the CRAFT Framework whenever you are creating content where audience, format, and voice matter as much as the factual content.** This includes most marketing, sales, and communication workflows.',
            'Typical use cases:',
          ],
          items: [
            'Social media posts for platforms like LinkedIn, X, or company blogs.',
            'Email campaigns, onboarding sequences, and product announcements.',
            'Landing page copy, feature descriptions, and app store listings.',
            'Video scripts or webinar invitations where tone and pacing are important.',
          ],
        },
        howPQImplements: {
          title: 'How PromptQuorum Implements the CRAFT Framework',
          content: [
            '**PromptQuorum is a multi-model AI dispatch tool that includes the CRAFT Framework as one of its built-in prompt structures so users can generate creative content consistently across many models.** When you choose the CRAFT option in PromptQuorum, the app exposes dedicated fields for its version of the framework and assembles them into a single, well-formed prompt.',
            'Within PromptQuorum, the CRAFT Framework lets you:',
          ],
          items: [
            'Fill in the app\'s own five fields, Context, Role, Action, Format, Target, through structured inputs. To follow this page, put the reader and the tone into those fields yourself.',
            'Apply the same CRAFT-based prompt to multiple models in parallel, comparing how GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, and local models respond to the same creative brief.',
            'Save and reuse CRAFT templates for recurring workflows such as "feature launch LinkedIn post," "customer success case study," or "sales outreach email." (For simpler, single-step prompts, consider the [Single Step Framework](/prompt-engineering/the-single-step-prompt-method) instead.)',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'Using CRAFT Alongside Other Frameworks',
          content: [
            '**You should combine the CRAFT Framework with other frameworks in your toolkit by aligning each one with the type of task it serves best.** CRAFT is not a universal solution; it is optimized for content where audience and tone are central.',
            'A practical pattern is:',
          ],
          items: [
            'Use CRAFT for creative outputs: posts, emails, scripts, landing pages.',
            'Use the [APE Framework](/prompt-engineering/ape-framework) or [SPECS Framework](/prompt-engineering/specs-framework) for structured outputs, checklists, or JSON specifications.',
            'Use the [CO-STAR Framework](/prompt-engineering/co-star-framework) or reasoning-oriented structures like Chain-of-Thought for complex analysis, planning, and multi-constraint communication tasks.',
          ],
        },

        craftTemplate: {
          title: 'CRAFT Prompt Template to Copy',
          content: [
            '**Copy the five lines below, replace the text in square brackets, and send them as one prompt.**',
          ],
          items: [
            'Context: We are [what you offer or what happened]. The key facts are [facts the model must not change].',
            'Role: You are [profession or voice].',
            'Audience: The readers are [who they are] and they care about [need or problem].',
            'Format: Deliver [output type] with [structure and length limit].',
            'Tone: Write [style]. Avoid [words or habits you do not want].',
          ],
        },
        craftVariants: {
          title: 'Other Versions of the CRAFT Acronym',
          content: [
            '**CRAFT has no single official definition, so check which version a guide means.** This page uses Context, Role, Audience, Format, and Tone, the same five fields as the [SCAIHub teaching page](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model).',
            'Other guides, for example a [University of Maryland handout](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf), use the A for Action: the task the model should carry out. If you follow this page, state the task inside Context or Format so it is not missing.',
          ],
        },
        howToStart: {
          title: 'How to Use the CRAFT Framework',
          numberedItems: [
            '**C—Context: state the goal and the background in one or two sentences.** Example: \'Write a reply to a customer whose delivery is late.\' Not: \'Help with an email.\'',
            '**R—Role: name the voice the model writes in.** Example: \'You are a customer support lead who writes plainly.\'',
            '**A—Audience: describe the reader and what they need.** Example: \'A first-time buyer who is annoyed and wants a new delivery date.\'',
            '**F—Format: fix the shape and length of the output.** Example: \'An email with a subject line and at most 100 words.\' Add one good example if the shape is unusual.',
            '**T—Tone: set the style and what to avoid.** Example: \'Calm and concrete, no exclamation marks, no sales language.\'',
            '**Test the prompt on a few representative cases before you rely on it.** If a result misses, change the CRAFT field that caused it and run the cases again.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What does CRAFT stand for?', a: 'CRAFT stands for Context, Role, Audience, Format, and Tone. It\'s a prompt framework that structures creative tasks by explicitly defining who is writing, who they\'re writing for, and what the output should look like.' },
            { q: 'When should I use CRAFT instead of other frameworks?', a: 'Use CRAFT for creative, marketing, and audience-aware writing tasks: emails, social media posts, landing pages, scripts, and sales copy. For structured data extraction or logical reasoning, use APE or SPECS instead.' },
            { q: 'Can I use CRAFT with any language model?', a: 'Yes. CRAFT works with GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral, and any other model. The framework is model-agnostic; it structures your prompt clearly for any LLM.' },
            { q: 'Do I have to fill in all five CRAFT elements?', a: 'For best results, yes—provide explicit guidance on Context, Role, Audience, Format, and Tone. Omitting any element leaves room for the model to guess and produce inconsistent outputs. Even a one-sentence description of each element is sufficient.' },
            { q: 'How long should my CRAFT prompt be?', a: 'CRAFT prompts can be concise or detailed. A compact version might be 2–3 sentences (one per element), while a robust one might span a paragraph. Length isn\'t the goal—clarity and explicitness are.' },
            { q: 'Can I combine CRAFT with other frameworks?', a: 'Yes. You can nest CRAFT prompts inside Chain-of-Thought for longer outputs, or combine CRAFT with APE if you need both creative content and structured reasoning.' },
            { q: 'What if my task doesn\'t fit the CRAFT structure?', a: 'If your task doesn\'t involve audience, tone, or format decisions, CRAFT probably isn\'t the best fit. Use Chain-of-Thought for reasoning, APE for structured analysis, or SPECS for precise requirements instead.' },
            { q: 'How do I test if my CRAFT prompt is working?', a: 'Run your CRAFT prompt on 3–5 representative examples and compare outputs across runs. Check: (1) Does the tone match what you specified? (2) Is the format consistent? (3) Does the content address the right audience? If any fail, refine the corresponding CRAFT element.' },
            { q: 'What does CRAFT stand for in prompt engineering?', a: 'CRAFT stands for Context, Role, Audience, Format, and Tone. These five components work together to structure creative writing tasks. Context provides background, Role defines the writer\'s perspective, Audience identifies who reads it, Format specifies the output structure, and Tone sets the writing style.' },
            { q: 'How does the CRAFT framework improve prompt quality?', a: 'CRAFT improves quality by eliminating vagueness. Instead of saying \"write copy,\" you specify exactly who\'s writing, for whom, in what style, in what format. This explicitness reduces model ambiguity and produces more consistent, brand-aligned outputs across multiple runs.' },
            { q: 'What is the difference between CRAFT and CO-STAR frameworks?', a: 'CRAFT has five fields (Context, Role, Audience, Format, Tone); CO-STAR has six (Context, Objective, Style, Tone, Audience, Response). CO-STAR states the objective and separates style from tone. CRAFT instead asks for a role for the model.' },
            { q: 'What is the CRAFT model or CRAFT method?', a: 'CRAFT model and CRAFT method are other names for the CRAFT Framework: a prompt template whose letters stand, on this page, for Context, Role, Audience, Format, and Tone. You fill in each field before sending the request.' },
            { q: 'Does the A in CRAFT always mean Audience?', a: 'No. Some guides use it for Action, the task the model should perform. This page uses Audience. If you work with an Action version, name the reader in the context line.' },
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[Which Prompt Framework Should You Use?](/prompt-engineering/which-prompt-framework-should-you-use): CRAFT next to the other frameworks',
            '[CO-STAR Framework](/prompt-engineering/co-star-framework): six fields with a separate objective',
            '[APE Framework](/prompt-engineering/ape-framework): Analyze, Plan, Execute',
            '[SPECS Framework](/prompt-engineering/specs-framework): for strict output formats',
            '[5 Building Blocks Every Prompt Needs](/prompt-engineering/5-building-blocks-every-prompt-needs): the basics behind every template',
          ],
        },
        sources: {
          title: 'Sources',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): Context, Role, Audience, Format, Tone with a classroom example',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): version with Action as the A',
          ],
        },
      },
    },
    de: {
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'Das CRAFT-Framework ist eine Prompt-Vorlage mit fünf Feldern: Kontext, Rolle, Zielgruppe, Format und Ton. Es passt zu Marketing- und Kommunikationstexten, bei denen Leser und Stimme zählen.',
      title: 'Das CRAFT-Framework',
      intro: 'Das CRAFT-Framework ist eine Prompt-Struktur, die zielgerichtete, zielgruppengerechte Inhalte erzeugt, indem Kontext, Rolle, Zielgruppe, Format und Ton in einer einzigen, wohlgeformten Anweisung kombiniert werden. PromptQuorum hat eine integrierte CRAFT-Option, ihre fünf Felder sind jedoch Context, Role, Action, Format, Target und weichen damit von der Variante auf dieser Seite ab.',
      publishDate: '2026-03-24',
      readTime: '10 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      seoTitle: 'CRAFT-Framework: Kontext, Rolle, Audience 2026',
      metaDescription: 'Das CRAFT-Framework zerlegt kreative Aufgaben in Kontext, Rolle, Zielgruppe, Format, Ton für konsistente, markengerechte Ausgaben. Mit GPT-6.3, Claude, Gemini.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/de/prompt-engineering/craft-framework',
        inLanguage: 'de',
        headline: 'Das CRAFT-Framework',
        description: 'Das CRAFT-Framework zerlegt kreative Aufgaben in Kontext, Rolle, Zielgruppe, Format, Ton für konsistente, markengerechte Ausgaben.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CRAFT-Framework', 'Prompt-Frameworks', 'Prompt-Engineering', 'kreative Prompts', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
      },
      sections: {
        tldr: {
          title: 'Wichtigste Erkenntnisse',
          isTldr: true,
          items: [
            '**CRAFT steht auf dieser Seite für Context, Role, Audience, Format, Tone**, also Kontext, Rolle, Zielgruppe, Format und Ton.',
            '**Geeignet für Texte an ein Publikum** wie E-Mails, Social-Media-Beiträge und Landingpages. Für strenge Ausgabeformate siehe [SPECS](/de/prompt-engineering/specs-framework).',
            '**Die Buchstaben variieren je nach Quelle:** Manche Anleitungen lesen das A als Action (Aufgabe) statt Zielgruppe.',
            '**Prüfen Sie das Ergebnis Feld für Feld** an einigen Beispielen, bevor Sie den Prompt wiederverwenden.',
          ],
        },
        whatIsCRAFT: {
          title: 'Was das CRAFT-Framework ist',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT ist eine Prompt-Vorlage für kreative und Marketing-Aufgaben, die Sie zwingt festzulegen, in wessen Stimme das Modell schreibt, für wen es schreibt und wie das fertige Ergebnis aussehen soll.' },
            { type: 'in-plain-terms', text: 'Es ist der Unterschied zwischen „schreib mal was über unser Produkt" und einem echten Briefing an eine Texterin. Benennen Sie Stimme, Zielgruppe und Format — dann erhalten Sie Text, den Sie wiederverwenden können, statt einen, den Sie komplett neu schreiben.' },
          ],
          content: [
            '**Das CRAFT-Framework ist eine Prompt-Vorlage für kreative und Marketing-Aufgaben, die große Sprachmodelle dazu bringt, festzulegen, aus welcher Perspektive sie schreiben, für wen sie schreiben und wie die Ausgabe aussehen soll.** Anstatt eine vage Anfrage wie \"Schreibe einen Beitrag über unser Produkt\" zu stellen, definieren Sie jedes CRAFT-Element, damit Modelle wie GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Argon konsistente, wiederverwendbare Texte erzeugen können. Wenn Sie neu in strukturiertem Prompting sind, lesen Sie [Was ist Prompt Engineering](/de/prompt-engineering/what-is-prompt-engineering), um Grundkonzepte zu verstehen.',
            'Das Akronym wird typischerweise wie folgt ausgedehnt:',
          ],
          items: [
            'Kontext: Hintergrundinformationen über das Produkt, die Situation oder die Kampagne.',
            'Rolle: Die Stimme oder professionelle Perspektive, die das Modell annehmen sollte.',
            'Zielgruppe: Der Zielleser und deren Bedürfnisse oder Schmerzpunkte.',
            'Format: Die konkrete Output-Struktur, z. B. \"LinkedIn-Beitrag\" oder \"Landingpage-Hero-Sektion\".',
            'Ton: Der Schreibstil, von formell bis umgangssprachlich, plus alle Stilbeschränkungen.',
          ],
        },
        whyCRAFTWorks: {
          title: 'Warum das CRAFT-Framework für kreative Aufgaben funktioniert',
          content: [
            '**Das CRAFT-Framework funktioniert gut für kreative und Marketing-Prompts, weil es die gleichen Felder codiert, die menschliche Texter in echten Briefings verwenden.** Wenn Modelle expliziten Kontext, Zielgruppe und Ton sehen, geben sie weniger Energie auf das Raten aus und mehr auf das Anpassen der Sprache an Ihre Ziele.',
            'Diese Struktur ist besonders hilfreich, wenn Sie:',
          ],
          items: [
            'Eine konsistente Markenstimme über viele Inhalte hinweg beibehalten müssen.',
            'Vergleichen möchten, wie verschiedene Modelle das gleiche kreative Briefing handhaben.',
            'In einem Team arbeiten, in dem Prompts verständlich und bearbeitbar durch nicht-technische Kollegen sein müssen.',
          ],
        },
        fiveComponents: {
          title: 'Die fünf CRAFT-Komponenten im Detail',
          content: [
            '**Ein starker CRAFT-Prompt enthält klare Anweisungen für jede der fünf Komponenten, sodass nichts Wichtiges implizit bleibt.** Sie können diese als beschriftete Zeilen oder als einen kompakten Absatz formulieren; das Wichtigste ist, dass jeder Teil vorhanden ist.',
            'Typische Komponentenbeschreibungen:',
          ],
          items: [
            'Kontext: Was wird beworben, was tut es, und welche Schlüsselfakten muss das Modell beachten?',
            'Rolle: Zum Beispiel \"Sie sind ein B2B-SaaS-Texter\" oder \"Sie sind ein leitender Growth-Marketing-Manager.\"',
            'Zielgruppe: Wer wird dies lesen, z. B. \"technische Gründer bei Seed-Stage-Startups\" oder \"HR-Manager in großen Unternehmen.\"',
            'Format: Das Endergebnis, z. B. \"Twitter-Thread mit 5 Tweets\", \"E-Mail-Nachverfolgung\" oder \"Produktankündigungs-Blog-Intro.\"',
            'Ton: Stilbeschränkungen, z. B. \"professionell aber zugänglich\", \"keine Hype-Wörter\" oder \"einfache Sprache mit kurzen Sätzen.\"',
          ],
        },
        badVsGoodExample: {
          title: 'Beispiel: Schlechter vs. guter CRAFT-Prompt',
          content: [
            '**Der Unterschied zwischen einem unstrukturierten kreativen Prompt und einem CRAFT-basierten Prompt wird am leichtesten bei derselben Aufgabe sichtbar.** Hier ist ein einfaches Beispiel für einen LinkedIn-Beitrag über eine neue Funktion.',
            '**[Schlechter Prompt]**',
            '\"Schreibe einen LinkedIn-Beitrag über unsere neue KI-Funktion.\"',
            '**[Guter Prompt]**',
            '\"Kontext: Wir starten eine neue KI-Funktion, die Kundensupport-Tickets der Woche automatisch in einen einseitigen Bericht für Manager zusammenfasst. Sie integriert sich mit bestehenden Helpdesk-Tools und spart manuelle Berichterstellung. Rolle: Sie sind ein B2B-SaaS-Texter. Zielgruppe: Beschäftigte Kundensupport-Leiter in mittelständischen Unternehmen, die Schwierigkeiten haben, den Überblick über wiederkehrende Probleme zu behalten. Format: LinkedIn-Post mit 3 kurzen Absätzen und 3 Bullet Points. Maximum 180 Wörter. Ton: Professionell aber umgangssprachlich. Vermeiden Sie Hype-Wörter wie \'revolutionär\' oder \'spielverändernd\'. Enden Sie mit einem klaren Call-to-Action zum Buchen einer Demo.\"',
            'Die CRAFT-Version funktioniert wie ein Mini-Kreativ-Briefing: Jedes Modell, das es erhält, kann markengerechten Text mit weniger Trial and Error erzeugen.',
          ],
        },
        whenToUse: {
          title: 'Wann das CRAFT-Framework anwenden',
          content: [
            '**Sie sollten das CRAFT-Framework anwenden, wenn Sie Inhalte erstellen, bei denen Zielgruppe, Format und Stimme genauso wichtig sind wie der sachliche Inhalt.** Dies umfasst die meisten Marketing-, Vertriebs- und Kommunikations-Arbeitsabläufe.',
            'Typische Anwendungsfälle:',
          ],
          items: [
            'Social-Media-Beiträge für Plattformen wie LinkedIn, X oder Unternehmensblogs.',
            'E-Mail-Kampagnen, Onboarding-Sequenzen und Produktankündigungen.',
            'Landingpage-Texte, Funktionsbeschreibungen und App-Store-Listen.',
            'Video-Skripte oder Webinar-Einladungen, bei denen Ton und Pacing wichtig sind.',
          ],
        },
        howPQImplements: {
          title: 'Wie PromptQuorum das CRAFT-Framework umsetzt',
          content: [
            '**PromptQuorum ist ein Multi-Model-KI-Dispatch-Tool, das das CRAFT-Framework als eine seiner integrierten Prompt-Strukturen bereitstellt, damit Benutzer konsistent kreative Inhalte über viele Modelle hinweg generieren können.** Wenn Sie in PromptQuorum die CRAFT-Option auswählen, zeigt die App dedizierte Felder für ihre Variante des Frameworks und setzt sie in einen einzelnen, wohlgeformten Prompt zusammen.',
            'Innerhalb von PromptQuorum ermöglicht Ihnen das CRAFT-Framework:',
          ],
          items: [
            'Die fünf eigenen Felder der App (Context, Role, Action, Format, Target) strukturiert ausfüllen. Für die Variante dieser Seite tragen Sie Leser und Ton selbst dort ein.',
            'Den gleichen CRAFT-basierten Prompt parallel auf mehrere Modelle anwenden und vergleichen, wie GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon und lokale Modelle auf das gleiche Kreativ-Briefing reagieren.',
            'CRAFT-Vorlagen für wiederkehrende Arbeitsabläufe speichern und wiederverwenden, z. B. \"Feature-Launch LinkedIn-Post\", \"Customer-Success-Fallstudie\" oder \"Sales-Outreach-Email\". (Für einfachere, einstufige Prompts, betrachten Sie das [Single-Step-Framework](/de/prompt-engineering/the-single-step-prompt-method).)',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'CRAFT zusammen mit anderen Frameworks anwenden',
          content: [
            '**Sie sollten das CRAFT-Framework mit anderen Frameworks in Ihrem Toolkit kombinieren, indem Sie jedes an die Art von Aufgabe ausrichten, für die es am besten geeignet ist.** CRAFT ist keine universelle Lösung; es ist optimiert für Inhalte, bei denen Zielgruppe und Ton zentral sind.',
            'Ein praktisches Muster ist:',
          ],
          items: [
            'Nutzen Sie CRAFT für kreative Ausgaben: Beiträge, E-Mails, Skripte, Landingpages.',
            'Nutzen Sie das [APE-Framework](/de/prompt-engineering/ape-framework) oder [SPECS-Framework](/de/prompt-engineering/specs-framework) für strukturierte Ausgaben, Checklisten oder JSON-Spezifikationen.',
            'Nutzen Sie das [CO-STAR-Framework](/de/prompt-engineering/co-star-framework) oder reasoning-orientierte Strukturen wie Chain-of-Thought für komplexe Analyse, Planung und Multi-Constraint-Kommunikationsaufgaben.',
          ],
        },
        craftTemplate: {
          title: 'CRAFT-Prompt-Vorlage zum Kopieren',
          content: [
            '**Kopieren Sie die fünf Zeilen, ersetzen Sie den Text in eckigen Klammern und senden Sie alles als einen Prompt.**',
          ],
          items: [
            'Kontext: Wir sind [Angebot oder Anlass]. Die wichtigsten Fakten sind [Fakten, die das Modell nicht ändern darf].',
            'Rolle: Du bist [Beruf oder Stimme].',
            'Zielgruppe: Die Leser sind [wer], ihnen geht es um [Bedürfnis oder Problem].',
            'Format: Liefere [Textart] mit [Aufbau und Längengrenze].',
            'Ton: Schreibe [Stil]. Vermeide [unerwünschte Wörter oder Gewohnheiten].',
          ],
        },
        craftVariants: {
          title: 'Andere Varianten des Akronyms CRAFT',
          content: [
            '**Für CRAFT gibt es keine einheitliche offizielle Definition, prüfen Sie also, welche Variante eine Anleitung meint.** Diese Seite nutzt Kontext, Rolle, Zielgruppe, Format und Ton, dieselben fünf Felder wie die [Lehrseite von SCAIHub](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) (englisch).',
            'Manche Anleitungen, etwa ein [Handout der University of Maryland](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) (englisch), lesen das A als Action: die Aufgabe, die das Modell ausführen soll. Nennen Sie bei unserer Variante die Aufgabe im Kontext oder beim Format.',
          ],
        },
        howToStart: {
          title: 'Wie Sie das CRAFT-Framework anwenden',
          numberedItems: [
            '**C—Context (Kontext): Nennen Sie Ziel und Hintergrund in ein bis zwei Sätzen.** Beispiel: „Antworte einem Kunden, dessen Lieferung verspätet ist." Nicht: „Hilf mit einer E-Mail."',
            '**R—Role (Rolle): Benennen Sie die Stimme, in der das Modell schreibt.** Beispiel: „Du leitest den Kundensupport und schreibst verständlich."',
            '**A—Audience (Zielgruppe): Beschreiben Sie den Leser und sein Anliegen.** Beispiel: „Ein verärgerter Erstkäufer, der einen neuen Liefertermin möchte."',
            '**F—Format: Legen Sie Form und Länge der Ausgabe fest.** Beispiel: „Eine E-Mail mit Betreffzeile und höchstens 100 Wörtern." Bei ungewöhnlicher Form hilft ein gutes Beispiel.',
            '**T—Tone (Ton): Bestimmen Sie Stil und Tabus.** Beispiel: „Ruhig und konkret, keine Ausrufezeichen, keine Werbesprache."',
            '**Testen Sie den Prompt an einigen typischen Fällen, bevor Sie sich darauf verlassen.** Passt ein Ergebnis nicht, ändern Sie das verantwortliche CRAFT-Feld und testen erneut.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Häufig Gestellte Fragen',
          faqs: [
            { q: 'Wofür steht CRAFT?', a: 'CRAFT steht für Kontext, Rolle, Zielgruppe, Format und Ton. Es ist ein Prompt-Framework, das kreative Aufgaben strukturiert, indem explizit festgelegt wird, wer schreibt, für wen sie schreiben und wie die Ausgabe aussehen soll.' },
            { q: 'Wann sollte ich CRAFT statt anderer Frameworks verwenden?', a: 'Verwenden Sie CRAFT für kreative, Marketing- und zielgruppengerichtete Schreibaufgaben: E-Mails, Social-Media-Posts, Landingpages, Skripte und Verkaufstexte. Für strukturierte Datenextraktion oder logisches Denken verwenden Sie stattdessen APE oder SPECS.' },
            { q: 'Kann ich CRAFT mit jedem Sprachmodell verwenden?', a: 'Ja. CRAFT funktioniert mit GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral und jedem anderen Modell. Das Framework ist modellunabhängig; es strukturiert Ihren Prompt klar für alle LLMs.' },
            { q: 'Muss ich alle fünf CRAFT-Elemente ausfüllen?', a: 'Für beste Ergebnisse ja — geben Sie explizite Anleitung zu Kontext, Rolle, Zielgruppe, Format und Ton. Das Weglassen eines Elements gibt dem Modell Raum zu raten und inkonsistente Ausgaben zu produzieren. Selbst eine einzige beschreibende Satz für jedes Element reicht aus.' },
            { q: 'Wie lang sollte mein CRAFT-Prompt sein?', a: 'CRAFT-Prompts können prägnant oder detailliert sein. Eine kompakte Version könnte 2–3 Sätze sein (einer pro Element), während eine robuste über einen Absatz spannen könnte. Länge ist nicht das Ziel – Klarheit und Explizitheit sind.' },
            { q: 'Kann ich CRAFT mit anderen Frameworks kombinieren?', a: 'Ja. Sie können CRAFT-Prompts in Chain-of-Thought verschachteln für längere Ausgaben oder CRAFT mit APE kombinieren, wenn Sie sowohl kreative Inhalte als auch strukturierte Logik benötigen.' },
            { q: 'Was tun, wenn meine Aufgabe nicht zur CRAFT-Struktur passt?', a: 'Wenn Ihre Aufgabe keine Publikums-, Ton- oder Formatentscheidungen beinhaltet, ist CRAFT wahrscheinlich nicht die beste Lösung. Verwenden Sie Chain-of-Thought für Logik, APE für strukturierte Analyse oder SPECS für präzise Anforderungen stattdessen.' },
            { q: 'Wie teste ich, ob mein CRAFT-Prompt funktioniert?', a: 'Führen Sie Ihren CRAFT-Prompt auf 3–5 repräsentativen Beispielen aus und vergleichen Sie Ausgaben über mehrere Läufe. Überprüfen Sie: (1) Entspricht der Ton dem Spezifizierten? (2) Ist das Format konsistent? (3) Spricht der Inhalt die richtige Zielgruppe an? Wenn etwas fehlschlägt, verfeinern Sie das entsprechende CRAFT-Element.' },
            { q: 'Wofür steht CRAFT im Prompt Engineering?', a: 'CRAFT steht für Kontext, Rolle, Zielgruppe, Format und Ton. Der Kontext liefert den Hintergrund, die Rolle die Perspektive, die Zielgruppe den Leser, das Format den Aufbau und der Ton den Stil.' },
            { q: 'Wie verbessert CRAFT die Qualität eines Prompts?', a: 'CRAFT verringert Unklarheit: Statt „schreib einen Text" legen Sie fest, wer für wen in welchem Stil und Format schreibt. Das Modell muss weniger raten, die Ergebnisse sollten sich leichter prüfen und angleichen lassen.' },
            { q: 'Was ist der Unterschied zwischen CRAFT und CO-STAR?', a: 'CRAFT hat fünf Felder (Kontext, Rolle, Zielgruppe, Format, Ton), CO-STAR sechs (Context, Objective, Style, Tone, Audience, Response). CO-STAR benennt das Ziel und trennt Stil vom Ton. CRAFT verlangt stattdessen eine Rolle für das Modell.' },
            { q: 'Was ist die CRAFT-Methode beim Prompting?', a: 'CRAFT-Methode oder CRAFT-Modell sind andere Namen für das CRAFT-Framework: eine Prompt-Vorlage, deren Buchstaben auf dieser Seite für Kontext, Rolle, Zielgruppe, Format und Ton stehen. Sie füllen jedes Feld aus, bevor Sie die Anfrage senden.' },
            { q: 'Steht das A in CRAFT immer für Audience?', a: 'Nein. Manche Anleitungen verwenden es für Action, also die Aufgabe des Modells. Diese Seite nutzt Audience (Zielgruppe). Wenn Sie mit einer Action-Variante arbeiten, nennen Sie die Leser im Kontext.' },
          ],
        },
        relatedReading: {
          title: 'Weiterführende Lektüre',
          items: [
            '[Welches Prompt-Framework passt?](/de/prompt-engineering/which-prompt-framework-should-you-use): CRAFT im Vergleich',
            '[CO-STAR-Framework](/de/prompt-engineering/co-star-framework): sechs Felder mit eigenem Ziel',
            '[APE-Framework](/de/prompt-engineering/ape-framework): Analyze, Plan, Execute',
            '[SPECS-Framework](/de/prompt-engineering/specs-framework): für strenge Ausgabeformate',
            '[5 Bausteine, die jeder Prompt braucht](/de/prompt-engineering/5-building-blocks-every-prompt-needs): die Grundlagen',
          ],
        },
        sources: {
          title: 'Quellen',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): Context, Role, Audience, Format, Tone mit Unterrichtsbeispiel (englisch)',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): Variante mit A für Action (englisch)',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'El modelo CRAFT (framework CRAFT) es una plantilla de prompt con cinco campos: Contexto, Rol, Audiencia, Formato y Tono. Sirve para textos de marketing y comunicación donde importan el lector y la voz.',
      title: 'El Framework CRAFT',
      intro: 'El Framework CRAFT es una estructura de prompt diseñada para producir contenido específico y consciente de la audiencia al centrarse en el Contexto, Rol, Audiencia, Formato y Tono en una única instrucción bien formada. PromptQuorum incluye una opción CRAFT, pero sus cinco campos son Context, Role, Action, Format, Target, distintos de la versión de esta página.',
      publishDate: '2026-03-24',
      readTime: '9 min de lectura',
      educationalLevel: 'Intermediate',
      seoTitle: 'El Framework CRAFT: Contexto, Rol, Audiencia 2026',
      metaDescription: 'Framework CRAFT (Contexto, Rol, Audiencia, Formato, Tono): escribe copy de IA con identidad de marca en 5 campos. Plantillas y comparación con CO-STAR.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'El Framework CRAFT',
        description: 'Cómo funciona el Framework CRAFT (Contexto, Rol, Audiencia, Formato y Tono), cuándo usarlo y cómo PromptQuorum ofrece CRAFT como opción integrada.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/es/prompt-engineering/craft-framework',
        inLanguage: 'es',
        keywords: ['Framework CRAFT', 'frameworks de prompt', 'prompt engineering', 'prompts creativos', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Frameworks de Prompt' },
          { '@type': 'Thing', name: 'Modelos de Lenguaje de Gran Escala' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra', url: 'https://openai.com' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5', url: 'https://www.anthropic.com' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon', url: 'https://deepmind.google' },
        ],
      },
      sections: {
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            '**CRAFT significa en esta página Context, Role, Audience, Format, Tone**: Contexto, Rol, Audiencia, Formato y Tono.',
            '**Úsalo para textos dirigidos a un público**, como correos, publicaciones y landing pages. Para formatos de salida estrictos, mira [SPECS](/es/prompt-engineering/specs-framework).',
            '**Las letras cambian según la fuente:** algunas guías usan la A para Action (tarea) en lugar de Audiencia.',
            '**Revisa el resultado campo por campo** con varios ejemplos antes de reutilizar el prompt.',
          ],
        },
        whatIsCRAFT: {
          title: 'Qué es el modelo CRAFT (framework CRAFT)',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT es una plantilla de prompt para trabajo creativo y de marketing que te obliga a indicar con qué voz escribe el modelo, para quién escribe y qué aspecto debe tener el resultado final.' },
            { type: 'in-plain-terms', text: 'Es la diferencia entre decirle a un redactor "escribe algo sobre nuestro producto" y darle un briefing de verdad. Define la voz, el lector y el formato, y obtendrás textos reutilizables en lugar de algo que tendrás que rehacer entero.' },
          ],
          content: [
            '**El Framework CRAFT es una plantilla de prompt para tareas creativas y de marketing que hace que los modelos de lenguaje especifiquen desde qué perspectiva escriben, para quién escriben y cómo debe verse el resultado.** En lugar de enviar una solicitud vaga como "escribe un post sobre nuestro producto", defines cada elemento CRAFT para que modelos como GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Argon puedan producir copy consistente y reutilizable. Si eres nuevo en el prompting estructurado, consulta [Qué es el Prompt Engineering](/prompt-engineering/what-is-prompt-engineering) para conceptos fundamentales.',
            'El acrónimo se expande típicamente como:',
          ],
          items: [
            'Contexto: Información de fondo sobre el producto, situación o campaña.',
            'Rol: La voz o perspectiva profesional que el modelo debe adoptar.',
            'Audiencia: El lector objetivo y sus necesidades o puntos de dolor.',
            'Formato: La estructura concreta del resultado, como "publicación de LinkedIn" o "sección hero de landing page".',
            'Tono: El estilo de escritura, de formal a conversacional, más restricciones de estilo.',
          ],
        },
        whyCRAFTWorks: {
          title: 'Por qué el Framework CRAFT funciona para tareas creativas',
          content: [
            '**El Framework CRAFT funciona bien para prompts creativos y de marketing porque codifica los mismos campos que los copywriters humanos usan en briefs reales.** Cuando los modelos ven contexto, audiencia y tono explícitos, gastan menos esfuerzo adivinando y más esfuerzo adaptando el lenguaje a tus objetivos.',
            'Esta estructura es especialmente útil cuando:',
          ],
          items: [
            'Necesitas mantener una voz de marca consistente en muchas piezas de contenido.',
            'Quieres comparar cómo diferentes modelos manejan el mismo brief creativo.',
            'Trabajas en un equipo donde los prompts deben ser comprensibles y editables por colegas no técnicos.',
          ],
        },
        fiveComponents: {
          title: 'Los cinco componentes CRAFT en detalle',
          content: [
            '**Un prompt CRAFT sólido incluye instrucciones claras para cada uno de los cinco componentes para que nada importante quede implícito.** Puedes escribirlos como líneas etiquetadas o como un párrafo compacto; lo importante es que cada parte esté presente.',
            'Descripciones típicas de los componentes:',
          ],
          items: [
            'Contexto: Qué se está promocionando, qué hace y cualquier hecho clave que el modelo deba respetar.',
            'Rol: Por ejemplo "Eres un copywriter B2B SaaS" o "Eres un growth marketer sénior".',
            'Audiencia: Quién leerá esto, como "fundadores técnicos en startups en etapa semilla" o "gerentes de RRHH en grandes empresas".',
            'Formato: El artefacto final, como "hilo de Twitter con 5 tweets", "email de seguimiento" o "intro de blog de anuncio de producto".',
            'Tono: Restricciones de estilo, como "profesional pero accesible", "sin palabras de hype" o "lenguaje simple con oraciones cortas".',
          ],
        },
        badVsGoodExample: {
          title: 'Ejemplo: Prompt CRAFT malo vs bueno',
          content: [
            '**La diferencia entre un prompt creativo sin estructura y un prompt basado en CRAFT se ve más fácilmente con la misma tarea.** A continuación hay un ejemplo simple para un post de LinkedIn sobre una nueva función.',
            '**[Prompt Malo]**',
            '"Escribe un post de LinkedIn sobre nuestra nueva función de IA."',
            '**[Prompt Bueno]**',
            '"Contexto: Estamos lanzando una nueva función de IA que resume automáticamente los tickets de soporte al cliente de la semana en un informe de una página para los gerentes. Se integra con las herramientas de helpdesk existentes y reduce el tiempo de informes manuales. Rol: Eres un copywriter B2B SaaS. Audiencia: Líderes de soporte al cliente ocupados en empresas medianas que tienen dificultades para tener una visión general de los problemas recurrentes. Formato: Post de LinkedIn con 3 párrafos cortos y 3 puntos de bala. Máximo 180 palabras. Tono: Profesional pero conversacional. Evita palabras de hype como \'revolucionario\' o \'que cambia el juego\'. Termina con una llamada a la acción clara para reservar una demo."',
            'La versión CRAFT funciona como un mini brief creativo: cualquier modelo que lo reciba puede producir copy acorde a la marca con menos prueba y error.',
          ],
        },
        whenToUse: {
          title: 'Cuándo usar el Framework CRAFT',
          content: [
            '**Debes usar el Framework CRAFT cuando estés creando contenido donde la audiencia, el formato y la voz importan tanto como el contenido factual.** Esto incluye la mayoría de los flujos de trabajo de marketing, ventas y comunicación.',
            'Casos de uso típicos:',
          ],
          items: [
            'Posts en redes sociales para plataformas como LinkedIn, X o blogs corporativos.',
            'Campañas de email, secuencias de onboarding y anuncios de productos.',
            'Copy de landing pages, descripciones de funciones y listados de tiendas de aplicaciones.',
            'Scripts de video o invitaciones a webinars donde el tono y el ritmo son importantes.',
          ],
        },
        howPQImplements: {
          title: 'Cómo PromptQuorum implementa el Framework CRAFT',
          content: [
            '**PromptQuorum es una herramienta de despacho de IA multi-modelo que incluye el Framework CRAFT como una de sus estructuras de prompt integradas para que los usuarios puedan generar contenido creativo de manera consistente en muchos modelos.** Cuando eliges la opción CRAFT en PromptQuorum, la app expone campos dedicados para su versión del framework y los ensambla en un único prompt bien formado.',
            'Dentro de PromptQuorum, el Framework CRAFT te permite:',
          ],
          items: [
            'Completar los cinco campos propios de la app (Context, Role, Action, Format, Target) mediante entradas estructuradas. Para seguir esta página, añade tú el lector y el tono en esos campos.',
            'Aplicar el mismo prompt basado en CRAFT a múltiples modelos en paralelo, comparando cómo GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon y modelos locales responden al mismo brief creativo.',
            'Guardar y reutilizar plantillas CRAFT para flujos de trabajo recurrentes como "post de LinkedIn de lanzamiento de función", "caso de éxito de cliente" o "email de contacto de ventas". (Para prompts más simples de un solo paso, considera el [Framework de Prompt de Un Solo Paso](/prompt-engineering/the-single-step-prompt-method) en su lugar.)',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'Usar CRAFT junto a otros frameworks',
          content: [
            '**Debes combinar el Framework CRAFT con otros frameworks en tu kit de herramientas alineando cada uno con el tipo de tarea que mejor sirve.** CRAFT no es una solución universal; está optimizado para contenido donde la audiencia y el tono son centrales.',
            'Un patrón práctico es:',
          ],
          items: [
            'Usa CRAFT para outputs creativos: posts, emails, scripts, landing pages.',
            'Usa el [Framework APE](/es/prompt-engineering/ape-framework) o el [Framework SPECS](/es/prompt-engineering/specs-framework) para outputs estructurados, listas de verificación o especificaciones JSON.',
            'Usa el [Framework CO-STAR](/es/prompt-engineering/co-star-framework) o estructuras orientadas al razonamiento como Chain-of-Thought para análisis complejos, planificación y tareas de comunicación con múltiples restricciones.',
          ],
        },

        craftTemplate: {
          title: 'Plantilla de prompt CRAFT para copiar',
          content: [
            '**Copia las cinco líneas, sustituye el texto entre corchetes y envíalas como un solo prompt.**',
          ],
          items: [
            'Contexto: Somos [oferta o situación]. Los datos clave son [datos que el modelo no debe cambiar].',
            'Rol: Eres [profesión o voz].',
            'Audiencia: Los lectores son [quiénes] y les importa [necesidad o problema].',
            'Formato: Entrega [tipo de texto] con [estructura y límite de longitud].',
            'Tono: Escribe [estilo]. Evita [palabras o hábitos no deseados].',
          ],
        },
        craftVariants: {
          title: 'Otras versiones del acrónimo CRAFT',
          content: [
            '**CRAFT no tiene una definición oficial única, así que comprueba qué versión usa cada guía.** Esta página utiliza Contexto, Rol, Audiencia, Formato y Tono, los mismos cinco campos que la [página didáctica de SCAIHub](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) (en inglés).',
            'Algunas guías, como un [documento de la Universidad de Maryland](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) (en inglés), usan la A para Action: la tarea que debe realizar el modelo. Con nuestra versión, indica la tarea en el contexto o en el formato.',
          ],
        },
        howToStart: {
          title: 'Cómo usar el Framework CRAFT',
          numberedItems: [
            '**C—Context (Contexto): indica el objetivo y los antecedentes en una o dos frases.** Ejemplo: «Responde a un cliente cuyo pedido va con retraso». No: «Ayúdame con un correo».',
            '**R—Role (Rol): nombra la voz con la que escribe el modelo.** Ejemplo: «Eres responsable de atención al cliente y escribes con claridad».',
            '**A—Audience (Audiencia): describe al lector y lo que necesita.** Ejemplo: «Un comprador primerizo molesto que quiere una nueva fecha de entrega».',
            '**F—Format (Formato): fija la forma y la extensión del resultado.** Ejemplo: «Un correo con asunto y 100 palabras como máximo». Si la forma es poco común, añade un buen ejemplo.',
            '**T—Tone (Tono): define el estilo y lo que se debe evitar.** Ejemplo: «Sereno y concreto, sin exclamaciones ni lenguaje comercial».',
            '**Prueba el prompt con varios casos representativos antes de confiar en él.** Si un resultado falla, cambia el campo CRAFT responsable y repite la prueba.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué significa CRAFT?', a: 'CRAFT significa Contexto, Rol, Audiencia, Formato y Tono. Es un framework de prompt que estructura las tareas creativas al definir explícitamente quién escribe, para quién escribe y cómo debe verse el resultado.' },
            { q: '¿Cuándo debo usar CRAFT en lugar de otros frameworks?', a: 'Usa CRAFT para tareas creativas, de marketing y de redacción consciente de la audiencia: emails, posts en redes sociales, landing pages, scripts y copy de ventas. Para extracción de datos estructurados o razonamiento lógico, usa APE o SPECS en su lugar.' },
            { q: '¿Puedo usar CRAFT con cualquier modelo de lenguaje?', a: 'Sí. CRAFT funciona con GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral y cualquier otro modelo. El framework es agnóstico al modelo; estructura tu prompt claramente para cualquier LLM.' },
            { q: '¿Tengo que completar los cinco elementos CRAFT?', a: 'Para mejores resultados, sí — proporciona orientación explícita sobre Contexto, Rol, Audiencia, Formato y Tono. Omitir cualquier elemento deja espacio para que el modelo adivine y produzca outputs inconsistentes. Incluso una descripción de una oración para cada elemento es suficiente.' },
            { q: '¿Qué tan largo debe ser mi prompt CRAFT?', a: 'Los prompts CRAFT pueden ser concisos o detallados. Una versión compacta puede ser de 2-3 oraciones (una por elemento), mientras que una robusta puede abarcar un párrafo. La longitud no es el objetivo — la claridad y la explicitud sí lo son.' },
            { q: '¿Puedo combinar CRAFT con otros frameworks?', a: 'Sí. Puedes anidar prompts CRAFT dentro de Chain-of-Thought para outputs más largos, o combinar CRAFT con APE si necesitas tanto contenido creativo como razonamiento estructurado.' },
            { q: '¿Qué pasa si mi tarea no encaja en la estructura CRAFT?', a: 'Si tu tarea no involucra decisiones de audiencia, tono o formato, CRAFT probablemente no sea la mejor opción. Usa Chain-of-Thought para el razonamiento, APE para el análisis estructurado o SPECS para requisitos precisos en su lugar.' },
            { q: '¿Cómo pruebo si mi prompt CRAFT está funcionando?', a: 'Ejecuta tu prompt CRAFT en 3-5 ejemplos representativos y compara los outputs en varias ejecuciones. Verifica: (1) ¿El tono coincide con lo que especificaste? (2) ¿El formato es consistente? (3) ¿El contenido se dirige a la audiencia correcta? Si alguno falla, refina el elemento CRAFT correspondiente.' },
            { q: '¿Qué significa CRAFT en prompt engineering?', a: 'CRAFT significa Contexto, Rol, Audiencia, Formato y Tono. Estos cinco componentes trabajan juntos para estructurar tareas de escritura creativa. El Contexto proporciona antecedentes, el Rol define la perspectiva del escritor, la Audiencia identifica quién lo lee, el Formato especifica la estructura del output y el Tono establece el estilo de escritura.' },
            { q: '¿Cómo mejora el framework CRAFT la calidad del prompt?', a: 'CRAFT mejora la calidad al eliminar la vaguedad. En lugar de decir "escribe copy", especificas exactamente quién escribe, para quién, en qué estilo, en qué formato. Esta explicitud reduce la ambigüedad del modelo y produce outputs más consistentes y alineados con la marca en múltiples ejecuciones.' },
            { q: '¿Cuál es la diferencia entre los frameworks CRAFT y CO-STAR?', a: 'CRAFT tiene cinco campos (Contexto, Rol, Audiencia, Formato, Tono); CO-STAR tiene seis (Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta). CO-STAR declara el objetivo y separa estilo de tono. CRAFT pide en cambio un rol para el modelo.' },
            { q: '¿Qué es el modelo CRAFT en inteligencia artificial?', a: 'El modelo CRAFT, también llamado framework o método CRAFT, es una plantilla para escribir prompts. En esta página sus letras significan Contexto, Rol, Audiencia, Formato y Tono; rellenas cada campo antes de enviar la petición a la IA.' },
            { q: '¿La A de CRAFT significa siempre Audiencia?', a: 'No. Algunas guías la usan para Action, la tarea que debe realizar el modelo. Esta página usa Audiencia. Si trabajas con una versión con Action, describe al lector en la línea de contexto.' },
          ],
        },
        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[¿Qué framework de prompt usar?](/es/prompt-engineering/which-prompt-framework-should-you-use): CRAFT frente a otros',
            '[Framework CO-STAR](/es/prompt-engineering/co-star-framework): seis campos con objetivo propio',
            '[Framework APE](/es/prompt-engineering/ape-framework): Analyze, Plan, Execute',
            '[Framework SPECS](/es/prompt-engineering/specs-framework): para formatos de salida estrictos',
            '[5 bloques que todo prompt necesita](/es/prompt-engineering/5-building-blocks-every-prompt-needs): la base',
          ],
        },
        sources: {
          title: 'Fuentes',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): Context, Role, Audience, Format, Tone con un ejemplo de clase (en inglés)',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): versión con Action como A (en inglés)',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'إطار CRAFT قالب موجّه من خمسة حقول: السياق والدور والجمهور والتنسيق والنبرة. يناسب نصوص التسويق والتواصل التي يكون فيها القارئ والصوت مهمَّين.',
      title: 'إطار ⁨CRAFT⁩',
      intro: 'إطار CRAFT هو بنية موجّه مصمّمة لإنتاج محتوى محدد ومدرك للجمهور من خلال التركيز على السياق والدور والجمهور والتنسيق والنبرة في تعليمة واحدة متكاملة. يتضمن PromptQuorum خيار CRAFT مدمجًا، لكن حقوله الخمسة هي Context, Role, Action, Format, Target، وتختلف عن الصيغة الواردة في هذه الصفحة.',
      publishDate: '2026-03-24',
      readTime: '٩ دقائق للقراءة',
      educationalLevel: 'متوسط',
      seoTitle: 'إطار ⁨CRAFT⁩: السياق والدور والجمهور والنبرة ⁨2026⁩',
      metaDescription: 'إطار ⁨CRAFT⁩ بـ⁨5⁩ حقول منظّمة (سياق، دور، جمهور، تنسيق، نبرة) لإنتاج نصوص ذكاء اصطناعي متسقة. قوالب جاهزة ومقارنة مع ⁨CO-STAR⁩.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'إطار CRAFT',
        description: 'كيفية عمل إطار CRAFT (السياق والدور والجمهور والتنسيق والنبرة)، متى تستخدمه، وكيف تقدّمه PromptQuorum كخيار مدمج.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/craft-framework',
        inLanguage: 'ar',
        keywords: ['إطار CRAFT', 'أطر الموجّهات', 'هندسة الموجّهات', 'الموجّهات الإبداعية', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'متوسط',
        about: [
          { '@type': 'Thing', name: 'هندسة الموجّهات' },
          { '@type': 'Thing', name: 'أطر الموجّهات' },
          { '@type': 'Thing', name: 'نماذج اللغة الكبيرة' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra', url: 'https://openai.com' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5', url: 'https://www.anthropic.com' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon', url: 'https://deepmind.google' },
        ],
      },
      sections: {
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            '**يعني CRAFT في هذه الصفحة Context وRole وAudience وFormat وTone**: السياق والدور والجمهور والتنسيق والنبرة.',
            '**استخدمه للنصوص الموجّهة إلى جمهور** مثل البريد الإلكتروني والمنشورات وصفحات الهبوط. للتنسيقات الصارمة راجع [SPECS](/ar/prompt-engineering/specs-framework).',
            '**تختلف الحروف بين المصادر:** بعض الأدلة تجعل الحرف A للمهمة Action بدل الجمهور.',
            '**راجع النتيجة حقلاً حقلاً** على عدة أمثلة قبل إعادة استخدام الموجّه.',
          ],
        },
        whatIsCRAFT: {
          title: 'ما هو إطار CRAFT؟',
          snippets: [
            { type: 'in-one-sentence', text: 'إطار CRAFT قالب برومبت للأعمال الإبداعية والتسويقية يُلزمك بتحديد الصوت الذي يكتب به النموذج، والجمهور الذي يكتب له، والشكل الذي ينبغي أن يظهر به الناتج النهائي.' },
            { type: 'in-plain-terms', text: 'إنه الفرق بين أن تقول لكاتب إعلانات «اكتب شيئاً عن منتجنا» وأن تسلّمه موجزاً حقيقياً. حدّد الصوت والقارئ والصيغة، فتحصل على نص صالح لإعادة الاستخدام بدل نص تعيد كتابته من الصفر.' },
          ],
          content: [
            '**إطار CRAFT هو قالب موجّه للمهام الإبداعية والتسويقية يجعل نماذج اللغة تُحدد من أي منظور تكتب ولمن تكتب وكيف يجب أن يبدو الناتج.** بدلًا من إرسال طلب غامض مثل "اكتب منشورًا عن منتجنا"، تُعرّف كل عنصر من عناصر CRAFT حتى تتمكن نماذج كـGPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Argon من إنتاج نصوص متسقة وقابلة لإعادة الاستخدام. انظر أيضًا: [ما هي هندسة الطلبات؟](/ar/prompt-engineering/what-is-prompt-engineering).',
            'الاختصار يتوسّع عادةً إلى:',
          ],
          items: [
            'السياق (Context): معلومات خلفية عن المنتج أو الموقف أو الحملة.',
            'الدور (Role): الصوت أو المنظور المهني الذي يجب أن يتبنّاه النموذج.',
            'الجمهور (Audience): القارئ المستهدف واحتياجاته أو نقاط ألمه.',
            'التنسيق (Format): البنية المحددة للناتج، مثل "منشور LinkedIn" أو "قسم hero لصفحة الهبوط".',
            'النبرة (Tone): أسلوب الكتابة، من الرسمي إلى الودّي، مع قيود الأسلوب.',
          ],
        },
        whyCRAFTWorks: {
          title: 'لماذا يعمل إطار CRAFT للمهام الإبداعية؟',
          content: [
            '**يعمل إطار CRAFT بشكل جيد للموجّهات الإبداعية والتسويقية لأنه يُرمّز نفس الحقول التي يستخدمها كتّاب الإعلانات البشريون في الموجزات الحقيقية.** حين ترى النماذج السياق والجمهور والنبرة بشكل صريح، تُنفق جهدًا أقل في التخمين وجهدًا أكثر في تكييف اللغة مع أهدافك.',
            'هذه البنية مفيدة بشكل خاص حين:',
          ],
          items: [
            'تحتاج إلى الحفاظ على صوت علامة تجارية متسق عبر كثير من قطع المحتوى.',
            'تريد مقارنة كيفية تعامل نماذج مختلفة مع نفس الموجز الإبداعي.',
            'تعمل في فريق حيث يجب أن تكون الموجّهات مفهومة وقابلة للتحرير من قِبل زملاء غير تقنيين.',
          ],
        },
        fiveComponents: {
          title: 'مكوّنات CRAFT الخمسة بالتفصيل',
          content: [
            '**الموجّه CRAFT القوي يتضمن تعليمات واضحة لكل مكوّن من المكوّنات الخمسة حتى لا يُترك شيء مهم ضمنيًّا.** يمكنك كتابتها كسطور مُعلَّمة أو كفقرة موجزة؛ المهم أن تكون كل جزء موجودًا.',
            'أوصاف نموذجية للمكوّنات:',
          ],
          items: [
            'السياق: ما الذي يُروَّج له، وما الذي يفعله، وأي حقائق رئيسية يجب أن يحترمها النموذج.',
            'الدور: مثلًا "أنت كاتب إعلانات SaaS B2B" أو "أنت مسوّق نمو أول".',
            'الجمهور: من سيقرأ هذا، مثل "مؤسسون تقنيون في شركات ناشئة في مرحلة البذرة" أو "مدراء الموارد البشرية في الشركات الكبيرة".',
            'التنسيق: القطعة النهائية، مثل "خيط X بـ٥ تغريدات" أو "بريد إلكتروني متابعة" أو "مقدمة مدونة لإعلان منتج".',
            'النبرة: قيود الأسلوب، مثل "مهني لكن في متناول الجميع" أو "بلا كلمات مبالغة" أو "لغة بسيطة بجمل قصيرة".',
          ],
        },
        badVsGoodExample: {
          title: 'مثال: موجّه CRAFT سيئ مقابل جيد',
          content: [
            '**الفرق بين موجّه إبداعي بلا بنية وموجّه قائم على CRAFT يُرى بأوضح ما يكون مع نفس المهمة.** فيما يلي مثال بسيط لمنشور LinkedIn عن ميزة جديدة.',
            '**[موجّه سيئ]**',
            '"اكتب منشور LinkedIn عن ميزة الذكاء الاصطناعي الجديدة لدينا."',
            '**[موجّه جيد]**',
            '"السياق: نحن نُطلق ميزة ذكاء اصطناعي جديدة تُلخّص تلقائيًّا تذاكر دعم العملاء للأسبوع في تقرير من صفحة واحدة للمدراء. تتكامل مع أدوات مكتب المساعدة الموجودة وتُقلّل وقت التقارير اليدوية. الدور: أنت كاتب إعلانات SaaS B2B. الجمهور: قادة دعم العملاء المشغولون في الشركات المتوسطة الذين يكافحون للحصول على نظرة عامة على المشكلات المتكررة. التنسيق: منشور LinkedIn من ٣ فقرات قصيرة و٣ نقاط. بحد أقصى ١٨٠ كلمة. النبرة: مهني لكن محادثاتي. تجنّب كلمات المبالغة مثل \'ثوري\' أو \'يغيّر قواعد اللعبة\'. اختتم بدعوة واضحة للعمل لحجز عرض توضيحي."',
            'نسخة CRAFT تعمل كموجز إبداعي مصغّر: أي نموذج يستقبله يمكنه إنتاج نصوص مناسبة للعلامة التجارية مع تجربة وخطأ أقل.',
          ],
        },
        whenToUse: {
          title: 'متى تستخدم إطار CRAFT؟',
          content: [
            '**يجب استخدام إطار CRAFT حين تُنشئ محتوى يهم فيه الجمهور والتنسيق والصوت بقدر ما تهم الحقائق.** يشمل ذلك معظم سير عمل التسويق والمبيعات والتواصل.',
            'حالات الاستخدام النموذجية:',
          ],
          items: [
            'منشورات وسائل التواصل الاجتماعي لمنصات كـLinkedIn وX والمدونات المؤسسية.',
            'حملات البريد الإلكتروني وتسلسلات الإعداد وإعلانات المنتجات.',
            'نصوص صفحات الهبوط وأوصاف الميزات وقوائم متاجر التطبيقات.',
            'نصوص الفيديو أو دعوات ندوات الويب حيث تهم النبرة والإيقاع.',
          ],
        },
        howPQImplements: {
          title: 'كيف تُنفّذ PromptQuorum إطار CRAFT؟',
          content: [
            '**PromptQuorum أداة إرسال ذكاء اصطناعي متعددة النماذج تتضمن إطار CRAFT كواحدة من بنى موجّهاتها المدمجة حتى يتمكن المستخدمون من توليد محتوى إبداعي بشكل متسق عبر نماذج كثيرة.** حين تختار خيار CRAFT في PromptQuorum، تعرض التطبيق حقولًا مخصصة لصيغته من الإطار وتجمّعها في موجّه واحد متكامل.',
            'داخل PromptQuorum، يتيح لك إطار CRAFT:',
          ],
          items: [
            'ملء الحقول الخمسة الخاصة بالتطبيق (Context, Role, Action, Format, Target) عبر مدخلات منظّمة. لاتباع صيغة هذه الصفحة أضف القارئ والنبرة إلى تلك الحقول بنفسك.',
            'تطبيق نفس الموجّه القائم على CRAFT على نماذج متعددة بالتوازي، ومقارنة كيفية استجابة GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Argon والنماذج المحلية للموجز الإبداعي ذاته.',
            'حفظ قوالب CRAFT وإعادة استخدامها لسير العمل المتكررة كـ"منشور LinkedIn لإطلاق ميزة" أو "دراسة حالة عميل" أو "بريد إلكتروني للتواصل مع المبيعات". انظر أيضًا: [طريقة البرومبت في خطوة واحدة](/ar/prompt-engineering/the-single-step-prompt-method).',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'استخدام CRAFT جنبًا إلى جنب مع أطر أخرى',
          content: [
            '**يجب دمج إطار CRAFT مع أطر أخرى في مجموعة أدواتك من خلال مواءمة كل منها مع نوع المهمة التي يخدمها بشكل أفضل.** CRAFT ليس حلًّا شاملًا؛ إنه مُحسَّن للمحتوى حيث يكون الجمهور والنبرة محوريَّين.',
            'نمط عملي هو:',
          ],
          items: [
            'استخدم CRAFT للمخرجات الإبداعية: المنشورات والبريد الإلكتروني والنصوص وصفحات الهبوط.',
            'استخدم [إطار APE](/ar/prompt-engineering/ape-framework) أو [إطار SPECS](/ar/prompt-engineering/specs-framework) للمخرجات المنظّمة وقوائم التحقق أو مواصفات JSON.',
            'استخدم [إطار CO-STAR](/ar/prompt-engineering/co-star-framework) أو البنى الموجّهة بالاستدلال كـChain-of-Thought للتحليل المعقد والتخطيط والمهام التواصلية متعددة القيود.',
          ],
        },
        craftTemplate: {
          title: 'قالب موجّه CRAFT جاهز للنسخ',
          content: [
            '**انسخ الأسطر الخمسة، واستبدل النص بين الأقواس المربعة، ثم أرسلها كموجّه واحد.**',
          ],
          items: [
            'السياق: نحن [ما تقدمه أو ما حدث]. الحقائق الأساسية هي [حقائق لا يجوز للنموذج تغييرها].',
            'الدور: أنت [المهنة أو الصوت].',
            'الجمهور: القرّاء هم [من هم] ويهمهم [الحاجة أو المشكلة].',
            'التنسيق: قدّم [نوع النص] مع [البنية وحد الطول].',
            'النبرة: اكتب بأسلوب [الأسلوب]. تجنّب [الكلمات أو العادات غير المرغوبة].',
          ],
        },
        craftVariants: {
          title: 'صيغ أخرى لاختصار CRAFT',
          content: [
            '**لا يوجد تعريف رسمي موحّد لـCRAFT، فتحقّق من الصيغة التي يقصدها كل دليل.** تستخدم هذه الصفحة السياق والدور والجمهور والتنسيق والنبرة، وهي الحقول نفسها في [صفحة SCAIHub التعليمية](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) (بالإنجليزية).',
            'تستخدم أدلة أخرى، مثل [مستند جامعة ماريلاند](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) (بالإنجليزية)، الحرف A للإشارة إلى Action أي المهمة التي ينفذها النموذج. مع صيغتنا اذكر المهمة ضمن السياق أو التنسيق.',
          ],
        },
        howToStart: {
          title: 'كيفية استخدام إطار CRAFT',
          numberedItems: [
            '**C — السياق (Context): اذكر الهدف والخلفية في جملة أو جملتين.** مثال: "اكتب ردًا على عميل تأخر تسليم طلبه." لا: "ساعدني في رسالة."',
            '**R — الدور (Role): حدّد الصوت الذي يكتب به النموذج.** مثال: "أنت مسؤول دعم العملاء وتكتب بوضوح."',
            '**A — الجمهور (Audience): صف القارئ وما يحتاجه.** مثال: "مشترٍ لأول مرة منزعج ويريد موعد تسليم جديدًا."',
            '**F — التنسيق (Format): حدّد شكل الناتج وطوله.** مثال: "رسالة بريد بعنوان ولا تزيد على 100 كلمة." إن كان الشكل غير مألوف فأضف مثالًا جيدًا.',
            '**T — النبرة (Tone): حدّد الأسلوب وما يجب تجنّبه.** مثال: "هادئة ومحددة، بلا علامات تعجب ولا لغة بيعية."',
            '**اختبر الموجّه على عدة حالات تمثيلية قبل الاعتماد عليه.** إذا أخفقت نتيجة فعدّل حقل CRAFT المسؤول وأعد الاختبار.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ماذا يعني CRAFT؟', a: 'CRAFT يعني السياق والدور والجمهور والتنسيق والنبرة (Context, Role, Audience, Format, Tone). إنه إطار موجّه يُبنيِّن المهام الإبداعية من خلال تحديد من يكتب صراحةً ولمن يكتب وكيف يجب أن يبدو الناتج.' },
            { q: 'متى يجب أن أستخدم CRAFT بدلًا من أطر أخرى؟', a: 'استخدم CRAFT للمهام الإبداعية والتسويقية والكتابة المدركة للجمهور: البريد الإلكتروني ومنشورات وسائل التواصل الاجتماعي وصفحات الهبوط والنصوص ونصوص المبيعات. لاستخراج البيانات المنظّمة أو الاستدلال المنطقي، استخدم APE أو SPECS بدلًا من ذلك.' },
            { q: 'هل يمكنني استخدام CRAFT مع أي نموذج لغوي؟', a: 'نعم. يعمل CRAFT مع GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Argon وMistral وأي نموذج آخر. الإطار محايد تجاه النموذج؛ يُبنيِّن موجّهك بوضوح لأي نموذج لغة كبير.' },
            { q: 'هل يجب أن أملأ العناصر الخمسة لـCRAFT؟', a: 'للحصول على أفضل النتائج، نعم — قدّم توجيهًا صريحًا حول السياق والدور والجمهور والتنسيق والنبرة. إغفال أي عنصر يترك مجالًا للنموذج للتخمين وإنتاج مخرجات غير متسقة. حتى وصف من جملة واحدة لكل عنصر كافٍ.' },
            { q: 'كم يجب أن يكون موجّه CRAFT طويلًا؟', a: 'يمكن أن تكون موجّهات CRAFT موجزة أو مفصّلة. يمكن أن تكون نسخة موجزة من ٢-٣ جمل (واحدة لكل عنصر)، بينما يمكن أن تمتد نسخة قوية على فقرة. الطول ليس الهدف — الوضوح والصراحة هما الهدف.' },
            { q: 'هل يمكنني دمج CRAFT مع أطر أخرى؟', a: 'نعم. يمكنك تداخل موجّهات CRAFT داخل Chain-of-Thought للمخرجات الأطول، أو دمج CRAFT مع APE إن كنت تحتاج إلى محتوى إبداعي واستدلال منظّم في آن واحد.' },
            { q: 'ماذا لو لم تتناسب مهمتي مع بنية CRAFT؟', a: 'إن لم تتضمن مهمتك قرارات جمهور أو نبرة أو تنسيق، فمن المرجّح أن CRAFT ليس الخيار الأفضل. استخدم Chain-of-Thought للاستدلال، أو APE للتحليل المنظّم، أو SPECS للمتطلبات الدقيقة بدلًا من ذلك.' },
            { q: 'كيف أختبر إن كان موجّه CRAFT يعمل؟', a: 'شغّل موجّه CRAFT على ٣-٥ أمثلة تمثيلية وقارن المخرجات عبر عدة تشغيلات. تحقق: (١) هل تتطابق النبرة مع ما حدّدته؟ (٢) هل التنسيق متسق؟ (٣) هل المحتوى يخاطب الجمهور الصحيح؟ إن فشل أي منها، نقّح عنصر CRAFT المقابل.' },
            { q: 'ماذا يعني CRAFT في هندسة الموجّهات؟', a: 'CRAFT يعني السياق والدور والجمهور والتنسيق والنبرة. تعمل هذه المكوّنات الخمسة معًا لتبنية مهام الكتابة الإبداعية. السياق يقدّم الخلفية، والدور يُعرّف منظور الكاتب، والجمهور يُحدّد من يقرأ، والتنسيق يُحدد بنية المخرجات، والنبرة تُحدد أسلوب الكتابة.' },
            { q: 'كيف يُحسّن إطار CRAFT جودة الموجّه؟', a: 'يُحسّن CRAFT الجودة من خلال إزالة الغموض. بدلًا من قول "اكتب نصًّا"، تُحدد بدقة من يكتب ولمن وبأي أسلوب وبأي تنسيق. هذه الصراحة تُقلّل الغموض للنموذج وتنتج مخرجات أكثر اتساقًا وتوافقًا مع العلامة التجارية عبر تشغيلات متعددة.' },
            { q: 'ما الفرق بين إطاري CRAFT وCO-STAR؟', a: 'يتكون CRAFT من خمسة حقول (السياق، الدور، الجمهور، التنسيق، النبرة)، ويتكون CO-STAR من ستة (السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة). يصرّح CO-STAR بالهدف ويفصل الأسلوب عن النبرة، بينما يطلب CRAFT دورًا للنموذج.' },
            { q: 'ما هو نموذج CRAFT أو طريقة CRAFT؟', a: 'نموذج CRAFT وطريقة CRAFT اسمان آخران لإطار CRAFT: قالب لكتابة الموجّهات تعني حروفه في هذه الصفحة السياق والدور والجمهور والتنسيق والنبرة. تملأ كل حقل قبل إرسال الطلب.' },
            { q: 'هل يعني الحرف A في CRAFT الجمهور دائمًا؟', a: 'لا. بعض الأدلة تستخدمه للمهمة Action التي ينفذها النموذج. تستخدم هذه الصفحة الجمهور. إن عملت بصيغة Action فاذكر القارئ ضمن السياق.' },
          ],
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[أي إطار موجّهات تختار؟](/ar/prompt-engineering/which-prompt-framework-should-you-use): CRAFT مقارنة بغيره',
            '[إطار CO-STAR](/ar/prompt-engineering/co-star-framework): ستة حقول مع هدف مستقل',
            '[إطار APE](/ar/prompt-engineering/ape-framework): Analyze وPlan وExecute',
            '[إطار SPECS](/ar/prompt-engineering/specs-framework): للتنسيقات الصارمة',
            '[خمسة عناصر يحتاجها كل موجّه](/ar/prompt-engineering/5-building-blocks-every-prompt-needs): الأساسيات',
          ],
        },
        sources: {
          title: 'المصادر',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): السياق والدور والجمهور والتنسيق والنبرة بمثال صفي (بالإنجليزية)',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): صيغة يكون فيها A للمهمة (بالإنجليزية)',
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'O Framework CRAFT (método CRAFT) é um modelo de prompt com cinco campos: Contexto, Papel, Audiência, Formato e Tom. Serve para textos de marketing e comunicação em que o leitor e a voz importam.',
      title: 'O Framework CRAFT',
      intro: 'O Framework CRAFT é uma estrutura de prompt projetada para produzir conteúdo específico e consciente da audiência ao focar em Contexto, Papel, Audiência, Formato e Tom em uma única instrução bem formada. O PromptQuorum tem uma opção CRAFT integrada, mas seus cinco campos são Context, Role, Action, Format, Target, diferentes da versão desta página.',
      publishDate: '2026-03-24',
      readTime: '9 min de leitura',
      educationalLevel: 'Intermediate',
      seoTitle: 'O Framework CRAFT: Contexto, Papel, Audiência 2026',
      metaDescription: 'Framework CRAFT (Contexto, Papel, Audiência, Formato, Tom): escreva copy de IA com identidade de marca em 5 campos. Modelos e comparação com CO-STAR.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'O Framework CRAFT',
        description: 'Como funciona o Framework CRAFT (Contexto, Papel, Audiência, Formato e Tom), quando usá-lo e como o PromptQuorum oferece o CRAFT como opção integrada.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/craft-framework',
        inLanguage: 'pt-BR',
        keywords: ['Framework CRAFT', 'frameworks de prompt', 'prompt engineering', 'prompts criativos', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Frameworks de Prompt' },
          { '@type': 'Thing', name: 'Modelos de Linguagem de Grande Escala' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra', url: 'https://openai.com' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5', url: 'https://www.anthropic.com' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon', url: 'https://deepmind.google' },
        ],
      },
      sections: {
        tldr: {
          title: 'Pontos principais',
          isTldr: true,
          items: [
            '**CRAFT significa nesta página Context, Role, Audience, Format, Tone**: Contexto, Papel, Audiência, Formato e Tom.',
            '**Use em textos voltados a um público**, como e-mails, posts e landing pages. Para formatos de saída rígidos, veja [SPECS](/pt/prompt-engineering/specs-framework).',
            '**As letras mudam conforme a fonte:** alguns guias usam o A para Action (tarefa) em vez de Audiência.',
            '**Confira o resultado campo por campo** em alguns exemplos antes de reutilizar o prompt.',
          ],
        },
        whatIsCRAFT: {
          title: 'O que é o Framework CRAFT',
          snippets: [
            { type: 'in-one-sentence', text: 'O CRAFT é um template de prompt para trabalho criativo e de marketing que obriga você a dizer com que voz o modelo escreve, para quem escreve e qual deve ser a cara do resultado final.' },
            { type: 'in-plain-terms', text: 'É a diferença entre falar para um redator "escreve alguma coisa sobre o nosso produto" e entregar um briefing de verdade. Defina a voz, o leitor e o formato, e você recebe um texto reaproveitável em vez de um que precisa reescrever do zero.' },
          ],
          content: [
            '**O Framework CRAFT é um modelo de prompt para tarefas criativas e de marketing que faz com que os modelos de linguagem especifiquem de qual perspectiva estão escrevendo, para quem estão escrevendo e como deve parecer o resultado.** Em vez de enviar uma solicitação vaga como "escreva um post sobre nosso produto", você define cada elemento CRAFT para que modelos como GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Argon possam produzir copy consistente e reutilizável. Veja também: [O que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering).',
            'O acrônimo se expande tipicamente como:',
          ],
          items: [
            'Contexto: Informações de fundo sobre o produto, situação ou campanha.',
            'Papel (Role): A voz ou perspectiva profissional que o modelo deve adotar.',
            'Audiência: O leitor-alvo e suas necessidades ou pontos de dor.',
            'Formato: A estrutura concreta do resultado, como "post do LinkedIn" ou "seção hero da landing page".',
            'Tom: O estilo de escrita, de formal a conversacional, mais restrições de estilo.',
          ],
        },
        whyCRAFTWorks: {
          title: 'Por que o Framework CRAFT funciona para tarefas criativas',
          content: [
            '**O Framework CRAFT funciona bem para prompts criativos e de marketing porque codifica os mesmos campos que os copywriters humanos usam em briefings reais.** Quando os modelos veem contexto, audiência e tom explícitos, gastam menos esforço adivinhando e mais esforço adaptando a linguagem aos seus objetivos.',
            'Essa estrutura é especialmente útil quando:',
          ],
          items: [
            'Você precisa manter uma voz de marca consistente em muitas peças de conteúdo.',
            'Você quer comparar como diferentes modelos lidam com o mesmo briefing criativo.',
            'Você trabalha em uma equipe onde os prompts devem ser compreensíveis e editáveis por colegas não técnicos.',
          ],
        },
        fiveComponents: {
          title: 'Os cinco componentes CRAFT em detalhe',
          content: [
            '**Um prompt CRAFT sólido inclui instruções claras para cada um dos cinco componentes para que nada importante fique implícito.**',
            'Descrições típicas dos componentes:',
          ],
          items: [
            'Contexto: O que está sendo promovido, o que faz e quaisquer fatos-chave que o modelo deve respeitar.',
            'Papel: Por exemplo "Você é um copywriter B2B SaaS" ou "Você é um growth marketer sênior".',
            'Audiência: Quem lerá isso, como "fundadores técnicos em startups em estágio semente" ou "gerentes de RH em grandes empresas".',
            'Formato: O artefato final, como "thread do Twitter com 5 tweets", "e-mail de acompanhamento" ou "introdução de blog de anúncio de produto".',
            'Tom: Restrições de estilo, como "profissional mas acessível", "sem palavras de hype" ou "linguagem simples com frases curtas".',
          ],
        },
        badVsGoodExample: {
          title: 'Exemplo: Prompt CRAFT ruim vs bom',
          content: [
            '**A diferença entre um prompt criativo sem estrutura e um prompt baseado em CRAFT fica mais fácil de ver com a mesma tarefa.**',
            '**[Prompt Ruim]**',
            '"Escreva um post do LinkedIn sobre nosso novo recurso de IA."',
            '**[Prompt Bom]**',
            '"Contexto: Estamos lançando um novo recurso de IA que resume automaticamente os tickets de suporte ao cliente da semana em um relatório de uma página para os gerentes. Integra-se com as ferramentas de helpdesk existentes e reduz o tempo de relatórios manuais. Papel: Você é um copywriter B2B SaaS. Audiência: Líderes de suporte ao cliente ocupados em empresas médias que têm dificuldade em ter uma visão geral dos problemas recorrentes. Formato: Post do LinkedIn com 3 parágrafos curtos e 3 marcadores. Máximo 180 palavras. Tom: Profissional mas conversacional. Evite palavras de hype como \'revolucionário\' ou \'que muda o jogo\'. Termine com uma chamada para ação clara para agendar uma demonstração."',
          ],
        },
        whenToUse: {
          title: 'Quando usar o Framework CRAFT',
          content: [
            '**Você deve usar o Framework CRAFT quando estiver criando conteúdo onde a audiência, o formato e a voz importam tanto quanto o conteúdo factual.**',
            'Casos de uso típicos:',
          ],
          items: [
            'Posts em redes sociais para plataformas como LinkedIn, X ou blogs corporativos.',
            'Campanhas de e-mail, sequências de integração e anúncios de produtos.',
            'Copy de landing pages, descrições de recursos e listagens de lojas de aplicativos.',
            'Scripts de vídeo ou convites para webinars onde o tom e o ritmo são importantes.',
          ],
        },
        howPQImplements: {
          title: 'Como o PromptQuorum implementa o Framework CRAFT',
          content: [
            '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo que inclui o Framework CRAFT como uma de suas estruturas de prompt integradas para que os usuários possam gerar conteúdo criativo de maneira consistente em muitos modelos.**',
            'Dentro do PromptQuorum, o Framework CRAFT permite que você:',
          ],
          items: [
            'Preencha os cinco campos próprios do app (Context, Role, Action, Format, Target) por meio de entradas estruturadas. Para seguir esta página, inclua você mesmo o leitor e o tom nesses campos.',
            'Aplique o mesmo prompt baseado em CRAFT a múltiplos modelos em paralelo, comparando como GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon e modelos locais respondem ao mesmo briefing criativo.',
            'Salve e reutilize modelos CRAFT para fluxos de trabalho recorrentes como "post do LinkedIn de lançamento de recurso", "caso de sucesso de cliente" ou "e-mail de contato de vendas". (Para prompts mais simples, de uma única etapa, considere o [Framework de Etapa Única](/pt/prompt-engineering/the-single-step-prompt-method).)',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'Usar CRAFT junto a outros frameworks',
          content: [
            '**Você deve combinar o Framework CRAFT com outros frameworks em seu kit de ferramentas alinhando cada um com o tipo de tarefa que melhor serve.**',
            'Um padrão prático é:',
          ],
          items: [
            'Use CRAFT para outputs criativos: posts, e-mails, scripts, landing pages.',
            'Use o [Framework APE](/pt/prompt-engineering/ape-framework) ou o [Framework SPECS](/pt/prompt-engineering/specs-framework) para outputs estruturados, listas de verificação ou especificações JSON.',
            'Use o [Framework CO-STAR](/pt/prompt-engineering/co-star-framework) ou estruturas orientadas ao raciocínio como Chain-of-Thought para análises complexas, planejamento e tarefas de comunicação com múltiplas restrições.',
          ],
        },

        craftTemplate: {
          title: 'Modelo de prompt CRAFT para copiar',
          content: [
            '**Copie as cinco linhas, substitua o texto entre colchetes e envie tudo como um único prompt.**',
          ],
          items: [
            'Contexto: Somos [oferta ou situação]. Os fatos principais são [fatos que o modelo não pode alterar].',
            'Papel: Você é [profissão ou voz].',
            'Audiência: Os leitores são [quem] e se importam com [necessidade ou problema].',
            'Formato: Entregue [tipo de texto] com [estrutura e limite de tamanho].',
            'Tom: Escreva [estilo]. Evite [palavras ou hábitos indesejados].',
          ],
        },
        craftVariants: {
          title: 'Outras versões da sigla CRAFT',
          content: [
            '**CRAFT não tem uma definição oficial única, então verifique qual versão cada guia usa.** Esta página usa Contexto, Papel, Audiência, Formato e Tom, os mesmos cinco campos da [página didática da SCAIHub](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) (em inglês).',
            'Outros guias, como um [material da Universidade de Maryland](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) (em inglês), usam o A para Action: a tarefa que o modelo deve executar. Na nossa versão, informe a tarefa no contexto ou no formato.',
          ],
        },
        howToStart: {
          title: 'Como usar o Framework CRAFT',
          numberedItems: [
            '**C—Context (Contexto): diga o objetivo e o histórico em uma ou duas frases.** Exemplo: "Responda a um cliente cuja entrega está atrasada." Não: "Me ajude com um e-mail."',
            '**R—Role (Papel): nomeie a voz com que o modelo escreve.** Exemplo: "Você lidera o suporte ao cliente e escreve com clareza."',
            '**A—Audience (Audiência): descreva o leitor e do que ele precisa.** Exemplo: "Um comprador de primeira viagem, irritado, que quer uma nova data de entrega."',
            '**F—Format (Formato): defina a forma e o tamanho do resultado.** Exemplo: "Um e-mail com assunto e no máximo 100 palavras." Se a forma for incomum, inclua um bom exemplo.',
            '**T—Tone (Tom): defina o estilo e o que evitar.** Exemplo: "Calmo e concreto, sem exclamações e sem linguagem de vendas."',
            '**Teste o prompt em alguns casos representativos antes de confiar nele.** Se um resultado falhar, ajuste o campo CRAFT responsável e teste de novo.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que significa CRAFT?', a: 'CRAFT significa Contexto, Papel (Role), Audiência, Formato e Tom. É um framework de prompt que estrutura tarefas criativas ao definir explicitamente quem escreve, para quem escreve e como deve parecer o resultado.' },
            { q: 'Quando devo usar CRAFT em vez de outros frameworks?', a: 'Use CRAFT para tarefas criativas, de marketing e de redação consciente da audiência: e-mails, posts em redes sociais, landing pages, scripts e copy de vendas. Para extração de dados estruturados ou raciocínio lógico, use APE ou SPECS.' },
            { q: 'Posso usar CRAFT com qualquer modelo de linguagem?', a: 'Sim. CRAFT funciona com GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral e qualquer outro modelo. O framework é agnóstico ao modelo.' },
            { q: 'Preciso preencher os cinco elementos CRAFT?', a: 'Para melhores resultados, sim — forneça orientação explícita sobre Contexto, Papel, Audiência, Formato e Tom. Omitir qualquer elemento deixa espaço para o modelo adivinhar e produzir outputs inconsistentes.' },
            { q: 'Qual deve ser o comprimento do meu prompt CRAFT?', a: 'Os prompts CRAFT podem ser concisos ou detalhados. Uma versão compacta pode ter 2-3 frases (uma por elemento). O comprimento não é o objetivo — a clareza e a explicitude sim.' },
            { q: 'Posso combinar CRAFT com outros frameworks?', a: 'Sim. Você pode aninhar prompts CRAFT dentro de Chain-of-Thought para outputs mais longos, ou combinar CRAFT com APE se precisar tanto de conteúdo criativo quanto de raciocínio estruturado.' },
            { q: 'O que acontece se minha tarefa não se encaixar na estrutura CRAFT?', a: 'Se sua tarefa não envolver decisões de audiência, tom ou formato, CRAFT provavelmente não é a melhor opção. Use Chain-of-Thought para raciocínio, APE para análise estruturada ou SPECS para requisitos precisos.' },
            { q: 'Como testo se meu prompt CRAFT está funcionando?', a: 'Execute seu prompt CRAFT em 3-5 exemplos representativos e compare os outputs em várias execuções. Verifique: (1) O tom corresponde ao que você especificou? (2) O formato é consistente? (3) O conteúdo se dirige à audiência correta?' },
            { q: 'O que significa CRAFT em prompt engineering?', a: 'CRAFT significa Contexto, Papel, Audiência, Formato e Tom. Esses cinco componentes trabalham juntos para estruturar tarefas de escrita criativa.' },
            { q: 'Como o framework CRAFT melhora a qualidade do prompt?', a: 'O CRAFT melhora a qualidade eliminando a vagueza. Em vez de dizer "escreva copy", você especifica exatamente quem escreve, para quem, em que estilo, em que formato. Essa explicitude reduz a ambiguidade do modelo.' },
            { q: 'Qual é a diferença entre os frameworks CRAFT e CO-STAR?', a: 'CRAFT tem cinco campos (Contexto, Papel, Audiência, Formato, Tom); CO-STAR tem seis (Contexto, Objetivo, Estilo, Tom, Audiência, Resposta). CO-STAR declara o objetivo e separa estilo de tom. CRAFT, em vez disso, pede um papel para o modelo.' },
            { q: 'O que é o método CRAFT de prompt?', a: 'Método CRAFT ou modelo CRAFT são outros nomes para o Framework CRAFT: um modelo de prompt cujas letras significam, nesta página, Contexto, Papel, Audiência, Formato e Tom. Você preenche cada campo antes de enviar o pedido.' },
            { q: 'O A de CRAFT sempre significa Audiência?', a: 'Não. Alguns guias usam o A para Action, a tarefa que o modelo deve executar. Esta página usa Audiência. Se você trabalha com uma versão com Action, descreva o leitor na linha de contexto.' },
          ],
        },
        relatedReading: {
          title: 'Leitura relacionada',
          items: [
            '[Qual framework de prompt usar?](/pt/prompt-engineering/which-prompt-framework-should-you-use): CRAFT ao lado dos outros',
            '[Framework CO-STAR](/pt/prompt-engineering/co-star-framework): seis campos com objetivo próprio',
            '[Framework APE](/pt/prompt-engineering/ape-framework): Analyze, Plan, Execute',
            '[Framework SPECS](/pt/prompt-engineering/specs-framework): para formatos de saída rígidos',
            '[5 blocos que todo prompt precisa](/pt/prompt-engineering/5-building-blocks-every-prompt-needs): a base',
          ],
        },
        sources: {
          title: 'Fontes',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): Context, Role, Audience, Format, Tone com exemplo de aula (em inglês)',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): versão com Action como A (em inglês)',
          ],
        },
      },
    },
    fr: {
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'La méthode CRAFT (framework CRAFT) est un modèle de prompt en cinq champs : Contexte, Rôle, Audience, Format et Ton. Elle convient aux textes de marketing et de communication où le lecteur et la voix comptent.',
      title: 'Le Framework CRAFT',
      intro: 'Le CRAFT Framework est une structure de prompt conçue pour générer du contenu ciblé et adapté à l\'audience en mettant l\'accent sur le Contexte, le Rôle, l\'Audience, le Format et le Ton dans une seule instruction bien formée. PromptQuorum propose une option CRAFT intégrée, mais ses cinq champs sont Context, Role, Action, Format, Target, différents de la version de cette page.',
      publishDate: '2026-03-24',
      readTime: '10 min de lecture',
      educationalLevel: 'Intermediate',
      seoTitle: 'Framework CRAFT : Contexte, Rôle, Audience 2026',
      metaDescription: 'Le framework CRAFT décompose les tâches créatives en contexte, rôle, audience, format, ton pour des résultats cohérents et conformes à la marque. GPT-6.3, Claude.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/fr/prompt-engineering/craft-framework',
        inLanguage: 'fr',
        headline: 'Le Framework CRAFT',
        description: 'Le framework CRAFT décompose les tâches créatives en contexte, rôle, audience, format, ton pour des résultats cohérents.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['Framework CRAFT', 'Frameworks de prompt', 'Prompt Engineering', 'prompts créatifs', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
      },
      sections: {
        tldr: {
          title: 'Points clés',
          isTldr: true,
          items: [
            '**Sur cette page, CRAFT signifie Context, Role, Audience, Format, Tone** : Contexte, Rôle, Audience, Format et Ton.',
            '**Utilisez-la pour les textes destinés à un public** : e-mails, publications, pages d\'atterrissage. Pour des formats de sortie stricts, voyez [SPECS](/fr/prompt-engineering/specs-framework).',
            '**Les lettres varient selon les sources :** certains guides lisent le A comme Action (la tâche) et non Audience.',
            '**Vérifiez le résultat champ par champ** sur quelques exemples avant de réutiliser le prompt.',
          ],
        },
        whatIsCRAFT: {
          title: 'Qu\'est-ce que la méthode CRAFT (framework CRAFT)',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT est un modèle de prompt pour le travail créatif et marketing qui vous oblige à préciser au nom de qui le modèle écrit, pour qui il écrit et à quoi doit ressembler le résultat final.' },
            { type: 'in-plain-terms', text: 'C\'est la différence entre dire à un rédacteur « écris quelque chose sur notre produit » et lui remettre un vrai brief. Nommez la voix, le lecteur et le format : vous obtenez un texte réutilisable plutôt qu\'un texte à réécrire entièrement.' },
          ],
          content: [
            '**Le CRAFT Framework est un modèle de prompt pour les tâches créatives et marketing qui pousse les grands modèles de langage à définir qui ils sont, pour qui ils écrivent et comment le résultat doit se présenter.** Au lieu d\'envoyer une demande vague comme \"écris un post sur notre produit\", vous définissez chaque élément CRAFT pour que GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Argon produisent du texte cohérent et réutilisable. Si vous découvrez le prompting structuré, consultez [Qu\'est-ce que le Prompt Engineering](/fr/prompt-engineering/what-is-prompt-engineering) pour les concepts fondamentaux.',
            'L\'acronyme se divise habituellement ainsi :',
          ],
          items: [
            'Contexte : informations de fond sur le produit, la situation ou la campagne.',
            'Rôle : la voix ou la perspective professionnelle que le modèle doit adopter.',
            'Audience : le lecteur cible et ses besoins ou difficultés.',
            'Format : la structure de sortie concrète, comme \"post LinkedIn\" ou \"section hero de landing page\".',
            'Ton : le style d\'écriture, du formel à conversationnel, plus les contraintes de style.',
          ],
        },
        whyCRAFTWorks: {
          title: 'Pourquoi le CRAFT Framework fonctionne pour les tâches créatives',
          content: [
            '**Le CRAFT Framework excelle pour les prompts créatifs et marketing car il encode les mêmes champs qu\'utilisent les vrais copywriters.** Quand les modèles voient un contexte, une audience et un ton explicites, ils consacrent moins d\'énergie à deviner et plus à adapter la langue à vos objectifs.',
            'Cette structure aide particulièrement quand vous :',
          ],
          items: [
            'Devez maintenir une voix de marque cohérente sur plusieurs contenus.',
            'Voulez comparer comment différents modèles traitent le même brief créatif.',
            'Travaillez en équipe où les prompts doivent être compréhensibles par des collègues non techniques.',
          ],
        },
        fiveComponents: {
          title: 'Les cinq composants CRAFT en détail',
          content: [
            '**Un bon prompt CRAFT inclut des instructions claires pour chaque composant afin que rien d\'important ne reste implicite.** Vous pouvez les formater comme des lignes étiquetées ou un paragraphe compact ; l\'essentiel est que chaque partie soit présente.',
            'Descriptions de composants typiques :',
          ],
          items: [
            'Contexte : ce qui est promu, ce qu\'il fait et les faits clés que le modèle doit respecter.',
            'Rôle : par exemple \"vous êtes un copywriter SaaS B2B\" ou \"vous êtes un senior growth marketer\".',
            'Audience : qui lira ceci, par exemple \"fondateurs techniques en startups seed\" ou \"responsables RH en grandes entreprises\".',
            'Format : l\'artefact final, comme \"fil Twitter de 5 tweets\", \"email de suivi\" ou \"intro blog d\'annonce produit\".',
            'Ton : contraintes de style, comme \"professionnel mais accessible\", \"pas de mots hype\" ou \"langage simple avec des phrases courtes\".',
          ],
        },
        badVsGoodExample: {
          title: 'Exemple : mauvais vs bon prompt CRAFT',
          content: [
            '**La différence entre un prompt créatif non structuré et un prompt basé sur CRAFT apparaît clairement sur la même tâche.** Voici un exemple simple pour un post LinkedIn sur une nouvelle fonctionnalité.',
            '**[Mauvais Prompt]**',
            '\"Écris un post LinkedIn sur notre nouvelle fonctionnalité IA.\"',
            '**[Bon Prompt]**',
            '\"Contexte : nous lançons une nouvelle fonctionnalité IA qui résume automatiquement les tickets de support de la semaine en un rapport d\'une page pour les managers. Elle s\'intègre aux outils helpdesk existants et réduit les rapports manuels. Rôle : vous êtes un copywriter SaaS B2B. Audience : les responsables support occupés dans les PME qui luttent pour avoir une vue d\'ensemble des problèmes récurrents. Format : post LinkedIn avec 3 courts paragraphes et 3 puces. Maximum 180 mots. Ton : professionnel mais conversationnel. Évitez les mots hype comme \'révolutionnaire\' ou \'game-changing\'. Terminez par un appel à l\'action clair pour réserver une démo.\"',
            'La version CRAFT fonctionne comme un mini-brief créatif : chaque modèle peut produire du texte conforme à la marque avec moins d\'essais-erreurs.',
          ],
        },
        whenToUse: {
          title: 'Quand utiliser le CRAFT Framework',
          content: [
            '**Utilisez le CRAFT Framework quand l\'audience, le format et la voix sont aussi importants que le contenu factuel.** Cela couvre la plupart des flux de travail marketing, ventes et communication.',
            'Cas d\'usage typiques :',
          ],
          items: [
            'Posts réseaux sociaux pour LinkedIn, X ou blogs d\'entreprise.',
            'Campagnes email, séquences d\'onboarding et annonces produit.',
            'Textes landing page, descriptions de fonctionnalités et annonces app store.',
            'Scripts vidéo ou invitations webinaire où le ton et le rythme importent.',
          ],
        },
        howPQImplements: {
          title: 'Comment PromptQuorum implémente le CRAFT Framework',
          content: [
            '**PromptQuorum est un outil de dispatch multi-modèles qui inclut le CRAFT Framework comme l\'une de ses structures de prompt intégrées pour que les utilisateurs génèrent du contenu créatif cohérent sur plusieurs modèles.** Quand vous choisissez l\'option CRAFT, l\'app expose des champs dédiés à sa version du framework et les assemble en un seul prompt bien formé.',
            'Dans PromptQuorum, le CRAFT Framework vous permet :',
          ],
          items: [
            'Remplir les cinq champs propres à l\'application (Context, Role, Action, Format, Target) par des entrées structurées. Pour suivre cette page, ajoutez vous-même le lecteur et le ton dans ces champs.',
            'Appliquer le même prompt CRAFT à plusieurs modèles en parallèle, comparant comment GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon et modèles locaux réagissent au même brief. (Pour les prompts plus simples, considérez le [Framework Single-Step](/fr/prompt-engineering/the-single-step-prompt-method).)',
            'Sauvegarder et réutiliser des templates CRAFT pour des workflows récurrents comme \"post LinkedIn de lancement feature\", \"case study customer success\" ou \"email outreach sales\".',
          ],
        },
        usingCRAFTWithOthers: {
          title: 'Utiliser CRAFT aux côtés d\'autres frameworks',
          content: [
            '**Combinez le CRAFT Framework avec d\'autres frameworks en alignant chacun sur le type de tâche pour lequel il excelle.** CRAFT n\'est pas une solution universelle ; il est optimisé pour le contenu où l\'audience et le ton sont centraux.',
            'Un motif pratique :',
          ],
          items: [
            'CRAFT pour les outputs créatifs : posts, emails, scripts, landing pages.',
            'Utilisez le [Framework APE](/fr/prompt-engineering/ape-framework) ou [Framework SPECS](/fr/prompt-engineering/specs-framework) pour les outputs structurés, checklists ou spécifications JSON.',
            'Utilisez le [Framework CO-STAR](/fr/prompt-engineering/co-star-framework) ou structures orientées reasoning comme Chain-of-Thought pour l\'analyse complexe, la planification et les tâches multi-contraintes.',
          ],
        },
        craftTemplate: {
          title: 'Modèle de prompt CRAFT à copier',
          content: [
            '**Copiez les cinq lignes, remplacez le texte entre crochets et envoyez le tout en un seul prompt.**',
          ],
          items: [
            'Contexte : Nous sommes [offre ou situation]. Les faits essentiels sont [faits que le modèle ne doit pas modifier].',
            'Rôle : Tu es [métier ou voix].',
            'Audience : Les lecteurs sont [qui] et se soucient de [besoin ou problème].',
            'Format : Fournis [type de texte] avec [structure et limite de longueur].',
            'Ton : Écris [style]. Évite [mots ou habitudes à proscrire].',
          ],
        },
        craftVariants: {
          title: 'Les autres versions de l\'acronyme CRAFT',
          content: [
            '**CRAFT n\'a pas de définition officielle unique : vérifiez quelle version un guide emploie.** Cette page retient Contexte, Rôle, Audience, Format et Ton, les cinq mêmes champs que la [page pédagogique de SCAIHub](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) (en anglais).',
            'D\'autres guides, comme un [document de l\'université du Maryland](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) (en anglais), lisent le A comme Action : la tâche à exécuter. Avec notre version, indiquez la tâche dans le contexte ou le format.',
          ],
        },
        howToStart: {
          title: 'Comment utiliser le CRAFT Framework',
          numberedItems: [
            '**C—Context (Contexte) : donnez l\'objectif et le cadre en une ou deux phrases.** Exemple : « Réponds à un client dont la livraison est en retard. » Et non : « Aide-moi pour un e-mail. »',
            '**R—Role (Rôle) : nommez la voix avec laquelle le modèle écrit.** Exemple : « Tu diriges le service client et tu écris simplement. »',
            '**A—Audience : décrivez le lecteur et son besoin.** Exemple : « Un premier acheteur agacé qui veut une nouvelle date de livraison. »',
            '**F—Format : fixez la forme et la longueur du résultat.** Exemple : « Un e-mail avec objet, 100 mots au maximum. » Si la forme est inhabituelle, ajoutez un bon exemple.',
            '**T—Tone (Ton) : précisez le style et ce qu\'il faut éviter.** Exemple : « Calme et concret, sans points d\'exclamation ni vocabulaire commercial. »',
            '**Testez le prompt sur quelques cas représentatifs avant de vous y fier.** Si un résultat manque la cible, modifiez le champ CRAFT en cause et recommencez.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Questions Fréquemment Posées',
          faqs: [
            { q: 'Que signifie CRAFT ?', a: 'CRAFT signifie Contexte, Rôle, Audience, Format et Ton. C\'est un framework de prompt qui structure les tâches créatives en définissant explicitement qui écrit, pour qui ils écrivent et comment le résultat doit ressembler.' },
            { q: 'Quand devrais-je utiliser CRAFT plutôt que d\'autres frameworks ?', a: 'Utilisez CRAFT pour les tâches créatives, marketing et orientées audience : emails, posts sur réseaux sociaux, landing pages, scripts et copy de vente. Pour l\'extraction de données structurées ou le raisonnement logique, utilisez APE ou SPECS à la place.' },
            { q: 'Puis-je utiliser CRAFT avec n\'importe quel modèle de langage ?', a: 'Oui. CRAFT fonctionne avec GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral et n\'importe quel autre modèle. Le framework est agnostique aux modèles ; il structure votre prompt clairement pour tout LLM.' },
            { q: 'Dois-je remplir les cinq éléments CRAFT ?', a: 'Pour les meilleurs résultats, oui — fournissez une orientation explicite sur Contexte, Rôle, Audience, Format et Ton. Omettre un élément laisse de la place au modèle pour deviner et produire des résultats incohérents. Même une phrase descriptive pour chaque élément suffit.' },
            { q: 'Quelle longueur devrait avoir mon prompt CRAFT ?', a: 'Les prompts CRAFT peuvent être concis ou détaillés. Une version compacte pourrait avoir 2–3 phrases (une par élément), tandis qu\'une version robuste pourrait s\'étendre sur un paragraphe. La longueur n\'est pas l\'objectif — la clarté et l\'explicitude sont.' },
            { q: 'Puis-je combiner CRAFT avec d\'autres frameworks ?', a: 'Oui. Vous pouvez imbriquer les prompts CRAFT dans Chain-of-Thought pour les résultats plus longs, ou combiner CRAFT avec APE si vous avez besoin à la fois de contenu créatif et de raisonnement structuré.' },
            { q: 'Et si ma tâche ne correspond pas à la structure CRAFT ?', a: 'Si votre tâche ne comporte pas de décisions d\'audience, de ton ou de format, CRAFT n\'est probablement pas le mieux adapté. Utilisez Chain-of-Thought pour le raisonnement, APE pour l\'analyse structurée ou SPECS pour les exigences précises.' },
            { q: 'Comment vérifier si mon prompt CRAFT fonctionne ?', a: 'Exécutez votre prompt CRAFT sur 3–5 exemples représentatifs et comparez les résultats sur plusieurs exécutions. Vérifiez : (1) Le ton correspond-il à ce que vous avez spécifié ? (2) Le format est-il cohérent ? (3) Le contenu s\'adresse-t-il à la bonne audience ? Si l\'un échoue, affinez l\'élément CRAFT correspondant.' },
            { q: 'Que signifie CRAFT en prompt engineering ?', a: 'CRAFT signifie Contexte, Rôle, Audience, Format et Ton. Le contexte donne le cadre, le rôle la perspective, l\'audience le lecteur, le format la structure et le ton le style.' },
            { q: 'Comment CRAFT améliore-t-il la qualité d\'un prompt ?', a: 'CRAFT réduit le flou : au lieu de « écris un texte », vous précisez qui écrit, pour qui, dans quel style et sous quelle forme. Le modèle a moins à deviner et les résultats sont plus faciles à vérifier.' },
            { q: 'Quelle est la différence entre CRAFT et CO-STAR ?', a: 'CRAFT compte cinq champs (Contexte, Rôle, Audience, Format, Ton), CO-STAR six (Contexte, Objectif, Style, Ton, Audience, Réponse). CO-STAR énonce l\'objectif et sépare le style du ton. CRAFT demande en revanche un rôle pour le modèle.' },
            { q: 'Qu\'est-ce que la méthode CRAFT pour un prompt ?', a: 'La méthode CRAFT, ou modèle CRAFT, désigne le framework CRAFT : une trame de prompt dont les lettres signifient, sur cette page, Contexte, Rôle, Audience, Format et Ton. Vous remplissez chaque champ avant d\'envoyer la demande à l\'IA.' },
            { q: 'Le A de CRAFT signifie-t-il toujours Audience ?', a: 'Non. Certains guides l\'emploient pour Action, la tâche que le modèle doit exécuter. Cette page utilise Audience. Avec une version Action, décrivez le lecteur dans la ligne de contexte.' },
          ],
        },
        relatedReading: {
          title: 'À lire aussi',
          items: [
            '[Quel framework de prompt choisir ?](/fr/prompt-engineering/which-prompt-framework-should-you-use) : CRAFT face aux autres',
            '[Framework CO-STAR](/fr/prompt-engineering/co-star-framework) : six champs avec un objectif distinct',
            '[Framework APE](/fr/prompt-engineering/ape-framework) : Analyze, Plan, Execute',
            '[Framework SPECS](/fr/prompt-engineering/specs-framework) : pour les formats de sortie stricts',
            '[Les 5 briques de tout prompt](/fr/prompt-engineering/5-building-blocks-every-prompt-needs) : les bases',
          ],
        },
        sources: {
          title: 'Sources',
          items: [
            '[SCAIHub : The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model) : Context, Role, Audience, Format, Tone avec un exemple de classe (en anglais)',
            '[University of Maryland : Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf) : version où A signifie Action (en anglais)',
          ],
        },
      },
    },
    ja: {
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'CRAFTフレームワークは、Context（背景）、Role（役割）、Audience（読み手）、Format（形式）、Tone（口調）の5項目で書くプロンプトの型です。読み手と語り口が重要なマーケティングや社内外の文章に向いています。',
      title: 'CRAFTフレームワーク',
      intro: 'CRAFTフレームワークは、コンテキスト、役割、オーディエンス、フォーマット、トーンに焦点を当てることで、ターゲットを絞った、オーディエンス対応のコンテンツを生成するためのプロンプト構造です。PromptQuorumにもCRAFTオプションがありますが、5つの項目はContext, Role, Action, Format, Targetで、このページの定義とは異なります。',
      publishDate: '2026-03-24',
      readTime: '10分で読める',
      educationalLevel: 'Intermediate',
      seoTitle: 'CRAFTフレームワーク：コンテキスト・役割 2026',
      metaDescription: 'CRAFTフレームワークはコンテキスト・役割・オーディエンス・フォーマット・トーンで創造的タスクを構成。',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/ja/prompt-engineering/craft-framework',
        inLanguage: 'ja',
        headline: 'CRAFTフレームワーク',
        description: 'CRAFTフレームワークはコンテキスト・役割・オーディエンス・フォーマット・トーンで創造的タスクを構成。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CRAFTフレームワーク', 'プロンプトフレームワーク', 'プロンプトエンジニアリング', 'creative prompts', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
      },
      sections: {
        tldr: {
          title: '重要なポイント',
          isTldr: true,
          items: [
            '**このページのCRAFTはContext、Role、Audience、Format、Toneの頭文字です。**',
            '**読み手に向けた文章に使います。**メール、SNS投稿、ランディングページなどです。出力形式を厳密に決めたい場合は[SPECS](/ja/prompt-engineering/specs-framework)を参照してください。',
            '**頭文字の意味は資料で異なります。**AをAudienceではなくAction（作業内容）とするガイドもあります。',
            '**再利用する前に、いくつかの例で項目ごとに結果を確認します。**',
          ],
        },
        whatIsCRAFT: {
          title: 'CRAFTフレームワークとは',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT は、クリエイティブ・マーケティング業務向けのプロンプトテンプレートであり、モデルが誰の声で書くのか、誰に向けて書くのか、完成物がどのような形であるべきかを明示させます。' },
            { type: 'in-plain-terms', text: 'コピーライターに「うちの製品について何か書いて」と言うのと、きちんとしたブリーフを渡すのとの違いです。声・読み手・形式を指定すれば、書き直しではなく、そのまま使える原稿が返ってきます。' },
          ],
          content: [
            '**CRAFTフレームワークは、クリエイティブおよびマーケティングタスク向けのプロンプトテンプレートです。**大規模言語モデルに対して「誰の視点から書くのか」「誰を対象に書くのか」「出力をどのような形式にするのか」を明確に指示します。「我が社の製品について書いて」といったあいまいなリクエストの代わりに、CRAFTの5つの要素を定義することで、GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Argonが一貫性のある再利用可能なコピーを生成できます。',
            'プロンプトエンジニアリングが初めての場合は、[プロンプトエンジニアリングとは何か](/ja/prompt-engineering/what-is-prompt-engineering)をご覧ください。',
            'CRAFTの各要素：',
          ],
          items: [
            'コンテキスト：製品、状況、またはキャンペーンに関する背景情報',
            '役割：モデルが採用すべき声または専門的視点（例：「あなたはB2Bマーケターです」）',
            'オーディエンス：対象読者とその課題やニーズ',
            'フォーマット：「LinkedInポスト」や「ランディングページのヒーロー文」など、具体的な出力形式',
            'トーン：公式から会話的まで、文体とスタイル制約',
          ],
        },
        whyCRAFTWorks: {
          title: 'なぜCRAFTフレームワークが有効か',
          content: [
            '**CRAFTフレームワークは、実際のコピーライターが使用するのと同じフィールドをエンコードしているため、クリエイティブおよびマーケティングプロンプトに特に有効です。**モデルが明確なコンテキスト、オーディエンス、トーンを見ると、推測に費やす努力を減らし、あなたの目標に合わせて言語を調整することに集中できます。',
            'このフレームワークが特に役立つ場面：',
          ],
          items: [
            '複数のコンテンツにわたって一貫したブランドボイスを保つ必要がある',
            '異なるモデルが同じクリエイティブブリーフにどう対応するかを比較したい',
            'プロンプトが非技術系の同僚にも理解・編集可能なチーム環境で作業している',
          ],
        },
        fiveComponents: {
          title: 'CRAFTの5つの要素を詳しく解説',
          content: [
            '**効果的なCRAFTプロンプトには、5つの要素それぞれに明確な指示が含まれています。**各要素がしっかり定義されていれば、重要な指示があいまいに残ることはありません。',
            'ラベル付きの行として、または1つのコンパクトな段落として記述できます。重要なのは、各パートが明確で編集可能であることです。',
            '典型的なコンポーネント説明：',
          ],
          items: [
            'コンテキスト：何が売られているのか、何をするのか、モデルが尊重すべき重要な事実',
            '役割：例えば「あなたはB2B SaaS コピーライターです」または「あなたはシニアグロースマーケターです」',
            'オーディエンス：「シード段階のスタートアップの技術的創業者」または「大企業のHR部長」など、具体的なターゲット',
            'フォーマット：「Twitterスレッド5ツイート」「フォローアップメール」「プロダクト発表ブログイントロ」など',
            'トーン：「プロフェッショナルで親しみやすい」「ハイプワードなし」「短い文の平易な言葉」などのスタイル指定',
          ],
        },
        badVsGoodExample: {
          title: 'サンプル：悪いプロンプト vs 良いプロンプト',
          content: [
            '**構造化されていないクリエイティブプロンプトとCRAFTベースのプロンプトの違いは、同じタスクで比較するのが最もわかりやすいです。**新機能のLinkedInポストを作成する例を見てみましょう。',
            '**[悪いプロンプト]**',
            '「我が社の新しいAI機能についてLinkedInポストを書いて」',
            '**[良いプロンプト]**',
            '「コンテキスト：新しいAI機能をリリースします。この機能は週単位のカスタマーサポートチケットを自動的に1ページのマネージャーレポートに要約します。既存のヘルプデスクツールと統合でき、手動レポート作成時間を削減します。役割：あなたはB2B SaaS コピーライターです。オーディエンス：中堅企業の忙しいカスタマーサポート部長で、継続的な問題の把握に苦労しています。フォーマット：3つの短いパラグラフと3つの箇条書きのLinkedInポスト。最大180ワード。トーン：プロフェッショナルで会話的。「革新的」や「ゲーム チェンジャー」といったハイプワードは避けてください。デモ予約のための明確なコールトゥアクションで終わります。」',
            'CRAFTバージョンはミニクリエイティブブリーフのように機能します。どのモデルもそれを受け取れば、試行錯誤を少なくしてブランド準拠のコピーを生成できます。',
          ],
        },
        whenToUse: {
          title: 'CRAFTフレームワークを使うべき場面',
          content: [
            '**オーディエンス、フォーマット、ボイスがファクト同じくらい重要なコンテンツを作成する場合、CRAFTフレームワークを使うべきです。**これは、ほとんどのマーケティング、営業、コミュニケーションワークフローに当てはまります。',
            '典型的なユースケース：',
          ],
          items: [
            'LinkedIn、X、企業ブログなどのソーシャルメディアポスト',
            'メールキャンペーン、オンボーディングシーケンス、製品発表',
            'ランディングページコピー、機能説明、アプリストア説明文',
            'トーンとペースが重要なビデオスクリプトやウェビナー招待',
          ],
        },
        howPQImplements: {
          title: 'PromptQuorumがCRAFTフレームワークを実装する方法',
          content: [
            '**PromptQuorumはマルチモデルAIディスパッチツールで、CRAFTフレームワークをビルトイン機能として提供しています。**ユーザーが多くのモデルにわたってクリエイティブコンテンツを一貫して生成できるようにするためです。PromptQuorumでCRAFTオプションを選択すると、アプリはアプリ版の専用フィールドを表示し、それらを1つの整形された正しいプロンプトに組み立てます。',
            'PromptQuorum内でのCRAFTフレームワークの活用：',
          ],
          items: [
            'アプリ独自の5項目（Context, Role, Action, Format, Target）を構造化入力で記入できます。このページの版に合わせる場合は、読み手と口調をご自身で書き加えてください',
            '同じCRAFTベースプロンプトを複数のモデルに並行適用し、GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Argon、ローカルモデルが同じクリエイティブブリーフにどう応答するかを比較します。(より単純な1ステップのプロンプトには、[シングルステップフレームワーク](/ja/prompt-engineering/the-single-step-prompt-method)を検討してください。)',
            'CRAFTテンプレートを繰り返しのワークフロー（「機能ローンチLinkedInポスト」「カスタマーサクセスケーススタディ」「営業アウトリーチメール」など）に保存して再利用できます',
          ],
        },
        usingCRAFTWithOthers: {
          title: '他のフレームワークとCRAFTを組み合わせる',
          content: [
            '**CRAFTフレームワークを他のプロンプトフレームワークと組み合わせるには、各フレームワークを最適なタスクタイプに対応させます。**CRAFTは万能ではなく、オーディエンスとトーンが中心的な役割を果たすコンテンツに最適化されています。',
            '実践的なパターン：',
          ],
          items: [
            'クリエイティブ出力（ポスト、メール、スクリプト、ランディングページ）にはCRAFTを使用します',
            '構造化された出力、チェックリスト、JSON仕様には、[APEフレームワーク](/ja/prompt-engineering/ape-framework)または[SPECSフレームワーク](/ja/prompt-engineering/specs-framework)を使用します',
            '複雑な分析、計画、マルチ制約通信には、[CO-STARフレームワーク](/ja/prompt-engineering/co-star-framework)またはChain-of-Thoughtなどの推論志向の構造を使用します',
          ],
        },
        craftTemplate: {
          title: 'コピーして使えるCRAFTプロンプトの型',
          content: [
            '**次の5行をコピーし、角括弧の部分を書き換えて、1つのプロンプトとして送ります。**',
          ],
          items: [
            '背景：私たちは[提供内容や状況]です。重要な事実は[モデルが変えてはいけない事実]です。',
            '役割：あなたは[職業や語り手]です。',
            '読み手：読むのは[どんな人]で、関心は[ニーズや課題]です。',
            '形式：[文章の種類]を[構成と長さの上限]で出力してください。',
            '口調：[文体]で書いてください。[避けたい言葉や癖]は使わないでください。',
          ],
        },
        craftVariants: {
          title: 'CRAFTの別の定義',
          content: [
            '**CRAFTに公式の統一定義はないため、ガイドがどの版を指すか確認してください。**このページは背景、役割、読み手、形式、口調を使います。[SCAIHubの教育向けページ](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model)（英語）と同じ5項目です。',
            '[メリーランド大学の資料](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf)（英語）では、AをAction（モデルに実行させる作業）としています。このページの版を使う場合は、作業内容を背景か形式に書いてください。',
          ],
        },
        howToStart: {
          title: 'CRAFTフレームワークの使い方',
          numberedItems: [
            '**C—Context（背景）：目的と状況を1〜2文で書きます。**例：「配送が遅れている顧客への返信を書いて」。「メールを手伝って」では不十分です。',
            '**R—Role（役割）：モデルがどの立場で書くかを指定します。**例：「あなたは分かりやすい文章を書くサポート責任者です。」',
            '**A—Audience（読み手）：誰が読み、何を必要としているかを書きます。**例：「初めて購入し、不満を感じていて、新しい配送日を知りたい人。」',
            '**F—Format（形式）：出力の形と長さを決めます。**例：「件名付きのメールで、本文は短く3段落。」特殊な形式なら良い例を1つ添えます。',
            '**T—Tone（口調）：文体と避ける表現を指定します。**例：「落ち着いて具体的に。感嘆符や宣伝的な表現は使わない。」',
            '**本番で使う前に、代表的な例でプロンプトを試します。**結果がずれた場合は、原因となるCRAFTの項目を直して再実行します。',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            { q: 'CRAFTは何を表していますか？', a: 'CRAFTはContext（コンテキスト）、Role（役割）、Audience（オーディエンス）、Format（フォーマット）、Tone（トーン）を表しています。誰が書いているのか、誰に書いているのか、出力がどのようであるべきかを明確に定義することで、創造的なタスクを構造化するプロンプトフレームワークです。' },
            { q: 'CRAFTを他のフレームワークの代わりに使用すべき場合は？', a: '創造的で、マーケティング指向で、オーディエンス対応の書き込みタスク用にCRAFTを使用します：メール、ソーシャルメディア投稿、ランディングページ、スクリプト、セールスコピー。構造化されたデータ抽出または論理的推論の場合は、代わりにAPEまたはSPECSを使用します。' },
            { q: 'CRAFTをどのような言語モデルでも使用できますか？', a: 'はい。CRAFTはGPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Argon、Mistral、その他すべてのモデルで機能します。フレームワークはモデルに依存しません。すべてのLLMの入力内容を明確に構造化します。' },
            { q: '5つのCRAFT要素すべてを入力する必要がありますか？', a: '最良の結果を得るには、はい——コンテキスト、役割、オーディエンス、フォーマット、トーンに対する明示的なガイダンスを提供してください。要素を削除するとモデルが推測する余地が生まれ、矛盾した出力が生じます。各要素に対して1文の説明でも十分です。' },
            { q: '自分のCRAFTプロンプトはどのくらいの長さにすべきですか？', a: 'CRAFTプロンプトは簡潔または詳細にすることができます。コンパクト版は2～3文（要素ごとに1文）ですが、堅牢な版は段落にまたがる可能性があります。長さが目標ではなく、明確さと明示性が目標です。' },
            { q: 'CRAFTを他のフレームワークと組み合わせることはできますか？', a: 'はい。より長い出力のために、CRAFTプロンプトをChain-of-Thoughtに入れ子にするか、創造的なコンテンツと構造化された推論の両方が必要な場合にCRAFTとAPEを組み合わせることができます。' },
            { q: 'CRAFTの構造に合わないタスクがある場合は？', a: 'タスクがオーディエンス、トーン、またはフォーマットの決定に関わっていない場合、CRAFTはおそらく最適な方法ではありません。論理にはChain-of-Thoughtを、構造化された分析にはAPEを、正確な要件にはSPECSを使用します。' },
            { q: 'CRAFTプロンプトが機能しているかどうかをテストするには？', a: 'CRAFTプロンプトを3～5の代表的な例で実行し、複数回の実行出力を比較します。確認：（1）トーンは指定したものと一致していますか？（2）フォーマットは一貫していますか？（3）コンテンツは適切なオーディエンスに対応していますか？何か失敗した場合、対応するCRAFT要素を改良します。' },
            { q: 'プロンプトエンジニアリングでCRAFTは何を意味しますか？', a: 'CRAFTは背景、役割、読み手、形式、口調を意味します。背景は状況、役割は書き手の立場、読み手は対象、形式は構成、口調は文体を示します。' },
            { q: 'CRAFTはプロンプトの質をどう高めますか？', a: 'CRAFTは曖昧さを減らします。「文章を書いて」ではなく、誰が、誰に向けて、どんな文体と形式で書くかを指定します。モデルが推測する部分が減り、結果を確認しやすくなります。' },
            { q: 'CRAFTとCO-STARの違いは何ですか？', a: 'CRAFTは5項目（背景、役割、読み手、形式、口調）、CO-STARは6項目（Context、Objective、Style、Tone、Audience、Response）です。CO-STARは目的を明記し、文体と口調を分けます。CRAFTはモデルの役割を指定します。' },
            { q: 'CRAFTメソッド（CRAFTモデル）とは何ですか？', a: 'CRAFTメソッドやCRAFTモデルは、CRAFTフレームワークの別の呼び方です。このページでは背景、役割、読み手、形式、口調の頭文字で、各項目を埋めてからAIに依頼します。' },
            { q: 'CRAFTのAは必ずAudienceですか？', a: 'いいえ。AをAction（実行する作業）とするガイドもあります。このページはAudienceを採用しています。Action版を使う場合は、読み手を背景の行に書いてください。' },
          ],
        },
        relatedReading: {
          title: '関連記事',
          items: [
            '[どのプロンプトフレームワークを使うべきか](/ja/prompt-engineering/which-prompt-framework-should-you-use)：CRAFTと他の型の比較',
            '[CO-STARフレームワーク](/ja/prompt-engineering/co-star-framework)：目的を独立させた6項目',
            '[APEフレームワーク](/ja/prompt-engineering/ape-framework)：Analyze、Plan、Execute',
            '[SPECSフレームワーク](/ja/prompt-engineering/specs-framework)：出力形式を厳密に決める場合',
            '[すべてのプロンプトに必要な5つの要素](/ja/prompt-engineering/5-building-blocks-every-prompt-needs)：基本',
          ],
        },
        sources: {
          title: '出典',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model)：Context、Role、Audience、Format、Toneと授業の例（英語）',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf)：AをActionとする版（英語）',
          ],
        },
      },
    },
    zh: {
      theme: 'Frameworks',
      designSkin: 'hub',
      dateModified: '2026-12-13',
      leadAnswerBlock: 'CRAFT框架是一种包含五个字段的提示词模板：背景（Context）、角色（Role）、受众（Audience）、格式（Format）和语气（Tone）。适合注重读者和表达口吻的营销与沟通类写作。',
      title: 'CRAFT框架',
      intro: 'CRAFT框架是一种提示结构，通过聚焦背景、角色、受众、格式和语气五个要素，帮助生成有针对性、因人而异的内容。PromptQuorum内置了CRAFT选项，但其五个字段是Context, Role, Action, Format, Target，与本页的版本不同。',
      publishDate: '2026-03-24',
      readTime: '阅读约10分钟',
      educationalLevel: 'Intermediate',
      seoTitle: 'CRAFT框架：背景·角色·受众 2026',
      metaDescription: 'CRAFT框架将创意任务分为背景、角色、受众、格式、语气。与GPT-6.3、Claude兼容。',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/zh/prompt-engineering/craft-framework',
        inLanguage: 'zh',
        headline: 'CRAFT框架',
        description: 'CRAFT框架将创意任务分为背景、角色、受众、格式、语气。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CRAFT框架', '提示框架', '提示工程', '创意提示', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        'proficiencyLevel': 'Intermediate',
      },
      sections: {
        tldr: {
          title: '关键要点',
          isTldr: true,
          items: [
            '**本页的CRAFT指Context、Role、Audience、Format、Tone**，即背景、角色、受众、格式和语气。',
            '**适用于面向读者的写作**，如邮件、社交帖子和落地页。需要严格的输出格式时，可参考[SPECS](/zh/prompt-engineering/specs-framework)。',
            '**不同资料对字母的解释不同：**有些指南把A解释为Action（任务），而不是受众。',
            '**重复使用提示词之前**，先用几个示例逐项检查结果。',
          ],
        },
        whatIsCRAFT: {
          title: 'CRAFT框架是什么',
          snippets: [
            { type: 'in-one-sentence', text: 'CRAFT 是一套面向创意与营销工作的提示词模板，它要求你明确模型以谁的口吻写作、写给谁看，以及成稿应当呈现为什么形式。' },
            { type: 'in-plain-terms', text: '这就好比对文案说「写点关于我们产品的东西」，和递给他一份正经的创意简报之间的差别。把口吻、读者和格式都说清楚，你拿到的是可以直接复用的文案，而不是需要推倒重写的初稿。' },
          ],
          content: [
            '**CRAFT框架是创意和营销任务的提示模板。**它让大语言模型明确：你以谁的身份写作、为谁写作、输出应该什么样子。与其发送模糊指令（如"为产品写一个帖子"），你定义每个CRAFT元素，让GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Argon生成一致、可复用的文案。',
            '如果你刚开始接触结构化提示，请阅读[什么是提示工程](/zh/prompt-engineering/what-is-prompt-engineering)了解基础概念。',
            'CRAFT的5个要素：',
          ],
          items: [
            '1. 背景：产品、情况或活动的背景信息',
            '2. 角色：模型应该采用的声音或专业视角',
            '3. 受众：目标读者及其需求或难点',
            '4. 格式：具体的输出结构（如"LinkedIn帖子"或"落地页标题文案"）',
            '5. 语气：文风和风格约束（从正式到随意）',
          ],
        },
        whyCRAFTWorks: {
          title: '为什么CRAFT框架有效',
          content: [
            '**CRAFT框架编码了专业文案撰写人员在真实文案需求中使用的相同字段。**当模型看到明确的背景、受众和语气时，它们花费更少的能量去猜测，花费更多的能量去调整语言以匹配你的目标。',
            '这个结构特别有用的情况：',
          ],
          items: [
            '1. 你需要在多个内容中保持一致的品牌声音',
            '2. 你想比较不同模型如何处理同一个创意需求',
            '3. 你在团队环境中工作，非技术同事也需要理解和编辑提示',
          ],
        },
        fiveComponents: {
          title: 'CRAFT的5个要素详解',
          content: [
            '**有效的CRAFT提示为所有5个要素提供清晰指导。**没有什么重要的信息会被留作隐含的。',
            '你可以把这些写成标签行，也可以写成一个紧凑的段落。关键是每个部分都清晰且可编辑。',
            '典型的要素描述：',
          ],
          items: [
            '1. 背景：产品是什么、做什么、模型需要遵守哪些关键事实',
            '2. 角色：例如"你是B2B SaaS文案撰写人"或"你是高级增长营销经理"',
            '3. 受众：具体的目标，如"早期创业公司的技术创始人"或"大企业的HR部长"',
            '4. 格式：最终交付物，如"5条推文的Twitter线程"、"跟进邮件"或"产品发布博客开篇"',
            '5. 语气：风格约束，如"专业但平易近人"、"不用营销术语"或"短句、简单用词"',
          ],
        },
        badVsGoodExample: {
          title: '案例：不好的提示 vs 好的提示',
          content: [
            '**非结构化提示和CRAFT提示的差异，用同一个任务对比最清楚。**以下是为新功能写LinkedIn帖子的例子。',
            '**[不好的提示]**',
            '"为我们的新AI功能写一篇LinkedIn帖子"',
            '**[好的提示]**',
            '"背景：我们发布新AI功能，自动将周度客户支持工单总结为1页经理报告。它与现有帮助台工具集成，减少手动报告工作。角色：你是B2B SaaS文案撰写人。受众：忙碌的中型企业客户支持主管，难以掌握循环出现的问题。格式：3个短段落和3个要点的LinkedIn帖子。最多180字。语气：专业但随意。避免"革命性""颠覆性"等营销术语。以预订演示的明确号召行动结束。"',
            'CRAFT版本像一个小文案需求。任何收到它的模型都能生成品牌一致的文案，试错更少。',
          ],
        },
        whenToUse: {
          title: '何时使用CRAFT框架',
          content: [
            '**当受众、格式和声音与事实内容同等重要时，使用CRAFT框架。**这涵盖大多数营销、销售和沟通工作流程。',
            '典型用途：',
          ],
          items: [
            '1. LinkedIn、X、企业博客等社交媒体帖子',
            '2. 邮件活动、新用户入门和产品发布',
            '3. 落地页文案、功能说明、应用商店描述',
            '4. 视频脚本和网络研讨会邀请（语气和节奏很重要）',
          ],
        },
        howPQImplements: {
          title: 'PromptQuorum如何实现CRAFT框架',
          content: [
            '**PromptQuorum是多模型AI分派工具，内置CRAFT框架作为提示结构选项。**这让用户在多个模型中一致地生成创意内容。选择CRAFT选项时，应用会展示其版本的专用字段，将它们组装成一个格式正确的提示。',
            'PromptQuorum中CRAFT框架的用途：',
          ],
          items: [
            '1. 通过结构化输入填写应用自带的五个字段（Context, Role, Action, Format, Target）。如需按本页版本书写，请自行在字段中写明读者和语气',
            '2. 将同一个CRAFT提示并行应用于多个模型，比较GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Argon和本地模型对同一文案需求的响应。（对于更简单的单步提示，可考虑[单步框架](/zh/prompt-engineering/the-single-step-prompt-method)。）',
            '3. 为重复工作流保存并重复使用CRAFT模板，如"功能发布LinkedIn帖子""客户成功案例"或"销售外联邮件"',
          ],
        },
        usingCRAFTWithOthers: {
          title: '将CRAFT与其他框架结合使用',
          content: [
            '**将CRAFT框架与工具箱中的其他框架结合，为每个框架分配最适合的任务类型。**CRAFT不是万能解决方案，它针对受众和语气至关重要的内容优化。',
            '实用模式：',
          ],
          items: [
            '1. 创意输出（帖子、邮件、脚本、落地页）用CRAFT',
            '2. 结构化输出、清单、JSON规范用[APE框架](/zh/prompt-engineering/ape-framework)或[SPECS框架](/zh/prompt-engineering/specs-framework)',
            '3. 复杂分析、规划和多约束通信用[CO-STAR框架](/zh/prompt-engineering/co-star-framework)或思维链推理结构',
          ],
        },
        craftTemplate: {
          title: '可复制的CRAFT提示词模板',
          content: [
            '**复制下面五行，替换方括号中的内容，作为一个提示词发送。**',
          ],
          items: [
            '背景：我们是[产品或情况]。关键事实是[模型不得改动的事实]。',
            '角色：你是[职业或口吻]。',
            '受众：读者是[什么人]，他们关心[需求或问题]。',
            '格式：输出[文本类型]，要求[结构和长度上限]。',
            '语气：以[风格]写作，避免[不想要的词语或习惯]。',
          ],
        },
        craftVariants: {
          title: 'CRAFT的其他含义版本',
          content: [
            '**CRAFT没有统一的官方定义，请先确认某篇指南采用的是哪个版本。**本页使用背景、角色、受众、格式和语气，与[SCAIHub教学页面](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model)（英文）的五个字段相同。',
            '另一些指南，例如[马里兰大学的资料](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf)（英文），把A解释为Action，即模型要执行的任务。使用本页版本时，请在背景或格式中写明任务。',
          ],
        },
        howToStart: {
          title: '如何使用CRAFT框架',
          numberedItems: [
            '**C—Context（背景）：用一两句话说明目标和情况。**例如："给一位订单延迟的客户写回复。"而不是："帮我写封邮件。"',
            '**R—Role（角色）：指定模型以什么身份写作。**例如："你是一位表达清晰的客服主管。"',
            '**A—Audience（受众）：描述读者及其需求。**例如："首次购买、有些不满、想知道新送达日期的顾客。"',
            '**F—Format（格式）：确定输出的形式和长度。**例如："带主题行的邮件，正文不超过100字。"形式较特殊时，附一个好例子。',
            '**T—Tone（语气）：设定风格和应避免的内容。**例如："冷静具体，不用感叹号，不用推销语言。"',
            '**正式依赖之前，先用几个有代表性的案例测试提示词。**结果不符时，修改对应的CRAFT字段后重新测试。',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            { q: 'CRAFT代表什么？', a: 'CRAFT代表背景、角色、受众、格式和语气。它是一个提示框架，通过明确定义谁在写作、他们为谁写作和输出应该是什么样子来结构化创意任务。' },
            { q: '我什么时候应该使用CRAFT而不是其他框架？', a: '将CRAFT用于创意、营销和面向受众的写作任务：电子邮件、社交媒体帖子、落地页、脚本和销售文案。对于结构化数据提取或逻辑推理，改为使用APE或SPECS。' },
            { q: '我可以将CRAFT与任何语言模型一起使用吗？', a: '可以。CRAFT适用于GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Argon、Mistral和任何其他模型。该框架与模型无关；它为所有LLM清晰地结构化您的提示。' },
            { q: '我必须填写所有五个CRAFT要素吗？', a: '为了获得最佳效果，是的——为背景、角色、受众、格式和语气提供明确的指导。删除任何要素会给模型留下猜测的余地，产生不一致的输出。甚至对每个元素的一句描述就足够了。' },
            { q: '我的CRAFT提示应该有多长？', a: 'CRAFT提示可以简洁或详细。紧凑版本可能是2-3句（每个要素一句），而健壮的版本可能跨越一个段落。长度不是目标——清晰和明确性才是。' },
            { q: '我可以将CRAFT与其他框架结合吗？', a: '可以。您可以将CRAFT提示嵌套在Chain-of-Thought中以获得较长的输出，或者如果需要创意内容和结构化推理，可以将CRAFT与APE结合。' },
            { q: '如果我的任务不符合CRAFT结构怎么办？', a: '如果您的任务不涉及受众、语气或格式决策，CRAFT可能不是最佳方案。改为对逻辑使用Chain-of-Thought，对结构化分析使用APE，对精确要求使用SPECS。' },
            { q: '我如何测试我的CRAFT提示是否有效？', a: '在3-5个代表性例子上运行您的CRAFT提示并比较多次运行的输出。检查：（1）语气是否与您指定的相符？（2）格式是否一致？（3）内容是否针对正确的受众？如果有任何失败，改进相应的CRAFT要素。' },
            { q: '在提示词工程中CRAFT代表什么？', a: 'CRAFT代表背景、角色、受众、格式和语气。背景提供情况，角色决定视角，受众指明读者，格式规定结构，语气确定风格。' },
            { q: 'CRAFT框架如何提升提示词质量？', a: 'CRAFT减少含糊：不再只说"写一段文案"，而是说明由谁写、写给谁、用什么风格和格式。模型需要猜测的内容更少，结果也更容易检查。' },
            { q: 'CRAFT和CO-STAR有什么区别？', a: 'CRAFT有五个字段（背景、角色、受众、格式、语气），CO-STAR有六个（背景、目标、风格、语气、受众、回应）。CO-STAR写明目标，并把风格与语气分开；CRAFT则要求为模型指定角色。' },
            { q: 'CRAFT是什么意思？CRAFT模式是什么？', a: 'CRAFT是一种提示词框架，也常被称为CRAFT模式或CRAFT方法。在本页中，五个字母代表背景、角色、受众、格式和语气；发送请求前先逐项填写。' },
            { q: 'CRAFT中的A一定是受众吗？', a: '不一定。有些指南把A用作Action，即模型要执行的任务。本页采用受众。如果使用Action版本，请在背景一行写明读者。' },
          ],
        },
        relatedReading: {
          title: '延伸阅读',
          items: [
            '[该用哪种提示词框架？](/zh/prompt-engineering/which-prompt-framework-should-you-use)：CRAFT与其他框架对比',
            '[CO-STAR框架](/zh/prompt-engineering/co-star-framework)：单列目标的六个字段',
            '[APE框架](/zh/prompt-engineering/ape-framework)：Analyze、Plan、Execute',
            '[SPECS框架](/zh/prompt-engineering/specs-framework)：适合严格的输出格式',
            '[每个提示词都需要的5个要素](/zh/prompt-engineering/5-building-blocks-every-prompt-needs)：基础知识',
          ],
        },
        sources: {
          title: '资料来源',
          items: [
            '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model)：背景、角色、受众、格式、语气及课堂示例（英文）',
            '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf)：A表示Action的版本（英文）',
          ],
        },
      },
    },
  
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    dateModified: '2026-12-13',
    leadAnswerBlock: 'CRAFT 프레임워크는 맥락(Context), 역할(Role), 대상(Audience), 형식(Format), 어조(Tone)의 다섯 항목으로 작성하는 프롬프트 템플릿입니다. 독자와 말투가 중요한 마케팅·커뮤니케이션 글에 적합합니다.',
    title: 'CRAFT 프레임워크',
    intro: 'CRAFT 프레임워크는 맥락(Context), 역할(Role), 대상(Audience), 형식(Format), 어조(Tone)에 집중하여 하나의 잘 구성된 지시문으로 특정하고 대상 인식이 높은 콘텐츠를 생산하도록 설계된 프롬프트 구조입니다. PromptQuorum에도 CRAFT 옵션이 있지만 다섯 필드는 Context, Role, Action, Format, Target이며, 이 페이지의 버전과 다릅니다.',
    publishDate: '2026-03-24',
    readTime: '9분 분량',
    educationalLevel: 'Intermediate',
    seoTitle: 'CRAFT 프레임워크: 맥락, 역할, 대상 2026',
    metaDescription: 'CRAFT 프레임워크(맥락, 역할, 대상, 형식, 어조): 5개 구조화 필드로 브랜드에 맞는 AI 카피를 작성하세요. 템플릿 및 CO-STAR 비교.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'CRAFT 프레임워크',
      description: 'CRAFT 프레임워크(맥락, 역할, 대상, 형식, 어조)의 작동 방식, 사용 시점, PromptQuorum에서 CRAFT를 기본 제공 옵션으로 제공하는 방법.',
      datePublished: '2026-03-24',
      dateModified: '2026-12-13',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/craft-framework',
      inLanguage: 'ko',
      keywords: ['CRAFT 프레임워크', '프롬프트 프레임워크', '프롬프트 엔지니어링', '창의적 프롬프트', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: '프롬프트 엔지니어링' },
        { '@type': 'Thing', name: '프롬프트 프레임워크' },
        { '@type': 'Thing', name: '대형 언어 모델' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra', url: 'https://openai.com' },
        { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5', url: 'https://www.anthropic.com' },
        { '@type': 'SoftwareApplication', name: 'Gemini 4 Argon', url: 'https://deepmind.google' },
      ],
    },
    sections: {
      tldr: {
        title: '핵심 요약',
        isTldr: true,
        items: [
          '**이 페이지의 CRAFT는 Context, Role, Audience, Format, Tone**, 즉 맥락, 역할, 대상, 형식, 어조를 뜻합니다.',
          '**독자를 향한 글에 사용하세요.** 이메일, 소셜 게시물, 랜딩 페이지 등입니다. 출력 형식을 엄격히 정해야 하면 [SPECS](/ko/prompt-engineering/specs-framework)를 참고하세요.',
          '**자료마다 글자의 뜻이 다릅니다.** 일부 가이드는 A를 대상이 아닌 Action(작업)으로 봅니다.',
          '**프롬프트를 재사용하기 전에** 몇 가지 예시로 항목별 결과를 확인하세요.',
        ],
      },
      whatIsCRAFT: {
        title: 'CRAFT 프레임워크란 무엇인가',
        snippets: [
          { type: 'in-one-sentence', text: 'CRAFT는 크리에이티브·마케팅 업무를 위한 프롬프트 템플릿으로, 모델이 누구의 목소리로, 누구를 향해 쓰는지와 완성된 결과물이 어떤 형태여야 하는지를 반드시 명시하게 합니다.' },
          { type: 'in-plain-terms', text: '카피라이터에게 "우리 제품에 대해 뭔가 써 주세요"라고 말하는 것과 제대로 된 브리프를 건네는 것의 차이입니다. 목소리와 독자, 형식을 지정하면 처음부터 다시 쓸 원고가 아니라 그대로 재사용할 수 있는 카피를 얻게 됩니다.' },
        ],
        content: [
          '**CRAFT 프레임워크는 창의적·마케팅 작업을 위한 프롬프트 템플릿으로, 대형 언어 모델이 누구의 관점에서 쓰는지, 누구를 위해 쓰는지, 결과물이 어떻게 보여야 하는지를 명시하도록 합니다.** "우리 제품에 대한 게시물을 써줘"와 같은 막연한 요청 대신, 각 CRAFT 요소를 정의하여 GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon 같은 모델이 일관성 있고 재사용 가능한 카피를 생산할 수 있도록 합니다. 구조화된 프롬프팅이 처음이라면 [프롬프트 엔지니어링이란](/ko/prompt-engineering/what-is-prompt-engineering)을 참고하세요.',
          '이 약어는 일반적으로 다음과 같이 확장됩니다:',
        ],
        items: [
          '맥락(Context): 제품, 상황 또는 캠페인에 대한 배경 정보.',
          '역할(Role): 모델이 채택해야 할 전문적 목소리 또는 관점.',
          '대상(Audience): 목표 독자와 그들의 필요 또는 고충.',
          '형식(Format): "LinkedIn 게시물" 또는 "랜딩 페이지 hero 섹션"과 같은 구체적인 결과물 구조.',
          '어조(Tone): 공식적인 것부터 대화체까지 작성 스타일과 스타일 제약.',
        ],
      },
      whyCRAFTWorks: {
        title: 'CRAFT 프레임워크가 창의적 작업에 효과적인 이유',
        content: [
          '**CRAFT 프레임워크는 창의적·마케팅 프롬프트에 잘 작동하는데, 실제 카피라이터들이 브리프에서 사용하는 것과 동일한 필드를 코드화하기 때문입니다.** 모델이 명시적인 맥락, 대상, 어조를 보면 추측에 더 적은 노력을 쓰고 언어를 목표에 맞게 조정하는 데 더 많은 노력을 기울입니다.',
          '이 구조는 특히 다음 상황에서 유용합니다:',
        ],
        items: [
          '많은 콘텐츠에 걸쳐 일관된 브랜드 목소리를 유지해야 할 때.',
          '서로 다른 모델이 동일한 창의적 브리프를 어떻게 처리하는지 비교하고 싶을 때.',
          '비기술 동료들이 이해하고 편집할 수 있는 프롬프트가 필요한 팀에서 작업할 때.',
        ],
      },
      fiveComponents: {
        title: 'CRAFT의 다섯 가지 구성 요소 상세 설명',
        content: [
          '**강력한 CRAFT 프롬프트는 중요한 것이 암묵적으로 남지 않도록 다섯 가지 구성 요소 각각에 명확한 지시를 포함합니다.** 레이블이 붙은 줄이나 간결한 단락으로 작성할 수 있으며, 중요한 것은 각 부분이 존재해야 한다는 것입니다.',
          '구성 요소의 일반적인 설명:',
        ],
        items: [
          '맥락(Context): 홍보하는 것, 그것이 하는 일, 모델이 존중해야 할 주요 사실.',
          '역할(Role): 예를 들어 "당신은 B2B SaaS 카피라이터입니다" 또는 "당신은 시니어 그로스 마케터입니다".',
          '대상(Audience): 이것을 읽을 사람, 예를 들어 "시드 단계 스타트업의 기술 창업자" 또는 "대기업의 HR 매니저".',
          '형식(Format): "5개 트윗으로 이루어진 X 스레드", "후속 이메일" 또는 "제품 발표 블로그 도입부"와 같은 최종 결과물.',
          '어조(Tone): "전문적이지만 접근하기 쉬운", "과장어 없음" 또는 "짧은 문장으로 이루어진 단순한 언어"와 같은 스타일 제약.',
        ],
      },
      badVsGoodExample: {
        title: '예시: 나쁜 CRAFT 프롬프트 vs 좋은 CRAFT 프롬프트',
        content: [
          '**비구조적 창의적 프롬프트와 CRAFT 기반 프롬프트의 차이는 같은 작업으로 가장 쉽게 볼 수 있습니다.** 다음은 새로운 기능에 대한 LinkedIn 게시물을 위한 간단한 예입니다.',
          '**[나쁜 프롬프트]**',
          '"우리의 새로운 AI 기능에 대한 LinkedIn 게시물을 써줘."',
          '**[좋은 프롬프트]**',
          '"맥락: 우리는 고객 지원 티켓을 매니저를 위해 한 페이지 보고서로 자동 요약하는 새로운 AI 기능을 출시합니다. 기존 헬프데스크 도구와 통합되며 수동 보고 시간을 줄여줍니다. 역할: 당신은 B2B SaaS 카피라이터입니다. 대상: 반복적인 문제에 대한 전체적인 시각을 확보하는 데 어려움을 겪는 중소기업의 바쁜 고객 지원 리더. 형식: 짧은 단락 3개와 글머리 기호 3개로 이루어진 LinkedIn 게시물. 최대 180단어. 어조: 전문적이지만 대화체. \'혁신적인\'이나 \'게임 체인저\'와 같은 과장어를 피하세요. 데모 예약을 위한 명확한 행동 촉구로 마무리하세요."',
          'CRAFT 버전은 미니 창의적 브리프처럼 작동합니다. 이것을 받는 모든 모델은 더 적은 시행착오로 브랜드에 맞는 카피를 생산할 수 있습니다.',
        ],
      },
      whenToUse: {
        title: 'CRAFT 프레임워크를 사용해야 할 때',
        content: [
          '**대상, 형식, 목소리가 사실적 내용만큼 중요한 콘텐츠를 만들 때 CRAFT 프레임워크를 사용해야 합니다.** 이는 대부분의 마케팅, 영업, 커뮤니케이션 워크플로우를 포함합니다.',
          '일반적인 사용 사례:',
        ],
        items: [
          'LinkedIn, X 또는 기업 블로그와 같은 플랫폼을 위한 소셜 미디어 게시물.',
          '이메일 캠페인, 온보딩 시퀀스 및 제품 발표.',
          '랜딩 페이지 카피, 기능 설명 및 앱 스토어 목록.',
          '어조와 리듬이 중요한 동영상 스크립트 또는 웨비나 초대.',
        ],
      },
      howPQImplements: {
        title: 'PromptQuorum에서 CRAFT 프레임워크를 구현하는 방법',
        content: [
          '**PromptQuorum은 사용자가 많은 모델에 걸쳐 일관성 있게 창의적 콘텐츠를 생성할 수 있도록 CRAFT 프레임워크를 기본 제공 프롬프트 구조 중 하나로 포함하는 다중 모델 AI 디스패치 도구입니다.** PromptQuorum에서 CRAFT 옵션을 선택하면, 앱이 앱 버전의 전용 필드를 표시하고 이를 하나의 잘 구성된 프롬프트로 조립합니다.',
          'PromptQuorum 내에서 CRAFT 프레임워크를 사용하면:',
        ],
        items: [
          '앱 자체의 다섯 필드(Context, Role, Action, Format, Target)를 구조화된 입력으로 채울 수 있습니다. 이 페이지의 버전을 따르려면 독자와 어조를 해당 필드에 직접 적으세요.',
          '동일한 CRAFT 기반 프롬프트를 여러 모델에 병렬로 적용하여 GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon 및 로컬 모델이 동일한 창의적 브리프에 어떻게 응답하는지 비교할 수 있습니다. (더 단순한 단일 단계 프롬프트의 경우 [단일 단계 프롬프트 방법](/ko/prompt-engineering/the-single-step-prompt-method)을 고려하세요.)',
          '"기능 출시 LinkedIn 게시물", "고객 성공 사례" 또는 "영업 아웃리치 이메일"과 같은 반복적인 워크플로우를 위해 CRAFT 템플릿을 저장하고 재사용할 수 있습니다.',
        ],
      },
      usingCRAFTWithOthers: {
        title: '다른 프레임워크와 함께 CRAFT 사용하기',
        content: [
          '**각 프레임워크를 가장 잘 처리하는 작업 유형에 맞추어 도구 세트의 다른 프레임워크와 CRAFT 프레임워크를 결합해야 합니다.** CRAFT는 만능 해결책이 아닙니다. 대상과 어조가 핵심인 콘텐츠에 최적화되어 있습니다.',
          '실용적인 패턴은:',
        ],
        items: [
          '창의적 결과물(게시물, 이메일, 스크립트, 랜딩 페이지)에는 CRAFT를 사용하세요.',
          '구조화된 결과물, 체크리스트 또는 JSON 사양에는 [APE 프레임워크](/ko/prompt-engineering/ape-framework) 또는 [SPECS 프레임워크](/ko/prompt-engineering/specs-framework)를 사용하세요.',
          '복잡한 분석, 계획 및 다중 제약 커뮤니케이션 작업에는 [CO-STAR 프레임워크](/ko/prompt-engineering/co-star-framework) 또는 Chain-of-Thought와 같은 추론 지향 구조를 사용하세요.',
        ],
      },
      craftTemplate: {
        title: '복사해서 쓰는 CRAFT 프롬프트 템플릿',
        content: [
          '**아래 다섯 줄을 복사해 대괄호 부분을 바꾼 뒤 하나의 프롬프트로 보내세요.**',
        ],
        items: [
          '맥락: 우리는 [제공하는 것 또는 상황]입니다. 핵심 사실은 [모델이 바꾸면 안 되는 사실]입니다.',
          '역할: 당신은 [직업 또는 화자]입니다.',
          '대상: 독자는 [누구]이며 [필요 또는 문제]에 관심이 있습니다.',
          '형식: [글의 종류]를 [구성과 길이 제한]으로 작성하세요.',
          '어조: [문체]로 쓰고 [원하지 않는 단어나 습관]은 피하세요.',
        ],
      },
      craftVariants: {
        title: 'CRAFT 약어의 다른 버전',
        content: [
          '**CRAFT에는 통일된 공식 정의가 없으므로 각 가이드가 어떤 버전인지 확인하세요.** 이 페이지는 맥락, 역할, 대상, 형식, 어조를 사용하며, [SCAIHub 교육 페이지](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model)(영어)의 다섯 항목과 같습니다.',
          '[메릴랜드 대학교 자료](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf)(영어) 등은 A를 Action, 즉 모델이 수행할 작업으로 씁니다. 이 페이지의 버전을 쓸 때는 작업을 맥락이나 형식에 적으세요.',
        ],
      },
      howToStart: {
        title: 'CRAFT 프레임워크 사용 방법',
        numberedItems: [
          '**C—Context(맥락): 목표와 배경을 한두 문장으로 적으세요.** 예: "배송이 늦어진 고객에게 보낼 답장을 작성해 줘." "이메일 좀 도와줘"는 부족합니다.',
          '**R—Role(역할): 모델이 어떤 목소리로 쓸지 지정하세요.** 예: "당신은 쉽게 설명하는 고객 지원 책임자입니다."',
          '**A—Audience(대상): 독자와 그에게 필요한 것을 설명하세요.** 예: "처음 구매해 불만이 있고 새 배송일을 알고 싶은 고객."',
          '**F—Format(형식): 결과물의 모양과 길이를 정하세요.** 예: "제목이 있는 이메일, 본문 100단어 이내." 형식이 특이하면 좋은 예시를 하나 덧붙이세요.',
          '**T—Tone(어조): 문체와 피할 표현을 정하세요.** 예: "차분하고 구체적으로, 느낌표와 판매 문구 없이."',
          '**실제로 사용하기 전에 대표적인 사례 몇 가지로 프롬프트를 시험하세요.** 결과가 어긋나면 원인이 된 CRAFT 항목을 고치고 다시 실행하세요.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'CRAFT는 무엇을 의미합니까?', a: 'CRAFT는 맥락(Context), 역할(Role), 대상(Audience), 형식(Format), 어조(Tone)를 의미합니다. 누가 쓰는지, 누구를 위해 쓰는지, 결과물이 어떻게 보여야 하는지를 명시적으로 정의하여 창의적 작업을 구조화하는 프롬프트 프레임워크입니다.' },
          { q: '다른 프레임워크 대신 CRAFT를 언제 사용해야 합니까?', a: '창의적, 마케팅 및 대상 인식이 높은 작업인 이메일, 소셜 미디어 게시물, 랜딩 페이지, 스크립트 및 영업 카피에 CRAFT를 사용하세요. 구조화된 데이터 추출이나 논리적 추론에는 대신 APE 또는 SPECS를 사용하세요.' },
          { q: 'CRAFT를 모든 언어 모델과 함께 사용할 수 있습니까?', a: '예. CRAFT는 GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Argon, Mistral 및 기타 모든 모델과 함께 작동합니다. 이 프레임워크는 모델에 구애받지 않으며, 모든 LLM에 대해 프롬프트를 명확하게 구조화합니다.' },
          { q: 'CRAFT의 다섯 가지 요소를 모두 채워야 합니까?', a: '최상의 결과를 위해 예, 맥락, 역할, 대상, 형식, 어조에 대한 명시적인 지침을 제공하세요. 요소를 생략하면 모델이 추측하고 일관성 없는 결과를 생산할 여지가 생깁니다. 각 요소에 대한 한 문장 설명으로도 충분합니다.' },
          { q: 'CRAFT 프롬프트는 얼마나 길어야 합니까?', a: 'CRAFT 프롬프트는 간결하거나 상세할 수 있습니다. 간결한 버전은 2-3개 문장(요소당 하나)일 수 있으며, 강력한 버전은 한 단락에 걸칠 수 있습니다. 길이가 목표가 아닙니다. 명확성과 명시성이 목표입니다.' },
          { q: 'CRAFT를 다른 프레임워크와 결합할 수 있습니까?', a: '예. 더 긴 결과물을 위해 CRAFT 프롬프트를 Chain-of-Thought 내에 중첩하거나, 창의적 콘텐츠와 구조화된 추론이 모두 필요하면 CRAFT를 APE와 결합할 수 있습니다.' },
          { q: '내 작업이 CRAFT 구조에 맞지 않으면 어떻게 합니까?', a: '작업에 대상, 어조 또는 형식 결정이 포함되지 않으면 CRAFT가 최선의 선택이 아닐 가능성이 높습니다. 추론에는 Chain-of-Thought를, 구조화된 분석에는 APE를, 정밀한 요구사항에는 SPECS를 대신 사용하세요.' },
          { q: 'CRAFT 프롬프트가 작동하는지 어떻게 테스트합니까?', a: 'CRAFT 프롬프트를 3-5개의 대표적인 예시에서 실행하고 여러 실행에 걸쳐 결과물을 비교하세요. 확인 사항: (1) 어조가 지정한 것과 일치합니까? (2) 형식이 일관성이 있습니까? (3) 콘텐츠가 올바른 대상에게 맞춰져 있습니까? 실패하면 해당 CRAFT 요소를 개선하세요.' },
          { q: '프롬프트 엔지니어링에서 CRAFT는 무엇을 의미합니까?', a: 'CRAFT는 맥락, 역할, 대상, 형식, 어조를 의미합니다. 이 다섯 가지 구성 요소는 함께 작용하여 창의적 작업을 구조화합니다. 맥락은 배경을 제공하고, 역할은 작성자의 관점을 정의하며, 대상은 독자를 식별하고, 형식은 결과물 구조를 지정하며, 어조는 작성 스타일을 설정합니다.' },
          { q: 'CRAFT 프레임워크는 프롬프트 품질을 어떻게 향상시킵니까?', a: 'CRAFT는 모호함을 제거하여 품질을 향상시킵니다. "카피를 써줘"라고 말하는 대신, 누가 쓰는지, 누구를 위해, 어떤 스타일로, 어떤 형식으로 정확하게 지정합니다. 이러한 명시성은 모델의 모호성을 줄이고 여러 실행에 걸쳐 더 일관성 있고 브랜드에 맞는 결과물을 생산합니다.' },
          { q: 'CRAFT와 CO-STAR 프레임워크의 차이점은 무엇입니까?', a: 'CRAFT는 다섯 항목(맥락, 역할, 대상, 형식, 어조), CO-STAR는 여섯 항목(맥락, 목표, 스타일, 어조, 대상, 응답)입니다. CO-STAR는 목표를 명시하고 스타일과 어조를 나누며, CRAFT는 모델의 역할을 요구합니다.' },
          { q: 'CRAFT 모델 또는 CRAFT 기법이란 무엇입니까?', a: 'CRAFT 모델이나 CRAFT 기법은 CRAFT 프레임워크의 다른 이름입니다. 이 페이지에서 각 글자는 맥락, 역할, 대상, 형식, 어조를 뜻하며, 요청을 보내기 전에 항목을 하나씩 채웁니다.' },
          { q: 'CRAFT의 A는 항상 대상(Audience)입니까?', a: '아닙니다. 일부 가이드는 모델이 수행할 작업인 Action으로 씁니다. 이 페이지는 대상을 사용합니다. Action 버전을 쓴다면 맥락 줄에 독자를 적으세요.' },
        ],
      },
      relatedReading: {
        title: '관련 글',
        items: [
          '[어떤 프롬프트 프레임워크를 써야 할까](/ko/prompt-engineering/which-prompt-framework-should-you-use): CRAFT와 다른 프레임워크 비교',
          '[CO-STAR 프레임워크](/ko/prompt-engineering/co-star-framework): 목표를 따로 둔 여섯 항목',
          '[APE 프레임워크](/ko/prompt-engineering/ape-framework): Analyze, Plan, Execute',
          '[SPECS 프레임워크](/ko/prompt-engineering/specs-framework): 엄격한 출력 형식용',
          '[모든 프롬프트에 필요한 5가지 요소](/ko/prompt-engineering/5-building-blocks-every-prompt-needs): 기본기',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[SCAIHub: The CRAFT Model](https://sites.google.com/view/scaihub/ai-prompting/prompting-frameworks/craft-model): 맥락, 역할, 대상, 형식, 어조와 수업 예시(영어)',
          '[University of Maryland: Prompting with CRAFT](https://www.umaryland.edu/media/umb/cits/o365/Prompting-with-CRAFT.pdf): A를 Action으로 쓰는 버전(영어)',
        ],
      },
    },
  },
};
