import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-en.webp',
    title: 'What Is the CO-STAR Prompt Framework?',
    dateModified: '2026-12-13',
    seoTitle: 'CO-STAR Letters Explained 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR stands for Context, Objective, Style, Tone, Audience, Response. The C is Context. Credited to GovTech Singapore; Template and example inside.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'The C in CO-STAR stands for Context. The six letters are Context, Objective, Style, Tone, Audience and Response.',
    next_refresh_due: '2027-04-17',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers and writers learning structured prompting frameworks',
    parentArticle: '/prompt-engineering/co-star-framework',
    siblingBites: ['best-llm-right-now', 'ai-model-knowledge-cutoff-dates'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'What is the CO-STAR prompt framework?',
        answer: 'CO-STAR is a six-part prompt structure for consistent LLM output: Context (background), Objective (task), Style (writing style), Tone (emotional register), Audience (who reads it), Response (output format). It helps produce targeted outputs by making every constraint explicit and reduces ambiguity in instructions.',
        bullets: [
          'C = Context: background information the LLM needs',
          'O = Objective: the specific task to complete',
          'S/T/A = Style, Tone, Audience: how and for whom to write',
          'R = Response: format (list, paragraph, JSON, etc.)',
        ],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Was ist das CO-STAR-Prompt-Framework?',
        answer: 'CO-STAR ist eine sechsteilige Prompt-Struktur für konsistente LLM-Ausgabe: Context (Hintergrund), Objective (Aufgabe), Style (Schreibstil), Tone (emotionaler Register), Audience (Leserschaft), Response (Ausgabeformat). Es produziert zielgerichtete Ausgaben, indem jede Einschränkung explizit gemacht wird und Mehrdeutigkeit in Anweisungen reduziert wird.',
        bullets: [
          'C = Context: Hintergrundinformationen, die das LLM benötigt',
          'O = Objective: die spezifische zu erledigende Aufgabe',
          'S/T/A = Style, Tone, Audience: wie und für wen geschrieben wird',
          'R = Response: Format (Liste, Absatz, JSON usw.)',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Qu\'est-ce que le framework de prompt CO-STAR ?',
        answer: 'CO-STAR est une structure de prompt en six parties pour sorties LLM cohérentes : Context (contexte), Objective (objectif), Style (style d\'écriture), Tone (registre émotionnel), Audience (lecteurs cibles), Response (format de sortie). Elle produit des sorties ciblées en rendant chaque contrainte explicite et en réduisant l\'ambiguïté des instructions.',
        bullets: [
          'C = Context : informations de contexte dont le LLM a besoin',
          'O = Objective : la tâche spécifique à accomplir',
          'S/T/A = Style, Tone, Audience : comment et pour qui écrire',
          'R = Response : format (liste, paragraphe, JSON, etc.)',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'CO-STARプロンプトフレームワークとは何ですか？',
        answer: 'CO-STARは一貫したLLM出力のための6部構成プロンプト構造です：Context（背景）、Objective（目標）、Style（文体）、Tone（感情的調子）、Audience（読者）、Response（出力形式）。すべての制約を明示してターゲット出力を生成し、指示の曖昧性を低減します。',
        bullets: [
          'C = Context：LLMが必要とする背景情報',
          'O = Objective：完了すべき具体的なタスク',
          'S/T/A = Style、Tone、Audience：どのように、誰のために書くか',
          'R = Response：形式（リスト、段落、JSONなど）',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'CO-STAR 提示框架是什么？',
        answer: 'CO-STAR 是六部分提示结构，用于一致的 LLM 输出：Context（背景）、Objective（目标）、Style（写作风格）、Tone（情感基调）、Audience（受众）、Response（输出格式）。通过明确所有约束来产生有针对性的输出，减少指示中的歧义。',
        bullets: [
          'C = Context：LLM 需要的背景信息',
          'O = Objective：要完成的具体任务',
          'S/T/A = Style、Tone、Audience：如何写以及为谁写',
          'R = Response：格式（列表、段落、JSON 等）',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR stands for Context, Objective, Style, Tone, Audience, Response — a six-component prompt structure for consistent output',
          'The framework forces you to make every assumption explicit, which reduces vague or misaligned responses from large language models',
          'CO-STAR works best for document drafting, customer-facing emails, and any task requiring a specific voice or format',
          'For simple factual lookups or one-line commands, CO-STAR adds overhead without meaningful quality gain',
        ],
      },
      body1: {
        title: 'What CO-STAR Stands For',
        content: [
          '<strong>CO-STAR is a six-part prompt structure: Context, Objective, Style, Tone, Audience, Response format. It is used to structure complex LLM prompts because it asks the writer to specify each dimension that affects output quality.</strong>',
          'The framework was developed to solve a recurring problem in prompt engineering: prompts that are technically clear but miss implicit constraints. When you write "Summarize this document," the model makes assumptions about length, formality, audience, and format. CO-STAR replaces those assumptions with explicit instructions.',
          'Each component targets a different dimension of the output. Context anchors the model in the relevant situation. Objective pins the exact deliverable. Style and Tone control the writing register. Audience calibrates vocabulary and complexity. Response specifies the structural format.',
          'CO-STAR is credited to the Data Science and AI team at GovTech Singapore, the Singapore government technology agency, and appears in its Prompt Engineering Playbook (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech overview</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook PDF</a>). It became widely known when Sheila Teo, winner of the first GovTech GPT-4 prompt engineering competition in Singapore (2023), described the framework in a Towards Data Science article.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR is a six-part prompt structure: Context, Objective, Style, Tone, Audience and Response.' },
          { type: 'plain-terms', text: 'You tell the model the situation, the task, the writing style, the mood, the reader and the shape of the answer.' },
        ],
        columns: ['Letter', 'Element', 'Purpose'],
        rows: [
          { 'Letter': 'C', 'Element': 'Context', 'Purpose': 'Background information the model needs' },
          { 'Letter': 'O', 'Element': 'Objective', 'Purpose': 'What you want the model to do' },
          { 'Letter': 'S', 'Element': 'Style', 'Purpose': 'Writing style (formal, casual, technical, etc.)' },
          { 'Letter': 'T', 'Element': 'Tone', 'Purpose': 'Emotional register (neutral, encouraging, direct)' },
          { 'Letter': 'A', 'Element': 'Audience', 'Purpose': 'Who reads the output (expert, beginner, executive)' },
          { 'Letter': 'R', 'Element': 'Response format', 'Purpose': 'Structure (bullets, paragraphs, JSON, table)' },
        ],
      },
      template: {
        title: 'CO-STAR Prompt Template and Example',
        content: [
          'Copy the block below and fill each field. The labelled headers keep background apart from the task. The example is the project-delay email.',
        ],
        codeBlock: '# CONTEXT #\nThe Q2 project is 3 weeks behind because of vendor delays.\n\n# OBJECTIVE #\nInform the team and reassure them.\n\n# STYLE #\nProfessional business writing.\n\n# TONE #\nEmpathetic, focused on solutions.\n\n# AUDIENCE #\n12 engineers with mixed seniority.\n\n# RESPONSE #\nAn email of about 150 words with a subject line.',
        items: [
          'You do not need all six every time. The [GovTech playbook](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) says to mix and match to fit the goal.',
          'Start short and refine in follow-up messages if the first answer misses.',
          'CO-STAR makes the request clearer. It does not make facts correct, so check names, numbers and claims.',
          'Local models: a [2025 arXiv preprint](https://arxiv.org/abs/2510.12637v1) reports less consistent CO-STAR results on small locally run models for tasks with constrained answers. PromptQuorum has not tested this.',
        ],
      },
      body2: {
        title: 'When CO-STAR Beats Quick Prompts',
        content: [
          'CO-STAR is not the right tool for every task. It adds the most value for document creation, customer-facing communications, formal reports, and any output where voice, format, and audience consistency matter. A CO-STAR prompt takes a few more sentences of setup, which can save correction rounds.',
          'Consider a real example. <strong>BEFORE:</strong> "Write an email to the team about the project delay." <strong>AFTER:</strong> "Context: Q2 project is 3 weeks behind schedule due to vendor delays. Objective: Inform the team and reassure them. Style: Professional. Tone: Empathetic, solution-focused. Audience: 12 engineers, varied seniority. Response: 150-word email with subject line." The CO-STAR version produces a more specific, usable first draft.',
          '<strong>For simple factual queries, code generation, or one-shot lookups, CO-STAR adds overhead without meaningful quality gain.</strong> Asking "What does the Python `zip()` function do?" does not benefit from a six-component structure. Reserve CO-STAR for tasks where the output will be read by real people in a specific context. For a deeper look at prompt patterns that pair well with CO-STAR, see the <a href="/prompt-engineering/co-star-framework" class="text-primary hover:underline">full CO-STAR prompt engineering guide</a> covering advanced examples and common failure modes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About the CO-STAR Framework',
        faqs: [
          {
            q: 'What does the C in CO-STAR stand for?',
            a: 'The C stands for Context: the background the model needs to understand the situation, such as the project, the history or the constraints. The full acronym is Context, Objective, Style, Tone, Audience, Response. The O is Objective, not "Output".',
          },
          {
            q: 'What does CO-STAR stand for, and what is the S?',
            a: 'CO-STAR stands for Context, Objective, Style, Tone, Audience and Response. The S is Style: the writing approach, such as formal, technical or the manner of a given profession. A CO-STAR prompt is simply a prompt that states these six things.',
          },
          {
            q: 'Which CO-STAR element sets format, structure and delivery constraints?',
            a: 'Response. It specifies the output format and structure, for example a bulleted list, a table, JSON, a 150-word email or a code block. Style and Tone control how the text reads; Response controls how it is delivered.',
          },
          {
            q: 'What does the Tone element define in CO-STAR?',
            a: 'Tone defines the emotional register of the response, such as empathetic, neutral, encouraging or firm. It differs from Style, which covers the writing approach (formal, technical, conversational). Setting both prevents an answer that is correct but wrongly pitched.',
          },
          {
            q: 'Which of these is not part of CO-STAR: Role, Objective, Audience or Tone?',
            a: 'Role. CO-STAR has six components: Context, Objective, Style, Tone, Audience and Response. It has no Role, Examples or Steps element; frameworks such as TRACE and RISEN include those. You can add a role line to a CO-STAR prompt, but it is not part of the acronym.',
          },
          {
            q: 'Who developed the CO-STAR framework?',
            a: 'CO-STAR is credited to the Data Science and AI team at GovTech Singapore, which features it in its Prompt Engineering Playbook. Sheila Teo, who won the first GovTech GPT-4 prompt engineering competition in 2023, later described it publicly. See the <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech overview</a>.',
          },
          {
            q: 'How does CO-STAR differ from other prompt frameworks like RISEN or TRACE?',
            a: 'CO-STAR focuses on output characteristics: style, tone, audience and format. RISEN (Role, Instructions, Steps, End goal, Narrowing) puts the weight on process and limits. TRACE, often expanded as Task, Request, Action, Context, Example, adds an example of the wanted result. Expansions vary between sources. CO-STAR lists Style and Tone as two separate fields; RISEN and TRACE in these forms do not.',
          },
          {
            q: 'What is the most important component in CO-STAR?',
            a: 'No study we know of ranks the six parts. A practical starting point is the Objective: a vague objective tends to produce a vague response, however carefully Style, Tone and Audience are set. The GovTech playbook advises being as specific as you can about the task.',
          },
          {
            q: 'Does CO-STAR work with all large language models?',
            a: 'CO-STAR is a general way of writing instructions, not a feature of one model, so you can use it with any chat model that accepts plain-language prompts. How closely a model follows the six fields differs from model to model, so check the output.',
          },
          {
            q: 'When should I skip CO-STAR entirely?',
            a: 'Skip CO-STAR for: single-line factual queries, code generation where the output format is fixed, quick data extraction, and any task where the output format is obvious from the request. See <a href="/prompt-bites/best-llm-right-now" class="text-primary hover:underline">our LLM comparison guide</a> to pair the right model with structured prompting for your use case.',
          },
          {
            q: 'Why use CO-STAR for an internal audit or other professional task?',
            a: 'It makes you write down the audit context, the exact deliverable, the register, the readers and the report format before the model answers. That gives more consistent drafts that are easier to review. It does not verify facts or replace professional judgement, and confidential data should only go to tools your organisation has approved.',
          },
          {
            q: 'Do you need all six CO-STAR parts in every prompt?',
            a: 'No. The GovTech playbook says to mix and match depending on the objective. Context and Objective give the model its background and task; add Style, Tone, Audience and Response when the result depends on them.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Full CO-STAR prompt engineering guide](/prompt-engineering/co-star-framework)',
          '[Which LLM is best right now?](/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-de.webp',
    title: 'Was ist das CO-STAR-Prompt-Framework?',
    seoTitle: 'CO-STAR Buchstaben erklärt 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR steht für Context, Objective, Style, Tone, Audience, Response. Das C steht für Context. GovTech Singapur zugeschrieben; Mit Vorlage und Beispiel.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'Das C in CO-STAR steht für Context. Die sechs Buchstaben bedeuten Context, Objective, Style, Tone, Audience und Response.',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      de: {
        question: 'Was ist das CO-STAR-Prompt-Framework?',
        answer: 'CO-STAR ist eine sechsteilige Prompt-Struktur: Context (Hintergrund), Objective (Aufgabe), Style (Schreibstil), Tone (emotionaler Register), Audience (Leserschaft), Response (Ausgabeformat). Es hilft, konsistente, zielgerichtete LLM-Ausgaben zu erzeugen, indem jede Einschränkung explizit gemacht wird.',
        bullets: [
          'C = Context: Hintergrundinformationen, die das LLM benötigt',
          'O = Objective: die spezifische zu erledigende Aufgabe',
          'S/T/A = Style, Tone, Audience: wie und für wen geschrieben wird',
          'R = Response: Format (Liste, Absatz, JSON usw.)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR steht für Context, Objective, Style, Tone, Audience, Response — eine sechskomponentige Prompt-Struktur für konsistente Ausgaben',
          'Das Framework zwingt Sie, jede Annahme explizit zu machen, was vage oder fehlerhafte Antworten von Sprachmodellen reduziert',
          'CO-STAR funktioniert am besten für Dokumenterstellung, kundengerichtete E-Mails und Aufgaben, die eine spezifische Stimme oder Format erfordern',
          'Für einfache Faktenabfragen oder einzeilige Befehle fügt CO-STAR Mehraufwand ohne wesentlichen Qualitätsgewinn hinzu',
        ],
      },
      body1: {
        title: 'Was jede CO-STAR-Komponente bewirkt',
        content: [
          '<strong>CO-STAR ist eine sechskomponentige Prompt-Struktur, die die wichtigsten Variablen abdeckt, die ein Sprachmodell braucht, um zielgerichtete, konsistente Ausgaben zu erzeugen: die Hintergrundsituation, die Aufgabe, den gewünschten Schreibstil, den emotionalen Ton, den beabsichtigten Leser und das erforderliche Ausgabeformat.</strong> Wer die Komponenten ausfüllt, lässt das Modell weniger raten.',
          'Das Framework wurde entwickelt, um ein wiederkehrendes Problem im Prompt Engineering zu lösen: Prompts, die technisch klar sind, aber implizite Einschränkungen verfehlen. Wenn Sie "Fasse dieses Dokument zusammen" schreiben, trifft das Modell Annahmen über Länge, Formalität, Leserschaft und Format. CO-STAR ersetzt diese Annahmen durch explizite Anweisungen.',
          'Jede Komponente zielt auf eine andere Dimension der Ausgabe ab. Context verankert das Modell in der relevanten Situation. Objective legt das genaue Ergebnis fest. Style und Tone steuern das Schreibregister. Audience kalibriert Vokabular und Komplexität. Response gibt das strukturelle Format an.',
          'CO-STAR wird dem Data-Science-und-KI-Team von GovTech Singapur, der Technologiebehörde der Regierung Singapurs, zugeschrieben und steht in dessen Prompt Engineering Playbook (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech-Überblick</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook als PDF</a>). Bekannt wurde es, als Sheila Teo, Siegerin des ersten GovTech-GPT-4-Prompt-Engineering-Wettbewerbs in Singapur (2023), das Framework in einem Artikel auf Towards Data Science beschrieb.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR ist eine sechsteilige Prompt-Struktur aus Context, Objective, Style, Tone, Audience und Response.' },
          { type: 'plain-terms', text: 'Sie sagen dem Modell, wie die Lage ist, was es tun soll, in welchem Stil und Ton, für wen und in welcher Form.' },
        ],
        columns: ['Komponente', 'Beantwortet die Frage', 'Beispiel'],
        rows: [
          { 'Komponente': 'Context', 'Beantwortet die Frage': 'Was ist die Situation?', 'Beispiel': 'Sie fassen einen Rechtsvertrag für einen Nicht-Juristen zusammen' },
          { 'Komponente': 'Objective', 'Beantwortet die Frage': 'Was muss erstellt werden?', 'Beispiel': 'Eine 3-Punkte-Zusammenfassung der wichtigsten Pflichten' },
          { 'Komponente': 'Style', 'Beantwortet die Frage': 'Wie soll es geschrieben werden?', 'Beispiel': 'Einfache Sprache, kein Fachjargon' },
          { 'Komponente': 'Tone', 'Beantwortet die Frage': 'Welcher emotionale Register?', 'Beispiel': 'Neutral und informativ' },
          { 'Komponente': 'Audience', 'Beantwortet die Frage': 'Wer wird das lesen?', 'Beispiel': 'Kleinunternehmer ohne Rechtshintergrund' },
          { 'Komponente': 'Response', 'Beantwortet die Frage': 'Was ist das Ausgabeformat?', 'Beispiel': 'Aufzählungsliste, max. 3 Punkte' },
        ],
      },
      template: {
        title: 'CO-STAR-Vorlage mit Beispiel',
        content: [
          'Kopieren Sie den Block und füllen Sie jedes Feld aus. Die beschrifteten Überschriften trennen den Hintergrund von der Aufgabe. Das Beispiel ist die E-Mail zur Projektverzögerung.',
        ],
        codeBlock: '# CONTEXT #\nDas Q2-Projekt liegt wegen Lieferantenverzögerungen 3 Wochen zurück.\n\n# OBJECTIVE #\nDas Team informieren und beruhigen.\n\n# STYLE #\nSachliche Geschäftssprache.\n\n# TONE #\nEmpathisch, lösungsorientiert.\n\n# AUDIENCE #\n12 Entwickler mit unterschiedlicher Erfahrung.\n\n# RESPONSE #\nE-Mail mit etwa 150 Wörtern und Betreffzeile.',
        items: [
          'Sie brauchen nicht jedes Mal alle sechs Felder. Das [GovTech-Playbook](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) rät, sie je nach Ziel zu kombinieren.',
          'Beginnen Sie knapp und verfeinern Sie in Folgenachrichten, falls die erste Antwort danebenliegt.',
          'CO-STAR macht die Anfrage klarer, aber Fakten nicht richtig. Prüfen Sie Namen, Zahlen und Aussagen.',
          'Lokale Modelle: Ein [arXiv-Preprint von 2025](https://arxiv.org/abs/2510.12637v1) berichtet bei kleinen, lokal betriebenen Modellen über weniger konsistente CO-STAR-Ergebnisse bei Aufgaben mit eng vorgegebenen Antworten. PromptQuorum hat das nicht getestet.',
        ],
      },
      body2: {
        title: 'Wann CO-STAR und wann einfachere Prompts verwenden',
        content: [
          'CO-STAR ist nicht das richtige Werkzeug für jede Aufgabe. Es bietet den größten Mehrwert bei der Dokumenterstellung, kundengerichteten Kommunikation, formellen Berichten und jeder Ausgabe, bei der Konsistenz von Stimme, Format und Leserschaft wichtig ist. Ein CO-STAR-Prompt braucht einige Sätze mehr Vorlauf, kann dafür aber Korrekturrunden sparen.',
          'Ein Beispiel. <strong>VORHER:</strong> „Schreib eine E-Mail an das Team zur Projektverzögerung." <strong>NACHHER:</strong> „Context: Das Q2-Projekt liegt wegen Lieferantenverzögerungen 3 Wochen zurück. Objective: Team informieren und beruhigen. Style: Professionell. Tone: Empathisch, lösungsorientiert. Audience: 12 Entwickler mit unterschiedlicher Erfahrung. Response: E-Mail mit 150 Wörtern und Betreffzeile." Die CO-STAR-Fassung liefert dem Modell deutlich mehr Vorgaben für den ersten Entwurf.',
          '<strong>Bei einfachen Faktenabfragen, Code-Generierung oder einmaligen Lookups fügt CO-STAR Mehraufwand ohne wesentlichen Qualitätsgewinn hinzu.</strong> Die Frage "Was macht die Python-Funktion `zip()`?" profitiert nicht von einer sechskomponentigen Struktur. Reservieren Sie CO-STAR für Aufgaben, bei denen die Ausgabe von echten Personen in einem spezifischen Kontext gelesen wird.',
          'Für einen tieferen Einblick in Prompt-Muster, die gut mit CO-STAR harmonieren, lesen Sie den <a href="/de/prompt-engineering/co-star-framework" class="text-primary hover:underline">vollständigen CO-STAR-Prompt-Engineering-Leitfaden</a> mit fortgeschrittenen Beispielen und häufigen Fehlerquellen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zum CO-STAR-Framework',
        faqs: [
          {
            q: 'Wofür steht das C in CO-STAR?',
            a: 'Das C steht für Context: den Hintergrund, den das Modell braucht, um die Situation zu verstehen, etwa Projekt, Vorgeschichte oder Rahmenbedingungen. Das vollständige Akronym lautet Context, Objective, Style, Tone, Audience, Response. Das O steht für Objective, nicht für „Output“.',
          },
          {
            q: 'Wofür steht CO-STAR und was bedeutet das S?',
            a: 'CO-STAR steht für Context, Objective, Style, Tone, Audience und Response. Das S ist Style: die Schreibweise, etwa formell, technisch oder im Stil eines Berufsbilds. Ein CO-STAR-Prompt ist ein Prompt, der diese sechs Angaben macht.',
          },
          {
            q: 'Welches CO-STAR-Element legt Format, Struktur und Ausgabevorgaben fest?',
            a: 'Response. Es bestimmt Format und Struktur der Ausgabe, zum Beispiel Aufzählung, Tabelle, JSON, eine E-Mail mit 150 Wörtern oder einen Codeblock. Style und Tone steuern, wie der Text klingt; Response steuert, wie er geliefert wird.',
          },
          {
            q: 'Was legt das Element Tone in CO-STAR fest?',
            a: 'Tone legt das emotionale Register der Antwort fest, etwa einfühlsam, neutral, ermutigend oder bestimmt. Es unterscheidet sich von Style, der den Schreibansatz beschreibt (formell, technisch, locker). Beide zusammen verhindern eine korrekte, aber im Ton verfehlte Antwort.',
          },
          {
            q: 'Welches gehört nicht zu CO-STAR: Role, Objective, Audience oder Tone?',
            a: 'Role. CO-STAR hat sechs Komponenten: Context, Objective, Style, Tone, Audience und Response. Es gibt kein Role-, Examples- oder Steps-Element; Frameworks wie TRACE und RISEN enthalten diese. Eine Rollenzeile lässt sich ergänzen, gehört aber nicht zum Akronym.',
          },
          {
            q: 'Wer hat das CO-STAR-Framework entwickelt?',
            a: 'CO-STAR wird dem Data-Science-und-KI-Team von GovTech Singapur zugeschrieben, das es in seinem Prompt Engineering Playbook führt. Sheila Teo, Siegerin des ersten GovTech-GPT-4-Prompt-Engineering-Wettbewerbs 2023, beschrieb es später öffentlich. Siehe den <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech-Überblick</a>.',
          },
          {
            q: 'Wie unterscheidet sich CO-STAR von anderen Prompt-Frameworks wie RISEN oder TRACE?',
            a: 'CO-STAR konzentriert sich auf Ausgabemerkmale: Stil, Ton, Leserschaft und Format. RISEN (Role, Instructions, Steps, End goal, Narrowing) betont Ablauf und Grenzen. TRACE, häufig als Task, Request, Action, Context, Example aufgelöst, ergänzt ein Beispiel für das gewünschte Ergebnis. Die Auflösungen variieren je nach Quelle. CO-STAR führt Style und Tone als zwei getrennte Felder; RISEN und TRACE in diesen Formen nicht.',
          },
          {
            q: 'Was ist die wichtigste Komponente in CO-STAR?',
            a: 'Uns ist keine Studie bekannt, die die sechs Teile gewichtet. Ein praktischer Einstieg ist das Objective: Ein vages Ziel führt meist zu einer vagen Antwort, wie sorgfältig Style, Tone und Audience auch gesetzt sind. Das GovTech-Playbook rät, die Aufgabe so konkret wie möglich zu formulieren.',
          },
          {
            q: 'Funktioniert CO-STAR mit allen großen Sprachmodellen?',
            a: 'CO-STAR ist eine allgemeine Art, Anweisungen zu schreiben, und kein Merkmal eines bestimmten Modells. Sie können es daher mit jedem Chatmodell nutzen, das Prompts in natürlicher Sprache annimmt. Wie genau ein Modell die sechs Felder befolgt, ist unterschiedlich; prüfen Sie also die Ausgabe.',
          },
          {
            q: 'Wann sollte ich CO-STAR komplett weglassen?',
            a: 'Lassen Sie CO-STAR weg für: einzeilige Faktenabfragen, Code-Generierung mit festem Ausgabeformat, schnelle Datenextraktion und Aufgaben, bei denen das Ausgabeformat aus der Anfrage offensichtlich ist. Welches Modell passt, zeigt unser <a href="/de/prompt-bites/best-llm-right-now" class="text-primary hover:underline">LLM-Vergleich</a>.',
          },
          {
            q: 'Warum CO-STAR für eine interne Revision oder andere Fachaufgaben nutzen?',
            a: 'Sie halten Prüfungskontext, genaues Ergebnis, Sprachebene, Leserschaft und Berichtsformat fest, bevor das Modell antwortet. So werden Entwürfe gleichmäßiger und leichter prüfbar. Fakten werden dadurch nicht verifiziert, das fachliche Urteil bleibt nötig, und vertrauliche Daten gehören nur in freigegebene Werkzeuge.',
          },
          {
            q: 'Braucht jeder Prompt alle sechs CO-STAR-Teile?',
            a: 'Nein. Das GovTech-Playbook rät, je nach Ziel zu kombinieren. Context und Objective liefern Hintergrund und Aufgabe; Style, Tone, Audience und Response ergänzen Sie, wenn das Ergebnis davon abhängt.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Anleitungen',
        items: [
          '[Ausführlicher CO-STAR-Leitfaden](/de/prompt-engineering/co-star-framework)',
          '[Welches LLM ist derzeit am besten?](/de/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-fr.webp',
    title: 'Qu\'est-ce que le framework de prompt CO-STAR ?',
    seoTitle: 'CO-STAR : sens des lettres 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR signifie Context, Objective, Style, Tone, Audience, Response. Le C désigne Context. Attribué à GovTech Singapour ; Modèle et exemple inclus.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'Le C de CO-STAR signifie Context. Les six lettres désignent Context, Objective, Style, Tone, Audience et Response.',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que le framework de prompt CO-STAR ?',
        answer: 'CO-STAR est une structure de prompt en six parties : Context (contexte), Objective (objectif), Style (style d\'écriture), Tone (registre émotionnel), Audience (lecteurs cibles), Response (format de sortie). Il aide à produire des sorties LLM cohérentes et ciblées en rendant chaque contrainte explicite.',
        bullets: [
          'C = Context : informations de contexte dont le LLM a besoin',
          'O = Objective : la tâche spécifique à accomplir',
          'S/T/A = Style, Tone, Audience : comment et pour qui écrire',
          'R = Response : format (liste, paragraphe, JSON, etc.)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR signifie Context, Objective, Style, Tone, Audience, Response — une structure de prompt à six composants pour des sorties cohérentes',
          'Le framework vous oblige à rendre chaque hypothèse explicite, ce qui réduit les réponses vagues ou mal alignées des grands modèles de langage',
          'CO-STAR est plus efficace pour la rédaction de documents, les communications client et les tâches nécessitant une voix ou un format spécifique',
          'Pour les requêtes factuelles simples ou les commandes en une ligne, CO-STAR ajoute une surcharge sans gain de qualité significatif',
        ],
      },
      body1: {
        title: 'Ce que fait chaque composant de CO-STAR',
        content: [
          '<strong>CO-STAR est une structure de prompt à six composants qui couvre les principales variables dont un modèle de langage a besoin pour produire une sortie ciblée et cohérente : la situation de fond, la tâche, le style d\'écriture souhaité, le ton émotionnel, le lecteur visé et le format de sortie requis.</strong> Remplir ces composants laisse moins de place aux suppositions du modèle.',
          'Le framework a été développé pour résoudre un problème récurrent dans l\'ingénierie des prompts : des prompts techniquement clairs mais manquant de contraintes implicites. Quand vous écrivez "Résume ce document", le modèle fait des hypothèses sur la longueur, la formalité, l\'audience et le format. CO-STAR remplace ces hypothèses par des instructions explicites.',
          'Chaque composant cible une dimension différente de la sortie. Context ancre le modèle dans la situation pertinente. Objective fixe le livrable exact. Style et Tone contrôlent le registre d\'écriture. Audience calibre le vocabulaire et la complexité. Response spécifie le format structurel.',
          'CO-STAR est attribué à l’équipe Data Science et IA de GovTech Singapour, l’agence technologique du gouvernement singapourien, et figure dans son Prompt Engineering Playbook (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">présentation GovTech</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook en PDF</a>). Il s’est fait connaître quand Sheila Teo, lauréate du premier concours de prompt engineering GPT-4 de GovTech à Singapour (2023), a décrit le framework dans un article de Towards Data Science.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR est une structure de prompt en six parties : Context, Objective, Style, Tone, Audience et Response.' },
          { type: 'plain-terms', text: 'Vous indiquez au modèle la situation, la tâche, le style, le ton, le lecteur et la forme de la réponse.' },
        ],
        columns: ['Composant', 'Question à laquelle il répond', 'Exemple'],
        rows: [
          { 'Composant': 'Context', 'Question à laquelle il répond': 'Quelle est la situation ?', 'Exemple': 'Vous résumez un contrat juridique pour un non-juriste' },
          { 'Composant': 'Objective', 'Question à laquelle il répond': 'Qu\'est-ce qui doit être produit ?', 'Exemple': 'Un résumé en 3 points des obligations clés' },
          { 'Composant': 'Style', 'Question à laquelle il répond': 'Comment doit-il être écrit ?', 'Exemple': 'Langage simple, sans jargon' },
          { 'Composant': 'Tone', 'Question à laquelle il répond': 'Quel est le registre émotionnel ?', 'Exemple': 'Neutre et informatif' },
          { 'Composant': 'Audience', 'Question à laquelle il répond': 'Qui va lire ceci ?', 'Exemple': 'Propriétaire de petite entreprise sans formation juridique' },
          { 'Composant': 'Response', 'Question à laquelle il répond': 'Quel est le format de sortie ?', 'Exemple': 'Liste à puces, max 3 éléments' },
        ],
      },
      template: {
        title: 'Modèle de prompt CO-STAR avec exemple',
        content: [
          'Copiez le bloc et remplissez chaque champ. Les titres séparent le contexte de la tâche. L’exemple reprend l’e-mail sur le retard du projet.',
        ],
        codeBlock: '# CONTEXT #\nLe projet du T2 a 3 semaines de retard à cause d’un fournisseur.\n\n# OBJECTIVE #\nInformer l’équipe et la rassurer.\n\n# STYLE #\nÉcriture professionnelle.\n\n# TONE #\nEmpathique, tourné vers les solutions.\n\n# AUDIENCE #\n12 ingénieurs d’expériences variées.\n\n# RESPONSE #\nUn e-mail d’environ 150 mots avec objet.',
        items: [
          'Les six champs ne sont pas toujours nécessaires. Le [playbook de GovTech](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) conseille de les combiner selon l’objectif.',
          'Commencez court, puis affinez par des messages de suivi si la réponse est à côté.',
          'CO-STAR rend la demande plus claire, mais ne rend pas les faits exacts : vérifiez noms, chiffres et affirmations.',
          'Modèles locaux : une [prépublication arXiv de 2025](https://arxiv.org/abs/2510.12637v1) signale des résultats CO-STAR moins réguliers avec de petits modèles exécutés en local pour des réponses contraintes. PromptQuorum ne l’a pas testé.',
        ],
      },
      body2: {
        title: 'Quand utiliser CO-STAR et quand préférer des prompts plus simples',
        content: [
          'CO-STAR n\'est pas l\'outil adapté à toutes les tâches. Il apporte le plus de valeur pour la création de documents, les communications client, les rapports formels et toute sortie nécessitant une cohérence de voix, de format et d\'audience. Un prompt CO-STAR demande quelques phrases de mise en place en plus, ce qui peut éviter des cycles de correction.',
          'Un exemple. <strong>AVANT :</strong> « Écris un e-mail à l’équipe sur le retard du projet. » <strong>APRÈS :</strong> « Context: le projet du T2 a 3 semaines de retard à cause d’un fournisseur. Objective: informer l’équipe et la rassurer. Style: professionnel. Tone: empathique, tourné vers les solutions. Audience: 12 ingénieurs d’expériences variées. Response: e-mail de 150 mots avec objet. » La version CO-STAR donne au modèle bien plus de contraintes pour le premier jet.',
          '<strong>Pour les requêtes factuelles simples, la génération de code ou les lookups ponctuels, CO-STAR ajoute une surcharge sans gain de qualité significatif.</strong> Demander "Que fait la fonction Python `zip()` ?" ne bénéficie pas d\'une structure à six composants. Réservez CO-STAR aux tâches dont la sortie sera lue par de vraies personnes dans un contexte spécifique.',
          'Pour un aperçu approfondi des patterns de prompt qui se combinent bien avec CO-STAR, consultez le <a href="/fr/prompt-engineering/co-star-framework" class="text-primary hover:underline">guide complet d\'ingénierie des prompts CO-STAR</a> couvrant des exemples avancés et les modes d\'échec courants.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le framework CO-STAR',
        faqs: [
          {
            q: 'Que signifie le C dans CO-STAR ?',
            a: 'Le C signifie Context : le contexte dont le modèle a besoin pour comprendre la situation, comme le projet, l’historique ou les contraintes. L’acronyme complet est Context, Objective, Style, Tone, Audience, Response. Le O est Objective, pas « Output ».',
          },
          {
            q: 'Que signifie CO-STAR, et à quoi correspond le S ?',
            a: 'CO-STAR signifie Context, Objective, Style, Tone, Audience et Response. Le S désigne Style : la manière d’écrire, par exemple formelle, technique ou propre à un métier. Un prompt CO-STAR est un prompt qui précise ces six points.',
          },
          {
            q: 'Quel élément de CO-STAR fixe le format, la structure et les contraintes de livraison ?',
            a: 'Response. Il précise le format et la structure de la sortie, par exemple une liste à puces, un tableau, du JSON, un e-mail de 150 mots ou un bloc de code. Style et Tone contrôlent le rendu du texte ; Response contrôle sa livraison.',
          },
          {
            q: 'Que définit l’élément Tone dans CO-STAR ?',
            a: 'Tone définit le registre émotionnel de la réponse, par exemple empathique, neutre, encourageant ou ferme. Il se distingue de Style, qui couvre l’approche d’écriture (formel, technique, conversationnel). Définir les deux évite une réponse juste mais mal calibrée.',
          },
          {
            q: 'Lequel ne fait pas partie de CO-STAR : Role, Objective, Audience ou Tone ?',
            a: 'Role. CO-STAR compte six composants : Context, Objective, Style, Tone, Audience et Response. Il n’a ni élément Role, ni Examples, ni Steps ; des frameworks comme TRACE et RISEN les incluent. Une ligne de rôle peut être ajoutée, mais ne fait pas partie de l’acronyme.',
          },
          {
            q: 'Qui a développé le framework CO-STAR ?',
            a: 'CO-STAR est attribué à l’équipe Data Science et IA de GovTech Singapour, qui le présente dans son Prompt Engineering Playbook. Sheila Teo, lauréate du premier concours de prompt engineering GPT-4 de GovTech en 2023, l’a ensuite décrit publiquement. Voir la <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">présentation GovTech</a>.',
          },
          {
            q: 'En quoi CO-STAR diffère-t-il d\'autres frameworks de prompt comme RISEN ou TRACE ?',
            a: 'CO-STAR se concentre sur les caractéristiques de la sortie : style, ton, audience et format. RISEN (Role, Instructions, Steps, End goal, Narrowing) met l’accent sur le processus et les limites. TRACE, souvent développé en Task, Request, Action, Context, Example, ajoute un exemple du résultat voulu. Ces développements varient selon les sources. CO-STAR sépare Style et Tone en deux champs ; RISEN et TRACE, sous ces formes, non.',
          },
          {
            q: 'Quel est le composant le plus important dans CO-STAR ?',
            a: 'Nous ne connaissons aucune étude qui classe les six éléments. Un bon point de départ est l’Objective : un objectif vague donne en général une réponse vague, même si Style, Tone et Audience sont soignés. Le playbook de GovTech conseille de décrire la tâche aussi précisément que possible.',
          },
          {
            q: 'CO-STAR fonctionne-t-il avec tous les grands modèles de langage ?',
            a: 'CO-STAR est une manière générale de rédiger des instructions, pas une fonction propre à un modèle. Il s’utilise avec tout modèle de chat acceptant des prompts en langage naturel. Le respect des six champs varie d’un modèle à l’autre : vérifiez la sortie.',
          },
          {
            q: 'Quand devrais-je complètement ignorer CO-STAR ?',
            a: 'Ignorez CO-STAR pour : les requêtes factuelles en une ligne, la génération de code avec un format de sortie fixe, l\'extraction rapide de données et toute tâche où le format de sortie est évident à partir de la demande. Pour choisir le modèle, voyez notre <a href="/fr/prompt-bites/best-llm-right-now" class="text-primary hover:underline">comparatif de LLM</a>.',
          },
          {
            q: 'Pourquoi utiliser CO-STAR pour un audit interne ou une autre tâche professionnelle ?',
            a: 'Il oblige à écrire le contexte de l’audit, le livrable exact, le registre, les lecteurs et le format du rapport avant la réponse. Les brouillons sont plus réguliers et plus faciles à relire. Il ne vérifie pas les faits et ne remplace pas le jugement professionnel ; les données confidentielles ne doivent aller que dans des outils approuvés.',
          },
          {
            q: 'Faut-il les six éléments CO-STAR dans chaque prompt ?',
            a: 'Non. Le playbook de GovTech conseille de les combiner selon l’objectif. Context et Objective donnent le contexte et la tâche ; ajoutez Style, Tone, Audience et Response quand le résultat en dépend.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides liés',
        items: [
          '[Guide complet du framework CO-STAR](/fr/prompt-engineering/co-star-framework)',
          '[Quel est le meilleur LLM actuellement ?](/fr/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-ja.webp',
    title: 'CO-STARプロンプトフレームワークとは？',
    seoTitle: 'CO-STAR：各文字の意味 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STARはContext、Objective、Style、Tone、Audience、Responseの略。CはContext。GovTechシンガポール発とされ、テンプレートと例も掲載。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'CO-STARのCはContext（背景）です。6文字はContext、Objective、Style、Tone、Audience、Responseを表します。',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      ja: {
        question: 'CO-STARプロンプトフレームワークとは何ですか？',
        answer: 'CO-STARは6つの部分からなるプロンプト構造です：Context（背景）、Objective（目標）、Style（文体）、Tone（感情的な調子）、Audience（読者）、Response（出力形式）。すべての制約を明示することで、一貫した目的に合ったLLM出力を生み出すのに役立ちます。',
        bullets: [
          'C = Context：LLMが必要とする背景情報',
          'O = Objective：完了すべき具体的なタスク',
          'S/T/A = Style、Tone、Audience：どのように、誰のために書くか',
          'R = Response：形式（リスト、段落、JSONなど）',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STARはContext、Objective、Style、Tone、Audience、Responseの略 — 一貫した出力のための6コンポーネントのプロンプト構造',
          'このフレームワークはすべての前提を明示することを強制し、大規模言語モデルからの曖昧または不整合な応答を減らす',
          'CO-STARは文書作成、顧客向けメール、特定の声や形式が必要なタスクに最も効果的',
          '単純な事実確認や一行コマンドの場合、CO-STARは品質向上なしにオーバーヘッドを追加するだけ',
        ],
      },
      body1: {
        title: 'CO-STARの各コンポーネントが行うこと',
        content: [
          '<strong>CO-STARは、言語モデルが目的に合った一貫した出力を生み出すために必要な主な変数をカバーする6コンポーネントのプロンプト構造です：背景状況、タスク、望ましい文体、感情的な調子、意図した読者、必要な出力形式。</strong> これらを埋めることで、モデルが推測に頼る部分が減ります。',
          'このフレームワークは、プロンプトエンジニアリングの繰り返し発生する問題を解決するために開発されました：技術的には明確だが暗黙の制約を見逃すプロンプト。「このドキュメントを要約してください」と書くと、モデルは長さ、形式、読者、フォーマットについて仮定を行います。CO-STARはそれらの仮定を明示的な指示に置き換えます。',
          'それぞれのコンポーネントは出力の異なる次元を対象にしています。Contextはモデルを関連する状況に固定します。Objectiveは正確な成果物を決定します。StyleとToneは文章のレジスターを制御します。Audienceは語彙と複雑さを調整します。Responseは構造的なフォーマットを指定します。',
          'CO-STARは、シンガポール政府のテクノロジー機関GovTech Singaporeのデータサイエンス・AIチームによるものとされ、同機関のPrompt Engineering Playbookにも掲載されています（<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTechの概要</a>、<a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook（PDF）</a>）。シンガポールで開催された初のGovTech GPT-4プロンプトエンジニアリングコンペ（2023年）の優勝者Sheila Teo氏が、Towards Data Scienceの記事でこのフレームワークを紹介して広く知られるようになりました。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STARはContext、Objective、Style、Tone、Audience、Responseの6項目でプロンプトを組み立てる型です。' },
          { type: 'plain-terms', text: '状況、やること、文体、調子、読み手、回答の形をモデルに伝えます。' },
        ],
        columns: ['コンポーネント', '答える質問', '例'],
        rows: [
          { 'コンポーネント': 'Context', '答える質問': '状況は何か？', '例': '法律の専門知識のない人のために法的契約を要約している' },
          { 'コンポーネント': 'Objective', '答える質問': '何を作成すべきか？', '例': '主要な義務の3点箇条書き要約' },
          { 'コンポーネント': 'Style', '答える質問': 'どのように書かれるべきか？', '例': '平易な言葉、専門用語なし' },
          { 'コンポーネント': 'Tone', '答える質問': '感情的な調子は何か？', '例': 'ニュートラルで情報的' },
          { 'コンポーネント': 'Audience', '答える質問': '誰がこれを読むか？', '例': '法律の背景知識のない中小企業のオーナー' },
          { 'コンポーネント': 'Response', '答える質問': '出力形式は何か？', '例': '箇条書きリスト、最大3項目' },
        ],
      },
      template: {
        title: 'CO-STARのテンプレートと記入例',
        content: [
          '下のブロックをコピーして各項目を埋めます。見出しで背景とタスクを分けます。例はプロジェクト遅延のメールです。',
        ],
        codeBlock: '# CONTEXT #\n第2四半期のプロジェクトがベンダーの遅れで3週間遅延しています。\n\n# OBJECTIVE #\nチームに状況を伝え、安心してもらう。\n\n# STYLE #\nビジネス文書の文体。\n\n# TONE #\n共感的で解決志向。\n\n# AUDIENCE #\n経験の異なるエンジニア12名。\n\n# RESPONSE #\n件名付きの150語程度のメール。',
        items: [
          '毎回6項目すべてが必要なわけではありません。[GovTechのPlaybook](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf)は、目的に応じて組み合わせるよう勧めています。',
          '最初は短く書き、回答がずれていれば追加のメッセージで調整します。',
          'CO-STARは依頼を明確にしますが、事実の正しさは保証しません。名前、数値、主張は確認してください。',
          'ローカルモデルの場合：[2025年のarXivプレプリント](https://arxiv.org/abs/2510.12637v1)は、ローカルで動かす小型モデルでは、回答の形が限定されるタスクでCO-STARの結果が安定しにくいと報告しています。PromptQuorumは検証していません。',
        ],
      },
      body2: {
        title: 'CO-STARを使う場合とよりシンプルなプロンプトを使う場合',
        content: [
          'CO-STARはすべてのタスクに適したツールではありません。文書作成、顧客向けコミュニケーション、正式なレポート、声やフォーマットや読者の一貫性が重要な出力に最も価値をもたらします。CO-STARプロンプトは準備の文がいくつか増えますが、その分、修正の往復を減らせる場合があります。',
          '具体例です。<strong>変更前：</strong>「プロジェクトの遅延についてチームにメールを書いてください。」<strong>変更後：</strong>「Context：第2四半期のプロジェクトはベンダーの遅れで3週間遅延。Objective：チームに共有し安心させる。Style：ビジネス文書。Tone：共感的で解決志向。Audience：経験の異なるエンジニア12名。Response：件名付きの150語のメール。」CO-STAR版は、最初の下書きに必要な条件をモデルに多く渡せます。',
          '<strong>単純な事実クエリ、コード生成、ワンショットのルックアップには、CO-STARは意味のある品質向上なしにオーバーヘッドを追加します。</strong> 「Pythonの`zip()`関数は何をしますか？」という質問は、6コンポーネントの構造から恩恵を受けません。CO-STARは、実際の人々が特定のコンテキストで出力を読むタスクのために取っておいてください。',
          'CO-STARとうまく組み合わさるプロンプトパターンの詳細については、高度な例と一般的な失敗モードをカバーした<a href="/ja/prompt-engineering/co-star-framework" class="text-primary hover:underline">完全なCO-STARプロンプトエンジニアリングガイド</a>をご覧ください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'CO-STARフレームワークに関するよくある質問',
        faqs: [
          {
            q: 'CO-STARのCは何の略ですか？',
            a: 'CはContext（背景）の略です。プロジェクト、経緯、制約など、モデルが状況を理解するために必要な情報を指します。正式な略称はContext、Objective、Style、Tone、Audience、Responseです。OはObjectiveであり、「Output」ではありません。',
          },
          {
            q: 'CO-STARの意味は？Sは何を指しますか？',
            a: 'CO-STARはContext、Objective、Style、Tone、Audience、Responseの頭文字です。SはStyle（文体）で、フォーマル、技術的、特定の職業らしい書き方などを指定します。CO-STARプロンプトとは、この6点を明記したプロンプトのことです。',
          },
          {
            q: 'CO-STARで形式・構造・出力条件を定める要素はどれですか？',
            a: 'Responseです。箇条書き、表、JSON、150語のメール、コードブロックなど、出力の形式と構造を指定します。StyleとToneは文章の読み味を、Responseは出力の形を決めます。',
          },
          {
            q: 'CO-STARのToneは何を定めますか？',
            a: 'Toneは回答の感情的な調子（共感的、中立、励ます、毅然としたなど）を定めます。文章の書き方（フォーマル、技術的、会話調）を表すStyleとは別物です。両方を指定すると、内容は正しくても調子が合わない回答を防げます。',
          },
          {
            q: 'Role、Objective、Audience、Toneのうち、CO-STARに含まれないものはどれですか？',
            a: 'Roleです。CO-STARの構成要素はContext、Objective、Style、Tone、Audience、Responseの6つで、Role、Examples、Stepsはありません。TRACEやRISENなどのフレームワークにはこれらが含まれます。役割の一文を足すことはできますが、略称には含まれません。',
          },
          {
            q: 'CO-STARフレームワークは誰が開発しましたか？',
            a: 'CO-STARはGovTech Singaporeのデータサイエンス・AIチームによるものとされ、同チームのPrompt Engineering Playbookで紹介されています。Sheila Teo氏は、GovTech初のGPT-4プロンプトエンジニアリングコンペ（2023年）で優勝した後、これを公に紹介しました。<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTechの概要</a>もご覧ください。',
          },
          {
            q: 'CO-STARはRISENやTRACEなどの他のプロンプトフレームワークとどう違いますか？',
            a: 'CO-STARは文体、調子、読者、形式といった出力の特性に重点を置きます。RISEN（Role、Instructions、Steps、End goal、Narrowing）は手順と制約を重視します。TRACEはTask、Request、Action、Context、Exampleと展開されることが多く、望む結果の例を加えます。展開の仕方は情報源によって異なります。CO-STARはStyleとToneを別々の項目にしていますが、上記の形のRISENとTRACEは分けていません。',
          },
          {
            q: 'CO-STARで最も重要なコンポーネントは何ですか？',
            a: '6要素の重要度を順位づけした研究は、把握している限りありません。実用的な出発点はObjectiveです。目標が曖昧だと、Style、Tone、Audienceを丁寧に指定しても回答は曖昧になりがちです。GovTechのPlaybookは、タスクをできるだけ具体的に書くよう勧めています。',
          },
          {
            q: 'CO-STARはすべての大規模言語モデルで機能しますか？',
            a: 'CO-STARは指示の書き方の一般的な型で、特定のモデルの機能ではありません。自然言語のプロンプトを受け付けるチャットモデルで使えます。6項目にどこまで忠実かはモデルによって異なるため、出力は確認してください。',
          },
          {
            q: 'CO-STARを完全にスキップすべき場合はいつですか？',
            a: 'CO-STARをスキップする場合：一行の事実クエリ、出力形式が固定されたコード生成、素早いデータ抽出、リクエストから出力形式が明白な任意のタスク。私たちの<a href="/ja/prompt-bites/best-llm-right-now" class="text-primary hover:underline">LLM比較ガイド</a>を参照して、ユースケースに合わせた構造化プロンプトに最適なモデルを組み合わせてください。',
          },
          {
            q: '内部監査などの業務でCO-STARを使うのはなぜですか？',
            a: '監査の背景、求める成果物、文体、読み手、報告形式を、回答の前に書き出すことになるためです。下書きの形がそろい、確認しやすくなります。事実の検証や専門的な判断の代わりにはならず、機密情報は組織が認めたツールにだけ入力してください。',
          },
          {
            q: '毎回CO-STARの6項目すべてが必要ですか？',
            a: 'いいえ。GovTechのPlaybookは、目的に応じて組み合わせるよう勧めています。ContextとObjectiveで背景とタスクを示し、結果が左右される場合にStyle、Tone、Audience、Responseを加えます。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[CO-STARの詳しい解説ガイド](/ja/prompt-engineering/co-star-framework)',
          '[今おすすめのLLMは？](/ja/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-pt.webp',
    title: 'O que é o framework CO-STAR para prompts?',
    seoTitle: 'CO-STAR letra por letra 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR significa Context, Objective, Style, Tone, Audience, Response. O C é Context. Atribuído à GovTech Singapura; Com modelo e exemplo.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'O C em CO-STAR significa Context. As seis letras são Context, Objective, Style, Tone, Audience e Response.',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      pt: {
        question: 'O que é o framework CO-STAR?',
        answer: 'CO-STAR é uma estrutura de prompt de 6 partes para outputs consistentes de LLM: Context (contexto), Objective (objetivo), Style (estilo de escrita), Tone (registro emocional), Audience (audiência), Response (formato de resposta). Ajuda a produzir outputs direcionados e coerentes ao tornar cada restrição explícita.',
        bullets: [
          'C = Context: informações de contexto que o LLM precisa',
          'O = Objective: a tarefa específica a ser concluída',
          'S/T/A = Style, Tone, Audience: como e para quem escrever',
          'R = Response: formato (lista, parágrafo, JSON, etc.)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR significa Context, Objective, Style, Tone, Audience, Response — uma estrutura de prompt de 6 componentes para outputs consistentes',
          'O framework força você a tornar cada suposição explícita, reduzindo respostas vagas ou desalinhadas de modelos de linguagem grandes',
          'CO-STAR funciona melhor para redação de documentos, comunicações com clientes e qualquer tarefa que exija uma voz ou formato específico',
          'Para consultas factuais simples ou comandos de uma linha, CO-STAR adiciona overhead sem ganho significativo de qualidade',
        ],
      },
      body1: {
        title: 'O que CO-STAR representa',
        content: [
          '<strong>CO-STAR é uma estrutura de prompt de 6 partes: Context, Objective, Style, Tone, Audience, Response format. Serve para estruturar prompts complexos de LLM porque obriga o escritor a especificar cada dimensão que afeta a qualidade do output.</strong>',
          'O framework foi desenvolvido para resolver um problema recorrente em prompt engineering: prompts que são tecnicamente claros, mas perdem restrições implícitas. Quando você escreve "Resuma este documento", o modelo faz suposições sobre comprimento, formalidade, audiência e formato. CO-STAR substitui essas suposições por instruções explícitas.',
          'Cada componente foca em uma dimensão diferente do output. Context ancora o modelo na situação relevante. Objective define o entregável exato. Style e Tone controlam o registro de escrita. Audience calibra vocabulário e complexidade. Response especifica o formato estrutural.',
          'O CO-STAR é atribuído à equipe de Ciência de Dados e IA da GovTech Singapura, a agência de tecnologia do governo singapuriano, e consta em seu Prompt Engineering Playbook (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">visão geral da GovTech</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook em PDF</a>). Tornou-se conhecido quando Sheila Teo, vencedora do primeiro concurso de prompt engineering com GPT-4 da GovTech em Singapura (2023), descreveu o framework em um artigo do Towards Data Science.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR é uma estrutura de prompt em seis partes: Context, Objective, Style, Tone, Audience e Response.' },
          { type: 'plain-terms', text: 'Você diz ao modelo a situação, a tarefa, o estilo, o tom, o leitor e o formato da resposta.' },
        ],
        columns: ['Letra', 'Elemento', 'Propósito'],
        rows: [
          { 'Letra': 'C', 'Elemento': 'Context', 'Propósito': 'Informações de fundo que o modelo precisa' },
          { 'Letra': 'O', 'Elemento': 'Objective', 'Propósito': 'O que você quer que o modelo faça' },
          { 'Letra': 'S', 'Elemento': 'Style', 'Propósito': 'Estilo de escrita (formal, casual, técnico, etc.)' },
          { 'Letra': 'T', 'Elemento': 'Tone', 'Propósito': 'Registro emocional (neutro, encorajador, direto)' },
          { 'Letra': 'A', 'Elemento': 'Audience', 'Propósito': 'Quem lê o output (especialista, iniciante, executivo)' },
          { 'Letra': 'R', 'Elemento': 'Response format', 'Propósito': 'Estrutura (marcadores, parágrafos, JSON, tabela)' },
        ],
      },
      template: {
        title: 'Modelo de prompt CO-STAR com exemplo',
        content: [
          'Copie o bloco e preencha cada campo. Os títulos separam o contexto da tarefa. O exemplo é o e-mail sobre o atraso do projeto.',
        ],
        codeBlock: '# CONTEXT #\nO projeto do segundo trimestre está 3 semanas atrasado por causa de um fornecedor.\n\n# OBJECTIVE #\nInformar a equipe e tranquilizá-la.\n\n# STYLE #\nEscrita profissional.\n\n# TONE #\nEmpático, focado em soluções.\n\n# AUDIENCE #\n12 engenheiros com experiências variadas.\n\n# RESPONSE #\nUm e-mail de cerca de 150 palavras com assunto.',
        items: [
          'Nem sempre os seis campos são necessários. O [playbook da GovTech](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) orienta combiná-los conforme o objetivo.',
          'Comece curto e ajuste em mensagens seguintes se a resposta errar o alvo.',
          'O CO-STAR deixa o pedido mais claro, mas não torna os fatos corretos: confira nomes, números e afirmações.',
          'Modelos locais: um [preprint do arXiv de 2025](https://arxiv.org/abs/2510.12637v1) relata resultados menos consistentes com CO-STAR em modelos pequenos executados localmente quando a resposta é muito restrita. A PromptQuorum não testou isso.',
        ],
      },
      body2: {
        title: 'Quando CO-STAR supera os prompts rápidos',
        content: [
          'CO-STAR não é a ferramenta certa para cada tarefa. Adiciona mais valor para criação de documentos, comunicações com clientes, relatórios formais e qualquer output onde voz, formato e consistência de audiência importam. Um prompt CO-STAR exige algumas frases a mais de preparação, o que pode poupar rodadas de correção.',
          'Considere um exemplo real. <strong>ANTES:</strong> "Escreva um e-mail para a equipe sobre o atraso do projeto." <strong>DEPOIS:</strong> "Context: O projeto Q2 está 3 semanas atrasado devido a atrasos do fornecedor. Objective: Informar a equipe e tranquilizá-la. Style: Profissional. Tone: Empático, focado em soluções. Audience: 12 engenheiros, senioridade variada. Response: E-mail de 150 palavras com linha de assunto." A versão CO-STAR produz um rascunho inicial mais específico e utilizável.',
          '<strong>Para consultas factuais simples, geração de código ou pesquisas pontuais, CO-STAR adiciona overhead sem ganho significativo de qualidade.</strong> Perguntar "O que faz a função `zip()` do Python?" não se beneficia de uma estrutura de 6 componentes. Reserve o CO-STAR para tarefas onde o output será lido por pessoas reais em um contexto específico. Para uma análise mais profunda de padrões de prompt que funcionam bem com CO-STAR, veja o <a href="/pt/prompt-engineering/co-star-framework" class="text-primary hover:underline">guia completo de prompt engineering CO-STAR</a> que cobre exemplos avançados e modos de falha comuns.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre o framework CO-STAR',
        faqs: [
          {
            q: 'O que significa o C em CO-STAR?',
            a: 'O C significa Context: o contexto de que o modelo precisa para entender a situação, como o projeto, o histórico ou as restrições. O acrônimo completo é Context, Objective, Style, Tone, Audience, Response. O O é Objective, não «Output».',
          },
          {
            q: 'O que significa CO-STAR e o que é o S?',
            a: 'CO-STAR significa Context, Objective, Style, Tone, Audience e Response. O S é Style: o jeito de escrever, por exemplo formal, técnico ou típico de uma profissão. Um prompt CO-STAR é um prompt que informa esses seis pontos.',
          },
          {
            q: 'Qual elemento do CO-STAR define formato, estrutura e restrições de entrega?',
            a: 'Response. Ele define o formato e a estrutura da saída, por exemplo uma lista com marcadores, uma tabela, JSON, um e-mail de 150 palavras ou um bloco de código. Style e Tone controlam como o texto soa; Response controla como ele é entregue.',
          },
          {
            q: 'O que o elemento Tone define no CO-STAR?',
            a: 'Tone define o registro emocional da resposta, como empático, neutro, motivador ou firme. Difere de Style, que cobre a abordagem de escrita (formal, técnica, conversacional). Definir os dois evita uma resposta correta, mas com o tom errado.',
          },
          {
            q: 'Qual destes não faz parte do CO-STAR: Role, Objective, Audience ou Tone?',
            a: 'Role. O CO-STAR tem seis componentes: Context, Objective, Style, Tone, Audience e Response. Não há elemento Role, Examples ou Steps; frameworks como TRACE e RISEN os incluem. Dá para acrescentar uma linha de papel, mas ela não faz parte do acrônimo.',
          },
          {
            q: 'Quem desenvolveu o framework CO-STAR?',
            a: 'O CO-STAR é atribuído à equipe de Ciência de Dados e IA da GovTech Singapura, que o apresenta em seu Prompt Engineering Playbook. Sheila Teo, vencedora do primeiro concurso de prompt engineering com GPT-4 da GovTech em 2023, o descreveu publicamente depois. Veja a <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">visão geral da GovTech</a>.',
          },
          {
            q: 'Como CO-STAR se diferencia de outros frameworks como RISEN ou TRACE?',
            a: 'O CO-STAR foca nas características da saída: estilo, tom, audiência e formato. RISEN (Role, Instructions, Steps, End goal, Narrowing) dá peso ao processo e aos limites. TRACE, muitas vezes expandido como Task, Request, Action, Context, Example, acrescenta um exemplo do resultado desejado. As expansões variam conforme a fonte. O CO-STAR separa Style e Tone em dois campos; RISEN e TRACE, nessas formas, não.',
          },
          {
            q: 'Qual é o componente mais importante no CO-STAR?',
            a: 'Não conhecemos nenhum estudo que classifique as seis partes por importância. Um ponto de partida prático é o Objective: um objetivo vago costuma gerar uma resposta vaga, por mais que Style, Tone e Audience sejam cuidados. O playbook da GovTech recomenda descrever a tarefa da forma mais específica possível.',
          },
          {
            q: 'CO-STAR funciona com todos os modelos de linguagem grandes?',
            a: 'O CO-STAR é uma forma geral de escrever instruções, não um recurso de um modelo específico, e serve com qualquer modelo de chat que aceite prompts em linguagem natural. O quanto cada modelo segue os seis campos varia, então confira a saída.',
          },
          {
            q: 'Quando devo pular completamente o CO-STAR?',
            a: 'Pule o CO-STAR para: consultas factuais de uma linha, geração de código onde o formato de output é fixo, extração rápida de dados e qualquer tarefa onde o formato de output é óbvio pela solicitação. Veja nosso <a href="/pt/prompt-bites/best-llm-right-now" class="text-primary hover:underline">guia de comparação de LLMs</a> para combinar o modelo certo com prompt engineering estruturado para seu caso de uso.',
          },
          {
            q: 'Por que usar CO-STAR em auditoria interna ou outra tarefa profissional?',
            a: 'Ele faz você registrar o contexto da auditoria, a entrega exata, o registro, os leitores e o formato do relatório antes da resposta. Os rascunhos ficam mais uniformes e fáceis de revisar. Ele não verifica fatos nem substitui o julgamento profissional, e dados confidenciais só devem ir para ferramentas aprovadas.',
          },
          {
            q: 'Todo prompt precisa das seis partes do CO-STAR?',
            a: 'Não. O playbook da GovTech orienta combiná-las conforme o objetivo. Context e Objective trazem o contexto e a tarefa; acrescente Style, Tone, Audience e Response quando o resultado depender deles.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Guia completo do framework CO-STAR](/pt/prompt-engineering/co-star-framework)',
          '[Qual é o melhor LLM agora?](/pt/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-es.webp',
    title: '¿Qué es el framework CO-STAR para prompts?',
    seoTitle: 'CO-STAR letra por letra 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR significa Context, Objective, Style, Tone, Audience, Response. La C es Context. Atribuido a GovTech Singapur; Con plantilla y ejemplo.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'La C de CO-STAR significa Context. Las seis letras son Context, Objective, Style, Tone, Audience y Response.',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      es: {
        question: '¿Qué es el framework CO-STAR?',
        answer: 'CO-STAR es una estructura de prompt de 6 partes para outputs consistentes de LLM: Context (contexto), Objective (objetivo), Style (estilo de escritura), Tone (tono emocional), Audience (audiencia), Response (formato de respuesta). Ayuda a producir outputs dirigidos y coherentes haciendo cada restricción explícita.',
        bullets: [
          'C = Context: información de contexto que el LLM necesita',
          'O = Objective: la tarea específica a completar',
          'S/T/A = Style, Tone, Audience: cómo y para quién escribir',
          'R = Response: formato (lista, párrafo, JSON, etc.)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR significa Context, Objective, Style, Tone, Audience, Response — una estructura de prompt de 6 componentes para outputs consistentes',
          'El framework te obliga a hacer cada suposición explícita, reduciendo respuestas vagas o desalineadas de modelos de lenguaje grandes',
          'CO-STAR funciona mejor para redacción de documentos, comunicaciones al cliente, y cualquier tarea que requiera una voz o formato específico',
          'Para consultas factuales simples o comandos de una línea, CO-STAR añade overhead sin ganancia significativa de calidad',
        ],
      },
      body1: {
        title: 'Qué representa CO-STAR',
        content: [
          '<strong>CO-STAR es una estructura de prompt de 6 partes: Context, Objective, Style, Tone, Audience, Response format. Sirve para estructurar prompts complejos de LLM porque obliga al escritor a especificar cada dimensión que afecta la calidad del output.</strong>',
          'El framework fue desarrollado para resolver un problema recurrente en prompt engineering: prompts que son técnicamente claros pero pierden restricciones implícitas. Cuando escribes "Resume este documento", el modelo hace suposiciones sobre largo, formalidad, audiencia y formato. CO-STAR reemplaza esas suposiciones con instrucciones explícitas.',
          'Cada componente enfoca una dimensión diferente del output. Context ancla el modelo en la situación relevante. Objective fija el entregable exacto. Style y Tone controlan el registro de escritura. Audience calibra vocabulario y complejidad. Response especifica el formato estructural.',
          'CO-STAR se atribuye al equipo de Ciencia de Datos e IA de GovTech Singapur, la agencia tecnológica del gobierno singapurense, y aparece en su Prompt Engineering Playbook (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">resumen de GovTech</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook en PDF</a>). Se hizo conocido cuando Sheila Teo, ganadora del primer concurso de prompt engineering con GPT-4 de GovTech en Singapur (2023), describió el framework en un artículo de Towards Data Science.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR es una estructura de prompt de seis partes: Context, Objective, Style, Tone, Audience y Response.' },
          { type: 'plain-terms', text: 'Le dices al modelo la situación, la tarea, el estilo, el tono, el lector y la forma de la respuesta.' },
        ],
        columns: ['Letra', 'Elemento', 'Propósito'],
        rows: [
          { 'Letra': 'C', 'Elemento': 'Context', 'Propósito': 'Información de fondo que el modelo necesita' },
          { 'Letra': 'O', 'Elemento': 'Objective', 'Propósito': 'Qué quieres que el modelo haga' },
          { 'Letra': 'S', 'Elemento': 'Style', 'Propósito': 'Estilo de escritura (formal, casual, técnico, etc.)' },
          { 'Letra': 'T', 'Elemento': 'Tone', 'Propósito': 'Registro emocional (neutral, alentador, directo)' },
          { 'Letra': 'A', 'Elemento': 'Audience', 'Propósito': 'Quién lee el output (experto, principiante, ejecutivo)' },
          { 'Letra': 'R', 'Elemento': 'Response format', 'Propósito': 'Estructura (viñetas, párrafos, JSON, tabla)' },
        ],
      },
      template: {
        title: 'Plantilla de prompt CO-STAR con ejemplo',
        content: [
          'Copia el bloque y completa cada campo. Los encabezados separan el contexto de la tarea. El ejemplo es el correo sobre el retraso del proyecto.',
        ],
        codeBlock: '# CONTEXT #\nEl proyecto del segundo trimestre lleva 3 semanas de retraso por un proveedor.\n\n# OBJECTIVE #\nInformar al equipo y tranquilizarlo.\n\n# STYLE #\nRedacción profesional.\n\n# TONE #\nEmpático, centrado en soluciones.\n\n# AUDIENCE #\n12 ingenieros con distinta experiencia.\n\n# RESPONSE #\nUn correo de unas 150 palabras con asunto.',
        items: [
          'No siempre necesitas los seis campos. El [playbook de GovTech](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) aconseja combinarlos según el objetivo.',
          'Empieza con algo breve y ajusta con mensajes de seguimiento si la respuesta falla.',
          'CO-STAR aclara la petición, pero no vuelve ciertos los datos: revisa nombres, cifras y afirmaciones.',
          'Modelos locales: un [preprint de arXiv de 2025](https://arxiv.org/abs/2510.12637v1) informa de resultados de CO-STAR menos consistentes en modelos pequeños ejecutados en local cuando la respuesta está muy acotada. PromptQuorum no lo ha probado.',
        ],
      },
      body2: {
        title: 'Cuándo CO-STAR supera los prompts rápidos',
        content: [
          'CO-STAR no es la herramienta correcta para cada tarea. Añade más valor para creación de documentos, comunicaciones al cliente, reportes formales, y cualquier output donde voz, formato y consistencia de audiencia importan. Un prompt CO-STAR requiere algunas frases más de preparación, lo que puede ahorrar rondas de corrección.',
          'Considera un ejemplo real. <strong>ANTES:</strong> "Escribe un email al equipo sobre el retraso del proyecto." <strong>DESPUÉS:</strong> "Context: El proyecto Q2 va 3 semanas atrasado por retrasos de proveedor. Objective: Informar al equipo y tranquilizarlos. Style: Profesional. Tone: Empático, enfocado en soluciones. Audience: 12 ingenieros, senioridad variada. Response: Email de 150 palabras con línea de asunto." La versión CO-STAR produce un borrador inicial más específico y usable.',
          '<strong>Para consultas factuales simples, generación de código, o lookups puntuales, CO-STAR añade overhead sin ganancia significativa de calidad.</strong> Preguntar "¿Qué hace la función `zip()` de Python?" no se beneficia de una estructura de 6 componentes. Reserva CO-STAR para tareas donde el output será leído por personas reales en un contexto específico. Para un análisis más profundo de patrones de prompt que funcionan bien con CO-STAR, ve la <a href="/es/prompt-engineering/co-star-framework" class="text-primary hover:underline">guía completa de prompt engineering CO-STAR</a> que cubre ejemplos avanzados y modos de fallo comunes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre el framework CO-STAR',
        faqs: [
          {
            q: '¿Qué significa la C en CO-STAR?',
            a: 'La C significa Context: el contexto que el modelo necesita para entender la situación, como el proyecto, los antecedentes o las restricciones. El acrónimo completo es Context, Objective, Style, Tone, Audience, Response. La O es Objective, no «Output».',
          },
          {
            q: '¿Qué significa CO-STAR y qué es la S?',
            a: 'CO-STAR significa Context, Objective, Style, Tone, Audience y Response. La S es Style: la forma de escribir, por ejemplo formal, técnica o propia de una profesión. Un prompt CO-STAR es un prompt que indica esas seis cosas.',
          },
          {
            q: '¿Qué elemento de CO-STAR fija el formato, la estructura y las restricciones de entrega?',
            a: 'Response. Define el formato y la estructura de la salida, por ejemplo una lista con viñetas, una tabla, JSON, un correo de 150 palabras o un bloque de código. Style y Tone controlan cómo se lee el texto; Response controla cómo se entrega.',
          },
          {
            q: '¿Qué define el elemento Tone en CO-STAR?',
            a: 'Tone define el registro emocional de la respuesta, como empático, neutral, motivador o firme. Se diferencia de Style, que cubre el enfoque de escritura (formal, técnico, conversacional). Definir ambos evita una respuesta correcta pero con el tono equivocado.',
          },
          {
            q: '¿Cuál no forma parte de CO-STAR: Role, Objective, Audience o Tone?',
            a: 'Role. CO-STAR tiene seis componentes: Context, Objective, Style, Tone, Audience y Response. No incluye Role, Examples ni Steps; frameworks como TRACE y RISEN sí los incluyen. Se puede añadir una línea de rol, pero no forma parte del acrónimo.',
          },
          {
            q: '¿Quién desarrolló el framework CO-STAR?',
            a: 'CO-STAR se atribuye al equipo de Ciencia de Datos e IA de GovTech Singapur, que lo incluye en su Prompt Engineering Playbook. Sheila Teo, ganadora del primer concurso de prompt engineering con GPT-4 de GovTech en 2023, lo describió después públicamente. Consulta el <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">resumen de GovTech</a>.',
          },
          {
            q: '¿Cómo se diferencia CO-STAR de otros frameworks como RISEN o TRACE?',
            a: 'CO-STAR se centra en las características de la salida: estilo, tono, audiencia y formato. RISEN (Role, Instructions, Steps, End goal, Narrowing) da peso al proceso y a los límites. TRACE, que suele desarrollarse como Task, Request, Action, Context, Example, añade un ejemplo del resultado deseado. Los desarrollos varían según la fuente. CO-STAR separa Style y Tone en dos campos; RISEN y TRACE, en estas formas, no.',
          },
          {
            q: '¿Cuál es el componente más importante en CO-STAR?',
            a: 'No conocemos ningún estudio que ordene las seis partes por importancia. Un punto de partida práctico es el Objective: un objetivo vago suele dar una respuesta vaga, por mucho que se cuiden Style, Tone y Audience. El playbook de GovTech aconseja describir la tarea con la mayor precisión posible.',
          },
          {
            q: '¿Funciona CO-STAR con todos los modelos de lenguaje grandes?',
            a: 'CO-STAR es una forma general de redactar instrucciones, no una función de un modelo concreto, así que sirve con cualquier modelo de chat que acepte prompts en lenguaje natural. El grado en que sigue los seis campos varía según el modelo: revisa la salida.',
          },
          {
            q: '¿Cuándo debería omitir completamente CO-STAR?',
            a: 'Omite CO-STAR para: consultas factuales de una línea, generación de código donde el formato de output es fijo, extracción rápida de datos, y cualquier tarea donde el formato de output es obvio a partir de la solicitud. Ve nuestra <a href="/es/prompt-bites/best-llm-right-now" class="text-primary hover:underline">guía de comparación de LLMs</a> para emparejar el modelo correcto con prompt engineering estructurado para tu caso de uso.',
          },
          {
            q: '¿Por qué usar CO-STAR en una auditoría interna u otra tarea profesional?',
            a: 'Obliga a escribir el contexto de la auditoría, el entregable exacto, el registro, los lectores y el formato del informe antes de que el modelo responda. Los borradores salen más uniformes y fáciles de revisar. No verifica los datos ni sustituye el criterio profesional, y la información confidencial solo debe ir a herramientas aprobadas.',
          },
          {
            q: '¿Hacen falta las seis partes de CO-STAR en cada prompt?',
            a: 'No. El playbook de GovTech aconseja combinarlas según el objetivo. Context y Objective aportan el contexto y la tarea; añade Style, Tone, Audience y Response cuando el resultado dependa de ellos.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Guía completa del framework CO-STAR](/es/prompt-engineering/co-star-framework)',
          '[¿Cuál es el mejor LLM ahora?](/es/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-zh.webp',
    title: 'CO-STAR 提示框架是什么？',
    seoTitle: 'CO-STAR：每个字母的含义 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR 即 Context、Objective、Style、Tone、Audience、Response。C 代表 Context。相传出自新加坡 GovTech，附模板和示例。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'CO-STAR 中的 C 代表 Context（背景）。六个字母依次是 Context、Objective、Style、Tone、Audience、Response。',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      zh: {
        question: 'CO-STAR 提示框架是什么？',
        answer: 'CO-STAR 是一个六部分的提示结构：Context（背景）、Objective（目标）、Style（写作风格）、Tone（情感基调）、Audience（受众）、Response（输出格式）。它通过明确所有约束来帮助产生一致的、有针对性的 LLM 输出。',
        bullets: [
          'C = Context：LLM 需要的背景信息',
          'O = Objective：要完成的具体任务',
          'S/T/A = Style、Tone、Audience：如何写以及为谁写',
          'R = Response：格式（列表、段落、JSON 等）',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR 代表 Context、Objective、Style、Tone、Audience、Response——一个六组件提示结构，用于产生一致的输出',
          '该框架迫使您明确每个假设，从而减少大型语言模型给出模糊或不对齐的响应',
          'CO-STAR 最适合文档起草、面向客户的邮件，以及任何需要特定语气或格式的任务',
          '对于简单的事实查询或单行命令，CO-STAR 增加了开销但没有带来显著质量提升',
        ],
      },
      body1: {
        title: '每个 CO-STAR 组件的作用',
        content: [
          '<strong>CO-STAR 是一个六组件提示结构，涵盖了语言模型产生有针对性、一致输出所需的主要变量：背景情况、任务、期望的写作风格、情感基调、目标读者和所需的输出格式。</strong> 填写这些组件可以减少模型的猜测。',
          '该框架是为了解决提示工程中反复出现的问题而开发的：技术上清晰但遗漏了隐含约束的提示。当您写"总结这份文档"时，模型会对长度、正式程度、受众和格式做出假设。CO-STAR 用明确的指令替换了这些假设。',
          '每个组件针对输出的不同维度。Context 将模型锚定在相关情境中。Objective 确定精确的交付物。Style 和 Tone 控制写作语气。Audience 校准词汇和复杂度。Response 指定结构格式。',
          'CO-STAR 被认为出自新加坡政府科技机构 GovTech Singapore 的数据科学与人工智能团队，并收录于其 Prompt Engineering Playbook（<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech 介绍</a>、<a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook PDF</a>）。首届 GovTech GPT-4 提示工程比赛（2023 年，新加坡）的冠军 Sheila Teo 在 Towards Data Science 文章中介绍了该框架，使其广为人知。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR 是由 Context、Objective、Style、Tone、Audience、Response 组成的六部分提示结构。' },
          { type: 'plain-terms', text: '告诉模型现在的情况、要做什么、用什么风格和语气、给谁看、以什么形式回答。' },
        ],
        columns: ['组件', '回答的问题', '示例'],
        rows: [
          { '组件': 'Context', '回答的问题': '情况是什么？', '示例': '您正在为非法律专业人士总结法律合同' },
          { '组件': 'Objective', '回答的问题': '需要产出什么？', '示例': '主要义务的 3 点摘要' },
          { '组件': 'Style', '回答的问题': '应该怎么写？', '示例': '平白语言，无专业术语' },
          { '组件': 'Tone', '回答的问题': '情感基调是什么？', '示例': '中立且具有信息性' },
          { '组件': 'Audience', '回答的问题': '谁会阅读这个？', '示例': '没有法律背景的小企业主' },
          { '组件': 'Response', '回答的问题': '输出格式是什么？', '示例': '项目符号列表，最多 3 项' },
        ],
      },
      template: {
        title: 'CO-STAR 提示模板与示例',
        content: [
          '复制下面的模块并填写每个字段。带标签的标题把背景和任务分开。示例是项目延期邮件。',
        ],
        codeBlock: '# CONTEXT #\n第二季度项目因供应商延误落后 3 周。\n\n# OBJECTIVE #\n告知团队情况并让大家安心。\n\n# STYLE #\n专业的商务写作。\n\n# TONE #\n体谅、以解决方案为重。\n\n# AUDIENCE #\n12 名资历不一的工程师。\n\n# RESPONSE #\n带主题行、约 150 词的邮件。',
        items: [
          '并非每次都需要六项。[GovTech 的 Playbook](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) 建议按目标自由组合。',
          '先写简短版本，如果回答跑偏，再用后续消息调整。',
          'CO-STAR 让请求更清楚，但不能保证事实正确，请核对名称、数字和说法。',
          '本地模型：一篇 [2025 年的 arXiv 预印本](https://arxiv.org/abs/2510.12637v1) 称，在本地运行的小模型上，对答案格式受限的任务，CO-STAR 的结果不够稳定。PromptQuorum 未测试过这一点。',
        ],
      },
      body2: {
        title: '何时使用 CO-STAR，何时使用更简单的提示',
        content: [
          'CO-STAR 并非适合所有任务的工具。它对文档创建、面向客户的沟通、正式报告以及需要语气、格式和受众一致性的输出最有价值。CO-STAR 提示需要多写几句背景设置，但可能减少反复修改。',
          '看一个例子。<strong>修改前：</strong>“给团队写一封关于项目延期的邮件。”<strong>修改后：</strong>“Context：第二季度项目因供应商延误落后 3 周。Objective：告知团队并让大家安心。Style：专业。Tone：体谅、以解决方案为重。Audience：12 名资历不一的工程师。Response：带主题行的 150 词邮件。”CO-STAR 版本为初稿提供了多得多的约束条件。',
          '<strong>对于简单的事实查询、代码生成或一次性查找，CO-STAR 增加了开销但没有带来显著的质量提升。</strong> 问"Python 的 `zip()` 函数是做什么的？"不会从六组件结构中受益。将 CO-STAR 保留给输出将被特定背景下真实用户阅读的任务。',
          '有关与 CO-STAR 配合良好的提示模式的深入介绍，请参阅涵盖高级示例和常见失败模式的<a href="/zh/prompt-engineering/co-star-framework" class="text-primary hover:underline">完整 CO-STAR 提示工程指南</a>。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 CO-STAR 框架的快速解答',
        faqs: [
          {
            q: 'CO-STAR 中的 C 代表什么？',
            a: 'C 代表 Context（背景）：模型理解情境所需的背景信息，如项目、过往经过或限制条件。完整缩写为 Context、Objective、Style、Tone、Audience、Response。O 是 Objective，而不是“Output”。',
          },
          {
            q: 'CO-STAR 是什么意思？S 代表什么？',
            a: 'CO-STAR 代表 Context、Objective、Style、Tone、Audience、Response。S 是 Style（写作风格），例如正式、技术性或某一职业的表达方式。CO-STAR 提示就是写明这六点的提示。',
          },
          {
            q: 'CO-STAR 中哪个要素规定格式、结构和交付约束？',
            a: 'Response。它规定输出的格式与结构，例如项目符号列表、表格、JSON、150 词邮件或代码块。Style 和 Tone 决定文字读起来如何，Response 决定如何交付。',
          },
          {
            q: 'CO-STAR 中的 Tone 定义什么？',
            a: 'Tone 定义回答的情感基调，如共情、中立、鼓励或坚定。它不同于 Style（写作方式：正式、技术、口语化）。两者都设定，可避免内容正确但语气不当的回答。',
          },
          {
            q: 'Role、Objective、Audience、Tone 中哪个不属于 CO-STAR？',
            a: 'Role。CO-STAR 有六个组成部分：Context、Objective、Style、Tone、Audience 和 Response，没有 Role、Examples 或 Steps 要素；TRACE 和 RISEN 等框架包含这些。可以额外加一行角色设定，但它不属于该缩写。',
          },
          {
            q: 'CO-STAR 框架由谁开发？',
            a: 'CO-STAR 被认为出自新加坡 GovTech 的数据科学与人工智能团队，并收录于其 Prompt Engineering Playbook。Sheila Teo 在赢得首届 GovTech GPT-4 提示工程比赛（2023 年）后公开介绍了它。参见<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech 介绍</a>。',
          },
          {
            q: 'CO-STAR 与 RISEN 或 TRACE 等其他提示框架有何不同？',
            a: 'CO-STAR 侧重输出特征：风格、基调、受众和格式。RISEN（Role、Instructions、Steps、End goal、Narrowing）强调流程和限制。TRACE 常展开为 Task、Request、Action、Context、Example，加入了期望结果的示例。不同来源的展开方式有差异。CO-STAR 把 Style 和 Tone 分为两个字段，而上述形式的 RISEN 和 TRACE 没有。',
          },
          {
            q: 'CO-STAR 中最重要的组件是什么？',
            a: '据我们所知，没有研究对这六个部分进行排序。比较实用的起点是 Objective：目标含糊时，即使 Style、Tone 和 Audience 设定得很细，回答往往仍然含糊。GovTech 的 Playbook 建议尽可能具体地描述任务。',
          },
          {
            q: 'CO-STAR 适用于所有大型语言模型吗？',
            a: 'CO-STAR 是一种通用的指令写法，不是某个模型的专属功能，任何接受自然语言提示的聊天模型都可以使用。不同模型对六个字段的遵循程度不同，请检查输出。',
          },
          {
            q: '什么时候应该完全跳过 CO-STAR？',
            a: '在以下情况跳过 CO-STAR：单行事实查询、输出格式固定的代码生成、快速数据提取，以及任何从请求中输出格式显而易见的任务。参阅我们的<a href="/zh/prompt-bites/best-llm-right-now" class="text-primary hover:underline">LLM 对比指南</a>，为您的使用场景选择与结构化提示配合的正确模型。',
          },
          {
            q: '为什么在内部审计等专业任务中使用 CO-STAR？',
            a: '它要求在模型回答前写清审计背景、具体交付物、语域、读者和报告格式，草稿因此更一致、更便于复核。它不会核实事实，也不能代替专业判断；机密数据只应输入单位批准的工具。',
          },
          {
            q: '每个提示都需要 CO-STAR 的全部六部分吗？',
            a: '不需要。GovTech 的 Playbook 建议按目标组合使用。Context 和 Objective 提供背景与任务；当结果取决于风格、语气、读者或格式时，再加入另外四项。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[CO-STAR 提示工程完整指南](/zh/prompt-engineering/co-star-framework)',
          '[目前最好的 LLM 是哪个？](/zh/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-ar.webp',
    title: 'ما هو إطار عمل ⁨CO-STAR⁩ للأوامر؟',
    seoTitle: '⁨CO-STAR⁩: معنى كل حرف ⁨2026⁩ | ⁨Prompt Bites⁩ | ⁨PromptQuorum⁩',
    metaDescription: '⁨CO-STAR⁩ تعني ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩. الحرف ⁨C⁩ هو ⁨Context⁩. يُنسب إلى ⁨GovTech⁩ سنغافورة مع قالب ومثال.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'الحرف ⁨C⁩ في ⁨CO-STAR⁩ يعني ⁨Context⁩ أي السياق. والحروف الستة هي ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩.',
    next_refresh_due: '2027-04-17',
    quickAnswerTop: {
      ar: {
        question: 'ما هو إطار عمل CO-STAR؟',
        answer: 'CO-STAR هو بنية أوامر من 6 أجزاء لمخرجات LLM متسقة: Context (السياق)، وObjective (الهدف)، وStyle (أسلوب الكتابة)، وTone (النبرة العاطفية)، وAudience (الجمهور)، وResponse (تنسيق الاستجابة). يُساعد على إنتاج مخرجات موجَّهة ومتماسكة بجعل كل قيد صريحًا.',
        bullets: [
          'C = Context: معلومات السياق التي يحتاجها النموذج',
          'O = Objective: المهمة المحددة المطلوب إنجازها',
          'S/T/A = Style وTone وAudience: كيفية الكتابة ولمن',
          'R = Response: التنسيق (قائمة، فقرة، JSON، إلخ)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR اختصار لـ Context وObjective وStyle وTone وAudience وResponse — بنية أوامر ذات 6 مكونات لمخرجات متسقة',
          'يُجبرك الإطار على جعل كل افتراض صريحًا، مما يُقلل من الردود الغامضة أو غير الملائمة من النماذج اللغوية الكبيرة',
          'يعمل CO-STAR بشكل أفضل لصياغة الوثائق والتواصل مع العملاء وأي مهمة تتطلب صوتًا أو تنسيقًا محددًا',
          'للاستعلامات الواقعية البسيطة أو الأوامر المفردة، يضيف CO-STAR عبئًا إضافيًا دون مكسب ملحوظ في الجودة',
        ],
      },
      body1: {
        title: 'ما يمثله CO-STAR',
        content: [
          '<strong>CO-STAR هو بنية أوامر من 6 أجزاء: Context وObjective وStyle وTone وAudience وResponse. يُعدّ من أكثر أطر هيكلة أوامر LLM المعقدة استشهادًا لأنه يُلزم الكاتب بتحديد كل بُعد يؤثر على جودة المخرجات.</strong>',
          'طُوِّر الإطار لحل مشكلة متكررة في هندسة الأوامر: أوامر واضحة تقنيًا لكنها تفتقر إلى القيود الضمنية. عندما تكتب "لخّص هذه الوثيقة"، يضع النموذج افتراضات حول الطول والرسمية والجمهور والتنسيق. يستبدل CO-STAR تلك الافتراضات بتعليمات صريحة.',
          'يستهدف كل مكوّن بُعدًا مختلفًا من المخرجات. Context يُرسّخ النموذج في الموقف ذي الصلة. Objective يُحدد المخرج الدقيق. Style وTone يتحكمان في مستوى الكتابة. Audience يُعايِر المفردات والتعقيد. Response يُحدد التنسيق الهيكلي.',
          'يُنسب ⁨CO-STAR⁩ إلى فريق علوم البيانات والذكاء الاصطناعي في ⁨GovTech Singapore⁩، الوكالة التقنية للحكومة السنغافورية، ويرد في دليلها ⁨Prompt Engineering Playbook⁩ (<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">نظرة عامة من GovTech</a> ؛ <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">الدليل بصيغة PDF</a>). وانتشر عندما وصفته ⁨Sheila Teo⁩، الفائزة بأول مسابقة هندسة أوامر ⁨GPT-4⁩ نظمتها ⁨GovTech⁩ في سنغافورة (⁨2023⁩)، في مقال على ⁨Towards Data Science⁩.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '⁨CO-STAR⁩ بنية أوامر من ستة أجزاء: ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩.' },
          { type: 'plain-terms', text: 'تخبر النموذج بالموقف والمهمة وأسلوب الكتابة والنبرة والقارئ وشكل الإجابة.' },
        ],
        columns: ['الحرف', 'العنصر', 'الغرض'],
        rows: [
          { 'الحرف': 'C', 'العنصر': 'Context', 'الغرض': 'معلومات الخلفية التي يحتاجها النموذج' },
          { 'الحرف': 'O', 'العنصر': 'Objective', 'الغرض': 'ما تريد من النموذج فعله' },
          { 'الحرف': 'S', 'العنصر': 'Style', 'الغرض': 'أسلوب الكتابة (رسمي، غير رسمي، تقني، إلخ)' },
          { 'الحرف': 'T', 'العنصر': 'Tone', 'الغرض': 'النبرة العاطفية (محايد، تشجيعي، مباشر)' },
          { 'الحرف': 'A', 'العنصر': 'Audience', 'الغرض': 'من يقرأ المخرجات (خبير، مبتدئ، مدير تنفيذي)' },
          { 'الحرف': 'R', 'العنصر': 'Response format', 'الغرض': 'البنية (نقاط، فقرات، JSON، جدول)' },
        ],
      },
      template: {
        title: 'قالب أمر ⁨CO-STAR⁩ مع مثال',
        content: [
          'انسخ الكتلة أدناه واملأ كل حقل. تفصل العناوين بين الخلفية والمهمة. المثال هو رسالة تأخر المشروع.',
        ],
        codeBlock: '# CONTEXT #\nمشروع الربع الثاني متأخر 3 أسابيع بسبب تأخر أحد الموردين.\n\n# OBJECTIVE #\nإبلاغ الفريق وطمأنته.\n\n# STYLE #\nكتابة مهنية.\n\n# TONE #\nمتعاطفة وتركّز على الحلول.\n\n# AUDIENCE #\n12 مهندسًا بخبرات متفاوتة.\n\n# RESPONSE #\nرسالة بريد من نحو 150 كلمة مع سطر موضوع.',
        items: [
          'لا تحتاج إلى الحقول الستة في كل مرة. ينصح [دليل GovTech](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf) بدمجها حسب الهدف.',
          'ابدأ بصيغة قصيرة ثم حسّنها برسائل متابعة إذا أخطأت الإجابة الهدف.',
          'يجعل ⁨CO-STAR⁩ الطلب أوضح لكنه لا يضمن صحة المعلومات، فتحقق من الأسماء والأرقام والادعاءات.',
          'النماذج المحلية: تشير [مسودة بحثية على arXiv من عام 2025](https://arxiv.org/abs/2510.12637v1) إلى أن نتائج ⁨CO-STAR⁩ أقل اتساقًا في النماذج الصغيرة المشغّلة محليًا عندما تكون الإجابة مقيّدة. لم تختبر ⁨PromptQuorum⁩ ذلك.',
        ],
      },
      body2: {
        title: 'متى يتفوق CO-STAR على الأوامر السريعة',
        content: [
          'CO-STAR ليس الأداة المناسبة لكل مهمة. يُضيف أكبر قيمة لإنشاء الوثائق والتواصل مع العملاء والتقارير الرسمية وأي مخرجات تتطلب تناسقًا في الصوت والتنسيق والجمهور. يتطلب أمر CO-STAR بضع جمل إضافية للإعداد، وقد يوفر ذلك جولات من التصحيح.',
          'انظر مثالًا واقعيًا. <strong>قبل:</strong> "اكتب بريدًا إلكترونيًا للفريق حول تأخر المشروع." <strong>بعد:</strong> "Context: المشروع متأخر 3 أسابيع بسبب تأخر المورّد. Objective: إبلاغ الفريق وطمأنته. Style: احترافي. Tone: متعاطف، مُركّز على الحلول. Audience: 12 مهندسًا بخبرات متفاوتة. Response: بريد 150 كلمة مع سطر موضوع." نسخة CO-STAR تُنتج مسودة أولى أكثر تحديدًا وقابلية للاستخدام.',
          '<strong>للاستعلامات الواقعية البسيطة وتوليد الكود والبحث الآني، يضيف CO-STAR عبئًا دون مكسب ملحوظ في الجودة.</strong> السؤال "ما وظيفة `zip()` في Python؟" لا يستفيد من بنية ذات 6 مكونات. احتفظ بـ CO-STAR للمهام التي ستُقرأ مخرجاتها من أشخاص حقيقيين في سياق محدد. لنظرة أعمق على أنماط الأوامر التي تتناسب جيدًا مع CO-STAR، اطّلع على <a href="/ar/prompt-engineering/co-star-framework" class="text-primary hover:underline">الدليل الكامل لهندسة أوامر CO-STAR</a> الذي يغطي أمثلة متقدمة وأنماط الفشل الشائعة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول إطار CO-STAR',
        faqs: [
          {
            q: 'ماذا يعني الحرف ⁨C⁩ في ⁨CO-STAR⁩؟',
            a: 'يعني الحرف ⁨C⁩ كلمة ⁨Context⁩ (السياق): المعلومات الخلفية التي يحتاجها النموذج لفهم الموقف، مثل المشروع والخلفية والقيود. الاختصار الكامل هو ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩. والحرف ⁨O⁩ يعني ⁨Objective⁩ وليس ⁨Output⁩.',
          },
          {
            q: 'ماذا يعني ⁨CO-STAR⁩ وما هو الحرف ⁨S⁩؟',
            a: 'يعني ⁨CO-STAR⁩ الكلمات ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩. الحرف ⁨S⁩ هو ⁨Style⁩: طريقة الكتابة، مثل الرسمية أو التقنية أو أسلوب مهنة معينة. وأمر ⁨CO-STAR⁩ هو أمر يذكر هذه النقاط الست.',
          },
          {
            q: 'أي عنصر في ⁨CO-STAR⁩ يحدد الصيغة والبنية وقيود التسليم؟',
            a: '⁨Response⁩. يحدد صيغة المخرجات وبنيتها، مثل قائمة نقطية أو جدول أو ⁨JSON⁩ أو رسالة من ⁨150⁩ كلمة أو كتلة شيفرة. يتحكم ⁨Style⁩ و⁨Tone⁩ في أسلوب قراءة النص، ويتحكم ⁨Response⁩ في طريقة تسليمه.',
          },
          {
            q: 'ماذا يحدد عنصر ⁨Tone⁩ في ⁨CO-STAR⁩؟',
            a: 'يحدد ⁨Tone⁩ النبرة العاطفية للإجابة، كأن تكون متعاطفة أو محايدة أو مشجعة أو حازمة. وهو يختلف عن ⁨Style⁩ الذي يغطي أسلوب الكتابة (رسمي أو تقني أو حواري). تحديد الاثنين معًا يمنع إجابة صحيحة لكن بنبرة غير مناسبة.',
          },
          {
            q: 'أي مما يلي ليس جزءًا من ⁨CO-STAR⁩: ⁨Role⁩ أو ⁨Objective⁩ أو ⁨Audience⁩ أو ⁨Tone⁩؟',
            a: '⁨Role⁩. يتكون ⁨CO-STAR⁩ من ستة عناصر: ⁨Context⁩ و⁨Objective⁩ و⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩. لا يتضمن عناصر ⁨Role⁩ أو ⁨Examples⁩ أو ⁨Steps⁩، بينما تتضمنها أطر مثل ⁨TRACE⁩ و⁨RISEN⁩. يمكن إضافة سطر للدور، لكنه ليس جزءًا من الاختصار.',
          },
          {
            q: 'من طوّر إطار ⁨CO-STAR⁩؟',
            a: 'يُنسب ⁨CO-STAR⁩ إلى فريق علوم البيانات والذكاء الاصطناعي في ⁨GovTech Singapore⁩، الذي يعرضه في دليل ⁨Prompt Engineering Playbook⁩. وصفته ⁨Sheila Teo⁩ علنًا بعد فوزها بأول مسابقة هندسة أوامر ⁨GPT-4⁩ نظمتها ⁨GovTech⁩ عام ⁨2023⁩. راجع <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">النظرة العامة من GovTech</a>.',
          },
          {
            q: 'كيف يختلف CO-STAR عن أطر أخرى كـ RISEN أو TRACE؟',
            a: 'يركّز ⁨CO-STAR⁩ على خصائص المخرجات: الأسلوب والنبرة والجمهور والتنسيق. أما ⁨RISEN⁩ (⁨Role⁩ و⁨Instructions⁩ و⁨Steps⁩ و⁨End goal⁩ و⁨Narrowing⁩) فيركّز على خطوات العمل والحدود. ويُفكّ ⁨TRACE⁩ غالبًا إلى ⁨Task⁩ و⁨Request⁩ و⁨Action⁩ و⁨Context⁩ و⁨Example⁩، ويضيف مثالًا على النتيجة المطلوبة. تختلف صيغ فك الاختصارات باختلاف المصادر. يفصل ⁨CO-STAR⁩ بين ⁨Style⁩ و⁨Tone⁩ في حقلين، بخلاف ⁨RISEN⁩ و⁨TRACE⁩ بهاتين الصيغتين.',
          },
          {
            q: 'ما أهم مكوّن في CO-STAR؟',
            a: 'لا نعرف دراسة ترتّب الأجزاء الستة حسب الأهمية. نقطة البداية العملية هي ⁨Objective⁩: الهدف الغامض يؤدي غالبًا إلى إجابة غامضة مهما ضُبطت ⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ بعناية. ويوصي دليل ⁨GovTech⁩ بوصف المهمة بأكبر قدر ممكن من التحديد.',
          },
          {
            q: 'هل يعمل CO-STAR مع جميع النماذج اللغوية الكبيرة؟',
            a: '⁨CO-STAR⁩ أسلوب عام لكتابة التعليمات وليس ميزة في نموذج بعينه، لذا يمكن استخدامه مع أي نموذج محادثة يقبل الأوامر باللغة الطبيعية. يختلف مدى التزام النماذج بالحقول الستة، فراجع المخرجات.',
          },
          {
            q: 'متى يجب تخطّي CO-STAR كليًا؟',
            a: 'تخطَّ CO-STAR في: الاستعلامات الواقعية الأحادية السطر، وتوليد الكود حيث تنسيق المخرجات ثابت، واستخراج البيانات السريع، وأي مهمة يكون فيها تنسيق المخرجات واضحًا من الطلب. راجع <a href="/ar/prompt-bites/best-llm-right-now" class="text-primary hover:underline">دليل مقارنة LLMs</a> لاختيار النموذج المناسب مع هندسة الأوامر المنظَّمة لحالتك.',
          },
          {
            q: 'لماذا يُستخدم ⁨CO-STAR⁩ في التدقيق الداخلي أو المهام المهنية الأخرى؟',
            a: 'لأنه يجعلك تدوّن سياق التدقيق والمخرج المطلوب ومستوى اللغة والقراء وصيغة التقرير قبل أن يجيب النموذج، فتصبح المسودات أكثر اتساقًا وأسهل مراجعة. لكنه لا يتحقق من الحقائق ولا يغني عن الحكم المهني، ويجب ألا تُدخل البيانات السرية إلا في أدوات معتمدة.',
          },
          {
            q: 'هل يحتاج كل أمر إلى أجزاء ⁨CO-STAR⁩ الستة؟',
            a: 'لا. ينصح دليل ⁨GovTech⁩ بدمجها حسب الهدف. يقدّم ⁨Context⁩ و⁨Objective⁩ الخلفية والمهمة، وتُضاف ⁨Style⁩ و⁨Tone⁩ و⁨Audience⁩ و⁨Response⁩ عندما تتوقف النتيجة عليها.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[الدليل الكامل لإطار CO-STAR](/ar/prompt-engineering/co-star-framework)',
          '[ما أفضل نموذج LLM الآن؟](/ar/prompt-bites/best-llm-right-now)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Prompt Engineering',
    heroImage: '/images/co-star-prompt-framework-overview-hero-ko.webp',
    title: 'CO-STAR 프롬프트 프레임워크란 무엇입니까?',
    seoTitle: 'CO-STAR: 각 글자의 의미 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'CO-STAR는 Context, Objective, Style, Tone, Audience, Response의 약자입니다. C는 Context입니다. GovTech 싱가포르에서 유래한 것으로 알려지며 템플릿과 예시를 제공합니다.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    leadAnswerBlock: 'CO-STAR의 C는 Context(맥락)입니다. 여섯 글자는 Context, Objective, Style, Tone, Audience, Response를 뜻합니다.',
    next_refresh_due: '2027-04-17',
    readTime: '4분 분량',
    targetKeywords: [
      'CO-STAR 프롬프트 프레임워크',
      'CO-STAR 뜻',
      'CO-STAR LLM 프롬프트 구조',
      '프롬프트 엔지니어링 프레임워크 한국어',
      '대형 언어 모델 프롬프트 작성법',
    ],
    quickAnswerTop: {
      ko: {
        question: 'CO-STAR 프롬프트 프레임워크란 무엇입니까?',
        answer: 'CO-STAR는 일관된 LLM 출력을 위한 6부 구성 프롬프트 구조입니다: Context(배경 정보), Objective(목표), Style(문체), Tone(감정적 어조), Audience(독자), Response(출력 형식). 모든 제약 조건을 명시적으로 설정하여 명확하고 일관된 출력을 생성하는 데 도움이 됩니다.',
        bullets: [
          'C = Context: LLM에 필요한 배경 정보',
          'O = Objective: 완료해야 할 구체적인 작업',
          'S/T/A = Style, Tone, Audience: 어떻게, 누구를 위해 작성할지',
          'R = Response: 출력 형식 (목록, 단락, JSON 등)',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'CO-STAR는 Context, Objective, Style, Tone, Audience, Response의 약자로 — 일관된 출력을 위한 6개 구성 요소 프롬프트 구조입니다.',
          '이 프레임워크는 모든 가정을 명시적으로 만들어 대형 언어 모델의 모호하거나 부적절한 응답을 줄여 줍니다.',
          'CO-STAR는 문서 작성, 고객 대상 커뮤니케이션, 특정 어조나 형식이 필요한 작업에 가장 효과적입니다.',
          '단순한 사실 조회나 단일 명령어에는 CO-STAR가 큰 품질 향상 없이 부담만 가중시킵니다.',
        ],
      },
      body1: {
        title: 'CO-STAR 각 구성 요소의 역할',
        content: [
          '<strong>CO-STAR는 6개 구성 요소 프롬프트 구조입니다: Context, Objective, Style, Tone, Audience, Response format. 언어 모델이 목표 지향적이고 일관된 출력을 생성하는 데 필요한 주요 변수를 다루므로 복잡한 LLM 프롬프트를 구조화하는 데 쓰입니다.</strong>',
          '이 프레임워크는 프롬프트 엔지니어링에서 반복적으로 발생하는 문제를 해결하기 위해 개발되었습니다. 바로 기술적으로는 명확하지만 암묵적 제약 조건이 빠진 프롬프트입니다. "이 문서를 요약하십시오"라고 작성하면 모델은 길이, 형식성, 독자, 형식에 대한 가정을 합니다. CO-STAR는 이러한 가정을 명시적 지시로 대체합니다.',
          '각 구성 요소는 출력의 다른 차원을 다룹니다. Context는 관련 상황에 모델을 고정시킵니다. Objective는 정확한 결과물을 설정합니다. Style과 Tone은 글쓰기 수준을 제어합니다. Audience는 어휘와 복잡성을 조정합니다. Response는 구조적 형식을 지정합니다.',
          'CO-STAR는 싱가포르 정부 기술 기관 GovTech Singapore의 데이터 사이언스·AI 팀에서 나온 것으로 알려져 있으며, 해당 기관의 Prompt Engineering Playbook에도 수록되어 있습니다(<a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech 개요</a>; <a href="https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Playbook PDF</a>). 싱가포르에서 열린 첫 GovTech GPT-4 프롬프트 엔지니어링 대회(2023년)의 우승자 Sheila Teo가 Towards Data Science 기사에서 이 프레임워크를 소개하면서 널리 알려졌습니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'CO-STAR는 Context, Objective, Style, Tone, Audience, Response의 6개 요소로 구성된 프롬프트 프레임워크로, 일관된 LLM 출력을 위해 모든 제약 조건을 명시화합니다.' },
          { type: 'plain-terms', text: 'CO-STAR를 사용하면 AI 모델에게 배경 상황, 수행할 작업, 글쓰기 방식, 어조, 독자, 출력 형식을 모두 알려 줄 수 있어 명확하고 유용한 응답을 얻을 수 있습니다.' },
        ],
        columns: ['문자', '요소', '목적'],
        rows: [
          { '문자': 'C', '요소': 'Context', '목적': '모델에 필요한 배경 정보' },
          { '문자': 'O', '요소': 'Objective', '목적': '모델이 수행하기를 원하는 것' },
          { '문자': 'S', '요소': 'Style', '목적': '글쓰기 스타일 (공식적, 일상적, 기술적 등)' },
          { '문자': 'T', '요소': 'Tone', '목적': '감정적 어조 (중립적, 격려적, 직접적)' },
          { '문자': 'A', '요소': 'Audience', '목적': '출력을 읽는 대상 (전문가, 초보자, 경영진)' },
          { '문자': 'R', '요소': 'Response format', '목적': '구조 (목록, 단락, JSON, 표)' },
        ],
      },
      template: {
        title: 'CO-STAR 프롬프트 템플릿과 예시',
        content: [
          '아래 블록을 복사해 각 항목을 채우십시오. 제목을 붙이면 배경과 작업이 구분됩니다. 예시는 프로젝트 지연 이메일입니다.',
        ],
        codeBlock: '# CONTEXT #\n2분기 프로젝트가 협력업체 지연으로 3주 늦어졌습니다.\n\n# OBJECTIVE #\n팀에 상황을 알리고 안심시키기.\n\n# STYLE #\n전문적인 업무 문체.\n\n# TONE #\n공감적이고 해결 중심.\n\n# AUDIENCE #\n경력이 다양한 엔지니어 12명.\n\n# RESPONSE #\n제목이 있는 150단어 안팎의 이메일.',
        items: [
          '매번 여섯 항목이 모두 필요한 것은 아닙니다. [GovTech Playbook](https://www.developer.tech.gov.sg/products/collections/data-science-and-artificial-intelligence/playbooks/prompt-engineering-playbook-beta-v3.pdf)은 목적에 맞게 조합하라고 안내합니다.',
          '짧게 시작하고, 답이 빗나가면 후속 메시지로 다듬으십시오.',
          'CO-STAR는 요청을 분명하게 해 주지만 사실을 보장하지는 않습니다. 이름, 수치, 주장을 확인하십시오.',
          '로컬 모델: [2025년 arXiv 사전 공개 논문](https://arxiv.org/abs/2510.12637v1)은 로컬에서 실행하는 소형 모델이 답 형식이 제한된 작업에서 CO-STAR 결과가 덜 일관적이라고 보고했습니다. PromptQuorum은 이를 시험하지 않았습니다.',
        ],
      },
      body2: {
        title: 'CO-STAR가 빠른 프롬프트보다 효과적인 경우',
        content: [
          'CO-STAR는 모든 작업에 적합한 도구가 아닙니다. 문서 작성, 고객 대상 커뮤니케이션, 공식 보고서, 그리고 어조, 형식, 독자 일관성이 중요한 출력에 가장 큰 가치를 발휘합니다. CO-STAR 프롬프트는 설정 문장이 몇 개 더 필요하지만 그만큼 수정 횟수를 줄일 수 있습니다.',
          '실제 예시를 살펴보겠습니다. <strong>이전:</strong> "프로젝트 지연에 대해 팀에 이메일을 작성하십시오." <strong>이후:</strong> "Context: Q2 프로젝트가 협력업체 지연으로 3주 늦어졌습니다. Objective: 팀에 알리고 안심시키십시오. Style: 전문적. Tone: 공감적, 해결 지향적. Audience: 다양한 경력의 엔지니어 12명. Response: 제목 줄이 포함된 150 단어 이메일." CO-STAR 버전은 더 구체적이고 바로 사용할 수 있는 초안을 생성합니다.',
          '<strong>단순한 사실 조회, 코드 생성, 단일 조회에는 CO-STAR가 의미 있는 품질 향상 없이 부담만 가중시킵니다.</strong> "Python의 `zip()` 함수는 무엇을 합니까?"라는 질문은 6개 구성 요소 구조의 혜택을 받지 못합니다. CO-STAR는 출력이 특정 맥락에서 실제 사람들이 읽는 작업에 활용하십시오. CO-STAR와 잘 맞는 프롬프트 패턴에 대한 심층 분석은 고급 예제와 일반적인 실패 패턴을 다루는 <a href="/ko/prompt-engineering/co-star-framework" class="text-primary hover:underline">CO-STAR 프롬프트 엔지니어링 완전 가이드</a>를 참조하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'CO-STAR 프레임워크에 관한 빠른 답변',
        faqs: [
          {
            q: 'CO-STAR의 C는 무엇의 약자입니까?',
            a: 'C는 Context(맥락)의 약자입니다. 프로젝트, 경위, 제약 조건 등 모델이 상황을 이해하는 데 필요한 배경 정보를 뜻합니다. 전체 약어는 Context, Objective, Style, Tone, Audience, Response입니다. O는 Objective이며 "Output"이 아닙니다.',
          },
          {
            q: 'CO-STAR 뜻은 무엇이며 S는 무엇입니까?',
            a: 'CO-STAR는 Context, Objective, Style, Tone, Audience, Response의 머리글자입니다. S는 Style(문체)로, 격식체, 기술적 문체, 특정 직업의 글쓰기 방식 등을 지정합니다. CO-STAR 프롬프트는 이 여섯 가지를 밝힌 프롬프트입니다.',
          },
          {
            q: 'CO-STAR에서 형식, 구조, 전달 조건을 정하는 요소는 무엇입니까?',
            a: 'Response입니다. 글머리 기호 목록, 표, JSON, 150단어 이메일, 코드 블록 등 출력의 형식과 구조를 지정합니다. Style과 Tone은 글이 읽히는 방식을, Response는 결과물이 전달되는 방식을 정합니다.',
          },
          {
            q: 'CO-STAR의 Tone 요소는 무엇을 정의합니까?',
            a: 'Tone은 응답의 감정적 어조(공감적, 중립적, 격려하는, 단호한 등)를 정의합니다. 글쓰기 방식(격식, 기술적, 구어체)을 다루는 Style과는 다릅니다. 둘 다 지정하면 내용은 맞지만 어조가 어긋난 응답을 막을 수 있습니다.',
          },
          {
            q: 'Role, Objective, Audience, Tone 중 CO-STAR에 포함되지 않는 것은 무엇입니까?',
            a: 'Role입니다. CO-STAR는 Context, Objective, Style, Tone, Audience, Response의 6개 구성 요소로 이루어지며 Role, Examples, Steps 요소는 없습니다. TRACE나 RISEN 같은 프레임워크에는 포함됩니다. 역할 문장을 추가할 수는 있지만 약어에는 포함되지 않습니다.',
          },
          {
            q: 'CO-STAR 프레임워크는 누가 개발했습니까?',
            a: 'CO-STAR는 GovTech Singapore의 데이터 사이언스·AI 팀에서 나온 것으로 알려져 있으며 Prompt Engineering Playbook에 소개되어 있습니다. Sheila Teo는 첫 GovTech GPT-4 프롬프트 엔지니어링 대회(2023년)에서 우승한 뒤 이를 공개적으로 소개했습니다. <a href="https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GovTech 개요</a>를 참고하십시오.',
          },
          {
            q: 'CO-STAR는 RISEN이나 TRACE 같은 다른 프롬프트 프레임워크와 어떻게 다릅니까?',
            a: 'CO-STAR는 문체, 어조, 독자, 형식 같은 출력 특성에 초점을 둡니다. RISEN(Role, Instructions, Steps, End goal, Narrowing)은 절차와 제한을 중시합니다. TRACE는 흔히 Task, Request, Action, Context, Example로 풀이되며 원하는 결과의 예시를 더합니다. 풀이 방식은 출처마다 다릅니다. CO-STAR는 Style과 Tone을 별도 항목으로 두지만, 위 형태의 RISEN과 TRACE는 그렇지 않습니다.',
          },
          {
            q: 'CO-STAR에서 가장 중요한 구성 요소는 무엇입니까?',
            a: '여섯 요소의 중요도를 순위로 매긴 연구는 알려진 바가 없습니다. 실용적인 출발점은 Objective입니다. 목표가 모호하면 Style, Tone, Audience를 꼼꼼히 정해도 답이 모호해지기 쉽습니다. GovTech Playbook은 작업을 최대한 구체적으로 쓰라고 권합니다.',
          },
          {
            q: 'CO-STAR는 모든 대형 언어 모델에서 작동합니까?',
            a: 'CO-STAR는 지시문을 작성하는 일반적인 방식이며 특정 모델의 기능이 아닙니다. 자연어 프롬프트를 받는 채팅 모델이라면 사용할 수 있습니다. 여섯 항목을 따르는 정도는 모델마다 다르므로 결과를 확인하십시오.',
          },
          {
            q: 'CO-STAR를 완전히 건너뛰어야 할 때는 언제입니까?',
            a: 'CO-STAR를 건너뛰어야 할 경우: 단일 행 사실 조회, 출력 형식이 고정된 코드 생성, 빠른 데이터 추출, 그리고 요청에서 출력 형식이 명확한 모든 작업입니다. 사용 사례에 맞는 올바른 모델과 구조화된 프롬프트 엔지니어링을 연결하려면 <a href="/ko/prompt-bites/best-llm-right-now" class="text-primary hover:underline">LLM 비교 가이드</a>를 참조하십시오.',
          },
          {
            q: '내부 감사 같은 전문 업무에 CO-STAR를 쓰는 이유는 무엇입니까?',
            a: '모델이 답하기 전에 감사 배경, 필요한 산출물, 문체, 독자, 보고서 형식을 적게 되기 때문입니다. 초안이 더 일정해지고 검토하기 쉬워집니다. 사실을 검증하거나 전문가의 판단을 대신하지는 않으며, 기밀 데이터는 조직이 승인한 도구에만 입력해야 합니다.',
          },
          {
            q: '모든 프롬프트에 CO-STAR 여섯 요소가 다 필요합니까?',
            a: '아니요. GovTech Playbook은 목적에 따라 조합하라고 안내합니다. Context와 Objective로 배경과 작업을 주고, 결과가 달라질 때 Style, Tone, Audience, Response를 더하십시오.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[CO-STAR 프롬프트 엔지니어링 완전 가이드](/ko/prompt-engineering/co-star-framework)',
          '[지금 최고의 LLM은?](/ko/prompt-bites/best-llm-right-now)',
          '[프롬프트 엔지니어링이란 무엇입니까?](/ko/prompt-engineering)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'CO-STAR 프롬프트 프레임워크란 무엇입니까?',
      description: 'CO-STAR는 6개 구성 요소로 이루어진 프롬프트 프레임워크입니다: Context, Objective, Style, Tone, Audience, Response. 일관된 LLM 출력을 위한 프롬프트를 구조화합니다.',
      inLanguage: 'ko',
      datePublished: '2026-05-18',
      dateModified: '2026-12-13',
      url: 'https://www.promptquorum.com/ko/prompt-bites/co-star-prompt-framework',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Prompt Bites',
          item: '[www.promptquorum.com/ko/prompt-bites](https://www.promptquorum.com/ko/prompt-bites)',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'CO-STAR 프롬프트 프레임워크란 무엇입니까?',
          item: '[www.promptquorum.com/ko/prompt-bites/co-star-prompt-framework](https://www.promptquorum.com/ko/prompt-bites/co-star-prompt-framework)',
        },
      ],
    },
  },
}
