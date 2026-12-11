// Slug: geopolitics-and-ai

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";
import { authorPerson } from "@/lib/author";

const OG_SLUG = keyToSlug('geopolitics-and-ai');

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'annual',
    specific_year: 2026,
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: [
      'DeepSeek-R1',
      'DeepSeek-V3',
      'OpenAI o1',
    ],
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-en.webp',
    title: 'AI Geopolitics Explained: EU AI Act vs US vs China (2026 Analysis)',
    seoTitle: 'AI Geopolitics Analysis 2026: US, EU & China Guide',
    intro: 'The US, China, and European Union are pursuing incompatible visions of AI governance — the US prioritizes competitiveness, China emphasizes state control, and the EU builds a rights-based legal framework. For organizations deploying AI, these differences translate into concrete compliance obligations, procurement constraints, and data residency requirements that apply regardless of where the organization is headquartered.',
    metaDescription: 'EU AI Act, US export controls, China CAC: three incompatible frameworks. How they affect AI procurement, data residency, and model availability in 2026.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    audience: 'Teams deploying AI in regulated markets (EU, China, US)',
    primaryTerm: 'AI Geopolitics',
    leadAnswerBlock: '**AI geopolitics affects which models you can use, which rules govern your deployment, and whether you can buy the hardware. The EU AI Act reaches providers outside the EU, US export controls restrict advanced chips to China, and China requires public generative AI services to follow state content rules.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/prompt-engineering/geopolitics-and-ai',
      headline: 'AI Geopolitics Explained: EU AI Act vs US vs China (2026 Analysis)',
      description: 'EU AI Act, US export controls, China CAC: three incompatible frameworks. How they affect AI procurement, data residency, and model availability in 2026.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'en',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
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
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is AI geopolitics?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AI geopolitics is the competition between states over AI models, AI regulation and the chips needed to build AI. The main actors are the United States, China and the European Union. For organizations it affects which tools they can use and where data may be processed.',
          },
        },
        {
          '@type': 'Question',
          name: 'When does the EU AI Act apply?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It applies in stages. Bans have applied since 2 February 2025, general-purpose AI rules since 2 August 2025 and Article 50 transparency duties since 2 August 2026. High-risk rules apply from 2 December 2027 for Annex III uses and from 2 August 2028 for Annex I products.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the EU AI Act apply to non-EU companies?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It can. It covers providers that place AI systems or models on the EU market wherever they are based, and non-EU providers or deployers whose system output is used in the EU.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the fines under the EU AI Act?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Up to €35 million or 7% of worldwide annual turnover for prohibited practices, up to €15 million or 3% for most other violations, and up to €7.5 million or 1% for incorrect information. For small and medium-sized companies the lower of the two amounts applies.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the US have a federal AI law?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The US has no comprehensive federal AI law. Existing laws, federal agencies and state laws apply to AI. A 2025 executive order targets state AI laws, but we found no enacted federal law that preempts them.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does China regulate AI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Through targeted rules led by the Cyberspace Administration of China, covering recommendation algorithms, deepfakes, generative AI, content labelling and human-like AI services. Services able to shape public opinion need a security assessment and filing.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can EU organizations use DeepSeek?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no EU-wide ban, but data protection authorities in Italy and Berlin have acted against the app. Using the hosted service with personal data requires a lawful transfer to China under the GDPR, and the Berlin commissioner stated in June 2025 that the app\'s transfers were unlawful. Running downloaded model weights on your own servers is a different data situation; check it with your data protection officer.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do US export controls stop China from building AI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'They restrict access to advanced chips and chipmaking equipment, but they have not stopped Chinese developers from releasing competitive models. How much they slow progress is disputed.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the Brussels Effect in AI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It describes companies applying EU rules beyond the EU because one standard is simpler than several. The GDPR is the usual example. How far the AI Act will have the same effect is still open.',
          },
        },
        {
          '@type': 'Question',
          name: 'What international AI agreements exist?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Bletchley Declaration of November 2023 was agreed by 28 countries and the EU, including the US and China. The G7 Hiroshima Process published a voluntary code of conduct in October 2023. The Council of Europe Framework Convention on AI opened for signature in September 2024.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: 'key-takeaways',
      },
      {
        label: 'Quick Facts: AI Geopolitics at a Glance',
        anchor: 'quickFacts',
      },
      {
        label: 'Global AI Regulation: EU vs US vs China Compared',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'The EU AI Act: What It Requires',
        anchor: 'euAiAct',
      },
      {
        label: 'Digital Omnibus: High-Risk Deadline Moved to December 2027',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'National AI Rules Beyond the EU AI Act',
        anchor: 'nationalRules',
      },
      {
        label: 'US AI Policy: Executive Orders and State Laws',
        anchor: 'usStrategy',
      },
      {
        label: 'Chips and Export Controls: Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'China\'s AI Rules: CAC, Content Duties, and Filings',
        anchor: 'chinaStrategy',
      },
      {
        label: 'Deploying AI for Users in China',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek and the US-China AI Race',
        anchor: 'deepseek',
      },
      {
        label: 'AI Geopolitical Risks: What Organizations Should Do',
        anchor: 'organizationsImplications',
      },
      {
        label: 'Key Takeaways for Prompt Engineers',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'Common Mistakes When Deploying AI Across Borders',
        anchor: 'commonMistakes',
      },
      {
        label: 'Key Definitions',
        anchor: 'definitions',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Key Takeaways',
        isTldr: true,
        items: [
          'AI is a strategic national technology: the US, China, and the EU compete over it with different tools.',
          'Countries compete for three resources: compute (chips), AI talent, and data.',
          'AI affects economic competitiveness, military capability, and cyber power at the same time.',
          'The EU AI Act is the first comprehensive binding AI law; fines reach €35 million or 7% of global annual turnover. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'Bans on prohibited practices apply since 2 February 2025, rules for general-purpose AI models since 2 August 2025, and Article 50 transparency duties since 2 August 2026.',
          'The Digital Omnibus moved the high-risk deadline to 2 December 2027 (Annex III) and 2 August 2028 (Annex I).',
          'The US has no comprehensive federal AI law; the question of overriding state AI laws is still open.',
          'US export controls limit China\'s access to advanced AI chips, while Chinese developers such as DeepSeek have still released competitive models.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'Quick Facts: AI Geopolitics at a Glance',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'AI geopolitics is the competition between states over AI models, AI rules, and the chips needed to build AI.',
          },
          {
            type: 'in-plain-terms',
            text: 'Which AI tool you may use, and on what terms, increasingly depends on where you and your users are.',
          },
        ],
        items: [
          '**Private AI investment in 2025:** United States $285.9 billion, China $12.4 billion, according to the [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). The report notes that private figures likely understate China\'s spending because of state guidance funds.',
          '**AI patents:** China accounted for 74.2% of AI patents granted worldwide in 2024, according to the same report.',
          '**Chips:** The Dutch company [ASML](https://www.asml.com/en/products/euv-lithography-systems) is the only supplier of EUV lithography machines, and Taiwan\'s TSMC manufactures many of the most advanced AI chips.',
          '**US chip funding:** The CHIPS and Science Act of August 2022 provides about $52 billion for semiconductor manufacturing and research.',
          '**EU chip funding:** The European Chips Act, in force since September 2023, aims to mobilise €43 billion of public and private investment.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'Global AI Regulation: EU vs US vs China Compared',
        content: [
          '**The EU regulates AI by risk through one binding law, the US relies on existing laws, executive action and state laws, and China issues targeted rules for specific AI services.**',
        ],
        tableFormat: true,
        columns: [
          'Dimension',
          'European Union',
          'United States',
          'China',
        ],
        rows: [
          {
            Dimension: 'Approach',
            'European Union': 'Risk-based, one cross-sector law',
            'United States': 'Sector laws plus state laws',
            China: 'Targeted rules per service type',
          },
          {
            Dimension: 'Core instrument',
            'European Union': 'AI Act and GDPR',
            'United States': 'No comprehensive federal law',
            China: 'Generative AI Measures (2023)',
          },
          {
            Dimension: 'Lead authority',
            'European Union': 'AI Office / national authorities',
            'United States': 'FTC, sector agencies, states',
            China: 'Cyberspace Administration (CAC)',
          },
          {
            Dimension: 'Penalties',
            'European Union': 'Up to €35M or 7% of turnover',
            'United States': 'Depends on the law applied',
            China: 'Set by the law breached',
          },
          {
            Dimension: 'Personal data',
            'European Union': 'GDPR',
            'United States': 'Sector and state laws',
            China: 'PIPL (2021)',
          },
          {
            Dimension: 'Reach abroad',
            'European Union': 'Covers non-EU providers',
            'United States': 'Chip export controls',
            China: 'Services offered in China',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'The EU AI Act: What It Requires',
        content: [
          '**The EU AI Act sorts AI by risk: some practices are banned, high-risk systems carry heavy duties, certain systems must be transparent, and most other uses have no new obligations.** The European Parliament adopted it on 13 March 2024 (523 votes to 46, 49 abstentions), and it entered into force on 1 August 2024.',
          'It applies to providers that place AI systems or models on the EU market wherever they are based, to deployers established in the EU, and to non-EU providers and deployers whose system output is used in the EU.',
        ],
        items: [
          '**Prohibited practices (since 2 February 2025):** for example social scoring, harmful manipulation, exploiting vulnerabilities, untargeted scraping of facial images, emotion recognition at work and in schools, and real-time remote biometric identification by police in public spaces outside narrow exceptions.',
          '**New prohibitions (from 2 December 2026):** AI systems that generate non-consensual intimate imagery or child sexual abuse material.',
          '**General-purpose AI models (since 2 August 2025):** providers must keep technical documentation, adopt a copyright policy, and publish a summary of training content. Models presumed to carry systemic risk (above 10^25 FLOPs of training compute) have extra duties such as evaluations and incident reporting.',
          '**Transparency, Article 50 (since 2 August 2026):** people must be told when they interact with an AI system, and deepfakes must be disclosed. Generative systems already on the market before that date had until 2 December 2026 to meet the machine-readable marking duty.',
          '**High-risk systems, Annex III (from 2 December 2027):** uses such as hiring, credit scoring, education, law enforcement and border control need risk management, documentation, human oversight and conformity assessment.',
          '**High-risk AI in regulated products, Annex I (from 2 August 2028).**',
          '**Maximum fines:** €35 million or 7% of worldwide annual turnover for prohibited practices; €15 million or 3% for most other violations; €7.5 million or 1% for supplying incorrect information. The higher amount applies, but for small and medium-sized companies the lower one does.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Not legal advice',
            text: 'This page is a general overview, not legal advice. Check the official legal texts and ask a qualified lawyer before making compliance decisions.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Digital Omnibus: High-Risk Deadline Moved to December 2027',
        content: [
          '**The Digital Omnibus on AI, [Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes), was published on 24 July 2026 and entered into force on 27 July 2026.** It moved the Annex III high-risk deadline from 2 August 2026 to 2 December 2027, and the Annex I deadline to 2 August 2028.',
          'The bans, the general-purpose AI rules and the Article 50 transparency duties were not postponed in the same way. If you run a chatbot or publish AI-generated media for EU users, check those duties now.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'National AI Rules Beyond the EU AI Act',
        content: [
          '**Several countries add their own AI laws or institutions, so a single compliance setup rarely covers every market.**',
        ],
        items: [
          '**France:** hosted the AI Action Summit in Paris in February 2025 and is home to [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/), which announced a €3 billion funding round in September 2026.',
          '**Italy:** passed a national AI law (Law 132/2025) in September 2025 that complements the AI Act.',
          '**Spain:** set up AESIA, a dedicated agency for AI supervision.',
          '**United Kingdom:** has no cross-sector AI law; existing regulators apply their own rules. The AI Safety Institute founded in 2023 was renamed the AI Security Institute in February 2025.',
          '**Switzerland:** decided in 2025 to ratify the Council of Europe AI Convention; the [draft legislation for consultation](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) is expected in 2027.',
          '**Japan:** passed the AI Promotion Act in May 2025, which focuses on promoting AI and does not set fines.',
          '**South Korea:** its AI Basic Act took effect on 22 January 2026 and can apply to foreign companies.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'US AI Policy: Executive Orders and State Laws',
        content: [
          '**The US has no comprehensive federal AI law. Federal policy since 2025 stresses competitiveness, while states pass their own rules.**',
        ],
        items: [
          '**January 2025:** President Trump revoked Executive Order 14110, President Biden\'s 2023 order on AI safety.',
          '**July 2025:** the White House published America\'s AI Action Plan.',
          '**11 December 2025:** [Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) directed the Justice Department to challenge state AI laws. The order does not itself cancel any state law.',
          '**March 2026:** the White House sent Congress legislative recommendations that include preempting state AI laws. We found no enacted federal preemption law.',
          '**July 2026:** the FTC published a proposed policy statement on AI accuracy and state-law preemption. We found no final version.',
          '**Colorado:** [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189), signed in May 2026, replaced the 2024 Colorado AI Act with narrower rules on automated decision-making, due to apply from 1 January 2027. Check for court rulings that could change this.',
          '**Voluntary standard:** the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) (January 2023) is widely used but not binding.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'Chips and Export Controls: Nvidia, TSMC, ASML',
        content: [
          '**Advanced chips are the main pressure point: a few companies in a few countries make the hardware that frontier AI needs, and governments control where it may go.**',
        ],
        items: [
          '**October 2022:** the US restricted exports of advanced AI chips and chipmaking equipment to China, and tightened the rules in October 2023 and December 2024.',
          '**Allies:** the Netherlands and Japan introduced their own controls on chipmaking equipment in 2023.',
          '**January 2026:** the US moved Nvidia H200-class chips for China to [case-by-case licensing](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) with conditions. Press reports say China has in turn limited purchases. This area changes quickly.',
          '**Taiwan:** TSMC\'s concentration of advanced production in Taiwan makes the island\'s security a global supply risk.',
          '**Europe:** Intel cancelled its planned Magdeburg fab in July 2025; the TSMC-led ESMC fab in Dresden is scheduled to start production by the end of 2027.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'China\'s AI Rules: CAC, Content Duties, and Filings',
        content: [
          '**China regulates AI service by service. The Cyberspace Administration of China (CAC) leads, and public generative AI services must keep content in line with state rules, including "core socialist values".**',
        ],
        items: [
          '**March 2022:** rules for recommendation algorithms require algorithm filing for certain providers and an option to switch off personalisation.',
          '**January 2023:** rules for "deep synthesis" (deepfake) services took effect.',
          '**August 2023:** the Interim Measures for Generative AI Services took effect. Services able to shape public opinion need a security assessment and algorithm filing before launch.',
          '**September 2025:** [AI content labelling rules](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) took effect, requiring visible and hidden labels.',
          '**July 2026:** rules for [human-like AI interaction services](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules), such as companion apps, took effect.',
          '**Personal data:** the PIPL (2021) allows transfers abroad only through set routes, such as a security assessment, a standard contract or certification, with some exemptions.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'Deploying AI for Users in China',
        content: [
          '**A product for users in mainland China usually needs a locally registered model and a local legal entity or partner.** OpenAI, Anthropic and Google do not list mainland China as a supported location for their APIs; domestic model families include Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM and DeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'Providers apply content moderation to requests and outputs. Read each provider\'s API documentation to learn how a blocked request is reported, handle that case in your code, and do not rely on the HTTP status code alone.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek and the US-China AI Race',
        content: [
          '**DeepSeek-R1, released in January 2025, showed that a Chinese lab could report results close to leading US reasoning models despite chip restrictions.** In [DeepSeek\'s own paper](https://arxiv.org/abs/2501.12948), R1 scored 79.8% on AIME 2024 against 79.2% for OpenAI o1, and 97.3% against 96.4% on MATH-500. These are developer-reported figures.',
          'The often quoted cost of under $6 million comes from the [DeepSeek-V3 report](https://arxiv.org/abs/2412.19437), not from R1. It covers only the final training run on Nvidia H800 chips at an assumed rental price, and excludes research and experiments.',
        ],
        items: [
          '**Italy:** the data protection authority restricted DeepSeek\'s processing of Italian users\' data in January 2025. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**Germany:** in June 2025 the Berlin data protection commissioner [reported the app to Apple and Google](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) as illegal content, citing data transfers to China.',
          '**United States:** in October 2026 the Department of Homeland Security [ordered federal civilian agencies](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/) to remove DeepSeek products, with exceptions on request.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'AI Geopolitical Risks: What Organizations Should Do',
        content: [
          '**Know which models you use, where the data goes, and which laws apply to your users.**',
        ],
        items: [
          '**List your AI systems** and assign each one an EU AI Act risk category.',
          '**Meet the duties that already apply:** bans, transparency under Article 50, and GDPR for personal data.',
          '**Plan for 2 December 2027** if you use AI in an Annex III area such as hiring or credit.',
          '**Check data transfers:** transfers to the US can rely on the EU-US Data Privacy Framework for certified companies or on Standard Contractual Clauses; China has no EU adequacy decision.',
          '**Distinguish hosted API from downloaded weights:** a Chinese provider\'s API sends data to that provider; running an open-weights model on your own servers does not, although procurement rules and licences still apply.',
          '**Keep a fallback model** in case a vendor, licence or export rule changes.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'Key Takeaways for Prompt Engineers',
        items: [
          'Keep prompts portable, so you can switch models when a rule or provider changes.',
          'Do not put personal data into a prompt without a legal basis and a checked data route.',
          'Self-hosting keeps prompts on your own infrastructure, but it does not by itself make a system compliant with GDPR or the AI Act.',
          'Test the same prompt on several models; refusals and filtering differ between providers. [PromptQuorum](/) can send one prompt to several models at once.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'Common Mistakes When Deploying AI Across Borders',
        mistakes: [
          {
            mistake: 'Assuming the EU AI Act does not apply to a non-EU company.',
            problem: 'The Act can cover providers and deployers outside the EU.',
            fix: 'Check whether your system is offered in the EU or its output is used there.',
          },
          {
            mistake: 'Reading the 2027 date as a delay of the whole Act.',
            problem: 'Bans, general-purpose AI rules and transparency duties already apply.',
            fix: 'Separate the high-risk deadline from the obligations in force today.',
          },
          {
            mistake: 'Assuming a model provider\'s compliance covers your product.',
            problem: 'Deployers and providers of AI systems have their own duties.',
            fix: 'Assess your own use case and document it.',
          },
          {
            mistake: 'Sending data of users in China to servers abroad without checking the PIPL.',
            problem: 'Cross-border transfers need a permitted route or an exemption.',
            fix: 'Get advice on the route, or process the data in China.',
          },
          {
            mistake: 'Treating chip export controls or model availability as fixed.',
            problem: 'Licensing policy changed several times between 2022 and 2026.',
            fix: 'Review your vendors and hardware plans regularly.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'Key Definitions',
        items: [
          '**AI geopolitics:** how states use AI capability, AI rules and AI supply chains to gain power and influence.',
          '**Brussels Effect:** a term coined by law professor Anu Bradford for EU rules becoming de facto global standards because companies apply them beyond the EU.',
          '**General-purpose AI (GPAI) model:** under the AI Act, a model that can perform a wide range of tasks and be built into many downstream systems.',
          '**High-risk AI system:** a system in a use listed in Annex III, or tied to a product regulated under Annex I.',
          '**Standard Contractual Clauses (SCCs):** contract terms adopted by the European Commission for transferring personal data outside the EU.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is AI geopolitics?',
            a: 'AI geopolitics is the competition between states over AI models, AI regulation and the chips needed to build AI. The main actors are the United States, China and the European Union. For organizations it affects which tools they can use and where data may be processed.',
          },
          {
            q: 'When does the EU AI Act apply?',
            a: 'It applies in stages. Bans have applied since 2 February 2025, general-purpose AI rules since 2 August 2025 and Article 50 transparency duties since 2 August 2026. High-risk rules apply from 2 December 2027 for Annex III uses and from 2 August 2028 for Annex I products.',
          },
          {
            q: 'Does the EU AI Act apply to non-EU companies?',
            a: 'It can. It covers providers that place AI systems or models on the EU market wherever they are based, and non-EU providers or deployers whose system output is used in the EU.',
          },
          {
            q: 'What are the fines under the EU AI Act?',
            a: 'Up to €35 million or 7% of worldwide annual turnover for prohibited practices, up to €15 million or 3% for most other violations, and up to €7.5 million or 1% for incorrect information. For small and medium-sized companies the lower of the two amounts applies.',
          },
          {
            q: 'Does the US have a federal AI law?',
            a: 'The US has no comprehensive federal AI law. Existing laws, federal agencies and state laws apply to AI. A 2025 executive order targets state AI laws, but we found no enacted federal law that preempts them.',
          },
          {
            q: 'How does China regulate AI?',
            a: 'Through targeted rules led by the Cyberspace Administration of China, covering recommendation algorithms, deepfakes, generative AI, content labelling and human-like AI services. Services able to shape public opinion need a security assessment and filing.',
          },
          {
            q: 'Can EU organizations use DeepSeek?',
            a: 'There is no EU-wide ban, but data protection authorities in Italy and Berlin have acted against the app. Using the hosted service with personal data requires a lawful transfer to China under the GDPR, and the Berlin commissioner stated in June 2025 that the app\'s transfers were unlawful. Running downloaded model weights on your own servers is a different data situation; check it with your data protection officer.',
          },
          {
            q: 'Do US export controls stop China from building AI?',
            a: 'They restrict access to advanced chips and chipmaking equipment, but they have not stopped Chinese developers from releasing competitive models. How much they slow progress is disputed.',
          },
          {
            q: 'What is the Brussels Effect in AI?',
            a: 'It describes companies applying EU rules beyond the EU because one standard is simpler than several. The GDPR is the usual example. How far the AI Act will have the same effect is still open.',
          },
          {
            q: 'What international AI agreements exist?',
            a: 'The Bletchley Declaration of November 2023 was agreed by 28 countries and the EU, including the US and China. The G7 Hiroshima Process published a voluntary code of conduct in October 2023. The Council of Europe Framework Convention on AI opened for signature in September 2024.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'Related Reading',
        items: [
          '[Open Source vs Proprietary LLMs](/prompt-engineering/open-source-vs-proprietary-llms) — how model choice affects control over data',
          '[AI Limitations: What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — limits to consider in risk assessments',
          '[Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security) — security risks in deployed AI systems',
          '[AI Hallucinations](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — why human oversight matters',
          '[RAG Explained](/prompt-engineering/rag-explained) — grounding answers in your own documents',
        ],
      },
    },
  },
  de: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-de.webp',
    title: 'KI-Geopolitik erklärt: EU AI Act vs. USA vs. China (Analyse 2026)',
    seoTitle: 'AI Geopolitik 2026: USA, EU und China analysieren',
    intro: 'Die USA, China und die Europäische Union verfolgen unvereinbare Visionen der KI-Governance — die USA priorisieren Wettbewerbsfähigkeit, China betont staatliche Kontrolle, und die EU baut einen rechtsbasierten Rahmen. Für Organisationen, die KI einsetzen, entstehen daraus konkrete Compliance-Pflichten, Beschaffungsbeschränkungen und Anforderungen an den Datenspeicherort, unabhängig davon, wo sich die Organisation befindet.',
    metaDescription: 'EU AI Act, US-Exportkontrolle, China CAC: drei unvereinbare Frameworks. Auswirkungen auf KI-Beschaffung, Datenlokalisierung und Modellverfügbarkeit 2026.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'KI-Geopolitik',
    leadAnswerBlock: '**KI-Geopolitik beeinflusst, welche Modelle Sie nutzen können, welche Regeln für Ihren Einsatz gelten und ob Sie die Hardware kaufen können. Der EU AI Act erfasst auch Anbieter außerhalb der EU, US-Exportkontrollen beschränken fortschrittliche Chips für China, und China verlangt von öffentlichen generativen KI-Diensten die Einhaltung staatlicher Inhaltsregeln.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/de/prompt-engineering/geopolitics-and-ai',
      headline: 'KI-Geopolitik erklärt: EU AI Act vs. USA vs. China (Analyse 2026)',
      description: 'EU AI Act, US-Exportkontrolle, China CAC: drei unvereinbare Frameworks. Auswirkungen auf KI-Beschaffung, Datenlokalisierung und Modellverfügbarkeit 2026.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'de',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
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
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Was ist KI-Geopolitik?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'KI-Geopolitik ist der Wettbewerb der Staaten um KI-Modelle, KI-Regulierung und die Chips für KI. Die wichtigsten Akteure sind die USA, China und die EU. Für Organisationen bestimmt sie mit, welche Werkzeuge sie nutzen und wo sie Daten verarbeiten dürfen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Ab wann gilt der EU AI Act?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Er gilt stufenweise: Verbote seit dem 2. Februar 2025, Regeln für Allzweckmodelle seit dem 2. August 2025, Transparenzpflichten nach Artikel 50 seit dem 2. August 2026. Hochrisiko-Regeln gelten ab dem 2. Dezember 2027 für Anhang III und ab dem 2. August 2028 für Produkte nach Anhang I.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gilt der EU AI Act für Unternehmen außerhalb der EU?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Das kann er. Er erfasst Anbieter, die KI-Systeme oder -Modelle in der EU in Verkehr bringen, unabhängig vom Sitz, sowie Anbieter und Betreiber außerhalb der EU, deren Systemausgaben in der EU verwendet werden.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie hoch sind die Bußgelder nach dem EU AI Act?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bis 35 Millionen € oder 7 % des weltweiten Jahresumsatzes bei verbotenen Praktiken, bis 15 Millionen € oder 3 % bei den meisten anderen Verstößen und bis 7,5 Millionen € oder 1 % bei falschen Angaben. Bei kleinen und mittleren Unternehmen gilt der niedrigere Betrag.',
          },
        },
        {
          '@type': 'Question',
          name: 'Haben die USA ein KI-Bundesgesetz?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein umfassendes KI-Bundesgesetz gibt es nicht. Bestehende Gesetze, Bundesbehörden und Gesetze der Bundesstaaten gelten für KI. Eine Executive Order von 2025 richtet sich gegen KI-Gesetze der Bundesstaaten, ein verabschiedetes Bundesgesetz, das sie verdrängt, haben wir aber nicht gefunden.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie reguliert China KI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mit gezielten Regeln unter Federführung der Cyberspace Administration of China: für Empfehlungsalgorithmen, Deepfakes, generative KI, Kennzeichnung und menschenähnliche KI-Dienste. Dienste mit Einfluss auf die öffentliche Meinung brauchen Sicherheitsprüfung und Registrierung.',
          },
        },
        {
          '@type': 'Question',
          name: 'Dürfen EU-Organisationen DeepSeek nutzen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein EU-weites Verbot gibt es nicht, aber Datenschutzbehörden in Italien und Berlin sind gegen die App vorgegangen. Die Nutzung des gehosteten Dienstes mit Personendaten setzt eine nach der DSGVO rechtmäßige Übermittlung nach China voraus; die Berliner Datenschutzbeauftragte erklärte im Juni 2025, die Übermittlungen der App seien rechtswidrig. Heruntergeladene Modellgewichte auf eigenen Servern sind datenschutzrechtlich ein anderer Fall; klären Sie ihn mit Ihrem Datenschutzbeauftragten.',
          },
        },
        {
          '@type': 'Question',
          name: 'Stoppen die US-Exportkontrollen Chinas KI-Entwicklung?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sie beschränken den Zugang zu fortschrittlichen Chips und Fertigungsanlagen, haben chinesische Entwickler aber nicht daran gehindert, konkurrenzfähige Modelle zu veröffentlichen. Wie stark sie bremsen, ist umstritten.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was ist der Brussels Effect bei KI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Gemeint ist, dass Unternehmen EU-Regeln auch außerhalb der EU anwenden, weil ein Standard einfacher ist als mehrere. Das übliche Beispiel ist die DSGVO. Ob der AI Act ebenso wirkt, ist noch offen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Welche internationalen KI-Abkommen gibt es?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Die Bletchley-Erklärung vom November 2023 wurde von 28 Ländern und der EU getragen, darunter die USA und China. Der Hiroshima-Prozess der G7 veröffentlichte im Oktober 2023 einen freiwilligen Verhaltenskodex. Die KI-Rahmenkonvention des Europarats liegt seit September 2024 zur Unterzeichnung auf.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'key-takeaways',
      },
      {
        label: 'Kurzfakten: KI-Geopolitik im Überblick',
        anchor: 'quickFacts',
      },
      {
        label: 'KI-Regulierung im Vergleich: EU, USA und China',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'Der EU AI Act: Was er verlangt',
        anchor: 'euAiAct',
      },
      {
        label: 'Digital Omnibus: Hochrisiko-Frist auf Dezember 2027 verschoben',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'Nationale KI-Regeln neben dem EU AI Act',
        anchor: 'nationalRules',
      },
      {
        label: 'KI-Politik der USA: Executive Orders und Staatengesetze',
        anchor: 'usStrategy',
      },
      {
        label: 'Chips und Exportkontrollen: Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'Chinas KI-Regeln: CAC, Inhaltspflichten und Registrierung',
        anchor: 'chinaStrategy',
      },
      {
        label: 'KI für Nutzer in China bereitstellen',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek und das KI-Rennen zwischen USA und China',
        anchor: 'deepseek',
      },
      {
        label: 'Geopolitische KI-Risiken: Was Organisationen tun sollten',
        anchor: 'organizationsImplications',
      },
      {
        label: 'Das Wichtigste für Prompt Engineers',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'Häufige Fehler beim grenzüberschreitenden KI-Einsatz',
        anchor: 'commonMistakes',
      },
      {
        label: 'Wichtige Begriffe',
        anchor: 'definitions',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterlesen',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'KI ist eine strategische Technologie: USA, China und EU konkurrieren darum mit unterschiedlichen Mitteln.',
          'Staaten konkurrieren um drei Ressourcen: Rechenleistung (Chips), KI-Fachkräfte und Daten.',
          'KI wirkt gleichzeitig auf Wirtschaftskraft, militärische Fähigkeiten und Cybermacht.',
          'Der EU AI Act ist das erste umfassende verbindliche KI-Gesetz; Bußgelder reichen bis 35 Millionen € oder 7 % des weltweiten Jahresumsatzes. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'Die Verbote gelten seit dem 2. Februar 2025, die Regeln für KI-Modelle mit allgemeinem Verwendungszweck seit dem 2. August 2025, die Transparenzpflichten nach Artikel 50 seit dem 2. August 2026.',
          'Der Digital Omnibus hat die Hochrisiko-Frist auf den 2. Dezember 2027 (Anhang III) und den 2. August 2028 (Anhang I) verschoben.',
          'Die USA haben kein umfassendes KI-Bundesgesetz; ob Bundesrecht die KI-Gesetze der Bundesstaaten verdrängt, ist offen.',
          'US-Exportkontrollen begrenzen Chinas Zugang zu fortschrittlichen KI-Chips, dennoch haben chinesische Entwickler wie DeepSeek konkurrenzfähige Modelle veröffentlicht.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'Kurzfakten: KI-Geopolitik im Überblick',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'KI-Geopolitik ist der Wettbewerb der Staaten um KI-Modelle, KI-Regeln und die Chips, die man für KI braucht.',
          },
          {
            type: 'in-plain-terms',
            text: 'Welches KI-Werkzeug Sie zu welchen Bedingungen nutzen dürfen, hängt zunehmend davon ab, wo Sie und Ihre Nutzer sind.',
          },
        ],
        items: [
          '**Private KI-Investitionen 2025:** USA 285,9 Milliarden $, China 12,4 Milliarden $, laut [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). Der Bericht weist darauf hin, dass private Zahlen Chinas Ausgaben wegen staatlicher Lenkungsfonds wohl unterschätzen.',
          '**KI-Patente:** Laut demselben Bericht entfielen 2024 74,2 % der weltweit erteilten KI-Patente auf China.',
          '**Chips:** Das niederländische Unternehmen [ASML](https://www.asml.com/en/products/euv-lithography-systems) ist der einzige Anbieter von EUV-Lithografiemaschinen, und TSMC aus Taiwan fertigt viele der fortschrittlichsten KI-Chips.',
          '**US-Chipförderung:** Der CHIPS and Science Act vom August 2022 stellt rund 52 Milliarden $ für Halbleiterfertigung und Forschung bereit.',
          '**EU-Chipförderung:** Der Europäische Chips Act, seit September 2023 in Kraft, soll 43 Milliarden € an öffentlichen und privaten Investitionen mobilisieren.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'KI-Regulierung im Vergleich: EU, USA und China',
        content: [
          '**Die EU reguliert KI nach Risiko in einem verbindlichen Gesetz, die USA setzen auf bestehende Gesetze, Regierungsanordnungen und Recht der Bundesstaaten, China erlässt gezielte Regeln für einzelne KI-Dienste.**',
        ],
        tableFormat: true,
        columns: [
          'Kriterium',
          'Europäische Union',
          'USA',
          'China',
        ],
        rows: [
          {
            Kriterium: 'Ansatz',
            'Europäische Union': 'Risikobasiert, ein Gesetz',
            USA: 'Fachrecht und Staatenrecht',
            China: 'Regeln je Diensttyp',
          },
          {
            Kriterium: 'Kerninstrument',
            'Europäische Union': 'AI Act und DSGVO',
            USA: 'Kein umfassendes Bundesgesetz',
            China: 'Regeln für generative KI (2023)',
          },
          {
            Kriterium: 'Zuständig',
            'Europäische Union': 'AI Office / nationale Behörden',
            USA: 'FTC, Fachbehörden, Staaten',
            China: 'Cyberspace-Behörde (CAC)',
          },
          {
            Kriterium: 'Sanktionen',
            'Europäische Union': 'Bis 35 Mio. € oder 7 % Umsatz',
            USA: 'Je nach angewandtem Gesetz',
            China: 'Nach dem verletzten Gesetz',
          },
          {
            Kriterium: 'Personendaten',
            'Europäische Union': 'DSGVO',
            USA: 'Fach- und Staatenrecht',
            China: 'PIPL (2021)',
          },
          {
            Kriterium: 'Wirkung im Ausland',
            'Europäische Union': 'Erfasst Nicht-EU-Anbieter',
            USA: 'Exportkontrollen für Chips',
            China: 'Dienste, die in China angeboten werden',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'Der EU AI Act: Was er verlangt',
        content: [
          '**Der EU AI Act ordnet KI nach Risiko: Manche Praktiken sind verboten, Hochrisiko-Systeme haben umfangreiche Pflichten, bestimmte Systeme müssen transparent sein, die meisten übrigen Anwendungen haben keine neuen Pflichten.** Das Europäische Parlament nahm ihn am 13. März 2024 an (523 zu 46 Stimmen, 49 Enthaltungen), in Kraft trat er am 1. August 2024.',
          'Er gilt für Anbieter, die KI-Systeme oder -Modelle in der EU in Verkehr bringen, unabhängig von ihrem Sitz, für Betreiber mit Sitz in der EU und für Anbieter und Betreiber außerhalb der EU, deren Systemausgaben in der EU verwendet werden.',
        ],
        items: [
          '**Verbotene Praktiken (seit 2. Februar 2025):** zum Beispiel Social Scoring, schädliche Manipulation, Ausnutzen von Schwächen, ungezieltes Auslesen von Gesichtsbildern, Emotionserkennung am Arbeitsplatz und in Schulen sowie biometrische Echtzeit-Fernidentifizierung durch die Polizei im öffentlichen Raum außerhalb enger Ausnahmen.',
          '**Neue Verbote (ab 2. Dezember 2026):** KI-Systeme, die intime Darstellungen ohne Einwilligung oder Darstellungen sexuellen Kindesmissbrauchs erzeugen.',
          '**KI-Modelle mit allgemeinem Verwendungszweck (seit 2. August 2025):** Anbieter müssen technische Dokumentation führen, eine Urheberrechtsstrategie festlegen und eine Zusammenfassung der Trainingsinhalte veröffentlichen. Für Modelle mit vermutetem systemischem Risiko (über 10^25 FLOPs Trainingsaufwand) gelten Zusatzpflichten wie Bewertungen und Meldungen von Vorfällen.',
          '**Transparenz, Artikel 50 (seit 2. August 2026):** Menschen müssen erfahren, wenn sie mit einem KI-System interagieren, und Deepfakes müssen offengelegt werden. Generative Systeme, die schon vorher am Markt waren, hatten für die maschinenlesbare Kennzeichnung bis 2. Dezember 2026 Zeit.',
          '**Hochrisiko-Systeme, Anhang III (ab 2. Dezember 2027):** Anwendungen wie Personalauswahl, Kreditbewertung, Bildung, Strafverfolgung und Grenzkontrolle brauchen Risikomanagement, Dokumentation, menschliche Aufsicht und Konformitätsbewertung.',
          '**Hochrisiko-KI in regulierten Produkten, Anhang I (ab 2. August 2028).**',
          '**Höchstbußgelder:** 35 Millionen € oder 7 % des weltweiten Jahresumsatzes bei verbotenen Praktiken; 15 Millionen € oder 3 % bei den meisten anderen Verstößen; 7,5 Millionen € oder 1 % bei falschen Angaben. Es gilt der höhere Betrag, bei kleinen und mittleren Unternehmen der niedrigere.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Keine Rechtsberatung',
            text: 'Diese Seite ist ein allgemeiner Überblick und keine Rechtsberatung. Prüfen Sie die amtlichen Rechtstexte und holen Sie vor Compliance-Entscheidungen qualifizierten Rechtsrat ein.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Digital Omnibus: Hochrisiko-Frist auf Dezember 2027 verschoben',
        content: [
          '**Der Digital Omnibus zur KI, [Verordnung (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes), wurde am 24. Juli 2026 veröffentlicht und trat am 27. Juli 2026 in Kraft.** Er verschob die Hochrisiko-Frist für Anhang III vom 2. August 2026 auf den 2. Dezember 2027 und die Frist für Anhang I auf den 2. August 2028.',
          'Die Verbote, die Regeln für Modelle mit allgemeinem Verwendungszweck und die Transparenzpflichten nach Artikel 50 wurden nicht in gleicher Weise verschoben. Wenn Sie für Nutzer in der EU einen Chatbot betreiben oder KI-generierte Medien veröffentlichen, prüfen Sie diese Pflichten jetzt.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'Nationale KI-Regeln neben dem EU AI Act',
        content: [
          '**Mehrere Länder ergänzen eigene KI-Gesetze oder Behörden, daher deckt ein einziges Compliance-Setup selten jeden Markt ab.**',
        ],
        items: [
          '**Frankreich:** richtete im Februar 2025 den AI Action Summit in Paris aus und ist Sitz von [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/), das im September 2026 eine Finanzierungsrunde über 3 Milliarden € bekannt gab.',
          '**Italien:** verabschiedete im September 2025 ein nationales KI-Gesetz (Gesetz 132/2025), das den AI Act ergänzt.',
          '**Spanien:** gründete mit AESIA eine eigene Behörde für KI-Aufsicht.',
          '**Vereinigtes Königreich:** hat kein sektorübergreifendes KI-Gesetz; bestehende Aufsichtsbehörden wenden ihre eigenen Regeln an. Das 2023 gegründete AI Safety Institute heißt seit Februar 2025 AI Security Institute.',
          '**Schweiz:** beschloss 2025, die KI-Konvention des Europarats zu ratifizieren; die [Vernehmlassungsvorlage](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) wird 2027 erwartet.',
          '**Japan:** verabschiedete im Mai 2025 den AI Promotion Act, der KI fördern soll und keine Bußgelder vorsieht.',
          '**Südkorea:** Das KI-Basisgesetz gilt seit dem 22. Januar 2026 und kann auch ausländische Unternehmen erfassen.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'KI-Politik der USA: Executive Orders und Staatengesetze',
        content: [
          '**Die USA haben kein umfassendes KI-Bundesgesetz. Die Bundespolitik setzt seit 2025 auf Wettbewerbsfähigkeit, während Bundesstaaten eigene Regeln erlassen.**',
        ],
        items: [
          '**Januar 2025:** Präsident Trump hob die Executive Order 14110 auf, Präsident Bidens KI-Sicherheitsanordnung von 2023.',
          '**Juli 2025:** Das Weiße Haus veröffentlichte den „America’s AI Action Plan“.',
          '**11. Dezember 2025:** Die [Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) wies das Justizministerium an, KI-Gesetze der Bundesstaaten anzufechten. Die Anordnung selbst hebt kein Staatengesetz auf.',
          '**März 2026:** Das Weiße Haus übermittelte dem Kongress Gesetzgebungsempfehlungen, darunter den Vorrang vor KI-Gesetzen der Bundesstaaten. Ein verabschiedetes Bundesgesetz dazu haben wir nicht gefunden.',
          '**Juli 2026:** Die FTC veröffentlichte den Entwurf einer Grundsatzerklärung zur Genauigkeit von KI und zum Vorrang vor Staatenrecht. Eine endgültige Fassung haben wir nicht gefunden.',
          '**Colorado:** [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189), im Mai 2026 unterzeichnet, ersetzte den Colorado AI Act von 2024 durch engere Regeln zu automatisierten Entscheidungen, die ab 1. Januar 2027 gelten sollen. Prüfen Sie, ob Gerichtsentscheidungen das ändern.',
          '**Freiwilliger Standard:** Das [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) (Januar 2023) ist verbreitet, aber nicht bindend.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'Chips und Exportkontrollen: Nvidia, TSMC, ASML',
        content: [
          '**Fortschrittliche Chips sind der wichtigste Druckpunkt: Wenige Unternehmen in wenigen Ländern stellen die Hardware für Spitzen-KI her, und Regierungen kontrollieren, wohin sie gelangen darf.**',
        ],
        items: [
          '**Oktober 2022:** Die USA beschränkten Exporte fortschrittlicher KI-Chips und Fertigungsanlagen nach China und verschärften die Regeln im Oktober 2023 und Dezember 2024.',
          '**Verbündete:** Die Niederlande und Japan führten 2023 eigene Kontrollen für Chipfertigungsanlagen ein.',
          '**Januar 2026:** Die USA stellten Nvidia-Chips der H200-Klasse für China auf [Einzelfallgenehmigung](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) mit Auflagen um. Laut Presseberichten begrenzt China seinerseits die Käufe. Dieser Bereich ändert sich schnell.',
          '**Taiwan:** Weil TSMC die fortschrittliche Fertigung in Taiwan konzentriert, ist die Sicherheit der Insel ein globales Lieferrisiko.',
          '**Europa:** Intel sagte im Juli 2025 sein geplantes Werk in Magdeburg ab; das von TSMC geführte ESMC-Werk in Dresden soll bis Ende 2027 die Produktion aufnehmen.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'Chinas KI-Regeln: CAC, Inhaltspflichten und Registrierung',
        content: [
          '**China reguliert KI Dienst für Dienst. Federführend ist die Cyberspace Administration of China (CAC), und öffentliche generative KI-Dienste müssen ihre Inhalte an staatlichen Vorgaben ausrichten, einschließlich der „sozialistischen Kernwerte“.**',
        ],
        items: [
          '**März 2022:** Regeln für Empfehlungsalgorithmen verlangen von bestimmten Anbietern eine Registrierung des Algorithmus und eine Möglichkeit, die Personalisierung abzuschalten.',
          '**Januar 2023:** Regeln für „Deep Synthesis“ (Deepfake-Dienste) traten in Kraft.',
          '**August 2023:** Die vorläufigen Maßnahmen für generative KI-Dienste traten in Kraft. Dienste, die die öffentliche Meinung beeinflussen können, brauchen vor dem Start eine Sicherheitsprüfung und eine Algorithmus-Registrierung.',
          '**September 2025:** [Kennzeichnungsregeln für KI-Inhalte](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) traten in Kraft; sie verlangen sichtbare und verborgene Kennzeichen.',
          '**Juli 2026:** Regeln für [menschenähnliche KI-Interaktionsdienste](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules), etwa Companion-Apps, traten in Kraft.',
          '**Personendaten:** Das PIPL (2021) erlaubt Übermittlungen ins Ausland nur auf festgelegten Wegen, etwa Sicherheitsprüfung, Standardvertrag oder Zertifizierung, mit einigen Ausnahmen.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'KI für Nutzer in China bereitstellen',
        content: [
          '**Ein Produkt für Nutzer in Festlandchina braucht in der Regel ein lokal registriertes Modell und eine lokale Gesellschaft oder einen Partner.** OpenAI, Anthropic und Google führen Festlandchina nicht als unterstützten Standort ihrer APIs; chinesische Modellfamilien sind unter anderem Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM und DeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'Anbieter moderieren Anfragen und Ausgaben. Lesen Sie in der API-Dokumentation nach, wie eine blockierte Anfrage gemeldet wird, behandeln Sie diesen Fall im Code und verlassen Sie sich nicht allein auf den HTTP-Statuscode.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek und das KI-Rennen zwischen USA und China',
        content: [
          '**DeepSeek-R1, veröffentlicht im Januar 2025, zeigte, dass ein chinesisches Labor trotz Chip-Beschränkungen Ergebnisse nahe an führenden US-Reasoning-Modellen melden konnte.** In [DeepSeeks eigener Studie](https://arxiv.org/abs/2501.12948) erreichte R1 79,8 % bei AIME 2024 gegenüber 79,2 % für OpenAI o1 und 97,3 % gegenüber 96,4 % bei MATH-500. Das sind Angaben des Entwicklers.',
          'Die oft zitierten Kosten von unter 6 Millionen $ stammen aus dem [DeepSeek-V3-Bericht](https://arxiv.org/abs/2412.19437), nicht von R1. Sie umfassen nur den finalen Trainingslauf auf Nvidia-H800-Chips zu einem angenommenen Mietpreis, ohne Forschung und Experimente.',
        ],
        items: [
          '**Italien:** Die Datenschutzbehörde beschränkte im Januar 2025 DeepSeeks Verarbeitung der Daten italienischer Nutzer. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**Deutschland:** Im Juni 2025 [meldete die Berliner Datenschutzbeauftragte die App an Apple und Google](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) als rechtswidrigen Inhalt und verwies auf Datenübermittlungen nach China.',
          '**USA:** Im Oktober 2026 [wies das Heimatschutzministerium zivile Bundesbehörden an](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/), DeepSeek-Produkte zu entfernen; Ausnahmen sind auf Antrag möglich.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'Geopolitische KI-Risiken: Was Organisationen tun sollten',
        content: [
          '**Wissen Sie, welche Modelle Sie nutzen, wohin die Daten gehen und welche Gesetze für Ihre Nutzer gelten.**',
        ],
        items: [
          '**Erfassen Sie Ihre KI-Systeme** und ordnen Sie jedem eine Risikokategorie nach dem AI Act zu.',
          '**Erfüllen Sie die schon geltenden Pflichten:** Verbote, Transparenz nach Artikel 50 und DSGVO bei Personendaten.',
          '**Planen Sie für den 2. Dezember 2027**, wenn Sie KI in einem Bereich aus Anhang III einsetzen, etwa Personalauswahl oder Kredit.',
          '**Prüfen Sie Datenübermittlungen:** In die USA können sie sich bei zertifizierten Unternehmen auf das EU-US Data Privacy Framework oder auf Standardvertragsklauseln stützen; für China gibt es keinen Angemessenheitsbeschluss der EU.',
          '**Trennen Sie gehostete API und heruntergeladene Gewichte:** Die API eines chinesischen Anbieters sendet Daten an diesen Anbieter; ein Open-Weights-Modell auf eigenen Servern tut das nicht, Beschaffungsregeln und Lizenzen gelten aber weiterhin.',
          '**Halten Sie ein Ersatzmodell bereit**, falls sich Anbieter, Lizenz oder Exportregel ändern.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'Das Wichtigste für Prompt Engineers',
        items: [
          'Halten Sie Prompts übertragbar, damit Sie das Modell wechseln können, wenn sich eine Regel oder ein Anbieter ändert.',
          'Geben Sie keine Personendaten ohne Rechtsgrundlage und geprüften Datenweg in einen Prompt ein.',
          'Selbst-Hosting hält Prompts auf Ihrer eigenen Infrastruktur, macht ein System aber nicht von selbst DSGVO- oder AI-Act-konform.',
          'Testen Sie denselben Prompt mit mehreren Modellen; Ablehnungen und Filter unterscheiden sich je nach Anbieter. [PromptQuorum](/de) kann einen Prompt gleichzeitig an mehrere Modelle senden.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'Häufige Fehler beim grenzüberschreitenden KI-Einsatz',
        mistakes: [
          {
            mistake: 'Anzunehmen, der EU AI Act gelte nicht für Unternehmen außerhalb der EU.',
            problem: 'Das Gesetz kann Anbieter und Betreiber außerhalb der EU erfassen.',
            fix: 'Prüfen Sie, ob Ihr System in der EU angeboten oder seine Ausgabe dort verwendet wird.',
          },
          {
            mistake: 'Das Datum 2027 als Aufschub des gesamten Gesetzes zu verstehen.',
            problem: 'Verbote, Regeln für Allzweckmodelle und Transparenzpflichten gelten bereits.',
            fix: 'Trennen Sie die Hochrisiko-Frist von den heute geltenden Pflichten.',
          },
          {
            mistake: 'Anzunehmen, die Compliance des Modellanbieters decke Ihr Produkt ab.',
            problem: 'Anbieter und Betreiber von KI-Systemen haben eigene Pflichten.',
            fix: 'Bewerten und dokumentieren Sie Ihren eigenen Anwendungsfall.',
          },
          {
            mistake: 'Daten von Nutzern in China ohne PIPL-Prüfung ins Ausland zu senden.',
            problem: 'Übermittlungen brauchen einen zulässigen Weg oder eine Ausnahme.',
            fix: 'Lassen Sie den Weg rechtlich prüfen oder verarbeiten Sie die Daten in China.',
          },
          {
            mistake: 'Chip-Exportkontrollen oder Modellverfügbarkeit als fest anzusehen.',
            problem: 'Die Genehmigungspraxis änderte sich zwischen 2022 und 2026 mehrfach.',
            fix: 'Überprüfen Sie Anbieter und Hardwarepläne regelmäßig.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'Wichtige Begriffe',
        items: [
          '**KI-Geopolitik:** wie Staaten KI-Fähigkeiten, KI-Regeln und KI-Lieferketten nutzen, um Macht und Einfluss zu gewinnen.',
          '**Brussels Effect:** ein von der Rechtsprofessorin Anu Bradford geprägter Begriff dafür, dass EU-Regeln faktisch weltweite Standards werden, weil Unternehmen sie auch außerhalb der EU anwenden.',
          '**KI-Modell mit allgemeinem Verwendungszweck (GPAI):** nach dem AI Act ein Modell, das viele Aufgaben erfüllen und in viele Systeme eingebaut werden kann.',
          '**Hochrisiko-KI-System:** ein System in einer Anwendung aus Anhang III oder in Verbindung mit einem Produkt nach Anhang I.',
          '**Standardvertragsklauseln (SCCs):** von der Europäischen Kommission erlassene Vertragsklauseln für Übermittlungen personenbezogener Daten aus der EU.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist KI-Geopolitik?',
            a: 'KI-Geopolitik ist der Wettbewerb der Staaten um KI-Modelle, KI-Regulierung und die Chips für KI. Die wichtigsten Akteure sind die USA, China und die EU. Für Organisationen bestimmt sie mit, welche Werkzeuge sie nutzen und wo sie Daten verarbeiten dürfen.',
          },
          {
            q: 'Ab wann gilt der EU AI Act?',
            a: 'Er gilt stufenweise: Verbote seit dem 2. Februar 2025, Regeln für Allzweckmodelle seit dem 2. August 2025, Transparenzpflichten nach Artikel 50 seit dem 2. August 2026. Hochrisiko-Regeln gelten ab dem 2. Dezember 2027 für Anhang III und ab dem 2. August 2028 für Produkte nach Anhang I.',
          },
          {
            q: 'Gilt der EU AI Act für Unternehmen außerhalb der EU?',
            a: 'Das kann er. Er erfasst Anbieter, die KI-Systeme oder -Modelle in der EU in Verkehr bringen, unabhängig vom Sitz, sowie Anbieter und Betreiber außerhalb der EU, deren Systemausgaben in der EU verwendet werden.',
          },
          {
            q: 'Wie hoch sind die Bußgelder nach dem EU AI Act?',
            a: 'Bis 35 Millionen € oder 7 % des weltweiten Jahresumsatzes bei verbotenen Praktiken, bis 15 Millionen € oder 3 % bei den meisten anderen Verstößen und bis 7,5 Millionen € oder 1 % bei falschen Angaben. Bei kleinen und mittleren Unternehmen gilt der niedrigere Betrag.',
          },
          {
            q: 'Haben die USA ein KI-Bundesgesetz?',
            a: 'Ein umfassendes KI-Bundesgesetz gibt es nicht. Bestehende Gesetze, Bundesbehörden und Gesetze der Bundesstaaten gelten für KI. Eine Executive Order von 2025 richtet sich gegen KI-Gesetze der Bundesstaaten, ein verabschiedetes Bundesgesetz, das sie verdrängt, haben wir aber nicht gefunden.',
          },
          {
            q: 'Wie reguliert China KI?',
            a: 'Mit gezielten Regeln unter Federführung der Cyberspace Administration of China: für Empfehlungsalgorithmen, Deepfakes, generative KI, Kennzeichnung und menschenähnliche KI-Dienste. Dienste mit Einfluss auf die öffentliche Meinung brauchen Sicherheitsprüfung und Registrierung.',
          },
          {
            q: 'Dürfen EU-Organisationen DeepSeek nutzen?',
            a: 'Ein EU-weites Verbot gibt es nicht, aber Datenschutzbehörden in Italien und Berlin sind gegen die App vorgegangen. Die Nutzung des gehosteten Dienstes mit Personendaten setzt eine nach der DSGVO rechtmäßige Übermittlung nach China voraus; die Berliner Datenschutzbeauftragte erklärte im Juni 2025, die Übermittlungen der App seien rechtswidrig. Heruntergeladene Modellgewichte auf eigenen Servern sind datenschutzrechtlich ein anderer Fall; klären Sie ihn mit Ihrem Datenschutzbeauftragten.',
          },
          {
            q: 'Stoppen die US-Exportkontrollen Chinas KI-Entwicklung?',
            a: 'Sie beschränken den Zugang zu fortschrittlichen Chips und Fertigungsanlagen, haben chinesische Entwickler aber nicht daran gehindert, konkurrenzfähige Modelle zu veröffentlichen. Wie stark sie bremsen, ist umstritten.',
          },
          {
            q: 'Was ist der Brussels Effect bei KI?',
            a: 'Gemeint ist, dass Unternehmen EU-Regeln auch außerhalb der EU anwenden, weil ein Standard einfacher ist als mehrere. Das übliche Beispiel ist die DSGVO. Ob der AI Act ebenso wirkt, ist noch offen.',
          },
          {
            q: 'Welche internationalen KI-Abkommen gibt es?',
            a: 'Die Bletchley-Erklärung vom November 2023 wurde von 28 Ländern und der EU getragen, darunter die USA und China. Der Hiroshima-Prozess der G7 veröffentlichte im Oktober 2023 einen freiwilligen Verhaltenskodex. Die KI-Rahmenkonvention des Europarats liegt seit September 2024 zur Unterzeichnung auf.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'Weiterlesen',
        items: [
          '[Open-Source- vs. proprietäre LLMs](/de/prompt-engineering/open-source-vs-proprietary-llms) — wie die Modellwahl die Datenkontrolle beeinflusst',
          '[Grenzen von LLMs](/de/prompt-engineering/ai-limitations-what-llms-cant-do) — Grenzen, die in Risikobewertungen gehören',
          '[Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security) — Sicherheitsrisiken produktiver KI-Systeme',
          '[KI-Halluzinationen](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — warum menschliche Aufsicht zählt',
          '[RAG erklärt](/de/prompt-engineering/rag-explained) — Antworten auf eigene Dokumente stützen',
        ],
      },
    },
  },
  es: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-es.webp',
    title: 'Geopolítica de la IA explicada: EU AI Act vs. EE.UU. vs. China (Análisis 2026)',
    seoTitle: 'Geopolítica de la IA 2026: Análisis EE.UU., UE y China',
    intro: 'EE.UU., China y la Unión Europea persiguen visiones incompatibles de la gobernanza de la IA — EE.UU. prioriza la competitividad, China enfatiza el control estatal y la UE construye un marco legal basado en derechos. Para las organizaciones que despliegan IA, estas diferencias se traducen en obligaciones de cumplimiento concretas, restricciones de adquisición y requisitos de residencia de datos que aplican independientemente de dónde esté radicada la organización.',
    metaDescription: 'EU AI Act, controles de exportación de EE. UU. y CAC de China: tres marcos incompatibles. Cómo afectan a la compra de IA y la residencia de datos en 2026.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI Geopolitics',
    leadAnswerBlock: '**La geopolítica de la IA influye en qué modelos puedes usar, qué normas rigen tu despliegue y si puedes comprar el hardware. El Reglamento de IA de la UE alcanza a proveedores de fuera de la UE, los controles de exportación de EE. UU. restringen los chips avanzados a China y China exige a los servicios públicos de IA generativa cumplir normas estatales de contenido.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/es/prompt-engineering/geopolitics-and-ai',
      headline: 'Geopolítica de la IA explicada: EU AI Act vs. EE.UU. vs. China (Análisis 2026)',
      description: 'EU AI Act, controles de exportación de EE. UU. y CAC de China: tres marcos incompatibles. Cómo afectan a la compra de IA y la residencia de datos en 2026.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'es',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'es'),
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué es la geopolítica de la IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Es la competencia entre Estados por los modelos de IA, su regulación y los chips necesarios. Los actores principales son EE. UU., China y la UE. Para las organizaciones influye en qué herramientas pueden usar y dónde tratar los datos.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuándo se aplica el Reglamento de IA de la UE?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Por fases: prohibiciones desde el 2 de febrero de 2025, modelos de uso general desde el 2 de agosto de 2025 y transparencia del artículo 50 desde el 2 de agosto de 2026. El alto riesgo, desde el 2 de diciembre de 2027 (anexo III) y el 2 de agosto de 2028 (anexo I).',
          },
        },
        {
          '@type': 'Question',
          name: '¿Afecta a empresas de fuera de la UE?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Puede afectarlas. Cubre a quienes comercializan sistemas o modelos en la UE, estén donde estén, y a proveedores o responsables de fuera cuyos resultados se usen en la UE.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué multas prevé?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Hasta 35 millones € o el 7 % de la facturación mundial por prácticas prohibidas, 15 millones € o el 3 % por la mayoría de las demás infracciones y 7.5 millones € o el 1 % por información incorrecta. Para pymes rige la cifra menor.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Tiene EE. UU. una ley federal de IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No tiene una ley federal integral. Se aplican leyes existentes, agencias y leyes estatales. Una orden ejecutiva de 2025 apunta contra las leyes estatales, pero no hemos encontrado una ley federal aprobada que las sustituya.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo regula China la IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Con normas específicas lideradas por la Administración del Ciberespacio: algoritmos de recomendación, deepfakes, IA generativa, etiquetado y servicios de apariencia humana. Los servicios que pueden influir en la opinión pública necesitan evaluación y registro.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puede una organización de la UE usar DeepSeek?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No hay una prohibición en toda la UE, pero las autoridades de protección de datos de Italia y Berlín han actuado contra la app. Usar el servicio alojado con datos personales exige una transferencia a China conforme al RGPD; la comisionada de Berlín declaró en junio de 2025 que las transferencias de la app eran ilícitas. Ejecutar los pesos en servidores propios es un caso distinto; consúltalo con tu delegado de protección de datos.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Frenan los controles de EE. UU. la IA china?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Restringen el acceso a chips y equipos avanzados, pero no han impedido que desarrolladores chinos publiquen modelos competitivos. Cuánto la frenan es objeto de debate.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué es el efecto Bruselas en IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Que las empresas apliquen las normas de la UE fuera de ella porque un solo estándar es más sencillo. El ejemplo habitual es el RGPD. Está por ver si el Reglamento de IA tendrá el mismo efecto.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué acuerdos internacionales sobre IA existen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La Declaración de Bletchley (noviembre de 2023) reunió a 28 países y la UE, incluidos EE. UU. y China. El Proceso de Hiroshima del G7 publicó un código de conducta voluntario en octubre de 2023. El Convenio Marco del Consejo de Europa sobre IA está abierto a la firma desde septiembre de 2024.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'key-takeaways',
      },
      {
        label: 'Datos clave de la geopolítica de la IA',
        anchor: 'quickFacts',
      },
      {
        label: 'Regulación de la IA: UE, EE. UU. y China comparados',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'El Reglamento de IA de la UE: qué exige',
        anchor: 'euAiAct',
      },
      {
        label: 'Ómnibus digital: el plazo de alto riesgo pasa a diciembre de 2027',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'Normas nacionales de IA más allá del Reglamento',
        anchor: 'nationalRules',
      },
      {
        label: 'Política de IA de EE. UU.: órdenes ejecutivas y leyes estatales',
        anchor: 'usStrategy',
      },
      {
        label: 'Chips y controles de exportación: Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'Las normas de IA de China: CAC, contenidos y registros',
        anchor: 'chinaStrategy',
      },
      {
        label: 'Desplegar IA para usuarios en China',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek y la carrera de IA entre EE. UU. y China',
        anchor: 'deepseek',
      },
      {
        label: 'Riesgos geopolíticos de la IA: qué deben hacer las organizaciones',
        anchor: 'organizationsImplications',
      },
      {
        label: 'Claves para prompt engineers',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'Errores comunes al desplegar IA en varios países',
        anchor: 'commonMistakes',
      },
      {
        label: 'Definiciones clave',
        anchor: 'definitions',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'La IA es una tecnología estratégica: EE. UU., China y la UE compiten por ella con herramientas distintas.',
          'Los países compiten por tres recursos: cómputo (chips), talento y datos.',
          'La IA afecta a la vez a la competitividad económica, la capacidad militar y el poder cibernético.',
          'El Reglamento de IA de la UE es la primera ley integral y vinculante sobre IA; las multas llegan a 35 millones de € o el 7 % de la facturación mundial anual. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'Las prohibiciones se aplican desde el 2 de febrero de 2025, las normas sobre modelos de uso general desde el 2 de agosto de 2025 y la transparencia del artículo 50 desde el 2 de agosto de 2026.',
          'El ómnibus digital trasladó el plazo de alto riesgo al 2 de diciembre de 2027 (anexo III) y al 2 de agosto de 2028 (anexo I).',
          'EE. UU. no tiene una ley federal integral de IA; sigue abierto si se anularán las leyes estatales.',
          'Los controles de exportación limitan el acceso de China a chips avanzados, pero desarrolladores chinos como DeepSeek han publicado modelos competitivos.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'Datos clave de la geopolítica de la IA',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'La geopolítica de la IA es la competencia entre Estados por los modelos, las normas y los chips que la IA necesita.',
          },
          {
            type: 'in-plain-terms',
            text: 'Qué herramienta de IA puedes usar, y en qué condiciones, depende cada vez más de dónde estén tú y tus usuarios.',
          },
        ],
        items: [
          '**Inversión privada en IA en 2025:** EE. UU. 285.900 millones $, China 12.400 millones $, según el [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). El informe advierte que las cifras privadas probablemente infraestiman el gasto chino por los fondos estatales.',
          '**Patentes:** China sumó el 74.2 % de las patentes de IA concedidas en el mundo en 2024, según el mismo informe.',
          '**Chips:** la neerlandesa [ASML](https://www.asml.com/en/products/euv-lithography-systems) es el único proveedor de máquinas de litografía EUV, y la taiwanesa TSMC fabrica gran parte de los chips de IA más avanzados.',
          '**Fondos de EE. UU.:** la CHIPS and Science Act de agosto de 2022 aporta unos 52.000 millones $ para fabricación e investigación de semiconductores.',
          '**Fondos de la UE:** la Ley Europea de Chips, en vigor desde septiembre de 2023, busca movilizar 43.000 millones € de inversión pública y privada.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'Regulación de la IA: UE, EE. UU. y China comparados',
        content: [
          '**La UE regula la IA según el riesgo con una ley vinculante, EE. UU. recurre a leyes existentes, órdenes ejecutivas y leyes estatales, y China dicta normas específicas por tipo de servicio.**',
        ],
        tableFormat: true,
        columns: [
          'Aspecto',
          'Unión Europea',
          'Estados Unidos',
          'China',
        ],
        rows: [
          {
            Aspecto: 'Enfoque',
            'Unión Europea': 'Por riesgo, una sola ley',
            'Estados Unidos': 'Leyes sectoriales y estatales',
            China: 'Normas por tipo de servicio',
          },
          {
            Aspecto: 'Norma central',
            'Unión Europea': 'Reglamento de IA y RGPD',
            'Estados Unidos': 'Sin ley federal integral',
            China: 'Medidas de IA generativa (2023)',
          },
          {
            Aspecto: 'Autoridad',
            'Unión Europea': 'Oficina de IA / autoridades nacionales',
            'Estados Unidos': 'FTC, agencias, estados',
            China: 'Administración del Ciberespacio (CAC)',
          },
          {
            Aspecto: 'Sanciones',
            'Unión Europea': 'Hasta 35 M€ o 7 % de facturación',
            'Estados Unidos': 'Según la ley aplicada',
            China: 'Según la ley infringida',
          },
          {
            Aspecto: 'Datos personales',
            'Unión Europea': 'RGPD',
            'Estados Unidos': 'Leyes sectoriales y estatales',
            China: 'PIPL (2021)',
          },
          {
            Aspecto: 'Alcance exterior',
            'Unión Europea': 'Incluye proveedores de fuera',
            'Estados Unidos': 'Control de exportación de chips',
            China: 'Servicios ofrecidos en China',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'El Reglamento de IA de la UE: qué exige',
        content: [
          '**El Reglamento clasifica la IA por riesgo: algunas prácticas están prohibidas, los sistemas de alto riesgo tienen obligaciones estrictas, ciertos sistemas deben ser transparentes y la mayoría de los demás usos no tienen obligaciones nuevas.** El Parlamento Europeo lo aprobó el 13 de marzo de 2024 (523 votos a favor, 46 en contra, 49 abstenciones) y entró en vigor el 1 de agosto de 2024.',
          'Se aplica a los proveedores que comercializan sistemas o modelos de IA en la UE, estén donde estén; a los responsables del despliegue establecidos en la UE; y a proveedores y responsables de fuera cuyos resultados se usen en la UE.',
        ],
        items: [
          '**Prácticas prohibidas (desde el 2 de febrero de 2025):** por ejemplo, la puntuación social, la manipulación dañina, la explotación de vulnerabilidades, la extracción indiscriminada de imágenes faciales, el reconocimiento de emociones en el trabajo y la escuela, y la identificación biométrica remota en tiempo real por la policía en espacios públicos salvo excepciones estrictas.',
          '**Nuevas prohibiciones (desde el 2 de diciembre de 2026):** sistemas que generen imágenes íntimas no consentidas o material de abuso sexual infantil.',
          '**Modelos de IA de uso general (desde el 2 de agosto de 2025):** documentación técnica, política de derechos de autor y resumen público del contenido de entrenamiento. Los modelos con presunto riesgo sistémico (más de 10^25 FLOPs) tienen obligaciones adicionales, como evaluaciones y notificación de incidentes.',
          '**Transparencia, artículo 50 (desde el 2 de agosto de 2026):** hay que informar a las personas de que interactúan con una IA y señalar los deepfakes. Los sistemas generativos ya comercializados tenían hasta el 2 de diciembre de 2026 para el marcado legible por máquina.',
          '**Alto riesgo, anexo III (desde el 2 de diciembre de 2027):** contratación, crédito, educación, policía o control fronterizo requieren gestión de riesgos, documentación, supervisión humana y evaluación de conformidad.',
          '**IA de alto riesgo en productos regulados, anexo I (desde el 2 de agosto de 2028).**',
          '**Multas máximas:** 35 millones € o el 7 % de la facturación mundial anual por prácticas prohibidas; 15 millones € o el 3 % por la mayoría de las demás infracciones; 7.5 millones € o el 1 % por información incorrecta. Se aplica la cifra mayor, salvo para pymes, donde rige la menor.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'No es asesoramiento legal',
            text: 'Esta página es una visión general y no constituye asesoramiento legal. Consulta los textos oficiales y a un profesional jurídico antes de decidir sobre cumplimiento.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Ómnibus digital: el plazo de alto riesgo pasa a diciembre de 2027',
        content: [
          '**El ómnibus digital sobre IA, [Reglamento (UE) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes), se publicó el 24 de julio de 2026 y entró en vigor el 27 de julio de 2026.** Trasladó el plazo del anexo III del 2 de agosto de 2026 al 2 de diciembre de 2027, y el del anexo I al 2 de agosto de 2028.',
          'Las prohibiciones, las normas sobre modelos de uso general y la transparencia del artículo 50 no se aplazaron del mismo modo. Si ofreces un chatbot o publicas contenido generado por IA para usuarios de la UE, revisa esas obligaciones ahora.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'Normas nacionales de IA más allá del Reglamento',
        content: [
          '**Varios países añaden leyes u organismos propios, así que un único esquema de cumplimiento rara vez cubre todos los mercados.**',
        ],
        items: [
          '**Francia:** acogió la Cumbre de Acción sobre IA en París en febrero de 2025 y es sede de [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/), que anunció una ronda de 3.000 millones € en septiembre de 2026.',
          '**Italia:** aprobó en septiembre de 2025 una ley nacional de IA (Ley 132/2025) que complementa el Reglamento.',
          '**España:** creó la AESIA, la Agencia Española de Supervisión de la Inteligencia Artificial.',
          '**Reino Unido:** no tiene una ley transversal de IA; los reguladores existentes aplican sus normas. El AI Safety Institute creado en 2023 pasó a llamarse AI Security Institute en febrero de 2025.',
          '**Suiza:** decidió en 2025 ratificar el convenio de IA del Consejo de Europa; el [anteproyecto legislativo](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) se espera en 2027.',
          '**Japón:** aprobó en mayo de 2025 una ley de promoción de la IA, sin multas.',
          '**Corea del Sur:** su ley básica de IA rige desde el 22 de enero de 2026 y puede alcanzar a empresas extranjeras.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'Política de IA de EE. UU.: órdenes ejecutivas y leyes estatales',
        content: [
          '**EE. UU. no tiene una ley federal integral de IA. Desde 2025 la política federal prioriza la competitividad, mientras los estados legislan por su cuenta.**',
        ],
        items: [
          '**Enero de 2025:** el presidente Trump revocó la Orden Ejecutiva 14110 de Biden (2023) sobre seguridad de la IA.',
          '**Julio de 2025:** la Casa Blanca publicó el «America’s AI Action Plan».',
          '**11 de diciembre de 2025:** la [Orden Ejecutiva 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) encargó al Departamento de Justicia impugnar leyes estatales de IA. La orden por sí sola no anula ninguna.',
          '**Marzo de 2026:** la Casa Blanca envió al Congreso recomendaciones que incluyen la prevalencia federal. No hemos encontrado ninguna ley federal aprobada en ese sentido.',
          '**Julio de 2026:** la FTC publicó un proyecto de declaración sobre la exactitud de la IA y la prevalencia sobre leyes estatales. No hemos encontrado versión final.',
          '**Colorado:** la ley [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189), firmada en mayo de 2026, sustituyó la ley de IA de 2024 por normas más limitadas sobre decisiones automatizadas, previstas desde el 1 de enero de 2027. Comprueba si algún tribunal lo ha cambiado.',
          '**Estándar voluntario:** el [marco de gestión de riesgos de IA del NIST](https://www.nist.gov/itl/ai-risk-management-framework) (enero de 2023) es muy usado pero no vinculante.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'Chips y controles de exportación: Nvidia, TSMC, ASML',
        content: [
          '**Los chips avanzados son el principal punto de presión: pocas empresas en pocos países fabrican el hardware puntero, y los gobiernos controlan su destino.**',
        ],
        items: [
          '**Octubre de 2022:** EE. UU. restringió la exportación a China de chips de IA avanzados y equipos de fabricación, y endureció las normas en octubre de 2023 y diciembre de 2024.',
          '**Aliados:** Países Bajos y Japón introdujeron en 2023 sus propios controles sobre equipos.',
          '**Enero de 2026:** EE. UU. pasó los chips Nvidia de clase H200 para China a [licencias caso por caso](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) con condiciones. Según la prensa, China limita a su vez las compras. Esto cambia deprisa.',
          '**Taiwán:** la concentración de la producción avanzada de TSMC en la isla convierte su seguridad en un riesgo global de suministro.',
          '**Europa:** Intel canceló en julio de 2025 su fábrica prevista en Magdeburgo; la planta ESMC de Dresde, liderada por TSMC, prevé producir antes de finales de 2027.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'Las normas de IA de China: CAC, contenidos y registros',
        content: [
          '**China regula la IA servicio a servicio. Lidera la Administración del Ciberespacio (CAC), y los servicios públicos de IA generativa deben ajustar sus contenidos a las normas estatales, incluidos los «valores socialistas fundamentales».**',
        ],
        items: [
          '**Marzo de 2022:** las normas sobre algoritmos de recomendación exigen a ciertos proveedores registrar el algoritmo y permitir desactivar la personalización.',
          '**Enero de 2023:** entraron en vigor las normas sobre «síntesis profunda» (deepfakes).',
          '**Agosto de 2023:** entraron en vigor las medidas provisionales sobre IA generativa. Los servicios capaces de influir en la opinión pública necesitan evaluación de seguridad y registro antes del lanzamiento.',
          '**Septiembre de 2025:** las [normas de etiquetado de contenido de IA](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) exigen marcas visibles y ocultas.',
          '**Julio de 2026:** entraron en vigor normas para [servicios de interacción de apariencia humana](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules), como las apps de compañía.',
          '**Datos personales:** la PIPL (2021) solo permite transferencias al exterior por vías definidas (evaluación de seguridad, contrato tipo o certificación), con algunas exenciones.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'Desplegar IA para usuarios en China',
        content: [
          '**Un producto para usuarios de China continental suele necesitar un modelo registrado localmente y una entidad o socio local.** OpenAI, Anthropic y Google no incluyen China continental entre las zonas admitidas de sus API; entre las familias de modelos chinas están Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM y DeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'Los proveedores moderan peticiones y respuestas. Consulta en la documentación cómo se comunica un bloqueo, gestiona ese caso en tu código y no te fíes solo del código HTTP.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek y la carrera de IA entre EE. UU. y China',
        content: [
          '**DeepSeek-R1, publicado en enero de 2025, mostró que un laboratorio chino podía comunicar resultados cercanos a los mejores modelos de razonamiento estadounidenses pese a las restricciones de chips.** En [el artículo de DeepSeek](https://arxiv.org/abs/2501.12948), R1 obtuvo 79.8 % en AIME 2024 frente a 79.2 % de OpenAI o1, y 97.3 % frente a 96.4 % en MATH-500. Son cifras del propio desarrollador.',
          'El coste muy citado de menos de 6 millones $ procede del [informe de DeepSeek-V3](https://arxiv.org/abs/2412.19437), no de R1. Cubre solo el entrenamiento final con chips Nvidia H800 a un precio de alquiler supuesto, sin investigación ni experimentos.',
        ],
        items: [
          '**Italia:** la autoridad de protección de datos limitó en enero de 2025 el tratamiento por DeepSeek de datos de usuarios italianos. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**Alemania:** en junio de 2025 la comisionada de protección de datos de Berlín [denunció la app ante Apple y Google](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) como contenido ilegal por las transferencias a China.',
          '**EE. UU.:** en octubre de 2026 el Departamento de Seguridad Nacional [ordenó a las agencias civiles federales](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/) retirar los productos de DeepSeek, con excepciones previa solicitud.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'Riesgos geopolíticos de la IA: qué deben hacer las organizaciones',
        content: [
          '**Averigua qué modelos usas, adónde van los datos y qué leyes protegen a tus usuarios.**',
        ],
        items: [
          '**Haz un inventario de tus sistemas de IA** y asigna a cada uno una categoría de riesgo del Reglamento.',
          '**Cumple lo que ya se aplica:** prohibiciones, transparencia del artículo 50 y RGPD para datos personales.',
          '**Prepárate para el 2 de diciembre de 2027** si usas IA en un área del anexo III, como contratación o crédito.',
          '**Revisa las transferencias:** hacia EE. UU. pueden basarse en el Marco de Privacidad de Datos UE-EE. UU. para empresas certificadas o en cláusulas contractuales tipo; China no tiene decisión de adecuación.',
          '**Distingue API alojada y pesos descargados:** la API de un proveedor chino le envía los datos; un modelo de pesos abiertos en tus servidores no, aunque siguen aplicando las normas de contratación y las licencias.',
          '**Ten un modelo de respaldo** por si cambian el proveedor, la licencia o las normas de exportación.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'Claves para prompt engineers',
        items: [
          'Mantén tus prompts portables para cambiar de modelo si cambia una norma o un proveedor.',
          'No metas datos personales en un prompt sin base legal y sin revisar adónde van.',
          'Autoalojar mantiene los prompts en tu infraestructura, pero no basta para cumplir el RGPD ni el Reglamento de IA.',
          'Prueba el mismo prompt en varios modelos: los rechazos y filtros varían. [PromptQuorum](/es) puede enviar un prompt a varios modelos a la vez.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'Errores comunes al desplegar IA en varios países',
        mistakes: [
          {
            mistake: 'Suponer que el Reglamento no afecta a una empresa de fuera de la UE.',
            problem: 'Puede alcanzar a proveedores y responsables de fuera.',
            fix: 'Comprueba si tu sistema se ofrece en la UE o si sus resultados se usan allí.',
          },
          {
            mistake: 'Leer la fecha de 2027 como un aplazamiento de toda la norma.',
            problem: 'Las prohibiciones, las reglas de modelos de uso general y la transparencia ya rigen.',
            fix: 'Separa el plazo de alto riesgo de las obligaciones vigentes.',
          },
          {
            mistake: 'Creer que el cumplimiento del proveedor del modelo cubre tu producto.',
            problem: 'Proveedores y responsables de sistemas tienen obligaciones propias.',
            fix: 'Evalúa y documenta tu caso de uso.',
          },
          {
            mistake: 'Enviar al extranjero datos de usuarios en China sin revisar la PIPL.',
            problem: 'Las transferencias requieren una vía permitida o una exención.',
            fix: 'Valida la vía con un asesor o trata los datos en China.',
          },
          {
            mistake: 'Dar por fijos los controles de chips o la disponibilidad de modelos.',
            problem: 'La política de licencias cambió varias veces entre 2022 y 2026.',
            fix: 'Revisa con regularidad proveedores y planes de hardware.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'Definiciones clave',
        items: [
          '**Geopolítica de la IA:** cómo los Estados usan capacidades, normas y cadenas de suministro de IA para ganar poder e influencia.',
          '**Efecto Bruselas:** término de la jurista Anu Bradford para las normas de la UE que se vuelven estándares mundiales de hecho porque las empresas las aplican fuera de la UE.',
          '**Modelo de IA de uso general (GPAI):** según el Reglamento, un modelo capaz de tareas muy variadas e integrable en muchos sistemas.',
          '**Sistema de IA de alto riesgo:** un sistema de un uso del anexo III o ligado a un producto del anexo I.',
          '**Cláusulas contractuales tipo:** cláusulas de la Comisión Europea para transferir datos personales fuera de la UE.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es la geopolítica de la IA?',
            a: 'Es la competencia entre Estados por los modelos de IA, su regulación y los chips necesarios. Los actores principales son EE. UU., China y la UE. Para las organizaciones influye en qué herramientas pueden usar y dónde tratar los datos.',
          },
          {
            q: '¿Cuándo se aplica el Reglamento de IA de la UE?',
            a: 'Por fases: prohibiciones desde el 2 de febrero de 2025, modelos de uso general desde el 2 de agosto de 2025 y transparencia del artículo 50 desde el 2 de agosto de 2026. El alto riesgo, desde el 2 de diciembre de 2027 (anexo III) y el 2 de agosto de 2028 (anexo I).',
          },
          {
            q: '¿Afecta a empresas de fuera de la UE?',
            a: 'Puede afectarlas. Cubre a quienes comercializan sistemas o modelos en la UE, estén donde estén, y a proveedores o responsables de fuera cuyos resultados se usen en la UE.',
          },
          {
            q: '¿Qué multas prevé?',
            a: 'Hasta 35 millones € o el 7 % de la facturación mundial por prácticas prohibidas, 15 millones € o el 3 % por la mayoría de las demás infracciones y 7.5 millones € o el 1 % por información incorrecta. Para pymes rige la cifra menor.',
          },
          {
            q: '¿Tiene EE. UU. una ley federal de IA?',
            a: 'No tiene una ley federal integral. Se aplican leyes existentes, agencias y leyes estatales. Una orden ejecutiva de 2025 apunta contra las leyes estatales, pero no hemos encontrado una ley federal aprobada que las sustituya.',
          },
          {
            q: '¿Cómo regula China la IA?',
            a: 'Con normas específicas lideradas por la Administración del Ciberespacio: algoritmos de recomendación, deepfakes, IA generativa, etiquetado y servicios de apariencia humana. Los servicios que pueden influir en la opinión pública necesitan evaluación y registro.',
          },
          {
            q: '¿Puede una organización de la UE usar DeepSeek?',
            a: 'No hay una prohibición en toda la UE, pero las autoridades de protección de datos de Italia y Berlín han actuado contra la app. Usar el servicio alojado con datos personales exige una transferencia a China conforme al RGPD; la comisionada de Berlín declaró en junio de 2025 que las transferencias de la app eran ilícitas. Ejecutar los pesos en servidores propios es un caso distinto; consúltalo con tu delegado de protección de datos.',
          },
          {
            q: '¿Frenan los controles de EE. UU. la IA china?',
            a: 'Restringen el acceso a chips y equipos avanzados, pero no han impedido que desarrolladores chinos publiquen modelos competitivos. Cuánto la frenan es objeto de debate.',
          },
          {
            q: '¿Qué es el efecto Bruselas en IA?',
            a: 'Que las empresas apliquen las normas de la UE fuera de ella porque un solo estándar es más sencillo. El ejemplo habitual es el RGPD. Está por ver si el Reglamento de IA tendrá el mismo efecto.',
          },
          {
            q: '¿Qué acuerdos internacionales sobre IA existen?',
            a: 'La Declaración de Bletchley (noviembre de 2023) reunió a 28 países y la UE, incluidos EE. UU. y China. El Proceso de Hiroshima del G7 publicó un código de conducta voluntario en octubre de 2023. El Convenio Marco del Consejo de Europa sobre IA está abierto a la firma desde septiembre de 2024.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'Lecturas relacionadas',
        items: [
          '[LLM open source frente a propietarios](/es/prompt-engineering/open-source-vs-proprietary-llms) — cómo influye el modelo en el control de los datos',
          '[Límites de los LLM](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — límites que considerar al evaluar riesgos',
          '[Inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security) — riesgos de seguridad en producción',
          '[Alucinaciones de la IA](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — por qué importa la supervisión humana',
          '[RAG explicado](/es/prompt-engineering/rag-explained) — basar las respuestas en tus documentos',
        ],
      },
    },
  },
  ar: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-ar.webp',
    title: 'الجيوسياسة والذكاء الاصطناعي: كيف تتنافس الولايات المتحدة والاتحاد الأوروبي والصين على الهيمنة (تحليل ⁨2026⁩)',
    seoTitle: 'جيوسياسة الذكاء الاصطناعي ⁨2026⁩: تحليل ثلاثي الأطراف',
    intro: 'تسعى الولايات المتحدة والصين والاتحاد الأوروبي نحو رؤى متعارضة لحوكمة الذكاء الاصطناعي — تُعطي الولايات المتحدة الأولوية للتنافسية، وتُركّز الصين على السيطرة الحكومية، بينما يبني الاتحاد الأوروبي إطاراً قانونياً قائماً على الحقوق. بالنسبة للمؤسسات التي تنشر الذكاء الاصطناعي، تتحول هذه الاختلافات إلى التزامات امتثال ملموسة وقيود على المشتريات ومتطلبات إقامة البيانات، تسري بصرف النظر عن موقع المؤسسة.',
    metaDescription: 'قانون الاتحاد الأوروبي للذكاء الاصطناعي وضوابط التصدير الأمريكية و⁨CAC⁩ الصيني: ⁨3⁩ أطر متعارضة تؤثر على المشتريات والبيانات في ⁨2026⁩.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '11 دقيقة للقراءة',
    educationalLevel: 'متوسط',
    primaryTerm: 'AI Geopolitics',
    leadAnswerBlock: '**تؤثر جيوسياسة الذكاء الاصطناعي في النماذج التي يمكنك استخدامها، والقواعد التي تحكم استخدامك، وإمكانية شراء العتاد اللازم. فقانون الذكاء الاصطناعي الأوروبي يشمل مزوّدين من خارج الاتحاد، وضوابط التصدير الأمريكية تقيّد وصول الرقائق المتقدمة إلى الصين، والصين تُلزم خدمات الذكاء الاصطناعي التوليدي العامة بقواعد المحتوى الحكومية.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ar/prompt-engineering/geopolitics-and-ai',
      headline: 'الجيوسياسة والذكاء الاصطناعي: كيف تتنافس الولايات المتحدة والاتحاد الأوروبي والصين على الهيمنة (تحليل ⁨2026⁩)',
      description: 'قانون الاتحاد الأوروبي للذكاء الاصطناعي وضوابط التصدير الأمريكية و⁨CAC⁩ الصيني: ⁨3⁩ أطر متعارضة تؤثر على المشتريات والبيانات في ⁨2026⁩.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'ar',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'ar'),
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ما جيوسياسة الذكاء الاصطناعي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'هي تنافس الدول على نماذجه وتنظيمه والرقائق اللازمة له، وأبرز أطرافه الولايات المتحدة والصين والاتحاد الأوروبي. وهي تؤثر في الأدوات المتاحة للمؤسسات ومكان معالجة بياناتها.',
          },
        },
        {
          '@type': 'Question',
          name: 'متى يسري قانون الذكاء الاصطناعي الأوروبي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'على مراحل: المحظورات منذ 2 فبراير 2025، والنماذج العامة منذ 2 أغسطس 2025، وشفافية المادة 50 منذ 2 أغسطس 2026. وقواعد المخاطر العالية من 2 ديسمبر 2027 (الملحق الثالث) ومن 2 أغسطس 2028 (الملحق الأول).',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يسري على شركات خارج الاتحاد؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'قد يسري. فهو يشمل من يطرح أنظمة أو نماذج في سوق الاتحاد أياً كان مقره، والمزوّدين أو المشغّلين من الخارج الذين تُستخدم مخرجاتهم داخل الاتحاد.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما قيمة الغرامات؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'حتى 35 مليون يورو أو 7% من حجم الأعمال العالمي للممارسات المحظورة، و15 مليون يورو أو 3% لمعظم المخالفات الأخرى، و7.5 مليون يورو أو 1% للمعلومات الخاطئة. وللشركات الصغيرة والمتوسطة يُطبّق الأدنى.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل لدى الولايات المتحدة قانون اتحادي للذكاء الاصطناعي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا يوجد قانون اتحادي شامل. تسري القوانين القائمة والوكالات وقوانين الولايات. ويستهدف أمر تنفيذي صدر في 2025 قوانين الولايات، لكننا لم نجد قانوناً اتحادياً أُقرّ ليحل محلها.',
          },
        },
        {
          '@type': 'Question',
          name: 'كيف تنظّم الصين الذكاء الاصطناعي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'بقواعد محددة تقودها إدارة الفضاء السيبراني تشمل خوارزميات التوصية والتزييف العميق والذكاء التوليدي والوسم والخدمات الشبيهة بالبشر. وتحتاج الخدمات المؤثرة في الرأي العام إلى تقييم وتسجيل.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يمكن لمؤسسات الاتحاد استخدام DeepSeek؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا يوجد حظر على مستوى الاتحاد، لكن هيئتي حماية البيانات في إيطاليا وبرلين اتخذتا إجراءات ضد التطبيق. واستخدام الخدمة المستضافة مع بيانات شخصية يتطلب نقلاً إلى الصين متوافقاً مع GDPR، وقد صرّحت مفوضة برلين في يونيو 2025 بأن عمليات النقل التي يجريها التطبيق غير قانونية. أما تشغيل الأوزان على خوادمك فحالة مختلفة يجب بحثها مع مسؤول حماية البيانات.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل توقف الضوابط الأمريكية تطور الصين؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'هي تقيّد الوصول إلى الرقائق والمعدات المتقدمة، لكنها لم تمنع المطورين الصينيين من إطلاق نماذج منافسة. ومدى إبطائها للتقدم محل خلاف.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما أثر بروكسل في هذا المجال؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'أن تطبّق الشركات قواعد الاتحاد خارجه لأن معياراً واحداً أبسط، ومثاله المعتاد GDPR. ولم يتضح بعد إن كان لقانون الذكاء الاصطناعي الأثر نفسه.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما الاتفاقيات الدولية القائمة؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'وقّعت 28 دولة والاتحاد الأوروبي إعلان بلتشلي في نوفمبر 2023، ومنها الولايات المتحدة والصين. ونشرت عملية هيروشيما لمجموعة السبع مدونة سلوك طوعية في أكتوبر 2023. وفُتحت اتفاقية مجلس أوروبا الإطارية للتوقيع في سبتمبر 2024.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'key-takeaways',
      },
      {
        label: 'حقائق سريعة عن جيوسياسة الذكاء الاصطناعي',
        anchor: 'quickFacts',
      },
      {
        label: 'مقارنة التنظيم: الاتحاد الأوروبي والولايات المتحدة والصين',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'قانون الذكاء الاصطناعي الأوروبي: ماذا يشترط',
        anchor: 'euAiAct',
      },
      {
        label: 'Digital Omnibus: تأجيل موعد الأنظمة عالية المخاطر إلى ديسمبر 2027',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'قواعد وطنية تتجاوز القانون الأوروبي',
        anchor: 'nationalRules',
      },
      {
        label: 'السياسة الأمريكية: أوامر تنفيذية وقوانين ولايات',
        anchor: 'usStrategy',
      },
      {
        label: 'الرقائق وضوابط التصدير: Nvidia وTSMC وASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'قواعد الصين: CAC والتزامات المحتوى والتسجيل',
        anchor: 'chinaStrategy',
      },
      {
        label: 'تقديم الذكاء الاصطناعي لمستخدمين في الصين',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek وسباق الذكاء الاصطناعي بين أمريكا والصين',
        anchor: 'deepseek',
      },
      {
        label: 'المخاطر الجيوسياسية: ماذا ينبغي للمؤسسات أن تفعل',
        anchor: 'organizationsImplications',
      },
      {
        label: 'خلاصة لمهندسي الأوامر',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'أخطاء شائعة عند النشر عبر الحدود',
        anchor: 'commonMistakes',
      },
      {
        label: 'تعريفات أساسية',
        anchor: 'definitions',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'الذكاء الاصطناعي تقنية استراتيجية تتنافس عليها الولايات المتحدة والصين والاتحاد الأوروبي بأدوات مختلفة.',
          'تتنافس الدول على ثلاثة موارد: قدرة الحوسبة (الرقائق) والكفاءات والبيانات.',
          'يؤثر الذكاء الاصطناعي في آن واحد على التنافسية الاقتصادية والقدرة العسكرية والقوة السيبرانية.',
          'قانون الذكاء الاصطناعي الأوروبي أول قانون شامل وملزم في هذا المجال، وتصل غراماته إلى 35 مليون يورو أو 7% من حجم الأعمال السنوي العالمي. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'تسري المحظورات منذ 2 فبراير 2025، وقواعد النماذج العامة الأغراض منذ 2 أغسطس 2025، والتزامات الشفافية في المادة 50 منذ 2 أغسطس 2026.',
          'أجّلت حزمة Digital Omnibus موعد الأنظمة عالية المخاطر إلى 2 ديسمبر 2027 (الملحق الثالث) و2 أغسطس 2028 (الملحق الأول).',
          'لا يوجد في الولايات المتحدة قانون اتحادي شامل للذكاء الاصطناعي، ولم يُحسم بعد مصير قوانين الولايات.',
          'تحدّ ضوابط التصدير من حصول الصين على الرقائق المتقدمة، ومع ذلك أطلق مطورون صينيون مثل DeepSeek نماذج منافسة.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'حقائق سريعة عن جيوسياسة الذكاء الاصطناعي',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'جيوسياسة الذكاء الاصطناعي هي تنافس الدول على نماذجه وقواعده والرقائق اللازمة له.',
          },
          {
            type: 'in-plain-terms',
            text: 'أداة الذكاء الاصطناعي المتاحة لك وشروط استخدامها تعتمد بشكل متزايد على مكانك ومكان مستخدميك.',
          },
        ],
        items: [
          '**الاستثمار الخاص في 2025:** 285.9 مليار دولار في الولايات المتحدة و12.4 مليار دولار في الصين، وفق [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). ويشير التقرير إلى أن الأرقام الخاصة قد تقلّل من حجم الإنفاق الصيني بسبب الصناديق الحكومية.',
          '**براءات الاختراع:** حصلت الصين على 74.2% من براءات الذكاء الاصطناعي الممنوحة عالمياً في 2024 وفق التقرير نفسه.',
          '**الرقائق:** شركة [ASML](https://www.asml.com/en/products/euv-lithography-systems) الهولندية هي المورّد الوحيد لآلات الطباعة الحجرية EUV، وتصنع TSMC التايوانية كثيراً من أكثر رقائق الذكاء الاصطناعي تقدماً.',
          '**التمويل الأمريكي:** يخصص قانون CHIPS and Science الصادر في أغسطس 2022 نحو 52 مليار دولار لصناعة أشباه الموصلات وأبحاثها.',
          '**التمويل الأوروبي:** يستهدف قانون الرقائق الأوروبي، النافذ منذ سبتمبر 2023، حشد 43 مليار يورو من الاستثمارات العامة والخاصة.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'مقارنة التنظيم: الاتحاد الأوروبي والولايات المتحدة والصين',
        content: [
          '**ينظّم الاتحاد الأوروبي الذكاء الاصطناعي حسب المخاطر بقانون ملزم، وتعتمد الولايات المتحدة على القوانين القائمة والأوامر التنفيذية وقوانين الولايات، وتصدر الصين قواعد خاصة بكل نوع من الخدمات.**',
        ],
        tableFormat: true,
        columns: [
          'البند',
          'الاتحاد الأوروبي',
          'الولايات المتحدة',
          'الصين',
        ],
        rows: [
          {
            'البند': 'النهج',
            'الاتحاد الأوروبي': 'قانون واحد حسب المخاطر',
            'الولايات المتحدة': 'قوانين قطاعية وقوانين ولايات',
            'الصين': 'قواعد حسب نوع الخدمة',
          },
          {
            'البند': 'الأداة الأساسية',
            'الاتحاد الأوروبي': 'قانون الذكاء الاصطناعي وGDPR',
            'الولايات المتحدة': 'لا قانون اتحادياً شاملاً',
            'الصين': 'تدابير الذكاء التوليدي 2023',
          },
          {
            'البند': 'الجهة المختصة',
            'الاتحاد الأوروبي': 'مكتب الذكاء الاصطناعي والسلطات الوطنية',
            'الولايات المتحدة': 'FTC والوكالات والولايات',
            'الصين': 'إدارة الفضاء السيبراني CAC',
          },
          {
            'البند': 'العقوبات',
            'الاتحاد الأوروبي': 'حتى 35 مليون يورو أو 7%',
            'الولايات المتحدة': 'حسب القانون المطبّق',
            'الصين': 'حسب القانون المخالَف',
          },
          {
            'البند': 'البيانات الشخصية',
            'الاتحاد الأوروبي': 'GDPR',
            'الولايات المتحدة': 'قوانين قطاعية وولائية',
            'الصين': 'PIPL (2021)',
          },
          {
            'البند': 'الأثر الخارجي',
            'الاتحاد الأوروبي': 'يشمل مزوّدين من الخارج',
            'الولايات المتحدة': 'ضوابط تصدير الرقائق',
            'الصين': 'الخدمات المقدمة في الصين',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'قانون الذكاء الاصطناعي الأوروبي: ماذا يشترط',
        content: [
          '**يصنّف القانون الذكاء الاصطناعي حسب المخاطر: بعض الممارسات محظورة، والأنظمة عالية المخاطر عليها التزامات كبيرة، وبعض الأنظمة يجب أن تكون شفافة، ومعظم الاستخدامات الأخرى بلا التزامات جديدة.** أقرّه البرلمان الأوروبي في 13 مارس 2024 (523 صوتاً مقابل 46 وامتناع 49)، ودخل حيز النفاذ في 1 أغسطس 2024.',
          'يسري على المزوّدين الذين يطرحون أنظمة أو نماذج في سوق الاتحاد أياً كان مقرهم، وعلى المشغّلين القائمين في الاتحاد، وعلى المزوّدين والمشغّلين من الخارج الذين تُستخدم مخرجات أنظمتهم داخل الاتحاد.',
        ],
        items: [
          '**الممارسات المحظورة (منذ 2 فبراير 2025):** مثل التقييم الاجتماعي، والتلاعب الضار، واستغلال نقاط الضعف، والجمع العشوائي لصور الوجوه، والتعرف على المشاعر في العمل والمدارس، والتعرف البيومتري الفوري عن بُعد من الشرطة في الأماكن العامة خارج استثناءات ضيقة.',
          '**محظورات جديدة (من 2 ديسمبر 2026):** الأنظمة التي تولّد صوراً حميمة دون موافقة أو مواد اعتداء جنسي على الأطفال.',
          '**النماذج العامة الأغراض (منذ 2 أغسطس 2025):** توثيق تقني، وسياسة لحقوق النشر، وملخص منشور لمحتوى التدريب. وعلى النماذج المفترض أنها ذات مخاطر نظامية (أكثر من 10^25 FLOPs) التزامات إضافية مثل التقييم والإبلاغ عن الحوادث.',
          '**الشفافية، المادة 50 (منذ 2 أغسطس 2026):** يجب إعلام الأشخاص بأنهم يتعاملون مع ذكاء اصطناعي، والإفصاح عن التزييف العميق. وكانت أمام الأنظمة التوليدية المطروحة سابقاً مهلة حتى 2 ديسمبر 2026 للوسم المقروء آلياً.',
          '**عالية المخاطر، الملحق الثالث (من 2 ديسمبر 2027):** التوظيف والائتمان والتعليم وإنفاذ القانون والحدود تتطلب إدارة مخاطر وتوثيقاً وإشرافاً بشرياً وتقييم مطابقة.',
          '**الذكاء عالي المخاطر داخل المنتجات المنظَّمة، الملحق الأول (من 2 أغسطس 2028).**',
          '**أقصى الغرامات:** 35 مليون يورو أو 7% من حجم الأعمال العالمي للممارسات المحظورة، و15 مليون يورو أو 3% لمعظم المخالفات الأخرى، و7.5 مليون يورو أو 1% لتقديم معلومات خاطئة. يُطبّق المبلغ الأعلى، أما الشركات الصغيرة والمتوسطة فيُطبّق عليها الأدنى.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'ليست استشارة قانونية',
            text: 'هذه الصفحة نظرة عامة وليست استشارة قانونية. راجع النصوص الرسمية واستشر محامياً مختصاً قبل اتخاذ قرارات الامتثال.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Digital Omnibus: تأجيل موعد الأنظمة عالية المخاطر إلى ديسمبر 2027',
        content: [
          '**نُشرت حزمة Digital Omnibus الخاصة بالذكاء الاصطناعي، [اللائحة (الاتحاد الأوروبي) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)، في 24 يوليو 2026 ودخلت حيز النفاذ في 27 يوليو 2026.** ونقلت موعد الملحق الثالث من 2 أغسطس 2026 إلى 2 ديسمبر 2027، وموعد الملحق الأول إلى 2 أغسطس 2028.',
          'لم تُؤجَّل المحظورات وقواعد النماذج العامة والشفافية في المادة 50 بالطريقة نفسها. إذا كنت تشغّل روبوت محادثة أو تنشر محتوى مولَّداً لمستخدمين في الاتحاد فراجع هذه الالتزامات الآن.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'قواعد وطنية تتجاوز القانون الأوروبي',
        content: [
          '**تضيف دول عدة قوانين أو هيئات خاصة بها، لذا نادراً ما يغطي نظام امتثال واحد كل الأسواق.**',
        ],
        items: [
          '**فرنسا:** استضافت قمة العمل حول الذكاء الاصطناعي في باريس في فبراير 2025، وهي مقر [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/) التي أعلنت جولة تمويل بقيمة 3 مليارات يورو في سبتمبر 2026.',
          '**إيطاليا:** أقرّت في سبتمبر 2025 قانوناً وطنياً (القانون 132/2025) يكمّل القانون الأوروبي.',
          '**إسبانيا:** أنشأت AESIA، وهي هيئة مخصصة للإشراف على الذكاء الاصطناعي.',
          '**المملكة المتحدة:** لا قانون شاملاً، وتطبّق الجهات التنظيمية القائمة قواعدها. وتغيّر اسم معهد سلامة الذكاء الاصطناعي المؤسس في 2023 إلى AI Security Institute في فبراير 2025.',
          '**سويسرا:** قررت في 2025 التصديق على اتفاقية مجلس أوروبا، ويُتوقع [مشروع القانون للتشاور](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) في 2027.',
          '**اليابان:** أقرّت في مايو 2025 قانوناً لتعزيز الذكاء الاصطناعي لا ينص على غرامات.',
          '**كوريا الجنوبية:** يسري قانونها الأساسي منذ 22 يناير 2026 وقد يشمل شركات أجنبية.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'السياسة الأمريكية: أوامر تنفيذية وقوانين ولايات',
        content: [
          '**لا يوجد في الولايات المتحدة قانون اتحادي شامل للذكاء الاصطناعي. ومنذ 2025 تركز السياسة الاتحادية على التنافسية بينما تسنّ الولايات قواعدها.**',
        ],
        items: [
          '**يناير 2025:** ألغى الرئيس ترامب الأمر التنفيذي 14110 الذي أصدره بايدن في 2023 بشأن سلامة الذكاء الاصطناعي.',
          '**يوليو 2025:** نشر البيت الأبيض «America’s AI Action Plan».',
          '**11 ديسمبر 2025:** كلّف [الأمر التنفيذي 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) وزارة العدل بالطعن في قوانين الولايات. والأمر بحد ذاته لا يلغي أي قانون.',
          '**مارس 2026:** أرسل البيت الأبيض إلى الكونغرس توصيات تشمل تغليب القانون الاتحادي. ولم نجد قانوناً اتحادياً بهذا المعنى قد أُقرّ.',
          '**يوليو 2026:** نشرت لجنة التجارة الاتحادية FTC مشروع بيان سياسة حول دقة الذكاء الاصطناعي وتغليب القانون الاتحادي. ولم نجد نسخة نهائية.',
          '**كولورادو:** حلّ القانون [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)، الموقَّع في مايو 2026، محل قانون 2024 بقواعد أضيق للقرارات الآلية يُفترض أن تسري من 1 يناير 2027. تحقّق من أي أحكام قضائية قد تغيّر ذلك.',
          '**معيار طوعي:** [إطار NIST لإدارة مخاطر الذكاء الاصطناعي](https://www.nist.gov/itl/ai-risk-management-framework) (يناير 2023) واسع الاستخدام لكنه غير ملزم.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'الرقائق وضوابط التصدير: Nvidia وTSMC وASML',
        content: [
          '**الرقائق المتقدمة هي نقطة الضغط الرئيسية: شركات قليلة في دول قليلة تصنعها، والحكومات تتحكم في وجهتها.**',
        ],
        items: [
          '**أكتوبر 2022:** قيّدت الولايات المتحدة تصدير رقائق الذكاء الاصطناعي المتقدمة ومعدات تصنيعها إلى الصين، وشدّدت القواعد في أكتوبر 2023 وديسمبر 2024.',
          '**الحلفاء:** فرضت هولندا واليابان في 2023 ضوابطهما الخاصة على معدات التصنيع.',
          '**يناير 2026:** حوّلت الولايات المتحدة رقائق Nvidia من فئة H200 المتجهة إلى الصين إلى [ترخيص حالة بحالة](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) بشروط. وتفيد تقارير صحفية بأن الصين تقيّد الشراء بدورها. هذا المجال سريع التغير.',
          '**تايوان:** تركّز الإنتاج المتقدم لشركة TSMC في الجزيرة يجعل أمنها خطراً على الإمداد العالمي.',
          '**أوروبا:** ألغت Intel في يوليو 2025 مصنعها المخطط في ماغديبورغ، ويُنتظر أن يبدأ مصنع ESMC في دريسدن بقيادة TSMC الإنتاج بحلول نهاية 2027.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'قواعد الصين: CAC والتزامات المحتوى والتسجيل',
        content: [
          '**تنظّم الصين الذكاء الاصطناعي خدمةً بخدمة بقيادة إدارة الفضاء السيبراني CAC، وعلى خدمات الذكاء التوليدي العامة أن يتوافق محتواها مع قواعد الدولة ومنها «القيم الاشتراكية الأساسية».**',
        ],
        items: [
          '**مارس 2022:** تُلزم قواعد خوارزميات التوصية بعض المزوّدين بتسجيل الخوارزمية وإتاحة إيقاف التخصيص.',
          '**يناير 2023:** دخلت قواعد «التوليف العميق» (التزييف العميق) حيز النفاذ.',
          '**أغسطس 2023:** دخلت التدابير المؤقتة للذكاء التوليدي حيز النفاذ. وتحتاج الخدمات القادرة على التأثير في الرأي العام إلى تقييم أمني وتسجيل قبل الإطلاق.',
          '**سبتمبر 2025:** تشترط [قواعد وسم المحتوى المولَّد](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) علامات ظاهرة وأخرى مضمّنة.',
          '**يوليو 2026:** دخلت قواعد [خدمات التفاعل الشبيهة بالبشر](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)، مثل تطبيقات الرفقة، حيز النفاذ.',
          '**البيانات الشخصية:** لا يسمح قانون PIPL (2021) بنقلها إلى الخارج إلا بطرق محددة مثل التقييم الأمني أو العقد النموذجي أو الاعتماد، مع بعض الإعفاءات.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'تقديم الذكاء الاصطناعي لمستخدمين في الصين',
        content: [
          '**يحتاج المنتج الموجّه إلى البر الرئيسي الصيني عادةً إلى نموذج مسجّل محلياً وكيان أو شريك محلي.** لا تدرج OpenAI وAnthropic وGoogle البر الرئيسي ضمن المناطق المدعومة لواجهاتها البرمجية؛ ومن عائلات النماذج الصينية Alibaba Qwen وBaidu ERNIE وByteDance Doubao وZhipu GLM وDeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'يراقب المزوّدون الطلبات والإجابات. اقرأ توثيق الواجهة لتعرف كيف يُبلَّغ عن الحجب، وعالج هذه الحالة في الشيفرة، ولا تعتمد على رمز حالة HTTP وحده.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek وسباق الذكاء الاصطناعي بين أمريكا والصين',
        content: [
          '**أظهر DeepSeek-R1، الصادر في يناير 2025، أن مختبراً صينياً يستطيع الإعلان عن نتائج قريبة من أفضل نماذج الاستدلال الأمريكية رغم قيود الرقائق.** ففي [ورقة DeepSeek](https://arxiv.org/abs/2501.12948) حقق R1 نسبة 79.8% في AIME 2024 مقابل 79.2% لنموذج OpenAI o1، و97.3% مقابل 96.4% في MATH-500. وهذه أرقام أعلنها المطوّر.',
          'أما التكلفة المتداولة، أقل من 6 ملايين دولار، فمصدرها [تقرير DeepSeek-V3](https://arxiv.org/abs/2412.19437) لا R1. وهي تشمل جولة التدريب النهائية فقط على رقائق Nvidia H800 بسعر استئجار مفترض، دون الأبحاث والتجارب.',
        ],
        items: [
          '**إيطاليا:** قيّدت هيئة حماية البيانات في يناير 2025 معالجة DeepSeek لبيانات المستخدمين الإيطاليين. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**ألمانيا:** في يونيو 2025 [أبلغت مفوضة حماية البيانات في برلين Apple وGoogle](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) بأن التطبيق محتوى غير قانوني بسبب نقل البيانات إلى الصين.',
          '**الولايات المتحدة:** في أكتوبر 2026 [أمرت وزارة الأمن الداخلي الوكالات الاتحادية المدنية](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/) بإزالة منتجات DeepSeek، مع استثناءات عند الطلب.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'المخاطر الجيوسياسية: ماذا ينبغي للمؤسسات أن تفعل',
        content: [
          '**اعرف النماذج التي تستخدمها، وأين تذهب البيانات، وأي القوانين تحمي مستخدميك.**',
        ],
        items: [
          '**أحصِ أنظمة الذكاء الاصطناعي لديك** وحدّد لكل منها فئة المخاطر في القانون الأوروبي.',
          '**التزم بما يسري بالفعل:** المحظورات، وشفافية المادة 50، وGDPR للبيانات الشخصية.',
          '**استعد لموعد 2 ديسمبر 2027** إذا كنت تستخدم الذكاء الاصطناعي في مجال من الملحق الثالث كالتوظيف أو الائتمان.',
          '**راجع نقل البيانات:** يمكن أن يستند النقل من الاتحاد إلى الولايات المتحدة إلى إطار خصوصية البيانات للشركات المعتمدة أو إلى البنود التعاقدية القياسية؛ أما الصين فلا قرار ملاءمة أوروبياً لها.',
          '**ميّز بين الواجهة المستضافة والأوزان المنزَّلة:** واجهة مزوّد صيني ترسل البيانات إليه، أما تشغيل نموذج مفتوح الأوزان على خوادمك فلا يرسلها، مع بقاء قواعد المشتريات والتراخيص سارية.',
          '**جهّز نموذجاً بديلاً** تحسباً لتغيّر المزوّد أو الترخيص أو قواعد التصدير.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'خلاصة لمهندسي الأوامر',
        items: [
          'اجعل أوامرك قابلة للنقل حتى تبدّل النموذج إذا تغيرت قاعدة أو تغير المزوّد.',
          'لا تضع بيانات شخصية في أمر دون أساس قانوني ومسار بيانات تحققت منه.',
          'الاستضافة الذاتية تُبقي الأوامر على بنيتك التحتية، لكنها وحدها لا تحقق الامتثال لـ GDPR أو لقانون الذكاء الاصطناعي.',
          'اختبر الأمر نفسه على عدة نماذج، فالرفض والترشيح يختلفان بين المزوّدين. ويستطيع [PromptQuorum](/ar) إرسال أمر واحد إلى عدة نماذج معاً.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'أخطاء شائعة عند النشر عبر الحدود',
        mistakes: [
          {
            mistake: 'افتراض أن القانون الأوروبي لا يعني شركة خارج الاتحاد.',
            problem: 'قد يشمل القانون مزوّدين ومشغّلين من الخارج.',
            fix: 'تحقّق هل يُقدَّم نظامك في الاتحاد أو تُستخدم مخرجاته فيه.',
          },
          {
            mistake: 'اعتبار تاريخ 2027 تأجيلاً للقانون كله.',
            problem: 'المحظورات وقواعد النماذج العامة والشفافية سارية بالفعل.',
            fix: 'افصل موعد المخاطر العالية عن الالتزامات الحالية.',
          },
          {
            mistake: 'افتراض أن امتثال مزوّد النموذج يغطي منتجك.',
            problem: 'لمزوّدي الأنظمة ومشغّليها التزامات خاصة.',
            fix: 'قيّم حالة استخدامك ووثّقها.',
          },
          {
            mistake: 'إرسال بيانات مستخدمين في الصين إلى الخارج دون مراجعة PIPL.',
            problem: 'يتطلب النقل طريقاً مسموحاً أو إعفاءً.',
            fix: 'استشر مختصاً أو عالج البيانات داخل الصين.',
          },
          {
            mistake: 'اعتبار ضوابط الرقائق أو توفر النماذج أمراً ثابتاً.',
            problem: 'تغيرت سياسة التراخيص مرات عدة بين 2022 و2026.',
            fix: 'راجع المزوّدين وخطط العتاد دورياً.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'تعريفات أساسية',
        items: [
          '**جيوسياسة الذكاء الاصطناعي:** استخدام الدول لقدراته وقواعده وسلاسل إمداده لاكتساب القوة والنفوذ.',
          '**أثر بروكسل:** مصطلح صاغته أستاذة القانون Anu Bradford لتحوّل قواعد الاتحاد إلى معايير عالمية فعلية لأن الشركات تطبقها خارجه.',
          '**النموذج العام الأغراض (GPAI):** في القانون الأوروبي، نموذج يؤدي مهام متنوعة ويمكن دمجه في أنظمة كثيرة.',
          '**نظام عالي المخاطر:** نظام ضمن استخدامات الملحق الثالث أو مرتبط بمنتج في الملحق الأول.',
          '**البنود التعاقدية القياسية (SCCs):** بنود اعتمدتها المفوضية الأوروبية لنقل البيانات الشخصية خارج الاتحاد.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما جيوسياسة الذكاء الاصطناعي؟',
            a: 'هي تنافس الدول على نماذجه وتنظيمه والرقائق اللازمة له، وأبرز أطرافه الولايات المتحدة والصين والاتحاد الأوروبي. وهي تؤثر في الأدوات المتاحة للمؤسسات ومكان معالجة بياناتها.',
          },
          {
            q: 'متى يسري قانون الذكاء الاصطناعي الأوروبي؟',
            a: 'على مراحل: المحظورات منذ 2 فبراير 2025، والنماذج العامة منذ 2 أغسطس 2025، وشفافية المادة 50 منذ 2 أغسطس 2026. وقواعد المخاطر العالية من 2 ديسمبر 2027 (الملحق الثالث) ومن 2 أغسطس 2028 (الملحق الأول).',
          },
          {
            q: 'هل يسري على شركات خارج الاتحاد؟',
            a: 'قد يسري. فهو يشمل من يطرح أنظمة أو نماذج في سوق الاتحاد أياً كان مقره، والمزوّدين أو المشغّلين من الخارج الذين تُستخدم مخرجاتهم داخل الاتحاد.',
          },
          {
            q: 'ما قيمة الغرامات؟',
            a: 'حتى 35 مليون يورو أو 7% من حجم الأعمال العالمي للممارسات المحظورة، و15 مليون يورو أو 3% لمعظم المخالفات الأخرى، و7.5 مليون يورو أو 1% للمعلومات الخاطئة. وللشركات الصغيرة والمتوسطة يُطبّق الأدنى.',
          },
          {
            q: 'هل لدى الولايات المتحدة قانون اتحادي للذكاء الاصطناعي؟',
            a: 'لا يوجد قانون اتحادي شامل. تسري القوانين القائمة والوكالات وقوانين الولايات. ويستهدف أمر تنفيذي صدر في 2025 قوانين الولايات، لكننا لم نجد قانوناً اتحادياً أُقرّ ليحل محلها.',
          },
          {
            q: 'كيف تنظّم الصين الذكاء الاصطناعي؟',
            a: 'بقواعد محددة تقودها إدارة الفضاء السيبراني تشمل خوارزميات التوصية والتزييف العميق والذكاء التوليدي والوسم والخدمات الشبيهة بالبشر. وتحتاج الخدمات المؤثرة في الرأي العام إلى تقييم وتسجيل.',
          },
          {
            q: 'هل يمكن لمؤسسات الاتحاد استخدام DeepSeek؟',
            a: 'لا يوجد حظر على مستوى الاتحاد، لكن هيئتي حماية البيانات في إيطاليا وبرلين اتخذتا إجراءات ضد التطبيق. واستخدام الخدمة المستضافة مع بيانات شخصية يتطلب نقلاً إلى الصين متوافقاً مع GDPR، وقد صرّحت مفوضة برلين في يونيو 2025 بأن عمليات النقل التي يجريها التطبيق غير قانونية. أما تشغيل الأوزان على خوادمك فحالة مختلفة يجب بحثها مع مسؤول حماية البيانات.',
          },
          {
            q: 'هل توقف الضوابط الأمريكية تطور الصين؟',
            a: 'هي تقيّد الوصول إلى الرقائق والمعدات المتقدمة، لكنها لم تمنع المطورين الصينيين من إطلاق نماذج منافسة. ومدى إبطائها للتقدم محل خلاف.',
          },
          {
            q: 'ما أثر بروكسل في هذا المجال؟',
            a: 'أن تطبّق الشركات قواعد الاتحاد خارجه لأن معياراً واحداً أبسط، ومثاله المعتاد GDPR. ولم يتضح بعد إن كان لقانون الذكاء الاصطناعي الأثر نفسه.',
          },
          {
            q: 'ما الاتفاقيات الدولية القائمة؟',
            a: 'وقّعت 28 دولة والاتحاد الأوروبي إعلان بلتشلي في نوفمبر 2023، ومنها الولايات المتحدة والصين. ونشرت عملية هيروشيما لمجموعة السبع مدونة سلوك طوعية في أكتوبر 2023. وفُتحت اتفاقية مجلس أوروبا الإطارية للتوقيع في سبتمبر 2024.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'قراءات ذات صلة',
        items: [
          '[النماذج مفتوحة المصدر مقابل المغلقة](/ar/prompt-engineering/open-source-vs-proprietary-llms) — أثر اختيار النموذج في التحكم بالبيانات',
          '[حدود النماذج اللغوية](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — حدود يجب مراعاتها في تقييم المخاطر',
          '[حقن الأوامر والأمن](/ar/prompt-engineering/prompt-injection-and-security) — مخاطر أمنية في الأنظمة العاملة',
          '[هلوسة الذكاء الاصطناعي](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — لماذا يهم الإشراف البشري',
          '[شرح RAG](/ar/prompt-engineering/rag-explained) — بناء الإجابات على مستنداتك',
        ],
      },
    },
  },
  fr: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-fr.webp',
    title: 'Géopolitique et IA : Comment l\'UE, les États-Unis et la Chine rivalisent pour la domination de l\'IA',
    seoTitle: 'Géopolitique IA 2026 : EU AI Act vs USA vs Chine',
    intro: 'Les États-Unis, la Chine et l\'Union européenne poursuivent des visions incompatibles de la gouvernance de l\'IA. Pour les organisations déployant l\'IA, ces différences se traduisent par des obligations de conformité concrètes, des contraintes d\'approvisionnement et des exigences de résidence des données.',
    metaDescription: 'EU AI Act, contrôles US, CAC Chine : impacts sur achats IA, résidence de données et disponibilité des modèles 2026. Trois cadres incompatibles expliqués.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Géopolitique de l\'IA',
    leadAnswerBlock: '**La géopolitique de l’IA détermine en partie les modèles que vous pouvez utiliser, les règles applicables et l’accès au matériel. Le règlement européen sur l’IA vise aussi des fournisseurs hors UE, les contrôles à l’exportation américains limitent les puces avancées vers la Chine, et la Chine impose ses règles de contenu aux services d’IA générative ouverts au public.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/fr/prompt-engineering/geopolitics-and-ai',
      headline: 'Géopolitique et IA : Comment l\'UE, les États-Unis et la Chine rivalisent pour la domination de l\'IA',
      description: 'EU AI Act, contrôles US, CAC Chine : impacts sur achats IA, résidence de données et disponibilité des modèles 2026. Trois cadres incompatibles expliqués.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'fr',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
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
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Qu’est-ce que la géopolitique de l’IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'C’est la rivalité entre États autour des modèles d’IA, de leur réglementation et des puces nécessaires. Les principaux acteurs sont les États-Unis, la Chine et l’Union européenne. Pour les organisations, elle influe sur les outils utilisables et le lieu de traitement des données.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quand l’AI Act s’applique-t-il ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Par étapes : interdictions depuis le 2 février 2025, modèles à usage général depuis le 2 août 2025, transparence de l’article 50 depuis le 2 août 2026. Les règles « haut risque » s’appliquent à partir du 2 décembre 2027 (annexe III) et du 2 août 2028 (annexe I).',
          },
        },
        {
          '@type': 'Question',
          name: 'L’AI Act s’applique-t-il aux entreprises hors UE ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il le peut. Il vise les fournisseurs qui mettent des systèmes ou modèles sur le marché de l’UE, où qu’ils soient, et les fournisseurs ou déployeurs hors UE dont les résultats sont utilisés dans l’UE.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quelles sont les amendes prévues ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Jusqu’à 35 millions € ou 7 % du chiffre d’affaires mondial pour les pratiques interdites, 15 millions € ou 3 % pour la plupart des autres manquements, 7,5 millions € ou 1 % pour des informations inexactes. Pour les PME, le montant le plus faible s’applique.',
          },
        },
        {
          '@type': 'Question',
          name: 'Les États-Unis ont-ils une loi fédérale sur l’IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il n’y a pas de loi fédérale générale. Le droit existant, les agences et les lois des États s’appliquent. Un décret de 2025 vise les lois des États, mais nous n’avons trouvé aucune loi fédérale adoptée qui les remplace.',
          },
        },
        {
          '@type': 'Question',
          name: 'Comment la Chine réglemente-t-elle l’IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Par des règles ciblées pilotées par l’Administration du cyberespace : algorithmes de recommandation, deepfakes, IA générative, étiquetage et services d’apparence humaine. Les services pouvant influencer l’opinion doivent passer une évaluation et être déclarés.',
          },
        },
        {
          '@type': 'Question',
          name: 'Une organisation de l’UE peut-elle utiliser DeepSeek ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il n’existe pas d’interdiction à l’échelle de l’UE, mais les autorités de protection des données italienne et berlinoise ont agi contre l’application. Utiliser le service hébergé avec des données personnelles suppose un transfert vers la Chine conforme au RGPD ; la commissaire berlinoise a déclaré en juin 2025 que les transferts de l’application étaient illicites. Exécuter les poids sur ses propres serveurs est une situation différente à examiner avec le délégué à la protection des données.',
          },
        },
        {
          '@type': 'Question',
          name: 'Les contrôles américains arrêtent-ils l’IA chinoise ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ils restreignent l’accès aux puces et équipements avancés, sans avoir empêché des développeurs chinois de publier des modèles compétitifs. L’ampleur du ralentissement est débattue.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qu’est-ce que l’effet Bruxelles en IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les entreprises appliquent les règles de l’UE au-delà de l’UE parce qu’une norme unique est plus simple. Le RGPD en est l’exemple habituel. Reste à voir si l’AI Act aura le même effet.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quels accords internationaux sur l’IA existent ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La déclaration de Bletchley de novembre 2023 a réuni 28 pays et l’UE, dont les États-Unis et la Chine. Le processus d’Hiroshima du G7 a publié un code de conduite volontaire en octobre 2023. La convention-cadre du Conseil de l’Europe sur l’IA est ouverte à la signature depuis septembre 2024.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'Points clés',
        anchor: 'key-takeaways',
      },
      {
        label: 'L’essentiel de la géopolitique de l’IA',
        anchor: 'quickFacts',
      },
      {
        label: 'Réglementation de l’IA : UE, États-Unis et Chine comparés',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'Le règlement européen sur l’IA : ce qu’il exige',
        anchor: 'euAiAct',
      },
      {
        label: 'Omnibus numérique : l’échéance « haut risque » reportée à décembre 2027',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'Règles nationales sur l’IA au-delà de l’AI Act',
        anchor: 'nationalRules',
      },
      {
        label: 'Politique américaine de l’IA : décrets et lois des États',
        anchor: 'usStrategy',
      },
      {
        label: 'Puces et contrôles à l’exportation : Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'Les règles chinoises sur l’IA : CAC, contenus et déclarations',
        anchor: 'chinaStrategy',
      },
      {
        label: 'Déployer l’IA pour des utilisateurs en Chine',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek et la course à l’IA entre États-Unis et Chine',
        anchor: 'deepseek',
      },
      {
        label: 'Risques géopolitiques de l’IA : que doivent faire les organisations ?',
        anchor: 'organizationsImplications',
      },
      {
        label: 'À retenir pour les prompt engineers',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'Erreurs fréquentes lors d’un déploiement international',
        anchor: 'commonMistakes',
      },
      {
        label: 'Définitions',
        anchor: 'definitions',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        items: [
          'L’IA est une technologie stratégique : États-Unis, Chine et UE se la disputent avec des outils différents.',
          'Les États se disputent trois ressources : la puissance de calcul (puces), les talents et les données.',
          'L’IA pèse à la fois sur la compétitivité économique, les capacités militaires et la puissance cyber.',
          'Le règlement européen sur l’IA (AI Act) est la première loi complète et contraignante sur l’IA ; les amendes atteignent 35 millions € ou 7 % du chiffre d’affaires mondial annuel. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'Les interdictions s’appliquent depuis le 2 février 2025, les règles sur les modèles d’IA à usage général depuis le 2 août 2025 et les obligations de transparence de l’article 50 depuis le 2 août 2026.',
          'L’omnibus numérique a repoussé l’échéance « haut risque » au 2 décembre 2027 (annexe III) et au 2 août 2028 (annexe I).',
          'Les États-Unis n’ont pas de loi fédérale générale sur l’IA ; la primauté sur les lois des États reste en débat.',
          'Les contrôles américains limitent l’accès de la Chine aux puces avancées, mais des développeurs chinois comme DeepSeek ont tout de même publié des modèles compétitifs.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'L’essentiel de la géopolitique de l’IA',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'La géopolitique de l’IA est la rivalité entre États autour des modèles, des règles et des puces nécessaires à l’IA.',
          },
          {
            type: 'in-plain-terms',
            text: 'L’outil d’IA que vous pouvez utiliser, et à quelles conditions, dépend de plus en plus du lieu où vous et vos utilisateurs vous trouvez.',
          },
        ],
        items: [
          '**Investissement privé dans l’IA en 2025 :** 285,9 milliards $ aux États-Unis, 12,4 milliards $ en Chine, selon le [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). Le rapport précise que ces chiffres sous-estiment sans doute la dépense chinoise à cause des fonds publics d’orientation.',
          '**Brevets :** la Chine représentait 74,2 % des brevets d’IA délivrés dans le monde en 2024, selon le même rapport.',
          '**Puces :** le néerlandais [ASML](https://www.asml.com/en/products/euv-lithography-systems) est le seul fournisseur de machines de lithographie EUV, et le taïwanais TSMC fabrique une grande part des puces d’IA les plus avancées.',
          '**Aide américaine :** le CHIPS and Science Act d’août 2022 prévoit environ 52 milliards $ pour la fabrication et la recherche sur les semi-conducteurs.',
          '**Aide européenne :** le règlement européen sur les puces, en vigueur depuis septembre 2023, vise à mobiliser 43 milliards € d’investissements publics et privés.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'Réglementation de l’IA : UE, États-Unis et Chine comparés',
        content: [
          '**L’UE encadre l’IA selon le risque par une loi contraignante, les États-Unis s’appuient sur le droit existant, les décrets et les lois des États, la Chine adopte des règles ciblées par type de service.**',
        ],
        tableFormat: true,
        columns: [
          'Critère',
          'Union européenne',
          'États-Unis',
          'Chine',
        ],
        rows: [
          {
            Critère: 'Approche',
            'Union européenne': 'Par le risque, une loi unique',
            'États-Unis': 'Droit sectoriel et des États',
            Chine: 'Règles par type de service',
          },
          {
            Critère: 'Texte central',
            'Union européenne': 'AI Act et RGPD',
            'États-Unis': 'Pas de loi fédérale générale',
            Chine: 'Mesures sur l’IA générative (2023)',
          },
          {
            Critère: 'Autorité',
            'Union européenne': 'Bureau de l’IA / autorités nationales',
            'États-Unis': 'FTC, agences, États',
            Chine: 'Administration du cyberespace (CAC)',
          },
          {
            Critère: 'Sanctions',
            'Union européenne': 'Jusqu’à 35 M€ ou 7 % du CA',
            'États-Unis': 'Selon la loi appliquée',
            Chine: 'Selon la loi enfreinte',
          },
          {
            Critère: 'Données personnelles',
            'Union européenne': 'RGPD',
            'États-Unis': 'Lois sectorielles et des États',
            Chine: 'PIPL (2021)',
          },
          {
            Critère: 'Portée extérieure',
            'Union européenne': 'Vise des fournisseurs hors UE',
            'États-Unis': 'Contrôle des exportations de puces',
            Chine: 'Services offerts en Chine',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'Le règlement européen sur l’IA : ce qu’il exige',
        content: [
          '**L’AI Act classe l’IA selon le risque : certaines pratiques sont interdites, les systèmes à haut risque ont de lourdes obligations, certains systèmes doivent être transparents et la plupart des autres usages n’ont pas de nouvelle obligation.** Le Parlement européen l’a adopté le 13 mars 2024 (523 voix contre 46, 49 abstentions) ; il est entré en vigueur le 1er août 2024.',
          'Il s’applique aux fournisseurs qui mettent des systèmes ou des modèles d’IA sur le marché de l’UE, où qu’ils soient établis, aux déployeurs établis dans l’UE, et aux fournisseurs et déployeurs hors UE dont les résultats sont utilisés dans l’UE.',
        ],
        items: [
          '**Pratiques interdites (depuis le 2 février 2025) :** par exemple la notation sociale, la manipulation préjudiciable, l’exploitation de vulnérabilités, la collecte non ciblée d’images de visages, la reconnaissance des émotions au travail et à l’école, et l’identification biométrique à distance en temps réel par la police dans l’espace public hors exceptions strictes.',
          '**Nouvelles interdictions (à partir du 2 décembre 2026) :** les systèmes qui génèrent des images intimes non consenties ou des contenus d’abus sexuels sur des enfants.',
          '**Modèles d’IA à usage général (depuis le 2 août 2025) :** documentation technique, politique de respect du droit d’auteur et résumé public des contenus d’entraînement. Les modèles présumés à risque systémique (plus de 10^25 FLOPs) ont des obligations supplémentaires, comme des évaluations et le signalement d’incidents.',
          '**Transparence, article 50 (depuis le 2 août 2026) :** les personnes doivent savoir qu’elles interagissent avec une IA et les deepfakes doivent être signalés. Les systèmes génératifs déjà sur le marché avaient jusqu’au 2 décembre 2026 pour le marquage lisible par machine.',
          '**Haut risque, annexe III (à partir du 2 décembre 2027) :** recrutement, notation de crédit, éducation, maintien de l’ordre ou contrôle aux frontières exigent gestion des risques, documentation, contrôle humain et évaluation de conformité.',
          '**IA à haut risque dans des produits réglementés, annexe I (à partir du 2 août 2028).**',
          '**Amendes maximales :** 35 millions € ou 7 % du chiffre d’affaires mondial annuel pour les pratiques interdites ; 15 millions € ou 3 % pour la plupart des autres manquements ; 7,5 millions € ou 1 % pour des informations inexactes. Le montant le plus élevé s’applique, sauf pour les PME, où c’est le plus faible.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Pas un conseil juridique',
            text: 'Cette page donne un aperçu général et ne constitue pas un conseil juridique. Vérifiez les textes officiels et consultez un juriste qualifié avant toute décision de conformité.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Omnibus numérique : l’échéance « haut risque » reportée à décembre 2027',
        content: [
          '**L’omnibus numérique sur l’IA, [règlement (UE) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes), a été publié le 24 juillet 2026 et est entré en vigueur le 27 juillet 2026.** Il a reporté l’échéance de l’annexe III du 2 août 2026 au 2 décembre 2027, et celle de l’annexe I au 2 août 2028.',
          'Les interdictions, les règles sur les modèles à usage général et la transparence de l’article 50 n’ont pas été reportées de la même façon. Si vous exploitez un chatbot ou publiez des contenus générés par IA pour des utilisateurs de l’UE, vérifiez ces obligations dès maintenant.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'Règles nationales sur l’IA au-delà de l’AI Act',
        content: [
          '**Plusieurs pays ajoutent leurs propres lois ou autorités : un seul dispositif de conformité couvre rarement tous les marchés.**',
        ],
        items: [
          '**France :** a accueilli le Sommet pour l’action sur l’IA à Paris en février 2025 et abrite [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/), qui a annoncé une levée de fonds de 3 milliards € en septembre 2026.',
          '**Italie :** a adopté en septembre 2025 une loi nationale sur l’IA (loi 132/2025) qui complète l’AI Act.',
          '**Espagne :** a créé l’AESIA, une agence dédiée à la supervision de l’IA.',
          '**Royaume-Uni :** pas de loi transversale sur l’IA ; les régulateurs existants appliquent leurs règles. L’AI Safety Institute fondé en 2023 est devenu l’AI Security Institute en février 2025.',
          '**Suisse :** a décidé en 2025 de ratifier la convention du Conseil de l’Europe sur l’IA ; l’[avant-projet de loi](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) est attendu en 2027.',
          '**Japon :** a adopté en mai 2025 une loi de promotion de l’IA, sans amendes.',
          '**Corée du Sud :** sa loi-cadre sur l’IA s’applique depuis le 22 janvier 2026 et peut viser des entreprises étrangères.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'Politique américaine de l’IA : décrets et lois des États',
        content: [
          '**Les États-Unis n’ont pas de loi fédérale générale sur l’IA. Depuis 2025, la politique fédérale met l’accent sur la compétitivité, tandis que les États légifèrent.**',
        ],
        items: [
          '**Janvier 2025 :** le président Trump a abrogé le décret 14110 du président Biden (2023) sur la sécurité de l’IA.',
          '**Juillet 2025 :** la Maison-Blanche a publié l’« America’s AI Action Plan ».',
          '**11 décembre 2025 :** le [décret 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) a chargé le ministère de la Justice de contester des lois d’États sur l’IA. Il n’en annule aucune par lui-même.',
          '**Mars 2026 :** la Maison-Blanche a transmis au Congrès des recommandations incluant la primauté fédérale. Nous n’avons trouvé aucune loi fédérale de ce type adoptée.',
          '**Juillet 2026 :** la FTC a publié un projet de déclaration sur l’exactitude de l’IA et la primauté sur le droit des États. Nous n’avons trouvé aucune version finale.',
          '**Colorado :** la loi [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189), signée en mai 2026, a remplacé le Colorado AI Act de 2024 par des règles plus étroites sur la décision automatisée, prévues à partir du 1er janvier 2027. Vérifiez d’éventuelles décisions de justice.',
          '**Norme volontaire :** le [cadre de gestion des risques IA du NIST](https://www.nist.gov/itl/ai-risk-management-framework) (janvier 2023) est répandu mais non contraignant.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'Puces et contrôles à l’exportation : Nvidia, TSMC, ASML',
        content: [
          '**Les puces avancées sont le principal point de pression : peu d’entreprises dans peu de pays fabriquent le matériel de pointe, et les gouvernements contrôlent sa destination.**',
        ],
        items: [
          '**Octobre 2022 :** les États-Unis ont restreint l’exportation vers la Chine de puces d’IA avancées et d’équipements, puis durci les règles en octobre 2023 et décembre 2024.',
          '**Alliés :** les Pays-Bas et le Japon ont instauré en 2023 leurs propres contrôles sur les équipements.',
          '**Janvier 2026 :** les puces Nvidia de classe H200 destinées à la Chine sont passées à une [licence au cas par cas](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) sous conditions. Selon la presse, la Chine limite à son tour les achats. Ce domaine évolue vite.',
          '**Taïwan :** la concentration de la production avancée de TSMC sur l’île fait de sa sécurité un risque d’approvisionnement mondial.',
          '**Europe :** Intel a annulé en juillet 2025 son usine prévue à Magdebourg ; l’usine ESMC menée par TSMC à Dresde doit commencer à produire d’ici fin 2027.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'Les règles chinoises sur l’IA : CAC, contenus et déclarations',
        content: [
          '**La Chine encadre l’IA service par service. L’Administration du cyberespace (CAC) pilote, et les services d’IA générative ouverts au public doivent respecter les règles de l’État, dont les « valeurs fondamentales socialistes ».**',
        ],
        items: [
          '**Mars 2022 :** les règles sur les algorithmes de recommandation imposent à certains fournisseurs une déclaration de l’algorithme et la possibilité de désactiver la personnalisation.',
          '**Janvier 2023 :** les règles sur la « synthèse profonde » (deepfakes) sont entrées en vigueur.',
          '**Août 2023 :** les mesures provisoires sur l’IA générative sont entrées en vigueur. Les services capables d’influencer l’opinion publique doivent passer une évaluation de sécurité et déclarer l’algorithme avant lancement.',
          '**Septembre 2025 :** des [règles d’étiquetage des contenus IA](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) imposent des marques visibles et invisibles.',
          '**Juillet 2026 :** des règles sur les [services d’interaction d’apparence humaine](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules), comme les applications compagnons, sont entrées en vigueur.',
          '**Données personnelles :** la PIPL (2021) n’autorise les transferts à l’étranger que par des voies définies (évaluation de sécurité, contrat type, certification), avec quelques exemptions.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'Déployer l’IA pour des utilisateurs en Chine',
        content: [
          '**Un produit destiné à la Chine continentale a généralement besoin d’un modèle enregistré localement et d’une entité ou d’un partenaire local.** OpenAI, Anthropic et Google ne listent pas la Chine continentale parmi les zones prises en charge par leurs API ; les familles de modèles locales comprennent Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM et DeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'Les fournisseurs modèrent requêtes et réponses. Consultez la documentation de l’API pour savoir comment un blocage est signalé, traitez ce cas dans votre code et ne vous fiez pas au seul code HTTP.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek et la course à l’IA entre États-Unis et Chine',
        content: [
          '**DeepSeek-R1, publié en janvier 2025, a montré qu’un laboratoire chinois pouvait annoncer des résultats proches des meilleurs modèles de raisonnement américains malgré les restrictions sur les puces.** Dans [l’article de DeepSeek](https://arxiv.org/abs/2501.12948), R1 obtient 79,8 % à AIME 2024 contre 79,2 % pour OpenAI o1, et 97,3 % contre 96,4 % à MATH-500. Ce sont des chiffres du développeur.',
          'Le coût souvent cité de moins de 6 millions $ vient du [rapport DeepSeek-V3](https://arxiv.org/abs/2412.19437), pas de R1. Il ne couvre que l’entraînement final sur puces Nvidia H800 à un prix de location supposé, hors recherche et essais.',
        ],
        items: [
          '**Italie :** l’autorité de protection des données a limité en janvier 2025 le traitement par DeepSeek des données d’utilisateurs italiens. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**Allemagne :** en juin 2025, la commissaire berlinoise à la protection des données [a signalé l’application à Apple et Google](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) comme contenu illicite, en raison des transferts vers la Chine.',
          '**États-Unis :** en octobre 2026, le département de la Sécurité intérieure [a ordonné aux agences fédérales civiles](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/) de retirer les produits DeepSeek, avec des exceptions sur demande.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'Risques géopolitiques de l’IA : que doivent faire les organisations ?',
        content: [
          '**Sachez quels modèles vous utilisez, où vont les données et quelles lois protègent vos utilisateurs.**',
        ],
        items: [
          '**Recensez vos systèmes d’IA** et attribuez à chacun une catégorie de risque de l’AI Act.',
          '**Respectez les obligations déjà applicables :** interdictions, transparence de l’article 50, RGPD pour les données personnelles.',
          '**Préparez l’échéance du 2 décembre 2027** si vous utilisez l’IA dans un domaine de l’annexe III, comme le recrutement ou le crédit.',
          '**Vérifiez les transferts :** vers les États-Unis, ils peuvent reposer sur le cadre de protection des données UE-États-Unis pour les entreprises certifiées ou sur des clauses contractuelles types ; la Chine ne bénéficie d’aucune décision d’adéquation.',
          '**Distinguez API hébergée et poids téléchargés :** l’API d’un fournisseur chinois lui envoie les données ; un modèle à poids ouverts sur vos serveurs ne le fait pas, mais les règles d’achat public et les licences s’appliquent toujours.',
          '**Prévoyez un modèle de repli** en cas de changement de fournisseur, de licence ou de règle d’exportation.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'À retenir pour les prompt engineers',
        items: [
          'Gardez des prompts portables pour changer de modèle si une règle ou un fournisseur change.',
          'N’insérez pas de données personnelles dans un prompt sans base légale ni circuit de données vérifié.',
          'L’auto-hébergement garde les prompts sur votre infrastructure, mais ne suffit pas à rendre un système conforme au RGPD ou à l’AI Act.',
          'Testez le même prompt sur plusieurs modèles : refus et filtres diffèrent selon les fournisseurs. [PromptQuorum](/fr) peut envoyer un prompt à plusieurs modèles à la fois.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'Erreurs fréquentes lors d’un déploiement international',
        mistakes: [
          {
            mistake: 'Croire que l’AI Act ne concerne pas une entreprise hors UE.',
            problem: 'Le texte peut viser des fournisseurs et déployeurs hors UE.',
            fix: 'Vérifiez si votre système est proposé dans l’UE ou si ses résultats y sont utilisés.',
          },
          {
            mistake: 'Voir dans la date de 2027 un report de tout le règlement.',
            problem: 'Les interdictions, les règles sur les modèles à usage général et la transparence s’appliquent déjà.',
            fix: 'Distinguez l’échéance « haut risque » des obligations en vigueur.',
          },
          {
            mistake: 'Penser que la conformité du fournisseur de modèle couvre votre produit.',
            problem: 'Fournisseurs et déployeurs de systèmes ont leurs propres obligations.',
            fix: 'Évaluez et documentez votre propre cas d’usage.',
          },
          {
            mistake: 'Envoyer à l’étranger des données d’utilisateurs en Chine sans vérifier la PIPL.',
            problem: 'Les transferts exigent une voie autorisée ou une exemption.',
            fix: 'Faites valider la voie choisie ou traitez les données en Chine.',
          },
          {
            mistake: 'Considérer les contrôles sur les puces ou l’accès aux modèles comme figés.',
            problem: 'La politique de licences a changé plusieurs fois entre 2022 et 2026.',
            fix: 'Réexaminez régulièrement fournisseurs et plans matériels.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'Définitions',
        items: [
          '**Géopolitique de l’IA :** la façon dont les États utilisent capacités, règles et chaînes d’approvisionnement de l’IA pour gagner en puissance et en influence.',
          '**Effet Bruxelles :** expression de la juriste Anu Bradford désignant des règles de l’UE devenues des normes mondiales de fait parce que les entreprises les appliquent au-delà de l’UE.',
          '**Modèle d’IA à usage général (GPAI) :** selon l’AI Act, un modèle capable de tâches très variées et intégrable dans de nombreux systèmes.',
          '**Système d’IA à haut risque :** un système relevant d’un usage de l’annexe III ou lié à un produit de l’annexe I.',
          '**Clauses contractuelles types (CCT) :** clauses adoptées par la Commission européenne pour transférer des données personnelles hors de l’UE.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu’est-ce que la géopolitique de l’IA ?',
            a: 'C’est la rivalité entre États autour des modèles d’IA, de leur réglementation et des puces nécessaires. Les principaux acteurs sont les États-Unis, la Chine et l’Union européenne. Pour les organisations, elle influe sur les outils utilisables et le lieu de traitement des données.',
          },
          {
            q: 'Quand l’AI Act s’applique-t-il ?',
            a: 'Par étapes : interdictions depuis le 2 février 2025, modèles à usage général depuis le 2 août 2025, transparence de l’article 50 depuis le 2 août 2026. Les règles « haut risque » s’appliquent à partir du 2 décembre 2027 (annexe III) et du 2 août 2028 (annexe I).',
          },
          {
            q: 'L’AI Act s’applique-t-il aux entreprises hors UE ?',
            a: 'Il le peut. Il vise les fournisseurs qui mettent des systèmes ou modèles sur le marché de l’UE, où qu’ils soient, et les fournisseurs ou déployeurs hors UE dont les résultats sont utilisés dans l’UE.',
          },
          {
            q: 'Quelles sont les amendes prévues ?',
            a: 'Jusqu’à 35 millions € ou 7 % du chiffre d’affaires mondial pour les pratiques interdites, 15 millions € ou 3 % pour la plupart des autres manquements, 7,5 millions € ou 1 % pour des informations inexactes. Pour les PME, le montant le plus faible s’applique.',
          },
          {
            q: 'Les États-Unis ont-ils une loi fédérale sur l’IA ?',
            a: 'Il n’y a pas de loi fédérale générale. Le droit existant, les agences et les lois des États s’appliquent. Un décret de 2025 vise les lois des États, mais nous n’avons trouvé aucune loi fédérale adoptée qui les remplace.',
          },
          {
            q: 'Comment la Chine réglemente-t-elle l’IA ?',
            a: 'Par des règles ciblées pilotées par l’Administration du cyberespace : algorithmes de recommandation, deepfakes, IA générative, étiquetage et services d’apparence humaine. Les services pouvant influencer l’opinion doivent passer une évaluation et être déclarés.',
          },
          {
            q: 'Une organisation de l’UE peut-elle utiliser DeepSeek ?',
            a: 'Il n’existe pas d’interdiction à l’échelle de l’UE, mais les autorités de protection des données italienne et berlinoise ont agi contre l’application. Utiliser le service hébergé avec des données personnelles suppose un transfert vers la Chine conforme au RGPD ; la commissaire berlinoise a déclaré en juin 2025 que les transferts de l’application étaient illicites. Exécuter les poids sur ses propres serveurs est une situation différente à examiner avec le délégué à la protection des données.',
          },
          {
            q: 'Les contrôles américains arrêtent-ils l’IA chinoise ?',
            a: 'Ils restreignent l’accès aux puces et équipements avancés, sans avoir empêché des développeurs chinois de publier des modèles compétitifs. L’ampleur du ralentissement est débattue.',
          },
          {
            q: 'Qu’est-ce que l’effet Bruxelles en IA ?',
            a: 'Les entreprises appliquent les règles de l’UE au-delà de l’UE parce qu’une norme unique est plus simple. Le RGPD en est l’exemple habituel. Reste à voir si l’AI Act aura le même effet.',
          },
          {
            q: 'Quels accords internationaux sur l’IA existent ?',
            a: 'La déclaration de Bletchley de novembre 2023 a réuni 28 pays et l’UE, dont les États-Unis et la Chine. Le processus d’Hiroshima du G7 a publié un code de conduite volontaire en octobre 2023. La convention-cadre du Conseil de l’Europe sur l’IA est ouverte à la signature depuis septembre 2024.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'À lire aussi',
        items: [
          '[LLM open source ou propriétaires](/fr/prompt-engineering/open-source-vs-proprietary-llms) — le choix du modèle et le contrôle des données',
          '[Les limites des LLM](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — les limites à intégrer aux analyses de risque',
          '[Injection de prompt et sécurité](/fr/prompt-engineering/prompt-injection-and-security) — les risques de sécurité en production',
          '[Hallucinations de l’IA](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — pourquoi le contrôle humain compte',
          '[Le RAG expliqué](/fr/prompt-engineering/rag-explained) — ancrer les réponses dans vos documents',
        ],
      },
    },
  },
  ja: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-ja.webp',
    title: '地政学とAI：米国、中国、EUのAI支配競争解説（2026年分析）',
    seoTitle: 'AI地政学分析2026年：米国・EU・中国戦略解説',
    intro: '米国、中国、EUはAIガバナンスに関して相反するビジョンを追求しており、AIを展開する組織にとっては具体的なコンプライアンス義務、調達制約、データ保管要件に直結します。',
    metaDescription: 'AIが地政学を変える2026年。米国セクター別規制、EU AI法、中国CAC戦略を分析。規制フレームワーク、コンプライアンスリスク、グローバル展開への影響を比較解説。',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI地政学',
    leadAnswerBlock: '**AI地政学は、どのモデルを使えるか、どの規則が適用されるか、必要なハードウェアを入手できるかを左右します。EU AI法はEU域外の提供者にも及び、米国の輸出管理は中国向けの先端チップを制限し、中国は一般向け生成AIサービスに国の内容規則の順守を求めています。**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ja/prompt-engineering/geopolitics-and-ai',
      headline: '地政学とAI：米国、中国、EUのAI支配競争解説（2026年分析）',
      description: 'AIが地政学を変える2026年。米国セクター別規制、EU AI法、中国CAC戦略を分析。規制フレームワーク、コンプライアンスリスク、グローバル展開への影響を比較解説。',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'ja',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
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
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'AI地政学とは何ですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AIモデル、AI規制、必要な半導体をめぐる国家間の競争です。主な当事者は米国、中国、EUです。組織にとっては、使えるツールやデータの処理場所に影響します。',
          },
        },
        {
          '@type': 'Question',
          name: 'EU AI法はいつから適用されますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '段階的です。禁止規定は2025年2月2日、汎用AIは2025年8月2日、第50条の透明性は2026年8月2日から適用中です。高リスク規定は附属書IIIが2027年12月2日、附属書Iが2028年8月2日からです。',
          },
        },
        {
          '@type': 'Question',
          name: '日本企業にもEU AI法は適用されますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '適用される場合があります。所在地を問わずEU市場にAIシステムやモデルを投入する提供者と、出力がEUで使われる域外の提供者・導入者が対象です。',
          },
        },
        {
          '@type': 'Question',
          name: 'EU AI法の制裁金はいくらですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '禁止行為は最大3,500万ユーロまたは全世界売上高の7%、その他の多くの違反は1,500万ユーロまたは3%、不正確な情報は750万ユーロまたは1%です。中小企業は低い方が適用されます。',
          },
        },
        {
          '@type': 'Question',
          name: '米国に連邦AI法はありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '包括的な連邦AI法はありません。既存法、連邦機関、州法が適用されます。2025年の大統領令は州法を対象にしていますが、州法に代わる連邦法の成立は確認できませんでした。',
          },
        },
        {
          '@type': 'Question',
          name: '中国はAIをどう規制していますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'CACを中心に、推薦アルゴリズム、ディープフェイク、生成AI、表示、擬人化サービスの個別規則で規制します。世論に影響しうるサービスは安全評価と届出が必要です。',
          },
        },
        {
          '@type': 'Question',
          name: 'EUの組織はDeepSeekを使えますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'EU全体の禁止はありませんが、イタリアとベルリンのデータ保護当局が措置を取っています。個人データをホスト型サービスで扱うにはGDPR上適法な中国への移転が必要で、ベルリンのデータ保護監督官は2025年6月、このアプリの移転は違法だと表明しました。自社サーバーで重みを動かす場合は状況が異なるため、データ保護担当者に確認してください。',
          },
        },
        {
          '@type': 'Question',
          name: '米国の輸出管理は中国のAI開発を止めていますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '先端チップと製造装置の入手は制限していますが、中国の開発者が競争力のあるモデルを公開することは止められていません。どの程度遅らせているかは議論があります。',
          },
        },
        {
          '@type': 'Question',
          name: 'AIにおけるブリュッセル効果とは？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '基準を一つにする方が簡単なため、企業がEUの規則をEU外でも適用することです。典型例はGDPRです。AI法が同じ効果を持つかはまだ分かりません。',
          },
        },
        {
          '@type': 'Question',
          name: 'AIの国際的な合意には何がありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2023年11月のブレッチリー宣言には米中を含む28か国とEUが参加しました。G7の広島AIプロセスは2023年10月に任意の行動規範を公表しました。欧州評議会のAI枠組条約は2024年9月から署名が開始されています。',
          },
        },
      ],
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: 'key-takeaways',
      },
      {
        label: 'AI地政学の基本データ',
        anchor: 'quickFacts',
      },
      {
        label: 'AI規制の比較：EU・米国・中国',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'EU AI法の要件',
        anchor: 'euAiAct',
      },
      {
        label: 'デジタル・オムニバス：高リスクの期限は2027年12月へ',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'EU AI法以外の各国ルール（日本を含む）',
        anchor: 'nationalRules',
      },
      {
        label: '米国のAI政策：大統領令と州法',
        anchor: 'usStrategy',
      },
      {
        label: '半導体と輸出管理：Nvidia、TSMC、ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: '中国のAI規制：CAC、コンテンツ義務、届出',
        anchor: 'chinaStrategy',
      },
      {
        label: '中国の利用者にAIを提供する場合',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeekと米中AI競争',
        anchor: 'deepseek',
      },
      {
        label: 'AIの地政学リスク：組織が取るべき対応',
        anchor: 'organizationsImplications',
      },
      {
        label: 'プロンプトエンジニア向けの要点',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: '国境をまたぐAI導入でよくある間違い',
        anchor: 'commonMistakes',
      },
      {
        label: '主な用語',
        anchor: 'definitions',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        items: [
          'AIは国家戦略技術であり、米国・中国・EUは異なる手段で競っています。',
          '各国が競う資源は、計算力（半導体）、AI人材、データの3つです。',
          'AIは経済競争力、軍事力、サイバー能力に同時に影響します。',
          'EU AI法は世界初の包括的で拘束力のあるAI法で、制裁金は最大3,500万ユーロまたは全世界年間売上高の7%です。 ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          '禁止規定は2025年2月2日から、汎用AIモデルの規則は2025年8月2日から、第50条の透明性義務は2026年8月2日から適用されています。',
          'デジタル・オムニバスにより、高リスクの期限は2027年12月2日（附属書III）と2028年8月2日（附属書I）に延期されました。',
          '米国には包括的な連邦AI法がなく、州法を連邦が上書きするかは未決着です。',
          '米国の輸出管理は中国の先端チップ入手を制限していますが、DeepSeekなど中国の開発者は競争力のあるモデルを公開しています。',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'AI地政学の基本データ',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'AI地政学とは、AIモデル、AIのルール、AIに必要な半導体をめぐる国家間の競争です。',
          },
          {
            type: 'in-plain-terms',
            text: 'どのAIツールをどんな条件で使えるかは、自分と利用者がどこにいるかで変わるようになっています。',
          },
        ],
        items: [
          '**2025年の民間AI投資:** [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)によると米国2,859億ドル、中国124億ドル。政府系ファンドがあるため、民間の数字は中国の支出を過小評価している可能性が高いと同報告書は述べています。',
          '**AI特許:** 同報告書によると、2024年に世界で付与されたAI特許の74.2%が中国です。',
          '**半導体:** EUV露光装置の供給元はオランダの[ASML](https://www.asml.com/en/products/euv-lithography-systems)のみで、最先端AIチップの多くは台湾のTSMCが製造しています。',
          '**米国の支援:** 2022年8月のCHIPS・科学法は、半導体の製造と研究に約520億ドルを投じます。',
          '**EUの支援:** 2023年9月発効の欧州半導体法は、官民で430億ユーロの投資動員を目指しています。',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'AI規制の比較：EU・米国・中国',
        content: [
          '**EUはリスクに応じた一つの拘束力ある法律で、米国は既存法・大統領令・州法で、中国はサービス種類ごとの個別規則でAIを規制しています。**',
        ],
        tableFormat: true,
        columns: [
          '項目',
          'EU',
          '米国',
          '中国',
        ],
        rows: [
          {
            '項目': 'アプローチ',
            EU: 'リスクベースの単一法',
            '米国': '分野別の法律と州法',
            '中国': 'サービス種類ごとの規則',
          },
          {
            '項目': '中核となる制度',
            EU: 'AI法とGDPR',
            '米国': '包括的な連邦法なし',
            '中国': '生成AI弁法（2023年）',
          },
          {
            '項目': '主な当局',
            EU: 'AIオフィス／各国当局',
            '米国': 'FTC、各省庁、州',
            '中国': '国家インターネット情報弁公室（CAC）',
          },
          {
            '項目': '制裁',
            EU: '最大3,500万ユーロか売上高7%',
            '米国': '適用する法律による',
            '中国': '違反した法律による',
          },
          {
            '項目': '個人データ',
            EU: 'GDPR',
            '米国': '分野別の法律と州法',
            '中国': '個人情報保護法（PIPL）',
          },
          {
            '項目': '域外への影響',
            EU: '域外の提供者も対象',
            '米国': '半導体の輸出管理',
            '中国': '中国で提供するサービス',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'EU AI法の要件',
        content: [
          '**EU AI法はAIをリスクで分類します。一部の行為は禁止、高リスクのシステムには重い義務、特定のシステムには透明性が求められ、その他の多くの用途に新しい義務はありません。**欧州議会は2024年3月13日に可決し（賛成523、反対46、棄権49）、2024年8月1日に発効しました。',
          'EU市場にAIシステムやモデルを投入する提供者（所在地を問わない）、EUに拠点を持つ導入者、そしてシステムの出力がEU内で使われる域外の提供者・導入者に適用されます。',
        ],
        items: [
          '**禁止行為（2025年2月2日から）:** ソーシャルスコアリング、有害な操作、脆弱性の悪用、顔画像の無差別収集、職場や学校での感情認識、厳格な例外を除く警察による公共空間でのリアルタイム遠隔生体識別などです。',
          '**追加の禁止（2026年12月2日から）:** 同意のない性的画像や児童性的虐待コンテンツを生成するAIシステム。',
          '**汎用AIモデル（2025年8月2日から）:** 技術文書の整備、著作権方針、学習内容の要約の公開が必要です。システミックリスクがあると推定されるモデル（学習計算量10^25 FLOPs超）には、評価やインシデント報告などの追加義務があります。',
          '**透明性・第50条（2026年8月2日から）:** AIとやり取りしていることを利用者に知らせ、ディープフェイクは開示します。それ以前に市場にあった生成システムは、機械可読な表示について2026年12月2日まで猶予がありました。',
          '**高リスク・附属書III（2027年12月2日から）:** 採用、与信、教育、法執行、国境管理などの用途では、リスク管理、文書化、人による監督、適合性評価が必要です。',
          '**規制対象製品に組み込まれる高リスクAI・附属書I（2028年8月2日から）。**',
          '**制裁金の上限:** 禁止行為は3,500万ユーロまたは全世界年間売上高の7%、その他の多くの違反は1,500万ユーロまたは3%、不正確な情報の提供は750万ユーロまたは1%。高い方が適用されますが、中小企業は低い方です。',
        ],
        callouts: [
          {
            type: 'warning',
            label: '法的助言ではありません',
            text: 'このページは一般的な概要であり、法的助言ではありません。コンプライアンスの判断の前に、公式の法令本文を確認し、専門家に相談してください。',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'デジタル・オムニバス：高リスクの期限は2027年12月へ',
        content: [
          '**AIに関するデジタル・オムニバス（[規則（EU）2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)）は2026年7月24日に公布され、7月27日に発効しました。**附属書IIIの高リスク期限は2026年8月2日から2027年12月2日に、附属書Iの期限は2028年8月2日になりました。',
          '禁止規定、汎用AIの規則、第50条の透明性義務は同じようには延期されていません。EUの利用者向けにチャットボットを運営したりAI生成コンテンツを公開したりする場合は、今すぐ確認してください。',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'EU AI法以外の各国ルール（日本を含む）',
        content: [
          '**多くの国が独自の法律や機関を設けているため、一つの対応ですべての市場を満たせることはほとんどありません。**',
        ],
        items: [
          '**日本:** 2025年5月にAI推進法が成立しました。AIの活用推進を目的とし、罰則はありません。個人データには個人情報保護法が適用されます。',
          '**フランス:** 2025年2月にパリでAIアクションサミットを開催しました。[Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/)の本拠地で、同社は2026年9月に30億ユーロの資金調達を発表しました。',
          '**イタリア:** 2025年9月、AI法を補完する国内AI法（法律132/2025）を制定しました。',
          '**スペイン:** AI監督の専門機関AESIAを設置しました。',
          '**英国:** 分野横断のAI法はなく、既存の規制当局が対応します。2023年設立のAI Safety Instituteは2025年2月にAI Security Instituteへ改称しました。',
          '**スイス:** 2025年に欧州評議会のAI条約を批准する方針を決め、[法案の意見公募案](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)は2027年の見通しです。',
          '**韓国:** AI基本法が2026年1月22日に施行され、外国企業にも及ぶ場合があります。',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: '米国のAI政策：大統領令と州法',
        content: [
          '**米国には包括的な連邦AI法がありません。2025年以降の連邦政策は競争力を重視し、州は独自の規則を作っています。**',
        ],
        items: [
          '**2025年1月:** トランプ大統領は、AI安全に関するバイデン政権の大統領令14110（2023年）を撤回しました。',
          '**2025年7月:** ホワイトハウスは「America’s AI Action Plan」を公表しました。',
          '**2025年12月11日:** [大統領令14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)は州のAI法を争うよう司法省に指示しました。この命令自体が州法を無効にするわけではありません。',
          '**2026年3月:** ホワイトハウスは州法の先占を含む立法提言を議会に送りました。それを定める連邦法の成立は確認できませんでした。',
          '**2026年7月:** FTCはAIの正確性と州法の先占に関する方針声明案を公表しました。確定版は確認できませんでした。',
          '**コロラド州:** 2026年5月署名の[SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)が2024年のAI法を置き換え、自動意思決定に絞った規則が2027年1月1日から適用予定です。裁判所の判断で変わる可能性があるため確認してください。',
          '**任意の基準:** [NIST AIリスクマネジメントフレームワーク](https://www.nist.gov/itl/ai-risk-management-framework)（2023年1月）は広く使われていますが、拘束力はありません。',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: '半導体と輸出管理：Nvidia、TSMC、ASML',
        content: [
          '**最先端チップが最大の圧力点です。少数の国の少数の企業が製造し、各国政府が行き先を管理しています。**',
        ],
        items: [
          '**2022年10月:** 米国は先端AIチップと製造装置の対中輸出を制限し、2023年10月と2024年12月に強化しました。',
          '**同盟国:** オランダと日本も2023年に製造装置の独自の輸出管理を導入しました。',
          '**2026年1月:** 米国は中国向けのNvidia H200クラスを条件付きの[個別審査](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)に変更しました。報道によると中国側も購入を制限しています。状況は変わりやすい分野です。',
          '**台湾:** TSMCの先端生産が台湾に集中しているため、同地域の安全保障は世界的な供給リスクです。',
          '**欧州:** Intelは2025年7月にマクデブルク工場の計画を中止しました。TSMC主導のドレスデンのESMC工場は2027年末までの生産開始を予定しています。',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: '中国のAI規制：CAC、コンテンツ義務、届出',
        content: [
          '**中国はサービスごとにAIを規制します。中心はCACで、一般向け生成AIサービスは「社会主義の核心的価値観」を含む国の規則に沿った内容が求められます。**',
        ],
        items: [
          '**2022年3月:** 推薦アルゴリズム規定により、一定の事業者はアルゴリズムの届出と、パーソナライズを切る選択肢の提供が必要です。',
          '**2023年1月:** 「深度合成」（ディープフェイク）サービスの規定が施行されました。',
          '**2023年8月:** 生成AIサービス管理暫定弁法が施行されました。世論に影響しうるサービスは、公開前に安全評価とアルゴリズム届出が必要です。',
          '**2025年9月:** [AI生成コンテンツの表示規則](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)が施行され、目に見える表示と埋め込み表示が必要になりました。',
          '**2026年7月:** コンパニオンアプリなど[擬人化対話サービス](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)の規則が施行されました。',
          '**個人データ:** PIPL（2021年）では、国外移転は安全評価、標準契約、認証などの定められた方法に限られ、一部に適用除外があります。',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: '中国の利用者にAIを提供する場合',
        content: [
          '**中国本土の利用者向け製品には、通常、現地で登録されたモデルと現地法人またはパートナーが必要です。**OpenAI、Anthropic、GoogleのAPIは中国本土を対応地域に挙げていません。中国のモデルにはAlibaba Qwen、Baidu ERNIE、ByteDance Doubao、Zhipu GLM、DeepSeekなどがあります。 ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          '提供者は入力と出力を審査します。ブロックされた場合の通知方法をAPI文書で確認し、コードで処理してください。HTTPステータスコードだけに頼らないでください。',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeekと米中AI競争',
        content: [
          '**2025年1月公開のDeepSeek-R1は、チップ制限下でも中国の研究所が米国の主要推論モデルに近い結果を報告できることを示しました。**[DeepSeek自身の論文](https://arxiv.org/abs/2501.12948)では、AIME 2024でR1が79.8%、OpenAI o1が79.2%、MATH-500で97.3%と96.4%でした。開発元の報告値です。',
          'よく引用される600万ドル未満という費用は、R1ではなく[DeepSeek-V3の報告書](https://arxiv.org/abs/2412.19437)の数字です。想定レンタル価格で計算したNvidia H800による最終学習のみで、研究や実験は含みません。',
        ],
        items: [
          '**イタリア:** データ保護当局は2025年1月、DeepSeekによるイタリア利用者のデータ処理を制限しました。 ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**ドイツ:** 2025年6月、ベルリンのデータ保護監督官は中国へのデータ移転を理由に、このアプリを違法コンテンツとして[AppleとGoogleに通報](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)しました。',
          '**米国:** 2026年10月、国土安全保障省は連邦の文民機関にDeepSeek製品の削除を[命じました](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)。申請により例外が認められます。',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'AIの地政学リスク：組織が取るべき対応',
        content: [
          '**使っているモデル、データの行き先、利用者に適用される法律を把握してください。**',
        ],
        items: [
          '**AIシステムを一覧化し**、それぞれにEU AI法のリスク区分を割り当てます。',
          '**すでに適用中の義務を満たします:** 禁止規定、第50条の透明性、個人データのGDPR。',
          '採用や与信など附属書IIIの分野でAIを使う場合は、**2027年12月2日に向けて準備します。**',
          '**データ移転を確認します:** EUから米国へは、認証企業ならEU米国データプライバシーフレームワーク、または標準契約条項を利用できます。中国にはEUの十分性認定がありません。',
          '**ホスト型APIとダウンロードした重みを区別します:** 中国企業のAPIはデータがその企業に送られます。自社サーバーでオープンウェイトモデルを動かせば送られませんが、調達ルールとライセンスは適用されます。',
          '提供者、ライセンス、輸出規則の変化に備え、**代替モデルを用意します。**',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'プロンプトエンジニア向けの要点',
        items: [
          '規則や提供者が変わってもモデルを切り替えられるよう、プロンプトの移植性を保ちます。',
          '法的根拠とデータ経路の確認なしに、個人データをプロンプトに入れないでください。',
          '自社ホスティングならプロンプトは自社の環境に残りますが、それだけでGDPRやAI法に適合するわけではありません。',
          '同じプロンプトを複数のモデルで試します。拒否やフィルタの挙動は提供者ごとに異なります。[PromptQuorum](/ja)は一つのプロンプトを複数のモデルに同時に送れます。',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: '国境をまたぐAI導入でよくある間違い',
        mistakes: [
          {
            mistake: 'EU域外の企業にEU AI法は関係ないと考える。',
            problem: '域外の提供者や導入者も対象になりえます。',
            fix: '自社システムがEUで提供されるか、出力がEUで使われるかを確認します。',
          },
          {
            mistake: '2027年の日付を法律全体の延期と受け取る。',
            problem: '禁止規定、汎用AIの規則、透明性義務はすでに適用されています。',
            fix: '高リスクの期限と現行の義務を分けて管理します。',
          },
          {
            mistake: 'モデル提供者の対応で自社製品もカバーされると考える。',
            problem: 'AIシステムの提供者と導入者には固有の義務があります。',
            fix: '自社の用途を評価して文書化します。',
          },
          {
            mistake: 'PIPLを確認せずに中国の利用者データを国外に送る。',
            problem: '国外移転には認められた方法か適用除外が必要です。',
            fix: '専門家に確認するか、データを中国内で処理します。',
          },
          {
            mistake: '半導体の輸出管理やモデルの利用可否を固定的に考える。',
            problem: '許可方針は2022年から2026年に何度も変わりました。',
            fix: '提供者とハードウェア計画を定期的に見直します。',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: '主な用語',
        items: [
          '**AI地政学:** 国家がAIの能力、ルール、供給網を使って力と影響力を得ようとすること。',
          '**ブリュッセル効果:** 法学者アヌ・ブラッドフォードが名付けた、企業がEU域外でも適用するためにEUの規則が事実上の世界標準になる現象。',
          '**汎用AIモデル（GPAI）:** AI法上、幅広いタスクをこなし、多くのシステムに組み込めるモデル。',
          '**高リスクAIシステム:** 附属書IIIの用途、または附属書Iの製品に関わるシステム。',
          '**標準契約条項（SCC）:** 個人データをEU域外へ移すために欧州委員会が定めた契約条項。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AI地政学とは何ですか？',
            a: 'AIモデル、AI規制、必要な半導体をめぐる国家間の競争です。主な当事者は米国、中国、EUです。組織にとっては、使えるツールやデータの処理場所に影響します。',
          },
          {
            q: 'EU AI法はいつから適用されますか？',
            a: '段階的です。禁止規定は2025年2月2日、汎用AIは2025年8月2日、第50条の透明性は2026年8月2日から適用中です。高リスク規定は附属書IIIが2027年12月2日、附属書Iが2028年8月2日からです。',
          },
          {
            q: '日本企業にもEU AI法は適用されますか？',
            a: '適用される場合があります。所在地を問わずEU市場にAIシステムやモデルを投入する提供者と、出力がEUで使われる域外の提供者・導入者が対象です。',
          },
          {
            q: 'EU AI法の制裁金はいくらですか？',
            a: '禁止行為は最大3,500万ユーロまたは全世界売上高の7%、その他の多くの違反は1,500万ユーロまたは3%、不正確な情報は750万ユーロまたは1%です。中小企業は低い方が適用されます。',
          },
          {
            q: '米国に連邦AI法はありますか？',
            a: '包括的な連邦AI法はありません。既存法、連邦機関、州法が適用されます。2025年の大統領令は州法を対象にしていますが、州法に代わる連邦法の成立は確認できませんでした。',
          },
          {
            q: '中国はAIをどう規制していますか？',
            a: 'CACを中心に、推薦アルゴリズム、ディープフェイク、生成AI、表示、擬人化サービスの個別規則で規制します。世論に影響しうるサービスは安全評価と届出が必要です。',
          },
          {
            q: 'EUの組織はDeepSeekを使えますか？',
            a: 'EU全体の禁止はありませんが、イタリアとベルリンのデータ保護当局が措置を取っています。個人データをホスト型サービスで扱うにはGDPR上適法な中国への移転が必要で、ベルリンのデータ保護監督官は2025年6月、このアプリの移転は違法だと表明しました。自社サーバーで重みを動かす場合は状況が異なるため、データ保護担当者に確認してください。',
          },
          {
            q: '米国の輸出管理は中国のAI開発を止めていますか？',
            a: '先端チップと製造装置の入手は制限していますが、中国の開発者が競争力のあるモデルを公開することは止められていません。どの程度遅らせているかは議論があります。',
          },
          {
            q: 'AIにおけるブリュッセル効果とは？',
            a: '基準を一つにする方が簡単なため、企業がEUの規則をEU外でも適用することです。典型例はGDPRです。AI法が同じ効果を持つかはまだ分かりません。',
          },
          {
            q: 'AIの国際的な合意には何がありますか？',
            a: '2023年11月のブレッチリー宣言には米中を含む28か国とEUが参加しました。G7の広島AIプロセスは2023年10月に任意の行動規範を公表しました。欧州評議会のAI枠組条約は2024年9月から署名が開始されています。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: '関連記事',
        items: [
          '[オープンソースLLMとプロプライエタリLLM](/ja/prompt-engineering/open-source-vs-proprietary-llms)：モデル選びとデータ管理の関係',
          '[LLMの限界](/ja/prompt-engineering/ai-limitations-what-llms-cant-do)：リスク評価で考慮すべき限界',
          '[プロンプトインジェクションと安全性](/ja/prompt-engineering/prompt-injection-and-security)：運用中のAIのセキュリティリスク',
          '[AIのハルシネーション](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)：人による監督が重要な理由',
          '[RAG入門](/ja/prompt-engineering/rag-explained)：自社文書に基づいて回答させる方法',
        ],
      },
    },
  },
  zh: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-zh.webp',
    title: '地缘政治与AI：欧盟、美国和中国如何争夺AI主导权（2026年分析）',
    seoTitle: 'AI地缘政治分析2026：美国、欧盟、中国对比',
    intro: '美国、中国和欧盟正在追求互不兼容的AI治理愿景——美国优先考虑竞争力，中国强调国家控制，欧盟建立基于权利的法律框架。对于部署AI的组织而言，这些差异转化为具体的合规义务、采购限制和数据存储位置要求，无论组织总部位于何处都适用。',
    metaDescription: 'EU AI法案、美国出口管制、中国CAC战略：三套不兼容框架。分析2026年对AI采购、数据本地化及模型可用性的影响。适合在华或对华部署团队。',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI地缘政治',
    leadAnswerBlock: '**AI地缘政治影响你能用哪些模型、部署受哪些规则约束，以及能否买到所需硬件。欧盟《人工智能法案》适用于欧盟以外的提供者，美国出口管制限制先进芯片输华，中国要求面向公众的生成式AI服务遵守国家内容规定。**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/zh/prompt-engineering/geopolitics-and-ai',
      headline: '地缘政治与AI：欧盟、美国和中国如何争夺AI主导权（2026年分析）',
      description: 'EU AI法案、美国出口管制、中国CAC战略：三套不兼容框架。分析2026年对AI采购、数据本地化及模型可用性的影响。适合在华或对华部署团队。',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'zh',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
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
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '什么是AI地缘政治？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '指各国围绕AI模型、AI监管以及所需芯片展开的竞争，主要参与方是美国、中国和欧盟。对企业而言，它影响可用的工具和数据处理地点。',
          },
        },
        {
          '@type': 'Question',
          name: '欧盟AI法案什么时候适用？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '分阶段适用：禁止规定自2025年2月2日起，通用AI规则自2025年8月2日起，第50条透明度义务自2026年8月2日起。高风险规则中附件三自2027年12月2日起，附件一自2028年8月2日起。',
          },
        },
        {
          '@type': 'Question',
          name: '欧盟AI法案适用于中国企业吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '可能适用。它覆盖把AI系统或模型投放欧盟市场的提供者（无论位于何处），以及系统输出在欧盟使用的境外提供者和部署者。',
          },
        },
        {
          '@type': 'Question',
          name: '欧盟AI法案的罚款是多少？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '禁止行为最高3500万欧元或全球营业额7%，多数其他违规最高1500万欧元或3%，提供错误信息最高750万欧元或1%。中小企业按较低者计算。',
          },
        },
        {
          '@type': 'Question',
          name: '美国有联邦AI法律吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '没有全面的联邦AI法律，适用现行法律、联邦机构职权和州法。2025年的行政令针对州AI法律，但我们未发现取代州法的联邦法律获得通过。',
          },
        },
        {
          '@type': 'Question',
          name: '中国如何监管AI？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '由国家网信办牵头出台专门规定，涵盖算法推荐、深度合成、生成式AI、内容标识和拟人化互动服务。具有舆论属性的服务须进行安全评估和备案。',
          },
        },
        {
          '@type': 'Question',
          name: '欧盟机构可以使用DeepSeek吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '欧盟层面没有全面禁令，但意大利和柏林的数据保护机构已对该应用采取行动。用其托管服务处理个人数据需要符合GDPR的对华数据传输，而柏林数据保护专员在2025年6月表示该应用的传输不合法。在自有服务器上运行模型权重是另一种情况，请与数据保护官确认。',
          },
        },
        {
          '@type': 'Question',
          name: '美国出口管制能阻止中国发展AI吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '管制限制了先进芯片和设备的获取，但并未阻止中国开发者发布有竞争力的模型。其延缓程度存在争议。',
          },
        },
        {
          '@type': 'Question',
          name: 'AI领域的布鲁塞尔效应是什么？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '指企业因为单一标准更省事而在欧盟之外也执行欧盟规则，GDPR是典型例子。AI法案是否有同样效果尚待观察。',
          },
        },
        {
          '@type': 'Question',
          name: '有哪些AI国际协议？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2023年11月的《布莱切利宣言》由包括美中在内的28国和欧盟达成。七国集团广岛进程于2023年10月发布自愿性行为准则。欧洲委员会AI框架公约自2024年9月起开放签署。',
          },
        },
      ],
    },
    toc: [
      {
        label: '核心要点',
        anchor: 'key-takeaways',
      },
      {
        label: 'AI地缘政治关键数据',
        anchor: 'quickFacts',
      },
      {
        label: 'AI监管对比：欧盟、美国与中国',
        anchor: 'regulatoryComparison',
      },
      {
        label: '欧盟AI法案的具体要求',
        anchor: 'euAiAct',
      },
      {
        label: '数字综合法案：高风险期限推迟到2027年12月',
        anchor: 'digitalOmnibus',
      },
      {
        label: '欧盟AI法案之外的各国规则',
        anchor: 'nationalRules',
      },
      {
        label: '美国AI政策：行政令与州法',
        anchor: 'usStrategy',
      },
      {
        label: 'AI芯片与出口管制：英伟达、台积电、ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: '中国AI治理：网信办、内容义务与备案',
        anchor: 'chinaStrategy',
      },
      {
        label: '面向中国用户部署AI',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek与中美AI竞争',
        anchor: 'deepseek',
      },
      {
        label: 'AI地缘政治风险：企业应如何应对',
        anchor: 'organizationsImplications',
      },
      {
        label: '给提示词工程师的要点',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: '跨境部署AI的常见错误',
        anchor: 'commonMistakes',
      },
      {
        label: '关键术语',
        anchor: 'definitions',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '延伸阅读',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        items: [
          'AI是国家战略技术，美国、中国和欧盟用不同手段展开竞争。',
          '各国争夺三种资源：算力（芯片）、AI人才和数据。',
          'AI同时影响经济竞争力、军事能力和网络实力。',
          '欧盟《人工智能法案》是首部全面且具约束力的AI法律，罚款最高3500万欧元或全球年营业额的7%。 ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          '禁止性规定自2025年2月2日起适用，通用AI模型规则自2025年8月2日起适用，第50条透明度义务自2026年8月2日起适用。',
          '数字综合法案（Digital Omnibus）把高风险义务期限推迟到2027年12月2日（附件三）和2028年8月2日（附件一）。',
          '美国没有全面的联邦AI法律，联邦能否取代各州AI法律仍无定论。',
          '美国出口管制限制中国获取先进AI芯片，但DeepSeek等中国开发者仍发布了有竞争力的模型。',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'AI地缘政治关键数据',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'AI地缘政治是各国围绕AI模型、AI规则和AI所需芯片展开的竞争。',
          },
          {
            type: 'in-plain-terms',
            text: '你能用什么AI工具、在什么条件下使用，越来越取决于你和用户身处何地。',
          },
        ],
        items: [
          '**2025年AI私人投资：** 据[《斯坦福AI指数2026》](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)，美国为2859亿美元，中国为124亿美元。报告指出，由于政府引导基金的存在，私人投资数据可能低估中国的投入。',
          '**AI专利：** 同一报告显示，2024年全球授权AI专利的74.2%来自中国。',
          '**芯片：** 荷兰[ASML](https://www.asml.com/en/products/euv-lithography-systems)是EUV光刻机的唯一供应商，许多最先进的AI芯片由台积电制造。',
          '**美国资金：** 2022年8月的《芯片与科学法案》为半导体制造和研究提供约520亿美元。',
          '**欧盟资金：** 2023年9月生效的《欧洲芯片法案》目标是撬动430亿欧元公共和私人投资。',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'AI监管对比：欧盟、美国与中国',
        content: [
          '**欧盟用一部按风险分级的法律监管AI，美国依靠现行法律、行政令和州法，中国则按服务类型出台专门规定。**',
        ],
        tableFormat: true,
        columns: [
          '维度',
          '欧盟',
          '美国',
          '中国',
        ],
        rows: [
          {
            '维度': '思路',
            '欧盟': '按风险分级的统一立法',
            '美国': '行业法律加州法',
            '中国': '按服务类型立规',
          },
          {
            '维度': '核心依据',
            '欧盟': 'AI法案和GDPR',
            '美国': '无全面联邦法律',
            '中国': '生成式AI暂行办法（2023）',
          },
          {
            '维度': '主管机构',
            '欧盟': 'AI办公室／各国机构',
            '美国': 'FTC、行业机构、各州',
            '中国': '国家网信办（CAC）',
          },
          {
            '维度': '处罚',
            '欧盟': '最高3500万欧元或营业额7%',
            '美国': '视适用法律而定',
            '中国': '依所违反的法律',
          },
          {
            '维度': '个人数据',
            '欧盟': 'GDPR',
            '美国': '行业法与州法',
            '中国': '《个人信息保护法》',
          },
          {
            '维度': '域外影响',
            '欧盟': '覆盖欧盟外提供者',
            '美国': '芯片出口管制',
            '中国': '在中国提供的服务',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: '欧盟AI法案的具体要求',
        content: [
          '**欧盟AI法案按风险对AI分级：部分行为被禁止，高风险系统承担较重义务，特定系统须履行透明度要求，其他多数用途没有新增义务。** 欧洲议会于2024年3月13日通过（523票赞成、46票反对、49票弃权），法案于2024年8月1日生效。',
          '它适用于把AI系统或模型投放欧盟市场的提供者（无论位于何处）、设在欧盟的部署者，以及系统输出在欧盟使用的境外提供者和部署者。',
        ],
        items: [
          '**禁止行为（2025年2月2日起）：** 例如社会评分、有害操纵、利用弱点、无差别抓取人脸图像、在工作场所和学校进行情绪识别，以及警方在公共场所进行实时远程生物识别（严格例外除外）。',
          '**新增禁令（2026年12月2日起）：** 生成未经同意的私密图像或儿童性虐待内容的AI系统。',
          '**通用AI模型（2025年8月2日起）：** 须保存技术文档、制定版权政策并公开训练内容摘要。被推定具有系统性风险的模型（训练算力超过10^25 FLOPs）还须进行评估、报告事故等。',
          '**透明度·第50条（2026年8月2日起）：** 须告知用户正在与AI交互，深度伪造内容须披露。此前已上市的生成式系统，机器可读标识义务可宽限至2026年12月2日。',
          '**高风险·附件三（2027年12月2日起）：** 招聘、信贷、教育、执法、边境管控等用途需要风险管理、文档、人工监督和合格评定。',
          '**嵌入受监管产品的高风险AI·附件一（2028年8月2日起）。**',
          '**最高罚款：** 禁止行为为3500万欧元或全球年营业额7%；多数其他违规为1500万欧元或3%；提供错误信息为750万欧元或1%。取较高者，中小企业取较低者。',
        ],
        callouts: [
          {
            type: 'warning',
            label: '非法律意见',
            text: '本页仅为一般性概述，不构成法律意见。作出合规决定前，请核对官方法律文本并咨询专业律师。',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: '数字综合法案：高风险期限推迟到2027年12月',
        content: [
          '**AI数字综合法案，即[欧盟第2026/1744号条例](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)，于2026年7月24日公布，7月27日生效。** 附件三高风险义务期限从2026年8月2日推迟到2027年12月2日，附件一推迟到2028年8月2日。',
          '禁止规定、通用AI规则和第50条透明度义务并未同样推迟。如果你面向欧盟用户运营聊天机器人或发布AI生成内容，现在就应核查这些义务。',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: '欧盟AI法案之外的各国规则',
        content: [
          '**不少国家另有自己的法律或监管机构，一套合规方案很少能覆盖所有市场。**',
        ],
        items: [
          '**法国：** 2025年2月在巴黎举办AI行动峰会；[Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/)总部所在地，该公司2026年9月宣布完成30亿欧元融资。',
          '**意大利：** 2025年9月通过本国AI法律（第132/2025号法律），作为欧盟法案的补充。',
          '**西班牙：** 设立专门的AI监管机构AESIA。',
          '**英国：** 没有跨行业AI法律，由现有监管机构按各自规则处理。2023年成立的AI安全研究所于2025年2月改名为AI Security Institute。',
          '**瑞士：** 2025年决定批准欧洲委员会AI公约，[立法征求意见稿](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)预计2027年出台。',
          '**日本：** 2025年5月通过AI促进法，重在推动发展，不设罚款。',
          '**韩国：** AI基本法自2026年1月22日起施行，可能适用于外国企业。',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: '美国AI政策：行政令与州法',
        content: [
          '**美国没有全面的联邦AI法律。2025年以来联邦政策强调竞争力，各州则自行立法。**',
        ],
        items: [
          '**2025年1月：** 特朗普总统撤销了拜登2023年的AI安全行政令（第14110号）。',
          '**2025年7月：** 白宫发布《America’s AI Action Plan》。',
          '**2025年12月11日：** [第14365号行政令](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)要求司法部挑战州AI法律。行政令本身并不废除任何州法。',
          '**2026年3月：** 白宫向国会提交立法建议，其中包括联邦优先于州法。我们未发现相关联邦法律获得通过。',
          '**2026年7月：** FTC发布关于AI准确性及州法优先问题的政策声明草案。我们未发现定稿。',
          '**科罗拉多州：** 2026年5月签署的[SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)以范围更窄的自动化决策规则取代2024年AI法，计划自2027年1月1日起适用。请留意法院裁决是否改变这一安排。',
          '**自愿标准：** [NIST AI风险管理框架](https://www.nist.gov/itl/ai-risk-management-framework)（2023年1月）应用广泛，但不具约束力。',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'AI芯片与出口管制：英伟达、台积电、ASML',
        content: [
          '**先进芯片是最主要的施压点：少数国家的少数企业制造尖端硬件，而各国政府控制其去向。**',
        ],
        items: [
          '**2022年10月：** 美国限制先进AI芯片和制造设备对华出口，并在2023年10月和2024年12月收紧。',
          '**盟友：** 荷兰和日本于2023年出台各自的制造设备管制。',
          '**2026年1月：** 美国将对华出口的英伟达H200级芯片改为附条件的[逐案审批](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)。据媒体报道，中国方面也限制采购。该领域变化很快。',
          '**台湾：** 台积电的先进产能集中于台湾，当地安全形势构成全球供应风险。',
          '**欧洲：** 英特尔于2025年7月取消马格德堡建厂计划；台积电主导的德累斯顿ESMC工厂计划在2027年底前投产。',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: '中国AI治理：网信办、内容义务与备案',
        content: [
          '**中国按服务类型监管AI，由国家网信办牵头。面向公众的生成式AI服务须使内容符合国家规定，包括“社会主义核心价值观”。**',
        ],
        items: [
          '**2022年3月：** 算法推荐规定要求特定提供者进行算法备案，并提供关闭个性化推荐的选项。',
          '**2023年1月：** 深度合成服务管理规定施行。',
          '**2023年8月：** 《生成式人工智能服务管理暂行办法》施行。具有舆论属性或社会动员能力的服务，上线前须进行安全评估和算法备案。',
          '**2025年9月：** [AI生成内容标识办法](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)施行，要求显式和隐式标识。',
          '**2026年7月：** 针对陪伴类应用等[人工智能拟人化互动服务](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)的规定施行。',
          '**个人数据：** 《个人信息保护法》（2021）规定数据出境须通过安全评估、标准合同或认证等法定途径，并有部分豁免。',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: '面向中国用户部署AI',
        content: [
          '**面向中国大陆用户的产品通常需要使用在当地备案的模型，并有境内实体或合作方。** OpenAI、Anthropic和Google的API未将中国大陆列为支持地区；国内模型系列包括通义千问（Qwen）、百度文心（ERNIE）、字节豆包、智谱GLM和DeepSeek。 ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          '服务商会审核请求和输出。请查阅API文档了解被拦截时如何返回结果，在代码中处理这种情况，不要只看HTTP状态码。',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek与中美AI竞争',
        content: [
          '**2025年1月发布的DeepSeek-R1表明，在芯片受限的情况下，中国实验室仍能报告接近美国领先推理模型的成绩。** 据[DeepSeek自己的论文](https://arxiv.org/abs/2501.12948)，R1在AIME 2024上为79.8%，OpenAI o1为79.2%；MATH-500上分别为97.3%和96.4%。这些是开发方公布的数据。',
          '常被引用的“不到600万美元”成本出自[DeepSeek-V3技术报告](https://arxiv.org/abs/2412.19437)，并非R1。它只按假设租金计算了使用英伟达H800芯片的最终训练，不含研究和实验。',
        ],
        items: [
          '**意大利：** 数据保护机构于2025年1月限制DeepSeek处理意大利用户数据。 ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**德国：** 2025年6月，柏林数据保护专员以数据传往中国为由，将该应用作为违法内容[通报给苹果和谷歌](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)。',
          '**美国：** 2026年10月，国土安全部[命令联邦文职机构](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)移除DeepSeek产品，可申请例外。',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'AI地缘政治风险：企业应如何应对',
        content: [
          '**弄清你在用哪些模型、数据流向哪里、哪些法律适用于你的用户。**',
        ],
        items: [
          '**梳理AI系统清单**，为每个系统确定欧盟AI法案风险类别。',
          '**落实已经生效的义务：** 禁止规定、第50条透明度要求，以及处理个人数据时的GDPR。',
          '如果在招聘、信贷等附件三领域使用AI，**为2027年12月2日做好准备**。',
          '**核查数据传输：** 欧盟数据传往美国可依据欧美数据隐私框架（限认证企业）或标准合同条款；中国没有欧盟的充分性认定。',
          '**区分托管API与下载权重：** 调用某家提供商的API会把数据发给对方；在自有服务器上运行开放权重模型则不会，但采购规定和许可证仍然适用。',
          '**准备备用模型**，应对供应商、许可或出口规则变化。',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: '给提示词工程师的要点',
        items: [
          '保持提示词可移植，规则或供应商变化时能切换模型。',
          '没有合法依据、未核查数据路径时，不要把个人数据写进提示词。',
          '自托管能让提示词留在自己的基础设施上，但本身并不等于符合GDPR或AI法案。',
          '用同一提示词测试多个模型，各家的拒答和过滤方式不同。[PromptQuorum](/zh)可以把一条提示词同时发给多个模型。',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: '跨境部署AI的常见错误',
        mistakes: [
          {
            mistake: '认为欧盟AI法案与非欧盟企业无关。',
            problem: '法案可能适用于欧盟以外的提供者和部署者。',
            fix: '确认你的系统是否在欧盟提供，或输出是否在欧盟使用。',
          },
          {
            mistake: '把2027年当作整部法案推迟。',
            problem: '禁止规定、通用AI规则和透明度义务已经适用。',
            fix: '把高风险期限与现行义务分开管理。',
          },
          {
            mistake: '以为模型供应商合规就等于自己的产品合规。',
            problem: 'AI系统的提供者和部署者各有义务。',
            fix: '评估并记录自己的使用场景。',
          },
          {
            mistake: '未核查《个人信息保护法》就把中国用户数据传到境外。',
            problem: '数据出境需要法定途径或符合豁免。',
            fix: '咨询律师确认途径，或在境内处理数据。',
          },
          {
            mistake: '以为芯片管制和模型可用性一成不变。',
            problem: '2022至2026年间许可政策多次调整。',
            fix: '定期复查供应商和硬件计划。',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: '关键术语',
        items: [
          '**AI地缘政治：** 国家利用AI能力、规则和供应链获取实力与影响力。',
          '**布鲁塞尔效应：** 法学教授Anu Bradford提出的概念，指企业在欧盟以外也沿用欧盟规则，使其成为事实上的全球标准。',
          '**通用AI模型（GPAI）：** AI法案中指能胜任多种任务、可集成到众多下游系统的模型。',
          '**高风险AI系统：** 属于附件三用途或与附件一产品相关的系统。',
          '**标准合同条款（SCC）：** 欧盟委员会制定的、用于向欧盟境外传输个人数据的合同条款。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '什么是AI地缘政治？',
            a: '指各国围绕AI模型、AI监管以及所需芯片展开的竞争，主要参与方是美国、中国和欧盟。对企业而言，它影响可用的工具和数据处理地点。',
          },
          {
            q: '欧盟AI法案什么时候适用？',
            a: '分阶段适用：禁止规定自2025年2月2日起，通用AI规则自2025年8月2日起，第50条透明度义务自2026年8月2日起。高风险规则中附件三自2027年12月2日起，附件一自2028年8月2日起。',
          },
          {
            q: '欧盟AI法案适用于中国企业吗？',
            a: '可能适用。它覆盖把AI系统或模型投放欧盟市场的提供者（无论位于何处），以及系统输出在欧盟使用的境外提供者和部署者。',
          },
          {
            q: '欧盟AI法案的罚款是多少？',
            a: '禁止行为最高3500万欧元或全球营业额7%，多数其他违规最高1500万欧元或3%，提供错误信息最高750万欧元或1%。中小企业按较低者计算。',
          },
          {
            q: '美国有联邦AI法律吗？',
            a: '没有全面的联邦AI法律，适用现行法律、联邦机构职权和州法。2025年的行政令针对州AI法律，但我们未发现取代州法的联邦法律获得通过。',
          },
          {
            q: '中国如何监管AI？',
            a: '由国家网信办牵头出台专门规定，涵盖算法推荐、深度合成、生成式AI、内容标识和拟人化互动服务。具有舆论属性的服务须进行安全评估和备案。',
          },
          {
            q: '欧盟机构可以使用DeepSeek吗？',
            a: '欧盟层面没有全面禁令，但意大利和柏林的数据保护机构已对该应用采取行动。用其托管服务处理个人数据需要符合GDPR的对华数据传输，而柏林数据保护专员在2025年6月表示该应用的传输不合法。在自有服务器上运行模型权重是另一种情况，请与数据保护官确认。',
          },
          {
            q: '美国出口管制能阻止中国发展AI吗？',
            a: '管制限制了先进芯片和设备的获取，但并未阻止中国开发者发布有竞争力的模型。其延缓程度存在争议。',
          },
          {
            q: 'AI领域的布鲁塞尔效应是什么？',
            a: '指企业因为单一标准更省事而在欧盟之外也执行欧盟规则，GDPR是典型例子。AI法案是否有同样效果尚待观察。',
          },
          {
            q: '有哪些AI国际协议？',
            a: '2023年11月的《布莱切利宣言》由包括美中在内的28国和欧盟达成。七国集团广岛进程于2023年10月发布自愿性行为准则。欧洲委员会AI框架公约自2024年9月起开放签署。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: '延伸阅读',
        items: [
          '[开源与专有大模型对比](/zh/prompt-engineering/open-source-vs-proprietary-llms)：模型选择如何影响数据控制',
          '[大模型的局限](/zh/prompt-engineering/ai-limitations-what-llms-cant-do)：风险评估中需要考虑的限制',
          '[提示注入与安全](/zh/prompt-engineering/prompt-injection-and-security)：生产环境中的安全风险',
          '[AI幻觉](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)：为什么需要人工监督',
          '[RAG详解](/zh/prompt-engineering/rag-explained)：让回答基于你自己的文档',
        ],
      },
    },
  },
  pt: {
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-pt.webp',
    title: 'Geopolítica da IA explicada: EU AI Act vs. EUA vs. China (Análise 2026)',
    seoTitle: 'Geopolítica da IA 2026: Análise EUA, UE e China',
    intro: 'EUA, China e União Europeia perseguem visões incompatíveis de governança da IA — os EUA priorizam a competitividade, a China enfatiza o controle estatal e a UE constrói um framework jurídico baseado em direitos. Para organizações que implementam IA, essas diferenças se traduzem em obrigações concretas de conformidade, restrições de aquisição e requisitos de residência de dados que se aplicam independentemente de onde a organização está sediada.',
    metaDescription: 'EU AI Act, controles de exportação dos EUA e CAC da China: três frameworks incompatíveis. Como afetam a aquisição de IA e a residência de dados em 2026.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Geopolítica da IA',
    leadAnswerBlock: '**A geopolítica da IA influencia quais modelos você pode usar, quais regras valem para a sua implantação e se é possível comprar o hardware. A Lei de IA da UE alcança fornecedores de fora da UE, os controles de exportação dos EUA restringem chips avançados para a China, e a China exige que serviços públicos de IA generativa sigam regras estatais de conteúdo.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/pt/prompt-engineering/geopolitics-and-ai',
      headline: 'Geopolítica da IA explicada: EU AI Act vs. EUA vs. China (Análise 2026)',
      description: 'EU AI Act, controles de exportação dos EUA e CAC da China: três frameworks incompatíveis. Como afetam a aquisição de IA e a residência de dados em 2026.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'pt-BR',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'pt'),
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'O que é geopolítica da IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'É a disputa entre Estados por modelos de IA, regulação e os chips necessários. Os principais atores são EUA, China e UE. Para as organizações, ela influencia quais ferramentas podem usar e onde processar dados.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quando a Lei de IA da UE se aplica?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Em etapas: proibições desde 2 de fevereiro de 2025, modelos de uso geral desde 2 de agosto de 2025 e transparência do artigo 50 desde 2 de agosto de 2026. Alto risco a partir de 2 de dezembro de 2027 (anexo III) e 2 de agosto de 2028 (anexo I).',
          },
        },
        {
          '@type': 'Question',
          name: 'A lei vale para empresas de fora da UE?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pode valer. Ela alcança quem coloca sistemas ou modelos no mercado da UE, onde quer que esteja, e fornecedores ou implantadores de fora cujos resultados sejam usados na UE.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quais são as multas?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Até € 35 milhões ou 7% do faturamento global por práticas proibidas, € 15 milhões ou 3% para a maioria das outras infrações e € 7.5 milhões ou 1% por informações incorretas. Para pequenas e médias empresas vale o valor menor.',
          },
        },
        {
          '@type': 'Question',
          name: 'Os EUA têm uma lei federal de IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não há lei federal abrangente. Valem leis existentes, agências e leis estaduais. Um decreto de 2025 mira as leis estaduais, mas não encontramos lei federal aprovada que as substitua.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como a China regula a IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Com regras específicas lideradas pela Administração do Ciberespaço: algoritmos de recomendação, deepfakes, IA generativa, rotulagem e serviços semelhantes a humanos. Serviços capazes de influenciar a opinião pública precisam de avaliação e registro.',
          },
        },
        {
          '@type': 'Question',
          name: 'Organizações da UE podem usar o DeepSeek?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não há proibição em toda a UE, mas autoridades de proteção de dados da Itália e de Berlim agiram contra o app. Usar o serviço hospedado com dados pessoais exige uma transferência para a China em conformidade com o GDPR; a comissária de Berlim declarou em junho de 2025 que as transferências do app eram ilegais. Rodar os pesos em servidores próprios é outro cenário; consulte seu encarregado de proteção de dados.',
          },
        },
        {
          '@type': 'Question',
          name: 'Os controles dos EUA impedem a IA chinesa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Eles restringem o acesso a chips e equipamentos avançados, mas não impediram desenvolvedores chineses de lançar modelos competitivos. O quanto atrasam é discutido.',
          },
        },
        {
          '@type': 'Question',
          name: 'O que é o efeito Bruxelas na IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Empresas aplicam regras da UE fora dela porque um padrão único é mais simples. O exemplo habitual é o GDPR. Ainda não se sabe se a lei de IA terá o mesmo efeito.',
          },
        },
        {
          '@type': 'Question',
          name: 'Que acordos internacionais sobre IA existem?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A Declaração de Bletchley, de novembro de 2023, reuniu 28 países e a UE, incluindo EUA e China. O Processo de Hiroshima do G7 publicou um código de conduta voluntário em outubro de 2023. A Convenção-Quadro do Conselho da Europa sobre IA está aberta a assinaturas desde setembro de 2024.',
          },
        },
      ],
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'key-takeaways',
      },
      {
        label: 'Dados rápidos sobre geopolítica da IA',
        anchor: 'quickFacts',
      },
      {
        label: 'Regulação da IA: UE, EUA e China comparados',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'A Lei de IA da UE: o que ela exige',
        anchor: 'euAiAct',
      },
      {
        label: 'Digital Omnibus: prazo de alto risco passa para dezembro de 2027',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'Regras nacionais de IA além da lei europeia',
        anchor: 'nationalRules',
      },
      {
        label: 'Política de IA dos EUA: decretos e leis estaduais',
        anchor: 'usStrategy',
      },
      {
        label: 'Chips e controles de exportação: Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: 'Regras de IA da China: CAC, conteúdo e registros',
        anchor: 'chinaStrategy',
      },
      {
        label: 'Como oferecer IA a usuários na China',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek e a corrida de IA entre EUA e China',
        anchor: 'deepseek',
      },
      {
        label: 'Riscos geopolíticos da IA: o que as organizações devem fazer',
        anchor: 'organizationsImplications',
      },
      {
        label: 'O essencial para engenheiros de prompt',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: 'Erros comuns ao implantar IA em vários países',
        anchor: 'commonMistakes',
      },
      {
        label: 'Definições',
        anchor: 'definitions',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'A IA é uma tecnologia estratégica: EUA, China e UE a disputam com ferramentas diferentes.',
          'Os países disputam três recursos: computação (chips), talentos e dados.',
          'A IA afeta ao mesmo tempo competitividade econômica, capacidade militar e poder cibernético.',
          'A Lei de IA da UE é a primeira lei abrangente e obrigatória sobre IA; as multas chegam a € 35 milhões ou 7% do faturamento global anual. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          'As proibições valem desde 2 de fevereiro de 2025, as regras para modelos de uso geral desde 2 de agosto de 2025 e a transparência do artigo 50 desde 2 de agosto de 2026.',
          'O Digital Omnibus adiou o prazo de alto risco para 2 de dezembro de 2027 (anexo III) e 2 de agosto de 2028 (anexo I).',
          'Os EUA não têm uma lei federal abrangente de IA; a prevalência sobre leis estaduais ainda está em aberto.',
          'Os controles de exportação limitam o acesso da China a chips avançados, mas desenvolvedores chineses como a DeepSeek lançaram modelos competitivos.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'Dados rápidos sobre geopolítica da IA',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Geopolítica da IA é a disputa entre Estados pelos modelos, pelas regras e pelos chips necessários à IA.',
          },
          {
            type: 'in-plain-terms',
            text: 'Qual ferramenta de IA você pode usar, e em que condições, depende cada vez mais de onde você e seus usuários estão.',
          },
        ],
        items: [
          '**Investimento privado em IA em 2025:** EUA US$ 285,9 bilhões, China US$ 12,4 bilhões, segundo o [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy). O relatório ressalta que os números privados provavelmente subestimam o gasto chinês por causa de fundos estatais.',
          '**Patentes:** a China respondeu por 74.2% das patentes de IA concedidas no mundo em 2024, segundo o mesmo relatório.',
          '**Chips:** a holandesa [ASML](https://www.asml.com/en/products/euv-lithography-systems) é a única fornecedora de máquinas de litografia EUV, e a taiwanesa TSMC fabrica grande parte dos chips de IA mais avançados.',
          '**Recursos dos EUA:** o CHIPS and Science Act, de agosto de 2022, destina cerca de US$ 52 bilhões a fabricação e pesquisa de semicondutores.',
          '**Recursos da UE:** a Lei Europeia dos Chips, em vigor desde setembro de 2023, busca mobilizar € 43 bilhões em investimentos públicos e privados.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'Regulação da IA: UE, EUA e China comparados',
        content: [
          '**A UE regula a IA por nível de risco com uma lei obrigatória, os EUA usam leis existentes, decretos e leis estaduais, e a China edita regras específicas por tipo de serviço.**',
        ],
        tableFormat: true,
        columns: [
          'Aspecto',
          'União Europeia',
          'Estados Unidos',
          'China',
        ],
        rows: [
          {
            Aspecto: 'Abordagem',
            'União Europeia': 'Por risco, uma só lei',
            'Estados Unidos': 'Leis setoriais e estaduais',
            China: 'Regras por tipo de serviço',
          },
          {
            Aspecto: 'Norma central',
            'União Europeia': 'Lei de IA e GDPR',
            'Estados Unidos': 'Sem lei federal abrangente',
            China: 'Medidas de IA generativa (2023)',
          },
          {
            Aspecto: 'Autoridade',
            'União Europeia': 'AI Office / autoridades nacionais',
            'Estados Unidos': 'FTC, agências, estados',
            China: 'Administração do Ciberespaço (CAC)',
          },
          {
            Aspecto: 'Sanções',
            'União Europeia': 'Até € 35 mi ou 7% do faturamento',
            'Estados Unidos': 'Conforme a lei aplicada',
            China: 'Conforme a lei violada',
          },
          {
            Aspecto: 'Dados pessoais',
            'União Europeia': 'GDPR',
            'Estados Unidos': 'Leis setoriais e estaduais',
            China: 'PIPL (2021)',
          },
          {
            Aspecto: 'Alcance externo',
            'União Europeia': 'Inclui fornecedores de fora',
            'Estados Unidos': 'Controle de exportação de chips',
            China: 'Serviços ofertados na China',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'A Lei de IA da UE: o que ela exige',
        content: [
          '**A lei classifica a IA por risco: algumas práticas são proibidas, sistemas de alto risco têm obrigações pesadas, certos sistemas precisam ser transparentes e a maioria dos demais usos não ganha novas obrigações.** O Parlamento Europeu a aprovou em 13 de março de 2024 (523 a 46, 49 abstenções) e ela entrou em vigor em 1º de agosto de 2024.',
          'Ela vale para fornecedores que colocam sistemas ou modelos de IA no mercado da UE, onde quer que estejam; para quem os implanta e está estabelecido na UE; e para fornecedores e usuários profissionais de fora cujos resultados sejam usados na UE.',
        ],
        items: [
          '**Práticas proibidas (desde 2 de fevereiro de 2025):** por exemplo, pontuação social, manipulação nociva, exploração de vulnerabilidades, coleta indiscriminada de imagens faciais, reconhecimento de emoções no trabalho e na escola e identificação biométrica remota em tempo real pela polícia em espaços públicos fora de exceções estritas.',
          '**Novas proibições (a partir de 2 de dezembro de 2026):** sistemas que geram imagens íntimas sem consentimento ou material de abuso sexual infantil.',
          '**Modelos de IA de uso geral (desde 2 de agosto de 2025):** documentação técnica, política de direitos autorais e resumo público do conteúdo de treinamento. Modelos com risco sistêmico presumido (acima de 10^25 FLOPs) têm deveres extras, como avaliações e notificação de incidentes.',
          '**Transparência, artigo 50 (desde 2 de agosto de 2026):** as pessoas precisam saber que estão interagindo com uma IA, e deepfakes devem ser identificados. Sistemas generativos que já estavam no mercado tinham até 2 de dezembro de 2026 para a marcação legível por máquina.',
          '**Alto risco, anexo III (a partir de 2 de dezembro de 2027):** recrutamento, crédito, educação, segurança pública ou fronteiras exigem gestão de riscos, documentação, supervisão humana e avaliação de conformidade.',
          '**IA de alto risco em produtos regulados, anexo I (a partir de 2 de agosto de 2028).**',
          '**Multas máximas:** € 35 milhões ou 7% do faturamento global anual para práticas proibidas; € 15 milhões ou 3% para a maioria das outras infrações; € 7.5 milhões ou 1% por informações incorretas. Vale o valor maior, exceto para pequenas e médias empresas, para as quais vale o menor.',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Não é aconselhamento jurídico',
            text: 'Esta página é uma visão geral e não constitui aconselhamento jurídico. Consulte os textos oficiais e um profissional qualificado antes de decidir sobre conformidade.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: 'Digital Omnibus: prazo de alto risco passa para dezembro de 2027',
        content: [
          '**O Digital Omnibus sobre IA, [Regulamento (UE) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes), foi publicado em 24 de julho de 2026 e entrou em vigor em 27 de julho de 2026.** Ele adiou o prazo do anexo III de 2 de agosto de 2026 para 2 de dezembro de 2027, e o do anexo I para 2 de agosto de 2028.',
          'As proibições, as regras para modelos de uso geral e a transparência do artigo 50 não foram adiadas da mesma forma. Se você opera um chatbot ou publica conteúdo gerado por IA para usuários da UE, verifique essas obrigações agora.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'Regras nacionais de IA além da lei europeia',
        content: [
          '**Vários países acrescentam leis ou órgãos próprios, então um único programa de conformidade raramente cobre todos os mercados.**',
        ],
        items: [
          '**França:** sediou a Cúpula de Ação sobre IA em Paris em fevereiro de 2025 e é a sede da [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/), que anunciou uma rodada de € 3 bilhões em setembro de 2026.',
          '**Itália:** aprovou em setembro de 2025 uma lei nacional de IA (Lei 132/2025) que complementa a lei europeia.',
          '**Espanha:** criou a AESIA, agência dedicada à supervisão de IA.',
          '**Reino Unido:** não tem lei transversal de IA; os reguladores existentes aplicam suas regras. O AI Safety Institute criado em 2023 passou a se chamar AI Security Institute em fevereiro de 2025.',
          '**Suíça:** decidiu em 2025 ratificar a convenção de IA do Conselho da Europa; o [anteprojeto de lei](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027) é esperado em 2027.',
          '**Japão:** aprovou em maio de 2025 uma lei de promoção da IA, sem multas.',
          '**Coreia do Sul:** sua lei básica de IA vale desde 22 de janeiro de 2026 e pode alcançar empresas estrangeiras.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: 'Política de IA dos EUA: decretos e leis estaduais',
        content: [
          '**Os EUA não têm uma lei federal abrangente de IA. Desde 2025 a política federal prioriza a competitividade, enquanto os estados criam as próprias regras.**',
        ],
        items: [
          '**Janeiro de 2025:** o presidente Trump revogou o Decreto 14110 de Biden (2023) sobre segurança de IA.',
          '**Julho de 2025:** a Casa Branca publicou o “America’s AI Action Plan”.',
          '**11 de dezembro de 2025:** o [Decreto 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/) mandou o Departamento de Justiça contestar leis estaduais de IA. O decreto em si não anula nenhuma.',
          '**Março de 2026:** a Casa Branca enviou ao Congresso recomendações que incluem a prevalência federal. Não encontramos lei federal aprovada nesse sentido.',
          '**Julho de 2026:** a FTC publicou uma proposta de declaração sobre precisão de IA e prevalência sobre leis estaduais. Não encontramos versão final.',
          '**Colorado:** a lei [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189), sancionada em maio de 2026, substituiu a lei de IA de 2024 por regras mais restritas sobre decisões automatizadas, previstas para 1º de janeiro de 2027. Verifique se alguma decisão judicial mudou isso.',
          '**Padrão voluntário:** o [framework de gestão de riscos de IA do NIST](https://www.nist.gov/itl/ai-risk-management-framework) (janeiro de 2023) é muito usado, mas não é obrigatório.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: 'Chips e controles de exportação: Nvidia, TSMC, ASML',
        content: [
          '**Chips avançados são o principal ponto de pressão: poucas empresas em poucos países fabricam o hardware de ponta, e os governos controlam para onde ele vai.**',
        ],
        items: [
          '**Outubro de 2022:** os EUA restringiram a exportação para a China de chips de IA avançados e equipamentos, e apertaram as regras em outubro de 2023 e dezembro de 2024.',
          '**Aliados:** Países Baixos e Japão criaram em 2023 controles próprios sobre equipamentos.',
          '**Janeiro de 2026:** os chips Nvidia da classe H200 para a China passaram a [licenciamento caso a caso](https://www.iaps.ai/research/bis-licensing-policy-for-h200s) com condições. Segundo a imprensa, a China também limita as compras. Esse tema muda rápido.',
          '**Taiwan:** a concentração da produção avançada da TSMC na ilha faz da sua segurança um risco global de fornecimento.',
          '**Europa:** a Intel cancelou em julho de 2025 a fábrica planejada em Magdeburgo; a fábrica ESMC em Dresden, liderada pela TSMC, deve começar a produzir até o fim de 2027.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: 'Regras de IA da China: CAC, conteúdo e registros',
        content: [
          '**A China regula a IA serviço por serviço. A Administração do Ciberespaço (CAC) lidera, e serviços públicos de IA generativa precisam alinhar o conteúdo às regras do Estado, incluindo os “valores socialistas fundamentais”.**',
        ],
        items: [
          '**Março de 2022:** regras para algoritmos de recomendação exigem de certos fornecedores o registro do algoritmo e a opção de desligar a personalização.',
          '**Janeiro de 2023:** entraram em vigor as regras de “síntese profunda” (deepfakes).',
          '**Agosto de 2023:** entraram em vigor as medidas provisórias de IA generativa. Serviços capazes de influenciar a opinião pública precisam de avaliação de segurança e registro antes do lançamento.',
          '**Setembro de 2025:** as [regras de rotulagem de conteúdo de IA](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1) exigem marcas visíveis e ocultas.',
          '**Julho de 2026:** entraram em vigor regras para [serviços de interação semelhante à humana](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules), como apps de companhia.',
          '**Dados pessoais:** a PIPL (2021) só permite transferências ao exterior por vias definidas (avaliação de segurança, contrato padrão ou certificação), com algumas isenções.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: 'Como oferecer IA a usuários na China',
        content: [
          '**Um produto para usuários na China continental normalmente precisa de um modelo registrado localmente e de uma entidade ou parceiro local.** OpenAI, Anthropic e Google não listam a China continental como local compatível com suas APIs; entre as famílias de modelos chinesas estão Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM e DeepSeek. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          'Os fornecedores moderam pedidos e respostas. Veja na documentação como um bloqueio é informado, trate esse caso no código e não confie apenas no código de status HTTP.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek e a corrida de IA entre EUA e China',
        content: [
          '**O DeepSeek-R1, lançado em janeiro de 2025, mostrou que um laboratório chinês podia relatar resultados próximos aos melhores modelos de raciocínio americanos apesar das restrições a chips.** No [artigo da DeepSeek](https://arxiv.org/abs/2501.12948), o R1 marcou 79.8% no AIME 2024 contra 79.2% do OpenAI o1, e 97.3% contra 96.4% no MATH-500. São números do próprio desenvolvedor.',
          'O custo muito citado de menos de US$ 6 milhões vem do [relatório do DeepSeek-V3](https://arxiv.org/abs/2412.19437), não do R1. Cobre apenas o treinamento final em chips Nvidia H800 a um preço de aluguel presumido, sem pesquisa e experimentos.',
        ],
        items: [
          '**Itália:** a autoridade de proteção de dados limitou em janeiro de 2025 o tratamento pela DeepSeek de dados de usuários italianos. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**Alemanha:** em junho de 2025 a comissária de proteção de dados de Berlim [denunciou o app à Apple e ao Google](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf) como conteúdo ilegal, citando transferências para a China.',
          '**EUA:** em outubro de 2026 o Departamento de Segurança Interna [ordenou às agências civis federais](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/) que removam produtos DeepSeek, com exceções mediante pedido.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'Riscos geopolíticos da IA: o que as organizações devem fazer',
        content: [
          '**Saiba quais modelos você usa, para onde vão os dados e quais leis protegem seus usuários.**',
        ],
        items: [
          '**Liste seus sistemas de IA** e atribua a cada um uma categoria de risco da lei europeia.',
          '**Cumpra o que já vale:** proibições, transparência do artigo 50 e GDPR para dados pessoais; no Brasil, a LGPD.',
          '**Planeje para 2 de dezembro de 2027** se usa IA em uma área do anexo III, como recrutamento ou crédito.',
          '**Revise as transferências:** da UE para os EUA, podem se basear no Data Privacy Framework para empresas certificadas ou em cláusulas contratuais padrão; a China não tem decisão de adequação da UE.',
          '**Separe API hospedada de pesos baixados:** a API de um fornecedor chinês envia os dados a ele; um modelo de pesos abertos nos seus servidores não, mas regras de compras e licenças continuam valendo.',
          '**Tenha um modelo reserva** caso mude o fornecedor, a licença ou a regra de exportação.',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: 'O essencial para engenheiros de prompt',
        items: [
          'Mantenha os prompts portáveis para trocar de modelo se uma regra ou fornecedor mudar.',
          'Não coloque dados pessoais em um prompt sem base legal e sem conferir o caminho dos dados.',
          'Hospedar o modelo mantém os prompts na sua infraestrutura, mas por si só não garante conformidade com o GDPR, a LGPD ou a lei europeia de IA.',
          'Teste o mesmo prompt em vários modelos: recusas e filtros variam. O [PromptQuorum](/pt) envia um prompt a vários modelos de uma vez.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: 'Erros comuns ao implantar IA em vários países',
        mistakes: [
          {
            mistake: 'Achar que a lei europeia não vale para empresas de fora da UE.',
            problem: 'Ela pode alcançar fornecedores e usuários profissionais de fora.',
            fix: 'Verifique se o sistema é ofertado na UE ou se os resultados são usados lá.',
          },
          {
            mistake: 'Entender a data de 2027 como adiamento da lei inteira.',
            problem: 'Proibições, regras de modelos de uso geral e transparência já valem.',
            fix: 'Separe o prazo de alto risco das obrigações em vigor.',
          },
          {
            mistake: 'Supor que a conformidade do fornecedor do modelo cobre seu produto.',
            problem: 'Fornecedores e implantadores de sistemas têm deveres próprios.',
            fix: 'Avalie e documente seu próprio caso de uso.',
          },
          {
            mistake: 'Enviar ao exterior dados de usuários na China sem verificar a PIPL.',
            problem: 'A transferência exige uma via permitida ou uma isenção.',
            fix: 'Valide a via com um advogado ou processe os dados na China.',
          },
          {
            mistake: 'Tratar controles de chips ou disponibilidade de modelos como fixos.',
            problem: 'A política de licenças mudou várias vezes entre 2022 e 2026.',
            fix: 'Revise fornecedores e planos de hardware com frequência.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: 'Definições',
        items: [
          '**Geopolítica da IA:** como Estados usam capacidades, regras e cadeias de suprimento de IA para ganhar poder e influência.',
          '**Efeito Bruxelas:** termo da professora de direito Anu Bradford para regras da UE que viram padrões globais de fato porque empresas as aplicam fora da UE.',
          '**Modelo de IA de uso geral (GPAI):** na lei europeia, um modelo capaz de tarefas muito variadas e integrável a muitos sistemas.',
          '**Sistema de IA de alto risco:** um sistema em um uso do anexo III ou ligado a um produto do anexo I.',
          '**Cláusulas contratuais padrão (SCCs):** cláusulas da Comissão Europeia para transferir dados pessoais para fora da UE.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é geopolítica da IA?',
            a: 'É a disputa entre Estados por modelos de IA, regulação e os chips necessários. Os principais atores são EUA, China e UE. Para as organizações, ela influencia quais ferramentas podem usar e onde processar dados.',
          },
          {
            q: 'Quando a Lei de IA da UE se aplica?',
            a: 'Em etapas: proibições desde 2 de fevereiro de 2025, modelos de uso geral desde 2 de agosto de 2025 e transparência do artigo 50 desde 2 de agosto de 2026. Alto risco a partir de 2 de dezembro de 2027 (anexo III) e 2 de agosto de 2028 (anexo I).',
          },
          {
            q: 'A lei vale para empresas de fora da UE?',
            a: 'Pode valer. Ela alcança quem coloca sistemas ou modelos no mercado da UE, onde quer que esteja, e fornecedores ou implantadores de fora cujos resultados sejam usados na UE.',
          },
          {
            q: 'Quais são as multas?',
            a: 'Até € 35 milhões ou 7% do faturamento global por práticas proibidas, € 15 milhões ou 3% para a maioria das outras infrações e € 7.5 milhões ou 1% por informações incorretas. Para pequenas e médias empresas vale o valor menor.',
          },
          {
            q: 'Os EUA têm uma lei federal de IA?',
            a: 'Não há lei federal abrangente. Valem leis existentes, agências e leis estaduais. Um decreto de 2025 mira as leis estaduais, mas não encontramos lei federal aprovada que as substitua.',
          },
          {
            q: 'Como a China regula a IA?',
            a: 'Com regras específicas lideradas pela Administração do Ciberespaço: algoritmos de recomendação, deepfakes, IA generativa, rotulagem e serviços semelhantes a humanos. Serviços capazes de influenciar a opinião pública precisam de avaliação e registro.',
          },
          {
            q: 'Organizações da UE podem usar o DeepSeek?',
            a: 'Não há proibição em toda a UE, mas autoridades de proteção de dados da Itália e de Berlim agiram contra o app. Usar o serviço hospedado com dados pessoais exige uma transferência para a China em conformidade com o GDPR; a comissária de Berlim declarou em junho de 2025 que as transferências do app eram ilegais. Rodar os pesos em servidores próprios é outro cenário; consulte seu encarregado de proteção de dados.',
          },
          {
            q: 'Os controles dos EUA impedem a IA chinesa?',
            a: 'Eles restringem o acesso a chips e equipamentos avançados, mas não impediram desenvolvedores chineses de lançar modelos competitivos. O quanto atrasam é discutido.',
          },
          {
            q: 'O que é o efeito Bruxelas na IA?',
            a: 'Empresas aplicam regras da UE fora dela porque um padrão único é mais simples. O exemplo habitual é o GDPR. Ainda não se sabe se a lei de IA terá o mesmo efeito.',
          },
          {
            q: 'Que acordos internacionais sobre IA existem?',
            a: 'A Declaração de Bletchley, de novembro de 2023, reuniu 28 países e a UE, incluindo EUA e China. O Processo de Hiroshima do G7 publicou um código de conduta voluntário em outubro de 2023. A Convenção-Quadro do Conselho da Europa sobre IA está aberta a assinaturas desde setembro de 2024.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: 'Leitura relacionada',
        items: [
          '[LLMs open source x proprietários](/pt/prompt-engineering/open-source-vs-proprietary-llms) — como a escolha do modelo afeta o controle dos dados',
          '[Limitações dos LLMs](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — limites a considerar na avaliação de riscos',
          '[Prompt injection e segurança](/pt/prompt-engineering/prompt-injection-and-security) — riscos de segurança em produção',
          '[Alucinações de IA](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — por que a supervisão humana importa',
          '[RAG explicado](/pt/prompt-engineering/rag-explained) — basear respostas nos seus documentos',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'annual',
    theme: 'Policy & Compliance',
    designSkin: 'hub',
    heroImage: '/images/geopolitics-and-ai-overview-hero-ko.webp',
    title: 'AI 지정학 해설: EU AI법 vs 미국 vs 중국 (2026 분석)',
    seoTitle: 'AI 지정학 분석 2026: 미국, EU, 중국 비교 가이드',
    intro: '미국, 중국, EU는 AI 거버넌스에 대해 서로 양립할 수 없는 비전을 추구하고 있습니다. 미국은 경쟁력을 우선시하고, 중국은 국가 통제를 강조하며, EU는 권리 기반의 법적 체계를 구축합니다. AI를 도입하는 조직에게 이러한 차이는 본사 위치와 무관하게 구체적인 컴플라이언스 의무, 조달 제약, 데이터 거주 요건으로 직결됩니다.',
    metaDescription: 'EU AI법, 미국 수출 통제, 중국 CAC: 상호 양립 불가능한 세 가지 프레임워크. 2026년 AI 조달, 데이터 거주, 모델 가용성에 미치는 영향.',
    ogTitle: 'AI 지정학 2026: EU AI법 vs 미국 vs 중국 비교 분석',
    ogDescription: '미국·EU·중국의 AI 규제 프레임워크가 조직의 AI 조달과 데이터 거주 요건에 미치는 실질적 영향을 분석합니다.',
    twitterTitle: 'AI 지정학 2026: EU AI법 vs 미국 vs 중국',
    twitterDescription: 'EU AI법, 미국 수출 통제, 중국 CAC가 AI 도입 조직에 미치는 구체적 영향을 정리한 실무 가이드.',
    publishDate: '2026-04-01',
    dateModified: '2026-12-11',
    readTime: '10분 읽기',
    audience: '규제 시장(EU, 중국, 미국)에서 AI를 도입하는 팀',
    primaryTerm: 'AI 지정학',
    leadAnswerBlock: '**AI 지정학은 어떤 모델을 쓸 수 있는지, 어떤 규칙이 적용되는지, 필요한 하드웨어를 살 수 있는지에 영향을 줍니다. EU AI법은 EU 밖의 제공자에게도 적용되고, 미국의 수출 통제는 중국으로 가는 첨단 칩을 제한하며, 중국은 대중용 생성형 AI 서비스에 국가의 콘텐츠 규정을 따르도록 요구합니다.**',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/geopolitics-and-ai',
      headline: 'AI 지정학 해설: EU AI법 vs 미국 vs 중국 (2026 분석)',
      description: 'EU AI법, 미국 수출 통제, 중국 CAC: 상호 양립 불가능한 세 가지 프레임워크. 2026년 AI 조달, 데이터 거주, 모델 가용성에 미치는 영향.',
      datePublished: '2026-04-01',
      dateModified: '2026-12-11',
      inLanguage: 'ko',
      about: [
        {
          '@type': 'Thing',
          name: 'AI geopolitics',
        },
        {
          '@type': 'Thing',
          name: 'EU AI Act',
        },
        {
          '@type': 'Thing',
          name: 'AI regulation',
        },
        {
          '@type': 'Thing',
          name: 'US export controls',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'ko'),
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'AI 지정학이란 무엇입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AI 모델, AI 규제, 필요한 칩을 둘러싼 국가 간 경쟁입니다. 주요 당사자는 미국, 중국, EU입니다. 조직 입장에서는 쓸 수 있는 도구와 데이터 처리 장소에 영향을 줍니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'EU AI법은 언제부터 적용됩니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '단계적으로 적용됩니다. 금지 규정은 2025년 2월 2일, 범용 AI는 2025년 8월 2일, 제50조 투명성은 2026년 8월 2일부터입니다. 고위험 규정은 부속서 III이 2027년 12월 2일, 부속서 I이 2028년 8월 2일부터입니다.',
          },
        },
        {
          '@type': 'Question',
          name: '한국 기업에도 EU AI법이 적용됩니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '적용될 수 있습니다. 소재지와 관계없이 EU 시장에 AI 시스템이나 모델을 출시하는 제공자와, 출력이 EU에서 사용되는 역외 제공자·배포자가 대상입니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'EU AI법의 과징금은 얼마입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '금지 행위는 최대 3,500만 유로 또는 전 세계 매출의 7%, 그 밖의 대부분 위반은 1,500만 유로 또는 3%, 부정확한 정보는 750만 유로 또는 1%입니다. 중소기업은 더 작은 금액이 적용됩니다.',
          },
        },
        {
          '@type': 'Question',
          name: '미국에는 연방 AI 법률이 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '포괄적인 연방 AI 법률은 없습니다. 기존 법률, 연방 기관, 주법이 적용됩니다. 2025년 행정명령은 주 AI 법률을 겨냥하지만 이를 대체하는 연방법 제정은 확인하지 못했습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '중국은 AI를 어떻게 규제합니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'CAC가 주도하는 개별 규정으로 추천 알고리즘, 딥페이크, 생성형 AI, 표시, 의인화 서비스를 규제합니다. 여론에 영향을 줄 수 있는 서비스는 보안 평가와 등록이 필요합니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'EU 조직이 DeepSeek를 사용할 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'EU 전체의 금지 조치는 없지만 이탈리아와 베를린의 개인정보 보호 당국이 이 앱에 조치를 취했습니다. 호스팅 서비스에서 개인정보를 처리하려면 GDPR에 맞는 중국 이전이 필요하며, 베를린 개인정보 보호 감독관은 2025년 6월 이 앱의 이전이 위법하다고 밝혔습니다. 자체 서버에서 가중치를 실행하는 것은 다른 경우이므로 개인정보 보호책임자와 확인하시기 바랍니다.',
          },
        },
        {
          '@type': 'Question',
          name: '미국 수출 통제는 중국의 AI 개발을 막습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '첨단 칩과 장비 접근을 제한하지만 중국 개발사가 경쟁력 있는 모델을 공개하는 것을 막지는 못했습니다. 얼마나 늦추는지는 논쟁 중입니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'AI에서 브뤼셀 효과란 무엇입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '하나의 기준이 더 간단하기 때문에 기업이 EU 밖에서도 EU 규칙을 적용하는 것입니다. 대표 사례는 GDPR입니다. AI법이 같은 효과를 낼지는 아직 알 수 없습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'AI에 관한 국제 합의에는 무엇이 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2023년 11월 블레츨리 선언에는 미국과 중국을 포함한 28개국과 EU가 참여했습니다. G7 히로시마 프로세스는 2023년 10월 자율 행동 강령을 발표했습니다. 유럽평의회 AI 기본협약은 2024년 9월부터 서명이 시작되었습니다.',
          },
        },
      ],
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: 'key-takeaways',
      },
      {
        label: 'AI 지정학 핵심 수치',
        anchor: 'quickFacts',
      },
      {
        label: 'AI 규제 비교: EU, 미국, 중국',
        anchor: 'regulatoryComparison',
      },
      {
        label: 'EU AI법의 요구 사항',
        anchor: 'euAiAct',
      },
      {
        label: '디지털 옴니버스: 고위험 기한이 2027년 12월로 연기',
        anchor: 'digitalOmnibus',
      },
      {
        label: 'EU AI법 외의 국가별 규칙(한국 포함)',
        anchor: 'nationalRules',
      },
      {
        label: '미국의 AI 정책: 행정명령과 주법',
        anchor: 'usStrategy',
      },
      {
        label: '칩과 수출 통제: Nvidia, TSMC, ASML',
        anchor: 'chipsExportControls',
      },
      {
        label: '중국의 AI 규제: CAC, 콘텐츠 의무, 등록',
        anchor: 'chinaStrategy',
      },
      {
        label: '중국 사용자를 위한 AI 배포',
        anchor: 'chinaDeployment',
      },
      {
        label: 'DeepSeek와 미중 AI 경쟁',
        anchor: 'deepseek',
      },
      {
        label: 'AI 지정학 리스크: 조직이 해야 할 일',
        anchor: 'organizationsImplications',
      },
      {
        label: '프롬프트 엔지니어를 위한 요점',
        anchor: 'promptEngineerTakeaways',
      },
      {
        label: '국경을 넘는 AI 배포에서 흔한 실수',
        anchor: 'commonMistakes',
      },
      {
        label: '주요 용어',
        anchor: 'definitions',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'relatedReading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        items: [
          'AI는 국가 전략 기술이며 미국, 중국, EU는 서로 다른 수단으로 경쟁합니다.',
          '각국은 컴퓨팅(칩), AI 인재, 데이터라는 세 가지 자원을 두고 경쟁합니다.',
          'AI는 경제 경쟁력, 군사력, 사이버 역량에 동시에 영향을 줍니다.',
          'EU AI법은 최초의 포괄적이고 구속력 있는 AI 법률이며, 과징금은 최대 3,500만 유로 또는 전 세계 연매출의 7%입니다. ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai))',
          '금지 규정은 2025년 2월 2일, 범용 AI 모델 규정은 2025년 8월 2일, 제50조 투명성 의무는 2026년 8월 2일부터 적용됩니다.',
          '디지털 옴니버스로 고위험 의무 기한이 2027년 12월 2일(부속서 III)과 2028년 8월 2일(부속서 I)로 연기되었습니다.',
          '미국에는 포괄적인 연방 AI 법률이 없으며, 연방법이 주법을 대체할지는 정해지지 않았습니다.',
          '미국 수출 통제는 중국의 첨단 AI 칩 확보를 제한하지만, DeepSeek 같은 중국 개발사는 경쟁력 있는 모델을 공개했습니다.',
        ],
      },
      quickFacts: {
        id: 'quickFacts',
        title: 'AI 지정학 핵심 수치',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'AI 지정학은 AI 모델, AI 규칙, AI에 필요한 칩을 둘러싼 국가 간 경쟁입니다.',
          },
          {
            type: 'in-plain-terms',
            text: '어떤 AI 도구를 어떤 조건으로 쓸 수 있는지는 점점 본인과 사용자가 어디에 있는지에 따라 달라집니다.',
          },
        ],
        items: [
          '**2025년 민간 AI 투자:** [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)에 따르면 미국 2,859억 달러, 중국 124억 달러입니다. 보고서는 정부 유도 기금 때문에 민간 수치가 중국의 지출을 과소평가할 가능성이 크다고 밝힙니다.',
          '**AI 특허:** 같은 보고서에 따르면 2024년 전 세계 등록 AI 특허의 74.2%가 중국이었습니다.',
          '**칩:** EUV 노광 장비는 네덜란드 [ASML](https://www.asml.com/en/products/euv-lithography-systems)만 공급하며, 최첨단 AI 칩의 상당수는 대만 TSMC가 제조합니다.',
          '**미국 지원:** 2022년 8월의 CHIPS 및 과학법은 반도체 제조와 연구에 약 520억 달러를 배정합니다.',
          '**EU 지원:** 2023년 9월 발효된 유럽 반도체법은 공공·민간 투자 430억 유로 동원을 목표로 합니다.',
        ],
      },
      regulatoryComparison: {
        id: 'regulatoryComparison',
        title: 'AI 규제 비교: EU, 미국, 중국',
        content: [
          '**EU는 위험 기반의 단일 구속력 있는 법으로, 미국은 기존 법률·행정명령·주법으로, 중국은 서비스 유형별 규정으로 AI를 규제합니다.**',
        ],
        tableFormat: true,
        columns: [
          '항목',
          'EU',
          '미국',
          '중국',
        ],
        rows: [
          {
            '항목': '접근 방식',
            EU: '위험 기반 단일 법',
            '미국': '분야별 법률과 주법',
            '중국': '서비스 유형별 규정',
          },
          {
            '항목': '핵심 제도',
            EU: 'AI법과 GDPR',
            '미국': '포괄적 연방법 없음',
            '중국': '생성형 AI 잠정 조치(2023)',
          },
          {
            '항목': '주무 기관',
            EU: 'AI 사무국 / 회원국 당국',
            '미국': 'FTC, 분야별 기관, 주',
            '중국': '국가인터넷정보판공실(CAC)',
          },
          {
            '항목': '제재',
            EU: '최대 3,500만 유로 또는 매출 7%',
            '미국': '적용 법률에 따름',
            '중국': '위반한 법률에 따름',
          },
          {
            '항목': '개인정보',
            EU: 'GDPR',
            '미국': '분야별 법률과 주법',
            '중국': 'PIPL(2021)',
          },
          {
            '항목': '역외 영향',
            EU: 'EU 밖 제공자도 포함',
            '미국': '칩 수출 통제',
            '중국': '중국에서 제공하는 서비스',
          },
        ],
      },
      euAiAct: {
        id: 'euAiAct',
        title: 'EU AI법의 요구 사항',
        content: [
          '**EU AI법은 AI를 위험도로 분류합니다. 일부 행위는 금지되고, 고위험 시스템에는 무거운 의무가 있으며, 특정 시스템은 투명해야 하고, 그 밖의 대부분 용도에는 새 의무가 없습니다.** 유럽의회는 2024년 3월 13일 이 법을 가결했고(찬성 523, 반대 46, 기권 49), 2024년 8월 1일 발효되었습니다.',
          '소재지와 관계없이 EU 시장에 AI 시스템이나 모델을 출시하는 제공자, EU에 설립된 배포자, 그리고 시스템 출력이 EU에서 사용되는 역외 제공자와 배포자에게 적용됩니다.',
        ],
        items: [
          '**금지 행위(2025년 2월 2일부터):** 사회적 점수화, 유해한 조작, 취약성 악용, 얼굴 이미지 무차별 수집, 직장·학교에서의 감정 인식, 엄격한 예외를 제외한 경찰의 공공장소 실시간 원격 생체 식별 등입니다.',
          '**추가 금지(2026년 12월 2일부터):** 동의 없는 성적 이미지나 아동 성착취물을 생성하는 AI 시스템.',
          '**범용 AI 모델(2025년 8월 2일부터):** 기술 문서 유지, 저작권 정책 수립, 학습 콘텐츠 요약 공개가 필요합니다. 시스템적 위험이 추정되는 모델(학습 연산량 10^25 FLOPs 초과)은 평가와 사고 보고 같은 추가 의무가 있습니다.',
          '**투명성, 제50조(2026년 8월 2일부터):** AI와 상호작용한다는 사실을 알려야 하고 딥페이크는 표시해야 합니다. 그 전에 출시된 생성형 시스템은 기계 판독 표시에 대해 2026년 12월 2일까지 유예를 받았습니다.',
          '**고위험, 부속서 III(2027년 12월 2일부터):** 채용, 신용 평가, 교육, 법 집행, 국경 관리 등의 용도에는 위험 관리, 문서화, 인간 감독, 적합성 평가가 필요합니다.',
          '**규제 대상 제품에 포함된 고위험 AI, 부속서 I(2028년 8월 2일부터).**',
          '**최대 과징금:** 금지 행위는 3,500만 유로 또는 전 세계 연매출의 7%, 그 밖의 대부분 위반은 1,500만 유로 또는 3%, 부정확한 정보 제공은 750만 유로 또는 1%입니다. 더 큰 금액이 적용되며 중소기업은 더 작은 금액이 적용됩니다.',
        ],
        callouts: [
          {
            type: 'warning',
            label: '법률 자문 아님',
            text: '이 페이지는 일반적인 개요이며 법률 자문이 아닙니다. 컴플라이언스 결정을 내리기 전에 공식 법령을 확인하고 전문가의 자문을 받으시기 바랍니다.',
          },
        ],
      },
      digitalOmnibus: {
        id: 'digitalOmnibus',
        title: '디지털 옴니버스: 고위험 기한이 2027년 12월로 연기',
        content: [
          '**AI 디지털 옴니버스인 [규정 (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)는 2026년 7월 24일 공포되어 7월 27일 발효되었습니다.** 부속서 III 고위험 기한이 2026년 8월 2일에서 2027년 12월 2일로, 부속서 I 기한은 2028년 8월 2일로 바뀌었습니다.',
          '금지 규정, 범용 AI 규정, 제50조 투명성 의무는 같은 방식으로 연기되지 않았습니다. EU 사용자에게 챗봇을 제공하거나 AI 생성 콘텐츠를 게시한다면 지금 확인해야 합니다.',
        ],
      },
      nationalRules: {
        id: 'nationalRules',
        title: 'EU AI법 외의 국가별 규칙(한국 포함)',
        content: [
          '**여러 나라가 자체 법률이나 기관을 두고 있어 하나의 대응 체계로 모든 시장을 충족하기는 어렵습니다.**',
        ],
        items: [
          '**한국:** 인공지능기본법이 2026년 1월 22일 시행되었으며 외국 기업에도 적용될 수 있습니다. 개인정보에는 개인정보 보호법이 적용됩니다.',
          '**프랑스:** 2025년 2월 파리에서 AI 행동 정상회의를 열었고, [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/)의 본거지입니다. 이 회사는 2026년 9월 30억 유로 투자 유치를 발표했습니다.',
          '**이탈리아:** 2025년 9월 EU AI법을 보완하는 국내 AI법(법률 132/2025)을 제정했습니다.',
          '**스페인:** AI 감독 전담 기관 AESIA를 설립했습니다.',
          '**영국:** 분야를 아우르는 AI 법률은 없으며 기존 규제기관이 각자의 규칙을 적용합니다. 2023년 설립된 AI Safety Institute는 2025년 2월 AI Security Institute로 이름을 바꿨습니다.',
          '**스위스:** 2025년 유럽평의회 AI 협약 비준 방침을 정했으며, [의견 수렴용 법안](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)은 2027년에 나올 전망입니다.',
          '**일본:** 2025년 5월 AI 추진법을 제정했으며 과징금 규정은 없습니다.',
        ],
      },
      usStrategy: {
        id: 'usStrategy',
        title: '미국의 AI 정책: 행정명령과 주법',
        content: [
          '**미국에는 포괄적인 연방 AI 법률이 없습니다. 2025년 이후 연방 정책은 경쟁력을 강조하고, 각 주는 자체 규칙을 만들고 있습니다.**',
        ],
        items: [
          '**2025년 1월:** 트럼프 대통령이 바이든 행정부의 2023년 AI 안전 행정명령 14110호를 철회했습니다.',
          '**2025년 7월:** 백악관이 「America’s AI Action Plan」을 발표했습니다.',
          '**2025년 12월 11일:** [행정명령 14365호](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)는 법무부에 주 AI 법률에 이의를 제기하도록 지시했습니다. 명령 자체가 주법을 무효화하지는 않습니다.',
          '**2026년 3월:** 백악관이 주법 선점을 포함한 입법 권고안을 의회에 보냈습니다. 이를 담은 연방법이 제정된 것은 확인하지 못했습니다.',
          '**2026년 7월:** FTC가 AI 정확성과 주법 선점에 관한 정책 성명안을 발표했습니다. 확정본은 확인하지 못했습니다.',
          '**콜로라도:** 2026년 5월 서명된 [SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)가 2024년 AI법을 자동화 의사결정에 관한 좁은 규칙으로 대체했으며 2027년 1월 1일부터 적용될 예정입니다. 법원 판단으로 바뀌었는지 확인하시기 바랍니다.',
          '**자율 표준:** [NIST AI 위험 관리 프레임워크](https://www.nist.gov/itl/ai-risk-management-framework)(2023년 1월)는 널리 쓰이지만 구속력이 없습니다.',
        ],
      },
      chipsExportControls: {
        id: 'chipsExportControls',
        title: '칩과 수출 통제: Nvidia, TSMC, ASML',
        content: [
          '**첨단 칩이 가장 큰 압박 지점입니다. 소수 국가의 소수 기업이 최첨단 하드웨어를 만들고, 각국 정부가 그 행선지를 통제합니다.**',
        ],
        items: [
          '**2022년 10월:** 미국이 첨단 AI 칩과 제조 장비의 대중국 수출을 제한했고, 2023년 10월과 2024년 12월에 강화했습니다.',
          '**동맹국:** 네덜란드와 일본은 2023년 자체 제조 장비 통제를 도입했습니다.',
          '**2026년 1월:** 미국은 중국용 Nvidia H200급 칩을 조건부 [개별 허가](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)로 전환했습니다. 보도에 따르면 중국도 구매를 제한하고 있습니다. 빠르게 변하는 분야입니다.',
          '**대만:** TSMC의 첨단 생산이 대만에 집중되어 있어 대만의 안보는 세계적 공급 위험입니다.',
          '**유럽:** Intel은 2025년 7월 마그데부르크 공장 계획을 취소했습니다. TSMC가 주도하는 드레스덴 ESMC 공장은 2027년 말까지 생산 시작을 목표로 합니다.',
        ],
      },
      chinaStrategy: {
        id: 'chinaStrategy',
        title: '중국의 AI 규제: CAC, 콘텐츠 의무, 등록',
        content: [
          '**중국은 서비스별로 AI를 규제합니다. CAC가 주도하며, 대중용 생성형 AI 서비스는 "사회주의 핵심 가치관"을 포함한 국가 규정에 맞는 콘텐츠를 제공해야 합니다.**',
        ],
        items: [
          '**2022년 3월:** 추천 알고리즘 규정은 특정 사업자에게 알고리즘 등록과 개인화 해제 선택권 제공을 요구합니다.',
          '**2023년 1월:** "딥 합성"(딥페이크) 서비스 규정이 시행되었습니다.',
          '**2023년 8월:** 생성형 AI 서비스 잠정 조치가 시행되었습니다. 여론에 영향을 줄 수 있는 서비스는 출시 전에 보안 평가와 알고리즘 등록이 필요합니다.',
          '**2025년 9월:** [AI 콘텐츠 표시 규정](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)이 시행되어 보이는 표시와 숨은 표시가 요구됩니다.',
          '**2026년 7월:** 컴패니언 앱 같은 [의인화 상호작용 서비스](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules) 규정이 시행되었습니다.',
          '**개인정보:** PIPL(2021)은 보안 평가, 표준 계약, 인증 등 정해진 방법으로만 국외 이전을 허용하며 일부 예외가 있습니다.',
        ],
      },
      chinaDeployment: {
        id: 'chinaDeployment',
        title: '중국 사용자를 위한 AI 배포',
        content: [
          '**중국 본토 사용자를 위한 제품에는 보통 현지에 등록된 모델과 현지 법인 또는 파트너가 필요합니다.** OpenAI, Anthropic, Google은 API 지원 지역에 중국 본토를 포함하지 않습니다. 중국 모델에는 Alibaba Qwen, Baidu ERNIE, ByteDance Doubao, Zhipu GLM, DeepSeek 등이 있습니다. ([OpenAI](https://developers.openai.com/api/docs/supported-countries), [Anthropic](https://www.anthropic.com/supported-countries), [Google](https://ai.google.dev/gemini-api/docs/available-regions))',
          '제공사는 요청과 응답에 콘텐츠 필터링을 적용합니다. 차단 시 어떻게 알려 주는지 API 문서에서 확인해 코드로 처리하고, HTTP 상태 코드에만 의존하지 마시기 바랍니다.',
        ],
      },
      deepseek: {
        id: 'deepseek',
        title: 'DeepSeek와 미중 AI 경쟁',
        content: [
          '**2025년 1월 공개된 DeepSeek-R1은 칩 제한 속에서도 중국 연구소가 미국의 주요 추론 모델에 근접한 결과를 발표할 수 있음을 보여 줬습니다.** [DeepSeek의 논문](https://arxiv.org/abs/2501.12948)에서 R1은 AIME 2024에서 79.8%(OpenAI o1은 79.2%), MATH-500에서 97.3%(96.4%)를 기록했습니다. 개발사가 발표한 수치입니다.',
          '자주 인용되는 600만 달러 미만의 비용은 R1이 아니라 [DeepSeek-V3 보고서](https://arxiv.org/abs/2412.19437)의 수치입니다. 가정한 임대 가격으로 계산한 Nvidia H800 최종 학습만 포함하며 연구와 실험은 제외됩니다.',
        ],
        items: [
          '**이탈리아:** 개인정보 보호 당국이 2025년 1월 DeepSeek의 이탈리아 사용자 데이터 처리를 제한했습니다. ([TechCrunch](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech))',
          '**독일:** 2025년 6월 베를린 개인정보 보호 감독관이 중국으로의 데이터 이전을 이유로 이 앱을 불법 콘텐츠로 [Apple과 Google에 신고](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)했습니다.',
          '**미국:** 2026년 10월 국토안보부가 연방 민간 기관에 DeepSeek 제품 삭제를 [명령](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)했습니다. 신청 시 예외가 가능합니다.',
        ],
      },
      organizationsImplications: {
        id: 'organizationsImplications',
        title: 'AI 지정학 리스크: 조직이 해야 할 일',
        content: [
          '**어떤 모델을 쓰는지, 데이터가 어디로 가는지, 사용자에게 어떤 법이 적용되는지 파악하시기 바랍니다.**',
        ],
        items: [
          '**AI 시스템 목록을 만들고** 각각에 EU AI법 위험 등급을 부여합니다.',
          '**이미 적용 중인 의무를 이행합니다:** 금지 규정, 제50조 투명성, 개인정보에 대한 GDPR.',
          '채용이나 신용 같은 부속서 III 분야에서 AI를 쓴다면 **2027년 12월 2일에 대비합니다.**',
          '**데이터 이전을 점검합니다:** EU에서 미국으로는 인증 기업의 경우 EU-미국 데이터 프라이버시 프레임워크 또는 표준 계약 조항을 쓸 수 있습니다. 중국은 EU 적정성 결정이 없습니다.',
          '**호스팅 API와 내려받은 가중치를 구분합니다:** 중국 업체의 API는 데이터를 그 업체로 보냅니다. 자체 서버에서 오픈 웨이트 모델을 돌리면 보내지 않지만 조달 규정과 라이선스는 여전히 적용됩니다.',
          '업체, 라이선스, 수출 규정 변화에 대비해 **대체 모델을 준비합니다.**',
        ],
      },
      promptEngineerTakeaways: {
        id: 'promptEngineerTakeaways',
        title: '프롬프트 엔지니어를 위한 요점',
        items: [
          '규칙이나 업체가 바뀌어도 모델을 바꿀 수 있도록 프롬프트의 이식성을 유지합니다.',
          '법적 근거와 데이터 경로 확인 없이 개인정보를 프롬프트에 넣지 마시기 바랍니다.',
          '자체 호스팅은 프롬프트를 자체 인프라에 두지만, 그것만으로 GDPR이나 AI법을 준수하게 되지는 않습니다.',
          '같은 프롬프트를 여러 모델로 시험합니다. 거절과 필터링 방식은 업체마다 다릅니다. [PromptQuorum](/ko)은 하나의 프롬프트를 여러 모델에 동시에 보낼 수 있습니다.',
        ],
      },
      commonMistakes: {
        id: 'commonMistakes',
        title: '국경을 넘는 AI 배포에서 흔한 실수',
        mistakes: [
          {
            mistake: 'EU 밖 기업에는 EU AI법이 적용되지 않는다고 생각합니다.',
            problem: '역외 제공자와 배포자에게도 적용될 수 있습니다.',
            fix: '시스템이 EU에서 제공되거나 출력이 EU에서 쓰이는지 확인합니다.',
          },
          {
            mistake: '2027년이라는 날짜를 법 전체의 연기로 이해합니다.',
            problem: '금지, 범용 AI, 투명성 의무는 이미 적용 중입니다.',
            fix: '고위험 기한과 현재 의무를 구분합니다.',
          },
          {
            mistake: '모델 업체의 준수가 자사 제품까지 보장한다고 가정합니다.',
            problem: 'AI 시스템의 제공자와 배포자에게는 별도의 의무가 있습니다.',
            fix: '자사 사용 사례를 평가하고 문서화합니다.',
          },
          {
            mistake: 'PIPL 확인 없이 중국 사용자 데이터를 국외로 보냅니다.',
            problem: '국외 이전에는 허용된 방법이나 예외가 필요합니다.',
            fix: '전문가에게 확인하거나 중국 내에서 처리합니다.',
          },
          {
            mistake: '칩 수출 통제나 모델 이용 가능 여부가 고정되어 있다고 봅니다.',
            problem: '2022년부터 2026년까지 허가 정책이 여러 번 바뀌었습니다.',
            fix: '업체와 하드웨어 계획을 정기적으로 검토합니다.',
          },
        ],
      },
      definitions: {
        id: 'definitions',
        title: '주요 용어',
        items: [
          '**AI 지정학:** 국가가 AI 역량, 규칙, 공급망을 이용해 힘과 영향력을 확보하는 것.',
          '**브뤼셀 효과:** 법학자 Anu Bradford가 만든 용어로, 기업이 EU 밖에서도 EU 규칙을 적용해 사실상의 세계 표준이 되는 현상.',
          '**범용 AI 모델(GPAI):** AI법에서 다양한 작업을 수행하고 여러 시스템에 통합될 수 있는 모델.',
          '**고위험 AI 시스템:** 부속서 III의 용도이거나 부속서 I 제품과 관련된 시스템.',
          '**표준 계약 조항(SCC):** 개인정보를 EU 밖으로 이전하기 위해 유럽 집행위원회가 채택한 계약 조항.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AI 지정학이란 무엇입니까?',
            a: 'AI 모델, AI 규제, 필요한 칩을 둘러싼 국가 간 경쟁입니다. 주요 당사자는 미국, 중국, EU입니다. 조직 입장에서는 쓸 수 있는 도구와 데이터 처리 장소에 영향을 줍니다.',
          },
          {
            q: 'EU AI법은 언제부터 적용됩니까?',
            a: '단계적으로 적용됩니다. 금지 규정은 2025년 2월 2일, 범용 AI는 2025년 8월 2일, 제50조 투명성은 2026년 8월 2일부터입니다. 고위험 규정은 부속서 III이 2027년 12월 2일, 부속서 I이 2028년 8월 2일부터입니다.',
          },
          {
            q: '한국 기업에도 EU AI법이 적용됩니까?',
            a: '적용될 수 있습니다. 소재지와 관계없이 EU 시장에 AI 시스템이나 모델을 출시하는 제공자와, 출력이 EU에서 사용되는 역외 제공자·배포자가 대상입니다.',
          },
          {
            q: 'EU AI법의 과징금은 얼마입니까?',
            a: '금지 행위는 최대 3,500만 유로 또는 전 세계 매출의 7%, 그 밖의 대부분 위반은 1,500만 유로 또는 3%, 부정확한 정보는 750만 유로 또는 1%입니다. 중소기업은 더 작은 금액이 적용됩니다.',
          },
          {
            q: '미국에는 연방 AI 법률이 있습니까?',
            a: '포괄적인 연방 AI 법률은 없습니다. 기존 법률, 연방 기관, 주법이 적용됩니다. 2025년 행정명령은 주 AI 법률을 겨냥하지만 이를 대체하는 연방법 제정은 확인하지 못했습니다.',
          },
          {
            q: '중국은 AI를 어떻게 규제합니까?',
            a: 'CAC가 주도하는 개별 규정으로 추천 알고리즘, 딥페이크, 생성형 AI, 표시, 의인화 서비스를 규제합니다. 여론에 영향을 줄 수 있는 서비스는 보안 평가와 등록이 필요합니다.',
          },
          {
            q: 'EU 조직이 DeepSeek를 사용할 수 있습니까?',
            a: 'EU 전체의 금지 조치는 없지만 이탈리아와 베를린의 개인정보 보호 당국이 이 앱에 조치를 취했습니다. 호스팅 서비스에서 개인정보를 처리하려면 GDPR에 맞는 중국 이전이 필요하며, 베를린 개인정보 보호 감독관은 2025년 6월 이 앱의 이전이 위법하다고 밝혔습니다. 자체 서버에서 가중치를 실행하는 것은 다른 경우이므로 개인정보 보호책임자와 확인하시기 바랍니다.',
          },
          {
            q: '미국 수출 통제는 중국의 AI 개발을 막습니까?',
            a: '첨단 칩과 장비 접근을 제한하지만 중국 개발사가 경쟁력 있는 모델을 공개하는 것을 막지는 못했습니다. 얼마나 늦추는지는 논쟁 중입니다.',
          },
          {
            q: 'AI에서 브뤼셀 효과란 무엇입니까?',
            a: '하나의 기준이 더 간단하기 때문에 기업이 EU 밖에서도 EU 규칙을 적용하는 것입니다. 대표 사례는 GDPR입니다. AI법이 같은 효과를 낼지는 아직 알 수 없습니다.',
          },
          {
            q: 'AI에 관한 국제 합의에는 무엇이 있습니까?',
            a: '2023년 11월 블레츨리 선언에는 미국과 중국을 포함한 28개국과 EU가 참여했습니다. G7 히로시마 프로세스는 2023년 10월 자율 행동 강령을 발표했습니다. 유럽평의회 AI 기본협약은 2024년 9월부터 서명이 시작되었습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Regulation (EU) 2024/1689, AI Act (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689)',
          '[AI Act Article 99: penalties](https://artificialintelligenceact.eu/article/99/)',
          '[Orrick: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)',
          '[European Commission: AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)',
          '[Stanford HAI: AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report)',
          '[Sidley: Executive Order 14365](https://datamatters.sidley.com/2025/12/23/unpacking-the-december-11-2025-executive-order-ensuring-a-national-policy-framework-for-artificial-intelligence/)',
          '[Holland & Knight: Colorado SB 26-189](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)',
          '[NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)',
          '[IAPS: BIS licensing policy for H200 exports](https://www.iaps.ai/research/bis-licensing-policy-for-h200s)',
          '[China Briefing: China AI regulation 2026](https://china-briefing.com/news/china-ai-regulation-2026-new-laws-rules)',
          '[Loeb & Loeb: China AI labelling measures](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)',
          '[DeepSeek-AI: DeepSeek-R1, arXiv:2501.12948](https://arxiv.org/abs/2501.12948)',
          '[DeepSeek-AI: DeepSeek-V3 Technical Report, arXiv:2412.19437](https://arxiv.org/abs/2412.19437)',
          '[Berlin Data Protection Commissioner: DeepSeek press release](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf)',
          '[TechCrunch: US orders federal agencies to remove DeepSeek](https://techcrunch.com/2026/10/20/us-orders-federal-agencies-to-remove-chinas-deepseek-ai-from-their-systems/)',
          '[Swiss SME portal: AI consultation draft](https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027)',
          '[European Commission: regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)',
          '[TechCrunch: countries and agencies that restricted DeepSeek](https://techcrunch.com/2025/02/03/deepseek-the-countries-and-agencies-that-have-banned-the-ai-companys-tech)',
          '[UK Government: The Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration)',
        ],
      },
      relatedReading: {
        id: 'relatedReading',
        title: '관련 글',
        items: [
          '[오픈소스 LLM과 독점 LLM](/ko/prompt-engineering/open-source-vs-proprietary-llms) — 모델 선택이 데이터 통제에 미치는 영향',
          '[LLM의 한계](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — 위험 평가에서 고려할 한계',
          '[프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security) — 운영 중인 AI의 보안 위험',
          '[AI 환각](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 인간 감독이 중요한 이유',
          '[RAG 설명](/ko/prompt-engineering/rag-explained) — 내 문서에 기반한 답변 만들기',
        ],
      },
    },
  },
};
