// Power Local LLM — Local AI Agents for Business Workflows: GDPR and EU AI Act Guide (2026)
// Slug: local-ai-agents-business-workflows-eu-compliance
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-en.webp',
    title:
      'Local AI Agents for Business Workflows: GDPR and EU AI Act Guide (2026)',
    seoTitle: 'Local AI Agents for EU Business Workflows: GDPR 2026',
    intro:
      'Running the model, the tool servers and the data inside your own infrastructure can remove two GDPR questions for the inference step: a processor contract with an AI vendor and a third-country transfer. It does not remove the GDPR itself, the EU AI Act, or in Germany the works council and professional-secrecy rules. This guide describes 5 workflow templates, where the duties in Regulation (EU) 2016/679 and Regulation (EU) 2024/1689 (as amended by Regulation (EU) 2026/1744) can attach to them, and the tool and model licences PromptQuorum read on 22 December 2026. It is information, not legal advice.',
    metaDescription:
      'Local AI agents for documents, email and reports in the EU: GDPR duties, AI Act dates after Regulation (EU) 2026/1744, works councils. Not legal advice.',
    twitterDescription:
      'Local AI agents in EU business workflows: 5 templates, GDPR duties, AI Act dates after Regulation (EU) 2026/1744, German works council rules. Not legal advice.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'Enterprise teams, data protection officers, compliance officers and IT leads deploying local AI agents under GDPR, the EU AI Act and German employment and professional-secrecy rules.',
    readTime: '15 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'local ai agents gdpr',
      'eu ai act business agents',
      'local llm business workflows',
      'on-prem ai agent compliance',
      'gdpr ai agent dpia',
      'works council ai agent',
    ],
    leadAnswerBlock:
      '**Running AI agents locally can remove an AI vendor as processor and a third-country transfer for inference, but GDPR, EU AI Act and German works council duties can remain. Annex III high-risk rules apply from 2 December 2027 (Regulation (EU) 2026/1744). Information, not legal advice.**',
    quickAnswerTop: {
      en: {
        question: 'Are local AI agents GDPR-compliant for business workflows?',
        answer:
          'Not by default. Where the model, tool servers and data all run in the controller\'s own infrastructure, there is no AI vendor acting as processor for the inference step and no transfer to a third country for it. The controller\'s own duties remain: lawful basis (Article 6), the principles of Article 5, security of processing (Article 32), records (Article 30) and a data protection impact assessment where Article 35 applies. The EU AI Act adds a second layer that depends on the use, not on where the model runs. Regulation (EU) 2026/1744 moved the Annex III high-risk rules to 2 December 2027; the prohibitions in Article 5 and the transparency rules in Article 50 are not part of that postponement. This guide is information, not legal advice.',
        bullets: [
          'Local operation changes who the processors are and where data flows; it does not change the controller\'s GDPR duties (Articles 5, 6, 30, 32, 35).',
          'AI Act duties attach to the use. Annex III uses such as recruitment or monitoring employee performance are high-risk; the Annex III rules apply from 2 December 2027 (Regulation (EU) 2026/1744).',
          'Article 4 (AI literacy), Article 5 (prohibited practices) and Article 50 (transparency) are not postponed; Article 4 now requires measures to support AI literacy.',
          'In Germany, § 87(1) no. 6 BetrVG can give the works council a co-determination right over a system that can monitor employee behaviour or performance; § 203 StGB sets criminal liability for some professions that disclose client secrets.',
          'PromptQuorum read the primary texts on 22 December 2026; where it could not read a source, the text says so.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quick Facts',
        anchor: '#quick-facts',
      },
      {
        label: 'What Local AI Agents Do for Business Teams',
        anchor: '#what-agents-do',
      },
      {
        label: '5 Business Workflow Templates',
        anchor: '#workflow-templates',
      },
      {
        label: 'EU AI Act: Dates, Roles and Risk Classes',
        anchor: '#ai-act',
      },
      {
        label: 'GDPR Controls for Agent Workflows',
        anchor: '#gdpr-controls',
      },
      {
        label: 'Germany: Works Council and §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'Choosing the Right Model',
        anchor: '#model-pick',
      },
      {
        label: 'Agent Stack Comparison',
        anchor: '#stack-comparison',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Local operation changes the data flow, not the controller\'s duties.** If the model, tool servers and data stay in the controller\'s infrastructure, there is no AI vendor as processor and no third-country transfer for the inference step. Lawful basis, minimisation, security, records and, where Article 35 applies, a DPIA remain.',
          '**5 workflow templates cover common business use:** document intake and classification, email triage with draft replies, meeting summary and action extraction, compliance report generation, invoice processing with PO matching.',
          '**EU AI Act dates changed in 2026.** Regulation (EU) 2026/1744 (published 24 July 2026) moved the Annex III high-risk rules to 2 December 2027 and the Annex I rules to 2 August 2028. Article 5 prohibitions, Article 50 transparency rules and Article 4 AI literacy are not postponed.',
          '**Risk class follows the use.** The same agent stack can be a general business tool or, if pointed at recruitment, performance monitoring or credit scoring of natural persons, an Annex III use. Repurposing can make the operator a provider (Article 25(1)(c)).',
          '**Germany adds two layers:** works council co-determination (§ 87(1) no. 6 BetrVG; § 90 BetrVG for information on AI planning) and professional secrecy (§ 203 StGB), including its rules for \'other participating persons\'.',
          '**Reference stack:** Ollama or vLLM serving a tool-calling model, an agent runtime with human approval on writes and sends (Cline, Goose in Manual Approval mode, n8n human-in-the-loop, or LangGraph interrupts), and an append-only audit log.',
          '**Three failure modes:** no DPIA screening, personal and business data in one agent workspace, and no approval gate on outbound actions.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Architecture:** Ollama or vLLM + tool-calling model + agent runtime + audit log + RAG store, all on controller infrastructure.',
          '**Workflows covered:** document intake, email triage, meeting summary, compliance reporting, invoice processing.',
          '**AI Act dates read on EUR-Lex:** Article 5 and Chapters I-II since 2 February 2025 (new points from 2 December 2026); Annex III high-risk rules from 2 December 2027; Annex I rules from 2 August 2028 (Regulation (EU) 2026/1744, Article 113 as amended).',
          '**PromptQuorum\'s reading of the 5 templates:** none is listed in Annex III by itself; each becomes an Annex III use if it is pointed at recruitment, performance monitoring or credit scoring of natural persons.',
          '**DPIA:** Article 35(1) GDPR requires one when the processing is likely to produce a high risk; Article 35(4) lets supervisory authorities publish lists. Article 26(9) AI Act ties the two for high-risk systems.',
          '**Log retention:** Article 26(6) AI Act sets at least six months for logs of high-risk systems under the deployer\'s control, unless other law provides otherwise; GDPR storage limitation (Article 5(1)(e)) applies to logs that contain personal data.',
          '**Hardware sizes listed by Ollama:** gemma4:31b 19-20 GB, glm-4.7-flash 19 GB at q4_K_M, qwen3:32b 20 GB, llama3.3:70b 43 GB, llama3.2:3b 2.0 GB (library pages read on 22 December 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'What Local AI Agents Do for Business Teams',
        content:
          '**A local AI agent is a tool-calling model running inside the operator\'s own infrastructure, with explicit approval gates between read and write actions.** It is not a chat assistant and not a deterministic workflow automator: the model decides which tool to call and with which arguments.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'A local AI agent is a tool-calling model plus a tool surface plus an approval gate, all running in the operator\'s own infrastructure.',
          },
          {
            type: 'plain-terms',
            text:
              'An agent is a model that can read files, query a database, draft or send an email, or call an internal API, with a person approving every action that writes or sends. Running the model, the tools and the log yourself can remove an AI vendor from the chain for the inference step. The GDPR duties on the data and any AI Act duties that attach to the use stay with you.',
          },
        ],
        items: [
          '**Definition:** model + tool surface (filesystem, database, email, calendar, internal API) + approval gate per write = agent. The model proposes; the runtime executes; a person approves anything that changes state or leaves the network.',
          '**Difference from automation tools.** n8n, Zapier and Make are workflow automators with explicit triggers and branches. An agent chooses its next tool at run time. Use automation when the path is fixed and an agent when it varies per input.',
          '**Difference from a chat assistant.** A chat assistant returns text. An agent can read an inbox, classify messages and queue drafts, which creates different risks: unintended actions, over-broad data access and prompt injection through the content it reads.',
          '**What \'local\' can and cannot change.** In the PromptQuorum reading of Chapter V and Article 28 GDPR, processing that stays inside the controller\'s own systems involves no third-country recipient and no AI processor for that step. Hosting providers, backup services, support access, update channels and any cloud-connected component are separate questions to map.',
          '**Where local agents fit:** workflows that handle personal data (GDPR), employee data (works council rules in Germany), client secrets of professions bound by § 203 StGB, or confidential business data. For public data only, a hosted service can be simpler; whether it is cheaper depends on volume and is not assessed here.',
          'For the protocol layer, see [Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 Business Workflow Templates',
        content:
          '**These five templates describe common business uses.** Each is written as trigger, tools, approval pattern and the AI Act and GDPR questions to settle before go-live. The AI Act notes are PromptQuorum\'s reading of Regulation (EU) 2024/1689, not a legal classification.',
        items: [
          '**1. Document intake and classification.** Trigger: PDF or scan in a watched folder. Tools: filesystem (read), OCR if needed, classifier, database (write). Approval: automatic for read and classify; manual for routing when a document names a person. AI Act: recital 53 names classifying incoming documents into categories as an example of a narrow procedural task under Article 6(3), but that derogation applies only to Annex III systems and never where the system profiles natural persons. GDPR: DPIA screening.',
          '**2. Email triage with draft replies.** Trigger: new message in a monitored inbox. Tools: IMAP or Graph API (read-only), classifier, draft store (write). Approval: automatic for classify and draft; a person sends. AI Act: Article 50(1) concerns systems intended to interact directly with natural persons; drafts that a person reviews and sends are not obviously within it, so document the reading. GDPR: an inbox with employee or candidate data needs a DPIA screening and, in Germany, works council involvement.',
          '**3. Meeting summary and action extraction.** Trigger: transcript in storage. Tools: filesystem (read), summariser, extractor, output target (wiki or tracker API). Approval: automatic for the summary; manual for items posted to external systems. AI Act: do not add sentiment or emotion scoring of participants; Article 5(1)(f) prohibits AI systems that infer emotions of natural persons in the workplace, except for medical or safety reasons. GDPR: settle the lawful basis for recording and transcribing before processing.',
          '**4. Compliance report generation.** Trigger: schedule. Tools: database (read), report templates, renderer, reviewer notification. Approval: automatic for extraction; manual for the published report. AI Act: not an Annex III use unless the report evaluates individuals. GDPR: check that the source data has a documented lawful basis and purpose. Pair with [structured output and JSON mode](/prompt-engineering/structured-output-and-json-mode).',
          '**5. Invoice processing and validation.** Trigger: invoice in the finance inbox. Tools: filesystem (read), OCR, ERP (read PO and vendor), exception queue (write). Approval: automatic for extraction and PO match; manual for mismatches, new vendors and large amounts. AI Act: not an Annex III use by itself. GDPR: invoices can contain names and bank details of natural persons, so apply the same minimisation and retention rules as for other personal data.',
          '**Common pattern:** read steps can auto-approve; steps that change external systems or affect people\'s rights need a person. The audit log records every decision.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'The 5 templates differ in trigger and output but share one rule: read steps can auto-approve, write and send steps need human approval, and every action goes into an append-only log.',
          },
          {
            type: 'plain-terms',
            text:
              'Pick a template that matches a workflow you already do by hand. Let the agent read and classify or draft, then queue the result for a person before anything is sent or written. Before go-live, write down which AI Act use the template is and who owns the DPIA screening.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Start with one template. Document intake and invoice processing have the clearest approval boundaries (route, pay) and build the audit-log and access-control pieces the other three reuse.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'EU AI Act: Dates, Roles and Risk Classes',
        content:
          '**The EU AI Act (Regulation (EU) 2024/1689) regulates by use, not by where a model runs.** PromptQuorum read the Official Journal text of the Act and of Regulation (EU) 2026/1744 on EUR-Lex on 22 December 2026. This is information, not legal advice.',
        items: [
          '**Dates after Regulation (EU) 2026/1744.** Signed 8 July 2026, published 24 July 2026, in force on the third day after publication. Amended Article 113: Chapters I and II apply from 2 February 2025 (with the new points (ba), (bb) and paragraphs (1a), (1b) of Article 5 from 2 December 2026); Chapter III Sections 1 to 3 apply from 2 December 2027 for AI systems classified high-risk under Article 6(2) and Annex III, and from 2 August 2028 for Article 6(1) and Annex I. Providers whose generative AI systems were already on the market before 2 August 2026 had until 2 December 2026 to meet Article 50(2); that transition period has ended.',
          '**Article 4, AI literacy, as amended.** The amended Article 4(1) requires providers and deployers of AI systems to take measures that support AI literacy. The original text required measures \'to ensure, to their best extent, a sufficient level of AI literacy\' of staff.',
          '**Prohibited practices (Article 5).** They include AI systems that infer emotions of natural persons in the areas of workplace and education institutions, except for medical or safety reasons (Article 5(1)(f)), and social scoring (Article 5(1)(c)). Read Article 5 itself when assessing a use.',
          '**Annex III uses relevant to business teams.** Employment: AI systems intended for recruitment or selection, and to take decisions that affect the terms of work-related relationships, assign tasks depending on a person\'s behaviour or personal traits, or monitor and assess how people in such relationships perform and behave (point 4). Essential services: evaluating the creditworthiness of natural persons or establishing their credit score, except fraud detection (point 5(b)).',
          '**Derogation in Article 6(3).** An Annex III system is not high-risk if it does not pose a significant risk of harm, including by not materially influencing decision-making, for example where it performs a narrow procedural task or a preparatory task. It is always high-risk where it performs profiling of natural persons. A provider that relies on the derogation must document the assessment (Article 6(4)).',
          '**Transparency (Article 50).** Providers must design systems that interact directly with natural persons so that those persons are informed, unless obvious (50(1)). Deployers of text generated to inform the public on matters of public interest must disclose it unless it has undergone human review or editorial control with editorial responsibility (50(4)). An internal draft reviewed by an employee is a different situation; PromptQuorum found no Article 50 sentence that covers it, and recommends documenting that reading.',
          '**Provider or deployer.** Article 3(3) treats as provider whoever develops an AI system or commissions its development and then markets it, or starts using it, under its own name or trademark; Article 3(11) defines \'putting into service\' to include supply \'for own use in the Union\'. An organisation that assembles its own agent from open components and uses it internally should therefore have its role assessed, not assume it is only a deployer. Under Article 25(1)(c) a deployer takes on provider duties for a high-risk system when it changes the intended purpose of a non-high-risk system so that it becomes high-risk.',
          '**Deployer duties for high-risk systems (Article 26, from 2 December 2027 for Annex III).** They include human oversight by competent persons, monitoring, keeping automatically generated logs under the deployer\'s control for at least six months (26(6)), informing workers\' representatives and affected workers before workplace use (26(7)), and using the provider\'s information for the GDPR DPIA where applicable (26(9)).',
          '**Fundamental rights impact assessment (Article 27).** Before deploying a high-risk system under Article 6(2), Article 27(1) requires an assessment of the impact on fundamental rights from deployers that are bodies governed by public law or private entities providing public services, and from deployers of the Annex III point 5(b) and 5(c) systems (creditworthiness and credit scoring of natural persons; risk assessment and pricing for life and health insurance). Systems in Annex III point 2 are excluded. Article 27(4), as replaced by Regulation (EU) 2026/1744, lets a deployer cross-refer to, or include relevant parts of, a GDPR Article 35 DPIA. PromptQuorum read Article 27 and the replacement paragraph on EUR-Lex on 22 December 2026 and reads Article 27 as part of the Chapter III provisions that apply to Annex III systems from 2 December 2027. Whether a given organisation falls under Article 27 is a legal question.',
          '**Open-source note.** Article 2(12) exempts AI systems under free and open-source licences from the Regulation, unless offered or taken into use as high-risk systems, or covered by Article 5 or 50. Whether a given licence qualifies is a legal question about that licence.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Status of the separate GDPR \'Digital Omnibus\' (COM(2025) 837, procedure 2025/0360/COD): the EUR-Lex procedure page PromptQuorum read on 22 December 2026 listed the Commission proposal of 19 November 2025 and committee opinions, and no adopted act. Rules proposed there are not law. PromptQuorum could not read the Council\'s press page on its own mandate (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'Summaries published before 24 July 2026 can show the earlier dates. The Official Journal text of Regulation (EU) 2026/1744 on EUR-Lex is the reference for the dates in this section.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'GDPR Controls for Agent Workflows',
        content:
          '**Local operation can remove an AI vendor as processor and a transfer for the inference step; the controller\'s own GDPR duties remain.** Six controls cover most agent workflows. Article numbers refer to Regulation (EU) 2016/679, read on EUR-Lex on 22 December 2026.',
        items: [
          '**1. Lawful basis (Article 6) and special categories (Article 9).** Document the basis for each workflow before deployment. Special-category data needs an Article 9 condition on top of an Article 6 basis. For employee data in Germany, see the works council section.',
          '**2. Principles (Article 5(1)).** Minimisation (c): the agent should see only the personal data the task needs, so filter at the retrieval layer. Purpose limitation (b): a workflow set up for invoices should not quietly take on staff evaluation. Storage limitation (e): prompts, outputs, vectors and logs that contain personal data need a retention period.',
          '**3. Security of processing (Article 32).** Access control, encryption, patching, network isolation and an incident plan. For a self-hosted model these measures fall on the operator: vulnerability management, access control, network isolation and security updates. Treat content the agent reads as untrusted input; see [prompt injection and security](/prompt-engineering/prompt-injection-and-security).',
          '**4. Records and audit log.** Article 30 requires records of processing activities. An agent log should capture timestamp, initiating user, the person who approved, model identifier and version, tool calls and arguments, and output reference, in append-only storage with integrity protection. Whether to store full prompt text next to a person\'s identity is a data-minimisation decision; a log that links wording to a named employee can also bring in works council rights in Germany.',
          '**5. DPIA (Article 35).** Required before processing when it is likely to produce a high risk (35(1)); 35(3) names, among others, systematic and extensive evaluation of personal aspects based on automated processing on which decisions are based, and large-scale processing of special categories. Supervisory authorities publish lists under 35(4). Whether an email-triage or intake agent needs one depends on the data and the decisions; a screening note is cheap evidence either way. For the AI Act link see Article 26(9).',
          '**6. Automated decisions (Article 22).** A data subject has the right not to be subject to a decision based solely on automated processing that produces legal effects or similarly significantly affects them. In C-634/21 (7 December 2023) the Court of Justice held that the automated establishment of a probability value by a credit information agency is itself \'automated individual decision-making\' where a third party draws strongly on that value to decide on a contract. PromptQuorum\'s reading: a human approval step that only confirms the agent\'s output should be assessed against that case, not assumed to take the workflow out of Article 22.',
          '**Permissions, memory and data subject rights (BayLDA).** The Bavarian data protection authority (BayLDA) publishes guidance on AI agents on its AI page, which PromptQuorum read on 22 December 2026. As PromptQuorum reads it, the page says that an agent should reach only the data stores and functions its task needs, that its scope of access should be fixed before use, and that permissions should be limited technically where possible, for example by data store, user, task or function. For a persistent memory it points to purpose, duration and reuse, and notes that storing information in an agent memory does not necessarily mean it is used to train the model. Personal data can sit in stored interactions, agent memories, generated assessments and logs, so access, rectification and erasure requests have to be able to reach those places. The page also says that using an agent does not by itself trigger a DPIA duty; that depends on the concrete processing, and the result should be documented. This is one German authority\'s published view, not a court ruling.',
          '**DPIA follow-up (Article 36).** If a DPIA indicates that the processing would result in a high risk and the controller has not taken measures to mitigate it, Article 36(1) requires consulting the supervisory authority before processing. Under Article 36(2) the authority gives written advice within up to eight weeks of receiving the request, extendable by six weeks. If a screening points that way, plan for this waiting time before launch. PromptQuorum has not assessed whether any workflow on this page would reach that point.',
          '**Models and personal data.** The European Data Protection Board adopted Opinion 28/2024 \'on certain data protection aspects related to the processing of personal data in the context of AI models\' on 18 December 2024. PromptQuorum read its title and date only, not its conclusions; read it when assessing a model\'s training-data provenance.',
          '**Sector rules.** Financial entities and operators in NIS2 sectors can have additional ICT-risk duties, for example under [Regulation (EU) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng) and [Directive (EU) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng). PromptQuorum did not read these instruments for this page.',
          'For the data-side architecture, see [Local RAG for Private Business Data](/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Local operation can remove an AI vendor as processor and a transfer for the inference step, while lawful basis, minimisation, security, records and any DPIA remain with the controller.',
          },
          {
            type: 'plain-terms',
            text:
              'Going local does not switch GDPR off. It can shorten the list of recipients. The questions about which data the agent sees, why, for how long and with what evidence still apply, and the same audit log can support both the GDPR records and any AI Act documentation.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Article 35(1) says the assessment is carried out \'prior to the processing\'. Where a workflow touches employee, candidate or special-category data, run the DPIA screening at design time.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'Germany Specifics: Works Council Co-Determination and §203 StGB',
        content:
          '**German law adds two layers on top of the GDPR and the AI Act.** PromptQuorum read the statute texts on gesetze-im-internet.de and one Federal Labour Court decision on 22 December 2026. This is information, not legal advice; labour and criminal-law questions need a lawyer.',
        items: [
          '**Co-determination, § 87(1) no. 6 BetrVG.** The works council has a co-determination right over the introduction and use of technical devices designed to monitor employees\' behaviour or performance (§ 87(1) no. 6 BetrVG, quoted here in translation). In its decision of 16 July 2024 (1 ABR 16/23), the Federal Labour Court treated a device as \'bestimmt\' (designed) for monitoring where it is objectively suitable to collect behaviour or performance information about employees; the employer\'s intent is not decisive. Whether a particular agent qualifies depends on what it logs and how identifiable the data is.',
          '**Information and consultation on AI, § 90(1) no. 3 BetrVG.** The employer must inform the works council in good time about planned work procedures and workflows \'including the use of artificial intelligence\'. Under § 80(3) BetrVG, if the works council must assess the introduction or use of AI, consulting an expert is deemed necessary; § 95(2a) BetrVG extends the selection-guideline rules to cases where AI is used.',
          '**Practical consequence.** Involve the works council before choosing the system, define log scope and retention in a works agreement (Betriebsvereinbarung) and keep it with the technical documentation. A log that pairs prompt wording with a named employee is the most likely trigger. PromptQuorum did not find a published decision on the effect of a missing agreement on an AI rollout and therefore makes no statement on that.',
          '**§ 203 StGB.** Section 203(1) makes it a criminal offence for, among others, doctors, lawyers, patent attorneys, notaries, auditors and tax advisers to disclose a secret of a client or patient without authorisation. Section 203(3) says that disclosure to other persons who participate in their professional activity is permitted where this is necessary for using their services, and § 203(4) provides for liability where the professional did not ensure that another participating person who then discloses a secret without authorisation was bound to secrecy. External IT and AI providers can therefore be covered if properly bound; whether a particular cloud service meets that test is a legal question. Running the agent in your own infrastructure removes that question for the model step; it does not remove the secrecy duty itself.',
          '**Austria and Switzerland.** § 121 StGB (Austria), read on RIS on 22 December 2026, covers secrets concerning a person\'s health state held by health professions and health-service administration, not lawyers or auditors. PromptQuorum did not read the Swiss provisions and makes no statement on them.',
          '**Works agreement: possible contents.** Purpose of the system, logged fields, retention period, the works council\'s evaluation rights, a way to switch it off, and a procedure for changes and monitoring. This list is PromptQuorum\'s checklist, not a statutory requirement.',
          'For the shared access-control and audit layer, see [Local RAG for Private Business Data](/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Plan the works council consultation as calendar time, not development time. Describe data flows, log fields, roles and retention in one document that the data protection officer, IT security and the works council can all read.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'Choosing the Right Model for Business Agents',
        content:
          '**Check the tool-calling capability and the licence before the benchmark.** PromptQuorum read each model\'s Ollama library page and Hugging Face model card on 22 December 2026. PromptQuorum did not measure these models for this page; for head-to-head results see the tool-calling comparison linked below.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** Ollama lists the tag at 19-20 GB with a 256K context window and a tools capability. The Hugging Face card for google/gemma-4-31B-it lists the Apache-2.0 licence.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** Ollama lists 19 GB at q4_K_M, a 198K context window and tools and thinking capabilities. The Hugging Face card for zai-org/GLM-4.7-Flash lists the MIT licence.',
          '**Qwen3 32B (`qwen3:32b`).** Ollama lists 20 GB. The Hugging Face card for Qwen/Qwen3-32B lists the Apache-2.0 licence.',
          '**Llama 3.3 70B (`llama3.3:70b`).** Ollama lists 43 GB. The model is published under the Llama 3.3 community licence (Hugging Face licence tag llama3.3); read the licence terms before commercial use.',
          '**Llama 3.2 3B (`llama3.2:3b`).** Ollama lists 2.0 GB. It is published under the Llama 3.2 community licence (tag llama3.2). Smaller models are cheaper to run; whether a 3B model suffices for triage in your mailbox needs your own test set.',
          '**Mistral Large 3.** The Hugging Face card for mistralai/Mistral-Large-3-675B-Instruct-2512 lists the Apache-2.0 licence; at 675 billion total parameters it is not a single-workstation model. If you call Mistral\'s hosted API instead, the architecture is no longer local: Mistral\'s help centre says that by default data is hosted in the European Union, that a US API endpoint can be chosen, and that depending on the feature data can be temporarily transferred outside the EU to locations listed in the Subprocessors tab of its Trust Center. An Article 28 processor contract and a transfer analysis then apply.',
          '**Avoid unvalidated choices.** Test any model on a sample of your own documents for malformed tool calls and wrong arguments before production, and re-test after every model or quantisation change.',
          'For comparison data, see [Best Local Models for Tool Calling in 2026](/power-local-llm/best-local-models-tool-calling-2026); for sizing, see [Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Ollama\'s library pages show sizes and capabilities but, for the Gemma 4 and GLM-4.7 Flash pages PromptQuorum read, no licence; licences above come from the Hugging Face model cards.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Agent Stack Comparison for Business Use',
        content:
          '**Four agent runtimes are described here.** They differ in how approval gates work and how much audit logging you build yourself. Versions, licences and last upstream activity were read from the projects\' GitHub pages on 22 December 2026.',
        columns: [
          'Runtime',
          'Setup',
          'Approval gates',
          'Audit trail',
          'Best for',
        ],
        rows: [
          {
            Runtime: 'Cline (VS Code)',
            Setup: 'VS Code extension',
            'Approval gates': 'Per-tool-call; per-category auto-approve toggles',
            'Audit trail': 'In-extension history; export yourself',
            'Best for': 'Developer-led, IDE-shaped workflows',
          },
          {
            Runtime: 'Goose + MCP',
            Setup: 'Homebrew or script; config.yaml',
            'Approval gates': 'Manual Approval mode (default is Autonomous)',
            'Audit trail': 'Build or add your own',
            'Best for': 'CLI and headless workflows',
          },
          {
            Runtime: 'n8n self-hosted + Ollama',
            Setup: 'Docker + n8n LLM nodes',
            'Approval gates': 'Human-in-the-loop for tool calls',
            'Audit trail': 'n8n execution log',
            'Best for': 'Fixed-shape workflows with model steps',
          },
          {
            Runtime: 'LangGraph + Ollama',
            Setup: 'Python project',
            'Approval gates': 'interrupt() with a checkpointer',
            'Audit trail': 'Built by you',
            'Best for': 'Custom production workflows',
          },
        ],
        items: [
          '**Cline.** Apache-2.0; latest release v4.1.30 on 16 December 2026 (GitHub). Its documentation says auto-approve is evaluated per tool call and offers category toggles plus a YOLO mode that approves everything; it states that Cline does not use a fixed allowlist. Keep the toggles off for send and write actions.',
          '**Goose.** Apache-2.0; repository moved to aaif-goose/goose; latest release v1.64.0 on 17 December 2026. Its documentation lists Autonomous, Manual Approval, Smart Approval and Chat Only permission modes and names Autonomous, which runs without approval prompts, as the default; choose Manual Approval for business workflows. Extensions are configured under the `extensions` key in `~/.config/goose/config.yaml`.',
          '**n8n.** Source-available under the Sustainable Use License, not an open-source licence; files with `.ee.` in their name need an Enterprise licence (LICENSE.md in the n8n repository). Latest release n8n@3.7.4 on 18 December 2026. The n8n documentation describes requiring human approval before an AI Agent runs a selected tool, with channels including Slack, Teams and Gmail; check that the chosen approval channel keeps data inside your boundary.',
          '**LangGraph.** MIT; latest release 1.3.6 on 22 December 2026. The documentation\'s `interrupt()` pauses a tool call for approval, with a checkpointer to persist state.',
          '**Serving layer.** Ollama (MIT, v0.40.25 on 19 December 2026) and vLLM (Apache-2.0, v0.35.0 on 8 December 2026).',
          'For an assessment of what works reliably, see [Local AI Agents in 2026: What Actually Works (And What Still Fails)](/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Whichever runtime you pick, test the approval gate itself: confirm that a send or write action cannot run before approval, and that the log shows who approved it.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes Deploying Local Agents in EU Business Workflows',
        items: [
          '**Mistake 1: no DPIA screening.** Article 35(1) GDPR places the assessment before the processing. A short screening note records why a DPIA is or is not required.',
          '**Mistake 2: a cloud dependency inside the \'local\' stack.** OCR, embeddings, telemetry, update channels, support access or a hosted model fallback can send personal data out. Map every data flow and test the egress, including what the agent does when the local model fails.',
          '**Mistake 3: no approval gate on writes and sends.** The default of some runtimes is to act without asking (for example Goose\'s Autonomous mode). Set the mode deliberately.',
          '**Mistake 4: mixing personal and business data in one workspace.** Scope the working directory, vector store and credentials per workflow so that purpose limitation can be shown.',
          '**Mistake 5: assuming local means secure.** The operator now owns patching, access control and network isolation, and agents that read untrusted content can be steered by it.',
          '**Mistake 6: reusing a log for something new.** Using agent logs to evaluate employees is a new purpose under GDPR and can be a new Annex III use under the AI Act (point 4(b)) and a works council matter.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Regulation (EU) 2024/1689 (AI Act), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) — read 22 December 2026: Articles 2, 3, 4, 5, 6, 25, 26, 50, 113 and Annex III.',
          '[Regulation (EU) 2026/1744 (Digital Omnibus on AI), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) — read 22 December 2026: amended Articles 4 and 113 and the Article 50(2) transition.',
          '[Regulation (EU) 2016/679 (GDPR), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) — read 22 December 2026: Articles 5, 6, 22, 30, 32 and 35.',
          '[Court of Justice, C-634/21 (SCHUFA Holding), 7 December 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634) — operative part on Article 22(1) GDPR.',
          '[COM(2025) 837 procedure page, EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/HIS/?uri=CELEX:52025PC0837) — read 22 December 2026: proposal listed, no adopted act.',
          '[EDPB Opinion 28/2024 on AI models](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — page read for title and adoption date (18 December 2024) only.',
          '[§ 87 BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html), [§ 90 BetrVG](https://www.gesetze-im-internet.de/betrvg/__90.html), [§ 80 BetrVG](https://www.gesetze-im-internet.de/betrvg/__80.html), [§ 95 BetrVG](https://www.gesetze-im-internet.de/betrvg/__95.html) and [§ 203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — read 22 December 2026.',
          '[Federal Labour Court, 1 ABR 16/23, 16 July 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — objective suitability test under § 87(1) no. 6 BetrVG.',
          '[§ 121 StGB (Austria), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — read 22 December 2026.',
          '[German data protection authorities (DSK): guidance on AI and data protection](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — list read 22 December 2026: May 2024 guidance, June 2025 technical and organisational measures, October 2025 RAG.',
          '[Mistral help centre: where is data stored](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — read 22 December 2026.',
          '[BayLDA, KI und Datenschutz (section on AI agents)](https://www.lda.bayern.de/de/ki.html) — read 22 December 2026; the page is in German and the summary above is PromptQuorum\'s reading.',
          'Article 27 of Regulation (EU) 2024/1689, the replacement of its paragraph 4 in Regulation (EU) 2026/1744, and Article 36 of Regulation (EU) 2016/679 — read 22 December 2026 on EUR-Lex through the three links above.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama) and [vLLM](https://github.com/vllm-project/vllm) — releases and licences read 22 December 2026; documentation pages at docs.cline.bot, goose-docs.ai and docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — non-EU and non-binding; its Govern, Map, Measure and Manage structure can be used as a checklist.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Are local AI agents GDPR-compliant by default?',
            a:
              'No. Where the model, tool servers and data stay in the controller\'s own infrastructure, there is no AI vendor acting as processor for the inference step and no third-country transfer for it. The controller\'s duties remain under Regulation (EU) 2016/679: lawful basis (Article 6), principles (Article 5), records (Article 30), security (Article 32) and a DPIA where Article 35 applies. This is information, not legal advice.',
          },
          {
            q:
              'When do the EU AI Act high-risk rules apply after the 2026 Digital Omnibus?',
            a:
              'Regulation (EU) 2026/1744 (Official Journal, 24 July 2026) amended Article 113 of Regulation (EU) 2024/1689: Chapter III Sections 1 to 3 apply from 2 December 2027 for systems classified high-risk under Article 6(2) and Annex III, and from 2 August 2028 for Article 6(1) and Annex I. Article 5 prohibitions and Article 50 are not part of that postponement.',
          },
          {
            q: 'Which workflows can be high-risk under the EU AI Act?',
            a:
              'Annex III lists the uses. Those most likely to meet business teams are in employment (recruitment or selection, decisions affecting terms of work, task allocation based on behaviour or traits, monitoring and evaluating performance) and in creditworthiness evaluation of natural persons. Article 6(3) provides a derogation for some narrow or preparatory tasks, but not where the system profiles natural persons. PromptQuorum\'s reading is that the 5 templates here are not Annex III uses by themselves.',
          },
          {
            q:
              'Is my company a provider or a deployer if it builds its own agent from open components?',
            a:
              'That needs an assessment. Article 3(3) treats as provider whoever develops an AI system or commissions its development and then markets it, or starts using it, under its own name or trademark, and Article 3(11) counts supply for own use in the Union as \'putting into service\'. Article 25(1)(c) gives a deployer provider duties for a high-risk system when it changes the intended purpose of a non-high-risk system so that it becomes high-risk. Ask counsel before relying on the \'deployer only\' assumption.',
          },
          {
            q: 'Do I need a DPIA for an email triage agent?',
            a:
              'It depends. Article 35(1) GDPR requires one when the processing is likely to produce a high risk, and supervisory authorities publish lists under Article 35(4). An inbox that contains employee, candidate or special-category data is more likely to meet that test than a generic info@ inbox. A written screening note shows how the decision was made.',
          },
          {
            q:
              'Does the works council have to be involved when an agent processes employee data?',
            a:
              'In Germany it can be. § 87(1) no. 6 BetrVG gives the works council a co-determination right over technical devices designed to monitor employee behaviour or performance, and in 1 ABR 16/23 (16 July 2024) the Federal Labour Court treated objective suitability for monitoring as decisive. § 90(1) no. 3 BetrVG separately requires information about planned AI use. Ask an employment lawyer about your specific system.',
          },
          {
            q: 'Can a cloud model be part of a local agent workflow?',
            a:
              'Technically yes, but then the processing is no longer local. A hosted model provider would typically act as a processor (Article 28 GDPR) and any transfer outside the EU needs a Chapter V basis. Mistral\'s help centre, for example, says data is hosted in the EU by default, that a US endpoint can be chosen, and that some features can transfer data outside the EU temporarily.',
          },
          {
            q: 'How long should agent logs be kept?',
            a:
              'There is no single GDPR period. Article 26(6) of the AI Act sets at least six months for logs of high-risk systems that are under the deployer\'s control, unless other law provides otherwise. Logs with personal data must also meet GDPR storage limitation (Article 5(1)(e)). Sector or tax rules can require longer retention of the underlying business records; check them separately.',
          },
          {
            q: 'What do I need to do about AI literacy?',
            a:
              'Article 4 of Regulation (EU) 2024/1689, as replaced by Regulation (EU) 2026/1744, requires providers and deployers to take measures that support AI literacy. Keep a record of the measures taken, for example training on prompt injection and on what the agent may and may not do.',
          },
          {
            q:
              'Do local AI agents need a data processing agreement under Article 28 GDPR?',
            a:
              'PromptQuorum\'s reading: for the inference step, no contract with an AI vendor arises where model, tool servers and data run only in the controller\'s own infrastructure and no external service provider processes personal data. Whether hosting, backup or support with data access needs an Article 28(3) contract has to be assessed case by case. List these providers before you call the agent ‘local’. Not legal advice.',
          },
          {
            q:
              'Does the AI literacy duty also apply to small and medium-sized enterprises without a data protection department?',
            a:
              'PromptQuorum found no size threshold in the wording of Article 4 of Regulation (EU) 2024/1689 (read on 22 December 2026); whether relief for small and medium-sized enterprises applies elsewhere, PromptQuorum has not examined for this page. Whether a DPIA is needed depends on Article 35 GDPR, not on company size. External data protection advice can document the screening.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local RAG for Private Business Data](/power-local-llm/local-rag-for-private-business-data) — the data-side architecture and access controls these agents depend on.',
          '[Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp) — the protocol layer for filesystem, database, browser and GitHub tools.',
          '[Local AI Agents in 2026: What Actually Works (And What Still Fails)](/power-local-llm/autonomous-local-agents-actually-work) — reliability notes across agent runtimes.',
          '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents) — n8n and Ollama templates for fixed-shape workflows.',
          '[Best Local Models for Tool Calling in 2026](/power-local-llm/best-local-models-tool-calling-2026) — tool-calling comparison for the models discussed here.',
          '[Local LLM Security & Privacy Checklist](/local-llms/local-llm-security-privacy-checklist) — security controls for the hardware running these workflows.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-de.webp',
    title:
      'Lokale KI-Agenten in Geschäftsworkflows: DSGVO & EU AI Act Leitfaden 2026',
    seoTitle: 'Lokale KI-Agenten im Unternehmen: DSGVO und AI Act 2026',
    intro:
      'Läuft das Modell samt Tool-Servern und Daten in der eigenen Infrastruktur, können für den Inferenzschritt zwei DSGVO-Fragen entfallen: ein Auftragsverarbeitungsvertrag mit einem KI-Anbieter und eine Drittlandübermittlung. Die DSGVO selbst, die KI-Verordnung sowie in Deutschland Mitbestimmung und Berufsgeheimnisse entfallen dadurch nicht. Dieser Leitfaden beschreibt 5 Workflow-Vorlagen, wo Pflichten aus der Verordnung (EU) 2016/679 und der Verordnung (EU) 2024/1689 (geändert durch die Verordnung (EU) 2026/1744) anknüpfen können, sowie Lizenzen und Versionen der genannten Werkzeuge und Modelle, die PromptQuorum am 22. Dezember 2026 gelesen hat. Er ist Information, keine Rechtsberatung.',
    metaDescription:
      'Lokale KI-Agenten für Dokumente, E-Mails und Berichte in der EU: DSGVO-Pflichten, AI-Act-Fristen nach VO 2026/1744, Betriebsrat. Keine Rechtsberatung.',
    twitterDescription:
      'Lokale KI-Agenten in EU-Geschäftsworkflows: 5 Vorlagen, DSGVO-Pflichten, AI-Act-Fristen nach Verordnung (EU) 2026/1744, Betriebsrat. Keine Rechtsberatung.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'Unternehmensteams, Datenschutzbeauftragte, Compliance-Verantwortliche und IT-Leitungen, die lokale KI-Agenten unter DSGVO, KI-Verordnung und deutschem Arbeits- und Berufsrecht einsetzen wollen.',
    readTime: '15 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'lokaler KI-Agent',
    targetKeywords: [
      'lokale ki-agenten dsgvo',
      'eu ai act geschäftsagenten',
      'lokales llm geschäftsworkflows',
      'on-prem ki-agent datenschutz',
      'dsgvo ki-agent dsfa',
      'betriebsrat ki-agent',
    ],
    leadAnswerBlock:
      '**Lokal betriebene KI-Agenten können für den Inferenzschritt einen KI-Anbieter als Auftragsverarbeiter und eine Drittlandübermittlung entfallen lassen; DSGVO-, KI-Verordnungs- und Betriebsratspflichten können bleiben. Hochrisiko-Regeln nach Anhang III gelten ab 2. Dezember 2027 (Verordnung (EU) 2026/1744). Keine Rechtsberatung.**',
    quickAnswerTop: {
      de: {
        question: 'Sind lokale KI-Agenten für Geschäftsworkflows DSGVO-konform?',
        answer:
          'Nicht automatisch. Laufen Modell, Tool-Server und Daten in der eigenen Infrastruktur des Verantwortlichen, gibt es für den Inferenzschritt keinen KI-Anbieter als Auftragsverarbeiter und keine Übermittlung in ein Drittland. Die Pflichten des Verantwortlichen bleiben: Rechtsgrundlage (Art. 6), Grundsätze nach Art. 5, Sicherheit der Verarbeitung (Art. 32), Verzeichnis (Art. 30) und eine Datenschutz-Folgenabschätzung, wo Art. 35 greift. Die KI-Verordnung legt eine zweite Ebene darüber, die vom Einsatzzweck abhängt, nicht vom Betriebsort. Die Verordnung (EU) 2026/1744 hat die Hochrisiko-Regeln nach Anhang III auf den 2. Dezember 2027 verschoben; die Verbote in Art. 5 und die Transparenzpflichten in Art. 50 sind davon nicht betroffen. Dieser Leitfaden ist Information, keine Rechtsberatung.',
        bullets: [
          'Lokaler Betrieb ändert, wer Auftragsverarbeiter ist und wohin Daten fließen; die DSGVO-Pflichten des Verantwortlichen (Art. 5, 6, 30, 32, 35) ändert er nicht.',
          'KI-Verordnungs-Pflichten hängen am Einsatz. Anhang-III-Einsätze wie Personalauswahl oder Leistungsüberwachung sind Hochrisiko; diese Regeln gelten ab 2. Dezember 2027 (Verordnung (EU) 2026/1744).',
          'Art. 4 (KI-Kompetenz), Art. 5 (verbotene Praktiken) und Art. 50 (Transparenz) sind nicht verschoben; Art. 4 verlangt nun Maßnahmen zur Förderung der KI-Kompetenz.',
          'In Deutschland kann § 87 Abs. 1 Nr. 6 BetrVG dem Betriebsrat ein Mitbestimmungsrecht geben, wenn ein System Verhalten oder Leistung überwachen kann; § 203 StGB sieht Strafbarkeit für bestimmte Berufsgruppen bei Offenbarung von Mandanten- oder Patientengeheimnissen vor.',
          'PromptQuorum las die Primärtexte am 22. Dezember 2026; wo eine Quelle nicht lesbar war, steht das im Text.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quick Facts',
        anchor: '#quick-facts',
      },
      {
        label: 'Was lokale KI-Agenten für Geschäftsteams leisten',
        anchor: '#what-agents-do',
      },
      {
        label: '5 Workflow-Vorlagen für Geschäftsteams',
        anchor: '#workflow-templates',
      },
      {
        label: 'KI-Verordnung: Fristen, Rollen und Risikoklassen',
        anchor: '#ai-act',
      },
      {
        label: 'DSGVO-Kontrollen für Agent-Workflows',
        anchor: '#gdpr-controls',
      },
      {
        label: 'Deutschland: Betriebsrat und §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'Auswahl des richtigen Modells',
        anchor: '#model-pick',
      },
      {
        label: 'Agent-Stack-Vergleich',
        anchor: '#stack-comparison',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Lektüre',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Lokaler Betrieb ändert den Datenfluss, nicht die Pflichten.** Im Inferenzschritt entfallen KI-Anbieter als Auftragsverarbeiter und Drittlandübermittlung; Rechtsgrundlage, Sicherheit und ggf. eine DSFA bleiben.',
          '**5 Workflow-Vorlagen decken typische Geschäftsfälle ab:** Dokumentenannahme und -klassifizierung, E-Mail-Triage mit Antwortentwürfen, Meeting-Zusammenfassung mit Aufgabenextraktion, Compliance-Berichte, Rechnungsverarbeitung mit Bestellabgleich.',
          '**Die Fristen der KI-Verordnung haben sich 2026 geändert.** Die Verordnung (EU) 2026/1744 (veröffentlicht am 24. Juli 2026) hat die Hochrisiko-Regeln nach Anhang III auf den 2. Dezember 2027 und die nach Anhang I auf den 2. August 2028 verschoben. Verbote nach Art. 5, Transparenzpflichten nach Art. 50 und KI-Kompetenz nach Art. 4 sind nicht verschoben.',
          '**Die Risikoklasse folgt dem Einsatz.** Derselbe Agent-Stack kann ein allgemeines Geschäftswerkzeug sein oder, auf Personalauswahl, Leistungsüberwachung oder Bonitätsbewertung natürlicher Personen gerichtet, ein Einsatz nach Anhang III. Eine Zweckänderung kann den Betreiber zum Anbieter machen (Art. 25 Abs. 1 Buchst. c).',
          '**Deutschland bringt zwei weitere Ebenen:** Mitbestimmung des Betriebsrats (§ 87 Abs. 1 Nr. 6 BetrVG; § 90 BetrVG zur Unterrichtung bei KI-Planung) und Berufsgeheimnisse (§ 203 StGB) einschließlich der Regeln für sonstige mitwirkende Personen.',
          '**Referenz-Stack:** Ollama oder vLLM mit einem Modell mit Tool-Calling, eine Agent-Runtime mit menschlicher Freigabe bei Schreib- und Sendeaktionen (Cline, Goose im Modus Manual Approval, n8n Human-in-the-Loop oder LangGraph-Interrupts) und ein nur anhängbares Audit-Log.',
          '**Drei typische Fehler:** keine DSFA-Vorprüfung, personenbezogene und Geschäftsdaten im selben Agent-Arbeitsbereich, keine Freigabe bei ausgehenden Aktionen.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Architektur:** Ollama oder vLLM + Modell mit Tool-Calling + Agent-Runtime + Audit-Log + RAG-Store, alles in der Infrastruktur des Verantwortlichen.',
          '**Abgedeckte Workflows:** Dokumentenannahme, E-Mail-Triage, Meeting-Zusammenfassung, Compliance-Berichte, Rechnungsverarbeitung.',
          '**Fristen der KI-Verordnung, auf EUR-Lex gelesen:** Art. 5 und Kapitel I–II seit 2. Februar 2025 (neue Buchstaben ab 2. Dezember 2026); Hochrisiko-Regeln nach Anhang III ab 2. Dezember 2027; nach Anhang I ab 2. August 2028 (Verordnung (EU) 2026/1744, Art. 113 in geänderter Fassung).',
          '**PromptQuorums Lesart der 5 Vorlagen:** keine ist für sich in Anhang III aufgeführt; jede wird zum Anhang-III-Einsatz, wenn sie auf Personalauswahl, Leistungsüberwachung oder Bonitätsbewertung natürlicher Personen gerichtet wird.',
          '**DSFA:** Art. 35 Abs. 1 DSGVO verlangt sie bei voraussichtlich hohem Risiko; Art. 35 Abs. 4 erlaubt Aufsichtsbehörden, Listen zu veröffentlichen. Art. 26 Abs. 9 KI-Verordnung verknüpft beides für Hochrisiko-Systeme.',
          '**Log-Aufbewahrung:** Art. 26 Abs. 6 KI-Verordnung sieht mindestens sechs Monate für Logs von Hochrisiko-Systemen unter Kontrolle des Betreibers vor, soweit nichts anderes bestimmt ist; die Speicherbegrenzung (Art. 5 Abs. 1 Buchst. e DSGVO) gilt für Logs mit personenbezogenen Daten.',
          '**Von Ollama angegebene Größen:** gemma4:31b 19–20 GB, glm-4.7-flash 19 GB bei q4_K_M, qwen3:32b 20 GB, llama3.3:70b 43 GB, llama3.2:3b 2,0 GB (Bibliotheksseiten, gelesen am 22. Dezember 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'Was lokale KI-Agenten für Geschäftsteams leisten',
        content:
          '**Ein lokaler KI-Agent ist ein Modell mit Tool-Calling, das in der eigenen Infrastruktur des Betreibers läuft, mit ausdrücklichen Freigabe-Gates zwischen Lese- und Schreibaktionen.** Er ist weder ein Chat-Assistent noch ein deterministischer Workflow-Automat: Das Modell entscheidet, welches Tool es mit welchen Argumenten aufruft.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Ein lokaler KI-Agent besteht aus einem Modell mit Tool-Calling, einer Tool-Oberfläche und einem Freigabe-Gate, alles in der eigenen Infrastruktur des Betreibers.',
          },
          {
            type: 'plain-terms',
            text:
              'Ein Agent ist ein Modell, das Dateien lesen, eine Datenbank abfragen, eine E-Mail entwerfen oder senden oder eine interne API aufrufen kann; jede Aktion, die schreibt oder sendet, gibt ein Mensch frei. Wer Modell, Tools und Log selbst betreibt, kann den KI-Anbieter für den Inferenzschritt aus der Kette nehmen. Die DSGVO-Pflichten für die Daten und etwaige Pflichten der KI-Verordnung, die am Einsatz hängen, bleiben beim Betreiber.',
          },
        ],
        items: [
          '**Definition:** Modell + Tool-Oberfläche (Dateisystem, Datenbank, E-Mail, Kalender, interne API) + Freigabe-Gate je Schreibaktion = Agent. Das Modell schlägt vor, die Runtime führt aus, ein Mensch gibt alles frei, was den Zustand ändert oder das Netzwerk verlässt.',
          '**Unterschied zu Automatisierungstools.** n8n, Zapier und Make sind Workflow-Automaten mit festen Auslösern und Verzweigungen. Ein Agent wählt sein nächstes Tool zur Laufzeit. Automatisierung passt bei festem Ablauf, ein Agent bei Abläufen, die je Eingabe variieren.',
          '**Unterschied zu einem Chat-Assistenten.** Ein Chat-Assistent liefert Text. Ein Agent kann ein Postfach lesen, Nachrichten klassifizieren und Entwürfe einstellen; das erzeugt andere Risiken: ungewollte Aktionen, zu weiter Datenzugriff und Prompt Injection über die gelesenen Inhalte.',
          '**Was „lokal“ ändern kann und was nicht.** Nach PromptQuorums Lesart von Kapitel V und Art. 28 DSGVO fällt bei Verarbeitung ausschließlich in den eigenen Systemen des Verantwortlichen für diesen Schritt weder ein Drittlandempfänger noch ein KI-Auftragsverarbeiter an. Hosting-Anbieter, Backup-Dienste, Support-Zugriffe, Update-Kanäle und cloudverbundene Komponenten sind eigene Fragen, die zu erfassen sind.',
          '**Wo lokale Agenten passen:** Workflows mit personenbezogenen Daten (DSGVO), Beschäftigtendaten (Betriebsratsrechte in Deutschland), Mandanten- oder Patientengeheimnissen von Berufen nach § 203 StGB oder vertraulichen Geschäftsdaten. Bei rein öffentlichen Daten kann ein gehosteter Dienst einfacher sein; ob er günstiger ist, hängt vom Volumen ab und wird hier nicht bewertet.',
          'Zur Protokollebene siehe [Ollama mit Datenbanken und APIs über MCP verbinden: Lokale Agent-Einrichtung 2026](/de/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 Workflow-Vorlagen für Geschäftsteams',
        content:
          '**Diese fünf Vorlagen beschreiben typische Geschäftseinsätze.** Jede ist als Auslöser, Tools, Freigabemuster und die vor dem Start zu klärenden Fragen zur KI-Verordnung und DSGVO angelegt. Die Hinweise zur KI-Verordnung sind PromptQuorums Lesart der Verordnung (EU) 2024/1689, keine rechtliche Einordnung.',
        items: [
          '**1. Dokumentenannahme und -klassifizierung.** Auslöser: PDF oder Scan in einem überwachten Ordner. Tools: Dateisystem (lesen), OCR bei Bedarf, Klassifikator, Datenbank (schreiben). Freigabe: automatisch für Lesen und Klassifizieren; manuell für die Weiterleitung, wenn ein Dokument eine Person nennt. KI-Verordnung: Erwägungsgrund 53 nennt die Einordnung eingehender Dokumente in Kategorien als Beispiel für eine eng gefasste Verfahrensaufgabe im Sinn von Art. 6 Abs. 3; diese Ausnahme gilt nur für Anhang-III-Systeme und nie, wenn das System natürliche Personen profiliert. DSGVO: DSFA-Vorprüfung.',
          '**2. E-Mail-Triage mit Antwortentwürfen.** Auslöser: neue Nachricht in einem überwachten Postfach. Tools: IMAP oder Graph-API (nur lesen), Klassifikator, Entwurfsspeicher (schreiben). Freigabe: automatisch für Klassifizieren und Entwerfen; ein Mensch sendet. KI-Verordnung: Art. 50 Abs. 1 betrifft Systeme, die für die direkte Interaktion mit natürlichen Personen bestimmt sind; Entwürfe, die ein Mensch prüft und sendet, fallen nicht offensichtlich darunter, die Lesart sollte dokumentiert werden. DSGVO: Ein Postfach mit Beschäftigten- oder Bewerberdaten braucht eine DSFA-Vorprüfung und in Deutschland die Beteiligung des Betriebsrats.',
          '**3. Meeting-Zusammenfassung und Aufgabenextraktion.** Auslöser: Transkript im Speicher. Tools: Dateisystem (lesen), Zusammenfasser, Extraktor, Ziel (Wiki oder Tracker-API). Freigabe: automatisch für die Zusammenfassung; manuell für Einträge in externe Systeme. KI-Verordnung: keine Stimmungs- oder Emotionsbewertung von Teilnehmenden ergänzen; Art. 5 Abs. 1 Buchst. f verbietet KI-Systeme zur Ableitung von Emotionen natürlicher Personen am Arbeitsplatz, außer aus medizinischen oder Sicherheitsgründen. DSGVO: Rechtsgrundlage für Aufzeichnung und Transkription vor der Verarbeitung klären.',
          '**4. Compliance-Berichte.** Auslöser: Zeitplan. Tools: Datenbank (lesen), Berichtsvorlagen, Renderer, Benachrichtigung der Prüfenden. Freigabe: automatisch für die Extraktion; manuell für den veröffentlichten Bericht. KI-Verordnung: kein Anhang-III-Einsatz, solange der Bericht keine Einzelpersonen bewertet. DSGVO: prüfen, ob die Quelldaten eine dokumentierte Rechtsgrundlage und einen Zweck haben. Kombinierbar mit [strukturierter Ausgabe und JSON-Modus](/de/prompt-engineering/structured-output-and-json-mode).',
          '**5. Rechnungsverarbeitung und -prüfung.** Auslöser: Rechnung im Buchhaltungspostfach. Tools: Dateisystem (lesen), OCR, ERP (Bestellung und Lieferant lesen), Ausnahmewarteschlange (schreiben). Freigabe: automatisch für Extraktion und Bestellabgleich; manuell bei Abweichungen, neuen Lieferanten und hohen Beträgen. KI-Verordnung: für sich kein Anhang-III-Einsatz. DSGVO: Rechnungen können Namen und Bankdaten natürlicher Personen enthalten; es gelten dieselben Minimierungs- und Löschregeln wie für andere personenbezogene Daten.',
          '**Gemeinsames Muster:** Lese-Schritte dürfen automatisch freigegeben werden; Schritte, die externe Systeme ändern oder Rechte von Personen berühren, brauchen einen Menschen. Das Audit-Log hält jede Entscheidung fest.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Die 5 Vorlagen unterscheiden sich in Auslöser und Ausgabe, folgen aber einer Regel: Lese-Schritte dürfen automatisch laufen, Schreib- und Sendeschritte brauchen menschliche Freigabe, und jede Aktion landet in einem nur anhängbaren Log.',
          },
          {
            type: 'plain-terms',
            text:
              'Wählen Sie eine Vorlage, die einem Ablauf entspricht, den Sie bisher von Hand erledigen. Lassen Sie den Agenten lesen und klassifizieren oder entwerfen und das Ergebnis vor dem Senden oder Schreiben einem Menschen vorlegen. Halten Sie vor dem Start fest, welcher Einsatz nach der KI-Verordnung vorliegt und wer die DSFA-Vorprüfung verantwortet.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Beginnen Sie mit einer Vorlage. Dokumentenannahme und Rechnungsverarbeitung haben die klarsten Freigabegrenzen (weiterleiten, zahlen) und bauen Audit-Log und Zugriffskontrolle auf, die die übrigen drei wiederverwenden.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'KI-Verordnung: Fristen, Rollen und Risikoklassen',
        content:
          '**Die KI-Verordnung (Verordnung (EU) 2024/1689) knüpft an den Einsatz an, nicht daran, wo ein Modell läuft.** PromptQuorum las den Wortlaut der Verordnung und der Verordnung (EU) 2026/1744 im Amtsblatt auf EUR-Lex am 22. Dezember 2026. Dies ist Information, keine Rechtsberatung.',
        items: [
          '**Fristen nach der Verordnung (EU) 2026/1744.** Unterzeichnet am 8. Juli 2026, veröffentlicht am 24. Juli 2026, in Kraft am dritten Tag nach der Veröffentlichung. Geänderter Art. 113: Kapitel I und II gelten seit 2. Februar 2025 (die neuen Buchstaben ba und bb sowie die Absätze 1a und 1b des Art. 5 ab 2. Dezember 2026); Kapitel III Abschnitte 1 bis 3 gelten ab 2. Dezember 2027 für Systeme, die nach Art. 6 Abs. 2 und Anhang III als hochriskant eingestuft sind, und ab 2. August 2028 für Art. 6 Abs. 1 und Anhang I. Anbieter generativer Systeme, die vor dem 2. August 2026 in Verkehr gebracht wurden, mussten Art. 50 Abs. 2 bis zum 2. Dezember 2026 erfüllen; diese Übergangsfrist ist abgelaufen.',
          '**Art. 4, KI-Kompetenz, in geänderter Fassung.** Der geänderte Art. 4 Abs. 1 lautet sinngemäß: Anbieter und Betreiber von KI-Systemen ergreifen Maßnahmen zur Förderung der KI-Kompetenz. Der ursprüngliche Wortlaut verlangte Maßnahmen, „um nach besten Kräften sicherzustellen“, dass das Personal über ausreichende KI-Kompetenz verfügt.',
          '**Verbotene Praktiken (Art. 5).** Dazu zählen KI-Systeme, die Emotionen natürlicher Personen am Arbeitsplatz und in Bildungseinrichtungen ableiten, außer aus medizinischen oder Sicherheitsgründen (Art. 5 Abs. 1 Buchst. f), sowie Social Scoring (Art. 5 Abs. 1 Buchst. c). Bei der Bewertung eines Einsatzes ist Art. 5 selbst zu lesen.',
          '**Anhang-III-Einsätze, die Geschäftsteams betreffen können.** Beschäftigung: KI-Systeme zur Einstellung oder Auswahl von Personen sowie zur Entscheidung über Arbeitsbedingungen, zur Aufgabenzuweisung anhand von Verhalten oder persönlichen Merkmalen oder zur Überwachung und Bewertung von Leistung und Verhalten in solchen Beschäftigungsverhältnissen (Nr. 4). Wesentliche Dienste: Bewertung der Kreditwürdigkeit natürlicher Personen oder Erstellung ihres Kredit-Scores, außer zur Betrugserkennung (Nr. 5 Buchst. b).',
          '**Ausnahme in Art. 6 Abs. 3.** Ein Anhang-III-System gilt nicht als hochriskant, wenn es kein erhebliches Risiko der Beeinträchtigung begründet, auch indem es das Ergebnis der Entscheidungsfindung nicht wesentlich beeinflusst, etwa bei einer eng gefassten Verfahrensaufgabe oder einer vorbereitenden Aufgabe. Es ist stets hochriskant, wenn es natürliche Personen profiliert. Wer die Ausnahme in Anspruch nimmt, muss die Bewertung dokumentieren (Art. 6 Abs. 4).',
          '**Transparenz (Art. 50).** Anbieter müssen Systeme zur direkten Interaktion mit natürlichen Personen so gestalten, dass diese informiert werden, sofern es nicht offensichtlich ist (Abs. 1). Betreiber von Text, der zur Information der Öffentlichkeit über Angelegenheiten von öffentlichem Interesse veröffentlicht wird, müssen dies offenlegen, außer der Text wurde menschlich überprüft oder redaktionell kontrolliert und eine Person trägt die redaktionelle Verantwortung (Abs. 4). Ein interner Entwurf, den ein Mitarbeitender prüft, ist eine andere Lage; PromptQuorum fand keinen Satz in Art. 50, der sie erfasst, und empfiehlt, die Lesart zu dokumentieren.',
          '**Anbieter oder Betreiber.** Art. 3 Nr. 3 definiert als Anbieter, wer ein KI-System entwickelt oder entwickeln lässt und es unter eigenem Namen oder eigener Marke in Verkehr bringt oder in Betrieb nimmt; Art. 3 Nr. 11 zählt zur „Inbetriebnahme“ auch die Bereitstellung „zur Eigenverwendung in der Union“. Wer aus offenen Komponenten einen eigenen Agenten baut und intern nutzt, sollte seine Rolle daher prüfen lassen und nicht annehmen, nur Betreiber zu sein. Nach Art. 25 Abs. 1 Buchst. c wird ein Betreiber zum Anbieter eines Hochrisiko-Systems, wenn er die Zweckbestimmung eines nicht hochriskanten Systems so ändert, dass es hochriskant wird.',
          '**Betreiberpflichten bei Hochrisiko-Systemen (Art. 26, für Anhang III ab 2. Dezember 2027).** Dazu gehören menschliche Aufsicht durch kompetente Personen, Überwachung, Aufbewahrung der automatisch erzeugten Logs unter Kontrolle des Betreibers für mindestens sechs Monate (Abs. 6), Information der Arbeitnehmervertreter und betroffenen Beschäftigten vor dem Einsatz am Arbeitsplatz (Abs. 7) und Nutzung der Anbieterinformationen für die DSFA, soweit anwendbar (Abs. 9).',
          '**Grundrechte-Folgenabschätzung (Art. 27).** Vor dem Einsatz eines Hochrisiko-Systems nach Art. 6 Abs. 2 verlangt Art. 27 Abs. 1 eine Abschätzung der Auswirkungen auf die Grundrechte von Betreibern, die Einrichtungen des öffentlichen Rechts oder private Stellen sind, die öffentliche Dienste erbringen, sowie von Betreibern der Systeme nach Anhang III Nr. 5 Buchst. b und c (Kreditwürdigkeit und Kredit-Scoring natürlicher Personen; Risikobewertung und Preisbildung bei Lebens- und Krankenversicherungen). Systeme nach Anhang III Nr. 2 sind ausgenommen. Art. 27 Abs. 4 in der Fassung der Verordnung (EU) 2026/1744 erlaubt es, auf eine DSFA nach Art. 35 DSGVO zu verweisen oder deren einschlägige Teile aufzunehmen. PromptQuorum hat Art. 27 und den ersetzten Absatz am 22. Dezember 2026 auf EUR-Lex gelesen und versteht Art. 27 als Teil der Bestimmungen des Kapitels III, die für Systeme nach Anhang III ab dem 2. Dezember 2027 gelten. Ob eine bestimmte Organisation unter Art. 27 fällt, ist eine Rechtsfrage.',
          '**Hinweis zu Open Source.** Nach Art. 2 Abs. 12 gilt die Verordnung nicht für KI-Systeme, die unter freien und quelloffenen Lizenzen bereitgestellt werden, es sei denn, sie werden als Hochrisiko-Systeme oder als System nach Art. 5 oder 50 in Verkehr gebracht oder in Betrieb genommen. Ob eine bestimmte Lizenz dazu zählt, ist eine Rechtsfrage zu dieser Lizenz.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Stand des separaten „Digital Omnibus“ zur DSGVO (COM(2025) 837, Verfahren 2025/0360/COD): Die EUR-Lex-Verfahrensseite, die PromptQuorum am 22. Dezember 2026 las, nannte den Kommissionsvorschlag vom 19. November 2025 und Ausschussstellungnahmen, aber keinen angenommenen Rechtsakt. Dort vorgeschlagene Regeln sind kein geltendes Recht. Die Pressemitteilung des Rates zu seinem Mandat konnte PromptQuorum nicht lesen (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'Zusammenfassungen, die vor dem 24. Juli 2026 erschienen sind, können die früheren Fristen nennen. Maßgeblich für die Fristen in diesem Abschnitt ist der Amtsblatt-Text der Verordnung (EU) 2026/1744 auf EUR-Lex.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'DSGVO-Kontrollen für Agent-Workflows',
        content:
          '**Lokaler Betrieb kann für den Inferenzschritt einen KI-Anbieter als Auftragsverarbeiter und eine Übermittlung entfallen lassen; die eigenen DSGVO-Pflichten des Verantwortlichen bleiben.** Sechs Kontrollen decken die meisten Agent-Workflows ab. Artikelangaben beziehen sich auf die Verordnung (EU) 2016/679, auf EUR-Lex gelesen am 22. Dezember 2026.',
        items: [
          '**1. Rechtsgrundlage (Art. 6) und besondere Kategorien (Art. 9).** Die Grundlage je Workflow vor dem Start dokumentieren. Besondere Kategorien brauchen zusätzlich zu Art. 6 eine Bedingung nach Art. 9. Zu Beschäftigtendaten in Deutschland siehe den Abschnitt zum Betriebsrat.',
          '**2. Grundsätze (Art. 5 Abs. 1).** Datenminimierung (c): Der Agent sollte nur die personenbezogenen Daten sehen, die die Aufgabe braucht, daher auf der Retrieval-Ebene filtern. Zweckbindung (b): Ein Rechnungs-Workflow sollte nicht still zur Mitarbeiterbewertung werden. Speicherbegrenzung (e): Prompts, Ausgaben, Vektoren und Logs mit personenbezogenen Daten brauchen eine Aufbewahrungsfrist.',
          '**3. Sicherheit der Verarbeitung (Art. 32).** Zugriffskontrolle, Verschlüsselung, Patching, Netzwerkisolierung und ein Vorfallplan. Bei einem selbst betriebenen Modell liegen diese Maßnahmen beim Betreiber: Schwachstellenmanagement, Zugriffskontrolle, Netzwerkisolierung und Sicherheitsupdates. Inhalte, die der Agent liest, sind als nicht vertrauenswürdige Eingabe zu behandeln; siehe [Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security).',
          '**4. Verzeichnis und Audit-Log.** Art. 30 verlangt ein Verzeichnis von Verarbeitungstätigkeiten. Ein Agent-Log sollte Zeitstempel, auslösende Person, freigebende Person, Modellkennung und -version, Tool-Aufrufe samt Argumenten und Ausgabereferenz festhalten, in nur anhängbarem Speicher mit Integritätsschutz. Ob der volle Prompt-Text neben einer identifizierbaren Person gespeichert wird, ist eine Entscheidung zur Datenminimierung; ein Log, das Formulierungen einer namentlich bekannten Person zuordnet, kann in Deutschland zudem Mitbestimmungsrechte auslösen.',
          '**5. DSFA (Art. 35).** Vor der Verarbeitung erforderlich, wenn sie voraussichtlich ein hohes Risiko zur Folge hat (Abs. 1); Abs. 3 nennt unter anderem die systematische und umfassende Bewertung persönlicher Aspekte auf Grundlage automatisierter Verarbeitung, auf der Entscheidungen beruhen, sowie umfangreiche Verarbeitung besonderer Kategorien. Aufsichtsbehörden veröffentlichen Listen nach Abs. 4. Ob ein E-Mail-Triage- oder Annahme-Agent eine DSFA braucht, hängt von Daten und Entscheidungen ab; eine Vorprüfungsnotiz ist in beiden Fällen günstiger Nachweis. Zur Verbindung mit der KI-Verordnung siehe Art. 26 Abs. 9.',
          '**6. Automatisierte Entscheidungen (Art. 22).** Betroffene haben das Recht, nicht einer ausschließlich auf automatisierter Verarbeitung beruhenden Entscheidung unterworfen zu werden, die ihnen gegenüber rechtliche Wirkung entfaltet oder sie erheblich beeinträchtigt. Im Urteil C-634/21 (7. Dezember 2023) entschied der Gerichtshof, dass die automatisierte Erstellung eines Wahrscheinlichkeitswerts durch eine Auskunftei selbst eine „automatisierte Entscheidung im Einzelfall“ ist, wenn ein Dritter diesen Wert maßgeblich für eine Vertragsentscheidung heranzieht. PromptQuorums Lesart: Ein menschlicher Freigabeschritt, der die Agentenausgabe nur bestätigt, sollte an diesem Urteil gemessen und nicht vorausgesetzt werden, dass er den Workflow aus Art. 22 herausnimmt.',
          '**Berechtigungen, Gedächtnis und Betroffenenrechte (BayLDA).** Das Bayerische Landesamt für Datenschutzaufsicht (BayLDA) veröffentlicht auf seiner KI-Seite Hinweise zu KI-Agenten; PromptQuorum hat sie am 22. Dezember 2026 gelesen. Nach der Lesart von PromptQuorum sagt die Seite: Ein Agent sollte nur auf die Datenspeicher und Funktionen zugreifen, die seine Aufgabe braucht; der Umfang des Zugriffs sollte vor dem Einsatz festgelegt werden; Berechtigungen sollten, wo möglich, technisch begrenzt werden, etwa nach Datenspeicher, Nutzer, Aufgabe oder Funktion. Bei einem dauerhaften Gedächtnis (Memory) nennt sie Zweck, Dauer und Weiterverwendung und weist darauf hin, dass die Speicherung von Informationen im Gedächtnis eines Agenten nicht zwingend bedeutet, dass sie zum Training des Modells verwendet werden. Personenbezogene Daten können in gespeicherten Interaktionen, Agenten-Gedächtnissen, erzeugten Bewertungen und Protokollen liegen; Auskunfts-, Berichtigungs- und Löschersuchen müssen diese Stellen daher erreichen können. Die Seite sagt außerdem, dass der Einsatz eines Agenten für sich genommen keine DSFA-Pflicht auslöst; das hängt von der konkreten Verarbeitung ab, und das Ergebnis sollte dokumentiert werden. Das ist die veröffentlichte Ansicht einer deutschen Aufsichtsbehörde, keine gerichtliche Entscheidung.',
          '**DSFA-Folgeschritt (Art. 36).** Zeigt eine DSFA, dass die Verarbeitung ein hohes Risiko zur Folge hätte, und hat der Verantwortliche keine Maßnahmen zur Eindämmung getroffen, verlangt Art. 36 Abs. 1 vor der Verarbeitung die Konsultation der Aufsichtsbehörde. Nach Art. 36 Abs. 2 erteilt die Behörde innerhalb von bis zu acht Wochen nach Eingang des Ersuchens schriftlichen Rat; die Frist kann um sechs Wochen verlängert werden. Deutet eine Vorprüfung in diese Richtung, sollte diese Wartezeit vor dem Start eingeplant werden. PromptQuorum hat nicht geprüft, ob ein Workflow dieser Seite diesen Punkt erreichen würde.',
          '**Modelle und personenbezogene Daten.** Der Europäische Datenschutzausschuss nahm am 18. Dezember 2024 die Stellungnahme 28/2024 „zu bestimmten Aspekten des Datenschutzes bei der Verarbeitung personenbezogener Daten im Zusammenhang mit KI-Modellen“ an (englischer Titel: „on certain data protection aspects related to the processing of personal data in the context of AI models“). PromptQuorum las nur Titel und Datum, nicht die Schlussfolgerungen; bei der Bewertung der Trainingsdaten-Herkunft eines Modells ist sie selbst zu lesen.',
          '**Sektorregeln.** Finanzunternehmen und Betreiber in NIS2-Sektoren können zusätzliche IKT-Risikopflichten haben, etwa nach der [Verordnung (EU) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng) und der [Richtlinie (EU) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng). PromptQuorum hat diese Rechtsakte für diese Seite nicht gelesen.',
          'Zur Datenseite der Architektur siehe [Lokales RAG für vertrauliche Geschäftsdaten](/de/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Lokaler Betrieb kann für den Inferenzschritt einen KI-Anbieter als Auftragsverarbeiter und eine Übermittlung entfallen lassen, während Rechtsgrundlage, Minimierung, Sicherheit, Verzeichnis und eine etwaige DSFA beim Verantwortlichen bleiben.',
          },
          {
            type: 'plain-terms',
            text:
              'Lokal zu werden schaltet die DSGVO nicht ab. Es kann die Empfängerliste verkürzen. Die Fragen, welche Daten der Agent sieht, wozu, wie lange und mit welchem Nachweis, bleiben, und dasselbe Audit-Log kann sowohl das Verzeichnis nach DSGVO als auch eine Dokumentation nach der KI-Verordnung stützen.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Art. 35 Abs. 1 verlangt die Abschätzung „vorab“. Berührt ein Workflow Beschäftigten-, Bewerber- oder besondere Kategorien von Daten, gehört die DSFA-Vorprüfung in die Entwurfsphase.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'Deutschland-Spezifika: Mitbestimmung des Betriebsrats und §203 StGB',
        content:
          '**Das deutsche Recht fügt zusätzlich zur DSGVO und zur KI-Verordnung zwei Ebenen hinzu.** PromptQuorum las die Gesetzestexte auf gesetze-im-internet.de und eine Entscheidung des Bundesarbeitsgerichts am 22. Dezember 2026. Dies ist Information, keine Rechtsberatung; arbeits- und strafrechtliche Fragen gehören zu einer Anwältin oder einem Anwalt.',
        items: [
          '**Mitbestimmung, § 87 Abs. 1 Nr. 6 BetrVG.** Der Betriebsrat hat mitzubestimmen bei „Einführung und Anwendung von technischen Einrichtungen, die dazu bestimmt sind, das Verhalten oder die Leistung der Arbeitnehmer zu überwachen“. Im Beschluss vom 16. Juli 2024 (1 ABR 16/23) behandelte das Bundesarbeitsgericht eine Einrichtung als dazu „bestimmt“, wenn sie objektiv geeignet ist, Verhaltens- oder Leistungsinformationen über Beschäftigte zu erheben; auf die Absicht des Arbeitgebers kommt es nicht an. Ob ein bestimmter Agent darunter fällt, hängt davon ab, was er protokolliert und wie identifizierbar die Daten sind.',
          '**Unterrichtung und Beratung zu KI, § 90 Abs. 1 Nr. 3 BetrVG.** Der Arbeitgeber hat den Betriebsrat über die Planung von Arbeitsverfahren und Arbeitsabläufen „einschließlich des Einsatzes von Künstlicher Intelligenz“ rechtzeitig zu unterrichten. Nach § 80 Abs. 3 BetrVG gilt die Hinzuziehung einer sachverständigen Person als erforderlich, wenn der Betriebsrat zur Beurteilung der Einführung oder Anwendung von Künstlicher Intelligenz Sachverstand braucht; § 95 Abs. 2a BetrVG erstreckt die Regeln über Auswahlrichtlinien auf Fälle, in denen KI eingesetzt wird.',
          '**Praktische Folge.** Den Betriebsrat vor der Systemauswahl einbinden, Log-Umfang und Aufbewahrung in einer Betriebsvereinbarung festlegen und diese zur technischen Dokumentation legen. Ein Log, das Prompt-Formulierungen einem namentlich bekannten Beschäftigten zuordnet, ist der wahrscheinlichste Auslöser. PromptQuorum fand keine veröffentlichte Entscheidung zur Wirkung einer fehlenden Vereinbarung auf die Einführung eines KI-Systems und trifft dazu keine Aussage.',
          '**§ 203 StGB.** § 203 Abs. 1 stellt unter Strafe, dass unter anderem Ärztinnen und Ärzte, Rechtsanwälte, Patentanwälte, Notare, Wirtschaftsprüfer und Steuerberater ein Geheimnis eines Mandanten oder Patienten unbefugt offenbaren. § 203 Abs. 3 erlaubt die Offenbarung gegenüber sonstigen mitwirkenden Personen, soweit dies für die Inanspruchnahme ihrer Tätigkeit erforderlich ist, und § 203 Abs. 4 sieht eine Strafbarkeit vor, wenn nicht dafür Sorge getragen wurde, dass eine sonstige mitwirkende Person, die dann unbefugt ein Geheimnis offenbart, zur Geheimhaltung verpflichtet wurde. Externe IT- und KI-Dienstleister können daher erfasst sein, wenn sie ordnungsgemäß verpflichtet sind; ob ein bestimmter Cloud-Dienst diese Prüfung besteht, ist eine Rechtsfrage. Der Betrieb des Agenten in der eigenen Infrastruktur nimmt diese Frage für den Modellschritt weg, nicht aber die Verschwiegenheitspflicht selbst.',
          '**Österreich und Schweiz.** § 121 StGB (Österreich), auf RIS am 22. Dezember 2026 gelesen, betrifft Geheimnisse über den Gesundheitszustand einer Person bei Gesundheitsberufen und der Gesundheitsverwaltung, nicht Rechtsanwälte oder Wirtschaftsprüfer. Die Schweizer Vorschriften hat PromptQuorum nicht gelesen und trifft dazu keine Aussage.',
          '**Betriebsvereinbarung: mögliche Inhalte.** Zweck des Systems, protokollierte Felder, Aufbewahrungsfrist, Auswertungsrechte des Betriebsrats, Abschaltmöglichkeit, Verfahren bei Änderungen und Kontrolle. Die Aufzählung ist PromptQuorums Checkliste, keine gesetzliche Vorgabe.',
          'Zur gemeinsamen Ebene aus Zugriffskontrolle und Audit siehe [Lokales RAG für vertrauliche Geschäftsdaten](/de/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Die Betriebsrats-Beteiligung als Kalenderzeit einplanen, nicht als Entwicklungszeit. Datenflüsse, Log-Felder, Rollen und Aufbewahrung in einem Dokument beschreiben, das Datenschutzbeauftragte, IT-Sicherheit und Betriebsrat gleichermaßen lesen können.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'Auswahl des richtigen Modells für Geschäftsagenten',
        content:
          '**Vor dem Benchmark Tool-Calling-Fähigkeit und Lizenz prüfen.** PromptQuorum las die Ollama-Bibliotheksseite und die Hugging-Face-Modellkarte jedes Modells am 22. Dezember 2026. PromptQuorum hat diese Modelle für diese Seite nicht gemessen; Vergleichswerte stehen im unten verlinkten Tool-Calling-Vergleich.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** Ollama nennt 19–20 GB, ein Kontextfenster von 256K und die Fähigkeit Tools. Die Hugging-Face-Karte von google/gemma-4-31B-it nennt die Lizenz Apache-2.0.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** Ollama nennt 19 GB bei q4_K_M, ein Kontextfenster von 198K sowie die Fähigkeiten Tools und Thinking. Die Hugging-Face-Karte von zai-org/GLM-4.7-Flash nennt die MIT-Lizenz.',
          '**Qwen3 32B (`qwen3:32b`).** Ollama nennt 20 GB. Die Hugging-Face-Karte von Qwen/Qwen3-32B nennt die Lizenz Apache-2.0.',
          '**Llama 3.3 70B (`llama3.3:70b`).** Ollama nennt 43 GB. Das Modell steht unter der Llama-3.3-Community-Lizenz (Hugging-Face-Lizenz-Tag llama3.3); vor kommerzieller Nutzung die Lizenzbedingungen lesen.',
          '**Llama 3.2 3B (`llama3.2:3b`).** Ollama nennt 2,0 GB. Es steht unter der Llama-3.2-Community-Lizenz (Tag llama3.2). Kleinere Modelle sind günstiger im Betrieb; ob 3B für die Triage in Ihrem Postfach reicht, braucht einen eigenen Testsatz.',
          '**Mistral Large 3.** Die Hugging-Face-Karte von mistralai/Mistral-Large-3-675B-Instruct-2512 nennt die Lizenz Apache-2.0; mit 675 Milliarden Parametern insgesamt ist es kein Modell für einen einzelnen Arbeitsplatzrechner. Nutzen Sie stattdessen die gehostete Mistral-API, ist die Architektur nicht mehr lokal: Das Hilfecenter von Mistral nennt standardmäßig Hosting in der Europäischen Union, einen wählbaren US-Endpunkt und, je nach Funktion, eine vorübergehende Übermittlung außerhalb der EU an Orte, die im Reiter „Subprocessors“ des Trust Centers aufgeführt sind. Dann gelten ein Auftragsverarbeitungsvertrag nach Art. 28 und eine Prüfung der Übermittlung.',
          '**Unvalidierte Wahl vermeiden.** Jedes Modell an einer Stichprobe eigener Dokumente auf fehlerhafte Tool-Aufrufe und falsche Argumente testen, vor dem Produktivbetrieb und nach jedem Modell- oder Quantisierungswechsel erneut.',
          'Vergleichswerte siehe [Beste lokale Modelle für Tool-Calling 2026](/de/power-local-llm/best-local-models-tool-calling-2026); zur Dimensionierung siehe [Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Die Ollama-Bibliotheksseiten zeigen Größen und Fähigkeiten, aber auf den Seiten zu Gemma 4 und GLM-4.7 Flash, die PromptQuorum las, keine Lizenz; die Lizenzen oben stammen aus den Hugging-Face-Modellkarten.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Agent-Stack-Vergleich für den Geschäftseinsatz',
        content:
          '**Hier werden vier Agent-Runtimes beschrieben.** Sie unterscheiden sich darin, wie Freigabe-Gates funktionieren und wie viel Audit-Logging Sie selbst bauen. Versionen, Lizenzen und letzte Upstream-Aktivität wurden am 22. Dezember 2026 auf den GitHub-Seiten der Projekte gelesen.',
        columns: [
          'Runtime',
          'Setup',
          'Freigabe-Gates',
          'Audit-Trail',
          'Geeignet für',
        ],
        rows: [
          {
            Runtime: 'Cline (VS Code)',
            Setup: 'VS-Code-Extension',
            'Freigabe-Gates': 'Pro Tool-Aufruf; Auto-Freigabe je Kategorie',
            'Audit-Trail': 'Verlauf in Extension; selbst exportieren',
            'Geeignet für': 'Entwicklernahe, IDE-förmige Workflows',
          },
          {
            Runtime: 'Goose + MCP',
            Setup: 'Homebrew oder Skript; config.yaml',
            'Freigabe-Gates': 'Manual Approval (Standard ist Autonomous)',
            'Audit-Trail': 'Selbst bauen oder ergänzen',
            'Geeignet für': 'CLI- und Headless-Workflows',
          },
          {
            Runtime: 'n8n self-hosted + Ollama',
            Setup: 'Docker + n8n-LLM-Nodes',
            'Freigabe-Gates': 'Human-in-the-Loop für Tool-Aufrufe',
            'Audit-Trail': 'n8n-Ausführungslog',
            'Geeignet für': 'Feste Abläufe mit Modellschritten',
          },
          {
            Runtime: 'LangGraph + Ollama',
            Setup: 'Python-Projekt',
            'Freigabe-Gates': 'interrupt() mit Checkpointer',
            'Audit-Trail': 'Selbst gebaut',
            'Geeignet für': 'Individuelle Produktions-Workflows',
          },
        ],
        items: [
          '**Cline.** Apache-2.0; letzte Version v4.1.30 vom 16. Dezember 2026 (GitHub). Die Dokumentation beschreibt die Auto-Freigabe je Tool-Aufruf mit Kategorie-Schaltern und einem YOLO-Modus, der alles freigibt, und nennt, dass Cline keine feste Allowlist verwendet. Die Schalter für Senden und Schreiben ausgeschaltet lassen.',
          '**Goose.** Apache-2.0; Repository nach aaif-goose/goose verschoben; letzte Version v1.64.0 vom 17. Dezember 2026. Die Dokumentation nennt die Berechtigungsmodi Autonomous, Manual Approval, Smart Approval und Chat Only und führt Autonomous, das ohne Freigabeabfrage läuft, als Standard auf; für Geschäftsworkflows Manual Approval wählen. Erweiterungen werden unter dem Schlüssel `extensions` in `~/.config/goose/config.yaml` konfiguriert.',
          '**n8n.** Quellcode einsehbar unter der Sustainable Use License, keine Open-Source-Lizenz; Dateien mit `.ee.` im Namen brauchen eine Enterprise-Lizenz (LICENSE.md im n8n-Repository). Letzte Version n8n@3.7.4 vom 18. Dezember 2026. Die n8n-Dokumentation beschreibt eine menschliche Freigabe, bevor ein AI Agent ein ausgewähltes Tool ausführt, mit Kanälen wie Slack, Teams und Gmail; prüfen, ob der gewählte Freigabekanal die Daten innerhalb Ihrer Grenze hält.',
          '**LangGraph.** MIT; letzte Version 1.3.6 vom 22. Dezember 2026. `interrupt()` aus der Dokumentation hält einen Tool-Aufruf zur Freigabe an, ein Checkpointer speichert den Zustand.',
          '**Serving-Schicht.** Ollama (MIT, v0.40.25 vom 19. Dezember 2026) und vLLM (Apache-2.0, v0.35.0 vom 8. Dezember 2026).',
          'Zur Einschätzung, was zuverlässig funktioniert, siehe [Lokale KI-Agenten 2026: Was tatsächlich funktioniert (und was noch scheitert)](/de/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Welche Runtime Sie auch wählen: Testen Sie das Freigabe-Gate selbst. Prüfen Sie, dass eine Sende- oder Schreibaktion nicht vor der Freigabe läuft und das Log zeigt, wer freigegeben hat.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler beim Einsatz lokaler Agenten in EU-Geschäftsworkflows',
        items: [
          '**Fehler 1: keine DSFA-Vorprüfung.** Art. 35 Abs. 1 DSGVO legt die Abschätzung vor die Verarbeitung. Eine kurze Vorprüfungsnotiz hält fest, warum eine DSFA nötig ist oder nicht.',
          '**Fehler 2: eine Cloud-Abhängigkeit im „lokalen“ Stack.** OCR, Embeddings, Telemetrie, Update-Kanäle, Support-Zugriff oder ein gehostetes Fallback-Modell können personenbezogene Daten nach außen senden. Alle Datenflüsse erfassen und den Egress testen, auch das Verhalten des Agenten, wenn das lokale Modell ausfällt.',
          '**Fehler 3: keine Freigabe bei Schreib- und Sendeaktionen.** Manche Runtimes handeln standardmäßig ohne Nachfrage (etwa Goose im Modus Autonomous). Den Modus bewusst setzen.',
          '**Fehler 4: personenbezogene und Geschäftsdaten im selben Arbeitsbereich.** Arbeitsverzeichnis, Vektorspeicher und Zugangsdaten je Workflow eingrenzen, damit die Zweckbindung belegbar ist.',
          '**Fehler 5: lokal mit sicher gleichsetzen.** Der Betreiber ist nun für Patching, Zugriffskontrolle und Netzwerkisolierung zuständig, und Agenten, die nicht vertrauenswürdige Inhalte lesen, lassen sich durch diese steuern.',
          '**Fehler 6: ein Log für Neues wiederverwenden.** Agent-Logs zur Bewertung von Beschäftigten zu nutzen, ist ein neuer Zweck nach DSGVO und kann ein neuer Anhang-III-Einsatz (Nr. 4 Buchst. b) und eine Betriebsratsangelegenheit sein.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Verordnung (EU) 2024/1689 (KI-Verordnung), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/deu) — gelesen am 22. Dezember 2026: Art. 2, 3, 4, 5, 6, 25, 26, 50, 113 und Anhang III.',
          '[Verordnung (EU) 2026/1744 (Digital Omnibus zur KI), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu) — gelesen am 22. Dezember 2026: geänderte Art. 4 und 113 und die Übergangsregel zu Art. 50 Abs. 2.',
          '[Verordnung (EU) 2016/679 (DSGVO), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu) — gelesen am 22. Dezember 2026: Art. 5, 6, 22, 30, 32 und 35.',
          '[Gerichtshof, C-634/21 (SCHUFA Holding), 7. Dezember 2023](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62021CJ0634) — Tenor zu Art. 22 Abs. 1 DSGVO.',
          '[Verfahrensseite zu COM(2025) 837, EUR-Lex](https://eur-lex.europa.eu/legal-content/DE/HIS/?uri=CELEX:52025PC0837) — gelesen am 22. Dezember 2026: Vorschlag aufgeführt, kein angenommener Rechtsakt.',
          '[EDPB-Stellungnahme 28/2024 zu KI-Modellen](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — nur Titel und Annahmedatum (18. Dezember 2024) gelesen.',
          '[§ 87 BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html), [§ 90 BetrVG](https://www.gesetze-im-internet.de/betrvg/__90.html), [§ 80 BetrVG](https://www.gesetze-im-internet.de/betrvg/__80.html), [§ 95 BetrVG](https://www.gesetze-im-internet.de/betrvg/__95.html) und [§ 203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — gelesen am 22. Dezember 2026.',
          '[Bundesarbeitsgericht, 1 ABR 16/23, 16. Juli 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — Maßstab der objektiven Eignung nach § 87 Abs. 1 Nr. 6 BetrVG.',
          '[§ 121 StGB (Österreich), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — gelesen am 22. Dezember 2026.',
          '[Datenschutzkonferenz (DSK): Orientierungshilfen zu KI und Datenschutz](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — Liste gelesen am 22. Dezember 2026: Orientierungshilfe vom Mai 2024, technische und organisatorische Maßnahmen vom Juni 2025, RAG vom Oktober 2025.',
          '[Mistral-Hilfecenter: Wo werden Daten gespeichert](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — gelesen am 22. Dezember 2026.',
          '[BayLDA, KI und Datenschutz (Abschnitt zu KI-Agenten)](https://www.lda.bayern.de/de/ki.html) — gelesen am 22. Dezember 2026.',
          'Art. 27 der Verordnung (EU) 2024/1689, die Ersetzung ihres Absatzes 4 durch die Verordnung (EU) 2026/1744 und Art. 36 der Verordnung (EU) 2016/679 — gelesen am 22. Dezember 2026 auf EUR-Lex über die drei obigen Links.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama) und [vLLM](https://github.com/vllm-project/vllm) — Versionen und Lizenzen gelesen am 22. Dezember 2026; Dokumentation unter docs.cline.bot, goose-docs.ai und docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — nicht EU-Recht und nicht bindend; die Struktur Govern, Map, Measure, Manage lässt sich als Checkliste nutzen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Sind lokale KI-Agenten standardmäßig DSGVO-konform?',
            a:
              'Nein. Bleiben Modell, Tool-Server und Daten in der eigenen Infrastruktur des Verantwortlichen, gibt es für den Inferenzschritt keinen KI-Anbieter als Auftragsverarbeiter und keine Drittlandübermittlung. Die Pflichten des Verantwortlichen nach der Verordnung (EU) 2016/679 bleiben: Rechtsgrundlage (Art. 6), Grundsätze (Art. 5), Verzeichnis (Art. 30), Sicherheit (Art. 32) und eine DSFA, wo Art. 35 greift. Dies ist Information, keine Rechtsberatung.',
          },
          {
            q:
              'Wann gelten die Hochrisiko-Regeln der KI-Verordnung nach dem Digital Omnibus 2026?',
            a:
              'Die Verordnung (EU) 2026/1744, am 24. Juli 2026 im Amtsblatt veröffentlicht, hat Art. 113 der Verordnung (EU) 2024/1689 geändert: Kapitel III Abschnitte 1 bis 3 gelten ab 2. Dezember 2027 für Systeme, die nach Art. 6 Abs. 2 und Anhang III hochriskant sind, und ab 2. August 2028 für Art. 6 Abs. 1 und Anhang I. Die Verbote nach Art. 5 und Art. 50 sind von dieser Verschiebung nicht erfasst.',
          },
          {
            q: 'Welche Workflows können unter der KI-Verordnung hochriskant sein?',
            a:
              'Anhang III listet die Einsätze. Geschäftsteams betreffen am ehesten die Bereiche Beschäftigung (Einstellung oder Auswahl, Entscheidungen über Arbeitsbedingungen, Aufgabenzuweisung anhand von Verhalten oder Merkmalen, Leistungsüberwachung und -bewertung) und die Bewertung der Kreditwürdigkeit natürlicher Personen. Art. 6 Abs. 3 enthält eine Ausnahme für einige eng gefasste oder vorbereitende Aufgaben, nicht aber, wenn das System natürliche Personen profiliert. PromptQuorums Lesart: Die 5 Vorlagen hier sind für sich keine Anhang-III-Einsätze.',
          },
          {
            q:
              'Bin ich Anbieter oder Betreiber, wenn ich einen Agenten aus offenen Komponenten selbst baue?',
            a:
              'Das braucht eine Prüfung. Art. 3 Nr. 3 definiert als Anbieter, wer ein KI-System entwickelt oder entwickeln lässt und es unter eigenem Namen oder eigener Marke in Verkehr bringt oder in Betrieb nimmt; Art. 3 Nr. 11 zählt die Bereitstellung zur Eigenverwendung in der Union zur Inbetriebnahme. Nach Art. 25 Abs. 1 Buchst. c wird ein Betreiber zum Anbieter eines Hochrisiko-Systems, wenn er die Zweckbestimmung eines nicht hochriskanten Systems so ändert, dass es hochriskant wird. Holen Sie rechtlichen Rat ein, bevor Sie sich auf „nur Betreiber“ verlassen.',
          },
          {
            q: 'Brauche ich eine DSFA für einen E-Mail-Triage-Agenten?',
            a:
              'Das hängt ab. Art. 35 Abs. 1 DSGVO verlangt sie bei voraussichtlich hohem Risiko, und Aufsichtsbehörden veröffentlichen Listen nach Art. 35 Abs. 4. Ein Postfach mit Beschäftigten-, Bewerber- oder besonderen Kategorien von Daten erfüllt diese Schwelle eher als ein allgemeines info@-Postfach. Eine schriftliche Vorprüfungsnotiz belegt, wie die Entscheidung getroffen wurde.',
          },
          {
            q:
              'Muss der Betriebsrat eingebunden werden, wenn ein Agent Beschäftigtendaten verarbeitet?',
            a:
              'In Deutschland kann das der Fall sein. § 87 Abs. 1 Nr. 6 BetrVG gibt dem Betriebsrat ein Mitbestimmungsrecht bei technischen Einrichtungen, die dazu bestimmt sind, Verhalten oder Leistung der Beschäftigten zu überwachen, und im Beschluss 1 ABR 16/23 (16. Juli 2024) stellte das Bundesarbeitsgericht auf die objektive Eignung zur Überwachung ab. § 90 Abs. 1 Nr. 3 BetrVG verlangt zudem Unterrichtung über geplanten KI-Einsatz. Lassen Sie sich zu Ihrem System arbeitsrechtlich beraten.',
          },
          {
            q: 'Kann ein Cloud-Modell Teil eines lokalen Agent-Workflows sein?',
            a:
              'Technisch ja, dann ist die Verarbeitung aber nicht mehr lokal. Ein gehosteter Modellanbieter wäre typischerweise Auftragsverarbeiter (Art. 28 DSGVO), und eine Übermittlung außerhalb der EU braucht eine Grundlage nach Kapitel V. Das Hilfecenter von Mistral nennt zum Beispiel Hosting in der EU als Standard, einen wählbaren US-Endpunkt und, je nach Funktion, eine vorübergehende Übermittlung außerhalb der EU.',
          },
          {
            q: 'Wie lange sollten Agent-Logs aufbewahrt werden?',
            a:
              'Eine einheitliche Frist nach der DSGVO gibt es nicht. Art. 26 Abs. 6 der KI-Verordnung sieht mindestens sechs Monate für Logs von Hochrisiko-Systemen unter Kontrolle des Betreibers vor, soweit nichts anderes bestimmt ist. Logs mit personenbezogenen Daten müssen zudem die Speicherbegrenzung (Art. 5 Abs. 1 Buchst. e DSGVO) einhalten. Fach- oder Steuerrecht kann längere Fristen für die zugrunde liegenden Geschäftsunterlagen verlangen; das ist gesondert zu prüfen.',
          },
          {
            q: 'Was ist bei der KI-Kompetenz zu tun?',
            a:
              'Art. 4 der Verordnung (EU) 2024/1689 in der Fassung der Verordnung (EU) 2026/1744 sagt, dass Anbieter und Betreiber Maßnahmen zur Förderung der KI-Kompetenz ergreifen. Halten Sie die getroffenen Maßnahmen fest, etwa Schulungen zu Prompt Injection und dazu, was der Agent darf und was nicht.',
          },
          {
            q:
              'Brauche ich bei lokalen KI-Agenten einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO?',
            a:
              'PromptQuorums Lesart: Für den Inferenzschritt entfällt ein Vertrag mit einem KI-Anbieter, wenn Modell, Tool-Server und Daten ausschließlich in der eigenen Infrastruktur laufen und kein externer Dienstleister personenbezogene Daten verarbeitet. Ob für Hosting, Backup oder Support mit Datenzugriff ein Vertrag nach Art. 28 Abs. 3 DSGVO nötig ist, ist im Einzelfall zu prüfen. Erfassen Sie diese Dienstleister, bevor Sie den Agenten „lokal“ nennen. Keine Rechtsberatung.',
          },
          {
            q:
              'Gilt die Pflicht zur KI-Kompetenz auch für kleine und mittlere Unternehmen ohne eigene Datenschutzabteilung?',
            a:
              'PromptQuorum fand im Wortlaut von Art. 4 der Verordnung (EU) 2024/1689 (gelesen am 22. Dezember 2026) keine Größenschwelle; ob für kleine und mittlere Unternehmen Erleichterungen an anderer Stelle gelten, hat PromptQuorum für diese Seite nicht geprüft. Ob eine DSFA nötig ist, richtet sich nach Art. 35 DSGVO und nicht nach der Unternehmensgröße. Eine externe Datenschutzberatung kann die Vorprüfung dokumentieren.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Lokales RAG für vertrauliche Geschäftsdaten](/de/power-local-llm/local-rag-for-private-business-data) — die Datenseite der Architektur und die Zugriffskontrollen, von denen diese Agenten abhängen.',
          '[Ollama mit Datenbanken und APIs über MCP verbinden: Lokale Agent-Einrichtung 2026](/de/power-local-llm/local-ai-agents-with-mcp) — die Protokollebene für Dateisystem-, Datenbank-, Browser- und GitHub-Tools.',
          '[Lokale KI-Agenten 2026: Was tatsächlich funktioniert (und was noch scheitert)](/de/power-local-llm/autonomous-local-agents-actually-work) — Zuverlässigkeitshinweise zu Agent-Runtimes.',
          '[Zapier durch lokale KI-Agenten ersetzen](/de/power-local-llm/replace-zapier-with-local-ai-agents) — n8n- und Ollama-Vorlagen für Workflows mit festem Ablauf.',
          '[Beste lokale Modelle für Tool-Calling 2026](/de/power-local-llm/best-local-models-tool-calling-2026) — Tool-Calling-Vergleich für die hier besprochenen Modelle.',
          '[Lokale-LLM-Sicherheits- und Datenschutz-Checkliste](/de/local-llms/local-llm-security-privacy-checklist) — Sicherheitskontrollen für die Hardware, auf der diese Workflows laufen.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-fr.webp',
    title:
      'Agents IA locaux pour workflows métier : guide RGPD et EU AI Act 2026',
    seoTitle: 'Agents IA locaux en entreprise : RGPD et AI Act 2026',
    intro:
      'Lorsque le modèle, les serveurs d\'outils et les données restent dans l\'infrastructure du responsable de traitement, deux questions RGPD peuvent disparaître pour l\'étape d\'inférence : un contrat de sous-traitance avec un fournisseur d\'IA et un transfert vers un pays tiers. Le RGPD lui-même, le règlement sur l\'IA et, en Allemagne, la codétermination et les secrets professionnels demeurent. Ce guide décrit 5 modèles de workflows, les points où des obligations du règlement (UE) 2016/679 et du règlement (UE) 2024/1689 (modifié par le règlement (UE) 2026/1744) peuvent s\'appliquer, ainsi que les licences et versions des outils et modèles que PromptQuorum a lues le 22 décembre 2026. Il s\'agit d\'une information, pas d\'un conseil juridique.',
    metaDescription:
      'Agents IA locaux pour documents, e-mails et rapports en UE : obligations RGPD, dates de l\'AI Act après le règlement 2026/1744. Pas un conseil juridique.',
    twitterDescription:
      'Agents IA locaux dans les workflows métier de l\'UE : 5 modèles, obligations RGPD, dates de l\'AI Act après le règlement (UE) 2026/1744. Pas un conseil juridique.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'Équipes en entreprise, délégués à la protection des données, responsables conformité et DSI qui déploient des agents IA locaux sous le RGPD, le règlement sur l\'IA et le droit du travail et des professions allemand.',
    readTime: '15 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'agent IA local',
    targetKeywords: [
      'agent ia local rgpd',
      'eu ai act agents métier',
      'llm local workflows métier',
      'agent ia on-premise conformité',
      'agent ia rgpd aipd',
      'comité d\'entreprise agent ia',
    ],
    leadAnswerBlock:
      '**Exécuter des agents IA en local peut retirer le fournisseur d\'IA comme sous-traitant et un transfert hors UE pour l\'inférence, mais les obligations RGPD, AI Act et de codétermination peuvent subsister. Haut risque (annexe III) : dès le 2 décembre 2027. Pas un conseil juridique.**',
    quickAnswerTop: {
      fr: {
        question:
          'Les agents IA locaux sont-ils conformes au RGPD pour les workflows métier ?',
        answer:
          'Pas par défaut. Lorsque le modèle, les serveurs d\'outils et les données tournent dans l\'infrastructure propre du responsable de traitement, il n\'y a, pour l\'étape d\'inférence, ni fournisseur d\'IA agissant comme sous-traitant ni transfert vers un pays tiers. Les obligations du responsable subsistent : base légale (article 6), principes de l\'article 5, sécurité du traitement (article 32), registre (article 30) et analyse d\'impact lorsque l\'article 35 s\'applique. Le règlement sur l\'IA ajoute un second niveau qui dépend de l\'usage, pas du lieu d\'exécution. Le règlement (UE) 2026/1744 a reporté les règles à haut risque de l\'annexe III au 2 décembre 2027 ; les interdictions de l\'article 5 et la transparence de l\'article 50 ne sont pas concernées par ce report. Ce guide est une information, pas un conseil juridique.',
        bullets: [
          'L\'exécution locale change qui est sous-traitant et où circulent les données ; elle ne change pas les obligations RGPD du responsable (articles 5, 6, 30, 32, 35).',
          'Les obligations du règlement sur l\'IA se rattachent à l\'usage. Les usages de l\'annexe III, comme le recrutement ou la surveillance des performances, sont à haut risque ; ces règles s\'appliquent dès le 2 décembre 2027 (règlement (UE) 2026/1744).',
          'Les articles 4 (maîtrise de l\'IA), 5 (pratiques interdites) et 50 (transparence) ne sont pas reportés ; l\'article 4 exige désormais des mesures pour favoriser la maîtrise de l\'IA.',
          'En Allemagne, le § 87, alinéa 1, point 6 du BetrVG peut donner au comité d\'entreprise un droit de codétermination sur un système pouvant surveiller le comportement ou les performances ; le § 203 StGB prévoit une responsabilité pénale pour certaines professions qui divulguent des secrets de clients.',
          'PromptQuorum a lu les textes primaires le 22 décembre 2026 ; lorsqu\'une source n\'était pas lisible, le texte l\'indique.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Faits saillants',
        anchor: '#quick-facts',
      },
      {
        label: 'Ce que font les agents IA locaux pour les équipes métier',
        anchor: '#what-agents-do',
      },
      {
        label: '5 modèles de workflows métier',
        anchor: '#workflow-templates',
      },
      {
        label: 'AI Act : dates, rôles et classes de risque',
        anchor: '#ai-act',
      },
      {
        label: 'Contrôles RGPD pour workflows d\'agents',
        anchor: '#gdpr-controls',
      },
      {
        label: 'Allemagne : comité d\'entreprise et §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'Choisir le bon modèle',
        anchor: '#model-pick',
      },
      {
        label: 'Comparaison de stacks d\'agents',
        anchor: '#stack-comparison',
      },
      {
        label: 'Erreurs fréquentes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Pour aller plus loin',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**L\'exécution locale change le flux de données, pas les obligations du responsable de traitement.** Si modèle, serveurs d\'outils et données restent chez le responsable, il n\'y a ni sous-traitant IA ni transfert vers un pays tiers pour l\'inférence. Base légale, minimisation, sécurité, registre et, si l\'article 35 s\'applique, une AIPD subsistent.',
          '**5 modèles de workflows couvrent les usages courants :** réception et classement de documents, tri d\'e-mails avec brouillons de réponse, synthèse de réunion et extraction d\'actions, génération de rapports de conformité, traitement de factures avec rapprochement des bons de commande.',
          '**Les dates de l\'AI Act ont changé en 2026.** Le règlement (UE) 2026/1744 (publié le 24 juillet 2026) a reporté les règles à haut risque de l\'annexe III au 2 décembre 2027 et celles de l\'annexe I au 2 août 2028. Les interdictions de l\'article 5, la transparence de l\'article 50 et la maîtrise de l\'IA de l\'article 4 ne sont pas reportées.',
          '**La classe de risque suit l\'usage.** La même pile d\'agents peut être un outil métier général ou, orientée vers le recrutement, la surveillance des performances ou l\'évaluation de solvabilité de personnes physiques, un usage de l\'annexe III. Un changement de finalité peut faire de l\'exploitant un fournisseur (article 25, paragraphe 1, point c).',
          '**L\'Allemagne ajoute deux niveaux :** la codétermination du comité d\'entreprise (§ 87, alinéa 1, point 6 BetrVG ; § 90 BetrVG pour l\'information sur les projets d\'IA) et les secrets professionnels (§ 203 StGB), y compris ses règles sur les « autres personnes participantes ».',
          '**Pile de référence :** Ollama ou vLLM servant un modèle capable d\'appeler des outils, un environnement d\'agent avec validation humaine pour les écritures et envois (Cline, Goose en mode Manual Approval, n8n human-in-the-loop ou interruptions LangGraph) et un journal d\'audit en ajout seul.',
          '**Trois modes d\'échec :** pas de pré-analyse AIPD, données personnelles et données métier dans un même espace d\'agent, pas de validation sur les actions sortantes.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits saillants',
        items: [
          '**Architecture :** Ollama ou vLLM + modèle à appel d\'outils + environnement d\'agent + journal d\'audit + base RAG, le tout sur l\'infrastructure du responsable.',
          '**Workflows couverts :** réception de documents, tri d\'e-mails, synthèse de réunion, rapports de conformité, traitement de factures.',
          '**Dates de l\'AI Act lues sur EUR-Lex :** article 5 et chapitres I-II depuis le 2 février 2025 (nouveaux points dès le 2 décembre 2026) ; règles à haut risque de l\'annexe III dès le 2 décembre 2027 ; annexe I dès le 2 août 2028 (règlement (UE) 2026/1744, article 113 modifié).',
          '**Lecture de PromptQuorum des 5 modèles :** aucun n\'est listé à l\'annexe III en soi ; chacun devient un usage de l\'annexe III s\'il est orienté vers le recrutement, la surveillance des performances ou l\'évaluation de solvabilité de personnes physiques.',
          '**AIPD :** l\'article 35, paragraphe 1 du RGPD l\'exige en cas de risque probablement élevé ; l\'article 35, paragraphe 4 permet aux autorités de publier des listes. L\'article 26, paragraphe 9 de l\'AI Act relie les deux pour les systèmes à haut risque.',
          '**Conservation des journaux :** l\'article 26, paragraphe 6 de l\'AI Act prévoit au moins six mois pour les journaux des systèmes à haut risque sous le contrôle du déployeur, sauf disposition contraire ; la limitation de la conservation (article 5, paragraphe 1, point e du RGPD) s\'applique aux journaux contenant des données personnelles.',
          '**Tailles indiquées par Ollama :** gemma4:31b 19-20 Go, glm-4.7-flash 19 Go en q4_K_M, qwen3:32b 20 Go, llama3.3:70b 43 Go, llama3.2:3b 2,0 Go (pages de la bibliothèque, lues le 22 décembre 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'Ce que font les agents IA locaux pour les équipes métier',
        content:
          '**Un agent IA local est un modèle à appel d\'outils exécuté dans l\'infrastructure propre de l\'exploitant, avec des points de validation explicites entre lectures et écritures.** Ce n\'est ni un assistant de discussion ni un automate de workflow déterministe : le modèle décide quel outil appeler et avec quels arguments.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Un agent IA local est un modèle à appel d\'outils, une surface d\'outils et un point de validation, le tout exécuté dans l\'infrastructure propre de l\'exploitant.',
          },
          {
            type: 'plain-terms',
            text:
              'Un agent est un modèle qui peut lire des fichiers, interroger une base de données, rédiger ou envoyer un e-mail ou appeler une API interne, une personne validant chaque action qui écrit ou envoie. Exploiter soi-même le modèle, les outils et le journal peut retirer un fournisseur d\'IA de la chaîne pour l\'étape d\'inférence. Les obligations RGPD sur les données et les obligations de l\'AI Act liées à l\'usage restent à la charge de l\'exploitant.',
          },
        ],
        items: [
          '**Définition :** modèle + surface d\'outils (système de fichiers, base de données, e-mail, agenda, API interne) + validation pour chaque écriture = agent. Le modèle propose ; l\'environnement exécute ; une personne valide tout ce qui modifie un état ou quitte le réseau.',
          '**Différence avec les outils d\'automatisation.** n8n, Zapier et Make sont des automates de workflow avec déclencheurs et branches explicites. Un agent choisit son prochain outil à l\'exécution. L\'automatisation convient à un parcours fixe, l\'agent à un parcours qui varie selon l\'entrée.',
          '**Différence avec un assistant de discussion.** Un assistant de discussion renvoie du texte. Un agent peut lire une boîte de réception, classer des messages et mettre en file des brouillons, ce qui crée d\'autres risques : actions non voulues, accès aux données trop large et injection de prompt via le contenu lu.',
          '**Ce que « local » peut et ne peut pas changer.** Selon la lecture de PromptQuorum du chapitre V et de l\'article 28 du RGPD, un traitement qui reste dans les systèmes propres du responsable n\'implique, pour cette étape, ni destinataire dans un pays tiers ni sous-traitant d\'IA. Hébergeurs, sauvegardes, accès de support, canaux de mise à jour et composants connectés au cloud sont des questions distinctes à cartographier.',
          '**Où les agents locaux conviennent :** workflows qui traitent des données personnelles (RGPD), des données de salariés (droits du comité d\'entreprise en Allemagne), des secrets de clients de professions visées par le § 203 StGB ou des données d\'entreprise confidentielles. Pour des données publiques uniquement, un service hébergé peut être plus simple ; savoir s\'il coûte moins cher dépend du volume et n\'est pas évalué ici.',
          'Pour la couche de protocole, voir [Connecter Ollama aux bases de données et aux API avec MCP : configuration d\'un agent local 2026](/fr/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 modèles de workflows métier',
        content:
          '**Ces cinq modèles décrivent des usages métier courants.** Chacun est présenté avec déclencheur, outils, schéma de validation et les questions AI Act et RGPD à régler avant la mise en service. Les notes sur l\'AI Act sont la lecture de PromptQuorum du règlement (UE) 2024/1689, pas une qualification juridique.',
        items: [
          '**1. Réception et classement de documents.** Déclencheur : PDF ou scan dans un dossier surveillé. Outils : système de fichiers (lecture), OCR si besoin, classifieur, base de données (écriture). Validation : automatique pour la lecture et le classement ; manuelle pour l\'orientation lorsqu\'un document nomme une personne. AI Act : le considérant 53 cite le classement de documents entrants par catégories comme exemple de tâche procédurale étroite au sens de l\'article 6, paragraphe 3, mais cette dérogation ne vaut que pour les systèmes de l\'annexe III et jamais lorsque le système réalise du profilage de personnes physiques. RGPD : pré-analyse AIPD.',
          '**2. Tri d\'e-mails avec brouillons de réponse.** Déclencheur : nouveau message dans une boîte surveillée. Outils : IMAP ou API Graph (lecture seule), classifieur, stockage de brouillons (écriture). Validation : automatique pour le classement et le brouillon ; une personne envoie. AI Act : l\'article 50, paragraphe 1 concerne les systèmes destinés à interagir directement avec des personnes physiques ; des brouillons qu\'une personne relit et envoie n\'en relèvent pas de façon évidente, documentez donc la lecture retenue. RGPD : une boîte contenant des données de salariés ou de candidats exige une pré-analyse AIPD et, en Allemagne, l\'implication du comité d\'entreprise.',
          '**3. Synthèse de réunion et extraction d\'actions.** Déclencheur : transcription en stockage. Outils : système de fichiers (lecture), synthétiseur, extracteur, cible de sortie (wiki ou API de suivi). Validation : automatique pour la synthèse ; manuelle pour les éléments publiés dans des systèmes externes. AI Act : n\'ajoutez pas de score de sentiment ou d\'émotion des participants ; l\'article 5, paragraphe 1, point f interdit les systèmes d\'IA qui déduisent les émotions de personnes physiques sur le lieu de travail, sauf raisons médicales ou de sécurité. RGPD : fixer la base légale de l\'enregistrement et de la transcription avant tout traitement.',
          '**4. Génération de rapports de conformité.** Déclencheur : planification. Outils : base de données (lecture), modèles de rapport, moteur de rendu, notification du relecteur. Validation : automatique pour l\'extraction ; manuelle pour le rapport publié. AI Act : pas un usage de l\'annexe III sauf si le rapport évalue des personnes. RGPD : vérifier que les données sources ont une base légale et une finalité documentées. À associer aux [sorties structurées et au mode JSON](/fr/prompt-engineering/structured-output-and-json-mode).',
          '**5. Traitement et contrôle de factures.** Déclencheur : facture dans la boîte de la comptabilité. Outils : système de fichiers (lecture), OCR, ERP (lecture des bons de commande et fournisseurs), file d\'exceptions (écriture). Validation : automatique pour l\'extraction et le rapprochement ; manuelle pour les écarts, les nouveaux fournisseurs et les montants élevés. AI Act : pas un usage de l\'annexe III en soi. RGPD : les factures peuvent contenir noms et coordonnées bancaires de personnes physiques ; les mêmes règles de minimisation et de conservation que pour d\'autres données personnelles s\'appliquent.',
          '**Schéma commun :** les lectures peuvent être validées automatiquement ; les étapes qui modifient des systèmes externes ou touchent aux droits des personnes exigent une personne. Le journal d\'audit enregistre chaque décision.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Les 5 modèles diffèrent par le déclencheur et la sortie mais suivent une règle : les lectures peuvent être validées automatiquement, les écritures et envois exigent une validation humaine, et chaque action entre dans un journal en ajout seul.',
          },
          {
            type: 'plain-terms',
            text:
              'Choisissez un modèle qui correspond à un workflow que vous faites déjà à la main. Laissez l\'agent lire et classer ou rédiger, puis mettez le résultat en file pour une personne avant tout envoi ou écriture. Avant la mise en service, notez quel usage de l\'AI Act le modèle représente et qui porte la pré-analyse AIPD.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Commencez par un seul modèle. La réception de documents et le traitement de factures ont les frontières de validation les plus claires (orienter, payer) et construisent le journal d\'audit et le contrôle d\'accès que les trois autres réutilisent.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'AI Act : dates, rôles et classes de risque',
        content:
          '**Le règlement sur l\'IA (règlement (UE) 2024/1689) régit par l\'usage, pas par le lieu d\'exécution du modèle.** PromptQuorum a lu le texte du Journal officiel du règlement et du règlement (UE) 2026/1744 sur EUR-Lex le 22 décembre 2026. Il s\'agit d\'une information, pas d\'un conseil juridique.',
        items: [
          '**Dates après le règlement (UE) 2026/1744.** Signé le 8 juillet 2026, publié le 24 juillet 2026, entré en vigueur le troisième jour suivant la publication. Article 113 modifié : les chapitres I et II s\'appliquent depuis le 2 février 2025 (les nouveaux points ba et bb et paragraphes 1 bis et 1 ter de l\'article 5 dès le 2 décembre 2026) ; le chapitre III, sections 1 à 3, s\'applique dès le 2 décembre 2027 pour les systèmes à haut risque selon l\'article 6, paragraphe 2 et l\'annexe III, et dès le 2 août 2028 pour l\'article 6, paragraphe 1 et l\'annexe I. Les fournisseurs de systèmes génératifs mis sur le marché avant le 2 août 2026 devaient respecter l\'article 50, paragraphe 2 d\'ici le 2 décembre 2026 ; ce délai transitoire est écoulé.',
          '**Article 4, maîtrise de l\'IA, dans sa version modifiée.** L\'article 4, paragraphe 1 modifié dispose en substance que les fournisseurs et déployeurs de systèmes d\'IA prennent des mesures pour favoriser la maîtrise de l\'IA. Le texte initial exigeait des mesures « pour garantir, dans toute la mesure du possible » un niveau suffisant de maîtrise de l\'IA du personnel.',
          '**Pratiques interdites (article 5).** Elles comprennent les systèmes d\'IA qui déduisent les émotions de personnes physiques sur le lieu de travail et dans les établissements d\'enseignement, sauf raisons médicales ou de sécurité (article 5, paragraphe 1, point f), et la notation sociale (point c). Lisez l\'article 5 lui-même pour évaluer un usage.',
          '**Usages de l\'annexe III pertinents pour les équipes métier.** Emploi : systèmes d\'IA destinés au recrutement ou à la sélection, à prendre des décisions affectant les conditions de travail, à répartir les tâches selon le comportement ou des traits personnels, ou à suivre et évaluer les performances et le comportement des personnes dans ces relations (point 4). Services essentiels : évaluer la solvabilité de personnes physiques ou établir leur score de crédit, sauf détection de fraude (point 5, b).',
          '**Dérogation de l\'article 6, paragraphe 3.** Un système de l\'annexe III n\'est pas à haut risque s\'il ne présente pas de risque important de préjudice, y compris en n\'influençant pas sensiblement le résultat de la prise de décision, par exemple pour une tâche procédurale étroite ou préparatoire. Il est toujours à haut risque s\'il réalise du profilage de personnes physiques. Le fournisseur qui invoque la dérogation doit documenter son évaluation (article 6, paragraphe 4).',
          '**Transparence (article 50).** Les fournisseurs doivent concevoir les systèmes qui interagissent directement avec des personnes physiques de façon que celles-ci soient informées, sauf si cela est évident (paragraphe 1). Les déployeurs d\'un texte publié pour informer le public sur des questions d\'intérêt public doivent en indiquer l\'origine artificielle, sauf si le texte a fait l\'objet d\'une relecture humaine ou d\'un contrôle éditorial et qu\'une personne en assume la responsabilité éditoriale (paragraphe 4). Un brouillon interne relu par un salarié est une autre situation ; PromptQuorum n\'a trouvé aucune phrase de l\'article 50 qui la couvre et recommande de documenter la lecture retenue.',
          '**Fournisseur ou déployeur.** L\'article 3, point 3 définit le fournisseur comme celui qui développe un système d\'IA, ou le fait développer, et le met sur le marché ou le met en service sous son propre nom ou sa propre marque ; l\'article 3, point 11 inclut dans la « mise en service » la fourniture « pour usage propre dans l\'Union ». Une organisation qui assemble son agent à partir de composants ouverts et l\'utilise en interne devrait donc faire évaluer son rôle plutôt que supposer n\'être que déployeur. Selon l\'article 25, paragraphe 1, point c, un déployeur devient fournisseur d\'un système à haut risque s\'il modifie la destination d\'un système non à haut risque de sorte qu\'il le devienne.',
          '**Obligations des déployeurs de systèmes à haut risque (article 26, dès le 2 décembre 2027 pour l\'annexe III).** Elles comprennent un contrôle humain par des personnes compétentes, la surveillance, la conservation des journaux générés automatiquement sous le contrôle du déployeur pendant au moins six mois (paragraphe 6), l\'information des représentants des travailleurs et des travailleurs concernés avant l\'usage sur le lieu de travail (paragraphe 7) et l\'utilisation des informations du fournisseur pour l\'AIPD, le cas échéant (paragraphe 9).',
          '**Analyse d\'impact sur les droits fondamentaux (article 27).** Avant de déployer un système à haut risque visé à l\'article 6, paragraphe 2, l\'article 27, paragraphe 1 exige une analyse de l\'impact sur les droits fondamentaux de la part des déployeurs qui sont des organismes de droit public ou des entités privées fournissant des services publics, ainsi que des déployeurs des systèmes visés à l\'annexe III, point 5 b) et c) (solvabilité et scoring de crédit des personnes physiques ; évaluation des risques et tarification pour l\'assurance vie et santé). Les systèmes du point 2 de l\'annexe III sont exclus. L\'article 27, paragraphe 4, dans la rédaction du règlement (UE) 2026/1744, permet de renvoyer à une AIPD au titre de l\'article 35 du RGPD ou d\'en reprendre les parties pertinentes. PromptQuorum a lu l\'article 27 et le paragraphe remplacé sur EUR-Lex le 22 décembre 2026 et comprend l\'article 27 comme faisant partie des dispositions du chapitre III qui s\'appliquent aux systèmes de l\'annexe III dès le 2 décembre 2027. Savoir si une organisation donnée relève de l\'article 27 est une question juridique.',
          '**Note sur l\'open source.** L\'article 2, paragraphe 12 dispose que le règlement ne s\'applique pas aux systèmes d\'IA publiés sous licence libre et ouverte, sauf s\'ils sont mis sur le marché ou en service comme systèmes à haut risque ou relèvent de l\'article 5 ou 50. Savoir si une licence donnée en relève est une question juridique propre à cette licence.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'État du « Digital Omnibus » distinct sur le RGPD (COM(2025) 837, procédure 2025/0360/COD) : la page de procédure EUR-Lex que PromptQuorum a lue le 22 décembre 2026 listait la proposition de la Commission du 19 novembre 2025 et des avis de comités, sans acte adopté. Les règles proposées ne sont pas du droit en vigueur. PromptQuorum n\'a pas pu lire la page de presse du Conseil sur son mandat (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'Les synthèses publiées avant le 24 juillet 2026 peuvent présenter les dates antérieures. Le texte du Journal officiel du règlement (UE) 2026/1744 sur EUR-Lex fait référence pour les dates de cette section.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'Contrôles RGPD pour workflows d\'agents',
        content:
          '**L\'exécution locale peut retirer un fournisseur d\'IA comme sous-traitant et un transfert pour l\'étape d\'inférence ; les obligations RGPD propres du responsable subsistent.** Six contrôles couvrent la plupart des workflows d\'agents. Les numéros d\'articles renvoient au règlement (UE) 2016/679, lu sur EUR-Lex le 22 décembre 2026.',
        items: [
          '**1. Base légale (article 6) et catégories particulières (article 9).** Documentez la base de chaque workflow avant le déploiement. Les catégories particulières exigent une condition de l\'article 9 en plus d\'une base de l\'article 6. Pour les données de salariés en Allemagne, voir la section sur le comité d\'entreprise.',
          '**2. Principes (article 5, paragraphe 1).** Minimisation (c) : l\'agent ne devrait voir que les données personnelles dont la tâche a besoin, donc filtrez au niveau de la récupération. Limitation des finalités (b) : un workflow conçu pour des factures ne devrait pas glisser vers l\'évaluation du personnel. Limitation de la conservation (e) : prompts, sorties, vecteurs et journaux contenant des données personnelles exigent une durée de conservation.',
          '**3. Sécurité du traitement (article 32).** Contrôle d\'accès, chiffrement, correctifs, isolation réseau et plan d\'incident. Pour un modèle auto-hébergé, ces mesures incombent à l\'exploitant : gestion des vulnérabilités, contrôle d\'accès, isolation réseau et mises à jour de sécurité. Traitez le contenu que l\'agent lit comme une entrée non fiable ; voir [injection de prompt et sécurité](/fr/prompt-engineering/prompt-injection-and-security).',
          '**4. Registre et journal d\'audit.** L\'article 30 exige un registre des activités de traitement. Un journal d\'agent devrait consigner l\'horodatage, la personne à l\'origine, la personne qui a validé, l\'identifiant et la version du modèle, les appels d\'outils avec leurs arguments et une référence de sortie, dans un stockage en ajout seul avec protection d\'intégrité. Stocker le texte complet des prompts à côté de l\'identité d\'une personne relève de la minimisation ; un journal qui relie des formulations à un salarié nommé peut aussi faire entrer en jeu des droits du comité d\'entreprise en Allemagne.',
          '**5. AIPD (article 35).** Requise avant le traitement lorsqu\'il est susceptible d\'engendrer un risque élevé (paragraphe 1) ; le paragraphe 3 cite notamment l\'évaluation systématique et approfondie d\'aspects personnels fondée sur un traitement automatisé sur lequel reposent des décisions, et le traitement à grande échelle de catégories particulières. Les autorités de contrôle publient des listes selon le paragraphe 4. Qu\'un agent de tri d\'e-mails ou de réception en ait besoin dépend des données et des décisions ; une note de pré-analyse est une preuve peu coûteuse dans les deux cas. Pour le lien avec l\'AI Act, voir l\'article 26, paragraphe 9. En France, l\'autorité de contrôle est la [CNIL](https://www.cnil.fr/fr) ; PromptQuorum n\'a pas lu ses publications sur l\'IA pour cette page.',
          '**6. Décisions automatisées (article 22).** Toute personne a le droit de ne pas faire l\'objet d\'une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou l\'affectant de manière significative. Dans l\'affaire C-634/21 (7 décembre 2023), la Cour de justice a jugé que l\'établissement automatisé d\'une valeur de probabilité par une agence de renseignements de crédit est lui-même une « décision individuelle automatisée » lorsqu\'un tiers s\'appuie largement sur cette valeur pour décider d\'un contrat. Lecture de PromptQuorum : une étape de validation humaine qui ne fait que confirmer la sortie de l\'agent devrait être appréciée au regard de cet arrêt, sans présumer qu\'elle sort le workflow de l\'article 22.',
          '**Autorisations, mémoire et droits des personnes concernées (BayLDA).** L\'autorité bavaroise de protection des données (BayLDA) publie sur sa page consacrée à l\'IA des indications sur les agents d\'IA ; PromptQuorum les a lues le 22 décembre 2026. Selon la lecture de PromptQuorum, la page indique qu\'un agent ne devrait accéder qu\'aux espaces de données et aux fonctions dont sa tâche a besoin, que son périmètre d\'accès devrait être fixé avant l\'usage et que les autorisations devraient être limitées techniquement lorsque c\'est possible, par exemple par espace de données, utilisateur, tâche ou fonction. Pour une mémoire persistante, elle cite la finalité, la durée et la réutilisation, et précise que le stockage d\'informations dans la mémoire d\'un agent ne signifie pas nécessairement qu\'elles servent à entraîner le modèle. Des données personnelles peuvent figurer dans les interactions enregistrées, les mémoires de l\'agent, les évaluations produites et les journaux ; les demandes d\'accès, de rectification et d\'effacement doivent donc pouvoir atteindre ces endroits. La page indique aussi que l\'usage d\'un agent ne crée pas à lui seul une obligation d\'AIPD ; cela dépend du traitement concret, et le résultat devrait être documenté. Il s\'agit de l\'avis publié d\'une autorité allemande, non d\'une décision de justice.',
          '**Suite de l\'AIPD (article 36).** Si une AIPD indique que le traitement présenterait un risque élevé et que le responsable du traitement n\'a pas pris de mesures pour l\'atténuer, l\'article 36, paragraphe 1 exige de consulter l\'autorité de contrôle avant le traitement. Selon l\'article 36, paragraphe 2, l\'autorité fournit un avis écrit dans un délai maximal de huit semaines à compter de la réception de la demande, prorogeable de six semaines. Si un examen préalable va dans ce sens, il faut prévoir ce délai avant le lancement. PromptQuorum n\'a pas examiné si un workflow de cette page atteindrait ce stade.',
          '**Modèles et données personnelles.** Le Comité européen de la protection des données a adopté le 18 décembre 2024 l\'avis 28/2024 « sur certains aspects de la protection des données liés au traitement de données personnelles dans le contexte des modèles d\'IA » (titre anglais : « on certain data protection aspects related to the processing of personal data in the context of AI models »). PromptQuorum n\'en a lu que le titre et la date, pas les conclusions ; lisez-le pour apprécier la provenance des données d\'entraînement d\'un modèle.',
          '**Règles sectorielles.** Les entités financières et les opérateurs de secteurs NIS2 peuvent avoir des obligations supplémentaires de risque TIC, par exemple au titre du [règlement (UE) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/fra) et de la [directive (UE) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/fra). PromptQuorum n\'a pas lu ces textes pour cette page.',
          'Pour l\'architecture côté données, voir [RAG local pour données d\'entreprise privées](/fr/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'L\'exécution locale peut retirer un fournisseur d\'IA comme sous-traitant et un transfert pour l\'étape d\'inférence, tandis que base légale, minimisation, sécurité, registre et éventuelle AIPD restent au responsable.',
          },
          {
            type: 'plain-terms',
            text:
              'Passer en local n\'éteint pas le RGPD. Cela peut raccourcir la liste des destinataires. Les questions sur les données que voit l\'agent, pourquoi, combien de temps et avec quelle preuve demeurent, et le même journal d\'audit peut appuyer à la fois le registre RGPD et une documentation au titre de l\'AI Act.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'L\'article 35, paragraphe 1 prévoit que l\'analyse est effectuée « avant le traitement ». Lorsqu\'un workflow touche des données de salariés, de candidats ou de catégories particulières, faites la pré-analyse AIPD dès la conception.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'Allemagne : co-décision du comité d\'entreprise et §203 StGB',
        content:
          '**Le droit allemand ajoute deux niveaux en plus du RGPD et de l\'AI Act.** PromptQuorum a lu les textes de loi sur gesetze-im-internet.de et une décision du Tribunal fédéral du travail le 22 décembre 2026. Il s\'agit d\'une information, pas d\'un conseil juridique ; les questions de droit du travail et pénal relèvent d\'un avocat.',
        items: [
          '**Codétermination, § 87, alinéa 1, point 6 BetrVG.** Le comité d\'entreprise dispose d\'un droit de codétermination sur « l\'introduction et l\'utilisation de dispositifs techniques destinés à surveiller le comportement ou les performances des salariés ». Par sa décision du 16 juillet 2024 (1 ABR 16/23), le Tribunal fédéral du travail a considéré qu\'un dispositif est « destiné » à la surveillance lorsqu\'il est objectivement apte à recueillir des informations sur le comportement ou les performances de salariés ; l\'intention de l\'employeur n\'est pas déterminante. Qu\'un agent donné entre dans ce cadre dépend de ce qu\'il journalise et de l\'identifiabilité des données.',
          '**Information et consultation sur l\'IA, § 90, alinéa 1, point 3 BetrVG.** L\'employeur doit informer le comité d\'entreprise en temps utile de la planification des procédés et déroulements de travail, « y compris l\'utilisation de l\'intelligence artificielle ». Selon le § 80, alinéa 3 BetrVG, le recours à un expert est réputé nécessaire lorsque le comité doit évaluer l\'introduction ou l\'utilisation de l\'intelligence artificielle ; le § 95, alinéa 2a BetrVG étend les règles sur les directives de sélection aux cas où l\'IA est utilisée.',
          '**Conséquence pratique.** Impliquer le comité avant le choix du système, fixer l\'étendue des journaux et leur conservation dans un accord d\'entreprise (Betriebsvereinbarung) et le joindre à la documentation technique. Un journal qui associe la formulation des prompts à un salarié nommé est le déclencheur le plus probable. PromptQuorum n\'a trouvé aucune décision publiée sur l\'effet de l\'absence d\'accord sur un déploiement d\'IA et ne se prononce donc pas sur ce point.',
          '**§ 203 StGB.** Le § 203, alinéa 1 érige en infraction pénale la divulgation non autorisée d\'un secret d\'un client ou d\'un patient, notamment par des médecins, avocats, conseils en brevets, notaires, commissaires aux comptes et conseillers fiscaux. Le § 203, alinéa 3 permet la divulgation à d\'autres personnes participant à leur activité professionnelle lorsque cela est nécessaire au recours à leurs services, et le § 203, alinéa 4 prévoit une responsabilité lorsque le professionnel n\'a pas veillé à ce qu\'une autre personne participante, qui divulgue ensuite un secret sans autorisation, soit tenue au secret. Des prestataires externes d\'informatique ou d\'IA peuvent donc être couverts s\'ils sont dûment engagés ; savoir si un service cloud donné satisfait à ce critère est une question juridique. Exécuter l\'agent dans sa propre infrastructure écarte cette question pour l\'étape du modèle ; cela ne supprime pas le devoir de secret lui-même.',
          '**Autriche et Suisse.** Le § 121 StGB (Autriche), lu sur le RIS le 22 décembre 2026, couvre les secrets relatifs à l\'état de santé d\'une personne détenus par les professions de santé et l\'administration de santé, non les avocats ni les commissaires aux comptes. PromptQuorum n\'a pas lu les dispositions suisses et ne se prononce pas à leur sujet.',
          '**Accord d\'entreprise : contenus possibles.** Finalité du système, champs journalisés, durée de conservation, droits d\'évaluation du comité, possibilité d\'arrêt, procédure en cas de modification et contrôle. Cette liste est la liste de contrôle de PromptQuorum, pas une exigence légale.',
          'Pour la couche commune de contrôle d\'accès et d\'audit, voir [RAG local pour données d\'entreprise privées](/fr/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Prévoyez la consultation du comité d\'entreprise comme du temps de calendrier, pas du temps de développement. Décrivez flux de données, champs de journal, rôles et conservation dans un seul document que le délégué à la protection des données, la sécurité informatique et le comité peuvent tous lire.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'Choisir le bon modèle pour des agents métier',
        content:
          '**Vérifiez la capacité d\'appel d\'outils et la licence avant le benchmark.** PromptQuorum a lu la page de bibliothèque Ollama et la fiche modèle Hugging Face de chaque modèle le 22 décembre 2026. PromptQuorum n\'a pas mesuré ces modèles pour cette page ; pour des résultats comparatifs, voir la comparaison d\'appel d\'outils liée ci-dessous.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** Ollama indique 19-20 Go, une fenêtre de contexte de 256K et la capacité tools. La fiche Hugging Face de google/gemma-4-31B-it indique la licence Apache-2.0.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** Ollama indique 19 Go en q4_K_M, une fenêtre de contexte de 198K et les capacités tools et thinking. La fiche Hugging Face de zai-org/GLM-4.7-Flash indique la licence MIT.',
          '**Qwen3 32B (`qwen3:32b`).** Ollama indique 20 Go. La fiche Hugging Face de Qwen/Qwen3-32B indique la licence Apache-2.0.',
          '**Llama 3.3 70B (`llama3.3:70b`).** Ollama indique 43 Go. Le modèle est publié sous la licence communautaire Llama 3.3 (balise de licence Hugging Face llama3.3) ; lisez les conditions avant un usage commercial.',
          '**Llama 3.2 3B (`llama3.2:3b`).** Ollama indique 2,0 Go. Il est publié sous la licence communautaire Llama 3.2 (balise llama3.2). Les petits modèles coûtent moins cher à exécuter ; savoir si 3B suffit pour le tri de votre boîte demande un jeu de test propre.',
          '**Mistral Large 3.** La fiche Hugging Face de mistralai/Mistral-Large-3-675B-Instruct-2512 indique la licence Apache-2.0 ; avec 675 milliards de paramètres au total, ce n\'est pas un modèle pour un poste de travail unique. Si vous appelez plutôt l\'API hébergée de Mistral, l\'architecture n\'est plus locale : le centre d\'aide de Mistral indique un hébergement par défaut dans l\'Union européenne, un point d\'accès américain facultatif et, selon la fonctionnalité, un transfert temporaire hors de l\'UE vers des lieux listés dans l\'onglet « Subprocessors » de son Trust Center. Un contrat de sous-traitance au titre de l\'article 28 et une analyse de transfert s\'appliquent alors.',
          '**Évitez les choix non validés.** Testez tout modèle sur un échantillon de vos propres documents pour détecter les appels d\'outils mal formés et les mauvais arguments avant la production, et retestez après chaque changement de modèle ou de quantification.',
          'Pour des données comparatives, voir [Meilleurs modèles locaux pour l\'appel d\'outils en 2026](/fr/power-local-llm/best-local-models-tool-calling-2026) ; pour le dimensionnement, voir le [guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Les pages de bibliothèque d\'Ollama montrent tailles et capacités mais, pour les pages Gemma 4 et GLM-4.7 Flash lues par PromptQuorum, pas de licence ; les licences ci-dessus viennent des fiches modèles Hugging Face.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparaison de stacks d\'agents pour usage métier',
        content:
          '**Quatre environnements d\'agents sont décrits ici.** Ils diffèrent par le fonctionnement des points de validation et par la part de journalisation d\'audit que vous construisez vous-même. Versions, licences et dernière activité amont ont été lues sur les pages GitHub des projets le 22 décembre 2026.',
        columns: [
          'Runtime',
          'Mise en place',
          'Portes de validation',
          'Traçabilité d\'audit',
          'Adapté à',
        ],
        rows: [
          {
            Runtime: 'Cline (VS Code)',
            'Mise en place': 'Extension VS Code',
            'Portes de validation': 'Par appel d\'outil ; bascules par catégorie',
            'Traçabilité d\'audit': 'Historique de l\'extension ; export à faire',
            'Adapté à': 'Workflows proches du développement, dans l\'IDE',
          },
          {
            Runtime: 'Goose + MCP',
            'Mise en place': 'Homebrew ou script ; config.yaml',
            'Portes de validation': 'Manual Approval (défaut : Autonomous)',
            'Traçabilité d\'audit': 'À construire ou ajouter',
            'Adapté à': 'Workflows CLI et sans interface',
          },
          {
            Runtime: 'n8n auto-hébergé + Ollama',
            'Mise en place': 'Docker + nœuds LLM n8n',
            'Portes de validation': 'Human-in-the-loop pour appels d\'outils',
            'Traçabilité d\'audit': 'Journal d\'exécution n8n',
            'Adapté à': 'Workflows de forme fixe avec étapes modèle',
          },
          {
            Runtime: 'LangGraph + Ollama',
            'Mise en place': 'Projet Python',
            'Portes de validation': 'interrupt() avec checkpointer',
            'Traçabilité d\'audit': 'À construire',
            'Adapté à': 'Workflows de production sur mesure',
          },
        ],
        items: [
          '**Cline.** Apache-2.0 ; dernière version v4.1.30 du 16 décembre 2026 (GitHub). Sa documentation indique que la validation automatique est évaluée par appel d\'outil et propose des bascules par catégorie ainsi qu\'un mode YOLO qui valide tout ; elle précise que Cline n\'utilise pas de liste d\'autorisation fixe. Laissez les bascules désactivées pour les actions d\'envoi et d\'écriture.',
          '**Goose.** Apache-2.0 ; dépôt déplacé vers aaif-goose/goose ; dernière version v1.64.0 du 17 décembre 2026. Sa documentation liste les modes d\'autorisation Autonomous, Manual Approval, Smart Approval et Chat Only et désigne comme défaut Autonomous, qui s\'exécute sans demande de validation ; choisissez Manual Approval pour des workflows métier. Les extensions se configurent sous la clé `extensions` de `~/.config/goose/config.yaml`.',
          '**n8n.** Code source disponible sous la Sustainable Use License, qui n\'est pas une licence open source ; les fichiers dont le nom contient `.ee.` exigent une licence Enterprise (LICENSE.md du dépôt n8n). Dernière version n8n@3.7.4 du 18 décembre 2026. La documentation n8n décrit une validation humaine avant qu\'un AI Agent exécute un outil choisi, avec des canaux dont Slack, Teams et Gmail ; vérifiez que le canal de validation retenu garde les données dans votre périmètre.',
          '**LangGraph.** MIT ; dernière version 1.3.6 du 22 décembre 2026. `interrupt()` de la documentation met un appel d\'outil en pause pour validation, un checkpointer conservant l\'état.',
          '**Couche de service.** Ollama (MIT, v0.40.25 du 19 décembre 2026) et vLLM (Apache-2.0, v0.35.0 du 8 décembre 2026).',
          'Pour savoir ce qui fonctionne de façon fiable, voir [Agents IA locaux en 2026 : ce qui fonctionne vraiment (et ce qui échoue encore)](/fr/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Quel que soit l\'environnement retenu, testez le point de validation lui-même : vérifiez qu\'une action d\'envoi ou d\'écriture ne peut pas s\'exécuter avant validation et que le journal indique qui a validé.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title:
          'Erreurs fréquentes lors du déploiement d\'agents locaux dans les workflows métier UE',
        items: [
          '**Erreur 1 : pas de pré-analyse AIPD.** L\'article 35, paragraphe 1 du RGPD place l\'analyse avant le traitement. Une courte note de pré-analyse consigne pourquoi une AIPD est requise ou non.',
          '**Erreur 2 : une dépendance cloud dans la pile « locale ».** OCR, embeddings, télémétrie, canaux de mise à jour, accès de support ou modèle hébergé de secours peuvent envoyer des données personnelles à l\'extérieur. Cartographiez chaque flux de données et testez la sortie réseau, y compris le comportement de l\'agent lorsque le modèle local tombe.',
          '**Erreur 3 : pas de validation sur les écritures et envois.** Le mode par défaut de certains environnements est d\'agir sans demander (par exemple le mode Autonomous de Goose). Réglez le mode de façon délibérée.',
          '**Erreur 4 : mélanger données personnelles et données métier dans un même espace.** Délimitez le répertoire de travail, le magasin de vecteurs et les identifiants par workflow afin de pouvoir démontrer la limitation des finalités.',
          '**Erreur 5 : croire que local veut dire sûr.** L\'exploitant gère désormais les correctifs, le contrôle d\'accès et l\'isolation réseau, et des agents qui lisent un contenu non fiable peuvent être orientés par lui.',
          '**Erreur 6 : réutiliser un journal pour un nouvel usage.** Utiliser les journaux d\'agents pour évaluer des salariés est une nouvelle finalité au titre du RGPD, peut constituer un nouvel usage de l\'annexe III (point 4, b) et relever du comité d\'entreprise.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Règlement (UE) 2024/1689 (AI Act), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra) — lu le 22 décembre 2026 : articles 2, 3, 4, 5, 6, 25, 26, 50, 113 et annexe III.',
          '[Règlement (UE) 2026/1744 (Digital Omnibus sur l\'IA), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra) — lu le 22 décembre 2026 : articles 4 et 113 modifiés et transition de l\'article 50, paragraphe 2.',
          '[Règlement (UE) 2016/679 (RGPD), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra) — lu le 22 décembre 2026 : articles 5, 6, 22, 30, 32 et 35.',
          '[Cour de justice, C-634/21 (SCHUFA Holding), 7 décembre 2023](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:62021CJ0634) — dispositif sur l\'article 22, paragraphe 1 du RGPD.',
          '[Page de procédure COM(2025) 837, EUR-Lex](https://eur-lex.europa.eu/legal-content/FR/HIS/?uri=CELEX:52025PC0837) — lue le 22 décembre 2026 : proposition listée, aucun acte adopté.',
          '[Avis 28/2024 du CEPD sur les modèles d\'IA](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — seuls le titre et la date d\'adoption (18 décembre 2024) ont été lus.',
          '[§ 87 BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html), [§ 90 BetrVG](https://www.gesetze-im-internet.de/betrvg/__90.html), [§ 80 BetrVG](https://www.gesetze-im-internet.de/betrvg/__80.html), [§ 95 BetrVG](https://www.gesetze-im-internet.de/betrvg/__95.html) et [§ 203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — lus le 22 décembre 2026.',
          '[Tribunal fédéral du travail, 1 ABR 16/23, 16 juillet 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — critère d\'aptitude objective au titre du § 87, alinéa 1, point 6 BetrVG.',
          '[§ 121 StGB (Autriche), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — lu le 22 décembre 2026.',
          '[Conférence allemande des autorités de protection des données (DSK) : orientations sur l\'IA et la protection des données](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — liste lue le 22 décembre 2026 : orientation de mai 2024, mesures techniques et organisationnelles de juin 2025, RAG d\'octobre 2025.',
          '[Centre d\'aide Mistral : où sont stockées les données](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — lu le 22 décembre 2026.',
          '[BayLDA, KI und Datenschutz (section sur les agents d\'IA)](https://www.lda.bayern.de/de/ki.html) — lu le 22 décembre 2026 ; la page est en allemand et le résumé ci-dessus est la lecture de PromptQuorum.',
          'Article 27 du règlement (UE) 2024/1689, remplacement de son paragraphe 4 par le règlement (UE) 2026/1744 et article 36 du règlement (UE) 2016/679 — lus le 22 décembre 2026 sur EUR-Lex via les trois liens ci-dessus.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama) et [vLLM](https://github.com/vllm-project/vllm) — versions et licences lues le 22 décembre 2026 ; documentation sur docs.cline.bot, goose-docs.ai et docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — hors droit de l\'UE et non contraignant ; sa structure Govern, Map, Measure, Manage peut servir de liste de contrôle.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Les agents IA locaux sont-ils conformes au RGPD par défaut ?',
            a:
              'Non. Lorsque le modèle, les serveurs d\'outils et les données restent dans l\'infrastructure propre du responsable de traitement, il n\'y a, pour l\'étape d\'inférence, ni fournisseur d\'IA sous-traitant ni transfert vers un pays tiers. Les obligations du responsable au titre du règlement (UE) 2016/679 subsistent : base légale (article 6), principes (article 5), registre (article 30), sécurité (article 32) et AIPD lorsque l\'article 35 s\'applique. Il s\'agit d\'une information, pas d\'un conseil juridique.',
          },
          {
            q:
              'Quand les règles à haut risque de l\'AI Act s\'appliquent-elles après le Digital Omnibus de 2026 ?',
            a:
              'Le règlement (UE) 2026/1744, publié au Journal officiel le 24 juillet 2026, a modifié l\'article 113 du règlement (UE) 2024/1689 : le chapitre III, sections 1 à 3, s\'applique dès le 2 décembre 2027 pour les systèmes à haut risque selon l\'article 6, paragraphe 2 et l\'annexe III, et dès le 2 août 2028 pour l\'article 6, paragraphe 1 et l\'annexe I. Les interdictions de l\'article 5 et l\'article 50 ne font pas partie de ce report.',
          },
          {
            q: 'Quels workflows peuvent être à haut risque au titre de l\'AI Act ?',
            a:
              'L\'annexe III liste les usages. Ceux qui concernent le plus probablement les équipes métier relèvent de l\'emploi (recrutement ou sélection, décisions sur les conditions de travail, répartition des tâches selon le comportement ou des traits, suivi et évaluation des performances) et de l\'évaluation de solvabilité de personnes physiques. L\'article 6, paragraphe 3 prévoit une dérogation pour certaines tâches étroites ou préparatoires, mais pas lorsque le système réalise du profilage de personnes physiques. Lecture de PromptQuorum : les 5 modèles ici ne sont pas, en eux-mêmes, des usages de l\'annexe III.',
          },
          {
            q:
              'Mon entreprise est-elle fournisseur ou déployeur si elle construit son agent à partir de composants ouverts ?',
            a:
              'Cela demande une évaluation. L\'article 3, point 3 définit le fournisseur comme celui qui développe un système d\'IA, ou le fait développer, et le met sur le marché ou le met en service sous son propre nom ou sa propre marque, et l\'article 3, point 11 inclut dans la mise en service la fourniture pour usage propre dans l\'Union. L\'article 25, paragraphe 1, point c fait d\'un déployeur le fournisseur d\'un système à haut risque s\'il change la destination d\'un système non à haut risque de sorte qu\'il le devienne. Demandez conseil à un juriste avant de vous appuyer sur l\'hypothèse « simple déployeur ».',
          },
          {
            q: 'Ai-je besoin d\'une AIPD pour un agent de tri d\'e-mails ?',
            a:
              'Cela dépend. L\'article 35, paragraphe 1 du RGPD l\'exige lorsque le traitement est susceptible d\'engendrer un risque élevé, et les autorités de contrôle publient des listes au titre de l\'article 35, paragraphe 4. Une boîte contenant des données de salariés, de candidats ou de catégories particulières atteint plus probablement ce seuil qu\'une boîte générique info@. Une note de pré-analyse écrite montre comment la décision a été prise.',
          },
          {
            q:
              'Le comité d\'entreprise doit-il être impliqué lorsqu\'un agent traite des données de salariés ?',
            a:
              'En Allemagne, cela peut être le cas. Le § 87, alinéa 1, point 6 BetrVG donne au comité d\'entreprise un droit de codétermination sur les dispositifs techniques destinés à surveiller le comportement ou les performances des salariés, et dans la décision 1 ABR 16/23 (16 juillet 2024), le Tribunal fédéral du travail a retenu l\'aptitude objective à la surveillance comme critère. Le § 90, alinéa 1, point 3 BetrVG exige en outre une information sur l\'usage prévu de l\'IA. Demandez conseil à un avocat en droit du travail pour votre système.',
          },
          {
            q: 'Un modèle cloud peut-il faire partie d\'un workflow d\'agent local ?',
            a:
              'Techniquement oui, mais le traitement n\'est alors plus local. Un fournisseur de modèle hébergé agirait en principe comme sous-traitant (article 28 du RGPD), et tout transfert hors de l\'UE exige un fondement au titre du chapitre V. Le centre d\'aide de Mistral indique par exemple un hébergement dans l\'UE par défaut, un point d\'accès américain facultatif et, selon la fonctionnalité, un transfert temporaire hors de l\'UE.',
          },
          {
            q: 'Combien de temps conserver les journaux d\'agents ?',
            a:
              'Il n\'existe pas de durée unique dans le RGPD. L\'article 26, paragraphe 6 de l\'AI Act prévoit au moins six mois pour les journaux des systèmes à haut risque sous le contrôle du déployeur, sauf disposition contraire. Les journaux contenant des données personnelles doivent aussi respecter la limitation de la conservation (article 5, paragraphe 1, point e du RGPD). Des règles sectorielles ou fiscales peuvent exiger une conservation plus longue des pièces commerciales sous-jacentes ; vérifiez-les séparément.',
          },
          {
            q: 'Que dois-je faire pour la maîtrise de l\'IA ?',
            a:
              'L\'article 4 du règlement (UE) 2024/1689, tel que remplacé par le règlement (UE) 2026/1744, prévoit que les fournisseurs et déployeurs prennent des mesures pour favoriser la maîtrise de l\'IA. Conservez une trace des mesures prises, par exemple une formation à l\'injection de prompt et à ce que l\'agent peut et ne peut pas faire.',
          },
          {
            q:
              'Un contrat de sous-traitance selon l\'article 28 du RGPD est-il nécessaire pour des agents IA locaux ?',
            a:
              'Lecture de PromptQuorum : pour l\'étape d\'inférence, aucun contrat avec un fournisseur d\'IA n\'existe lorsque le modèle, les serveurs d\'outils et les données fonctionnent uniquement dans l\'infrastructure propre du responsable de traitement et qu\'aucun prestataire externe ne traite de données personnelles. La nécessité d\'un contrat au titre de l\'article 28, paragraphe 3 du RGPD pour l\'hébergement, la sauvegarde ou l\'assistance avec accès aux données doit être appréciée au cas par cas. Recensez ces prestataires avant de qualifier l\'agent de « local ». Ceci n\'est pas un conseil juridique.',
          },
          {
            q:
              'L\'obligation de maîtrise de l\'IA s\'applique-t-elle aussi aux petites et moyennes entreprises sans service de protection des données ?',
            a:
              'Dans le texte de l\'article 4 du règlement (UE) 2024/1689 (lu le 22 décembre 2026), PromptQuorum n\'a trouvé aucun seuil de taille ; PromptQuorum n\'a pas examiné, pour cette page, si des allègements pour les petites et moyennes entreprises existent ailleurs. La nécessité d\'une AIPD relève de l\'article 35 du RGPD et non de la taille de l\'entreprise. Un conseil externe en protection des données peut documenter l\'analyse préalable.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[RAG local pour données d\'entreprise privées](/fr/power-local-llm/local-rag-for-private-business-data) — l\'architecture côté données et les contrôles d\'accès dont dépendent ces agents.',
          '[Connecter Ollama aux bases de données et aux API avec MCP : configuration d\'un agent local 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — la couche de protocole pour les outils système de fichiers, base de données, navigateur et GitHub.',
          '[Agents IA locaux en 2026 : ce qui fonctionne vraiment (et ce qui échoue encore)](/fr/power-local-llm/autonomous-local-agents-actually-work) — notes de fiabilité sur les environnements d\'agents.',
          '[Remplacer Zapier par des agents IA locaux](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — modèles n8n et Ollama pour les workflows de forme fixe.',
          '[Meilleurs modèles locaux pour l\'appel d\'outils en 2026](/fr/power-local-llm/best-local-models-tool-calling-2026) — comparaison d\'appel d\'outils pour les modèles évoqués ici.',
          '[Liste de contrôle sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist) — contrôles de sécurité pour le matériel qui exécute ces workflows.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-ja.webp',
    title: 'ローカルAIエージェントの業務ワークフロー：GDPRとEU AI Act解説 2026',
    seoTitle: 'ローカルAI業務利用：GDPR・EU AI Act 2026',
    intro:
      'モデル、ツールサーバー、データを自社のインフラ内に置くと、推論の段階では、AIベンダーとの処理委託契約と第三国への移転という2つのGDPR上の問題がなくなる場合があります。GDPRそのもの、EUのAI規則、ドイツでは共同決定や職業上の守秘義務はなくなりません。本ガイドは、5つの業務ワークフローテンプレート、規則（EU）2016/679と規則（EU）2024/1689（規則（EU）2026/1744による改正後）の義務が及び得る場面、PromptQuorumが2026年12月22日に読み取った各ツールとモデルのライセンスとバージョンを説明します。情報提供であり、法的助言ではありません。',
    metaDescription:
      '文書処理、メール、報告書向けのローカルAIエージェントをEU法の観点で解説。GDPR上の義務、規則（EU）2026/1744後のAI規則の適用日、ドイツの共同決定を整理します。法的助言ではありません。',
    twitterDescription:
      'EUの業務ワークフローにおけるローカルAIエージェント：5つのテンプレート、GDPRの義務、規則（EU）2026/1744後のAI規則の適用日、ドイツの共同決定。法的助言ではありません。',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'GDPR、EUのAI規則、ドイツの労働法・職業法のもとでローカルAIエージェントを導入する企業チーム、データ保護責任者、コンプライアンス担当者、IT責任者。日本の事業者向けの参照先も記載します。',
    readTime: '15分で読める',
    educationalLevel: 'Advanced',
    primaryTerm: 'ローカルAIエージェント',
    targetKeywords: [
      'ローカルAIエージェント GDPR',
      'EU AI Act 業務エージェント',
      'ローカルLLM 業務ワークフロー',
      'オンプレ AIエージェント',
      'GDPR AIエージェント DPIA',
      '経済産業省 AI事業者ガイドライン',
    ],
    leadAnswerBlock:
      '**ローカルで動かすAIエージェントは、推論の段階でAIベンダーを処理者とする関係と第三国移転をなくせる場合がありますが、GDPR、EUのAI規則、ドイツの共同決定の義務は残り得ます。附属書IIIの高リスク規定は2027年12月2日から適用されます（規則（EU）2026/1744）。情報提供であり、法的助言ではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルAIエージェントは業務ワークフローでGDPRに適合しますか？',
        answer:
          '自動的には適合しません。モデル、ツールサーバー、データが管理者自身のインフラ内で動く場合、推論の段階では、処理者として動くAIベンダーも第三国への移転もありません。管理者自身の義務は残ります：適法根拠（第6条）、第5条の原則、取扱いの安全性（第32条）、記録（第30条）、第35条が適用される場合のデータ保護影響評価です。EUのAI規則は、モデルがどこで動くかではなく用途によって決まる第2の層を加えます。規則（EU）2026/1744は附属書IIIの高リスク規定を2027年12月2日に延期しましたが、第5条の禁止規定と第50条の透明性規定は延期の対象ではありません。本ガイドは情報提供であり、法的助言ではありません。',
        bullets: [
          'ローカル運用が変えるのは、誰が処理者か、データがどこへ流れるかです。管理者のGDPR上の義務（第5条、第6条、第30条、第32条、第35条）は変わりません。',
          'AI規則の義務は用途に付随します。採用や業績監視のような附属書IIIの用途は高リスクで、その規定は2027年12月2日から適用されます（規則（EU）2026/1744）。',
          '第4条（AIリテラシー）、第5条（禁止される慣行）、第50条（透明性）は延期されていません。第4条は現在、AIリテラシーの向上を支援する措置を求めています。',
          'ドイツでは、従業員の行動や業績を監視し得るシステムについて、BetrVG第87条第1項第6号が事業所委員会に共同決定権を与え得ます。§203 StGBは、一部の職業が顧客の秘密を漏らした場合の刑事責任を定めています。',
          'PromptQuorumは2026年12月22日に一次文書を読み取りました。読み取れなかった情報源は本文に明記します。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'クイックファクト',
        anchor: '#quick-facts',
      },
      {
        label: 'ローカルAIエージェントが業務チームにもたらすもの',
        anchor: '#what-agents-do',
      },
      {
        label: '5つの業務ワークフローテンプレート',
        anchor: '#workflow-templates',
      },
      {
        label: 'EU AI Act：適用日、役割、リスク区分',
        anchor: '#ai-act',
      },
      {
        label: 'エージェントワークフロー向けGDPR管理',
        anchor: '#gdpr-controls',
      },
      {
        label: 'ドイツ：Betriebsratと§203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: '適切なモデル選択',
        anchor: '#model-pick',
      },
      {
        label: 'エージェントスタック比較',
        anchor: '#stack-comparison',
      },
      {
        label: 'よくある失敗',
        anchor: '#common-mistakes',
      },
      {
        label: '出典',
        anchor: '#sources',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**ローカル運用が変えるのはデータの流れであり、管理者の義務ではありません。** モデル、ツールサーバー、データが管理者のインフラ内にとどまれば、推論の段階ではAIベンダーを処理者とする関係も第三国移転もありません。適法根拠、データ最小化、安全性、記録、そして第35条が適用される場合のDPIAは残ります。',
          '**5つのワークフローテンプレートが一般的な業務用途をカバーします：** 文書の取り込みと分類、返信ドラフト付きメールトリアージ、会議要約とアクション抽出、コンプライアンスレポート生成、発注書照合付き請求書処理。',
          '**AI規則の適用日は2026年に変わりました。** 規則（EU）2026/1744（2026年7月24日公表）は、附属書IIIの高リスク規定を2027年12月2日に、附属書Iの規定を2028年8月2日に延期しました。第5条の禁止規定、第50条の透明性、第4条のAIリテラシーは延期されていません。',
          '**リスク区分は用途に従います。** 同じエージェントスタックでも、一般的な業務ツールにも、自然人の採用、業績監視、与信評価に向ければ附属書IIIの用途にもなり得ます。用途を変更すると、運用者が提供者になる場合があります（第25条第1項c号）。',
          '**ドイツでは2つの層が加わります：** 事業所委員会の共同決定（BetrVG第87条第1項第6号、AI計画の情報提供に関する第90条）と、職業上の守秘義務（§203 StGB）、いわゆる「その他の協力者」の規定を含みます。',
          '**参照スタック：** ツール呼び出し対応モデルを動かすOllamaまたはvLLM、書き込みと送信に人の承認を置くエージェント実行環境（ClineまたはManual Approvalモードのgoose、n8nのhuman-in-the-loop、LangGraphのinterrupt）、追記専用の監査ログ。',
          '**よくある3つの失敗：** DPIAのスクリーニングがない、個人データと業務データが同じエージェント作業領域にある、外部への操作に承認ゲートがない。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**構成：** OllamaまたはvLLM、ツール呼び出し対応モデル、エージェント実行環境、監査ログ、RAGストア。すべて管理者のインフラ内。',
          '**対象ワークフロー：** 文書取り込み、メールトリアージ、会議要約、コンプライアンスレポート、請求書処理。',
          '**EUR-Lexで読み取ったAI規則の適用日：** 第5条と第I章・第II章は2025年2月2日から（新しい号は2026年12月2日から）、附属書IIIの高リスク規定は2027年12月2日から、附属書Iは2028年8月2日から（規則（EU）2026/1744による改正後の第113条）。',
          '**PromptQuorumによる5テンプレートの読み方：** いずれも単独では附属書IIIに掲げられていません。自然人の採用、業績監視、与信評価に向ければ、各テンプレートは附属書IIIの用途になります。',
          '**DPIA：** GDPR第35条第1項は、高いリスクをもたらす可能性が高い場合に求めます。第35条第4項は監督機関によるリスト公表を認めます。AI規則第26条第9項は、高リスクシステムについて両者を結び付けます。',
          '**ログの保存：** AI規則第26条第6項は、導入者の管理下にある高リスクシステムのログについて、別段の定めがない限り少なくとも6か月を定めます。個人データを含むログには、GDPRの保存期間の制限（第5条第1項e号）が適用されます。',
          '**Ollamaが示すサイズ：** gemma4:31bは19〜20GB、glm-4.7-flashはq4_K_Mで19GB、qwen3:32bは20GB、llama3.3:70bは43GB、llama3.2:3bは2.0GB（ライブラリページを2026年12月22日に読み取った）。',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'ローカルAIエージェントが業務チームにもたらすもの',
        content:
          '**ローカルAIエージェントは、運用者自身のインフラ内で動くツール呼び出し対応モデルで、読み取りと書き込みの間に明示的な承認ゲートを持ちます。** チャットアシスタントでも、決定論的なワークフロー自動化でもありません。どのツールをどの引数で呼ぶかはモデルが決めます。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ローカルAIエージェントとは、ツール呼び出し対応モデル、ツール群、承認ゲートを、運用者自身のインフラ内で動かすものです。',
          },
          {
            type: 'plain-terms',
            text:
              'エージェントは、ファイルの読み取り、データベースの照会、メールの下書きや送信、社内APIの呼び出しができるモデルで、書き込みや送信を伴う操作は人が承認します。モデル、ツール、ログを自分で運用すれば、推論の段階ではAIベンダーを連鎖から外せる場合があります。データに対するGDPR上の義務と、用途に付随するAI規則上の義務は、運用者に残ります。',
          },
        ],
        items: [
          '**定義：** モデル、ツール群（ファイルシステム、データベース、メール、カレンダー、社内API）、書き込みごとの承認ゲートの組み合わせがエージェントです。モデルが提案し、実行環境が実行し、状態を変える操作やネットワーク外へ出る操作は人が承認します。',
          '**自動化ツールとの違い。** n8n、Zapier、Makeは、明示的なトリガーと分岐を持つワークフロー自動化です。エージェントは次のツールを実行時に選びます。経路が固定ならば自動化、入力ごとに変わるならばエージェントが向きます。',
          '**チャットアシスタントとの違い。** チャットアシスタントはテキストを返します。エージェントは受信箱を読み、メッセージを分類し、下書きをキューに入れられるため、意図しない操作、広すぎるデータアクセス、読み込んだ内容を介したプロンプトインジェクションという別のリスクが生じます。',
          '**「ローカル」が変えられるものと変えられないもの。** PromptQuorumによる第V章とGDPR第28条の読み方では、管理者自身のシステム内にとどまる処理は、その段階では第三国の受領者もAI処理者も伴いません。ホスティング事業者、バックアップ、サポートのアクセス、更新チャネル、クラウド接続コンポーネントは、別途洗い出すべき問題です。',
          '**ローカルエージェントが合う場面：** 個人データ（GDPR）、従業員データ（ドイツでは事業所委員会の権利）、§203 StGBの対象職業の顧客秘密、機密の業務データを扱うワークフロー。公開データのみなら、ホスト型サービスのほうが簡単な場合があります。安くなるかどうかは量によるため、ここでは評価しません。',
          'プロトコル層については、[MCPでOllamaをデータベース・APIに接続：ローカルエージェントセットアップ2026](/ja/power-local-llm/local-ai-agents-with-mcp)を参照してください。',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5つの業務ワークフローテンプレート',
        content:
          '**この5つのテンプレートは、一般的な業務用途を説明します。** それぞれ、トリガー、ツール、承認パターン、稼働前に整理すべきAI規則とGDPRの論点の順に示します。AI規則に関する注記は、規則（EU）2024/1689についてのPromptQuorumの読み方であり、法的な分類ではありません。',
        items: [
          '**1. 文書の取り込みと分類。** トリガー：監視フォルダ内のPDFやスキャン。ツール：ファイルシステム（読み取り）、必要に応じてOCR、分類器、データベース（書き込み）。承認：読み取りと分類は自動、文書に個人名がある場合の振り分けは手動。AI規則：前文第53項は、受信文書をカテゴリに分類することを、第6条第3項の狭い手続的作業の例として挙げていますが、この例外は附属書IIIのシステムにのみ適用され、自然人のプロファイリングを行う場合には適用されません。GDPR：DPIAのスクリーニング。',
          '**2. 返信ドラフト付きメールトリアージ。** トリガー：監視対象の受信箱への新着メッセージ。ツール：IMAPまたはGraph API（読み取り専用）、分類器、ドラフト保存先（書き込み）。承認：分類とドラフト作成は自動、送信は人が行う。AI規則：第50条第1項は自然人と直接やり取りするよう意図されたシステムに関するもので、人が確認して送るドラフトは明らかには該当しません。採用した解釈を文書化してください。GDPR：従業員や応募者のデータを含む受信箱にはDPIAのスクリーニングが必要で、ドイツでは事業所委員会の関与も要ります。',
          '**3. 会議要約とアクション抽出。** トリガー：保存先の文字起こし。ツール：ファイルシステム（読み取り）、要約器、抽出器、出力先（WikiまたはトラッカーAPI）。承認：要約は自動、外部システムへの登録は手動。AI規則：参加者の感情やセンチメントのスコアリングは加えないでください。第5条第1項f号は、医療または安全上の理由を除き、職場で自然人の感情を推論するAIシステムを禁じています。GDPR：録音と文字起こしの適法根拠を処理の前に整理します。',
          '**4. コンプライアンスレポート生成。** トリガー：スケジュール。ツール：データベース（読み取り）、レポートテンプレート、レンダラー、レビュー担当者への通知。承認：抽出は自動、公開レポートは手動。AI規則：レポートが個人を評価しない限り、附属書IIIの用途ではありません。GDPR：元データに文書化された適法根拠と目的があるかを確認します。[構造化出力とJSONモード](/ja/prompt-engineering/structured-output-and-json-mode)と組み合わせられます。',
          '**5. 請求書の処理と検証。** トリガー：経理の受信箱に届いた請求書。ツール：ファイルシステム（読み取り）、OCR、ERP（発注書と取引先の読み取り）、例外キュー（書き込み）。承認：抽出と発注書照合は自動、不一致、新規取引先、高額は手動。AI規則：単独では附属書IIIの用途ではありません。GDPR：請求書には自然人の氏名や銀行口座が含まれ得るため、他の個人データと同じ最小化と保存の規則を適用します。日本の例（地域固有の例であり、EU法ではありません）：国税庁は、適格請求書の記載事項に、売手の氏名または名称と、登録後に税務署から通知される登録番号を挙げています（[国税庁のインボイス制度の概要](https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/invoice_about.htm)、PromptQuorumが2026年12月22日に読み取った）。抽出項目に登録番号を含めると、突合しやすくなります。',
          '**共通パターン：** 読み取りは自動承認でき、外部システムを変更する手順や人の権利に関わる手順には人が必要です。監査ログがすべての判断を記録します。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              '5つのテンプレートはトリガーと出力が異なりますが、読み取りは自動承認、書き込みと送信は人の承認、すべての操作は追記専用ログへという1つの規則を共有します。',
          },
          {
            type: 'plain-terms',
            text:
              'すでに手作業でこなしているワークフローに合うテンプレートを選びます。エージェントに読み取りと分類、または下書きを任せ、送信や書き込みの前に結果を人のキューに入れます。稼働前に、そのテンプレートがAI規則上どの用途にあたるか、DPIAのスクリーニングを誰が担うかを書き留めてください。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'まず1つのテンプレートから始めます。文書の取り込みと請求書処理は承認の境界（振り分ける、支払う）が最も明確で、残り3つが再利用する監査ログとアクセス制御を整えられます。',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'EU AI Act：適用日、役割、リスク区分',
        content:
          '**EUのAI規則（規則（EU）2024/1689）は、モデルがどこで動くかではなく用途によって規律します。** PromptQuorumは2026年12月22日にEUR-Lexで、同規則と規則（EU）2026/1744の官報テキストを読み取りました。情報提供であり、法的助言ではありません。',
        items: [
          '**規則（EU）2026/1744後の適用日。** 2026年7月8日署名、2026年7月24日公表、公表後3日目に発効。改正後の第113条：第I章と第II章は2025年2月2日から適用（第5条の新しいba号、bb号および第1a項、第1b項は2026年12月2日から）。第III章第1節から第3節は、第6条第2項と附属書IIIにより高リスクとされるシステムについて2027年12月2日から、第6条第1項と附属書Iについて2028年8月2日から適用されます。2026年8月2日より前に市場に投入された生成系システムの提供者は、2026年12月2日までに第50条第2項を満たす必要がありました。この経過期間は終了しています。',
          '**第4条、AIリテラシー（改正後）。** 改正後の第4条第1項は、おおむね、AIシステムの提供者と導入者は、AIリテラシーの向上を支援する措置を講じるとしています。元の条文は、職員に十分なレベルのAIリテラシーを「最善の範囲で確保する」措置を求めていました。',
          '**禁止される慣行（第5条）。** 医療または安全上の理由を除き、職場や教育機関で自然人の感情を推論するAIシステム（第5条第1項f号）や、ソーシャルスコアリング（c号）を含みます。用途を評価する際は、第5条そのものを読んでください。',
          '**業務チームに関係し得る附属書IIIの用途。** 雇用：採用や選考、労働条件に影響する決定、行動や個人的特性に基づくタスク割り当て、当該関係における人の業績や行動の監視と評価を目的とするAIシステム（第4項）。必須サービス：自然人の信用力の評価や信用スコアの設定。不正検知を除きます（第5項b号）。',
          '**第6条第3項の例外。** 附属書IIIのシステムでも、意思決定の結果に実質的な影響を与えないことなどにより、重大な危害のリスクをもたらさない場合は、高リスクではありません。たとえば狭い手続的作業や準備的作業です。自然人のプロファイリングを行う場合は常に高リスクです。例外に依拠する提供者は、その評価を文書化しなければなりません（第6条第4項）。',
          '**透明性（第50条）。** 提供者は、自然人と直接やり取りするシステムを、明らかな場合を除き、相手が通知を受けるよう設計しなければなりません（第1項）。公共の利益に関する事項について公衆に知らせる目的で公表されるテキストの導入者は、人による審査または編集管理を経て、自然人または法人が編集責任を負う場合を除き、人工的に生成されたことを開示しなければなりません（第4項）。従業員が確認する社内ドラフトは別の状況です。PromptQuorumは第50条にこれを扱う文を見つけておらず、採用した解釈の文書化を勧めます。',
          '**提供者か導入者か。** 第3条第3号は、AIシステムを開発する、または開発させ、自己の名称または商標で市場に出すか供用する者を提供者と定め、第3条第11号は「供用」に「連合内での自己使用」のための提供を含めています。オープンな部品から自社のエージェントを組み立てて社内で使う組織は、導入者のみと決めつけず、自社の役割の評価を受けるべきです。第25条第1項c号により、導入者は、高リスクでないシステムの意図された目的を変更して高リスクにした場合、高リスクシステムの提供者になります。',
          '**高リスクシステムの導入者の義務（第26条、附属書IIIは2027年12月2日から）。** 能力のある人による人間の監督、監視、導入者の管理下にある自動生成ログの少なくとも6か月の保存（第6項）、職場での使用前の労働者代表と影響を受ける労働者への通知（第7項）、該当する場合のDPIAにおける提供者の情報の利用（第9項）を含みます。',
          '**基本的権利への影響評価（第27条）。** 第6条第2項の高リスクシステムを導入する前に、第27条第1項は、公法上の機関または公共サービスを提供する民間主体である導入者と、附属書IIIの第5項b号およびc号のシステム（自然人の信用力と信用スコア、生命保険・健康保険のリスク評価と価格設定）の導入者に、基本的権利への影響の評価を求めています。附属書IIIの第2項のシステムは対象外です。規則（EU）2026/1744で置き換えられた第27条第4項は、GDPR第35条のDPIAを参照するか、その関連部分を含めることを認めています。PromptQuorumは2026年12月22日にEUR-Lexで第27条と置き換えられた項を読み取り、第27条を、附属書IIIのシステムに2027年12月2日から適用される第III章の規定の一部と読んでいます。個別の組織が第27条の対象になるかは法的な問題です。',
          '**オープンソースに関する注記。** 第2条第12項は、自由かつオープンソースのライセンスで公開されたAIシステムには、高リスクシステムとして市場投入または供用される場合や、第5条または第50条の対象となる場合を除き、本規則を適用しないとしています。特定のライセンスがこれに当たるかは、そのライセンスに関する法的な問題です。',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'GDPRに関する別の「デジタルオムニバス」（COM(2025) 837、手続2025/0360/COD）の状況：PromptQuorumが2026年12月22日に読み取ったEUR-Lexの手続ページには、2025年11月19日の欧州委員会提案と諮問機関の意見が載っており、採択された法令はありませんでした。そこで提案された規定は現行法ではありません。理事会のマンデートに関する報道発表ページは読み取れませんでした（HTTP 403）。',
          },
          {
            type: 'note',
            text:
              '2026年7月24日より前に公開された解説は、以前の日付を示している場合があります。本節の日付については、EUR-Lexの規則（EU）2026/1744の官報テキストが基準です。',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'エージェントワークフロー向けGDPR管理',
        content:
          '**ローカル運用は、推論の段階でAIベンダーを処理者とする関係と移転をなくせる場合がありますが、管理者自身のGDPR上の義務は残ります。** 6つの管理策でほとんどのエージェントワークフローをカバーできます。条番号は規則（EU）2016/679を指し、2026年12月22日にEUR-Lexで読み取りました。',
        items: [
          '**1. 適法根拠（第6条）と特別な類型（第9条）。** 展開前にワークフローごとの根拠を文書化します。特別な類型には、第6条の根拠に加えて第9条の要件が必要です。ドイツの従業員データについては、事業所委員会の節を参照してください。',
          '**2. 原則（第5条第1項）。** データ最小化（c）：エージェントには作業に必要な個人データだけを見せるべきで、取得層で絞り込みます。目的の限定（b）：請求書用のワークフローが、いつの間にか人事評価に使われないようにします。保存の制限（e）：個人データを含むプロンプト、出力、ベクトル、ログには保存期間が必要です。',
          '**3. 取扱いの安全性（第32条）。** アクセス制御、暗号化、パッチ適用、ネットワーク分離、インシデント計画。自己ホストのモデルでは、これらの措置は運用者に帰属します。脆弱性管理、アクセス制御、ネットワーク分離、セキュリティ更新です。エージェントが読み込む内容は信頼できない入力として扱ってください。[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security)を参照してください。',
          '**4. 記録と監査ログ。** 第30条は取扱活動の記録を求めます。エージェントのログには、タイムスタンプ、起動したユーザー、承認した人、モデルの識別子とバージョン、引数付きのツール呼び出し、出力の参照を、整合性保護のある追記専用ストレージに記録するのが望ましいです。プロンプト全文を本人の識別情報と併せて保存するかはデータ最小化の判断です。文言を氏名の分かる従業員に結び付けるログは、ドイツでは共同決定権の問題にもなり得ます。',
          '**5. DPIA（第35条）。** 取扱いが高いリスクをもたらす可能性が高い場合、取扱いの前に必要です（第1項）。第3項は、決定の基礎となる自動処理に基づく個人的側面の体系的かつ広範な評価や、特別な類型の大規模な取扱いなどを挙げます。監督機関は第4項によりリストを公表します。メールトリアージや取り込みのエージェントに必要かどうかは、データと決定によります。スクリーニングメモは、どちらの場合も安価な証拠になります。AI規則との関係は第26条第9項を参照してください。',
          '**6. 自動化された決定（第22条）。** データ主体は、法的効果または同様の重大な影響を及ぼす、自動処理のみに基づく決定の対象とされない権利を持ちます。C-634/21（2023年12月7日）で、EU司法裁判所は、信用情報機関による確率値の自動的な算出は、第三者が契約の判断にその値を強く用いる場合、それ自体が「自動化された個人に対する決定」にあたると判断しました。PromptQuorumの読み方：エージェントの出力を単に追認する人の承認ステップは、この判決に照らして検討すべきで、ワークフローを第22条の外に出すと決めつけるべきではありません。',
          '**権限、メモリ、データ主体の権利（BayLDA）。** バイエルン州のデータ保護機関（BayLDA）は、AIのページでAIエージェントに関する見解を公表しており、PromptQuorumは2026年12月22日にこれを読み取りました。PromptQuorumの読み方では、このページは次の点を述べています。エージェントは、タスクに必要なデータストアと機能にのみアクセスすべきで、アクセス範囲は使用前に定め、可能な場合はデータストア、ユーザー、タスク、機能ごとなどに権限を技術的に絞るべきです。永続的なメモリについては目的、期間、再利用を挙げ、エージェントのメモリに情報を保存したからといって、それがモデルの学習に使われるとは限らないとしています。個人データは、保存されたやり取り、エージェントのメモリ、生成された評価、ログにあり得るため、開示、訂正、消去の請求はそれらに及ぶ必要があります。さらに、エージェントを使うこと自体が直ちにDPIAの義務を生じさせるわけではなく、具体的な取扱いによって決まり、結果は記録すべきだとしています。これはドイツの1つの監督機関が公表した見解であり、裁判所の判断ではありません。',
          '**DPIAの後続手続（第36条）。** DPIAが、取扱いが高いリスクをもたらすことを示し、管理者がそれを軽減する措置を講じていない場合、第36条第1項は、取扱いの前に監督機関への事前協議を求めています。第36条第2項により、監督機関は請求の受領から最長8週間以内に書面で助言し、この期間は6週間延長され得ます。スクリーニングがその方向を示す場合は、この待ち時間を稼働前に見込んでください。PromptQuorumは、本ページのどのワークフローがその段階に達するかは評価していません。',
          '**モデルと個人データ。** 欧州データ保護会議は2024年12月18日に、意見28/2024「AIモデルの文脈における個人データの取扱いに関するデータ保護上の一定の側面について」（英語題名：on certain data protection aspects related to the processing of personal data in the context of AI models）を採択しました。PromptQuorumが読み取ったのは題名と日付のみで、結論は読み取っていません。モデルの学習データの出所を評価する際は、ご自身で読んでください。',
          '**業種別の規則。** 金融機関やNIS2対象分野の事業者には、[規則（EU）2022/2554（DORA）](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng)や[指令（EU）2022/2555（NIS2）](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng)などによるICTリスク上の追加義務があり得ます。PromptQuorumは本ページのためにこれらの法令を読み取っていません。',
          '**日本の事業者向け。** 日本の事業者は、経済産業省と総務省が公表するAI事業者ガイドラインも確認対象になる場合があります。PromptQuorumは本ページのためにこれを読み取っていません。',
          'データ側のアーキテクチャについては、[プライベート業務データ向けローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)を参照してください。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'ローカル運用は推論の段階でAIベンダーを処理者とする関係と移転をなくせる場合がありますが、適法根拠、最小化、安全性、記録、必要なDPIAは管理者に残ります。',
          },
          {
            type: 'plain-terms',
            text:
              'ローカルにしてもGDPRが止まるわけではありません。受領者のリストが短くなる場合があるだけです。エージェントがどのデータを、何のために、どれだけの期間、どの証拠とともに扱うかという問いは残り、同じ監査ログがGDPRの記録とAI規則上の文書化の両方を支えられます。',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '第35条第1項は、評価を「取扱いの前に」行うとしています。ワークフローが従業員、応募者、特別な類型のデータに触れる場合は、DPIAのスクリーニングを設計段階で行ってください。',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'ドイツ固有事項：Betriebsrat共同決定と§203 StGB',
        content:
          '**ドイツ法は、GDPRとAI規則に加えて2つの層を設けています。** PromptQuorumは2026年12月22日に、gesetze-im-internet.deの条文と連邦労働裁判所の決定1件を読み取りました。情報提供であり、法的助言ではありません。労働法や刑法の問題は弁護士に相談してください。',
        items: [
          '**共同決定、BetrVG第87条第1項第6号。** 事業所委員会は、「従業員の行動または業績を監視するために定められた技術的装置の導入と使用」について共同決定権を持ちます。連邦労働裁判所は2024年7月16日の決定（1 ABR 16/23）で、従業員の行動や業績に関する情報を収集するのに客観的に適した装置は、監視に「定められた」ものとして扱いました。使用者の意図は決め手ではありません。特定のエージェントが該当するかは、何を記録するか、データがどれだけ個人を特定できるかによります。',
          '**AIに関する情報提供と協議、BetrVG第90条第1項第3号。** 使用者は、作業手順と作業工程の計画について、「人工知能の利用を含め」、事業所委員会に適時に情報を提供しなければなりません。BetrVG第80条第3項により、委員会が人工知能の導入や利用を評価する際には、専門家の関与が必要とみなされます。第95条第2a項は、AIが使われる場合にも選考指針の規則を及ぼします。',
          '**実務上の帰結。** システムを選ぶ前に事業所委員会を関与させ、ログの範囲と保存を事業所協定（Betriebsvereinbarung）で定め、技術文書とともに保管します。プロンプトの文言を氏名の分かる従業員に結び付けるログが、最も引き金になりやすいものです。PromptQuorumは、協定がない場合のAI導入への効果に関する公表済みの決定を見つけておらず、その点については述べません。',
          '**§203 StGB。** 第203条第1項は、医師、弁護士、弁理士、公証人、公認会計士、税理士などが、依頼者や患者の秘密を無断で漏らすことを犯罪としています。第203条第3項は、職業活動に協力するその他の者への開示を、その者の役務を利用するために必要な範囲で認め、第4項は、専門職が、秘密を無断で漏らしたその他の協力者に守秘義務を課すことを怠った場合の責任を定めています。そのため、外部のITやAIの事業者も、適切に義務付けられていれば対象になり得ます。特定のクラウドサービスがこの条件を満たすかは法的な問題です。エージェントを自社のインフラで動かせば、モデルの段階ではこの問題がなくなりますが、守秘義務そのものがなくなるわけではありません。',
          '**オーストリアとスイス。** RISで2026年12月22日に読み取ったオーストリアの§121 StGBは、保健医療職や保健行政が保有する本人の健康状態に関する秘密を扱っており、弁護士や公認会計士は対象ではありません。PromptQuorumはスイスの規定を読み取っておらず、それについては述べません。',
          '**事業所協定に含め得る内容。** システムの目的、記録する項目、保存期間、委員会の評価権、停止の可否、変更時の手続、監督。この一覧はPromptQuorumのチェックリストであり、法律上の要件ではありません。',
          'アクセス制御と監査の共通層については、[プライベート業務データ向けローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)を参照してください。',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '事業所委員会との協議は、開発期間ではなくカレンダー上の時間として見込んでください。データの流れ、ログ項目、役割、保存期間を、データ保護責任者、ITセキュリティ、事業所委員会の全員が読める1つの文書にまとめます。',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: '業務エージェントに適切なモデルを選択',
        content:
          '**ベンチマークの前に、ツール呼び出し対応とライセンスを確認します。** PromptQuorumは2026年12月22日に、各モデルのOllamaライブラリページとHugging Faceのモデルカードを読み取りました。PromptQuorumは本ページのためにこれらのモデルを測定していません。比較結果は、下にリンクしたツール呼び出し比較を参照してください。',
        items: [
          '**Gemma 4 31B（`gemma4:31b`）。** Ollamaは19〜20GB、256Kのコンテキストウィンドウ、toolsの機能を示しています。google/gemma-4-31B-itのHugging Faceカードは、Apache-2.0ライセンスを示しています。',
          '**GLM-4.7 Flash（`glm-4.7-flash`）。** Ollamaはq4_K_Mで19GB、198Kのコンテキストウィンドウ、toolsとthinkingの機能を示しています。zai-org/GLM-4.7-FlashのHugging Faceカードは、MITライセンスを示しています。',
          '**Qwen3 32B（`qwen3:32b`）。** Ollamaは20GBを示しています。Qwen/Qwen3-32BのHugging Faceカードは、Apache-2.0ライセンスを示しています。',
          '**Llama 3.3 70B（`llama3.3:70b`）。** Ollamaは43GBを示しています。このモデルはLlama 3.3コミュニティライセンスで公開されています（Hugging Faceのライセンスタグはllama3.3）。商用利用の前に条件を読んでください。',
          '**Llama 3.2 3B（`llama3.2:3b`）。** Ollamaは2.0GBを示しています。Llama 3.2コミュニティライセンス（タグllama3.2）で公開されています。小さいモデルは運用コストが低くなりますが、3Bで受信箱のトリアージに足りるかは、自社のテストセットで確認する必要があります。',
          '**Mistral Large 3。** mistralai/Mistral-Large-3-675B-Instruct-2512のHugging Faceカードは、Apache-2.0ライセンスを示しています。総パラメータ数6,750億で、単一のワークステーション向けのモデルではありません。代わりにMistralのホスト型APIを呼ぶと、構成はもうローカルではありません。Mistralのヘルプセンターは、既定ではデータがEU内にホストされること、米国のエンドポイントを選べること、機能によってはTrust Centerの「Subprocessors」タブに記載された場所へデータが一時的にEU外へ移転され得ることを示しています。その場合は、第28条の処理委託契約と移転の分析が必要です。',
          '**未検証の選択は避けます。** どのモデルも、本番前に自社の文書サンプルで、不正な形式のツール呼び出しや誤った引数がないかを試験し、モデルや量子化を変えるたびに再試験します。',
          '比較データは[Tool-Calling向け2026年最高のローカルモデル](/ja/power-local-llm/best-local-models-tool-calling-2026)、サイジングは[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)を参照してください。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Ollamaのライブラリページはサイズと機能を示しますが、PromptQuorumが読み取ったGemma 4とGLM-4.7 Flashのページにはライセンス表示がありませんでした。上記のライセンスはHugging Faceのモデルカードによります。',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '業務利用向けエージェントスタック比較',
        content:
          '**ここでは4つのエージェント実行環境を説明します。** 承認ゲートの仕組みと、監査ログをどれだけ自分で構築するかが異なります。バージョン、ライセンス、上流の最終活動は、各プロジェクトのGitHubページから2026年12月22日に読み取りました。',
        columns: [
          'ランタイム',
          'セットアップ',
          '承認ゲート',
          '監査トレイル',
          '適合用途',
        ],
        rows: [
          {
            'ランタイム': 'Cline (VS Code)',
            'セットアップ': 'VS Code拡張機能',
            '承認ゲート': 'ツール呼び出しごと、カテゴリ別の自動承認切替',
            '監査トレイル': '拡張機能内の履歴、要エクスポート',
            '適合用途': '開発寄り、IDE内のワークフロー',
          },
          {
            'ランタイム': 'Goose + MCP',
            'セットアップ': 'Homebrewまたはスクリプト、config.yaml',
            '承認ゲート': 'Manual Approval（既定はAutonomous）',
            '監査トレイル': '自作または追加',
            '適合用途': 'CLI・ヘッドレスのワークフロー',
          },
          {
            'ランタイム': 'n8n セルフホスト + Ollama',
            'セットアップ': 'Docker + n8n LLMノード',
            '承認ゲート': 'ツール呼び出しにhuman-in-the-loop',
            '監査トレイル': 'n8nの実行ログ',
            '適合用途': '形が固定でモデル手順を含む処理',
          },
          {
            'ランタイム': 'LangGraph + Ollama',
            'セットアップ': 'Pythonプロジェクト',
            '承認ゲート': 'checkpoint付きinterrupt()',
            '監査トレイル': '自作',
            '適合用途': '個別仕様の本番ワークフロー',
          },
        ],
        items: [
          '**Cline。** Apache-2.0。最新リリースは2026年12月16日のv4.1.30（GitHub）。ドキュメントは、自動承認がツール呼び出しごとに評価され、カテゴリ別の切替と、すべてを承認するYOLOモードがあること、固定の許可リストは使わないことを記しています。送信と書き込みの切替はオフのままにしてください。',
          '**Goose。** Apache-2.0。リポジトリはaaif-goose/gooseに移動。最新リリースは2026年12月17日のv1.64.0。ドキュメントは、Autonomous、Manual Approval、Smart Approval、Chat Onlyの権限モードを挙げ、承認の確認なしで動くAutonomousを既定としています。業務ワークフローにはManual Approvalを選んでください。拡張機能は`~/.config/goose/config.yaml`の`extensions`キーで設定します。',
          '**n8n。** Sustainable Use Licenseのもとでソースが利用可能で、オープンソースライセンスではありません。名前に`.ee.`を含むファイルにはEnterpriseライセンスが必要です（n8nリポジトリのLICENSE.md）。最新リリースは2026年12月18日のn8n@3.7.4。n8nのドキュメントは、AI Agentが選択したツールを実行する前に人の承認を求める方法を、Slack、Teams、Gmailなどのチャネルとともに説明しています。選んだ承認チャネルがデータを自社の境界内に保つか確認してください。',
          '**LangGraph。** MIT。最新リリースは2026年12月22日の1.3.6。ドキュメントの`interrupt()`は、承認のためにツール呼び出しを一時停止し、checkpointerが状態を保持します。',
          '**サービング層。** Ollama（MIT、2026年12月19日のv0.40.25）とvLLM（Apache-2.0、2026年12月8日のv0.35.0）。',
          '何が確実に動くかの評価は、[ローカルAIエージェント2026：実際に動くもの（そしてまだ失敗するもの）](/ja/power-local-llm/autonomous-local-agents-actually-work)を参照してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'どの実行環境を選んでも、承認ゲート自体を試験してください。送信や書き込みの操作が承認前に実行されないこと、ログに承認者が記録されることを確認します。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'EU業務ワークフローでローカルエージェント展開時のよくある失敗',
        items: [
          '**失敗1：DPIAのスクリーニングがない。** GDPR第35条第1項は、評価を取扱いの前に置いています。短いスクリーニングメモに、DPIAが必要な理由または不要な理由を記録します。',
          '**失敗2：「ローカル」スタックの中にクラウド依存が残っている。** OCR、埋め込み、テレメトリ、更新チャネル、サポートのアクセス、ホスト型のフォールバックモデルが、個人データを外へ送り得ます。すべてのデータの流れを洗い出し、ローカルモデルが落ちたときのエージェントの挙動を含め、外向き通信を試験します。',
          '**失敗3：書き込みと送信に承認ゲートがない。** 一部の実行環境は既定で確認なしに動作します（例：gooseのAutonomousモード）。モードは意図して設定してください。',
          '**失敗4：個人データと業務データを同じ作業領域に混在させる。** 目的の限定を示せるよう、作業ディレクトリ、ベクトルストア、認証情報をワークフローごとに区切ります。',
          '**失敗5：ローカルなら安全と考える。** 運用者がパッチ適用、アクセス制御、ネットワーク分離を担うことになり、信頼できない内容を読むエージェントは、その内容に操られ得ます。',
          '**失敗6：ログを新しい目的に流用する。** エージェントのログを従業員の評価に使うことは、GDPR上の新しい目的であり、AI規則の附属書III（第4項b号）の新しい用途や、事業所委員会の問題になり得ます。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[規則（EU）2024/1689（AI規則）、EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)：2026年12月22日に読み取った。第2条、第3条、第4条、第5条、第6条、第25条、第26条、第50条、第113条、附属書III。',
          '[規則（EU）2026/1744（AIに関するデジタルオムニバス）、EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)：2026年12月22日に読み取った。改正後の第4条と第113条、第50条第2項の経過規定。',
          '[規則（EU）2016/679（GDPR）、EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)：2026年12月22日に読み取った。第5条、第6条、第22条、第30条、第32条、第35条。',
          '[EU司法裁判所、C-634/21（SCHUFA Holding）、2023年12月7日](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634)：GDPR第22条第1項に関する主文。',
          '[COM(2025) 837の手続ページ、EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/HIS/?uri=CELEX:52025PC0837)：2026年12月22日に読み取った。提案の記載はあるが、採択された法令はなし。',
          '[EDPB意見28/2024（AIモデル）](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en)：題名と採択日（2024年12月18日）のみ読み取った。',
          '[BetrVG第87条](https://www.gesetze-im-internet.de/betrvg/__87.html)、[第90条](https://www.gesetze-im-internet.de/betrvg/__90.html)、[第80条](https://www.gesetze-im-internet.de/betrvg/__80.html)、[第95条](https://www.gesetze-im-internet.de/betrvg/__95.html)、[§203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html)：2026年12月22日に読み取った。',
          '[連邦労働裁判所、1 ABR 16/23、2024年7月16日](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/)：BetrVG第87条第1項第6号の客観的適合性の基準。',
          '[§121 StGB（オーストリア）、RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121)：2026年12月22日に読み取った。',
          '[ドイツ・データ保護会議（DSK）：AIとデータ保護に関する指針](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html)：一覧を2026年12月22日に読み取った。2024年5月の指針、2025年6月の技術的・組織的措置、2025年10月のRAG。',
          '[Mistralヘルプセンター：データの保管場所](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data)：2026年12月22日に読み取った。',
          '[BayLDA、KI und Datenschutz（AIエージェントの節）](https://www.lda.bayern.de/de/ki.html)：2026年12月22日に読み取った。ドイツ語のページで、上の要約はPromptQuorumの読み方。',
          '規則（EU）2024/1689の第27条、規則（EU）2026/1744によるその第4項の置き換え、規則（EU）2016/679の第36条：上の3つのリンクから、2026年12月22日にEUR-Lexで読み取った。',
          '[Cline](https://github.com/cline/cline)、[Goose](https://github.com/aaif-goose/goose)、[n8n](https://github.com/n8n-io/n8n)、[LangGraph](https://github.com/langchain-ai/langgraph)、[Ollama](https://github.com/ollama/ollama)、[vLLM](https://github.com/vllm-project/vllm)：リリースとライセンスを2026年12月22日に読み取った。ドキュメントはdocs.cline.bot、goose-docs.ai、docs.n8n.io。',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)：EU法ではなく拘束力もない。Govern、Map、Measure、Manageの構成はチェックリストとして使える。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルAIエージェントはデフォルトでGDPRに適合しますか？',
            a:
              'いいえ。モデル、ツールサーバー、データが管理者自身のインフラ内にとどまる場合、推論の段階では、処理者として動くAIベンダーも第三国への移転もありません。規則（EU）2016/679に基づく管理者の義務は残ります：適法根拠（第6条）、原則（第5条）、記録（第30条）、安全性（第32条）、第35条が適用される場合のDPIA。情報提供であり、法的助言ではありません。',
          },
          {
            q: '2026年のデジタルオムニバスの後、AI規則の高リスク規定はいつ適用されますか？',
            a:
              '2026年7月24日に官報で公表された規則（EU）2026/1744は、規則（EU）2024/1689の第113条を改正しました。第III章第1節から第3節は、第6条第2項と附属書IIIにより高リスクとされるシステムについて2027年12月2日から、第6条第1項と附属書Iについて2028年8月2日から適用されます。第5条の禁止規定と第50条は、この延期の対象ではありません。',
          },
          {
            q: 'どのワークフローがAI規則上の高リスクになり得ますか？',
            a:
              '附属書IIIが用途を列挙しています。業務チームに関わりやすいのは、雇用（採用や選考、労働条件に関する決定、行動や特性に基づくタスク割り当て、業績の監視と評価）と、自然人の信用力の評価です。第6条第3項は、一部の狭い作業や準備的作業の例外を定めていますが、システムが自然人のプロファイリングを行う場合には適用されません。PromptQuorumの読み方：本ページの5つのテンプレートは、単独では附属書IIIの用途ではありません。',
          },
          {
            q: 'オープンな部品から自社でエージェントを作る場合、提供者と導入者のどちらですか？',
            a:
              '評価が必要です。第3条第3号は、AIシステムを開発する、または開発させ、自己の名称または商標で市場に出すか供用する者を提供者と定め、第3条第11号は、供用に連合内での自己使用のための提供を含めています。第25条第1項c号は、導入者が、高リスクでないシステムの意図された目的を変更して高リスクにした場合、高リスクシステムの提供者になるとしています。「導入者のみ」という前提に頼る前に、法律の専門家に相談してください。',
          },
          {
            q: 'メールトリアージのエージェントにDPIAは必要ですか？',
            a:
              '場合によります。GDPR第35条第1項は、高いリスクをもたらす可能性が高い取扱いに求め、監督機関は第35条第4項によりリストを公表します。従業員、応募者、特別な類型のデータを含む受信箱は、汎用のinfo@受信箱より、この基準に当たりやすいといえます。書面のスクリーニングメモは、判断の経緯を示します。',
          },
          {
            q: 'エージェントが従業員データを扱う場合、事業所委員会の関与は必要ですか？',
            a:
              'ドイツでは必要になり得ます。BetrVG第87条第1項第6号は、従業員の行動や業績を監視するために定められた技術的装置について、事業所委員会に共同決定権を与えており、1 ABR 16/23（2024年7月16日）で連邦労働裁判所は、監視への客観的な適合性を決め手としました。第90条第1項第3号は、計画されるAIの利用についての情報提供も求めています。ご自身のシステムについては労働法の弁護士に相談してください。',
          },
          {
            q: 'クラウドモデルをローカルエージェントのワークフローに含められますか？',
            a:
              '技術的には可能ですが、その場合、処理はもうローカルではありません。ホスト型のモデル提供者は通常、処理者（GDPR第28条）にあたり、EU外への移転には第V章の根拠が必要です。たとえばMistralのヘルプセンターは、既定ではEU内でのホスティング、選択可能な米国のエンドポイント、機能によってはEU外への一時的な移転を示しています。',
          },
          {
            q: 'エージェントのログはどのくらい保存すべきですか？',
            a:
              'GDPRに単一の期間はありません。AI規則第26条第6項は、導入者の管理下にある高リスクシステムのログについて、別段の定めがない限り少なくとも6か月を定めます。個人データを含むログには、保存期間の制限（GDPR第5条第1項e号）も適用されます。基礎となる業務記録には、業種や税務の規則でより長い保存が求められる場合があるため、別途確認してください。',
          },
          {
            q: 'AIリテラシーについて何をすべきですか？',
            a:
              '規則（EU）2024/1689の第4条は、規則（EU）2026/1744により置き換えられた後、提供者と導入者がAIリテラシーの向上を支援する措置を講じると定めています。プロンプトインジェクションや、エージェントにできること・できないことの研修など、講じた措置の記録を残してください。',
          },
          {
            q:
              'ローカルAIエージェントでも、GDPR第28条に基づく処理委託契約は必要ですか？',
            a:
              'PromptQuorumの読み方：モデル、ツールサーバー、データが管理者自身のインフラ内だけで動き、外部の事業者が個人データを処理しない場合、推論の段階ではAIベンダーとの契約は生じません。ホスティング、バックアップ、データにアクセスするサポートについてGDPR第28条第3項の契約が必要かどうかは、個別に判断する必要があります。エージェントを「ローカル」と呼ぶ前に、これらの事業者を洗い出してください。法的助言ではありません。',
          },
          {
            q:
              '専任のデータ保護部門がない中小企業にも、AIリテラシーの義務は適用されますか？',
            a:
              'PromptQuorumは、規則（EU）2024/1689第4条の条文（2026年12月22日に読み取った）に規模の基準を見つけられませんでした。中小企業に対する軽減措置が別の箇所にあるかどうかは、PromptQuorumはこのページのために調べていません。DPIAが必要かどうかはGDPR第35条によって決まり、企業規模では決まりません。外部のデータ保護の専門家が事前審査を文書化する手助けができます。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[プライベート業務データ向けローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)：これらのエージェントが依存するデータ側のアーキテクチャとアクセス制御。',
          '[MCPでOllamaをデータベース・APIに接続：ローカルエージェントセットアップ2026](/ja/power-local-llm/local-ai-agents-with-mcp)：ファイルシステム、データベース、ブラウザ、GitHubツール用のプロトコル層。',
          '[ローカルAIエージェント2026：実際に動くもの（そしてまだ失敗するもの）](/ja/power-local-llm/autonomous-local-agents-actually-work)：エージェント実行環境の信頼性に関するメモ。',
          '[ZapierをローカルAIエージェントで置き換える](/ja/power-local-llm/replace-zapier-with-local-ai-agents)：形が固定のワークフロー向けのn8nとOllamaのテンプレート。',
          '[Tool-Calling向け2026年最高のローカルモデル](/ja/power-local-llm/best-local-models-tool-calling-2026)：本ガイドで扱ったモデルのツール呼び出し比較。',
          '[ローカルLLMセキュリティ・プライバシーチェックリスト](/ja/local-llms/local-llm-security-privacy-checklist)：これらのワークフローを動かすハードウェアのセキュリティ管理。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-zh.webp',
    title: '本地AI智能体业务工作流：GDPR与欧盟AI法案指南 2026',
    seoTitle: '本地AI智能体业务工作流：GDPR与AI法案 2026',
    intro:
      '把模型、工具服务器和数据都放在自己的基础设施内，推理环节可以省去两个GDPR问题：与AI供应商的处理者合同，以及向第三国的传输。GDPR本身、欧盟AI法案，以及在德国的共同决定和职业保密义务并不会因此消失。本指南介绍5个业务工作流模板、条例（EU）2016/679和条例（EU）2024/1689（经条例（EU）2026/1744修订）的义务可能适用于何处，以及PromptQuorum于2026年12月22日读取的各工具和模型的许可证与版本。本文是信息，不是法律意见。',
    metaDescription:
      '面向文档、邮件和报告的本地AI智能体在欧盟的法律要点：GDPR义务、条例（EU）2026/1744之后的AI法案适用日期、德国员工代表会规则。本文不是法律意见。',
    twitterDescription:
      '欧盟业务工作流中的本地AI智能体：5个模板、GDPR义务、条例（EU）2026/1744之后的AI法案适用日期、德国员工代表会规则。不是法律意见。',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience: '在GDPR、欧盟AI法案以及德国劳动法和职业法之下部署本地AI智能体的企业团队、数据保护官、合规负责人和IT负责人。',
    readTime: '阅读约15分钟',
    educationalLevel: 'Advanced',
    primaryTerm: '本地AI智能体',
    targetKeywords: [
      '本地AI智能体 GDPR',
      '欧盟AI法案 业务智能体',
      '本地大模型 业务工作流',
      '本地部署 AI智能体 合规',
      'GDPR AI智能体 数据保护影响评估',
      '员工代表会 AI智能体',
    ],
    leadAnswerBlock:
      '**在本地运行AI智能体，可以让推理环节不再有AI供应商作为处理者，也不再有向第三国的传输，但GDPR、欧盟AI法案和德国员工代表会的义务仍可能存在。附件III的高风险规则自2027年12月2日起适用（条例（EU）2026/1744）。本文是信息，不是法律意见。**',
    quickAnswerTop: {
      zh: {
        question: '本地AI智能体在业务工作流中是否符合GDPR？',
        answer:
          '默认并不符合。当模型、工具服务器和数据都在控制者自己的基础设施内运行时，推理环节既没有作为处理者的AI供应商，也没有向第三国的传输。控制者自身的义务仍然存在：合法性依据（第6条）、第5条的原则、处理的安全性（第32条）、处理活动记录（第30条），以及适用第35条时的数据保护影响评估。欧盟AI法案在此之上增加第二层，取决于用途，而非模型在哪里运行。条例（EU）2026/1744把附件III的高风险规则推迟到2027年12月2日；第5条的禁止规定和第50条的透明度规则不在推迟之列。本指南是信息，不是法律意见。',
        bullets: [
          '本地运行改变的是谁是处理者以及数据流向哪里；它不改变控制者在GDPR下的义务（第5、6、30、32、35条）。',
          'AI法案的义务依附于用途。附件III中的用途，如招聘或绩效监控，属于高风险；相关规则自2027年12月2日起适用（条例（EU）2026/1744）。',
          '第4条（AI素养）、第5条（禁止的做法）和第50条（透明度）没有被推迟；第4条现在要求采取措施支持AI素养的发展。',
          '在德国，对于可能监控员工行为或绩效的系统，BetrVG第87条第1款第6项可能赋予员工代表会共同决定权；§203 StGB对部分职业泄露客户秘密规定了刑事责任。',
          'PromptQuorum于2026年12月22日读取了一手文本；无法读取的来源，正文中会注明。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '速查事实',
        anchor: '#quick-facts',
      },
      {
        label: '本地AI智能体为业务团队提供什么',
        anchor: '#what-agents-do',
      },
      {
        label: '5个业务工作流模板',
        anchor: '#workflow-templates',
      },
      {
        label: 'EU AI Act：日期、角色与风险类别',
        anchor: '#ai-act',
      },
      {
        label: '智能体工作流的GDPR控制',
        anchor: '#gdpr-controls',
      },
      {
        label: '德国：员工代表会与§203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: '选择合适的模型',
        anchor: '#model-pick',
      },
      {
        label: '智能体技术栈对比',
        anchor: '#stack-comparison',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '参考资料',
        anchor: '#sources',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**本地运行改变的是数据流，而不是控制者的义务。** 如果模型、工具服务器和数据都留在控制者的基础设施内，推理环节就没有AI供应商作为处理者，也没有第三国传输。合法性依据、数据最小化、安全、处理活动记录，以及适用第35条时的DPIA仍然存在。',
          '**5个工作流模板覆盖常见业务用途：** 文档接收与分类、带回复草稿的邮件分诊、会议摘要与行动项提取、合规报告生成、带采购订单核对的发票处理。',
          '**AI法案的日期在2026年发生了变化。** 条例（EU）2026/1744（2026年7月24日公布）把附件III的高风险规则推迟到2027年12月2日，把附件I的规则推迟到2028年8月2日。第5条的禁止规定、第50条的透明度规则和第4条的AI素养没有被推迟。',
          '**风险类别随用途而定。** 同一套智能体技术栈，可能是通用业务工具；如果用于自然人的招聘、绩效监控或信用评估，则属于附件III的用途。改变用途可能使运营方成为提供者（第25条第1款c项）。',
          '**德国增加两层：** 员工代表会的共同决定（BetrVG第87条第1款第6项；关于AI规划信息的第90条）和职业保密义务（§203 StGB），包括其关于“其他参与人员”的规定。',
          '**参考技术栈：** 用Ollama或vLLM提供支持工具调用的模型，用在写入和发送环节设置人工批准的智能体运行环境（Cline、Manual Approval模式的Goose、n8n的human-in-the-loop或LangGraph的interrupt），以及仅追加的审计日志。',
          '**三个常见失误：** 没有DPIA筛查、个人数据与业务数据放在同一个智能体工作区、对外发出的操作没有批准关卡。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '速查事实',
        items: [
          '**架构：** Ollama或vLLM、支持工具调用的模型、智能体运行环境、审计日志、RAG存储，全部位于控制者的基础设施内。',
          '**覆盖的工作流：** 文档接收、邮件分诊、会议摘要、合规报告、发票处理。',
          '**在EUR-Lex读取的AI法案日期：** 第5条及第I、II章自2025年2月2日起（新增项自2026年12月2日起）；附件III的高风险规则自2027年12月2日起；附件I自2028年8月2日起（条例（EU）2026/1744，修订后的第113条）。',
          '**PromptQuorum对5个模板的解读：** 没有一个本身列入附件III；若用于自然人的招聘、绩效监控或信用评估，每个模板都会成为附件III的用途。',
          '**DPIA：** GDPR第35条第1款要求在处理可能带来高风险时进行；第35条第4款允许监管机构公布清单。AI法案第26条第9款对高风险系统把二者联系起来。',
          '**日志保存：** AI法案第26条第6款规定，部署者控制下的高风险系统日志除非另有规定，至少保存六个月；含个人数据的日志适用GDPR的存储限制（第5条第1款e项）。',
          '**Ollama标注的大小：** gemma4:31b为19-20 GB，glm-4.7-flash在q4_K_M下为19 GB，qwen3:32b为20 GB，llama3.3:70b为43 GB，llama3.2:3b为2.0 GB（库页面于2026年12月22日读取）。',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: '本地AI智能体为业务团队提供什么',
        content:
          '**本地AI智能体是在运营方自有基础设施内运行的、支持工具调用的模型，并在读取与写入操作之间设有明确的批准关卡。** 它不是聊天助手，也不是确定性的工作流自动化：调用哪个工具、用什么参数，由模型决定。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本地AI智能体就是在运营方自有基础设施内运行的支持工具调用的模型、工具集和批准关卡。',
          },
          {
            type: 'plain-terms',
            text:
              '智能体是可以读取文件、查询数据库、起草或发送邮件、调用内部API的模型，凡是写入或发送的操作都由人批准。自己运行模型、工具和日志，可以在推理环节把AI供应商从链条中去掉。针对数据的GDPR义务，以及依附于用途的AI法案义务，仍由运营方承担。',
          },
        ],
        items: [
          '**定义：** 模型加工具集（文件系统、数据库、邮件、日历、内部API）加每次写入的批准关卡，就是智能体。模型提出建议；运行环境执行；改变状态或离开网络的操作由人批准。',
          '**与自动化工具的区别。** n8n、Zapier和Make是带明确触发器和分支的工作流自动化。智能体在运行时选择下一个工具。路径固定时用自动化，路径随输入变化时用智能体。',
          '**与聊天助手的区别。** 聊天助手返回文本。智能体可以读取收件箱、分类邮件并把草稿放入队列，由此产生不同的风险：非预期的操作、过宽的数据访问，以及通过所读内容发生的提示词注入。',
          '**“本地”能改变什么、不能改变什么。** 按PromptQuorum对第V章和GDPR第28条的解读，完全在控制者自有系统内的处理，在该环节既不涉及第三国接收方，也不涉及AI处理者。托管服务商、备份、支持访问、更新渠道和连接云的组件是需要另行梳理的问题。',
          '**本地智能体适合的场景：** 处理个人数据（GDPR）、员工数据（德国员工代表会的权利）、受§203 StGB约束职业的客户秘密或机密业务数据的工作流。若只涉及公开数据，托管服务可能更简单；是否更便宜取决于用量，此处不做评估。',
          '关于协议层，参见[用MCP将Ollama连接到数据库和API：本地智能体设置2026](/zh/power-local-llm/local-ai-agents-with-mcp)。',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5个业务工作流模板',
        content:
          '**这五个模板描述常见的业务用途。** 每个模板按触发器、工具、批准方式，以及上线前应厘清的AI法案和GDPR问题来说明。关于AI法案的说明是PromptQuorum对条例（EU）2024/1689的解读，不是法律定性。',
        items: [
          '**1. 文档接收与分类。** 触发器：受监控文件夹中的PDF或扫描件。工具：文件系统（读取）、必要时的OCR、分类器、数据库（写入）。批准：读取和分类自动；文档涉及具体人员时的转派为人工。AI法案：前言第53项把将收到的文档分入类别列为第6条第3款“狭义程序性任务”的例子，但该例外只适用于附件III的系统，且在系统对自然人进行画像时从不适用。GDPR：DPIA筛查。',
          '**2. 带回复草稿的邮件分诊。** 触发器：受监控收件箱中的新邮件。工具：IMAP或Graph API（只读）、分类器、草稿存储（写入）。批准：分类和起草自动；由人发送。AI法案：第50条第1款涉及旨在直接与自然人交互的系统；由人审核并发送的草稿并非明显属于其范围，请记录所采用的解读。GDPR：含员工或求职者数据的收件箱需要DPIA筛查，在德国还需员工代表会参与。',
          '**3. 会议摘要与行动项提取。** 触发器：存储中的转写文本。工具：文件系统（读取）、摘要器、提取器、输出目标（维基或跟踪器API）。批准：摘要自动；发布到外部系统的条目为人工。AI法案：不要增加对参与者情绪或情感倾向的评分；第5条第1款f项禁止在工作场所推断自然人情绪的AI系统，医疗或安全原因除外。GDPR：处理前先确定录音和转写的合法性依据。',
          '**4. 合规报告生成。** 触发器：定时。工具：数据库（读取）、报告模板、渲染器、审核人通知。批准：提取自动；发布的报告为人工。AI法案：除非报告评估个人，否则不属于附件III的用途。GDPR：核对源数据是否有已记录的合法性依据和目的。可与[结构化输出与JSON模式](/zh/prompt-engineering/structured-output-and-json-mode)配合使用。',
          '**5. 发票处理与核验。** 触发器：财务收件箱中的发票。工具：文件系统（读取）、OCR、ERP（读取采购订单和供应商）、异常队列（写入）。批准：提取和订单核对自动；不一致、新供应商和大额为人工。AI法案：本身不属于附件III的用途。GDPR：发票可能含自然人的姓名和银行信息，适用与其他个人数据相同的最小化和保存规则。',
          '**共同模式：** 读取步骤可以自动批准；改变外部系统或影响人员权利的步骤需要人。审计日志记录每一项决定。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '5个模板在触发器和输出上各不相同，但遵循同一条规则：读取可自动批准，写入和发送需要人工批准，每个操作都进入仅追加的日志。',
          },
          {
            type: 'plain-terms',
            text:
              '选一个与你目前手工完成的工作流相对应的模板。让智能体读取和分类或起草，并在发送或写入任何内容之前，把结果放入队列交给人。上线前，写明该模板属于AI法案下的哪种用途，以及由谁负责DPIA筛查。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '先从一个模板开始。文档接收和发票处理的批准边界最清晰（转派、付款），并能搭建其余三个模板所复用的审计日志和访问控制。',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'EU AI Act：日期、角色与风险类别',
        content:
          '**欧盟AI法案（条例（EU）2024/1689）按用途而不是按模型运行的位置进行规范。** PromptQuorum于2026年12月22日在EUR-Lex读取了该条例和条例（EU）2026/1744的《官方公报》文本。本文是信息，不是法律意见。',
        items: [
          '**条例（EU）2026/1744之后的日期。** 2026年7月8日签署，2026年7月24日公布，公布后第三天生效。修订后的第113条：第I章和第II章自2025年2月2日起适用（第5条新增的ba项、bb项及第1a款、第1b款自2026年12月2日起）；第III章第1至3节对依第6条第2款和附件III被归为高风险的系统自2027年12月2日起适用，对第6条第1款和附件I自2028年8月2日起适用。2026年8月2日之前投放市场的生成式系统的提供者，须在2026年12月2日之前遵守第50条第2款；该过渡期已结束。',
          '**第4条，AI素养（修订后）。** 修订后的第4条第1款大意是：AI系统的提供者和部署者应采取措施支持AI素养的发展。原文要求采取措施，“尽其所能”确保员工具备足够水平的AI素养。',
          '**禁止的做法（第5条）。** 包括在工作场所和教育机构推断自然人情绪的AI系统，医疗或安全原因除外（第5条第1款f项），以及社会评分（c项）。评估某项用途时，请直接阅读第5条。',
          '**与业务团队相关的附件III用途。** 就业：用于招聘或筛选、做出影响工作条件的决定、根据行为或个人特征分配任务、或监控和评估此类关系中人员的绩效和行为的AI系统（第4点）。基本服务：评估自然人的信用度或确定其信用评分，欺诈检测除外（第5点b项）。',
          '**第6条第3款的例外。** 附件III的系统如果不构成重大损害风险，包括不对决策结果产生实质影响，例如狭义的程序性任务或准备性任务，则不属于高风险。如果对自然人进行画像，则始终属于高风险。援引该例外的提供者必须记录评估（第6条第4款）。',
          '**透明度（第50条）。** 提供者须把与自然人直接交互的系统设计成使相关人员获知，显而易见的除外（第1款）。为向公众告知公共利益事项而发布文本的部署者，须披露该文本由AI生成或操纵，除非文本经过人工审核或编辑控制且有自然人或法人承担编辑责任（第4款）。由员工审核的内部草稿属于另一种情形；PromptQuorum在第50条中未发现涵盖它的语句，建议记录所采用的解读。',
          '**提供者还是部署者。** 第3条第3项把提供者定义为开发AI系统或让他人开发，并以自己的名称或商标将其投放市场或投入使用的人；第3条第11项把“供自用于联盟内”的提供也计入“投入使用”。用开放组件自行组装智能体并在内部使用的组织，应评估自己的角色，而不是假定只是部署者。依第25条第1款c项，部署者如果改变非高风险系统的预期用途使其成为高风险，就成为高风险系统的提供者。',
          '**高风险系统部署者的义务（第26条，附件III自2027年12月2日起）。** 包括由有能力的人员进行人工监督、监测、对其控制下自动生成的日志至少保存六个月（第6款）、在工作场所使用前通知员工代表和受影响的员工（第7款），以及在适用时使用提供者的信息进行DPIA（第9款）。',
          '**基本权利影响评估（第27条）。** 在部署第6条第2款所指的高风险系统之前，第27条第1款要求以下部署者评估对基本权利的影响：属于公法机构或提供公共服务的私营实体的部署者，以及附件III第5点(b)项和(c)项系统（自然人的信用度和信用评分；人寿和健康保险的风险评估与定价）的部署者。附件III第2点的系统不在其列。经条例（EU）2026/1744替换的第27条第4款允许部署者交叉引用GDPR第35条的DPIA，或纳入其中的相关部分。PromptQuorum于2026年12月22日在EUR-Lex读取了第27条和被替换的款项，并将第27条理解为自2027年12月2日起适用于附件III系统的第III章规定的一部分。具体某个组织是否属于第27条的范围，是法律问题。',
          '**关于开源的说明。** 第2条第12款规定，本条例不适用于以免费开源许可证发布的AI系统，除非它们作为高风险系统投放市场或投入使用，或属于第5条或第50条。某一具体许可证是否符合，是关于该许可证的法律问题。',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '另一项关于GDPR的“数字综合方案”（COM(2025) 837，程序2025/0360/COD）的状态：PromptQuorum于2026年12月22日读取的EUR-Lex程序页面列出了欧盟委员会2025年11月19日的提案和咨询机构意见，没有已通过的法令。其中提议的规则不是现行法律。PromptQuorum无法读取理事会关于其授权的新闻页面（HTTP 403）。',
          },
          {
            type: 'note',
            text: '2026年7月24日之前发布的综述可能显示更早的日期。本节日期以EUR-Lex上条例（EU）2026/1744的《官方公报》文本为准。',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: '智能体工作流的GDPR控制',
        content:
          '**本地运行可以让推理环节不再有AI供应商作为处理者，也不再有传输；控制者自身的GDPR义务仍然存在。** 六项控制覆盖大多数智能体工作流。条文号指条例（EU）2016/679，于2026年12月22日在EUR-Lex读取。',
        items: [
          '**1. 合法性依据（第6条）与特殊类别（第9条）。** 部署前记录每个工作流的依据。特殊类别数据除第6条的依据外，还需要第9条的条件。关于德国的员工数据，参见员工代表会一节。',
          '**2. 原则（第5条第1款）。** 数据最小化（c）：智能体只应看到任务所需的个人数据，因此在检索层过滤。目的限制（b）：为发票设立的工作流不应悄悄转为评估员工。存储限制（e）：含个人数据的提示词、输出、向量和日志需要保存期限。',
          '**3. 处理的安全性（第32条）。** 访问控制、加密、补丁、网络隔离和事件预案。对于自托管的模型，这些措施由运营方承担：漏洞管理、访问控制、网络隔离和安全更新。把智能体读取的内容视为不可信输入；参见[提示词注入与安全](/zh/prompt-engineering/prompt-injection-and-security)。',
          '**4. 记录与审计日志。** 第30条要求处理活动记录。智能体日志宜记录时间戳、发起用户、批准人、模型标识和版本、带参数的工具调用和输出引用，存放在有完整性保护的仅追加存储中。是否把完整提示词文本与某人身份一起存储，是数据最小化的决定；把措辞与具名员工关联的日志，在德国还可能触发共同决定权。',
          '**5. DPIA（第35条）。** 处理可能带来高风险时，须在处理之前进行（第1款）；第3款列举了基于自动化处理对个人方面进行系统而广泛的评估且据此作出决定的情形，以及大规模处理特殊类别数据等。监管机构依第4款公布清单。邮件分诊或接收类智能体是否需要，取决于数据和决定；筛查备忘录在两种情况下都是低成本的证据。与AI法案的联系参见第26条第9款。',
          '**6. 自动化决策（第22条）。** 数据主体有权不受仅基于自动化处理作出的、产生法律效力或类似重大影响的决定的约束。在C-634/21案（2023年12月7日）中，欧盟法院认为，信用信息机构自动确定概率值，当第三方在合同决定中很大程度上依赖该值时，其本身就是“自动化个人决策”。PromptQuorum的解读：仅仅确认智能体输出的人工批准步骤，应对照该判决评估，而不是假定它使工作流脱离第22条。',
          '**权限、记忆与数据主体权利（BayLDA）。** 巴伐利亚数据保护机构（BayLDA）在其AI页面上发布了关于AI智能体的说明，PromptQuorum于2026年12月22日读取了该页面。按PromptQuorum的理解，该页面表示：智能体只应访问其任务所需的数据存储和功能，访问范围应在使用前确定，在可能的情况下应在技术上限制权限，例如按数据存储、用户、任务或功能划分。对于持久记忆，页面提到目的、期限和再使用，并指出把信息存入智能体的记忆，并不必然意味着这些信息会用于训练模型。个人数据可能存在于已保存的交互、智能体的记忆、生成的评估和日志中，因此查阅、更正和删除请求必须能够覆盖这些位置。页面还表示，使用智能体本身并不当然产生DPIA义务，这取决于具体的处理，结果应予记录。这是德国一家监管机构公布的观点，不是法院裁判。',
          '**DPIA的后续步骤（第36条）。** 如果DPIA表明处理将带来高风险，而控制者没有采取降低风险的措施，第36条第1款要求在处理之前咨询监管机构。依第36条第2款，监管机构在收到咨询请求后最长八周内提供书面意见，该期限可延长六周。如果筛查指向这一方向，请在上线前为这段等待时间留出安排。PromptQuorum没有评估本页的任何工作流是否会达到这一步。',
          '**模型与个人数据。** 欧洲数据保护委员会于2024年12月18日通过了意见28/2024，“关于AI模型背景下个人数据处理的若干数据保护方面”（英文标题：on certain data protection aspects related to the processing of personal data in the context of AI models）。PromptQuorum只读取了标题和日期，没有读取结论；评估模型训练数据来源时请自行阅读。',
          '**行业规则。** 金融实体和NIS2领域的运营者可能有额外的ICT风险义务，例如依据[条例（EU）2022/2554（DORA）](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng)和[指令（EU）2022/2555（NIS2）](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng)。PromptQuorum没有为本页读取这些文件。',
          '**中国境内的数据处理。** 在中国境内处理数据的主体还可能适用《个人信息保护法》和《数据安全法》；PromptQuorum没有为本页分析这些法律，本页所述义务指GDPR。',
          '关于数据侧的架构，参见[私有业务数据的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本地运行可以让推理环节不再有AI供应商作为处理者，也不再有传输，而合法性依据、最小化、安全、记录和可能的DPIA仍由控制者承担。',
          },
          {
            type: 'plain-terms',
            text:
              '改为本地并不会关掉GDPR。它可以缩短接收方名单。智能体看到哪些数据、为什么、保存多久、凭什么证据，这些问题依然存在；同一份审计日志既能支持GDPR的处理活动记录，也能支持AI法案的文档。',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: '第35条第1款规定评估“在处理之前”进行。如果工作流涉及员工、求职者或特殊类别数据，请在设计阶段做DPIA筛查。',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: '德国特性：员工代表会共同决定与§203 StGB',
        content:
          '**德国法律在GDPR和AI法案之外增加了两层。** PromptQuorum于2026年12月22日读取了gesetze-im-internet.de上的法条和联邦劳动法院的一项裁判。本文是信息，不是法律意见；劳动法和刑法问题请咨询律师。',
        items: [
          '**共同决定，BetrVG第87条第1款第6项。** 员工代表会对“引入和使用旨在监控员工行为或绩效的技术设施”享有共同决定权。联邦劳动法院在2024年7月16日的裁判（1 ABR 16/23）中认为，如果设备客观上适于收集员工行为或绩效信息，即属“旨在”监控；雇主的意图并不决定。具体某个智能体是否落入其中，取决于它记录什么，以及数据的可识别程度。',
          '**关于AI的信息与协商，BetrVG第90条第1款第3项。** 雇主须就工作程序和工作流程的规划，“包括人工智能的使用”，及时向员工代表会提供信息。依BetrVG第80条第3款，员工代表会评估人工智能的引入或使用时，聘请专家被视为必要；第95条第2a款把选拔指引的规则扩展到使用AI的情形。',
          '**实际后果。** 在选定系统之前让员工代表会参与，把日志范围和保存期限写入企业协议（Betriebsvereinbarung），并与技术文档一并保存。把提示词措辞与具名员工配对的日志，是最可能的触发点。PromptQuorum没有找到关于缺少协议对AI上线影响的已公布裁判，因此对此不作陈述。',
          '**§203 StGB。** 第203条第1款把医生、律师、专利代理人、公证人、审计师和税务顾问等未经授权泄露客户或患者秘密的行为规定为犯罪。第203条第3款允许在为使用其他参与职业活动的人员的服务所必需时向其披露，第4款规定，专业人员未确保其他参与人员负有保密义务，而该人员随后未经授权泄露秘密的，须承担责任。因此，外部IT和AI服务商在受到适当约束时可能被涵盖；某一具体云服务是否通过该检验，是法律问题。在自有基础设施中运行智能体，可在模型环节消除该问题，但不消除保密义务本身。',
          '**奥地利与瑞士。** PromptQuorum于2026年12月22日在RIS读取的奥地利§121 StGB，涉及健康职业和卫生行政部门所掌握的关于个人健康状况的秘密，不涉及律师或审计师。PromptQuorum没有读取瑞士的规定，对其不作陈述。',
          '**企业协议可能包含的内容。** 系统目的、记录的字段、保存期限、员工代表会的评估权、可否关停、变更程序和监督。该清单是PromptQuorum的检查表，不是法定要求。',
          '关于访问控制与审计的共同层，参见[私有业务数据的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '把员工代表会的咨询按日历时间而不是开发时间来规划。把数据流、日志字段、角色和保存期限写进一份数据保护官、IT安全部门和员工代表会都能阅读的文件。',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: '为业务智能体选择合适的模型',
        content:
          '**在看基准测试之前，先核对工具调用能力和许可证。** PromptQuorum于2026年12月22日读取了每个模型的Ollama库页面和Hugging Face模型卡。PromptQuorum没有为本页测试这些模型；对比结果参见下方链接的工具调用对比。',
        items: [
          '**Gemma 4 31B（`gemma4:31b`）。** Ollama标注19-20 GB、256K上下文窗口和tools能力。google/gemma-4-31B-it的Hugging Face模型卡标注Apache-2.0许可证。',
          '**GLM-4.7 Flash（`glm-4.7-flash`）。** Ollama标注q4_K_M下19 GB、198K上下文窗口以及tools和thinking能力。zai-org/GLM-4.7-Flash的Hugging Face模型卡标注MIT许可证。',
          '**Qwen3 32B（`qwen3:32b`）。** Ollama标注20 GB。Qwen/Qwen3-32B的Hugging Face模型卡标注Apache-2.0许可证。',
          '**Llama 3.3 70B（`llama3.3:70b`）。** Ollama标注43 GB。该模型以Llama 3.3社区许可证发布（Hugging Face许可证标签为llama3.3）；商用前请阅读条款。',
          '**Llama 3.2 3B（`llama3.2:3b`）。** Ollama标注2.0 GB。以Llama 3.2社区许可证发布（标签llama3.2）。较小的模型运行成本较低；3B是否足以处理你的收件箱分诊，需要用你自己的测试集来确认。',
          '**Mistral Large 3。** mistralai/Mistral-Large-3-675B-Instruct-2512的Hugging Face模型卡标注Apache-2.0许可证；总参数6750亿，不是单台工作站的模型。如果改为调用Mistral的托管API，架构就不再是本地的：Mistral帮助中心说明，数据默认托管在欧盟，可选择美国端点，且视功能而定，数据可能被临时传输到欧盟之外、其Trust Center“Subprocessors”标签页所列的地点。此时需要第28条的处理者合同和传输分析。',
          '**避免未经验证的选择。** 上线前，用你自己的文档样本测试任何模型是否有格式错误的工具调用和错误的参数，并在每次更换模型或量化后重新测试。',
          '对比数据参见[2026年最佳本地工具调用模型](/zh/power-local-llm/best-local-models-tool-calling-2026)；容量规划参见[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide)。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Ollama库页面显示大小和能力，但在PromptQuorum读取的Gemma 4和GLM-4.7 Flash页面上没有许可证；上述许可证来自Hugging Face模型卡。',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '业务用智能体技术栈对比',
        content:
          '**这里介绍四种智能体运行环境。** 它们在批准关卡的工作方式，以及需要自行构建多少审计日志方面各不相同。版本、许可证和上游最近活动于2026年12月22日从各项目的GitHub页面读取。',
        columns: [
          '运行时',
          '设置',
          '审批门',
          '审计跟踪',
          '适用场景',
        ],
        rows: [
          {
            '运行时': 'Cline (VS Code)',
            '设置': 'VS Code扩展',
            '审批门': '每次工具调用；按类别切换自动批准',
            '审计跟踪': '扩展内历史；需自行导出',
            '适用场景': '偏开发、IDE内的工作流',
          },
          {
            '运行时': 'Goose + MCP',
            '设置': 'Homebrew或脚本；config.yaml',
            '审批门': 'Manual Approval（默认Autonomous）',
            '审计跟踪': '自行构建或添加',
            '适用场景': 'CLI和无界面工作流',
          },
          {
            '运行时': 'n8n自托管 + Ollama',
            '设置': 'Docker + n8n LLM节点',
            '审批门': '工具调用的human-in-the-loop',
            '审计跟踪': 'n8n执行日志',
            '适用场景': '含模型步骤的固定流程',
          },
          {
            '运行时': 'LangGraph + Ollama',
            '设置': 'Python项目',
            '审批门': '带checkpointer的interrupt()',
            '审计跟踪': '自行构建',
            '适用场景': '定制的生产工作流',
          },
        ],
        items: [
          '**Cline。** Apache-2.0；最新版本为2026年12月16日的v4.1.30（GitHub）。其文档说明自动批准按每次工具调用评估，提供按类别的开关和批准一切的YOLO模式，并说明Cline不使用固定的允许列表。发送和写入的开关请保持关闭。',
          '**Goose。** Apache-2.0；仓库已迁至aaif-goose/goose；最新版本为2026年12月17日的v1.64.0。其文档列出Autonomous、Manual Approval、Smart Approval和Chat Only权限模式，并把无需批准提示即运行的Autonomous列为默认；业务工作流请选Manual Approval。扩展在`~/.config/goose/config.yaml`的`extensions`键下配置。',
          '**n8n。** 在Sustainable Use License下源代码可用，不是开源许可证；名称含`.ee.`的文件需要Enterprise许可证（n8n仓库的LICENSE.md）。最新版本为2026年12月18日的n8n@3.7.4。n8n文档说明如何在AI Agent运行所选工具之前要求人工批准，渠道包括Slack、Teams和Gmail；请核查所选批准渠道是否把数据留在你的边界内。',
          '**LangGraph。** MIT；最新版本为2026年12月22日的1.3.6。文档中的`interrupt()`会暂停工具调用等待批准，checkpointer负责保存状态。',
          '**服务层。** Ollama（MIT，2026年12月19日的v0.40.25）和vLLM（Apache-2.0，2026年12月8日的v0.35.0）。',
          '关于哪些做法可靠，参见[2026年本地AI智能体：真正可行的与仍会失败的](/zh/power-local-llm/autonomous-local-agents-actually-work)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '无论选哪种运行环境，都要测试批准关卡本身：确认发送或写入操作在批准之前无法运行，且日志显示了批准人。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '欧盟业务工作流部署本地智能体的常见错误',
        items: [
          '**错误1：没有DPIA筛查。** GDPR第35条第1款把评估放在处理之前。一份简短的筛查备忘录记录为什么需要或不需要DPIA。',
          '**错误2：“本地”技术栈里藏着云依赖。** OCR、嵌入、遥测、更新渠道、支持访问或托管的回退模型，都可能把个人数据发送出去。梳理每条数据流并测试出站流量，包括本地模型失败时智能体的行为。',
          '**错误3：写入和发送没有批准关卡。** 某些运行环境默认不经询问就行动（例如Goose的Autonomous模式）。请有意识地设置模式。',
          '**错误4：个人数据与业务数据混在同一工作区。** 按工作流限定工作目录、向量存储和凭据，以便能够证明目的限制。',
          '**错误5：以为本地就等于安全。** 运营方现在要负责补丁、访问控制和网络隔离，而读取不可信内容的智能体可能被这些内容操控。',
          '**错误6：把日志挪作新用途。** 用智能体日志评估员工，是GDPR下的新目的，可能是AI法案附件III（第4点b项）下的新用途，也是员工代表会的事项。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[条例（EU）2024/1689（AI法案），EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)：2026年12月22日读取。第2、3、4、5、6、25、26、50、113条及附件III。',
          '[条例（EU）2026/1744（AI数字综合方案），EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)：2026年12月22日读取。修订后的第4条和第113条，以及第50条第2款的过渡安排。',
          '[条例（EU）2016/679（GDPR），EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)：2026年12月22日读取。第5、6、22、30、32、35条。',
          '[欧盟法院，C-634/21（SCHUFA Holding），2023年12月7日](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634)：关于GDPR第22条第1款的主文。',
          '[COM(2025) 837程序页面，EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/HIS/?uri=CELEX:52025PC0837)：2026年12月22日读取。列有提案，没有已通过的法令。',
          '[EDPB意见28/2024（AI模型）](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en)：只读取了标题和通过日期（2024年12月18日）。',
          '[BetrVG第87条](https://www.gesetze-im-internet.de/betrvg/__87.html)、[第90条](https://www.gesetze-im-internet.de/betrvg/__90.html)、[第80条](https://www.gesetze-im-internet.de/betrvg/__80.html)、[第95条](https://www.gesetze-im-internet.de/betrvg/__95.html)和[§203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html)：2026年12月22日读取。',
          '[联邦劳动法院，1 ABR 16/23，2024年7月16日](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/)：BetrVG第87条第1款第6项的客观适合性标准。',
          '[§121 StGB（奥地利），RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121)：2026年12月22日读取。',
          '[德国数据保护会议（DSK）：关于AI与数据保护的指引](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html)：清单于2026年12月22日读取。2024年5月的指引、2025年6月的技术与组织措施、2025年10月的RAG。',
          '[Mistral帮助中心：数据存储在哪里](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data)：2026年12月22日读取。',
          '[BayLDA，KI und Datenschutz（AI智能体一节）](https://www.lda.bayern.de/de/ki.html)：2026年12月22日读取。该页面为德语，上文摘要是PromptQuorum的理解。',
          '条例（EU）2024/1689第27条、条例（EU）2026/1744对其第4款的替换，以及条例（EU）2016/679第36条：通过上方三个链接，于2026年12月22日在EUR-Lex读取。',
          '[Cline](https://github.com/cline/cline)、[Goose](https://github.com/aaif-goose/goose)、[n8n](https://github.com/n8n-io/n8n)、[LangGraph](https://github.com/langchain-ai/langgraph)、[Ollama](https://github.com/ollama/ollama)和[vLLM](https://github.com/vllm-project/vllm)：版本和许可证于2026年12月22日读取；文档见docs.cline.bot、goose-docs.ai和docs.n8n.io。',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)：非欧盟法律，也无约束力；其Govern、Map、Measure、Manage结构可用作检查表。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '本地AI智能体默认符合GDPR吗？',
            a:
              '不。当模型、工具服务器和数据留在控制者自己的基础设施内时，推理环节既没有作为处理者的AI供应商，也没有向第三国的传输。控制者依条例（EU）2016/679承担的义务仍然存在：合法性依据（第6条）、原则（第5条）、处理活动记录（第30条）、安全（第32条），以及适用第35条时的DPIA。本文是信息，不是法律意见。',
          },
          {
            q: '2026年数字综合方案之后，AI法案的高风险规则何时适用？',
            a:
              '2026年7月24日在《官方公报》公布的条例（EU）2026/1744修订了条例（EU）2024/1689的第113条：第III章第1至3节对依第6条第2款和附件III属于高风险的系统自2027年12月2日起适用，对第6条第1款和附件I自2028年8月2日起适用。第5条的禁止规定和第50条不在此次推迟之列。',
          },
          {
            q: '哪些工作流可能属于AI法案下的高风险？',
            a:
              '附件III列出了各项用途。最可能涉及业务团队的是就业领域（招聘或筛选、关于工作条件的决定、根据行为或特征分配任务、绩效监控与评估）和自然人的信用度评估。第6条第3款对部分狭义或准备性任务规定了例外，但系统对自然人进行画像时不适用。PromptQuorum的解读：本页的5个模板本身不是附件III的用途。',
          },
          {
            q: '如果用开放组件自行构建智能体，我的公司是提供者还是部署者？',
            a:
              '这需要评估。第3条第3项把提供者定义为开发AI系统或让他人开发，并以自己的名称或商标将其投放市场或投入使用的人，第3条第11项把供自用于联盟内的提供计入投入使用。第25条第1款c项规定，部署者如果改变非高风险系统的预期用途使其成为高风险，就成为高风险系统的提供者。在依赖“仅为部署者”的假设之前，请咨询法律专业人士。',
          },
          {
            q: '邮件分诊智能体需要做DPIA吗？',
            a:
              '视情况而定。GDPR第35条第1款在处理可能带来高风险时要求DPIA，监管机构依第35条第4款公布清单。含员工、求职者或特殊类别数据的收件箱，比通用的info@收件箱更可能达到这一门槛。一份书面的筛查备忘录可以说明决定是如何作出的。',
          },
          {
            q: '智能体处理员工数据时，必须让员工代表会参与吗？',
            a:
              '在德国可能需要。BetrVG第87条第1款第6项赋予员工代表会对旨在监控员工行为或绩效的技术设施的共同决定权，联邦劳动法院在1 ABR 16/23（2024年7月16日）中把客观上适于监控作为决定性标准。第90条第1款第3项另外要求就计划使用AI提供信息。关于你的具体系统，请咨询劳动法律师。',
          },
          {
            q: '云端模型可以成为本地智能体工作流的一部分吗？',
            a:
              '技术上可以，但此时处理就不再是本地的了。托管的模型提供者通常是处理者（GDPR第28条），向欧盟之外的任何传输都需要第V章的依据。例如Mistral帮助中心说明，数据默认托管在欧盟，可选择美国端点，且视功能而定，数据可能被临时传输到欧盟之外。',
          },
          {
            q: '智能体日志应保存多久？',
            a:
              'GDPR没有统一的期限。AI法案第26条第6款规定，部署者控制下的高风险系统日志，除非另有规定，至少保存六个月。含个人数据的日志还须符合存储限制（GDPR第5条第1款e项）。行业或税务规则可能要求对底层业务记录保存更长时间；请另行核查。',
          },
          {
            q: '关于AI素养我需要做什么？',
            a:
              '条例（EU）2024/1689的第4条经条例（EU）2026/1744替换后规定，提供者和部署者应采取措施支持AI素养的发展。请保留所采取措施的记录，例如关于提示词注入以及智能体能做什么、不能做什么的培训。',
          },
          {
            q:
              '本地AI智能体需要依据GDPR第28条签订处理者合同吗？',
            a:
              'PromptQuorum的解读：当模型、工具服务器和数据只在控制者自己的基础设施内运行，且没有外部服务提供者处理个人数据时，推理环节不会产生与AI供应商之间的合同。托管、备份或可访问数据的支持服务是否需要GDPR第28条第3款所指的合同，应逐案评估。在称智能体为“本地”之前，请先梳理这些服务提供者。这不是法律意见。',
          },
          {
            q:
              '没有专门数据保护部门的中小企业，是否也适用AI素养义务？',
            a:
              'PromptQuorum在条例（EU）2024/1689第4条的文本（2026年12月22日读取）中没有找到规模门槛；中小企业在其他条款中是否有减轻措施，PromptQuorum没有为本页研究。是否需要DPIA取决于GDPR第35条，而不是企业规模。外部数据保护顾问可以记录这一筛查。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[私有业务数据的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)：这些智能体所依赖的数据侧架构和访问控制。',
          '[用MCP将Ollama连接到数据库和API：本地智能体设置2026](/zh/power-local-llm/local-ai-agents-with-mcp)：文件系统、数据库、浏览器和GitHub工具的协议层。',
          '[2026年本地AI智能体：真正可行的与仍会失败的](/zh/power-local-llm/autonomous-local-agents-actually-work)：关于各智能体运行环境可靠性的说明。',
          '[用本地AI智能体替代Zapier](/zh/power-local-llm/replace-zapier-with-local-ai-agents)：面向固定流程的n8n和Ollama模板。',
          '[2026年最佳本地工具调用模型](/zh/power-local-llm/best-local-models-tool-calling-2026)：本文所涉模型的工具调用对比。',
          '[本地LLM安全与隐私清单](/zh/local-llms/local-llm-security-privacy-checklist)：运行这些工作流的硬件的安全控制。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-es.webp',
    title:
      'Agentes de IA locales para flujos de trabajo empresariales: guía de GDPR y EU AI Act 2026',
    seoTitle: 'Agentes de IA locales en empresas: GDPR y AI Act 2026',
    intro:
      'Si el modelo, los servidores de herramientas y los datos permanecen en la infraestructura del responsable del tratamiento, dos cuestiones del GDPR pueden desaparecer en el paso de inferencia: un contrato de encargado con un proveedor de IA y una transferencia a un tercer país. El propio GDPR, el Reglamento de IA y, en Alemania, la codeterminación y los secretos profesionales no desaparecen. Esta guía describe 5 plantillas de flujos de trabajo, dónde pueden aplicarse obligaciones del Reglamento (UE) 2016/679 y del Reglamento (UE) 2024/1689 (modificado por el Reglamento (UE) 2026/1744), y las licencias y versiones de las herramientas y modelos que PromptQuorum leyó el 22 de diciembre de 2026. Es información, no asesoramiento jurídico.',
    metaDescription:
      'Agentes de IA locales para documentos, correo e informes en la UE: obligaciones GDPR y fechas del AI Act tras el Reglamento 2026/1744. Sin asesoría legal.',
    twitterDescription:
      'Agentes de IA locales en flujos empresariales de la UE: 5 plantillas, obligaciones del GDPR, fechas del AI Act tras el Reglamento (UE) 2026/1744. No es asesoramiento jurídico.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'Equipos empresariales, delegados de protección de datos, responsables de cumplimiento y responsables de TI que despliegan agentes de IA locales bajo el GDPR, el Reglamento de IA y el derecho laboral y profesional alemán.',
    readTime: '15 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'agente de IA local',
    targetKeywords: [
      'agentes de ia locales',
      'agentes de ia locales gdpr',
      'eu ai act agentes empresariales',
      'llm local flujos de trabajo empresariales',
      'plantillas cumplimiento ia',
      'agente de ia on-premise cumplimiento',
    ],
    leadAnswerBlock:
      '**Ejecutar agentes de IA en local puede eliminar al proveedor de IA como encargado y una transferencia internacional en la inferencia, pero pueden subsistir obligaciones del GDPR, del AI Act y de codeterminación. Alto riesgo (anexo III): desde el 2 de diciembre de 2027. No es asesoramiento jurídico.**',
    quickAnswerTop: {
      es: {
        question:
          '¿Son los agentes de IA locales conformes con el GDPR en flujos de trabajo empresariales?',
        answer:
          'No por defecto. Cuando el modelo, los servidores de herramientas y los datos funcionan en la infraestructura propia del responsable, en el paso de inferencia no hay un proveedor de IA que actúe como encargado ni una transferencia a un tercer país. Las obligaciones del responsable subsisten: base jurídica (artículo 6), principios del artículo 5, seguridad del tratamiento (artículo 32), registro (artículo 30) y una evaluación de impacto cuando se aplique el artículo 35. El Reglamento de IA añade una segunda capa que depende del uso, no de dónde se ejecute el modelo. El Reglamento (UE) 2026/1744 aplazó las reglas de alto riesgo del anexo III al 2 de diciembre de 2027; las prohibiciones del artículo 5 y las normas de transparencia del artículo 50 no forman parte de ese aplazamiento. Esta guía es información, no asesoramiento jurídico.',
        bullets: [
          'La ejecución local cambia quién es encargado y adónde fluyen los datos; no cambia las obligaciones del responsable bajo el GDPR (artículos 5, 6, 30, 32, 35).',
          'Las obligaciones del Reglamento de IA dependen del uso. Los usos del anexo III, como la contratación o la supervisión del rendimiento, son de alto riesgo; esas reglas se aplican desde el 2 de diciembre de 2027 (Reglamento (UE) 2026/1744).',
          'Los artículos 4 (alfabetización en IA), 5 (prácticas prohibidas) y 50 (transparencia) no se aplazaron; el artículo 4 exige ahora medidas para favorecer la alfabetización en IA.',
          'En Alemania, el § 87, apartado 1, n.º 6 BetrVG puede dar al comité de empresa un derecho de codeterminación sobre un sistema que pueda supervisar el comportamiento o el rendimiento; el § 203 StGB prevé responsabilidad penal para ciertas profesiones que revelen secretos de clientes.',
          'PromptQuorum leyó los textos primarios el 22 de diciembre de 2026; donde no pudo leer una fuente, el texto lo indica.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Datos rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'Qué hacen los agentes de IA locales para los equipos empresariales',
        anchor: '#what-agents-do',
      },
      {
        label: '5 plantillas de flujos de trabajo empresariales',
        anchor: '#workflow-templates',
      },
      {
        label: 'AI Act: fechas, roles y clases de riesgo',
        anchor: '#ai-act',
      },
      {
        label: 'Controles GDPR para flujos de trabajo de agentes',
        anchor: '#gdpr-controls',
      },
      {
        label: 'Alemania: Consejo de Empresa y §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'Elegir el modelo adecuado',
        anchor: '#model-pick',
      },
      {
        label: 'Comparativa de stacks de agentes',
        anchor: '#stack-comparison',
      },
      {
        label: 'Errores frecuentes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**La ejecución local cambia el flujo de datos, no las obligaciones del responsable.** En la inferencia local no hay encargado de IA ni transferencia a un tercer país. Base jurídica, minimización, seguridad, registro y, si rige el artículo 35, una EIPD subsisten.',
          '**5 plantillas de flujos de trabajo cubren usos habituales:** recepción y clasificación de documentos, triaje de correo con borradores de respuesta, resumen de reuniones y extracción de acciones, generación de informes de cumplimiento, procesamiento de facturas con conciliación de pedidos.',
          '**Las fechas del AI Act cambiaron en 2026.** El Reglamento (UE) 2026/1744 (publicado el 24 de julio de 2026) aplazó las reglas de alto riesgo del anexo III al 2 de diciembre de 2027 y las del anexo I al 2 de agosto de 2028. Las prohibiciones del artículo 5, la transparencia del artículo 50 y la alfabetización en IA del artículo 4 no se aplazaron.',
          '**La clase de riesgo sigue al uso.** El mismo stack de agentes puede ser una herramienta empresarial general o, si se orienta a la contratación, la supervisión del rendimiento o la evaluación de solvencia de personas físicas, un uso del anexo III. Cambiar la finalidad puede convertir al operador en proveedor (artículo 25, apartado 1, letra c).',
          '**Alemania añade dos capas:** la codeterminación del comité de empresa (§ 87, apartado 1, n.º 6 BetrVG; § 90 BetrVG sobre la información acerca de la planificación de IA) y los secretos profesionales (§ 203 StGB), incluidas sus reglas sobre «otras personas colaboradoras».',
          '**Stack de referencia:** Ollama o vLLM sirviendo un modelo con llamadas a herramientas, un entorno de agente con aprobación humana en escrituras y envíos (Cline, Goose en modo Manual Approval, n8n human-in-the-loop o interrupciones de LangGraph) y un registro de auditoría de solo adición.',
          '**Tres fallos habituales:** sin cribado de EIPD, datos personales y empresariales en un mismo espacio de trabajo del agente, y sin puerta de aprobación en las acciones salientes.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Arquitectura:** Ollama o vLLM + modelo con llamadas a herramientas + entorno de agente + registro de auditoría + almacén RAG, todo en la infraestructura del responsable.',
          '**Flujos cubiertos:** recepción de documentos, triaje de correo, resumen de reuniones, informes de cumplimiento, procesamiento de facturas.',
          '**Fechas del AI Act leídas en EUR-Lex:** artículo 5 y capítulos I-II desde el 2 de febrero de 2025 (nuevas letras desde el 2 de diciembre de 2026); reglas de alto riesgo del anexo III desde el 2 de diciembre de 2027; anexo I desde el 2 de agosto de 2028 (Reglamento (UE) 2026/1744, artículo 113 modificado).',
          '**Lectura de PromptQuorum de las 5 plantillas:** ninguna figura en el anexo III por sí sola; cada una pasa a ser un uso del anexo III si se orienta a la contratación, la supervisión del rendimiento o la evaluación de solvencia de personas físicas.',
          '**EIPD:** el artículo 35, apartado 1 del GDPR la exige cuando el tratamiento probablemente entrañe un alto riesgo; el artículo 35, apartado 4 permite a las autoridades publicar listas. El artículo 26, apartado 9 del AI Act vincula ambos para los sistemas de alto riesgo.',
          '**Conservación de registros:** el artículo 26, apartado 6 del AI Act fija al menos seis meses para los registros de sistemas de alto riesgo bajo el control del responsable del despliegue, salvo disposición en contrario; la limitación del plazo de conservación (artículo 5, apartado 1, letra e del GDPR) se aplica a los registros con datos personales.',
          '**Tamaños que indica Ollama:** gemma4:31b 19-20 GB, glm-4.7-flash 19 GB en q4_K_M, qwen3:32b 20 GB, llama3.3:70b 43 GB, llama3.2:3b 2,0 GB (páginas de la biblioteca, leídas el 22 de diciembre de 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'Qué hacen los agentes de IA locales para los equipos empresariales',
        content:
          '**Un agente de IA local es un modelo con llamadas a herramientas que se ejecuta en la infraestructura propia del operador, con puertas de aprobación explícitas entre las acciones de lectura y de escritura.** No es un asistente de chat ni un automatizador de flujos determinista: el modelo decide qué herramienta llamar y con qué argumentos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Un agente de IA local es un modelo con llamadas a herramientas, una superficie de herramientas y una puerta de aprobación, todo en la infraestructura propia del operador.',
          },
          {
            type: 'plain-terms',
            text:
              'Un agente es un modelo que puede leer archivos, consultar una base de datos, redactar o enviar un correo o llamar a una API interna, con una persona que aprueba cada acción que escribe o envía. Operar usted mismo el modelo, las herramientas y el registro puede sacar a un proveedor de IA de la cadena en el paso de inferencia. Las obligaciones del GDPR sobre los datos y las del Reglamento de IA que dependen del uso siguen siendo suyas.',
          },
        ],
        items: [
          '**Definición:** modelo + superficie de herramientas (sistema de archivos, base de datos, correo, calendario, API interna) + puerta de aprobación por escritura = agente. El modelo propone; el entorno ejecuta; una persona aprueba todo lo que cambia un estado o sale de la red.',
          '**Diferencia con las herramientas de automatización.** n8n, Zapier y Make son automatizadores con disparadores y ramas explícitos. Un agente elige su siguiente herramienta en tiempo de ejecución. Use automatización cuando el camino es fijo y un agente cuando varía según la entrada.',
          '**Diferencia con un asistente de chat.** Un asistente de chat devuelve texto. Un agente puede leer un buzón, clasificar mensajes y poner borradores en cola, lo que crea otros riesgos: acciones no deseadas, acceso excesivo a datos e inyección de prompts a través del contenido que lee.',
          '**Lo que «local» puede y no puede cambiar.** Según la lectura de PromptQuorum del capítulo V y del artículo 28 del GDPR, un tratamiento que permanece dentro de los sistemas propios del responsable no implica, en ese paso, ni destinatario en un tercer país ni encargado de IA. Los proveedores de alojamiento, las copias de seguridad, el acceso de soporte, los canales de actualización y los componentes conectados a la nube son cuestiones aparte que conviene mapear.',
          '**Dónde encajan los agentes locales:** flujos que tratan datos personales (GDPR), datos de empleados (derechos del comité de empresa en Alemania), secretos de clientes de profesiones sujetas al § 203 StGB o datos empresariales confidenciales. Para datos solo públicos, un servicio alojado puede ser más sencillo; si resulta más barato depende del volumen y no se evalúa aquí.',
          'Para la capa de protocolo, véase [Conectar Ollama a bases de datos y APIs con MCP: configuración de agente local 2026](/es/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 plantillas de flujos de trabajo empresariales',
        content:
          '**Estas cinco plantillas describen usos empresariales habituales.** Cada una se presenta con disparador, herramientas, patrón de aprobación y las preguntas del AI Act y del GDPR que conviene resolver antes de la puesta en marcha. Las notas sobre el AI Act son la lectura de PromptQuorum del Reglamento (UE) 2024/1689, no una clasificación jurídica.',
        items: [
          '**1. Recepción y clasificación de documentos.** Disparador: PDF o escaneo en una carpeta vigilada. Herramientas: sistema de archivos (lectura), OCR si hace falta, clasificador, base de datos (escritura). Aprobación: automática para leer y clasificar; manual para enrutar cuando un documento nombra a una persona. AI Act: el considerando 53 cita la clasificación de documentos entrantes por categorías como ejemplo de tarea de procedimiento limitada en el sentido del artículo 6, apartado 3, pero esa excepción solo vale para sistemas del anexo III y nunca cuando el sistema elabora perfiles de personas físicas. GDPR: cribado de EIPD.',
          '**2. Triaje de correo con borradores de respuesta.** Disparador: nuevo mensaje en un buzón vigilado. Herramientas: IMAP o API Graph (solo lectura), clasificador, almacén de borradores (escritura). Aprobación: automática para clasificar y redactar; una persona envía. AI Act: el artículo 50, apartado 1 se refiere a sistemas destinados a interactuar directamente con personas físicas; los borradores que una persona revisa y envía no encajan de forma evidente, así que documente la lectura adoptada. GDPR: un buzón con datos de empleados o candidatos requiere cribado de EIPD y, en Alemania, la participación del comité de empresa.',
          '**3. Resumen de reuniones y extracción de acciones.** Disparador: transcripción en almacenamiento. Herramientas: sistema de archivos (lectura), resumidor, extractor, destino de salida (wiki o API de seguimiento). Aprobación: automática para el resumen; manual para los elementos publicados en sistemas externos. AI Act: no añada puntuaciones de sentimiento o emoción de los participantes; el artículo 5, apartado 1, letra f prohíbe los sistemas de IA que infieren emociones de personas físicas en el lugar de trabajo, salvo por motivos médicos o de seguridad. GDPR: resolver la base jurídica de la grabación y transcripción antes del tratamiento.',
          '**4. Generación de informes de cumplimiento.** Disparador: programación. Herramientas: base de datos (lectura), plantillas de informe, renderizador, notificación al revisor. Aprobación: automática para la extracción; manual para el informe publicado. AI Act: no es un uso del anexo III salvo que el informe evalúe a personas. GDPR: comprobar que los datos de origen tienen base jurídica y finalidad documentadas. Combínese con [salida estructurada y modo JSON](/es/prompt-engineering/structured-output-and-json-mode).',
          '**5. Procesamiento y validación de facturas.** Disparador: factura en el buzón de finanzas. Herramientas: sistema de archivos (lectura), OCR, ERP (lectura de pedido y proveedor), cola de excepciones (escritura). Aprobación: automática para extracción y conciliación; manual para discrepancias, proveedores nuevos e importes altos. AI Act: no es un uso del anexo III por sí solo. GDPR: las facturas pueden contener nombres y datos bancarios de personas físicas; se aplican las mismas reglas de minimización y conservación que a otros datos personales.',
          '**Patrón común:** las lecturas pueden aprobarse automáticamente; los pasos que cambian sistemas externos o afectan a derechos de personas necesitan a una persona. El registro de auditoría anota cada decisión.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Las 5 plantillas difieren en disparador y salida, pero comparten una regla: las lecturas pueden aprobarse automáticamente, las escrituras y los envíos requieren aprobación humana, y cada acción queda en un registro de solo adición.',
          },
          {
            type: 'plain-terms',
            text:
              'Elija una plantilla que corresponda a un flujo que ya hace a mano. Deje que el agente lea y clasifique o redacte, y ponga el resultado en cola para una persona antes de enviar o escribir nada. Antes de la puesta en marcha, anote qué uso del AI Act representa la plantilla y quién responde del cribado de EIPD.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Empiece con una plantilla. La recepción de documentos y el procesamiento de facturas tienen los límites de aprobación más claros (enrutar, pagar) y construyen el registro de auditoría y el control de acceso que las otras tres reutilizan.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'AI Act: fechas, roles y clases de riesgo',
        content:
          '**El Reglamento de IA (Reglamento (UE) 2024/1689) regula por el uso, no por dónde se ejecuta un modelo.** PromptQuorum leyó el texto del Diario Oficial del Reglamento y del Reglamento (UE) 2026/1744 en EUR-Lex el 22 de diciembre de 2026. Esto es información, no asesoramiento jurídico.',
        items: [
          '**Fechas tras el Reglamento (UE) 2026/1744.** Firmado el 8 de julio de 2026, publicado el 24 de julio de 2026, en vigor el tercer día tras su publicación. Artículo 113 modificado: los capítulos I y II se aplican desde el 2 de febrero de 2025 (las nuevas letras ba y bb y los apartados 1 bis y 1 ter del artículo 5 desde el 2 de diciembre de 2026); el capítulo III, secciones 1 a 3, se aplica desde el 2 de diciembre de 2027 a los sistemas clasificados de alto riesgo según el artículo 6, apartado 2 y el anexo III, y desde el 2 de agosto de 2028 al artículo 6, apartado 1 y el anexo I. Los proveedores de sistemas generativos comercializados antes del 2 de agosto de 2026 debían cumplir el artículo 50, apartado 2 antes del 2 de diciembre de 2026; ese plazo transitorio ya ha terminado.',
          '**Artículo 4, alfabetización en IA, en su versión modificada.** El artículo 4, apartado 1 modificado dispone, en esencia, que los proveedores y responsables del despliegue de sistemas de IA adoptarán medidas para favorecer el desarrollo de la alfabetización en IA. El texto original exigía medidas «para garantizar, en la mayor medida posible» un nivel suficiente de alfabetización en IA del personal.',
          '**Prácticas prohibidas (artículo 5).** Incluyen los sistemas de IA que infieren emociones de personas físicas en los ámbitos laboral y educativo, salvo por motivos médicos o de seguridad (artículo 5, apartado 1, letra f), y la puntuación social (letra c). Lea el propio artículo 5 al evaluar un uso.',
          '**Usos del anexo III relevantes para equipos empresariales.** Empleo: sistemas de IA destinados a la contratación o selección, a adoptar decisiones que afecten a las condiciones laborales, a asignar tareas según el comportamiento o rasgos personales, o a supervisar y evaluar el rendimiento y el comportamiento de personas en esas relaciones (punto 4). Servicios esenciales: evaluar la solvencia de personas físicas o establecer su puntuación crediticia, salvo la detección de fraude (punto 5, letra b).',
          '**Excepción del artículo 6, apartado 3.** Un sistema del anexo III no es de alto riesgo si no plantea un riesgo significativo de daño, incluso por no influir materialmente en el resultado de la toma de decisiones, por ejemplo en una tarea de procedimiento limitada o preparatoria. Siempre es de alto riesgo si elabora perfiles de personas físicas. El proveedor que invoca la excepción debe documentar su evaluación (artículo 6, apartado 4).',
          '**Transparencia (artículo 50).** Los proveedores deben diseñar los sistemas que interactúan directamente con personas físicas de modo que estas sean informadas, salvo que resulte evidente (apartado 1). Los responsables del despliegue de un texto publicado para informar al público sobre asuntos de interés público deben revelar que se generó artificialmente, salvo que el texto haya sido objeto de revisión humana o control editorial y una persona asuma la responsabilidad editorial (apartado 4). Un borrador interno que revisa un empleado es otra situación; PromptQuorum no halló en el artículo 50 ninguna frase que la cubra y recomienda documentar la lectura adoptada.',
          '**Proveedor o responsable del despliegue.** El artículo 3, punto 3 define al proveedor como quien desarrolla un sistema de IA, o lo hace desarrollar, y lo introduce en el mercado o lo pone en servicio con su propio nombre o marca; el artículo 3, punto 11 incluye en la «puesta en servicio» el suministro «para uso propio en la Unión». Una organización que monta su agente con componentes abiertos y lo usa internamente debería, por tanto, hacer evaluar su papel en lugar de suponer que solo es responsable del despliegue. Según el artículo 25, apartado 1, letra c, un responsable del despliegue pasa a ser proveedor de un sistema de alto riesgo si modifica la finalidad prevista de un sistema que no lo es de modo que pase a serlo.',
          '**Obligaciones de los responsables del despliegue de sistemas de alto riesgo (artículo 26, desde el 2 de diciembre de 2027 para el anexo III).** Incluyen la supervisión humana por personas competentes, el seguimiento, la conservación de los registros generados automáticamente bajo su control durante al menos seis meses (apartado 6), la información a los representantes de los trabajadores y a los trabajadores afectados antes del uso en el lugar de trabajo (apartado 7) y el uso de la información del proveedor para la EIPD, cuando proceda (apartado 9).',
          '**Evaluación de impacto relativa a los derechos fundamentales (artículo 27).** Antes de desplegar un sistema de alto riesgo del artículo 6, apartado 2, el artículo 27, apartado 1 exige una evaluación del impacto en los derechos fundamentales a los responsables del despliegue que sean organismos de derecho público o entidades privadas que presten servicios públicos, así como a los responsables del despliegue de los sistemas del anexo III, punto 5, letras b) y c) (solvencia y puntuación crediticia de personas físicas; evaluación de riesgos y fijación de precios en seguros de vida y de salud). Los sistemas del punto 2 del anexo III quedan excluidos. El artículo 27, apartado 4, en la redacción del Reglamento (UE) 2026/1744, permite remitirse a una EIPD del artículo 35 del GDPR o incluir sus partes pertinentes. PromptQuorum leyó el artículo 27 y el apartado sustituido en EUR-Lex el 22 de diciembre de 2026 y entiende el artículo 27 como parte de las disposiciones del capítulo III que se aplican a los sistemas del anexo III desde el 2 de diciembre de 2027. Si una organización concreta entra en el artículo 27 es una cuestión jurídica.',
          '**Nota sobre código abierto.** El artículo 2, apartado 12 dice que el Reglamento no se aplica a los sistemas de IA publicados con licencias libres y de código abierto, salvo que se comercialicen o pongan en servicio como sistemas de alto riesgo o entren en el artículo 5 o 50. Si una licencia concreta cumple ese criterio es una cuestión jurídica sobre esa licencia.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Estado del «Digital Omnibus» distinto sobre el GDPR (COM(2025) 837, procedimiento 2025/0360/COD): la página de procedimiento de EUR-Lex que PromptQuorum leyó el 22 de diciembre de 2026 enumeraba la propuesta de la Comisión del 19 de noviembre de 2025 y dictámenes de órganos consultivos, sin acto adoptado. Las normas propuestas allí no son derecho vigente. PromptQuorum no pudo leer la página de prensa del Consejo sobre su mandato (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'Los resúmenes publicados antes del 24 de julio de 2026 pueden mostrar las fechas anteriores. El texto del Diario Oficial del Reglamento (UE) 2026/1744 en EUR-Lex es la referencia para las fechas de esta sección.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'Controles GDPR para flujos de trabajo de agentes',
        content:
          '**La ejecución local puede eliminar a un proveedor de IA como encargado y una transferencia en el paso de inferencia; las obligaciones propias del responsable bajo el GDPR subsisten.** Seis controles cubren la mayoría de los flujos de agentes. Los números de artículo remiten al Reglamento (UE) 2016/679, leído en EUR-Lex el 22 de diciembre de 2026.',
        items: [
          '**1. Base jurídica (artículo 6) y categorías especiales (artículo 9).** Documente la base de cada flujo antes de desplegar. Las categorías especiales necesitan una condición del artículo 9 además de una base del artículo 6. Para datos de empleados en Alemania, véase la sección sobre el comité de empresa.',
          '**2. Principios (artículo 5, apartado 1).** Minimización (c): el agente solo debería ver los datos personales que la tarea necesita, así que filtre en la capa de recuperación. Limitación de la finalidad (b): un flujo creado para facturas no debería pasar sin avisar a evaluar al personal. Limitación del plazo de conservación (e): los prompts, salidas, vectores y registros con datos personales necesitan un plazo de conservación.',
          '**3. Seguridad del tratamiento (artículo 32).** Control de acceso, cifrado, parches, aislamiento de red y plan de incidentes. Con un modelo autoalojado, estas medidas recaen en el operador: gestión de vulnerabilidades, control de acceso, aislamiento de red y actualizaciones de seguridad. Trate el contenido que lee el agente como entrada no fiable; véase [inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security).',
          '**4. Registro de actividades y registro de auditoría.** El artículo 30 exige un registro de actividades de tratamiento. Un registro de agente debería recoger marca de tiempo, persona que lo inicia, persona que aprueba, identificador y versión del modelo, llamadas a herramientas con argumentos y referencia de la salida, en almacenamiento de solo adición con protección de integridad. Guardar el texto completo de los prompts junto a la identidad de una persona es una decisión de minimización; un registro que vincule redacciones a un empleado nombrado puede además activar derechos del comité de empresa en Alemania.',
          '**5. EIPD (artículo 35).** Necesaria antes del tratamiento cuando probablemente entrañe un alto riesgo (apartado 1); el apartado 3 cita, entre otros, la evaluación sistemática y exhaustiva de aspectos personales basada en un tratamiento automatizado en la que se basen decisiones, y el tratamiento a gran escala de categorías especiales. Las autoridades de control publican listas según el apartado 4. Que un agente de triaje de correo o de recepción la necesite depende de los datos y las decisiones; una nota de cribado es una prueba barata en ambos casos. Para el vínculo con el AI Act, véase el artículo 26, apartado 9.',
          '**6. Decisiones automatizadas (artículo 22).** El interesado tiene derecho a no ser objeto de una decisión basada únicamente en un tratamiento automatizado que produzca efectos jurídicos o le afecte significativamente de modo similar. En el asunto C-634/21 (7 de diciembre de 2023), el Tribunal de Justicia declaró que el establecimiento automatizado de un valor de probabilidad por una agencia de información crediticia es en sí una «decisión individual automatizada» cuando un tercero se basa en gran medida en ese valor para decidir sobre un contrato. Lectura de PromptQuorum: un paso de aprobación humana que solo confirma la salida del agente debería evaluarse a la luz de esa sentencia, sin presumir que saca el flujo del artículo 22.',
          '**Permisos, memoria y derechos de los interesados (BayLDA).** La autoridad bávara de protección de datos (BayLDA) publica en su página sobre IA indicaciones sobre los agentes de IA; PromptQuorum las leyó el 22 de diciembre de 2026. Según la lectura de PromptQuorum, la página indica que un agente solo debería acceder a los almacenes de datos y a las funciones que su tarea necesita, que su alcance de acceso debería fijarse antes del uso y que los permisos deberían limitarse técnicamente cuando sea posible, por ejemplo por almacén de datos, usuario, tarea o función. Para una memoria persistente menciona la finalidad, la duración y la reutilización, y señala que guardar información en la memoria de un agente no significa necesariamente que se use para entrenar el modelo. Los datos personales pueden estar en interacciones guardadas, memorias del agente, valoraciones generadas y registros, por lo que las solicitudes de acceso, rectificación y supresión deben poder alcanzar esos lugares. La página también indica que usar un agente no genera por sí solo una obligación de EIPD; depende del tratamiento concreto, y el resultado debería documentarse. Es la opinión publicada de una autoridad alemana, no una resolución judicial.',
          '**Seguimiento de la EIPD (artículo 36).** Si una EIPD indica que el tratamiento entrañaría un alto riesgo y el responsable no ha adoptado medidas para mitigarlo, el artículo 36, apartado 1 exige consultar a la autoridad de control antes del tratamiento. Según el artículo 36, apartado 2, la autoridad emite un asesoramiento por escrito en un plazo de hasta ocho semanas desde la recepción de la solicitud, ampliable en seis semanas. Si un cribado apunta en esa dirección, conviene prever ese tiempo de espera antes del lanzamiento. PromptQuorum no evaluó si algún flujo de trabajo de esta página llegaría a ese punto.',
          '**Modelos y datos personales.** El Comité Europeo de Protección de Datos adoptó el 18 de diciembre de 2024 el dictamen 28/2024 «sobre determinados aspectos de protección de datos relacionados con el tratamiento de datos personales en el contexto de los modelos de IA» (título en inglés: «on certain data protection aspects related to the processing of personal data in the context of AI models»). PromptQuorum leyó solo su título y fecha, no las conclusiones; léalo al evaluar la procedencia de los datos de entrenamiento de un modelo.',
          '**Normas sectoriales.** Las entidades financieras y los operadores de sectores NIS2 pueden tener obligaciones adicionales de riesgo TIC, por ejemplo con arreglo al [Reglamento (UE) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/spa) y a la [Directiva (UE) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/spa). PromptQuorum no leyó estos instrumentos para esta página.',
          'Para la arquitectura del lado de los datos, véase [RAG local para datos empresariales privados](/es/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'La ejecución local puede eliminar a un proveedor de IA como encargado y una transferencia en el paso de inferencia, mientras base jurídica, minimización, seguridad, registro y una posible EIPD siguen en manos del responsable.',
          },
          {
            type: 'plain-terms',
            text:
              'Pasar a local no apaga el GDPR. Puede acortar la lista de destinatarios. Siguen las preguntas sobre qué datos ve el agente, para qué, durante cuánto tiempo y con qué prueba, y el mismo registro de auditoría puede respaldar tanto el registro de actividades del GDPR como la documentación del AI Act.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'El artículo 35, apartado 1 dice que la evaluación se realiza «antes del tratamiento». Si un flujo toca datos de empleados, candidatos o categorías especiales, haga el cribado de EIPD en la fase de diseño.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'Alemania: codecisión del Consejo de Empresa y §203 StGB',
        content:
          '**El derecho alemán añade dos capas además del GDPR y del AI Act.** PromptQuorum leyó los textos legales en gesetze-im-internet.de y una resolución del Tribunal Federal de Trabajo el 22 de diciembre de 2026. Esto es información, no asesoramiento jurídico; las cuestiones laborales y penales requieren un abogado.',
        items: [
          '**Codeterminación, § 87, apartado 1, n.º 6 BetrVG.** El comité de empresa tiene derecho de codeterminación sobre «la introducción y el uso de dispositivos técnicos destinados a supervisar el comportamiento o el rendimiento de los trabajadores». En su resolución de 16 de julio de 2024 (1 ABR 16/23), el Tribunal Federal de Trabajo consideró un dispositivo «destinado» a la supervisión cuando es objetivamente idóneo para recoger información sobre el comportamiento o el rendimiento de los trabajadores; la intención del empleador no es decisiva. Que un agente concreto encaje depende de lo que registre y de lo identificables que sean los datos.',
          '**Información y consulta sobre IA, § 90, apartado 1, n.º 3 BetrVG.** El empleador debe informar a tiempo al comité de empresa sobre la planificación de procedimientos y procesos de trabajo, «incluido el uso de inteligencia artificial». Según el § 80, apartado 3 BetrVG, se considera necesario recurrir a un experto cuando el comité deba evaluar la introducción o el uso de inteligencia artificial; el § 95, apartado 2a BetrVG extiende las reglas sobre directrices de selección a los casos en que se use IA.',
          '**Consecuencia práctica.** Implique al comité antes de elegir el sistema, defina el alcance de los registros y su conservación en un acuerdo de empresa (Betriebsvereinbarung) y guárdelo con la documentación técnica. Un registro que empareje la redacción de los prompts con un empleado nombrado es el desencadenante más probable. PromptQuorum no encontró una resolución publicada sobre el efecto de la falta de acuerdo en un despliegue de IA y no hace ninguna afirmación al respecto.',
          '**§ 203 StGB.** El § 203, apartado 1 tipifica como delito que, entre otros, médicos, abogados, agentes de patentes, notarios, auditores y asesores fiscales revelen sin autorización un secreto de un cliente o paciente. El § 203, apartado 3 permite la revelación a otras personas que colaboran en su actividad profesional cuando es necesaria para usar sus servicios, y el § 203, apartado 4 prevé responsabilidad cuando el profesional no se aseguró de que otra persona colaboradora, que luego revela un secreto sin autorización, estuviera obligada al secreto. Los proveedores externos de TI e IA pueden quedar cubiertos si están debidamente obligados; si un servicio en la nube concreto cumple esa prueba es una cuestión jurídica. Ejecutar el agente en la infraestructura propia elimina esa cuestión en el paso del modelo; no elimina el deber de secreto en sí.',
          '**Austria y Suiza.** El § 121 StGB (Austria), leído en RIS el 22 de diciembre de 2026, cubre los secretos sobre el estado de salud de una persona en poder de las profesiones sanitarias y de la administración sanitaria, no de abogados ni auditores. PromptQuorum no leyó las disposiciones suizas y no hace ninguna afirmación sobre ellas.',
          '**Acuerdo de empresa: posible contenido.** Finalidad del sistema, campos registrados, plazo de conservación, derechos de evaluación del comité, posibilidad de desconexión, procedimiento ante cambios y control. Esta lista es la lista de comprobación de PromptQuorum, no un requisito legal.',
          'Para la capa común de control de acceso y auditoría, véase [RAG local para datos empresariales privados](/es/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Planifique la consulta al comité de empresa como tiempo de calendario, no de desarrollo. Describa flujos de datos, campos de registro, roles y conservación en un único documento que puedan leer el delegado de protección de datos, la seguridad informática y el comité.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'Elegir el modelo adecuado para agentes empresariales',
        content:
          '**Compruebe la capacidad de llamada a herramientas y la licencia antes del benchmark.** PromptQuorum leyó la página de la biblioteca de Ollama y la ficha del modelo en Hugging Face de cada modelo el 22 de diciembre de 2026. PromptQuorum no midió estos modelos para esta página; para resultados comparados, véase la comparativa de llamadas a herramientas enlazada abajo.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** Ollama indica 19-20 GB, una ventana de contexto de 256K y la capacidad tools. La ficha de Hugging Face de google/gemma-4-31B-it indica la licencia Apache-2.0.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** Ollama indica 19 GB en q4_K_M, una ventana de contexto de 198K y las capacidades tools y thinking. La ficha de Hugging Face de zai-org/GLM-4.7-Flash indica la licencia MIT.',
          '**Qwen3 32B (`qwen3:32b`).** Ollama indica 20 GB. La ficha de Hugging Face de Qwen/Qwen3-32B indica la licencia Apache-2.0.',
          '**Llama 3.3 70B (`llama3.3:70b`).** Ollama indica 43 GB. El modelo se publica bajo la licencia comunitaria Llama 3.3 (etiqueta de licencia llama3.3 en Hugging Face); lea las condiciones antes de un uso comercial.',
          '**Llama 3.2 3B (`llama3.2:3b`).** Ollama indica 2,0 GB. Se publica bajo la licencia comunitaria Llama 3.2 (etiqueta llama3.2). Los modelos pequeños cuestan menos de ejecutar; si 3B basta para el triaje de su buzón requiere un conjunto de prueba propio.',
          '**Mistral Large 3.** La ficha de Hugging Face de mistralai/Mistral-Large-3-675B-Instruct-2512 indica la licencia Apache-2.0; con 675.000 millones de parámetros en total, no es un modelo para un único equipo de trabajo. Si llama en cambio a la API alojada de Mistral, la arquitectura ya no es local: el centro de ayuda de Mistral indica alojamiento por defecto en la Unión Europea, un punto de acceso de EE. UU. opcional y, según la función, una transferencia temporal fuera de la UE a ubicaciones enumeradas en la pestaña «Subprocessors» de su Trust Center. Entonces se aplican un contrato de encargado según el artículo 28 y un análisis de la transferencia.',
          '**Evite elecciones sin validar.** Pruebe cualquier modelo con una muestra de sus propios documentos para detectar llamadas a herramientas mal formadas y argumentos erróneos antes de producción, y vuelva a probar tras cada cambio de modelo o de cuantización.',
          'Para datos comparativos, véase [Mejores modelos locales para llamadas a herramientas en 2026](/es/power-local-llm/best-local-models-tool-calling-2026); para dimensionar, véase la [guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Las páginas de la biblioteca de Ollama muestran tamaños y capacidades pero, en las de Gemma 4 y GLM-4.7 Flash que PromptQuorum leyó, ninguna licencia; las licencias de arriba proceden de las fichas de Hugging Face.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparativa de stacks de agentes para uso empresarial',
        content:
          '**Aquí se describen cuatro entornos de agentes.** Difieren en cómo funcionan las puertas de aprobación y en cuánto registro de auditoría construye usted mismo. Versiones, licencias y última actividad del proyecto se leyeron en las páginas de GitHub el 22 de diciembre de 2026.',
        columns: [
          'Runtime',
          'Configuración',
          'Puertas de aprobación',
          'Rastro de auditoría',
          'Mejor para',
        ],
        rows: [
          {
            Runtime: 'Cline (VS Code)',
            'Configuración': 'Extensión de VS Code',
            'Puertas de aprobación': 'Por llamada; interruptores por categoría',
            'Rastro de auditoría': 'Historial en la extensión; exportar',
            'Mejor para': 'Flujos cercanos al desarrollo, en el IDE',
          },
          {
            Runtime: 'Goose + MCP',
            'Configuración': 'Homebrew o script; config.yaml',
            'Puertas de aprobación': 'Manual Approval (por defecto: Autonomous)',
            'Rastro de auditoría': 'Construirlo o añadirlo',
            'Mejor para': 'Flujos CLI y sin interfaz',
          },
          {
            Runtime: 'n8n autoalojado + Ollama',
            'Configuración': 'Docker + nodos LLM de n8n',
            'Puertas de aprobación': 'Human-in-the-loop en llamadas',
            'Rastro de auditoría': 'Registro de ejecución de n8n',
            'Mejor para': 'Flujos de forma fija con pasos de modelo',
          },
          {
            Runtime: 'LangGraph + Ollama',
            'Configuración': 'Proyecto Python',
            'Puertas de aprobación': 'interrupt() con checkpointer',
            'Rastro de auditoría': 'Construido por usted',
            'Mejor para': 'Flujos de producción a medida',
          },
        ],
        items: [
          '**Cline.** Apache-2.0; última versión v4.1.30 del 16 de diciembre de 2026 (GitHub). Su documentación indica que la aprobación automática se evalúa por llamada a herramienta y ofrece interruptores por categoría y un modo YOLO que aprueba todo; afirma que Cline no usa una lista de permitidos fija. Deje desactivados los interruptores de envío y escritura.',
          '**Goose.** Apache-2.0; repositorio trasladado a aaif-goose/goose; última versión v1.64.0 del 17 de diciembre de 2026. Su documentación lista los modos de permisos Autonomous, Manual Approval, Smart Approval y Chat Only y señala como predeterminado Autonomous, que se ejecuta sin solicitudes de aprobación; elija Manual Approval para flujos empresariales. Las extensiones se configuran bajo la clave `extensions` de `~/.config/goose/config.yaml`.',
          '**n8n.** Código fuente disponible bajo la Sustainable Use License, que no es una licencia de código abierto; los archivos con `.ee.` en el nombre requieren una licencia Enterprise (LICENSE.md del repositorio de n8n). Última versión n8n@3.7.4 del 18 de diciembre de 2026. La documentación de n8n describe exigir aprobación humana antes de que un AI Agent ejecute una herramienta seleccionada, con canales como Slack, Teams y Gmail; compruebe que el canal de aprobación elegido mantenga los datos dentro de su perímetro.',
          '**LangGraph.** MIT; última versión 1.3.6 del 22 de diciembre de 2026. `interrupt()` de la documentación pausa una llamada a herramienta para su aprobación, con un checkpointer que conserva el estado.',
          '**Capa de servicio.** Ollama (MIT, v0.40.25 del 19 de diciembre de 2026) y vLLM (Apache-2.0, v0.35.0 del 8 de diciembre de 2026).',
          'Para una valoración de lo que funciona de forma fiable, véase [Agentes de IA locales en 2026: qué funciona de verdad (y qué sigue fallando)](/es/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Elija el entorno que elija, pruebe la propia puerta de aprobación: confirme que una acción de envío o escritura no puede ejecutarse antes de la aprobación y que el registro muestra quién la aprobó.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title:
          'Errores frecuentes al desplegar agentes locales en flujos de trabajo empresariales de la UE',
        items: [
          '**Error 1: sin cribado de EIPD.** El artículo 35, apartado 1 del GDPR sitúa la evaluación antes del tratamiento. Una nota breve de cribado deja constancia de por qué se requiere o no una EIPD.',
          '**Error 2: una dependencia de la nube dentro del stack «local».** OCR, embeddings, telemetría, canales de actualización, acceso de soporte o un modelo alojado de respaldo pueden enviar datos personales al exterior. Mapee cada flujo de datos y pruebe la salida de red, incluido lo que hace el agente cuando falla el modelo local.',
          '**Error 3: sin puerta de aprobación en escrituras y envíos.** El valor predeterminado de algunos entornos es actuar sin preguntar (por ejemplo, el modo Autonomous de Goose). Fije el modo de forma deliberada.',
          '**Error 4: mezclar datos personales y empresariales en un mismo espacio de trabajo.** Acote el directorio de trabajo, el almacén de vectores y las credenciales por flujo para poder demostrar la limitación de la finalidad.',
          '**Error 5: suponer que local significa seguro.** El operador pasa a ser responsable de los parches, el control de acceso y el aislamiento de red, y los agentes que leen contenido no fiable pueden ser dirigidos por él.',
          '**Error 6: reutilizar un registro para algo nuevo.** Usar los registros de agentes para evaluar a empleados es una nueva finalidad bajo el GDPR, puede ser un nuevo uso del anexo III (punto 4, letra b) y un asunto del comité de empresa.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Reglamento (UE) 2024/1689 (AI Act), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/spa) — leído el 22 de diciembre de 2026: artículos 2, 3, 4, 5, 6, 25, 26, 50, 113 y anexo III.',
          '[Reglamento (UE) 2026/1744 (Digital Omnibus sobre IA), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/spa) — leído el 22 de diciembre de 2026: artículos 4 y 113 modificados y la transición del artículo 50, apartado 2.',
          '[Reglamento (UE) 2016/679 (GDPR), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/spa) — leído el 22 de diciembre de 2026: artículos 5, 6, 22, 30, 32 y 35.',
          '[Tribunal de Justicia, C-634/21 (SCHUFA Holding), 7 de diciembre de 2023](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:62021CJ0634) — fallo sobre el artículo 22, apartado 1 del GDPR.',
          '[Página de procedimiento COM(2025) 837, EUR-Lex](https://eur-lex.europa.eu/legal-content/ES/HIS/?uri=CELEX:52025PC0837) — leída el 22 de diciembre de 2026: propuesta listada, ningún acto adoptado.',
          '[Dictamen 28/2024 del CEPD sobre modelos de IA](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — solo se leyeron el título y la fecha de adopción (18 de diciembre de 2024).',
          '[§ 87 BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html), [§ 90 BetrVG](https://www.gesetze-im-internet.de/betrvg/__90.html), [§ 80 BetrVG](https://www.gesetze-im-internet.de/betrvg/__80.html), [§ 95 BetrVG](https://www.gesetze-im-internet.de/betrvg/__95.html) y [§ 203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — leídos el 22 de diciembre de 2026.',
          '[Tribunal Federal de Trabajo, 1 ABR 16/23, 16 de julio de 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — criterio de idoneidad objetiva según el § 87, apartado 1, n.º 6 BetrVG.',
          '[§ 121 StGB (Austria), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — leído el 22 de diciembre de 2026.',
          '[Conferencia alemana de autoridades de protección de datos (DSK): orientaciones sobre IA y protección de datos](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — lista leída el 22 de diciembre de 2026: orientación de mayo de 2024, medidas técnicas y organizativas de junio de 2025, RAG de octubre de 2025.',
          '[Centro de ayuda de Mistral: dónde se almacenan los datos](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — leído el 22 de diciembre de 2026.',
          '[BayLDA, KI und Datenschutz (sección sobre agentes de IA)](https://www.lda.bayern.de/de/ki.html) — leído el 22 de diciembre de 2026; la página está en alemán y el resumen anterior es la lectura de PromptQuorum.',
          'Artículo 27 del Reglamento (UE) 2024/1689, la sustitución de su apartado 4 por el Reglamento (UE) 2026/1744 y artículo 36 del Reglamento (UE) 2016/679 — leídos el 22 de diciembre de 2026 en EUR-Lex mediante los tres enlaces anteriores.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama) y [vLLM](https://github.com/vllm-project/vllm) — versiones y licencias leídas el 22 de diciembre de 2026; documentación en docs.cline.bot, goose-docs.ai y docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — fuera del derecho de la UE y no vinculante; su estructura Govern, Map, Measure, Manage puede servir de lista de comprobación.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Son los agentes de IA locales conformes con el GDPR por defecto?',
            a:
              'No. Cuando el modelo, los servidores de herramientas y los datos permanecen en la infraestructura propia del responsable, en el paso de inferencia no hay un proveedor de IA como encargado ni una transferencia a un tercer país. Las obligaciones del responsable según el Reglamento (UE) 2016/679 subsisten: base jurídica (artículo 6), principios (artículo 5), registro (artículo 30), seguridad (artículo 32) y una EIPD cuando se aplique el artículo 35. Esto es información, no asesoramiento jurídico.',
          },
          {
            q:
              '¿Cuándo se aplican las reglas de alto riesgo del AI Act tras el Digital Omnibus de 2026?',
            a:
              'El Reglamento (UE) 2026/1744, publicado en el Diario Oficial el 24 de julio de 2026, modificó el artículo 113 del Reglamento (UE) 2024/1689: el capítulo III, secciones 1 a 3, se aplica desde el 2 de diciembre de 2027 a los sistemas de alto riesgo según el artículo 6, apartado 2 y el anexo III, y desde el 2 de agosto de 2028 al artículo 6, apartado 1 y el anexo I. Las prohibiciones del artículo 5 y el artículo 50 no forman parte de ese aplazamiento.',
          },
          {
            q: '¿Qué flujos de trabajo pueden ser de alto riesgo bajo el AI Act?',
            a:
              'El anexo III enumera los usos. Los que con más probabilidad afectan a equipos empresariales están en el ámbito del empleo (contratación o selección, decisiones sobre condiciones laborales, asignación de tareas según comportamiento o rasgos, supervisión y evaluación del rendimiento) y en la evaluación de solvencia de personas físicas. El artículo 6, apartado 3 prevé una excepción para algunas tareas limitadas o preparatorias, pero no cuando el sistema elabora perfiles de personas físicas. Lectura de PromptQuorum: las 5 plantillas de aquí no son, por sí solas, usos del anexo III.',
          },
          {
            q:
              '¿Es mi empresa proveedor o responsable del despliegue si construye su propio agente con componentes abiertos?',
            a:
              'Requiere una evaluación. El artículo 3, punto 3 define al proveedor como quien desarrolla un sistema de IA, o lo hace desarrollar, y lo introduce en el mercado o lo pone en servicio con su propio nombre o marca, y el artículo 3, punto 11 incluye en la puesta en servicio el suministro para uso propio en la Unión. El artículo 25, apartado 1, letra c hace de un responsable del despliegue el proveedor de un sistema de alto riesgo si cambia la finalidad prevista de un sistema que no lo es de modo que pase a serlo. Consulte a un jurista antes de apoyarse en la suposición de «solo responsable del despliegue».',
          },
          {
            q: '¿Necesito una EIPD para un agente de triaje de correo?',
            a:
              'Depende. El artículo 35, apartado 1 del GDPR la exige cuando el tratamiento probablemente entrañe un alto riesgo, y las autoridades de control publican listas según el artículo 35, apartado 4. Un buzón con datos de empleados, candidatos o categorías especiales alcanza ese umbral con más probabilidad que un buzón genérico info@. Una nota de cribado escrita muestra cómo se tomó la decisión.',
          },
          {
            q:
              '¿Debe participar el comité de empresa cuando un agente trata datos de empleados?',
            a:
              'En Alemania puede ser así. El § 87, apartado 1, n.º 6 BetrVG da al comité de empresa un derecho de codeterminación sobre dispositivos técnicos destinados a supervisar el comportamiento o el rendimiento de los trabajadores, y en la resolución 1 ABR 16/23 (16 de julio de 2024) el Tribunal Federal de Trabajo consideró decisiva la idoneidad objetiva para la supervisión. El § 90, apartado 1, n.º 3 BetrVG exige además información sobre el uso previsto de IA. Consulte a un abogado laboralista sobre su sistema.',
          },
          {
            q:
              '¿Puede un modelo en la nube formar parte de un flujo de agente local?',
            a:
              'Técnicamente sí, pero entonces el tratamiento ya no es local. Un proveedor de modelos alojado actuaría normalmente como encargado (artículo 28 del GDPR), y cualquier transferencia fuera de la UE necesita una base del capítulo V. El centro de ayuda de Mistral, por ejemplo, indica alojamiento en la UE por defecto, un punto de acceso de EE. UU. opcional y, según la función, una transferencia temporal fuera de la UE.',
          },
          {
            q: '¿Cuánto tiempo deben conservarse los registros de agentes?',
            a:
              'No hay un único plazo en el GDPR. El artículo 26, apartado 6 del AI Act fija al menos seis meses para los registros de sistemas de alto riesgo bajo el control del responsable del despliegue, salvo disposición en contrario. Los registros con datos personales deben cumplir además la limitación del plazo de conservación (artículo 5, apartado 1, letra e del GDPR). Las normas sectoriales o fiscales pueden exigir una conservación más larga de los documentos empresariales subyacentes; compruébelas por separado.',
          },
          {
            q: '¿Qué debo hacer sobre la alfabetización en IA?',
            a:
              'El artículo 4 del Reglamento (UE) 2024/1689, tal como lo sustituye el Reglamento (UE) 2026/1744, dispone que los proveedores y responsables del despliegue adopten medidas para favorecer el desarrollo de la alfabetización en IA. Conserve constancia de las medidas adoptadas, por ejemplo formación sobre inyección de prompts y sobre lo que el agente puede y no puede hacer.',
          },
          {
            q:
              '¿Necesito un contrato de encargado del tratamiento según el artículo 28 del GDPR con agentes de IA locales?',
            a:
              'Lectura de PromptQuorum: para el paso de inferencia no surge un contrato con un proveedor de IA cuando el modelo, los servidores de herramientas y los datos funcionan solo en la infraestructura propia del responsable y ningún proveedor externo trata datos personales. Si el alojamiento, la copia de seguridad o el soporte con acceso a datos necesitan un contrato conforme al artículo 28, apartado 3 del GDPR, debe evaluarse caso por caso. Conviene registrar a esos proveedores antes de llamar «local» al agente. No es asesoramiento jurídico.',
          },
          {
            q:
              '¿Se aplica la obligación de alfabetización en IA también a pequeñas y medianas empresas sin departamento de protección de datos?',
            a:
              'En el texto del artículo 4 del Reglamento (UE) 2024/1689 (leído el 22 de diciembre de 2026), PromptQuorum no encontró ningún umbral de tamaño; si existen exenciones para pequeñas y medianas empresas en otro lugar, PromptQuorum no lo ha examinado para esta página. Si hace falta una EIPD depende del artículo 35 del GDPR y no del tamaño de la empresa. Un asesoramiento externo en protección de datos puede documentar la evaluación previa.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[RAG local para datos empresariales privados](/es/power-local-llm/local-rag-for-private-business-data) — la arquitectura del lado de los datos y los controles de acceso de los que dependen estos agentes.',
          '[Conectar Ollama a bases de datos y APIs con MCP: configuración de agente local 2026](/es/power-local-llm/local-ai-agents-with-mcp) — la capa de protocolo para herramientas de sistema de archivos, base de datos, navegador y GitHub.',
          '[Agentes de IA locales en 2026: qué funciona de verdad (y qué sigue fallando)](/es/power-local-llm/autonomous-local-agents-actually-work) — notas de fiabilidad sobre entornos de agentes.',
          '[Sustituir Zapier por agentes de IA locales](/es/power-local-llm/replace-zapier-with-local-ai-agents) — plantillas de n8n y Ollama para flujos de forma fija.',
          '[Mejores modelos locales para llamadas a herramientas en 2026](/es/power-local-llm/best-local-models-tool-calling-2026) — comparativa de llamadas a herramientas para los modelos tratados aquí.',
          '[Lista de verificación de seguridad y privacidad de LLM locales](/es/local-llms/local-llm-security-privacy-checklist) — controles de seguridad para el hardware que ejecuta estos flujos.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-pt.webp',
    title:
      'Agentes de IA locais para fluxos de trabalho empresariais: guia de GDPR e EU AI Act 2026',
    seoTitle: 'Agentes de IA locais em empresas: GDPR e AI Act 2026',
    intro:
      'Quando o modelo, os servidores de ferramentas e os dados ficam na infraestrutura do controlador, duas questões do GDPR podem deixar de existir na etapa de inferência: um contrato de operador com um fornecedor de IA e uma transferência para um país terceiro. O próprio GDPR, o Regulamento de IA e, na Alemanha, a cogestão e os sigilos profissionais permanecem. Este guia descreve 5 modelos de fluxos de trabalho, onde podem incidir obrigações do Regulamento (UE) 2016/679 e do Regulamento (UE) 2024/1689 (alterado pelo Regulamento (UE) 2026/1744), e as licenças e versões das ferramentas e dos modelos que o PromptQuorum leu em 22 de dezembro de 2026. É informação, não aconselhamento jurídico.',
    metaDescription:
      'Agentes de IA locais para documentos, e-mails e relatórios na UE: obrigações do GDPR e datas do AI Act após o Reg. 2026/1744. Não é consultoria jurídica.',
    twitterDescription:
      'Agentes de IA locais em fluxos empresariais da UE: 5 modelos, obrigações do GDPR, datas do AI Act após o Regulamento (UE) 2026/1744. Não é aconselhamento jurídico.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'Equipes empresariais, encarregados de proteção de dados, responsáveis por conformidade e líderes de TI que implantam agentes de IA locais sob o GDPR, o Regulamento de IA e o direito trabalhista e profissional alemão; leitores no Brasil também encontram uma nota sobre a LGPD.',
    readTime: '15 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'agente de IA local',
    targetKeywords: [
      'agentes de ia locais',
      'agentes de ia locais gdpr',
      'agentes de ia locais lgpd',
      'eu ai act agentes empresariais',
      'llm local fluxos de trabalho empresariais',
      'agente de ia on-premise conformidade',
    ],
    leadAnswerBlock:
      '**Executar agentes de IA localmente pode eliminar o fornecedor de IA como operador e uma transferência internacional na inferência, mas obrigações do GDPR, do AI Act e de cogestão podem permanecer. Alto risco (anexo III): a partir de 2 de dezembro de 2027. Não é aconselhamento jurídico.**',
    quickAnswerTop: {
      pt: {
        question:
          'Os agentes de IA locais estão em conformidade com o GDPR em fluxos de trabalho empresariais?',
        answer:
          'Não por padrão. Quando o modelo, os servidores de ferramentas e os dados rodam na infraestrutura própria do controlador, na etapa de inferência não há fornecedor de IA atuando como operador nem transferência para país terceiro. As obrigações do controlador permanecem: base jurídica (artigo 6), princípios do artigo 5, segurança do tratamento (artigo 32), registro (artigo 30) e uma avaliação de impacto quando o artigo 35 se aplicar. O Regulamento de IA acrescenta uma segunda camada que depende do uso, não de onde o modelo roda. O Regulamento (UE) 2026/1744 adiou as regras de alto risco do anexo III para 2 de dezembro de 2027; as proibições do artigo 5 e as regras de transparência do artigo 50 não fazem parte desse adiamento. Este guia é informação, não aconselhamento jurídico.',
        bullets: [
          'A execução local muda quem é operador e para onde os dados fluem; não muda as obrigações do controlador sob o GDPR (artigos 5, 6, 30, 32, 35).',
          'As obrigações do Regulamento de IA dependem do uso. Usos do anexo III, como recrutamento ou monitoramento de desempenho, são de alto risco; essas regras valem a partir de 2 de dezembro de 2027 (Regulamento (UE) 2026/1744).',
          'Os artigos 4 (alfabetização em IA), 5 (práticas proibidas) e 50 (transparência) não foram adiados; o artigo 4 passou a exigir medidas para promover a alfabetização em IA.',
          'Na Alemanha, o § 87, nº 1, ponto 6 BetrVG pode dar ao conselho de empresa um direito de cogestão sobre um sistema capaz de monitorar comportamento ou desempenho; o § 203 StGB prevê responsabilidade penal para certas profissões que revelem segredos de clientes.',
          'O PromptQuorum leu os textos primários em 22 de dezembro de 2026; onde uma fonte não pôde ser lida, o texto informa.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'Principais destaques',
        anchor: '#key-takeaways',
      },
      {
        label: 'Fatos rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'O que os agentes de IA locais fazem para equipes empresariais',
        anchor: '#what-agents-do',
      },
      {
        label: '5 modelos de fluxos de trabalho empresariais',
        anchor: '#workflow-templates',
      },
      {
        label: 'AI Act: datas, papéis e classes de risco',
        anchor: '#ai-act',
      },
      {
        label: 'Controles do GDPR para fluxos de trabalho de agentes',
        anchor: '#gdpr-controls',
      },
      {
        label: 'Alemanha: conselho de empresa e §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'Escolher o modelo certo',
        anchor: '#model-pick',
      },
      {
        label: 'Comparativo de stacks de agentes',
        anchor: '#stack-comparison',
      },
      {
        label: 'Erros frequentes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**A execução local muda o fluxo de dados, não as obrigações do controlador.** Na inferência local, não há operador de IA nem transferência para país terceiro. Base jurídica, minimização, segurança, registro e, se o artigo 35 se aplicar, uma avaliação de impacto permanecem.',
          '**5 modelos de fluxos de trabalho cobrem usos comuns:** recebimento e classificação de documentos, triagem de e-mails com rascunhos de resposta, resumo de reuniões e extração de ações, geração de relatórios de conformidade, processamento de faturas com conciliação de pedidos.',
          '**As datas do AI Act mudaram em 2026.** O Regulamento (UE) 2026/1744 (publicado em 24 de julho de 2026) adiou as regras de alto risco do anexo III para 2 de dezembro de 2027 e as do anexo I para 2 de agosto de 2028. As proibições do artigo 5, a transparência do artigo 50 e a alfabetização em IA do artigo 4 não foram adiadas.',
          '**A classe de risco acompanha o uso.** O mesmo stack de agentes pode ser uma ferramenta empresarial geral ou, se apontado para recrutamento, monitoramento de desempenho ou avaliação de crédito de pessoas físicas, um uso do anexo III. Mudar a finalidade pode tornar o operador um fornecedor (artigo 25, nº 1, alínea c).',
          '**A Alemanha acrescenta duas camadas:** a cogestão do conselho de empresa (§ 87, nº 1, ponto 6 BetrVG; § 90 BetrVG sobre informação acerca do planejamento de IA) e os sigilos profissionais (§ 203 StGB), incluindo suas regras sobre «outras pessoas colaboradoras».',
          '**Stack de referência:** Ollama ou vLLM servindo um modelo com chamada de ferramentas, um ambiente de agente com aprovação humana para gravações e envios (Cline, Goose no modo Manual Approval, n8n human-in-the-loop ou interrupções do LangGraph) e um registro de auditoria somente de acréscimo.',
          '**Três falhas comuns:** sem triagem de avaliação de impacto, dados pessoais e empresariais no mesmo espaço de trabalho do agente e sem portão de aprovação nas ações de saída.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Arquitetura:** Ollama ou vLLM + modelo com chamada de ferramentas + ambiente de agente + registro de auditoria + repositório RAG, tudo na infraestrutura do controlador.',
          '**Fluxos cobertos:** recebimento de documentos, triagem de e-mails, resumo de reuniões, relatórios de conformidade, processamento de faturas.',
          '**Datas do AI Act lidas na EUR-Lex:** artigo 5 e capítulos I-II desde 2 de fevereiro de 2025 (novas alíneas a partir de 2 de dezembro de 2026); regras de alto risco do anexo III a partir de 2 de dezembro de 2027; anexo I a partir de 2 de agosto de 2028 (Regulamento (UE) 2026/1744, artigo 113 alterado).',
          '**Leitura do PromptQuorum dos 5 modelos:** nenhum consta do anexo III por si só; cada um passa a ser um uso do anexo III se apontado para recrutamento, monitoramento de desempenho ou avaliação de crédito de pessoas físicas.',
          '**Avaliação de impacto (DPIA):** o artigo 35, nº 1 do GDPR a exige quando o tratamento for suscetível de implicar um risco elevado; o artigo 35, nº 4 permite que as autoridades publiquem listas. O artigo 26, nº 9 do AI Act liga os dois para sistemas de alto risco.',
          '**Retenção de registros:** o artigo 26, nº 6 do AI Act prevê pelo menos seis meses para os registros de sistemas de alto risco sob controle do responsável pela implantação, salvo disposição em contrário; a limitação da conservação (artigo 5, nº 1, alínea e do GDPR) vale para registros com dados pessoais.',
          '**Tamanhos informados pelo Ollama:** gemma4:31b 19-20 GB, glm-4.7-flash 19 GB em q4_K_M, qwen3:32b 20 GB, llama3.3:70b 43 GB, llama3.2:3b 2,0 GB (páginas da biblioteca, lidas em 22 de dezembro de 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'O que os agentes de IA locais fazem para equipes empresariais',
        content:
          '**Um agente de IA local é um modelo com chamada de ferramentas rodando na infraestrutura própria do operador, com portões de aprovação explícitos entre ações de leitura e de gravação.** Não é um assistente de chat nem um automatizador de fluxos determinístico: o modelo decide qual ferramenta chamar e com quais argumentos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Um agente de IA local é um modelo com chamada de ferramentas, uma superfície de ferramentas e um portão de aprovação, tudo na infraestrutura própria do operador.',
          },
          {
            type: 'plain-terms',
            text:
              'Um agente é um modelo que pode ler arquivos, consultar um banco de dados, redigir ou enviar um e-mail ou chamar uma API interna, com uma pessoa aprovando cada ação que grava ou envia. Operar você mesmo o modelo, as ferramentas e o registro pode tirar um fornecedor de IA da cadeia na etapa de inferência. As obrigações do GDPR sobre os dados e as do Regulamento de IA que dependem do uso continuam com você.',
          },
        ],
        items: [
          '**Definição:** modelo + superfície de ferramentas (sistema de arquivos, banco de dados, e-mail, agenda, API interna) + portão de aprovação por gravação = agente. O modelo propõe; o ambiente executa; uma pessoa aprova tudo que altera um estado ou sai da rede.',
          '**Diferença para ferramentas de automação.** n8n, Zapier e Make são automatizadores de fluxo com gatilhos e ramificações explícitos. Um agente escolhe sua próxima ferramenta em tempo de execução. Use automação quando o caminho é fixo e um agente quando ele varia a cada entrada.',
          '**Diferença para um assistente de chat.** Um assistente de chat devolve texto. Um agente pode ler uma caixa de entrada, classificar mensagens e enfileirar rascunhos, o que cria outros riscos: ações não intencionais, acesso excessivo a dados e injeção de prompt pelo conteúdo que lê.',
          '**O que «local» pode e não pode mudar.** Na leitura do PromptQuorum do capítulo V e do artigo 28 do GDPR, um tratamento que permanece nos sistemas do próprio controlador não envolve, nessa etapa, destinatário em país terceiro nem operador de IA. Provedores de hospedagem, backups, acesso de suporte, canais de atualização e componentes conectados à nuvem são questões separadas a mapear.',
          '**Onde agentes locais se encaixam:** fluxos que tratam dados pessoais (GDPR), dados de empregados (direitos do conselho de empresa na Alemanha), segredos de clientes de profissões sujeitas ao § 203 StGB ou dados empresariais confidenciais. Para dados apenas públicos, um serviço hospedado pode ser mais simples; se é mais barato depende do volume e não é avaliado aqui.',
          'Para a camada de protocolo, veja [Conectar o Ollama a bancos de dados e APIs com MCP: configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 modelos de fluxos de trabalho empresariais',
        content:
          '**Estes cinco modelos descrevem usos empresariais comuns.** Cada um é apresentado com gatilho, ferramentas, padrão de aprovação e as questões do AI Act e do GDPR a resolver antes de entrar em produção. As notas sobre o AI Act são a leitura do PromptQuorum do Regulamento (UE) 2024/1689, não uma classificação jurídica.',
        items: [
          '**1. Recebimento e classificação de documentos.** Gatilho: PDF ou digitalização em uma pasta monitorada. Ferramentas: sistema de arquivos (leitura), OCR se necessário, classificador, banco de dados (gravação). Aprovação: automática para ler e classificar; manual para encaminhar quando um documento cita uma pessoa. AI Act: o considerando 53 cita a classificação de documentos recebidos em categorias como exemplo de tarefa processual restrita no sentido do artigo 6, nº 3, mas essa derrogação vale apenas para sistemas do anexo III e nunca quando o sistema cria perfis de pessoas físicas. GDPR: triagem de avaliação de impacto.',
          '**2. Triagem de e-mails com rascunhos de resposta.** Gatilho: nova mensagem em uma caixa monitorada. Ferramentas: IMAP ou API Graph (somente leitura), classificador, repositório de rascunhos (gravação). Aprovação: automática para classificar e redigir; uma pessoa envia. AI Act: o artigo 50, nº 1 trata de sistemas destinados a interagir diretamente com pessoas físicas; rascunhos que uma pessoa revisa e envia não se enquadram de forma óbvia, então documente a leitura adotada. GDPR: uma caixa com dados de empregados ou candidatos exige triagem de avaliação de impacto e, na Alemanha, o envolvimento do conselho de empresa.',
          '**3. Resumo de reuniões e extração de ações.** Gatilho: transcrição no armazenamento. Ferramentas: sistema de arquivos (leitura), resumidor, extrator, destino de saída (wiki ou API de acompanhamento). Aprovação: automática para o resumo; manual para itens publicados em sistemas externos. AI Act: não acrescente pontuação de sentimento ou emoção dos participantes; o artigo 5, nº 1, alínea f proíbe sistemas de IA que inferem emoções de pessoas físicas no local de trabalho, salvo por razões médicas ou de segurança. GDPR: resolver a base jurídica da gravação e da transcrição antes do tratamento.',
          '**4. Geração de relatórios de conformidade.** Gatilho: agendamento. Ferramentas: banco de dados (leitura), modelos de relatório, renderizador, notificação ao revisor. Aprovação: automática para a extração; manual para o relatório publicado. AI Act: não é um uso do anexo III, a menos que o relatório avalie indivíduos. GDPR: verificar se os dados de origem têm base jurídica e finalidade documentadas. Combine com [saída estruturada e modo JSON](/pt/prompt-engineering/structured-output-and-json-mode).',
          '**5. Processamento e validação de faturas.** Gatilho: fatura na caixa do financeiro. Ferramentas: sistema de arquivos (leitura), OCR, ERP (leitura de pedido e fornecedor), fila de exceções (gravação). Aprovação: automática para extração e conciliação; manual para divergências, fornecedores novos e valores altos. AI Act: não é um uso do anexo III por si só. GDPR: faturas podem conter nomes e dados bancários de pessoas físicas; valem as mesmas regras de minimização e retenção de outros dados pessoais.',
          '**Padrão comum:** leituras podem ser aprovadas automaticamente; etapas que alteram sistemas externos ou afetam direitos de pessoas precisam de uma pessoa. O registro de auditoria anota cada decisão.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Os 5 modelos diferem em gatilho e saída, mas seguem uma regra: leituras podem ser aprovadas automaticamente, gravações e envios exigem aprovação humana, e toda ação entra em um registro somente de acréscimo.',
          },
          {
            type: 'plain-terms',
            text:
              'Escolha um modelo que corresponda a um fluxo que você já faz à mão. Deixe o agente ler e classificar ou redigir e enfileire o resultado para uma pessoa antes de enviar ou gravar qualquer coisa. Antes de entrar em produção, anote qual uso do AI Act o modelo representa e quem responde pela triagem de avaliação de impacto.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Comece com um modelo. Recebimento de documentos e processamento de faturas têm os limites de aprovação mais claros (encaminhar, pagar) e constroem o registro de auditoria e o controle de acesso que os outros três reutilizam.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'AI Act: datas, papéis e classes de risco',
        content:
          '**O Regulamento de IA (Regulamento (UE) 2024/1689) regula pelo uso, não por onde um modelo roda.** O PromptQuorum leu o texto do Jornal Oficial do Regulamento e do Regulamento (UE) 2026/1744 na EUR-Lex em 22 de dezembro de 2026. Isto é informação, não aconselhamento jurídico.',
        items: [
          '**Datas após o Regulamento (UE) 2026/1744.** Assinado em 8 de julho de 2026, publicado em 24 de julho de 2026, em vigor no terceiro dia após a publicação. Artigo 113 alterado: os capítulos I e II valem desde 2 de fevereiro de 2025 (as novas alíneas ba e bb e os nºs 1-A e 1-B do artigo 5 a partir de 2 de dezembro de 2026); o capítulo III, seções 1 a 3, vale a partir de 2 de dezembro de 2027 para sistemas classificados como de alto risco conforme o artigo 6, nº 2 e o anexo III, e a partir de 2 de agosto de 2028 para o artigo 6, nº 1 e o anexo I. Fornecedores de sistemas generativos colocados no mercado antes de 2 de agosto de 2026 deviam cumprir o artigo 50, nº 2 até 2 de dezembro de 2026; esse prazo de transição terminou.',
          '**Artigo 4, alfabetização em IA, na versão alterada.** O artigo 4, nº 1 alterado dispõe, em essência, que fornecedores e responsáveis pela implantação de sistemas de IA tomam medidas para promover o desenvolvimento da alfabetização em IA. O texto original exigia medidas «para assegurar, na medida do possível» um nível suficiente de alfabetização em IA do pessoal.',
          '**Práticas proibidas (artigo 5).** Incluem sistemas de IA que inferem emoções de pessoas físicas no local de trabalho e em instituições de ensino, salvo por razões médicas ou de segurança (artigo 5, nº 1, alínea f), e a pontuação social (alínea c). Leia o próprio artigo 5 ao avaliar um uso.',
          '**Usos do anexo III relevantes para equipes empresariais.** Emprego: sistemas de IA destinados a recrutamento ou seleção, a tomar decisões que afetem as condições de trabalho, a atribuir tarefas com base em comportamento ou traços pessoais, ou a monitorar e avaliar o desempenho e o comportamento de pessoas nessas relações (ponto 4). Serviços essenciais: avaliar a solvabilidade de pessoas físicas ou estabelecer sua pontuação de crédito, exceto detecção de fraude (ponto 5, alínea b).',
          '**Derrogação do artigo 6, nº 3.** Um sistema do anexo III não é de alto risco se não representar risco significativo de dano, inclusive por não influenciar materialmente o resultado da tomada de decisão, por exemplo numa tarefa processual restrita ou preparatória. É sempre de alto risco se criar perfis de pessoas físicas. O fornecedor que invoca a derrogação deve documentar a avaliação (artigo 6, nº 4).',
          '**Transparência (artigo 50).** Os fornecedores devem projetar os sistemas que interagem diretamente com pessoas físicas de modo que elas sejam informadas, salvo se for óbvio (nº 1). Os responsáveis pela implantação de um texto publicado para informar o público sobre assuntos de interesse público devem divulgar que foi gerado artificialmente, salvo se o texto tiver passado por revisão humana ou controle editorial e uma pessoa assumir a responsabilidade editorial (nº 4). Um rascunho interno revisado por um empregado é outra situação; o PromptQuorum não encontrou no artigo 50 nenhuma frase que a cubra e recomenda documentar a leitura adotada.',
          '**Fornecedor ou responsável pela implantação.** O artigo 3, ponto 3 define o fornecedor como quem desenvolve um sistema de IA, ou o manda desenvolver, e o coloca no mercado ou o põe em serviço sob o próprio nome ou marca; o artigo 3, ponto 11 inclui na «colocação em serviço» o fornecimento «para uso próprio na União». Uma organização que monta seu agente com componentes abertos e o usa internamente deveria, portanto, avaliar seu papel em vez de supor que é apenas responsável pela implantação. Pelo artigo 25, nº 1, alínea c, um responsável pela implantação torna-se fornecedor de um sistema de alto risco se alterar a finalidade prevista de um sistema que não o é de modo que passe a sê-lo.',
          '**Obrigações dos responsáveis pela implantação de sistemas de alto risco (artigo 26, a partir de 2 de dezembro de 2027 para o anexo III).** Incluem supervisão humana por pessoas competentes, monitoramento, conservação dos registros gerados automaticamente sob seu controle por pelo menos seis meses (nº 6), informação aos representantes dos trabalhadores e aos trabalhadores afetados antes do uso no local de trabalho (nº 7) e uso das informações do fornecedor para a avaliação de impacto, quando aplicável (nº 9).',
          '**Avaliação de impacto sobre os direitos fundamentais (artigo 27).** Antes de implantar um sistema de alto risco do artigo 6, nº 2, o artigo 27, nº 1 exige uma avaliação do impacto nos direitos fundamentais dos responsáveis pela implantação que sejam organismos de direito público ou entidades privadas que prestem serviços públicos, e dos responsáveis pela implantação dos sistemas do anexo III, ponto 5, alíneas b) e c) (solvabilidade e pontuação de crédito de pessoas físicas; avaliação de risco e fixação de preços em seguros de vida e de saúde). Os sistemas do ponto 2 do anexo III ficam excluídos. O artigo 27, nº 4, na redação do Regulamento (UE) 2026/1744, permite remeter a uma avaliação de impacto do artigo 35 do GDPR ou incluir as suas partes pertinentes. O PromptQuorum leu o artigo 27 e o número substituído no EUR-Lex em 22 de dezembro de 2026 e entende o artigo 27 como parte das disposições do capítulo III que se aplicam aos sistemas do anexo III a partir de 2 de dezembro de 2027. Saber se uma organização concreta se enquadra no artigo 27 é uma questão jurídica.',
          '**Nota sobre código aberto.** O artigo 2, nº 12 diz que o Regulamento não se aplica a sistemas de IA divulgados sob licenças livres e de código aberto, salvo se forem colocados no mercado ou em serviço como sistemas de alto risco ou se enquadrarem no artigo 5 ou 50. Se uma licença específica atende a esse critério é uma questão jurídica sobre essa licença.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Situação do «Digital Omnibus» separado sobre o GDPR (COM(2025) 837, procedimento 2025/0360/COD): a página de procedimento da EUR-Lex que o PromptQuorum leu em 22 de dezembro de 2026 listava a proposta da Comissão de 19 de novembro de 2025 e pareceres de órgãos consultivos, sem ato adotado. As regras propostas ali não são direito em vigor. O PromptQuorum não conseguiu ler a página de imprensa do Conselho sobre o seu mandato (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'Resumos publicados antes de 24 de julho de 2026 podem mostrar as datas anteriores. O texto do Jornal Oficial do Regulamento (UE) 2026/1744 na EUR-Lex é a referência para as datas desta seção.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'Controles do GDPR para fluxos de trabalho de agentes',
        content:
          '**A execução local pode eliminar um fornecedor de IA como operador e uma transferência na etapa de inferência; as obrigações próprias do controlador sob o GDPR permanecem.** Seis controles cobrem a maioria dos fluxos de agentes. Os números de artigo referem-se ao Regulamento (UE) 2016/679, lido na EUR-Lex em 22 de dezembro de 2026.',
        items: [
          '**1. Base jurídica (artigo 6) e categorias especiais (artigo 9).** Documente a base de cada fluxo antes da implantação. Categorias especiais exigem uma condição do artigo 9 além de uma base do artigo 6. Para dados de empregados na Alemanha, veja a seção sobre o conselho de empresa.',
          '**2. Princípios (artigo 5, nº 1).** Minimização (c): o agente só deveria ver os dados pessoais de que a tarefa precisa, então filtre na camada de recuperação. Limitação da finalidade (b): um fluxo criado para faturas não deveria passar silenciosamente a avaliar pessoal. Limitação da conservação (e): prompts, saídas, vetores e registros com dados pessoais precisam de prazo de retenção.',
          '**3. Segurança do tratamento (artigo 32).** Controle de acesso, criptografia, correções, isolamento de rede e plano de incidentes. Num modelo autohospedado, essas medidas recaem sobre o operador: gestão de vulnerabilidades, controle de acesso, isolamento de rede e atualizações de segurança. Trate o conteúdo que o agente lê como entrada não confiável; veja [injeção de prompt e segurança](/pt/prompt-engineering/prompt-injection-and-security).',
          '**4. Registro de atividades e registro de auditoria.** O artigo 30 exige um registro das atividades de tratamento. Um registro de agente deveria guardar carimbo de data e hora, pessoa que iniciou, pessoa que aprovou, identificador e versão do modelo, chamadas de ferramentas com argumentos e referência da saída, em armazenamento somente de acréscimo com proteção de integridade. Guardar o texto completo dos prompts ao lado da identidade de uma pessoa é uma decisão de minimização; um registro que vincule formulações a um empregado nomeado também pode acionar direitos do conselho de empresa na Alemanha.',
          '**5. Avaliação de impacto (artigo 35).** Necessária antes do tratamento quando este for suscetível de implicar um risco elevado (nº 1); o nº 3 cita, entre outros, a avaliação sistemática e exaustiva de aspectos pessoais baseada em tratamento automatizado em que se fundamentem decisões, e o tratamento em grande escala de categorias especiais. As autoridades de controle publicam listas conforme o nº 4. Se um agente de triagem de e-mails ou de recebimento precisa dela depende dos dados e das decisões; uma nota de triagem é uma prova barata nos dois casos. Para a ligação com o AI Act, veja o artigo 26, nº 9.',
          '**6. Decisões automatizadas (artigo 22).** O titular tem o direito de não ficar sujeito a uma decisão tomada exclusivamente com base em tratamento automatizado que produza efeitos jurídicos ou o afete significativamente de forma similar. No processo C-634/21 (7 de dezembro de 2023), o Tribunal de Justiça decidiu que o estabelecimento automatizado de um valor de probabilidade por uma agência de informações de crédito é em si uma «decisão individual automatizada» quando um terceiro se baseia fortemente nesse valor para decidir sobre um contrato. Leitura do PromptQuorum: uma etapa de aprovação humana que apenas confirma a saída do agente deve ser avaliada à luz desse acórdão, sem presumir que ela tira o fluxo do artigo 22.',
          '**Permissões, memória e direitos dos titulares (BayLDA).** A autoridade bávara de proteção de dados (BayLDA) publica na sua página sobre IA orientações sobre agentes de IA; o PromptQuorum as leu em 22 de dezembro de 2026. Na leitura do PromptQuorum, a página diz que um agente deve acessar apenas os repositórios de dados e as funções de que a tarefa precisa, que o escopo de acesso deve ser definido antes do uso e que as permissões devem ser limitadas tecnicamente quando possível, por exemplo por repositório de dados, usuário, tarefa ou função. Para uma memória persistente, aponta a finalidade, a duração e a reutilização, e observa que guardar informações na memória de um agente não significa necessariamente que elas sejam usadas para treinar o modelo. Dados pessoais podem estar em interações armazenadas, memórias do agente, avaliações geradas e registros; por isso, pedidos de acesso, retificação e eliminação precisam conseguir alcançar esses locais. A página também diz que usar um agente não cria, por si só, a obrigação de fazer uma avaliação de impacto; isso depende do tratamento concreto, e o resultado deve ser documentado. É a opinião publicada de uma autoridade alemã, não uma decisão judicial.',
          '**Desdobramento da avaliação de impacto (artigo 36).** Se uma avaliação de impacto indicar que o tratamento implicaria um risco elevado e o controlador não tiver tomado medidas para mitigá-lo, o artigo 36, nº 1 exige consultar a autoridade de controle antes do tratamento. Segundo o artigo 36, nº 2, a autoridade dá um parecer por escrito em até oito semanas após receber o pedido, prorrogáveis por seis semanas. Se uma triagem apontar nessa direção, é preciso prever esse tempo de espera antes do lançamento. O PromptQuorum não avaliou se algum fluxo de trabalho desta página chegaria a esse ponto.',
          '**Modelos e dados pessoais.** O Comitê Europeu para a Proteção de Dados adotou em 18 de dezembro de 2024 o parecer 28/2024 «sobre certos aspectos de proteção de dados relacionados ao tratamento de dados pessoais no contexto de modelos de IA» (título em inglês: «on certain data protection aspects related to the processing of personal data in the context of AI models»). O PromptQuorum leu apenas o título e a data, não as conclusões; leia-o ao avaliar a origem dos dados de treinamento de um modelo.',
          '**Normas setoriais.** Entidades financeiras e operadores de setores NIS2 podem ter obrigações adicionais de risco de TIC, por exemplo nos termos do [Regulamento (UE) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/por) e da [Diretiva (UE) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/por). O PromptQuorum não leu esses instrumentos para esta página.',
          '**LGPD no Brasil.** Quem trata dados no Brasil está sujeito à LGPD (Lei nº 13.709/2018), um regime distinto do GDPR, supervisionado pela [ANPD](https://www.gov.br/anpd/pt-br). O PromptQuorum não analisou a LGPD para esta página; as obrigações descritas aqui referem-se ao GDPR.',
          'Para a arquitetura do lado dos dados, veja [RAG local para dados empresariais privados](/pt/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'A execução local pode eliminar um fornecedor de IA como operador e uma transferência na etapa de inferência, enquanto base jurídica, minimização, segurança, registro e eventual avaliação de impacto continuam com o controlador.',
          },
          {
            type: 'plain-terms',
            text:
              'Passar para o local não desliga o GDPR. Pode encurtar a lista de destinatários. As perguntas sobre quais dados o agente vê, para quê, por quanto tempo e com que prova permanecem, e o mesmo registro de auditoria pode apoiar tanto o registro de atividades do GDPR quanto a documentação do AI Act.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'O artigo 35, nº 1 diz que a avaliação é feita «antes do tratamento». Se um fluxo tocar dados de empregados, candidatos ou categorias especiais, faça a triagem de avaliação de impacto na fase de projeto.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'Alemanha: cogestão do conselho de empresa e §203 StGB',
        content:
          '**O direito alemão acrescenta duas camadas além do GDPR e do AI Act.** O PromptQuorum leu os textos legais em gesetze-im-internet.de e uma decisão do Tribunal Federal do Trabalho em 22 de dezembro de 2026. Isto é informação, não aconselhamento jurídico; questões trabalhistas e penais exigem um advogado.',
        items: [
          '**Cogestão, § 87, nº 1, ponto 6 BetrVG.** O conselho de empresa tem direito de cogestão sobre «a introdução e o uso de dispositivos técnicos destinados a monitorar o comportamento ou o desempenho dos empregados». Na decisão de 16 de julho de 2024 (1 ABR 16/23), o Tribunal Federal do Trabalho tratou um dispositivo como «destinado» ao monitoramento quando é objetivamente apto a coletar informações sobre comportamento ou desempenho dos empregados; a intenção do empregador não é decisiva. Se um agente específico se enquadra depende do que ele registra e de quão identificáveis são os dados.',
          '**Informação e consulta sobre IA, § 90, nº 1, ponto 3 BetrVG.** O empregador deve informar o conselho de empresa a tempo sobre o planejamento de procedimentos e fluxos de trabalho, «incluindo o uso de inteligência artificial». Segundo o § 80, nº 3 BetrVG, a consulta a um perito é considerada necessária quando o conselho precisa avaliar a introdução ou o uso de inteligência artificial; o § 95, nº 2a BetrVG estende as regras sobre diretrizes de seleção aos casos em que se usa IA.',
          '**Consequência prática.** Envolva o conselho antes de escolher o sistema, defina o escopo dos registros e sua retenção em um acordo de empresa (Betriebsvereinbarung) e guarde-o com a documentação técnica. Um registro que associe a redação dos prompts a um empregado nomeado é o gatilho mais provável. O PromptQuorum não encontrou decisão publicada sobre o efeito da falta de acordo na implantação de um sistema de IA e não faz afirmação a respeito.',
          '**§ 203 StGB.** O § 203, nº 1 tipifica como crime que, entre outros, médicos, advogados, agentes de patentes, notários, auditores e consultores fiscais revelem sem autorização um segredo de cliente ou paciente. O § 203, nº 3 permite a revelação a outras pessoas que colaboram na atividade profissional quando necessária ao uso de seus serviços, e o § 203, nº 4 prevê responsabilidade quando o profissional não providenciou que outra pessoa colaboradora, que depois revela um segredo sem autorização, fosse obrigada ao sigilo. Prestadores externos de TI e de IA podem, portanto, ser abrangidos se estiverem devidamente obrigados; se um serviço de nuvem específico cumpre esse teste é uma questão jurídica. Executar o agente na infraestrutura própria elimina essa questão na etapa do modelo; não elimina o dever de sigilo em si.',
          '**Áustria e Suíça.** O § 121 StGB (Áustria), lido no RIS em 22 de dezembro de 2026, trata de segredos sobre o estado de saúde de uma pessoa em poder de profissões de saúde e da administração de saúde, não de advogados ou auditores. O PromptQuorum não leu as disposições suíças e não faz afirmação sobre elas.',
          '**Acordo de empresa: conteúdos possíveis.** Finalidade do sistema, campos registrados, prazo de retenção, direitos de avaliação do conselho, possibilidade de desligamento, procedimento em caso de alterações e controle. Esta lista é a lista de verificação do PromptQuorum, não uma exigência legal.',
          'Para a camada comum de controle de acesso e auditoria, veja [RAG local para dados empresariais privados](/pt/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'Planeje a consulta ao conselho de empresa como tempo de calendário, não de desenvolvimento. Descreva fluxos de dados, campos de registro, papéis e retenção em um único documento que o encarregado de proteção de dados, a segurança de TI e o conselho possam ler.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'Escolher o modelo certo para agentes empresariais',
        content:
          '**Verifique a capacidade de chamada de ferramentas e a licença antes do benchmark.** O PromptQuorum leu a página da biblioteca do Ollama e a ficha do modelo no Hugging Face de cada modelo em 22 de dezembro de 2026. O PromptQuorum não mediu esses modelos para esta página; para resultados comparados, veja o comparativo de chamada de ferramentas linkado abaixo.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** O Ollama informa 19-20 GB, uma janela de contexto de 256K e a capacidade tools. A ficha do Hugging Face de google/gemma-4-31B-it informa a licença Apache-2.0.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** O Ollama informa 19 GB em q4_K_M, uma janela de contexto de 198K e as capacidades tools e thinking. A ficha do Hugging Face de zai-org/GLM-4.7-Flash informa a licença MIT.',
          '**Qwen3 32B (`qwen3:32b`).** O Ollama informa 20 GB. A ficha do Hugging Face de Qwen/Qwen3-32B informa a licença Apache-2.0.',
          '**Llama 3.3 70B (`llama3.3:70b`).** O Ollama informa 43 GB. O modelo é publicado sob a licença comunitária Llama 3.3 (tag de licença llama3.3 no Hugging Face); leia os termos antes de uso comercial.',
          '**Llama 3.2 3B (`llama3.2:3b`).** O Ollama informa 2,0 GB. É publicado sob a licença comunitária Llama 3.2 (tag llama3.2). Modelos menores custam menos para rodar; se 3B basta para a triagem da sua caixa de entrada exige um conjunto de testes próprio.',
          '**Mistral Large 3.** A ficha do Hugging Face de mistralai/Mistral-Large-3-675B-Instruct-2512 informa a licença Apache-2.0; com 675 bilhões de parâmetros no total, não é um modelo para uma única estação de trabalho. Se você chamar a API hospedada da Mistral em vez disso, a arquitetura deixa de ser local: a central de ajuda da Mistral informa hospedagem por padrão na União Europeia, um endpoint dos EUA opcional e, conforme o recurso, transferência temporária para fora da UE para locais listados na aba «Subprocessors» do seu Trust Center. Aplicam-se então um contrato de operador conforme o artigo 28 e uma análise da transferência.',
          '**Evite escolhas não validadas.** Teste qualquer modelo com uma amostra dos seus próprios documentos para chamadas de ferramentas malformadas e argumentos errados antes da produção, e teste de novo após cada troca de modelo ou de quantização.',
          'Para dados comparativos, veja [Melhores modelos locais para chamada de ferramentas em 2026](/pt/power-local-llm/best-local-models-tool-calling-2026); para dimensionamento, veja o [guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'As páginas da biblioteca do Ollama mostram tamanhos e capacidades mas, nas de Gemma 4 e GLM-4.7 Flash que o PromptQuorum leu, nenhuma licença; as licenças acima vêm das fichas do Hugging Face.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparativo de stacks de agentes para uso empresarial',
        content:
          '**Quatro ambientes de agentes são descritos aqui.** Eles diferem em como funcionam os portões de aprovação e em quanto registro de auditoria você mesmo constrói. Versões, licenças e última atividade do projeto foram lidas nas páginas do GitHub em 22 de dezembro de 2026.',
        columns: [
          'Runtime',
          'Configuração',
          'Portas de aprovação',
          'Rastro de auditoria',
          'Melhor para',
        ],
        rows: [
          {
            Runtime: 'Cline (VS Code)',
            'Configuração': 'Extensão do VS Code',
            'Portas de aprovação': 'Por chamada; chaves por categoria',
            'Rastro de auditoria': 'Histórico na extensão; exportar',
            'Melhor para': 'Fluxos próximos do desenvolvimento, na IDE',
          },
          {
            Runtime: 'Goose + MCP',
            'Configuração': 'Homebrew ou script; config.yaml',
            'Portas de aprovação': 'Manual Approval (padrão: Autonomous)',
            'Rastro de auditoria': 'Construir ou adicionar',
            'Melhor para': 'Fluxos de CLI e sem interface',
          },
          {
            Runtime: 'n8n autohospedado + Ollama',
            'Configuração': 'Docker + nós LLM do n8n',
            'Portas de aprovação': 'Human-in-the-loop nas chamadas',
            'Rastro de auditoria': 'Registro de execução do n8n',
            'Melhor para': 'Fluxos de forma fixa com etapas de modelo',
          },
          {
            Runtime: 'LangGraph + Ollama',
            'Configuração': 'Projeto Python',
            'Portas de aprovação': 'interrupt() com checkpointer',
            'Rastro de auditoria': 'Construído por você',
            'Melhor para': 'Fluxos de produção sob medida',
          },
        ],
        items: [
          '**Cline.** Apache-2.0; última versão v4.1.30 de 16 de dezembro de 2026 (GitHub). Sua documentação diz que a aprovação automática é avaliada por chamada de ferramenta e oferece chaves por categoria e um modo YOLO que aprova tudo; afirma que o Cline não usa uma lista de permissão fixa. Deixe desligadas as chaves de envio e gravação.',
          '**Goose.** Apache-2.0; repositório movido para aaif-goose/goose; última versão v1.64.0 de 17 de dezembro de 2026. Sua documentação lista os modos de permissão Autonomous, Manual Approval, Smart Approval e Chat Only e indica como padrão o Autonomous, que roda sem pedidos de aprovação; escolha Manual Approval para fluxos empresariais. As extensões são configuradas sob a chave `extensions` em `~/.config/goose/config.yaml`.',
          '**n8n.** Código-fonte disponível sob a Sustainable Use License, que não é uma licença de código aberto; arquivos com `.ee.` no nome exigem uma licença Enterprise (LICENSE.md no repositório do n8n). Última versão n8n@3.7.4 de 18 de dezembro de 2026. A documentação do n8n descreve exigir aprovação humana antes de um AI Agent executar uma ferramenta selecionada, com canais como Slack, Teams e Gmail; verifique se o canal de aprovação escolhido mantém os dados dentro do seu perímetro.',
          '**LangGraph.** MIT; última versão 1.3.6 de 22 de dezembro de 2026. O `interrupt()` da documentação pausa uma chamada de ferramenta para aprovação, com um checkpointer persistindo o estado.',
          '**Camada de serviço.** Ollama (MIT, v0.40.25 de 19 de dezembro de 2026) e vLLM (Apache-2.0, v0.35.0 de 8 de dezembro de 2026).',
          'Para uma avaliação do que funciona de forma confiável, veja [Agentes de IA locais em 2026: o que realmente funciona (e o que ainda falha)](/pt/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Seja qual for o ambiente escolhido, teste o próprio portão de aprovação: confirme que uma ação de envio ou gravação não pode rodar antes da aprovação e que o registro mostra quem aprovou.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title:
          'Erros frequentes ao implantar agentes locais em fluxos de trabalho empresariais da UE',
        items: [
          '**Erro 1: sem triagem de avaliação de impacto.** O artigo 35, nº 1 do GDPR coloca a avaliação antes do tratamento. Uma nota curta de triagem registra por que uma avaliação de impacto é ou não necessária.',
          '**Erro 2: uma dependência de nuvem dentro do stack «local».** OCR, embeddings, telemetria, canais de atualização, acesso de suporte ou um modelo hospedado de reserva podem enviar dados pessoais para fora. Mapeie cada fluxo de dados e teste a saída de rede, inclusive o que o agente faz quando o modelo local falha.',
          '**Erro 3: sem portão de aprovação em gravações e envios.** O padrão de alguns ambientes é agir sem perguntar (por exemplo, o modo Autonomous do Goose). Defina o modo de forma deliberada.',
          '**Erro 4: misturar dados pessoais e empresariais no mesmo espaço de trabalho.** Delimite o diretório de trabalho, o repositório de vetores e as credenciais por fluxo para poder demonstrar a limitação da finalidade.',
          '**Erro 5: supor que local significa seguro.** O operador passa a responder por correções, controle de acesso e isolamento de rede, e agentes que leem conteúdo não confiável podem ser direcionados por ele.',
          '**Erro 6: reutilizar um registro para algo novo.** Usar registros de agentes para avaliar empregados é uma nova finalidade sob o GDPR, pode ser um novo uso do anexo III (ponto 4, alínea b) e assunto do conselho de empresa.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Regulamento (UE) 2024/1689 (AI Act), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/por) — lido em 22 de dezembro de 2026: artigos 2, 3, 4, 5, 6, 25, 26, 50, 113 e anexo III.',
          '[Regulamento (UE) 2026/1744 (Digital Omnibus sobre IA), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/por) — lido em 22 de dezembro de 2026: artigos 4 e 113 alterados e a transição do artigo 50, nº 2.',
          '[Regulamento (UE) 2016/679 (GDPR), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/por) — lido em 22 de dezembro de 2026: artigos 5, 6, 22, 30, 32 e 35.',
          '[Tribunal de Justiça, C-634/21 (SCHUFA Holding), 7 de dezembro de 2023](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:62021CJ0634) — dispositivo sobre o artigo 22, nº 1 do GDPR.',
          '[Página de procedimento COM(2025) 837, EUR-Lex](https://eur-lex.europa.eu/legal-content/PT/HIS/?uri=CELEX:52025PC0837) — lida em 22 de dezembro de 2026: proposta listada, nenhum ato adotado.',
          '[Parecer 28/2024 do CEPD sobre modelos de IA](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — apenas o título e a data de adoção (18 de dezembro de 2024) foram lidos.',
          '[§ 87 BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html), [§ 90 BetrVG](https://www.gesetze-im-internet.de/betrvg/__90.html), [§ 80 BetrVG](https://www.gesetze-im-internet.de/betrvg/__80.html), [§ 95 BetrVG](https://www.gesetze-im-internet.de/betrvg/__95.html) e [§ 203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — lidos em 22 de dezembro de 2026.',
          '[Tribunal Federal do Trabalho, 1 ABR 16/23, 16 de julho de 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — critério de aptidão objetiva segundo o § 87, nº 1, ponto 6 BetrVG.',
          '[§ 121 StGB (Áustria), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — lido em 22 de dezembro de 2026.',
          '[Conferência alemã de autoridades de proteção de dados (DSK): orientações sobre IA e proteção de dados](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — lista lida em 22 de dezembro de 2026: orientação de maio de 2024, medidas técnicas e organizacionais de junho de 2025, RAG de outubro de 2025.',
          '[Central de ajuda da Mistral: onde os dados são armazenados](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — lida em 22 de dezembro de 2026.',
          '[BayLDA, KI und Datenschutz (seção sobre agentes de IA)](https://www.lda.bayern.de/de/ki.html) — lido em 22 de dezembro de 2026; a página está em alemão e o resumo acima é a leitura do PromptQuorum.',
          'Artigo 27 do Regulamento (UE) 2024/1689, a substituição do seu nº 4 pelo Regulamento (UE) 2026/1744 e artigo 36 do Regulamento (UE) 2016/679 — lidos em 22 de dezembro de 2026 no EUR-Lex pelos três links acima.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama) e [vLLM](https://github.com/vllm-project/vllm) — versões e licenças lidas em 22 de dezembro de 2026; documentação em docs.cline.bot, goose-docs.ai e docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — fora do direito da UE e não vinculante; sua estrutura Govern, Map, Measure, Manage pode servir de lista de verificação.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Os agentes de IA locais estão em conformidade com o GDPR por padrão?',
            a:
              'Não. Quando o modelo, os servidores de ferramentas e os dados ficam na infraestrutura própria do controlador, na etapa de inferência não há fornecedor de IA como operador nem transferência para país terceiro. As obrigações do controlador conforme o Regulamento (UE) 2016/679 permanecem: base jurídica (artigo 6), princípios (artigo 5), registro (artigo 30), segurança (artigo 32) e uma avaliação de impacto quando o artigo 35 se aplicar. Isto é informação, não aconselhamento jurídico.',
          },
          {
            q:
              'Quando valem as regras de alto risco do AI Act após o Digital Omnibus de 2026?',
            a:
              'O Regulamento (UE) 2026/1744, publicado no Jornal Oficial em 24 de julho de 2026, alterou o artigo 113 do Regulamento (UE) 2024/1689: o capítulo III, seções 1 a 3, vale a partir de 2 de dezembro de 2027 para sistemas de alto risco conforme o artigo 6, nº 2 e o anexo III, e a partir de 2 de agosto de 2028 para o artigo 6, nº 1 e o anexo I. As proibições do artigo 5 e o artigo 50 não fazem parte desse adiamento.',
          },
          {
            q: 'Quais fluxos de trabalho podem ser de alto risco sob o AI Act?',
            a:
              'O anexo III lista os usos. Os que mais provavelmente atingem equipes empresariais estão em emprego (recrutamento ou seleção, decisões sobre condições de trabalho, atribuição de tarefas com base em comportamento ou traços, monitoramento e avaliação de desempenho) e na avaliação de solvabilidade de pessoas físicas. O artigo 6, nº 3 prevê uma derrogação para algumas tarefas restritas ou preparatórias, mas não quando o sistema cria perfis de pessoas físicas. Leitura do PromptQuorum: os 5 modelos daqui não são, por si sós, usos do anexo III.',
          },
          {
            q:
              'Minha empresa é fornecedora ou responsável pela implantação se constrói o próprio agente com componentes abertos?',
            a:
              'Isso exige avaliação. O artigo 3, ponto 3 define o fornecedor como quem desenvolve um sistema de IA, ou o manda desenvolver, e o coloca no mercado ou o põe em serviço sob o próprio nome ou marca, e o artigo 3, ponto 11 inclui na colocação em serviço o fornecimento para uso próprio na União. O artigo 25, nº 1, alínea c faz de um responsável pela implantação o fornecedor de um sistema de alto risco se mudar a finalidade prevista de um sistema que não o é de modo que passe a sê-lo. Procure aconselhamento jurídico antes de confiar na suposição de «apenas responsável pela implantação».',
          },
          {
            q:
              'Preciso de uma avaliação de impacto para um agente de triagem de e-mails?',
            a:
              'Depende. O artigo 35, nº 1 do GDPR a exige quando o tratamento for suscetível de implicar um risco elevado, e as autoridades de controle publicam listas conforme o artigo 35, nº 4. Uma caixa com dados de empregados, candidatos ou categorias especiais atinge esse limiar com mais probabilidade do que uma caixa genérica info@. Uma nota de triagem escrita mostra como a decisão foi tomada.',
          },
          {
            q:
              'O conselho de empresa precisa ser envolvido quando um agente trata dados de empregados?',
            a:
              'Na Alemanha, pode ser. O § 87, nº 1, ponto 6 BetrVG dá ao conselho de empresa um direito de cogestão sobre dispositivos técnicos destinados a monitorar comportamento ou desempenho dos empregados, e na decisão 1 ABR 16/23 (16 de julho de 2024) o Tribunal Federal do Trabalho considerou decisiva a aptidão objetiva para o monitoramento. O § 90, nº 1, ponto 3 BetrVG exige ainda informação sobre o uso planejado de IA. Consulte um advogado trabalhista sobre o seu sistema.',
          },
          {
            q: 'Um modelo em nuvem pode fazer parte de um fluxo de agente local?',
            a:
              'Tecnicamente sim, mas então o tratamento deixa de ser local. Um provedor de modelo hospedado normalmente atuaria como operador (artigo 28 do GDPR), e qualquer transferência para fora da UE precisa de uma base do capítulo V. A central de ajuda da Mistral, por exemplo, informa hospedagem na UE por padrão, um endpoint dos EUA opcional e, conforme o recurso, transferência temporária para fora da UE.',
          },
          {
            q: 'Por quanto tempo os registros de agentes devem ser mantidos?',
            a:
              'Não há um prazo único no GDPR. O artigo 26, nº 6 do AI Act prevê pelo menos seis meses para os registros de sistemas de alto risco sob controle do responsável pela implantação, salvo disposição em contrário. Registros com dados pessoais devem ainda respeitar a limitação da conservação (artigo 5, nº 1, alínea e do GDPR). Normas setoriais ou fiscais podem exigir retenção mais longa dos documentos empresariais subjacentes; verifique-as separadamente.',
          },
          {
            q: 'O que preciso fazer quanto à alfabetização em IA?',
            a:
              'O artigo 4 do Regulamento (UE) 2024/1689, como substituído pelo Regulamento (UE) 2026/1744, dispõe que fornecedores e responsáveis pela implantação tomam medidas para promover o desenvolvimento da alfabetização em IA. Mantenha registro das medidas adotadas, por exemplo treinamento sobre injeção de prompt e sobre o que o agente pode e não pode fazer.',
          },
          {
            q:
              'Preciso de um contrato de operador conforme o artigo 28 do GDPR com agentes de IA locais?',
            a:
              'Leitura do PromptQuorum: para a etapa de inferência, não surge contrato com um fornecedor de IA quando o modelo, os servidores de ferramentas e os dados funcionam apenas na infraestrutura própria do controlador e nenhum prestador externo trata dados pessoais. Se hospedagem, backup ou suporte com acesso a dados exigem um contrato conforme o artigo 28, nº 3 do GDPR, é preciso avaliar caso a caso. Convém registrar esses prestadores antes de chamar o agente de “local”. Não é aconselhamento jurídico.',
          },
          {
            q:
              'A obrigação de alfabetização em IA vale também para pequenas e médias empresas sem departamento de proteção de dados?',
            a:
              'No texto do artigo 4 do Regulamento (UE) 2024/1689 (lido em 22 de dezembro de 2026), o PromptQuorum não encontrou nenhum limite de tamanho; se existem alívios para pequenas e médias empresas em outro ponto, o PromptQuorum não examinou para esta página. A necessidade de uma avaliação de impacto depende do artigo 35 do GDPR, e não do tamanho da empresa. Uma consultoria externa de proteção de dados pode documentar a análise preliminar.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[RAG local para dados empresariais privados](/pt/power-local-llm/local-rag-for-private-business-data) — a arquitetura do lado dos dados e os controles de acesso de que esses agentes dependem.',
          '[Conectar o Ollama a bancos de dados e APIs com MCP: configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — a camada de protocolo para ferramentas de sistema de arquivos, banco de dados, navegador e GitHub.',
          '[Agentes de IA locais em 2026: o que realmente funciona (e o que ainda falha)](/pt/power-local-llm/autonomous-local-agents-actually-work) — notas de confiabilidade sobre ambientes de agentes.',
          '[Substituir o Zapier por agentes de IA locais](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — modelos de n8n e Ollama para fluxos de forma fixa.',
          '[Melhores modelos locais para chamada de ferramentas em 2026](/pt/power-local-llm/best-local-models-tool-calling-2026) — comparativo de chamada de ferramentas para os modelos tratados aqui.',
          '[Checklist de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist) — controles de segurança para o hardware que executa esses fluxos.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-ar.webp',
    title:
      'وكلاء الذكاء الاصطناعي المحلي لسير العمل المؤسسي: دليل GDPR وEU AI Act 2026',
    seoTitle: 'وكلاء الذكاء الاصطناعي المحلي: GDPR وAI Act 2026',
    intro:
      'حين يبقى النموذج وخوادم الأدوات والبيانات داخل بنية المسؤول عن المعالجة التحتية، قد تختفي في خطوة الاستدلال مسألتان من GDPR: عقد معالج مع مورّد ذكاء اصطناعي ونقل إلى دولة ثالثة. أما GDPR نفسه ولائحة الذكاء الاصطناعي وفي ألمانيا المشاركة في القرار والسرية المهنية فلا تزول. يصف هذا الدليل 5 قوالب لسير العمل، والمواضع التي قد تنطبق فيها التزامات اللائحة (EU) 2016/679 واللائحة (EU) 2024/1689 (بصيغتها المعدّلة باللائحة (EU) 2026/1744)، وتراخيص الأدوات والنماذج وإصداراتها التي قرأها PromptQuorum في 22 ديسمبر 2026. هذه معلومات وليست استشارة قانونية.',
    metaDescription:
      'وكلاء ذكاء اصطناعي محليون للمستندات والبريد والتقارير في الاتحاد الأوروبي: التزامات GDPR ومواعيد AI Act بعد اللائحة 2026/1744. ليست استشارة قانونية.',
    twitterDescription:
      'وكلاء ذكاء اصطناعي محليون في سير العمل المؤسسي الأوروبي: 5 قوالب والتزامات GDPR ومواعيد AI Act بعد اللائحة (EU) 2026/1744. ليست استشارة قانونية.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'الفرق المؤسسية ومسؤولو حماية البيانات ومسؤولو الامتثال وقادة تقنية المعلومات الذين ينشرون وكلاء ذكاء اصطناعي محليين في ظل GDPR ولائحة الذكاء الاصطناعي الأوروبية والقانون الألماني للعمل والمهن.',
    readTime: '15 دقيقة قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'وكيل ذكاء اصطناعي محلي',
    targetKeywords: [
      'وكلاء ذكاء اصطناعي محلي gdpr',
      'لائحة الذكاء الاصطناعي الأوروبية وكلاء الأعمال',
      'نموذج لغوي محلي سير عمل مؤسسي',
      'وكيل ذكاء اصطناعي on-premise',
      'gdpr وكيل ذكاء اصطناعي dpia',
      'مجلس العمال وكيل ذكاء اصطناعي',
    ],
    leadAnswerBlock:
      '**قد يُسقط تشغيل وكلاء الذكاء الاصطناعي محليًا مورّد الذكاء الاصطناعي بصفته معالجًا والنقل إلى دولة ثالثة في خطوة الاستدلال، لكن التزامات GDPR ولائحة الذكاء الاصطناعي ومجلس العمال الألماني قد تبقى. تسري قواعد المخاطر العالية في الملحق III من 2 ديسمبر 2027 (اللائحة (EU) 2026/1744). معلومات وليست استشارة قانونية.**',
    quickAnswerTop: {
      ar: {
        question:
          'هل وكلاء الذكاء الاصطناعي المحلي متوافقون مع GDPR في سير العمل المؤسسي؟',
        answer:
          'ليس افتراضيًا. حين يعمل النموذج وخوادم الأدوات والبيانات داخل بنية المسؤول عن المعالجة التحتية، لا يوجد في خطوة الاستدلال مورّد ذكاء اصطناعي بصفة معالج ولا نقل إلى دولة ثالثة. وتبقى التزامات المسؤول عن المعالجة: الأساس القانوني (المادة 6) ومبادئ المادة 5 وأمن المعالجة (المادة 32) وسجل المعالجة (المادة 30) وتقييم الأثر على حماية البيانات حيث تنطبق المادة 35. وتضيف لائحة الذكاء الاصطناعي طبقة ثانية تتوقف على الاستخدام لا على مكان تشغيل النموذج. وقد أرجأت اللائحة (EU) 2026/1744 قواعد المخاطر العالية في الملحق III إلى 2 ديسمبر 2027؛ أما حظر المادة 5 وقواعد الشفافية في المادة 50 فليست ضمن هذا الإرجاء. هذا الدليل معلومات وليس استشارة قانونية.',
        bullets: [
          'التشغيل المحلي يغيّر من هو المعالج وإلى أين تتدفق البيانات؛ ولا يغيّر التزامات المسؤول عن المعالجة بموجب GDPR (المواد 5 و6 و30 و32 و35).',
          'تتعلق التزامات لائحة الذكاء الاصطناعي بالاستخدام. استخدامات الملحق III مثل التوظيف أو مراقبة الأداء عالية المخاطر؛ وتسري قواعدها من 2 ديسمبر 2027 (اللائحة (EU) 2026/1744).',
          'المواد 4 (محو أمية الذكاء الاصطناعي) و5 (الممارسات المحظورة) و50 (الشفافية) لم تُرجأ؛ وتتطلب المادة 4 الآن اتخاذ تدابير لدعم تنمية محو أمية الذكاء الاصطناعي.',
          'في ألمانيا قد تمنح المادة 87 الفقرة 1 البند 6 من BetrVG مجلس العمال حق المشاركة في القرار بشأن نظام قادر على مراقبة سلوك العاملين أو أدائهم؛ وتقرر المادة 203 من StGB مسؤولية جنائية على بعض المهن التي تفشي أسرار العملاء.',
          'قرأ PromptQuorum النصوص الأولية في 22 ديسمبر 2026؛ وحيث تعذّرت قراءة مصدر يذكر النص ذلك.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'حقائق سريعة',
        anchor: '#quick-facts',
      },
      {
        label: 'ما تفعله وكلاء الذكاء الاصطناعي المحلي للفرق المؤسسية',
        anchor: '#what-agents-do',
      },
      {
        label: '5 قوالب لسير العمل المؤسسي',
        anchor: '#workflow-templates',
      },
      {
        label: 'EU AI Act: المواعيد والأدوار وفئات المخاطر',
        anchor: '#ai-act',
      },
      {
        label: 'ضوابط GDPR لسير عمل الوكلاء',
        anchor: '#gdpr-controls',
      },
      {
        label: 'ألمانيا: مجلس العمال والمادة 203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: 'اختيار النموذج المناسب',
        anchor: '#model-pick',
      },
      {
        label: 'مقارنة مكدسات الوكلاء',
        anchor: '#stack-comparison',
      },
      {
        label: 'الأخطاء الشائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءة ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**التشغيل المحلي يغيّر تدفق البيانات لا التزامات المسؤول عن المعالجة.** إذا بقي النموذج وخوادم الأدوات والبيانات داخل بنية المسؤول التحتية، فلا يوجد في خطوة الاستدلال مورّد ذكاء اصطناعي بصفة معالج ولا نقل إلى دولة ثالثة. ويبقى الأساس القانوني وتقليل البيانات والأمن والسجلات، وحيث تنطبق المادة 35 يبقى تقييم الأثر.',
          '**5 قوالب لسير العمل تغطي الاستخدامات الشائعة:** استقبال المستندات وتصنيفها، وفرز البريد مع مسودات ردود، وتلخيص الاجتماعات واستخراج الإجراءات، وإنشاء تقارير الامتثال، ومعالجة الفواتير مع مطابقة أوامر الشراء.',
          '**تغيّرت مواعيد AI Act في 2026.** أرجأت اللائحة (EU) 2026/1744 (نُشرت في 24 يوليو 2026) قواعد المخاطر العالية في الملحق III إلى 2 ديسمبر 2027 وقواعد الملحق I إلى 2 أغسطس 2028. ولم تُرجأ محظورات المادة 5 وشفافية المادة 50 ومحو أمية الذكاء الاصطناعي في المادة 4.',
          '**فئة المخاطر تتبع الاستخدام.** قد يكون مكدس الوكلاء نفسه أداة أعمال عامة، أو استخدامًا من الملحق III إذا وُجّه إلى توظيف أشخاص طبيعيين أو مراقبة أدائهم أو تقييم ائتمانهم. وتغيير الغرض قد يجعل المشغّل مزوّدًا (المادة 25 الفقرة 1 البند ج).',
          '**تضيف ألمانيا طبقتين:** مشاركة مجلس العمال في القرار (المادة 87 الفقرة 1 البند 6 من BetrVG؛ والمادة 90 بشأن الإعلام عند تخطيط الذكاء الاصطناعي) والسرية المهنية (المادة 203 من StGB)، بما فيها قواعدها بشأن «الأشخاص الآخرين المشاركين».',
          '**المكدس المرجعي:** Ollama أو vLLM يقدّم نموذجًا يدعم استدعاء الأدوات، وبيئة وكيل بموافقة بشرية على الكتابة والإرسال (Cline أو Goose بوضع Manual Approval أو human-in-the-loop في n8n أو interrupt في LangGraph)، وسجل تدقيق للإضافة فقط.',
          '**ثلاثة أنماط إخفاق:** غياب فحص تقييم الأثر، وخلط البيانات الشخصية وبيانات الأعمال في مساحة عمل واحدة للوكيل، وغياب بوابة موافقة على الإجراءات الصادرة.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**البنية:** Ollama أو vLLM + نموذج يدعم استدعاء الأدوات + بيئة وكيل + سجل تدقيق + مخزن RAG، كلها على بنية المسؤول التحتية.',
          '**سير العمل المشمول:** استقبال المستندات وفرز البريد وتلخيص الاجتماعات وتقارير الامتثال ومعالجة الفواتير.',
          '**مواعيد AI Act كما قُرئت في EUR-Lex:** المادة 5 والفصلان I وII منذ 2 فبراير 2025 (والبنود الجديدة من 2 ديسمبر 2026)؛ قواعد المخاطر العالية في الملحق III من 2 ديسمبر 2027؛ الملحق I من 2 أغسطس 2028 (اللائحة (EU) 2026/1744، المادة 113 المعدّلة).',
          '**قراءة PromptQuorum للقوالب الخمسة:** لا يرد أي منها في الملحق III بذاته؛ ويصبح كل قالب استخدامًا من الملحق III إذا وُجّه إلى توظيف أشخاص طبيعيين أو مراقبة أدائهم أو تقييم ائتمانهم.',
          '**تقييم الأثر (DPIA):** تتطلبه المادة 35 الفقرة 1 من GDPR حين يُرجَّح أن تنتج المعالجة خطرًا مرتفعًا؛ وتتيح الفقرة 4 للسلطات نشر قوائم. وتربط المادة 26 الفقرة 9 من AI Act بينهما للأنظمة عالية المخاطر.',
          '**الاحتفاظ بالسجلات:** تحدد المادة 26 الفقرة 6 من AI Act ستة أشهر على الأقل لسجلات الأنظمة عالية المخاطر الخاضعة لسيطرة جهة النشر ما لم يُنص على خلاف ذلك؛ ويسري تحديد مدة التخزين (المادة 5 الفقرة 1 البند هـ من GDPR) على السجلات التي تحتوي بيانات شخصية.',
          '**الأحجام التي تذكرها Ollama:** gemma4:31b بين 19 و20 GB، وglm-4.7-flash بحجم 19 GB عند q4_K_M، وqwen3:32b بحجم 20 GB، وllama3.3:70b بحجم 43 GB، وllama3.2:3b بحجم 2.0 GB (صفحات المكتبة قُرئت في 22 ديسمبر 2026).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: 'ما تفعله وكلاء الذكاء الاصطناعي المحلي للفرق المؤسسية',
        content:
          '**وكيل الذكاء الاصطناعي المحلي نموذج يدعم استدعاء الأدوات ويعمل داخل بنية المشغّل التحتية، مع بوابات موافقة صريحة بين إجراءات القراءة والكتابة.** وهو ليس مساعد دردشة ولا مؤتمِتًا حتميًا لسير العمل: النموذج هو من يقرر أي أداة يستدعي وبأي معاملات.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'وكيل الذكاء الاصطناعي المحلي هو نموذج يدعم استدعاء الأدوات مع مجموعة أدوات وبوابة موافقة، كلها داخل بنية المشغّل التحتية.',
          },
          {
            type: 'plain-terms',
            text:
              'الوكيل نموذج يستطيع قراءة الملفات واستعلام قاعدة بيانات وصياغة بريد أو إرساله أو استدعاء واجهة برمجية داخلية، ويوافق شخص على كل إجراء يكتب أو يرسل. وتشغيل النموذج والأدوات والسجل بنفسك قد يُخرج مورّد الذكاء الاصطناعي من السلسلة في خطوة الاستدلال. أما التزامات GDPR المتعلقة بالبيانات والتزامات لائحة الذكاء الاصطناعي المرتبطة بالاستخدام فتبقى على المشغّل.',
          },
        ],
        items: [
          '**التعريف:** نموذج + مجموعة أدوات (نظام ملفات وقاعدة بيانات وبريد وتقويم وواجهة برمجية داخلية) + بوابة موافقة لكل كتابة = وكيل. يقترح النموذج، وتنفّذ البيئة، ويوافق شخص على كل ما يغيّر حالة أو يغادر الشبكة.',
          '**الفرق عن أدوات الأتمتة.** n8n وZapier وMake مؤتمِتات سير عمل بمحفزات وفروع صريحة. أما الوكيل فيختار أداته التالية وقت التشغيل. استخدم الأتمتة حين يكون المسار ثابتًا والوكيل حين يتغير بتغير المدخلات.',
          '**الفرق عن مساعد الدردشة.** مساعد الدردشة يعيد نصًا. أما الوكيل فيستطيع قراءة صندوق وارد وتصنيف الرسائل ووضع المسودات في الطابور، مما يخلق مخاطر مختلفة: إجراءات غير مقصودة ووصولًا واسعًا أكثر من اللازم إلى البيانات وحقن أوامر عبر المحتوى الذي يقرؤه.',
          '**ما يمكن لـ«المحلي» تغييره وما لا يمكنه.** وفق قراءة PromptQuorum للفصل الخامس والمادة 28 من GDPR، لا تنطوي المعالجة التي تبقى داخل أنظمة المسؤول نفسه، في تلك الخطوة، على متلقٍّ في دولة ثالثة ولا على معالج ذكاء اصطناعي. أما مزوّدو الاستضافة والنسخ الاحتياطي ووصول الدعم وقنوات التحديث والمكونات المتصلة بالسحابة فمسائل منفصلة ينبغي رصدها.',
          '**أين تناسب الوكلاء المحليون:** سير العمل الذي يعالج بيانات شخصية (GDPR) أو بيانات عاملين (حقوق مجلس العمال في ألمانيا) أو أسرار عملاء مهن خاضعة للمادة 203 من StGB أو بيانات أعمال سرية. وللبيانات العامة فقط قد تكون الخدمة المستضافة أبسط؛ وكونها أرخص يتوقف على الحجم ولا يُقيَّم هنا.',
          'لطبقة البروتوكول، راجع [ربط Ollama بقواعد البيانات وAPIs مع MCP: إعداد وكيل محلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp).',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5 قوالب لسير العمل المؤسسي',
        content:
          '**تصف هذه القوالب الخمسة استخدامات مؤسسية شائعة.** يُعرض كل قالب بمحفزه وأدواته ونمط موافقته وأسئلة AI Act وGDPR التي ينبغي حسمها قبل التشغيل. ملاحظات AI Act هي قراءة PromptQuorum للائحة (EU) 2024/1689 وليست تصنيفًا قانونيًا.',
        items: [
          '**1. استقبال المستندات وتصنيفها.** المحفز: ملف PDF أو مسح ضوئي في مجلد مراقَب. الأدوات: نظام الملفات (قراءة) وOCR عند الحاجة ومصنِّف وقاعدة بيانات (كتابة). الموافقة: تلقائية للقراءة والتصنيف؛ يدوية للتوجيه حين يذكر مستند شخصًا. AI Act: تذكر الفقرة التمهيدية 53 تصنيف المستندات الواردة في فئات مثالًا على مهمة إجرائية ضيقة بالمعنى الوارد في المادة 6 الفقرة 3، لكن هذا الاستثناء ينطبق على أنظمة الملحق III فقط ولا ينطبق قط إذا أجرى النظام تنميطًا لأشخاص طبيعيين. GDPR: فحص تقييم الأثر.',
          '**2. فرز البريد مع مسودات ردود.** المحفز: رسالة جديدة في صندوق مراقَب. الأدوات: IMAP أو Graph API (قراءة فقط) ومصنِّف ومخزن مسودات (كتابة). الموافقة: تلقائية للتصنيف والصياغة؛ ويرسل شخص. AI Act: تتعلق المادة 50 الفقرة 1 بالأنظمة المعدّة للتفاعل المباشر مع أشخاص طبيعيين؛ والمسودات التي يراجعها شخص ويرسلها لا تندرج فيها بوضوح، فوثّق القراءة المعتمدة. GDPR: صندوق يحتوي بيانات عاملين أو متقدمين لوظائف يحتاج إلى فحص تقييم الأثر وإلى إشراك مجلس العمال في ألمانيا.',
          '**3. تلخيص الاجتماعات واستخراج الإجراءات.** المحفز: نص مفرَّغ في التخزين. الأدوات: نظام الملفات (قراءة) ومُلخِّص ومستخرِج ووجهة الإخراج (ويكي أو واجهة متتبّع). الموافقة: تلقائية للملخص؛ يدوية للبنود المنشورة في أنظمة خارجية. AI Act: لا تضف تقييمًا لمشاعر المشاركين أو انطباعاتهم؛ تحظر المادة 5 الفقرة 1 البند و أنظمة الذكاء الاصطناعي التي تستدل على مشاعر أشخاص طبيعيين في مكان العمل، باستثناء الأسباب الطبية أو الأمنية. GDPR: احسم الأساس القانوني للتسجيل والتفريغ قبل المعالجة.',
          '**4. إنشاء تقارير الامتثال.** المحفز: جدولة. الأدوات: قاعدة بيانات (قراءة) وقوالب تقارير ومُصيِّر وإشعار للمراجع. الموافقة: تلقائية للاستخراج؛ يدوية للتقرير المنشور. AI Act: ليس استخدامًا من الملحق III ما لم يقيّم التقرير أفرادًا. GDPR: تحقق من أن للبيانات المصدرية أساسًا قانونيًا وغرضًا موثّقين. ويمكن الجمع مع [المخرجات المنظمة ووضع JSON](/ar/prompt-engineering/structured-output-and-json-mode).',
          '**5. معالجة الفواتير والتحقق منها.** المحفز: فاتورة في بريد المالية. الأدوات: نظام الملفات (قراءة) وOCR وERP (قراءة أمر الشراء والمورّد) وطابور الاستثناءات (كتابة). الموافقة: تلقائية للاستخراج والمطابقة؛ يدوية عند عدم التطابق والموردين الجدد والمبالغ الكبيرة. AI Act: ليس استخدامًا من الملحق III بذاته. GDPR: قد تحتوي الفواتير على أسماء وبيانات مصرفية لأشخاص طبيعيين، وتسري عليها قواعد تقليل البيانات والاحتفاظ نفسها المطبقة على البيانات الشخصية الأخرى.',
          '**النمط المشترك:** يمكن الموافقة تلقائيًا على خطوات القراءة؛ أما الخطوات التي تغيّر أنظمة خارجية أو تمس حقوق الأشخاص فتحتاج إلى شخص. ويسجل سجل التدقيق كل قرار.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'تختلف القوالب الخمسة في المحفز والمخرج لكنها تتبع قاعدة واحدة: يمكن الموافقة تلقائيًا على القراءة، وتتطلب الكتابة والإرسال موافقة بشرية، ويُسجَّل كل إجراء في سجل للإضافة فقط.',
          },
          {
            type: 'plain-terms',
            text:
              'اختر قالبًا يطابق سير عمل تنجزه يدويًا اليوم. دع الوكيل يقرأ ويصنّف أو يصوغ مسودة، وضع النتيجة في طابور لشخص قبل إرسال أي شيء أو كتابته. وقبل التشغيل دوّن أي استخدام من AI Act يمثله القالب ومن يتولى فحص تقييم الأثر.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'ابدأ بقالب واحد. استقبال المستندات ومعالجة الفواتير لهما أوضح حدود موافقة (توجيه، دفع)، ويبنيان سجل التدقيق وضبط الوصول اللذين تعيد القوالب الثلاثة الأخرى استخدامهما.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'EU AI Act: المواعيد والأدوار وفئات المخاطر',
        content:
          '**تنظّم لائحة الذكاء الاصطناعي الأوروبية (اللائحة (EU) 2024/1689) بحسب الاستخدام لا بحسب مكان تشغيل النموذج.** قرأ PromptQuorum نص الجريدة الرسمية للائحة وللائحة (EU) 2026/1744 على EUR-Lex في 22 ديسمبر 2026. هذه معلومات وليست استشارة قانونية.',
        items: [
          '**المواعيد بعد اللائحة (EU) 2026/1744.** وُقّعت في 8 يوليو 2026 ونُشرت في 24 يوليو 2026 ودخلت حيز النفاذ في اليوم الثالث بعد النشر. المادة 113 المعدّلة: يسري الفصلان I وII منذ 2 فبراير 2025 (والبندان الجديدان ba وbb والفقرتان 1a و1b من المادة 5 من 2 ديسمبر 2026)؛ ويسري الفصل III الأقسام 1 إلى 3 من 2 ديسمبر 2027 على الأنظمة المصنفة عالية المخاطر بموجب المادة 6 الفقرة 2 والملحق III، ومن 2 أغسطس 2028 على المادة 6 الفقرة 1 والملحق I. وكان على مزوّدي الأنظمة التوليدية الموضوعة في السوق قبل 2 أغسطس 2026 الامتثال للمادة 50 الفقرة 2 بحلول 2 ديسمبر 2026؛ وقد انتهت هذه المهلة الانتقالية.',
          '**المادة 4، محو أمية الذكاء الاصطناعي، بصيغتها المعدّلة.** تنص الفقرة 1 المعدّلة من المادة 4 في جوهرها على أن مزوّدي أنظمة الذكاء الاصطناعي والجهات التي تنشرها يتخذون تدابير لدعم تنمية محو أمية الذكاء الاصطناعي. وكان النص الأصلي يتطلب تدابير «لضمان مستوى كافٍ من محو أمية الذكاء الاصطناعي لدى العاملين قدر المستطاع».',
          '**الممارسات المحظورة (المادة 5).** تشمل أنظمة الذكاء الاصطناعي التي تستدل على مشاعر أشخاص طبيعيين في مكان العمل والمؤسسات التعليمية، باستثناء الأسباب الطبية أو الأمنية (المادة 5 الفقرة 1 البند و)، والتصنيف الاجتماعي (البند ج). اقرأ المادة 5 نفسها عند تقييم أي استخدام.',
          '**استخدامات الملحق III ذات الصلة بالفرق المؤسسية.** التوظيف: أنظمة معدّة للتوظيف أو الاختيار، أو لاتخاذ قرارات تؤثر في شروط العمل، أو توزيع المهام بحسب السلوك أو السمات الشخصية، أو مراقبة أداء الأشخاص وسلوكهم وتقييمهما في هذه العلاقات (البند 4). الخدمات الأساسية: تقييم الجدارة الائتمانية لأشخاص طبيعيين أو تحديد درجتهم الائتمانية، باستثناء كشف الاحتيال (البند 5 الفقرة ب).',
          '**الاستثناء في المادة 6 الفقرة 3.** لا يُعدّ نظام من الملحق III عالي المخاطر إذا لم يشكّل خطرًا كبيرًا بالإضرار، بما في ذلك بعدم التأثير جوهريًا في نتيجة اتخاذ القرار، كمهمة إجرائية ضيقة أو مهمة تحضيرية. ويكون عالي المخاطر دائمًا إذا أجرى تنميطًا لأشخاص طبيعيين. وعلى المزوّد الذي يستند إلى الاستثناء توثيق تقييمه (المادة 6 الفقرة 4).',
          '**الشفافية (المادة 50).** على المزوّدين تصميم الأنظمة التي تتفاعل مباشرة مع أشخاص طبيعيين بحيث يُعلَم هؤلاء الأشخاص، ما لم يكن ذلك واضحًا (الفقرة 1). وعلى الجهات التي تنشر نصًا يُنشر بغرض إعلام الجمهور بمسائل ذات مصلحة عامة أن تفصح عن أنه مُولَّد اصطناعيًا، ما لم يخضع النص لمراجعة بشرية أو رقابة تحريرية ويتحمل شخص طبيعي أو اعتباري المسؤولية التحريرية (الفقرة 4). والمسودة الداخلية التي يراجعها موظف حالة مختلفة؛ ولم يجد PromptQuorum في المادة 50 جملة تشملها، ويوصي بتوثيق القراءة المعتمدة.',
          '**مزوّد أم جهة نشر.** تعرّف المادة 3 البند 3 المزوّد بأنه من يطوّر نظام ذكاء اصطناعي أو يكلّف بتطويره ويطرحه في السوق أو يضعه في الخدمة باسمه أو علامته التجارية؛ وتُدخل المادة 3 البند 11 في «وضع في الخدمة» التوريد «للاستخدام الذاتي في الاتحاد». لذا ينبغي للمنظمة التي تجمّع وكيلها من مكونات مفتوحة وتستخدمه داخليًا أن تقيّم دورها بدلًا من افتراض أنها جهة نشر فقط. وبموجب المادة 25 الفقرة 1 البند ج تصبح جهة النشر مزوّدًا لنظام عالي المخاطر إذا غيّرت الغرض المقصود لنظام غير عالي المخاطر بحيث يصبح عالي المخاطر.',
          '**التزامات جهات نشر الأنظمة عالية المخاطر (المادة 26، من 2 ديسمبر 2027 للملحق III).** تشمل الرقابة البشرية بأشخاص أكفاء والمراقبة وحفظ السجلات المولَّدة تلقائيًا الخاضعة لسيطرتها ستة أشهر على الأقل (الفقرة 6) وإعلام ممثلي العاملين والعاملين المتأثرين قبل الاستخدام في مكان العمل (الفقرة 7) واستخدام معلومات المزوّد لتقييم الأثر حيثما انطبق (الفقرة 9).',
          '**تقييم الأثر على الحقوق الأساسية (المادة 27).** قبل نشر نظام عالي المخاطر بموجب المادة 6 الفقرة 2، تشترط المادة 27 الفقرة 1 تقييم الأثر على الحقوق الأساسية من جهات النشر التي هي هيئات خاضعة للقانون العام أو كيانات خاصة تقدّم خدمات عامة، ومن جهات نشر الأنظمة الواردة في الملحق III البند 5 (ب) و(ج) (الجدارة الائتمانية والتصنيف الائتماني للأشخاص الطبيعيين؛ تقييم المخاطر والتسعير في التأمين على الحياة والتأمين الصحي). وتُستثنى أنظمة البند 2 من الملحق III. وتتيح المادة 27 الفقرة 4، بصيغتها المستبدلة باللائحة (EU) 2026/1744، الإحالة إلى تقييم الأثر وفق المادة 35 من GDPR أو تضمين أجزائه ذات الصلة. قرأ PromptQuorum المادة 27 والفقرة المستبدلة على EUR-Lex في 22 ديسمبر 2026، ويقرأ المادة 27 بوصفها جزءًا من أحكام الفصل III التي تسري على أنظمة الملحق III من 2 ديسمبر 2027. وكون منظمة بعينها تدخل في نطاق المادة 27 مسألة قانونية.',
          '**ملاحظة بشأن المصادر المفتوحة.** تنص المادة 2 الفقرة 12 على أن اللائحة لا تنطبق على أنظمة الذكاء الاصطناعي المطروحة برخص حرة ومفتوحة المصدر، ما لم تُطرح في السوق أو تُوضع في الخدمة بوصفها أنظمة عالية المخاطر أو تندرج في المادة 5 أو 50. وكون رخصة بعينها مستوفية لذلك مسألة قانونية تخص تلك الرخصة.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'حالة «الحزمة الرقمية الشاملة» المنفصلة بشأن GDPR (COM(2025) 837، الإجراء 2025/0360/COD): ذكرت صفحة إجراءات EUR-Lex التي قرأها PromptQuorum في 22 ديسمبر 2026 اقتراح المفوضية الصادر في 19 نوفمبر 2025 وآراء هيئات استشارية، ولم تذكر قانونًا معتمدًا. والقواعد المقترحة هناك ليست قانونًا نافذًا. ولم يتمكن PromptQuorum من قراءة صفحة المجلس الصحفية بشأن تفويضه (HTTP 403).',
          },
          {
            type: 'note',
            text:
              'قد تعرض الملخصات المنشورة قبل 24 يوليو 2026 المواعيد السابقة. نص الجريدة الرسمية للائحة (EU) 2026/1744 على EUR-Lex هو المرجع لمواعيد هذا القسم.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: 'ضوابط GDPR لسير عمل الوكلاء',
        content:
          '**قد يُسقط التشغيل المحلي مورّد الذكاء الاصطناعي بصفته معالجًا والنقل في خطوة الاستدلال؛ وتبقى التزامات المسؤول عن المعالجة نفسه بموجب GDPR.** تغطي ستة ضوابط معظم سير عمل الوكلاء. تشير أرقام المواد إلى اللائحة (EU) 2016/679 كما قُرئت على EUR-Lex في 22 ديسمبر 2026.',
        items: [
          '**1. الأساس القانوني (المادة 6) والفئات الخاصة (المادة 9).** وثّق الأساس لكل سير عمل قبل النشر. تحتاج الفئات الخاصة إلى شرط من المادة 9 إضافة إلى أساس من المادة 6. وبشأن بيانات العاملين في ألمانيا راجع قسم مجلس العمال.',
          '**2. المبادئ (المادة 5 الفقرة 1).** تقليل البيانات (ج): ينبغي ألا يرى الوكيل إلا البيانات الشخصية التي تحتاجها المهمة، فصفِّ في طبقة الاسترجاع. تحديد الغرض (ب): ينبغي ألا يتحول سير عمل مخصص للفواتير بهدوء إلى تقييم الموظفين. تحديد مدة التخزين (هـ): تحتاج الأوامر والمخرجات والمتجهات والسجلات التي تحتوي بيانات شخصية إلى مدة احتفاظ.',
          '**3. أمن المعالجة (المادة 32).** ضبط الوصول والتشفير والتحديثات وعزل الشبكة وخطة للحوادث. وفي النموذج المستضاف ذاتيًا تقع هذه التدابير على المشغّل: إدارة الثغرات وضبط الوصول وعزل الشبكة وتحديثات الأمن. تعامل مع المحتوى الذي يقرؤه الوكيل بوصفه مدخلًا غير موثوق؛ راجع [حقن الأوامر والأمان](/ar/prompt-engineering/prompt-injection-and-security).',
          '**4. السجلات وسجل التدقيق.** تتطلب المادة 30 سجلًا لأنشطة المعالجة. ينبغي أن يسجل سجل الوكيل الطابع الزمني والمستخدم المُطلِق والشخص الموافق ومعرّف النموذج وإصداره واستدعاءات الأدوات مع معاملاتها ومرجع المخرجات، في تخزين للإضافة فقط مع حماية للسلامة. وتخزين نص الأوامر كاملًا إلى جانب هوية شخص قرار في تقليل البيانات؛ والسجل الذي يربط الصياغات بعامل معروف الاسم قد يُفعّل أيضًا حقوق المشاركة في القرار لدى مجلس العمال في ألمانيا.',
          '**5. تقييم الأثر (المادة 35).** مطلوب قبل المعالجة حين يُرجَّح أن تنتج خطرًا مرتفعًا (الفقرة 1)؛ وتذكر الفقرة 3 من بين ما تذكره التقييم المنهجي والواسع للجوانب الشخصية القائم على معالجة آلية تُبنى عليها قرارات، والمعالجة واسعة النطاق للفئات الخاصة. وتنشر السلطات الرقابية قوائم بموجب الفقرة 4. وحاجة وكيل فرز بريد أو استقبال إليه تتوقف على البيانات والقرارات؛ ومذكرة الفحص دليل قليل الكلفة في الحالتين. وللصلة بـ AI Act راجع المادة 26 الفقرة 9.',
          '**6. القرارات الآلية (المادة 22).** للشخص المعني الحق في ألا يخضع لقرار يستند حصرًا إلى معالجة آلية ويُنتج آثارًا قانونية أو يؤثر فيه بشكل مماثل وجوهري. وفي القضية C-634/21 (7 ديسمبر 2023) قضت محكمة العدل بأن احتساب قيمة احتمالية آليًا من وكالة معلومات ائتمانية هو بذاته «قرار فردي آلي» حين يعتمد طرف ثالث اعتمادًا كبيرًا على تلك القيمة في قرار بشأن عقد. قراءة PromptQuorum: خطوة موافقة بشرية تقتصر على تأكيد مخرجات الوكيل ينبغي تقييمها في ضوء ذلك الحكم، لا افتراض أنها تُخرج سير العمل من المادة 22.',
          '**الصلاحيات والذاكرة وحقوق أصحاب البيانات (BayLDA).** تنشر سلطة حماية البيانات في بافاريا (BayLDA) على صفحتها الخاصة بالذكاء الاصطناعي إرشادات عن وكلاء الذكاء الاصطناعي، وقد قرأها PromptQuorum في 22 ديسمبر 2026. وبحسب قراءة PromptQuorum تقول الصفحة إن الوكيل ينبغي ألا يصل إلا إلى مخازن البيانات والوظائف التي تحتاجها مهمته، وإن نطاق وصوله ينبغي تحديده قبل الاستخدام، وإن الصلاحيات ينبغي تقييدها تقنيًا حيثما أمكن، مثلًا بحسب مخزن البيانات أو المستخدم أو المهمة أو الوظيفة. وبالنسبة إلى الذاكرة الدائمة تشير إلى الغرض والمدة وإعادة الاستخدام، وتنبّه إلى أن حفظ المعلومات في ذاكرة الوكيل لا يعني بالضرورة استخدامها في تدريب النموذج. وقد توجد البيانات الشخصية في التفاعلات المحفوظة وذاكرات الوكيل والتقييمات المولَّدة والسجلات، ولذلك يجب أن تصل طلبات الاطلاع والتصحيح والمحو إلى تلك المواضع. وتقول الصفحة أيضًا إن استخدام وكيل لا ينشئ وحده التزامًا بإجراء تقييم الأثر؛ فذلك يتوقف على المعالجة الفعلية، وينبغي توثيق النتيجة. وهذا رأي منشور لسلطة ألمانية واحدة، وليس حكمًا قضائيًا.',
          '**ما بعد تقييم الأثر (المادة 36).** إذا بيّن تقييم الأثر أن المعالجة ستنطوي على خطر مرتفع ولم يتخذ المسؤول عن المعالجة تدابير للحد منه، تشترط المادة 36 الفقرة 1 استشارة السلطة الرقابية قبل المعالجة. وبحسب المادة 36 الفقرة 2 تقدّم السلطة مشورة كتابية خلال مدة تصل إلى ثمانية أسابيع من استلام الطلب، ويمكن تمديدها ستة أسابيع. فإذا أشار الفحص الأولي إلى ذلك، فينبغي حساب مدة الانتظار هذه قبل الإطلاق. ولم يقيّم PromptQuorum ما إذا كان أي سير عمل في هذه الصفحة سيبلغ تلك النقطة.',
          '**النماذج والبيانات الشخصية.** اعتمد المجلس الأوروبي لحماية البيانات في 18 ديسمبر 2024 الرأي 28/2024 «بشأن جوانب معينة لحماية البيانات تتعلق بمعالجة البيانات الشخصية في سياق نماذج الذكاء الاصطناعي» (العنوان بالإنجليزية: on certain data protection aspects related to the processing of personal data in the context of AI models). قرأ PromptQuorum العنوان والتاريخ فقط ولم يقرأ الاستنتاجات؛ فاقرأه بنفسك عند تقييم مصدر بيانات تدريب نموذج.',
          '**القواعد القطاعية.** قد تترتب على الكيانات المالية والمشغّلين في قطاعات NIS2 التزامات إضافية لمخاطر تقنية المعلومات والاتصالات، مثلًا بموجب [اللائحة (EU) 2022/2554 (DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng) و[التوجيه (EU) 2022/2555 (NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng). لم يقرأ PromptQuorum هذين الصكين لهذه الصفحة.',
          'لمعمارية جانب البيانات، راجع [RAG محلي للبيانات التجارية الخاصة](/ar/power-local-llm/local-rag-for-private-business-data).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'قد يُسقط التشغيل المحلي مورّد الذكاء الاصطناعي بصفته معالجًا والنقل في خطوة الاستدلال، بينما تبقى لدى المسؤول عن المعالجة أسس المشروعية وتقليل البيانات والأمن والسجلات وأي تقييم أثر.',
          },
          {
            type: 'plain-terms',
            text:
              'التحول إلى المحلي لا يوقف GDPR. قد يقصّر قائمة المتلقين. وتبقى الأسئلة عن أي بيانات يراها الوكيل ولماذا ولكم من الوقت وبأي دليل، ويمكن لسجل التدقيق نفسه أن يدعم سجل أنشطة المعالجة بموجب GDPR وتوثيق AI Act معًا.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'تنص المادة 35 الفقرة 1 على أن التقييم يُجرى «قبل المعالجة». فإذا مسّ سير العمل بيانات عاملين أو متقدمين لوظائف أو فئات خاصة، فأجرِ فحص تقييم الأثر في مرحلة التصميم.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: 'ألمانيا: مشاركة مجلس العمال في القرار والمادة 203 StGB',
        content:
          '**يضيف القانون الألماني طبقتين فوق GDPR وAI Act.** قرأ PromptQuorum النصوص القانونية على gesetze-im-internet.de وقرارًا واحدًا للمحكمة الاتحادية للعمل في 22 ديسمبر 2026. هذه معلومات وليست استشارة قانونية؛ ومسائل قانون العمل والقانون الجنائي تحتاج إلى محامٍ.',
        items: [
          '**المشاركة في القرار، المادة 87 الفقرة 1 البند 6 من BetrVG.** لمجلس العمال حق المشاركة في القرار بشأن «إدخال واستخدام منشآت تقنية معدّة لمراقبة سلوك العاملين أو أدائهم». وفي قرارها الصادر في 16 يوليو 2024 (1 ABR 16/23) عدّت المحكمة الاتحادية للعمل المنشأة «معدّة» للمراقبة إذا كانت صالحة موضوعيًا لجمع معلومات عن سلوك العاملين أو أدائهم؛ ولا تُعدّ نية صاحب العمل حاسمة. وانطباق ذلك على وكيل بعينه يتوقف على ما يسجله ومدى قابلية البيانات للتعريف بالأشخاص.',
          '**الإعلام والتشاور بشأن الذكاء الاصطناعي، المادة 90 الفقرة 1 البند 3 من BetrVG.** على صاحب العمل إعلام مجلس العمال في الوقت المناسب بتخطيط إجراءات العمل وسيره، «بما في ذلك استخدام الذكاء الاصطناعي». وبموجب المادة 80 الفقرة 3 من BetrVG يُعدّ الاستعانة بخبير ضرورية حين يحتاج المجلس إلى تقييم إدخال الذكاء الاصطناعي أو استخدامه؛ وتمدّ المادة 95 الفقرة 2a قواعد توجيهات الاختيار إلى حالات استخدام الذكاء الاصطناعي.',
          '**النتيجة العملية.** أشرك مجلس العمال قبل اختيار النظام، وحدّد نطاق السجلات ومدة الاحتفاظ في اتفاقية منشأة (Betriebsvereinbarung)، واحفظها مع الوثائق التقنية. والسجل الذي يقرن صياغة الأوامر بعامل معروف الاسم هو أرجح مُحفِّز. ولم يجد PromptQuorum قرارًا منشورًا بشأن أثر غياب الاتفاقية في إطلاق نظام ذكاء اصطناعي، ولذلك لا يقدّم أي تصريح في ذلك.',
          '**المادة 203 من StGB.** تجرّم المادة 203 الفقرة 1 إفشاء أسرار العملاء أو المرضى دون إذن من أطباء ومحامين ووكلاء براءات وكتّاب عدل ومدققي حسابات ومستشاري ضرائب وغيرهم. وتجيز الفقرة 3 الإفضاء إلى أشخاص آخرين يشاركون في النشاط المهني متى كان ذلك ضروريًا للاستفادة من خدماتهم، وتقرر الفقرة 4 المسؤولية إذا لم يحرص المهني على إلزام شخص آخر مشارك بالسرية ثم أفشى هذا الشخص سرًا دون إذن. لذلك قد يشمل ذلك مزوّدي تقنية المعلومات والذكاء الاصطناعي الخارجيين إذا أُلزموا على النحو الواجب؛ وهل تجتاز خدمة سحابية بعينها هذا الاختبار مسألة قانونية. وتشغيل الوكيل في بنيتك التحتية يزيل هذه المسألة في خطوة النموذج، لكنه لا يزيل واجب السرية نفسه.',
          '**النمسا وسويسرا.** تتناول المادة 121 من StGB النمساوي، كما قُرئت على RIS في 22 ديسمبر 2026، الأسرار المتعلقة بحالة الشخص الصحية لدى المهن الصحية والإدارة الصحية، لا المحامين أو مدققي الحسابات. ولم يقرأ PromptQuorum الأحكام السويسرية ولا يدلي بتصريح بشأنها.',
          '**اتفاقية المنشأة: محتويات ممكنة.** غرض النظام والحقول المسجلة ومدة الاحتفاظ وحقوق المجلس في التقييم وإمكانية الإيقاف وإجراء التعديل والرقابة. هذه القائمة هي قائمة مراجعة PromptQuorum وليست شرطًا قانونيًا.',
          'للطبقة المشتركة من ضبط الوصول والتدقيق، راجع [RAG محلي للبيانات التجارية الخاصة](/ar/power-local-llm/local-rag-for-private-business-data).',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'خطّط لاستشارة مجلس العمال بوصفها وقتًا تقويميًا لا وقت تطوير. صِف تدفقات البيانات وحقول السجل والأدوار ومدة الاحتفاظ في وثيقة واحدة يستطيع مسؤول حماية البيانات وأمن المعلومات ومجلس العمال قراءتها جميعًا.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: 'اختيار النموذج المناسب للوكلاء المؤسسيين',
        content:
          '**تحقق من دعم استدعاء الأدوات والترخيص قبل نتائج الاختبارات المرجعية.** قرأ PromptQuorum صفحة مكتبة Ollama وبطاقة النموذج على Hugging Face لكل نموذج في 22 ديسمبر 2026. ولم يقس PromptQuorum هذه النماذج لهذه الصفحة؛ وللنتائج المقارنة راجع مقارنة استدعاء الأدوات المرتبطة أدناه.',
        items: [
          '**Gemma 4 31B (`gemma4:31b`).** تذكر Ollama حجمًا بين 19 و20 GB ونافذة سياق 256K وقدرة tools. وتذكر بطاقة google/gemma-4-31B-it على Hugging Face ترخيص Apache-2.0.',
          '**GLM-4.7 Flash (`glm-4.7-flash`).** تذكر Ollama حجم 19 GB عند q4_K_M ونافذة سياق 198K وقدرتي tools وthinking. وتذكر بطاقة zai-org/GLM-4.7-Flash على Hugging Face ترخيص MIT.',
          '**Qwen3 32B (`qwen3:32b`).** تذكر Ollama حجم 20 GB. وتذكر بطاقة Qwen/Qwen3-32B على Hugging Face ترخيص Apache-2.0.',
          '**Llama 3.3 70B (`llama3.3:70b`).** تذكر Ollama حجم 43 GB. يُنشر النموذج بترخيص مجتمع Llama 3.3 (وسم الترخيص على Hugging Face هو llama3.3)؛ فاقرأ الشروط قبل الاستخدام التجاري.',
          '**Llama 3.2 3B (`llama3.2:3b`).** تذكر Ollama حجم 2.0 GB. يُنشر بترخيص مجتمع Llama 3.2 (الوسم llama3.2). النماذج الأصغر أرخص تشغيلًا؛ وكفاية 3B لفرز صندوق بريدك تحتاج إلى مجموعة اختبار خاصة بك.',
          '**Mistral Large 3.** تذكر بطاقة mistralai/Mistral-Large-3-675B-Instruct-2512 على Hugging Face ترخيص Apache-2.0؛ وبإجمالي 675 مليار معامل لا يصلح لمحطة عمل واحدة. وإذا استدعيت بدلًا من ذلك واجهة Mistral المستضافة فلم تعد البنية محلية: يذكر مركز مساعدة Mistral أن البيانات تُستضاف افتراضيًا في الاتحاد الأوروبي، وأن نقطة نهاية أمريكية يمكن اختيارها، وأن البيانات قد تُنقل مؤقتًا خارج الاتحاد بحسب الميزة إلى مواقع مدرجة في تبويب «Subprocessors» في Trust Center. وعندئذ ينطبق عقد معالج بموجب المادة 28 وتحليل للنقل.',
          '**تجنّب الخيارات غير المُتحقَّق منها.** اختبر أي نموذج على عيّنة من مستنداتك بحثًا عن استدعاءات أدوات مشوّهة ومعاملات خاطئة قبل الإنتاج، وأعد الاختبار بعد كل تغيير في النموذج أو التكميم.',
          'لبيانات المقارنة، راجع [أفضل النماذج المحلية لاستدعاء الأدوات في 2026](/ar/power-local-llm/best-local-models-tool-calling-2026)؛ ولتحديد الحجم راجع [دليل عتاد النماذج اللغوية المحلية](/ar/local-llms/local-llm-hardware-guide).',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'تعرض صفحات مكتبة Ollama الأحجام والقدرات، لكنها لم تعرض ترخيصًا في صفحتي Gemma 4 وGLM-4.7 Flash اللتين قرأهما PromptQuorum؛ والتراخيص أعلاه مأخوذة من بطاقات النماذج على Hugging Face.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'مقارنة مكدسات الوكلاء للاستخدام المؤسسي',
        content:
          '**تُوصف هنا أربع بيئات تشغيل للوكلاء.** وهي تختلف في طريقة عمل بوابات الموافقة وفي مقدار سجل التدقيق الذي تبنيه بنفسك. قُرئت الإصدارات والتراخيص وآخر نشاط للمشروع من صفحات GitHub الخاصة بالمشاريع في 22 ديسمبر 2026.',
        columns: [
          'بيئة التشغيل',
          'الإعداد',
          'بوابات الموافقة',
          'أثر التدقيق',
          'الأفضل لـ',
        ],
        rows: [
          {
            'بيئة التشغيل': 'Cline (VS Code)',
            'الإعداد': 'إضافة VS Code',
            'بوابات الموافقة': 'لكل استدعاء؛ مفاتيح موافقة تلقائية بحسب الفئة',
            'أثر التدقيق': 'سجل داخل الإضافة؛ صدِّره بنفسك',
            'الأفضل لـ': 'سير عمل قريب من التطوير داخل IDE',
          },
          {
            'بيئة التشغيل': 'Goose + MCP',
            'الإعداد': 'Homebrew أو سكربت؛ config.yaml',
            'بوابات الموافقة': 'Manual Approval (الافتراضي Autonomous)',
            'أثر التدقيق': 'ابنِه أو أضفه',
            'الأفضل لـ': 'سير عمل CLI وبلا واجهة',
          },
          {
            'بيئة التشغيل': 'n8n مستضاف ذاتيًا + Ollama',
            'الإعداد': 'Docker + عقد LLM في n8n',
            'بوابات الموافقة': 'human-in-the-loop لاستدعاءات الأدوات',
            'أثر التدقيق': 'سجل تنفيذ n8n',
            'الأفضل لـ': 'مسارات ثابتة بخطوات نموذج',
          },
          {
            'بيئة التشغيل': 'LangGraph + Ollama',
            'الإعداد': 'مشروع Python',
            'بوابات الموافقة': 'interrupt() مع checkpointer',
            'أثر التدقيق': 'تبنيه بنفسك',
            'الأفضل لـ': 'سير عمل إنتاج مخصص',
          },
        ],
        items: [
          '**Cline.** Apache-2.0؛ أحدث إصدار v4.1.30 في 16 ديسمبر 2026 (GitHub). تذكر وثائقه أن الموافقة التلقائية تُقيَّم لكل استدعاء أداة وتوفر مفاتيح بحسب الفئة ووضع YOLO الذي يوافق على كل شيء، وتنص على أن Cline لا يستخدم قائمة سماح ثابتة. أبقِ مفاتيح الإرسال والكتابة مطفأة.',
          '**Goose.** Apache-2.0؛ نُقل المستودع إلى aaif-goose/goose؛ أحدث إصدار v1.64.0 في 17 ديسمبر 2026. تسرد وثائقه أوضاع الأذونات Autonomous وManual Approval وSmart Approval وChat Only وتذكر Autonomous، الذي يعمل دون طلبات موافقة، بوصفه الافتراضي؛ فاختر Manual Approval لسير العمل المؤسسي. وتُضبط الإضافات تحت المفتاح `extensions` في `~/.config/goose/config.yaml`.',
          '**n8n.** الشيفرة المصدرية متاحة بترخيص Sustainable Use License وهو ليس ترخيصًا مفتوح المصدر؛ والملفات التي يحتوي اسمها على `.ee.` تحتاج إلى ترخيص Enterprise (ملف LICENSE.md في مستودع n8n). أحدث إصدار n8n@3.7.4 في 18 ديسمبر 2026. تصف وثائق n8n طلب موافقة بشرية قبل أن ينفّذ AI Agent أداة مختارة، عبر قنوات منها Slack وTeams وGmail؛ فتحقق من أن قناة الموافقة المختارة تُبقي البيانات داخل حدودك.',
          '**LangGraph.** MIT؛ أحدث إصدار 1.3.6 في 22 ديسمبر 2026. تُوقف `interrupt()` في الوثائق استدعاء الأداة لحين الموافقة، ويحفظ checkpointer الحالة.',
          '**طبقة التقديم.** Ollama (MIT، v0.40.25 في 19 ديسمبر 2026) وvLLM (Apache-2.0، v0.35.0 في 8 ديسمبر 2026).',
          'لتقييم ما يعمل بموثوقية، راجع [وكلاء الذكاء الاصطناعي المحلي في 2026: ما يعمل فعلاً (وما لا يزال يخفق)](/ar/power-local-llm/autonomous-local-agents-actually-work).',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'أيًّا كانت بيئة التشغيل، اختبر بوابة الموافقة نفسها: تأكد من أن إجراء الإرسال أو الكتابة لا يمكن أن يعمل قبل الموافقة وأن السجل يُظهر من وافق.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند نشر وكلاء محليين في سير العمل المؤسسي الأوروبي',
        items: [
          '**الخطأ 1: غياب فحص تقييم الأثر.** تضع المادة 35 الفقرة 1 من GDPR التقييم قبل المعالجة. وتسجل مذكرة فحص قصيرة سبب الحاجة إلى تقييم الأثر أو عدمها.',
          '**الخطأ 2: اعتماد على السحابة داخل مكدس «محلي».** قد تُرسل OCR والتضمينات والقياس عن بُعد وقنوات التحديث ووصول الدعم أو نموذج مستضاف احتياطي بيانات شخصية إلى الخارج. ارصد كل تدفق بيانات واختبر الحركة الخارجة، بما في ذلك سلوك الوكيل حين يتعطل النموذج المحلي.',
          '**الخطأ 3: غياب بوابة موافقة على الكتابة والإرسال.** الافتراضي في بعض بيئات التشغيل أن تعمل دون سؤال (مثل وضع Autonomous في Goose). اضبط الوضع عن قصد.',
          '**الخطأ 4: خلط البيانات الشخصية وبيانات الأعمال في مساحة عمل واحدة.** حدّد دليل العمل ومخزن المتجهات وبيانات الاعتماد لكل سير عمل حتى يمكن إثبات تحديد الغرض.',
          '**الخطأ 5: افتراض أن المحلي يعني الآمن.** يتولى المشغّل الآن التحديثات وضبط الوصول وعزل الشبكة، وقد يوجَّه الوكلاء الذين يقرؤون محتوى غير موثوق بواسطة ذلك المحتوى.',
          '**الخطأ 6: إعادة استخدام سجل لغرض جديد.** استخدام سجلات الوكلاء لتقييم العاملين غرض جديد بموجب GDPR، وقد يكون استخدامًا جديدًا من الملحق III (البند 4 الفقرة ب) ومسألة لمجلس العمال.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[اللائحة (EU) 2024/1689 (AI Act)، EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) — قُرئت في 22 ديسمبر 2026: المواد 2 و3 و4 و5 و6 و25 و26 و50 و113 والملحق III.',
          '[اللائحة (EU) 2026/1744 (الحزمة الرقمية الشاملة للذكاء الاصطناعي)، EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) — قُرئت في 22 ديسمبر 2026: المادتان 4 و113 المعدّلتان والانتقال في المادة 50 الفقرة 2.',
          '[اللائحة (EU) 2016/679 (GDPR)، EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) — قُرئت في 22 ديسمبر 2026: المواد 5 و6 و22 و30 و32 و35.',
          '[محكمة العدل، C-634/21 (SCHUFA Holding)، 7 ديسمبر 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634) — منطوق الحكم بشأن المادة 22 الفقرة 1 من GDPR.',
          '[صفحة إجراءات COM(2025) 837، EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/HIS/?uri=CELEX:52025PC0837) — قُرئت في 22 ديسمبر 2026: الاقتراح مدرج ولا قانون معتمد.',
          '[رأي EDPB 28/2024 بشأن نماذج الذكاء الاصطناعي](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) — قُرئ العنوان وتاريخ الاعتماد فقط (18 ديسمبر 2024).',
          '[المادة 87 من BetrVG](https://www.gesetze-im-internet.de/betrvg/__87.html) و[المادة 90](https://www.gesetze-im-internet.de/betrvg/__90.html) و[المادة 80](https://www.gesetze-im-internet.de/betrvg/__80.html) و[المادة 95](https://www.gesetze-im-internet.de/betrvg/__95.html) و[المادة 203 من StGB](https://www.gesetze-im-internet.de/stgb/__203.html) — قُرئت في 22 ديسمبر 2026.',
          '[المحكمة الاتحادية للعمل، 1 ABR 16/23، 16 يوليو 2024](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/) — معيار الصلاحية الموضوعية بموجب المادة 87 الفقرة 1 البند 6 من BetrVG.',
          '[المادة 121 من StGB النمساوي، RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121) — قُرئت في 22 ديسمبر 2026.',
          '[مؤتمر سلطات حماية البيانات الألمانية (DSK): إرشادات بشأن الذكاء الاصطناعي وحماية البيانات](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html) — قُرئت القائمة في 22 ديسمبر 2026: إرشاد مايو 2024 والتدابير التقنية والتنظيمية يونيو 2025 وRAG أكتوبر 2025.',
          '[مركز مساعدة Mistral: أين تُخزَّن البيانات](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) — قُرئ في 22 ديسمبر 2026.',
          '[BayLDA، KI und Datenschutz (قسم وكلاء الذكاء الاصطناعي)](https://www.lda.bayern.de/de/ki.html) — قُرئت في 22 ديسمبر 2026؛ الصفحة بالألمانية والملخص أعلاه هو قراءة PromptQuorum.',
          'المادة 27 من اللائحة (EU) 2024/1689، واستبدال فقرتها 4 باللائحة (EU) 2026/1744، والمادة 36 من اللائحة (EU) 2016/679 — قُرئت في 22 ديسمبر 2026 على EUR-Lex عبر الروابط الثلاثة أعلاه.',
          '[Cline](https://github.com/cline/cline) و[Goose](https://github.com/aaif-goose/goose) و[n8n](https://github.com/n8n-io/n8n) و[LangGraph](https://github.com/langchain-ai/langgraph) و[Ollama](https://github.com/ollama/ollama) و[vLLM](https://github.com/vllm-project/vllm) — قُرئت الإصدارات والتراخيص في 22 ديسمبر 2026؛ والوثائق على docs.cline.bot وgoose-docs.ai وdocs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — ليس قانونًا أوروبيًا وغير ملزم؛ ويمكن استخدام بنيته Govern وMap وMeasure وManage قائمةَ مراجعة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل وكلاء الذكاء الاصطناعي المحلي متوافقون مع GDPR افتراضيًا؟',
            a:
              'لا. حين يبقى النموذج وخوادم الأدوات والبيانات داخل بنية المسؤول عن المعالجة التحتية، لا يوجد في خطوة الاستدلال مورّد ذكاء اصطناعي بصفة معالج ولا نقل إلى دولة ثالثة. وتبقى التزامات المسؤول بموجب اللائحة (EU) 2016/679: الأساس القانوني (المادة 6) والمبادئ (المادة 5) والسجلات (المادة 30) والأمن (المادة 32) وتقييم الأثر حيث تنطبق المادة 35. هذه معلومات وليست استشارة قانونية.',
          },
          {
            q:
              'متى تسري قواعد المخاطر العالية في AI Act بعد الحزمة الرقمية الشاملة لعام 2026؟',
            a:
              'عدّلت اللائحة (EU) 2026/1744، المنشورة في الجريدة الرسمية في 24 يوليو 2026، المادة 113 من اللائحة (EU) 2024/1689: يسري الفصل III الأقسام 1 إلى 3 من 2 ديسمبر 2027 على الأنظمة عالية المخاطر بموجب المادة 6 الفقرة 2 والملحق III، ومن 2 أغسطس 2028 على المادة 6 الفقرة 1 والملحق I. وليست محظورات المادة 5 والمادة 50 ضمن هذا الإرجاء.',
          },
          {
            q: 'أي سير عمل قد يكون عالي المخاطر بموجب AI Act؟',
            a:
              'يسرد الملحق III الاستخدامات. وأرجح ما يمس الفرق المؤسسية يقع في مجال التوظيف (التوظيف أو الاختيار وقرارات شروط العمل وتوزيع المهام بحسب السلوك أو السمات ومراقبة الأداء وتقييمه) وتقييم الجدارة الائتمانية لأشخاص طبيعيين. وتتيح المادة 6 الفقرة 3 استثناءً لبعض المهام الضيقة أو التحضيرية، لكن ليس حين ينمّط النظام أشخاصًا طبيعيين. قراءة PromptQuorum: القوالب الخمسة هنا ليست استخدامات من الملحق III بذاتها.',
          },
          {
            q: 'هل شركتي مزوّد أم جهة نشر إذا بنت وكيلها من مكونات مفتوحة؟',
            a:
              'يحتاج ذلك إلى تقييم. تعرّف المادة 3 البند 3 المزوّد بأنه من يطوّر نظام ذكاء اصطناعي أو يكلّف بتطويره ويطرحه في السوق أو يضعه في الخدمة باسمه أو علامته التجارية، وتُدخل المادة 3 البند 11 في وضع الخدمة التوريد للاستخدام الذاتي في الاتحاد. وتجعل المادة 25 الفقرة 1 البند ج جهة النشر مزوّدًا لنظام عالي المخاطر إذا غيّرت الغرض المقصود لنظام غير عالي المخاطر بحيث يصبح كذلك. استشر مختصًا قانونيًا قبل الاعتماد على افتراض «جهة نشر فقط».',
          },
          {
            q: 'هل أحتاج إلى تقييم أثر لوكيل فرز البريد؟',
            a:
              'يتوقف ذلك على الحالة. تتطلب المادة 35 الفقرة 1 من GDPR تقييم الأثر حين يُرجَّح أن تنتج المعالجة خطرًا مرتفعًا، وتنشر السلطات الرقابية قوائم بموجب المادة 35 الفقرة 4. وصندوق يحتوي بيانات عاملين أو متقدمين لوظائف أو فئات خاصة أرجح أن يبلغ هذه العتبة من صندوق info@ عام. وتُظهر مذكرة فحص مكتوبة كيف اتُّخذ القرار.',
          },
          {
            q: 'هل يجب إشراك مجلس العمال حين يعالج وكيل بيانات العاملين؟',
            a:
              'في ألمانيا قد يكون ذلك لازمًا. تمنح المادة 87 الفقرة 1 البند 6 من BetrVG مجلس العمال حق المشاركة في القرار بشأن المنشآت التقنية المعدّة لمراقبة سلوك العاملين أو أدائهم، وفي القرار 1 ABR 16/23 (16 يوليو 2024) عدّت المحكمة الاتحادية للعمل الصلاحية الموضوعية للمراقبة معيارًا حاسمًا. وتتطلب المادة 90 الفقرة 1 البند 3 كذلك الإعلام بالاستخدام المخطط للذكاء الاصطناعي. استشر محاميًا مختصًا في قانون العمل بشأن نظامك.',
          },
          {
            q: 'هل يمكن أن يكون نموذج سحابي جزءًا من سير عمل وكيل محلي؟',
            a:
              'تقنيًا نعم، لكن المعالجة حينئذ لم تعد محلية. يعمل مزوّد النموذج المستضاف عادة بصفة معالج (المادة 28 من GDPR)، ويحتاج أي نقل خارج الاتحاد إلى أساس من الفصل الخامس. فمركز مساعدة Mistral مثلًا يذكر الاستضافة في الاتحاد افتراضيًا ونقطة نهاية أمريكية يمكن اختيارها ونقلًا مؤقتًا خارج الاتحاد بحسب الميزة.',
          },
          {
            q: 'كم ينبغي الاحتفاظ بسجلات الوكلاء؟',
            a:
              'لا توجد مدة موحدة في GDPR. تحدد المادة 26 الفقرة 6 من AI Act ستة أشهر على الأقل لسجلات الأنظمة عالية المخاطر الخاضعة لسيطرة جهة النشر ما لم يُنص على خلاف ذلك. ويجب أن تستوفي السجلات التي تحتوي بيانات شخصية أيضًا تحديد مدة التخزين (المادة 5 الفقرة 1 البند هـ من GDPR). وقد تتطلب القواعد القطاعية أو الضريبية احتفاظًا أطول بسجلات الأعمال الأساسية؛ فتحقق منها على حدة.',
          },
          {
            q: 'ماذا يجب أن أفعل بشأن محو أمية الذكاء الاصطناعي؟',
            a:
              'تنص المادة 4 من اللائحة (EU) 2024/1689، بعد استبدالها باللائحة (EU) 2026/1744، على أن المزوّدين وجهات النشر يتخذون تدابير لدعم تنمية محو أمية الذكاء الاصطناعي. احتفظ بسجل للتدابير المتخذة، مثل التدريب على حقن الأوامر وعلى ما يجوز للوكيل فعله وما لا يجوز.',
          },
          {
            q:
              'هل أحتاج إلى عقد معالجة بموجب المادة 28 من GDPR مع وكلاء الذكاء الاصطناعي المحلي؟',
            a:
              'قراءة PromptQuorum: في خطوة الاستدلال لا ينشأ عقد مع مورّد ذكاء اصطناعي إذا كان النموذج وخوادم الأدوات والبيانات تعمل داخل بنية المسؤول عن المعالجة التحتية وحدها ولا يعالج أي مزوّد خدمة خارجي بيانات شخصية. أما ما إذا كانت الاستضافة أو النسخ الاحتياطي أو الدعم مع الوصول إلى البيانات تتطلب عقدًا بموجب المادة 28 الفقرة 3 من GDPR فيجب تقييمه حالة بحالة. يُستحسن تسجيل هؤلاء المزوّدين قبل وصف الوكيل بأنه «محلي». هذه ليست استشارة قانونية.',
          },
          {
            q:
              'هل يسري واجب محو أمية الذكاء الاصطناعي على الشركات الصغيرة والمتوسطة التي ليس لديها قسم لحماية البيانات؟',
            a:
              'لم يجد PromptQuorum في نص المادة 4 من اللائحة (EU) 2024/1689 (قُرئ في 22 ديسمبر 2026) أي حد للحجم؛ أما ما إذا كانت هناك تيسيرات للشركات الصغيرة والمتوسطة في موضع آخر فلم يفحصه PromptQuorum لهذه الصفحة. وتحديد الحاجة إلى تقييم الأثر يخضع للمادة 35 من GDPR لا لحجم الشركة. ويمكن لاستشارة خارجية في حماية البيانات أن توثّق الفحص الأولي.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[RAG محلي للبيانات التجارية الخاصة](/ar/power-local-llm/local-rag-for-private-business-data) — معمارية جانب البيانات وضوابط الوصول التي يعتمد عليها هؤلاء الوكلاء.',
          '[ربط Ollama بقواعد البيانات وAPIs مع MCP: إعداد وكيل محلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — طبقة البروتوكول لأدوات نظام الملفات وقاعدة البيانات والمتصفح وGitHub.',
          '[وكلاء الذكاء الاصطناعي المحلي في 2026: ما يعمل فعلاً (وما لا يزال يخفق)](/ar/power-local-llm/autonomous-local-agents-actually-work) — ملاحظات عن موثوقية بيئات تشغيل الوكلاء.',
          '[استبدال Zapier بوكلاء الذكاء الاصطناعي المحلي](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — قوالب n8n وOllama لسير العمل ذي المسار الثابت.',
          '[أفضل النماذج المحلية لاستدعاء الأدوات في 2026](/ar/power-local-llm/best-local-models-tool-calling-2026) — مقارنة استدعاء الأدوات للنماذج المناقشة هنا.',
          '[قائمة تحقق الأمان والخصوصية للنماذج اللغوية المحلية](/ar/local-llms/local-llm-security-privacy-checklist) — ضوابط الأمان للعتاد الذي يشغّل هذه الأعمال.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage:
      '/images/local-ai-agents-business-workflows-eu-compliance-overview-hero-ko.webp',
    slug: 'local-ai-agents-business-workflows-eu-compliance',
    title: '비즈니스 워크플로를 위한 로컬 AI 에이전트: GDPR·EU AI Act 가이드 2026',
    seoTitle: '로컬 AI 에이전트 업무 도입: GDPR·AI Act 2026',
    intro:
      '모델, 도구 서버, 데이터를 자체 인프라 안에 두면 추론 단계에서는 AI 공급업체와의 처리자 계약과 제3국 이전이라는 두 가지 GDPR 문제가 없어질 수 있습니다. GDPR 자체, EU AI 규정, 독일에서는 공동결정과 직업상 비밀유지 의무는 사라지지 않습니다. 이 가이드는 5가지 업무 워크플로 템플릿, 규정(EU) 2016/679와 규정(EU) 2024/1689(규정(EU) 2026/1744로 개정)의 의무가 적용될 수 있는 지점, PromptQuorum이 2026년 12월 22일에 읽은 각 도구와 모델의 라이선스와 버전을 설명합니다. 정보 제공이며 법률 자문이 아닙니다.',
    metaDescription:
      '문서, 이메일, 보고서용 로컬 AI 에이전트를 EU 법 관점에서 정리합니다. GDPR 의무, 규정(EU) 2026/1744 이후 AI 규정 적용일, 독일 공동결정. 법률 자문이 아닙니다.',
    twitterDescription:
      'EU 업무 워크플로의 로컬 AI 에이전트: 5가지 템플릿, GDPR 의무, 규정(EU) 2026/1744 이후 AI 규정 적용일, 독일 사업장협의회. 법률 자문이 아닙니다.',
    current_models_mentioned: [
      'Gemma 4 31B',
      'GLM-4.7 Flash',
      'Qwen3 32B',
      'Llama 3.2 3B',
      'Llama 3.3 70B',
      'Mistral Large 3',
    ],
    audience:
      'GDPR, EU AI 규정, 독일 노동법·직업법 아래에서 로컬 AI 에이전트를 도입하는 기업 팀, 데이터 보호 책임자, 컴플라이언스 담당자, IT 책임자. 한국 기업을 위한 참고 사항도 포함합니다.',
    readTime: '15분 분량',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 AI 에이전트',
    targetKeywords: [
      '로컬 AI 에이전트 GDPR',
      'EU AI Act 업무 에이전트',
      '로컬 LLM 업무 워크플로',
      '온프레미스 AI 에이전트',
      'GDPR AI 에이전트 DPIA',
      '개인정보 보호법 AI 에이전트',
    ],
    leadAnswerBlock:
      '**로컬에서 AI 에이전트를 실행하면 추론 단계에서 AI 공급업체를 처리자로 두는 관계와 제3국 이전이 없어질 수 있지만, GDPR, EU AI 규정, 독일 공동결정의 의무는 남을 수 있습니다. 부속서 III의 고위험 규정은 2027년 12월 2일부터 적용됩니다(규정(EU) 2026/1744). 정보 제공이며 법률 자문이 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 AI 에이전트는 업무 워크플로에서 GDPR을 준수합니까?',
        answer:
          '기본적으로는 아닙니다. 모델, 도구 서버, 데이터가 컨트롤러 자체 인프라 안에서 실행되면, 추론 단계에서는 처리자 역할을 하는 AI 공급업체도 제3국 이전도 없습니다. 컨트롤러 자신의 의무는 남습니다. 적법 근거(제6조), 제5조의 원칙, 처리의 보안(제32조), 처리 활동 기록(제30조), 제35조가 적용되는 경우의 데이터 보호 영향평가입니다. EU AI 규정은 모델이 어디서 실행되느냐가 아니라 용도에 따라 달라지는 두 번째 층을 더합니다. 규정(EU) 2026/1744는 부속서 III의 고위험 규정을 2027년 12월 2일로 연기했지만, 제5조의 금지 규정과 제50조의 투명성 규정은 연기 대상이 아닙니다. 이 가이드는 정보 제공이며 법률 자문이 아닙니다.',
        bullets: [
          '로컬 운영이 바꾸는 것은 누가 처리자인지와 데이터가 어디로 흐르는지입니다. 컨트롤러의 GDPR 의무(제5조, 제6조, 제30조, 제32조, 제35조)는 바뀌지 않습니다.',
          'AI 규정의 의무는 용도에 따라 붙습니다. 채용이나 성과 모니터링 같은 부속서 III의 용도는 고위험이며, 그 규정은 2027년 12월 2일부터 적용됩니다(규정(EU) 2026/1744).',
          '제4조(AI 리터러시), 제5조(금지 관행), 제50조(투명성)는 연기되지 않았습니다. 제4조는 이제 AI 리터러시 개발을 지원하는 조치를 요구합니다.',
          '독일에서는 근로자의 행동이나 성과를 감시할 수 있는 시스템에 대해 BetrVG 제87조 제1항 제6호가 사업장협의회에 공동결정권을 줄 수 있습니다. §203 StGB는 일부 직업이 고객의 비밀을 누설한 경우의 형사책임을 정합니다.',
          'PromptQuorum은 2026년 12월 22일에 1차 문서를 읽었습니다. 읽지 못한 출처는 본문에 명시합니다.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      {
        label: '핵심 요점',
        anchor: '#key-takeaways',
      },
      {
        label: '빠른 사실',
        anchor: '#quick-facts',
      },
      {
        label: '로컬 AI 에이전트가 기업 팀에게 하는 일',
        anchor: '#what-agents-do',
      },
      {
        label: '5가지 기업 워크플로 템플릿',
        anchor: '#workflow-templates',
      },
      {
        label: 'EU AI Act: 적용일, 역할, 위험 등급',
        anchor: '#ai-act',
      },
      {
        label: '에이전트 워크플로를 위한 GDPR 통제',
        anchor: '#gdpr-controls',
      },
      {
        label: '독일: 사업장 협의회 및 §203 StGB',
        anchor: '#dach-specifics',
      },
      {
        label: '적합한 모델 선택',
        anchor: '#model-pick',
      },
      {
        label: '에이전트 스택 비교',
        anchor: '#stack-comparison',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 읽을거리',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**로컬 운영이 바꾸는 것은 데이터 흐름이며, 컨트롤러의 의무가 아닙니다.** 모델, 도구 서버, 데이터가 컨트롤러의 인프라 안에 머물면 추론 단계에서는 AI 공급업체를 처리자로 두는 관계도 제3국 이전도 없습니다. 적법 근거, 데이터 최소화, 보안, 처리 활동 기록, 제35조가 적용되는 경우의 DPIA는 남습니다.',
          '**5가지 워크플로 템플릿이 일반적인 업무 용도를 다룹니다.** 문서 접수와 분류, 답장 초안이 있는 이메일 분류, 회의 요약과 실행 항목 추출, 컴플라이언스 보고서 생성, 발주서 대조가 있는 송장 처리입니다.',
          '**AI 규정의 적용일은 2026년에 바뀌었습니다.** 규정(EU) 2026/1744(2026년 7월 24일 공포)는 부속서 III의 고위험 규정을 2027년 12월 2일로, 부속서 I의 규정을 2028년 8월 2일로 연기했습니다. 제5조의 금지 규정, 제50조의 투명성, 제4조의 AI 리터러시는 연기되지 않았습니다.',
          '**위험 등급은 용도를 따릅니다.** 같은 에이전트 스택도 일반 업무 도구일 수 있고, 자연인의 채용, 성과 모니터링, 신용 평가에 쓰이면 부속서 III의 용도가 될 수 있습니다. 용도를 바꾸면 운영자가 제공자가 될 수 있습니다(제25조 제1항 c호).',
          '**독일에서는 두 층이 더해집니다.** 사업장협의회의 공동결정(BetrVG 제87조 제1항 제6호, AI 계획 정보에 관한 제90조)과 직업상 비밀유지(§203 StGB)이며, 후자는 \'그 밖의 협력자\' 규정을 포함합니다.',
          '**참조 스택:** 도구 호출 모델을 제공하는 Ollama 또는 vLLM, 쓰기와 전송에 사람의 승인을 두는 에이전트 실행 환경(Cline, Manual Approval 모드의 Goose, n8n의 human-in-the-loop 또는 LangGraph interrupt), 추가 전용 감사 로그입니다.',
          '**흔한 세 가지 실패:** DPIA 사전 검토 없음, 개인 데이터와 업무 데이터가 같은 에이전트 작업 공간에 있음, 외부로 나가는 작업에 승인 게이트 없음.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**아키텍처:** Ollama 또는 vLLM, 도구 호출 모델, 에이전트 실행 환경, 감사 로그, RAG 저장소. 모두 컨트롤러 인프라 안에 둡니다.',
          '**다루는 워크플로:** 문서 접수, 이메일 분류, 회의 요약, 컴플라이언스 보고서, 송장 처리.',
          '**EUR-Lex에서 읽은 AI 규정 적용일:** 제5조와 제I장·제II장은 2025년 2월 2일부터(새 호는 2026년 12월 2일부터), 부속서 III의 고위험 규정은 2027년 12월 2일부터, 부속서 I은 2028년 8월 2일부터(규정(EU) 2026/1744로 개정된 제113조).',
          '**PromptQuorum이 5개 템플릿을 읽는 방식:** 어느 것도 단독으로는 부속서 III에 열거되지 않습니다. 자연인의 채용, 성과 모니터링, 신용 평가에 쓰이면 각 템플릿은 부속서 III의 용도가 됩니다.',
          '**DPIA:** GDPR 제35조 제1항은 높은 위험을 초래할 가능성이 큰 처리에 이를 요구합니다. 제35조 제4항은 감독기관의 목록 공표를 허용합니다. AI 규정 제26조 제9항은 고위험 시스템에 대해 둘을 연결합니다.',
          '**로그 보관:** AI 규정 제26조 제6항은 배포자의 통제 아래 있는 고위험 시스템 로그를 달리 정하지 않는 한 최소 6개월 보관하도록 정합니다. 개인 데이터가 든 로그에는 GDPR의 보관 기간 제한(제5조 제1항 e호)이 적용됩니다.',
          '**Ollama가 표시하는 크기:** gemma4:31b는 19~20GB, glm-4.7-flash는 q4_K_M에서 19GB, qwen3:32b는 20GB, llama3.3:70b는 43GB, llama3.2:3b는 2.0GB입니다(라이브러리 페이지를 2026년 12월 22일에 읽음).',
        ],
      },
      whatAgentsDo: {
        id: 'what-agents-do',
        title: '로컬 AI 에이전트가 기업 팀에게 하는 일',
        content:
          '**로컬 AI 에이전트는 운영자 자체 인프라 안에서 실행되는 도구 호출 모델이며, 읽기와 쓰기 동작 사이에 명시적인 승인 게이트를 둡니다.** 채팅 어시스턴트도, 결정론적인 워크플로 자동화도 아닙니다. 어떤 도구를 어떤 인수로 호출할지는 모델이 결정합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 AI 에이전트는 도구 호출 모델, 도구 모음, 승인 게이트를 운영자 자체 인프라 안에서 실행하는 구성입니다.',
          },
          {
            type: 'plain-terms',
            text:
              '에이전트는 파일을 읽고, 데이터베이스를 조회하고, 이메일을 작성하거나 보내고, 내부 API를 호출할 수 있는 모델이며, 쓰거나 보내는 동작은 사람이 승인합니다. 모델, 도구, 로그를 직접 운영하면 추론 단계에서 AI 공급업체를 사슬에서 뺄 수 있습니다. 데이터에 대한 GDPR 의무와 용도에 따라 붙는 AI 규정 의무는 운영자에게 남습니다.',
          },
        ],
        items: [
          '**정의:** 모델, 도구 모음(파일 시스템, 데이터베이스, 이메일, 캘린더, 내부 API), 쓰기마다의 승인 게이트가 합쳐진 것이 에이전트입니다. 모델이 제안하고, 실행 환경이 실행하며, 상태를 바꾸거나 네트워크 밖으로 나가는 동작은 사람이 승인합니다.',
          '**자동화 도구와의 차이.** n8n, Zapier, Make는 명시적인 트리거와 분기를 가진 워크플로 자동화입니다. 에이전트는 실행 중에 다음 도구를 고릅니다. 경로가 고정이면 자동화, 입력마다 달라지면 에이전트가 맞습니다.',
          '**채팅 어시스턴트와의 차이.** 채팅 어시스턴트는 텍스트를 돌려줍니다. 에이전트는 받은편지함을 읽고 메시지를 분류하며 초안을 대기열에 넣을 수 있으므로, 의도하지 않은 동작, 지나치게 넓은 데이터 접근, 읽은 내용을 통한 프롬프트 인젝션이라는 다른 위험이 생깁니다.',
          '**\'로컬\'이 바꿀 수 있는 것과 없는 것.** PromptQuorum이 제V장과 GDPR 제28조를 읽는 방식에 따르면, 컨트롤러 자체 시스템 안에 머무는 처리는 그 단계에서 제3국 수령자도 AI 처리자도 수반하지 않습니다. 호스팅 업체, 백업, 지원 접근, 업데이트 채널, 클라우드에 연결된 구성 요소는 따로 파악해야 할 문제입니다.',
          '**로컬 에이전트가 맞는 곳:** 개인 데이터(GDPR), 근로자 데이터(독일 사업장협의회의 권리), §203 StGB 대상 직업의 고객 비밀, 기밀 업무 데이터를 다루는 워크플로입니다. 공개 데이터만 다룬다면 호스팅 서비스가 더 간단할 수 있습니다. 더 저렴한지는 물량에 달려 있어 여기서는 평가하지 않습니다.',
          '프로토콜 계층은 [MCP로 Ollama를 데이터베이스와 API에 연결: 로컬 에이전트 설정 2026](/ko/power-local-llm/local-ai-agents-with-mcp)을 참고하십시오.',
        ],
      },
      workflowTemplates: {
        id: 'workflow-templates',
        title: '5가지 기업 워크플로 템플릿',
        content:
          '**이 다섯 가지 템플릿은 일반적인 업무 용도를 설명합니다.** 각각 트리거, 도구, 승인 패턴, 가동 전에 정리해야 할 AI 규정과 GDPR의 쟁점 순으로 적었습니다. AI 규정에 관한 설명은 PromptQuorum이 규정(EU) 2024/1689를 읽은 방식이며, 법적 분류가 아닙니다.',
        items: [
          '**1. 문서 접수와 분류.** 트리거: 감시 폴더의 PDF나 스캔본. 도구: 파일 시스템(읽기), 필요 시 OCR, 분류기, 데이터베이스(쓰기). 승인: 읽기와 분류는 자동, 문서에 개인이 언급될 때의 라우팅은 수동. AI 규정: 전문 제53항은 수신 문서를 범주로 분류하는 일을 제6조 제3항의 좁은 절차적 작업의 예로 들지만, 이 예외는 부속서 III 시스템에만 적용되며 시스템이 자연인을 프로파일링할 때는 적용되지 않습니다. GDPR: DPIA 사전 검토.',
          '**2. 답장 초안이 있는 이메일 분류.** 트리거: 감시 대상 받은편지함의 새 메시지. 도구: IMAP 또는 Graph API(읽기 전용), 분류기, 초안 저장소(쓰기). 승인: 분류와 초안 작성은 자동, 전송은 사람. AI 규정: 제50조 제1항은 자연인과 직접 상호작용하도록 의도된 시스템에 관한 것이며, 사람이 검토해 보내는 초안은 분명하게 해당하지 않으므로 채택한 해석을 문서화하십시오. GDPR: 근로자나 지원자 데이터가 든 받은편지함은 DPIA 사전 검토가 필요하고, 독일에서는 사업장협의회의 관여도 필요합니다.',
          '**3. 회의 요약과 실행 항목 추출.** 트리거: 저장소의 녹취록. 도구: 파일 시스템(읽기), 요약기, 추출기, 출력 대상(위키 또는 트래커 API). 승인: 요약은 자동, 외부 시스템에 올리는 항목은 수동. AI 규정: 참석자의 감정이나 정서 점수화를 추가하지 마십시오. 제5조 제1항 f호는 의료나 안전상의 이유를 제외하고 직장에서 자연인의 감정을 추론하는 AI 시스템을 금지합니다. GDPR: 처리 전에 녹음과 녹취의 적법 근거를 정리합니다.',
          '**4. 컴플라이언스 보고서 생성.** 트리거: 일정. 도구: 데이터베이스(읽기), 보고서 템플릿, 렌더러, 검토자 알림. 승인: 추출은 자동, 공개 보고서는 수동. AI 규정: 보고서가 개인을 평가하지 않는 한 부속서 III의 용도가 아닙니다. GDPR: 원본 데이터에 문서화된 적법 근거와 목적이 있는지 확인합니다. [구조화된 출력과 JSON 모드](/ko/prompt-engineering/structured-output-and-json-mode)와 함께 쓸 수 있습니다.',
          '**5. 송장 처리와 검증.** 트리거: 재무 받은편지함의 송장. 도구: 파일 시스템(읽기), OCR, ERP(발주서와 공급업체 읽기), 예외 대기열(쓰기). 승인: 추출과 발주서 대조는 자동, 불일치, 신규 공급업체, 고액은 수동. AI 규정: 단독으로는 부속서 III의 용도가 아닙니다. GDPR: 송장에는 자연인의 이름과 계좌 정보가 있을 수 있어, 다른 개인 데이터와 같은 최소화와 보관 규칙이 적용됩니다. 한국의 예(지역 사례이며 EU 법이 아님): 국세청 상담센터의 Q&A에 따르면 제출받은 전자세금계산서가 국세청에 전송되었는지는 승인번호, 공급자와 공급받는자의 사업자등록번호, 공급가액, 작성일자를 입력해 확인합니다([국세상담센터 자주묻는Q&A](https://call.nts.go.kr/call/qna/selectHomeQnaInfo.do?mi=12941&ctgId=CTG11711), PromptQuorum이 2026년 12월 22일에 읽음). 추출 항목에 이 필드들을 포함하면 대조가 쉬워집니다.',
          '**공통 패턴:** 읽기는 자동 승인할 수 있고, 외부 시스템을 바꾸거나 사람의 권리에 영향을 주는 단계에는 사람이 필요합니다. 감사 로그는 모든 결정을 기록합니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              '5가지 템플릿은 트리거와 출력이 다르지만 하나의 규칙을 공유합니다. 읽기는 자동 승인하고, 쓰기와 전송은 사람이 승인하며, 모든 동작은 추가 전용 로그에 남깁니다.',
          },
          {
            type: 'plain-terms',
            text:
              '지금 손으로 하고 있는 워크플로에 맞는 템플릿을 고르십시오. 에이전트가 읽고 분류하거나 초안을 쓰게 하고, 보내거나 쓰기 전에 결과를 사람의 대기열에 넣습니다. 가동 전에 그 템플릿이 AI 규정상 어떤 용도에 해당하는지, DPIA 사전 검토를 누가 맡는지 적어 두십시오.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '템플릿 하나로 시작하십시오. 문서 접수와 송장 처리는 승인 경계(라우팅, 지급)가 가장 분명하고, 나머지 셋이 재사용하는 감사 로그와 접근 통제를 갖추게 해 줍니다.',
          },
        ],
      },
      aiAct: {
        id: 'ai-act',
        title: 'EU AI Act: 적용일, 역할, 위험 등급',
        content:
          '**EU AI 규정(규정(EU) 2024/1689)은 모델이 어디서 실행되는지가 아니라 용도로 규율합니다.** PromptQuorum은 2026년 12월 22일에 EUR-Lex에서 이 규정과 규정(EU) 2026/1744의 관보 본문을 읽었습니다. 정보 제공이며 법률 자문이 아닙니다.',
        items: [
          '**규정(EU) 2026/1744 이후의 적용일.** 2026년 7월 8일 서명, 2026년 7월 24일 공포, 공포 후 3일째 발효. 개정된 제113조: 제I장과 제II장은 2025년 2월 2일부터 적용됩니다(제5조의 새 ba호, bb호와 제1a항, 제1b항은 2026년 12월 2일부터). 제III장 제1절~제3절은 제6조 제2항과 부속서 III에 따라 고위험으로 분류된 시스템에 2027년 12월 2일부터, 제6조 제1항과 부속서 I에는 2028년 8월 2일부터 적용됩니다. 2026년 8월 2일 이전에 시장에 출시된 생성형 시스템의 제공자는 2026년 12월 2일까지 제50조 제2항을 충족해야 했습니다. 이 경과 기간은 끝났습니다.',
          '**제4조, AI 리터러시(개정).** 개정된 제4조 제1항은 대체로 AI 시스템의 제공자와 배포자가 AI 리터러시 개발을 지원하는 조치를 취한다고 정합니다. 원래 조문은 직원이 충분한 수준의 AI 리터러시를 갖추도록 \'최선의 범위에서 보장하는\' 조치를 요구했습니다.',
          '**금지 관행(제5조).** 의료나 안전상의 이유를 제외하고 직장과 교육기관에서 자연인의 감정을 추론하는 AI 시스템(제5조 제1항 f호)과 사회적 점수화(c호)가 포함됩니다. 용도를 평가할 때는 제5조 자체를 읽으십시오.',
          '**기업 팀과 관련될 수 있는 부속서 III의 용도.** 고용: 채용이나 선발, 근로 조건에 영향을 주는 결정, 행동이나 개인 특성에 따른 업무 배정, 해당 관계에서 사람의 성과와 행동의 모니터링과 평가를 목적으로 하는 AI 시스템(제4항). 필수 서비스: 자연인의 신용도 평가나 신용 점수 산정. 사기 탐지는 제외합니다(제5항 b호).',
          '**제6조 제3항의 예외.** 부속서 III의 시스템도 의사결정 결과에 실질적 영향을 주지 않는 등 중대한 피해 위험을 초래하지 않으면 고위험이 아닙니다. 예컨대 좁은 절차적 작업이나 준비 작업입니다. 자연인을 프로파일링하면 항상 고위험입니다. 예외에 의존하는 제공자는 평가를 문서화해야 합니다(제6조 제4항).',
          '**투명성(제50조).** 제공자는 자연인과 직접 상호작용하는 시스템을, 명백한 경우를 제외하고, 당사자가 알 수 있도록 설계해야 합니다(제1항). 공공의 이익에 관한 사안을 대중에게 알릴 목적으로 게시되는 텍스트의 배포자는, 사람의 검토나 편집 통제를 거치고 자연인이나 법인이 편집 책임을 지는 경우를 제외하고, 인공적으로 생성되었음을 공개해야 합니다(제4항). 직원이 검토하는 내부 초안은 다른 상황입니다. PromptQuorum은 제50조에서 이를 다루는 문장을 찾지 못했으며, 채택한 해석을 문서화할 것을 권합니다.',
          '**제공자인가 배포자인가.** 제3조 제3호는 AI 시스템을 개발하거나 개발하게 하여 자신의 이름이나 상표로 시장에 출시하거나 사용에 들어가게 하는 자를 제공자로 정의하고, 제3조 제11호는 \'사용 개시\'에 \'연합 내 자체 사용\'을 위한 공급을 포함합니다. 개방형 구성 요소로 자체 에이전트를 조립해 내부에서 쓰는 조직은 배포자일 뿐이라고 가정하지 말고 자신의 역할을 평가받아야 합니다. 제25조 제1항 c호에 따라 배포자는 고위험이 아닌 시스템의 의도된 목적을 바꿔 고위험이 되게 하면 고위험 시스템의 제공자가 됩니다.',
          '**고위험 시스템 배포자의 의무(제26조, 부속서 III은 2027년 12월 2일부터).** 유능한 사람에 의한 인간 감독, 모니터링, 배포자의 통제 아래 자동 생성된 로그의 최소 6개월 보관(제6항), 직장에서 사용하기 전에 근로자 대표와 영향을 받는 근로자에게 알리는 일(제7항), 해당하는 경우 DPIA에 제공자의 정보를 사용하는 일(제9항)이 포함됩니다.',
          '**기본권 영향평가(제27조).** 제6조 제2항의 고위험 시스템을 배포하기 전에, 제27조 제1항은 공법상 기관이거나 공공 서비스를 제공하는 민간 주체인 배포자와, 부속서 III 제5호 (b)목·(c)목 시스템(자연인의 신용도와 신용 점수, 생명·건강보험의 위험 평가와 가격 책정)의 배포자에게 기본권에 미치는 영향의 평가를 요구합니다. 부속서 III 제2호의 시스템은 제외됩니다. 규정(EU) 2026/1744로 대체된 제27조 제4항은 GDPR 제35조의 DPIA를 상호 참조하거나 그 관련 부분을 포함하는 것을 허용합니다. PromptQuorum은 2026년 12월 22일에 EUR-Lex에서 제27조와 대체된 항을 읽었으며, 제27조를 부속서 III 시스템에 2027년 12월 2일부터 적용되는 제III장 규정의 일부로 읽습니다. 특정 조직이 제27조의 적용을 받는지는 법적 문제입니다.',
          '**오픈 소스에 관한 참고.** 제2조 제12항은 자유 오픈 소스 라이선스로 공개된 AI 시스템에는, 고위험 시스템으로 출시·사용되거나 제5조 또는 제50조에 해당하는 경우를 제외하고, 이 규정이 적용되지 않는다고 합니다. 특정 라이선스가 이에 해당하는지는 그 라이선스에 관한 법적 문제입니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'GDPR에 관한 별도의 \'디지털 옴니버스\'(COM(2025) 837, 절차 2025/0360/COD)의 상태: PromptQuorum이 2026년 12월 22일에 읽은 EUR-Lex 절차 페이지에는 2025년 11월 19일의 집행위원회 제안과 자문기구 의견이 있었고, 채택된 법령은 없었습니다. 거기서 제안된 규정은 현행 법이 아닙니다. 이사회의 권한 위임에 관한 보도 페이지는 읽지 못했습니다(HTTP 403).',
          },
          {
            type: 'note',
            text:
              '2026년 7월 24일 이전에 나온 해설은 이전 날짜를 보여 줄 수 있습니다. 이 절의 날짜는 EUR-Lex의 규정(EU) 2026/1744 관보 본문을 기준으로 합니다.',
          },
        ],
      },
      gdprControls: {
        id: 'gdpr-controls',
        title: '에이전트 워크플로를 위한 GDPR 통제',
        content:
          '**로컬 운영은 추론 단계에서 AI 공급업체를 처리자로 두는 관계와 이전을 없앨 수 있지만, 컨트롤러 자신의 GDPR 의무는 남습니다.** 여섯 가지 통제가 대부분의 에이전트 워크플로를 다룹니다. 조 번호는 규정(EU) 2016/679를 가리키며, 2026년 12월 22일에 EUR-Lex에서 읽었습니다.',
        items: [
          '**1. 적법 근거(제6조)와 특별 범주(제9조).** 배포 전에 워크플로별 근거를 문서화합니다. 특별 범주 데이터에는 제6조의 근거에 더해 제9조의 요건이 필요합니다. 독일의 근로자 데이터는 사업장협의회 절을 참고하십시오.',
          '**2. 원칙(제5조 제1항).** 데이터 최소화(c): 에이전트는 작업에 필요한 개인 데이터만 보아야 하므로 검색 계층에서 걸러 냅니다. 목적 제한(b): 송장용으로 만든 워크플로가 어느새 직원 평가로 번지지 않게 합니다. 보관 제한(e): 개인 데이터가 든 프롬프트, 출력, 벡터, 로그에는 보관 기간이 필요합니다.',
          '**3. 처리의 보안(제32조).** 접근 통제, 암호화, 패치, 네트워크 격리, 사고 대응 계획. 자체 호스팅 모델에서는 이 조치들이 운영자에게 있습니다. 취약점 관리, 접근 통제, 네트워크 격리, 보안 업데이트입니다. 에이전트가 읽는 내용은 신뢰할 수 없는 입력으로 취급하십시오. [프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security)을 참고하십시오.',
          '**4. 기록과 감사 로그.** 제30조는 처리 활동 기록을 요구합니다. 에이전트 로그에는 타임스탬프, 시작한 사용자, 승인한 사람, 모델 식별자와 버전, 인수가 포함된 도구 호출, 출력 참조를 무결성 보호가 있는 추가 전용 저장소에 남기는 것이 좋습니다. 프롬프트 전문을 개인의 신원과 함께 저장할지는 데이터 최소화의 결정입니다. 문구를 이름이 알려진 근로자와 연결하는 로그는 독일에서 공동결정권 문제도 일으킬 수 있습니다.',
          '**5. DPIA(제35조).** 처리가 높은 위험을 초래할 가능성이 큰 경우 처리 전에 필요합니다(제1항). 제3항은 결정의 근거가 되는 자동 처리에 기반한 개인적 측면의 체계적이고 광범위한 평가와 특별 범주의 대규모 처리 등을 듭니다. 감독기관은 제4항에 따라 목록을 공표합니다. 이메일 분류나 접수 에이전트에 필요한지는 데이터와 결정에 달려 있으며, 사전 검토 메모는 어느 쪽이든 저렴한 증거입니다. AI 규정과의 연결은 제26조 제9항을 참고하십시오.',
          '**6. 자동화된 결정(제22조).** 정보주체는 법적 효과 또는 이와 유사하게 중대한 영향을 미치는, 오로지 자동 처리에만 근거한 결정의 대상이 되지 않을 권리가 있습니다. C-634/21(2023년 12월 7일)에서 EU 사법재판소는 신용정보회사의 확률값 자동 산정이, 제3자가 계약 결정에 그 값을 크게 의존하는 경우 그 자체로 \'자동화된 개인 결정\'이라고 판단했습니다. PromptQuorum의 해석: 에이전트 출력을 단순히 추인하는 사람의 승인 단계는 이 판결에 비추어 평가해야 하며, 그것이 워크플로를 제22조에서 벗어나게 한다고 가정해서는 안 됩니다.',
          '**권한, 메모리, 정보주체의 권리(BayLDA).** 독일 바이에른주의 개인정보 감독기관(BayLDA)은 AI 페이지에서 AI 에이전트에 관한 안내를 공개하고 있으며, PromptQuorum은 2026년 12월 22일에 이를 읽었습니다. PromptQuorum이 읽은 바로는, 이 페이지는 에이전트가 작업에 필요한 데이터 저장소와 기능에만 접근해야 하고, 접근 범위는 사용 전에 정해야 하며, 가능하다면 데이터 저장소, 사용자, 작업, 기능별 등으로 권한을 기술적으로 제한해야 한다고 말합니다. 지속되는 메모리에 대해서는 목적, 기간, 재사용을 짚고, 에이전트의 메모리에 정보를 저장했다고 해서 반드시 모델 학습에 쓰이는 것은 아니라고 설명합니다. 개인정보는 저장된 상호작용, 에이전트의 메모리, 생성된 평가, 로그에 있을 수 있으므로 열람, 정정, 삭제 요구가 그곳까지 미칠 수 있어야 합니다. 또한 에이전트를 쓴다는 것만으로 DPIA 의무가 생기는 것은 아니며, 구체적인 처리에 따라 달라지고 그 결과는 기록해야 한다고 합니다. 이는 독일의 한 감독기관이 공개한 견해이며 법원의 판단이 아닙니다.',
          '**DPIA 후속 절차(제36조).** DPIA가 처리가 높은 위험을 초래할 것임을 보여주는데 컨트롤러가 이를 줄이는 조치를 취하지 않았다면, 제36조 제1항은 처리 전에 감독기관과 협의하도록 요구합니다. 제36조 제2항에 따라 감독기관은 협의 요청을 받은 날부터 최대 8주 안에 서면으로 조언하며, 이 기간은 6주 연장될 수 있습니다. 사전 검토가 그런 방향을 가리킨다면 이 대기 시간을 출시 전에 일정에 넣으십시오. PromptQuorum은 이 페이지의 어떤 워크플로가 그 단계에 이르는지는 평가하지 않았습니다.',
          '**모델과 개인 데이터.** 유럽데이터보호이사회는 2024년 12월 18일에 의견 28/2024 \'AI 모델 맥락에서의 개인 데이터 처리에 관한 일정한 데이터 보호 측면에 관하여\'(영어 제목: on certain data protection aspects related to the processing of personal data in the context of AI models)를 채택했습니다. PromptQuorum이 읽은 것은 제목과 날짜뿐이며 결론은 읽지 않았습니다. 모델 학습 데이터의 출처를 평가할 때는 직접 읽으십시오.',
          '**업종별 규정.** 금융 기관과 NIS2 대상 부문의 사업자에게는 예컨대 [규정(EU) 2022/2554(DORA)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng)와 [지침(EU) 2022/2555(NIS2)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng)에 따른 추가 ICT 위험 의무가 있을 수 있습니다. PromptQuorum은 이 페이지를 위해 이 법령들을 읽지 않았습니다.',
          '**한국 기업을 위한 참고.** 한국에서 개인정보를 처리하는 경우 개인정보 보호법과 개인정보보호위원회([PIPC](https://www.pipc.go.kr))의 감독이 별도로 적용될 수 있고, AI 기본법도 확인 대상일 수 있습니다. PromptQuorum은 이 페이지를 위해 이를 분석하지 않았으며, 여기에 적은 의무는 GDPR을 가리킵니다.',
          '**개인정보보호위원회의 AI 에이전트 가이드라인 예고.** [뉴시스](https://www.newsis.com/view/NISX20261207_0003898871)는 2026년 12월 7일 보도에서, 개인정보보호위원회 위원장이 AI 에이전트의 개인정보 보호 가이드라인을 2026년 12월 중 공개할 계획이며, 예약·주문 대행 같은 업무에서는 에이전트가 그 일에 필요한 최소한의 개인정보에만 접근해야 한다고 말했다고 전했습니다. PromptQuorum이 2026년 12월 22일에 읽은 것은 이 보도뿐이며, 가이드라인 본문은 읽지 않았고 공개 여부도 확인하지 못했습니다. 공개되면 개인정보보호위원회의 원문을 직접 확인하십시오.',
          '데이터 측 아키텍처는 [비공개 업무 데이터를 위한 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data)를 참고하십시오.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              '로컬 운영은 추론 단계에서 AI 공급업체를 처리자로 두는 관계와 이전을 없앨 수 있지만, 적법 근거, 최소화, 보안, 기록, 필요한 DPIA는 컨트롤러에게 남습니다.',
          },
          {
            type: 'plain-terms',
            text:
              '로컬로 바꾼다고 GDPR이 꺼지는 것은 아닙니다. 수령자 목록이 짧아질 수 있을 뿐입니다. 에이전트가 어떤 데이터를, 무엇을 위해, 얼마나 오래, 어떤 증거와 함께 다루는지에 관한 질문은 남으며, 같은 감사 로그가 GDPR 기록과 AI 규정 문서화를 모두 뒷받침할 수 있습니다.',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '제35조 제1항은 평가를 \'처리 전에\' 수행한다고 정합니다. 워크플로가 근로자, 지원자, 특별 범주 데이터를 다룬다면 DPIA 사전 검토를 설계 단계에서 하십시오.',
          },
        ],
      },
      dachSpecifics: {
        id: 'dach-specifics',
        title: '독일: 사업장 협의회 공동 결정 및 §203 StGB',
        content:
          '**독일법은 GDPR과 AI 규정 위에 두 층을 더합니다.** PromptQuorum은 2026년 12월 22일에 gesetze-im-internet.de의 법조문과 연방노동법원 결정 하나를 읽었습니다. 정보 제공이며 법률 자문이 아닙니다. 노동법과 형사법 문제는 변호사와 상의하십시오.',
        items: [
          '**공동결정, BetrVG 제87조 제1항 제6호.** 사업장협의회는 \'근로자의 행동이나 성과를 감시하기 위해 정해진 기술 장치의 도입과 사용\'에 공동결정권을 가집니다. 연방노동법원은 2024년 7월 16일 결정(1 ABR 16/23)에서, 근로자의 행동이나 성과 정보를 수집하기에 객관적으로 적합한 장치는 감시를 위해 \'정해진\' 것으로 보았습니다. 사용자의 의도는 결정적이지 않습니다. 특정 에이전트가 해당하는지는 무엇을 기록하는지와 데이터가 얼마나 식별 가능한지에 달려 있습니다.',
          '**AI에 관한 정보 제공과 협의, BetrVG 제90조 제1항 제3호.** 사용자는 작업 절차와 작업 흐름의 계획에 대해 \'인공지능의 사용을 포함하여\' 사업장협의회에 적시에 정보를 제공해야 합니다. BetrVG 제80조 제3항에 따라 협의회가 인공지능의 도입이나 사용을 평가해야 할 때는 전문가의 활용이 필요한 것으로 봅니다. 제95조 제2a항은 선발 지침 규칙을 AI가 사용되는 경우에도 확장합니다.',
          '**실무상의 결과.** 시스템을 고르기 전에 협의회를 참여시키고, 로그 범위와 보관을 사업장 협정(Betriebsvereinbarung)으로 정하고 기술 문서와 함께 보관하십시오. 프롬프트 문구를 이름이 알려진 근로자와 연결하는 로그가 가장 유력한 계기입니다. PromptQuorum은 협정이 없을 때 AI 도입에 미치는 효과에 관한 공표된 결정을 찾지 못했고, 그에 관해 진술하지 않습니다.',
          '**§203 StGB.** 제203조 제1항은 의사, 변호사, 변리사, 공증인, 회계감사인, 세무사 등이 의뢰인이나 환자의 비밀을 무단으로 누설하는 것을 범죄로 정합니다. 제203조 제3항은 직업 활동에 협력하는 그 밖의 자에게 그 역무를 이용하는 데 필요한 범위에서 공개하는 것을 허용하고, 제4항은 전문직이, 이후 비밀을 무단으로 누설한 그 밖의 협력자에게 비밀유지 의무를 부과하도록 하지 않은 경우의 책임을 정합니다. 따라서 외부 IT·AI 서비스 제공자도 적절히 의무가 부과되었다면 포함될 수 있습니다. 특정 클라우드 서비스가 이 요건을 충족하는지는 법적 문제입니다. 에이전트를 자체 인프라에서 실행하면 모델 단계에서는 그 문제가 없어지지만, 비밀유지 의무 자체가 없어지지는 않습니다.',
          '**오스트리아와 스위스.** RIS에서 2026년 12월 22일에 읽은 오스트리아 §121 StGB는 보건 직업과 보건 행정이 보유한 개인의 건강 상태에 관한 비밀을 다루며, 변호사나 회계감사인은 대상이 아닙니다. PromptQuorum은 스위스 규정을 읽지 않았고 그에 관해 진술하지 않습니다.',
          '**사업장 협정에 담을 수 있는 내용.** 시스템의 목적, 기록하는 항목, 보관 기간, 협의회의 평가권, 중단 가능 여부, 변경 시 절차, 통제. 이 목록은 PromptQuorum의 체크리스트이며 법적 요건이 아닙니다.',
          '접근 통제와 감사의 공통 계층은 [비공개 업무 데이터를 위한 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data)를 참고하십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              '사업장협의회와의 협의는 개발 시간이 아니라 달력상의 시간으로 계획하십시오. 데이터 흐름, 로그 항목, 역할, 보관 기간을 데이터 보호 책임자, IT 보안, 사업장협의회가 모두 읽을 수 있는 하나의 문서로 정리하십시오.',
          },
        ],
      },
      modelPick: {
        id: 'model-pick',
        title: '기업 에이전트에 적합한 모델 선택',
        content:
          '**벤치마크보다 먼저 도구 호출 기능과 라이선스를 확인하십시오.** PromptQuorum은 2026년 12월 22일에 각 모델의 Ollama 라이브러리 페이지와 Hugging Face 모델 카드를 읽었습니다. PromptQuorum은 이 페이지를 위해 이 모델들을 측정하지 않았습니다. 비교 결과는 아래에 링크한 도구 호출 비교를 참고하십시오.',
        items: [
          '**Gemma 4 31B(`gemma4:31b`).** Ollama는 19~20GB, 256K 컨텍스트 창, tools 기능을 표시합니다. google/gemma-4-31B-it의 Hugging Face 카드는 Apache-2.0 라이선스를 표시합니다.',
          '**GLM-4.7 Flash(`glm-4.7-flash`).** Ollama는 q4_K_M에서 19GB, 198K 컨텍스트 창, tools와 thinking 기능을 표시합니다. zai-org/GLM-4.7-Flash의 Hugging Face 카드는 MIT 라이선스를 표시합니다.',
          '**Qwen3 32B(`qwen3:32b`).** Ollama는 20GB를 표시합니다. Qwen/Qwen3-32B의 Hugging Face 카드는 Apache-2.0 라이선스를 표시합니다.',
          '**Llama 3.3 70B(`llama3.3:70b`).** Ollama는 43GB를 표시합니다. 이 모델은 Llama 3.3 커뮤니티 라이선스로 공개됩니다(Hugging Face 라이선스 태그 llama3.3). 상업적 사용 전에 조건을 읽으십시오.',
          '**Llama 3.2 3B(`llama3.2:3b`).** Ollama는 2.0GB를 표시합니다. Llama 3.2 커뮤니티 라이선스(태그 llama3.2)로 공개됩니다. 작은 모델은 운영 비용이 낮지만, 3B가 받은편지함 분류에 충분한지는 자체 테스트 세트로 확인해야 합니다.',
          '**Mistral Large 3.** mistralai/Mistral-Large-3-675B-Instruct-2512의 Hugging Face 카드는 Apache-2.0 라이선스를 표시합니다. 총 파라미터 6,750억 개로 단일 워크스테이션용 모델이 아닙니다. 대신 Mistral의 호스팅 API를 호출하면 아키텍처는 더 이상 로컬이 아닙니다. Mistral 도움말 센터는 기본적으로 데이터가 EU에 호스팅되고, 미국 엔드포인트를 선택할 수 있으며, 기능에 따라 Trust Center의 \'Subprocessors\' 탭에 나열된 장소로 EU 밖에 일시적으로 이전될 수 있다고 안내합니다. 이 경우 제28조의 처리자 계약과 이전 분석이 필요합니다.',
          '**검증되지 않은 선택은 피하십시오.** 어떤 모델이든 운영 전에 자체 문서 표본으로 잘못된 형식의 도구 호출과 잘못된 인수를 시험하고, 모델이나 양자화를 바꿀 때마다 다시 시험하십시오.',
          '비교 데이터는 [2026년 도구 호출을 위한 최고의 로컬 모델](/ko/power-local-llm/best-local-models-tool-calling-2026), 사이징은 [로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide)를 참고하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Ollama 라이브러리 페이지는 크기와 기능을 보여 주지만, PromptQuorum이 읽은 Gemma 4와 GLM-4.7 Flash 페이지에는 라이선스 표시가 없었습니다. 위의 라이선스는 Hugging Face 모델 카드에서 가져왔습니다.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '기업 사용을 위한 에이전트 스택 비교',
        content:
          '**여기서는 네 가지 에이전트 실행 환경을 설명합니다.** 승인 게이트가 작동하는 방식과 감사 로그를 얼마나 직접 구축해야 하는지가 다릅니다. 버전, 라이선스, 업스트림의 마지막 활동은 각 프로젝트의 GitHub 페이지에서 2026년 12월 22일에 읽었습니다.',
        columns: [
          '런타임',
          '설정',
          '승인 게이트',
          '감사 추적',
          '최적 용도',
        ],
        rows: [
          {
            '런타임': 'Cline (VS Code)',
            '설정': 'VS Code 확장',
            '승인 게이트': '도구 호출별, 범주별 자동 승인 토글',
            '감사 추적': '확장 내 이력, 내보내기 필요',
            '최적 용도': '개발 중심, IDE 안의 워크플로',
          },
          {
            '런타임': 'Goose + MCP',
            '설정': 'Homebrew 또는 스크립트, config.yaml',
            '승인 게이트': 'Manual Approval(기본값은 Autonomous)',
            '감사 추적': '직접 구축 또는 추가',
            '최적 용도': 'CLI와 헤드리스 워크플로',
          },
          {
            '런타임': 'n8n 셀프 호스팅 + Ollama',
            '설정': 'Docker + n8n LLM 노드',
            '승인 게이트': '도구 호출용 human-in-the-loop',
            '감사 추적': 'n8n 실행 로그',
            '최적 용도': '모델 단계가 있는 고정형 흐름',
          },
          {
            '런타임': 'LangGraph + Ollama',
            '설정': 'Python 프로젝트',
            '승인 게이트': 'checkpointer가 있는 interrupt()',
            '감사 추적': '직접 구축',
            '최적 용도': '맞춤형 운영 워크플로',
          },
        ],
        items: [
          '**Cline.** Apache-2.0. 최신 릴리스는 2026년 12월 16일의 v4.1.30(GitHub)입니다. 문서는 자동 승인이 도구 호출별로 평가되며, 범주별 토글과 모든 것을 승인하는 YOLO 모드가 있고, 고정된 허용 목록은 쓰지 않는다고 설명합니다. 전송과 쓰기 토글은 꺼 두십시오.',
          '**Goose.** Apache-2.0. 저장소는 aaif-goose/goose로 옮겨졌고, 최신 릴리스는 2026년 12월 17일의 v1.64.0입니다. 문서는 Autonomous, Manual Approval, Smart Approval, Chat Only 권한 모드를 나열하고, 승인 요청 없이 실행되는 Autonomous를 기본값으로 밝힙니다. 업무 워크플로에는 Manual Approval을 선택하십시오. 확장은 `~/.config/goose/config.yaml`의 `extensions` 키 아래에서 설정합니다.',
          '**n8n.** Sustainable Use License에 따라 소스가 공개되어 있으며 오픈 소스 라이선스가 아닙니다. 이름에 `.ee.`가 들어간 파일에는 Enterprise 라이선스가 필요합니다(n8n 저장소의 LICENSE.md). 최신 릴리스는 2026년 12월 18일의 n8n@3.7.4입니다. n8n 문서는 AI Agent가 선택한 도구를 실행하기 전에 사람의 승인을 요구하는 방법을 Slack, Teams, Gmail 등의 채널과 함께 설명합니다. 선택한 승인 채널이 데이터를 경계 안에 두는지 확인하십시오.',
          '**LangGraph.** MIT. 최신 릴리스는 2026년 12월 22일의 1.3.6입니다. 문서의 `interrupt()`는 승인을 위해 도구 호출을 일시 중지하고, checkpointer가 상태를 보존합니다.',
          '**서빙 계층.** Ollama(MIT, 2026년 12월 19일의 v0.40.25)와 vLLM(Apache-2.0, 2026년 12월 8일의 v0.35.0).',
          '무엇이 안정적으로 동작하는지에 대한 평가는 [2026년 로컬 AI 에이전트: 실제로 작동하는 것과 여전히 실패하는 것](/ko/power-local-llm/autonomous-local-agents-actually-work)을 참고하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '어떤 실행 환경을 고르든 승인 게이트 자체를 시험하십시오. 전송이나 쓰기 동작이 승인 전에 실행되지 않는지, 로그에 승인한 사람이 남는지 확인합니다.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'EU 기업 워크플로에서 로컬 에이전트 배포 시 흔한 실수',
        items: [
          '**실수 1: DPIA 사전 검토가 없음.** GDPR 제35조 제1항은 평가를 처리 전에 두고 있습니다. 짧은 사전 검토 메모에 DPIA가 필요한 이유나 필요 없는 이유를 기록합니다.',
          '**실수 2: \'로컬\' 스택 안의 클라우드 의존.** OCR, 임베딩, 텔레메트리, 업데이트 채널, 지원 접근, 호스팅 대체 모델이 개인 데이터를 밖으로 보낼 수 있습니다. 모든 데이터 흐름을 파악하고, 로컬 모델이 실패했을 때 에이전트의 동작을 포함해 외부로 나가는 통신을 시험합니다.',
          '**실수 3: 쓰기와 전송에 승인 게이트가 없음.** 일부 실행 환경의 기본값은 묻지 않고 동작하는 것입니다(예: Goose의 Autonomous 모드). 모드를 의도적으로 설정하십시오.',
          '**실수 4: 개인 데이터와 업무 데이터를 같은 작업 공간에 섞음.** 목적 제한을 보일 수 있도록 작업 디렉터리, 벡터 저장소, 자격 증명을 워크플로별로 구분합니다.',
          '**실수 5: 로컬이면 안전하다고 가정함.** 운영자가 패치, 접근 통제, 네트워크 격리를 맡게 되며, 신뢰할 수 없는 내용을 읽는 에이전트는 그 내용에 조종당할 수 있습니다.',
          '**실수 6: 로그를 새로운 목적에 재사용함.** 에이전트 로그를 근로자 평가에 쓰는 것은 GDPR상 새로운 목적이며, AI 규정 부속서 III(제4항 b호)의 새로운 용도이자 사업장협의회 사안이 될 수 있습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[규정(EU) 2024/1689(AI 규정), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng): 2026년 12월 22일에 읽음. 제2조, 제3조, 제4조, 제5조, 제6조, 제25조, 제26조, 제50조, 제113조, 부속서 III.',
          '[규정(EU) 2026/1744(AI 디지털 옴니버스), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng): 2026년 12월 22일에 읽음. 개정된 제4조와 제113조, 제50조 제2항의 경과 규정.',
          '[규정(EU) 2016/679(GDPR), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng): 2026년 12월 22일에 읽음. 제5조, 제6조, 제22조, 제30조, 제32조, 제35조.',
          '[EU 사법재판소, C-634/21(SCHUFA Holding), 2023년 12월 7일](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634): GDPR 제22조 제1항에 관한 주문.',
          '[COM(2025) 837 절차 페이지, EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/HIS/?uri=CELEX:52025PC0837): 2026년 12월 22일에 읽음. 제안이 열거되어 있고 채택된 법령은 없음.',
          '[EDPB 의견 28/2024(AI 모델)](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en): 제목과 채택일(2024년 12월 18일)만 읽음.',
          '[BetrVG 제87조](https://www.gesetze-im-internet.de/betrvg/__87.html), [제90조](https://www.gesetze-im-internet.de/betrvg/__90.html), [제80조](https://www.gesetze-im-internet.de/betrvg/__80.html), [제95조](https://www.gesetze-im-internet.de/betrvg/__95.html), [§203 StGB](https://www.gesetze-im-internet.de/stgb/__203.html): 2026년 12월 22일에 읽음.',
          '[연방노동법원, 1 ABR 16/23, 2024년 7월 16일](https://www.bundesarbeitsgericht.de/entscheidung/1-abr-16-23/): BetrVG 제87조 제1항 제6호의 객관적 적합성 기준.',
          '[§121 StGB(오스트리아), RIS](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002296&Paragraf=121): 2026년 12월 22일에 읽음.',
          '[독일 데이터 보호 회의(DSK): AI와 데이터 보호에 관한 지침](https://www.datenschutzkonferenz-online.de/orientierungshilfen.html): 목록을 2026년 12월 22일에 읽음. 2024년 5월 지침, 2025년 6월 기술적·조직적 조치, 2025년 10월 RAG.',
          '[Mistral 도움말 센터: 데이터는 어디에 저장되는가](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data): 2026년 12월 22일에 읽음.',
          '[BayLDA, KI und Datenschutz(AI 에이전트 절)](https://www.lda.bayern.de/de/ki.html): 2026년 12월 22일에 읽음. 독일어 페이지이며 위 요약은 PromptQuorum의 해석입니다.',
          '규정(EU) 2024/1689 제27조, 규정(EU) 2026/1744에 의한 그 제4항의 대체, 규정(EU) 2016/679 제36조: 위의 세 링크를 통해 2026년 12월 22일에 EUR-Lex에서 읽음.',
          '[뉴시스, 2026년 12월 7일 보도](https://www.newsis.com/view/NISX20261207_0003898871): 2026년 12월 22일에 읽음. 개인정보보호위원회 위원장의 발언에 관한 보도이며, 가이드라인 본문은 읽지 않았음.',
          '[Cline](https://github.com/cline/cline), [Goose](https://github.com/aaif-goose/goose), [n8n](https://github.com/n8n-io/n8n), [LangGraph](https://github.com/langchain-ai/langgraph), [Ollama](https://github.com/ollama/ollama), [vLLM](https://github.com/vllm-project/vllm): 릴리스와 라이선스를 2026년 12월 22일에 읽음. 문서는 docs.cline.bot, goose-docs.ai, docs.n8n.io.',
          '[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): EU 법이 아니며 구속력이 없음. Govern, Map, Measure, Manage 구조를 체크리스트로 쓸 수 있음.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 AI 에이전트는 기본적으로 GDPR을 준수합니까?',
            a:
              '아닙니다. 모델, 도구 서버, 데이터가 컨트롤러 자체 인프라 안에 머물면 추론 단계에서는 처리자 역할을 하는 AI 공급업체도 제3국 이전도 없습니다. 규정(EU) 2016/679에 따른 컨트롤러의 의무는 남습니다. 적법 근거(제6조), 원칙(제5조), 기록(제30조), 보안(제32조), 제35조가 적용되는 경우의 DPIA입니다. 정보 제공이며 법률 자문이 아닙니다.',
          },
          {
            q: '2026년 디지털 옴니버스 이후 AI 규정의 고위험 규정은 언제 적용됩니까?',
            a:
              '2026년 7월 24일 관보에 공포된 규정(EU) 2026/1744는 규정(EU) 2024/1689의 제113조를 개정했습니다. 제III장 제1절~제3절은 제6조 제2항과 부속서 III에 따라 고위험인 시스템에 2027년 12월 2일부터, 제6조 제1항과 부속서 I에는 2028년 8월 2일부터 적용됩니다. 제5조의 금지 규정과 제50조는 이 연기에 포함되지 않습니다.',
          },
          {
            q: '어떤 워크플로가 AI 규정상 고위험이 될 수 있습니까?',
            a:
              '부속서 III이 용도를 열거합니다. 기업 팀에 닿을 가능성이 큰 것은 고용(채용이나 선발, 근로 조건 결정, 행동이나 특성에 따른 업무 배정, 성과 모니터링과 평가)과 자연인의 신용도 평가입니다. 제6조 제3항은 일부 좁은 작업이나 준비 작업에 예외를 두지만, 시스템이 자연인을 프로파일링하는 경우에는 적용되지 않습니다. PromptQuorum의 해석: 이 페이지의 5가지 템플릿은 단독으로는 부속서 III의 용도가 아닙니다.',
          },
          {
            q: '개방형 구성 요소로 자체 에이전트를 만들면 제공자입니까, 배포자입니까?',
            a:
              '평가가 필요합니다. 제3조 제3호는 AI 시스템을 개발하거나 개발하게 하여 자신의 이름이나 상표로 시장에 출시하거나 사용에 들어가게 하는 자를 제공자로 정의하고, 제3조 제11호는 사용 개시에 연합 내 자체 사용을 위한 공급을 포함합니다. 제25조 제1항 c호는 배포자가 고위험이 아닌 시스템의 의도된 목적을 바꿔 고위험이 되게 하면 고위험 시스템의 제공자가 된다고 정합니다. \'배포자일 뿐\'이라는 가정에 의존하기 전에 법률 전문가와 상의하십시오.',
          },
          {
            q: '이메일 분류 에이전트에 DPIA가 필요합니까?',
            a:
              '경우에 따라 다릅니다. GDPR 제35조 제1항은 높은 위험을 초래할 가능성이 큰 처리에 이를 요구하고, 감독기관은 제35조 제4항에 따라 목록을 공표합니다. 근로자, 지원자, 특별 범주 데이터가 든 받은편지함은 일반적인 info@ 받은편지함보다 이 기준에 해당할 가능성이 큽니다. 서면 사전 검토 메모는 결정이 어떻게 내려졌는지 보여 줍니다.',
          },
          {
            q: '에이전트가 근로자 데이터를 처리하면 사업장협의회를 참여시켜야 합니까?',
            a:
              '독일에서는 그럴 수 있습니다. BetrVG 제87조 제1항 제6호는 근로자의 행동이나 성과를 감시하기 위해 정해진 기술 장치에 대해 사업장협의회에 공동결정권을 주고, 1 ABR 16/23(2024년 7월 16일)에서 연방노동법원은 감시에 대한 객관적 적합성을 결정적 기준으로 보았습니다. 제90조 제1항 제3호는 계획된 AI 사용에 관한 정보 제공도 요구합니다. 귀사 시스템에 대해서는 노동법 변호사와 상의하십시오.',
          },
          {
            q: '클라우드 모델을 로컬 에이전트 워크플로의 일부로 쓸 수 있습니까?',
            a:
              '기술적으로는 가능하지만, 그러면 처리는 더 이상 로컬이 아닙니다. 호스팅 모델 제공자는 보통 처리자(GDPR 제28조)에 해당하고, EU 밖으로의 이전에는 제V장의 근거가 필요합니다. 예컨대 Mistral 도움말 센터는 기본적으로 EU 호스팅, 선택 가능한 미국 엔드포인트, 기능에 따라 EU 밖으로의 일시적 이전을 안내합니다.',
          },
          {
            q: '에이전트 로그는 얼마나 보관해야 합니까?',
            a:
              'GDPR에는 단일한 기간이 없습니다. AI 규정 제26조 제6항은 배포자의 통제 아래 있는 고위험 시스템의 로그를 달리 정하지 않는 한 최소 6개월 보관하도록 정합니다. 개인 데이터가 든 로그에는 보관 기간 제한(GDPR 제5조 제1항 e호)도 적용됩니다. 기초가 되는 업무 기록에는 업종이나 세법 규칙이 더 긴 보관을 요구할 수 있으므로 따로 확인하십시오.',
          },
          {
            q: 'AI 리터러시에 대해 무엇을 해야 합니까?',
            a:
              '규정(EU) 2026/1744로 대체된 규정(EU) 2024/1689 제4조는 제공자와 배포자가 AI 리터러시 개발을 지원하는 조치를 취한다고 정합니다. 프롬프트 인젝션이나 에이전트가 할 수 있는 일과 할 수 없는 일에 관한 교육 등, 취한 조치의 기록을 남기십시오.',
          },
          {
            q:
              '로컬 AI 에이전트에도 GDPR 제28조에 따른 처리 계약이 필요합니까?',
            a:
              'PromptQuorum의 해석: 모델, 도구 서버, 데이터가 컨트롤러 자체 인프라 안에서만 실행되고 외부 서비스 제공자가 개인 데이터를 처리하지 않는다면, 추론 단계에서는 AI 공급업체와의 계약이 생기지 않습니다. 호스팅, 백업, 데이터 접근이 있는 지원에 GDPR 제28조 제3항의 계약이 필요한지는 개별적으로 판단해야 합니다. 에이전트를 “로컬”이라고 부르기 전에 이러한 서비스 제공자를 파악해 두십시오. 법률 자문이 아닙니다.',
          },
          {
            q:
              '데이터 보호 전담 부서가 없는 중소기업에도 AI 리터러시 의무가 적용됩니까?',
            a:
              'PromptQuorum은 규정(EU) 2024/1689 제4조의 문언(2026년 12월 22일에 읽음)에서 규모 기준을 찾지 못했습니다. 중소기업에 대한 완화 규정이 다른 곳에 있는지는 PromptQuorum이 이 페이지를 위해 살펴보지 않았습니다. DPIA가 필요한지는 GDPR 제35조에 따라 정해지며 기업 규모에 따라 정해지지 않습니다. 외부 데이터 보호 전문가가 사전 검토를 문서화하는 데 도움을 줄 수 있습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[비공개 업무 데이터를 위한 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data): 이 에이전트들이 의존하는 데이터 측 아키텍처와 접근 통제.',
          '[MCP로 Ollama를 데이터베이스와 API에 연결: 로컬 에이전트 설정 2026](/ko/power-local-llm/local-ai-agents-with-mcp): 파일 시스템, 데이터베이스, 브라우저, GitHub 도구를 위한 프로토콜 계층.',
          '[2026년 로컬 AI 에이전트: 실제로 작동하는 것과 여전히 실패하는 것](/ko/power-local-llm/autonomous-local-agents-actually-work): 에이전트 실행 환경의 신뢰성에 관한 메모.',
          '[Zapier를 로컬 AI 에이전트로 대체하기](/ko/power-local-llm/replace-zapier-with-local-ai-agents): 고정형 워크플로를 위한 n8n과 Ollama 템플릿.',
          '[2026년 도구 호출을 위한 최고의 로컬 모델](/ko/power-local-llm/best-local-models-tool-calling-2026): 이 가이드에서 다룬 모델의 도구 호출 비교.',
          '[로컬 LLM 보안·프라이버시 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist): 이 워크플로를 실행하는 하드웨어의 보안 통제.',
        ],
      },
    },
  },
}
