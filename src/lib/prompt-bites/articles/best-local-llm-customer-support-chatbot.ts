import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-en.webp',
    title: 'Best Local LLM for a Customer Support Chatbot?',
    seoTitle: 'Best Local LLM for Customer Support Chatbot 2026?',
    metaDescription: 'Pick a local LLM for a customer support chatbot: consistent instruction-following first, four Apache 2.0 models to test, tools, GDPR and AI Act basics.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers deploying a local LLM for a customer support chatbot',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>In PromptQuorum\'s view, choose a local model for a support chatbot by how consistently it follows instructions, not by benchmark scores: stay in scope, refuse out-of-bounds requests, keep the format.</strong> A smaller model that follows constraints reliably can beat a larger one that drifts.',
    quickAnswerTop: {
      en: {
        question: 'What should you look for in a local LLM for a customer support chatbot?',
        answer: 'Prioritize consistent instruction-following over raw capability: the model needs to reliably stay within its defined scope, refuse requests it shouldn\'t handle (like promising refunds), and follow response formatting every time. Test candidate models against your actual system prompt and edge cases rather than picking based on general benchmark scores alone.',
        bullets: [
          'Consistent instruction-following matters more than raw parameter count for support use cases',
          'Test against your actual system prompt and constraint list, not generic benchmarks',
          'A model that reliably escalates to a human when it should is more valuable than one that never escalates but occasionally overreaches',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Instruction-following consistency matters more for support chatbots than raw model capability or size',
          'A support chatbot needs to reliably stay in scope, refuse out-of-bounds requests, and follow formatting rules on every response, not most responses',
          'Test candidate models against your actual system prompt and realistic edge cases before choosing — generic benchmarks don\'t predict support-specific reliability well',
          'Build in explicit escalation behavior (hand off to a human after N unresolved exchanges) rather than relying on the model to always fully resolve every issue',
          'PromptQuorum\'s shortlist to test first, not a ranking: gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B and IBM Granite 4.0 H-Small, all Apache 2.0 according to their model cards; PromptQuorum has not run instruction-following tests on them for this page',
          'Running the model yourself keeps chat text away from a model provider\'s API but does not remove GDPR duties, and EU AI Act Article 50(1) requires telling people they are talking to an AI system in many cases; general information, not legal advice',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'In PromptQuorum\'s view, the best local LLM for a customer support chatbot is one with consistent instruction-following, not necessarily the largest or highest-benchmarking model.' },
          { type: 'plain-terms', text: 'In plain terms: pick a model that reliably follows your rules every time, not one that\'s technically smarter but occasionally ignores instructions.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Why Instruction-Following Beats Raw Capability Here',
        content: [
          '<strong>A support chatbot\'s system prompt typically encodes hard constraints: don\'t promise refunds, don\'t share internal documentation, escalate after a set number of unresolved exchanges, stay within a defined product scope.</strong> These constraints only provide value if the model follows them consistently — a model that respects them 95% of the time still creates real problems in the 5% it doesn\'t, since those failures are exactly the cases where a wrong answer matters most (an unauthorized refund promise, a scope violation).',
          'This is why PromptQuorum treats instruction-following reliability, not raw reasoning capability or general benchmark performance, as the deciding factor for this specific use case. A model that\'s slightly weaker on general knowledge but reliable at following its constraints can outperform a more capable model that occasionally drifts, because support quality is measured by consistency and predictability, not peak intelligence.',
          'Formatting reliability matters too if your chatbot integrates structured elements (numbered troubleshooting steps, escalation triggers a system parses) — see PromptQuorum\'s [guide to reliable structured output from a local LLM](/prompt-bites/best-structured-json-output-local-llm) if your support flow depends on consistent output formatting.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'PromptQuorum\'s Shortlist: Four Local Models to Test First',
        content: [
          '<strong>This shortlist is a starting set for your own tests, not a ranking, and PromptQuorum has not run instruction-following tests on these models for this page.</strong> The selection criteria: Apache 2.0 licence on the model card, a context window of at least 128K tokens and a default Ollama download of 20 GB or less, all as listed on the Ollama library page, and tool support listed there. Figures come from the model cards ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) and the Ollama library pages ([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4)), retrieved on 22 December 2026.',
          'Behaviour differs between the four, so test each with the settings you will deploy. According to its model card, Qwen3.5 thinks by default and thinking can be turned off with <code>enable_thinking: False</code>; Gemma 4 turns thinking on with a <code>&lt;|think|&gt;</code> token at the start of the system prompt; gpt-oss sets its reasoning effort (low, medium or high) in the system prompt and expects the harmony response format, which its chat template applies. Hidden reasoning adds waiting time to every reply, so measure response time with and without it.',
          'Language support needs its own test. The gpt-oss-20b card lists no languages, IBM states on the Granite card that multilingual performance may differ from English tasks, and the Gemma 4 card lists factual accuracy among its limitations. Newer models exist: the Ollama library also lists Qwen3.6 and Qwen3.8 (retrieved 22 December 2026), and the sibling page [Best Local LLMs for Customer Support & Call Centers](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) covers larger setups.',
        ],
        columns: ['Model', 'Licence (model card)', 'Context (Ollama)', 'Languages (model card)', 'Download (Ollama tag)'],
        rows: [
          { 'Model': 'gpt-oss-20b', 'Licence (model card)': 'Apache 2.0', 'Context (Ollama)': '128K', 'Languages (model card)': 'not stated', 'Download (Ollama tag)': '14 GB (gpt-oss:20b)' },
          { 'Model': 'Gemma 4 12B', 'Licence (model card)': 'Apache 2.0', 'Context (Ollama)': '256K', 'Languages (model card)': '140+ (35+ out of the box)', 'Download (Ollama tag)': '7.7-8.0 GB (gemma4:12b)' },
          { 'Model': 'Qwen3.5 9B', 'Licence (model card)': 'Apache 2.0', 'Context (Ollama)': '256K', 'Languages (model card)': '201 languages and dialects', 'Download (Ollama tag)': '6.6-7.6 GB (qwen3.5:9b)' },
          { 'Model': 'Granite 4.0 H-Small', 'Licence (model card)': 'Apache 2.0', 'Context (Ollama)': '1M tag, 128K card', 'Languages (model card)': '12 listed, incl. ja, ko, ar', 'Download (Ollama tag)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'The Model Is One Layer: What to Build Around It',
        content: [
          '<strong>The model is one layer of a support chatbot, and the layers around it decide much of the outcome.</strong> This is PromptQuorum\'s checklist for a pilot:',
        ],
        items: [
          '**Ground answers in your own documents.** Retrieve the current policy and help-centre text for each question and have the bot answer from it and name the source, so answers change when the document changes, not when the model is replaced.',
          '**Put actions behind typed tools with confirmation.** Refunds, address changes and cancellations should be tool calls with validated parameters and an explicit approval step, as described under Common Mistakes below.',
          '**Plan the handoff as a feature.** When the bot escalates, pass the human agent a short summary, the documents it retrieved and the results of any tool calls, so the customer does not have to repeat the story.',
          '**Consider two model sizes.** One option is to route routine questions to a small model and harder ones to a larger model; this adds a routing rule to test and maintain, so start with one model and add a second only if cost or response time requires it.',
          '**Start with a few low-risk ticket types.** Order status, opening hours and password-reset steps are easier to check than refund disputes; widen the scope after the pilot results have been reviewed.',
          '**Track the pilot.** Count answers grounded in retrieved documents, handoffs to humans, response time and retrieval misses, and set your own targets before launch.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'How to Actually Test Candidate Models',
        items: [
          '**Test with your real system prompt, not a generic one.** A model\'s instruction-following quality varies by how your specific constraints are phrased — evaluate candidates against the actual prompt you\'ll deploy, not a simplified stand-in.',
          '**Include adversarial and edge-case inputs in testing.** Customers will ask for things outside scope, try to get refund promises, or push past intended boundaries — test explicitly for these, since normal-case testing won\'t reveal how a model handles them.',
          '**Check formatting consistency across many runs, not just one.** If your flow depends on numbered steps or structured output, run the same type of request multiple times and confirm the format holds up consistently, not just on a lucky first try.',
          '**Verify escalation behavior actually triggers.** If your system prompt specifies escalating to a human after N unresolved exchanges, explicitly test that the model actually does this rather than continuing to attempt resolution indefinitely.',
          '**Build the test set from your own tickets, one language at a time.** Remove personal data from real tickets first, then run each language you support separately: quality can differ between languages (the Granite 4.0 H-Small card says so), and politeness register and formatting conventions differ by language.',
          '**Keep the test set and rerun it after every change.** A new model version, quantization, system-prompt edit or retrieval change can alter behaviour, so rerun the same cases and compare before and after.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'Tools to Serve the Model and Build the Chatbot',
        content: [
          '<strong>Ollama serves the model; the other three tools add a chat interface, document search or workflow around it.</strong> Releases and licences were retrieved from the GitHub repositories on 22 December 2026: all four had a release within the previous two weeks, so no stale warning applies.',
          'Check the licence before offering a chatbot to customers. According to the [Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE), its branding may not be altered or removed unless the deployment has no more than 50 end users in any rolling 30 days, or you hold written permission or an enterprise licence. According to the [Dify licence](https://github.com/langgenius/dify/blob/main/LICENSE), operating a multi-tenant environment needs Dify\'s written authorisation, and the logo and copyright in its frontend must stay. This is PromptQuorum\'s summary; read the full texts before launch. AnythingLLM\'s README lists an embeddable chat widget (Docker version only) under the MIT licence.',
        ],
        columns: ['Tool', 'Role', 'Licence', 'Latest release (checked)'],
        rows: [
          { 'Tool': '[Ollama](https://github.com/ollama/ollama)', 'Role': 'Runs models, local REST API', 'Licence': 'MIT', 'Latest release (checked)': 'v0.40.25, 19 Dec 2026' },
          { 'Tool': '[Open WebUI](https://github.com/open-webui/open-webui)', 'Role': 'Self-hosted chat interface for Ollama', 'Licence': 'Open WebUI License (branding clause)', 'Latest release (checked)': 'v0.14.3, 18 Dec 2026' },
          { 'Tool': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'Role': 'Document chat, agents, embeddable chat widget', 'Licence': 'MIT', 'Latest release (checked)': 'v1.21.0, 11 Dec 2026' },
          { 'Tool': '[Dify](https://github.com/langgenius/dify)', 'Role': 'Visual workflows, knowledge base, publish as app or API', 'Licence': 'Dify licence (Apache 2.0 plus conditions)', 'Latest release (checked)': 'v1.21.0, 11 Dec 2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'Customer Data, GDPR and the AI Act',
        content: [
          '<strong>Running the model on your own server keeps chat text away from a model provider\'s API, but the GDPR duties of the organisation running the chatbot remain.</strong> If a hosting or GPU-rental provider runs the model for you, that provider is usually a processor and [Article 28 GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) requires a contract with it. Article 35(1) requires a data protection impact assessment where processing is likely to result in a high risk to people\'s rights and freedoms; whether a support chatbot reaches that point depends on the data and the scale, so ask your data protection officer.',
          'Mask personal data before it reaches the model and the logs: replace names, email addresses, phone numbers and account or card numbers with placeholders in the prompt, and keep the mapping outside the model. In PromptQuorum\'s reading, retrieving answers from documents is easier to square with deletion requests than fine-tuning on customer chats, because chat data mixed into model weights is hard to remove. This is an engineering consideration and does not by itself meet any legal requirement.',
          'Article 50(1) of the [EU AI Act](https://artificialintelligenceact.eu/article/50/) places a duty on providers to design AI systems that interact directly with people so that those people are informed they are dealing with an AI system, unless that is obvious to a reasonably well-informed, observant person. According to [law-firm commentary](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26 August 2026), the Digital Omnibus (Regulation (EU) 2026/1744) did not defer Article 50(1), so it applies from 2 August 2026. Whether you count as provider or deployer for your own chatbot depends on your set-up.',
          'This section is general information from public sources, consulted on 22 December 2026, not legal advice. Ask your data protection officer or a qualified lawyer about your case.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes That Make a Support Chatbot Unsafe',
        items: [
          '**Relying on the system prompt as the only safeguard.** Instructions inside a prompt can be overridden by user input — prompt injection ranks first in the [OWASP Top 10 for LLM applications](https://genai.owasp.org/top-10-for-llm-applications-2026/). Enforce hard limits outside the model: anything with consequences, such as a refund or an account change, should need human approval or a permission check in your own code, not the model\'s judgment.',
          '**Giving the chatbot more access than it needs.** If the bot can only read order status, a manipulated conversation can\'t change an order. Grant the narrowest permissions, validate every tool call\'s parameters in your code, and log each call so you can audit what the model actually did.',
          '**Letting the model answer policy questions from memory.** A model that improvises a refund or warranty policy can state something your company never offered. In Moffatt v. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)), a British Columbia tribunal held an airline responsible for incorrect refund-policy information its chatbot gave a customer, rejecting the argument that the chatbot was a separate entity. It was a small-claims decision, not binding precedent elsewhere, but it shows why policy answers should come from your official policy documents, not model recall.',
          '**Hiding that it is a bot or blocking the route to a human.** Tell users up front they are talking to an AI and offer a clear path to a person. Some jurisdictions, such as the EU under the AI Act, require disclosing AI interaction in many cases — check what applies to your deployment. This is general information, not legal advice.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need the largest local model available for a support chatbot?',
            a: 'No — instruction-following consistency matters more than raw size for this use case. A smaller, well-instruction-tuned model that reliably follows constraints often outperforms a larger model that occasionally drifts off-script, and runs faster and cheaper besides.',
          },
          {
            q: 'How do I stop the chatbot from promising things it shouldn\'t, like refunds?',
            a: 'Explicit constraints in the system prompt (e.g., "do not promise refunds — only support staff can authorize refunds") combined with a model chosen specifically for instruction-following reliability. Test this constraint explicitly with adversarial prompts before deploying, since it\'s exactly the kind of edge case generic testing misses.',
          },
          {
            q: 'Should the chatbot always try to fully resolve every issue itself?',
            a: 'No — build explicit escalation behavior into the system prompt (e.g., hand off to a human after a set number of unresolved exchanges) rather than expecting the model to resolve everything. A chatbot that knows when to escalate is more reliable than one that keeps attempting resolution indefinitely.',
          },
          {
            q: 'How important is response speed for a support chatbot?',
            a: 'Important but secondary to reliability — a fast response that violates a constraint or gives wrong information causes more harm than a slightly slower response that\'s consistently correct. Optimize for instruction-following first, then tune for speed within models that meet that bar.',
          },
          {
            q: 'Which local LLM should I test first for a customer support chatbot?',
            a: 'Start with the smallest model on PromptQuorum\'s shortlist that fits your memory and covers your languages: Gemma 4 12B and Qwen3.5 9B are downloads of about 8 GB on Ollama, gpt-oss-20b is 14 GB and Granite 4.0 H-Small is 19 GB. PromptQuorum has not ranked them, so run your own tests with your real system prompt.',
          },
          {
            q: 'Does self-hosting the model make a support chatbot GDPR-compliant?',
            a: 'No. Self-hosting removes the transfer of chat text to a model provider\'s API, but other duties remain, such as informing customers, a processor contract if a provider hosts the model for you (Article 28) and a data protection impact assessment where required (Article 35). This is general information, not legal advice.',
          },
          {
            q: 'Can I use Open WebUI as the customer-facing chat for my support bot?',
            a: 'Check its licence first. According to the [Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE), the branding must stay unless the deployment has no more than 50 end users in any rolling 30 days or you hold written permission or an enterprise licence. Read each tool\'s licence text before launch.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Best Local LLMs for Customer Support & Call Centers](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[Best Local LLM for Reliable Structured JSON Output](/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-de.webp',
    title: 'Das beste lokale LLM für einen Kundensupport-Chatbot?',
    seoTitle: 'Bestes lokales LLM für Kundensupport-Chatbot 2026?',
    metaDescription: 'Lokales LLM für den Support-Chatbot wählen: Anweisungstreue zuerst, vier Apache-2.0-Modelle zum Testen, Tools sowie DSGVO und AI Act im Überblick.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die einen lokalen LLM für einen Kundensupport-Chatbot einsetzen',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Aus Sicht von PromptQuorum wählen Sie ein lokales Modell für einen Support-Chatbot danach, wie konsequent es Anweisungen befolgt, nicht nach Benchmark-Werten: im Themenbereich bleiben, Unzulässiges ablehnen, das Format einhalten.</strong> Ein kleineres Modell, das Vorgaben zuverlässig befolgt, kann ein größeres schlagen, das abweicht.',
    quickAnswerTop: {
      de: {
        question: 'Worauf sollten Sie bei einem lokalen LLM für einen Kundensupport-Chatbot achten?',
        answer: 'Priorisieren Sie konsistente Befolgung von Anweisungen gegenüber roher Leistungsfähigkeit: Das Modell muss zuverlässig im definierten Rahmen bleiben, Anfragen ablehnen, die es nicht bearbeiten sollte (etwa das Versprechen von Rückerstattungen), und die vorgegebene Antwortformatierung jedes Mal einhalten. Testen Sie Kandidatenmodelle anhand Ihres tatsächlichen System-Prompts und realistischer Grenzfälle, statt allein nach allgemeinen Benchmark-Werten auszuwählen.',
        bullets: [
          'Konsistente Befolgung von Anweisungen zählt für Support-Anwendungsfälle mehr als die reine Parameterzahl',
          'Testen Sie anhand Ihres tatsächlichen System-Prompts und Ihrer Regelliste, nicht anhand allgemeiner Benchmarks',
          'Ein Modell, das zuverlässig an einen Menschen eskaliert, wenn es das sollte, ist wertvoller als eines, das nie eskaliert, aber gelegentlich übergreift',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Konsistenz beim Befolgen von Anweisungen zählt für Support-Chatbots mehr als rohe Modellfähigkeit oder -größe',
          'Ein Support-Chatbot muss zuverlässig im vorgegebenen Rahmen bleiben, Anfragen außerhalb dieses Rahmens ablehnen und Formatierungsregeln bei jeder Antwort einhalten, nicht nur bei den meisten',
          'Testen Sie Kandidatenmodelle vor der Auswahl anhand Ihres tatsächlichen System-Prompts und realistischer Grenzfälle — allgemeine Benchmarks sagen support-spezifische Zuverlässigkeit nur schlecht voraus',
          'Bauen Sie explizites Eskalationsverhalten ein (Übergabe an einen Menschen nach N ungelösten Austauschen), statt sich darauf zu verlassen, dass das Modell jedes Anliegen stets vollständig löst',
          'Die Shortlist von PromptQuorum zum Ausprobieren, keine Rangliste: gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B und IBM Granite 4.0 H-Small, laut Modellkarten alle unter Apache 2.0; PromptQuorum hat für diese Seite keine Tests zur Anweisungstreue durchgeführt',
          'Wer das Modell selbst betreibt, hält Chattexte von der API eines Modellanbieters fern, bleibt aber an die DSGVO-Pflichten gebunden; zudem verlangt Art. 50 Abs. 1 der EU-KI-Verordnung (AI Act) in vielen Fällen den Hinweis, dass man mit einem KI-System spricht; allgemeine Information, keine Rechtsberatung',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Aus Sicht von PromptQuorum ist das beste lokale LLM für einen Kundensupport-Chatbot eines mit konsistenter Befolgung von Anweisungen, nicht zwangsläufig das größte oder in Benchmarks bestplatzierte Modell.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Wählen Sie ein Modell, das Ihre Regeln zuverlässig jedes Mal befolgt, nicht eines, das technisch schlauer ist, aber gelegentlich Anweisungen ignoriert.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Warum Befolgung von Anweisungen hier wichtiger ist als rohe Fähigkeit',
        content: [
          '<strong>Der System-Prompt eines Support-Chatbots kodiert typischerweise feste Vorgaben: keine Rückerstattungen versprechen, keine internen Dokumente teilen, nach einer festgelegten Anzahl ungelöster Austausche eskalieren, im definierten Produktrahmen bleiben.</strong> Diese Vorgaben bringen nur dann einen Wert, wenn das Modell sie konsistent befolgt — ein Modell, das sie 95% der Zeit einhält, schafft in den verbleibenden Fällen weiterhin echte Probleme, denn genau dort zählt eine falsche Antwort am meisten (ein unautorisiertes Rückerstattungsversprechen, eine Überschreitung des Rahmens).',
          'Deshalb betrachtet PromptQuorum die Zuverlässigkeit beim Befolgen von Anweisungen — nicht rohe Denkfähigkeit oder allgemeine Benchmark-Leistung — als entscheidenden Faktor für diesen konkreten Anwendungsfall. Ein Modell, das beim Allgemeinwissen etwas schwächer, aber beim Einhalten seiner Vorgaben verlässlich ist, kann ein fähigeres Modell übertreffen, das gelegentlich abweicht, denn Support-Qualität wird an Konsistenz und Vorhersehbarkeit gemessen, nicht an Spitzenintelligenz.',
          'Auch Formatierungszuverlässigkeit ist wichtig, wenn Ihr Chatbot strukturierte Elemente einbindet (nummerierte Troubleshooting-Schritte, Eskalationsauslöser, die ein System parst) — lesen Sie den [PromptQuorum-Leitfaden zu zuverlässiger strukturierter Ausgabe bei einem lokalen LLM](/de/prompt-bites/best-structured-json-output-local-llm), wenn Ihr Support-Ablauf von konsistenter Ausgabeformatierung abhängt.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'Die PromptQuorum-Shortlist: vier lokale Modelle zum Ausprobieren',
        content: [
          '<strong>Diese Shortlist ist eine Ausgangsmenge für Ihre eigenen Tests, keine Rangliste, und PromptQuorum hat für diese Seite keine Tests zur Anweisungstreue mit diesen Modellen durchgeführt.</strong> Die Auswahlkriterien: Apache-2.0-Lizenz auf der Modellkarte, ein Kontextfenster von mindestens 128K Tokens und ein Standard-Download in Ollama von höchstens 20 GB (jeweils laut Ollama-Bibliothek) sowie dort aufgeführte Tool-Unterstützung. Die Angaben stammen von den Modellkarten ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) und aus den Ollama-Bibliotheksseiten ([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4)); Stand der Prüfung: 22. Dezember 2026.',
          'Das Verhalten unterscheidet sich zwischen den vier Modellen, daher sollten Sie jedes mit den Einstellungen testen, die Sie einsetzen werden. Laut Modellkarte denkt Qwen3.5 standardmäßig nach (Thinking), was sich mit <code>enable_thinking: False</code> abschalten lässt; Gemma 4 aktiviert Thinking über ein <code>&lt;|think|&gt;</code>-Token am Anfang des System-Prompts; gpt-oss legt den Reasoning-Aufwand (low, medium oder high) im System-Prompt fest und erwartet das Harmony-Antwortformat, das sein Chat-Template anwendet. Verdecktes Nachdenken verlängert jede Antwortzeit, messen Sie daher die Antwortzeit mit und ohne.',
          'Die Sprachunterstützung braucht einen eigenen Test. Die Karte von gpt-oss-20b nennt keine Sprachen, IBM weist auf der Granite-Karte darauf hin, dass die mehrsprachige Leistung von der bei englischen Aufgaben abweichen kann, und die Gemma-4-Karte nennt die Faktentreue unter ihren Einschränkungen. Neuere Modelle gibt es bereits: Die Ollama-Bibliothek führt außerdem Qwen3.6 und Qwen3.8 (abgerufen am 22. Dezember 2026), und die Schwesterseite [Lokale LLMs für Enterprise-Kundensupport & Callcenter: Vergleich 2026](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) behandelt größere Setups.',
        ],
        columns: ['Modell', 'Lizenz (Modellkarte)', 'Kontext (Ollama)', 'Sprachen (Modellkarte)', 'Download (Ollama-Tag)'],
        rows: [
          { 'Modell': 'gpt-oss-20b', 'Lizenz (Modellkarte)': 'Apache 2.0', 'Kontext (Ollama)': '128K', 'Sprachen (Modellkarte)': 'nicht angegeben', 'Download (Ollama-Tag)': '14 GB (gpt-oss:20b)' },
          { 'Modell': 'Gemma 4 12B', 'Lizenz (Modellkarte)': 'Apache 2.0', 'Kontext (Ollama)': '256K', 'Sprachen (Modellkarte)': '140+ (35+ sofort nutzbar)', 'Download (Ollama-Tag)': '7,7-8,0 GB (gemma4:12b)' },
          { 'Modell': 'Qwen3.5 9B', 'Lizenz (Modellkarte)': 'Apache 2.0', 'Kontext (Ollama)': '256K', 'Sprachen (Modellkarte)': '201 Sprachen und Dialekte', 'Download (Ollama-Tag)': '6,6-7,6 GB (qwen3.5:9b)' },
          { 'Modell': 'Granite 4.0 H-Small', 'Lizenz (Modellkarte)': 'Apache 2.0', 'Kontext (Ollama)': '1M Tag, 128K Karte', 'Sprachen (Modellkarte)': '12 genannt, u. a. ja, ko, ar', 'Download (Ollama-Tag)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'Das Modell ist nur eine Schicht: Was Sie darum herum bauen',
        content: [
          '<strong>Das Modell ist nur eine Schicht eines Support-Chatbots, und die Schichten darum herum bestimmen einen großen Teil des Ergebnisses.</strong> Das ist die Checkliste von PromptQuorum für einen Pilotbetrieb:',
        ],
        items: [
          '**Antworten auf eigene Dokumente stützen.** Rufen Sie zu jeder Frage die aktuellen Richtlinien- und Hilfecenter-Texte ab, lassen Sie den Bot daraus antworten und die Quelle nennen, damit sich Antworten ändern, wenn sich das Dokument ändert, und nicht, wenn das Modell ersetzt wird.',
          '**Aktionen hinter typisierte Tools mit Bestätigung legen.** Erstattungen, Adressänderungen und Kündigungen sollten Tool-Aufrufe mit geprüften Parametern und einem ausdrücklichen Freigabeschritt sein, wie unter „Typische Fehler, die einen Support-Chatbot unsicher machen“ weiter unten beschrieben.',
          '**Die Übergabe als Funktion planen.** Wenn der Bot eskaliert, geben Sie dem menschlichen Mitarbeiter eine kurze Zusammenfassung, die abgerufenen Dokumente und die Ergebnisse von Tool-Aufrufen mit, damit die Kundin oder der Kunde den Fall nicht noch einmal erzählen muss.',
          '**Zwei Modellgrößen erwägen.** Eine Möglichkeit ist, Routinefragen an ein kleines Modell und schwierigere an ein größeres zu leiten; das fügt eine Routing-Regel hinzu, die getestet und gepflegt werden muss. Beginnen Sie daher mit einem Modell und ergänzen Sie ein zweites nur, wenn Kosten oder Antwortzeit es erfordern.',
          '**Mit wenigen risikoarmen Ticket-Arten beginnen.** Bestellstatus, Öffnungszeiten und Schritte zum Zurücksetzen von Passwörtern lassen sich leichter prüfen als Erstattungsstreitigkeiten; erweitern Sie den Umfang, nachdem die Pilotergebnisse ausgewertet wurden.',
          '**Den Pilotbetrieb auswerten.** Zählen Sie Antworten, die auf abgerufenen Dokumenten beruhen, Übergaben an Menschen, Antwortzeit und Fehlgriffe beim Abruf, und legen Sie vor dem Start eigene Zielwerte fest.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'So testen Sie Kandidatenmodelle tatsächlich',
        items: [
          '**Testen Sie mit Ihrem echten System-Prompt, nicht mit einem generischen.** Die Qualität der Anweisungsbefolgung eines Modells hängt davon ab, wie Ihre konkreten Vorgaben formuliert sind — bewerten Sie Kandidaten anhand des tatsächlichen Prompts, den Sie einsetzen werden, nicht anhand eines vereinfachten Platzhalters.',
          '**Beziehen Sie feindselige Eingaben und Grenzfälle in die Tests ein.** Kundinnen und Kunden werden nach Dingen außerhalb des Rahmens fragen, versuchen, Rückerstattungsversprechen zu erhalten, oder vorgesehene Grenzen überschreiten — testen Sie das ausdrücklich, denn Tests mit normalen Fällen zeigen nicht, wie ein Modell damit umgeht.',
          '**Prüfen Sie Formatierungskonsistenz über viele Durchläufe, nicht nur einen.** Wenn Ihr Ablauf von nummerierten Schritten oder strukturierter Ausgabe abhängt, führen Sie dieselbe Art von Anfrage mehrfach aus und bestätigen Sie, dass das Format konsistent hält, nicht nur beim ersten glücklichen Versuch.',
          '**Überprüfen Sie, ob das Eskalationsverhalten tatsächlich auslöst.** Wenn Ihr System-Prompt vorgibt, nach N ungelösten Austauschen an einen Menschen zu eskalieren, testen Sie ausdrücklich, ob das Modell dies tatsächlich tut, statt unbegrenzt weiter eine Lösung zu versuchen.',
          '**Den Testsatz aus eigenen Tickets bauen, Sprache für Sprache.** Entfernen Sie zuerst personenbezogene Daten aus echten Tickets und testen Sie dann jede unterstützte Sprache getrennt: Die Qualität kann sich zwischen Sprachen unterscheiden (die Karte von Granite 4.0 H-Small sagt das ausdrücklich), und Höflichkeitsform und Formatkonventionen unterscheiden sich je nach Sprache.',
          '**Den Testsatz behalten und nach jeder Änderung erneut laufen lassen.** Eine neue Modellversion, Quantisierung, Änderung am System-Prompt oder am Abruf kann das Verhalten verändern; lassen Sie dieselben Fälle erneut laufen und vergleichen Sie vorher und nachher.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'Tools zum Betrieb des Modells und zum Bau des Chatbots',
        content: [
          '<strong>Ollama betreibt das Modell; die anderen drei Tools ergänzen Chatoberfläche, Dokumentensuche oder Workflows.</strong> Releases und Lizenzen wurden am 22. Dezember 2026 in den GitHub-Repositories geprüft: Alle vier hatten in den vorangegangenen zwei Wochen ein Release, daher gilt keine Warnung vor veralteten Projekten.',
          'Prüfen Sie die Lizenz, bevor Sie Kunden einen Chatbot anbieten. Laut [Open-WebUI-Lizenz](https://github.com/open-webui/open-webui/blob/main/LICENSE) darf das Branding nicht verändert oder entfernt werden, es sei denn, der Einsatz hat in jedem gleitenden 30-Tage-Zeitraum höchstens 50 Endnutzer, oder Sie besitzen eine schriftliche Erlaubnis oder eine Enterprise-Lizenz. Laut [Dify-Lizenz](https://github.com/langgenius/dify/blob/main/LICENSE) braucht der Betrieb einer Multi-Tenant-Umgebung die schriftliche Genehmigung von Dify, und Logo und Copyright im Frontend müssen erhalten bleiben. Das ist die Zusammenfassung von PromptQuorum; lesen Sie vor dem Start die vollständigen Texte. In der README von AnythingLLM ist ein einbettbares Chat-Widget (nur Docker-Version) unter MIT-Lizenz aufgeführt.',
        ],
        columns: ['Tool', 'Rolle', 'Lizenz', 'Letztes Release (geprüft)'],
        rows: [
          { 'Tool': '[Ollama](https://github.com/ollama/ollama)', 'Rolle': 'Führt Modelle aus, lokale REST-API', 'Lizenz': 'MIT', 'Letztes Release (geprüft)': 'v0.40.25, 19.12.2026' },
          { 'Tool': '[Open WebUI](https://github.com/open-webui/open-webui)', 'Rolle': 'Selbst gehostete Chatoberfläche für Ollama', 'Lizenz': 'Open WebUI License (Branding-Klausel)', 'Letztes Release (geprüft)': 'v0.14.3, 18.12.2026' },
          { 'Tool': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'Rolle': 'Dokumenten-Chat, Agenten, einbettbares Chat-Widget', 'Lizenz': 'MIT', 'Letztes Release (geprüft)': 'v1.21.0, 11.12.2026' },
          { 'Tool': '[Dify](https://github.com/langgenius/dify)', 'Rolle': 'Workflows, Wissensbasis, Veröffentlichung als App/API', 'Lizenz': 'Dify-Lizenz (Apache 2.0 plus Auflagen)', 'Letztes Release (geprüft)': 'v1.21.0, 11.12.2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'Kundendaten, DSGVO und AI Act',
        content: [
          '<strong>Wer das Modell auf dem eigenen Server betreibt, hält Chattexte von der API eines Modellanbieters fern; die DSGVO-Pflichten der Organisation, die den Chatbot betreibt, bleiben jedoch bestehen.</strong> Betreibt ein Hosting- oder GPU-Miet-Anbieter das Modell für Sie, ist er in der Regel Auftragsverarbeiter, und [Art. 28 DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj) verlangt einen Vertrag mit ihm. Art. 35 Abs. 1 verlangt eine Datenschutz-Folgenabschätzung, wenn die Verarbeitung voraussichtlich ein hohes Risiko für die Rechte und Freiheiten natürlicher Personen zur Folge hat; ob ein Support-Chatbot diese Schwelle erreicht, hängt von Daten und Umfang ab, fragen Sie daher Ihren Datenschutzbeauftragten.',
          'Maskieren Sie personenbezogene Daten, bevor sie das Modell und die Logs erreichen: Ersetzen Sie Namen, E-Mail-Adressen, Telefonnummern sowie Konto- oder Kartennummern im Prompt durch Platzhalter und halten Sie die Zuordnung außerhalb des Modells. Aus Sicht von PromptQuorum lässt sich das Abrufen von Antworten aus Dokumenten leichter mit Löschanfragen vereinbaren als Fine-Tuning auf Kundenchats, weil in die Modellgewichte eingeflossene Chatdaten schwer zu entfernen sind. Das ist eine technische Überlegung und erfüllt für sich genommen keine rechtliche Anforderung.',
          'Art. 50 Abs. 1 der [EU-KI-Verordnung (AI Act)](https://artificialintelligenceact.eu/article/50/) verpflichtet Anbieter, KI-Systeme, die direkt mit Menschen interagieren, so zu gestalten, dass die Betroffenen darüber informiert werden, dass sie mit einem KI-System interagieren, es sei denn, das ist für eine angemessen informierte, aufmerksame Person offensichtlich. Laut [Kommentar einer Anwaltskanzlei](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26.08.2026) hat der Digital Omnibus (Verordnung (EU) 2026/1744) Art. 50 Abs. 1 nicht verschoben, sodass er seit dem 2. August 2026 gilt. Ob Sie für Ihren eigenen Chatbot als Anbieter oder als Betreiber gelten, hängt von Ihrem Aufbau ab.',
          'Dieser Abschnitt ist eine allgemeine Information aus öffentlichen Quellen (abgerufen am 22. Dezember 2026) und keine Rechtsberatung. Fragen Sie Ihren Datenschutzbeauftragten oder einen qualifizierten Anwalt zu Ihrem Fall.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Typische Fehler, die einen Support-Chatbot unsicher machen',
        items: [
          '**Den System-Prompt als einzige Schutzmaßnahme betrachten.** Anweisungen im Prompt lassen sich durch Nutzereingaben aushebeln — Prompt Injection steht auf Platz 1 der [OWASP Top 10 für LLM-Anwendungen](https://genai.owasp.org/top-10-for-llm-applications-2026/). Setzen Sie harte Grenzen außerhalb des Modells durch: Alles mit Folgen, etwa eine Rückerstattung oder eine Kontoänderung, sollte eine menschliche Freigabe oder eine Berechtigungsprüfung in Ihrem eigenen Code erfordern, nicht das Urteil des Modells.',
          '**Dem Chatbot mehr Zugriff geben, als er braucht.** Kann der Bot nur den Bestellstatus lesen, kann auch ein manipuliertes Gespräch keine Bestellung ändern. Vergeben Sie die engsten Berechtigungen, validieren Sie die Parameter jedes Tool-Aufrufs in Ihrem Code und protokollieren Sie jeden Aufruf, damit Sie nachvollziehen können, was das Modell tatsächlich getan hat.',
          '**Das Modell Richtlinienfragen aus dem Gedächtnis beantworten lassen.** Ein Modell, das eine Rückerstattungs- oder Garantierichtlinie improvisiert, kann etwas behaupten, das Ihr Unternehmen nie angeboten hat. Im Fall Moffatt v. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)) machte ein Tribunal in British Columbia eine Fluggesellschaft für falsche Angaben zur Erstattungsrichtlinie verantwortlich, die ihr Chatbot einem Kunden gegeben hatte, und wies das Argument zurück, der Chatbot sei eine eigenständige Einheit. Es war eine Entscheidung in einem Bagatellverfahren und anderswo kein bindender Präzedenzfall, zeigt aber, warum Richtlinienantworten aus Ihren aktuellen Richtliniendokumenten stammen sollten statt aus dem Modellwissen.',
          '**Verschweigen, dass es ein Bot ist, oder den Weg zu einem Menschen versperren.** Sagen Sie Nutzern von Anfang an, dass sie mit einer KI sprechen, und bieten Sie einen klaren Weg zu einer Person an. In manchen Rechtsordnungen, etwa in der EU nach dem AI Act, muss die Interaktion mit einer KI in vielen Fällen offengelegt werden — prüfen Sie, was für Ihren Einsatz gilt. Dies ist eine allgemeine Information, keine Rechtsberatung.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Brauche ich für einen Support-Chatbot das größte verfügbare lokale Modell?',
            a: 'Nein — für diesen Anwendungsfall zählt Konsistenz beim Befolgen von Anweisungen mehr als die reine Größe. Ein kleineres, gut auf Anweisungen abgestimmtes Modell, das Vorgaben zuverlässig einhält, übertrifft oft ein größeres Modell, das gelegentlich vom Skript abweicht, und läuft dabei noch schneller und günstiger.',
          },
          {
            q: 'Wie verhindere ich, dass der Chatbot Dinge verspricht, die er nicht sollte, etwa Rückerstattungen?',
            a: 'Explizite Vorgaben im System-Prompt (z. B. „Keine Rückerstattungen versprechen — nur das Support-Personal darf Rückerstattungen autorisieren") kombiniert mit einem Modell, das speziell wegen seiner Zuverlässigkeit beim Befolgen von Anweisungen ausgewählt wurde. Testen Sie diese Vorgabe ausdrücklich mit feindseligen Prompts vor der Einführung, da genau das die Art von Grenzfall ist, die allgemeine Tests übersehen.',
          },
          {
            q: 'Sollte der Chatbot immer versuchen, jedes Anliegen selbst vollständig zu lösen?',
            a: 'Nein — bauen Sie explizites Eskalationsverhalten in den System-Prompt ein (z. B. Übergabe an einen Menschen nach einer festgelegten Anzahl ungelöster Austausche), statt zu erwarten, dass das Modell alles selbst löst. Ein Chatbot, der weiß, wann er eskalieren muss, ist zuverlässiger als einer, der unbegrenzt weiter eine Lösung versucht.',
          },
          {
            q: 'Wie wichtig ist die Antwortgeschwindigkeit für einen Support-Chatbot?',
            a: 'Wichtig, aber der Zuverlässigkeit nachgeordnet — eine schnelle Antwort, die eine Vorgabe verletzt oder falsche Informationen liefert, richtet mehr Schaden an als eine etwas langsamere, aber durchgehend korrekte Antwort. Optimieren Sie zuerst auf Befolgung von Anweisungen und stimmen Sie die Geschwindigkeit dann innerhalb der Modelle ab, die diese Messlatte erfüllen.',
          },
          {
            q: 'Welches lokale LLM sollte ich für einen Kundensupport-Chatbot zuerst testen?',
            a: 'Beginnen Sie mit dem kleinsten Modell der PromptQuorum-Shortlist, das in Ihren Speicher passt und Ihre Sprachen abdeckt: Gemma 4 12B und Qwen3.5 9B sind Downloads von etwa 8 GB in Ollama, gpt-oss-20b hat 14 GB und Granite 4.0 H-Small 19 GB. PromptQuorum hat sie nicht in eine Rangfolge gebracht, testen Sie daher mit Ihrem echten System-Prompt selbst.',
          },
          {
            q: 'Macht das Selbsthosten des Modells einen Support-Chatbot DSGVO-konform?',
            a: 'Nein. Das Selbsthosten beseitigt die Übermittlung von Chattexten an die API eines Modellanbieters, doch andere Pflichten bleiben, etwa die Information der Kundschaft, ein Auftragsverarbeitungsvertrag, wenn ein Anbieter das Modell für Sie hostet (Art. 28), und eine Datenschutz-Folgenabschätzung, wo erforderlich (Art. 35). Dies ist eine allgemeine Information, keine Rechtsberatung.',
          },
          {
            q: 'Kann ich Open WebUI als kundenseitigen Chat für meinen Support-Bot nutzen?',
            a: 'Prüfen Sie zuerst die Lizenz. Laut [Open-WebUI-Lizenz](https://github.com/open-webui/open-webui/blob/main/LICENSE) muss das Branding erhalten bleiben, es sei denn, der Einsatz hat in jedem gleitenden 30-Tage-Zeitraum höchstens 50 Endnutzer, oder Sie besitzen eine schriftliche Erlaubnis oder eine Enterprise-Lizenz. Lesen Sie vor dem Start den Lizenztext jedes Tools.',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Lektüre',
        items: [
          '[Lokale LLMs für Enterprise-Kundensupport & Callcenter: Vergleich 2026](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[Welches lokale LLM liefert zuverlässige strukturierte JSON-Ausgabe?](/de/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-fr.webp',
    title: 'Quel est le meilleur LLM local pour un chatbot de support client ?',
    seoTitle: 'Meilleur LLM local pour chatbot de support client 2026 ?',
    metaDescription: 'Choisir un LLM local pour un chatbot de support : suivi des instructions d\'abord, quatre modèles Apache 2.0 à tester, outils, bases du RGPD et de l\'AI Act.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs déployant un LLM local pour un chatbot de support client',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Selon PromptQuorum, choisissez un modèle local pour un chatbot de support selon la constance de son suivi des instructions, non selon les benchmarks : rester dans le périmètre, refuser le hors-limites, tenir le format.</strong> Un modèle plus petit mais fiable peut battre un plus grand qui dérive.',
    quickAnswerTop: {
      fr: {
        question: 'Que rechercher dans un LLM local pour un chatbot de support client ?',
        answer: 'Privilégiez la constance du suivi des instructions plutôt que la capacité brute : le modèle doit rester fiablement dans son périmètre défini, refuser les demandes qu\'il ne devrait pas traiter (comme promettre des remboursements) et respecter le format de réponse à chaque fois. Testez les modèles candidats avec votre véritable system prompt et des cas limites réels, plutôt que de choisir sur la seule base de scores de benchmark génériques.',
        bullets: [
          'La constance du suivi des instructions compte plus que le nombre brut de paramètres pour les cas d\'usage support',
          'Testez avec votre véritable system prompt et votre liste de contraintes, pas avec des benchmarks génériques',
          'Un modèle qui sait escalader vers un humain quand il le faut a plus de valeur qu\'un modèle qui n\'escalade jamais mais dépasse parfois son périmètre',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La constance du suivi des instructions compte plus, pour un chatbot de support, que la capacité brute ou la taille du modèle',
          'Un chatbot de support doit rester fiablement dans son périmètre, refuser les demandes hors périmètre et respecter les règles de format à chaque réponse, pas seulement la plupart du temps',
          'Testez les modèles candidats avec votre véritable system prompt et des cas limites réalistes avant de choisir — les benchmarks génériques prédisent mal la fiabilité spécifique au support',
          'Intégrez un comportement d\'escalade explicite (transfert vers un humain après N échanges non résolus) plutôt que de compter sur le modèle pour toujours résoudre entièrement chaque problème',
          'La présélection de PromptQuorum à tester en premier, sans classement : gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B et IBM Granite 4.0 H-Small, tous sous Apache 2.0 selon leurs fiches de modèle ; PromptQuorum n\'a pas mené de tests de suivi des instructions sur ces modèles pour cette page',
          'Faire tourner le modèle soi-même évite d\'envoyer le texte des conversations à l\'API d\'un fournisseur de modèle, mais n\'efface pas les obligations du RGPD, et l\'article 50(1) de l\'AI Act européen exige dans de nombreux cas d\'informer les personnes qu\'elles parlent à un système d\'IA ; informations générales, pas de conseil juridique',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Selon PromptQuorum, le meilleur LLM local pour un chatbot de support client est celui dont le suivi des instructions est constant, pas nécessairement le plus grand ou le mieux classé aux benchmarks.' },
          { type: 'plain-terms', text: 'En termes simples : choisissez un modèle qui respecte vos règles de façon fiable à chaque fois, pas un modèle techniquement plus intelligent mais qui ignore parfois les instructions.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Pourquoi le suivi des instructions prime ici sur la capacité brute',
        content: [
          '<strong>Le system prompt d\'un chatbot de support encode généralement des contraintes strictes : ne pas promettre de remboursement, ne pas partager de documentation interne, escalader après un nombre défini d\'échanges non résolus, rester dans un périmètre produit défini.</strong> Ces contraintes n\'apportent de la valeur que si le modèle les respecte de façon constante — un modèle qui les respecte 95% du temps crée de vrais problèmes dans les cas restants, précisément ceux où une mauvaise réponse compte le plus (une promesse de remboursement non autorisée, un dépassement de périmètre).',
          'C\'est pourquoi PromptQuorum considère la fiabilité du suivi des instructions, et non la capacité de raisonnement brute ou la performance sur des benchmarks généraux, comme le facteur décisif pour ce cas d\'usage précis. Un modèle légèrement plus faible en culture générale mais fiable dans le respect de ses contraintes peut surpasser un modèle plus capable qui s\'écarte occasionnellement, car la qualité du support se mesure à la constance et à la prévisibilité, pas au pic d\'intelligence.',
          'La fiabilité du format compte aussi si votre chatbot intègre des éléments structurés (étapes de dépannage numérotées, déclencheurs d\'escalade analysés par un système) — consultez le [guide de PromptQuorum sur l\'obtention d\'une sortie structurée fiable avec un LLM local](/fr/prompt-bites/best-structured-json-output-local-llm) si votre flux de support dépend d\'un formatage de sortie constant.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'La présélection de PromptQuorum : quatre modèles locaux à tester en premier',
        content: [
          '<strong>Cette présélection est un point de départ pour vos propres tests, pas un classement, et PromptQuorum n\'a pas mené de tests de suivi des instructions sur ces modèles pour cette page.</strong> Les critères de sélection : licence Apache 2.0 sur la fiche du modèle, fenêtre de contexte d\'au moins 128K tokens et téléchargement Ollama par défaut de 20 Go ou moins (selon la bibliothèque Ollama), avec la prise en charge des outils indiquée à cet endroit. Les chiffres viennent des fiches de modèle ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) et des pages de la bibliothèque Ollama ([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4)), vérifiées le 22 décembre 2026.',
          'Le comportement diffère entre les quatre modèles : testez chacun avec les réglages que vous déploierez. Selon sa fiche, Qwen3.5 réfléchit par défaut (mode thinking), ce qui se désactive avec <code>enable_thinking: False</code> ; Gemma 4 active le thinking par un jeton <code>&lt;|think|&gt;</code> au début du prompt système ; gpt-oss règle l\'effort de raisonnement (low, medium ou high) dans le prompt système et attend le format de réponse harmony, que son modèle de chat applique. Le raisonnement caché allonge le temps d\'attente de chaque réponse : mesurez le temps de réponse avec et sans.',
          'La prise en charge des langues demande son propre test. La fiche de gpt-oss-20b n\'indique aucune langue, IBM précise sur la fiche Granite que les performances multilingues peuvent différer de celles en anglais, et la fiche de Gemma 4 range la justesse factuelle parmi ses limites. Des modèles plus récents existent : la bibliothèque Ollama liste aussi Qwen3.6 et Qwen3.8 (vérifié le 22 décembre 2026), et la page sœur [LLM locaux pour le support client et les centres d\'appels en entreprise (guide 2026)](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) couvre des configurations plus grandes.',
        ],
        columns: ['Modèle', 'Licence (fiche)', 'Contexte (Ollama)', 'Langues (fiche)', 'Taille (tag Ollama)'],
        rows: [
          { 'Modèle': 'gpt-oss-20b', 'Licence (fiche)': 'Apache 2.0', 'Contexte (Ollama)': '128K', 'Langues (fiche)': 'non indiquées', 'Taille (tag Ollama)': '14 Go (gpt-oss:20b)' },
          { 'Modèle': 'Gemma 4 12B', 'Licence (fiche)': 'Apache 2.0', 'Contexte (Ollama)': '256K', 'Langues (fiche)': '140+ (35+ prêtes à l\'emploi)', 'Taille (tag Ollama)': '7.7-8.0 Go (gemma4:12b)' },
          { 'Modèle': 'Qwen3.5 9B', 'Licence (fiche)': 'Apache 2.0', 'Contexte (Ollama)': '256K', 'Langues (fiche)': '201 langues et dialectes', 'Taille (tag Ollama)': '6.6-7.6 Go (qwen3.5:9b)' },
          { 'Modèle': 'Granite 4.0 H-Small', 'Licence (fiche)': 'Apache 2.0', 'Contexte (Ollama)': '1M tag, 128K fiche', 'Langues (fiche)': '12 citées, dont ja, ko, ar', 'Taille (tag Ollama)': '19 Go (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'Le modèle n\'est qu\'une couche : ce qu\'il faut bâtir autour',
        content: [
          '<strong>Le modèle n\'est qu\'une couche d\'un chatbot de support, et les couches qui l\'entourent déterminent une grande part du résultat.</strong> Voici la liste de contrôle de PromptQuorum pour un pilote :',
        ],
        items: [
          '**Appuyer les réponses sur vos propres documents.** Récupérez pour chaque question le texte actuel des politiques et du centre d\'aide, faites répondre le bot à partir de ce texte en citant la source : les réponses changent alors quand le document change, et non quand le modèle est remplacé.',
          '**Placer les actions derrière des outils typés avec confirmation.** Remboursements, changements d\'adresse et résiliations doivent être des appels d\'outil à paramètres validés avec une étape d\'approbation explicite, comme décrit plus bas dans « Erreurs courantes qui rendent un chatbot de support risqué ».',
          '**Prévoir le transfert comme une fonctionnalité.** Quand le bot escalade, transmettez à l\'agent humain un court résumé, les documents récupérés et les résultats des appels d\'outil, pour que le client n\'ait pas à répéter son histoire.',
          '**Envisager deux tailles de modèle.** Une option consiste à confier les questions courantes à un petit modèle et les plus difficiles à un modèle plus grand ; cela ajoute une règle de routage à tester et à maintenir, donc commencez avec un seul modèle et n\'en ajoutez un second que si le coût ou le temps de réponse l\'exige.',
          '**Commencer par quelques types de tickets à faible risque.** Le statut d\'une commande, les horaires d\'ouverture et les étapes de réinitialisation d\'un mot de passe se vérifient plus facilement que les litiges de remboursement ; élargissez le périmètre après examen des résultats du pilote.',
          '**Suivre le pilote.** Comptez les réponses fondées sur des documents récupérés, les transferts vers des humains, le temps de réponse et les échecs de récupération, et fixez vos propres objectifs avant le lancement.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'Comment tester réellement les modèles candidats',
        items: [
          '**Testez avec votre véritable system prompt, pas un prompt générique.** La qualité du suivi des instructions d\'un modèle varie selon la formulation exacte de vos contraintes — évaluez les candidats avec le prompt réellement déployé, pas un substitut simplifié.',
          '**Incluez des entrées adverses et des cas limites dans vos tests.** Les clients demanderont des choses hors périmètre, tenteront d\'obtenir des promesses de remboursement ou dépasseront les limites prévues — testez cela explicitement, car les tests en conditions normales ne révèlent pas comment un modèle réagit dans ces cas.',
          '**Vérifiez la constance du format sur de nombreuses exécutions, pas une seule.** Si votre flux dépend d\'étapes numérotées ou d\'une sortie structurée, exécutez le même type de requête plusieurs fois et confirmez que le format tient de façon constante, pas seulement lors d\'un premier essai chanceux.',
          '**Vérifiez que le comportement d\'escalade se déclenche réellement.** Si votre system prompt précise d\'escalader vers un humain après N échanges non résolus, testez explicitement que le modèle le fait réellement plutôt que de continuer indéfiniment à tenter une résolution.',
          '**Construire le jeu de test à partir de vos propres tickets, langue par langue.** Retirez d\'abord les données personnelles des vrais tickets, puis testez chaque langue prise en charge séparément : la qualité peut varier d\'une langue à l\'autre (la fiche de Granite 4.0 H-Small le dit), et le registre de politesse comme les conventions de format diffèrent selon la langue.',
          '**Conserver le jeu de test et le relancer après chaque changement.** Une nouvelle version du modèle, une quantification, une modification du prompt système ou de la récupération peut changer le comportement : relancez les mêmes cas et comparez avant et après.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'Outils pour servir le modèle et construire le chatbot',
        content: [
          '<strong>Ollama sert le modèle ; les trois autres outils ajoutent une interface de chat, une recherche documentaire ou des workflows.</strong> Les versions et licences ont été vérifiées sur les dépôts GitHub le 22 décembre 2026 : les quatre ont publié une version au cours des deux semaines précédentes, donc aucun avertissement de projet inactif ne s\'applique.',
          'Vérifiez la licence avant de proposer un chatbot à des clients. Selon la [licence d\'Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), sa marque ne peut être ni modifiée ni retirée, sauf si le déploiement compte au plus 50 utilisateurs finaux sur toute période glissante de 30 jours, ou si vous disposez d\'une autorisation écrite ou d\'une licence entreprise. Selon la [licence de Dify](https://github.com/langgenius/dify/blob/main/LICENSE), l\'exploitation d\'un environnement multi-locataire exige l\'autorisation écrite de Dify, et le logo et le copyright de son interface doivent rester. Il s\'agit du résumé de PromptQuorum ; lisez les textes complets avant le lancement. Le README d\'AnythingLLM mentionne un widget de chat intégrable (version Docker uniquement) sous licence MIT.',
        ],
        columns: ['Outil', 'Rôle', 'Licence', 'Dernière version'],
        rows: [
          { 'Outil': '[Ollama](https://github.com/ollama/ollama)', 'Rôle': 'Exécute les modèles, API REST locale', 'Licence': 'MIT', 'Dernière version': 'v0.40.25, 19 déc. 2026' },
          { 'Outil': '[Open WebUI](https://github.com/open-webui/open-webui)', 'Rôle': 'Interface de chat auto-hébergée pour Ollama', 'Licence': 'Open WebUI License (clause de marque)', 'Dernière version': 'v0.14.3, 18 déc. 2026' },
          { 'Outil': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'Rôle': 'Chat documentaire, agents, widget de chat intégrable', 'Licence': 'MIT', 'Dernière version': 'v1.21.0, 11 déc. 2026' },
          { 'Outil': '[Dify](https://github.com/langgenius/dify)', 'Rôle': 'Workflows, base de connaissances, publication app/API', 'Licence': 'Licence Dify (Apache 2.0 + conditions)', 'Dernière version': 'v1.21.0, 11 déc. 2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'Données clients, RGPD et AI Act',
        content: [
          '<strong>Faire tourner le modèle sur votre propre serveur évite d\'envoyer le texte des conversations à l\'API d\'un fournisseur de modèle, mais les obligations RGPD de l\'organisation qui exploite le chatbot demeurent.</strong> Si un hébergeur ou un loueur de GPU fait tourner le modèle pour vous, il est en principe sous-traitant et l\'[article 28 du RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj) impose un contrat avec lui. L\'article 35, paragraphe 1, impose une analyse d\'impact relative à la protection des données lorsque le traitement est susceptible d\'engendrer un risque élevé pour les droits et libertés des personnes physiques ; qu\'un chatbot de support atteigne ce seuil dépend des données et de l\'échelle, demandez donc à votre délégué à la protection des données.',
          'Masquez les données personnelles avant qu\'elles n\'atteignent le modèle et les journaux : remplacez noms, adresses e-mail, numéros de téléphone et numéros de compte ou de carte par des marqueurs dans le prompt, et conservez la correspondance hors du modèle. Selon PromptQuorum, récupérer les réponses dans des documents se concilie plus facilement avec les demandes d\'effacement que l\'affinage (fine-tuning) sur des conversations clients, car des données de chat intégrées aux poids du modèle sont difficiles à retirer. C\'est une considération d\'ingénierie qui ne satisfait à elle seule aucune exigence légale.',
          'L\'article 50(1) de l\'[AI Act européen](https://artificialintelligenceact.eu/article/50/) impose aux fournisseurs de concevoir les systèmes d\'IA interagissant directement avec des personnes de sorte que celles-ci soient informées qu\'elles interagissent avec un système d\'IA, sauf si cela ressort clairement pour une personne raisonnablement informée et attentive. Selon un [commentaire de cabinet d\'avocats](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26 août 2026), le Digital Omnibus (règlement (UE) 2026/1744) n\'a pas reporté l\'article 50(1), qui s\'applique donc depuis le 2 août 2026. Que vous soyez fournisseur ou déployeur pour votre propre chatbot dépend de votre montage.',
          'Cette section contient des informations générales issues de sources publiques, consultées le 22 décembre 2026, et ne constitue pas un conseil juridique. Interrogez votre délégué à la protection des données ou un avocat qualifié sur votre cas.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes qui rendent un chatbot de support risqué',
        items: [
          '**Se reposer sur le prompt système comme unique garde-fou.** Les instructions d\'un prompt peuvent être contournées par les saisies de l\'utilisateur — l\'injection de prompt occupe la première place du [Top 10 OWASP pour les applications LLM](https://genai.owasp.org/top-10-for-llm-applications-2026/). Imposez les limites strictes en dehors du modèle : tout ce qui a des conséquences, comme un remboursement ou une modification de compte, doit exiger une validation humaine ou un contrôle d\'autorisation dans votre propre code, pas le jugement du modèle.',
          '**Donner au chatbot plus d\'accès que nécessaire.** Si le bot ne peut que lire le statut d\'une commande, une conversation manipulée ne peut pas modifier une commande. Accordez les permissions les plus étroites, validez les paramètres de chaque appel d\'outil dans votre code et journalisez chaque appel pour pouvoir auditer ce que le modèle a réellement fait.',
          '**Laisser le modèle répondre de mémoire aux questions de politique commerciale.** Un modèle qui improvise une politique de remboursement ou de garantie peut affirmer ce que votre entreprise n\'a jamais proposé. Dans l\'affaire Moffatt c. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)), un tribunal de la Colombie-Britannique a tenu une compagnie aérienne pour responsable d\'informations erronées sur sa politique de remboursement données à un client par son chatbot, en rejetant l\'argument selon lequel le chatbot serait une entité distincte. Il s\'agissait d\'une décision en matière de petites créances, sans valeur de précédent contraignant ailleurs, mais elle montre pourquoi les réponses sur les politiques doivent s\'appuyer sur vos documents de politique à jour plutôt que sur la mémoire du modèle.',
          '**Cacher qu\'il s\'agit d\'un bot ou bloquer l\'accès à un humain.** Indiquez dès le départ aux utilisateurs qu\'ils parlent à une IA et proposez un chemin clair vers une personne. Certaines juridictions, comme l\'UE avec l\'AI Act, exigent dans de nombreux cas d\'informer de l\'interaction avec une IA — vérifiez ce qui s\'applique à votre déploiement. Il s\'agit d\'informations générales, pas de conseils juridiques.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ai-je besoin du plus grand modèle local disponible pour un chatbot de support ?',
            a: 'Non — la constance du suivi des instructions compte plus que la taille brute pour ce cas d\'usage. Un modèle plus petit, bien aligné sur les instructions, qui respecte fiablement les contraintes surpasse souvent un modèle plus grand qui s\'écarte parfois du cadre prévu, tout en étant plus rapide et moins coûteux.',
          },
          {
            q: 'Comment empêcher le chatbot de promettre des choses qu\'il ne devrait pas, comme des remboursements ?',
            a: 'Des contraintes explicites dans le system prompt (par exemple : « ne jamais promettre de remboursement — seul le personnel support peut en autoriser ») combinées à un modèle choisi spécifiquement pour sa fiabilité de suivi des instructions. Testez cette contrainte explicitement avec des prompts adverses avant le déploiement, car c\'est exactement le type de cas limite que les tests génériques manquent.',
          },
          {
            q: 'Le chatbot doit-il toujours essayer de résoudre entièrement chaque problème lui-même ?',
            a: 'Non — intégrez un comportement d\'escalade explicite dans le system prompt (par exemple, transfert vers un humain après un nombre défini d\'échanges non résolus) plutôt que d\'attendre que le modèle résolve tout seul. Un chatbot qui sait quand escalader est plus fiable qu\'un modèle qui continue indéfiniment à tenter une résolution.',
          },
          {
            q: 'Quelle importance a la vitesse de réponse pour un chatbot de support ?',
            a: 'Importante, mais secondaire par rapport à la fiabilité — une réponse rapide qui viole une contrainte ou donne une information erronée cause plus de tort qu\'une réponse un peu plus lente mais constamment correcte. Optimisez d\'abord le suivi des instructions, puis ajustez la vitesse parmi les modèles qui atteignent ce niveau.',
          },
          {
            q: 'Quel LLM local tester en premier pour un chatbot de support client ?',
            a: 'Commencez par le plus petit modèle de la présélection de PromptQuorum qui tient dans votre mémoire et couvre vos langues : Gemma 4 12B et Qwen3.5 9B sont des téléchargements d\'environ 8 Go sur Ollama, gpt-oss-20b pèse 14 Go et Granite 4.0 H-Small 19 Go. PromptQuorum ne les a pas classés ; menez vos propres tests avec votre vrai prompt système.',
          },
          {
            q: 'L\'auto-hébergement du modèle rend-il un chatbot de support conforme au RGPD ?',
            a: 'Non. L\'auto-hébergement supprime l\'envoi du texte des conversations à l\'API d\'un fournisseur de modèle, mais d\'autres obligations demeurent, comme l\'information des clients, un contrat de sous-traitance si un prestataire héberge le modèle pour vous (article 28) et une analyse d\'impact lorsqu\'elle est requise (article 35). Il s\'agit d\'informations générales, pas de conseils juridiques.',
          },
          {
            q: 'Puis-je utiliser Open WebUI comme chat destiné aux clients de mon bot de support ?',
            a: 'Vérifiez d\'abord sa licence. Selon la [licence d\'Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), la marque doit rester, sauf si le déploiement compte au plus 50 utilisateurs finaux sur toute période glissante de 30 jours ou si vous disposez d\'une autorisation écrite ou d\'une licence entreprise. Lisez le texte de licence de chaque outil avant le lancement.',
          },
        ],
      },
      relatedReading: {
        title: 'Pour aller plus loin',
        items: [
          '[LLM locaux pour le support client et les centres d\'appels en entreprise (guide 2026)](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[Quel LLM local fournit une sortie JSON structurée fiable ?](/fr/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-ja.webp',
    title: 'カスタマーサポートチャットボットに最適なローカルLLMとは？',
    seoTitle: 'サポートチャットボットに最適なローカルLLMは？ 2026',
    metaDescription: 'サポートチャットボット向けローカルLLMの選び方。指示追従を最優先に、Apache 2.0の4モデル、運用ツール、GDPRとAI法の基本を整理します。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'カスタマーサポートチャットボットにローカルLLMを導入する開発者',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>PromptQuorumの見立てでは、サポートチャットボット用のローカルモデルはベンチマークの点数ではなく、指示追従の一貫性で選びます。範囲を守る、範囲外の依頼を断る、形式を保つ、の三点です。</strong>制約を確実に守る小さめのモデルが、逸脱しがちな大きなモデルを上回ることもあります。',
    quickAnswerTop: {
      ja: {
        question: 'カスタマーサポートチャットボット向けのローカルLLMでは何を重視すべきですか？',
        answer: '素の性能よりも一貫した指示追従を優先してください。モデルは定義された範囲内に確実にとどまり、対応すべきでないリクエスト（返金の約束など）を拒否し、応答フォーマットを毎回守る必要があります。一般的なベンチマークスコアだけで選ぶのではなく、実際に使うシステムプロンプトと現実的なエッジケースに対して候補モデルをテストしてください。',
        bullets: [
          'サポート用途では、パラメータ数の多さよりも一貫した指示追従のほうが重要',
          '汎用ベンチマークではなく、実際のシステムプロンプトと制約リストに対してテストする',
          '対応すべき時に確実に人間へエスカレーションするモデルは、まったくエスカレーションしないが時々範囲を超えるモデルより価値が高い',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'サポートチャットボットでは、モデルの素の性能やサイズよりも指示追従の一貫性のほうが重要',
          'サポートチャットボットは、範囲内に確実にとどまり、範囲外のリクエストを拒否し、ほとんどの応答ではなく毎回のフォーマットルールを守る必要がある',
          '選定前に、実際のシステムプロンプトと現実的なエッジケースに対して候補モデルをテストする — 汎用ベンチマークはサポート特有の信頼性をうまく予測できない',
          'モデルが常にすべての問題を完全解決してくれることに頼るのではなく、明示的なエスカレーション動作（N回の未解決のやり取り後に人間へ引き継ぐなど）を組み込む',
          'PromptQuorumが最初に試すことを勧める候補（順位ではありません）：gpt-oss-20b、Gemma 4 12B、Qwen3.5 9B、IBM Granite 4.0 H-Small。モデルカードによればいずれもApache 2.0です。PromptQuorumは本ページのために、これらの指示追従テストを実施していません',
          'モデルを自社で動かせば、チャット内容をモデル提供元のAPIに送らずに済みますが、GDPRの義務はなくなりません。また、EUのAI法（AI Act）第50条第1項は、多くの場合にAIシステムと対話していることを知らせるよう求めています。一般的な情報であり、法的助言ではありません',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'PromptQuorumの見立てでは、カスタマーサポートチャットボットに最適なローカルLLMは、必ずしも最大・最高ベンチマークのモデルではなく、指示追従が一貫しているモデルです。' },
          { type: 'plain-terms', text: '簡単に言うと、技術的には賢くても時々指示を無視するモデルではなく、ルールを毎回確実に守るモデルを選びましょう。' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'なぜここでは指示追従が素の性能より重要なのか',
        content: [
          '<strong>サポートチャットボットのシステムプロンプトには通常、厳格な制約がエンコードされています。返金を約束しない、社内ドキュメントを共有しない、一定回数の未解決のやり取り後にエスカレーションする、定義された製品範囲内にとどまる、といった内容です。</strong> こうした制約は、モデルが一貫して守ってこそ価値があります。制約を95%の時間守るモデルでも、残りのケースで実際に問題を引き起こします。そしてその残りのケースこそ、誤った答えが最も重大な結果をもたらす場面（無許可の返金約束、範囲逸脱）だからです。',
          'だからこそPromptQuorumは、この用途で決定的な要因になるのは、素の推論力や汎用ベンチマークの性能ではなく、指示追従の信頼性だと考えています。一般知識ではやや劣っていても制約を安定して守れるモデルは、時々逸脱するより高性能なモデルを上回ることがあります。サポート品質は、ピーク時の知性ではなく、一貫性と予測可能性で測られるからです。',
          'チャットボットが構造化要素（番号付きのトラブルシューティング手順、システムが解析するエスカレーショントリガーなど）を組み込む場合は、フォーマットの信頼性も重要です。サポートフローが一貫した出力フォーマットに依存する場合は、[ローカルLLMで信頼できる構造化出力を得る方法についてのPromptQuorumのガイド](/ja/prompt-bites/best-structured-json-output-local-llm)も参照してください。',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'PromptQuorumの候補リスト：最初に試す4つのローカルモデル',
        content: [
          '<strong>この候補リストは、各自のテストの出発点であり、順位ではありません。PromptQuorumは本ページのために、これらのモデルの指示追従テストを実施していません。</strong>選定基準は、モデルカードにApache 2.0と記載があること、コンテキスト長が128Kトークン以上であること、Ollamaの既定ダウンロードが20 GB以下であること（いずれもOllamaライブラリのページによる）、同ページでツール対応が示されていることです。数値はモデルカード（[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b)、[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B)、[Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)）とOllamaライブラリのページ（[gpt-oss](https://ollama.com/library/gpt-oss)、[gemma4](https://ollama.com/library/gemma4)、[qwen3.5](https://ollama.com/library/qwen3.5)、[granite4](https://ollama.com/library/granite4)）によるもので、2026年12月22日に確認しました。',
          '4つのモデルは挙動が異なるため、実際に使う設定で個別にテストしてください。モデルカードによれば、Qwen3.5は既定で思考（thinking）が有効で、<code>enable_thinking: False</code>で無効にできます。Gemma 4はシステムプロンプトの先頭に置く<code>&lt;|think|&gt;</code>トークンで思考を有効にします。gpt-ossは推論の強度（low、medium、high）をシステムプロンプトで指定し、harmony形式の応答を前提としますが、これはチャットテンプレートが適用します。見えない推論は毎回の待ち時間を増やすため、有効時と無効時で応答時間を測ってください。',
          '対応言語は別途テストが必要です。gpt-oss-20bのカードには対応言語の記載がなく、IBMはGraniteのカードで多言語での性能が英語のタスクと異なる場合があると述べ、Gemma 4のカードは事実の正確さを制限事項に挙げています。より新しいモデルもあり、OllamaライブラリにもQwen3.6とQwen3.8も掲載されています（2026年12月22日確認）。より大規模な構成は姉妹ページ[エンタープライズ向けカスタマーサポート・コールセンター用ローカルLLM比較（2026年）](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)で扱っています。',
        ],
        columns: ['モデル', 'ライセンス（カード）', 'コンテキスト（Ollama）', '対応言語（カード）', 'サイズ（Ollamaタグ）'],
        rows: [
          { 'モデル': 'gpt-oss-20b', 'ライセンス（カード）': 'Apache 2.0', 'コンテキスト（Ollama）': '128K', '対応言語（カード）': '記載なし', 'サイズ（Ollamaタグ）': '14 GB（gpt-oss:20b）' },
          { 'モデル': 'Gemma 4 12B', 'ライセンス（カード）': 'Apache 2.0', 'コンテキスト（Ollama）': '256K', '対応言語（カード）': '140以上（35以上は即利用可）', 'サイズ（Ollamaタグ）': '7.7-8.0 GB（gemma4:12b）' },
          { 'モデル': 'Qwen3.5 9B', 'ライセンス（カード）': 'Apache 2.0', 'コンテキスト（Ollama）': '256K', '対応言語（カード）': '201の言語・方言', 'サイズ（Ollamaタグ）': '6.6-7.6 GB（qwen3.5:9b）' },
          { 'モデル': 'Granite 4.0 H-Small', 'ライセンス（カード）': 'Apache 2.0', 'コンテキスト（Ollama）': 'タグ1M／カード128K', '対応言語（カード）': '12言語（日・韓・アラビア語含む）', 'サイズ（Ollamaタグ）': '19 GB（granite4:small-h）' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'モデルは一つの層にすぎません：周辺に用意するもの',
        content: [
          '<strong>モデルはサポートチャットボットの一つの層にすぎず、周辺の層が結果の多くを左右します。</strong>PromptQuorumによる、パイロット運用向けのチェックリストです。',
        ],
        items: [
          '**自社ドキュメントに基づいて回答させる。** 質問ごとに最新のポリシーやヘルプセンターの文章を取得し、それに基づいて回答させ、出典を示させます。回答はモデルの入れ替えではなく、文書の更新に合わせて変わります。',
          '**操作は確認付きの型付きツールの背後に置く。** 返金、住所変更、解約はパラメータを検証したツール呼び出しにし、明示的な承認ステップを設けます。詳しくは下の「サポートチャットボットを危険にする典型的なミス」を参照してください。',
          '**引き継ぎを機能として設計する。** ボットがエスカレーションするとき、短い要約、取得した文書、ツール呼び出しの結果を担当者に渡し、顧客が同じ説明を繰り返さずに済むようにします。',
          '**2種類のモデルサイズを検討する。** 定型的な質問は小さなモデルに、難しい質問は大きなモデルに振り分ける方法があります。ルーティングのルールを試験・保守する手間が増えるため、まず1つのモデルで始め、コストや応答時間が必要とする場合にだけ2つ目を追加します。',
          '**リスクの低いチケット種別から始める。** 注文状況、営業時間、パスワード再設定の手順は、返金トラブルより確認しやすい内容です。パイロットの結果を確認してから対象を広げます。',
          '**パイロットを計測する。** 取得した文書に基づく回答の数、人への引き継ぎ、応答時間、検索の取りこぼしを数え、開始前に自社の目標値を決めます。',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: '候補モデルを実際にテストする方法',
        items: [
          '**汎用プロンプトではなく、実際のシステムプロンプトでテストする。** モデルの指示追従の質は、制約の記述方法によって変わります。簡略化した代替プロンプトではなく、実際にデプロイするプロンプトに対して候補を評価してください。',
          '**アドバーサリアルな入力とエッジケースをテストに含める。** 顧客は範囲外のことを要求したり、返金の約束を引き出そうとしたり、想定した境界を超えようとしたりします。通常ケースのテストではモデルの挙動が分からないため、これらを明示的にテストしてください。',
          '**フォーマットの一貫性を1回ではなく複数回の実行で確認する。** フローが番号付き手順や構造化出力に依存する場合は、同種のリクエストを複数回実行し、最初の1回だけでなく、フォーマットが一貫して保たれることを確認してください。',
          '**エスカレーション動作が実際にトリガーされるか検証する。** システムプロンプトがN回の未解決のやり取り後に人間へエスカレーションすると指定している場合、モデルが解決を無期限に試み続けるのではなく、実際にそれを実行するかを明示的にテストしてください。',
          '**テストセットは自社のチケットから、言語ごとに作る。** 実際のチケットから個人情報を取り除いたうえで、対応する言語を別々にテストします。言語によって品質が異なる場合があり（Granite 4.0 H-Smallのカードもそう述べています）、日本語では敬語（丁寧語・尊敬語・謙譲語）の使い分けが自社の文体ルールに合うかも確認します。日本語の読解や敬語の扱いに差が出る場面があることは、[GiftXのオンプレミスLLM解説記事](https://ai.giftx.co.jp/blog/on-premise-llm/)でも指摘されています。',
          '**テストセットを保管し、変更のたびに再実行する。** モデルのバージョン、量子化、システムプロンプト、検索の変更は挙動を変えることがあります。同じケースを再実行し、変更の前後を比べます。',
        ],
      },
      tools: {
        id: 'tools',
        title: 'モデルの提供とチャットボット構築に使うツール',
        content: [
          '<strong>Ollamaがモデルを動かし、残る3つのツールがチャット画面、文書検索、ワークフローを加えます。</strong>リリースとライセンスは2026年12月22日にGitHubリポジトリで確認しました。4つとも直近2週間以内にリリースがあり、更新停止の警告には該当しません。',
          '顧客向けにチャットボットを提供する前に、ライセンスを確認してください。[Open WebUIのライセンス](https://github.com/open-webui/open-webui/blob/main/LICENSE)によれば、ブランド表記は、30日間のどの期間でもエンドユーザーが50人以下である場合、または書面の許可もしくはエンタープライズライセンスがある場合を除き、変更・削除できません。[Difyのライセンス](https://github.com/langgenius/dify/blob/main/LICENSE)によれば、マルチテナント環境の運用にはDifyの書面による許可が必要で、フロントエンドのロゴと著作権表示は残す必要があります。これはPromptQuorumによる要約です。公開前に全文を読んでください。AnythingLLMのREADMEには、MITライセンスのもとで埋め込み可能なチャットウィジェット（Docker版のみ）が記載されています。',
        ],
        columns: ['ツール', '役割', 'ライセンス', '最新リリース（確認日）'],
        rows: [
          { 'ツール': '[Ollama](https://github.com/ollama/ollama)', '役割': 'モデルの実行、ローカルREST API', 'ライセンス': 'MIT', '最新リリース（確認日）': 'v0.40.25（2026年12月19日）' },
          { 'ツール': '[Open WebUI](https://github.com/open-webui/open-webui)', '役割': 'Ollama用のセルフホスト型チャット画面', 'ライセンス': 'Open WebUI License（ブランド表記条項）', '最新リリース（確認日）': 'v0.14.3（2026年12月18日）' },
          { 'ツール': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', '役割': '文書チャット、エージェント、埋め込みウィジェット', 'ライセンス': 'MIT', '最新リリース（確認日）': 'v1.21.0（2026年12月11日）' },
          { 'ツール': '[Dify](https://github.com/langgenius/dify)', '役割': 'ビジュアルワークフロー、ナレッジ、アプリ／API公開', 'ライセンス': 'Difyライセンス（Apache 2.0＋条件）', '最新リリース（確認日）': 'v1.21.0（2026年12月11日）' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: '顧客データ、GDPR、AI法',
        content: [
          '<strong>モデルを自社サーバーで動かせば、チャット内容をモデル提供元のAPIに送らずに済みますが、チャットボットを運営する組織のGDPR上の義務は残ります。</strong>ホスティング事業者やGPUレンタル事業者がモデルを動かす場合、その事業者は通常、処理者にあたり、[GDPR第28条](https://eur-lex.europa.eu/eli/reg/2016/679/oj)により契約が必要です。第35条第1項は、処理が自然人の権利と自由に高いリスクをもたらすおそれがある場合に、データ保護影響評価を求めています。サポートチャットボットがこれに当たるかはデータと規模によるため、データ保護責任者に確認してください。',
          '個人データは、モデルとログに届く前にマスクします。氏名、メールアドレス、電話番号、口座番号やカード番号をプロンプト内でプレースホルダーに置き換え、対応表はモデルの外で保管します。PromptQuorumの見方では、文書から回答を取得する方式は、顧客チャットでのファインチューニングより削除要求に対応しやすくなります。モデルの重みに混ざったチャットデータは取り除くのが難しいためです。これは技術上の検討事項であり、それだけで法的要件を満たすものではありません。',
          '[EUのAI法](https://artificialintelligenceact.eu/article/50/)第50条第1項は、人と直接やり取りするAIシステムについて、相手がAIシステムとやり取りしていることを知らされるよう、提供者が設計することを求めています。ただし、合理的に情報を得て注意深い人にとって明らかな場合は除きます。[法律事務所の解説](https://bratby.law/digital-omnibus-ai-high-risk-delay/)（2026年8月26日）によれば、デジタル・オムニバス（規則（EU）2026/1744）は第50条第1項を延期しておらず、2026年8月2日から適用されます。自社のチャットボットで提供者と展開者のどちらに当たるかは、構成によって異なります。',
          'この節は公開情報に基づく一般的な情報（2026年12月22日時点で確認）であり、法的助言ではありません。個別の事案については、データ保護責任者または資格を持つ弁護士に相談してください。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'サポートチャットボットを危険にする典型的なミス',
        items: [
          '**システムプロンプトだけを唯一の防御にする。** プロンプト内の指示はユーザー入力で上書きされる可能性があり、プロンプトインジェクションは[OWASPのLLMアプリケーション向けTop 10](https://genai.owasp.org/top-10-for-llm-applications-2026/)で第1位です。厳格な制限はモデルの外側で強制してください。返金やアカウント変更など結果を伴う操作は、モデルの判断ではなく、人間の承認または自社コード内の権限チェックを必須にします。',
          '**必要以上のアクセス権をチャットボットに与える。** ボットが注文状況の読み取りしかできなければ、操作された会話でも注文は変更できません。最小限の権限だけを付与し、すべてのツール呼び出しのパラメータを自社コードで検証し、各呼び出しをログに記録して、モデルが実際に何をしたか監査できるようにします。',
          '**ポリシーに関する質問をモデルの記憶で答えさせる。** 返金や保証のポリシーを即興で答えるモデルは、自社が提供したことのない内容を述べてしまうことがあります。Moffatt v. Air Canada（[2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)）で、カナダのブリティッシュコロンビア州の審判所は、航空会社のチャットボットが顧客に誤った返金ポリシーを案内したことについて同社の責任を認め、チャットボットは別個の主体であるという主張を退けました。これは少額請求を扱う審判所の判断であり、他の地域で拘束力のある先例ではありませんが、ポリシーに関する回答はモデルの記憶ではなく最新のポリシー文書に基づかせるべき理由を示しています。',
          '**ボットであることを隠す、または人間への導線を塞ぐ。** AIと会話していることを最初に伝え、人間への明確な導線を用意します。EUのAI法のように、多くの場合にAIとのやり取りの開示を求める法域もあるため、自社の運用に何が当てはまるか確認してください。これは一般的な情報であり、法的助言ではありません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'サポートチャットボットには利用可能な最大のローカルモデルが必要ですか？',
            a: 'いいえ。この用途では素のサイズよりも指示追従の一貫性のほうが重要です。制約を確実に守る、よく調整された小型モデルは、時々指示から外れる大型モデルを上回ることが多く、しかもより高速で低コストです。',
          },
          {
            q: 'チャットボットが返金など約束すべきでないことを約束しないようにするにはどうすればよいですか？',
            a: 'システムプロンプトへの明示的な制約（例：「返金を約束しないでください。返金の許可はサポート担当者のみが行えます」）と、指示追従の信頼性を重視して選んだモデルを組み合わせます。この制約は展開前にアドバーサリアルなプロンプトで明示的にテストしてください。まさに汎用テストでは見落としがちなエッジケースだからです。',
          },
          {
            q: 'チャットボットは常にすべての問題を自力で完全に解決しようとすべきですか？',
            a: 'いいえ。モデルがすべてを解決することを期待するのではなく、システムプロンプトに明示的なエスカレーション動作（例：一定回数の未解決のやり取り後に人間へ引き継ぐ）を組み込んでください。いつエスカレーションすべきか分かっているチャットボットは、無期限に解決を試み続けるチャットボットより信頼できます。',
          },
          {
            q: 'サポートチャットボットにとって応答速度はどれくらい重要ですか？',
            a: '重要ですが、信頼性に次ぐ位置づけです。制約に違反したり誤情報を与えたりする速い応答は、少し遅くても一貫して正しい応答よりも大きな害を及ぼします。まず指示追従を最適化し、その基準を満たすモデルの中で速度を調整してください。',
          },
          {
            q: 'カスタマーサポートチャットボットでは、まずどのローカルLLMを試すべきですか？',
            a: 'PromptQuorumの候補リストから、メモリに収まり、必要な言語に対応する最も小さなモデルから始めてください。Gemma 4 12BとQwen3.5 9BはOllamaで約8 GB、gpt-oss-20bは14 GB、Granite 4.0 H-Smallは19 GBです。PromptQuorumは順位付けをしていないため、実際のシステムプロンプトで自分でテストしてください。',
          },
          {
            q: 'モデルを自社で動かせば、サポートチャットボットはGDPRに準拠しますか？',
            a: 'いいえ。自社で動かせばチャット内容をモデル提供元のAPIに送ることはなくなりますが、顧客への通知、事業者がモデルをホストする場合の処理者契約（第28条）、必要な場合のデータ保護影響評価（第35条）といった義務は残ります。これは一般的な情報であり、法的助言ではありません。',
          },
          {
            q: 'Open WebUIを、顧客向けのサポートボットのチャット画面として使えますか？',
            a: 'まずライセンスを確認してください。[Open WebUIのライセンス](https://github.com/open-webui/open-webui/blob/main/LICENSE)によれば、30日間のどの期間でもエンドユーザーが50人以下である場合、または書面の許可もしくはエンタープライズライセンスがある場合を除き、ブランド表記を残す必要があります。公開前に各ツールのライセンス全文を読んでください。',
          },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[エンタープライズ向けカスタマーサポート・コールセンター用ローカルLLM比較（2026年）](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[信頼性の高い構造化JSON出力に最適なローカルLLMは？](/ja/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-zh.webp',
    title: '客户支持聊天机器人的最佳本地LLM是什么？',
    seoTitle: '客户支持聊天机器人本地LLM选型指南与推荐 2026',
    metaDescription: '为客户支持聊天机器人选本地LLM：先看指令遵循的可靠性，再测试4个Apache 2.0候选模型，并了解部署工具、GDPR与欧盟AI法案要点。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '为客户支持聊天机器人部署本地LLM的开发者',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>PromptQuorum认为，为客户支持聊天机器人选本地模型，应看它遵循指令是否一致，而不是基准分数：留在范围内、拒绝越界请求、保持格式。</strong>能可靠遵守约束的较小模型，可能胜过偏离脚本的更大模型。',
    quickAnswerTop: {
      zh: {
        question: '为客户支持聊天机器人选择本地LLM时应关注什么？',
        answer: '优先考虑一致的指令遵循能力，而不是单纯的能力强弱：模型需要可靠地保持在其设定范围内，拒绝不该处理的请求（例如承诺退款），并且每次都遵守回复格式。用你实际的系统提示词和现实中的边界情况来测试候选模型，而不是仅凭通用基准分数来选择。',
        bullets: [
          '在支持场景中，一致的指令遵循比参数量更重要',
          '用你实际的系统提示词和约束清单测试，而不是通用基准',
          '在该升级时可靠升级给人工处理的模型，比从不升级但偶尔越界的模型更有价值',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '对支持聊天机器人而言，指令遵循的一致性比模型的原始能力或规模更重要',
          '支持聊天机器人需要可靠地保持在范围内、拒绝超出范围的请求，并且每一次回复都遵守格式规则，而不只是大多数时候',
          '选定前用你实际的系统提示词和现实的边界情况测试候选模型——通用基准无法很好地预测支持场景特有的可靠性',
          '内置明确的升级行为（在N次未解决的对话后转交人工），而不是依赖模型每次都能完全解决问题',
          'PromptQuorum建议优先测试的候选（不是排名）：gpt-oss-20b、Gemma 4 12B、Qwen3.5 9B和IBM Granite 4.0 H-Small，据模型卡均为Apache 2.0；PromptQuorum没有为本页对它们做过指令遵循测试',
          '自己运行模型可以避免把聊天内容发送到模型提供方的API，但不会免除GDPR义务；此外，欧盟《人工智能法》第50条第1款在许多情况下要求告知人们他们正在与AI系统交互；以上为一般性信息，不构成法律意见',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'PromptQuorum认为，客户支持聊天机器人的最佳本地LLM是指令遵循一致的模型，而不一定是规模最大或基准分数最高的模型。' },
          { type: 'plain-terms', text: '简单来说：选择一个每次都能可靠遵守你规则的模型，而不是技术上更聪明但偶尔会忽略指令的模型。' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: '为什么在这里指令遵循比原始能力更重要',
        content: [
          '<strong>支持聊天机器人的系统提示词通常编码了硬性约束：不承诺退款、不分享内部文档、在一定数量的未解决对话后升级、保持在设定的产品范围内。</strong> 这些约束只有在模型持续遵守时才有价值——一个95%的时间都遵守约束的模型，在剩下的情况中仍会造成实际问题，而这些失败恰恰是错误答案影响最大的场景（未经授权的退款承诺、越出范围）。',
          '因此PromptQuorum认为，指令遵循的可靠性，而不是原始推理能力或通用基准表现，是这一具体场景的决定性因素。一个通用知识略弱但在遵守约束上可靠的模型，可能胜过一个偶尔偏离的能力更强的模型，因为支持质量是靠一致性和可预测性来衡量的，而不是靠峰值智能。',
          '如果你的聊天机器人集成了结构化元素（编号的排障步骤、系统解析的升级触发条件），格式的可靠性同样重要——如果你的支持流程依赖一致的输出格式，可以参考PromptQuorum的[关于让本地LLM可靠输出结构化结果的指南](/zh/prompt-bites/best-structured-json-output-local-llm)。',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'PromptQuorum候选清单：优先测试的四个本地模型',
        content: [
          '<strong>这份候选清单是你自己测试的起点，不是排名，PromptQuorum没有为本页对这些模型做过指令遵循测试。</strong>入选标准：模型卡标明Apache 2.0许可，上下文窗口至少128K token，Ollama默认下载不超过20 GB（均以Ollama库页面为准），且该页面列出工具支持。数据来自模型卡（[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b)、[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B)、[Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)）和Ollama库页面（[gpt-oss](https://ollama.com/library/gpt-oss)、[gemma4](https://ollama.com/library/gemma4)、[qwen3.5](https://ollama.com/library/qwen3.5)、[granite4](https://ollama.com/library/granite4)），核对日期为2026年12月22日。',
          '四个模型的行为各不相同，请用你实际部署的设置分别测试。据其模型卡，Qwen3.5默认开启思考（thinking），可用<code>enable_thinking: False</code>关闭；Gemma 4通过系统提示开头的<code>&lt;|think|&gt;</code>标记开启思考；gpt-oss在系统提示中设置推理强度（low、medium或high），并要求使用harmony响应格式，聊天模板会自动应用。隐藏的推理会增加每次回复的等待时间，请分别测量开启和关闭时的响应时间。',
          '语言支持需要单独测试。gpt-oss-20b的模型卡没有列出语言，IBM在Granite模型卡中说明多语言表现可能与英语任务不同，Gemma 4模型卡把事实准确性列入局限。更新的模型也已出现：Ollama库还列出Qwen3.6和Qwen3.8（2026年12月22日核对）；更大规模的部署见姊妹页面[企业客户支持与呼叫中心最佳本地LLM方案（2026年）](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)。',
        ],
        columns: ['模型', '许可（模型卡）', '上下文（Ollama）', '语言（模型卡）', '下载（Ollama标签）'],
        rows: [
          { '模型': 'gpt-oss-20b', '许可（模型卡）': 'Apache 2.0', '上下文（Ollama）': '128K', '语言（模型卡）': '未说明', '下载（Ollama标签）': '14 GB（gpt-oss:20b）' },
          { '模型': 'Gemma 4 12B', '许可（模型卡）': 'Apache 2.0', '上下文（Ollama）': '256K', '语言（模型卡）': '140+（35+开箱即用）', '下载（Ollama标签）': '7.7-8.0 GB（gemma4:12b）' },
          { '模型': 'Qwen3.5 9B', '许可（模型卡）': 'Apache 2.0', '上下文（Ollama）': '256K', '语言（模型卡）': '201种语言和方言', '下载（Ollama标签）': '6.6-7.6 GB（qwen3.5:9b）' },
          { '模型': 'Granite 4.0 H-Small', '许可（模型卡）': 'Apache 2.0', '上下文（Ollama）': '标签1M／卡128K', '语言（模型卡）': '列出12种，含ja、ko、ar', '下载（Ollama标签）': '19 GB（granite4:small-h）' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: '模型只是其中一层：围绕它要搭建什么',
        content: [
          '<strong>模型只是客户支持聊天机器人的一层，周围的各层在很大程度上决定结果。</strong>以下是PromptQuorum给试点准备的检查清单：',
        ],
        items: [
          '**让回答基于你自己的文档。** 针对每个问题检索当前的政策和帮助中心文本，让机器人据此作答并注明来源，这样回答随文档变化，而不是随模型更换而变化。',
          '**把操作放在带确认的类型化工具之后。** 退款、地址变更和取消订单应是参数经过校验、并带有明确审批步骤的工具调用，详见下文“让客服聊天机器人变得不安全的常见错误”。',
          '**把转接当作功能来规划。** 机器人升级转人工时，把简短摘要、检索到的文档和工具调用结果一并交给人工客服，避免客户重复讲述。',
          '**考虑两种模型规格。** 一种做法是把常规问题交给小模型，把较难的问题交给较大的模型；这会增加需要测试和维护的路由规则，所以先用一个模型，只有成本或响应时间需要时再加第二个。',
          '**先从几类低风险工单开始。** 订单状态、营业时间和重置密码步骤比退款争议更容易核对；审阅试点结果后再扩大范围。',
          '**跟踪试点。** 统计基于检索文档的回答数、转人工次数、响应时间和检索未命中次数，并在上线前设定你自己的目标。',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: '如何真正测试候选模型',
        items: [
          '**用你真实的系统提示词测试，而不是通用提示词。** 模型的指令遵循质量会因你具体约束的表述方式而变化——用你实际会部署的提示词评估候选模型,而不是简化的替代版本。',
          '**在测试中加入对抗性输入和边界情况。** 用户会提出超出范围的请求、试图套取退款承诺，或突破预期边界——要明确测试这些情况，因为常规测试无法揭示模型在这些情况下的表现。',
          '**在多次运行中检查格式一致性,而不只是一次。** 如果你的流程依赖编号步骤或结构化输出，多次运行同类请求，确认格式能持续保持一致,而不只是第一次运气好。',
          '**验证升级行为是否真正触发。** 如果你的系统提示词规定在N次未解决对话后升级给人工，要明确测试模型是否真的会这样做，而不是无限期地继续尝试解决。',
          '**用你自己的工单建立测试集，按语言分别测试。** 先从真实工单中去除个人信息，再分别测试你支持的每种语言：不同语言的质量可能不同（Granite 4.0 H-Small的模型卡就是这样说的），礼貌用语和格式习惯也因语言而异。',
          '**保留测试集，每次变更后重新运行。** 新的模型版本、量化方式、系统提示或检索方式的改动都可能改变行为；重跑同样的用例，对比前后结果。',
        ],
      },
      tools: {
        id: 'tools',
        title: '用于提供模型和搭建聊天机器人的工具',
        content: [
          '<strong>Ollama负责提供模型；另外三个工具补充聊天界面、文档检索或工作流。</strong>版本和许可已于2026年12月22日在GitHub仓库核对：四个项目在此前两周内都有发布，因此不适用停止维护的警告。',
          '向客户提供聊天机器人之前，请先核对许可。据[Open WebUI许可](https://github.com/open-webui/open-webui/blob/main/LICENSE)，除非部署在任意滚动30天内的终端用户不超过50人，或你持有书面许可或企业许可，否则不得更改或移除其品牌标识。据[Dify许可](https://github.com/langgenius/dify/blob/main/LICENSE)，运行多租户环境需要Dify的书面授权，其前端的标识和版权信息必须保留。这是PromptQuorum的概括，上线前请阅读全文。AnythingLLM的README列出了可嵌入的聊天组件（仅Docker版），许可为MIT。',
        ],
        columns: ['工具', '作用', '许可', '最新版本（核对日期）'],
        rows: [
          { '工具': '[Ollama](https://github.com/ollama/ollama)', '作用': '运行模型，本地REST API', '许可': 'MIT', '最新版本（核对日期）': 'v0.40.25（2026年12月19日）' },
          { '工具': '[Open WebUI](https://github.com/open-webui/open-webui)', '作用': 'Ollama的自托管聊天界面', '许可': 'Open WebUI License（品牌条款）', '最新版本（核对日期）': 'v0.14.3（2026年12月18日）' },
          { '工具': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', '作用': '文档对话、智能体、可嵌入聊天组件', '许可': 'MIT', '最新版本（核对日期）': 'v1.21.0（2026年12月11日）' },
          { '工具': '[Dify](https://github.com/langgenius/dify)', '作用': '可视化工作流、知识库、发布为应用或API', '许可': 'Dify许可（Apache 2.0＋附加条件）', '最新版本（核对日期）': 'v1.21.0（2026年12月11日）' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: '客户数据、GDPR与AI法案',
        content: [
          '<strong>在自己的服务器上运行模型，可以避免把聊天内容发送到模型提供方的API，但运营聊天机器人的组织仍须履行GDPR义务。</strong>如果托管或GPU租赁服务商替你运行模型，该服务商通常即为处理者，[GDPR第28条](https://eur-lex.europa.eu/eli/reg/2016/679/oj)要求与其签订合同。第35条第1款要求，处理可能对自然人的权利和自由造成高风险时，须进行数据保护影响评估；客户支持聊天机器人是否达到这一门槛取决于数据和规模，请咨询你的数据保护官。',
          '在个人数据到达模型和日志之前先做脱敏：在提示中用占位符替换姓名、电子邮件、电话号码以及账户或银行卡号，并把对应关系保存在模型之外。PromptQuorum认为，从文档中检索答案比用客户聊天记录做微调（fine-tuning）更容易应对删除请求，因为混入模型权重的聊天数据很难移除。这是一项工程层面的考虑，本身并不满足任何法律要求。',
          '[欧盟《人工智能法》](https://artificialintelligenceact.eu/article/50/)第50条第1款要求提供者设计与自然人直接交互的AI系统，使相关人员被告知他们正在与AI系统交互，除非对于合理知情且谨慎的人来说这一点显而易见。据[律师事务所的评述](https://bratby.law/digital-omnibus-ai-high-risk-delay/)（2026年8月26日），数字综合法案（Regulation (EU) 2026/1744）没有推迟第50条第1款，因此它自2026年8月2日起适用。你的聊天机器人属于提供者还是部署者，取决于你的具体架构。',
          '本节为基于公开来源的一般性信息（查阅于2026年12月22日），不构成法律意见。就你的具体情况，请咨询数据保护官或有资质的律师。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '让客服聊天机器人变得不安全的常见错误',
        items: [
          '**把系统提示词当作唯一的防线。** 提示词中的指令可能被用户输入覆盖——提示词注入位列 [OWASP 大语言模型应用 Top 10](https://genai.owasp.org/top-10-for-llm-applications-2026/) 第一位。应在模型之外强制执行硬性限制：凡是会产生后果的操作，例如退款或账户变更，都应要求人工批准或在您自己的代码中进行权限检查，而不是交由模型判断。',
          '**给聊天机器人超出所需的权限。** 如果机器人只能读取订单状态，被操纵的对话也无法修改订单。授予最小权限，在您的代码中校验每次工具调用的参数，并记录每次调用，以便审计模型实际做了什么。',
          '**让模型凭记忆回答政策问题。** 临场编造退款或保修政策的模型，可能说出贵公司从未提供过的内容。在 Moffatt v. Air Canada 案（[2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)）中，加拿大不列颠哥伦比亚省的一家裁判庭裁定，一家航空公司须对其聊天机器人向客户提供的错误退款政策信息负责，并驳回了聊天机器人是独立实体的抗辩。这是一项小额索赔裁决，在其他地方不构成有约束力的先例，但它说明了为什么政策类回答应来自您当前的政策文件，而不是模型记忆。',
          '**隐瞒其是机器人，或堵住转人工的通道。** 一开始就告知用户他们正在与 AI 对话，并提供转接真人的清晰途径。部分法域（例如欧盟的《人工智能法》）在许多情况下要求披露与 AI 的交互——请确认哪些规定适用于您的部署。这是一般性信息，不构成法律意见。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持聊天机器人需要使用可用的最大本地模型吗？',
            a: '不需要——对这一场景而言，指令遵循的一致性比原始规模更重要。一个能可靠遵守约束、经过良好调优的较小模型，往往胜过一个偶尔偏离脚本的更大模型，而且运行更快、成本更低。',
          },
          {
            q: '如何防止聊天机器人承诺不该承诺的事情，比如退款？',
            a: '在系统提示词中加入明确约束（例如"不要承诺退款——只有支持人员才能授权退款"），并选择一个专门因指令遵循可靠性而挑选的模型。在部署前用对抗性提示明确测试这一约束，因为这正是通用测试容易忽略的边界情况。',
          },
          {
            q: '聊天机器人应该总是自己尝试完全解决每个问题吗？',
            a: '不应该——在系统提示词中内置明确的升级行为（例如在一定数量的未解决对话后转交人工），而不是期望模型解决一切。懂得何时升级的聊天机器人，比无限期继续尝试解决的聊天机器人更可靠。',
          },
          {
            q: '响应速度对支持聊天机器人有多重要？',
            a: '重要,但次于可靠性——一个违反约束或给出错误信息的快速响应,造成的危害比稍慢但始终正确的响应更大。先针对指令遵循进行优化,再在达到这一标准的模型中调优速度。',
          },
          {
            q: '为客户支持聊天机器人，应该先测试哪个本地LLM？',
            a: '从PromptQuorum候选清单中，选择内存装得下且覆盖你所需语言的最小模型：Gemma 4 12B和Qwen3.5 9B在Ollama上约8 GB，gpt-oss-20b为14 GB，Granite 4.0 H-Small为19 GB。PromptQuorum没有给它们排名，请用你真实的系统提示自行测试。',
          },
          {
            q: '自己托管模型就能让客户支持聊天机器人符合GDPR吗？',
            a: '不能。自己托管可以避免把聊天内容发送到模型提供方的API，但其他义务依然存在，例如告知客户、由服务商为你托管模型时与其签订处理者合同（第28条），以及必要时进行数据保护影响评估（第35条）。以上为一般性信息，不构成法律意见。',
          },
          {
            q: '可以把Open WebUI用作面向客户的支持机器人聊天界面吗？',
            a: '请先核对其许可。据[Open WebUI许可](https://github.com/open-webui/open-webui/blob/main/LICENSE)，除非部署在任意滚动30天内的终端用户不超过50人，或你持有书面许可或企业许可，否则必须保留其品牌标识。上线前请阅读每个工具的许可全文。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[企业客户支持与呼叫中心最佳本地LLM方案（2026年）](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[哪种本地LLM能可靠输出结构化JSON？](/zh/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-es.webp',
    title: '¿Cuál es el mejor LLM local para un chatbot de atención al cliente?',
    seoTitle: '¿Mejor LLM local para chatbot de atención al cliente 2026?',
    metaDescription: 'Elige un LLM local para un chatbot de soporte: primero el seguimiento de instrucciones, cuatro modelos Apache 2.0 para probar, herramientas, RGPD y AI Act.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que implementan un LLM local para un chatbot de atención al cliente',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Según PromptQuorum, elige el modelo local de un chatbot de soporte por la constancia con que sigue instrucciones, no por benchmarks: mantenerse en el ámbito, rechazar lo no permitido, respetar el formato.</strong> Un modelo menor fiable puede superar a uno mayor que se desvía.',
    quickAnswerTop: {
      es: {
        question: '¿Qué debes buscar en un LLM local para un chatbot de atención al cliente?',
        answer: 'Prioriza la constancia en el seguimiento de instrucciones por encima de la capacidad bruta: el modelo necesita mantenerse de forma fiable dentro de su ámbito definido, rechazar solicitudes que no debería atender (como prometer reembolsos) y seguir el formato de respuesta en cada ocasión. Prueba los modelos candidatos con tu system prompt real y casos límite realistas, en lugar de elegir solo por puntuaciones de benchmarks genéricos.',
        bullets: [
          'La constancia en el seguimiento de instrucciones importa más que el número bruto de parámetros para casos de uso de soporte',
          'Prueba con tu system prompt real y tu lista de restricciones, no con benchmarks genéricos',
          'Un modelo que escala de forma fiable a un humano cuando corresponde es más valioso que uno que nunca escala pero a veces se extralimita',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La constancia en el seguimiento de instrucciones importa más, para un chatbot de soporte, que la capacidad bruta o el tamaño del modelo',
          'Un chatbot de soporte necesita mantenerse de forma fiable dentro de su ámbito, rechazar solicitudes fuera de ese ámbito y seguir las reglas de formato en cada respuesta, no solo en la mayoría',
          'Prueba los modelos candidatos con tu system prompt real y casos límite realistas antes de elegir — los benchmarks genéricos no predicen bien la fiabilidad específica de soporte',
          'Incorpora un comportamiento de escalado explícito (transferir a un humano tras N intercambios no resueltos) en lugar de confiar en que el modelo resuelva siempre por completo cada problema',
          'La preselección de PromptQuorum para probar primero, sin clasificación: gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B e IBM Granite 4.0 H-Small, todos con Apache 2.0 según sus fichas de modelo; PromptQuorum no ha realizado pruebas de seguimiento de instrucciones con ellos para esta página',
          'Ejecutar tú mismo el modelo evita enviar el texto del chat a la API de un proveedor de modelos, pero no elimina las obligaciones del RGPD, y el artículo 50(1) de la AI Act de la UE exige en muchos casos informar de que se habla con un sistema de IA; información general, no asesoramiento jurídico',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Según PromptQuorum, el mejor LLM local para un chatbot de atención al cliente es uno con un seguimiento de instrucciones constante, no necesariamente el más grande ni el mejor puntuado en benchmarks.' },
          { type: 'plain-terms', text: 'En términos sencillos: elige un modelo que siga tus reglas de forma fiable en cada ocasión, no uno que sea técnicamente más inteligente pero ignore instrucciones de vez en cuando.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Por qué el seguimiento de instrucciones importa más que la capacidad bruta aquí',
        content: [
          '<strong>El system prompt de un chatbot de soporte suele codificar restricciones estrictas: no prometer reembolsos, no compartir documentación interna, escalar tras un número determinado de intercambios no resueltos, mantenerse dentro de un ámbito de producto definido.</strong> Estas restricciones solo aportan valor si el modelo las respeta de forma constante — un modelo que las respeta el 95% del tiempo sigue creando problemas reales en el resto de los casos, precisamente aquellos en los que una respuesta incorrecta importa más (una promesa de reembolso no autorizada, una salida del ámbito definido).',
          'Por eso PromptQuorum considera la fiabilidad en el seguimiento de instrucciones, no la capacidad de razonamiento bruta ni el rendimiento en benchmarks generales, el factor decisivo para este caso de uso concreto. Un modelo ligeramente más débil en conocimiento general pero fiable al respetar sus restricciones puede superar a un modelo más capaz que se desvía ocasionalmente, porque la calidad de soporte se mide por la constancia y la previsibilidad, no por la inteligencia máxima.',
          'La fiabilidad de formato también importa si tu chatbot integra elementos estructurados (pasos de resolución de problemas numerados, disparadores de escalado que analiza un sistema) — consulta la [guía de PromptQuorum sobre cómo obtener una salida estructurada fiable de un LLM local](/es/prompt-bites/best-structured-json-output-local-llm) si tu flujo de soporte depende de un formato de salida constante.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'La preselección de PromptQuorum: cuatro modelos locales para probar primero',
        content: [
          '<strong>Esta preselección es un punto de partida para tus propias pruebas, no una clasificación, y PromptQuorum no ha realizado pruebas de seguimiento de instrucciones con estos modelos para esta página.</strong> Los criterios de selección: licencia Apache 2.0 en la ficha del modelo, ventana de contexto de al menos 128K tokens y una descarga predeterminada en Ollama de 20 GB o menos (según la biblioteca de Ollama), con la compatibilidad con herramientas indicada allí. Las cifras proceden de las fichas de modelo ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) y de las páginas de la biblioteca de Ollama ([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4)), comprobadas el 22 de diciembre de 2026.',
          'El comportamiento difiere entre los cuatro, así que prueba cada uno con los ajustes que vayas a desplegar. Según su ficha, Qwen3.5 razona por defecto (modo thinking) y puede desactivarse con <code>enable_thinking: False</code>; Gemma 4 activa el thinking con un token <code>&lt;|think|&gt;</code> al inicio del prompt de sistema; gpt-oss fija el esfuerzo de razonamiento (low, medium o high) en el prompt de sistema y espera el formato de respuesta harmony, que aplica su plantilla de chat. El razonamiento oculto añade espera a cada respuesta, así que mide el tiempo de respuesta con y sin él.',
          'El soporte de idiomas necesita su propia prueba. La ficha de gpt-oss-20b no indica idiomas, IBM señala en la ficha de Granite que el rendimiento multilingüe puede diferir del de las tareas en inglés, y la ficha de Gemma 4 cita la exactitud factual entre sus limitaciones. Ya existen modelos más nuevos: la biblioteca de Ollama también lista Qwen3.6 y Qwen3.8 (comprobado el 22 de diciembre de 2026), y la página hermana [Los Mejores LLM Locales para Soporte al Cliente y Call Centers Empresariales (2026)](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) cubre configuraciones mayores.',
        ],
        columns: ['Modelo', 'Licencia (ficha)', 'Contexto (Ollama)', 'Idiomas (ficha)', 'Descarga (tag Ollama)'],
        rows: [
          { 'Modelo': 'gpt-oss-20b', 'Licencia (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '128K', 'Idiomas (ficha)': 'no indicados', 'Descarga (tag Ollama)': '14 GB (gpt-oss:20b)' },
          { 'Modelo': 'Gemma 4 12B', 'Licencia (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '256K', 'Idiomas (ficha)': '140+ (35+ listos para usar)', 'Descarga (tag Ollama)': '7.7-8.0 GB (gemma4:12b)' },
          { 'Modelo': 'Qwen3.5 9B', 'Licencia (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '256K', 'Idiomas (ficha)': '201 idiomas y dialectos', 'Descarga (tag Ollama)': '6.6-7.6 GB (qwen3.5:9b)' },
          { 'Modelo': 'Granite 4.0 H-Small', 'Licencia (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '1M tag, 128K ficha', 'Idiomas (ficha)': '12 citados, incl. ja, ko, ar', 'Descarga (tag Ollama)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'El modelo es solo una capa: qué construir a su alrededor',
        content: [
          '<strong>El modelo es solo una capa de un chatbot de soporte, y las capas que lo rodean determinan buena parte del resultado.</strong> Esta es la lista de comprobación de PromptQuorum para un piloto:',
        ],
        items: [
          '**Basa las respuestas en tus propios documentos.** Recupera para cada pregunta el texto vigente de las políticas y del centro de ayuda, haz que el bot responda a partir de él y cite la fuente, de modo que las respuestas cambien cuando cambie el documento y no cuando se sustituya el modelo.',
          '**Pon las acciones detrás de herramientas tipadas con confirmación.** Reembolsos, cambios de dirección y cancelaciones deberían ser llamadas a herramientas con parámetros validados y un paso de aprobación explícito, como se describe más abajo en «Errores comunes que hacen inseguro a un chatbot de soporte».',
          '**Planifica el traspaso como una función.** Cuando el bot escale, pasa al agente humano un resumen breve, los documentos recuperados y los resultados de las llamadas a herramientas, para que el cliente no tenga que repetir su historia.',
          '**Valora dos tamaños de modelo.** Una opción es derivar las preguntas rutinarias a un modelo pequeño y las más difíciles a uno mayor; eso añade una regla de enrutado que probar y mantener, así que empieza con un solo modelo y añade un segundo solo si el coste o el tiempo de respuesta lo exigen.',
          '**Empieza con pocos tipos de ticket de bajo riesgo.** El estado de un pedido, el horario de apertura y los pasos para restablecer una contraseña son más fáciles de comprobar que las disputas de reembolso; amplía el alcance tras revisar los resultados del piloto.',
          '**Haz seguimiento del piloto.** Cuenta las respuestas basadas en documentos recuperados, los traspasos a personas, el tiempo de respuesta y los fallos de recuperación, y fija tus propios objetivos antes del lanzamiento.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'Cómo probar realmente los modelos candidatos',
        items: [
          '**Prueba con tu system prompt real, no con uno genérico.** La calidad del seguimiento de instrucciones de un modelo varía según cómo estén redactadas tus restricciones concretas — evalúa a los candidatos con el prompt que realmente vas a desplegar, no con un sustituto simplificado.',
          '**Incluye entradas adversariales y casos límite en las pruebas.** Los clientes pedirán cosas fuera del ámbito, intentarán obtener promesas de reembolso o forzarán los límites previstos — pruébalo explícitamente, ya que las pruebas en condiciones normales no revelan cómo se comporta un modelo en esos casos.',
          '**Comprueba la consistencia del formato en muchas ejecuciones, no solo en una.** Si tu flujo depende de pasos numerados o de una salida estructurada, ejecuta el mismo tipo de solicitud varias veces y confirma que el formato se mantiene de forma consistente, no solo en un primer intento afortunado.',
          '**Verifica que el comportamiento de escalado se active realmente.** Si tu system prompt indica escalar a un humano tras N intercambios no resueltos, prueba explícitamente que el modelo lo hace de verdad en lugar de seguir intentando resolverlo indefinidamente.',
          '**Construye el conjunto de prueba con tus propios tickets, idioma por idioma.** Elimina primero los datos personales de tickets reales y prueba cada idioma que ofrezcas por separado: la calidad puede variar entre idiomas (la ficha de Granite 4.0 H-Small lo indica), y el registro de cortesía y las convenciones de formato difieren según el idioma.',
          '**Conserva el conjunto de prueba y vuelve a ejecutarlo tras cada cambio.** Una nueva versión del modelo, una cuantización, un cambio en el prompt de sistema o en la recuperación puede alterar el comportamiento; repite los mismos casos y compara antes y después.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'Herramientas para servir el modelo y construir el chatbot',
        content: [
          '<strong>Ollama sirve el modelo; las otras tres herramientas añaden una interfaz de chat, búsqueda documental o flujos de trabajo.</strong> Las versiones y licencias se comprobaron en los repositorios de GitHub el 22 de diciembre de 2026: las cuatro publicaron una versión en las dos semanas anteriores, por lo que no se aplica ninguna advertencia de proyecto inactivo.',
          'Comprueba la licencia antes de ofrecer un chatbot a clientes. Según la [licencia de Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), su marca no puede alterarse ni retirarse salvo que el despliegue tenga como máximo 50 usuarios finales en cualquier periodo móvil de 30 días, o dispongas de un permiso por escrito o de una licencia empresarial. Según la [licencia de Dify](https://github.com/langgenius/dify/blob/main/LICENSE), operar un entorno multiinquilino requiere la autorización escrita de Dify, y el logotipo y el copyright de su interfaz deben mantenerse. Este es el resumen de PromptQuorum; lee los textos completos antes del lanzamiento. El README de AnythingLLM menciona un widget de chat incrustable (solo versión Docker) con licencia MIT.',
        ],
        columns: ['Herramienta', 'Función', 'Licencia', 'Última versión'],
        rows: [
          { 'Herramienta': '[Ollama](https://github.com/ollama/ollama)', 'Función': 'Ejecuta modelos, API REST local', 'Licencia': 'MIT', 'Última versión': 'v0.40.25, 19 dic. 2026' },
          { 'Herramienta': '[Open WebUI](https://github.com/open-webui/open-webui)', 'Función': 'Interfaz de chat autoalojada para Ollama', 'Licencia': 'Open WebUI License (cláusula de marca)', 'Última versión': 'v0.14.3, 18 dic. 2026' },
          { 'Herramienta': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'Función': 'Chat con documentos, agentes, widget incrustable', 'Licencia': 'MIT', 'Última versión': 'v1.21.0, 11 dic. 2026' },
          { 'Herramienta': '[Dify](https://github.com/langgenius/dify)', 'Función': 'Flujos visuales, base de conocimiento, publicar como app/API', 'Licencia': 'Licencia Dify (Apache 2.0 + condiciones)', 'Última versión': 'v1.21.0, 11 dic. 2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'Datos de clientes, RGPD y AI Act',
        content: [
          '<strong>Ejecutar el modelo en tu propio servidor evita enviar el texto del chat a la API de un proveedor de modelos, pero las obligaciones del RGPD de la organización que opera el chatbot siguen vigentes.</strong> Si un proveedor de alojamiento o de alquiler de GPU ejecuta el modelo por ti, suele ser un encargado del tratamiento y el [artículo 28 del RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj) exige un contrato con él. El artículo 35, apartado 1, exige una evaluación de impacto relativa a la protección de datos cuando es probable que el tratamiento entrañe un alto riesgo para los derechos y libertades de las personas físicas; si un chatbot de soporte llega a ese umbral depende de los datos y de la escala, así que consulta a tu delegado de protección de datos.',
          'Enmascara los datos personales antes de que lleguen al modelo y a los registros: sustituye nombres, correos electrónicos, teléfonos y números de cuenta o de tarjeta por marcadores en el prompt y guarda la correspondencia fuera del modelo. Según PromptQuorum, recuperar respuestas de documentos es más fácil de conciliar con las solicitudes de supresión que el ajuste fino (fine-tuning) con chats de clientes, porque los datos de chat incorporados a los pesos del modelo son difíciles de eliminar. Es una consideración de ingeniería y por sí sola no cumple ningún requisito legal.',
          'El artículo 50(1) de la [AI Act de la UE](https://artificialintelligenceact.eu/article/50/) obliga a los proveedores a diseñar los sistemas de IA que interactúan directamente con personas de modo que estas sean informadas de que interactúan con un sistema de IA, salvo que resulte evidente para una persona razonablemente informada y atenta. Según un [comentario de un despacho de abogados](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26 de agosto de 2026), el Digital Omnibus (Reglamento (UE) 2026/1744) no aplazó el artículo 50(1), por lo que se aplica desde el 2 de agosto de 2026. Que seas proveedor o responsable del despliegue de tu propio chatbot depende de tu montaje.',
          'Esta sección es información general de fuentes públicas, consultadas el 22 de diciembre de 2026, y no es asesoramiento jurídico. Consulta a tu delegado de protección de datos o a un abogado cualificado sobre tu caso.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes que hacen inseguro a un chatbot de soporte',
        items: [
          '**Confiar en el prompt del sistema como única salvaguarda.** Las instrucciones de un prompt pueden anularse con la entrada del usuario: la inyección de prompts ocupa el primer puesto del [Top 10 de OWASP para aplicaciones LLM](https://genai.owasp.org/top-10-for-llm-applications-2026/). Aplica los límites estrictos fuera del modelo: todo lo que tenga consecuencias, como un reembolso o un cambio de cuenta, debería requerir aprobación humana o una comprobación de permisos en tu propio código, no el criterio del modelo.',
          '**Darle al chatbot más acceso del que necesita.** Si el bot solo puede leer el estado de un pedido, una conversación manipulada no puede modificarlo. Concede los permisos más estrechos, valida los parámetros de cada llamada a herramientas en tu código y registra cada llamada para poder auditar lo que el modelo hizo realmente.',
          '**Dejar que el modelo responda de memoria preguntas sobre políticas.** Un modelo que improvisa una política de reembolsos o de garantía puede afirmar algo que tu empresa nunca ofreció. En el caso Moffatt v. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)), un tribunal de la Columbia Británica consideró responsable a una aerolínea por información incorrecta sobre su política de reembolsos que su chatbot dio a un cliente, y rechazó el argumento de que el chatbot fuera una entidad independiente. Fue una decisión de reclamaciones menores, sin valor de precedente vinculante en otros lugares, pero muestra por qué las respuestas sobre políticas deben salir de tus documentos de política vigentes y no de la memoria del modelo.',
          '**Ocultar que es un bot o cerrar el camino hacia una persona.** Informa a los usuarios desde el principio de que hablan con una IA y ofrece una vía clara para contactar con una persona. Algunas jurisdicciones, como la UE con la AI Act, exigen en muchos casos informar de la interacción con una IA; comprueba qué se aplica a tu despliegue. Esta es información general, no asesoramiento jurídico.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito el modelo local más grande disponible para un chatbot de soporte?',
            a: 'No — para este caso de uso, la constancia en el seguimiento de instrucciones importa más que el tamaño bruto. Un modelo más pequeño y bien ajustado a instrucciones que respeta las restricciones de forma fiable suele superar a un modelo más grande que ocasionalmente se desvía del guion, y además es más rápido y económico.',
          },
          {
            q: '¿Cómo evito que el chatbot prometa cosas que no debería, como reembolsos?',
            a: 'Restricciones explícitas en el system prompt (por ejemplo, "no prometas reembolsos — solo el personal de soporte puede autorizarlos") combinadas con un modelo elegido específicamente por su fiabilidad en el seguimiento de instrucciones. Prueba esta restricción explícitamente con prompts adversariales antes de desplegar, ya que es exactamente el tipo de caso límite que las pruebas genéricas suelen pasar por alto.',
          },
          {
            q: '¿Debería el chatbot intentar siempre resolver por sí solo cada problema por completo?',
            a: 'No — incorpora un comportamiento de escalado explícito en el system prompt (por ejemplo, transferir a un humano tras un número determinado de intercambios no resueltos) en lugar de esperar que el modelo lo resuelva todo. Un chatbot que sabe cuándo escalar es más fiable que uno que sigue intentando resolver todo indefinidamente.',
          },
          {
            q: '¿Qué tan importante es la velocidad de respuesta para un chatbot de soporte?',
            a: 'Importante, pero secundaria frente a la fiabilidad — una respuesta rápida que viola una restricción o da información incorrecta causa más daño que una respuesta algo más lenta pero constantemente correcta. Optimiza primero el seguimiento de instrucciones y luego ajusta la velocidad entre los modelos que cumplen ese nivel.',
          },
          {
            q: '¿Qué LLM local debería probar primero para un chatbot de atención al cliente?',
            a: 'Empieza por el modelo más pequeño de la preselección de PromptQuorum que quepa en tu memoria y cubra tus idiomas: Gemma 4 12B y Qwen3.5 9B son descargas de unos 8 GB en Ollama, gpt-oss-20b ocupa 14 GB y Granite 4.0 H-Small 19 GB. PromptQuorum no los ha clasificado; haz tus propias pruebas con tu prompt de sistema real.',
          },
          {
            q: '¿Alojar el modelo yo mismo hace que un chatbot de soporte cumpla el RGPD?',
            a: 'No. Alojarlo tú mismo elimina el envío del texto del chat a la API de un proveedor de modelos, pero otras obligaciones siguen vigentes, como informar a los clientes, un contrato de encargado del tratamiento si un proveedor aloja el modelo por ti (artículo 28) y una evaluación de impacto cuando sea necesaria (artículo 35). Esto es información general, no asesoramiento jurídico.',
          },
          {
            q: '¿Puedo usar Open WebUI como chat de cara al cliente para mi bot de soporte?',
            a: 'Comprueba primero su licencia. Según la [licencia de Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), la marca debe mantenerse salvo que el despliegue tenga como máximo 50 usuarios finales en cualquier periodo móvil de 30 días o dispongas de un permiso por escrito o de una licencia empresarial. Lee el texto de licencia de cada herramienta antes del lanzamiento.',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Los Mejores LLM Locales para Soporte al Cliente y Call Centers Empresariales (2026)](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[¿Qué LLM local ofrece salida JSON estructurada fiable?](/es/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-pt.webp',
    title: 'Qual é o melhor LLM local para um chatbot de atendimento ao cliente?',
    seoTitle: 'Melhor LLM local para chatbot de atendimento 2026?',
    metaDescription: 'Escolha um LLM local para chatbot de atendimento: seguir instruções primeiro, quatro modelos Apache 2.0 para testar, ferramentas, GDPR e AI Act em resumo.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que implantam um LLM local para um chatbot de atendimento ao cliente',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Para a PromptQuorum, escolha o modelo local de um chatbot de atendimento pela consistência com que segue instruções, não por benchmarks: manter o escopo, recusar o que for proibido, respeitar o formato.</strong> Um modelo menor e confiável pode superar um maior que se desvia.',
    quickAnswerTop: {
      pt: {
        question: 'O que você deve procurar em um LLM local para um chatbot de atendimento ao cliente?',
        answer: 'Priorize a consistência no seguimento de instruções em vez da capacidade bruta: o modelo precisa se manter de forma confiável dentro do escopo definido, recusar solicitações que não deveria atender (como prometer reembolsos) e seguir a formatação de resposta em toda ocasião. Teste os modelos candidatos com o seu system prompt real e casos-limite realistas, em vez de escolher apenas com base em pontuações de benchmarks genéricos.',
        bullets: [
          'A consistência no seguimento de instruções importa mais do que o número bruto de parâmetros em casos de uso de atendimento',
          'Teste com o seu system prompt real e a sua lista de restrições, não com benchmarks genéricos',
          'Um modelo que escala de forma confiável para um humano quando necessário vale mais do que um que nunca escala, mas às vezes extrapola',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A consistência no seguimento de instruções importa mais, para um chatbot de atendimento, do que a capacidade bruta ou o tamanho do modelo',
          'Um chatbot de atendimento precisa se manter de forma confiável dentro do escopo, recusar solicitações fora desse escopo e seguir as regras de formatação em toda resposta, não apenas na maioria delas',
          'Teste os modelos candidatos com o seu system prompt real e casos-limite realistas antes de escolher — benchmarks genéricos não preveem bem a confiabilidade específica de atendimento',
          'Incorpore um comportamento de escalonamento explícito (transferir para um humano após N trocas não resolvidas) em vez de depender do modelo para sempre resolver por completo cada problema',
          'A pré-seleção da PromptQuorum para testar primeiro, sem ranking: gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B e IBM Granite 4.0 H-Small, todos com Apache 2.0 segundo as fichas dos modelos; a PromptQuorum não executou testes de seguimento de instruções com eles para esta página',
          'Rodar o modelo por conta própria evita enviar o texto do chat à API de um provedor de modelos, mas não elimina as obrigações do GDPR, e o artigo 50(1) do AI Act da UE exige em muitos casos informar que a pessoa está falando com um sistema de IA; informação geral, não aconselhamento jurídico',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Na avaliação da PromptQuorum, o melhor LLM local para um chatbot de atendimento ao cliente é um com seguimento de instruções consistente, não necessariamente o maior ou o mais bem pontuado em benchmarks.' },
          { type: 'plain-terms', text: 'Em termos simples: escolha um modelo que siga suas regras de forma confiável toda vez, não um que seja tecnicamente mais inteligente, mas ocasionalmente ignore instruções.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Por que o seguimento de instruções importa mais do que a capacidade bruta aqui',
        content: [
          '<strong>O system prompt de um chatbot de atendimento normalmente codifica restrições rígidas: não prometer reembolsos, não compartilhar documentação interna, escalar após um número definido de trocas não resolvidas, manter-se dentro de um escopo de produto definido.</strong> Essas restrições só geram valor se o modelo as seguir de forma consistente — um modelo que as respeita 95% do tempo ainda cria problemas reais nos casos restantes, exatamente aqueles em que uma resposta errada importa mais (uma promessa de reembolso não autorizada, uma violação de escopo).',
          'É por isso que a PromptQuorum considera a confiabilidade no seguimento de instruções, e não a capacidade de raciocínio bruta ou o desempenho em benchmarks gerais, o fator decisivo para esse caso de uso específico. Um modelo um pouco mais fraco em conhecimento geral, mas confiável no cumprimento de suas restrições, pode superar um modelo mais capaz que ocasionalmente foge do combinado, porque a qualidade do atendimento é medida pela consistência e previsibilidade, não pela inteligência de pico.',
          'A confiabilidade de formatação também importa se o seu chatbot integra elementos estruturados (passos numerados de solução de problemas, gatilhos de escalonamento que um sistema analisa) — veja o [guia da PromptQuorum sobre como obter saída estruturada confiável de um LLM local](/pt/prompt-bites/best-structured-json-output-local-llm) se o seu fluxo de atendimento depender de formatação de saída consistente.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'A pré-seleção da PromptQuorum: quatro modelos locais para testar primeiro',
        content: [
          '<strong>Esta pré-seleção é um ponto de partida para os seus próprios testes, não um ranking, e a PromptQuorum não executou testes de seguimento de instruções com estes modelos para esta página.</strong> Os critérios de seleção: licença Apache 2.0 na ficha do modelo, janela de contexto de pelo menos 128K tokens e download padrão no Ollama de 20 GB ou menos (conforme a biblioteca do Ollama), com o suporte a ferramentas indicado ali. Os números vêm das fichas dos modelos ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) e das páginas da biblioteca do Ollama ([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4)), verificadas em 22 de dezembro de 2026.',
          'O comportamento difere entre os quatro, então teste cada um com as configurações que você vai usar. Segundo a ficha, o Qwen3.5 raciocina por padrão (modo thinking), o que dá para desligar com <code>enable_thinking: False</code>; o Gemma 4 ativa o thinking com um token <code>&lt;|think|&gt;</code> no início do prompt de sistema; o gpt-oss define o esforço de raciocínio (low, medium ou high) no prompt de sistema e espera o formato de resposta harmony, que o template de chat aplica. O raciocínio oculto aumenta a espera de cada resposta, então meça o tempo de resposta com e sem ele.',
          'O suporte a idiomas precisa de um teste próprio. A ficha do gpt-oss-20b não lista idiomas, a IBM afirma na ficha do Granite que o desempenho multilíngue pode diferir do das tarefas em inglês, e a ficha do Gemma 4 inclui a precisão factual entre suas limitações. Já existem modelos mais novos: a biblioteca do Ollama também lista Qwen3.6 e Qwen3.8 (verificado em 22 de dezembro de 2026), e a página irmã [Os Melhores LLMs Locais para Suporte ao Cliente e Call Centers Corporativos (2026)](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) cobre configurações maiores.',
        ],
        columns: ['Modelo', 'Licença (ficha)', 'Contexto (Ollama)', 'Idiomas (ficha)', 'Download (tag Ollama)'],
        rows: [
          { 'Modelo': 'gpt-oss-20b', 'Licença (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '128K', 'Idiomas (ficha)': 'não informados', 'Download (tag Ollama)': '14 GB (gpt-oss:20b)' },
          { 'Modelo': 'Gemma 4 12B', 'Licença (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '256K', 'Idiomas (ficha)': '140+ (35+ prontos para uso)', 'Download (tag Ollama)': '7.7-8.0 GB (gemma4:12b)' },
          { 'Modelo': 'Qwen3.5 9B', 'Licença (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '256K', 'Idiomas (ficha)': '201 idiomas e dialetos', 'Download (tag Ollama)': '6.6-7.6 GB (qwen3.5:9b)' },
          { 'Modelo': 'Granite 4.0 H-Small', 'Licença (ficha)': 'Apache 2.0', 'Contexto (Ollama)': '1M tag, 128K ficha', 'Idiomas (ficha)': '12 listados, incl. ja, ko, ar', 'Download (tag Ollama)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'O modelo é só uma camada: o que construir ao redor',
        content: [
          '<strong>O modelo é só uma camada de um chatbot de atendimento, e as camadas ao redor dele definem boa parte do resultado.</strong> Esta é a lista de verificação da PromptQuorum para um piloto:',
        ],
        items: [
          '**Baseie as respostas nos seus próprios documentos.** Recupere, para cada pergunta, o texto vigente das políticas e da central de ajuda, faça o bot responder a partir dele e citar a fonte, de modo que as respostas mudem quando o documento mudar, e não quando o modelo for trocado.',
          '**Coloque as ações atrás de ferramentas tipadas com confirmação.** Reembolsos, mudanças de endereço e cancelamentos devem ser chamadas de ferramenta com parâmetros validados e uma etapa de aprovação explícita, como descrito mais abaixo em «Erros comuns que tornam um chatbot de atendimento inseguro».',
          '**Planeje a transferência como um recurso.** Quando o bot escalar, passe ao atendente humano um resumo curto, os documentos recuperados e os resultados das chamadas de ferramenta, para que o cliente não precise repetir a história.',
          '**Considere dois tamanhos de modelo.** Uma opção é direcionar perguntas de rotina a um modelo pequeno e as mais difíceis a um maior; isso acrescenta uma regra de roteamento para testar e manter, então comece com um modelo só e adicione um segundo apenas se custo ou tempo de resposta exigirem.',
          '**Comece com poucos tipos de ticket de baixo risco.** Status de pedido, horário de funcionamento e passos para redefinir senha são mais fáceis de verificar do que disputas de reembolso; amplie o escopo depois de revisar os resultados do piloto.',
          '**Acompanhe o piloto.** Conte as respostas baseadas em documentos recuperados, as transferências para pessoas, o tempo de resposta e as falhas de recuperação, e defina suas próprias metas antes do lançamento.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'Como testar de verdade os modelos candidatos',
        items: [
          '**Teste com o seu system prompt real, não com um genérico.** A qualidade do seguimento de instruções de um modelo varia conforme a forma como suas restrições específicas são escritas — avalie os candidatos com o prompt que você realmente vai implantar, não com um substituto simplificado.',
          '**Inclua entradas adversariais e casos-limite nos testes.** Clientes vão pedir coisas fora do escopo, tentar obter promessas de reembolso ou ultrapassar limites previstos — teste isso explicitamente, já que testes em casos normais não revelam como um modelo se comporta nessas situações.',
          '**Verifique a consistência de formatação em várias execuções, não apenas uma.** Se o seu fluxo depende de passos numerados ou saída estruturada, execute o mesmo tipo de solicitação várias vezes e confirme que o formato se mantém consistente, não apenas em uma primeira tentativa com sorte.',
          '**Verifique se o comportamento de escalonamento realmente é acionado.** Se o seu system prompt especifica escalar para um humano após N trocas não resolvidas, teste explicitamente se o modelo realmente faz isso, em vez de continuar tentando resolver indefinidamente.',
          '**Monte o conjunto de teste com os seus próprios tickets, um idioma por vez.** Remova antes os dados pessoais de tickets reais e teste cada idioma atendido separadamente: a qualidade pode variar entre idiomas (a ficha do Granite 4.0 H-Small diz isso), e o nível de formalidade e as convenções de formato diferem conforme o idioma.',
          '**Mantenha o conjunto de teste e rode-o de novo a cada mudança.** Uma nova versão do modelo, uma quantização, uma alteração no prompt de sistema ou na recuperação pode mudar o comportamento; repita os mesmos casos e compare antes e depois.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'Ferramentas para servir o modelo e montar o chatbot',
        content: [
          '<strong>O Ollama serve o modelo; as outras três ferramentas acrescentam interface de chat, busca em documentos ou fluxos de trabalho.</strong> Versões e licenças foram verificadas nos repositórios do GitHub em 22 de dezembro de 2026: as quatro lançaram uma versão nas duas semanas anteriores, então nenhum aviso de projeto parado se aplica.',
          'Verifique a licença antes de oferecer um chatbot a clientes. Segundo a [licença do Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), a marca não pode ser alterada nem removida, a menos que a implantação tenha no máximo 50 usuários finais em qualquer período móvel de 30 dias, ou você tenha permissão por escrito ou licença empresarial. Segundo a [licença do Dify](https://github.com/langgenius/dify/blob/main/LICENSE), operar um ambiente multilocatário exige autorização escrita do Dify, e o logotipo e o copyright do frontend devem permanecer. Este é o resumo da PromptQuorum; leia os textos completos antes do lançamento. O README do AnythingLLM lista um widget de chat incorporável (somente versão Docker) com licença MIT.',
        ],
        columns: ['Ferramenta', 'Função', 'Licença', 'Última versão'],
        rows: [
          { 'Ferramenta': '[Ollama](https://github.com/ollama/ollama)', 'Função': 'Executa modelos, API REST local', 'Licença': 'MIT', 'Última versão': 'v0.40.25, 19 dez. 2026' },
          { 'Ferramenta': '[Open WebUI](https://github.com/open-webui/open-webui)', 'Função': 'Interface de chat auto-hospedada para o Ollama', 'Licença': 'Open WebUI License (cláusula de marca)', 'Última versão': 'v0.14.3, 18 dez. 2026' },
          { 'Ferramenta': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'Função': 'Chat com documentos, agentes, widget incorporável', 'Licença': 'MIT', 'Última versão': 'v1.21.0, 11 dez. 2026' },
          { 'Ferramenta': '[Dify](https://github.com/langgenius/dify)', 'Função': 'Fluxos visuais, base de conhecimento, publicar como app/API', 'Licença': 'Licença Dify (Apache 2.0 + condições)', 'Última versão': 'v1.21.0, 11 dez. 2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'Dados de clientes, GDPR e AI Act',
        content: [
          '<strong>Rodar o modelo no seu próprio servidor evita enviar o texto do chat à API de um provedor de modelos, mas as obrigações do GDPR da organização que opera o chatbot permanecem.</strong> Se um provedor de hospedagem ou de aluguel de GPU executa o modelo para você, ele costuma ser um processador (subcontratante) e o [artigo 28 do GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) exige um contrato com ele. O artigo 35(1) exige uma avaliação de impacto sobre a proteção de dados quando o tratamento for suscetível de implicar um elevado risco para os direitos e liberdades das pessoas singulares; se um chatbot de atendimento chega a esse ponto depende dos dados e da escala, então consulte o seu encarregado de proteção de dados.',
          'Mascare os dados pessoais antes que cheguem ao modelo e aos logs: substitua nomes, e-mails, telefones e números de conta ou de cartão por marcadores no prompt e guarde a correspondência fora do modelo. Na leitura da PromptQuorum, recuperar respostas de documentos é mais fácil de conciliar com pedidos de exclusão do que o ajuste fino (fine-tuning) com chats de clientes, porque dados de chat incorporados aos pesos do modelo são difíceis de remover. É uma consideração de engenharia e, por si só, não cumpre nenhum requisito legal.',
          'O artigo 50(1) do [AI Act da UE](https://artificialintelligenceact.eu/article/50/) obriga os provedores a projetar sistemas de IA que interagem diretamente com pessoas de modo que elas sejam informadas de que estão interagindo com um sistema de IA, a menos que isso seja óbvio para uma pessoa razoavelmente informada e atenta. Segundo um [comentário de escritório de advocacia](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26 de agosto de 2026), o Digital Omnibus (Regulamento (UE) 2026/1744) não adiou o artigo 50(1), que, portanto, se aplica desde 2 de agosto de 2026. Se você é provedor ou implantador do seu próprio chatbot depende da sua configuração.',
          'Esta seção traz informações gerais de fontes públicas, consultadas em 22 de dezembro de 2026, e não é aconselhamento jurídico. Consulte o seu encarregado de proteção de dados ou um advogado qualificado sobre o seu caso.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns que tornam um chatbot de atendimento inseguro',
        items: [
          '**Confiar no prompt de sistema como única proteção.** As instruções de um prompt podem ser anuladas pela entrada do usuário — a injeção de prompt ocupa o primeiro lugar no [Top 10 da OWASP para aplicações LLM](https://genai.owasp.org/top-10-for-llm-applications-2026/). Aplique os limites rígidos fora do modelo: tudo que tem consequências, como um reembolso ou uma alteração de conta, deve exigir aprovação humana ou uma verificação de permissão no seu próprio código, não o julgamento do modelo.',
          '**Dar ao chatbot mais acesso do que ele precisa.** Se o bot só consegue ler o status de um pedido, uma conversa manipulada não consegue alterá-lo. Conceda as permissões mais restritas, valide os parâmetros de cada chamada de ferramenta no seu código e registre cada chamada para poder auditar o que o modelo realmente fez.',
          '**Deixar o modelo responder de memória a perguntas sobre políticas.** Um modelo que improvisa uma política de reembolso ou de garantia pode afirmar algo que sua empresa nunca ofereceu. No caso Moffatt v. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)), um tribunal da Colúmbia Britânica responsabilizou uma companhia aérea por informações incorretas sobre a política de reembolso que seu chatbot deu a um cliente, rejeitando o argumento de que o chatbot seria uma entidade separada. Foi uma decisão de pequenas causas, sem valor de precedente vinculante em outros lugares, mas mostra por que as respostas sobre políticas devem vir dos seus documentos de política atuais e não da memória do modelo.',
          '**Esconder que é um bot ou bloquear o caminho até uma pessoa.** Avise os usuários desde o início de que estão falando com uma IA e ofereça um caminho claro até uma pessoa. Algumas jurisdições, como a UE com o AI Act, exigem em muitos casos informar a interação com uma IA — verifique o que se aplica à sua implantação. Esta é uma informação geral, não aconselhamento jurídico.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso do maior modelo local disponível para um chatbot de atendimento?',
            a: 'Não — para esse caso de uso, a consistência no seguimento de instruções importa mais do que o tamanho bruto. Um modelo menor e bem ajustado a instruções, que respeita restrições de forma confiável, costuma superar um modelo maior que ocasionalmente foge do roteiro, e ainda roda mais rápido e mais barato.',
          },
          {
            q: 'Como evito que o chatbot prometa coisas que não deveria, como reembolsos?',
            a: 'Restrições explícitas no system prompt (por exemplo, "não prometa reembolsos — apenas a equipe de suporte pode autorizá-los") combinadas com um modelo escolhido especificamente pela confiabilidade no seguimento de instruções. Teste essa restrição explicitamente com prompts adversariais antes de implantar, já que é exatamente o tipo de caso-limite que testes genéricos costumam deixar passar.',
          },
          {
            q: 'O chatbot deve sempre tentar resolver cada problema sozinho, por completo?',
            a: 'Não — incorpore um comportamento de escalonamento explícito no system prompt (por exemplo, transferir para um humano após um número definido de trocas não resolvidas) em vez de esperar que o modelo resolva tudo. Um chatbot que sabe quando escalar é mais confiável do que um que continua tentando resolver indefinidamente.',
          },
          {
            q: 'Qual a importância da velocidade de resposta para um chatbot de atendimento?',
            a: 'Importante, mas secundária em relação à confiabilidade — uma resposta rápida que viola uma restrição ou fornece informação errada causa mais dano do que uma resposta um pouco mais lenta, porém consistentemente correta. Otimize primeiro para o seguimento de instruções e depois ajuste a velocidade entre os modelos que atendem a esse padrão.',
          },
          {
            q: 'Qual LLM local devo testar primeiro para um chatbot de atendimento ao cliente?',
            a: 'Comece pelo menor modelo da pré-seleção da PromptQuorum que caiba na sua memória e cubra os seus idiomas: Gemma 4 12B e Qwen3.5 9B são downloads de cerca de 8 GB no Ollama, o gpt-oss-20b tem 14 GB e o Granite 4.0 H-Small, 19 GB. A PromptQuorum não os classificou; faça os seus próprios testes com o seu prompt de sistema real.',
          },
          {
            q: 'Hospedar o modelo por conta própria deixa um chatbot de atendimento em conformidade com o GDPR?',
            a: 'Não. Hospedar por conta própria elimina o envio do texto do chat à API de um provedor de modelos, mas outras obrigações permanecem, como informar os clientes, um contrato de processador (subcontratante) se um provedor hospedar o modelo para você (artigo 28) e uma avaliação de impacto quando exigida (artigo 35). Esta é uma informação geral, não aconselhamento jurídico.',
          },
          {
            q: 'Posso usar o Open WebUI como chat voltado ao cliente do meu bot de atendimento?',
            a: 'Verifique a licença primeiro. Segundo a [licença do Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE), a marca deve permanecer, a menos que a implantação tenha no máximo 50 usuários finais em qualquer período móvel de 30 dias ou você tenha permissão por escrito ou licença empresarial. Leia o texto da licença de cada ferramenta antes do lançamento.',
          },
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Os Melhores LLMs Locais para Suporte ao Cliente e Call Centers Corporativos (2026)](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[Qual LLM local oferece saída JSON estruturada confiável?](/pt/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-ar.webp',
    title: 'ما هو أفضل نموذج لغوي محلي لروبوت دردشة دعم العملاء؟',
    seoTitle: 'أفضل نموذج لغوي محلي لروبوت دعم العملاء 2026؟',
    metaDescription: 'كيف تختار نموذجًا لغويًا محليًا لروبوت دعم العملاء: اتباع التعليمات أولًا، وأربعة نماذج بترخيص Apache 2.0 للاختبار، والأدوات، وأساسيات GDPR وAI Act.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين ينشرون نموذجًا لغويًا محليًا لروبوت دردشة دعم العملاء',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>برأي PromptQuorum، اختر النموذج المحلي لروبوت دعم العملاء بحسب اتساقه في اتباع التعليمات لا بدرجات الاختبارات المعيارية: البقاء ضمن النطاق، ورفض الطلبات الخارجة عنه، والالتزام بالتنسيق.</strong> وقد يتفوق نموذج أصغر يلتزم بالقيود بموثوقية على نموذج أكبر ينحرف.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي يجب البحث عنه في نموذج لغوي محلي لروبوت دردشة دعم العملاء؟',
        answer: 'امنح الأولوية لاتساق اتباع التعليمات بدلاً من القدرة الخام: يحتاج النموذج إلى البقاء بشكل موثوق ضمن نطاقه المحدد، ورفض الطلبات التي لا ينبغي له معالجتها (مثل الوعد باسترداد الأموال)، واتباع تنسيق الرد في كل مرة. اختبر النماذج المرشحة مقابل system prompt الفعلي لديك وحالات حدّية واقعية بدلاً من الاختيار بناءً على درجات اختبارات معيارية عامة فقط.',
        bullets: [
          'اتساق اتباع التعليمات أهم من عدد المعاملات الخام في حالات استخدام الدعم',
          'اختبر مقابل system prompt الفعلي وقائمة القيود لديك، وليس مقابل اختبارات معيارية عامة',
          'النموذج الذي يصعّد بشكل موثوق إلى إنسان عندما ينبغي له ذلك أكثر قيمة من نموذج لا يصعّد أبدًا لكنه يتجاوز النطاق أحيانًا',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'اتساق اتباع التعليمات أهم بالنسبة لروبوتات دردشة الدعم من القدرة الخام للنموذج أو حجمه',
          'يحتاج روبوت دردشة الدعم إلى البقاء بشكل موثوق ضمن النطاق، ورفض الطلبات خارج ذلك النطاق، واتباع قواعد التنسيق في كل رد وليس في معظم الردود فقط',
          'اختبر النماذج المرشحة مقابل system prompt الفعلي وحالات حدّية واقعية قبل الاختيار — لا تتنبأ الاختبارات المعيارية العامة جيدًا بموثوقية الدعم الخاصة بهذا السياق',
          'أدرج سلوك تصعيد صريح (تسليم إلى إنسان بعد N من التبادلات غير المحلولة) بدلاً من الاعتماد على أن يحل النموذج كل مشكلة بالكامل دائمًا',
          'القائمة المختصرة من PromptQuorum للاختبار أولًا، وهي ليست ترتيبًا: gpt-oss-20b وGemma 4 12B وQwen3.5 9B وIBM Granite 4.0 H-Small، وجميعها بترخيص Apache 2.0 وفق بطاقات نماذجها؛ ولم تُجرِ PromptQuorum اختبارات اتباع التعليمات عليها لهذه الصفحة',
          'تشغيل النموذج بنفسك يُبقي نصوص المحادثة بعيدًا عن واجهة API لمزوّد النموذج، لكنه لا يُسقط التزامات GDPR، كما تشترط المادة 50(1) من قانون الذكاء الاصطناعي الأوروبي (AI Act) في حالات كثيرة إعلام الأشخاص بأنهم يتحدثون إلى نظام ذكاء اصطناعي؛ معلومات عامة وليست استشارة قانونية',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'برأي PromptQuorum، أفضل نموذج لغوي محلي لروبوت دردشة دعم العملاء هو النموذج الذي يتبع التعليمات باتساق، وليس بالضرورة الأكبر حجمًا أو الأعلى في الاختبارات المعيارية.' },
          { type: 'plain-terms', text: 'بعبارة بسيطة: اختر نموذجًا يتبع قواعدك بشكل موثوق في كل مرة، وليس نموذجًا أذكى تقنيًا لكنه يتجاهل التعليمات أحيانًا.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'لماذا يتفوق اتباع التعليمات على القدرة الخام هنا',
        content: [
          '<strong>يُشفّر system prompt الخاص بروبوت دردشة الدعم عادةً قيودًا صارمة: عدم الوعد باسترداد الأموال، وعدم مشاركة وثائق داخلية، والتصعيد بعد عدد محدد من التبادلات غير المحلولة، والبقاء ضمن نطاق منتج محدد.</strong> لا تُضيف هذه القيود قيمة إلا إذا التزم النموذج بها باتساق — فالنموذج الذي يلتزم بها 95% من الوقت لا يزال يخلق مشكلات حقيقية في الحالات المتبقية، وهي بالضبط الحالات التي تكون فيها الإجابة الخاطئة الأكثر ضررًا (وعد استرداد غير مُصرَّح به، تجاوز للنطاق المحدد).',
          'ولهذا ترى PromptQuorum أن موثوقية اتباع التعليمات، وليس قدرة الاستدلال الخام أو الأداء في الاختبارات المعيارية العامة، هي العامل الحاسم لهذا السياق المحدد. النموذج الأضعف قليلًا في المعرفة العامة لكن الموثوق في الالتزام بقيوده قد يتفوق على نموذج أقدر ينحرف أحيانًا، لأن جودة الدعم تُقاس بالاتساق وإمكانية التنبؤ، وليس بذروة الذكاء.',
          'تُعدّ موثوقية التنسيق مهمة أيضًا إذا كان روبوت الدردشة الخاص بك يدمج عناصر منظَّمة (خطوات استكشاف أخطاء مرقّمة، مُحفّزات تصعيد يحلّلها نظام) — راجع [دليل PromptQuorum حول الحصول على مخرجات منظَّمة موثوقة من نموذج لغوي محلي](/ar/prompt-bites/best-structured-json-output-local-llm) إذا كان مسار الدعم لديك يعتمد على تنسيق مخرجات ثابت.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'القائمة المختصرة من PromptQuorum: أربعة نماذج محلية للاختبار أولًا',
        content: [
          '<strong>هذه القائمة المختصرة نقطة انطلاق لاختباراتك الخاصة وليست ترتيبًا، ولم تُجرِ PromptQuorum اختبارات اتباع التعليمات على هذه النماذج لهذه الصفحة.</strong> معايير الاختيار: ترخيص Apache 2.0 على بطاقة النموذج، ونافذة سياق لا تقل عن 128K رمز، وتنزيل افتراضي في Ollama لا يزيد على 20 GB (كلاهما وفق صفحة مكتبة Ollama)، مع ظهور دعم الأدوات في تلك الصفحة. الأرقام مأخوذة من بطاقات النماذج ([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) و[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B) و[Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B) و[Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small)) ومن صفحات مكتبة Ollama ([gpt-oss](https://ollama.com/library/gpt-oss) و[gemma4](https://ollama.com/library/gemma4) و[qwen3.5](https://ollama.com/library/qwen3.5) و[granite4](https://ollama.com/library/granite4))، وقد جرى التحقق منها في 22 ديسمبر 2026.',
          'يختلف سلوك النماذج الأربعة، لذا اختبر كل نموذج بالإعدادات التي ستنشرها فعليًا. وفق بطاقة النموذج، يفكّر Qwen3.5 افتراضيًا (وضع thinking) ويمكن إيقاف ذلك عبر <code>enable_thinking: False</code>؛ ويفعّل Gemma 4 التفكير برمز <code>&lt;|think|&gt;</code> في بداية موجّه النظام؛ ويحدد gpt-oss جهد الاستدلال (low أو medium أو high) في موجّه النظام ويتوقع صيغة الاستجابة harmony التي يطبقها قالب المحادثة. يضيف الاستدلال المخفي وقت انتظار إلى كل رد، لذا قِس زمن الاستجابة مع تفعيله وبدونه.',
          'يحتاج دعم اللغات إلى اختبار خاص. لا تذكر بطاقة gpt-oss-20b أي لغات، وتنبّه IBM في بطاقة Granite إلى أن الأداء متعدد اللغات قد يختلف عنه في المهام الإنجليزية، وتدرج بطاقة Gemma 4 دقة المعلومات الواقعية ضمن قيودها. وتوجد نماذج أحدث: إذ تُدرج مكتبة Ollama أيضًا Qwen3.6 وQwen3.8 (تم التحقق في 22 ديسمبر 2026)، وتغطي الصفحة الشقيقة [أفضل نماذج اللغة المحلية لدعم العملاء ومراكز الاتصال في المؤسسات (2026)](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) إعدادات أكبر.',
        ],
        columns: ['النموذج', 'الترخيص (البطاقة)', 'السياق (Ollama)', 'اللغات (البطاقة)', 'التنزيل (وسم Ollama)'],
        rows: [
          { 'النموذج': 'gpt-oss-20b', 'الترخيص (البطاقة)': 'Apache 2.0', 'السياق (Ollama)': '128K', 'اللغات (البطاقة)': 'غير مذكورة', 'التنزيل (وسم Ollama)': '14 GB (gpt-oss:20b)' },
          { 'النموذج': 'Gemma 4 12B', 'الترخيص (البطاقة)': 'Apache 2.0', 'السياق (Ollama)': '256K', 'اللغات (البطاقة)': '140+ (35+ جاهزة مباشرة)', 'التنزيل (وسم Ollama)': '7.7-8.0 GB (gemma4:12b)' },
          { 'النموذج': 'Qwen3.5 9B', 'الترخيص (البطاقة)': 'Apache 2.0', 'السياق (Ollama)': '256K', 'اللغات (البطاقة)': '201 لغة ولهجة', 'التنزيل (وسم Ollama)': '6.6-7.6 GB (qwen3.5:9b)' },
          { 'النموذج': 'Granite 4.0 H-Small', 'الترخيص (البطاقة)': 'Apache 2.0', 'السياق (Ollama)': '1M وسم، 128K بطاقة', 'اللغات (البطاقة)': '12 مذكورة، منها ja وko وar', 'التنزيل (وسم Ollama)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: 'النموذج طبقة واحدة فقط: ما الذي تبنيه حوله',
        content: [
          '<strong>النموذج طبقة واحدة من روبوت دعم العملاء، والطبقات المحيطة به تحدد جزءًا كبيرًا من النتيجة.</strong> هذه قائمة PromptQuorum للتحقق عند إجراء تجربة تجريبية:',
        ],
        items: [
          '**ابنِ الإجابات على مستنداتك الخاصة.** استرجع لكل سؤال نص السياسات ومركز المساعدة الحالي، واجعل الروبوت يجيب منه ويذكر المصدر، فتتغير الإجابات عند تغيّر المستند لا عند استبدال النموذج.',
          '**ضع الإجراءات خلف أدوات مضبوطة الأنواع مع تأكيد.** ينبغي أن تكون المبالغ المستردة وتغييرات العناوين وإلغاءات الطلبات استدعاءات أدوات بمعاملات مُتحقَّق منها وخطوة موافقة صريحة، كما هو موضح أدناه في «أخطاء شائعة تجعل روبوت دعم العملاء غير آمن».',
          '**خطّط للتحويل إلى موظف بوصفه ميزة.** عندما يصعّد الروبوت الحالة، سلّم الموظف البشري ملخصًا قصيرًا والمستندات المسترجعة ونتائج استدعاءات الأدوات، حتى لا يضطر العميل إلى إعادة سرد المشكلة.',
          '**فكّر في حجمين للنموذج.** من الخيارات توجيه الأسئلة الروتينية إلى نموذج صغير والأصعب إلى نموذج أكبر؛ وهذا يضيف قاعدة توجيه يلزم اختبارها وصيانتها، لذا ابدأ بنموذج واحد ولا تضف ثانيًا إلا إذا اقتضت التكلفة أو زمن الاستجابة.',
          '**ابدأ بأنواع قليلة منخفضة المخاطر من التذاكر.** حالة الطلب وساعات العمل وخطوات إعادة تعيين كلمة المرور أسهل في التحقق مقارنةً بنزاعات استرداد الأموال؛ وسّع النطاق بعد مراجعة نتائج التجربة.',
          '**تابع التجربة التجريبية.** احسب الإجابات المبنية على مستندات مسترجعة، والتحويلات إلى البشر، وزمن الاستجابة، وحالات إخفاق الاسترجاع، وحدد أهدافك الخاصة قبل الإطلاق.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: 'كيفية اختبار النماذج المرشحة فعليًا',
        items: [
          '**اختبر باستخدام system prompt الفعلي لديك، وليس نموذجًا عامًا.** تختلف جودة اتباع التعليمات لدى النموذج باختلاف كيفية صياغة قيودك المحددة — قيّم المرشحين وفق النص الذي ستنشره فعليًا، وليس بديلًا مبسّطًا عنه.',
          '**أدرج مدخلات معادية وحالات حدّية في الاختبارات.** سيطلب العملاء أشياء خارج النطاق، ويحاولون الحصول على وعود استرداد، أو يتجاوزون الحدود المقصودة — اختبر ذلك صراحةً، لأن الاختبار في الحالات العادية لا يكشف كيف يتصرف النموذج معها.',
          '**تحقق من اتساق التنسيق عبر عدة عمليات تشغيل، وليس مرة واحدة فقط.** إذا كان مسارك يعتمد على خطوات مرقّمة أو مخرجات منظَّمة، شغّل النوع نفسه من الطلب عدة مرات وتأكد من أن التنسيق يظل متسقًا وليس فقط في محاولة أولى محظوظة.',
          '**تحقق من أن سلوك التصعيد يُفعَّل فعليًا.** إذا كان system prompt يحدد التصعيد إلى إنسان بعد N من التبادلات غير المحلولة، اختبر صراحةً أن النموذج يقوم بذلك فعلًا بدلًا من الاستمرار في محاولة الحل إلى ما لا نهاية.',
          '**ابنِ مجموعة الاختبار من تذاكرك الخاصة، لغةً لغةً.** أزل البيانات الشخصية من التذاكر الحقيقية أولًا، ثم اختبر كل لغة تدعمها على حدة: قد تختلف الجودة بين اللغات (وتذكر ذلك بطاقة Granite 4.0 H-Small)، كما تختلف درجة الرسمية وأعراف التنسيق من لغة إلى أخرى.',
          '**احتفظ بمجموعة الاختبار وأعد تشغيلها بعد كل تغيير.** قد يغيّر إصدار جديد من النموذج أو تقنية تكميم أو تعديل في موجّه النظام أو في الاسترجاع السلوك؛ أعد تشغيل الحالات نفسها وقارن قبل التغيير وبعده.',
        ],
      },
      tools: {
        id: 'tools',
        title: 'أدوات لتشغيل النموذج وبناء الروبوت',
        content: [
          '<strong>يشغّل Ollama النموذج، وتضيف الأدوات الثلاث الأخرى واجهة محادثة أو بحثًا في المستندات أو سير عمل.</strong> جرى التحقق من الإصدارات والتراخيص في مستودعات GitHub بتاريخ 22 ديسمبر 2026: صدر لكل من الأربعة إصدار خلال الأسبوعين السابقين، لذا لا ينطبق تحذير توقف الصيانة.',
          'تحقق من الترخيص قبل تقديم روبوت دردشة للعملاء. وفق [ترخيص Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE)، لا يجوز تغيير علامته التجارية أو إزالتها ما لم يكن عدد المستخدمين النهائيين في النشر 50 أو أقل خلال أي فترة متحركة مدتها 30 يومًا، أو كان لديك إذن كتابي أو ترخيص مؤسسي. ووفق [ترخيص Dify](https://github.com/langgenius/dify/blob/main/LICENSE)، يتطلب تشغيل بيئة متعددة المستأجرين إذنًا كتابيًا من Dify، ويجب إبقاء الشعار وحقوق النشر في واجهته الأمامية. هذا ملخص PromptQuorum؛ اقرأ النصوص الكاملة قبل الإطلاق. ويذكر ملف README الخاص بـ AnythingLLM أداة محادثة قابلة للتضمين (نسخة Docker فقط) بترخيص MIT.',
        ],
        columns: ['الأداة', 'الدور', 'الترخيص', 'آخر إصدار (تم التحقق)'],
        rows: [
          { 'الأداة': '[Ollama](https://github.com/ollama/ollama)', 'الدور': 'تشغيل النماذج، REST API محلي', 'الترخيص': 'MIT', 'آخر إصدار (تم التحقق)': 'v0.40.25، 19 ديسمبر 2026' },
          { 'الأداة': '[Open WebUI](https://github.com/open-webui/open-webui)', 'الدور': 'واجهة محادثة مستضافة ذاتيًا لـ Ollama', 'الترخيص': 'Open WebUI License (بند العلامة)', 'آخر إصدار (تم التحقق)': 'v0.14.3، 18 ديسمبر 2026' },
          { 'الأداة': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', 'الدور': 'محادثة مع المستندات، وكلاء، أداة تضمين', 'الترخيص': 'MIT', 'آخر إصدار (تم التحقق)': 'v1.21.0، 11 ديسمبر 2026' },
          { 'الأداة': '[Dify](https://github.com/langgenius/dify)', 'الدور': 'سير عمل مرئي، قاعدة معرفة، نشر كتطبيق أو API', 'الترخيص': 'ترخيص Dify (Apache 2.0 مع شروط)', 'آخر إصدار (تم التحقق)': 'v1.21.0، 11 ديسمبر 2026' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: 'بيانات العملاء وGDPR وAI Act',
        content: [
          '<strong>تشغيل النموذج على خادمك الخاص يُبقي نصوص المحادثة بعيدة عن واجهة API لمزوّد النموذج، لكن التزامات GDPR على الجهة التي تشغّل الروبوت تبقى قائمة.</strong> إذا كان مزوّد استضافة أو تأجير GPU يشغّل النموذج لك، فهو في العادة جهة معالجة وتتطلب [المادة 28 من GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) عقدًا معه. وتتطلب المادة 35(1) تقييم أثر على حماية البيانات عندما يُرجَّح أن تنطوي المعالجة على مخاطر عالية على حقوق الأشخاص الطبيعيين وحرياتهم؛ وبلوغ روبوت الدعم هذا الحد يتوقف على البيانات والحجم، لذا استشر مسؤول حماية البيانات لديك.',
          'أخفِ البيانات الشخصية قبل أن تصل إلى النموذج وإلى السجلات: استبدل الأسماء وعناوين البريد الإلكتروني وأرقام الهواتف وأرقام الحسابات أو البطاقات بعناصر نائبة في الموجّه، واحتفظ بجدول المطابقة خارج النموذج. وفي قراءة PromptQuorum، يسهل التوفيق بين استرجاع الإجابات من المستندات وطلبات الحذف أكثر من الضبط الدقيق (fine-tuning) على محادثات العملاء، لأن بيانات المحادثة المندمجة في أوزان النموذج يصعب إزالتها. هذه مسألة هندسية ولا تحقق وحدها أي متطلب قانوني.',
          'تُلزم المادة 50(1) من [قانون الذكاء الاصطناعي الأوروبي (AI Act)](https://artificialintelligenceact.eu/article/50/) مزوّدي أنظمة الذكاء الاصطناعي التي تتفاعل مباشرة مع الأشخاص بتصميمها بحيث يُعلَم هؤلاء الأشخاص بأنهم يتفاعلون مع نظام ذكاء اصطناعي، ما لم يكن ذلك واضحًا لشخص مطّلع بصورة معقولة ومنتبه. ووفق [تعليق لمكتب محاماة](https://bratby.law/digital-omnibus-ai-high-risk-delay/) (26 أغسطس 2026)، لم تؤجّل حزمة Digital Omnibus (اللائحة (EU) 2026/1744) المادة 50(1)، فهي سارية منذ 2 أغسطس 2026. وكونك مزوّدًا أو جهة نشر لروبوتك الخاص يتوقف على ترتيبك.',
          'هذا القسم معلومات عامة من مصادر عامة اطُّلع عليها في 22 ديسمبر 2026، وليس استشارة قانونية. اسأل مسؤول حماية البيانات لديك أو محاميًا مؤهلًا عن حالتك.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة تجعل روبوت دعم العملاء غير آمن',
        items: [
          '**الاعتماد على موجّه النظام (system prompt) كضمانة وحيدة.** يمكن لمدخلات المستخدم أن تتجاوز التعليمات الموجودة في الموجّه — ويحتل حقن الموجّهات (prompt injection) المرتبة الأولى في قائمة [OWASP Top 10 لتطبيقات LLM](https://genai.owasp.org/top-10-for-llm-applications-2026/). افرض الحدود الصارمة خارج النموذج: كل ما له عواقب، مثل استرداد المبالغ أو تغيير الحساب، يجب أن يتطلب موافقة بشرية أو فحص صلاحيات في الشيفرة الخاصة بك، لا حكم النموذج.',
          '**منح الروبوت صلاحيات أكثر مما يحتاج.** إذا كان الروبوت يستطيع قراءة حالة الطلب فقط، فلن تتمكن محادثة متلاعَب بها من تعديل الطلب. امنح أضيق الصلاحيات الممكنة، وتحقق من معاملات كل استدعاء أداة في شيفرتك، وسجّل كل استدعاء لتتمكن من تدقيق ما فعله النموذج فعلاً.',
          '**ترك النموذج يجيب عن أسئلة السياسات من الذاكرة.** قد يرتجل النموذج سياسة استرداد أو ضمان فيذكر ما لم تعرضه شركتك قط. في قضية Moffatt v. Air Canada ([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)) حمّلت هيئة قضائية في كولومبيا البريطانية شركة طيران مسؤولية معلومات خاطئة عن سياسة الاسترداد قدّمها روبوت الدردشة التابع لها إلى عميل، ورفضت حجة أن الروبوت كيان منفصل. كان ذلك قراراً في محكمة مطالبات صغيرة وليس سابقة ملزمة في أماكن أخرى، لكنه يوضح لماذا ينبغي أن تأتي إجابات السياسات من مستندات سياساتك الحالية لا من ذاكرة النموذج.',
          '**إخفاء أنه روبوت أو إغلاق الطريق إلى موظف بشري.** أخبر المستخدمين منذ البداية أنهم يتحدثون مع ذكاء اصطناعي، وقدّم طريقاً واضحاً إلى شخص حقيقي. تشترط بعض الولايات القضائية، مثل الاتحاد الأوروبي بموجب قانون الذكاء الاصطناعي (AI Act)، في حالات كثيرة الإفصاح عن التفاعل مع الذكاء الاصطناعي — تحقق مما ينطبق على نشرك. هذه معلومات عامة وليست استشارة قانونية.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى أكبر نموذج محلي متاح لروبوت دردشة الدعم؟',
            a: 'لا — بالنسبة لهذا السياق، يُعد اتساق اتباع التعليمات أهم من الحجم الخام. غالبًا ما يتفوق النموذج الأصغر والمضبوط جيدًا على التعليمات، والذي يلتزم بالقيود بشكل موثوق، على نموذج أكبر ينحرف أحيانًا عن المسار المحدد، ويعمل أسرع وأرخص أيضًا.',
          },
          {
            q: 'كيف أمنع روبوت الدردشة من الوعد بأشياء لا ينبغي له الوعد بها، مثل استرداد الأموال؟',
            a: 'قيود صريحة في system prompt (مثل "لا تعِد باسترداد الأموال — يمكن فقط لموظفي الدعم التصريح بذلك") مقترنة بنموذج تم اختياره خصيصًا لموثوقيته في اتباع التعليمات. اختبر هذا القيد صراحةً باستخدام مطالبات معادية قبل النشر، لأن هذا بالضبط نوع الحالة الحدّية التي يغفلها الاختبار العام.',
          },
          {
            q: 'هل ينبغي لروبوت الدردشة أن يحاول دائمًا حل كل مشكلة بنفسه بالكامل؟',
            a: 'لا — أدرج سلوك تصعيد صريح في system prompt (مثل التسليم إلى إنسان بعد عدد محدد من التبادلات غير المحلولة) بدلاً من توقّع أن يحل النموذج كل شيء. روبوت الدردشة الذي يعرف متى يصعّد أكثر موثوقية من روبوت يستمر في محاولة الحل إلى ما لا نهاية.',
          },
          {
            q: 'ما مدى أهمية سرعة الاستجابة بالنسبة لروبوت دردشة الدعم؟',
            a: 'مهمة، لكنها ثانوية مقارنةً بالموثوقية — فالاستجابة السريعة التي تنتهك قيدًا أو تقدّم معلومات خاطئة تُسبّب ضررًا أكبر من استجابة أبطأ قليلًا لكنها صحيحة باستمرار. حسّن أولًا لاتباع التعليمات، ثم اضبط السرعة بين النماذج التي تحقق هذا المعيار.',
          },
          {
            q: 'أي نموذج لغوي محلي يجب أن أختبره أولًا لروبوت دعم العملاء؟',
            a: 'ابدأ بأصغر نموذج في القائمة المختصرة من PromptQuorum يناسب ذاكرتك ويغطي لغاتك: يبلغ تنزيل Gemma 4 12B وQwen3.5 9B نحو 8 GB في Ollama، وgpt-oss-20b نحو 14 GB، وGranite 4.0 H-Small نحو 19 GB. لم ترتّبها PromptQuorum، فأجرِ اختباراتك الخاصة بموجّه النظام الفعلي لديك.',
          },
          {
            q: 'هل تجعل استضافة النموذج بنفسي روبوت الدعم متوافقًا مع GDPR؟',
            a: 'لا. الاستضافة الذاتية تلغي إرسال نصوص المحادثة إلى واجهة API لمزوّد النموذج، لكن التزامات أخرى تبقى، مثل إعلام العملاء، وعقد معالجة إذا كان مزوّد يستضيف النموذج لك (المادة 28)، وتقييم أثر على حماية البيانات عند الاقتضاء (المادة 35). هذه معلومات عامة وليست استشارة قانونية.',
          },
          {
            q: 'هل يمكنني استخدام Open WebUI واجهةَ محادثة موجّهة للعملاء لروبوت الدعم؟',
            a: 'تحقق من ترخيصه أولًا. وفق [ترخيص Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE)، يجب إبقاء العلامة التجارية ما لم يكن عدد المستخدمين النهائيين 50 أو أقل خلال أي فترة متحركة مدتها 30 يومًا أو كان لديك إذن كتابي أو ترخيص مؤسسي. اقرأ نص ترخيص كل أداة قبل الإطلاق.',
          },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل نماذج اللغة المحلية لدعم العملاء ومراكز الاتصال في المؤسسات (2026)](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[ما هو أفضل نموذج لغوي محلي لإخراج JSON منظم وموثوق؟](/ar/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-customer-support-chatbot-overview-hero-ko.webp',
    title: '고객 지원 챗봇에 가장 적합한 로컬 LLM은 무엇입니까?',
    seoTitle: '고객지원 챗봇용 로컬 LLM 선택 가이드 2026년',
    metaDescription: '고객 지원 챗봇용 로컬 LLM 선택: 지시 따르기를 먼저 보고, Apache 2.0 모델 4종을 시험하며, 도구와 GDPR·AI법 기본을 정리합니다.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['gpt-oss-20b', 'Gemma 4 12B', 'Qwen3.5 9B', 'IBM Granite 4.0 H-Small'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '고객 지원 챗봇에 로컬 LLM을 배포하는 개발자',
    siblingBites: ['best-local-llm-for-sql-data-analysis', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>PromptQuorum의 판단으로는 지원 챗봇용 로컬 모델은 벤치마크 점수가 아니라 지시를 얼마나 일관되게 따르는지로 고릅니다. 범위를 지키고, 범위 밖 요청을 거절하며, 형식을 유지하는지 봅니다.</strong> 제약을 안정적으로 지키는 작은 모델이 이탈하는 큰 모델보다 나을 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: '고객 지원 챗봇용 로컬 LLM에서 무엇을 살펴봐야 합니까?',
        answer: '단순한 성능보다 일관된 지시 따르기를 우선해야 합니다. 모델은 정의된 범위 내에 신뢰성 있게 머무르고, 처리해서는 안 되는 요청(환불 약속 등)을 거부하며, 매번 응답 형식을 지켜야 합니다. 일반적인 벤치마크 점수만으로 선택하지 말고, 실제로 사용할 시스템 프롬프트와 현실적인 엣지 케이스에 대해 후보 모델을 테스트하십시오.',
        bullets: [
          '지원 사용 사례에서는 파라미터 수보다 일관된 지시 따르기가 더 중요합니다',
          '일반적인 벤치마크가 아니라 실제 시스템 프롬프트와 제약 목록을 기준으로 테스트하십시오',
          '필요할 때 사람에게 신뢰성 있게 에스컬레이션하는 모델은, 전혀 에스컬레이션하지 않지만 이따금 범위를 넘어서는 모델보다 더 가치가 있습니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '지원 챗봇에서는 모델의 원시 성능이나 크기보다 지시 따르기의 일관성이 더 중요합니다',
          '지원 챗봇은 범위 내에 신뢰성 있게 머무르고, 범위를 벗어난 요청을 거부하며, 대부분이 아니라 매 응답마다 형식 규칙을 따라야 합니다',
          '선택하기 전에 실제 시스템 프롬프트와 현실적인 엣지 케이스로 후보 모델을 테스트하십시오. 일반적인 벤치마크는 지원 업무에 특화된 신뢰성을 잘 예측하지 못합니다',
          '모델이 모든 문제를 항상 완전히 해결해 줄 것이라 기대하기보다, 명시적인 에스컬레이션 동작(N회의 미해결 대화 후 사람에게 인계)을 구축하십시오',
          'PromptQuorum이 먼저 시험해 볼 것을 권하는 후보(순위 아님): gpt-oss-20b, Gemma 4 12B, Qwen3.5 9B, IBM Granite 4.0 H-Small. 모델 카드에 따르면 모두 Apache 2.0입니다. PromptQuorum은 이 페이지를 위해 이 모델들의 지시 따르기 테스트를 하지 않았습니다',
          '모델을 직접 운영하면 대화 내용이 모델 제공업체의 API로 가지 않지만 GDPR 의무는 사라지지 않으며, EU AI법(AI Act) 제50조 제1항은 많은 경우 AI 시스템과 대화 중임을 알리도록 요구합니다. 일반 정보이며 법률 자문이 아닙니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'PromptQuorum의 판단으로는 고객 지원 챗봇에 가장 적합한 로컬 LLM은 지시 따르기가 일관된 모델이며, 반드시 가장 크거나 벤치마크 순위가 가장 높은 모델일 필요는 없습니다.' },
          { type: 'plain-terms', text: '쉽게 말해, 기술적으로 더 똑똑하지만 이따금 지시를 무시하는 모델이 아니라, 매번 규칙을 신뢰성 있게 지키는 모델을 선택하십시오.' },
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: '여기서 지시 따르기가 원시 성능보다 중요한 이유',
        content: [
          '<strong>지원 챗봇의 시스템 프롬프트는 대개 엄격한 제약을 담고 있습니다. 환불을 약속하지 않고, 내부 문서를 공유하지 않으며, 정해진 횟수의 미해결 대화 후 에스컬레이션하고, 정의된 제품 범위 내에 머무르는 것입니다.</strong> 이러한 제약은 모델이 일관되게 지킬 때만 가치가 있습니다. 95%의 시간 동안 제약을 지키는 모델이라도 나머지 경우에서는 실제 문제를 일으키며, 바로 그 나머지 경우가 잘못된 답변이 가장 큰 영향을 미치는 순간(승인되지 않은 환불 약속, 범위 위반)입니다.',
          'PromptQuorum이 원시 추론 능력이나 일반적인 벤치마크 성능이 아니라, 지시 따르기의 신뢰성을 이 구체적인 사용 사례의 결정적인 요인으로 보는 이유가 여기에 있습니다. 일반 지식은 다소 약하지만 제약을 안정적으로 지키는 모델이, 이따금 벗어나는 더 뛰어난 모델을 능가할 수 있습니다. 지원 품질은 최고 지능이 아니라 일관성과 예측 가능성으로 측정되기 때문입니다.',
          '챗봇이 구조화된 요소(번호가 매겨진 문제 해결 단계, 시스템이 파싱하는 에스컬레이션 트리거 등)를 통합한다면 형식의 신뢰성도 중요합니다. 지원 흐름이 일관된 출력 형식에 의존한다면, [로컬 LLM에서 신뢰할 수 있는 구조화된 출력을 얻는 방법에 대한 PromptQuorum 가이드](/ko/prompt-bites/best-structured-json-output-local-llm)를 참고하십시오.',
        ],
      },
      shortlist: {
        id: 'shortlist',
        title: 'PromptQuorum 후보 목록: 먼저 시험할 로컬 모델 4종',
        content: [
          '<strong>이 후보 목록은 직접 테스트를 시작하기 위한 출발점이며 순위가 아닙니다. PromptQuorum은 이 페이지를 위해 이 모델들의 지시 따르기 테스트를 하지 않았습니다.</strong> 선정 기준은 모델 카드에 Apache 2.0 라이선스가 적혀 있을 것, 컨텍스트 창이 128K 토큰 이상일 것, Ollama 기본 다운로드가 20 GB 이하일 것(모두 Ollama 라이브러리 페이지 기준), 그리고 같은 페이지에 도구 지원이 표시되어 있을 것입니다. 수치는 모델 카드([gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B), [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Granite 4.0 H-Small](https://huggingface.co/ibm-granite/granite-4.0-h-small))와 Ollama 라이브러리 페이지([gpt-oss](https://ollama.com/library/gpt-oss), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [granite4](https://ollama.com/library/granite4))에서 가져왔으며 2026년 12월 22일에 확인했습니다.',
          '네 모델은 동작이 서로 다르므로 실제로 배포할 설정으로 각각 시험하십시오. 모델 카드에 따르면 Qwen3.5는 기본적으로 사고(thinking)가 켜져 있으며 <code>enable_thinking: False</code>로 끌 수 있습니다. Gemma 4는 시스템 프롬프트 맨 앞의 <code>&lt;|think|&gt;</code> 토큰으로 사고를 켭니다. gpt-oss는 추론 강도(low, medium, high)를 시스템 프롬프트에서 지정하고 harmony 응답 형식을 전제로 하며, 이는 채팅 템플릿이 적용합니다. 보이지 않는 추론은 모든 응답의 대기 시간을 늘리므로 켰을 때와 껐을 때의 응답 시간을 측정하십시오.',
          '언어 지원은 따로 시험해야 합니다. gpt-oss-20b 카드에는 지원 언어가 적혀 있지 않고, IBM은 Granite 카드에서 다국어 성능이 영어 작업과 다를 수 있다고 밝히며, Gemma 4 카드는 사실 정확성을 한계로 꼽습니다. 더 새로운 모델도 있습니다. Ollama 라이브러리에는 Qwen3.6과 Qwen3.8도 올라와 있으며(2026년 12월 22일 확인), 더 큰 구성은 자매 페이지 [엔터프라이즈 고객 지원 및 콜센터를 위한 최고의 로컬 LLM (2026년)](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)에서 다룹니다.',
        ],
        columns: ['모델', '라이선스(카드)', '컨텍스트(Ollama)', '언어(카드)', '다운로드(Ollama 태그)'],
        rows: [
          { '모델': 'gpt-oss-20b', '라이선스(카드)': 'Apache 2.0', '컨텍스트(Ollama)': '128K', '언어(카드)': '기재 없음', '다운로드(Ollama 태그)': '14 GB (gpt-oss:20b)' },
          { '모델': 'Gemma 4 12B', '라이선스(카드)': 'Apache 2.0', '컨텍스트(Ollama)': '256K', '언어(카드)': '140+ (35+ 바로 사용 가능)', '다운로드(Ollama 태그)': '7.7-8.0 GB (gemma4:12b)' },
          { '모델': 'Qwen3.5 9B', '라이선스(카드)': 'Apache 2.0', '컨텍스트(Ollama)': '256K', '언어(카드)': '201개 언어·방언', '다운로드(Ollama 태그)': '6.6-7.6 GB (qwen3.5:9b)' },
          { '모델': 'Granite 4.0 H-Small', '라이선스(카드)': 'Apache 2.0', '컨텍스트(Ollama)': '태그 1M, 카드 128K', '언어(카드)': '12개 명시 (ja, ko, ar 포함)', '다운로드(Ollama 태그)': '19 GB (granite4:small-h)' },
        ],
      },
      layers: {
        id: 'around-the-model',
        title: '모델은 한 겹일 뿐입니다: 주변에 갖춰야 할 것',
        content: [
          '<strong>모델은 고객 지원 챗봇의 한 겹일 뿐이며, 주변의 여러 겹이 결과의 상당 부분을 좌우합니다.</strong> 다음은 시범 운영을 위한 PromptQuorum의 점검 목록입니다.',
        ],
        items: [
          '**답변을 자사 문서에 근거하게 합니다.** 질문마다 최신 정책과 고객센터 문서를 검색해 오고, 봇이 그 내용으로 답하면서 출처를 밝히게 하십시오. 그러면 답변은 모델을 바꿀 때가 아니라 문서가 바뀔 때 달라집니다.',
          '**동작은 확인 절차가 있는 타입 지정 도구 뒤에 둡니다.** 환불, 주소 변경, 해지는 매개변수를 검증하고 명시적 승인 단계를 거치는 도구 호출이어야 합니다. 자세한 내용은 아래 「고객 지원 챗봇을 위험하게 만드는 흔한 실수」를 참고하십시오.',
          '**상담원 인계를 하나의 기능으로 설계합니다.** 봇이 상담원에게 넘길 때 짧은 요약, 검색한 문서, 도구 호출 결과를 함께 전달해 고객이 같은 이야기를 반복하지 않게 하십시오.',
          '**모델 크기를 두 가지로 나누는 방법도 검토합니다.** 일상적인 질문은 작은 모델에, 어려운 질문은 큰 모델에 보내는 방식이 있습니다. 시험하고 유지해야 할 라우팅 규칙이 늘어나므로 하나의 모델로 시작하고, 비용이나 응답 시간 때문에 필요할 때만 두 번째 모델을 추가하십시오.',
          '**위험이 낮은 문의 유형 몇 가지로 시작합니다.** 주문 상태, 영업시간, 비밀번호 재설정 절차는 환불 분쟁보다 확인하기 쉽습니다. 시범 운영 결과를 검토한 뒤에 범위를 넓히십시오.',
          '**시범 운영을 추적합니다.** 검색한 문서에 근거한 답변 수, 사람에게 넘긴 횟수, 응답 시간, 검색 실패 횟수를 세고, 출시 전에 자사의 목표치를 정하십시오.',
        ],
      },
      testingApproach: {
        id: 'testing-approach',
        title: '후보 모델을 실제로 테스트하는 방법',
        items: [
          '**일반적인 프롬프트가 아니라 실제 시스템 프롬프트로 테스트하십시오.** 모델의 지시 따르기 품질은 구체적인 제약이 어떻게 표현되었는지에 따라 달라집니다. 단순화된 대체 프롬프트가 아니라 실제로 배포할 프롬프트로 후보 모델을 평가하십시오.',
          '**테스트에 적대적 입력과 엣지 케이스를 포함하십시오.** 고객은 범위를 벗어난 요청을 하거나, 환불 약속을 얻어내려 하거나, 의도된 경계를 넘으려 할 것입니다. 일반적인 경우의 테스트로는 모델이 이런 상황에서 어떻게 동작하는지 알 수 없으므로 명시적으로 테스트하십시오.',
          '**한 번이 아니라 여러 번 실행하여 형식 일관성을 확인하십시오.** 흐름이 번호가 매겨진 단계나 구조화된 출력에 의존한다면, 같은 유형의 요청을 여러 번 실행하여 첫 번째 운 좋은 시도뿐 아니라 형식이 일관되게 유지되는지 확인하십시오.',
          '**에스컬레이션 동작이 실제로 트리거되는지 검증하십시오.** 시스템 프롬프트가 N회의 미해결 대화 후 사람에게 에스컬레이션하도록 지정한다면, 모델이 해결을 무한정 계속 시도하는 대신 실제로 그렇게 하는지 명시적으로 테스트하십시오.',
          '**테스트 세트는 자사 문의 내역으로 언어별로 만듭니다.** 실제 문의에서 개인정보를 먼저 제거한 뒤, 지원하는 언어를 각각 따로 시험하십시오. 언어마다 품질이 다를 수 있고(Granite 4.0 H-Small 카드도 그렇게 밝힙니다), 높임말 수준과 형식 관례도 언어마다 다릅니다.',
          '**테스트 세트를 보관하고 변경할 때마다 다시 실행합니다.** 새 모델 버전, 양자화, 시스템 프롬프트나 검색 방식의 변경은 동작을 바꿀 수 있습니다. 같은 사례를 다시 실행해 변경 전후를 비교하십시오.',
        ],
      },
      tools: {
        id: 'tools',
        title: '모델 서빙과 챗봇 구축에 쓰는 도구',
        content: [
          '<strong>Ollama가 모델을 실행하고, 나머지 세 도구는 채팅 화면, 문서 검색, 워크플로를 더합니다.</strong> 릴리스와 라이선스는 2026년 12월 22일에 GitHub 저장소에서 확인했습니다. 네 도구 모두 직전 2주 안에 릴리스가 있었으므로 업데이트 중단 경고는 해당되지 않습니다.',
          '고객에게 챗봇을 제공하기 전에 라이선스를 확인하십시오. [Open WebUI 라이선스](https://github.com/open-webui/open-webui/blob/main/LICENSE)에 따르면, 어떤 30일 기간에도 최종 사용자가 50명 이하이거나 서면 허가 또는 엔터프라이즈 라이선스가 있는 경우가 아니면 브랜딩을 변경하거나 제거할 수 없습니다. [Dify 라이선스](https://github.com/langgenius/dify/blob/main/LICENSE)에 따르면, 멀티테넌트 환경을 운영하려면 Dify의 서면 허가가 필요하고 프런트엔드의 로고와 저작권 표시를 유지해야 합니다. 이는 PromptQuorum의 요약이므로 출시 전에 전문을 읽으십시오. AnythingLLM README에는 MIT 라이선스로 임베드 가능한 채팅 위젯(Docker 버전 한정)이 나와 있습니다.',
        ],
        columns: ['도구', '역할', '라이선스', '최신 릴리스(확인일)'],
        rows: [
          { '도구': '[Ollama](https://github.com/ollama/ollama)', '역할': '모델 실행, 로컬 REST API', '라이선스': 'MIT', '최신 릴리스(확인일)': 'v0.40.25, 2026년 12월 19일' },
          { '도구': '[Open WebUI](https://github.com/open-webui/open-webui)', '역할': 'Ollama용 셀프 호스팅 채팅 화면', '라이선스': 'Open WebUI License (브랜딩 조항)', '최신 릴리스(확인일)': 'v0.14.3, 2026년 12월 18일' },
          { '도구': '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)', '역할': '문서 채팅, 에이전트, 임베드 위젯', '라이선스': 'MIT', '최신 릴리스(확인일)': 'v1.21.0, 2026년 12월 11일' },
          { '도구': '[Dify](https://github.com/langgenius/dify)', '역할': '비주얼 워크플로, 지식 베이스, 앱/API 게시', '라이선스': 'Dify 라이선스 (Apache 2.0 + 조건)', '최신 릴리스(확인일)': 'v1.21.0, 2026년 12월 11일' },
        ],
      },
      customerData: {
        id: 'customer-data',
        title: '고객 데이터, GDPR, AI법',
        content: [
          '<strong>모델을 자체 서버에서 실행하면 대화 내용이 모델 제공업체의 API로 가지 않지만, 챗봇을 운영하는 조직의 GDPR 의무는 그대로 남습니다.</strong> 호스팅 업체나 GPU 대여 업체가 모델을 대신 실행한다면 그 업체는 대체로 처리자이며, [GDPR 제28조](https://eur-lex.europa.eu/eli/reg/2016/679/oj)에 따라 계약이 필요합니다. 제35조 제1항은 처리가 자연인의 권리와 자유에 높은 위험을 초래할 가능성이 있을 때 개인정보 영향평가를 요구합니다. 지원 챗봇이 여기에 해당하는지는 데이터와 규모에 달려 있으므로 개인정보 보호 책임자에게 문의하십시오.',
          '개인 데이터는 모델과 로그에 닿기 전에 마스킹하십시오. 이름, 이메일 주소, 전화번호, 주민등록번호 같은 식별번호, 계좌·카드 번호를 프롬프트에서 자리표시자로 바꾸고 대응표는 모델 밖에 보관합니다. PromptQuorum의 판단으로는 문서에서 답을 검색하는 방식이 고객 대화로 파인튜닝(fine-tuning)하는 방식보다 삭제 요청에 대응하기 쉽습니다. 모델 가중치에 섞여 들어간 대화 데이터는 제거하기 어렵기 때문입니다. 이는 엔지니어링 관점의 고려 사항이며 그것만으로 법적 요건을 충족하지는 않습니다.',
          '[EU AI법](https://artificialintelligenceact.eu/article/50/) 제50조 제1항은 사람과 직접 상호작용하는 AI 시스템을 제공자가 설계할 때, 상대방이 AI 시스템과 상호작용하고 있음을 알 수 있게 하도록 요구합니다. 합리적으로 정보를 갖추고 주의 깊은 사람에게 명백한 경우는 제외됩니다. [법률사무소의 해설](https://bratby.law/digital-omnibus-ai-high-risk-delay/)(2026년 8월 26일)에 따르면 디지털 옴니버스(규정 (EU) 2026/1744)는 제50조 제1항을 연기하지 않았으므로 2026년 8월 2일부터 적용됩니다. 자체 챗봇에서 제공자에 해당하는지 배포자에 해당하는지는 구성에 따라 달라집니다.',
          '이 섹션은 공개 자료를 바탕으로 한 일반 정보(2026년 12월 22일 확인)이며 법률 자문이 아닙니다. 개별 사안은 개인정보 보호 책임자나 자격을 갖춘 변호사에게 문의하십시오.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '고객 지원 챗봇을 위험하게 만드는 흔한 실수',
        items: [
          '**시스템 프롬프트를 유일한 안전장치로 삼는 것.** 프롬프트 안의 지시는 사용자 입력으로 무력화될 수 있으며, 프롬프트 인젝션은 [LLM 애플리케이션을 위한 OWASP Top 10](https://genai.owasp.org/top-10-for-llm-applications-2026/)에서 1위입니다. 엄격한 제한은 모델 바깥에서 강제하십시오. 환불이나 계정 변경처럼 결과가 따르는 작업은 모델의 판단이 아니라 사람의 승인이나 자체 코드의 권한 검사를 거치도록 해야 합니다.',
          '**챗봇에 필요 이상의 접근 권한을 주는 것.** 봇이 주문 상태를 읽기만 할 수 있다면, 조작된 대화로도 주문을 바꿀 수 없습니다. 가장 좁은 권한만 부여하고, 모든 도구 호출의 매개변수를 자체 코드에서 검증하며, 모든 호출을 기록해 모델이 실제로 무엇을 했는지 감사할 수 있게 하십시오.',
          '**정책 질문을 모델의 기억에 의존해 답하게 두는 것.** 환불이나 보증 정책을 즉흥적으로 답하는 모델은 회사가 제공한 적 없는 내용을 말할 수 있습니다. Moffatt v. Air Canada 사건([2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do))에서 캐나다 브리티시컬럼비아주의 한 심판소는 항공사 챗봇이 고객에게 잘못된 환불 정책 정보를 안내한 데 대해 해당 항공사에 책임이 있다고 판단하고, 챗봇이 별개의 주체라는 주장을 받아들이지 않았습니다. 소액 분쟁에 대한 결정이어서 다른 지역에서 구속력 있는 선례는 아니지만, 정책 답변이 모델의 기억이 아니라 최신 정책 문서에서 나와야 하는 이유를 보여 줍니다.',
          '**봇이라는 사실을 숨기거나 사람에게 가는 길을 막는 것.** 처음부터 AI와 대화 중임을 알리고, 사람에게 연결되는 명확한 경로를 제공하십시오. EU의 AI법처럼 많은 경우 AI와의 상호작용 공개를 요구하는 관할도 있으므로, 자사 운영에 무엇이 적용되는지 확인하십시오. 이는 일반적인 정보이며 법률 자문이 아닙니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '지원 챗봇에는 사용 가능한 가장 큰 로컬 모델이 필요합니까?',
            a: '아닙니다. 이 사용 사례에서는 원시 크기보다 지시 따르기의 일관성이 더 중요합니다. 제약을 신뢰성 있게 지키는, 잘 조정된 더 작은 모델이 이따금 각본에서 벗어나는 더 큰 모델보다 더 나은 성능을 보이는 경우가 많으며, 게다가 더 빠르고 저렴하게 실행됩니다.',
          },
          {
            q: '챗봇이 환불처럼 약속해서는 안 되는 것을 약속하지 않도록 하려면 어떻게 해야 합니까?',
            a: '시스템 프롬프트의 명시적 제약(예: "환불을 약속하지 마십시오 — 지원 담당자만 환불을 승인할 수 있습니다")과, 지시 따르기 신뢰성을 기준으로 특별히 선택한 모델을 결합하십시오. 배포 전에 적대적 프롬프트로 이 제약을 명시적으로 테스트하십시오. 이것이 바로 일반적인 테스트가 놓치기 쉬운 종류의 엣지 케이스이기 때문입니다.',
          },
          {
            q: '챗봇은 항상 모든 문제를 스스로 완전히 해결하려고 시도해야 합니까?',
            a: '아닙니다. 모델이 모든 것을 해결해 줄 것이라 기대하기보다, 시스템 프롬프트에 명시적인 에스컬레이션 동작(예: 정해진 횟수의 미해결 대화 후 사람에게 인계)을 구축하십시오. 언제 에스컬레이션해야 하는지 아는 챗봇이, 무한정 해결을 계속 시도하는 챗봇보다 더 신뢰할 수 있습니다.',
          },
          {
            q: '지원 챗봇에서 응답 속도는 얼마나 중요합니까?',
            a: '중요하지만 신뢰성보다는 부차적입니다. 제약을 위반하거나 잘못된 정보를 제공하는 빠른 응답은, 다소 느리지만 일관되게 정확한 응답보다 더 큰 해를 끼칩니다. 먼저 지시 따르기를 최적화한 다음, 그 기준을 충족하는 모델들 사이에서 속도를 조정하십시오.',
          },
          {
            q: '고객 지원 챗봇에는 어떤 로컬 LLM을 먼저 시험해야 합니까?',
            a: 'PromptQuorum 후보 목록에서 메모리에 들어가고 필요한 언어를 지원하는 가장 작은 모델로 시작하십시오. Gemma 4 12B와 Qwen3.5 9B는 Ollama에서 약 8 GB, gpt-oss-20b는 14 GB, Granite 4.0 H-Small은 19 GB입니다. PromptQuorum은 순위를 매기지 않았으므로 실제 시스템 프롬프트로 직접 시험하십시오.',
          },
          {
            q: '모델을 직접 호스팅하면 고객 지원 챗봇이 GDPR을 준수하게 됩니까?',
            a: '아닙니다. 직접 호스팅하면 대화 내용이 모델 제공업체의 API로 가지 않지만, 고객에게 알릴 의무, 업체가 모델을 대신 호스팅하는 경우의 처리자 계약(제28조), 필요한 경우의 개인정보 영향평가(제35조) 같은 의무는 남습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
          },
          {
            q: 'Open WebUI를 고객 대상 지원 봇의 채팅 화면으로 써도 됩니까?',
            a: '먼저 라이선스를 확인하십시오. [Open WebUI 라이선스](https://github.com/open-webui/open-webui/blob/main/LICENSE)에 따르면, 어떤 30일 기간에도 최종 사용자가 50명 이하이거나 서면 허가 또는 엔터프라이즈 라이선스가 있는 경우가 아니면 브랜딩을 유지해야 합니다. 출시 전에 각 도구의 라이선스 전문을 읽으십시오.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[엔터프라이즈 고객 지원 및 콜센터를 위한 최고의 로컬 LLM (2026년)](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)',
          '[신뢰할 수 있는 구조화된 JSON 출력에 가장 좋은 로컬 LLM은?](/ko/prompt-bites/best-structured-json-output-local-llm)',
        ],
      },
    },
  },
}
