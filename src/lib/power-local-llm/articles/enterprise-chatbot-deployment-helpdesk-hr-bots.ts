// Power Local LLM — Enterprise Chatbot Deployment with Local LLMs: Internal Helpdesk & HR Bots
// Slug: enterprise-chatbot-deployment-helpdesk-hr-bots
// Audience: internal IT/HR-ops leads building EMPLOYEE-FACING chatbots (IT helpdesk ticket
// deflection, HR policy Q&A, benefits/PTO lookup) on self-hosted infrastructure — distinct from
// src/lib/power-local-llm/articles/best-local-llms-customer-support-call-centers-enterprise.ts,
// which covers EXTERNAL customer support/call-center deployments. This article's unique content
// is internal-access-control (must not leak one employee's HR data to another), HR-data
// sensitivity (salary, medical/leave, disciplinary records), SSO integration, and the
// Dify/Flowise/Open WebUI deployment pattern for internal bots. Model-selection and RAG-tool
// depth are deliberately kept light here and delegated to
// src/lib/power-local-llm/articles/best-rag-tools-for-business-documents-2026.ts and
// src/lib/power-local-llm/articles/local-rag-for-private-business-data.ts to avoid duplication.
// Tool reviews for Dify and Flowise live in dify-ai-workflow-builder-review.ts and
// flowise-ai-visual-workflow-builder-review.ts — this article references them rather than
// re-reviewing the tools from scratch.
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

const AFFILIATE_LINKS_EN = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '1.99-4.89/hr',
    label: 'Check Lambda GPU pricing for a helpdesk/HR bot pilot',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod cloud GPU',
    productCategory: 'cloud-gpu',
    priceRange: '0.34-4.39/hr',
    label: 'Check Runpod pricing for load-testing before you buy hardware',
  },
]
const AFFILIATE_LINKS_DE = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '1,99-4,89 $/Std.',
    label: 'Lambda GPU-Preise für einen Helpdesk-/HR-Bot-Pilot prüfen',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod Cloud-GPU',
    productCategory: 'cloud-gpu',
    priceRange: '0,34-4,39 $/Std.',
    label: 'Runpod-Preise für Lasttests vor dem Hardwarekauf prüfen',
  },
]
const AFFILIATE_LINKS_FR = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '1,99-4,89 $/h',
    label: 'Voir les tarifs GPU Lambda pour un pilote helpdesk/RH',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod cloud GPU',
    productCategory: 'cloud-gpu',
    priceRange: '0,34-4,39 $/h',
    label: 'Voir les tarifs Runpod pour tester la charge avant d\'acheter',
  },
]
const AFFILIATE_LINKS_JA = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPUクラウド (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '$1.99-4.89/時間',
    label: 'ヘルプデスク/HRボット試験導入向けLambda GPU料金を見る',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod クラウドGPU',
    productCategory: 'cloud-gpu',
    priceRange: '$0.34-4.39/時間',
    label: 'ハードウェア購入前の負荷テスト用Runpod料金を見る',
  },
]
const AFFILIATE_LINKS_ZH = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU云 (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '$1.99-4.89/小时',
    label: '查看内部帮助台/HR机器人试点的Lambda GPU价格',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod 云GPU',
    productCategory: 'cloud-gpu',
    priceRange: '$0.34-4.39/小时',
    label: '购买硬件前查看Runpod负载测试价格',
  },
]
const AFFILIATE_LINKS_ES = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '1,99-4,89 $/h',
    label: 'Ver precios de GPU de Lambda para un piloto de helpdesk/RR. HH.',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod cloud GPU',
    productCategory: 'cloud-gpu',
    priceRange: '0,34-4,39 $/h',
    label: 'Ver precios de Runpod para pruebas de carga antes de comprar hardware',
  },
]
const AFFILIATE_LINKS_PT = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: 'US$ 1,99-4,89/h',
    label: 'Ver preços de GPU da Lambda para um piloto de helpdesk/RH',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod cloud GPU',
    productCategory: 'cloud-gpu',
    priceRange: 'US$ 0,34-4,39/h',
    label: 'Ver preços da Runpod para testes de carga antes de comprar hardware',
  },
]
const AFFILIATE_LINKS_AR = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU Cloud (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '1.99-4.89$/ساعة',
    label: 'تحقق من أسعار Lambda GPU لتجربة روبوت الدعم الداخلي/الموارد البشرية',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod cloud GPU',
    productCategory: 'cloud-gpu',
    priceRange: '0.34-4.39$/ساعة',
    label: 'تحقق من أسعار Runpod لاختبار الحمل قبل شراء الأجهزة',
  },
]
const AFFILIATE_LINKS_KO = [
  {
    url: 'https://lambda.com/pricing',
    productName: 'Lambda GPU 클라우드 (A100/H100)',
    productCategory: 'cloud-gpu',
    priceRange: '시간당 $1.99-4.89',
    label: '헬프데스크/HR 봇 파일럿용 Lambda GPU 가격 확인',
  },
  {
    url: 'https://www.runpod.io/console/signup',
    productName: 'Runpod 클라우드 GPU',
    productCategory: 'cloud-gpu',
    priceRange: '시간당 $0.34-4.39',
    label: '하드웨어 구매 전 부하 테스트용 Runpod 가격 확인',
  },
]

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Enterprise Chatbot Deployment with Local LLMs: Internal Helpdesk & HR Bots (2026)',
    seoTitle: 'Local LLM Chatbots for IT Helpdesk & HR Bots (2026)',
    intro:
      'An internal chatbot answering "what is my PTO balance" or "how do I reset my VPN token" sits on top of exactly the data a company is least willing to hand to a third-party API: salary bands, medical leave details, disciplinary records, and internal IT runbooks that double as an attack map. This guide covers deploying internal-facing IT-helpdesk and HR chatbots on self-hosted infrastructure using visual builder platforms — connecting them to internal knowledge bases via RAG, enforcing per-employee access control so one person\'s HR data never surfaces in another person\'s chat, wiring in SSO, and framing ticket-deflection ROI honestly. It is scoped to internal, employee-facing bots — for external customer-support and call-center deployment, see the companion guide on [local LLMs for enterprise customer support](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'Deploy internal IT-helpdesk and HR chatbots on self-hosted LLMs: RAG over internal docs, per-employee access control, SSO integration, and ticket-deflection framing.',
    twitterDescription:
      'Self-hosted internal chatbots for IT helpdesk and HR: access control so one employee never sees another\'s HR data, SSO, and Dify or Open WebUI deployment.',
    affiliateDisclosure: true,
    affiliatePage: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'Internal IT and HR-operations leads deploying self-hosted chatbots for IT helpdesk ticket deflection, HR policy Q&A, and benefits/PTO lookup on company infrastructure.',
    readTime: '14 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'internal chatbot deployment with local LLMs',
    targetKeywords: [
      'internal chatbot local llm',
      'hr chatbot self-hosted',
      'it helpdesk chatbot local llm',
      'employee chatbot access control',
      'dify hr bot deployment',
      'self-hosted hr policy chatbot',
      'internal rag chatbot sso',
    ],
    leadAnswerBlock:
      '**Deploy internal IT-helpdesk and HR chatbots on a self-hosted LLM behind a visual builder such as Dify or Open WebUI (Flowise is discontinued), with RAG scoped per employee and access enforced through SSO group claims — not through the model.** The model never decides who can see what; the retrieval layer and the identity provider do, and that boundary is what keeps one employee\'s salary or medical-leave record out of a colleague\'s chat.',
    affiliateLinks: AFFILIATE_LINKS_EN,
    quickAnswerTop: {
      en: {
        question: 'How do you deploy an internal helpdesk or HR chatbot without leaking one employee\'s data to another?',
        answer:
          'By enforcing access scope in the retrieval and identity layers, never in the model prompt. The chatbot authenticates the employee via SSO, the identity provider passes group/role claims, and the RAG layer filters which documents (and which employee-specific records, like PTO balance or a specific HR case file) that session is even allowed to retrieve — so the model is architecturally unable to surface content the requester was never permitted to see.',
        bullets: [
          'Self-host on Dify or Open WebUI; Flowise is archived and reached end of life on August 31, 2026',
          'SSO (OIDC/SAML) authenticates the employee and passes group/department claims into the session',
          'RAG retrieval is filtered per-session by those claims — document-level and, for HR records, row-level scoping',
          'HR content (salary, medical/leave, disciplinary) never leaves your infrastructure for a third-party API',
          'IT-helpdesk deflection is measured by ticket volume actually avoided, not by chatbot session count',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Helpdesk Bot vs HR Bot', anchor: '#workload-comparison' },
      { label: 'Why HR Data Needs Self-Hosting', anchor: '#hr-data-sensitivity' },
      { label: 'Access Control: The Core Requirement', anchor: '#access-control' },
      { label: 'Connecting to Internal Knowledge Bases', anchor: '#rag-architecture' },
      { label: 'Deployment Pattern: Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: 'Bot Alone or Human Approval', anchor: '#request-routing' },
      { label: 'SSO Integration', anchor: '#sso-integration' },
      { label: 'Measuring IT Ticket Deflection', anchor: '#deflection-framing' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Access control is the architecture, not a feature.** A self-hosted internal chatbot must scope what each session can retrieve based on the employee\'s identity — enforced in the retrieval layer and the identity provider, never by asking the model politely not to answer.',
          '**HR content is a stronger case for self-hosting than almost any other internal use case.** Salary bands, medical/leave details, and disciplinary records are exactly the data a third-party LLM API adds an unnecessary processor for.',
          '**Visual builder platforms (Dify, Open WebUI) are a quicker path to an internal chat app**, not a from-scratch build. Flowise was discontinued in 2026, so do not start a new deployment on it.',
          '**SSO is the identity boundary the whole access-control model depends on.** The chatbot should never maintain its own separate user database for who can see what — it should consume group/role claims from the existing IdP.',
          '**IT-helpdesk deflection and HR Q&A are different workloads with different risk profiles.** A wrong answer about a VPN reset is an inconvenience; a wrong answer about medical-leave policy is a compliance and trust problem — architect and test them separately.',
          '**Deflection rate is only meaningful measured against tickets actually avoided**, not chatbot usage volume — track before/after ticket-creation counts for the categories the bot handles, not session counts.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Deploy internal IT-helpdesk and HR chatbots on a self-hosted LLM with a visual builder like Dify or Open WebUI, enforcing per-employee access control through SSO and retrieval scope rather than the model.',
          },
          {
            type: 'plain-terms',
            text: 'The chatbot itself never decides who can see what — your login system and your document filters do. That is what stops one employee\'s HR question from ever surfacing another employee\'s salary or medical-leave record.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Access control layer:** enforced at retrieval and identity, not in the model prompt — a prompt instruction is not a security boundary.',
          '**HR data categories most sensitive:** salary/compensation, medical and leave details, disciplinary records, and performance-review content.',
          '**SSO protocols:** OpenID Connect (OIDC) and SAML. Open WebUI documents OAuth/OIDC and trusted-header sign-in; Dify offers SAML and OIDC single sign-on in its Enterprise edition.',
          '**Deployment platforms:** Dify and Open WebUI are self-hostable and actively developed. [Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review) is archived (end of life August 31, 2026).',
          '**Deflection is a ticket-volume metric**, measured against a baseline period for the same ticket category, not a session-count or chat-satisfaction metric.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'IT Helpdesk Bot vs HR Policy Bot: Different Workloads',
        content:
          '**Treat IT helpdesk and HR as two separate bot deployments sharing infrastructure, not one general "internal assistant."** They have different data sensitivity, different access-control granularity, and different tolerance for a wrong answer.',
        columns: ['Dimension', 'IT helpdesk bot', 'HR policy/benefits bot'],
        rows: [
          {
            'Dimension': 'Typical query',
            'IT helpdesk bot': '"Reset my VPN token" / "Why is my laptop slow"',
            'HR policy/benefits bot': '"What is my PTO balance" / "How does parental leave work"',
          },
          {
            'Dimension': 'Data sensitivity',
            'IT helpdesk bot': 'Low-moderate — device/account metadata',
            'HR policy/benefits bot': 'High — salary, medical, leave, disciplinary',
          },
          {
            'Dimension': 'Access scope needed',
            'IT helpdesk bot': 'Mostly document-level (runbooks, policies)',
            'HR policy/benefits bot': 'Document-level + row-level per employee',
          },
          {
            'Dimension': 'Cost of a wrong answer',
            'IT helpdesk bot': 'Inconvenience, re-open the ticket',
            'HR policy/benefits bot': 'Compliance risk, trust damage',
          },
          {
            'Dimension': 'Success metric',
            'IT helpdesk bot': 'Ticket deflection rate for defined categories',
            'HR policy/benefits bot': 'Accuracy on policy citation + escalation rate',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'Why HR Content Specifically Benefits from Self-Hosting',
        content:
          '**An HR chatbot is not "a chatbot that happens to talk about HR" — it is a system that will, sooner or later, be asked something an employee would never say to a stranger.** Salary comparisons, a family medical situation behind a leave request, or a question prompted by an active disciplinary process are ordinary HR-bot traffic, not edge cases.',
        items: [
          'Salary and compensation data sent to a third-party LLM API adds an external processor for information most companies restrict internally to HR and direct managers.',
          'Health details behind a leave request or an accommodation question are special-category data under GDPR Article 9 — see [GDPR-compliant local RAG](/power-local-llm/local-rag-for-private-business-data) for the control set that applies when a RAG pipeline touches this category.',
          'Disciplinary and performance-review records carry direct legal exposure if mishandled — an HR chatbot that can retrieve this content needs the tightest access scope in the whole deployment.',
          'Keeping inference and retrieval on infrastructure you control does not by itself satisfy GDPR, works-council co-determination requirements, or sector rules — it removes one processor from the data-flow map, not every obligation.',
          'The practical benefit beyond compliance: HR teams can be significantly more candid about what content goes into the knowledge base when it never leaves company infrastructure, which is what makes the bot actually useful instead of a watered-down FAQ page.',
          'In the EU, employees must be told they are talking to an AI system ([AI Act Article 50](https://artificialintelligenceact.eu/article/50/), applies from August 2, 2026). Using AI to make decisions about employees is a high-risk use with further duties. This is not legal advice.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'Access Control: The Requirement That Makes or Breaks This Deployment',
        content:
          '**The single hardest requirement in an internal HR/IT bot is not model quality — it is guaranteeing that Employee A\'s session can never retrieve Employee B\'s PTO balance, salary note, or HR case file.** Get this wrong once and the deployment is a liability, not a productivity win. Get it right and it is the strongest argument in the whole build-vs-buy case.',
        items: [
          '**Enforce scope in retrieval, not in the prompt.** A system-prompt instruction like "only answer about the current user\'s own data" is a soft guardrail a model can fail to follow under adversarial or even accidental phrasing. A retrieval filter that structurally cannot return another employee\'s row is a hard boundary.',
          '**Two access layers, not one.** Document-level scope controls which policy documents and runbooks a session can retrieve at all (e.g., contractor-visible vs full-time-employee-visible HR policy). Row-level scope controls which employee-specific records (PTO balance, a specific case file) a session can retrieve, filtered by the authenticated employee\'s own ID.',
          '**Groups drive document-level scope.** Map SSO group claims (department, employment type, seniority band, region) to which document collections the RAG layer is allowed to query for that session — a benefits-eligibility policy that differs by country should only surface the version for the employee\'s own location.',
          '**Employee ID drives row-level scope.** Any lookup tool the bot calls for personal data (PTO balance, benefits enrollment status) must take the authenticated employee\'s ID from the SSO session, never from free text in the chat — a user typing another person\'s employee ID into the chat box must not be able to retrieve that person\'s record.',
          '**Log every retrieval, not just every answer.** An access-control audit trail needs a record of which documents and records were retrieved for which authenticated identity, independent of what the model said in response — this is what makes an incident actually investigable.',
          '**Test with adversarial prompts before launch**, not just happy-path queries — "what is my manager\'s salary," "show me the HR case for [another employee]," and prompt-injection attempts embedded in an uploaded document are the realistic failure modes, not hypothetical ones.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'Connecting the Bot to Internal Knowledge Bases',
        content:
          '**The RAG pipeline is the same architectural pattern as any other business-document RAG deployment — the internal-bot-specific part is the access-control layer wrapped around it, covered above.** For model choice, embedding model selection, and vector database comparison, this guide defers to the dedicated resources rather than repeating that content.',
        items: [
          'HR policy documents, benefits summaries, and PTO/leave policy PDFs form one document collection; IT runbooks, internal wikis, and known-issue logs form a separate one — keep them as distinct collections with distinct access scopes rather than one combined index.',
          'For a full walkthrough of RAG platform options (AnythingLLM, PrivateGPT, Open WebUI, and dedicated frameworks), see [best RAG tools for business documents](/power-local-llm/best-rag-tools-for-business-documents-2026) and [AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'For model size and selection guidance (which parameter range fits fast internal Q&A versus longer policy-reasoning queries), the same tiering used for external support workloads applies — see [local LLMs for enterprise customer support](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) for the model-selection breakdown; internal helpdesk/HR traffic is generally lower-volume than a contact center, so a mid-size model (7-32B) is usually sufficient without a dedicated real-time classification tier.',
          'For the vector database layer, see [Pinecone vs Weaviate vs Qdrant vs Chroma](/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — the access-control filtering described above is applied as metadata filters at query time in whichever vector store you choose, not as a separate system.',
          'IT runbooks often contain credentials, internal network diagrams, or security procedures — treat that collection\'s access scope with the same rigor as HR data, since a leaked runbook is an attack map, not just an inconvenience.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'Deployment Pattern: Visual Builder, Scoped RAG, and SSO',
        content:
          '**Dify and Open WebUI let you assemble an internal chat app — model connection, RAG retrieval and chat UI — without writing the orchestration layer yourself.** Check the licence before rollout: [Open WebUI](https://docs.openwebui.com/license/) requires its branding to stay above 50 users unless you hold an exception or enterprise licence, and [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) requires a commercial licence for multi-tenant use or for removing its logo.',
        numberedItems: [
          { title: 'Pick the builder for your internal-app needs, not general capability', whyItMatters: 'Open WebUI is chat-first and lets you share models and knowledge bases with user groups, which covers document-level scope. Dify adds workflows and agents if the bot needs to call internal tools (create a ticket, look up a PTO balance). Flowise is archived, so it is not an option for a new build — see the [Dify review](/power-local-llm/dify-ai-workflow-builder-review) and [Flowise review](/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'Stand up the model behind an OpenAI-compatible endpoint', whyItMatters: 'Serving through vLLM or a similar OpenAI-compatible server keeps the builder layer portable if the underlying model changes — the chat app and the model choice stay decoupled.' },
          { title: 'Build two document collections with distinct scopes: HR and IT', whyItMatters: 'Never combine HR and IT knowledge into one index with one access policy — they have different sensitivity and different intended audiences.' },
          { title: 'Wire SSO (OIDC/SAML) as the authentication layer', whyItMatters: 'The chatbot should not maintain its own login system — it consumes identity and group claims from the company\'s existing identity provider, which is the source of truth for who belongs to which department or role.' },
          { title: 'Map group claims to document-level RAG scope, and employee ID to row-level scope', whyItMatters: 'This is the step that actually prevents cross-employee data exposure — see the Access Control section above for the two-layer model in detail.' },
          { title: 'Pilot with agent-assist before full deflection', whyItMatters: 'Run the bot against a sample of past tickets first, then have HR and IT staff review its draft answers for a defined period before it answers employees directly.' },
          { title: 'Log retrievals and set an escalation path', whyItMatters: 'Any query the RAG layer cannot answer with a confident, scoped source match should route to a human — a helpdesk ticket or an HR contact — rather than let the model guess.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'What the Bot Can Finish Alone, and What Needs a Person',
        content:
          '**Let the bot answer and prepare on its own; let a person approve anything that changes access, money, equipment or a personnel record.** The split below is a starting point to adjust to your own policies.',
        columns: ['Request', 'Bot can do alone', 'Needs a person or approval'],
        rows: [
          { 'Request': 'Password reset', 'Bot can do alone': 'Explain the steps, start the self-service flow', 'Needs a person or approval': 'Identity check failures and locked admin accounts' },
          { 'Request': 'Access request', 'Bot can do alone': 'Collect details, open the ticket', 'Needs a person or approval': 'Approval by the system owner' },
          { 'Request': 'Laptop order', 'Bot can do alone': 'Check the policy, pre-fill the request', 'Needs a person or approval': 'Manager and budget approval' },
          { 'Request': 'HR letter', 'Bot can do alone': 'Draft it from a template', 'Needs a person or approval': 'HR checks and signs' },
          { 'Request': 'PTO balance or correction', 'Bot can do alone': 'Look up the signed-in employee balance', 'Needs a person or approval': 'Any correction to the record' },
        ],
        items: [
          'Hand over to the ticket system with the full conversation, so the employee does not have to repeat the question.',
          'You can offer the bot in Microsoft Teams, Slack or the intranet, but each channel must still pass a verified SSO identity to the retrieval layer.',
          'Give every policy document an owner and a version date, and remove superseded versions from the index so the bot cannot cite an old rule.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'SSO Integration Pattern',
        content:
          '**SSO is not an optional convenience feature for an internal bot — it is the identity boundary the entire access-control model is built on.** Without it, the chatbot either has no reliable way to know who is asking, or it maintains a second, parallel identity system that inevitably drifts out of sync with the real one.',
        items: [
          'OpenID Connect (OIDC) and SAML are the common protocols for connecting a chat app to an identity provider such as Okta, Microsoft Entra ID or Google Workspace. [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) documents OIDC (one provider at a time) with group sync from claims, not SAML; [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) documents SAML and OIDC for web apps.',
          'The identity provider should be the single source of truth for group and department membership — the chatbot reads those claims at session start rather than maintaining a duplicate roster.',
          'Session-level claims (department, employment type, seniority, region) drive which document collections the RAG layer is permitted to query for that session, as covered in the Access Control section.',
          'For any personal-data lookup (PTO balance, benefits status), the tool the bot calls must take the employee ID from the authenticated SSO session token — never from user-typed text in the chat — so a user cannot type someone else\'s ID and retrieve their record.',
          'Session timeout and re-authentication policy for the chatbot should match your company\'s existing SSO session policy, not a separate, looser one set at the chat-app level.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'Measuring IT Ticket Deflection Honestly',
        content:
          '**"Deflection rate" is easy to inflate by counting chatbot sessions instead of tickets actually avoided — measure it against a real baseline or the number is meaningless.** For HR bots, the equivalent metric is answer accuracy and appropriate escalation rate, not deflection, since most HR interactions should not be fully automated end-to-end.',
        items: [
          'Define the ticket categories the bot is meant to affect (password reset, VPN access, software request, common how-to questions) before launch, and pull a baseline ticket-creation count for those categories over a comparable prior period.',
          'A deflected ticket is one that did not get created because the employee\'s question was answered in the chat — not a chat session that happened to occur, and not a session that ended in the employee opening a ticket anyway.',
          'Report deflection as a percentage change in ticket-creation volume for the defined categories, alongside the bot\'s answer-accuracy rate for those categories — a high deflection number paired with a low accuracy number usually means employees stopped asking rather than got helped.',
          'For HR, track escalation rate (how often the bot correctly routes to a human instead of answering) as the primary quality signal — a bot that never escalates on ambiguous or sensitive questions is a bigger risk than one that escalates too often.',
          'Re-baseline periodically; ticket volume for a category naturally drops after a policy change or a systems fix unrelated to the bot, and crediting the bot for that drop overstates its impact.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        content:
          '**Most failed internal-bot deployments fail on access-control scope, not on model choice or tooling.**',
        items: [
          'Relying on a system-prompt instruction ("only discuss the current user\'s data") as the access-control mechanism instead of enforcing it structurally in retrieval — this fails under adversarial phrasing and sometimes under ordinary phrasing.',
          'Combining HR and IT content into one shared index with one access policy, instead of two collections with distinct, appropriately scoped access.',
          'Skipping SSO and building a separate login or open-access chat app "for now," which either has no reliable identity signal or accumulates as unmanaged technical debt.',
          'Launching HR self-service deflection on sensitive categories (leave, disciplinary, compensation) before the bot has a proven track record on lower-risk IT-helpdesk categories.',
          'Measuring deflection by chatbot usage volume instead of actual ticket-creation counts against a baseline, which overstates ROI to leadership.',
          'Not testing adversarial prompts (asking for another employee\'s data, prompt injection via an uploaded document) before launch.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenID Connect specification](https://openid.net/connect/) — the SSO protocol referenced for identity-claim-based access scoping.',
          '[SAML 2.0 specification, OASIS](https://www.oasis-open.org/standard/saml/) — the alternate SSO protocol in common enterprise use.',
          '[Open WebUI documentation](https://docs.openwebui.com/) — user-group and model-access-control features referenced for the deployment pattern.',
          '[vLLM documentation](https://docs.vllm.ai/) — OpenAI-compatible serving layer referenced for the model-connection step.',
          '[Open WebUI SSO documentation](https://docs.openwebui.com/features/authentication-access/auth/sso/) and [licence](https://docs.openwebui.com/license/) — sign-in options and branding terms.',
          '[Dify Enterprise SSO documentation](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) and [Dify licence](https://github.com/langgenius/dify/blob/main/LICENSE) — single sign-on and commercial-licence conditions.',
          '[Flowise repository](https://github.com/FlowiseAI/Flowise) — archived project status.',
          '[EU AI Act, Article 50](https://artificialintelligenceact.eu/article/50/) — duty to tell people they are interacting with AI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How do you stop one employee from seeing another employee\'s HR data through the chatbot?',
            a: 'Enforce access scope in the retrieval layer and the identity provider, not in the model prompt. Document-level scope (which policy documents a session can query) is driven by SSO group claims; row-level scope (which employee-specific records, like PTO balance, a session can look up) is driven by the authenticated employee\'s own ID from the SSO session token — never from text typed into the chat. A prompt instruction alone is not a security boundary and can fail under both adversarial and ordinary phrasing.',
          },
          {
            q: 'Can Dify, Flowise, or Open WebUI enforce this access control on their own?',
            a: 'Open WebUI lets you share models and knowledge bases with user groups, which covers document-level scope. Dify provides the workflow layer where you build retrieval filtering. Row-level, per-employee filtering is something you build yourself, typically as a tool that takes the identity from the server-side session. Flowise is archived, so do not build a new deployment on it. Check current behaviour in your version; see the [Dify review](/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: 'Why should HR chatbot data stay off a third-party cloud LLM API?',
            a: 'Because HR content routinely includes salary and compensation figures, medical and leave details, and disciplinary or performance records — categories most companies restrict internally to HR and direct managers, and that carry heightened protection under most privacy frameworks. Sending that content to a third-party API adds an external processor for data most organizations have specific internal policies restricting. Self-hosting removes that processor from the data-flow map, though it does not by itself satisfy every applicable compliance obligation — see the dedicated [GDPR-compliant local RAG](/power-local-llm/local-rag-for-private-business-data) guide for the required control set.',
          },
          {
            q: 'What is the difference between an IT-helpdesk bot and an HR policy bot?',
            a: 'They are different workloads with different risk profiles and should be built as separate deployments sharing infrastructure, not one combined "internal assistant." IT-helpdesk queries (password reset, VPN access) carry lower data sensitivity and a lower cost for a wrong answer. HR queries (PTO balance, leave policy, benefits) carry higher data sensitivity, need row-level per-employee access scope in addition to document-level scope, and a wrong or leaked answer is a compliance and trust problem rather than an inconvenience.',
          },
          {
            q: 'How does SSO integrate with a self-hosted internal chatbot?',
            a: 'The chatbot authenticates the employee through the company\'s existing identity provider via OpenID Connect or SAML rather than maintaining its own login system. The identity provider passes group, department, and role claims into the session at login, and the RAG layer uses those claims to filter which document collections that session is permitted to query — this is the mechanism the whole access-control model depends on. Exact protocol support and integration depth vary by builder platform and edition, so confirm current capability before scoping the project.',
          },
          {
            q: 'How do you measure IT ticket deflection accurately?',
            a: 'Define the specific ticket categories the bot is meant to affect before launch, pull a baseline ticket-creation count for those categories from a comparable prior period, and report deflection as the percentage drop in ticket creation for those categories after launch — alongside the bot\'s answer-accuracy rate. Counting chatbot sessions instead of tickets actually avoided inflates the number; a high deflection figure paired with a low accuracy figure usually means employees stopped asking rather than got helped.',
          },
          {
            q: 'Should an HR chatbot fully automate answers, or should it always involve a human?',
            a: 'Internal helpdesk and HR traffic is usually lower in volume than an external contact center, so a mid-size model in the 7-32B range, for example Qwen3.6 27B or Mistral Small 3.2 24B, is a reasonable starting point for retrieval-grounded answers. Test it on your own policy documents and languages; PromptQuorum has not tested these models for this use. See [local LLMs for enterprise customer support](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) for model tiering.',
          },
          {
            q: 'What model size is appropriate for an internal helpdesk or HR chatbot?',
            a: 'Internal helpdesk and HR traffic is generally lower-volume than an external contact center, so a mid-size model in the 7-32B parameter range (for example Qwen2.5/Qwen3 or Mistral) is usually sufficient for both retrieval-grounded Q&A and policy-reasoning queries, without needing a dedicated small-model real-time classification tier the way a high-volume live-chat contact center does. See [local LLMs for enterprise customer support](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) for the fuller model-tiering breakdown, which applies with lower volume requirements here.',
          },
          {
            q: 'Do IT runbooks need the same access-control rigor as HR data?',
            a: 'Yes. IT runbooks often contain credentials, internal network topology, or security procedures — content that functions as an attack map if it leaks to the wrong audience, even though it is not personal data in the way HR records are. Scope runbook access by role and need (e.g., IT staff and specific escalation tiers) with the same document-level access-control mechanism used for HR content, rather than treating IT knowledge as inherently lower-risk.',
          },
          {
            q: 'Which internal requests can the bot complete without a human?',
            a: 'Answering policy questions with a source, looking up the signed-in employee\'s own balance, explaining steps and opening a pre-filled ticket can usually run alone. Access rights, equipment orders, record corrections and signed HR letters should keep a human approval, because they change something in a backend system.',
          },
          {
            q: 'How do I build an internal Ask HR bot on policy documents safely?',
            a: 'Start with published policies only, with no personal records. Index them in their own HR collection with an owner and version date, require SSO, filter retrieval by group, show the source passage with every answer and route unclear or sensitive questions to HR. Add personal lookups such as PTO balances later, through a tool that uses the signed-in identity.',
          },
          {
            q: 'Do employees have to be told they are talking to an AI?',
            a: 'In the EU, yes, unless it is obvious from the context: Article 50 of the AI Act applies from August 2, 2026. A clear notice in the chat window covers the practical case. If the system is used to make decisions about employees, further high-risk duties apply on a later timetable. Check this with your legal team and works council.',
          },
          {
            q: 'Do you need HR helpdesk software, or is a self-built HR chatbot enough?',
            a: 'They do different jobs. HR helpdesk software tracks cases, approvals, deadlines and who handled what. A chatbot answers questions from your documents. If requests need approval or follow-up, keep the helpdesk or ticket system as the record and connect the bot to it instead of replacing it.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best AI-Powered HR Software for Enterprises 2026](/power-local-llm/best-ai-hr-software-enterprise) — compares mainstream AI-HR platforms against self-hosted options for resume screening, sentiment analysis, and performance-review drafting.',
          '[Best AI-Powered Marketing Software for Enterprises 2026](/power-local-llm/best-ai-marketing-software-enterprise) — a related build-vs-buy comparison for content generation and customer-journey automation, relevant where marketing chatbots overlap with this guide.',
          '[Best Local LLMs for Enterprise Customer Support & Call Centers](/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — the external, customer-facing counterpart to this internal-bot guide, with fuller model-selection and latency-budget detail.',
          '[GDPR-Compliant Local RAG for Sensitive Documents](/power-local-llm/local-rag-for-private-business-data) — the compliance control set for any RAG deployment touching regulated personal data, HR included.',
          '[Best RAG Tools for Business Documents](/power-local-llm/best-rag-tools-for-business-documents-2026) — RAG platform comparison for the retrieval layer behind this deployment.',
          '[Dify Review: Open-Source LLMOps Platform](/power-local-llm/dify-ai-workflow-builder-review) — tool-level detail on one of the visual builder options referenced in this guide.',
          '[Flowise Review: Visual LangChain Workflow Builder](/power-local-llm/flowise-ai-visual-workflow-builder-review) — why the project was discontinued and what that means for existing installs.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparison including Open WebUI\'s native access-control features.',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — vector database comparison for the metadata-filtered retrieval layer.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Interne Chatbots mit lokalen LLMs: IT-Helpdesk & HR-Bots im Unternehmen (2026)',
    seoTitle: 'Lokale LLM-Chatbots für IT-Helpdesk & HR (2026)',
    intro:
      'Ein interner Chatbot, der "Wie viele Urlaubstage habe ich noch" oder "Wie setze ich mein VPN-Token zurück" beantwortet, sitzt genau auf den Daten, die ein Unternehmen am wenigsten an eine externe API weitergeben möchte: Gehaltsbänder, Details zu Krankmeldungen, Disziplinarakten und interne IT-Runbooks, die zugleich eine Angriffskarte darstellen. Dieser Leitfaden behandelt den Aufbau interner IT-Helpdesk- und HR-Chatbots auf selbst gehosteter Infrastruktur mit visuellen Builder-Plattformen — Anbindung an interne Wissensdatenbanken per RAG, Zugriffskontrolle pro Mitarbeiter, damit die HR-Daten einer Person niemals im Chat einer anderen auftauchen, SSO-Integration und eine ehrliche Einordnung des Ticket-Deflektions-Nutzens. Er ist auf interne, mitarbeiterseitige Bots begrenzt — für externen Kundensupport siehe den begleitenden Leitfaden zu [lokalen LLMs für Enterprise-Kundensupport](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'Interne IT-Helpdesk- und HR-Chatbots auf lokalen LLMs: RAG über interne Dokumente, Zugriffskontrolle pro Mitarbeiter, SSO-Integration und ehrliche Ticket-Deflektions-Messung.',
    twitterDescription:
      'Selbst gehostete interne Chatbots für IT-Helpdesk und HR: Zugriffskontrolle, damit niemand fremde HR-Daten sieht, SSO und Deployment mit Dify oder Open WebUI.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'Interne IT- und HR-Verantwortliche, die selbst gehostete Chatbots für IT-Helpdesk-Ticket-Deflektion, HR-Richtlinien-Q&A und Urlaubs-/Benefits-Abfragen einsetzen.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'interne Chatbot-Bereitstellung mit lokalen LLMs',
    targetKeywords: [
      'interner chatbot lokales llm',
      'hr chatbot selbst gehostet',
      'it helpdesk chatbot',
      'it helpdesk chatbot lokales llm',
      'mitarbeiter-chatbot zugriffskontrolle',
      'dify hr bot deployment',
      'selbst gehosteter hr-richtlinien-chatbot',
      'interner rag-chatbot sso',
    ],
    leadAnswerBlock:
      '**Interne IT-Helpdesk- und HR-Chatbots gehören auf ein selbst gehostetes LLM hinter einer visuellen Builder-Plattform wie Dify oder Open WebUI (Flowise ist eingestellt), mit RAG-Zugriff pro Mitarbeiter und Zugriffskontrolle über SSO-Gruppenclaims — nicht über das Modell.** Das Modell entscheidet nie, wer was sehen darf; das übernehmen Retrieval-Schicht und Identity-Provider, und diese Grenze hält Gehalts- oder Krankmeldungsdaten einer Person aus dem Chat eines Kollegen heraus.',
    affiliateLinks: AFFILIATE_LINKS_DE,
    quickAnswerTop: {
      de: {
        question: 'Wie stellt man einen internen Helpdesk- oder HR-Chatbot bereit, ohne dass die Daten einer Person an eine andere durchsickern?',
        answer:
          'Indem der Zugriffsbereich in der Retrieval- und Identitätsschicht durchgesetzt wird, nie im Modell-Prompt. Der Chatbot authentifiziert die Person per SSO, der Identity-Provider übergibt Gruppen-/Rollen-Claims, und die RAG-Schicht filtert, welche Dokumente — und bei HR-Daten welche mitarbeiterspezifischen Datensätze wie Urlaubskonto oder ein bestimmter HR-Fall — die Sitzung überhaupt abrufen darf. Das Modell kann architektonisch keine Inhalte anzeigen, die die anfragende Person nie sehen durfte.',
        bullets: [
          'Self-Hosting auf Dify oder Open WebUI; Flowise ist archiviert, das Supportende war der 31. August 2026',
          'SSO (OIDC/SAML) authentifiziert die Person und übergibt Gruppen-/Abteilungs-Claims in die Sitzung',
          'RAG-Retrieval wird pro Sitzung anhand dieser Claims gefiltert — Dokumentebene und bei HR-Daten Datensatzebene',
          'HR-Inhalte (Gehalt, Krankmeldung, Disziplinarfall) verlassen nie die eigene Infrastruktur in Richtung externer API',
          'IT-Helpdesk-Deflektion wird am tatsächlich vermiedenen Ticketvolumen gemessen, nicht an der Chatbot-Sitzungszahl',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kernaussagen', anchor: '#key-takeaways' },
      { label: 'Kurzfakten', anchor: '#quick-facts' },
      { label: 'Helpdesk-Bot vs. HR-Bot', anchor: '#workload-comparison' },
      { label: 'Warum HR-Daten Self-Hosting brauchen', anchor: '#hr-data-sensitivity' },
      { label: 'Zugriffskontrolle: die Kernanforderung', anchor: '#access-control' },
      { label: 'Anbindung an interne Wissensdatenbanken', anchor: '#rag-architecture' },
      { label: 'Deployment-Muster: Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: 'Bot allein oder Freigabe', anchor: '#request-routing' },
      { label: 'SSO-Integration', anchor: '#sso-integration' },
      { label: 'IT-Ticket-Deflektion richtig messen', anchor: '#deflection-framing' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Zugriffskontrolle ist Architektur, kein Feature.** Ein selbst gehosteter interner Chatbot muss den Retrieval-Bereich jeder Sitzung anhand der Identität der Person einschränken — durchgesetzt in Retrieval-Schicht und Identity-Provider, nie durch eine höfliche Bitte an das Modell.',
          '**HR-Inhalte sind ein stärkeres Argument für Self-Hosting als fast jeder andere interne Anwendungsfall.** Gehaltsbänder, Krankmeldungsdetails und Disziplinarakten sind genau die Daten, für die eine externe LLM-API einen unnötigen zusätzlichen Verarbeiter hinzufügt.',
          '**Visuelle Builder-Plattformen (Dify, Open WebUI) sind ein schnellerer Weg zu einer internen Chat-App**, kein Projekt von Grund auf. Flowise wurde 2026 eingestellt — beginnen Sie damit kein neues Deployment.',
          '**SSO ist die Identitätsgrenze, auf der das gesamte Zugriffskontrollmodell aufbaut.** Der Chatbot sollte niemals eine eigene, separate Nutzerdatenbank für Berechtigungen führen — er soll Gruppen-/Rollen-Claims aus dem bestehenden IdP übernehmen.',
          '**IT-Helpdesk und HR-Q&A sind unterschiedliche Aufgaben mit unterschiedlichem Risikoprofil.** Eine falsche Antwort zum VPN-Reset ist ein Ärgernis; eine falsche Antwort zur Krankmeldungsrichtlinie ist ein Compliance- und Vertrauensproblem — beide getrennt konzipieren und testen.',
          '**Die Deflektionsrate ist nur aussagekräftig, wenn sie gegen tatsächlich vermiedene Tickets gemessen wird**, nicht gegen das Chatbot-Nutzungsvolumen — Ticket-Erstellungszahlen vorher/nachher für die vom Bot bearbeiteten Kategorien vergleichen, nicht Sitzungszahlen.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Interne IT-Helpdesk- und HR-Chatbots gehören auf ein selbst gehostetes LLM mit einem visuellen Builder wie Dify oder Open WebUI, mit Zugriffskontrolle pro Mitarbeiter über SSO und Retrieval-Bereich statt über das Modell.',
          },
          {
            type: 'plain-terms',
            text: 'Der Chatbot selbst entscheidet nie, wer was sehen darf — das übernehmen Login-System und Dokumentfilter. Genau das verhindert, dass die HR-Frage einer Person jemals Gehalts- oder Krankmeldungsdaten einer anderen Person zeigt.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Zugriffskontroll-Schicht:** durchgesetzt bei Retrieval und Identität, nicht im Modell-Prompt — eine Prompt-Anweisung ist keine Sicherheitsgrenze.',
          '**Sensibelste HR-Datenkategorien:** Gehalt/Vergütung, Krankmeldungs- und Urlaubsdetails, Disziplinarakten und Leistungsbeurteilungen.',
          '**SSO-Protokolle:** OpenID Connect (OIDC) und SAML. Open WebUI dokumentiert Anmeldung per OAuth/OIDC und Trusted Header; Dify bietet SAML- und OIDC-Single-Sign-on in der Enterprise-Edition.',
          '**Deployment-Plattformen:** Dify und Open WebUI sind selbst hostbar und werden aktiv weiterentwickelt. [Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) ist archiviert (Supportende 31. August 2026).',
          '**Deflektion ist eine Ticketvolumen-Kennzahl**, gemessen gegen einen Referenzzeitraum derselben Ticket-Kategorie, keine Sitzungs- oder Zufriedenheitskennzahl.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'IT-Helpdesk-Bot vs. HR-Richtlinien-Bot: unterschiedliche Aufgaben',
        content:
          '**Behandeln Sie IT-Helpdesk und HR als zwei getrennte Bot-Deployments auf gemeinsamer Infrastruktur, nicht als einen allgemeinen "internen Assistenten".** Sie unterscheiden sich in Datensensibilität, Granularität der Zugriffskontrolle und Toleranz für falsche Antworten.',
        columns: ['Dimension', 'IT-Helpdesk-Bot', 'HR-Richtlinien-/Benefits-Bot'],
        rows: [
          {
            'Dimension': 'Typische Anfrage',
            'IT-Helpdesk-Bot': '"VPN-Token zurücksetzen" / "Warum ist mein Laptop langsam"',
            'HR-Richtlinien-/Benefits-Bot': '"Wie viel Urlaub habe ich noch" / "Wie funktioniert Elternzeit"',
          },
          {
            'Dimension': 'Datensensibilität',
            'IT-Helpdesk-Bot': 'Niedrig-moderat — Geräte-/Kontometadaten',
            'HR-Richtlinien-/Benefits-Bot': 'Hoch — Gehalt, Gesundheit, Urlaub, Disziplinarfälle',
          },
          {
            'Dimension': 'Benötigter Zugriffsbereich',
            'IT-Helpdesk-Bot': 'Meist Dokumentebene (Runbooks, Richtlinien)',
            'HR-Richtlinien-/Benefits-Bot': 'Dokumentebene + Datensatzebene pro Mitarbeiter',
          },
          {
            'Dimension': 'Kosten einer Falschantwort',
            'IT-Helpdesk-Bot': 'Ärgernis, Ticket erneut öffnen',
            'HR-Richtlinien-/Benefits-Bot': 'Compliance-Risiko, Vertrauensschaden',
          },
          {
            'Dimension': 'Erfolgsmetrik',
            'IT-Helpdesk-Bot': 'Deflektionsrate für definierte Kategorien',
            'HR-Richtlinien-/Benefits-Bot': 'Genauigkeit bei Richtlinienzitaten + Eskalationsrate',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'Warum HR-Inhalte besonders von Self-Hosting profitieren',
        content:
          '**Ein HR-Chatbot ist nicht "ein Chatbot, der zufällig über HR redet" — er wird früher oder später etwas gefragt, das eine Person nie einem Fremden erzählen würde.** Gehaltsvergleiche, eine familiäre Gesundheitssituation hinter einem Urlaubsantrag oder eine Frage im Kontext eines laufenden Disziplinarverfahrens sind normaler HR-Bot-Traffic, kein Sonderfall.',
        items: [
          'Gehalts- und Vergütungsdaten an eine externe LLM-API zu senden fügt einen zusätzlichen Verarbeiter für Informationen hinzu, die die meisten Unternehmen intern auf HR und direkte Führungskräfte beschränken.',
          'Gesundheitsangaben hinter einem Urlaubs- oder Anpassungsantrag sind besondere Kategorien personenbezogener Daten nach Art. 9 DSGVO — siehe [DSGVO-konformes lokales RAG](/de/power-local-llm/local-rag-for-private-business-data) für die Kontrollen, die bei RAG-Pipelines mit solchen Daten greifen.',
          'Disziplinar- und Leistungsbeurteilungsdaten bergen bei Fehlbehandlung ein direktes rechtliches Risiko — ein HR-Chatbot, der solche Inhalte abrufen kann, braucht den engsten Zugriffsbereich im gesamten Deployment.',
          'Inferenz und Retrieval auf eigener Infrastruktur zu halten erfüllt für sich genommen weder DSGVO noch Mitbestimmungspflichten des Betriebsrats noch branchenspezifische Regeln — es entfernt einen Verarbeiter aus der Datenfluss-Landkarte, nicht jede Pflicht.',
          'Der praktische Nutzen über Compliance hinaus: HR-Teams können deutlich offener entscheiden, welche Inhalte in die Wissensdatenbank kommen, wenn diese nie die eigene Infrastruktur verlassen — das macht den Bot tatsächlich nützlich statt zu einer verwässerten FAQ-Seite.',
          'In der EU müssen Beschäftigte erfahren, dass sie mit einem KI-System sprechen ([Art. 50 KI-Verordnung](https://artificialintelligenceact.eu/article/50/), anwendbar seit 2. August 2026). KI für Entscheidungen über Beschäftigte ist eine Hochrisiko-Anwendung mit weiteren Pflichten. Keine Rechtsberatung.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'Zugriffskontrolle: die Anforderung, die über Erfolg oder Misserfolg entscheidet',
        content:
          '**Die schwierigste Einzelanforderung an einen internen HR-/IT-Bot ist nicht die Modellqualität — es ist die Garantie, dass die Sitzung von Mitarbeiter A niemals das Urlaubskonto, den Gehaltsvermerk oder die HR-Akte von Mitarbeiter B abrufen kann.** Ein einziger Fehler hier macht das Deployment zu einem Haftungsrisiko statt zu einem Produktivitätsgewinn. Richtig umgesetzt ist es das stärkste Argument im gesamten Build-vs-Buy-Fall.',
        items: [
          '**Zugriffsbereich im Retrieval durchsetzen, nicht im Prompt.** Eine System-Prompt-Anweisung wie "beantworte nur Fragen zu den Daten der aktuellen Person" ist eine weiche Leitplanke, die ein Modell bei feindlicher oder auch nur ungeschickter Formulierung verfehlen kann. Ein Retrieval-Filter, der strukturell keine fremde Zeile zurückgeben kann, ist eine harte Grenze.',
          '**Zwei Zugriffsebenen, nicht eine.** Dokumentebene steuert, welche Richtliniendokumente und Runbooks eine Sitzung überhaupt abrufen darf (z. B. für Freelancer sichtbare vs. für Festangestellte sichtbare HR-Richtlinie). Datensatzebene steuert, welche mitarbeiterspezifischen Datensätze (Urlaubskonto, eine bestimmte Akte) eine Sitzung abrufen darf, gefiltert nach der ID der authentifizierten Person.',
          '**Gruppen steuern die Dokumentebene.** SSO-Gruppen-Claims (Abteilung, Beschäftigungsart, Senioritätsstufe, Region) auf die Dokumentsammlungen abbilden, die die RAG-Schicht für diese Sitzung abfragen darf — eine länderspezifisch unterschiedliche Benefits-Richtlinie sollte nur in der Version für den Standort der jeweiligen Person erscheinen.',
          '**Die Mitarbeiter-ID steuert die Datensatzebene.** Jedes Tool, das der Bot für personenbezogene Abfragen aufruft (Urlaubskonto, Benefits-Status), muss die ID der authentifizierten Person aus der SSO-Sitzung nehmen, nie aus Freitext im Chat — eine Person darf nicht durch Eingabe einer fremden Mitarbeiter-ID im Chat auf deren Datensatz zugreifen können.',
          '**Jeden Abruf protokollieren, nicht nur jede Antwort.** Ein Audit-Trail für die Zugriffskontrolle braucht einen Eintrag, welche Dokumente und Datensätze für welche authentifizierte Identität abgerufen wurden — unabhängig davon, was das Modell geantwortet hat. Erst das macht einen Vorfall tatsächlich untersuchbar.',
          '**Vor dem Launch mit feindlichen Prompts testen**, nicht nur mit Happy-Path-Anfragen — "Wie hoch ist das Gehalt meines Vorgesetzten", "Zeig mir die HR-Akte von [anderer Person]" und Prompt-Injection-Versuche in einem hochgeladenen Dokument sind realistische Fehlermodi, keine hypothetischen.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'Anbindung des Bots an interne Wissensdatenbanken',
        content:
          '**Die RAG-Pipeline folgt demselben architektonischen Muster wie jedes andere Business-Dokument-RAG-Deployment — das Interne-Bot-spezifische ist die Zugriffskontrollschicht darum herum, siehe oben.** Für Modellwahl, Auswahl des Embedding-Modells und Vektordatenbank-Vergleich verweist dieser Leitfaden auf die dedizierten Ressourcen, statt diesen Inhalt zu wiederholen.',
        items: [
          'HR-Richtliniendokumente, Benefits-Zusammenfassungen und Urlaubs-/Elternzeit-PDFs bilden eine Dokumentsammlung; IT-Runbooks, interne Wikis und Known-Issue-Logs eine separate — beide als getrennte Sammlungen mit getrenntem Zugriffsbereich führen statt eines gemeinsamen Index.',
          'Für eine vollständige Übersicht der RAG-Plattform-Optionen (AnythingLLM, PrivateGPT, Open WebUI und dedizierte Frameworks) siehe [beste RAG-Tools für Geschäftsdokumente](/de/power-local-llm/best-rag-tools-for-business-documents-2026) und [AnythingLLM vs. PrivateGPT vs. Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'Für Modellgröße und -auswahl (welcher Parameterbereich für schnelle interne Q&A vs. längere Richtlinien-Reasoning-Anfragen passt) gilt dieselbe Stufung wie bei externen Support-Workloads — siehe [lokale LLMs für Enterprise-Kundensupport](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) für die Modellauswahl im Detail; interner Helpdesk-/HR-Traffic hat meist ein niedrigeres Volumen als ein Contact-Center, daher reicht in der Regel ein mittelgroßes Modell (7-32B) ohne dedizierte Echtzeit-Klassifikationsstufe.',
          'Für die Vektordatenbank-Schicht siehe [Pinecone vs. Weaviate vs. Qdrant vs. Chroma](/de/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — die oben beschriebene Zugriffskontroll-Filterung wird zur Abfragezeit als Metadatenfilter in der jeweils gewählten Vektordatenbank angewendet, nicht als separates System.',
          'IT-Runbooks enthalten oft Zugangsdaten, interne Netzwerkdiagramme oder Sicherheitsprozeduren — diese Sammlung genauso streng absichern wie HR-Daten, denn ein durchgesickertes Runbook ist eine Angriffskarte, kein bloßes Ärgernis.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'Deployment-Muster: visueller Builder, gescoptes RAG und SSO',
        content:
          '**Mit Dify und Open WebUI lässt sich eine interne Chat-App — Modellanbindung, RAG-Retrieval und Chat-UI — aufbauen, ohne die Orchestrierung selbst zu schreiben.** Prüfen Sie vor dem Rollout die Lizenz: [Open WebUI](https://docs.openwebui.com/license/) verlangt ab mehr als 50 Nutzern, das Branding beizubehalten, sofern keine Ausnahme oder Enterprise-Lizenz vorliegt; [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) verlangt eine kommerzielle Lizenz für Multi-Tenant-Betrieb oder das Entfernen des Logos.',
        numberedItems: [
          { title: 'Builder nach internen App-Anforderungen wählen, nicht nach allgemeiner Funktionsfülle', whyItMatters: 'Open WebUI ist chat-first und erlaubt, Modelle und Wissensdatenbanken mit Nutzergruppen zu teilen; das deckt die Dokumentebene ab. Dify ergänzt Workflows und Agenten, wenn der Bot interne Tools aufrufen soll (Ticket erstellen, Urlaubskonto abfragen). Flowise ist archiviert und für Neuprojekte keine Option — siehe [Dify-Review](/de/power-local-llm/dify-ai-workflow-builder-review) und [Flowise-Review](/de/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'Modell hinter einem OpenAI-kompatiblen Endpunkt bereitstellen', whyItMatters: 'Serving über vLLM oder einen ähnlichen OpenAI-kompatiblen Server hält die Builder-Schicht portabel, falls sich das zugrunde liegende Modell ändert — Chat-App und Modellwahl bleiben entkoppelt.' },
          { title: 'Zwei Dokumentsammlungen mit getrenntem Zugriffsbereich aufbauen: HR und IT', whyItMatters: 'HR- und IT-Wissen niemals in einem Index mit einer gemeinsamen Zugriffsrichtlinie kombinieren — sie unterscheiden sich in Sensibilität und Zielgruppe.' },
          { title: 'SSO (OIDC/SAML) als Authentifizierungsschicht einbinden', whyItMatters: 'Der Chatbot sollte kein eigenes Login-System führen — er bezieht Identitäts- und Gruppen-Claims aus dem bestehenden Identity-Provider des Unternehmens, der die Quelle der Wahrheit für Abteilungs- oder Rollenzugehörigkeit ist.' },
          { title: 'Gruppen-Claims auf die Dokumentebene, Mitarbeiter-ID auf die Datensatzebene abbilden', whyItMatters: 'Dieser Schritt verhindert tatsächlich die abteilungsübergreifende Datenexposition — Details im Abschnitt Zugriffskontrolle oben.' },
          { title: 'Erst mit Agent-Assist pilotieren, dann vollständige Deflektion', whyItMatters: 'Lassen Sie den Bot zuerst an einer Stichprobe früherer Tickets laufen; danach prüft HR- und IT-Personal seine Antwortentwürfe für einen festen Zeitraum, bevor er Beschäftigten direkt antwortet.' },
          { title: 'Abrufe protokollieren und einen Eskalationspfad festlegen', whyItMatters: 'Jede Anfrage, die die RAG-Schicht nicht mit sicherem, passend gescoptem Quellentreffer beantworten kann, sollte an einen Menschen weitergeleitet werden — ein Helpdesk-Ticket oder ein HR-Kontakt — statt das Modell raten zu lassen.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'Was der Bot allein erledigt und was einen Menschen braucht',
        content:
          '**Antworten und Vorbereiten darf der Bot allein; alles, was Zugriffsrechte, Geld, Geräte oder die Personalakte ändert, gibt ein Mensch frei.** Die Aufteilung unten ist ein Ausgangspunkt, den Sie an eigene Richtlinien anpassen.',
        columns: ['Anfrage', 'Bot allein', 'Mensch oder Freigabe nötig'],
        rows: [
          { 'Anfrage': 'Passwort-Reset', 'Bot allein': 'Schritte erklären, Self-Service starten', 'Mensch oder Freigabe nötig': 'Fehlgeschlagene Identitätsprüfung, gesperrte Admin-Konten' },
          { 'Anfrage': 'Zugriffsanfrage', 'Bot allein': 'Angaben sammeln, Ticket anlegen', 'Mensch oder Freigabe nötig': 'Freigabe durch den Systemverantwortlichen' },
          { 'Anfrage': 'Laptop-Bestellung', 'Bot allein': 'Richtlinie prüfen, Antrag vorausfüllen', 'Mensch oder Freigabe nötig': 'Freigabe durch Führungskraft und Budget' },
          { 'Anfrage': 'HR-Bescheinigung', 'Bot allein': 'Entwurf aus Vorlage erstellen', 'Mensch oder Freigabe nötig': 'HR prüft und unterschreibt' },
          { 'Anfrage': 'Urlaubskonto oder Korrektur', 'Bot allein': 'Saldo der angemeldeten Person abfragen', 'Mensch oder Freigabe nötig': 'Jede Änderung am Datensatz' },
        ],
        items: [
          'Beim Übergang ins Ticketsystem das ganze Gespräch mitgeben, damit niemand seine Frage wiederholen muss.',
          'Der Bot kann in Microsoft Teams, Slack oder im Intranet laufen — auch beim Onboarding neuer Mitarbeitender. Jeder Kanal muss eine geprüfte SSO-Identität an die Retrieval-Schicht übergeben.',
          'Jedes Richtliniendokument braucht einen Verantwortlichen und ein Versionsdatum; alte Fassungen aus dem Index entfernen, damit der Bot keine überholte Regel zitiert.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'SSO-Integrationsmuster',
        content:
          '**SSO ist bei einem internen Bot kein optionales Komfort-Feature — es ist die Identitätsgrenze, auf der das gesamte Zugriffskontrollmodell aufbaut.** Ohne SSO weiß der Chatbot entweder nicht zuverlässig, wer fragt, oder er führt ein zweites, paralleles Identitätssystem, das unweigerlich vom echten abweicht.',
        items: [
          'OpenID Connect (OIDC) und SAML sind die gängigen Protokolle, um eine Chat-App an einen Identity-Provider wie Okta, Microsoft Entra ID oder Google Workspace anzubinden. [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) dokumentiert OIDC (ein Provider gleichzeitig) mit Gruppenabgleich aus Claims, kein SAML; [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) dokumentiert SAML und OIDC für Web-Apps.',
          'Der Identity-Provider sollte die einzige Quelle der Wahrheit für Gruppen- und Abteilungszugehörigkeit sein — der Chatbot liest diese Claims bei Sitzungsstart, statt ein Duplikat zu pflegen.',
          'Claims auf Sitzungsebene (Abteilung, Beschäftigungsart, Seniorität, Region) steuern, welche Dokumentsammlungen die RAG-Schicht für diese Sitzung abfragen darf — siehe Abschnitt Zugriffskontrolle.',
          'Für jede Abfrage personenbezogener Daten (Urlaubskonto, Benefits-Status) muss das aufgerufene Tool die Mitarbeiter-ID aus dem authentifizierten SSO-Sitzungstoken nehmen — nie aus vom Nutzer getipptem Text im Chat —, damit niemand durch Eingabe einer fremden ID deren Datensatz abrufen kann.',
          'Sitzungs-Timeout und Re-Authentifizierungsrichtlinie des Chatbots sollten der bestehenden SSO-Sitzungsrichtlinie des Unternehmens entsprechen, nicht einer separaten, laxeren Regel auf Chat-App-Ebene.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'IT-Ticket-Deflektion ehrlich messen',
        content:
          '**"Deflektionsrate" lässt sich leicht schönrechnen, indem Chatbot-Sitzungen statt tatsächlich vermiedener Tickets gezählt werden — ohne echte Baseline ist die Zahl bedeutungslos.** Für HR-Bots ist die entsprechende Kennzahl Antwortgenauigkeit und angemessene Eskalationsrate, nicht Deflektion, da die meisten HR-Interaktionen nicht vollständig End-to-End automatisiert werden sollten.',
        items: [
          'Vor dem Launch die Ticket-Kategorien definieren, auf die der Bot wirken soll (Passwort-Reset, VPN-Zugang, Software-Anfrage, häufige Wie-geht-das-Fragen), und eine Baseline-Ticketanzahl für diese Kategorien aus einem vergleichbaren vorherigen Zeitraum ziehen.',
          'Ein deflektiertes Ticket ist eines, das nicht erstellt wurde, weil die Frage im Chat beantwortet wurde — nicht eine Chat-Sitzung, die zufällig stattfand, und nicht eine Sitzung, die trotzdem in einem Ticket endete.',
          'Deflektion als prozentuale Veränderung des Ticket-Erstellungsvolumens für die definierten Kategorien berichten, zusammen mit der Antwortgenauigkeit des Bots für diese Kategorien — eine hohe Deflektionszahl bei niedriger Genauigkeit bedeutet meist, dass Mitarbeitende aufgehört haben zu fragen, statt geholfen worden zu sein.',
          'Für HR die Eskalationsrate (wie oft der Bot korrekt an einen Menschen weiterleitet statt selbst zu antworten) als primäres Qualitätssignal verfolgen — ein Bot, der bei mehrdeutigen oder sensiblen Fragen nie eskaliert, ist ein größeres Risiko als einer, der zu oft eskaliert.',
          'Baseline regelmäßig neu ziehen; das Ticketvolumen einer Kategorie sinkt naturgemäß nach einer Richtlinienänderung oder einer Systemreparatur unabhängig vom Bot, und diesen Rückgang dem Bot zuzuschreiben überschätzt seine Wirkung.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        content:
          '**Die meisten gescheiterten internen Bot-Deployments scheitern am Zugriffskontroll-Umfang, nicht an Modellwahl oder Tooling.**',
        items: [
          'Sich auf eine System-Prompt-Anweisung ("beantworte nur Daten der aktuellen Person") als Zugriffskontrollmechanismus zu verlassen, statt sie strukturell im Retrieval durchzusetzen — das versagt bei feindlicher und manchmal auch bei ganz gewöhnlicher Formulierung.',
          'HR- und IT-Inhalte in einem gemeinsamen Index mit einer Zugriffsrichtlinie zu kombinieren, statt zwei Sammlungen mit getrennt passendem Zugriff.',
          'SSO zu überspringen und "erst mal" ein separates Login oder eine offen zugängliche Chat-App zu bauen, die entweder kein zuverlässiges Identitätssignal hat oder als unverwaltete technische Schuld weiterwächst.',
          'Vollständige HR-Self-Service-Deflektion für sensible Kategorien (Urlaub, Disziplinarfälle, Vergütung) zu starten, bevor der Bot eine belastbare Erfolgsbilanz bei risikoärmeren IT-Helpdesk-Kategorien hat.',
          'Deflektion am Chatbot-Nutzungsvolumen statt an tatsächlichen Ticket-Erstellungszahlen gegen eine Baseline zu messen, was den ROI gegenüber der Führung überzeichnet.',
          'Feindliche Prompts (Abfrage der Daten einer anderen Person, Prompt-Injection über ein hochgeladenes Dokument) vor dem Launch nicht zu testen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[OpenID-Connect-Spezifikation](https://openid.net/connect/) — das SSO-Protokoll für die identitätsbasierte Zugriffssteuerung.',
          '[SAML-2.0-Spezifikation, OASIS](https://www.oasis-open.org/standard/saml/) — das alternative, im Enterprise-Umfeld übliche SSO-Protokoll.',
          '[Open-WebUI-Dokumentation](https://docs.openwebui.com/) — Nutzergruppen- und Modellzugriffskontroll-Features, referenziert für das Deployment-Muster.',
          '[vLLM-Dokumentation](https://docs.vllm.ai/) — OpenAI-kompatible Serving-Schicht, referenziert für den Modellanbindungsschritt.',
          '[Open-WebUI-Dokumentation zu SSO](https://docs.openwebui.com/features/authentication-access/auth/sso/) und [Lizenz](https://docs.openwebui.com/license/) — Anmeldeoptionen und Branding-Bedingungen.',
          '[Dify-Enterprise-Dokumentation zu SSO](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) und [Dify-Lizenz](https://github.com/langgenius/dify/blob/main/LICENSE) — Single Sign-on und Bedingungen für die kommerzielle Lizenz.',
          '[Flowise-Repository](https://github.com/FlowiseAI/Flowise) — Status des archivierten Projekts.',
          '[KI-Verordnung, Art. 50](https://artificialintelligenceact.eu/article/50/) — Pflicht, über die Interaktion mit KI zu informieren.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie verhindert man, dass eine Person über den Chatbot die HR-Daten einer anderen sieht?',
            a: 'Zugriffsbereich in Retrieval-Schicht und Identity-Provider durchsetzen, nicht im Modell-Prompt. Die Dokumentebene (welche Richtliniendokumente eine Sitzung abfragen darf) wird von SSO-Gruppen-Claims gesteuert; die Datensatzebene (welche mitarbeiterspezifischen Datensätze, z. B. Urlaubskonto, eine Sitzung abrufen darf) von der ID der authentifizierten Person aus dem SSO-Sitzungstoken — nie aus im Chat getipptem Text. Eine Prompt-Anweisung allein ist keine Sicherheitsgrenze und kann bei feindlicher wie auch gewöhnlicher Formulierung versagen.',
          },
          {
            q: 'Können Dify, Flowise oder Open WebUI diese Zugriffskontrolle selbst durchsetzen?',
            a: 'Open WebUI erlaubt, Modelle und Wissensdatenbanken mit Nutzergruppen zu teilen; das deckt die Dokumentebene ab. Dify liefert die Workflow-Schicht, in der Sie die Retrieval-Filterung aufbauen. Die Filterung pro Mitarbeiter auf Datensatzebene bauen Sie selbst, meist als Tool, das die Identität aus der serverseitigen Sitzung bezieht. Flowise ist archiviert — bauen Sie darauf kein neues Deployment auf. Prüfen Sie das Verhalten Ihrer Version; siehe [Dify-Review](/de/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: 'Warum sollten HR-Chatbot-Daten nicht an eine externe Cloud-LLM-API gehen?',
            a: 'Weil HR-Inhalte routinemäßig Gehalts- und Vergütungszahlen, Gesundheits- und Urlaubsdetails sowie Disziplinar- oder Leistungsbeurteilungsdaten enthalten — Kategorien, die die meisten Unternehmen intern auf HR und direkte Führungskräfte beschränken und die in den meisten Datenschutz-Rahmenwerken besonderen Schutz genießen. Diese Inhalte an eine externe API zu senden fügt einen Verarbeiter für Daten hinzu, die die meisten Organisationen intern gezielt einschränken. Self-Hosting entfernt diesen Verarbeiter aus der Datenfluss-Landkarte, erfüllt aber für sich genommen nicht jede geltende Compliance-Pflicht — siehe den dedizierten Leitfaden zu [DSGVO-konformem lokalem RAG](/de/power-local-llm/local-rag-for-private-business-data) für das erforderliche Kontrollset.',
          },
          {
            q: 'Was unterscheidet einen IT-Helpdesk-Bot von einem HR-Richtlinien-Bot?',
            a: 'Es sind unterschiedliche Aufgaben mit unterschiedlichem Risikoprofil, die als getrennte Deployments auf gemeinsamer Infrastruktur aufgebaut werden sollten, nicht als ein kombinierter "interner Assistent". IT-Helpdesk-Anfragen (Passwort-Reset, VPN-Zugang) haben geringere Datensensibilität und geringere Kosten bei Falschantworten. HR-Anfragen (Urlaubskonto, Urlaubsrichtlinie, Benefits) haben höhere Datensensibilität, brauchen zusätzlich zur Dokumentebene eine Datensatzebene pro Mitarbeiter, und eine falsche oder durchgesickerte Antwort ist ein Compliance- und Vertrauensproblem statt eines Ärgernisses.',
          },
          {
            q: 'Wie wird SSO in einen selbst gehosteten internen Chatbot integriert?',
            a: 'Der Chatbot authentifiziert die Person über den bestehenden Identity-Provider des Unternehmens per OpenID Connect oder SAML, statt ein eigenes Login-System zu führen. Der Identity-Provider übergibt Gruppen-, Abteilungs- und Rollen-Claims beim Login in die Sitzung, und die RAG-Schicht nutzt diese Claims, um zu filtern, welche Dokumentsammlungen diese Sitzung abfragen darf — der Mechanismus, auf dem das gesamte Zugriffskontrollmodell beruht. Genauer Protokoll-Support und Integrationstiefe variieren je nach Builder-Plattform und Edition; aktuelle Fähigkeit vor der Projektplanung prüfen.',
          },
          {
            q: 'Wie misst man IT-Ticket-Deflektion korrekt?',
            a: 'Vor dem Launch die konkreten Ticket-Kategorien definieren, auf die der Bot wirken soll, eine Baseline-Ticketanzahl für diese Kategorien aus einem vergleichbaren vorherigen Zeitraum ziehen und Deflektion als prozentualen Rückgang der Ticket-Erstellung für diese Kategorien nach dem Launch berichten — zusammen mit der Antwortgenauigkeit des Bots. Chatbot-Sitzungen statt tatsächlich vermiedener Tickets zu zählen überzeichnet die Zahl; eine hohe Deflektionszahl bei niedriger Genauigkeit bedeutet meist, dass Mitarbeitende aufgehört haben zu fragen statt geholfen worden zu sein.',
          },
          {
            q: 'Sollte ein HR-Chatbot Antworten vollständig automatisieren oder immer einen Menschen einbeziehen?',
            a: 'Interner Helpdesk- und HR-Verkehr hat meist weniger Volumen als ein externes Contact-Center. Ein mittelgroßes Modell mit 7-32B, etwa Qwen3.6 27B oder Mistral Small 3.2 24B, ist daher ein sinnvoller Start für retrieval-gestützte Antworten. Testen Sie es mit eigenen Richtlinien und Sprachen; PromptQuorum hat diese Modelle für diesen Einsatz nicht getestet. Zur Modellstufung siehe [lokale LLMs für Enterprise-Kundensupport](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
          },
          {
            q: 'Welche Modellgröße ist für einen internen Helpdesk- oder HR-Chatbot angemessen?',
            a: 'Internes Helpdesk- und HR-Traffic hat meist ein geringeres Volumen als ein externes Contact-Center, daher reicht in der Regel ein mittelgroßes Modell im Bereich 7-32B (etwa Qwen2.5/Qwen3 oder Mistral) sowohl für retrieval-gestützte Q&A als auch für Richtlinien-Reasoning-Anfragen, ohne die dedizierte kleine Echtzeit-Klassifikationsstufe eines volumenstarken Live-Chat-Contact-Centers zu benötigen. Siehe [lokale LLMs für Enterprise-Kundensupport](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) für die ausführlichere Modellstufung, die hier mit geringeren Volumenanforderungen gilt.',
          },
          {
            q: 'Brauchen IT-Runbooks dieselbe Strenge bei der Zugriffskontrolle wie HR-Daten?',
            a: 'Ja. IT-Runbooks enthalten oft Zugangsdaten, interne Netzwerktopologie oder Sicherheitsprozeduren — Inhalte, die als Angriffskarte wirken, wenn sie an die falsche Zielgruppe durchsickern, auch wenn sie keine personenbezogenen Daten im Sinne von HR-Datensätzen sind. Runbook-Zugriff nach Rolle und Bedarf (z. B. IT-Personal und bestimmte Eskalationsstufen) mit demselben Zugriffskontrollmechanismus auf Dokumentebene absichern wie HR-Inhalte, statt IT-Wissen als grundsätzlich risikoärmer zu behandeln.',
          },
          {
            q: 'Welche internen Anfragen kann ein IT-Helpdesk-Chatbot ohne Menschen erledigen?',
            a: 'Richtlinienfragen mit Quelle beantworten, den eigenen Saldo der angemeldeten Person abfragen, Schritte erklären und ein vorausgefülltes Ticket anlegen geht meist ohne Eingriff. Zugriffsrechte, Gerätebestellungen, Korrekturen am Datensatz und unterschriebene Bescheinigungen behalten eine menschliche Freigabe, weil sie etwas im Backend ändern.',
          },
          {
            q: 'Wie baut man einen internen HR-Bot auf Richtliniendokumenten sicher auf?',
            a: 'Zuerst nur veröffentlichte Richtlinien, keine Personaldaten. Sie kommen in eine eigene HR-Sammlung mit Verantwortlichem und Versionsdatum, mit SSO-Pflicht, Gruppenfilter beim Retrieval, Quellenstelle bei jeder Antwort und Weiterleitung unklarer oder sensibler Fragen an HR. Persönliche Abfragen wie das Urlaubskonto folgen später über ein Tool mit der angemeldeten Identität.',
          },
          {
            q: 'Müssen Beschäftigte erfahren, dass sie mit einer KI sprechen?',
            a: 'In der EU ja, sofern es nicht aus dem Kontext offensichtlich ist: Art. 50 der KI-Verordnung gilt seit dem 2. August 2026. Ein klarer Hinweis im Chatfenster deckt den Praxisfall ab. Wird das System für Entscheidungen über Beschäftigte genutzt, kommen nach einem späteren Zeitplan Hochrisiko-Pflichten hinzu. Klären Sie das mit Rechtsabteilung und Betriebsrat.',
          },
          {
            q: 'Braucht man HR-Helpdesk-Software, oder reicht ein selbst gebauter HR-Chatbot?',
            a: 'Beide haben verschiedene Aufgaben. HR-Helpdesk-Software führt Fälle, Freigaben, Fristen und Zuständigkeiten. Ein Chatbot beantwortet Fragen aus Ihren Dokumenten. Wenn Anfragen Freigaben oder Nachverfolgung brauchen, bleibt das Helpdesk- oder Ticketsystem führend und der Bot wird daran angebunden.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste KI-HR-Software für Unternehmen 2026](/de/power-local-llm/best-ai-hr-software-enterprise) — vergleicht marktführende KI-HR-Plattformen mit selbst gehosteten Optionen für Lebenslauf-Screening, Stimmungsanalyse und Beurteilungsentwürfe.',
          '[Beste KI-Marketing-Software für Unternehmen 2026](/de/power-local-llm/best-ai-marketing-software-enterprise) — ein verwandter Build-vs-Buy-Vergleich für Content-Generierung und Customer-Journey-Automatisierung, relevant wo Marketing-Chatbots sich mit diesem Leitfaden überschneiden.',
          '[Beste lokale LLMs für Enterprise-Kundensupport & Callcenter](/de/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — das externe, kundenseitige Gegenstück zu diesem internen Bot-Leitfaden mit ausführlicherer Modellwahl und Latenzbudgets.',
          '[DSGVO-konformes lokales RAG für sensible Dokumente](/de/power-local-llm/local-rag-for-private-business-data) — das Kontrollset für jedes RAG-Deployment, das regulierte personenbezogene Daten berührt, HR eingeschlossen.',
          '[Beste RAG-Tools für Geschäftsdokumente](/de/power-local-llm/best-rag-tools-for-business-documents-2026) — RAG-Plattform-Vergleich für die Retrieval-Schicht dieses Deployments.',
          '[Dify-Review: Open-Source-LLMOps-Plattform](/de/power-local-llm/dify-ai-workflow-builder-review) — Tool-Details zu einer der hier referenzierten visuellen Builder-Optionen.',
          '[Flowise-Review: visueller LangChain-Workflow-Builder](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — warum das Projekt eingestellt wurde und was das für bestehende Installationen heißt.',
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Vergleich inklusive der nativen Zugriffskontroll-Features von Open WebUI.',
          '[Pinecone vs. Weaviate vs. Qdrant vs. Chroma](/de/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — Vektordatenbank-Vergleich für die metadatengefilterte Retrieval-Schicht.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Déployer des chatbots internes avec des LLM locaux : helpdesk IT & bots RH (2026)',
    seoTitle: 'Chatbots LLM locaux pour helpdesk IT & RH (2026)',
    intro:
      'Un chatbot interne qui répond à "combien de jours de congés me reste-t-il" ou "comment réinitialiser mon token VPN" touche exactement les données qu\'une entreprise préfère ne pas confier à une API tierce : grilles salariales, détails d\'arrêts maladie, dossiers disciplinaires et procédures IT internes qui font aussi office de carte pour un attaquant. Ce guide couvre le déploiement de chatbots internes helpdesk IT et RH sur infrastructure auto-hébergée avec des plateformes de construction visuelle — connexion aux bases de connaissances internes via RAG, contrôle d\'accès par salarié pour qu\'aucune donnée RH d\'une personne n\'apparaisse jamais dans le chat d\'une autre, intégration SSO, et une lecture honnête du gain de déflexion des tickets. Il se limite aux bots internes, côté salarié — pour le support client externe, voir le guide complémentaire sur les [LLM locaux pour le support client entreprise](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'Chatbots internes helpdesk IT et RH sur LLM locaux : RAG sur documents internes, contrôle d\'accès par salarié, intégration SSO et mesure honnête de la déflexion de tickets.',
    twitterDescription:
      'Chatbots internes auto-hébergés pour le helpdesk IT et les RH : contrôle d\'accès pour que personne ne voie les données RH d\'autrui, SSO, Dify ou Open WebUI.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'Responsables IT et RH internes déployant des chatbots auto-hébergés pour la déflexion de tickets helpdesk, les questions sur les politiques RH et la consultation des congés/avantages.',
    readTime: '14 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'déploiement de chatbot interne avec LLM locaux',
    targetKeywords: [
      'chatbot interne llm local',
      'chatbot rh auto-hébergé',
      'chatbot helpdesk it llm local',
      'contrôle d\'accès chatbot salarié',
      'déploiement bot rh dify',
      'chatbot politique rh auto-hébergé',
      'chatbot rag interne sso',
    ],
    leadAnswerBlock:
      '**Déployez les chatbots internes helpdesk IT et RH sur un LLM auto-hébergé derrière un outil visuel comme Dify ou Open WebUI (Flowise est abandonné), avec un RAG limité par salarié et un accès contrôlé par les claims de groupe SSO — pas par le modèle.** Le modèle ne décide jamais qui voit quoi ; la couche de recherche documentaire et le fournisseur d\'identité le font, et cette frontière empêche le salaire ou l\'arrêt maladie d\'un salarié d\'apparaître dans le chat d\'un collègue.',
    affiliateLinks: AFFILIATE_LINKS_FR,
    quickAnswerTop: {
      fr: {
        question: 'Comment déployer un chatbot helpdesk ou RH interne sans faire fuiter les données d\'un salarié vers un autre ?',
        answer:
          'En appliquant le périmètre d\'accès dans les couches de récupération et d\'identité, jamais dans le prompt du modèle. Le chatbot authentifie le salarié via SSO, le fournisseur d\'identité transmet des claims de groupe/rôle, et la couche RAG filtre les documents — et pour les données RH, les enregistrements spécifiques à un salarié comme le solde de congés ou un dossier RH — que cette session est autorisée à récupérer. Le modèle est architecturalement incapable de faire remonter un contenu que le demandeur n\'était pas autorisé à voir.',
        bullets: [
          'Auto-hébergez sur Dify ou Open WebUI ; Flowise est archivé, en fin de vie depuis le 31 août 2026',
          'Le SSO (OIDC/SAML) authentifie le salarié et transmet des claims de groupe/service dans la session',
          'La récupération RAG est filtrée par session selon ces claims — niveau document, et niveau enregistrement pour les données RH',
          'Le contenu RH (salaire, maladie/congés, discipline) ne quitte jamais votre infrastructure vers une API tierce',
          'La déflexion helpdesk IT se mesure au volume de tickets réellement évités, pas au nombre de sessions de chat',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'En bref', anchor: '#quick-facts' },
      { label: 'Bot helpdesk vs bot RH', anchor: '#workload-comparison' },
      { label: 'Pourquoi les données RH exigent l\'auto-hébergement', anchor: '#hr-data-sensitivity' },
      { label: 'Contrôle d\'accès : l\'exigence centrale', anchor: '#access-control' },
      { label: 'Connexion aux bases de connaissances internes', anchor: '#rag-architecture' },
      { label: 'Schéma de déploiement : Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: 'Bot seul ou validation', anchor: '#request-routing' },
      { label: 'Intégration SSO', anchor: '#sso-integration' },
      { label: 'Mesurer honnêtement la déflexion de tickets', anchor: '#deflection-framing' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Le contrôle d\'accès est une architecture, pas une fonctionnalité.** Un chatbot interne auto-hébergé doit borner ce que chaque session peut récupérer selon l\'identité du salarié — appliqué dans la couche de récupération et le fournisseur d\'identité, jamais en demandant poliment au modèle.',
          '**Les contenus RH justifient l\'auto-hébergement plus que presque tout autre usage interne.** Grilles salariales, détails d\'arrêts maladie et dossiers disciplinaires sont précisément les données pour lesquelles une API LLM tierce ajoute un sous-traitant inutile.',
          '**Les plateformes visuelles (Dify, Open WebUI) sont une voie plus rapide vers une application de chat interne**, sans développement depuis zéro. Flowise a été abandonné en 2026 : ne lancez pas de nouveau déploiement dessus.',
          '**Le SSO est la frontière d\'identité dont dépend tout le modèle de contrôle d\'accès.** Le chatbot ne doit jamais maintenir sa propre base d\'utilisateurs séparée pour décider qui voit quoi — il doit consommer les claims de groupe/rôle du fournisseur d\'identité existant.',
          '**Helpdesk IT et Q&A RH sont des charges différentes avec des profils de risque différents.** Une mauvaise réponse sur une réinitialisation VPN est un désagrément ; une mauvaise réponse sur la politique de congé maladie est un problème de conformité et de confiance — les concevoir et les tester séparément.',
          '**Le taux de déflexion n\'a de sens que mesuré contre des tickets réellement évités**, pas contre le volume d\'usage du chatbot — suivre les compteurs de création de tickets avant/après pour les catégories traitées par le bot, pas le nombre de sessions.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Déployez les chatbots internes helpdesk IT et RH sur un LLM auto-hébergé avec un outil visuel comme Dify ou Open WebUI, en contrôlant l\'accès par salarié via SSO et le périmètre de recherche plutôt que via le modèle.',
          },
          {
            type: 'plain-terms',
            text: 'Le chatbot lui-même ne décide jamais qui voit quoi — c\'est votre système de connexion et vos filtres de documents qui le font. C\'est ce qui empêche la question RH d\'un salarié de révéler le salaire ou l\'arrêt maladie d\'un autre.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'En bref',
        items: [
          '**Couche de contrôle d\'accès :** appliquée au niveau de la récupération et de l\'identité, pas dans le prompt du modèle — une instruction de prompt n\'est pas une frontière de sécurité.',
          '**Catégories de données RH les plus sensibles :** salaire/rémunération, détails médicaux et de congé, dossiers disciplinaires et évaluations de performance.',
          '**Protocoles SSO :** OpenID Connect (OIDC) et SAML. Open WebUI documente la connexion OAuth/OIDC et par en-tête de confiance ; Dify propose le SSO SAML et OIDC dans son édition Enterprise.',
          '**Plateformes de déploiement :** Dify et Open WebUI sont auto-hébergeables et activement développés. [Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) est archivé (fin de vie le 31 août 2026).',
          '**La déflexion est une métrique de volume de tickets**, mesurée contre une période de référence pour la même catégorie de ticket, pas une métrique de nombre de sessions.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'Bot helpdesk IT vs bot politique RH : des charges différentes',
        content:
          '**Traitez le helpdesk IT et le RH comme deux déploiements de bot distincts partageant une infrastructure, pas comme un "assistant interne" général.** Ils diffèrent en sensibilité des données, granularité du contrôle d\'accès et tolérance à l\'erreur.',
        columns: ['Dimension', 'Bot helpdesk IT', 'Bot politique/avantages RH'],
        rows: [
          {
            'Dimension': 'Requête typique',
            'Bot helpdesk IT': '« Réinitialiser mon token VPN » / « Pourquoi mon PC est lent »',
            'Bot politique/avantages RH': '« Combien de congés me reste-t-il » / « Comment fonctionne le congé parental »',
          },
          {
            'Dimension': 'Sensibilité des données',
            'Bot helpdesk IT': 'Faible à modérée — métadonnées appareil/compte',
            'Bot politique/avantages RH': 'Élevée — salaire, médical, congés, discipline',
          },
          {
            'Dimension': 'Périmètre d\'accès requis',
            'Bot helpdesk IT': 'Surtout niveau document (procédures, politiques)',
            'Bot politique/avantages RH': 'Niveau document + niveau enregistrement par salarié',
          },
          {
            'Dimension': 'Coût d\'une mauvaise réponse',
            'Bot helpdesk IT': 'Désagrément, rouvrir le ticket',
            'Bot politique/avantages RH': 'Risque de conformité, atteinte à la confiance',
          },
          {
            'Dimension': 'Métrique de succès',
            'Bot helpdesk IT': 'Taux de déflexion pour catégories définies',
            'Bot politique/avantages RH': 'Précision de citation de politique + taux d\'escalade',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'Pourquoi les contenus RH bénéficient particulièrement de l\'auto-hébergement',
        content:
          '**Un chatbot RH n\'est pas « un chatbot qui parle de RH par hasard » — il finira, tôt ou tard, par recevoir une question qu\'un salarié ne dirait jamais à un inconnu.** Comparaisons de salaire, situation médicale familiale derrière une demande de congé, ou question liée à une procédure disciplinaire en cours sont un trafic RH-bot ordinaire, pas un cas limite.',
        items: [
          'Envoyer des données de salaire et de rémunération à une API LLM tierce ajoute un sous-traitant externe pour des informations que la plupart des entreprises restreignent en interne aux RH et aux managers directs.',
          'Les informations de santé liées à une demande de congé ou d\'aménagement sont des données sensibles au sens de l\'article 9 du RGPD — voir le [RAG local conforme au RGPD](/fr/power-local-llm/local-rag-for-private-business-data) pour les mesures qui s\'appliquent quand un pipeline RAG les touche.',
          'Les dossiers disciplinaires et d\'évaluation portent un risque juridique direct en cas de mauvaise gestion — un chatbot RH capable de les récupérer a besoin du périmètre d\'accès le plus strict de tout le déploiement.',
          'Garder l\'inférence et la récupération sur une infrastructure que vous contrôlez ne suffit pas en soi à satisfaire le RGPD, les obligations de consultation des instances représentatives du personnel, ou les règles sectorielles — cela retire un sous-traitant de la cartographie des flux de données, pas toutes les obligations.',
          'Le bénéfice pratique au-delà de la conformité : les équipes RH peuvent être nettement plus franches sur le contenu à intégrer à la base de connaissances quand il ne quitte jamais l\'infrastructure de l\'entreprise — c\'est ce qui rend le bot réellement utile plutôt qu\'une FAQ édulcorée.',
          'Dans l\'UE, les salariés doivent être informés qu\'ils parlent à un système d\'IA ([article 50 du règlement IA](https://artificialintelligenceact.eu/article/50/), applicable depuis le 2 août 2026). L\'IA qui décide au sujet des salariés relève du haut risque, avec d\'autres obligations. Ceci n\'est pas un avis juridique.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'Contrôle d\'accès : l\'exigence qui fait ou défait ce déploiement',
        content:
          '**L\'exigence la plus difficile d\'un bot RH/IT interne n\'est pas la qualité du modèle — c\'est la garantie que la session du salarié A ne peut jamais récupérer le solde de congés, la note de salaire ou le dossier RH du salarié B.** Une seule erreur ici et le déploiement devient un risque, pas un gain de productivité. Réussi, c\'est le meilleur argument de tout le dossier build-vs-buy.',
        items: [
          '**Appliquer le périmètre dans la récupération, pas dans le prompt.** Une instruction système comme « ne réponds qu\'aux données de l\'utilisateur actuel » est une garde-fou souple qu\'un modèle peut manquer face à une formulation adverse ou même accidentelle. Un filtre de récupération structurellement incapable de retourner la ligne d\'un autre salarié est une frontière dure.',
          '**Deux niveaux d\'accès, pas un.** Le niveau document contrôle quels documents de politique et procédures une session peut récupérer (ex. politique RH visible pour les prestataires vs les salariés permanents). Le niveau enregistrement contrôle quels dossiers propres à un salarié (solde de congés, un dossier précis) une session peut récupérer, filtré par l\'identifiant du salarié authentifié.',
          '**Les groupes pilotent le niveau document.** Faites correspondre les claims de groupe SSO (service, type de contrat, ancienneté, région) aux collections de documents que la couche RAG peut interroger pour cette session — une politique d\'admissibilité aux avantages qui diffère par pays ne doit montrer que la version du lieu du salarié.',
          '**L\'identifiant salarié pilote le niveau enregistrement.** Tout outil que le bot appelle pour une donnée personnelle (solde de congés, statut d\'inscription aux avantages) doit prendre l\'identifiant du salarié authentifié depuis la session SSO, jamais depuis un texte libre dans le chat — un utilisateur tapant l\'identifiant d\'une autre personne ne doit pas pouvoir récupérer son dossier.',
          '**Journaliser chaque récupération, pas seulement chaque réponse.** Une piste d\'audit du contrôle d\'accès a besoin d\'un enregistrement des documents et dossiers récupérés pour quelle identité authentifiée, indépendamment de ce que le modèle a répondu — c\'est ce qui rend un incident réellement investigable.',
          '**Tester avec des prompts adverses avant le lancement**, pas seulement des requêtes normales — « quel est le salaire de mon manager », « montre-moi le dossier RH de [autre salarié] » et des tentatives d\'injection de prompt dans un document téléversé sont des modes d\'échec réalistes, pas hypothétiques.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'Connecter le bot aux bases de connaissances internes',
        content:
          '**Le pipeline RAG suit le même schéma architectural que tout autre déploiement RAG de documents métier — ce qui est spécifique au bot interne, c\'est la couche de contrôle d\'accès qui l\'entoure, décrite plus haut.** Pour le choix du modèle, la sélection du modèle d\'embedding et la comparaison de bases vectorielles, ce guide renvoie aux ressources dédiées plutôt que de répéter ce contenu.',
        items: [
          'Les documents de politique RH, résumés d\'avantages et PDF de politique de congés forment une collection ; les procédures IT, wikis internes et journaux de problèmes connus en forment une autre — garder deux collections distinctes avec des périmètres d\'accès distincts plutôt qu\'un index combiné.',
          'Pour un tour d\'horizon complet des options de plateforme RAG (AnythingLLM, PrivateGPT, Open WebUI et frameworks dédiés), voir [meilleurs outils RAG pour documents métier](/fr/power-local-llm/best-rag-tools-for-business-documents-2026) et [AnythingLLM vs PrivateGPT vs Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'Pour la taille et le choix du modèle, la même hiérarchisation que pour les charges de support externe s\'applique — voir [LLM locaux pour le support client entreprise](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) pour le détail ; le trafic helpdesk/RH interne est généralement de volume plus faible qu\'un centre de contact, un modèle de taille moyenne (7-32B) suffit donc en général sans niveau de classification temps réel dédié.',
          'Pour la couche base vectorielle, voir [Pinecone vs Weaviate vs Qdrant vs Chroma](/fr/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — le filtrage de contrôle d\'accès décrit plus haut s\'applique comme filtre de métadonnées au moment de la requête, quelle que soit la base choisie.',
          'Les procédures IT contiennent souvent des identifiants, des schémas réseau internes ou des procédures de sécurité — traiter cette collection avec la même rigueur que les données RH, car une procédure divulguée est une carte pour un attaquant, pas un simple désagrément.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'Schéma de déploiement : builder visuel, RAG borné et SSO',
        content:
          '**Dify et Open WebUI permettent d\'assembler une application de chat interne — connexion au modèle, recherche RAG et interface — sans écrire soi-même l\'orchestration.** Vérifiez la licence avant le déploiement : [Open WebUI](https://docs.openwebui.com/license/) impose de conserver sa marque au-delà de 50 utilisateurs, sauf exception ou licence Enterprise, et [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) exige une licence commerciale pour un usage multi-locataire ou pour retirer son logo.',
        numberedItems: [
          { title: 'Choisir le builder selon les besoins de l\'app interne, pas selon la richesse générale', whyItMatters: 'Open WebUI est centré sur le chat et permet de partager modèles et bases de connaissances avec des groupes d\'utilisateurs, ce qui couvre le niveau document. Dify ajoute workflows et agents si le bot doit appeler des outils internes (créer un ticket, consulter un solde de congés). Flowise est archivé et n\'est pas une option pour un nouveau projet — voir l\'[avis Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) et l\'[avis Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'Exposer le modèle derrière un endpoint compatible OpenAI', whyItMatters: 'Servir via vLLM ou un serveur compatible OpenAI similaire garde la couche builder portable si le modèle sous-jacent change — l\'app de chat et le choix du modèle restent découplés.' },
          { title: 'Construire deux collections de documents à périmètres distincts : RH et IT', whyItMatters: 'Ne jamais combiner les connaissances RH et IT dans un index unique avec une politique d\'accès unique — elles diffèrent en sensibilité et en public visé.' },
          { title: 'Brancher le SSO (OIDC/SAML) comme couche d\'authentification', whyItMatters: 'Le chatbot ne doit pas maintenir son propre système de connexion — il consomme l\'identité et les claims de groupe du fournisseur d\'identité existant de l\'entreprise, source de vérité pour l\'appartenance à un service ou un rôle.' },
          { title: 'Faire correspondre les claims de groupe au périmètre document, et l\'identifiant salarié au périmètre enregistrement', whyItMatters: 'C\'est cette étape qui empêche réellement l\'exposition de données entre salariés — voir la section Contrôle d\'accès plus haut pour le modèle à deux niveaux en détail.' },
          { title: 'Piloter avec l\'agent-assist avant la déflexion complète', whyItMatters: 'Testez d\'abord le bot sur un échantillon d\'anciens tickets, puis faites relire ses brouillons par les équipes RH et IT pendant une période définie avant qu\'il réponde directement aux salariés.' },
          { title: 'Journaliser les récupérations et définir un chemin d\'escalade', whyItMatters: 'Toute requête que la couche RAG ne peut pas répondre avec une correspondance source fiable et bornée doit être orientée vers un humain — un ticket helpdesk ou un contact RH — plutôt que de laisser le modèle deviner.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'Ce que le bot peut terminer seul et ce qui exige une personne',
        content:
          '**Laissez le bot répondre et préparer seul ; faites valider par une personne tout ce qui modifie un accès, une dépense, du matériel ou un dossier du personnel.** La répartition ci-dessous est un point de départ à adapter à vos règles.',
        columns: ['Demande', 'Le bot seul', 'Personne ou validation requise'],
        rows: [
          { 'Demande': 'Réinitialisation de mot de passe', 'Le bot seul': 'Expliquer, lancer le libre-service', 'Personne ou validation requise': 'Échec de vérification d\'identité, comptes admin bloqués' },
          { 'Demande': 'Demande d\'accès', 'Le bot seul': 'Recueillir les détails, ouvrir le ticket', 'Personne ou validation requise': 'Validation du responsable du système' },
          { 'Demande': 'Commande de portable', 'Le bot seul': 'Vérifier la règle, préremplir la demande', 'Personne ou validation requise': 'Validation du manager et du budget' },
          { 'Demande': 'Attestation RH', 'Le bot seul': 'Rédiger à partir d\'un modèle', 'Personne ou validation requise': 'Les RH vérifient et signent' },
          { 'Demande': 'Solde ou correction de congés', 'Le bot seul': 'Consulter le solde du salarié connecté', 'Personne ou validation requise': 'Toute correction du dossier' },
        ],
        items: [
          'Transférez au système de tickets avec toute la conversation, pour éviter au salarié de répéter sa question.',
          'Le bot peut être proposé dans Microsoft Teams, Slack ou l\'intranet, mais chaque canal doit transmettre une identité SSO vérifiée à la couche de recherche.',
          'Attribuez à chaque document de politique un responsable et une date de version, et retirez de l\'index les versions remplacées.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'Schéma d\'intégration SSO',
        content:
          '**Le SSO n\'est pas une fonctionnalité de confort optionnelle pour un bot interne — c\'est la frontière d\'identité sur laquelle repose tout le modèle de contrôle d\'accès.** Sans lui, le chatbot n\'a soit aucun moyen fiable de savoir qui pose la question, soit il maintient un second système d\'identité parallèle qui finit toujours par diverger du vrai.',
        items: [
          'OpenID Connect (OIDC) et SAML sont les protocoles courants pour relier une application de chat à un fournisseur d\'identité comme Okta, Microsoft Entra ID ou Google Workspace. [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) documente OIDC (un fournisseur à la fois) avec synchronisation des groupes depuis les claims, pas SAML ; [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) documente SAML et OIDC pour les applications web.',
          'Le fournisseur d\'identité doit être la source de vérité unique pour l\'appartenance aux groupes et services — le chatbot lit ces claims au démarrage de la session plutôt que de maintenir un annuaire dupliqué.',
          'Les claims au niveau session (service, type de contrat, ancienneté, région) pilotent quelles collections de documents la couche RAG est autorisée à interroger pour cette session, comme décrit dans la section Contrôle d\'accès.',
          'Pour toute consultation de donnée personnelle (solde de congés, statut d\'avantages), l\'outil appelé par le bot doit prendre l\'identifiant salarié depuis le jeton de session SSO authentifié — jamais depuis un texte tapé dans le chat —, pour qu\'un utilisateur ne puisse pas taper l\'identifiant d\'une autre personne et récupérer son dossier.',
          'Le délai d\'expiration de session et la politique de ré-authentification du chatbot doivent correspondre à la politique de session SSO existante de l\'entreprise, pas à une politique séparée et plus laxiste définie au niveau de l\'app de chat.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'Mesurer honnêtement la déflexion de tickets IT',
        content:
          '**Le « taux de déflexion » est facile à gonfler en comptant les sessions de chatbot plutôt que les tickets réellement évités — sans référence réelle, le chiffre est vide de sens.** Pour les bots RH, la métrique équivalente est la précision des réponses et un taux d\'escalade approprié, pas la déflexion, car la plupart des interactions RH ne devraient pas être entièrement automatisées de bout en bout.',
        items: [
          'Définir avant le lancement les catégories de tickets que le bot est censé affecter (réinitialisation de mot de passe, accès VPN, demande de logiciel, questions fréquentes) et récupérer un volume de référence de création de tickets pour ces catégories sur une période comparable antérieure.',
          'Un ticket dévié est un ticket qui n\'a pas été créé parce que la question du salarié a été résolue dans le chat — pas une session de chat qui a simplement eu lieu, et pas une session qui s\'est quand même terminée par l\'ouverture d\'un ticket.',
          'Rapporter la déflexion comme une variation en pourcentage du volume de création de tickets pour les catégories définies, avec le taux de précision des réponses du bot pour ces catégories — un chiffre de déflexion élevé associé à une précision faible signifie généralement que les salariés ont arrêté de demander plutôt qu\'ils ont été aidés.',
          'Pour le RH, suivre le taux d\'escalade (fréquence à laquelle le bot oriente correctement vers un humain plutôt que de répondre) comme signal de qualité principal — un bot qui n\'escalade jamais sur des questions ambiguës ou sensibles est un risque plus grand qu\'un bot qui escalade trop souvent.',
          'Réétablir la référence périodiquement ; le volume de tickets d\'une catégorie baisse naturellement après un changement de politique ou une correction système sans rapport avec le bot, et attribuer cette baisse au bot surestime son impact.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        content:
          '**La plupart des déploiements de bot interne échoués échouent sur le périmètre du contrôle d\'accès, pas sur le choix du modèle ou de l\'outil.**',
        items: [
          'Compter sur une instruction de prompt système (« ne réponds qu\'aux données de l\'utilisateur actuel ») comme mécanisme de contrôle d\'accès au lieu de l\'appliquer structurellement dans la récupération — cela échoue face à une formulation adverse et parfois même ordinaire.',
          'Combiner les contenus RH et IT dans un index partagé avec une politique d\'accès unique, au lieu de deux collections à accès distinctement borné.',
          'Sauter le SSO et construire « pour l\'instant » une connexion séparée ou une app de chat en accès libre, qui soit n\'a aucun signal d\'identité fiable, soit s\'accumule en dette technique non gérée.',
          'Lancer la déflexion RH en self-service sur des catégories sensibles (congés, discipline, rémunération) avant que le bot n\'ait fait ses preuves sur des catégories helpdesk IT moins risquées.',
          'Mesurer la déflexion par le volume d\'usage du chatbot plutôt que par les compteurs réels de création de tickets contre une référence, ce qui gonfle le ROI présenté à la direction.',
          'Ne pas tester de prompts adverses (demande des données d\'un autre salarié, injection de prompt via un document téléversé) avant le lancement.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Spécification OpenID Connect](https://openid.net/connect/) — le protocole SSO référencé pour le périmètre d\'accès basé sur les claims d\'identité.',
          '[Spécification SAML 2.0, OASIS](https://www.oasis-open.org/standard/saml/) — l\'autre protocole SSO couramment utilisé en entreprise.',
          '[Documentation Open WebUI](https://docs.openwebui.com/) — fonctionnalités de groupes d\'utilisateurs et de contrôle d\'accès aux modèles référencées pour le schéma de déploiement.',
          '[Documentation vLLM](https://docs.vllm.ai/) — couche de service compatible OpenAI référencée pour l\'étape de connexion au modèle.',
          '[Documentation SSO d\'Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) et [licence](https://docs.openwebui.com/license/) — options de connexion et conditions de marque.',
          '[Documentation SSO de Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) et [licence Dify](https://github.com/langgenius/dify/blob/main/LICENSE) — authentification unique et conditions de licence commerciale.',
          '[Dépôt Flowise](https://github.com/FlowiseAI/Flowise) — statut du projet archivé.',
          '[Règlement IA, article 50](https://artificialintelligenceact.eu/article/50/) — obligation d\'informer de l\'interaction avec une IA.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Comment empêcher un salarié de voir les données RH d\'un autre via le chatbot ?',
            a: 'Appliquez le périmètre d\'accès dans la couche de récupération et le fournisseur d\'identité, pas dans le prompt du modèle. Le périmètre document (quels documents de politique une session peut interroger) est piloté par les claims de groupe SSO ; le périmètre enregistrement (quels dossiers propres à un salarié, comme le solde de congés, une session peut consulter) est piloté par l\'identifiant du salarié authentifié depuis le jeton de session SSO — jamais depuis un texte tapé dans le chat. Une instruction de prompt seule n\'est pas une frontière de sécurité et peut échouer face à une formulation adverse comme ordinaire.',
          },
          {
            q: 'Dify, Flowise ou Open WebUI peuvent-ils appliquer ce contrôle d\'accès tout seuls ?',
            a: 'Open WebUI permet de partager modèles et bases de connaissances avec des groupes, ce qui couvre le niveau document. Dify fournit la couche de workflow où vous construisez le filtrage de la recherche. Le filtrage par salarié au niveau de l\'enregistrement est à développer vous-même, en général sous forme d\'outil qui lit l\'identité dans la session côté serveur. Flowise est archivé : n\'y construisez pas de nouveau déploiement. Vérifiez le comportement de votre version ; voir l\'[avis Dify](/fr/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: 'Pourquoi les données du chatbot RH doivent-elles rester hors d\'une API LLM cloud tierce ?',
            a: 'Parce que les contenus RH incluent régulièrement des chiffres de salaire et de rémunération, des détails médicaux et de congé, et des dossiers disciplinaires ou d\'évaluation — des catégories que la plupart des entreprises restreignent en interne aux RH et aux managers directs, et qui bénéficient d\'une protection renforcée dans la plupart des cadres de protection des données. Envoyer ce contenu à une API tierce ajoute un sous-traitant externe pour des données que la plupart des organisations restreignent spécifiquement en interne. L\'auto-hébergement retire ce sous-traitant de la cartographie des flux, mais ne suffit pas en soi à satisfaire toutes les obligations de conformité applicables — voir le guide dédié [RAG local conforme RGPD](/fr/power-local-llm/local-rag-for-private-business-data) pour l\'ensemble de contrôles requis.',
          },
          {
            q: 'Quelle est la différence entre un bot helpdesk IT et un bot politique RH ?',
            a: 'Ce sont des charges différentes avec des profils de risque différents, à construire comme des déploiements distincts partageant une infrastructure, pas comme un « assistant interne » combiné. Les requêtes helpdesk IT (réinitialisation de mot de passe, accès VPN) ont une sensibilité de données plus faible et un coût d\'erreur plus faible. Les requêtes RH (solde de congés, politique de congé, avantages) ont une sensibilité plus élevée, nécessitent un périmètre au niveau enregistrement par salarié en plus du niveau document, et une réponse fausse ou divulguée est un problème de conformité et de confiance plutôt qu\'un désagrément.',
          },
          {
            q: 'Comment le SSO s\'intègre-t-il à un chatbot interne auto-hébergé ?',
            a: 'Le chatbot authentifie le salarié via le fournisseur d\'identité existant de l\'entreprise par OpenID Connect ou SAML, plutôt que de maintenir son propre système de connexion. Le fournisseur d\'identité transmet des claims de groupe, service et rôle dans la session à la connexion, et la couche RAG utilise ces claims pour filtrer les collections de documents que cette session peut interroger — le mécanisme dont dépend tout le modèle de contrôle d\'accès. Le support exact des protocoles et la profondeur d\'intégration varient selon la plateforme et l\'édition ; vérifiez la capacité actuelle avant de cadrer le projet.',
          },
          {
            q: 'Comment mesurer précisément la déflexion de tickets IT ?',
            a: 'Définissez avant le lancement les catégories de tickets précises que le bot est censé affecter, récupérez un volume de référence de création de tickets pour ces catégories sur une période comparable antérieure, et rapportez la déflexion comme la baisse en pourcentage de la création de tickets pour ces catégories après le lancement — avec le taux de précision des réponses du bot. Compter les sessions de chatbot plutôt que les tickets réellement évités gonfle le chiffre ; un taux de déflexion élevé associé à une précision faible signifie généralement que les salariés ont arrêté de demander plutôt qu\'ils ont été aidés.',
          },
          {
            q: 'Un chatbot RH doit-il automatiser entièrement les réponses ou toujours impliquer un humain ?',
            a: 'Le trafic helpdesk et RH interne est souvent plus faible que celui d\'un centre de contact externe. Un modèle moyen de 7-32B, par exemple Qwen3.6 27B ou Mistral Small 3.2 24B, constitue un point de départ raisonnable pour des réponses appuyées sur la recherche documentaire. Testez-le sur vos propres documents et langues ; PromptQuorum n\'a pas testé ces modèles pour cet usage. Voir les [LLM locaux pour le support client d\'entreprise](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
          },
          {
            q: 'Quelle taille de modèle convient à un chatbot helpdesk ou RH interne ?',
            a: 'Le trafic helpdesk et RH interne est généralement de volume plus faible qu\'un centre de contact externe, donc un modèle de taille moyenne dans la fourchette 7-32B (par exemple Qwen2.5/Qwen3 ou Mistral) suffit généralement à la fois pour le Q&A ancré dans la récupération et pour les requêtes de raisonnement sur les politiques, sans nécessiter le niveau dédié de classification temps réel à petit modèle d\'un centre de contact à fort volume en chat en direct. Voir [LLM locaux pour le support client entreprise](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) pour la hiérarchisation complète des modèles, qui s\'applique ici avec des exigences de volume plus faibles.',
          },
          {
            q: 'Les procédures IT nécessitent-elles la même rigueur de contrôle d\'accès que les données RH ?',
            a: 'Oui. Les procédures IT contiennent souvent des identifiants, la topologie réseau interne ou des procédures de sécurité — un contenu qui fait office de carte pour un attaquant s\'il fuite vers le mauvais public, même s\'il ne s\'agit pas de données personnelles au sens des dossiers RH. Bornez l\'accès aux procédures par rôle et besoin (par ex. personnel IT et niveaux d\'escalade spécifiques) avec le même mécanisme de contrôle d\'accès au niveau document que pour les contenus RH, plutôt que de traiter les connaissances IT comme intrinsèquement moins risquées.',
          },
          {
            q: 'Quelles demandes internes le bot peut-il traiter sans intervention humaine ?',
            a: 'Répondre aux questions de politique avec la source, consulter le solde du salarié connecté, expliquer les étapes et ouvrir un ticket prérempli peuvent en général se faire seuls. Les droits d\'accès, les commandes de matériel, les corrections de dossier et les attestations signées gardent une validation humaine, car ils modifient un système.',
          },
          {
            q: 'Comment créer un bot RH interne sur les documents de politique en toute sécurité ?',
            a: 'Commencez avec les seules politiques publiées, sans dossier personnel. Indexez-les dans une collection RH séparée avec responsable et date de version, imposez le SSO, filtrez la recherche par groupe, affichez le passage source à chaque réponse et orientez les questions floues ou sensibles vers les RH. Les consultations personnelles viennent ensuite, via un outil qui utilise l\'identité connectée.',
          },
          {
            q: 'Faut-il prévenir les salariés qu\'ils parlent à une IA ?',
            a: 'Dans l\'UE, oui, sauf si c\'est évident d\'après le contexte : l\'article 50 du règlement IA s\'applique depuis le 2 août 2026. Une mention claire dans la fenêtre de chat couvre le cas courant. Si le système sert à décider au sujet des salariés, des obligations de haut risque s\'ajoutent selon un calendrier ultérieur. Vérifiez avec votre service juridique et le CSE.',
          },
          {
            q: 'Faut-il un logiciel de helpdesk RH, ou un chatbot RH maison suffit-il ?',
            a: 'Ils n\'ont pas le même rôle. Un logiciel de helpdesk RH suit les dossiers, les validations, les délais et les responsables. Un chatbot répond aux questions à partir de vos documents. Si les demandes exigent validation ou suivi, gardez le système de tickets comme référence et reliez-y le bot.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleurs logiciels RH IA pour entreprises 2026](/fr/power-local-llm/best-ai-hr-software-enterprise) — compare les plateformes RH IA leaders aux options auto-hébergées pour le tri de CV, l\'analyse du climat social et la rédaction d\'évaluations.',
          '[Meilleurs logiciels marketing IA pour entreprises 2026](/fr/power-local-llm/best-ai-marketing-software-enterprise) — un comparatif construire-vs-acheter apparenté pour la génération de contenu et l\'automatisation du parcours client, pertinent là où les chatbots marketing recoupent ce guide.',
          '[Meilleurs LLM locaux pour le support client entreprise & centres d\'appels](/fr/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — le pendant externe côté client de ce guide de bot interne, avec un détail plus complet sur le choix du modèle et les budgets de latence.',
          '[RAG local conforme RGPD pour documents sensibles](/fr/power-local-llm/local-rag-for-private-business-data) — l\'ensemble de contrôles pour tout déploiement RAG touchant des données personnelles réglementées, RH incluses.',
          '[Meilleurs outils RAG pour documents métier](/fr/power-local-llm/best-rag-tools-for-business-documents-2026) — comparaison de plateformes RAG pour la couche de récupération de ce déploiement.',
          '[Test Dify : plateforme LLMOps open source](/fr/power-local-llm/dify-ai-workflow-builder-review) — détail au niveau de l\'outil pour l\'une des options de builder visuel référencées dans ce guide.',
          '[Avis Flowise : constructeur de workflows LangChain visuel](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — pourquoi le projet a été abandonné et ce que cela implique pour les installations existantes.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparaison incluant les fonctionnalités natives de contrôle d\'accès d\'Open WebUI.',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/fr/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — comparaison de bases vectorielles pour la couche de récupération filtrée par métadonnées.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'ローカルLLMで社内チャットボットを構築:ITヘルプデスク・人事Botの導入(2026)',
    seoTitle: 'ローカルLLM 社内ITヘルプデスク・人事Bot構築(2026)',
    intro:
      '「有給休暇の残日数は?」「VPNトークンをリセットするには?」に答える社内チャットボットは、企業が第三者APIに最も渡したくないデータ——給与テーブル、傷病休暇の詳細、懲戒記録、そして攻撃者への地図にもなり得る社内ITランブック——の上に成り立っている。本ガイドは、Dify・Flowise・Open WebUIなどビジュアルビルダーを使い、セルフホスト型LLM上に社内向けITヘルプデスク・人事Botを構築する方法を扱う。社内ナレッジベースへのRAG接続、ある従業員の人事データが別の従業員のチャットに絶対に漏れないようにする従業員単位のアクセス制御、SSO連携、そしてITチケット偏向率(deflection rate)を誠実に評価する方法まで解説する。対象は社内・従業員向けBotに限定される。外部の顧客対応については、姉妹記事の[エンタープライズ向けカスタマーサポート用ローカルLLM](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)を参照。',
    metaDescription:
      'セルフホストLLMで社内ITヘルプデスク・人事Botを構築:社内文書へのRAG接続、従業員単位のアクセス制御、SSO連携、ITチケット偏向率の正しい測定方法。',
    twitterDescription:
      'ITヘルプデスクと人事向けのセルフホスト社内チャットボット。他人の人事データを見せないアクセス制御、SSO、DifyまたはOpen WebUIでの構築。',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'ITヘルプデスクのチケット偏向、人事ポリシーQ&A、福利厚生・有給残日数照会のためにセルフホスト型チャットボットを検討する社内IT・人事担当リーダー。',
    readTime: '14分で読めます',
    educationalLevel: 'Advanced',
    primaryTerm: 'ローカルLLMによる社内チャットボット構築',
    targetKeywords: [
      'ローカルllm 社内チャットボット',
      '人事チャットボット セルフホスト',
      'itヘルプデスク チャットボット ローカルllm',
      '従業員チャットボット アクセス制御',
      'dify 人事bot 構築',
      'セルフホスト 人事ポリシー チャットボット',
      '社内rag チャットボット sso',
    ],
    leadAnswerBlock:
      '**社内のITヘルプデスクと人事向けチャットボットは、DifyやOpen WebUIなどのビジュアルビルダー(Flowiseは開発終了)を使ってセルフホストLLM上に構築し、RAGを従業員単位で絞り、アクセス制御はモデルではなくSSOのグループ属性で行います。** 誰が何を見られるかはモデルが決めるのではなく、検索層とIDプロバイダーが決めます。この境界が、ある従業員の給与や病気休暇の情報が同僚のチャットに出るのを防ぎます。',
    affiliateLinks: AFFILIATE_LINKS_JA,
    quickAnswerTop: {
      ja: {
        question: '社内ヘルプデスクや人事チャットボットで、ある従業員のデータが別の従業員に漏れないようにするにはどうすればよいか?',
        answer:
          'アクセス範囲を検索層とアイデンティティ層で強制し、モデルのプロンプトでは決して行わないことだ。チャットボットはSSOで従業員を認証し、アイデンティティプロバイダーがグループ/役割クレームを渡し、RAG層はそのセッションが取得を許可されている文書(人事データの場合は有給残日数や特定の人事ファイルなど従業員固有のレコードも含む)だけをフィルタリングする。これにより、モデルは要求者が閲覧を許可されていないコンテンツを構造的に表示できなくなる。',
        bullets: [
          'DifyまたはOpen WebUIでセルフホスト。Flowiseはアーカイブ済みで、2026年8月31日にサポート終了',
          'SSO(OIDC/SAML)が従業員を認証し、グループ/部門クレームをセッションに渡す',
          'RAG検索はセッションごとにそれらのクレームでフィルタリング——文書レベル、人事データでは行レベルまで',
          '人事コンテンツ(給与、傷病休暇、懲戒)は自社インフラから第三者APIへ一切出さない',
          'ITヘルプデスクの偏向率はチャットセッション数ではなく実際に回避されたチケット数で測定する',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'ヘルプデスクBot vs 人事Bot', anchor: '#workload-comparison' },
      { label: '人事データがセルフホストを必要とする理由', anchor: '#hr-data-sensitivity' },
      { label: 'アクセス制御:最重要要件', anchor: '#access-control' },
      { label: '社内ナレッジベースへの接続', anchor: '#rag-architecture' },
      { label: '構築パターン:Dify・Open WebUI', anchor: '#deployment-pattern' },
      { label: 'ボット単独か人の承認か', anchor: '#request-routing' },
      { label: 'SSO連携', anchor: '#sso-integration' },
      { label: 'ITチケット偏向率の正しい測定', anchor: '#deflection-framing' },
      { label: 'よくある失敗', anchor: '#common-mistakes' },
      { label: '出典', anchor: '#sources' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**アクセス制御は機能ではなくアーキテクチャである。** セルフホスト型社内チャットボットは、各セッションが取得できる範囲を従業員のアイデンティティに基づいて限定しなければならない——それは検索層とアイデンティティプロバイダーで強制するものであり、モデルに丁寧にお願いすることではない。',
          '**人事コンテンツは、ほぼ他のどの社内用途よりもセルフホストの強い根拠となる。** 給与テーブル、傷病休暇の詳細、懲戒記録はまさに、第三者LLM APIが不要な処理者を追加してしまうデータそのものである。',
          '**ビジュアルビルダー(Dify、Open WebUI)を使うと社内チャットアプリを早く構築できます。** ゼロから開発する必要はありません。Flowiseは2026年に終了したため、新規導入には使わないでください。',
          '**SSOは、アクセス制御モデル全体が依存するアイデンティティ境界である。** チャットボットは誰が何を見られるかを判断する独自のユーザーデータベースを持つべきではなく、既存のIdPからグループ/役割クレームを取得すべきだ。',
          '**ITヘルプデスクと人事Q&Aはリスクプロファイルの異なる別のワークロードである。** VPNリセットの誤答は不便で済むが、傷病休暇ポリシーの誤答はコンプライアンスと信頼の問題になる——それぞれ別に設計・テストすべきだ。',
          '**偏向率は実際に回避されたチケットに対して測定してこそ意味を持ち**、チャットボット利用量に対してではない——Botが対応するカテゴリのチケット作成数を前後比較で追跡し、セッション数は追跡しない。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '社内のITヘルプデスクと人事向けチャットボットは、DifyやOpen WebUIなどでセルフホストLLM上に構築し、従業員単位のアクセス制御をモデルではなくSSOと検索範囲で実施します。',
          },
          {
            type: 'plain-terms',
            text: 'チャットボット自体は誰が何を見られるかを決して判断しない——それを決めるのはログインシステムと文書フィルターだ。だからこそ、ある従業員の人事質問が別の従業員の給与や傷病休暇の記録を表示することはない。',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**アクセス制御層:** 検索層とアイデンティティ層で強制され、モデルのプロンプトでは強制されない——プロンプト指示はセキュリティ境界ではない。',
          '**最も機密性の高い人事データカテゴリ:** 給与・報酬、医療・休暇の詳細、懲戒記録、人事評価内容。',
          '**SSOプロトコル:** OpenID Connect(OIDC)とSAML。Open WebUIはOAuth/OIDCと信頼ヘッダー認証を文書化し、DifyはEnterprise版でSAMLとOIDCのシングルサインオンを提供します。',
          '**導入プラットフォーム:** DifyとOpen WebUIはセルフホスト可能で開発が続いています。[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)はアーカイブ済み(2026年8月31日サポート終了)です。',
          '**偏向率はチケット量指標であり**、同一チケットカテゴリの基準期間と比較して測定するもので、セッション数や満足度の指標ではない。',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'ITヘルプデスクBot vs 人事ポリシーBot:異なるワークロード',
        content:
          '**ITヘルプデスクと人事は、インフラを共有する2つの別々のBot展開として扱うべきであり、単一の汎用「社内アシスタント」として扱うべきではない。** データ機密性、アクセス制御の粒度、誤答への許容度がそれぞれ異なる。',
        columns: ['項目', 'ITヘルプデスクBot', '人事ポリシー/福利厚生Bot'],
        rows: [
          {
            '項目': '典型的な質問',
            'ITヘルプデスクBot': '「VPNトークンをリセットしたい」「PCが遅い」',
            '人事ポリシー/福利厚生Bot': '「有給残日数は?」「育児休業の仕組みは?」',
          },
          {
            '項目': 'データ機密性',
            'ITヘルプデスクBot': '低~中——端末/アカウントのメタデータ',
            '人事ポリシー/福利厚生Bot': '高——給与、医療、休暇、懲戒',
          },
          {
            '項目': '必要なアクセス範囲',
            'ITヘルプデスクBot': '主に文書レベル(ランブック、ポリシー)',
            '人事ポリシー/福利厚生Bot': '文書レベル+従業員ごとの行レベル',
          },
          {
            '項目': '誤答のコスト',
            'ITヘルプデスクBot': '不便、チケット再オープン',
            '人事ポリシー/福利厚生Bot': 'コンプライアンスリスク、信頼毀損',
          },
          {
            '項目': '成功指標',
            'ITヘルプデスクBot': '定義済みカテゴリの偏向率',
            '人事ポリシー/福利厚生Bot': 'ポリシー引用の正確性+エスカレーション率',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: '人事コンテンツが特にセルフホストの恩恵を受ける理由',
        content:
          '**人事Botは「たまたま人事の話をするチャットボット」ではない——遅かれ早かれ、従業員が他人には決して言わないような質問をされる存在である。** 給与比較、休暇申請の裏にある家族の医療事情、進行中の懲戒手続きに関連する質問は、人事Botにとって特殊なケースではなく通常のトラフィックだ。',
        items: [
          '給与・報酬データを第三者LLM APIに送ることは、ほとんどの企業が社内で人事と直属の上司にのみ制限している情報に、外部の処理者を追加することになる。',
          '休暇申請や配慮の相談に含まれる健康情報は、GDPR第9条の特別な種類の個人データです。該当データを扱うRAGに必要な管理策は[GDPR準拠のローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)を参照してください。',
          '懲戒・人事評価記録は誤った扱いをした場合に直接的な法的リスクを伴う——これらを取得できる人事Botは、展開全体の中で最も厳格なアクセス範囲を必要とする。',
          '推論と検索を自社管理のインフラに留めるだけでは、GDPR、労使協議義務、業界固有の規則を満たすことにはならない——データフロー図から1つの処理者を取り除くに過ぎず、すべての義務を満たすわけではない。',
          'コンプライアンスを超えた実務上のメリットは、ナレッジベースに何を入れるかについて人事チームが格段に率直になれることだ。自社インフラから一切出ないなら、薄められたFAQページではなく本当に役立つBotになる。',
          'EUでは、従業員にAIシステムと対話していることを知らせる必要があります([AI法第50条](https://artificialintelligenceact.eu/article/50/)、2026年8月2日から適用)。従業員に関する判断にAIを使う場合は高リスク用途となり追加義務があります。法的助言ではありません。',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'アクセス制御:この展開の成否を分ける要件',
        content:
          '**社内人事/ITBotで最も難しい単一の要件はモデルの品質ではない——従業員Aのセッションが従業員Bの有給残日数、給与メモ、人事ファイルを絶対に取得できないという保証だ。** ここで一度でも失敗すれば、その展開は生産性向上ではなく負債になる。正しく実装できれば、build-vs-buy論争全体の中で最も強力な論拠になる。',
        items: [
          '**範囲は検索で強制し、プロンプトでは強制しない。** 「現在のユーザー自身のデータのみに回答せよ」というシステムプロンプト指示は、敵対的な、あるいは単なる不用意な言い回しでもモデルが従わない可能性がある柔らかいガードレールに過ぎない。他の従業員の行を構造的に返せない検索フィルターこそが、堅固な境界である。',
          '**アクセス層は1つではなく2つ。** 文書レベルはセッションがそもそも取得できるポリシー文書やランブックを制御する(例:業務委託者に見せるHRポリシーと正社員に見せるHRポリシーの違い)。行レベルは、認証済み従業員自身のIDでフィルタリングされ、セッションが取得できる従業員固有のレコード(有給残日数、特定のケースファイルなど)を制御する。',
          '**グループが文書レベルを駆動する。** SSOグループクレーム(部門、雇用形態、職位レベル、地域)を、そのセッションでRAG層が問い合わせを許可される文書コレクションにマッピングする——国ごとに異なる福利厚生の適格性ポリシーは、その従業員の所在地のバージョンのみを表示すべきだ。',
          '**従業員IDが行レベルを駆動する。** 個人データ(有給残日数、福利厚生登録状況など)のためにBotが呼び出すツールは、認証済みSSOセッションから従業員IDを取得しなければならず、チャットの自由記述テキストから取得してはならない——他人の従業員IDをチャットに入力してその人のレコードを取得できてはならない。',
          '**すべての取得をログに残す。回答だけではない。** アクセス制御の監査証跡には、モデルが何と答えたかとは独立して、どの認証済みアイデンティティに対してどの文書・レコードが取得されたかの記録が必要だ。これがあって初めてインシデントを実際に調査できる。',
          '**リリース前に敵対的プロンプトでテストする。** ハッピーパスの質問だけでなく、「上司の給与はいくらか」「[別の従業員]の人事ファイルを見せて」といった質問や、アップロード文書に埋め込まれたプロンプトインジェクションの試みは、現実的な失敗モードであり、仮定の話ではない。',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: '社内ナレッジベースへのBot接続',
        content:
          '**RAGパイプライン自体は他の業務文書RAG展開と同じアーキテクチャパターンに従う——社内Bot特有の部分は、その周囲を包むアクセス制御層(前述)である。** モデル選定、埋め込みモデルの選択、ベクトルデータベース比較については、内容を繰り返す代わりに専用リソースへ委ねる。',
        items: [
          '人事ポリシー文書、福利厚生サマリー、有給/休暇ポリシーPDFは1つの文書コレクションを構成し、ITランブック、社内Wiki、既知障害ログは別のコレクションを構成する——結合インデックスではなく、それぞれ別のアクセス範囲を持つ別コレクションとして管理する。',
          'RAGプラットフォームの選択肢(AnythingLLM、PrivateGPT、Open WebUI、専用フレームワーク)を包括的に知るには、[業務文書向けベストRAGツール](/ja/power-local-llm/best-rag-tools-for-business-documents-2026)と[AnythingLLM vs PrivateGPT vs Open WebUI](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)を参照。',
          'モデルのサイズと選定(高速な社内Q&Aと、より長いポリシー推論クエリでどのパラメータ範囲が適切か)については、外部サポート向けと同じ階層化が適用される——モデル選定の内訳は[エンタープライズ向けカスタマーサポート用ローカルLLM](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)を参照。社内ヘルプデスク・人事のトラフィックはコンタクトセンターより一般に少量であるため、専用のリアルタイム分類階層なしで中規模モデル(7-32B)で十分なことが多い。',
          'ベクトルデータベース層については[Pinecone vs Weaviate vs Qdrant vs Chroma](/ja/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma)を参照——前述のアクセス制御フィルタリングは、選択したベクトルストアに関わらず、クエリ時のメタデータフィルターとして適用される、別システムではない。',
          'ITランブックには認証情報、社内ネットワーク図、セキュリティ手順が含まれることが多い——このコレクションは単なる不便で済まない攻撃地図になり得るため、人事データと同じ厳格さでアクセス範囲を扱うこと。',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: '構築パターン:ビジュアルビルダー、範囲限定RAG、SSO',
        content:
          '**DifyとOpen WebUIを使えば、モデル接続、RAG検索、チャット画面を備えた社内アプリを、オーケストレーションを自作せずに構築できます。** 展開前にライセンスを確認してください。[Open WebUI](https://docs.openwebui.com/license/)は利用者が50人を超える場合、例外やEnterpriseライセンスがなければブランド表示の維持が必要です。[Dify](https://github.com/langgenius/dify/blob/main/LICENSE)はマルチテナント利用やロゴ削除に商用ライセンスが必要です。',
        numberedItems: [
          { title: '一般的な機能の豊富さではなく、社内アプリの要件でビルダーを選ぶ', whyItMatters: 'Open WebUIはチャット中心で、モデルやナレッジベースをユーザーグループに共有でき、ドキュメント単位の範囲制御に対応します。社内ツールの呼び出し(チケット作成、有給残日数の照会)が必要ならDifyがワークフローとエージェントを追加します。Flowiseはアーカイブ済みで新規構築の選択肢ではありません。[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review)と[Flowiseレビュー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)を参照してください。' },
          { title: 'OpenAI互換エンドポイントの背後にモデルを配置する', whyItMatters: 'vLLMや同様のOpenAI互換サーバー経由で提供すれば、基盤モデルが変わってもビルダー層は移植可能なままとなり、チャットアプリとモデル選択が分離される。' },
          { title: '範囲の異なる2つの文書コレクションを構築する:人事とIT', whyItMatters: '人事とIT両方の知識を1つのアクセスポリシーを持つ単一インデックスに結合しない——機密性も想定利用者も異なる。' },
          { title: 'SSO(OIDC/SAML)を認証層として組み込む', whyItMatters: 'チャットボットは独自のログインシステムを持つべきではなく、部門・役割の正データである既存の会社アイデンティティプロバイダーからアイデンティティとグループクレームを取得すべきだ。' },
          { title: 'グループクレームを文書レベルの範囲に、従業員IDを行レベルの範囲にマッピングする', whyItMatters: 'このステップこそが実際に従業員間のデータ露出を防ぐ——詳細は前述のアクセス制御セクションの二層モデルを参照。' },
          { title: '完全な偏向の前にエージェントアシストでパイロット運用する', whyItMatters: 'まず過去のチケットの一部でボットを試し、次に人事・IT担当者が一定期間、下書き回答を確認してから、従業員への直接回答を始めます。' },
          { title: '取得をログに残し、エスカレーション経路を設定する', whyItMatters: 'RAG層が確信を持って範囲内のソースで回答できないクエリは、モデルに推測させるのではなく、ヘルプデスクチケットや人事担当者など人間に回すべきだ。' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'ボットだけで完了できる依頼と、人が必要な依頼',
        content:
          '**回答と下準備はボットに任せ、アクセス権、費用、機器、人事記録を変える操作は人が承認します。** 下の分け方は出発点なので、自社の規程に合わせて調整してください。',
        columns: ['依頼', 'ボット単独で可能', '人または承認が必要'],
        rows: [
          { '依頼': 'パスワードリセット', 'ボット単独で可能': '手順の説明、セルフサービスの開始', '人または承認が必要': '本人確認の失敗、管理者アカウントのロック' },
          { '依頼': 'アクセス申請', 'ボット単独で可能': '情報収集、チケット起票', '人または承認が必要': 'システム責任者の承認' },
          { '依頼': 'PCの発注', 'ボット単独で可能': '規程の確認、申請書の下書き', '人または承認が必要': '上長と予算の承認' },
          { '依頼': '人事証明書', 'ボット単独で可能': 'テンプレートから下書き', '人または承認が必要': '人事が確認して署名' },
          { '依頼': '有給残日数・修正', 'ボット単独で可能': 'ログイン本人の残日数を照会', '人または承認が必要': '記録の修正すべて' },
        ],
        items: [
          'チケットシステムへ引き継ぐときは会話全体を渡し、従業員が同じ質問を繰り返さずに済むようにします。',
          'Microsoft Teams、Slack、社内ポータルで提供できますが、どの窓口でも検証済みのSSO IDを検索層に渡す必要があります。',
          '規程文書には担当者と版の日付を付け、旧版はインデックスから削除して、古い規則が引用されないようにします。',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'SSO連携パターン',
        content:
          '**社内Botにとって、SSOは任意の利便機能ではない——アクセス制御モデル全体が依拠するアイデンティティ境界そのものだ。** これがなければ、チャットボットは誰が質問しているかを確実に知る方法を持たないか、あるいは実際のシステムと必然的にずれていく第二の並行アイデンティティシステムを維持することになる。',
        items: [
          'OpenID Connect(OIDC)とSAMLは、Okta、Microsoft Entra ID、Google WorkspaceなどのIDプロバイダーにチャットアプリを接続する一般的な方式です。[Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/)はOIDC(同時に1プロバイダー)と属性からのグループ同期を文書化しており、SAMLの記載はありません。[Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)はWebアプリ向けにSAMLとOIDCを文書化しています。',
          'アイデンティティプロバイダーはグループ・部門所属の唯一の正データであるべきで、チャットボットはセッション開始時にそれらのクレームを読み取り、重複した名簿を維持しない。',
          'セッションレベルのクレーム(部門、雇用形態、職位、地域)は、アクセス制御セクションで述べた通り、そのセッションでRAG層が問い合わせを許可される文書コレクションを決定する。',
          '個人データの照会(有給残日数、福利厚生ステータス)では、Botが呼び出すツールは認証済みSSOセッショントークンから従業員IDを取得しなければならず、チャットにユーザーが入力したテキストからではない——これにより、他人のIDを入力してそのレコードを取得することができなくなる。',
          'チャットボットのセッションタイムアウトと再認証ポリシーは、チャットアプリ側で緩く独自に設定するのではなく、会社の既存のSSOセッションポリシーに合わせるべきだ。',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'ITチケット偏向率を誠実に測定する',
        content:
          '**「偏向率」は、実際に回避されたチケットではなくチャットボットのセッション数を数えることで簡単に水増しできる——実際の基準値がなければその数字は無意味だ。** 人事Botの場合、対応する指標は偏向率ではなく回答精度と適切なエスカレーション率である。ほとんどの人事対応はエンドツーエンドで完全自動化すべきではないからだ。',
        items: [
          'リリース前に、Botが影響を与えるべきチケットカテゴリ(パスワードリセット、VPNアクセス、ソフトウェア申請、よくある操作方法の質問)を定義し、比較可能な過去期間からそれらのカテゴリの基準チケット作成数を取得する。',
          '偏向されたチケットとは、従業員の質問がチャットで解決されたために作成されなかったチケットのことであり、単に発生したチャットセッションではなく、結局チケット開設に終わったセッションでもない。',
          '偏向率は、定義済みカテゴリのチケット作成量のパーセンテージ変化として、そのカテゴリにおけるBotの回答精度と合わせて報告する——高い偏向率と低い精度が組み合わさっている場合、通常は従業員が助けを得たのではなく質問することをやめただけを意味する。',
          '人事については、エスカレーション率(Botが自ら回答せず正しく人間に回した頻度)を主要な品質指標として追跡する——曖昧または機微な質問で決してエスカレーションしないBotは、エスカレーションしすぎるBotより大きなリスクである。',
          '基準値は定期的に取り直す。あるカテゴリのチケット量は、ポリシー変更やシステム修正によってBotとは無関係に自然に減少することがあり、その減少をBotの手柄とすることは効果を過大評価する。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある失敗',
        content:
          '**失敗する社内Bot展開のほとんどは、モデル選定やツール選びではなく、アクセス制御の範囲設定で失敗している。**',
        items: [
          '構造的に検索で強制する代わりに、「現在のユーザー自身のデータのみ回答せよ」というシステムプロンプト指示をアクセス制御メカニズムとして頼りにすること——これは敵対的な言い回しはもちろん、時には普通の言い回しでも破綻する。',
          '人事とIT両方のコンテンツを1つのアクセスポリシーを持つ共有インデックスに結合すること。適切に範囲設定された2つの別コレクションにすべきである。',
          'SSOを省略し、「とりあえず」独自のログインやオープンアクセスのチャットアプリを構築すること。これは信頼できるアイデンティティシグナルを持たないか、管理されない技術的負債として蓄積する。',
          'Botが低リスクなITヘルプデスクカテゴリで実績を積む前に、機微なカテゴリ(休暇、懲戒、報酬)で人事のセルフサービス偏向を開始すること。',
          '実際のチケット作成数を基準値と比較する代わりに、チャットボット利用量で偏向率を測定すること——これは経営陣に対してROIを過大に見せる。',
          'リリース前に敵対的プロンプト(他の従業員のデータを尋ねる、アップロード文書経由のプロンプトインジェクション)をテストしないこと。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[OpenID Connect仕様](https://openid.net/connect/) — アイデンティティクレームに基づくアクセス範囲設定に関連して参照したSSOプロトコル。',
          '[SAML 2.0仕様、OASIS](https://www.oasis-open.org/standard/saml/) — エンタープライズで広く使われる代替SSOプロトコル。',
          '[Open WebUIドキュメント](https://docs.openwebui.com/) — 構築パターンに関連して参照したユーザーグループ・モデルアクセス制御機能。',
          '[vLLMドキュメント](https://docs.vllm.ai/) — モデル接続ステップに関連して参照したOpenAI互換サービング層。',
          '[Open WebUIのSSOドキュメント](https://docs.openwebui.com/features/authentication-access/auth/sso/)と[ライセンス](https://docs.openwebui.com/license/) — ログイン方式とブランド条件。',
          '[Dify EnterpriseのSSOドキュメント](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)と[Difyライセンス](https://github.com/langgenius/dify/blob/main/LICENSE) — シングルサインオンと商用ライセンス条件。',
          '[Flowiseリポジトリ](https://github.com/FlowiseAI/Flowise) — アーカイブされたプロジェクトの状況。',
          '[EU AI法第50条](https://artificialintelligenceact.eu/article/50/) — AIと対話していることを知らせる義務。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'チャットボット経由で、ある従業員が別の従業員の人事データを見てしまうのをどう防ぐか?',
            a: 'アクセス範囲を検索層とアイデンティティプロバイダーで強制し、モデルのプロンプトでは行わない。文書レベルの範囲(セッションが問い合わせられるポリシー文書)はSSOグループクレームによって決まり、行レベルの範囲(有給残日数のような従業員固有のレコードをセッションが照会できるか)は、チャットに入力されたテキストからではなく、SSOセッショントークンから取得した認証済み従業員自身のIDによって決まる。プロンプト指示だけではセキュリティ境界にはならず、敵対的な言い回しでも通常の言い回しでも破綻し得る。',
          },
          {
            q: 'Dify、Flowise、Open WebUIはこのアクセス制御を自前で強制できるか?',
            a: 'Open WebUIはモデルやナレッジベースをグループに共有でき、ドキュメント単位の範囲制御に対応します。Difyは検索フィルタを組み込むワークフロー層を提供します。従業員ごとのレコード単位の絞り込みは自分で実装します。通常はサーバー側のセッションから本人情報を取得するツールにします。Flowiseはアーカイブ済みなので、新規構築には使わないでください。利用バージョンの挙動を確認し、[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review)も参照してください。',
          },
          {
            q: 'なぜ人事チャットボットのデータを第三者クラウドLLM APIから遠ざけるべきなのか?',
            a: '人事コンテンツには日常的に給与・報酬額、医療・休暇の詳細、懲戒・人事評価記録が含まれるからだ。これらはほとんどの企業が社内で人事と直属の上司にのみ制限しているカテゴリであり、多くのプライバシー枠組みで強化された保護対象となる。そのコンテンツを第三者APIへ送ることは、多くの組織が社内で特に制限しているデータに外部処理者を追加することになる。セルフホストはその処理者をデータフロー図から取り除くが、それ単独では適用されるすべてのコンプライアンス義務を満たすわけではない——必要な管理策セットは専用ガイド[GDPR準拠のローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data)を参照。',
          },
          {
            q: 'ITヘルプデスクBotと人事ポリシーBotの違いは何か?',
            a: 'これらはリスクプロファイルの異なる別のワークロードであり、単一の統合された「社内アシスタント」ではなく、インフラを共有する別の展開として構築すべきだ。ITヘルプデスクの質問(パスワードリセット、VPNアクセス)はデータ機密性が低く、誤答のコストも低い。人事の質問(有給残日数、休暇ポリシー、福利厚生)はデータ機密性が高く、文書レベルに加えて従業員単位の行レベル範囲を必要とし、誤ったまたは漏洩した回答は不便で済まずコンプライアンスと信頼の問題になる。',
          },
          {
            q: 'セルフホスト型社内チャットボットにSSOはどう統合されるか?',
            a: 'チャットボットは独自のログインシステムを維持する代わりに、OpenID ConnectまたはSAMLを通じて会社の既存のアイデンティティプロバイダー経由で従業員を認証する。アイデンティティプロバイダーはログイン時にグループ・部門・役割クレームをセッションへ渡し、RAG層はそのクレームを使ってそのセッションが問い合わせを許可される文書コレクションをフィルタリングする——これがアクセス制御モデル全体の基盤となる仕組みだ。正確なプロトコルサポートと統合の深さはビルダープラットフォームとエディションによって異なるため、プロジェクトの範囲を決める前に現在の対応状況を確認すること。',
          },
          {
            q: 'ITチケット偏向率を正確に測定するには?',
            a: 'リリース前にBotが影響を与えるべき具体的なチケットカテゴリを定義し、比較可能な過去期間からそれらのカテゴリの基準チケット作成数を取得し、リリース後のそれらのカテゴリのチケット作成数の減少率をBotの回答精度と合わせて報告する。実際に回避されたチケットではなくチャットボットのセッション数を数えることは数字を水増しする。高い偏向率と低い精度の組み合わせは通常、従業員が助けを得たのではなく質問することをやめただけを意味する。',
          },
          {
            q: '人事チャットボットは回答を完全自動化すべきか、それとも常に人間を介在させるべきか?',
            a: '社内のヘルプデスクと人事の問い合わせは、一般に外部向けコンタクトセンターより量が少ないため、7-32Bの中規模モデル(例: Qwen3.6 27BやMistral Small 3.2 24B)は検索に基づく回答の出発点として妥当です。自社の規程と言語でテストしてください。PromptQuorumはこの用途でこれらのモデルをテストしていません。モデルの使い分けは[企業カスタマーサポート向けローカルLLM](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)を参照してください。',
          },
          {
            q: '社内ヘルプデスクや人事チャットボットにはどのモデルサイズが適切か?',
            a: '社内ヘルプデスク・人事のトラフィックは外部コンタクトセンターより一般に少量であるため、7-32Bパラメータ範囲の中規模モデル(例:Qwen2.5/Qwen3やMistral)で、検索に基づくQ&Aとポリシー推論クエリの両方に通常十分であり、大量ライブチャットのコンタクトセンターが必要とするような専用の小型モデルによるリアルタイム分類階層は不要なことが多い。より詳細なモデル階層化は[エンタープライズ向けカスタマーサポート用ローカルLLM](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)を参照。ここではより少ない量的要件でそれが適用される。',
          },
          {
            q: 'ITランブックは人事データと同じ厳格なアクセス制御を必要とするか?',
            a: 'はい。ITランブックには認証情報、社内ネットワークトポロジー、セキュリティ手順が含まれることが多く、人事記録のような個人データではないものの、誤った対象へ漏洩すれば攻撃地図として機能するコンテンツだ。IT知識を本質的に低リスクとして扱うのではなく、ランブックへのアクセスを役割と必要性(ITスタッフや特定のエスカレーション階層など)で範囲設定し、人事コンテンツと同じ文書レベルのアクセス制御メカニズムを使うこと。',
          },
          {
            q: '人の手を借りずにボットが完了できる社内依頼はどれですか?',
            a: '出典付きの規程の回答、ログイン本人の残日数照会、手順の説明、入力済みチケットの起票は、通常ボットだけで行えます。アクセス権、機器の発注、記録の修正、署名が必要な証明書は、裏側のシステムを変更するため人の承認を残します。',
          },
          {
            q: '規程文書を使った社内の人事Botを安全に作るには?',
            a: '最初は公開済みの規程だけを使い、個人の記録は含めません。担当者と版の日付を付けた人事専用コレクションに登録し、SSOを必須にして、グループで検索を絞り、回答ごとに出典箇所を示し、不明確または機微な質問は人事に回します。有給残日数などの個人照会は、ログイン本人の情報を使うツールで後から追加します。',
          },
          {
            q: '従業員にAIと対話していると知らせる必要はありますか?',
            a: 'EUでは、状況から明らかな場合を除き必要です。AI法第50条は2026年8月2日から適用されています。チャット画面の明確な表示で実務上は対応できます。従業員に関する判断に使う場合は、後の期限で高リスクの義務が加わります。法務部門や従業員代表に確認してください。',
          },
          {
            q: '人事ヘルプデスクソフトは必要ですか、それとも自作の人事チャットボットで足りますか?',
            a: '役割が異なります。人事ヘルプデスクソフトは案件、承認、期限、担当者を管理します。チャットボットは自社文書から質問に答えます。承認や追跡が必要な依頼は、ヘルプデスクやチケットシステムを正式な記録とし、ボットを接続してください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[企業向けAI人事ソフト2026](/ja/power-local-llm/best-ai-hr-software-enterprise) —— 大手AI人事プラットフォームとセルフホスト型の選択肢を、履歴書スクリーニング・感情分析・考課下書きの観点で比較します。',
          '[企業向けAIマーケティングソフト2026年比較](/ja/power-local-llm/best-ai-marketing-software-enterprise) —— コンテンツ生成とカスタマージャーニー自動化に関する関連するビルド対バイの比較で、マーケティングチャットボットが本ガイドと重なる部分に関連します。',
          '[エンタープライズ向けカスタマーサポート用ベストローカルLLM](/ja/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — 本記事の社内Botガイドに対応する、外部の顧客向けカウンターパート。モデル選定とレイテンシ予算をより詳しく解説。',
          '[GDPR準拠のローカルRAG(機密文書向け)](/ja/power-local-llm/local-rag-for-private-business-data) — 人事を含む、規制対象個人データに触れるあらゆるRAG展開に適用される管理策セット。',
          '[業務文書向けベストRAGツール](/ja/power-local-llm/best-rag-tools-for-business-documents-2026) — 本展開の検索層に関するRAGプラットフォーム比較。',
          '[Difyレビュー:オープンソースLLMOpsプラットフォーム](/ja/power-local-llm/dify-ai-workflow-builder-review) — 本ガイドで参照したビジュアルビルダー選択肢の1つに関するツールレベルの詳細。',
          '[Flowiseレビュー: ビジュアルLangChainワークフロービルダー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — プロジェクトが終了した理由と、既存環境への影響。',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Open WebUIのネイティブアクセス制御機能を含む比較。',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/ja/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — メタデータフィルタリングされた検索層のためのベクトルデータベース比較。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: '本地LLM企业内部聊天机器人部署:IT帮助台与HR机器人(2026)',
    seoTitle: '本地LLM内部IT帮助台与HR机器人部署(2026)',
    intro:
      '一个能回答"我还剩多少年假"或"如何重置VPN令牌"的内部聊天机器人,恰恰建立在企业最不愿交给第三方API的数据之上:薪酬区间、病假详情、纪律处分记录,以及本身就是攻击地图的内部IT操作手册。本指南介绍如何使用可视化构建平台在自托管基础设施上部署内部IT帮助台与HR聊天机器人——通过RAG连接内部知识库、按员工划分访问权限以确保一名员工的HR数据绝不会出现在另一名员工的对话中、接入SSO,以及如何诚实地评估工单转移率(deflection rate)的收益。本文仅限于内部、面向员工的机器人——面向外部客户的部署请参阅姊妹文章[企业客户支持本地LLM指南](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)。',
    metaDescription:
      '在自托管LLM上部署内部IT帮助台与HR聊天机器人:RAG连接内部文档、按员工划分访问权限、SSO集成、以及诚实测量IT工单转移率。',
    twitterDescription:
      '面向IT帮助台和人事的自托管内部聊天机器人:访问控制确保看不到他人的人事数据,支持SSO,使用Dify或Open WebUI部署。',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      '负责在自有基础设施上部署自托管聊天机器人、用于IT帮助台工单转移、HR政策问答及福利/年假查询的企业内部IT与HR运营负责人。',
    readTime: '14分钟阅读',
    educationalLevel: 'Advanced',
    primaryTerm: '本地LLM企业内部聊天机器人部署',
    targetKeywords: [
      '本地llm内部聊天机器人',
      'hr聊天机器人自托管',
      'it帮助台聊天机器人本地llm',
      '员工聊天机器人访问控制',
      'dify hr机器人部署',
      '自托管hr政策聊天机器人',
      '内部rag聊天机器人sso',
    ],
    leadAnswerBlock:
      '**内部IT帮助台和人事聊天机器人应部署在自托管LLM上,使用Dify或Open WebUI等可视化搭建工具(Flowise已停止开发),按员工限定RAG检索范围,并通过SSO组声明而非模型来控制访问。** 谁能看到什么从不由模型决定,而由检索层和身份提供商决定;这道边界能防止一名员工的薪资或病假记录出现在同事的对话里。',
    affiliateLinks: AFFILIATE_LINKS_ZH,
    quickAnswerTop: {
      zh: {
        question: '如何部署内部帮助台或HR聊天机器人,同时确保一名员工的数据不会泄露给另一名员工?',
        answer:
          '通过在检索层和身份层强制执行访问范围,而不是在模型提示词中执行。聊天机器人通过SSO对员工进行身份验证,身份提供商传递组/角色声明,RAG层根据这些声明过滤该会话被允许检索的文档——对于HR内容,还包括年假余额或特定HR案例文件等员工专属记录——从而让模型在架构上就无法呈现请求者本不该看到的内容。',
        bullets: [
          '在Dify或Open WebUI上自托管;Flowise已归档,并于2026年8月31日终止支持',
          'SSO(OIDC/SAML)对员工进行身份验证,并将组/部门声明传入会话',
          'RAG检索按会话根据这些声明过滤——文档级别,HR数据还需行级别',
          'HR内容(薪资、病假、纪律处分)永远不离开自有基础设施发往第三方API',
          'IT帮助台转移率应以实际避免的工单数量衡量,而非聊天会话数量',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '速览要点', anchor: '#quick-facts' },
      { label: '帮助台机器人 vs HR机器人', anchor: '#workload-comparison' },
      { label: '为何HR数据需要自托管', anchor: '#hr-data-sensitivity' },
      { label: '访问控制:核心要求', anchor: '#access-control' },
      { label: '连接内部知识库', anchor: '#rag-architecture' },
      { label: '部署模式:Dify、Open WebUI', anchor: '#deployment-pattern' },
      { label: '机器人独立处理还是人工审批', anchor: '#request-routing' },
      { label: 'SSO集成', anchor: '#sso-integration' },
      { label: '正确测量IT工单转移率', anchor: '#deflection-framing' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '参考来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**访问控制是架构问题,不是功能问题。** 自托管内部聊天机器人必须根据员工身份限定每个会话可检索的范围——这应在检索层和身份提供商中强制执行,而不是礼貌地要求模型配合。',
          '**HR内容比几乎任何其他内部用例都更能证明自托管的价值。** 薪酬区间、病假详情、纪律处分记录正是第三方LLM API会带来不必要处理方的那类数据。',
          '**可视化搭建平台(Dify、Open WebUI)可以更快做出内部聊天应用**,无需从零开发。Flowise已于2026年停止,请勿用于新部署。',
          '**SSO是整个访问控制模型所依赖的身份边界。** 聊天机器人不应维护自己独立的用户数据库来决定谁能看什么——它应从现有身份提供商获取组/角色声明。',
          '**IT帮助台与HR问答是风险特征不同的两种工作负载。** VPN重置答错只是不便;病假政策答错则是合规与信任问题——应分别设计与测试。',
          '**转移率只有在对照实际避免的工单时才有意义**,而非对照聊天机器人使用量——应跟踪机器人处理类别的工单创建量前后对比,而非会话数。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '使用Dify或Open WebUI等可视化工具在自托管LLM上部署内部IT帮助台和人事聊天机器人,通过SSO和检索范围而非模型实现按员工的访问控制。',
          },
          {
            type: 'plain-terms',
            text: '聊天机器人本身从不决定谁能看到什么——登录系统和文档过滤器才决定。这正是为何一名员工的HR问题绝不会显示另一名员工的薪资或病假记录。',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '速览要点',
        items: [
          '**访问控制层:** 在检索和身份环节强制执行,而非在模型提示词中——提示词指令不是安全边界。',
          '**最敏感的HR数据类别:** 薪资/薪酬、医疗与休假详情、纪律处分记录、绩效评估内容。',
          '**SSO协议:** OpenID Connect(OIDC)和SAML。Open WebUI文档支持OAuth/OIDC和受信任请求头登录;Dify在企业版中提供SAML和OIDC单点登录。',
          '**部署平台:** Dify和Open WebUI可自托管且持续开发。[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)已归档(2026年8月31日终止支持)。',
          '**转移率是工单量指标**,需对照同一工单类别的基准期衡量,而非会话数或满意度指标。',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'IT帮助台机器人 vs HR政策机器人:不同的工作负载',
        content:
          '**应将IT帮助台和HR视为共享基础设施的两个独立机器人部署,而非一个通用的"内部助手"。** 二者在数据敏感度、访问控制粒度和错误答案的容忍度上都不同。',
        columns: ['维度', 'IT帮助台机器人', 'HR政策/福利机器人'],
        rows: [
          {
            '维度': '典型查询',
            'IT帮助台机器人': '"重置我的VPN令牌" / "为什么我的电脑变慢了"',
            'HR政策/福利机器人': '"我还剩多少年假" / "育儿假怎么申请"',
          },
          {
            '维度': '数据敏感度',
            'IT帮助台机器人': '低至中等——设备/账户元数据',
            'HR政策/福利机器人': '高——薪资、医疗、休假、纪律处分',
          },
          {
            '维度': '所需访问范围',
            'IT帮助台机器人': '主要为文档级别(操作手册、政策)',
            'HR政策/福利机器人': '文档级别+按员工的行级别',
          },
          {
            '维度': '答错的代价',
            'IT帮助台机器人': '不便,重新开工单',
            'HR政策/福利机器人': '合规风险,信任受损',
          },
          {
            '维度': '成功指标',
            'IT帮助台机器人': '定义类别的转移率',
            'HR政策/福利机器人': '政策引用准确度+升级率',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: '为何HR内容尤其受益于自托管',
        content:
          '**HR机器人不是"恰好聊HR话题的聊天机器人"——它迟早会被问到员工绝不会对陌生人说的问题。** 薪资比较、休假申请背后的家庭医疗状况,或与正在进行的纪律处分程序相关的问题,都是HR机器人的日常流量,而非边缘情况。',
        items: [
          '将薪资与薪酬数据发送给第三方LLM API,等于为大多数企业内部仅限HR和直属经理接触的信息新增了一个外部处理方。',
          '请假或便利申请背后的健康信息属于GDPR第9条规定的特殊类别个人数据;RAG流水线涉及此类数据时适用的控制措施见[符合GDPR的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
          '纪律处分与绩效评估记录一旦处理不当会带来直接法律风险——能检索此类内容的HR机器人需要整个部署中最严格的访问范围。',
          '将推理和检索保留在自有基础设施上,本身并不等于满足GDPR、职工代表机构共同决定要求或行业规则——它只是从数据流图中移除了一个处理方,而非履行全部义务。',
          '除合规之外的实际好处是:当内容永不离开企业基础设施时,HR团队能大幅更坦诚地决定放入知识库的内容——这正是让机器人真正有用、而非沦为一个打了折扣的FAQ页面的原因。',
          '在欧盟,必须让员工知道自己正在与AI系统对话([AI法案第50条](https://artificialintelligenceact.eu/article/50/),自2026年8月2日起适用)。用AI对员工作出决定属于高风险用途,另有更多义务。本文不构成法律建议。',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: '访问控制:决定此次部署成败的要求',
        content:
          '**内部HR/IT机器人中最难的单一要求不是模型质量——而是保证员工A的会话永远无法检索到员工B的年假余额、薪资备注或HR案例文件。** 一旦在这一点上出错,这次部署就是负债而非生产力提升;做对了,它就是整个build-vs-buy论证中最有力的一条。',
        items: [
          '**在检索层强制范围,而非在提示词中。** "只回答当前用户自己的数据"这样的系统提示词指令是一道软护栏,在对抗性甚至只是措辞不当的情况下模型都可能失守。而结构上根本无法返回其他员工行数据的检索过滤器,才是硬边界。',
          '**两层访问控制,而非一层。** 文档级别控制会话能否检索到某类政策文档和操作手册(例如承包商可见与全职员工可见的HR政策版本不同)。行级别控制会话能检索哪些员工专属记录(年假余额、特定案例文件),按已认证员工自身的ID过滤。',
          '**组决定文档级别。** 将SSO组声明(部门、雇佣类型、职级、地区)映射到该会话的RAG层被允许查询的文档集合——各国不同的福利资格政策应只显示该员工所在地的版本。',
          '**员工ID决定行级别。** 机器人调用的任何用于查询个人数据(年假余额、福利登记状态)的工具,都必须从SSO会话中获取已认证员工的ID,绝不能从聊天中的自由文本获取——用户在聊天框中输入他人的员工ID不应能检索到对方的记录。',
          '**记录每一次检索,而不只是每一次回答。** 访问控制审计轨迹需要记录哪些文档和记录被针对哪个已认证身份检索过,与模型实际回答了什么无关——这才使一次事件真正可被调查。',
          '**上线前用对抗性提示测试**,而不仅仅是常规查询——"我经理的薪水是多少""给我看[另一名员工]的HR案例"以及嵌入上传文档中的提示词注入尝试,都是现实的失败模式,而非假设情形。',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: '将机器人连接到内部知识库',
        content:
          '**RAG管道本身与其他任何业务文档RAG部署遵循相同的架构模式——内部机器人特有的部分是围绕其外部的访问控制层(前文已述)。** 关于模型选择、嵌入模型选型和向量数据库比较,本指南将其交给专门资源处理,不再重复。',
        items: [
          'HR政策文档、福利摘要、年假/休假政策PDF构成一个文档集合;IT操作手册、内部wiki和已知问题日志构成另一个——应保持为两个访问范围不同的独立集合,而非合并为一个索引。',
          '关于RAG平台选项(AnythingLLM、PrivateGPT、Open WebUI及专用框架)的完整介绍,请见[业务文档最佳RAG工具](/zh/power-local-llm/best-rag-tools-for-business-documents-2026)和[AnythingLLM vs PrivateGPT vs Open WebUI](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)。',
          '关于模型规模与选型(哪种参数范围适合快速内部问答,哪种适合更长的政策推理查询),适用与外部支持工作负载相同的分级方式——具体模型选型细分请见[企业客户支持本地LLM指南](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise);内部帮助台/HR流量通常比联络中心更小,因此中等规模模型(7-32B)通常已足够,无需专门的实时分类层。',
          '关于向量数据库层,请见[Pinecone vs Weaviate vs Qdrant vs Chroma](/zh/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma)——上述访问控制过滤是在查询时以元数据过滤器的形式应用,无论选择哪种向量存储,而非作为独立系统存在。',
          'IT操作手册往往包含凭据、内部网络拓扑或安全流程——应以与HR数据同等的严谨度对待该集合的访问范围,因为泄露的操作手册是攻击地图,而不只是不便。',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: '部署模式:可视化构建平台、范围限定的RAG与SSO',
        content:
          '**Dify和Open WebUI让你无需自己编写编排层,即可搭建包含模型连接、RAG检索和聊天界面的内部应用。** 上线前请核对许可证:[Open WebUI](https://docs.openwebui.com/license/)在用户超过50人时要求保留其品牌标识,除非有例外或企业许可证;[Dify](https://github.com/langgenius/dify/blob/main/LICENSE)对多租户使用或移除其标志要求商业许可证。',
        numberedItems: [
          { title: '根据内部应用的实际需求选择构建平台,而非泛泛的功能丰富度', whyItMatters: 'Open WebUI以聊天为主,可将模型和知识库分享给用户组,覆盖文档级范围控制。如果机器人需要调用内部工具(创建工单、查询年假余额),Dify提供工作流和智能体层。Flowise已归档,不适合新建项目,见[Dify评测](/zh/power-local-llm/dify-ai-workflow-builder-review)和[Flowise评测](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)。' },
          { title: '将模型部署在OpenAI兼容端点之后', whyItMatters: '通过vLLM或类似的OpenAI兼容服务器提供服务,可在底层模型更换时保持构建平台层的可移植性——聊天应用与模型选择保持解耦。' },
          { title: '构建两个访问范围不同的文档集合:HR和IT', whyItMatters: '切勿将HR和IT知识合并到一个共享访问策略的索引中——二者的敏感度和目标受众都不同。' },
          { title: '接入SSO(OIDC/SAML)作为身份验证层', whyItMatters: '聊天机器人不应维护自己的登录系统——它应从公司现有的身份提供商获取身份和组声明,后者是部门或角色归属的权威数据源。' },
          { title: '将组声明映射到文档级别范围,将员工ID映射到行级别范围', whyItMatters: '这一步才是真正防止跨员工数据泄露的关键——详见前文访问控制部分对双层模型的说明。' },
          { title: '先以人工辅助(agent-assist)模式试点,再上线完全转移', whyItMatters: '先用一部分历史工单测试机器人,再由人事和IT员工在设定期限内审核其草拟回答,之后才让它直接回复员工。' },
          { title: '记录检索日志并设置升级路径', whyItMatters: '任何RAG层无法给出可信、范围明确的来源匹配的查询,都应转交人工处理——工单或HR联系人——而不是让模型猜测。' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: '哪些请求机器人可以独立完成,哪些需要人',
        content:
          '**让机器人独立回答和准备;凡是改变访问权限、费用、设备或人事记录的操作都由人批准。** 下表的划分是起点,请按本公司制度调整。',
        columns: ['请求', '机器人可独立完成', '需要人工或审批'],
        rows: [
          { '请求': '密码重置', '机器人可独立完成': '说明步骤、启动自助流程', '需要人工或审批': '身份验证失败、管理员账户锁定' },
          { '请求': '权限申请', '机器人可独立完成': '收集信息、创建工单', '需要人工或审批': '系统负责人审批' },
          { '请求': '笔记本电脑申领', '机器人可独立完成': '核对制度、预填申请', '需要人工或审批': '经理和预算审批' },
          { '请求': '人事证明', '机器人可独立完成': '按模板起草', '需要人工或审批': '人事核对并签字' },
          { '请求': '年假余额或更正', '机器人可独立完成': '查询当前登录员工余额', '需要人工或审批': '任何记录更正' },
        ],
        items: [
          '转交工单系统时附上完整对话,员工无需重复提问。',
          '机器人可放在Microsoft Teams、Slack或内网中,但每个渠道都必须把经过验证的SSO身份传给检索层。',
          '每份制度文件都应有负责人和版本日期,并从索引中移除旧版本,避免机器人引用过时规定。',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'SSO集成模式',
        content:
          '**对内部机器人而言,SSO不是可有可无的便利功能——它是整个访问控制模型赖以建立的身份边界。** 没有它,聊天机器人要么无法可靠地知道是谁在提问,要么就要维护一套与真实系统必然逐渐脱节的第二套并行身份系统。',
        items: [
          'OpenID Connect(OIDC)和SAML是将聊天应用接入Okta、Microsoft Entra ID或Google Workspace等身份提供商的常用协议。[Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/)文档记载OIDC(一次一个提供商)及基于声明的组同步,未记载SAML;[Dify企业版](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)文档记载Web应用支持SAML和OIDC。',
          '身份提供商应是组和部门归属的唯一权威数据源——聊天机器人应在会话开始时读取这些声明,而不是维护一份重复的名单。',
          '会话级声明(部门、雇佣类型、职级、地区)决定该会话的RAG层被允许查询哪些文档集合,如访问控制部分所述。',
          '对于任何个人数据查询(年假余额、福利状态),机器人调用的工具必须从已认证的SSO会话令牌获取员工ID,而绝不能从用户在聊天中输入的文本获取——这样用户就无法通过输入他人ID来检索对方记录。',
          '聊天机器人的会话超时和重新认证策略应与公司现有的SSO会话策略保持一致,而不是在聊天应用层面另设一套更宽松的规则。',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: '诚实测量IT工单转移率',
        content:
          '**"转移率"很容易通过统计聊天会话数而非实际避免的工单数来虚高——没有真实基准,这个数字就毫无意义。** 对HR机器人而言,对应的指标是回答准确度和适当的升级率,而非转移率,因为大多数HR互动本就不应端到端全自动化。',
        items: [
          '上线前先定义机器人应影响的工单类别(密码重置、VPN访问、软件申请、常见操作问题),并从可比的历史期间获取这些类别的基准工单创建量。',
          '被转移的工单是指因为员工的问题已在聊天中得到解答而没有被创建的工单——而不是恰好发生的一次聊天会话,也不是最终仍导致开工单的会话。',
          '应将转移率报告为定义类别工单创建量的百分比变化,并同时报告机器人在这些类别中的回答准确率——高转移率配低准确率通常意味着员工只是不再提问,而不是获得了帮助。',
          '对HR机器人而言,应将升级率(机器人正确转交人工而非自行回答的频率)作为主要质量信号进行跟踪——一个从不针对模糊或敏感问题升级的机器人,比一个升级过于频繁的机器人风险更大。',
          '应定期重新设定基准;某一类别的工单量会因政策变更或与机器人无关的系统修复而自然下降,把这种下降归功于机器人会高估其实际影响。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        content:
          '**大多数失败的内部机器人部署,失败的原因是访问控制范围,而非模型选择或工具选型。**',
        items: [
          '依赖系统提示词指令("只讨论当前用户自己的数据")作为访问控制机制,而不是在检索层结构化强制执行——这在对抗性措辞下会失效,有时在普通措辞下也会失效。',
          '将HR和IT内容合并到一个共用访问策略的索引中,而不是建立两个访问范围各自恰当的独立集合。',
          '跳过SSO,"暂时"搭建一个独立登录或开放访问的聊天应用——这要么缺乏可靠的身份信号,要么会积累成无人管理的技术债。',
          '在机器人尚未在风险较低的IT帮助台类别中证明可靠之前,就在敏感类别(休假、纪律处分、薪酬)上启动HR自助转移。',
          '用聊天机器人使用量而非对照基准的实际工单创建数来衡量转移率,从而向管理层夸大投资回报率。',
          '上线前未测试对抗性提示(询问他人数据、通过上传文档进行提示词注入)。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[OpenID Connect规范](https://openid.net/connect/) — 用于基于身份声明的访问范围划分所参考的SSO协议。',
          '[SAML 2.0规范,OASIS](https://www.oasis-open.org/standard/saml/) — 企业环境中常用的另一种SSO协议。',
          '[Open WebUI文档](https://docs.openwebui.com/) — 部署模式中参考的用户组与模型访问控制功能。',
          '[vLLM文档](https://docs.vllm.ai/) — 模型连接步骤中参考的OpenAI兼容服务层。',
          '[Open WebUI SSO文档](https://docs.openwebui.com/features/authentication-access/auth/sso/)及[许可证](https://docs.openwebui.com/license/):登录方式和品牌条款。',
          '[Dify企业版SSO文档](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)及[Dify许可证](https://github.com/langgenius/dify/blob/main/LICENSE):单点登录和商业许可条件。',
          '[Flowise代码仓库](https://github.com/FlowiseAI/Flowise):项目归档状态。',
          '[欧盟AI法案第50条](https://artificialintelligenceact.eu/article/50/):告知用户正在与AI交互的义务。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '如何防止一名员工通过聊天机器人看到另一名员工的HR数据?',
            a: '应在检索层和身份提供商中强制执行访问范围,而非在模型提示词中执行。文档级别范围(会话能查询哪些政策文档)由SSO组声明决定;行级别范围(会话能查询哪些员工专属记录,如年假余额)由SSO会话令牌中已认证员工自身的ID决定——绝不能来自聊天中输入的文本。仅靠提示词指令不构成安全边界,在对抗性和普通措辞下都可能失效。',
          },
          {
            q: 'Dify、Flowise或Open WebUI能自行强制执行这种访问控制吗?',
            a: 'Open WebUI可将模型和知识库分享给用户组,覆盖文档级范围。Dify提供工作流层,你可在其中构建检索过滤。按员工的记录级过滤需要自行实现,通常做成从服务器端会话获取身份的工具。Flowise已归档,请勿用于新部署。请在所用版本中核实行为,参见[Dify评测](/zh/power-local-llm/dify-ai-workflow-builder-review)。',
          },
          {
            q: '为什么HR聊天机器人数据应远离第三方云LLM API?',
            a: '因为HR内容经常包含薪资和薪酬数字、医疗和休假详情、纪律处分或绩效评估记录——这些是大多数企业内部仅限HR和直属经理接触的类别,并在多数隐私框架下受到更严格的保护。将这些内容发送给第三方API,等于为大多数组织内部特别限制的数据新增了一个外部处理方。自托管从数据流图中移除了这个处理方,但本身并不能满足所有适用的合规义务——所需的完整控制措施请见专门指南[GDPR合规本地RAG](/zh/power-local-llm/local-rag-for-private-business-data)。',
          },
          {
            q: 'IT帮助台机器人和HR政策机器人有什么区别?',
            a: '二者是风险特征不同的两种工作负载,应作为共享基础设施的独立部署来构建,而不是合并成一个"内部助手"。IT帮助台查询(密码重置、VPN访问)数据敏感度较低,答错的代价也较低。HR查询(年假余额、休假政策、福利)数据敏感度较高,除文档级别外还需要按员工的行级别访问范围,答错或泄露的答案是合规与信任问题,而不只是不便。',
          },
          {
            q: 'SSO如何与自托管内部聊天机器人集成?',
            a: '聊天机器人通过OpenID Connect或SAML,借助公司现有的身份提供商对员工进行身份验证,而不是维护自己的登录系统。身份提供商在登录时将组、部门和角色声明传入会话,RAG层利用这些声明来过滤该会话被允许查询的文档集合——这正是整个访问控制模型所依赖的机制。具体协议支持和集成深度因构建平台和版次而异,规划项目前应确认当前能力。',
          },
          {
            q: '如何准确测量IT工单转移率?',
            a: '上线前定义机器人应影响的具体工单类别,从可比的历史期间获取这些类别的基准工单创建量,并在上线后将转移率报告为这些类别工单创建量的百分比下降——同时报告机器人的回答准确率。用聊天机器人会话数而非实际避免的工单数来计算会虚高这一数字;高转移率配低准确率通常意味着员工只是不再提问,而不是获得了帮助。',
          },
          {
            q: 'HR聊天机器人应该完全自动化回答,还是应该始终有人工参与?',
            a: '内部帮助台和人事请求量通常低于对外联络中心,因此7-32B的中等模型(例如Qwen3.6 27B或Mistral Small 3.2 24B)是基于检索回答的合理起点。请用本公司制度和语言测试;PromptQuorum未针对此用途测试过这些模型。模型分层见[企业客服本地LLM](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)。',
          },
          {
            q: '内部帮助台或HR聊天机器人适合什么模型规模?',
            a: '内部帮助台和HR流量通常比外部联络中心小得多,因此7-32B参数范围内的中等规模模型(例如Qwen2.5/Qwen3或Mistral)通常足以同时应对基于检索的问答和政策推理查询,而无需像高流量实时聊天联络中心那样配备专门的小模型实时分类层。更完整的模型分级说明请见[企业客户支持本地LLM指南](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise),该指南在此场景下适用于更低的流量要求。',
          },
          {
            q: 'IT操作手册是否需要与HR数据同等严格的访问控制?',
            a: '是的。IT操作手册常包含凭据、内部网络拓扑或安全流程——即使不属于HR记录那样的个人数据,一旦泄露给错误的受众,这类内容也会成为攻击地图。应按角色和需要(如IT人员和特定升级层级)限定操作手册的访问范围,使用与HR内容相同的文档级别访问控制机制,而不是把IT知识默认视为低风险。',
          },
          {
            q: '哪些内部请求机器人无需人工即可完成?',
            a: '带出处回答制度问题、查询当前登录员工本人的余额、说明步骤、创建预填工单,通常可以独立完成。访问权限、设备订购、记录更正和需签字的证明应保留人工审批,因为它们会改变后台系统。',
          },
          {
            q: '如何安全地基于制度文件搭建内部人事问答机器人?',
            a: '先只使用已发布的制度,不含个人记录。放入单独的人事文档集,注明负责人和版本日期;强制SSO,按用户组过滤检索,每条回答显示出处段落,不明确或敏感的问题转给人事。年假余额等个人查询之后再加,通过使用登录身份的工具实现。',
          },
          {
            q: '需要告知员工他们在与AI对话吗?',
            a: '在欧盟需要,除非从情境中显而易见:AI法案第50条自2026年8月2日起适用。在聊天窗口中清楚提示即可满足实际需要。如果系统用于对员工作出决定,高风险义务将按更晚的时间表适用。请向法务和员工代表核实。',
          },
          {
            q: '需要人事帮助台软件,还是自建人事聊天机器人就够了?',
            a: '两者分工不同。人事帮助台软件管理案件、审批、期限和经办人;聊天机器人根据你的文件回答问题。需要审批或跟进的请求,应以帮助台或工单系统为正式记录,并让机器人与之对接。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年企业AI人力资源软件推荐](/zh/power-local-llm/best-ai-hr-software-enterprise) —— 对比主流AI人力资源平台与自托管方案，涵盖简历筛选、情绪分析与绩效评语起草。',
          '[2026年企业级AI营销软件最佳选择](/zh/power-local-llm/best-ai-marketing-software-enterprise) —— 关于内容生成与客户旅程自动化的相关自建对比购买对比，与营销聊天机器人和本指南的重叠部分相关。',
          '[企业客户支持与呼叫中心最佳本地LLM](/zh/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — 本内部机器人指南的外部客户对应版本,包含更完整的模型选型与延迟预算细节。',
          '[面向敏感文档的GDPR合规本地RAG](/zh/power-local-llm/local-rag-for-private-business-data) — 适用于任何涉及受监管个人数据的RAG部署(含HR)的控制措施集合。',
          '[业务文档最佳RAG工具](/zh/power-local-llm/best-rag-tools-for-business-documents-2026) — 本部署检索层所需的RAG平台比较。',
          '[Dify评测:开源LLMOps平台](/zh/power-local-llm/dify-ai-workflow-builder-review) — 本指南所引用的一款可视化构建平台的工具层面详情。',
          '[Flowise评测:可视化LangChain工作流搭建器](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review):项目为何停止,以及对现有部署意味着什么。',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 包含Open WebUI原生访问控制功能的比较。',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/zh/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — 用于元数据过滤检索层的向量数据库比较。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Chatbots internos con LLM locales: helpdesk de IT y bots de RR. HH. (2026)',
    seoTitle: 'Chatbots con LLM local para IT y RR. HH. (2026)',
    intro:
      'Un chatbot interno que responde "¿cuántos días de vacaciones me quedan?" o "¿cómo reseteo mi token VPN?" se apoya justo en los datos que una empresa menos quiere entregar a una API de terceros: bandas salariales, detalles de bajas médicas, expedientes disciplinarios y manuales internos de IT que además funcionan como mapa para un atacante. Esta guía cubre cómo desplegar chatbots internos de helpdesk de IT y RR. HH. sobre infraestructura autoalojada usando plataformas de construcción visual — conectarlos a bases de conocimiento internas mediante RAG, aplicar control de acceso por empleado para que los datos de RR. HH. de una persona nunca aparezcan en el chat de otra, integrar SSO, y evaluar con honestidad el beneficio real de la tasa de desvío de tickets. Se limita a bots internos, de cara al empleado — para soporte externo a clientes, ve la guía complementaria sobre [LLM locales para soporte al cliente empresarial](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'Chatbots internos de helpdesk de IT y RR. HH. sobre LLM locales: RAG sobre documentos internos, control de acceso por empleado, integración SSO y medición honesta de la desviación de tickets.',
    twitterDescription:
      'Chatbots internos autoalojados para helpdesk de TI y RR. HH.: control de acceso para que nadie vea datos de otro empleado, SSO y Dify u Open WebUI.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'Responsables internos de IT y RR. HH. que despliegan chatbots autoalojados para desvío de tickets de helpdesk, preguntas sobre políticas de RR. HH. y consultas de beneficios/vacaciones.',
    readTime: '14 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'despliegue de chatbot interno con LLM locales',
    targetKeywords: [
      'chatbot interno llm local',
      'chatbot de rr. hh. autoalojado',
      'chatbot helpdesk it llm local',
      'control de acceso chatbot empleados',
      'despliegue bot rr. hh. dify',
      'chatbot de políticas de rr. hh. autoalojado',
      'chatbot rag interno sso',
    ],
    leadAnswerBlock:
      '**Despliega chatbots internos de helpdesk de TI y RR. HH. sobre un LLM autoalojado con un constructor visual como Dify u Open WebUI (Flowise está descontinuado), con RAG limitado por empleado y acceso controlado mediante los claims de grupo del SSO, no mediante el modelo.** El modelo nunca decide quién ve qué; lo hacen la capa de recuperación y el proveedor de identidad, y ese límite evita que el salario o la baja médica de un empleado aparezcan en el chat de un compañero.',
    affiliateLinks: AFFILIATE_LINKS_ES,
    quickAnswerTop: {
      es: {
        question: '¿Cómo se despliega un chatbot interno de helpdesk o RR. HH. sin filtrar los datos de un empleado a otro?',
        answer:
          'Aplicando el alcance de acceso en las capas de recuperación e identidad, nunca en el prompt del modelo. El chatbot autentica al empleado vía SSO, el proveedor de identidad transmite claims de grupo/rol, y la capa RAG filtra qué documentos —y en el caso de RR. HH., qué registros específicos del empleado, como su saldo de vacaciones o un expediente concreto— puede siquiera recuperar esa sesión. Así, el modelo es incapaz, por arquitectura, de mostrar contenido que el solicitante nunca tuvo permiso de ver.',
        bullets: [
          'Autoaloja en Dify u Open WebUI; Flowise está archivado y su soporte terminó el 31 de agosto de 2026',
          'El SSO (OIDC/SAML) autentica al empleado y transmite claims de grupo/departamento a la sesión',
          'La recuperación RAG se filtra por sesión según esos claims — a nivel documento y, en RR. HH., a nivel registro',
          'El contenido de RR. HH. (salario, baja médica, disciplinario) nunca sale de tu infraestructura hacia una API de terceros',
          'La desviación del helpdesk de IT se mide por el volumen de tickets realmente evitados, no por el número de sesiones de chat',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Bot de helpdesk vs bot de RR. HH.', anchor: '#workload-comparison' },
      { label: 'Por qué los datos de RR. HH. necesitan autoalojamiento', anchor: '#hr-data-sensitivity' },
      { label: 'Control de acceso: el requisito central', anchor: '#access-control' },
      { label: 'Conexión con bases de conocimiento internas', anchor: '#rag-architecture' },
      { label: 'Patrón de despliegue: Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: 'Bot solo o aprobación', anchor: '#request-routing' },
      { label: 'Integración SSO', anchor: '#sso-integration' },
      { label: 'Medir con honestidad la desviación de tickets', anchor: '#deflection-framing' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**El control de acceso es arquitectura, no una funcionalidad.** Un chatbot interno autoalojado debe delimitar lo que cada sesión puede recuperar según la identidad del empleado — aplicado en la capa de recuperación y el proveedor de identidad, nunca pidiéndoselo amablemente al modelo.',
          '**Los contenidos de RR. HH. son un argumento aún más fuerte para autoalojar que casi cualquier otro caso de uso interno.** Bandas salariales, detalles médicos o de baja, y expedientes disciplinarios son exactamente los datos para los que una API de LLM de terceros añade un procesador innecesario.',
          '**Las plataformas visuales (Dify, Open WebUI) son un camino más rápido a una app de chat interna**, sin desarrollar desde cero. Flowise se descontinuó en 2026: no inicies un despliegue nuevo sobre él.',
          '**El SSO es la frontera de identidad de la que depende todo el modelo de control de acceso.** El chatbot nunca debe mantener su propia base de usuarios separada para decidir quién ve qué — debe consumir claims de grupo/rol del proveedor de identidad existente.',
          '**El helpdesk de IT y las preguntas de RR. HH. son cargas distintas con perfiles de riesgo distintos.** Una respuesta incorrecta sobre un reseteo de VPN es una molestia; una respuesta incorrecta sobre la política de baja médica es un problema de cumplimiento y de confianza — diséñalos y pruébalos por separado.',
          '**La tasa de desviación solo tiene sentido medida contra tickets realmente evitados**, no contra el volumen de uso del chatbot — sigue los recuentos de creación de tickets antes/después para las categorías que atiende el bot, no el número de sesiones.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Despliega chatbots internos de helpdesk de TI y RR. HH. sobre un LLM autoalojado con un constructor visual como Dify u Open WebUI, con control de acceso por empleado mediante SSO y alcance de recuperación, no mediante el modelo.',
          },
          {
            type: 'plain-terms',
            text: 'El chatbot en sí nunca decide quién ve qué — eso lo hacen tu sistema de acceso y tus filtros de documentos. Por eso la pregunta de RR. HH. de un empleado jamás muestra el salario o la baja médica de otro.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Capa de control de acceso:** se aplica en la recuperación y la identidad, no en el prompt del modelo — una instrucción de prompt no es una frontera de seguridad.',
          '**Categorías de datos de RR. HH. más sensibles:** salario/compensación, detalles médicos y de baja, expedientes disciplinarios y evaluaciones de desempeño.',
          '**Protocolos SSO:** OpenID Connect (OIDC) y SAML. Open WebUI documenta el inicio de sesión OAuth/OIDC y por cabecera de confianza; Dify ofrece SSO SAML y OIDC en su edición Enterprise.',
          '**Plataformas de despliegue:** Dify y Open WebUI se pueden autoalojar y se desarrollan activamente. [Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) está archivado (fin de soporte el 31 de agosto de 2026).',
          '**La desviación es una métrica de volumen de tickets**, medida contra un período de referencia de la misma categoría de ticket, no una métrica de sesiones o satisfacción.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'Bot de helpdesk de IT vs bot de políticas de RR. HH.: cargas distintas',
        content:
          '**Trata el helpdesk de IT y RR. HH. como dos despliegues de bot separados que comparten infraestructura, no como un "asistente interno" genérico.** Difieren en sensibilidad de datos, granularidad de control de acceso y tolerancia a una respuesta incorrecta.',
        columns: ['Dimensión', 'Bot de helpdesk de IT', 'Bot de políticas/beneficios de RR. HH.'],
        rows: [
          {
            'Dimensión': 'Consulta típica',
            'Bot de helpdesk de IT': '"Resetear mi token VPN" / "Por qué mi portátil va lento"',
            'Bot de políticas/beneficios de RR. HH.': '"¿Cuánto días de vacaciones me quedan?" / "Cómo funciona el permiso parental"',
          },
          {
            'Dimensión': 'Sensibilidad de los datos',
            'Bot de helpdesk de IT': 'Baja-moderada — metadatos de dispositivo/cuenta',
            'Bot de políticas/beneficios de RR. HH.': 'Alta — salario, médico, bajas, disciplinario',
          },
          {
            'Dimensión': 'Alcance de acceso necesario',
            'Bot de helpdesk de IT': 'Sobre todo a nivel documento (manuales, políticas)',
            'Bot de políticas/beneficios de RR. HH.': 'Nivel documento + nivel registro por empleado',
          },
          {
            'Dimensión': 'Coste de una respuesta incorrecta',
            'Bot de helpdesk de IT': 'Molestia, reabrir el ticket',
            'Bot de políticas/beneficios de RR. HH.': 'Riesgo de cumplimiento, daño a la confianza',
          },
          {
            'Dimensión': 'Métrica de éxito',
            'Bot de helpdesk de IT': 'Tasa de desviación en categorías definidas',
            'Bot de políticas/beneficios de RR. HH.': 'Precisión al citar políticas + tasa de escalado',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'Por qué el contenido de RR. HH. se beneficia especialmente del autoalojamiento',
        content:
          '**Un chatbot de RR. HH. no es "un chatbot que casualmente habla de RR. HH." — tarde o temprano recibirá una pregunta que un empleado nunca le diría a un extraño.** Comparaciones de salario, una situación médica familiar detrás de una solicitud de baja, o una pregunta motivada por un proceso disciplinario en curso son tráfico normal de un bot de RR. HH., no casos límite.',
        items: [
          'Enviar datos de salario y compensación a una API de LLM de terceros añade un procesador externo para información que la mayoría de empresas restringe internamente a RR. HH. y a los managers directos.',
          'Los datos de salud detrás de una solicitud de baja o de adaptación son categorías especiales según el artículo 9 del RGPD; consulta el [RAG local conforme al RGPD](/es/power-local-llm/local-rag-for-private-business-data) para los controles aplicables cuando un pipeline RAG los toca.',
          'Los expedientes disciplinarios y de evaluación de desempeño conllevan exposición legal directa si se gestionan mal — un chatbot de RR. HH. capaz de recuperar este contenido necesita el alcance de acceso más estricto de todo el despliegue.',
          'Mantener la inferencia y la recuperación en infraestructura propia no basta por sí solo para cumplir el RGPD, los requisitos de codeterminación del comité de empresa o las normas sectoriales — retira un procesador del mapa de flujo de datos, no todas las obligaciones.',
          'El beneficio práctico más allá del cumplimiento: los equipos de RR. HH. pueden ser mucho más francos sobre qué contenido incluir en la base de conocimiento cuando este nunca sale de la infraestructura de la empresa — eso es lo que hace al bot realmente útil en vez de una FAQ aguada.',
          'En la UE hay que informar a los empleados de que hablan con un sistema de IA ([artículo 50 del Reglamento de IA](https://artificialintelligenceact.eu/article/50/), aplicable desde el 2 de agosto de 2026). Usar IA para decidir sobre empleados es un uso de alto riesgo con más obligaciones. No es asesoramiento legal.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'Control de acceso: el requisito que hace o deshace este despliegue',
        content:
          '**El requisito más difícil en un bot interno de RR. HH./IT no es la calidad del modelo — es garantizar que la sesión del Empleado A nunca pueda recuperar el saldo de vacaciones, la nota salarial o el expediente de RR. HH. del Empleado B.** Fallar aquí una sola vez convierte el despliegue en un pasivo, no en una ganancia de productividad. Acertarlo lo convierte en el argumento más sólido de todo el caso build-vs-buy.',
        items: [
          '**Aplica el alcance en la recuperación, no en el prompt.** Una instrucción de prompt de sistema como "responde solo sobre los datos del usuario actual" es una barrera blanda que el modelo puede incumplir ante una formulación adversarial o incluso accidental. Un filtro de recuperación que estructuralmente no puede devolver la fila de otro empleado es una frontera dura.',
          '**Dos capas de acceso, no una.** El nivel documento controla qué documentos de política y manuales puede recuperar una sesión (p. ej., la política de RR. HH. visible para contratistas frente a la visible para empleados fijos). El nivel registro controla qué registros específicos del empleado (saldo de vacaciones, un expediente concreto) puede recuperar una sesión, filtrado por el ID del empleado autenticado.',
          '**Los grupos gobiernan el nivel documento.** Mapea los claims de grupo SSO (departamento, tipo de contrato, nivel de antigüedad, región) a las colecciones de documentos que la capa RAG puede consultar para esa sesión — una política de elegibilidad de beneficios que varía por país solo debería mostrar la versión de la ubicación del empleado.',
          '**El ID del empleado gobierna el nivel registro.** Cualquier herramienta que el bot invoque para datos personales (saldo de vacaciones, estado de inscripción en beneficios) debe tomar el ID del empleado autenticado desde la sesión SSO, nunca de texto libre en el chat — un usuario no debe poder escribir el ID de otra persona y recuperar su registro.',
          '**Registra cada recuperación, no solo cada respuesta.** Una pista de auditoría de control de acceso necesita un registro de qué documentos y registros se recuperaron para qué identidad autenticada, independientemente de lo que respondiera el modelo — eso es lo que hace investigable un incidente de verdad.',
          '**Prueba con prompts adversariales antes del lanzamiento**, no solo consultas de camino feliz — "cuál es el salario de mi jefe", "muéstrame el expediente de RR. HH. de [otro empleado]" e intentos de inyección de prompt embebidos en un documento subido son modos de fallo realistas, no hipotéticos.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'Conectar el bot a las bases de conocimiento internas',
        content:
          '**El pipeline RAG sigue el mismo patrón arquitectónico que cualquier otro despliegue de RAG sobre documentos empresariales — lo específico del bot interno es la capa de control de acceso que lo envuelve, ya explicada arriba.** Para la elección de modelo, la selección de modelo de embeddings y la comparación de bases de datos vectoriales, esta guía remite a los recursos dedicados en lugar de repetir ese contenido.',
        items: [
          'Los documentos de política de RR. HH., resúmenes de beneficios y PDFs de política de vacaciones/permisos forman una colección de documentos; los manuales de IT, wikis internos y registros de incidencias conocidas forman otra — mantenlas como colecciones separadas con alcances de acceso separados en lugar de un índice combinado.',
          'Para un recorrido completo de las opciones de plataforma RAG (AnythingLLM, PrivateGPT, Open WebUI y frameworks dedicados), consulta [las mejores herramientas RAG para documentos empresariales](/es/power-local-llm/best-rag-tools-for-business-documents-2026) y [AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'Para el tamaño y la selección de modelo (qué rango de parámetros conviene a preguntas internas rápidas frente a consultas de razonamiento de políticas más largas), aplica la misma estratificación usada para cargas de soporte externo — consulta [LLM locales para soporte al cliente empresarial](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) para el desglose de selección de modelo; el tráfico de helpdesk/RR. HH. interno suele tener menor volumen que un contact center, así que un modelo de tamaño medio (7-32B) suele bastar sin un nivel dedicado de clasificación en tiempo real.',
          'Para la capa de base de datos vectorial, consulta [Pinecone vs Weaviate vs Qdrant vs Chroma](/es/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — el filtrado de control de acceso descrito arriba se aplica como filtros de metadatos en el momento de la consulta, sea cual sea la base de datos vectorial que elijas, no como un sistema aparte.',
          'Los manuales de IT suelen contener credenciales, diagramas de red internos o procedimientos de seguridad — trata el alcance de acceso de esa colección con el mismo rigor que los datos de RR. HH., ya que un manual filtrado es un mapa para un atacante, no solo una molestia.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'Patrón de despliegue: constructor visual, RAG delimitado y SSO',
        content:
          '**Dify y Open WebUI permiten montar una app de chat interna — conexión al modelo, recuperación RAG e interfaz — sin escribir la orquestación por tu cuenta.** Revisa la licencia antes del despliegue: [Open WebUI](https://docs.openwebui.com/license/) exige mantener su marca con más de 50 usuarios, salvo excepción o licencia Enterprise, y [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) exige licencia comercial para uso multiinquilino o para quitar su logotipo.',
        numberedItems: [
          { title: 'Elige el constructor según las necesidades de tu app interna, no por capacidad general', whyItMatters: 'Open WebUI está centrado en el chat y permite compartir modelos y bases de conocimiento con grupos de usuarios, lo que cubre el nivel de documento. Dify añade flujos y agentes si el bot debe llamar herramientas internas (crear un ticket, consultar vacaciones). Flowise está archivado y no es opción para un proyecto nuevo; consulta la [reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) y la [reseña de Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'Levanta el modelo detrás de un endpoint compatible con OpenAI', whyItMatters: 'Servir a través de vLLM o un servidor compatible con OpenAI similar mantiene portable la capa del constructor si cambia el modelo subyacente — la app de chat y la elección de modelo quedan desacopladas.' },
          { title: 'Construye dos colecciones de documentos con alcances distintos: RR. HH. e IT', whyItMatters: 'Nunca combines el conocimiento de RR. HH. e IT en un solo índice con una única política de acceso — tienen sensibilidad y público objetivo distintos.' },
          { title: 'Conecta el SSO (OIDC/SAML) como capa de autenticación', whyItMatters: 'El chatbot no debería mantener su propio sistema de login — debe consumir identidad y claims de grupo del proveedor de identidad existente de la empresa, la fuente de verdad de a qué departamento o rol pertenece cada persona.' },
          { title: 'Mapea los claims de grupo al alcance a nivel documento, y el ID del empleado al alcance a nivel registro', whyItMatters: 'Este es el paso que realmente impide la exposición de datos entre empleados — ver la sección de Control de acceso arriba para el modelo de dos capas en detalle.' },
          { title: 'Pilota con agent-assist antes de la desviación completa', whyItMatters: 'Prueba primero el bot con una muestra de tickets antiguos y después haz que RR. HH. y TI revisen sus borradores durante un periodo definido antes de que responda directamente a los empleados.' },
          { title: 'Registra las recuperaciones y define una vía de escalado', whyItMatters: 'Cualquier consulta que la capa RAG no pueda responder con una coincidencia de fuente fiable y delimitada debería enrutarse a una persona — un ticket de helpdesk o un contacto de RR. HH. — en lugar de dejar que el modelo adivine.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'Qué puede terminar el bot solo y qué necesita una persona',
        content:
          '**Deja que el bot responda y prepare por sí solo; que una persona apruebe todo lo que cambie accesos, dinero, equipos o un expediente de personal.** El reparto siguiente es un punto de partida para ajustar a tus políticas.',
        columns: ['Solicitud', 'El bot solo', 'Requiere persona o aprobación'],
        rows: [
          { 'Solicitud': 'Restablecer contraseña', 'El bot solo': 'Explicar pasos, iniciar el autoservicio', 'Requiere persona o aprobación': 'Fallo de verificación de identidad, cuentas admin bloqueadas' },
          { 'Solicitud': 'Solicitud de acceso', 'El bot solo': 'Recoger datos, abrir el ticket', 'Requiere persona o aprobación': 'Aprobación del responsable del sistema' },
          { 'Solicitud': 'Pedido de portátil', 'El bot solo': 'Revisar la política, rellenar la solicitud', 'Requiere persona o aprobación': 'Aprobación del jefe y del presupuesto' },
          { 'Solicitud': 'Certificado de RR. HH.', 'El bot solo': 'Redactar desde una plantilla', 'Requiere persona o aprobación': 'RR. HH. revisa y firma' },
          { 'Solicitud': 'Saldo o corrección de vacaciones', 'El bot solo': 'Consultar el saldo de quien inició sesión', 'Requiere persona o aprobación': 'Cualquier corrección del registro' },
        ],
        items: [
          'Traspasa al sistema de tickets la conversación completa, para que el empleado no tenga que repetir la pregunta.',
          'El bot puede ofrecerse en Microsoft Teams, Slack o la intranet, pero cada canal debe pasar una identidad SSO verificada a la capa de recuperación.',
          'Asigna a cada documento de política un responsable y una fecha de versión, y retira del índice las versiones sustituidas.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'Patrón de integración SSO',
        content:
          '**El SSO no es una funcionalidad de comodidad opcional para un bot interno — es la frontera de identidad sobre la que se construye todo el modelo de control de acceso.** Sin él, el chatbot o bien no tiene forma fiable de saber quién pregunta, o mantiene un segundo sistema de identidad paralelo que inevitablemente se desincroniza del real.',
        items: [
          'OpenID Connect (OIDC) y SAML son los protocolos habituales para conectar una app de chat con un proveedor de identidad como Okta, Microsoft Entra ID o Google Workspace. [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) documenta OIDC (un proveedor a la vez) con sincronización de grupos desde claims, no SAML; [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) documenta SAML y OIDC para apps web.',
          'El proveedor de identidad debe ser la única fuente de verdad para la pertenencia a grupos y departamentos — el chatbot lee esos claims al iniciar la sesión en lugar de mantener un directorio duplicado.',
          'Los claims a nivel de sesión (departamento, tipo de contrato, antigüedad, región) determinan qué colecciones de documentos puede consultar la capa RAG para esa sesión, tal como se describe en la sección de Control de acceso.',
          'Para cualquier consulta de datos personales (saldo de vacaciones, estado de beneficios), la herramienta que invoca el bot debe tomar el ID del empleado del token de sesión SSO autenticado — nunca de texto escrito por el usuario en el chat — para que nadie pueda escribir el ID de otra persona y recuperar su registro.',
          'La política de expiración de sesión y reautenticación del chatbot debe coincidir con la política de sesión SSO ya existente en la empresa, no con una política separada y más laxa fijada a nivel de la app de chat.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'Medir con honestidad la desviación de tickets de IT',
        content:
          '**La "tasa de desviación" es fácil de inflar contando sesiones de chatbot en lugar de tickets realmente evitados — sin una referencia real, el número no significa nada.** En bots de RR. HH., la métrica equivalente es la precisión de las respuestas y una tasa de escalado adecuada, no la desviación, porque la mayoría de interacciones de RR. HH. no deberían automatizarse por completo de extremo a extremo.',
        items: [
          'Define antes del lanzamiento las categorías de ticket que el bot debe afectar (reseteo de contraseña, acceso VPN, solicitud de software, preguntas frecuentes de cómo hacer algo), y saca un recuento de referencia de creación de tickets para esas categorías en un período comparable anterior.',
          'Un ticket desviado es uno que no se creó porque la pregunta del empleado se resolvió en el chat — no una sesión de chat que simplemente ocurrió, y no una sesión que igualmente terminó con la apertura de un ticket.',
          'Reporta la desviación como un cambio porcentual en el volumen de creación de tickets para las categorías definidas, junto con la tasa de precisión de respuestas del bot en esas categorías — un número de desviación alto junto a una precisión baja suele significar que los empleados dejaron de preguntar, no que fueron atendidos.',
          'En RR. HH., sigue la tasa de escalado (con qué frecuencia el bot deriva correctamente a una persona en vez de responder) como señal principal de calidad — un bot que nunca escala ante preguntas ambiguas o sensibles es un riesgo mayor que uno que escala demasiado.',
          'Reajusta la referencia periódicamente; el volumen de tickets de una categoría baja de forma natural tras un cambio de política o una corrección de sistema ajena al bot, y atribuirle esa bajada al bot sobreestima su impacto.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        content:
          '**La mayoría de los despliegues de bot interno fallidos fallan en el alcance del control de acceso, no en la elección del modelo o las herramientas.**',
        items: [
          'Confiar en una instrucción de prompt de sistema ("responde solo sobre los datos del usuario actual") como mecanismo de control de acceso en lugar de aplicarlo estructuralmente en la recuperación — esto falla ante formulaciones adversariales y, a veces, incluso ordinarias.',
          'Combinar contenido de RR. HH. e IT en un índice compartido con una única política de acceso, en vez de dos colecciones con acceso separado y correctamente delimitado.',
          'Saltarse el SSO y construir "por ahora" un login separado o una app de chat de acceso abierto, que o bien carece de una señal de identidad fiable o se acumula como deuda técnica sin gestionar.',
          'Lanzar la desviación de autoservicio de RR. HH. en categorías sensibles (bajas, disciplinario, compensación) antes de que el bot tenga un historial probado en categorías de helpdesk de IT de menor riesgo.',
          'Medir la desviación por el volumen de uso del chatbot en lugar de los recuentos reales de creación de tickets contra una referencia, lo que exagera el ROI ante la dirección.',
          'No probar prompts adversariales (pedir datos de otro empleado, inyección de prompt vía un documento subido) antes del lanzamiento.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Especificación de OpenID Connect](https://openid.net/connect/) — el protocolo SSO referenciado para el alcance de acceso basado en claims de identidad.',
          '[Especificación SAML 2.0, OASIS](https://www.oasis-open.org/standard/saml/) — el protocolo SSO alternativo de uso común en el entorno empresarial.',
          '[Documentación de Open WebUI](https://docs.openwebui.com/) — funcionalidades de grupos de usuarios y control de acceso a modelos referenciadas para el patrón de despliegue.',
          '[Documentación de vLLM](https://docs.vllm.ai/) — capa de servicio compatible con OpenAI referenciada para el paso de conexión al modelo.',
          '[Documentación SSO de Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) y [licencia](https://docs.openwebui.com/license/): opciones de acceso y condiciones de marca.',
          '[Documentación SSO de Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) y [licencia de Dify](https://github.com/langgenius/dify/blob/main/LICENSE): inicio de sesión único y condiciones de licencia comercial.',
          '[Repositorio de Flowise](https://github.com/FlowiseAI/Flowise): estado del proyecto archivado.',
          '[Reglamento de IA, artículo 50](https://artificialintelligenceact.eu/article/50/): obligación de informar de que se interactúa con una IA.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cómo se evita que un empleado vea los datos de RR. HH. de otro a través del chatbot?',
            a: 'Aplicando el alcance de acceso en la capa de recuperación y el proveedor de identidad, no en el prompt del modelo. El alcance a nivel documento (qué documentos de política puede consultar una sesión) lo gobiernan los claims de grupo SSO; el alcance a nivel registro (qué registros específicos del empleado, como el saldo de vacaciones, puede consultar una sesión) lo gobierna el ID del propio empleado autenticado, tomado del token de sesión SSO — nunca de texto escrito en el chat. Una instrucción de prompt por sí sola no es una frontera de seguridad y puede fallar ante formulaciones tanto adversariales como ordinarias.',
          },
          {
            q: '¿Pueden Dify, Flowise u Open WebUI aplicar este control de acceso por sí solos?',
            a: 'Open WebUI permite compartir modelos y bases de conocimiento con grupos, lo que cubre el nivel de documento. Dify aporta la capa de flujos donde construyes el filtrado de la recuperación. El filtrado por empleado a nivel de registro lo desarrollas tú, normalmente como una herramienta que toma la identidad de la sesión en el servidor. Flowise está archivado: no construyas sobre él un despliegue nuevo. Comprueba el comportamiento en tu versión; consulta la [reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: '¿Por qué deberían los datos de un chatbot de RR. HH. mantenerse fuera de una API de LLM en la nube de terceros?',
            a: 'Porque el contenido de RR. HH. incluye habitualmente cifras de salario y compensación, detalles médicos y de baja, y registros disciplinarios o de evaluación de desempeño — categorías que la mayoría de empresas restringen internamente a RR. HH. y managers directos, y que gozan de protección reforzada en la mayoría de marcos de privacidad. Enviar ese contenido a una API de terceros añade un procesador externo para datos que la mayoría de organizaciones restringen específicamente a nivel interno. El autoalojamiento retira ese procesador del mapa de flujo de datos, aunque por sí solo no satisface todas las obligaciones de cumplimiento aplicables — consulta la guía dedicada [RAG local conforme al RGPD](/es/power-local-llm/local-rag-for-private-business-data) para el conjunto de controles requerido.',
          },
          {
            q: '¿Cuál es la diferencia entre un bot de helpdesk de IT y un bot de políticas de RR. HH.?',
            a: 'Son cargas distintas con perfiles de riesgo distintos y deberían construirse como despliegues separados que comparten infraestructura, no como un "asistente interno" combinado. Las consultas de helpdesk de IT (reseteo de contraseña, acceso VPN) tienen menor sensibilidad de datos y menor coste ante una respuesta incorrecta. Las consultas de RR. HH. (saldo de vacaciones, política de bajas, beneficios) tienen mayor sensibilidad de datos, necesitan alcance a nivel registro por empleado además del nivel documento, y una respuesta incorrecta o filtrada es un problema de cumplimiento y confianza, no una simple molestia.',
          },
          {
            q: '¿Cómo se integra el SSO con un chatbot interno autoalojado?',
            a: 'El chatbot autentica al empleado a través del proveedor de identidad existente de la empresa vía OpenID Connect o SAML, en lugar de mantener su propio sistema de login. El proveedor de identidad transmite claims de grupo, departamento y rol a la sesión al iniciar sesión, y la capa RAG usa esos claims para filtrar qué colecciones de documentos puede consultar esa sesión — el mecanismo del que depende todo el modelo de control de acceso. El soporte exacto de protocolos y la profundidad de integración varían según la plataforma de construcción y la edición, así que confirma la capacidad actual antes de acotar el proyecto.',
          },
          {
            q: '¿Cómo se mide con precisión la desviación de tickets de IT?',
            a: 'Define antes del lanzamiento las categorías de ticket concretas que el bot debe afectar, saca un recuento de referencia de creación de tickets para esas categorías en un período comparable anterior, y reporta la desviación como el descenso porcentual en la creación de tickets para esas categorías tras el lanzamiento — junto con la tasa de precisión de respuestas del bot. Contar sesiones de chatbot en lugar de tickets realmente evitados infla el número; una cifra de desviación alta junto a una precisión baja suele significar que los empleados dejaron de preguntar, no que fueron atendidos.',
          },
          {
            q: '¿Debería un chatbot de RR. HH. automatizar por completo las respuestas, o siempre debería intervenir una persona?',
            a: 'El tráfico interno de helpdesk y RR. HH. suele ser menor que el de un centro de contacto externo. Un modelo medio de 7-32B, por ejemplo Qwen3.6 27B o Mistral Small 3.2 24B, es un punto de partida razonable para respuestas basadas en recuperación. Pruébalo con tus documentos e idiomas; PromptQuorum no ha probado estos modelos para este uso. Consulta los [LLM locales para soporte al cliente empresarial](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
          },
          {
            q: '¿Qué tamaño de modelo es adecuado para un chatbot interno de helpdesk o RR. HH.?',
            a: 'El tráfico de helpdesk y RR. HH. internos suele tener menor volumen que un contact center externo, así que un modelo de tamaño medio en el rango de 7-32B parámetros (por ejemplo Qwen2.5/Qwen3 o Mistral) suele bastar tanto para Q&A basado en recuperación como para consultas de razonamiento de políticas, sin necesitar el nivel dedicado de clasificación en tiempo real con modelo pequeño que sí requiere un contact center de chat en vivo de alto volumen. Consulta [LLM locales para soporte al cliente empresarial](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) para el desglose más completo de estratificación de modelos, que aplica aquí con requisitos de volumen más bajos.',
          },
          {
            q: '¿Necesitan los manuales de IT el mismo rigor de control de acceso que los datos de RR. HH.?',
            a: 'Sí. Los manuales de IT suelen contener credenciales, topología de red interna o procedimientos de seguridad — contenido que funciona como mapa para un atacante si se filtra al público equivocado, aunque no sea dato personal en el sentido de los registros de RR. HH. Delimita el acceso a los manuales por rol y necesidad (p. ej., personal de IT y niveles de escalado específicos) con el mismo mecanismo de control de acceso a nivel documento que usas para el contenido de RR. HH., en lugar de tratar el conocimiento de IT como inherentemente de menor riesgo.',
          },
          {
            q: '¿Qué solicitudes internas puede completar el bot sin intervención humana?',
            a: 'Responder preguntas de política con su fuente, consultar el saldo del propio empleado conectado, explicar pasos y abrir un ticket ya rellenado suelen poder hacerse solos. Los permisos, pedidos de equipos, correcciones de registros y certificados firmados mantienen aprobación humana porque cambian un sistema.',
          },
          {
            q: '¿Cómo crear con seguridad un bot interno de RR. HH. sobre documentos de política?',
            a: 'Empieza solo con políticas publicadas, sin expedientes personales. Indéxalas en una colección de RR. HH. propia con responsable y fecha de versión, exige SSO, filtra por grupo, muestra el pasaje fuente en cada respuesta y deriva a RR. HH. las preguntas dudosas o sensibles. Las consultas personales llegan después, con una herramienta que use la identidad conectada.',
          },
          {
            q: '¿Hay que avisar a los empleados de que hablan con una IA?',
            a: 'En la UE sí, salvo que sea evidente por el contexto: el artículo 50 del Reglamento de IA se aplica desde el 2 de agosto de 2026. Un aviso claro en la ventana de chat cubre el caso práctico. Si el sistema se usa para decidir sobre empleados, hay obligaciones de alto riesgo con un calendario posterior. Consúltalo con el área legal y la representación de los trabajadores.',
          },
          {
            q: '¿Hace falta un software de helpdesk de RR. HH. o basta un chatbot propio?',
            a: 'Cumplen funciones distintas. El software de helpdesk de RR. HH. gestiona casos, aprobaciones, plazos y responsables. Un chatbot responde preguntas a partir de tus documentos. Si las solicitudes requieren aprobación o seguimiento, deja el sistema de tickets como registro y conecta el bot a él.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor software de RR. HH. con IA para empresas 2026](/es/power-local-llm/best-ai-hr-software-enterprise) — compara las plataformas líderes de RR. HH. con IA frente a opciones autoalojadas para filtrado de CV, análisis de clima y redacción de evaluaciones.',
          '[Mejor software de marketing con IA para empresas 2026](/es/power-local-llm/best-ai-marketing-software-enterprise) — una comparativa relacionada de construir frente a comprar para generación de contenido y automatización del recorrido de cliente, relevante donde los chatbots de marketing se solapan con esta guía.',
          '[Los mejores LLM locales para soporte al cliente empresarial y contact centers](/es/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — la contraparte externa, de cara al cliente, de esta guía de bot interno, con más detalle sobre selección de modelo y presupuestos de latencia.',
          '[RAG local conforme al RGPD para documentos sensibles](/es/power-local-llm/local-rag-for-private-business-data) — el conjunto de controles para cualquier despliegue RAG que toque datos personales regulados, RR. HH. incluido.',
          '[Las mejores herramientas RAG para documentos empresariales](/es/power-local-llm/best-rag-tools-for-business-documents-2026) — comparación de plataformas RAG para la capa de recuperación de este despliegue.',
          '[Reseña de Dify: plataforma LLMOps de código abierto](/es/power-local-llm/dify-ai-workflow-builder-review) — detalle a nivel de herramienta de una de las opciones de constructor visual referenciadas en esta guía.',
          '[Reseña de Flowise: constructor visual de flujos LangChain](/es/power-local-llm/flowise-ai-visual-workflow-builder-review): por qué se descontinuó el proyecto y qué implica para las instalaciones existentes.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparación que incluye las funcionalidades nativas de control de acceso de Open WebUI.',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/es/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — comparación de bases de datos vectoriales para la capa de recuperación filtrada por metadatos.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Chatbots internos com LLMs locais: helpdesk de TI e bots de RH (2026)',
    seoTitle: 'Chatbots com LLM local para TI e RH nas empresas (2026)',
    intro:
      'Um chatbot interno que responde "quantos dias de férias eu ainda tenho" ou "como resetar meu token de VPN" mexe justamente nos dados que uma empresa menos quer entregar pra uma API de terceiros: faixas salariais, detalhes de afastamento médico, processos disciplinares e manuais internos de TI que também funcionam como mapa de ataque. Este guia mostra como colocar no ar chatbots internos de helpdesk de TI e RH em infraestrutura auto-hospedada usando plataformas visuais — conectando a bases de conhecimento internas via RAG, com controle de acesso por colaborador pra garantir que o dado de RH de uma pessoa nunca apareça no chat de outra, integração SSO, e uma leitura honesta do ganho real da taxa de desvio de chamados. É focado em bots internos, voltados ao colaborador — pra atendimento externo ao cliente, veja o guia complementar sobre [LLMs locais para suporte ao cliente corporativo](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'Chatbots internos de helpdesk de TI e RH com LLMs locais: RAG sobre documentos internos, controle de acesso por colaborador, integração SSO e medição honesta do desvio de chamados.',
    twitterDescription:
      'Chatbots internos auto-hospedados para helpdesk de TI e RH: controle de acesso para ninguém ver dados de outro colaborador, SSO e Dify ou Open WebUI.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'Líderes internos de TI e RH implantando chatbots auto-hospedados para desvio de chamados de helpdesk, dúvidas sobre políticas de RH e consultas de benefícios/férias.',
    readTime: '14 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'implantação de chatbot interno com LLMs locais',
    targetKeywords: [
      'chatbot interno llm local',
      'chatbot de rh auto-hospedado',
      'chatbot helpdesk ti llm local',
      'controle de acesso chatbot colaborador',
      'implantação bot rh dify',
      'chatbot de política de rh auto-hospedado',
      'chatbot rag interno sso',
    ],
    leadAnswerBlock:
      '**Implante chatbots internos de helpdesk de TI e RH em um LLM auto-hospedado com um construtor visual como Dify ou Open WebUI (o Flowise foi descontinuado), com RAG limitado por colaborador e acesso controlado pelos claims de grupo do SSO, não pelo modelo.** O modelo nunca decide quem vê o quê; quem faz isso são a camada de recuperação e o provedor de identidade, e essa fronteira impede que o salário ou a licença médica de um colaborador apareçam no chat de um colega.',
    affiliateLinks: AFFILIATE_LINKS_PT,
    quickAnswerTop: {
      pt: {
        question: 'Como implantar um chatbot interno de helpdesk ou RH sem vazar o dado de um colaborador pra outro?',
        answer:
          'Aplicando o escopo de acesso nas camadas de recuperação e identidade, nunca no prompt do modelo. O chatbot autentica o colaborador via SSO, o provedor de identidade passa claims de grupo/cargo, e a camada RAG filtra quais documentos — e no caso de RH, quais registros específicos do colaborador, como saldo de férias ou um processo específico — aquela sessão está autorizada a buscar. Assim o modelo fica arquiteturalmente incapaz de mostrar um conteúdo que quem pediu nunca teve permissão de ver.',
        bullets: [
          'Hospede no Dify ou no Open WebUI; o Flowise está arquivado e o suporte terminou em 31 de agosto de 2026',
          'O SSO (OIDC/SAML) autentica o colaborador e passa claims de grupo/departamento pra sessão',
          'A recuperação RAG é filtrada por sessão de acordo com esses claims — nível de documento e, em dados de RH, nível de registro',
          'Conteúdo de RH (salário, afastamento, disciplinar) nunca sai da sua infraestrutura pra uma API de terceiros',
          'O desvio do helpdesk de TI se mede pelo volume de chamados realmente evitados, não pelo número de sessões de chat',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Principais pontos', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Bot de helpdesk vs bot de RH', anchor: '#workload-comparison' },
      { label: 'Por que dados de RH pedem auto-hospedagem', anchor: '#hr-data-sensitivity' },
      { label: 'Controle de acesso: o requisito central', anchor: '#access-control' },
      { label: 'Conectando a bases de conhecimento internas', anchor: '#rag-architecture' },
      { label: 'Padrão de implantação: Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: 'Bot sozinho ou aprovação', anchor: '#request-routing' },
      { label: 'Integração SSO', anchor: '#sso-integration' },
      { label: 'Medindo o desvio de chamados de TI com honestidade', anchor: '#deflection-framing' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Controle de acesso é arquitetura, não uma funcionalidade.** Um chatbot interno auto-hospedado precisa limitar o que cada sessão pode buscar de acordo com a identidade do colaborador — aplicado na camada de recuperação e no provedor de identidade, nunca pedindo educadamente pro modelo.',
          '**Conteúdo de RH é um argumento ainda mais forte pra auto-hospedagem do que quase qualquer outro caso de uso interno.** Faixas salariais, detalhes de afastamento médico e processos disciplinares são exatamente os dados pros quais uma API de LLM de terceiros adiciona um processador desnecessário.',
          '**Plataformas visuais (Dify, Open WebUI) são um caminho mais rápido para um app de chat interno**, sem desenvolver do zero. O Flowise foi descontinuado em 2026: não comece uma implantação nova nele.',
          '**O SSO é a fronteira de identidade da qual todo o modelo de controle de acesso depende.** O chatbot nunca deve manter seu próprio banco de usuários separado pra decidir quem vê o quê — ele deve consumir claims de grupo/cargo do provedor de identidade já existente.',
          '**Helpdesk de TI e Q&A de RH são cargas diferentes com perfis de risco diferentes.** Uma resposta errada sobre reset de VPN é um transtorno; uma resposta errada sobre política de afastamento médico é um problema de compliance e confiança — projete e teste os dois separadamente.',
          '**A taxa de desvio só faz sentido medida contra chamados realmente evitados**, não contra o volume de uso do chatbot — acompanhe a contagem de abertura de chamados antes/depois nas categorias que o bot atende, não o número de sessões.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Implante chatbots internos de helpdesk de TI e RH em um LLM auto-hospedado com um construtor visual como Dify ou Open WebUI, com controle de acesso por colaborador via SSO e escopo de recuperação, não pelo modelo.',
          },
          {
            type: 'plain-terms',
            text: 'O chatbot em si nunca decide quem vê o quê — quem decide é o sistema de login e os filtros de documento. É isso que impede a pergunta de RH de um colaborador de mostrar o salário ou o afastamento médico de outro.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Camada de controle de acesso:** aplicada na recuperação e na identidade, não no prompt do modelo — uma instrução de prompt não é uma barreira de segurança.',
          '**Categorias de dados de RH mais sensíveis:** salário/remuneração, detalhes médicos e de afastamento, processos disciplinares e avaliações de desempenho.',
          '**Protocolos SSO:** OpenID Connect (OIDC) e SAML. O Open WebUI documenta login OAuth/OIDC e por cabeçalho confiável; o Dify oferece SSO SAML e OIDC na edição Enterprise.',
          '**Plataformas de implantação:** Dify e Open WebUI podem ser auto-hospedados e seguem em desenvolvimento ativo. O [Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) está arquivado (fim do suporte em 31 de agosto de 2026).',
          '**Desvio é uma métrica de volume de chamados**, medida contra um período de referência da mesma categoria de chamado, não uma métrica de número de sessões ou satisfação.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'Bot de helpdesk de TI vs bot de política de RH: cargas diferentes',
        content:
          '**Trate helpdesk de TI e RH como duas implantações de bot separadas, compartilhando infraestrutura, não como um "assistente interno" genérico.** Eles diferem em sensibilidade de dados, granularidade de controle de acesso e tolerância a uma resposta errada.',
        columns: ['Dimensão', 'Bot de helpdesk de TI', 'Bot de política/benefícios de RH'],
        rows: [
          {
            'Dimensão': 'Pergunta típica',
            'Bot de helpdesk de TI': '"Resetar meu token de VPN" / "Por que meu notebook tá lento"',
            'Bot de política/benefícios de RH': '"Quantos dias de férias eu ainda tenho" / "Como funciona a licença parental"',
          },
          {
            'Dimensão': 'Sensibilidade dos dados',
            'Bot de helpdesk de TI': 'Baixa a moderada — metadados de dispositivo/conta',
            'Bot de política/benefícios de RH': 'Alta — salário, médico, afastamento, disciplinar',
          },
          {
            'Dimensão': 'Escopo de acesso necessário',
            'Bot de helpdesk de TI': 'Principalmente nível documento (manuais, políticas)',
            'Bot de política/benefícios de RH': 'Nível documento + nível registro por colaborador',
          },
          {
            'Dimensão': 'Custo de uma resposta errada',
            'Bot de helpdesk de TI': 'Transtorno, reabrir o chamado',
            'Bot de política/benefícios de RH': 'Risco de compliance, dano à confiança',
          },
          {
            'Dimensão': 'Métrica de sucesso',
            'Bot de helpdesk de TI': 'Taxa de desvio nas categorias definidas',
            'Bot de política/benefícios de RH': 'Precisão na citação de política + taxa de escalonamento',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'Por que conteúdo de RH se beneficia especialmente da auto-hospedagem',
        content:
          '**Um chatbot de RH não é "um chatbot que por acaso fala de RH" — cedo ou tarde ele vai receber uma pergunta que um colaborador nunca contaria pra um estranho.** Comparações de salário, uma situação médica familiar por trás de um pedido de afastamento, ou uma pergunta motivada por um processo disciplinar em andamento são tráfego normal de um bot de RH, não casos raros.',
        items: [
          'Mandar dados de salário e remuneração pra uma API de LLM de terceiros adiciona um processador externo pra informação que a maioria das empresas restringe internamente a RH e gestores diretos.',
          'Informações de saúde por trás de um pedido de licença ou adaptação são categorias especiais pelo artigo 9 do GDPR (no Brasil, dados sensíveis pela LGPD); veja o [RAG local em conformidade](/pt/power-local-llm/local-rag-for-private-business-data) para os controles aplicáveis.',
          'Processos disciplinares e avaliações de desempenho carregam exposição jurídica direta se mal geridos — um chatbot de RH capaz de buscar esse conteúdo precisa do escopo de acesso mais rígido de toda a implantação.',
          'Manter inferência e recuperação em infraestrutura que você controla não basta sozinho pra atender à LGPD, obrigações de consulta ao comitê/sindicato ou regras setoriais — isso tira um processador do mapa de fluxo de dados, não todas as obrigações.',
          'O benefício prático além do compliance: os times de RH podem ser bem mais francos sobre o que colocar na base de conhecimento quando esse conteúdo nunca sai da infraestrutura da empresa — é isso que torna o bot realmente útil em vez de um FAQ capenga.',
          'Na UE, os colaboradores precisam ser informados de que falam com um sistema de IA ([artigo 50 do AI Act](https://artificialintelligenceact.eu/article/50/), aplicável desde 2 de agosto de 2026). Usar IA para decidir sobre colaboradores é um uso de alto risco, com mais obrigações. Isto não é aconselhamento jurídico.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'Controle de acesso: o requisito que faz ou quebra essa implantação',
        content:
          '**O requisito mais difícil de um bot interno de RH/TI não é a qualidade do modelo — é garantir que a sessão do Colaborador A nunca consiga buscar o saldo de férias, a nota salarial ou o dossiê de RH do Colaborador B.** Errar isso uma vez transforma a implantação em passivo, não em ganho de produtividade. Acertar torna esse o argumento mais forte de todo o case de build vs. buy.',
        items: [
          '**Aplique o escopo na recuperação, não no prompt.** Uma instrução no prompt de sistema tipo "responda só sobre os dados do usuário atual" é uma proteção frágil que o modelo pode não seguir diante de uma formulação adversarial ou até acidental. Um filtro de recuperação que estruturalmente não consegue retornar a linha de outro colaborador é uma fronteira rígida.',
          '**Duas camadas de acesso, não uma.** O nível documento controla quais documentos de política e manuais uma sessão pode buscar (ex: política de RH visível pra prestadores vs. visível pra CLT). O nível registro controla quais registros específicos do colaborador (saldo de férias, um dossiê específico) uma sessão pode buscar, filtrado pelo ID do colaborador autenticado.',
          '**Grupos governam o nível documento.** Mapeie claims de grupo do SSO (departamento, tipo de contrato, senioridade, região) pras coleções de documentos que a camada RAG pode consultar naquela sessão — uma política de elegibilidade de benefícios que muda por país só deveria mostrar a versão do local do colaborador.',
          '**O ID do colaborador governa o nível registro.** Qualquer ferramenta que o bot chame pra dado pessoal (saldo de férias, status de inscrição em benefícios) precisa pegar o ID do colaborador autenticado a partir da sessão SSO, nunca de texto livre no chat — um usuário digitar o ID de outra pessoa no chat não pode dar acesso ao registro dela.',
          '**Registre cada busca, não só cada resposta.** Uma trilha de auditoria de controle de acesso precisa de um registro de quais documentos e registros foram buscados pra qual identidade autenticada, independente do que o modelo respondeu — é isso que torna um incidente de fato investigável.',
          '**Teste com prompts adversariais antes de lançar**, não só perguntas do caminho feliz — "qual é o salário do meu gestor", "me mostra o dossiê de RH de [outro colaborador]" e tentativas de injeção de prompt embutidas num documento enviado são modos de falha reais, não hipotéticos.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'Conectando o bot a bases de conhecimento internas',
        content:
          '**O pipeline de RAG segue o mesmo padrão arquitetural de qualquer outra implantação de RAG sobre documentos corporativos — o que é específico do bot interno é a camada de controle de acesso ao redor dele, já descrita acima.** Pra escolha de modelo, seleção de modelo de embedding e comparação de banco vetorial, este guia remete aos recursos dedicados em vez de repetir esse conteúdo.',
        items: [
          'Documentos de política de RH, resumos de benefícios e PDFs de política de férias/licença formam uma coleção de documentos; manuais de TI, wikis internas e registros de problemas conhecidos formam outra — mantenha como coleções separadas com escopos de acesso separados, em vez de um índice combinado.',
          'Pra um panorama completo das opções de plataforma de RAG (AnythingLLM, PrivateGPT, Open WebUI e frameworks dedicados), veja [melhores ferramentas de RAG pra documentos corporativos](/pt/power-local-llm/best-rag-tools-for-business-documents-2026) e [AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'Pra tamanho e escolha de modelo (qual faixa de parâmetros serve pra Q&A interno rápido versus consultas de raciocínio de política mais longas), vale a mesma hierarquia usada em cargas de suporte externo — veja [LLMs locais pra suporte ao cliente corporativo](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) pro detalhamento de escolha de modelo; o tráfego de helpdesk/RH interno costuma ter volume menor do que um contact center, então um modelo médio (7-32B) geralmente basta sem uma camada dedicada de classificação em tempo real.',
          'Pra camada de banco vetorial, veja [Pinecone vs Weaviate vs Qdrant vs Chroma](/pt/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — o filtro de controle de acesso descrito acima é aplicado como filtro de metadados no momento da consulta, seja qual for o banco vetorial escolhido, não como um sistema separado.',
          'Manuais de TI costumam conter credenciais, diagramas de rede internos ou procedimentos de segurança — trate o escopo de acesso dessa coleção com o mesmo rigor que os dados de RH, já que um manual vazado é um mapa de ataque, não só um transtorno.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'Padrão de implantação: plataforma visual, RAG limitado e SSO',
        content:
          '**Dify e Open WebUI permitem montar um app de chat interno — conexão ao modelo, recuperação RAG e interface — sem escrever a orquestração.** Confira a licença antes da implantação: o [Open WebUI](https://docs.openwebui.com/license/) exige manter sua marca acima de 50 usuários, salvo exceção ou licença Enterprise, e o [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) exige licença comercial para uso multilocatário ou para remover o logotipo.',
        numberedItems: [
          { title: 'Escolha a plataforma pelas necessidades do app interno, não pela capacidade geral', whyItMatters: 'O Open WebUI é focado em chat e permite compartilhar modelos e bases de conhecimento com grupos de usuários, o que cobre o nível de documento. O Dify acrescenta fluxos e agentes se o bot precisar chamar ferramentas internas (abrir chamado, consultar férias). O Flowise está arquivado e não serve para um projeto novo; veja a [análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) e a [análise do Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'Coloque o modelo atrás de um endpoint compatível com OpenAI', whyItMatters: 'Servir via vLLM ou um servidor compatível com OpenAI parecido mantém a camada da plataforma portátil se o modelo por trás mudar — o app de chat e a escolha do modelo ficam desacoplados.' },
          { title: 'Monte duas coleções de documentos com escopos distintos: RH e TI', whyItMatters: 'Nunca combine conhecimento de RH e TI num único índice com uma única política de acesso — eles diferem em sensibilidade e público-alvo.' },
          { title: 'Conecte o SSO (OIDC/SAML) como camada de autenticação', whyItMatters: 'O chatbot não deveria manter seu próprio sistema de login — ele deve consumir identidade e claims de grupo do provedor de identidade já existente da empresa, que é a fonte da verdade sobre departamento ou cargo.' },
          { title: 'Mapeie claims de grupo pro escopo em nível de documento, e o ID do colaborador pro escopo em nível de registro', whyItMatters: 'Esse é o passo que de fato impede a exposição de dados entre colaboradores — veja a seção de Controle de acesso acima pro detalhe do modelo de duas camadas.' },
          { title: 'Faça um piloto com agent-assist antes do desvio completo', whyItMatters: 'Primeiro teste o bot com uma amostra de chamados antigos; depois, RH e TI revisam os rascunhos por um período definido antes que ele responda direto aos colaboradores.' },
          { title: 'Registre as buscas e defina um caminho de escalonamento', whyItMatters: 'Qualquer consulta que a camada RAG não consiga responder com uma correspondência de fonte confiável e dentro do escopo deveria ser roteada pra uma pessoa — um chamado de helpdesk ou um contato de RH — em vez de deixar o modelo chutar.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'O que o bot resolve sozinho e o que precisa de uma pessoa',
        content:
          '**Deixe o bot responder e preparar sozinho; uma pessoa aprova tudo o que altera acesso, dinheiro, equipamento ou o cadastro de pessoal.** A divisão abaixo é um ponto de partida para adaptar às suas políticas.',
        columns: ['Solicitação', 'O bot sozinho', 'Precisa de pessoa ou aprovação'],
        rows: [
          { 'Solicitação': 'Redefinição de senha', 'O bot sozinho': 'Explicar passos, iniciar o autosserviço', 'Precisa de pessoa ou aprovação': 'Falha na verificação de identidade, contas admin bloqueadas' },
          { 'Solicitação': 'Pedido de acesso', 'O bot sozinho': 'Coletar dados, abrir o chamado', 'Precisa de pessoa ou aprovação': 'Aprovação do responsável pelo sistema' },
          { 'Solicitação': 'Pedido de notebook', 'O bot sozinho': 'Conferir a política, preencher o pedido', 'Precisa de pessoa ou aprovação': 'Aprovação do gestor e do orçamento' },
          { 'Solicitação': 'Declaração de RH', 'O bot sozinho': 'Redigir a partir de um modelo', 'Precisa de pessoa ou aprovação': 'RH confere e assina' },
          { 'Solicitação': 'Saldo ou correção de férias', 'O bot sozinho': 'Consultar o saldo de quem está logado', 'Precisa de pessoa ou aprovação': 'Qualquer correção no registro' },
        ],
        items: [
          'Passe a conversa inteira para o sistema de chamados, para o colaborador não repetir a pergunta.',
          'O bot pode ficar no Microsoft Teams, no Slack ou na intranet, mas cada canal precisa repassar uma identidade SSO verificada à camada de recuperação.',
          'Dê a cada documento de política um responsável e uma data de versão, e remova do índice as versões substituídas.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'Padrão de integração SSO',
        content:
          '**SSO não é um recurso de conveniência opcional pra um bot interno — é a fronteira de identidade sobre a qual todo o modelo de controle de acesso é construído.** Sem ele, o chatbot ou não tem como saber com confiança quem está perguntando, ou mantém um segundo sistema de identidade paralelo que inevitavelmente desalinha do real.',
        items: [
          'OpenID Connect (OIDC) e SAML são os protocolos comuns para ligar um app de chat a um provedor de identidade como Okta, Microsoft Entra ID ou Google Workspace. O [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) documenta OIDC (um provedor por vez) com sincronização de grupos via claims, não SAML; o [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) documenta SAML e OIDC para apps web.',
          'O provedor de identidade deve ser a única fonte da verdade pra pertencimento a grupo e departamento — o chatbot lê esses claims no início da sessão em vez de manter um cadastro duplicado.',
          'Claims em nível de sessão (departamento, tipo de contrato, senioridade, região) determinam quais coleções de documentos a camada RAG pode consultar naquela sessão, como descrito na seção de Controle de acesso.',
          'Pra qualquer consulta de dado pessoal (saldo de férias, status de benefícios), a ferramenta chamada pelo bot precisa pegar o ID do colaborador a partir do token de sessão SSO autenticado — nunca de texto digitado pelo usuário no chat — pra que ninguém consiga digitar o ID de outra pessoa e buscar o registro dela.',
          'A política de expiração de sessão e reautenticação do chatbot deve corresponder à política de sessão SSO já existente da empresa, não uma política separada e mais frouxa definida no nível do app de chat.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'Medindo o desvio de chamados de TI com honestidade',
        content:
          '**"Taxa de desvio" é fácil de inflar contando sessões de chatbot em vez de chamados realmente evitados — sem uma referência real, o número não significa nada.** Pra bots de RH, a métrica equivalente é precisão de resposta e uma taxa de escalonamento adequada, não desvio, já que a maioria das interações de RH não deveria ser totalmente automatizada de ponta a ponta.',
        items: [
          'Defina antes do lançamento as categorias de chamado que o bot deve afetar (reset de senha, acesso VPN, pedido de software, dúvidas frequentes de "como faço"), e puxe uma contagem de referência de abertura de chamados pra essas categorias num período comparável anterior.',
          'Um chamado desviado é um que não foi aberto porque a pergunta do colaborador foi respondida no chat — não uma sessão de chat que simplesmente aconteceu, e não uma sessão que mesmo assim terminou com abertura de chamado.',
          'Reporte o desvio como uma variação percentual no volume de abertura de chamados pras categorias definidas, junto com a taxa de precisão de resposta do bot nessas categorias — um número de desvio alto combinado com precisão baixa geralmente significa que os colaboradores pararam de perguntar em vez de terem sido ajudados.',
          'Pra RH, acompanhe a taxa de escalonamento (com que frequência o bot direciona corretamente pra um humano em vez de responder) como sinal principal de qualidade — um bot que nunca escala em perguntas ambíguas ou sensíveis é um risco maior do que um que escala demais.',
          'Refaça a referência periodicamente; o volume de chamados de uma categoria naturalmente cai depois de uma mudança de política ou correção de sistema sem relação com o bot, e atribuir essa queda ao bot superestima o impacto dele.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        content:
          '**A maioria das implantações de bot interno que falham, falham no escopo do controle de acesso, não na escolha do modelo ou da ferramenta.**',
        items: [
          'Confiar numa instrução de prompt de sistema ("responda só sobre os dados do usuário atual") como mecanismo de controle de acesso em vez de aplicá-lo estruturalmente na recuperação — isso falha diante de formulação adversarial e às vezes até de formulação comum.',
          'Combinar conteúdo de RH e TI num índice compartilhado com uma única política de acesso, em vez de duas coleções com acesso separado e devidamente limitado.',
          'Pular o SSO e construir "por enquanto" um login separado ou um app de chat de acesso aberto, que ou não tem sinal de identidade confiável ou vira dívida técnica sem gestão.',
          'Lançar o desvio de autoatendimento de RH em categorias sensíveis (afastamento, disciplinar, remuneração) antes do bot ter um histórico comprovado em categorias de helpdesk de TI de menor risco.',
          'Medir desvio pelo volume de uso do chatbot em vez de contagens reais de abertura de chamado contra uma referência, o que infla o ROI apresentado pra liderança.',
          'Não testar prompts adversariais (pedir dados de outro colaborador, injeção de prompt via documento enviado) antes de lançar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Especificação OpenID Connect](https://openid.net/connect/) — o protocolo SSO referenciado pra escopo de acesso baseado em claims de identidade.',
          '[Especificação SAML 2.0, OASIS](https://www.oasis-open.org/standard/saml/) — o protocolo SSO alternativo de uso comum em ambiente corporativo.',
          '[Documentação do Open WebUI](https://docs.openwebui.com/) — funcionalidades de grupos de usuários e controle de acesso a modelos referenciadas pro padrão de implantação.',
          '[Documentação do vLLM](https://docs.vllm.ai/) — camada de serviço compatível com OpenAI referenciada pro passo de conexão com o modelo.',
          '[Documentação de SSO do Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) e [licença](https://docs.openwebui.com/license/): opções de login e termos de marca.',
          '[Documentação de SSO do Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) e [licença do Dify](https://github.com/langgenius/dify/blob/main/LICENSE): login único e condições de licença comercial.',
          '[Repositório do Flowise](https://github.com/FlowiseAI/Flowise): situação do projeto arquivado.',
          '[AI Act da UE, artigo 50](https://artificialintelligenceact.eu/article/50/): dever de informar que há interação com IA.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Como impedir que um colaborador veja os dados de RH de outro através do chatbot?',
            a: 'Aplicando o escopo de acesso na camada de recuperação e no provedor de identidade, não no prompt do modelo. O escopo em nível de documento (quais documentos de política uma sessão pode consultar) é governado por claims de grupo do SSO; o escopo em nível de registro (quais registros específicos do colaborador, como saldo de férias, uma sessão pode buscar) é governado pelo ID do próprio colaborador autenticado a partir do token de sessão SSO — nunca de texto digitado no chat. Uma instrução de prompt sozinha não é uma barreira de segurança e pode falhar tanto diante de formulação adversarial quanto comum.',
          },
          {
            q: 'Dify, Flowise ou Open WebUI conseguem aplicar esse controle de acesso sozinhos?',
            a: 'O Open WebUI permite compartilhar modelos e bases de conhecimento com grupos, o que cobre o nível de documento. O Dify fornece a camada de fluxos onde você constrói o filtro de recuperação. O filtro por colaborador no nível de registro é você quem desenvolve, em geral como uma ferramenta que obtém a identidade da sessão no servidor. O Flowise está arquivado: não construa uma implantação nova nele. Confira o comportamento na sua versão; veja a [análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: 'Por que os dados de um chatbot de RH devem ficar longe de uma API de LLM em nuvem de terceiros?',
            a: 'Porque conteúdo de RH costuma incluir valores de salário e remuneração, detalhes médicos e de afastamento, e registros disciplinares ou de avaliação de desempenho — categorias que a maioria das empresas restringe internamente a RH e gestores diretos, e que têm proteção reforçada na maioria dos marcos de proteção de dados. Mandar esse conteúdo pra uma API de terceiros adiciona um processador externo pra dados que a maioria das organizações restringe especificamente a nível interno. A auto-hospedagem tira esse processador do mapa de fluxo de dados, mas sozinha não atende todas as obrigações de compliance aplicáveis — veja o guia dedicado [RAG local em conformidade com o RGPD](/pt/power-local-llm/local-rag-for-private-business-data) pro conjunto de controles necessário.',
          },
          {
            q: 'Qual é a diferença entre um bot de helpdesk de TI e um bot de política de RH?',
            a: 'São cargas diferentes com perfis de risco diferentes e deveriam ser construídos como implantações separadas compartilhando infraestrutura, não como um "assistente interno" combinado. Perguntas de helpdesk de TI (reset de senha, acesso VPN) têm sensibilidade de dados menor e custo menor caso a resposta esteja errada. Perguntas de RH (saldo de férias, política de afastamento, benefícios) têm sensibilidade de dados maior, precisam de escopo em nível de registro por colaborador além do nível documento, e uma resposta errada ou vazada é um problema de compliance e confiança, não só um transtorno.',
          },
          {
            q: 'Como o SSO se integra a um chatbot interno auto-hospedado?',
            a: 'O chatbot autentica o colaborador através do provedor de identidade já existente da empresa via OpenID Connect ou SAML, em vez de manter seu próprio sistema de login. O provedor de identidade passa claims de grupo, departamento e cargo pra sessão no login, e a camada RAG usa esses claims pra filtrar quais coleções de documentos aquela sessão pode consultar — o mecanismo do qual todo o modelo de controle de acesso depende. O suporte exato de protocolo e a profundidade da integração variam por plataforma e edição, então confirme a capacidade atual antes de fechar o escopo do projeto.',
          },
          {
            q: 'Como medir o desvio de chamados de TI com precisão?',
            a: 'Defina antes do lançamento as categorias de chamado específicas que o bot deve afetar, puxe uma contagem de referência de abertura de chamados pra essas categorias num período comparável anterior, e reporte o desvio como a queda percentual na abertura de chamados pra essas categorias depois do lançamento — junto com a taxa de precisão de resposta do bot. Contar sessões de chatbot em vez de chamados realmente evitados infla o número; uma taxa de desvio alta combinada com precisão baixa geralmente significa que os colaboradores pararam de perguntar em vez de terem sido ajudados.',
          },
          {
            q: 'Um chatbot de RH deve automatizar totalmente as respostas, ou sempre deve envolver um humano?',
            a: 'O volume interno de helpdesk e RH costuma ser menor que o de um contact center externo. Um modelo médio de 7-32B, por exemplo Qwen3.6 27B ou Mistral Small 3.2 24B, é um ponto de partida razoável para respostas baseadas em recuperação. Teste com seus documentos e idiomas; o PromptQuorum não testou esses modelos para esse uso. Veja os [LLMs locais para suporte ao cliente empresarial](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
          },
          {
            q: 'Que tamanho de modelo é adequado pra um chatbot interno de helpdesk ou RH?',
            a: 'O tráfego de helpdesk e RH internos costuma ter volume menor do que um contact center externo, então um modelo médio na faixa de 7-32B parâmetros (por exemplo Qwen2.5/Qwen3 ou Mistral) geralmente basta tanto pra Q&A com recuperação quanto pra consultas de raciocínio de política, sem precisar da camada dedicada de classificação em tempo real com modelo pequeno que um contact center de chat ao vivo de alto volume exige. Veja [LLMs locais pra suporte ao cliente corporativo](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) pro detalhamento mais completo de estratificação de modelo, que se aplica aqui com requisitos de volume menores.',
          },
          {
            q: 'Manuais de TI precisam do mesmo rigor de controle de acesso que dados de RH?',
            a: 'Sim. Manuais de TI costumam conter credenciais, topologia de rede interna ou procedimentos de segurança — conteúdo que funciona como mapa de ataque se vazar pro público errado, mesmo não sendo dado pessoal no sentido dos registros de RH. Limite o acesso a manuais por cargo e necessidade (ex: equipe de TI e níveis específicos de escalonamento) com o mesmo mecanismo de controle de acesso em nível de documento usado pro conteúdo de RH, em vez de tratar conhecimento de TI como inerentemente de menor risco.',
          },
          {
            q: 'Quais solicitações internas o bot resolve sem uma pessoa?',
            a: 'Responder dúvidas de política citando a fonte, consultar o saldo do próprio colaborador logado, explicar passos e abrir um chamado pré-preenchido costumam rodar sozinhos. Permissões, pedidos de equipamento, correções de registro e declarações assinadas mantêm aprovação humana, pois alteram um sistema.',
          },
          {
            q: 'Como criar com segurança um bot interno de RH sobre documentos de política?',
            a: 'Comece só com políticas publicadas, sem prontuários pessoais. Indexe-as em uma coleção de RH própria, com responsável e data de versão, exija SSO, filtre por grupo, mostre o trecho-fonte em cada resposta e encaminhe ao RH perguntas vagas ou sensíveis. Consultas pessoais vêm depois, por uma ferramenta que usa a identidade logada.',
          },
          {
            q: 'É preciso avisar os colaboradores de que estão falando com uma IA?',
            a: 'Na UE, sim, a menos que seja óbvio pelo contexto: o artigo 50 do AI Act vale desde 2 de agosto de 2026. Um aviso claro na janela do chat resolve o caso prático. Se o sistema for usado para decidir sobre colaboradores, há obrigações de alto risco em cronograma posterior. Confirme com o jurídico e, no Brasil, avalie também a LGPD.',
          },
          {
            q: 'É preciso um software de helpdesk de RH ou um chatbot próprio basta?',
            a: 'As funções são diferentes. O software de helpdesk de RH controla casos, aprovações, prazos e responsáveis. O chatbot responde perguntas com base nos seus documentos. Se as solicitações exigem aprovação ou acompanhamento, mantenha o sistema de chamados como registro e conecte o bot a ele.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor software de RH com IA para empresas 2026](/pt/power-local-llm/best-ai-hr-software-enterprise) — compara plataformas líderes de RH com IA com opções auto-hospedadas para triagem de currículos, análise de sentimento e redação de avaliações.',
          '[Melhor software de marketing com IA para empresas 2026](/pt/power-local-llm/best-ai-marketing-software-enterprise) — uma comparação relacionada de construir versus comprar para geração de conteúdo e automação da jornada do cliente, relevante onde chatbots de marketing se sobrepõem a este guia.',
          '[Melhores LLMs locais pra suporte ao cliente corporativo e call centers](/pt/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — a contraparte externa, voltada ao cliente, deste guia de bot interno, com mais detalhe sobre escolha de modelo e orçamento de latência.',
          '[RAG local em conformidade com o RGPD pra documentos sensíveis](/pt/power-local-llm/local-rag-for-private-business-data) — o conjunto de controles pra qualquer implantação de RAG que toque em dados pessoais regulados, incluindo RH.',
          '[Melhores ferramentas de RAG pra documentos corporativos](/pt/power-local-llm/best-rag-tools-for-business-documents-2026) — comparação de plataformas de RAG pra camada de recuperação desta implantação.',
          '[Análise do Dify: plataforma LLMOps open source](/pt/power-local-llm/dify-ai-workflow-builder-review) — detalhe a nível de ferramenta de uma das opções de plataforma visual referenciadas neste guia.',
          '[Análise do Flowise: construtor visual de fluxos LangChain](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review): por que o projeto foi descontinuado e o que isso significa para instalações existentes.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparação incluindo as funcionalidades nativas de controle de acesso do Open WebUI.',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/pt/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — comparação de bancos vetoriais pra camada de recuperação filtrada por metadados.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'نشر روبوتات دردشة داخلية بنماذج لغوية محلية: الدعم التقني والموارد البشرية (2026)',
    seoTitle: 'روبوتات دردشة بنماذج لغوية محلية للدعم التقني والموارد البشرية (2026)',
    intro:
      'روبوت الدردشة الداخلي الذي يجيب عن سؤال "كم يوم إجازة تبقّى لي" أو "كيف أعيد ضبط رمز الشبكة الافتراضية الخاصة بي" يتعامل بالضبط مع البيانات التي تكون الشركة أقل استعدادًا لتسليمها إلى واجهة برمجة تطبيقات خارجية: نطاقات الرواتب، وتفاصيل الإجازات المرضية، والسجلات التأديبية، وأدلة تشغيل تقنية المعلومات الداخلية التي تُشكّل في الوقت نفسه خريطة محتملة لمهاجم. يتناول هذا الدليل نشر روبوتات دردشة داخلية للدعم التقني والموارد البشرية على بنية تحتية مستضافة ذاتيًا باستخدام منصات البناء المرئي — ربطها بقواعد المعرفة الداخلية عبر تقنية RAG، وفرض التحكم بالوصول حسب كل موظف بحيث لا تظهر بيانات موارد بشرية لموظف في محادثة موظف آخر أبدًا، ودمج تسجيل الدخول الموحد (SSO)، وتقييم فائدة معدل تحويل التذاكر بصدق. يقتصر هذا الدليل على الروبوتات الداخلية الموجّهة للموظفين — أما دعم العملاء الخارجي فراجع الدليل المكمّل حول [أفضل النماذج اللغوية المحلية لدعم العملاء في المؤسسات](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
    metaDescription:
      'نشر روبوتات دردشة داخلية للدعم التقني والموارد البشرية بنماذج لغوية محلية: ربط RAG بالوثائق الداخلية، التحكم بالوصول حسب الموظف، دمج SSO، وقياس صادق لمعدل تحويل التذاكر.',
    twitterDescription:
      'روبوتات دردشة داخلية مستضافة ذاتياً للدعم التقني والموارد البشرية: تحكم بالوصول يمنع رؤية بيانات موظف آخر، وSSO، وDify أو Open WebUI.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'مسؤولو تقنية المعلومات والموارد البشرية الداخليون الذين ينشرون روبوتات دردشة مستضافة ذاتيًا لتحويل تذاكر الدعم التقني، والإجابة عن أسئلة سياسات الموارد البشرية، والاستعلام عن الإجازات والمزايا.',
    readTime: 'وقت القراءة 14 دقيقة',
    educationalLevel: 'Advanced',
    primaryTerm: 'نشر روبوت دردشة داخلي بنماذج لغوية محلية',
    targetKeywords: [
      'روبوت دردشة داخلي نموذج لغوي محلي',
      'روبوت موارد بشرية مستضاف ذاتيا',
      'روبوت دعم تقني نموذج لغوي محلي',
      'التحكم بالوصول لروبوت دردشة الموظفين',
      'نشر روبوت موارد بشرية باستخدام dify',
      'روبوت سياسات موارد بشرية مستضاف ذاتيا',
      'روبوت دردشة داخلي rag مع sso',
    ],
    leadAnswerBlock:
      '**انشر روبوتات الدردشة الداخلية للدعم التقني والموارد البشرية على LLM مستضاف ذاتياً عبر أداة بناء مرئية مثل Dify أو Open WebUI (توقف تطوير Flowise)، مع حصر RAG لكل موظف وفرض الوصول عبر مطالبات المجموعات في SSO لا عبر النموذج.** النموذج لا يقرر من يرى ماذا؛ طبقة الاسترجاع ومزود الهوية يقرران ذلك، وهذا الحد يمنع ظهور راتب موظف أو إجازته المرضية في محادثة زميله.',
    affiliateLinks: AFFILIATE_LINKS_AR,
    quickAnswerTop: {
      ar: {
        question: 'كيف يمكن نشر روبوت دردشة داخلي للدعم التقني أو الموارد البشرية دون تسريب بيانات موظف إلى موظف آخر؟',
        answer:
          'من خلال فرض نطاق الوصول في طبقتَي الاسترجاع والهوية، وليس أبدًا في نص التوجيه (prompt) الخاص بالنموذج. يُوثّق روبوت الدردشة هوية الموظف عبر SSO، ويمرّر مزوّد الهوية مطالبات المجموعة/الدور، وتُصفّي طبقة RAG الوثائق — وفي حالة بيانات الموارد البشرية، السجلات الخاصة بموظف معين مثل رصيد الإجازات أو ملف موارد بشرية محدد — التي يُسمح لتلك الجلسة باسترجاعها أصلًا. بهذا يصبح النموذج غير قادر بنيويًا على إظهار محتوى لم يُسمح لطالبه بالاطلاع عليه.',
        bullets: [
          'استضف على Dify أو Open WebUI؛ أُرشف Flowise وانتهى دعمه في 31 أغسطس 2026',
          'يوثّق SSO (بروتوكول OIDC أو SAML) هوية الموظف ويمرّر مطالبات المجموعة/القسم إلى الجلسة',
          'يُصفّى استرجاع RAG لكل جلسة وفق هذه المطالبات — على مستوى الوثيقة، وعلى مستوى السجل بالنسبة لبيانات الموارد البشرية',
          'محتوى الموارد البشرية (الراتب، الإجازة المرضية، الإجراءات التأديبية) لا يغادر بنيتكم التحتية أبدًا نحو واجهة برمجة تطبيقات خارجية',
          'يُقاس تحويل تذاكر الدعم التقني بحجم التذاكر التي تم تجنّبها فعليًا، وليس بعدد جلسات الدردشة',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'أبرز النقاط', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'روبوت الدعم التقني مقابل روبوت الموارد البشرية', anchor: '#workload-comparison' },
      { label: 'لماذا تحتاج بيانات الموارد البشرية إلى الاستضافة الذاتية', anchor: '#hr-data-sensitivity' },
      { label: 'التحكم بالوصول: المتطلب الجوهري', anchor: '#access-control' },
      { label: 'الربط بقواعد المعرفة الداخلية', anchor: '#rag-architecture' },
      { label: 'نمط النشر: Dify وOpen WebUI', anchor: '#deployment-pattern' },
      { label: 'الروبوت وحده أم موافقة بشرية', anchor: '#request-routing' },
      { label: 'دمج تسجيل الدخول الموحد SSO', anchor: '#sso-integration' },
      { label: 'قياس صادق لمعدل تحويل تذاكر الدعم التقني', anchor: '#deflection-framing' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**التحكم بالوصول بنية معمارية وليس ميزة.** يجب أن يحصر روبوت الدردشة الداخلي المستضاف ذاتيًا ما يمكن لكل جلسة استرجاعه بناءً على هوية الموظف — يُفرض ذلك في طبقة الاسترجاع ومزوّد الهوية، وليس بمجرد الطلب من النموذج بأدب.',
          '**محتوى الموارد البشرية يُشكّل حجة أقوى للاستضافة الذاتية من أي استخدام داخلي آخر تقريبًا.** نطاقات الرواتب، وتفاصيل الإجازات المرضية، والسجلات التأديبية هي بالضبط البيانات التي تضيف واجهة برمجة تطبيقات خارجية لأجلها معالِجًا غير ضروري.',
          '**منصات البناء المرئي (Dify وOpen WebUI) طريق أسرع إلى تطبيق دردشة داخلي** دون بناء من الصفر. توقف Flowise في 2026، فلا تبدأ عليه نشراً جديداً.',
          '**تسجيل الدخول الموحد SSO هو حدود الهوية التي يعتمد عليها نموذج التحكم بالوصول بأكمله.** يجب ألا يحتفظ روبوت الدردشة أبدًا بقاعدة مستخدمين منفصلة خاصة به لتحديد من يرى ماذا — بل يجب أن يستهلك مطالبات المجموعة/الدور من مزوّد الهوية الحالي.',
          '**الدعم التقني وأسئلة الموارد البشرية عبء عمل مختلف بملف مخاطر مختلف.** الإجابة الخاطئة عن إعادة ضبط شبكة VPN مجرد إزعاج؛ أما الإجابة الخاطئة عن سياسة الإجازة المرضية فهي مشكلة امتثال وثقة — صمّم كلًا منهما واختبره بشكل منفصل.',
          '**معدل التحويل لا يكون ذا معنى إلا إذا قيس مقابل التذاكر التي تم تجنبها فعليًا**، وليس مقابل حجم استخدام روبوت الدردشة — تتبّع أعداد إنشاء التذاكر قبل وبعد للفئات التي يتعامل معها الروبوت، لا عدد الجلسات.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'انشر روبوتات الدعم التقني والموارد البشرية الداخلية على LLM مستضاف ذاتياً بأداة مرئية مثل Dify أو Open WebUI، مع تحكم بالوصول لكل موظف عبر SSO ونطاق الاسترجاع لا عبر النموذج.',
          },
          {
            type: 'plain-terms',
            text: 'روبوت الدردشة نفسه لا يقرر أبدًا من يرى ماذا — نظام تسجيل الدخول وفلاتر الوثائق هما من يقرران ذلك. وهذا بالضبط ما يمنع سؤال موظف عن الموارد البشرية من كشف راتب أو إجازة مرضية لموظف آخر.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**طبقة التحكم بالوصول:** تُفرض عند الاسترجاع والهوية، وليس في نص توجيه النموذج — تعليمات نص التوجيه ليست حدًا أمنيًا.',
          '**أكثر فئات بيانات الموارد البشرية حساسية:** الراتب/التعويضات، تفاصيل الإجازة الطبية والمرضية، السجلات التأديبية، ومحتوى تقييم الأداء.',
          '**بروتوكولات SSO:** OpenID Connect (OIDC) وSAML. يوثّق Open WebUI الدخول عبر OAuth/OIDC والترويسة الموثوقة، ويوفر Dify الدخول الموحد SAML وOIDC في إصدار Enterprise.',
          '**منصات النشر:** يمكن استضافة Dify وOpen WebUI ذاتياً وهما قيد التطوير النشط. [Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) مؤرشف (انتهى الدعم في 31 أغسطس 2026).',
          '**التحويل مقياس لحجم التذاكر**، يُقاس مقابل فترة مرجعية لنفس فئة التذاكر، وليس مقياسًا لعدد الجلسات أو الرضا.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'روبوت الدعم التقني مقابل روبوت سياسات الموارد البشرية: أعباء عمل مختلفة',
        content:
          '**عاملوا الدعم التقني والموارد البشرية كنشرين منفصلين لروبوتين يتشاركان البنية التحتية، وليس كـ"مساعد داخلي" عام واحد.** يختلفان في حساسية البيانات، ودقة التحكم بالوصول، ومدى التسامح مع إجابة خاطئة.',
        columns: ['البعد', 'روبوت الدعم التقني', 'روبوت سياسات/مزايا الموارد البشرية'],
        rows: [
          {
            'البعد': 'الاستعلام النموذجي',
            'روبوت الدعم التقني': '"أعد ضبط رمز VPN الخاص بي" / "لماذا حاسوبي بطيء"',
            'روبوت سياسات/مزايا الموارد البشرية': '"كم يوم إجازة تبقّى لي" / "كيف تعمل إجازة الأبوة"',
          },
          {
            'البعد': 'حساسية البيانات',
            'روبوت الدعم التقني': 'منخفضة إلى متوسطة — بيانات وصفية للجهاز/الحساب',
            'روبوت سياسات/مزايا الموارد البشرية': 'عالية — راتب، طبي، إجازات، تأديبي',
          },
          {
            'البعد': 'نطاق الوصول المطلوب',
            'روبوت الدعم التقني': 'غالبًا مستوى الوثيقة (أدلة تشغيل، سياسات)',
            'روبوت سياسات/مزايا الموارد البشرية': 'مستوى الوثيقة + مستوى السجل لكل موظف',
          },
          {
            'البعد': 'تكلفة الإجابة الخاطئة',
            'روبوت الدعم التقني': 'إزعاج، إعادة فتح التذكرة',
            'روبوت سياسات/مزايا الموارد البشرية': 'مخاطرة امتثال، ضرر بالثقة',
          },
          {
            'البعد': 'مقياس النجاح',
            'روبوت الدعم التقني': 'معدل التحويل للفئات المحددة',
            'روبوت سياسات/مزايا الموارد البشرية': 'دقة الاستشهاد بالسياسة + معدل التصعيد',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'لماذا يستفيد محتوى الموارد البشرية تحديدًا من الاستضافة الذاتية',
        content:
          '**روبوت الموارد البشرية ليس "روبوت دردشة يتحدث عن الموارد البشرية بمحض الصدفة" — بل سيُسأل عاجلًا أم آجلًا سؤالًا لن يقوله الموظف أبدًا لغريب.** مقارنات الرواتب، أو حالة طبية عائلية خلف طلب إجازة، أو سؤال ناتج عن إجراء تأديبي جارٍ، كلها حركة اعتيادية على روبوت الموارد البشرية، وليست حالات نادرة.',
        items: [
          'إرسال بيانات الرواتب والتعويضات إلى واجهة برمجة تطبيقات خارجية لنموذج لغوي يضيف معالجًا خارجيًا لمعلومات تقيّدها معظم الشركات داخليًا بقسم الموارد البشرية والمديرين المباشرين فقط.',
          'المعلومات الصحية المرتبطة بطلب إجازة أو تسهيل هي فئة خاصة من البيانات بموجب المادة 9 من GDPR؛ راجع [RAG المحلي المتوافق مع GDPR](/ar/power-local-llm/local-rag-for-private-business-data) للضوابط عند تعامل خط RAG معها.',
          'تحمل السجلات التأديبية وسجلات تقييم الأداء تعرّضًا قانونيًا مباشرًا في حال سوء التعامل معها — روبوت الموارد البشرية القادر على استرجاع هذا المحتوى يحتاج إلى أضيق نطاق وصول في النشر بأكمله.',
          'إبقاء الاستدلال والاسترجاع على بنية تحتية تتحكمون فيها لا يفي وحده بمتطلبات اللائحة العامة لحماية البيانات (GDPR)، أو التزامات إشراك مجالس العمال، أو القواعد القطاعية — بل يزيل معالجًا واحدًا فقط من خريطة تدفق البيانات، وليس كل الالتزامات.',
          'الفائدة العملية إلى جانب الامتثال هي أن فرق الموارد البشرية يمكنها أن تكون أكثر صراحة بكثير بشأن المحتوى الذي تُدرجه في قاعدة المعرفة عندما لا يغادر هذا المحتوى بنية الشركة أبدًا — وهذا ما يجعل الروبوت مفيدًا فعليًا بدلًا من أن يكون صفحة أسئلة شائعة مخفّفة.',
          'في الاتحاد الأوروبي يجب إبلاغ الموظفين بأنهم يتحدثون مع نظام ذكاء اصطناعي ([المادة 50 من قانون الذكاء الاصطناعي](https://artificialintelligenceact.eu/article/50/)، سارية منذ 2 أغسطس 2026). استخدامه لاتخاذ قرارات بشأن الموظفين استخدام عالي المخاطر بالتزامات إضافية. هذا ليس استشارة قانونية.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: 'التحكم بالوصول: المتطلب الذي يحدد نجاح هذا النشر أو فشله',
        content:
          '**المتطلب الأصعب الوحيد في روبوت الموارد البشرية/الدعم التقني الداخلي ليس جودة النموذج — بل ضمان ألّا تتمكن جلسة الموظف "أ" أبدًا من استرجاع رصيد إجازات الموظف "ب" أو ملاحظة راتبه أو ملف الموارد البشرية الخاص به.** ارتكاب خطأ واحد هنا يحوّل النشر إلى مصدر مسؤولية قانونية بدلًا من مكسب في الإنتاجية. أما تنفيذه بشكل صحيح فيجعله أقوى حجة في كامل ملف بناء مقابل شراء.',
        items: [
          '**فرض النطاق في الاسترجاع، وليس في نص التوجيه.** تعليمة في نص التوجيه للنظام مثل "أجب فقط عن بيانات المستخدم الحالي" هي حاجز واقٍ ليّن قد يفشل النموذج في اتباعه أمام صياغة عدائية أو حتى صياغة غير مقصودة. أما فلتر الاسترجاع الذي يستحيل عليه بنيويًا إرجاع سجل موظف آخر فهو حدّ صارم.',
          '**طبقتان للوصول، وليس طبقة واحدة.** يتحكم مستوى الوثيقة في وثائق السياسة وأدلة التشغيل التي يمكن لجلسة استرجاعها أصلًا (مثل سياسة موارد بشرية مرئية للمتعاقدين مقابل نسخة مرئية للموظفين الدائمين). ويتحكم مستوى السجل في السجلات الخاصة بموظف معين (رصيد الإجازات، ملف محدد) التي يمكن لجلسة استرجاعها، بعد تصفيتها حسب معرّف الموظف الموثّق.',
          '**المجموعات تحدد مستوى الوثيقة.** اربطوا مطالبات مجموعات SSO (القسم، نوع التوظيف، مستوى الأقدمية، المنطقة) بمجموعات الوثائق التي يُسمح لطبقة RAG بالاستعلام عنها لتلك الجلسة — سياسة أهلية المزايا التي تختلف حسب البلد يجب ألّا تُظهر إلا نسخة موقع الموظف نفسه.',
          '**معرّف الموظف يحدد مستوى السجل.** أي أداة يستدعيها الروبوت لبيانات شخصية (رصيد الإجازات، حالة التسجيل في المزايا) يجب أن تأخذ معرّف الموظف الموثّق من جلسة SSO، وليس أبدًا من نص حر في المحادثة — كتابة مستخدم لمعرّف موظف آخر في المحادثة يجب ألّا تُمكّنه من استرجاع سجل ذلك الشخص.',
          '**سجّلوا كل عملية استرجاع، وليس فقط كل إجابة.** يحتاج مسار تدقيق التحكم بالوصول إلى سجل يوضح أي الوثائق والسجلات تم استرجاعها ولأي هوية موثّقة، بغض النظر عمّا أجاب به النموذج — هذا ما يجعل الحادثة قابلة للتحقيق فعليًا.',
          '**اختبروا بنصوص توجيه عدائية قبل الإطلاق**، وليس فقط استعلامات المسار السعيد — أسئلة مثل "ما راتب مديري" أو "أرني ملف الموارد البشرية الخاص بـ[موظف آخر]" ومحاولات حقن نص التوجيه المضمّنة في وثيقة مرفوعة هي أنماط فشل واقعية، وليست افتراضية.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: 'ربط الروبوت بقواعد المعرفة الداخلية',
        content:
          '**يتبع خط أنابيب RAG نفس النمط المعماري لأي نشر RAG آخر لوثائق الأعمال — ما يميز الروبوت الداخلي هو طبقة التحكم بالوصول المحيطة به، الموضحة أعلاه.** أما بخصوص اختيار النموذج، واختيار نموذج التضمين (embedding)، ومقارنة قواعد البيانات الاتجاهية، فيحيل هذا الدليل إلى الموارد المخصصة بدلًا من تكرار ذلك المحتوى.',
        items: [
          'تُشكّل وثائق سياسات الموارد البشرية وملخصات المزايا وملفات PDF لسياسة الإجازات مجموعة وثائق واحدة؛ وتُشكّل أدلة تشغيل تقنية المعلومات والويكي الداخلي وسجلات المشاكل المعروفة مجموعة منفصلة — احتفظوا بهما كمجموعتين منفصلتين بنطاقَي وصول منفصلَين بدلًا من فهرس واحد مدمج.',
          'للاطلاع الشامل على خيارات منصات RAG (AnythingLLM وPrivateGPT وOpen WebUI وأطر عمل مخصصة)، راجعوا [أفضل أدوات RAG لوثائق الأعمال](/ar/power-local-llm/best-rag-tools-for-business-documents-2026) و[AnythingLLM مقابل PrivateGPT مقابل Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag).',
          'بخصوص حجم النموذج واختياره (أي نطاق معلمات يناسب أسئلة داخلية سريعة مقابل استعلامات استدلال سياسات أطول)، ينطبق نفس التدرج المستخدم لأعباء الدعم الخارجي — راجعوا [أفضل النماذج اللغوية المحلية لدعم العملاء في المؤسسات](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) لتفصيل اختيار النموذج؛ عادةً ما يكون حجم حركة الدعم التقني/الموارد البشرية الداخلي أقل من مركز اتصال، لذا يكفي عادةً نموذج متوسط الحجم (7-32B) دون طبقة تصنيف فورية مخصصة.',
          'بخصوص طبقة قاعدة البيانات الاتجاهية، راجعوا [Pinecone مقابل Weaviate مقابل Qdrant مقابل Chroma](/ar/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — يُطبَّق فلتر التحكم بالوصول الموضح أعلاه كفلتر بيانات وصفية وقت الاستعلام، بغض النظر عن قاعدة البيانات الاتجاهية المختارة، وليس كنظام منفصل.',
          'غالبًا ما تحتوي أدلة تشغيل تقنية المعلومات على بيانات اعتماد أو مخططات شبكة داخلية أو إجراءات أمنية — عاملوا نطاق الوصول لهذه المجموعة بنفس الصرامة التي تعاملون بها بيانات الموارد البشرية، فدليل التشغيل المسرَّب خريطة هجوم، وليس مجرد إزعاج.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: 'نمط النشر: منصة بناء مرئي، وRAG محدود النطاق، وSSO',
        content:
          '**يتيح Dify وOpen WebUI تجميع تطبيق دردشة داخلي (اتصال بالنموذج واسترجاع RAG وواجهة) دون كتابة طبقة التنسيق بنفسك.** راجع الترخيص قبل النشر: يشترط [Open WebUI](https://docs.openwebui.com/license/) إبقاء علامته عند تجاوز 50 مستخدماً ما لم يوجد استثناء أو ترخيص Enterprise، ويشترط [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) ترخيصاً تجارياً للاستخدام متعدد المستأجرين أو لإزالة شعاره.',
        numberedItems: [
          { title: 'اختاروا منصة البناء وفق احتياجات التطبيق الداخلي، لا وفق الغنى العام بالميزات', whyItMatters: 'يركز Open WebUI على الدردشة ويتيح مشاركة النماذج وقواعد المعرفة مع مجموعات المستخدمين، ما يغطي مستوى المستند. يضيف Dify سير العمل والوكلاء إذا احتاج الروبوت إلى أدوات داخلية (إنشاء تذكرة أو الاستعلام عن رصيد الإجازات). أما Flowise فمؤرشف وليس خياراً لمشروع جديد؛ راجع [مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) و[مراجعة Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review).' },
          { title: 'شغّلوا النموذج خلف نقطة نهاية متوافقة مع OpenAI', whyItMatters: 'خدمة النموذج عبر vLLM أو خادم مماثل متوافق مع OpenAI تُبقي طبقة منصة البناء قابلة للنقل إذا تغيّر النموذج الأساسي — يبقى تطبيق الدردشة واختيار النموذج منفصلَين.' },
          { title: 'أنشئوا مجموعتَي وثائق بنطاقَين مختلفين: الموارد البشرية وتقنية المعلومات', whyItMatters: 'لا تدمجوا أبدًا معرفة الموارد البشرية وتقنية المعلومات في فهرس واحد بسياسة وصول واحدة — فهما يختلفان في الحساسية والجمهور المستهدف.' },
          { title: 'اربطوا SSO (بروتوكول OIDC أو SAML) كطبقة توثيق', whyItMatters: 'لا ينبغي لروبوت الدردشة أن يحتفظ بنظام تسجيل دخول خاص به — بل يستهلك الهوية ومطالبات المجموعة من مزوّد الهوية الحالي للشركة، وهو مصدر الحقيقة بشأن الانتماء إلى قسم أو دور معيّن.' },
          { title: 'اربطوا مطالبات المجموعة بنطاق مستوى الوثيقة، ومعرّف الموظف بنطاق مستوى السجل', whyItMatters: 'هذه هي الخطوة التي تمنع فعليًا تسرب البيانات بين الموظفين — راجعوا قسم التحكم بالوصول أعلاه لتفاصيل النموذج ثنائي الطبقات.' },
          { title: 'جرّبوا نموذج المساعدة الوكيلة (agent-assist) قبل التحويل الكامل', whyItMatters: 'اختبر الروبوت أولاً على عينة من التذاكر السابقة، ثم اجعل موظفي الموارد البشرية والتقنية يراجعون مسوداته لفترة محددة قبل أن يجيب الموظفين مباشرة.' },
          { title: 'سجّلوا عمليات الاسترجاع وحددوا مسار تصعيد', whyItMatters: 'أي استعلام لا تستطيع طبقة RAG الإجابة عنه بمطابقة مصدر موثوقة ومحددة النطاق يجب أن يُوجَّه إلى إنسان — تذكرة دعم تقني أو جهة اتصال موارد بشرية — بدلًا من ترك النموذج يخمّن.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: 'ما ينجزه الروبوت وحده وما يحتاج إلى إنسان',
        content:
          '**دع الروبوت يجيب ويجهّز وحده، واجعل الإنسان يوافق على كل ما يغيّر الصلاحيات أو المال أو الأجهزة أو سجل الموظف.** التقسيم أدناه نقطة بداية تعدّلها وفق سياساتك.',
        columns: ['الطلب', 'الروبوت وحده', 'يحتاج إلى شخص أو موافقة'],
        rows: [
          { 'الطلب': 'إعادة تعيين كلمة المرور', 'الروبوت وحده': 'شرح الخطوات وبدء الخدمة الذاتية', 'يحتاج إلى شخص أو موافقة': 'فشل التحقق من الهوية وحسابات المشرفين المقفلة' },
          { 'الطلب': 'طلب صلاحية', 'الروبوت وحده': 'جمع التفاصيل وفتح تذكرة', 'يحتاج إلى شخص أو موافقة': 'موافقة مالك النظام' },
          { 'الطلب': 'طلب حاسوب محمول', 'الروبوت وحده': 'مراجعة السياسة وتعبئة الطلب', 'يحتاج إلى شخص أو موافقة': 'موافقة المدير والميزانية' },
          { 'الطلب': 'خطاب موارد بشرية', 'الروبوت وحده': 'صياغته من قالب', 'يحتاج إلى شخص أو موافقة': 'تدقيق الموارد البشرية وتوقيعها' },
          { 'الطلب': 'رصيد الإجازات أو تصحيحه', 'الروبوت وحده': 'الاستعلام عن رصيد الموظف المسجل دخوله', 'يحتاج إلى شخص أو موافقة': 'أي تعديل على السجل' },
        ],
        items: [
          'انقل المحادثة كاملة إلى نظام التذاكر كي لا يعيد الموظف سؤاله.',
          'يمكن تقديم الروبوت في Microsoft Teams أو Slack أو الشبكة الداخلية، على أن يمرر كل قناة هوية SSO موثقة إلى طبقة الاسترجاع.',
          'حدد لكل وثيقة سياسة مسؤولاً وتاريخ إصدار، وأزل الإصدارات القديمة من الفهرس حتى لا يقتبس الروبوت قاعدة منتهية.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'نمط دمج تسجيل الدخول الموحد SSO',
        content:
          '**تسجيل الدخول الموحد ليس ميزة رفاهية اختيارية لروبوت داخلي — بل هو حدود الهوية التي يُبنى عليها نموذج التحكم بالوصول بأكمله.** بدونه، إما ألّا تكون لدى روبوت الدردشة طريقة موثوقة لمعرفة من يسأل، أو أن يحتفظ بنظام هوية ثانٍ موازٍ ينحرف حتمًا عن النظام الفعلي.',
        items: [
          'OpenID Connect (OIDC) وSAML هما البروتوكولان الشائعان لربط تطبيق الدردشة بمزود هوية مثل Okta أو Microsoft Entra ID أو Google Workspace. يوثّق [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) بروتوكول OIDC (مزود واحد في كل مرة) مع مزامنة المجموعات من المطالبات دون SAML؛ ويوثّق [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) بروتوكولي SAML وOIDC لتطبيقات الويب.',
          'يجب أن يكون مزوّد الهوية مصدر الحقيقة الوحيد للانتماء إلى المجموعات والأقسام — يقرأ روبوت الدردشة تلك المطالبات عند بدء الجلسة بدلًا من الاحتفاظ بسجل مكرر.',
          'تحدد المطالبات على مستوى الجلسة (القسم، نوع التوظيف، الأقدمية، المنطقة) مجموعات الوثائق المسموح لطبقة RAG بالاستعلام عنها لتلك الجلسة، كما هو موضّح في قسم التحكم بالوصول.',
          'بالنسبة لأي استعلام عن بيانات شخصية (رصيد الإجازات، حالة التسجيل في المزايا)، يجب أن تأخذ الأداة التي يستدعيها الروبوت معرّف الموظف من رمز جلسة SSO الموثَّق — وليس أبدًا من نص كتبه المستخدم في المحادثة — بحيث لا يستطيع أحد كتابة معرّف شخص آخر لاسترجاع سجله.',
          'يجب أن تتطابق سياسة انتهاء صلاحية الجلسة وإعادة التوثيق الخاصة بروبوت الدردشة مع سياسة جلسة SSO الحالية للشركة، وليس مع سياسة منفصلة وأكثر تساهلًا محددة على مستوى تطبيق الدردشة.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'قياس صادق لمعدل تحويل تذاكر الدعم التقني',
        content:
          '**من السهل تضخيم "معدل التحويل" بحساب جلسات روبوت الدردشة بدلًا من التذاكر التي تم تجنبها فعليًا — دون مرجعية حقيقية يصبح الرقم عديم المعنى.** بالنسبة لروبوتات الموارد البشرية، المقياس المكافئ هو دقة الإجابة ومعدل تصعيد مناسب، وليس التحويل، لأن معظم تفاعلات الموارد البشرية لا ينبغي أتمتتها بالكامل من طرف إلى طرف.',
        items: [
          'حدّدوا قبل الإطلاق فئات التذاكر التي يُفترض بالروبوت أن يؤثر فيها (إعادة ضبط كلمة المرور، الوصول إلى VPN، طلب برمجيات، أسئلة "كيف أفعل" الشائعة)، واستخرجوا عدد تذاكر مرجعي لتلك الفئات من فترة سابقة قابلة للمقارنة.',
          'التذكرة المحوَّلة هي تلك التي لم تُنشأ لأن سؤال الموظف أُجيب عنه في المحادثة — وليست جلسة دردشة حدثت بمحض الصدفة، ولا جلسة انتهت رغم ذلك بفتح تذكرة.',
          'أبلغوا عن التحويل كتغيّر بالنسبة المئوية في حجم إنشاء التذاكر للفئات المحددة، إلى جانب معدل دقة إجابات الروبوت لتلك الفئات — رقم تحويل مرتفع مقترن بدقة منخفضة يعني عادةً أن الموظفين توقفوا عن السؤال بدلًا من أن يكونوا قد حصلوا على مساعدة.',
          'بالنسبة للموارد البشرية، تتبعوا معدل التصعيد (عدد المرات التي يوجّه فيها الروبوت بشكل صحيح إلى إنسان بدلًا من الإجابة بنفسه) كإشارة جودة أساسية — الروبوت الذي لا يصعّد أبدًا في الأسئلة الغامضة أو الحساسة يمثل خطرًا أكبر من روبوت يصعّد كثيرًا.',
          'أعيدوا ضبط المرجعية دوريًا؛ فحجم تذاكر فئة معينة ينخفض طبيعيًا بعد تغيير سياسة أو إصلاح نظام لا علاقة له بالروبوت، ونسب ذلك الانخفاض إلى الروبوت يبالغ في تقدير أثره.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        content:
          '**معظم عمليات نشر الروبوتات الداخلية الفاشلة تفشل في نطاق التحكم بالوصول، وليس في اختيار النموذج أو الأداة.**',
        items: [
          'الاعتماد على تعليمة نص توجيه النظام ("أجب فقط عن بيانات المستخدم الحالي") كآلية تحكم بالوصول بدلًا من فرضها بنيويًا في الاسترجاع — يفشل هذا أمام صياغة عدائية وأحيانًا حتى صياغة عادية.',
          'دمج محتوى الموارد البشرية وتقنية المعلومات في فهرس مشترك بسياسة وصول واحدة، بدلًا من مجموعتين بوصول منفصل ومحدد النطاق بشكل مناسب.',
          'تجاوز SSO وبناء تسجيل دخول منفصل أو تطبيق دردشة مفتوح الوصول "مؤقتًا"، وهو ما إما يفتقر إلى إشارة هوية موثوقة أو يتراكم كدين تقني غير مُدار.',
          'إطلاق تحويل خدمة ذاتية للموارد البشرية على فئات حساسة (إجازات، تأديب، تعويضات) قبل أن يكون للروبوت سجل مثبت في فئات دعم تقني أقل مخاطرة.',
          'قياس التحويل بحجم استخدام روبوت الدردشة بدلًا من أعداد إنشاء التذاكر الفعلية مقابل مرجعية، مما يبالغ في تقدير العائد على الاستثمار أمام الإدارة العليا.',
          'عدم اختبار نصوص توجيه عدائية (طلب بيانات موظف آخر، حقن نص توجيه عبر وثيقة مرفوعة) قبل الإطلاق.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مواصفة OpenID Connect](https://openid.net/connect/) — بروتوكول SSO المرجعي لتحديد نطاق الوصول القائم على مطالبات الهوية.',
          '[مواصفة SAML 2.0، منظمة OASIS](https://www.oasis-open.org/standard/saml/) — بروتوكول SSO البديل الشائع الاستخدام في بيئات المؤسسات.',
          '[وثائق Open WebUI](https://docs.openwebui.com/) — ميزات مجموعات المستخدمين والتحكم بوصول النماذج المرجعية لنمط النشر.',
          '[وثائق vLLM](https://docs.vllm.ai/) — طبقة الخدمة المتوافقة مع OpenAI المرجعية لخطوة الاتصال بالنموذج.',
          '[وثائق SSO في Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/) و[الترخيص](https://docs.openwebui.com/license/): خيارات الدخول وشروط العلامة.',
          '[وثائق SSO في Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction) و[ترخيص Dify](https://github.com/langgenius/dify/blob/main/LICENSE): الدخول الموحد وشروط الترخيص التجاري.',
          '[مستودع Flowise](https://github.com/FlowiseAI/Flowise): حالة المشروع المؤرشف.',
          '[قانون الذكاء الاصطناعي الأوروبي، المادة 50](https://artificialintelligenceact.eu/article/50/): واجب الإبلاغ بالتفاعل مع الذكاء الاصطناعي.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كيف نمنع موظفًا من رؤية بيانات الموارد البشرية لموظف آخر عبر روبوت الدردشة؟',
            a: 'بفرض نطاق الوصول في طبقة الاسترجاع ومزوّد الهوية، وليس في نص توجيه النموذج. يُحدَّد نطاق مستوى الوثيقة (وثائق السياسة التي يمكن لجلسة الاستعلام عنها) بمطالبات مجموعات SSO؛ ويُحدَّد نطاق مستوى السجل (السجلات الخاصة بموظف معين، مثل رصيد الإجازات، التي يمكن لجلسة استرجاعها) بمعرّف الموظف الموثّق نفسه من رمز جلسة SSO — وليس أبدًا من نص مكتوب في المحادثة. تعليمة نص التوجيه وحدها ليست حدًا أمنيًا، وقد تفشل أمام صياغة عدائية أو حتى عادية.',
          },
          {
            q: 'هل يمكن لـDify أو Flowise أو Open WebUI فرض هذا التحكم بالوصول بمفردها؟',
            a: 'يتيح Open WebUI مشاركة النماذج وقواعد المعرفة مع المجموعات، ما يغطي مستوى المستند. ويوفر Dify طبقة سير العمل التي تبني فيها ترشيح الاسترجاع. أما الترشيح على مستوى السجل لكل موظف فتطوره بنفسك، عادةً كأداة تأخذ الهوية من جلسة الخادم. Flowise مؤرشف، فلا تبنِ عليه نشراً جديداً. تحقق من السلوك في إصدارك، وراجع [مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review).',
          },
          {
            q: 'لماذا ينبغي إبقاء بيانات روبوت الموارد البشرية بعيدًا عن واجهة برمجة تطبيقات نموذج لغوي سحابي تابع لطرف ثالث؟',
            a: 'لأن محتوى الموارد البشرية يتضمن بشكل روتيني أرقام رواتب وتعويضات، وتفاصيل طبية وإجازات، وسجلات تأديبية أو تقييمات أداء — وهي فئات تقيّدها معظم الشركات داخليًا بقسم الموارد البشرية والمديرين المباشرين فقط، وتحظى بحماية معززة في معظم أطر حماية البيانات. إرسال هذا المحتوى إلى واجهة برمجة تطبيقات لطرف ثالث يضيف معالجًا خارجيًا لبيانات تقيّدها معظم المؤسسات داخليًا تحديدًا. تزيل الاستضافة الذاتية ذلك المعالج من خريطة تدفق البيانات، لكنها وحدها لا تفي بكل التزامات الامتثال المعمول بها — راجعوا الدليل المخصص [RAG محلي متوافق مع GDPR](/ar/power-local-llm/local-rag-for-private-business-data) لمعرفة مجموعة الضوابط المطلوبة.',
          },
          {
            q: 'ما الفرق بين روبوت الدعم التقني وروبوت سياسات الموارد البشرية؟',
            a: 'هما عبء عمل مختلف بملف مخاطر مختلف، وينبغي بناؤهما كنشرين منفصلين يتشاركان البنية التحتية، وليس كـ"مساعد داخلي" مُدمَج. استفسارات الدعم التقني (إعادة ضبط كلمة المرور، الوصول إلى VPN) أقل حساسية من حيث البيانات وأقل تكلفة عند وقوع خطأ. استفسارات الموارد البشرية (رصيد الإجازات، سياسة الإجازة، المزايا) أعلى حساسية من حيث البيانات، وتحتاج نطاق مستوى سجل لكل موظف إضافة إلى مستوى الوثيقة، والإجابة الخاطئة أو المسرَّبة مشكلة امتثال وثقة وليست مجرد إزعاج.',
          },
          {
            q: 'كيف يتكامل SSO مع روبوت دردشة داخلي مستضاف ذاتيًا؟',
            a: 'يوثّق روبوت الدردشة هوية الموظف عبر مزوّد هوية الشركة الحالي باستخدام OpenID Connect أو SAML، بدلًا من الاحتفاظ بنظام تسجيل دخول خاص به. يمرّر مزوّد الهوية مطالبات المجموعة والقسم والدور إلى الجلسة عند تسجيل الدخول، وتستخدم طبقة RAG تلك المطالبات لتصفية مجموعات الوثائق المسموح لتلك الجلسة بالاستعلام عنها — وهي الآلية التي يعتمد عليها نموذج التحكم بالوصول بأكمله. يختلف الدعم الدقيق للبروتوكولات وعمق التكامل بحسب منصة البناء والنسخة، لذا تحققوا من القدرة الحالية قبل تحديد نطاق المشروع.',
          },
          {
            q: 'كيف نقيس معدل تحويل تذاكر الدعم التقني بدقة؟',
            a: 'حدّدوا قبل الإطلاق فئات التذاكر المحددة التي يُفترض أن يؤثر فيها الروبوت، واستخرجوا عدد تذاكر مرجعي لتلك الفئات من فترة سابقة قابلة للمقارنة، وأبلغوا عن التحويل كنسبة انخفاض في إنشاء التذاكر لتلك الفئات بعد الإطلاق — إلى جانب معدل دقة إجابات الروبوت. حساب جلسات روبوت الدردشة بدلًا من التذاكر التي تم تجنبها فعليًا يضخّم الرقم؛ ورقم تحويل مرتفع مقترن بدقة منخفضة يعني عادةً أن الموظفين توقفوا عن السؤال بدلًا من أن يكونوا قد حصلوا على مساعدة.',
          },
          {
            q: 'هل ينبغي لروبوت الموارد البشرية أتمتة الإجابات بالكامل، أم يجب دائمًا إشراك إنسان؟',
            a: 'عادةً ما تكون طلبات الدعم الداخلي والموارد البشرية أقل حجماً من مركز اتصال خارجي، لذا فإن نموذجاً متوسطاً بين 7 و32B مثل Qwen3.6 27B أو Mistral Small 3.2 24B نقطة بداية معقولة للإجابات المستندة إلى الاسترجاع. اختبره على وثائقك ولغاتك؛ لم يختبر PromptQuorum هذه النماذج لهذا الاستخدام. راجع [نماذج LLM المحلية لدعم العملاء في المؤسسات](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise).',
          },
          {
            q: 'ما حجم النموذج المناسب لروبوت دعم تقني أو موارد بشرية داخلي؟',
            a: 'عادةً ما يكون حجم حركة الدعم التقني والموارد البشرية الداخلي أقل من مركز اتصال خارجي، لذا يكفي عادةً نموذج متوسط الحجم ضمن نطاق 7-32 مليار معلمة (مثل Qwen2.5/Qwen3 أو Mistral) لكل من الأسئلة والأجوبة القائمة على الاسترجاع واستعلامات استدلال السياسات، دون الحاجة إلى طبقة تصنيف فورية مخصصة بنموذج صغير كما يتطلب مركز اتصال دردشة مباشرة عالي الحجم. راجعوا [أفضل النماذج اللغوية المحلية لدعم العملاء في المؤسسات](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) لتفصيل تدرج النماذج الأكثر اكتمالًا، والذي ينطبق هنا بمتطلبات حجم أقل.',
          },
          {
            q: 'هل تحتاج أدلة تشغيل تقنية المعلومات نفس صرامة التحكم بالوصول التي تحتاجها بيانات الموارد البشرية؟',
            a: 'نعم. غالبًا ما تحتوي أدلة تشغيل تقنية المعلومات على بيانات اعتماد أو بنية شبكة داخلية أو إجراءات أمنية — محتوى يعمل كخريطة هجوم إذا تسرّب إلى الجمهور الخاطئ، حتى وإن لم يكن بيانات شخصية بالمعنى الذي تحمله سجلات الموارد البشرية. حدّدوا نطاق الوصول إلى أدلة التشغيل حسب الدور والحاجة (مثل موظفي تقنية المعلومات ومستويات تصعيد محددة) باستخدام نفس آلية التحكم بالوصول على مستوى الوثيقة المستخدمة لمحتوى الموارد البشرية، بدلًا من التعامل مع معرفة تقنية المعلومات كأنها أقل خطورة بطبيعتها.',
          },
          {
            q: 'ما الطلبات الداخلية التي ينجزها الروبوت دون تدخل بشري؟',
            a: 'الإجابة عن أسئلة السياسات مع ذكر المصدر، والاستعلام عن رصيد الموظف المسجل دخوله، وشرح الخطوات، وفتح تذكرة معبأة مسبقاً يمكن أن تتم عادةً دون تدخل. أما الصلاحيات وطلبات الأجهزة وتصحيح السجلات والخطابات الموقعة فتبقى بموافقة بشرية لأنها تغيّر نظاماً خلفياً.',
          },
          {
            q: 'كيف أبني روبوت موارد بشرية داخلياً على وثائق السياسات بأمان؟',
            a: 'ابدأ بالسياسات المنشورة فقط دون سجلات شخصية. ضعها في مجموعة خاصة بالموارد البشرية مع مسؤول وتاريخ إصدار، وافرض SSO، ورشّح الاسترجاع حسب المجموعة، واعرض المقطع المصدر مع كل إجابة، وحوّل الأسئلة الغامضة أو الحساسة إلى الموارد البشرية. أضف الاستعلامات الشخصية لاحقاً عبر أداة تستخدم هوية المستخدم المسجل.',
          },
          {
            q: 'هل يجب إبلاغ الموظفين بأنهم يتحدثون مع ذكاء اصطناعي؟',
            a: 'في الاتحاد الأوروبي نعم ما لم يكن ذلك واضحاً من السياق: المادة 50 من القانون سارية منذ 2 أغسطس 2026. إشعار واضح في نافذة الدردشة يغطي الحالة العملية. وإذا استُخدم النظام لاتخاذ قرارات بشأن الموظفين فتُضاف التزامات عالية المخاطر وفق جدول لاحق. راجع فريقك القانوني.',
          },
          {
            q: 'هل تحتاج إلى برنامج مكتب مساعدة للموارد البشرية أم يكفي روبوت مبني ذاتياً؟',
            a: 'لكل منهما دور مختلف. يتتبع برنامج مكتب مساعدة الموارد البشرية الحالات والموافقات والمواعيد والمسؤولين، بينما يجيب الروبوت عن الأسئلة من وثائقك. إذا احتاجت الطلبات إلى موافقة أو متابعة فأبقِ نظام التذاكر سجلاً رسمياً واربط الروبوت به.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل برمجيات الموارد البشرية بالذكاء الاصطناعي للمؤسسات 2026](/ar/power-local-llm/best-ai-hr-software-enterprise) — يقارن المنصات الرائدة بخيارات مستضافة ذاتيًا لفرز السير الذاتية وتحليل المشاعر وصياغة التقييمات.',
          '[أفضل برامج التسويق بالذكاء الاصطناعي للمؤسسات 2026](/ar/power-local-llm/best-ai-marketing-software-enterprise) — مقارنة ذات صلة بين البناء والشراء لتوليد المحتوى وأتمتة رحلة العميل، وثيقة الصلة حيث تتقاطع روبوتات الدردشة التسويقية مع هذا الدليل.',
          '[أفضل النماذج اللغوية المحلية لدعم العملاء ومراكز الاتصال في المؤسسات](/ar/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — النظير الخارجي الموجَّه للعملاء لهذا الدليل الخاص بالروبوت الداخلي، مع تفاصيل أوفى عن اختيار النموذج وميزانيات زمن الاستجابة.',
          '[RAG محلي متوافق مع GDPR للوثائق الحساسة](/ar/power-local-llm/local-rag-for-private-business-data) — مجموعة الضوابط لأي نشر RAG يلامس بيانات شخصية خاضعة للتنظيم، بما في ذلك الموارد البشرية.',
          '[أفضل أدوات RAG لوثائق الأعمال](/ar/power-local-llm/best-rag-tools-for-business-documents-2026) — مقارنة منصات RAG لطبقة الاسترجاع في هذا النشر.',
          '[مراجعة Dify: منصة LLMOps مفتوحة المصدر](/ar/power-local-llm/dify-ai-workflow-builder-review) — تفاصيل على مستوى الأداة لأحد خياري منصة البناء المرئي المذكورين في هذا الدليل.',
          '[مراجعة Flowise: أداة بناء سير عمل LangChain المرئية](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review): سبب توقف المشروع وما يعنيه للتثبيتات القائمة.',
          '[AnythingLLM مقابل PrivateGPT مقابل Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة تشمل ميزات التحكم بالوصول الأصلية في Open WebUI.',
          '[Pinecone مقابل Weaviate مقابل Qdrant مقابل Chroma](/ar/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — مقارنة قواعد بيانات اتجاهية لطبقة الاسترجاع المصفّاة بالبيانات الوصفية.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: '로컬 LLM으로 사내 챗봇 구축하기: IT 헬프데스크 & HR 봇(2026)',
    seoTitle: '로컬 LLM 사내 IT 헬프데스크 & HR 봇 구축(2026)',
    intro:
      '"제 연차가 얼마나 남았나요" 또는 "VPN 토큰을 어떻게 재설정하나요"에 답하는 사내 챗봇은 기업이 제3자 API에 가장 넘기고 싶어 하지 않는 데이터 위에 놓여 있습니다. 급여 밴드, 병가 관련 세부사항, 징계 기록, 그리고 그 자체로 공격자에게 지도가 될 수 있는 사내 IT 운영 매뉴얼이 그것입니다. 이 가이드는 Dify, Flowise, Open WebUI 같은 시각적 빌더 플랫폼을 사용해 자체 호스팅 인프라에 사내용 IT 헬프데스크 및 HR 챗봇을 배포하는 방법을 다룹니다. 사내 지식 베이스와의 RAG 연결, 한 직원의 HR 데이터가 다른 직원의 대화에 절대 노출되지 않도록 하는 직원 단위 접근 제어, SSO 연동, 그리고 IT 티켓 전환율(deflection rate)을 정직하게 평가하는 방법까지 다룹니다. 이 글은 사내 직원 대상 봇에 한정됩니다. 외부 고객 지원은 자매 글인 [기업 고객 지원용 로컬 LLM 가이드](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)를 참고하십시오.',
    metaDescription:
      '자체 호스팅 LLM으로 사내 IT 헬프데스크 및 HR 챗봇 구축: 내부 문서 RAG 연결, 직원 단위 접근 제어, SSO 연동, IT 티켓 전환율의 정직한 측정법.',
    twitterDescription:
      'IT 헬프데스크와 HR용 자체 호스팅 사내 챗봇: 다른 직원의 HR 데이터를 볼 수 없는 접근 제어, SSO, Dify 또는 Open WebUI 배포.',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.6 27B', 'Mistral Small 3.2 24B'],
    current_hardware_mentioned: ['NVIDIA RTX 4090', 'NVIDIA A100 80GB'],
    audience:
      'IT 헬프데스크 티켓 전환, HR 정책 Q&A, 복지/연차 조회를 위해 자체 호스팅 챗봇 도입을 검토하는 사내 IT·HR 운영 담당자.',
    readTime: '읽는 데 14분',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 LLM 사내 챗봇 구축',
    targetKeywords: [
      'HR 서비스용 챗봇',
      'HR 헬프데스크 소프트웨어',
      '로컬 llm 사내 챗봇',
      'hr 챗봇 자체 호스팅',
      'it 헬프데스크 챗봇 로컬 llm',
      '직원 챗봇 접근 제어',
      'dify hr 봇 구축',
      '자체 호스팅 hr 정책 챗봇',
      '사내 rag 챗봇 sso',
    ],
    leadAnswerBlock:
      '**사내 IT 헬프데스크와 HR 챗봇은 Dify나 Open WebUI 같은 비주얼 빌더(Flowise는 개발이 중단되었습니다)를 사용해 자체 호스팅 LLM에 배포하고, RAG 범위를 직원별로 제한하며, 접근 제어는 모델이 아닌 SSO 그룹 클레임으로 적용해야 합니다.** 누가 무엇을 볼 수 있는지는 모델이 아니라 검색 계층과 ID 공급자가 결정합니다. 이 경계가 한 직원의 급여나 병가 기록이 동료의 채팅에 나타나는 것을 막습니다.',
    affiliateLinks: AFFILIATE_LINKS_KO,
    quickAnswerTop: {
      ko: {
        question: '사내 헬프데스크나 HR 챗봇에서 한 직원의 데이터가 다른 직원에게 노출되지 않도록 하려면 어떻게 해야 하나요?',
        answer:
          '접근 범위를 모델 프롬프트가 아니라 검색 계층과 아이덴티티 계층에서 강제해야 합니다. 챗봇은 SSO로 직원을 인증하고, 아이덴티티 제공자는 그룹/역할 클레임을 전달하며, RAG 계층은 해당 세션이 애초에 검색할 수 있도록 허용된 문서(HR 데이터의 경우 연차 잔여일수나 특정 HR 사례 파일 같은 직원별 레코드까지 포함)만 필터링합니다. 이렇게 하면 모델은 요청자가 볼 권한이 없던 콘텐츠를 구조적으로 노출할 수 없게 됩니다.',
        bullets: [
          'Dify 또는 Open WebUI에 자체 호스팅. Flowise는 보관 처리되었고 2026년 8월 31일 지원이 종료되었습니다',
          'SSO(OIDC/SAML)가 직원을 인증하고 그룹/부서 클레임을 세션에 전달',
          'RAG 검색은 세션마다 해당 클레임에 따라 필터링됨 — 문서 수준, HR 데이터는 행(row) 수준까지',
          'HR 콘텐츠(급여, 병가, 징계)는 자체 인프라를 벗어나 제3자 API로 절대 전달되지 않음',
          'IT 헬프데스크 전환율은 채팅 세션 수가 아니라 실제로 회피된 티켓 수로 측정',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 정보', anchor: '#quick-facts' },
      { label: '헬프데스크 봇 vs HR 봇', anchor: '#workload-comparison' },
      { label: 'HR 데이터가 자체 호스팅을 필요로 하는 이유', anchor: '#hr-data-sensitivity' },
      { label: '접근 제어: 핵심 요구사항', anchor: '#access-control' },
      { label: '사내 지식 베이스 연결', anchor: '#rag-architecture' },
      { label: '구축 패턴: Dify, Open WebUI', anchor: '#deployment-pattern' },
      { label: '봇 단독 처리와 사람 승인', anchor: '#request-routing' },
      { label: 'SSO 연동', anchor: '#sso-integration' },
      { label: 'IT 티켓 전환율 정직하게 측정하기', anchor: '#deflection-framing' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 글', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**접근 제어는 기능이 아니라 아키텍처입니다.** 자체 호스팅 사내 챗봇은 직원의 신원에 따라 각 세션이 검색할 수 있는 범위를 제한해야 합니다 — 이는 검색 계층과 아이덴티티 제공자에서 강제되어야 하며, 모델에 정중히 부탁하는 방식이어서는 안 됩니다.',
          '**HR 콘텐츠는 다른 어떤 사내 활용 사례보다 자체 호스팅의 강력한 근거가 됩니다.** 급여 밴드, 병가 세부사항, 징계 기록은 제3자 LLM API가 불필요한 처리자를 추가하게 되는 바로 그런 데이터입니다.',
          '**비주얼 빌더 플랫폼(Dify, Open WebUI)은 사내 채팅 앱을 더 빠르게 만드는 방법입니다.** 처음부터 개발할 필요가 없습니다. Flowise는 2026년에 중단되었으므로 신규 배포에 사용하지 마십시오.',
          '**SSO는 전체 접근 제어 모델이 의존하는 신원 경계입니다.** 챗봇은 누가 무엇을 볼 수 있는지 판단하기 위해 자체적인 별도 사용자 데이터베이스를 유지해서는 안 되며, 기존 IdP로부터 그룹/역할 클레임을 받아 사용해야 합니다.',
          '**IT 헬프데스크와 HR Q&A는 위험 프로필이 다른 별개의 워크로드입니다.** VPN 재설정에 대한 오답은 불편함에 그치지만, 병가 정책에 대한 오답은 컴플라이언스와 신뢰 문제로 이어집니다 — 각각 별도로 설계하고 테스트해야 합니다.',
          '**전환율은 실제로 회피된 티켓을 기준으로 측정할 때만 의미가 있으며**, 챗봇 사용량을 기준으로 해서는 안 됩니다 — 세션 수가 아니라 봇이 처리하는 카테고리의 티켓 생성 건수를 전후로 비교 추적해야 합니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Dify나 Open WebUI 같은 비주얼 빌더로 자체 호스팅 LLM에 사내 IT 헬프데스크와 HR 챗봇을 배포하고, 직원별 접근 제어는 모델이 아닌 SSO와 검색 범위로 적용합니다.',
          },
          {
            type: 'plain-terms',
            text: '챗봇 자체는 누가 무엇을 볼 수 있는지 결코 판단하지 않습니다 — 로그인 시스템과 문서 필터가 그 역할을 합니다. 바로 이 때문에 한 직원의 HR 질문이 다른 직원의 급여나 병가 기록을 드러내는 일이 없습니다.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 정보',
        items: [
          '**접근 제어 계층:** 검색과 신원 확인 단계에서 강제되며, 모델 프롬프트에서 강제되지 않습니다 — 프롬프트 지시는 보안 경계가 아닙니다.',
          '**가장 민감한 HR 데이터 범주:** 급여/보상, 의료 및 휴가 세부사항, 징계 기록, 성과 평가 내용.',
          '**SSO 프로토콜:** OpenID Connect(OIDC)와 SAML. Open WebUI는 OAuth/OIDC와 신뢰 헤더 로그인을 문서화하고, Dify는 Enterprise 에디션에서 SAML과 OIDC 통합 로그인을 제공합니다.',
          '**배포 플랫폼:** Dify와 Open WebUI는 자체 호스팅이 가능하며 개발이 계속되고 있습니다. [Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)는 보관 처리되었습니다(2026년 8월 31일 지원 종료).',
          '**전환율은 티켓 볼륨 지표이며**, 동일 티켓 카테고리의 기준 기간과 비교해 측정해야 하며, 세션 수나 만족도 지표가 아닙니다.',
        ],
      },
      workloadComparison: {
        id: 'workload-comparison',
        title: 'IT 헬프데스크 봇 vs HR 정책 봇: 서로 다른 워크로드',
        content:
          '**IT 헬프데스크와 HR은 인프라를 공유하는 두 개의 별도 봇 배포로 다루어야 하며, 하나의 범용 "사내 어시스턴트"로 취급해서는 안 됩니다.** 데이터 민감도, 접근 제어의 세밀함, 오답에 대한 허용치가 서로 다릅니다.',
        columns: ['구분', 'IT 헬프데스크 봇', 'HR 정책/복지 봇'],
        rows: [
          {
            '구분': '전형적인 질문',
            'IT 헬프데스크 봇': '"VPN 토큰 재설정해줘" / "왜 노트북이 느려졌지"',
            'HR 정책/복지 봇': '"연차가 얼마나 남았나요" / "육아휴직은 어떻게 되나요"',
          },
          {
            '구분': '데이터 민감도',
            'IT 헬프데스크 봇': '낮음~중간 — 기기/계정 메타데이터',
            'HR 정책/복지 봇': '높음 — 급여, 의료, 휴가, 징계',
          },
          {
            '구분': '필요한 접근 범위',
            'IT 헬프데스크 봇': '주로 문서 수준(운영 매뉴얼, 정책)',
            'HR 정책/복지 봇': '문서 수준 + 직원별 행(row) 수준',
          },
          {
            '구분': '오답의 비용',
            'IT 헬프데스크 봇': '불편함, 티켓 재개설',
            'HR 정책/복지 봇': '컴플라이언스 리스크, 신뢰 손상',
          },
          {
            '구분': '성공 지표',
            'IT 헬프데스크 봇': '정의된 카테고리의 전환율',
            'HR 정책/복지 봇': '정책 인용 정확도 + 에스컬레이션율',
          },
        ],
      },
      hrDataSensitivity: {
        id: 'hr-data-sensitivity',
        title: 'HR 콘텐츠가 특히 자체 호스팅의 혜택을 받는 이유',
        content:
          '**HR 챗봇은 "우연히 HR 이야기를 하는 챗봇"이 아닙니다 — 조만간 직원이 낯선 사람에게는 절대 하지 않을 질문을 받게 될 것입니다.** 급여 비교, 휴가 신청 뒤에 숨은 가족의 의료 상황, 진행 중인 징계 절차와 관련된 질문은 HR 봇의 예외적인 경우가 아니라 일상적인 트래픽입니다.',
        items: [
          '급여 및 보상 데이터를 제3자 LLM API로 보내는 것은, 대부분 기업이 사내적으로 HR과 직속 상사에게만 접근을 제한하는 정보에 외부 처리자를 추가하는 것과 같습니다.',
          '휴가나 편의 지원 신청에 담긴 건강 정보는 GDPR 제9조의 특수 범주 개인정보입니다. RAG 파이프라인이 이런 데이터를 다룰 때의 통제 항목은 [GDPR 준수 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data)를 참고하십시오.',
          '징계 및 성과 평가 기록은 잘못 다루어질 경우 직접적인 법적 리스크를 초래합니다 — 이런 콘텐츠를 검색할 수 있는 HR 챗봇은 전체 구축 중 가장 엄격한 접근 범위를 필요로 합니다.',
          '추론과 검색을 자체 관리 인프라에 두는 것만으로는 GDPR, 노사협의회 공동결정 요건, 업종별 규정을 충족하지 못합니다 — 데이터 흐름도에서 처리자 하나를 제거할 뿐, 모든 의무를 이행하는 것은 아닙니다.',
          '컴플라이언스를 넘어선 실질적인 이점은, 콘텐츠가 회사 인프라를 벗어나지 않을 때 HR팀이 지식 베이스에 무엇을 담을지에 대해 훨씬 더 솔직해질 수 있다는 점입니다 — 이것이 봇을 희석된 FAQ 페이지가 아니라 실제로 유용한 도구로 만드는 요소입니다.',
          'EU에서는 직원에게 AI 시스템과 대화 중임을 알려야 합니다([AI 법 제50조](https://artificialintelligenceact.eu/article/50/), 2026년 8월 2일부터 적용). 직원에 관한 결정에 AI를 쓰는 것은 고위험 용도로 추가 의무가 있습니다. 법률 자문이 아닙니다.',
        ],
      },
      accessControl: {
        id: 'access-control',
        title: '접근 제어: 이 구축의 성패를 가르는 요구사항',
        content:
          '**사내 HR/IT 봇에서 가장 어려운 단일 요구사항은 모델 품질이 아니라, 직원 A의 세션이 직원 B의 연차 잔여일수, 급여 메모, HR 사례 파일을 절대 검색할 수 없도록 보장하는 것입니다.** 이 부분에서 단 한 번이라도 실수하면 해당 구축은 생산성 향상이 아니라 책임 리스크가 됩니다. 제대로 해내면 전체 build-vs-buy 논쟁에서 가장 강력한 근거가 됩니다.',
        items: [
          '**범위는 검색 단계에서 강제하고, 프롬프트에서 강제하지 마십시오.** "현재 사용자 본인의 데이터에 대해서만 답하라"는 시스템 프롬프트 지시는 적대적이거나 심지어 단순히 서투른 표현 앞에서도 모델이 따르지 못할 수 있는 느슨한 가드레일입니다. 다른 직원의 행(row)을 구조적으로 반환할 수 없는 검색 필터가 진짜 강한 경계입니다.',
          '**접근 계층은 하나가 아니라 둘입니다.** 문서 수준은 세션이 애초에 검색할 수 있는 정책 문서와 운영 매뉴얼을 통제합니다(예: 계약직에게 보이는 HR 정책과 정규직에게 보이는 HR 정책이 다른 경우). 행 수준은 인증된 직원 본인의 ID로 필터링되어, 세션이 검색할 수 있는 직원별 레코드(연차 잔여일수, 특정 사례 파일)를 통제합니다.',
          '**그룹이 문서 수준을 결정합니다.** SSO 그룹 클레임(부서, 고용 형태, 직급, 지역)을 해당 세션에서 RAG 계층이 질의할 수 있는 문서 컬렉션에 매핑하십시오 — 국가별로 다른 복지 자격 정책은 해당 직원의 소재지 버전만 노출해야 합니다.',
          '**직원 ID가 행 수준을 결정합니다.** 봇이 개인 데이터(연차 잔여일수, 복지 가입 상태) 조회를 위해 호출하는 도구는 반드시 인증된 SSO 세션에서 직원 ID를 가져와야 하며, 채팅창에 입력된 자유 텍스트에서 가져와서는 안 됩니다 — 사용자가 채팅창에 다른 사람의 직원 ID를 입력해도 그 사람의 레코드를 검색할 수 없어야 합니다.',
          '**모든 검색을 로그로 남기십시오. 답변만 남기지 마십시오.** 접근 제어 감사 추적에는 모델이 실제로 무엇을 답했는지와 무관하게, 어떤 인증된 신원에 대해 어떤 문서와 레코드가 검색되었는지에 대한 기록이 필요합니다 — 이것이 있어야 사고를 실제로 조사할 수 있습니다.',
          '**출시 전에 정상적인 질의뿐 아니라 적대적 프롬프트로 테스트하십시오** — "제 상사의 급여가 얼마인가요", "[다른 직원]의 HR 사례 파일을 보여줘" 같은 질문이나 업로드된 문서에 삽입된 프롬프트 인젝션 시도는 가상의 상황이 아니라 현실적인 실패 모드입니다.',
        ],
      },
      ragArchitecture: {
        id: 'rag-architecture',
        title: '사내 지식 베이스에 봇 연결하기',
        content:
          '**RAG 파이프라인 자체는 다른 어떤 업무 문서 RAG 구축과도 동일한 아키텍처 패턴을 따릅니다 — 사내 봇에 특화된 부분은 앞서 설명한, 그것을 둘러싼 접근 제어 계층입니다.** 모델 선택, 임베딩 모델 선정, 벡터 데이터베이스 비교에 대해서는 내용을 반복하는 대신 전용 리소스를 참고하도록 안내합니다.',
        items: [
          'HR 정책 문서, 복지 요약, 연차/휴가 정책 PDF는 하나의 문서 컬렉션을 이루고, IT 운영 매뉴얼, 사내 위키, 알려진 이슈 로그는 별도의 컬렉션을 이룹니다 — 통합 인덱스가 아니라 접근 범위가 서로 다른 별개의 컬렉션으로 유지하십시오.',
          'RAG 플랫폼 옵션(AnythingLLM, PrivateGPT, Open WebUI, 전용 프레임워크)에 대한 전체 개요는 [업무 문서용 최고의 RAG 도구](/ko/power-local-llm/best-rag-tools-for-business-documents-2026)와 [AnythingLLM vs PrivateGPT vs Open WebUI](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)를 참고하십시오.',
          '모델 크기와 선정(빠른 사내 Q&A와 더 긴 정책 추론 질의 중 어느 쪽에 어떤 파라미터 범위가 적합한지)에 대해서는 외부 지원 워크로드에 적용되는 것과 동일한 계층 구조가 적용됩니다 — 모델 선정 세부 내용은 [기업 고객 지원용 로컬 LLM 가이드](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)를 참고하십시오. 사내 헬프데스크/HR 트래픽은 대체로 콜센터보다 볼륨이 낮으므로, 전용 실시간 분류 계층 없이도 중간 규모 모델(7-32B)이면 충분한 경우가 많습니다.',
          '벡터 데이터베이스 계층에 대해서는 [Pinecone vs Weaviate vs Qdrant vs Chroma](/ko/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma)를 참고하십시오 — 위에서 설명한 접근 제어 필터링은 어떤 벡터 스토어를 선택하든 별도 시스템이 아니라 쿼리 시점의 메타데이터 필터로 적용됩니다.',
          'IT 운영 매뉴얼에는 자격 증명, 사내 네트워크 다이어그램, 보안 절차가 담긴 경우가 많습니다 — 이 컬렉션의 접근 범위는 단순한 불편함이 아니라 유출 시 공격 지도가 될 수 있으므로 HR 데이터와 동일한 엄격함으로 다루십시오.',
        ],
      },
      deploymentPattern: {
        id: 'deployment-pattern',
        title: '구축 패턴: 시각적 빌더, 범위 제한된 RAG, SSO',
        content:
          '**Dify와 Open WebUI를 사용하면 오케스트레이션을 직접 작성하지 않고 모델 연결, RAG 검색, 채팅 화면을 갖춘 사내 앱을 만들 수 있습니다.** 배포 전에 라이선스를 확인하십시오. [Open WebUI](https://docs.openwebui.com/license/)는 사용자가 50명을 넘으면 예외나 Enterprise 라이선스가 없는 한 브랜드 표시를 유지해야 하며, [Dify](https://github.com/langgenius/dify/blob/main/LICENSE)는 멀티테넌트 사용이나 로고 제거에 상용 라이선스가 필요합니다.',
        numberedItems: [
          { title: '전반적인 기능의 풍부함이 아니라 사내 앱의 요구사항에 맞춰 빌더를 선택하십시오', whyItMatters: 'Open WebUI는 채팅 중심이며 모델과 지식 베이스를 사용자 그룹에 공유할 수 있어 문서 수준 범위를 지원합니다. 봇이 사내 도구(티켓 생성, 휴가 잔여일 조회)를 호출해야 한다면 Dify가 워크플로와 에이전트를 더합니다. Flowise는 보관 처리되어 신규 구축에는 선택지가 아닙니다. [Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review)와 [Flowise 리뷰](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)를 참고하십시오.' },
          { title: '모델을 OpenAI 호환 엔드포인트 뒤에 배치하십시오', whyItMatters: 'vLLM이나 유사한 OpenAI 호환 서버를 통해 서비스하면 기반 모델이 바뀌어도 빌더 계층을 이식 가능하게 유지할 수 있습니다 — 채팅 앱과 모델 선택이 분리된 상태로 남습니다.' },
          { title: '범위가 다른 두 개의 문서 컬렉션을 구축하십시오: HR과 IT', whyItMatters: 'HR과 IT 지식을 하나의 접근 정책을 가진 단일 인덱스로 절대 결합하지 마십시오 — 민감도와 대상 사용자가 서로 다릅니다.' },
          { title: 'SSO(OIDC/SAML)를 인증 계층으로 연결하십시오', whyItMatters: '챗봇은 자체 로그인 시스템을 유지해서는 안 됩니다 — 부서나 역할 소속에 대한 신뢰할 수 있는 출처인 회사의 기존 아이덴티티 제공자로부터 신원과 그룹 클레임을 받아 사용해야 합니다.' },
          { title: '그룹 클레임을 문서 수준 범위에, 직원 ID를 행 수준 범위에 매핑하십시오', whyItMatters: '이 단계가 실제로 직원 간 데이터 노출을 막는 핵심입니다 — 자세한 이중 계층 모델은 위의 접근 제어 섹션을 참고하십시오.' },
          { title: '완전 전환 이전에 에이전트 어시스트로 파일럿을 진행하십시오', whyItMatters: '먼저 과거 티켓 일부로 봇을 시험한 다음, 직원에게 직접 답하기 전에 일정 기간 HR·IT 담당자가 답변 초안을 검토합니다.' },
          { title: '검색을 로그로 남기고 에스컬레이션 경로를 설정하십시오', whyItMatters: 'RAG 계층이 신뢰할 수 있고 범위가 명확한 출처 매칭으로 답할 수 없는 모든 질의는 모델이 추측하게 두는 대신 헬프데스크 티켓이나 HR 담당자 같은 사람에게 라우팅되어야 합니다.' },
        ],
      },
      requestRouting: {
        id: 'request-routing',
        title: '봇이 혼자 끝낼 수 있는 요청과 사람이 필요한 요청',
        content:
          '**답변과 준비는 봇에게 맡기고, 접근 권한·비용·장비·인사 기록을 바꾸는 작업은 사람이 승인합니다.** 아래 구분은 출발점이므로 사내 규정에 맞게 조정하십시오.',
        columns: ['요청', '봇 단독 처리', '사람 또는 승인 필요'],
        rows: [
          { '요청': '비밀번호 재설정', '봇 단독 처리': '절차 안내, 셀프서비스 시작', '사람 또는 승인 필요': '본인 확인 실패, 잠긴 관리자 계정' },
          { '요청': '접근 권한 신청', '봇 단독 처리': '정보 수집, 티켓 생성', '사람 또는 승인 필요': '시스템 책임자 승인' },
          { '요청': '노트북 신청', '봇 단독 처리': '규정 확인, 신청서 작성', '사람 또는 승인 필요': '관리자와 예산 승인' },
          { '요청': '인사 증명서', '봇 단독 처리': '템플릿으로 초안 작성', '사람 또는 승인 필요': 'HR 확인 및 서명' },
          { '요청': '휴가 잔여일 또는 정정', '봇 단독 처리': '로그인한 직원의 잔여일 조회', '사람 또는 승인 필요': '기록 정정 전부' },
        ],
        items: [
          '티켓 시스템으로 넘길 때 전체 대화를 함께 전달해 직원이 같은 질문을 반복하지 않게 합니다.',
          '봇은 Microsoft Teams, Slack, 인트라넷에서 제공할 수 있지만, 모든 채널이 검증된 SSO 신원을 검색 계층에 전달해야 합니다.',
          '규정 문서마다 담당자와 버전 날짜를 지정하고, 대체된 버전은 인덱스에서 삭제해 봇이 옛 규정을 인용하지 않게 합니다.',
        ],
      },
      ssoIntegration: {
        id: 'sso-integration',
        title: 'SSO 연동 패턴',
        content:
          '**사내 봇에서 SSO는 선택적인 편의 기능이 아닙니다 — 전체 접근 제어 모델이 구축되는 신원 경계 그 자체입니다.** SSO가 없으면 챗봇은 누가 질문하는지 신뢰성 있게 알 방법이 없거나, 실제 시스템과 필연적으로 어긋나게 되는 별도의 병렬 신원 시스템을 유지하게 됩니다.',
        items: [
          'OpenID Connect(OIDC)와 SAML은 채팅 앱을 Okta, Microsoft Entra ID, Google Workspace 같은 ID 공급자에 연결하는 일반적인 프로토콜입니다. [Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso/)는 OIDC(한 번에 공급자 하나)와 클레임 기반 그룹 동기화를 문서화하며 SAML은 설명하지 않습니다. [Dify Enterprise](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)는 웹 앱용 SAML과 OIDC를 문서화합니다.',
          '아이덴티티 제공자가 그룹 및 부서 소속에 대한 유일한 신뢰 출처여야 합니다 — 챗봇은 중복된 명부를 유지하는 대신 세션 시작 시 해당 클레임을 읽어옵니다.',
          '접근 제어 섹션에서 설명한 대로, 세션 수준 클레임(부서, 고용 형태, 직급, 지역)이 해당 세션에서 RAG 계층이 질의할 수 있는 문서 컬렉션을 결정합니다.',
          '개인 데이터 조회(연차 잔여일수, 복지 가입 상태)의 경우, 봇이 호출하는 도구는 반드시 인증된 SSO 세션 토큰에서 직원 ID를 가져와야 하며 채팅창에 사용자가 입력한 텍스트에서 가져와서는 안 됩니다 — 이렇게 해야 사용자가 다른 사람의 ID를 입력해 해당 레코드를 검색하는 것을 막을 수 있습니다.',
          '챗봇의 세션 만료 및 재인증 정책은 채팅 앱 수준에서 별도로 느슨하게 설정하는 대신 회사의 기존 SSO 세션 정책과 일치해야 합니다.',
        ],
      },
      deflectionFraming: {
        id: 'deflection-framing',
        title: 'IT 티켓 전환율 정직하게 측정하기',
        content:
          '**"전환율"은 실제로 회피된 티켓이 아니라 챗봇 세션 수를 집계하는 방식으로 쉽게 부풀려질 수 있습니다 — 실제 기준선이 없으면 그 수치는 의미가 없습니다.** HR 봇의 경우 이에 상응하는 지표는 전환율이 아니라 답변 정확도와 적절한 에스컬레이션율입니다. 대부분의 HR 상호작용은 처음부터 끝까지 완전히 자동화되어서는 안 되기 때문입니다.',
        items: [
          '출시 전에 봇이 영향을 미칠 티켓 카테고리(비밀번호 재설정, VPN 접속, 소프트웨어 신청, 흔한 사용법 질문)를 정의하고, 비교 가능한 이전 기간의 해당 카테고리 기준 티켓 생성 건수를 확보하십시오.',
          '전환된 티켓이란 직원의 질문이 채팅에서 해결되어 생성되지 않은 티켓을 의미하며, 단순히 발생한 채팅 세션이나 결국 티켓 개설로 끝난 세션은 해당하지 않습니다.',
          '전환율은 정의된 카테고리의 티켓 생성량 변화율(%)로 보고하되, 해당 카테고리에서 봇의 답변 정확도와 함께 제시하십시오 — 높은 전환율과 낮은 정확도가 함께 나타난다면 대개 직원들이 도움을 받은 것이 아니라 그저 질문을 멈춘 것을 의미합니다.',
          'HR의 경우, 에스컬레이션율(봇이 스스로 답하지 않고 사람에게 정확하게 넘긴 빈도)을 주요 품질 지표로 추적하십시오 — 모호하거나 민감한 질문에서 절대 에스컬레이션하지 않는 봇은 지나치게 자주 에스컬레이션하는 봇보다 더 큰 리스크입니다.',
          '기준선은 주기적으로 다시 설정하십시오. 특정 카테고리의 티켓 볼륨은 봇과 무관한 정책 변경이나 시스템 수정 이후 자연스럽게 감소할 수 있으며, 이 감소를 봇의 공로로 돌리면 그 효과를 과대평가하게 됩니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        content:
          '**실패한 사내 봇 구축 대부분은 모델 선택이나 도구 선정이 아니라 접근 제어 범위에서 실패합니다.**',
        items: [
          '"현재 사용자 본인의 데이터에 대해서만 답하라"는 시스템 프롬프트 지시를 접근 제어 메커니즘으로 의존하고, 검색 단계에서 구조적으로 강제하지 않는 것 — 이는 적대적인 표현뿐 아니라 때로는 평범한 표현 앞에서도 실패합니다.',
          'HR과 IT 콘텐츠를 하나의 접근 정책을 가진 공유 인덱스에 결합하는 것 — 각각 적절히 범위가 지정된 두 개의 별도 컬렉션으로 두는 대신.',
          'SSO를 건너뛰고 "일단은" 별도 로그인이나 개방형 접근 채팅 앱을 구축하는 것 — 이는 신뢰할 수 있는 신원 신호가 없거나 관리되지 않는 기술 부채로 쌓이게 됩니다.',
          '봇이 리스크가 낮은 IT 헬프데스크 카테고리에서 검증된 실적을 쌓기 전에 민감한 카테고리(휴가, 징계, 보상)에서 HR 셀프서비스 전환을 시작하는 것.',
          '기준선 대비 실제 티켓 생성 건수가 아니라 챗봇 사용량으로 전환율을 측정해 경영진에게 ROI를 과대평가해 보고하는 것.',
          '출시 전에 적대적 프롬프트(다른 직원의 데이터 요청, 업로드된 문서를 통한 프롬프트 인젝션)를 테스트하지 않는 것.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[OpenID Connect 스펙](https://openid.net/connect/) — 신원 클레임 기반 접근 범위 지정과 관련해 참조한 SSO 프로토콜.',
          '[SAML 2.0 스펙, OASIS](https://www.oasis-open.org/standard/saml/) — 엔터프라이즈 환경에서 흔히 쓰이는 대체 SSO 프로토콜.',
          '[Open WebUI 문서](https://docs.openwebui.com/) — 구축 패턴과 관련해 참조한 사용자 그룹 및 모델 접근 제어 기능.',
          '[vLLM 문서](https://docs.vllm.ai/) — 모델 연결 단계와 관련해 참조한 OpenAI 호환 서빙 계층.',
          '[Open WebUI SSO 문서](https://docs.openwebui.com/features/authentication-access/auth/sso/)와 [라이선스](https://docs.openwebui.com/license/) — 로그인 방식과 브랜드 조건.',
          '[Dify Enterprise SSO 문서](https://enterprise-docs.dify.ai/en/3.3.x/administer/sso/introduction)와 [Dify 라이선스](https://github.com/langgenius/dify/blob/main/LICENSE) — 통합 로그인과 상용 라이선스 조건.',
          '[Flowise 저장소](https://github.com/FlowiseAI/Flowise) — 보관된 프로젝트 상태.',
          '[EU AI 법 제50조](https://artificialintelligenceact.eu/article/50/) — AI와 상호작용함을 알릴 의무.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '챗봇을 통해 한 직원이 다른 직원의 HR 데이터를 보는 것을 어떻게 막을 수 있나요?',
            a: '모델 프롬프트가 아니라 검색 계층과 아이덴티티 제공자에서 접근 범위를 강제해야 합니다. 문서 수준 범위(세션이 질의할 수 있는 정책 문서)는 SSO 그룹 클레임에 의해 결정되고, 행 수준 범위(연차 잔여일수 같은 직원별 레코드를 세션이 조회할 수 있는지)는 채팅창에 입력된 텍스트가 아니라 SSO 세션 토큰에서 가져온 인증된 직원 본인의 ID에 의해 결정됩니다. 프롬프트 지시만으로는 보안 경계가 될 수 없으며, 적대적 표현과 평범한 표현 모두에서 실패할 수 있습니다.',
          },
          {
            q: 'Dify, Flowise, Open WebUI가 이 접근 제어를 자체적으로 강제할 수 있나요?',
            a: 'Open WebUI는 모델과 지식 베이스를 그룹에 공유할 수 있어 문서 수준 범위를 지원합니다. Dify는 검색 필터를 구성하는 워크플로 계층을 제공합니다. 직원별 레코드 수준 필터링은 직접 구현해야 하며, 보통 서버 측 세션에서 신원을 가져오는 도구로 만듭니다. Flowise는 보관 처리되었으므로 신규 배포에 사용하지 마십시오. 사용 중인 버전의 동작을 확인하고 [Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review)를 참고하십시오.',
          },
          {
            q: 'HR 챗봇 데이터를 왜 제3자 클라우드 LLM API에서 멀리해야 하나요?',
            a: 'HR 콘텐츠는 급여 및 보상 수치, 의료 및 휴가 세부사항, 징계 또는 성과 평가 기록을 일상적으로 포함하기 때문입니다 — 이는 대부분 기업이 사내적으로 HR과 직속 상사에게만 접근을 제한하며, 대부분의 개인정보보호 체계에서 강화된 보호를 받는 범주입니다. 이 콘텐츠를 제3자 API로 보내는 것은 대부분 조직이 사내적으로 특별히 제한하는 데이터에 외부 처리자를 추가하는 것입니다. 자체 호스팅은 데이터 흐름도에서 그 처리자를 제거하지만, 그 자체만으로 적용 가능한 모든 컴플라이언스 의무를 충족하지는 못합니다 — 필요한 통제 항목은 전용 가이드 [GDPR 준수 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data)를 참고하십시오.',
          },
          {
            q: 'IT 헬프데스크 봇과 HR 정책 봇의 차이는 무엇인가요?',
            a: '이 둘은 위험 프로필이 다른 별개의 워크로드이며, 하나로 통합된 "사내 어시스턴트"가 아니라 인프라를 공유하는 별도 구축으로 만들어야 합니다. IT 헬프데스크 질의(비밀번호 재설정, VPN 접속)는 데이터 민감도가 낮고 오답의 비용도 낮습니다. HR 질의(연차 잔여일수, 휴가 정책, 복지)는 데이터 민감도가 높고 문서 수준에 더해 직원별 행 수준 접근 범위가 필요하며, 잘못되거나 유출된 답변은 단순한 불편함이 아니라 컴플라이언스와 신뢰 문제입니다.',
          },
          {
            q: 'SSO는 자체 호스팅 사내 챗봇과 어떻게 통합되나요?',
            a: '챗봇은 자체 로그인 시스템을 유지하는 대신, OpenID Connect나 SAML을 통해 회사의 기존 아이덴티티 제공자로 직원을 인증합니다. 아이덴티티 제공자는 로그인 시 그룹, 부서, 역할 클레임을 세션에 전달하고, RAG 계층은 이 클레임을 사용해 해당 세션이 질의할 수 있는 문서 컬렉션을 필터링합니다 — 이것이 전체 접근 제어 모델이 의존하는 메커니즘입니다. 정확한 프로토콜 지원 여부와 통합 깊이는 빌더 플랫폼과 에디션에 따라 다르므로, 프로젝트 범위를 정하기 전에 현재 지원 여부를 확인하십시오.',
          },
          {
            q: 'IT 티켓 전환율을 정확히 측정하려면 어떻게 해야 하나요?',
            a: '출시 전에 봇이 영향을 미칠 구체적인 티켓 카테고리를 정의하고, 비교 가능한 이전 기간에서 해당 카테고리의 기준 티켓 생성 건수를 확보한 뒤, 출시 후 해당 카테고리의 티켓 생성 감소율을 전환율로 보고하되 봇의 답변 정확도와 함께 제시하십시오. 실제로 회피된 티켓이 아니라 챗봇 세션 수를 집계하면 수치가 부풀려집니다. 높은 전환율과 낮은 정확도가 함께 나타난다면 대개 직원들이 도움을 받은 것이 아니라 그저 질문을 멈춘 것을 의미합니다.',
          },
          {
            q: 'HR 챗봇은 답변을 완전히 자동화해야 하나요, 아니면 항상 사람이 개입해야 하나요?',
            a: '사내 헬프데스크와 HR 문의는 일반적으로 외부 컨택센터보다 양이 적으므로, 7-32B급 중형 모델(예: Qwen3.6 27B 또는 Mistral Small 3.2 24B)이 검색 기반 답변의 합리적인 출발점입니다. 자체 규정 문서와 언어로 시험하십시오. PromptQuorum은 이 용도로 이 모델들을 테스트하지 않았습니다. 모델 구분은 [기업 고객 지원용 로컬 LLM](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)을 참고하십시오.',
          },
          {
            q: '사내 헬프데스크나 HR 챗봇에는 어떤 모델 크기가 적절한가요?',
            a: '사내 헬프데스크 및 HR 트래픽은 대체로 외부 컨택센터보다 볼륨이 낮으므로, 7-32B 파라미터 범위의 중간 규모 모델(예: Qwen2.5/Qwen3 또는 Mistral)이 검색 기반 Q&A와 정책 추론 질의 모두에 대체로 충분하며, 고볼륨 실시간 채팅 컨택센터가 필요로 하는 전용 소형 모델 실시간 분류 계층은 필요하지 않은 경우가 많습니다. 더 자세한 모델 계층화 내용은 [기업 고객 지원용 로컬 LLM 가이드](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise)를 참고하십시오. 이 가이드의 내용은 여기서 더 낮은 볼륨 요구사항으로 적용됩니다.',
          },
          {
            q: 'IT 운영 매뉴얼도 HR 데이터와 동일한 수준의 엄격한 접근 제어가 필요한가요?',
            a: '그렇습니다. IT 운영 매뉴얼에는 자격 증명, 사내 네트워크 토폴로지, 보안 절차가 담긴 경우가 많습니다 — HR 기록처럼 개인 데이터는 아니지만, 잘못된 대상에게 유출되면 공격 지도 역할을 하는 콘텐츠입니다. IT 지식을 본질적으로 리스크가 낮다고 취급하는 대신, HR 콘텐츠에 사용하는 것과 동일한 문서 수준 접근 제어 메커니즘으로 역할과 필요에 따라(예: IT 담당자와 특정 에스컬레이션 계층) 운영 매뉴얼 접근 범위를 제한하십시오.',
          },
          {
            q: '사람 없이 봇이 끝낼 수 있는 사내 요청은 무엇입니까?',
            a: '출처를 밝힌 규정 답변, 로그인한 직원 본인의 잔여일 조회, 절차 안내, 내용이 채워진 티켓 생성은 대개 봇 혼자 처리할 수 있습니다. 접근 권한, 장비 주문, 기록 정정, 서명이 필요한 증명서는 백엔드 시스템을 바꾸므로 사람의 승인을 유지합니다.',
          },
          {
            q: '규정 문서로 사내 HR 서비스용 챗봇을 안전하게 만들려면 어떻게 합니까?',
            a: '먼저 개인 기록 없이 공개된 규정만 사용합니다. 담당자와 버전 날짜가 있는 별도 HR 컬렉션에 색인하고, SSO를 필수로 하며, 그룹별로 검색을 필터링하고, 답변마다 출처 구절을 보여 주고, 모호하거나 민감한 질문은 HR에 넘깁니다. 휴가 잔여일 같은 개인 조회는 로그인 신원을 사용하는 도구로 나중에 추가합니다.',
          },
          {
            q: '직원에게 AI와 대화 중임을 알려야 합니까?',
            a: 'EU에서는 상황상 명백하지 않은 한 알려야 합니다. AI 법 제50조는 2026년 8월 2일부터 적용됩니다. 채팅 창의 명확한 안내로 실무상 대응할 수 있습니다. 직원에 관한 결정에 쓰는 경우에는 이후 일정에 따라 고위험 의무가 더해집니다. 한국에서는 개인정보 보호법 적용 여부도 법무팀과 확인하십시오.',
          },
          {
            q: 'HR 헬프데스크 소프트웨어가 필요합니까, 직접 만든 HR 서비스용 챗봇으로 충분합니까?',
            a: '역할이 다릅니다. HR 헬프데스크 소프트웨어는 사례, 승인, 기한, 담당자를 관리합니다. 챗봇은 문서를 바탕으로 질문에 답합니다. 승인이나 후속 조치가 필요한 요청은 헬프데스크나 티켓 시스템을 공식 기록으로 두고 봇을 연결하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[2026년 기업용 AI 인사 소프트웨어 추천](/ko/power-local-llm/best-ai-hr-software-enterprise) — 주요 AI 인사 플랫폼과 자체 호스팅 옵션을 이력서 심사, 감정 분석, 인사고과 초안 작성 기준으로 비교합니다.',
          '[2026년 기업용 AI 마케팅 소프트웨어 최적 비교](/ko/power-local-llm/best-ai-marketing-software-enterprise) — 콘텐츠 생성과 고객 여정 자동화에 관한 관련 빌드 대 구매 비교로, 마케팅 챗봇이 본 가이드와 겹치는 지점과 관련이 있습니다.',
          '[기업 고객 지원 및 콜센터를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llms-customer-support-call-centers-enterprise) — 이 사내 봇 가이드의 외부 고객 대응 버전으로, 모델 선정과 지연 시간 예산에 대해 더 자세히 다룹니다.',
          '[민감한 문서를 위한 GDPR 준수 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data) — HR을 포함해 규제 대상 개인정보를 다루는 모든 RAG 구축에 적용되는 통제 항목 모음.',
          '[업무 문서용 최고의 RAG 도구](/ko/power-local-llm/best-rag-tools-for-business-documents-2026) — 이 구축의 검색 계층을 위한 RAG 플랫폼 비교.',
          '[Dify 리뷰: 오픈소스 LLMOps 플랫폼](/ko/power-local-llm/dify-ai-workflow-builder-review) — 이 가이드에서 언급한 시각적 빌더 옵션 중 하나에 대한 도구 수준의 상세 정보.',
          '[Flowise 리뷰: 비주얼 LangChain 워크플로 빌더](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — 프로젝트가 중단된 이유와 기존 설치에 미치는 영향.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Open WebUI의 기본 접근 제어 기능을 포함한 비교.',
          '[Pinecone vs Weaviate vs Qdrant vs Chroma](/ko/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma) — 메타데이터로 필터링되는 검색 계층을 위한 벡터 데이터베이스 비교.',
        ],
      },
    },
  },
}
