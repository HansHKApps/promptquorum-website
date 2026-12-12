// Auto-generated from src/lib/local-llms/content.ts
// Slug: enterprise-compliance-local-llms
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "Enterprise Compliance for Local LLMs: GDPR, EU AI Act, HIPAA and SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-en.webp",
    "seoTitle": "Enterprise Compliance for Local LLMs",
    "intro": "This page maps the main legal and audit frameworks that apply when a company runs an LLM on its own hardware: what each one says, which parts are law and which are guidance, and what a local deployment changes. It is general information, not legal advice; check your situation with qualified counsel and the primary sources linked below.",
    "metaDescription": "What GDPR, the EU AI Act, HIPAA, LGPD, PIPL and SOC 2 ask of a local LLM deployment, with current EU AI Act dates. Not legal advice.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Running an LLM on hardware you control changes who processes the data during inference, but it does not by itself make a deployment compliant: lawful basis, security measures, documentation, individual rights and your role under the EU AI Act still apply. This page is general information, not legal advice.**",
    "audience": "Engineers deploying local LLMs in production or enterprise environments",
    "readTime": "13 min read",
    "educationalLevel": "Advanced",
    "primaryTerm": "AI compliance",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "EU AI Act",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL and regional rules",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "Local deployment: what changes",
        "anchor": "#local-deployment"
      },
      {
        "label": "Common mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "What Are Common Questions About Enterprise Compliance?",
        "anchor": "#faq"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "Not legal advice. Laws, dates and guidance change and depend on your sector, country and role; confirm with qualified counsel and the primary sources listed at the end.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Running an LLM on your own hardware can remove a third-party processor and a cross-border transfer from the inference step, but GDPR, the EU AI Act, HIPAA and similar rules still apply to how you use, secure, log and document the system."
          },
          {
            "type": "plain-terms",
            "text": "Laws like GDPR and HIPAA regulate what you do with personal data, not where the model runs. A local model means prompts go to a server you control, so there is one less outside company in the chain. You still need a legal basis, security, records and a way to answer people's requests."
          }
        ],
        "items": [
          "**GDPR (Regulation (EU) 2016/679):** applies to personal-data processing by controllers and processors in the EU and, in some cases, outside it (Art. 3). It does not require data to stay in the EU; Chapter V (Art. 44-50) sets conditions for transfers to third countries.",
          "**EU AI Act (Regulation (EU) 2024/1689), as amended by Regulation (EU) 2026/1744:** bans on certain practices have applied since 2 February 2025 and obligations for general-purpose AI models since 2 August 2025. Under the amendment, Annex III high-risk obligations apply from 2 December 2027 and Annex I from 2 August 2028.",
          "**HIPAA Security Rule (45 CFR Part 164, Subpart C):** requires covered entities and business associates to protect electronic protected health information with administrative, physical and technical safeguards based on a risk analysis.",
          "**SOC 2** is an AICPA attestation report, not a law. Customers may ask for it; no statute requires it.",
          "**What local deployment changes:** prompts go to a model on hardware you control, so inference involves no separate model vendor. Lawful basis, security, DPIAs, records, logging and your AI Act role remain your responsibility.",
          "**Fines:** GDPR Art. 83(5) allows up to EUR 20 million or 4% of worldwide annual turnover (whichever is higher) for the most serious infringements. AI Act Art. 99 allows up to EUR 35 million or 7% for prohibited practices."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "What does GDPR require of an LLM deployment?",
        "items": [
          "**Scope (Art. 3):** GDPR applies to controllers and processors established in the EU and, in defined cases, to those offering goods or services to people in the EU or monitoring their behaviour.",
          "**Transfers (Art. 44-50):** personal data may be transferred to a third country only under Chapter V conditions, such as an adequacy decision (Art. 45) or appropriate safeguards like standard contractual clauses (Art. 46). Whether a given cloud AI service involves a transfer depends on the provider, the region and who can access the data.",
          "**Processor contracts (Art. 28):** if a vendor processes personal data on your behalf, a written contract with specific terms is required.",
          "**Security and risk (Art. 32, 35):** you must apply appropriate technical and organisational measures and carry out a data protection impact assessment where processing is likely to result in a high risk.",
          "**Individual rights (Art. 12-22):** you must answer requests for access, erasure and similar rights without undue delay and in any event within one month, extendable by up to two further months where necessary (Art. 12(3)).",
          "**Breaches (Art. 33-34):** notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to result in a risk; inform individuals if the risk is high.",
          "**Fines (Art. 83):** up to EUR 20 million or 4% of worldwide annual turnover for infringements such as the basic principles, individual rights and transfers; up to EUR 10 million or 2% for several other obligations."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "What does the EU AI Act require, and when?",
        "items": [
          "**Status:** Regulation (EU) 2024/1689 entered into force on 1 August 2024. Prohibited practices (Art. 5) have applied since 2 February 2025; obligations for general-purpose AI models since 2 August 2025.",
          "**Digital omnibus:** Regulation (EU) 2026/1744 amends the AI Act. It was published in the Official Journal on 24 July 2026 (OJ L, 2026/1744) and entered into force on 27 July 2026. It also adds Art. 5 prohibitions on AI systems that generate or manipulate non-consensual intimate material or child sexual abuse material, under the conditions set out in the text, applying from 2 December 2026.",
          "**New dates under the amendment:** Annex III stand-alone high-risk systems from 2 December 2027, instead of 2 August 2026; Annex I product-embedded high-risk systems from 2 August 2028; marking of AI-generated content (Art. 50(2)) for systems placed on the market before 2 August 2026 postponed to 2 December 2026.",
          "**Role matters:** most duties depend on whether you are a provider or a deployer and on the risk class. A company that runs an open-weight model internally is usually a deployer, but placing your own AI system on the market or substantially changing a high-risk one can make you a provider (Art. 25). Classify each use case.",
          "**Local does not exempt:** running a model on-premises does not remove AI Act duties. Documentation, human oversight and transparency duties attach to the use case, not to the hosting location.",
          "**Fines (Art. 99):** up to EUR 35 million or 7% of worldwide annual turnover for prohibited practices; up to EUR 15 million or 3% for most other obligations."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "What does HIPAA require when PHI reaches an LLM?",
        "items": [
          "**Who is covered:** covered entities (health plans, clearinghouses, most providers) and their business associates (45 CFR 160.103).",
          "**Security Rule (45 CFR 164.302-164.318):** requires administrative, physical and technical safeguards for electronic PHI, built on a documented risk analysis (164.308(a)(1)(ii)(A)). Some specifications are \"addressable\", meaning you must assess them and implement them or an equivalent alternative, or document why not.",
          "**Cloud is not banned:** HHS guidance on cloud computing says a cloud provider that creates, receives, maintains or transmits ePHI for a covered entity is a business associate and needs a business associate agreement (164.502(e), 164.504(e)). Whether a particular AI vendor offers one for a particular service depends on the vendor and the contract.",
          "**Audit controls (164.312(b)):** systems that hold or use ePHI need mechanisms to record and examine activity. Prompt and output logs of an internal LLM that touches PHI are in scope of your own risk analysis.",
          "**Breach notification (164.400-164.414):** affected individuals must be notified without unreasonable delay and no later than 60 days after discovery. Civil penalty tiers are set in 45 CFR 160.404 and adjusted for inflation; see HHS for current amounts."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "What do LGPD, PIPL and regional rules add?",
        "items": [
          "**Brazil, LGPD (Lei 13.709/2018):** enforced by the ANPD; international transfers are regulated in Art. 33-36; administrative fines are up to 2% of revenue in Brazil, capped at BRL 50 million per infraction (Art. 52).",
          "**China, PIPL (in force 1 November 2021):** cross-border provision of personal information requires a basis such as a security assessment, certification or standard contract (Art. 38); fines can reach RMB 50 million or 5% of the previous year's turnover (Art. 66). The Data Security Law and Cybersecurity Law also apply to many deployments.",
          "**Regional guidance:** authorities and agencies publish non-binding AI guidance, for example the data protection authorities CNIL (France) and AEPD (Spain), the federal cybersecurity agency BSI (Germany) and Japan's METI/MIC AI Guidelines for Business. Guidance is not law; check whether a binding rule applies to you.",
          "**Other jurisdictions:** many countries have comparable data-protection laws, for example Korea (PIPA), Saudi Arabia (PDPL) and the UAE (Federal Decree-Law 45/2021). Check the one that applies to the people whose data you process."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "What is SOC 2 and is it required?",
        "items": [
          "**What it is:** a SOC 2 report is an independent CPA attestation on controls relevant to the AICPA Trust Services Criteria (security, availability, processing integrity, confidentiality, privacy). It is not a statute and there is no certificate issued by a regulator.",
          "**Type I vs Type II:** Type I covers the design of controls at a point in time; Type II covers operating effectiveness over a period that you agree with the auditor. The AICPA does not prescribe a fixed minimum period.",
          "**Scope:** a vendor's SOC 2 report covers the vendor's systems, not yours. A local LLM server is inside your own audit scope, so its access control, change management and logging become your evidence."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "What does a local deployment change, and what stays your job?",
        "items": [
          "**What can change:** with inference on hardware you control, prompts and outputs need not go to a separate model vendor. That can remove a processor relationship (GDPR Art. 28), a third-country transfer and a business associate agreement from that step.",
          "**What does not change:** lawful basis, purpose limitation, data minimisation, retention, individual rights, DPIAs, security of the host and your AI Act role. Chat histories, logs and vector stores can hold personal data and must be covered by deletion and access requests.",
          "**Check the edges:** telemetry, update checks, web-search or tool plugins, cloud backups and hosted observability can send data off the machine. If you serve the model on a network port (for example by binding to 0.0.0.0), the API has no authentication by default in many runtimes: add authentication and network controls first.",
          "**Keep records:** a record of processing (Art. 30), a model and version inventory, access and change logs, and a retention schedule support audits under every framework above."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common compliance mistakes",
        "items": [
          "**Treating \"local\" as \"compliant\".** Hosting location is one factor; lawful basis, security and documentation are separate duties.",
          "**Forgetting what is stored.** Prompt logs, chat histories and embeddings can be personal data, so erasure and access requests must reach them.",
          "**Skipping the AI Act role analysis.** Provider and deployer duties differ; decide per use case and re-check against the amended dates.",
          "**Reusing a vendor's SOC 2 as your own.** It covers the vendor's systems; your deployment needs its own controls and evidence.",
          "**No breach process.** GDPR and HIPAA set notification clocks; prepare roles and contacts before an incident."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "What Are Common Questions About Enterprise Compliance?",
        "faqs": [
          {
            "q": "Does running an LLM locally make us GDPR compliant?",
            "a": "No. Local deployment can remove a model vendor and a transfer from the inference step, but you still need a lawful basis, security measures, records, a DPIA where required and a way to answer individual requests."
          },
          {
            "q": "Does GDPR require personal data to stay in the EU?",
            "a": "No. GDPR does not require data localisation. Chapter V (Art. 44-50) allows transfers to third countries under conditions such as an adequacy decision or appropriate safeguards."
          },
          {
            "q": "When do the EU AI Act high-risk rules apply now?",
            "a": "Under Regulation (EU) 2026/1744, Annex III high-risk obligations apply from 2 December 2027 and Annex I from 2 August 2028. Prohibited practices have applied since 2 February 2025 and general-purpose AI obligations since 2 August 2025. Confirm against the Official Journal."
          },
          {
            "q": "Can a HIPAA-covered entity use a cloud AI service?",
            "a": "HIPAA does not ban it. A vendor that handles ePHI on your behalf is a business associate and a business associate agreement is required; whether a vendor offers one depends on the service and contract."
          },
          {
            "q": "Is SOC 2 required by law?",
            "a": "No. It is an AICPA attestation framework. Customers or partners may ask for a report, but no law requires one."
          },
          {
            "q": "What are the breach notification deadlines?",
            "a": "GDPR: notify the supervisory authority without undue delay and where feasible within 72 hours (Art. 33). HIPAA: notify affected individuals no later than 60 days after discovery. Other laws set their own deadlines."
          },
          {
            "q": "What if we need cloud scale but must meet GDPR?",
            "a": "See our [EU cloud GPU comparison](/local-llms/eu-cloud-gpu-gdpr-2026) for providers and the transfer questions to ask. Transfers and processor terms still need a legal assessment."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Why Enterprises Use Local LLMs](/local-llms/why-enterprises-use-local-llms) -- Business case.",
          "[On-Prem Air-Gapped Local LLM](/local-llms/on-prem-air-gapped-local-llm) -- Maximum security for classified data.",
          "[Scaling Local LLMs Enterprise](/local-llms/scaling-local-llms-enterprise) -- Production deployment with compliance controls.",
          "[Local LLM Security & Privacy Checklist](/local-llms/local-llm-security-privacy-checklist) -- Compliance verification steps.",
          "[SOC 2 & ISO 27001 Readiness for Self-Hosted LLM Deployments](/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- deep dive into Trust Services Criteria and Annex A controls beyond this GDPR/HIPAA/SOC2 overview.",
          "[Data Residency & Sovereign AI: EU/GDPR Enterprise LLM Deployment](/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- Schrems II exposure and a multinational deployment decision framework for this GDPR requirement specifically.",
          "[Local LLM Licensing Guide for Businesses (2026)](/local-llms/local-llm-commercial-license-guide-business) -- commercial license terms for Llama, Qwen, Mistral, and Gemma, a compliance question distinct from but adjacent to GDPR/HIPAA/SOC2."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Enterprise Compliance for Local LLMs",
      "description": "What GDPR, the EU AI Act, HIPAA, LGPD, PIPL and SOC 2 ask of a local LLM deployment, with current EU AI Act dates. Not legal advice.",
      "url": "https://www.promptquorum.com/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does running an LLM locally make us GDPR compliant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Local deployment can remove a model vendor and a transfer from the inference step, but you still need a lawful basis, security measures, records, a DPIA where required and a way to answer individual requests."
          }
        },
        {
          "@type": "Question",
          "name": "Does GDPR require personal data to stay in the EU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. GDPR does not require data localisation. Chapter V (Art. 44-50) allows transfers to third countries under conditions such as an adequacy decision or appropriate safeguards."
          }
        },
        {
          "@type": "Question",
          "name": "When do the EU AI Act high-risk rules apply now?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under Regulation (EU) 2026/1744, Annex III high-risk obligations apply from 2 December 2027 and Annex I from 2 August 2028. Prohibited practices have applied since 2 February 2025 and general-purpose AI obligations since 2 August 2025. Confirm against the Official Journal."
          }
        },
        {
          "@type": "Question",
          "name": "Can a HIPAA-covered entity use a cloud AI service?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA does not ban it. A vendor that handles ePHI on your behalf is a business associate and a business associate agreement is required; whether a vendor offers one depends on the service and contract."
          }
        },
        {
          "@type": "Question",
          "name": "Is SOC 2 required by law?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It is an AICPA attestation framework. Customers or partners may ask for a report, but no law requires one."
          }
        },
        {
          "@type": "Question",
          "name": "What are the breach notification deadlines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR: notify the supervisory authority without undue delay and where feasible within 72 hours (Art. 33). HIPAA: notify affected individuals no later than 60 days after discovery. Other laws set their own deadlines."
          }
        },
        {
          "@type": "Question",
          "name": "What if we need cloud scale but must meet GDPR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "See our [EU cloud GPU comparison](/local-llms/eu-cloud-gpu-gdpr-2026) for providers and the transfer questions to ask. Transfers and processor terms still need a legal assessment."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Enterprise Compliance for Local LLMs",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPR and transfers",
          "description": "GDPR does not require EU data localisation; transfers to third countries need a Chapter V basis."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA and PHI",
          "description": "HIPAA requires safeguards for ePHI and business associate agreements for vendors handling it."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 and the EU AI Act",
          "description": "SOC 2 is an attestation framework, and the EU AI Act sets role-based duties with dates amended by Regulation (EU) 2026/1744."
        }
      ]
    }
  },
  "es": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "Cumplimiento empresarial con LLMs locales: RGPD, Ley de IA de la UE, HIPAA y SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-es.webp",
    "seoTitle": "Cumplimiento empresarial con LLMs locales",
    "intro": "Esta página ordena los principales marcos legales y de auditoría que se aplican cuando una empresa ejecuta un LLM en su propio hardware: qué dice cada uno, qué es ley y qué es guía, y qué cambia con un despliegue local. Es información general, no asesoría legal; consulta tu caso con un profesional cualificado y con las fuentes primarias enlazadas abajo.",
    "metaDescription": "Qué piden el RGPD, la Ley de IA de la UE, HIPAA, LGPD, PIPL y SOC 2 a un LLM local, con las fechas vigentes de la Ley de IA. No es asesoría legal.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Ejecutar un LLM en hardware que controlas cambia quién trata los datos durante la inferencia, pero por sí solo no hace que un despliegue cumpla la normativa: la base jurídica, las medidas de seguridad, la documentación, los derechos de las personas y tu papel según la Ley de IA de la UE siguen aplicándose. Esta página es información general, no asesoría legal.**",
    "audience": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales",
    "readTime": "13 min de lectura",
    "educationalLevel": "Advanced",
    "primaryTerm": "cumplimiento de IA",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "RGPD",
        "anchor": "#gdpr"
      },
      {
        "label": "Ley de IA de la UE",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL y normas regionales",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "Despliegue local: qué cambia",
        "anchor": "#local-deployment"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "¿Cuáles son las preguntas más comunes sobre cumplimiento empresarial?",
        "anchor": "#faq"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "No es asesoría legal. Las leyes, fechas y guías cambian y dependen de tu sector, país y papel; confirma con un profesional cualificado y con las fuentes primarias listadas al final.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ejecutar un LLM en tu propio hardware puede quitar a un encargado del tratamiento y una transferencia internacional del paso de inferencia, pero el RGPD, la Ley de IA de la UE, HIPAA y normas similares siguen aplicándose al uso, la protección, el registro y la documentación del sistema."
          },
          {
            "type": "plain-terms",
            "text": "Leyes como el RGPD y HIPAA regulan lo que haces con los datos personales, no dónde corre el modelo. Un modelo local significa que los prompts van a un servidor que controlas, así que hay una empresa externa menos en la cadena. Aun así necesitas una base jurídica, seguridad, registros y una forma de atender las solicitudes de las personas."
          }
        ],
        "items": [
          "**RGPD (Reglamento (UE) 2016/679):** se aplica al tratamiento de datos personales por responsables y encargados en la UE y, en algunos casos, fuera de ella (art. 3). No exige que los datos permanezcan en la UE; el capítulo V (art. 44 a 50) fija las condiciones de las transferencias a terceros países.",
          "**Ley de IA de la UE (Reglamento (UE) 2024/1689), modificada por el Reglamento (UE) 2026/1744:** las prohibiciones de ciertas prácticas se aplican desde el 2 de febrero de 2025 y las obligaciones para modelos de IA de uso general desde el 2 de agosto de 2025. Tras la modificación, las obligaciones de alto riesgo del anexo III se aplican desde el 2 de diciembre de 2027 y las del anexo I desde el 2 de agosto de 2028.",
          "**Regla de seguridad de HIPAA (45 CFR Part 164, Subpart C):** obliga a las entidades cubiertas y a sus asociados a proteger la información de salud electrónica con salvaguardas administrativas, físicas y técnicas basadas en un análisis de riesgos.",
          "**SOC 2** es un informe de atestación del AICPA, no una ley. Los clientes pueden pedirlo; ninguna ley lo exige.",
          "**Qué cambia un despliegue local:** los prompts van a un modelo en hardware que controlas, así que en la inferencia no interviene un proveedor de modelo aparte. La base jurídica, la seguridad, las evaluaciones de impacto, los registros, el logging y tu papel según la Ley de IA siguen siendo tu responsabilidad.",
          "**Multas:** el art. 83.5 del RGPD permite hasta 20 millones EUR o el 4 % del volumen de negocio anual mundial (lo que sea mayor) para las infracciones más graves. El art. 99 de la Ley de IA permite hasta 35 millones EUR o el 7 % para prácticas prohibidas."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "¿Qué exige el RGPD a un despliegue de LLM?",
        "items": [
          "**Ámbito (art. 3):** el RGPD se aplica a responsables y encargados establecidos en la UE y, en casos definidos, a quienes ofrecen bienes o servicios a personas en la UE o monitorizan su comportamiento.",
          "**Transferencias (art. 44 a 50):** los datos personales solo pueden transferirse a un tercer país bajo las condiciones del capítulo V, como una decisión de adecuación (art. 45) o garantías adecuadas como las cláusulas contractuales tipo (art. 46). Que un servicio de IA en la nube implique una transferencia depende del proveedor, la región y quién puede acceder a los datos.",
          "**Contratos de encargado (art. 28):** si un proveedor trata datos personales por tu cuenta, se requiere un contrato escrito con contenido específico.",
          "**Seguridad y riesgo (art. 32, 35):** debes aplicar medidas técnicas y organizativas adecuadas y hacer una evaluación de impacto cuando el tratamiento pueda entrañar un alto riesgo.",
          "**Derechos de las personas (art. 12 a 22):** debes atender las solicitudes de acceso, supresión y otros derechos sin dilación indebida y, en cualquier caso, en el plazo de un mes, prorrogable por dos meses más si es necesario (art. 12.3).",
          "**Brechas (art. 33 y 34):** notifica a la autoridad de control sin dilación indebida y, de ser posible, en 72 horas desde que tengas constancia, salvo que sea improbable que suponga un riesgo; informa a las personas si el riesgo es alto.",
          "**Multas (art. 83):** hasta 20 millones EUR o el 4 % del volumen de negocio anual mundial por infracciones como los principios básicos, los derechos de las personas y las transferencias; hasta 10 millones EUR o el 2 % por otras obligaciones."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "¿Qué exige la Ley de IA de la UE y desde cuándo?",
        "items": [
          "**Situación:** el Reglamento (UE) 2024/1689 entró en vigor el 1 de agosto de 2024. Las prácticas prohibidas (art. 5) se aplican desde el 2 de febrero de 2025; las obligaciones para modelos de IA de uso general desde el 2 de agosto de 2025.",
          "**Ómnibus digital:** el Reglamento (UE) 2026/1744 modifica la Ley de IA. Se publicó en el Diario Oficial el 24 de julio de 2026 (DO L, 2026/1744) y entró en vigor el 27 de julio de 2026. También añade al art. 5 prohibiciones sobre sistemas de IA que generan o manipulan material íntimo no consentido o material de abuso sexual infantil, en las condiciones que fija el texto, aplicables desde el 2 de diciembre de 2026.",
          "**Nuevas fechas tras la modificación:** sistemas de alto riesgo independientes del anexo III desde el 2 de diciembre de 2027 en lugar del 2 de agosto de 2026; sistemas de alto riesgo integrados en productos del anexo I desde el 2 de agosto de 2028; el marcado de contenido generado por IA (art. 50.2) para sistemas comercializados antes del 2 de agosto de 2026 se aplaza al 2 de diciembre de 2026.",
          "**El papel importa:** la mayoría de las obligaciones dependen de si eres proveedor o responsable del despliegue y de la clase de riesgo. Una empresa que ejecuta internamente un modelo de pesos abiertos suele ser responsable del despliegue, pero comercializar tu propio sistema de IA o modificar sustancialmente uno de alto riesgo puede convertirte en proveedor (art. 25). Clasifica cada caso de uso.",
          "**Lo local no exime:** ejecutar un modelo en tus instalaciones no elimina las obligaciones de la Ley de IA. La documentación, la supervisión humana y la transparencia dependen del caso de uso, no del lugar de alojamiento.",
          "**Multas (art. 99):** hasta 35 millones EUR o el 7 % del volumen de negocio anual mundial por prácticas prohibidas; hasta 15 millones EUR o el 3 % por la mayoría de las demás obligaciones."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "¿Qué exige HIPAA cuando PHI llega a un LLM?",
        "items": [
          "**Quién está cubierto:** entidades cubiertas (planes de salud, centros de compensación, la mayoría de los prestadores) y sus asociados comerciales (45 CFR 160.103).",
          "**Regla de seguridad (45 CFR 164.302 a 164.318):** exige salvaguardas administrativas, físicas y técnicas para la ePHI, basadas en un análisis de riesgos documentado (164.308(a)(1)(ii)(A)). Algunas especificaciones son \"addressable\": debes evaluarlas e implementarlas, adoptar una alternativa equivalente o documentar por qué no.",
          "**La nube no está prohibida:** según la guía del HHS sobre computación en la nube, un proveedor que crea, recibe, mantiene o transmite ePHI para una entidad cubierta es un asociado comercial y requiere un acuerdo de asociado comercial (164.502(e), 164.504(e)). Que un proveedor de IA lo ofrezca para un servicio concreto depende del proveedor y del contrato.",
          "**Controles de auditoría (164.312(b)):** los sistemas que contienen o usan ePHI necesitan mecanismos para registrar y examinar la actividad. Los registros de prompts y salidas de un LLM interno que toque PHI entran en tu propio análisis de riesgos.",
          "**Notificación de brechas (164.400 a 164.414):** hay que notificar a las personas afectadas sin demora irrazonable y a más tardar 60 días después del descubrimiento. Los niveles de sanciones civiles están en 45 CFR 160.404 y se ajustan por inflación; consulta el HHS para los importes vigentes."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "¿Qué añaden la LGPD, la PIPL y las normas regionales?",
        "items": [
          "**Brasil, LGPD (Lei 13.709/2018):** la aplica la ANPD; las transferencias internacionales se regulan en los art. 33 a 36; las multas administrativas llegan al 2 % de los ingresos en Brasil, con tope de 50 millones BRL por infracción (art. 52).",
          "**China, PIPL (en vigor desde el 1 de noviembre de 2021):** la transferencia transfronteriza de datos personales requiere una base como evaluación de seguridad, certificación o contrato tipo (art. 38); las multas pueden llegar a 50 millones RMB o el 5 % del volumen de negocio del año anterior (art. 66). La Ley de Seguridad de Datos y la Ley de Ciberseguridad también se aplican a muchos despliegues.",
          "**España y Latinoamérica:** la AEPD publica guías sobre IA y protección de datos; en Latinoamérica rigen leyes propias como la LFPDPPP (México), la Ley 25.326 (Argentina) y la Ley 1581 (Colombia). Las guías no son ley; comprueba qué norma vinculante te aplica.",
          "**Otras jurisdicciones:** muchos países tienen leyes comparables de protección de datos, por ejemplo Corea (PIPA), Arabia Saudí (PDPL) y los Emiratos (Federal Decree-Law 45/2021). Cuenta la ley aplicable a las personas cuyos datos tratas."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "¿Qué es SOC 2 y es obligatorio?",
        "items": [
          "**Qué es:** un informe SOC 2 es una atestación independiente de un contador público (CPA) sobre controles relacionados con los Trust Services Criteria del AICPA (seguridad, disponibilidad, integridad del procesamiento, confidencialidad, privacidad). No es una ley y ningún regulador emite un certificado.",
          "**Tipo I y Tipo II:** el Tipo I cubre el diseño de los controles en un momento dado; el Tipo II, su eficacia operativa durante un periodo acordado con el auditor. El AICPA no prescribe un periodo mínimo fijo.",
          "**Alcance:** el informe SOC 2 de un proveedor cubre los sistemas del proveedor, no los tuyos. Un servidor LLM local entra en tu propio alcance de auditoría: el control de acceso, la gestión de cambios y el registro pasan a ser tus evidencias."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "¿Qué cambia un despliegue local y qué sigue siendo tu tarea?",
        "items": [
          "**Qué puede cambiar:** si la inferencia corre en hardware que controlas, los prompts y las salidas no tienen por qué ir a un proveedor de modelo aparte. Eso puede eliminar, en ese paso, una relación de encargado (RGPD art. 28), una transferencia a un tercer país y un acuerdo de asociado comercial.",
          "**Qué no cambia:** base jurídica, limitación de la finalidad, minimización, conservación, derechos de las personas, evaluaciones de impacto, seguridad del host y tu papel según la Ley de IA. Los historiales de chat, los registros y los almacenes vectoriales pueden contener datos personales y deben quedar cubiertos por las solicitudes de supresión y acceso.",
          "**Revisa los bordes:** telemetría, comprobación de actualizaciones, plugins de búsqueda web o herramientas, copias de seguridad en la nube y observabilidad alojada pueden enviar datos fuera del equipo. Si expones el modelo en un puerto de red (por ejemplo enlazando a 0.0.0.0), la API no tiene autenticación por defecto en muchos entornos: añade primero autenticación y controles de red.",
          "**Conserva registros:** un registro de actividades de tratamiento (art. 30), un inventario de modelos y versiones, registros de acceso y de cambios y un calendario de conservación facilitan las auditorías en todos los marcos anteriores."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores de cumplimiento frecuentes",
        "items": [
          "**Equiparar \"local\" con \"conforme\".** El lugar de alojamiento es un factor; la base jurídica, la seguridad y la documentación son obligaciones aparte.",
          "**Olvidar lo que se almacena.** Los registros de prompts, los historiales y los embeddings pueden ser datos personales, así que las solicitudes de supresión y acceso deben alcanzarlos.",
          "**Saltarse el análisis del papel en la Ley de IA.** Las obligaciones del proveedor y del responsable del despliegue difieren; decide por caso de uso y revisa las fechas modificadas.",
          "**Usar el SOC 2 de un proveedor como propio.** Cubre los sistemas del proveedor; tu despliegue necesita sus propios controles y evidencias.",
          "**Sin proceso para brechas.** El RGPD y HIPAA fijan plazos de notificación; define roles y contactos antes de un incidente."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "¿Cuáles son las preguntas más comunes sobre cumplimiento empresarial?",
        "faqs": [
          {
            "q": "¿Ejecutar un LLM en local nos hace cumplir el RGPD?",
            "a": "No. Un despliegue local puede quitar un proveedor de modelo y una transferencia del paso de inferencia, pero sigues necesitando base jurídica, medidas de seguridad, registros, una evaluación de impacto cuando proceda y una forma de atender solicitudes de las personas."
          },
          {
            "q": "¿El RGPD exige que los datos personales permanezcan en la UE?",
            "a": "No. El RGPD no exige localización de datos. El capítulo V (art. 44 a 50) permite transferencias a terceros países bajo condiciones como una decisión de adecuación o garantías adecuadas."
          },
          {
            "q": "¿Desde cuándo se aplican ahora las reglas de alto riesgo de la Ley de IA de la UE?",
            "a": "Según el Reglamento (UE) 2026/1744, las obligaciones de alto riesgo del anexo III se aplican desde el 2 de diciembre de 2027 y las del anexo I desde el 2 de agosto de 2028. Las prácticas prohibidas se aplican desde el 2 de febrero de 2025 y las obligaciones de IA de uso general desde el 2 de agosto de 2025. Confírmalo en el Diario Oficial."
          },
          {
            "q": "¿Puede una entidad cubierta por HIPAA usar un servicio de IA en la nube?",
            "a": "HIPAA no lo prohíbe. Un proveedor que trata ePHI por tu cuenta es un asociado comercial y se requiere un acuerdo de asociado comercial; que un proveedor lo ofrezca depende del servicio y del contrato."
          },
          {
            "q": "¿Es SOC 2 obligatorio por ley?",
            "a": "No. Es un marco de atestación del AICPA. Clientes o socios pueden pedir un informe, pero ninguna ley lo exige."
          },
          {
            "q": "¿Cuáles son los plazos de notificación de brechas?",
            "a": "RGPD: notificar a la autoridad de control sin dilación indebida y, de ser posible, en 72 horas (art. 33). HIPAA: notificar a las personas afectadas a más tardar 60 días después del descubrimiento. Otras leyes fijan sus propios plazos."
          },
          {
            "q": "¿Y si necesitamos escala en la nube pero debemos cumplir el RGPD?",
            "a": "Consulta nuestra [comparativa de GPU en la nube de la UE](/es/local-llms/eu-cloud-gpu-gdpr-2026) con proveedores y las preguntas de transferencia que conviene hacer. Las transferencias y los términos de encargado siguen requiriendo una evaluación jurídica."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Por qué las empresas usan LLMs locales](/es/local-llms/why-enterprises-use-local-llms) -- Caso de negocio.",
          "[LLM local en instalaciones propias con air gap](/es/local-llms/on-prem-air-gapped-local-llm) -- Máxima seguridad para datos clasificados.",
          "[Escalado de LLMs locales en la empresa](/es/local-llms/scaling-local-llms-enterprise) -- Despliegue en producción con controles de cumplimiento.",
          "[Lista de verificación de seguridad y privacidad de LLMs locales](/es/local-llms/local-llm-security-privacy-checklist) -- Pasos de verificación del cumplimiento.",
          "[Preparación SOC 2 e ISO 27001 para LLMs autoalojados](/es/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- análisis profundo de los Trust Services Criteria y los controles Annex A.",
          "[Residencia de datos e IA soberana: despliegue empresarial de LLM bajo RGPD/UE](/es/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- exposición a Schrems II y marco de decisión para despliegues multinacionales.",
          "[Guía de licencias de LLM locales para empresas (2026)](/es/local-llms/local-llm-commercial-license-guide-business) -- condiciones de licencia comercial de Llama, Qwen, Mistral y Gemma, una cuestión de cumplimiento distinta pero relacionada con RGPD/HIPAA/SOC2."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cumplimiento empresarial con LLMs locales",
      "description": "Qué piden el RGPD, la Ley de IA de la UE, HIPAA, LGPD, PIPL y SOC 2 a un LLM local, con las fechas vigentes de la Ley de IA. No es asesoría legal.",
      "url": "https://www.promptquorum.com/es/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Ejecutar un LLM en local nos hace cumplir el RGPD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Un despliegue local puede quitar un proveedor de modelo y una transferencia del paso de inferencia, pero sigues necesitando base jurídica, medidas de seguridad, registros, una evaluación de impacto cuando proceda y una forma de atender solicitudes de las personas."
          }
        },
        {
          "@type": "Question",
          "name": "¿El RGPD exige que los datos personales permanezcan en la UE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. El RGPD no exige localización de datos. El capítulo V (art. 44 a 50) permite transferencias a terceros países bajo condiciones como una decisión de adecuación o garantías adecuadas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Desde cuándo se aplican ahora las reglas de alto riesgo de la Ley de IA de la UE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Según el Reglamento (UE) 2026/1744, las obligaciones de alto riesgo del anexo III se aplican desde el 2 de diciembre de 2027 y las del anexo I desde el 2 de agosto de 2028. Las prácticas prohibidas se aplican desde el 2 de febrero de 2025 y las obligaciones de IA de uso general desde el 2 de agosto de 2025. Confírmalo en el Diario Oficial."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puede una entidad cubierta por HIPAA usar un servicio de IA en la nube?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA no lo prohíbe. Un proveedor que trata ePHI por tu cuenta es un asociado comercial y se requiere un acuerdo de asociado comercial; que un proveedor lo ofrezca depende del servicio y del contrato."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es SOC 2 obligatorio por ley?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Es un marco de atestación del AICPA. Clientes o socios pueden pedir un informe, pero ninguna ley lo exige."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuáles son los plazos de notificación de brechas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "RGPD: notificar a la autoridad de control sin dilación indebida y, de ser posible, en 72 horas (art. 33). HIPAA: notificar a las personas afectadas a más tardar 60 días después del descubrimiento. Otras leyes fijan sus propios plazos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Y si necesitamos escala en la nube pero debemos cumplir el RGPD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consulta nuestra [comparativa de GPU en la nube de la UE](/es/local-llms/eu-cloud-gpu-gdpr-2026) con proveedores y las preguntas de transferencia que conviene hacer. Las transferencias y los términos de encargado siguen requiriendo una evaluación jurídica."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Cumplimiento empresarial con LLMs locales",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "RGPD y transferencias",
          "description": "El RGPD no exige localización de datos en la UE; las transferencias a terceros países necesitan una base del capítulo V."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA y PHI",
          "description": "HIPAA exige salvaguardas para la ePHI y acuerdos de asociado comercial para los proveedores que la tratan."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 y Ley de IA de la UE",
          "description": "SOC 2 es un marco de atestación, y la Ley de IA fija obligaciones según el papel, con fechas modificadas por el Reglamento (UE) 2026/1744."
        }
      ]
    }
  },
  "ar": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "الامتثال المؤسسي لنماذج LLM المحلية: GDPR وقانون الذكاء الاصطناعي الأوروبي وHIPAA وSOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-ar.webp",
    "seoTitle": "الامتثال المؤسسي لنماذج LLM المحلية",
    "intro": "تعرض هذه الصفحة أهم الأطر القانونية وأطر التدقيق التي ترتبط بتشغيل شركة لنموذج LLM على أجهزتها الخاصة: ما يقوله كل إطار، وما هو قانون وما هو إرشاد، وما الذي يتغير بالنشر المحلي. هذه معلومات عامة وليست استشارة قانونية؛ تحقق من حالتك مع مختص مؤهل ومن المصادر الأولية المرتبطة أدناه.",
    "metaDescription": "ما تطلبه GDPR وقانون الذكاء الاصطناعي الأوروبي وHIPAA وLGPD وPIPL وSOC 2 من نشر LLM محلي، مع المواعيد الحالية. ليست استشارة قانونية.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**تشغيل LLM على أجهزة تتحكم بها يغيّر من يعالج البيانات أثناء الاستدلال، لكنه لا يجعل النشر ممتثلًا بمفرده: الأساس القانوني وإجراءات الأمان والتوثيق وحقوق الأفراد ودورك بموجب قانون الذكاء الاصطناعي الأوروبي تبقى سارية. هذه الصفحة معلومات عامة وليست استشارة قانونية.**",
    "audience": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات",
    "readTime": "13 دقيقة للقراءة",
    "educationalLevel": "Advanced",
    "primaryTerm": "امتثال الذكاء الاصطناعي",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "قانون الذكاء الاصطناعي الأوروبي",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD وPIPL والقواعد الإقليمية",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "النشر المحلي: ما الذي يتغير",
        "anchor": "#local-deployment"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "ما الأسئلة الأكثر شيوعاً حول الامتثال المؤسسي؟",
        "anchor": "#faq"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "#related-reading"
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "ليست استشارة قانونية. القوانين والمواعيد والإرشادات تتغير وتعتمد على قطاعك وبلدك ودورك؛ تحقق مع مختص مؤهل ومن المصادر الأولية المدرجة في النهاية.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "تشغيل LLM على أجهزتك قد يزيل جهة معالجة خارجية ونقلًا عبر الحدود من خطوة الاستدلال، لكن GDPR وقانون الذكاء الاصطناعي الأوروبي وHIPAA وقواعد مشابهة تظل سارية على استخدام النظام وحمايته وتسجيله وتوثيقه."
          },
          {
            "type": "plain-terms",
            "text": "قوانين مثل GDPR وHIPAA تنظّم ما تفعله بالبيانات الشخصية، لا مكان تشغيل النموذج. النموذج المحلي يعني أن الطلبات تذهب إلى خادم تتحكم به، فتقل شركة خارجية واحدة في السلسلة. ما زلت بحاجة إلى أساس قانوني وأمان وسجلات وطريقة للرد على طلبات الأفراد."
          }
        ],
        "items": [
          "**GDPR (اللائحة (EU) 2016/679):** تنطبق على معالجة البيانات الشخصية من قبل المتحكمين والمعالجين في الاتحاد الأوروبي، وفي بعض الحالات خارجه (المادة 3). لا تشترط بقاء البيانات داخل الاتحاد الأوروبي؛ والفصل الخامس (المواد 44 إلى 50) يحدد شروط النقل إلى دول ثالثة.",
          "**قانون الذكاء الاصطناعي الأوروبي (اللائحة (EU) 2024/1689)، بصيغته المعدلة باللائحة (EU) 2026/1744:** تنطبق الحظورات على ممارسات معينة منذ 2 فبراير 2025، وتنطبق التزامات نماذج الذكاء الاصطناعي العامة الغرض منذ 2 أغسطس 2025. بعد التعديل، تنطبق التزامات الأنظمة عالية المخاطر في الملحق III من 2 ديسمبر 2027 والملحق I من 2 أغسطس 2028.",
          "**قاعدة الأمان في HIPAA (45 CFR Part 164, Subpart C):** تلزم الجهات المشمولة وشركاءها بحماية المعلومات الصحية الإلكترونية المحمية بضمانات إدارية ومادية وتقنية مبنية على تحليل المخاطر.",
          "**SOC 2** تقرير توثيق صادر عن AICPA وليس قانونًا. قد يطلبه العملاء، ولا يشترطه أي قانون.",
          "**ما يغيّره النشر المحلي:** تذهب الطلبات إلى نموذج على أجهزة تتحكم بها، فلا يشارك مزوّد نموذج منفصل في الاستدلال. الأساس القانوني والأمان وتقييمات الأثر والسجلات ودورك بموجب قانون الذكاء الاصطناعي تبقى مسؤوليتك.",
          "**الغرامات:** تتيح المادة 83(5) من GDPR حتى 20 مليون يورو أو 4% من الإيرادات السنوية العالمية (أيهما أعلى) لأخطر المخالفات. وتتيح المادة 99 من قانون الذكاء الاصطناعي حتى 35 مليون يورو أو 7% للممارسات المحظورة."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "ماذا يتطلب GDPR من نشر LLM؟",
        "items": [
          "**النطاق (المادة 3):** ينطبق GDPR على المتحكمين والمعالجين المقيمين في الاتحاد الأوروبي، وفي حالات محددة على من يعرضون سلعًا أو خدمات على أشخاص في الاتحاد أو يرصدون سلوكهم.",
          "**النقل (المواد 44 إلى 50):** لا يجوز نقل البيانات الشخصية إلى دولة ثالثة إلا بشروط الفصل الخامس، مثل قرار الكفاية (المادة 45) أو ضمانات مناسبة كالبنود التعاقدية النموذجية (المادة 46). وما إذا كانت خدمة ذكاء اصطناعي سحابية تنطوي على نقل يعتمد على المزوّد والمنطقة ومن يمكنه الوصول إلى البيانات.",
          "**عقود المعالجة (المادة 28):** إذا كان مورّد يعالج بيانات شخصية نيابة عنك، فيلزم عقد مكتوب بشروط محددة.",
          "**الأمان والمخاطر (المادتان 32 و35):** يجب تطبيق تدابير تقنية وتنظيمية مناسبة وإجراء تقييم أثر حماية البيانات عندما يرجّح أن تنتج المعالجة مخاطر عالية.",
          "**حقوق الأفراد (المواد 12 إلى 22):** يجب الرد على طلبات الاطلاع والمحو وغيرها دون تأخير غير مبرر وفي أي حال خلال شهر واحد، ويمكن تمديده بشهرين إضافيين عند الضرورة (المادة 12(3)).",
          "**الخروقات (المادتان 33 و34):** أبلغ سلطة الإشراف دون تأخير غير مبرر، وإن أمكن خلال 72 ساعة من العلم بالخرق، ما لم يكن من غير المرجح أن ينتج خطرًا؛ وأبلغ الأفراد إذا كان الخطر عاليًا.",
          "**الغرامات (المادة 83):** حتى 20 مليون يورو أو 4% من الإيرادات السنوية العالمية عن مخالفات مثل المبادئ الأساسية وحقوق الأفراد والنقل؛ وحتى 10 ملايين يورو أو 2% عن التزامات أخرى عدة."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "ماذا يتطلب قانون الذكاء الاصطناعي الأوروبي ومتى؟",
        "items": [
          "**الوضع:** دخلت اللائحة (EU) 2024/1689 حيز النفاذ في 1 أغسطس 2024. تنطبق الممارسات المحظورة (المادة 5) منذ 2 فبراير 2025؛ والتزامات النماذج العامة الغرض منذ 2 أغسطس 2025.",
          "**الحزمة الرقمية الشاملة:** تعدّل اللائحة (EU) 2026/1744 قانون الذكاء الاصطناعي. نُشرت في الجريدة الرسمية في 24 يوليو 2026 (OJ L, 2026/1744) ودخلت حيز النفاذ في 27 يوليو 2026. وتضيف أيضًا إلى المادة 5 حظرًا على أنظمة الذكاء الاصطناعي التي تولّد أو تتلاعب بمواد حميمة دون موافقة أو بمواد الاعتداء الجنسي على الأطفال، وفق الشروط المحددة في النص، ويُطبَّق من 2 ديسمبر 2026.",
          "**المواعيد الجديدة بعد التعديل:** الأنظمة المستقلة عالية المخاطر في الملحق III من 2 ديسمبر 2027 بدلًا من 2 أغسطس 2026؛ والأنظمة المدمجة في منتجات الملحق I من 2 أغسطس 2028؛ وتأجّل وسم المحتوى المولَّد بالذكاء الاصطناعي (المادة 50(2)) للأنظمة المطروحة قبل 2 أغسطس 2026 إلى 2 ديسمبر 2026.",
          "**الدور مهم:** تعتمد معظم الالتزامات على كونك مزوّدًا أو مشغّلًا وعلى فئة المخاطر. الشركة التي تشغّل نموذجًا مفتوح الأوزان داخليًا تكون عادةً مشغّلًا، لكن طرح نظامك الخاص في السوق أو تعديل نظام عالي المخاطر تعديلًا جوهريًا قد يجعلك مزوّدًا (المادة 25). صنّف كل حالة استخدام.",
          "**المحلي لا يعفي:** تشغيل نموذج داخل مقرّك لا يزيل التزامات قانون الذكاء الاصطناعي. التوثيق والإشراف البشري والشفافية ترتبط بحالة الاستخدام لا بمكان الاستضافة.",
          "**الغرامات (المادة 99):** حتى 35 مليون يورو أو 7% من الإيرادات السنوية العالمية للممارسات المحظورة؛ وحتى 15 مليون يورو أو 3% لمعظم الالتزامات الأخرى."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "ماذا يتطلب HIPAA عندما تصل PHI إلى LLM؟",
        "items": [
          "**من يشمله:** الجهات المشمولة (خطط التأمين الصحي ومراكز المقاصة ومعظم مقدمي الرعاية) وشركاؤها (45 CFR 160.103).",
          "**قاعدة الأمان (45 CFR 164.302 إلى 164.318):** تتطلب ضمانات إدارية ومادية وتقنية للمعلومات ePHI مبنية على تحليل مخاطر موثّق (164.308(a)(1)(ii)(A)). بعض المواصفات \"addressable\": يجب تقييمها وتطبيقها أو اعتماد بديل مكافئ أو توثيق سبب عدم ذلك.",
          "**السحابة ليست محظورة:** وفق إرشادات HHS بشأن الحوسبة السحابية، فإن مزوّد السحابة الذي ينشئ ePHI أو يستلمها أو يحتفظ بها أو ينقلها لجهة مشمولة هو شريك عمل ويحتاج إلى اتفاقية شريك عمل (164.502(e) و164.504(e)). وتوفّر مورّد ذكاء اصطناعي معيّن لها لخدمة معيّنة يعتمد على المورّد والعقد.",
          "**ضوابط التدقيق (164.312(b)):** الأنظمة التي تحتفظ بـ ePHI أو تستخدمها تحتاج إلى آليات لتسجيل النشاط وفحصه. سجلات الطلبات والمخرجات في LLM داخلي يمسّ PHI تدخل في تحليل المخاطر الخاص بك.",
          "**الإبلاغ عن الخروقات (164.400 إلى 164.414):** يجب إبلاغ الأفراد المتأثرين دون تأخير غير معقول وفي موعد أقصاه 60 يومًا من الاكتشاف. شرائح العقوبات المدنية في 45 CFR 160.404 وتُعدَّل وفق التضخم؛ راجع HHS للمبالغ الحالية."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "ماذا تضيف LGPD وPIPL والقواعد الإقليمية؟",
        "items": [
          "**البرازيل، LGPD (Lei 13.709/2018):** تنفذها ANPD؛ وتنظّم المواد 33 إلى 36 النقل الدولي؛ والغرامات الإدارية حتى 2% من الإيرادات في البرازيل بسقف 50 مليون ريال برازيلي لكل مخالفة (المادة 52).",
          "**الصين، PIPL (سارية منذ 1 نوفمبر 2021):** يتطلب تقديم المعلومات الشخصية عبر الحدود أساسًا مثل تقييم أمني أو شهادة أو عقد نموذجي (المادة 38)؛ وقد تصل الغرامات إلى 50 مليون رنمينبي أو 5% من إيرادات السنة السابقة (المادة 66). كما ينطبق قانون أمن البيانات وقانون الأمن السيبراني على كثير من عمليات النشر.",
          "**السعودية والإمارات:** نظام حماية البيانات الشخصية السعودي (PDPL) تشرف عليه الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)، وفي الإمارات المرسوم بقانون اتحادي رقم 45 لسنة 2021. تحقق من القاعدة الملزمة المنطبقة عليك، فالإرشادات ليست قانونًا.",
          "**ولايات قضائية أخرى:** لدى دول كثيرة قوانين مشابهة لحماية البيانات، مثل كوريا (PIPA). المعتمد هو القانون المنطبق على الأشخاص الذين تعالج بياناتهم."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "ما هو SOC 2 وهل هو إلزامي؟",
        "items": [
          "**ما هو:** تقرير SOC 2 توثيق مستقل من محاسب قانوني (CPA) بشأن ضوابط مرتبطة بمعايير خدمات الثقة لدى AICPA (الأمان والتوافر وسلامة المعالجة والسرية والخصوصية). وهو ليس قانونًا ولا تصدر جهة تنظيمية شهادة به.",
          "**النوع I والنوع II:** يغطي النوع I تصميم الضوابط في لحظة زمنية؛ ويغطي النوع II فعالية التشغيل خلال فترة يُتفق عليها مع المدقق. لا يحدد AICPA حدًا أدنى ثابتًا للفترة.",
          "**النطاق:** تقرير SOC 2 لدى مورّد يغطي أنظمة المورّد لا أنظمتك. خادم LLM المحلي ضمن نطاق تدقيقك، فتصبح ضوابط الوصول وإدارة التغيير والسجلات أدلتك."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "ما الذي يغيّره النشر المحلي وما الذي يبقى عليك؟",
        "items": [
          "**ما قد يتغير:** عند إجراء الاستدلال على أجهزة تتحكم بها، لا حاجة لإرسال الطلبات والمخرجات إلى مزوّد نموذج منفصل. وقد يزيل ذلك في هذه الخطوة علاقة المعالجة (GDPR المادة 28) ونقلًا إلى دولة ثالثة واتفاقية شريك عمل.",
          "**ما لا يتغير:** الأساس القانوني وتحديد الغرض وتقليل البيانات والاحتفاظ وحقوق الأفراد وتقييمات الأثر وأمان المضيف ودورك بموجب قانون الذكاء الاصطناعي. قد تحتوي سجلات الدردشة والسجلات وقواعد المتجهات على بيانات شخصية ويجب أن تشملها طلبات المحو والاطلاع.",
          "**افحص الحدود:** قد ترسل القياسات عن بُعد وفحص التحديثات وإضافات البحث على الويب أو الأدوات والنسخ الاحتياطية السحابية والمراقبة المستضافة بيانات خارج الجهاز. وإذا قدّمت النموذج على منفذ شبكة (مثل الربط بـ 0.0.0.0) فلا تملك واجهة API مصادقة افتراضيًا في كثير من بيئات التشغيل: أضف المصادقة وضوابط الشبكة أولًا.",
          "**احتفظ بالسجلات:** سجل أنشطة المعالجة (المادة 30) وقائمة بالنماذج والإصدارات وسجلات الوصول والتغيير وجدول للاحتفاظ تدعم التدقيق في جميع الأطر أعلاه."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء امتثال شائعة",
        "items": [
          "**اعتبار \"المحلي\" مرادفًا لـ\"الممتثل\".** مكان الاستضافة عامل واحد؛ أما الأساس القانوني والأمان والتوثيق فالتزامات منفصلة.",
          "**نسيان ما يُخزَّن.** سجلات الطلبات وسجلات الدردشة والتضمينات قد تكون بيانات شخصية، فيجب أن تصلها طلبات المحو والاطلاع.",
          "**تخطي تحليل الدور في قانون الذكاء الاصطناعي.** التزامات المزوّد والمشغّل تختلف؛ قرّر لكل حالة استخدام وراجع المواعيد المعدّلة.",
          "**استخدام SOC 2 الخاص بمورّد كأنه لك.** يغطي أنظمة المورّد؛ ونشرك يحتاج إلى ضوابطه وأدلته.",
          "**غياب عملية للخروقات.** يحدد GDPR وHIPAA مهلًا للإبلاغ؛ حدّد الأدوار وجهات الاتصال قبل أي حادث."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "ما الأسئلة الأكثر شيوعاً حول الامتثال المؤسسي؟",
        "faqs": [
          {
            "q": "هل يجعلنا تشغيل LLM محليًا ممتثلين لـ GDPR؟",
            "a": "لا. قد يزيل النشر المحلي مزوّد نموذج ونقلًا من خطوة الاستدلال، لكنك ما زلت بحاجة إلى أساس قانوني وإجراءات أمان وسجلات وتقييم أثر عند اللزوم وطريقة للرد على طلبات الأفراد."
          },
          {
            "q": "هل يشترط GDPR بقاء البيانات الشخصية داخل الاتحاد الأوروبي؟",
            "a": "لا. لا يفرض GDPR توطين البيانات. يسمح الفصل الخامس (المواد 44 إلى 50) بالنقل إلى دول ثالثة بشروط مثل قرار الكفاية أو ضمانات مناسبة."
          },
          {
            "q": "متى تنطبق الآن قواعد المخاطر العالية في قانون الذكاء الاصطناعي الأوروبي؟",
            "a": "وفق اللائحة (EU) 2026/1744، تنطبق التزامات المخاطر العالية في الملحق III من 2 ديسمبر 2027 والملحق I من 2 أغسطس 2028. وتنطبق الممارسات المحظورة منذ 2 فبراير 2025 والتزامات الذكاء الاصطناعي العام الغرض منذ 2 أغسطس 2025. تحقق من الجريدة الرسمية."
          },
          {
            "q": "هل يمكن لجهة مشمولة بـ HIPAA استخدام خدمة ذكاء اصطناعي سحابية؟",
            "a": "لا يحظر HIPAA ذلك. المورّد الذي يعالج ePHI نيابة عنك هو شريك عمل وتلزم اتفاقية شريك عمل؛ وتوفّر المورّد لها يعتمد على الخدمة والعقد."
          },
          {
            "q": "هل SOC 2 إلزامي بموجب القانون؟",
            "a": "لا. هو إطار توثيق من AICPA. قد يطلب العملاء أو الشركاء تقريرًا، لكن لا قانون يشترطه."
          },
          {
            "q": "ما مهل الإبلاغ عن الخروقات؟",
            "a": "GDPR: إبلاغ سلطة الإشراف دون تأخير غير مبرر وإن أمكن خلال 72 ساعة (المادة 33). HIPAA: إبلاغ الأفراد المتأثرين في موعد أقصاه 60 يومًا من الاكتشاف. وتحدد قوانين أخرى مهلها الخاصة."
          },
          {
            "q": "ماذا لو احتجنا إلى نطاق سحابي لكن يجب الالتزام بـ GDPR؟",
            "a": "راجع [مقارنة وحدات GPU السحابية في الاتحاد الأوروبي](/ar/local-llms/eu-cloud-gpu-gdpr-2026) للاطلاع على المزودين وأسئلة النقل المطلوب طرحها. ما زال النقل وشروط المعالجة يتطلبان تقييمًا قانونيًا."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[لماذا تستخدم المؤسسات نماذج LLM المحلية](/ar/local-llms/why-enterprises-use-local-llms) -- الجدوى التجارية.",
          "[LLM محلي داخل المنشأة بعزل شبكي](/ar/local-llms/on-prem-air-gapped-local-llm) -- أقصى أمن للبيانات المصنّفة.",
          "[توسيع نماذج LLM المحلية في المؤسسات](/ar/local-llms/scaling-local-llms-enterprise) -- النشر في الإنتاج بضوابط الامتثال.",
          "[قائمة تحقق أمن وخصوصية نماذج LLM المحلية](/ar/local-llms/local-llm-security-privacy-checklist) -- خطوات التحقق من الامتثال.",
          "[الاستعداد لتدقيق SOC 2 وISO 27001 لنماذج LLM المستضافة ذاتيًا](/ar/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- تعمّق في معايير Trust Services وضوابط Annex A.",
          "[إقامة البيانات والذكاء الاصطناعي السيادي: نشر LLM المؤسسي وفق اللائحة العامة](/ar/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- التعرض لمخاطر Schrems II وإطار قرار للنشر متعدد الجنسيات.",
          "[دليل تراخيص نماذج اللغة المحلية للشركات (2026)](/ar/local-llms/local-llm-commercial-license-guide-business) -- شروط الترخيص التجاري لـLlama وQwen وMistral وGemma، مسألة امتثال منفصلة لكنها مرتبطة بـGDPR/HIPAA/SOC2."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "الامتثال المؤسسي لنماذج LLM المحلية",
      "description": "ما تطلبه GDPR وقانون الذكاء الاصطناعي الأوروبي وHIPAA وLGPD وPIPL وSOC 2 من نشر LLM محلي، مع المواعيد الحالية. ليست استشارة قانونية.",
      "url": "https://www.promptquorum.com/ar/local-llms/enterprise-compliance-local-llms",
      "inLanguage": "ar",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ar",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "هل يجعلنا تشغيل LLM محليًا ممتثلين لـ GDPR؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. قد يزيل النشر المحلي مزوّد نموذج ونقلًا من خطوة الاستدلال، لكنك ما زلت بحاجة إلى أساس قانوني وإجراءات أمان وسجلات وتقييم أثر عند اللزوم وطريقة للرد على طلبات الأفراد."
          }
        },
        {
          "@type": "Question",
          "name": "هل يشترط GDPR بقاء البيانات الشخصية داخل الاتحاد الأوروبي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. لا يفرض GDPR توطين البيانات. يسمح الفصل الخامس (المواد 44 إلى 50) بالنقل إلى دول ثالثة بشروط مثل قرار الكفاية أو ضمانات مناسبة."
          }
        },
        {
          "@type": "Question",
          "name": "متى تنطبق الآن قواعد المخاطر العالية في قانون الذكاء الاصطناعي الأوروبي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "وفق اللائحة (EU) 2026/1744، تنطبق التزامات المخاطر العالية في الملحق III من 2 ديسمبر 2027 والملحق I من 2 أغسطس 2028. وتنطبق الممارسات المحظورة منذ 2 فبراير 2025 والتزامات الذكاء الاصطناعي العام الغرض منذ 2 أغسطس 2025. تحقق من الجريدة الرسمية."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن لجهة مشمولة بـ HIPAA استخدام خدمة ذكاء اصطناعي سحابية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا يحظر HIPAA ذلك. المورّد الذي يعالج ePHI نيابة عنك هو شريك عمل وتلزم اتفاقية شريك عمل؛ وتوفّر المورّد لها يعتمد على الخدمة والعقد."
          }
        },
        {
          "@type": "Question",
          "name": "هل SOC 2 إلزامي بموجب القانون؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. هو إطار توثيق من AICPA. قد يطلب العملاء أو الشركاء تقريرًا، لكن لا قانون يشترطه."
          }
        },
        {
          "@type": "Question",
          "name": "ما مهل الإبلاغ عن الخروقات؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR: إبلاغ سلطة الإشراف دون تأخير غير مبرر وإن أمكن خلال 72 ساعة (المادة 33). HIPAA: إبلاغ الأفراد المتأثرين في موعد أقصاه 60 يومًا من الاكتشاف. وتحدد قوانين أخرى مهلها الخاصة."
          }
        },
        {
          "@type": "Question",
          "name": "ماذا لو احتجنا إلى نطاق سحابي لكن يجب الالتزام بـ GDPR؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "راجع [مقارنة وحدات GPU السحابية في الاتحاد الأوروبي](/ar/local-llms/eu-cloud-gpu-gdpr-2026) للاطلاع على المزودين وأسئلة النقل المطلوب طرحها. ما زال النقل وشروط المعالجة يتطلبان تقييمًا قانونيًا."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "ar",
      "name": "الامتثال المؤسسي لنماذج LLM المحلية",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPR والنقل",
          "description": "لا يفرض GDPR توطين البيانات في الاتحاد الأوروبي؛ والنقل إلى دول ثالثة يحتاج إلى أساس من الفصل الخامس."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA وPHI",
          "description": "يتطلب HIPAA ضمانات لـ ePHI واتفاقيات شريك عمل مع المورّدين الذين يعالجونها."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 وقانون الذكاء الاصطناعي الأوروبي",
          "description": "SOC 2 إطار توثيق، ويحدد قانون الذكاء الاصطناعي التزامات بحسب الدور بمواعيد عدّلتها اللائحة (EU) 2026/1744."
        }
      ]
    }
  },
  "pt": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "Conformidade empresarial com LLMs locais: LGPD, GDPR, Lei de IA da UE, HIPAA e SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-pt.webp",
    "seoTitle": "Conformidade empresarial com LLMs locais",
    "intro": "Esta página organiza os principais marcos legais e de auditoria que se aplicam quando uma empresa executa um LLM no próprio hardware: o que cada um diz, o que é lei e o que é orientação, e o que muda com uma implantação local. São informações gerais, não aconselhamento jurídico; confirme seu caso com um profissional qualificado e com as fontes primárias linkadas abaixo.",
    "metaDescription": "O que LGPD, GDPR, Lei de IA da UE, HIPAA, PIPL e SOC 2 pedem de um LLM local, com as datas vigentes da Lei de IA. Não é aconselhamento jurídico.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Executar um LLM em hardware que você controla muda quem trata os dados durante a inferência, mas isso sozinho não torna uma implantação conforme: base legal, medidas de segurança, documentação, direitos dos titulares e seu papel na Lei de IA da UE continuam valendo. Esta página é informação geral, não aconselhamento jurídico.**",
    "audience": "Engenheiros implantando LLMs locais em ambientes de produção ou empresariais",
    "readTime": "13 min de leitura",
    "educationalLevel": "Advanced",
    "primaryTerm": "conformidade de IA",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "Lei de IA da UE",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL e normas regionais",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "Implantação local: o que muda",
        "anchor": "#local-deployment"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "#related-reading"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "Não é aconselhamento jurídico. Leis, datas e orientações mudam e dependem do seu setor, país e papel; confirme com um profissional qualificado e com as fontes primárias listadas no fim.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Executar um LLM no seu próprio hardware pode retirar um operador e uma transferência internacional da etapa de inferência, mas a LGPD, o GDPR, a Lei de IA da UE, a HIPAA e normas semelhantes continuam valendo para o uso, a proteção, o registro e a documentação do sistema."
          },
          {
            "type": "plain-terms",
            "text": "Leis como a LGPD e a HIPAA regulam o que você faz com dados pessoais, não onde o modelo roda. Um modelo local significa que os prompts vão para um servidor que você controla, então há uma empresa externa a menos na cadeia. Você ainda precisa de base legal, segurança, registros e um meio de atender às solicitações dos titulares."
          }
        ],
        "items": [
          "**GDPR (Regulamento (UE) 2016/679):** aplica-se ao tratamento de dados pessoais por controladores e operadores na UE e, em alguns casos, fora dela (art. 3). Não exige que os dados permaneçam na UE; o capítulo V (art. 44 a 50) fixa as condições para transferências a países terceiros.",
          "**Lei de IA da UE (Regulamento (UE) 2024/1689), alterada pelo Regulamento (UE) 2026/1744:** as proibições de certas práticas valem desde 2 de fevereiro de 2025 e as obrigações para modelos de IA de uso geral desde 2 de agosto de 2025. Após a alteração, as obrigações de alto risco do anexo III valem a partir de 2 de dezembro de 2027 e as do anexo I a partir de 2 de agosto de 2028.",
          "**Regra de segurança da HIPAA (45 CFR Part 164, Subpart C):** exige que entidades cobertas e seus associados protejam informações eletrônicas de saúde com salvaguardas administrativas, físicas e técnicas baseadas em uma análise de riscos.",
          "**SOC 2** é um relatório de atestação do AICPA, não uma lei. Clientes podem pedi-lo; nenhuma lei o exige.",
          "**O que uma implantação local muda:** os prompts vão para um modelo em hardware que você controla, então a inferência não envolve um fornecedor de modelo separado. Base legal, segurança, relatórios de impacto, registros, logs e seu papel na Lei de IA continuam sendo sua responsabilidade.",
          "**Multas:** o art. 83(5) do GDPR permite até 20 milhões de EUR ou 4% do faturamento anual global (o que for maior) para as infrações mais graves. O art. 99 da Lei de IA permite até 35 milhões de EUR ou 7% para práticas proibidas."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "O que o GDPR exige de uma implantação de LLM?",
        "items": [
          "**Escopo (art. 3):** o GDPR se aplica a controladores e operadores estabelecidos na UE e, em casos definidos, a quem oferece bens ou serviços a pessoas na UE ou monitora seu comportamento.",
          "**Transferências (art. 44 a 50):** dados pessoais só podem ser transferidos a um país terceiro nas condições do capítulo V, como decisão de adequação (art. 45) ou garantias adequadas, como cláusulas contratuais padrão (art. 46). Se um serviço de IA em nuvem envolve uma transferência depende do provedor, da região e de quem pode acessar os dados.",
          "**Contratos de operador (art. 28):** se um fornecedor trata dados pessoais em seu nome, é exigido um contrato escrito com conteúdo específico.",
          "**Segurança e risco (art. 32, 35):** você deve aplicar medidas técnicas e organizacionais adequadas e fazer uma avaliação de impacto quando o tratamento puder resultar em alto risco.",
          "**Direitos dos titulares (art. 12 a 22):** solicitações de acesso, apagamento e outros direitos devem ser respondidas sem demora injustificada e, em qualquer caso, no prazo de um mês, prorrogável por mais dois meses quando necessário (art. 12(3)).",
          "**Violações (art. 33 e 34):** notifique a autoridade de controle sem demora injustificada e, sempre que possível, em até 72 horas após tomar conhecimento, salvo se for improvável que a violação gere risco; informe os titulares se o risco for alto.",
          "**Multas (art. 83):** até 20 milhões de EUR ou 4% do faturamento anual global por infrações como os princípios básicos, os direitos dos titulares e as transferências; até 10 milhões de EUR ou 2% por várias outras obrigações."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "O que a Lei de IA da UE exige e desde quando?",
        "items": [
          "**Situação:** o Regulamento (UE) 2024/1689 entrou em vigor em 1 de agosto de 2024. As práticas proibidas (art. 5) valem desde 2 de fevereiro de 2025; as obrigações para modelos de IA de uso geral desde 2 de agosto de 2025.",
          "**Omnibus digital:** o Regulamento (UE) 2026/1744 altera a Lei de IA. Foi publicado no Jornal Oficial em 24 de julho de 2026 (JO L, 2026/1744) e entrou em vigor em 27 de julho de 2026. Ele também acrescenta ao art. 5 proibições de sistemas de IA que geram ou manipulam material íntimo não consentido ou material de abuso sexual infantil, nas condições definidas no texto, aplicáveis a partir de 2 de dezembro de 2026.",
          "**Novas datas após a alteração:** sistemas de alto risco autônomos do anexo III a partir de 2 de dezembro de 2027, em vez de 2 de agosto de 2026; sistemas de alto risco incorporados a produtos do anexo I a partir de 2 de agosto de 2028; a marcação de conteúdo gerado por IA (art. 50(2)) para sistemas colocados no mercado antes de 2 de agosto de 2026 foi adiada para 2 de dezembro de 2026.",
          "**O papel importa:** a maioria dos deveres depende de você ser fornecedor ou implantador e da classe de risco. Uma empresa que executa internamente um modelo de pesos abertos costuma ser implantadora, mas colocar no mercado o próprio sistema de IA ou modificar substancialmente um de alto risco pode torná-la fornecedora (art. 25). Classifique cada caso de uso.",
          "**Local não isenta:** executar um modelo localmente não remove os deveres da Lei de IA. Documentação, supervisão humana e transparência acompanham o caso de uso, não o local de hospedagem.",
          "**Multas (art. 99):** até 35 milhões de EUR ou 7% do faturamento anual global por práticas proibidas; até 15 milhões de EUR ou 3% para a maioria das outras obrigações."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "O que a HIPAA exige quando PHI chega a um LLM?",
        "items": [
          "**Quem é abrangido:** entidades cobertas (planos de saúde, câmaras de compensação, a maioria dos prestadores) e seus associados (45 CFR 160.103).",
          "**Regra de segurança (45 CFR 164.302 a 164.318):** exige salvaguardas administrativas, físicas e técnicas para ePHI, baseadas em uma análise de riscos documentada (164.308(a)(1)(ii)(A)). Algumas especificações são \"addressable\": é preciso avaliá-las e implementá-las, adotar alternativa equivalente ou documentar por que não.",
          "**Nuvem não é proibida:** segundo o guia do HHS sobre computação em nuvem, um provedor que cria, recebe, mantém ou transmite ePHI para uma entidade coberta é um associado e precisa de um contrato de associado (164.502(e), 164.504(e)). Se um fornecedor de IA oferece um para determinado serviço depende do fornecedor e do contrato.",
          "**Controles de auditoria (164.312(b)):** sistemas que guardam ou usam ePHI precisam de mecanismos para registrar e examinar atividade. Logs de prompts e saídas de um LLM interno que toque PHI entram na sua própria análise de riscos.",
          "**Notificação de violações (164.400 a 164.414):** os indivíduos afetados devem ser notificados sem demora injustificada e no máximo 60 dias após a descoberta. Os níveis de penalidades civis estão em 45 CFR 160.404 e são ajustados pela inflação; consulte o HHS para os valores atuais."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "O que LGPD, PIPL e normas regionais acrescentam?",
        "items": [
          "**Brasil, LGPD (Lei 13.709/2018):** aplicada pela ANPD; transferências internacionais são tratadas nos arts. 33 a 36; as sanções administrativas chegam a 2% do faturamento no Brasil, limitadas a 50 milhões de BRL por infração (art. 52). A LGPD é a lei de referência para titulares no Brasil, e o GDPR só entra se houver conexão com a UE.",
          "**China, PIPL (em vigor desde 1 de novembro de 2021):** o fornecimento transfronteiriço de dados pessoais exige uma base como avaliação de segurança, certificação ou contrato padrão (art. 38); as multas podem chegar a 50 milhões de RMB ou 5% do faturamento do ano anterior (art. 66). A Lei de Segurança de Dados e a Lei de Cibersegurança também se aplicam a muitas implantações.",
          "**Orientações da ANPD:** a ANPD publica guias e regulamentos sobre tratamento de dados e incidentes de segurança. Orientações não são lei; verifique qual norma vinculante se aplica a você.",
          "**Outras jurisdições:** muitos países têm leis comparáveis de proteção de dados, por exemplo Coreia (PIPA), Arábia Saudita (PDPL) e Emirados (Federal Decree-Law 45/2021). Vale a lei aplicável às pessoas cujos dados você trata."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "O que é SOC 2 e ele é obrigatório?",
        "items": [
          "**O que é:** um relatório SOC 2 é uma atestação independente de um contador (CPA) sobre controles ligados aos Trust Services Criteria do AICPA (segurança, disponibilidade, integridade de processamento, confidencialidade, privacidade). Não é lei e nenhum regulador emite certificado.",
          "**Tipo I e Tipo II:** o Tipo I cobre o desenho dos controles em um momento; o Tipo II, a eficácia operacional ao longo de um período combinado com o auditor. O AICPA não prescreve um período mínimo fixo.",
          "**Escopo:** o relatório SOC 2 de um fornecedor cobre os sistemas do fornecedor, não os seus. Um servidor de LLM local entra no seu próprio escopo de auditoria: controle de acesso, gestão de mudanças e logs viram suas evidências."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "O que uma implantação local muda e o que continua sendo seu trabalho?",
        "items": [
          "**O que pode mudar:** com a inferência em hardware que você controla, prompts e saídas não precisam ir a um fornecedor de modelo separado. Isso pode eliminar, nessa etapa, uma relação de operador (GDPR art. 28), uma transferência a país terceiro e um contrato de associado.",
          "**O que não muda:** base legal, finalidade, minimização, retenção, direitos dos titulares, relatórios de impacto, segurança do host e seu papel na Lei de IA. Históricos de chat, logs e bancos vetoriais podem conter dados pessoais e precisam ser alcançados por pedidos de apagamento e acesso.",
          "**Verifique as bordas:** telemetria, verificação de atualizações, plugins de busca web ou ferramentas, backups na nuvem e observabilidade hospedada podem enviar dados para fora da máquina. Se você expõe o modelo em uma porta de rede (por exemplo ligando a 0.0.0.0), a API não tem autenticação por padrão em muitos ambientes: adicione primeiro autenticação e controles de rede.",
          "**Mantenha registros:** um registro de operações de tratamento (art. 30), um inventário de modelos e versões, logs de acesso e de mudanças e um cronograma de retenção apoiam auditorias em todos os marcos acima."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns de conformidade",
        "items": [
          "**Tratar \"local\" como \"conforme\".** O local de hospedagem é um fator; base legal, segurança e documentação são deveres separados.",
          "**Esquecer o que fica armazenado.** Logs de prompts, históricos e embeddings podem ser dados pessoais, então pedidos de apagamento e acesso precisam alcançá-los.",
          "**Pular a análise de papel na Lei de IA.** Os deveres de fornecedor e implantador diferem; decida por caso de uso e confira as datas alteradas.",
          "**Usar o SOC 2 de um fornecedor como se fosse seu.** Ele cobre os sistemas do fornecedor; sua implantação precisa de controles e evidências próprios.",
          "**Sem processo para violações.** GDPR e HIPAA fixam prazos de notificação; defina papéis e contatos antes de um incidente."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Executar um LLM localmente nos deixa em conformidade com a LGPD ou o GDPR?",
            "a": "Não. Uma implantação local pode retirar um fornecedor de modelo e uma transferência da etapa de inferência, mas você ainda precisa de base legal, medidas de segurança, registros, avaliação de impacto quando cabível e um meio de atender às solicitações dos titulares."
          },
          {
            "q": "O GDPR exige que dados pessoais fiquem na UE?",
            "a": "Não. O GDPR não exige localização de dados. O capítulo V (art. 44 a 50) permite transferências a países terceiros sob condições como decisão de adequação ou garantias adequadas."
          },
          {
            "q": "Desde quando valem agora as regras de alto risco da Lei de IA da UE?",
            "a": "Pelo Regulamento (UE) 2026/1744, as obrigações de alto risco do anexo III valem a partir de 2 de dezembro de 2027 e as do anexo I a partir de 2 de agosto de 2028. As práticas proibidas valem desde 2 de fevereiro de 2025 e as obrigações de IA de uso geral desde 2 de agosto de 2025. Confirme no Jornal Oficial."
          },
          {
            "q": "Uma entidade coberta pela HIPAA pode usar um serviço de IA em nuvem?",
            "a": "A HIPAA não proíbe. Um fornecedor que trata ePHI em seu nome é um associado e é exigido um contrato de associado; se o fornecedor o oferece depende do serviço e do contrato."
          },
          {
            "q": "O SOC 2 é obrigatório por lei?",
            "a": "Não. É um marco de atestação do AICPA. Clientes ou parceiros podem pedir um relatório, mas nenhuma lei o exige."
          },
          {
            "q": "Quais são os prazos de notificação de violações?",
            "a": "GDPR: notificar a autoridade de controle sem demora injustificada e, se possível, em 72 horas (art. 33). HIPAA: notificar os indivíduos afetados no máximo 60 dias após a descoberta. Outras leis, como a LGPD, fixam seus próprios prazos."
          },
          {
            "q": "E se precisarmos de escala em nuvem mas tivermos de atender ao GDPR?",
            "a": "Veja nossa [comparação de GPUs em nuvem na UE](/pt/local-llms/eu-cloud-gpu-gdpr-2026) com provedores e as perguntas de transferência a fazer. Transferências e termos de operador ainda exigem avaliação jurídica."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[RAG corporativo com LLMs locais](/pt/local-llms/corporate-rag-local-llms) -- Governança de documentos.",
          "[Por que empresas usam LLMs locais](/pt/local-llms/why-enterprises-use-local-llms) -- Caso de negócio.",
          "[SOC 2 e ISO 27001: preparação de auditoria para LLMs auto-hospedados](/pt/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- aprofundamento nos Trust Services Criteria e controles Annex A.",
          "[Residência de dados e IA soberana: implantação empresarial de LLM sob GDPR/UE](/pt/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- exposição ao Schrems II e um framework de decisão para implantações multinacionais.",
          "[Guia de licenças de LLM locais para empresas (2026)](/pt/local-llms/local-llm-commercial-license-guide-business) -- condições de licença comercial de Llama, Qwen, Mistral e Gemma, uma questão de compliance distinta mas relacionada a GDPR/HIPAA/SOC2."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Conformidade empresarial com LLMs locais",
      "description": "O que LGPD, GDPR, Lei de IA da UE, HIPAA, PIPL e SOC 2 pedem de um LLM local, com as datas vigentes da Lei de IA. Não é aconselhamento jurídico.",
      "url": "https://www.promptquorum.com/pt/local-llms/enterprise-compliance-local-llms",
      "inLanguage": "pt-BR",
      "datePublished": "2026-04-04",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "dateModified": "2026-12-12"
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Executar um LLM localmente nos deixa em conformidade com a LGPD ou o GDPR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. Uma implantação local pode retirar um fornecedor de modelo e uma transferência da etapa de inferência, mas você ainda precisa de base legal, medidas de segurança, registros, avaliação de impacto quando cabível e um meio de atender às solicitações dos titulares."
          }
        },
        {
          "@type": "Question",
          "name": "O GDPR exige que dados pessoais fiquem na UE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. O GDPR não exige localização de dados. O capítulo V (art. 44 a 50) permite transferências a países terceiros sob condições como decisão de adequação ou garantias adequadas."
          }
        },
        {
          "@type": "Question",
          "name": "Desde quando valem agora as regras de alto risco da Lei de IA da UE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pelo Regulamento (UE) 2026/1744, as obrigações de alto risco do anexo III valem a partir de 2 de dezembro de 2027 e as do anexo I a partir de 2 de agosto de 2028. As práticas proibidas valem desde 2 de fevereiro de 2025 e as obrigações de IA de uso geral desde 2 de agosto de 2025. Confirme no Jornal Oficial."
          }
        },
        {
          "@type": "Question",
          "name": "Uma entidade coberta pela HIPAA pode usar um serviço de IA em nuvem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A HIPAA não proíbe. Um fornecedor que trata ePHI em seu nome é um associado e é exigido um contrato de associado; se o fornecedor o oferece depende do serviço e do contrato."
          }
        },
        {
          "@type": "Question",
          "name": "O SOC 2 é obrigatório por lei?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. É um marco de atestação do AICPA. Clientes ou parceiros podem pedir um relatório, mas nenhuma lei o exige."
          }
        },
        {
          "@type": "Question",
          "name": "Quais são os prazos de notificação de violações?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR: notificar a autoridade de controle sem demora injustificada e, se possível, em 72 horas (art. 33). HIPAA: notificar os indivíduos afetados no máximo 60 dias após a descoberta. Outras leis, como a LGPD, fixam seus próprios prazos."
          }
        },
        {
          "@type": "Question",
          "name": "E se precisarmos de escala em nuvem mas tivermos de atender ao GDPR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Veja nossa [comparação de GPUs em nuvem na UE](/pt/local-llms/eu-cloud-gpu-gdpr-2026) com provedores e as perguntas de transferência a fazer. Transferências e termos de operador ainda exigem avaliação jurídica."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "pt-BR",
      "name": "Conformidade empresarial com LLMs locais",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPR e transferências",
          "description": "O GDPR não exige localização de dados na UE; transferências a países terceiros precisam de base do capítulo V."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA e PHI",
          "description": "A HIPAA exige salvaguardas para ePHI e contratos de associado para fornecedores que a tratam."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 e Lei de IA da UE",
          "description": "SOC 2 é um marco de atestação, e a Lei de IA fixa deveres conforme o papel, com datas alteradas pelo Regulamento (UE) 2026/1744."
        }
      ]
    }
  },
  "de": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "Enterprise Compliance für lokale LLMs: DSGVO, EU-KI-Verordnung, HIPAA und SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-de.webp",
    "seoTitle": "Enterprise Compliance für lokale LLMs",
    "intro": "Diese Seite ordnet die wichtigsten Rechts- und Prüfrahmen ein, die gelten, wenn ein Unternehmen ein LLM auf eigener Hardware betreibt: was jeder Rahmen sagt, was Gesetz und was Leitlinie ist und was sich durch einen lokalen Betrieb ändert. Es sind allgemeine Informationen, keine Rechtsberatung; klären Sie Ihren Fall mit qualifizierter Rechtsberatung und anhand der unten verlinkten Primärquellen.",
    "metaDescription": "Was DSGVO, EU-KI-Verordnung, HIPAA, LGPD, PIPL und SOC 2 von lokalen LLMs verlangen, mit aktuellen Fristen der KI-Verordnung. Keine Rechtsberatung.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Ein LLM auf eigener Hardware zu betreiben, ändert, wer die Daten bei der Inferenz verarbeitet. Das macht einen Betrieb aber nicht von selbst rechtskonform: Rechtsgrundlage, Sicherheitsmaßnahmen, Dokumentation, Betroffenenrechte und Ihre Rolle nach der EU-KI-Verordnung gelten weiter. Diese Seite ist keine Rechtsberatung.**",
    "audience": "Ingenieure und Compliance-Beauftragte, die Local LLMs in Produktionsumgebungen bereitstellen",
    "readTime": "15 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "primaryTerm": "KI-Compliance",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "DSGVO",
        "anchor": "#gdpr"
      },
      {
        "label": "EU-KI-Verordnung",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL und regionale Vorgaben",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "Lokaler Betrieb: was sich ändert",
        "anchor": "#local-deployment"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Häufige Fragen zu Enterprise Compliance",
        "anchor": "#faq"
      },
      {
        "label": "Weiterführende Ressourcen",
        "anchor": "#related-reading"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "Keine Rechtsberatung. Gesetze, Fristen und Leitlinien ändern sich und hängen von Branche, Land und Rolle ab; klären Sie Ihren Fall mit qualifizierter Rechtsberatung und den am Ende genannten Primärquellen.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein LLM auf eigener Hardware kann einen Auftragsverarbeiter und eine Drittlandübermittlung aus dem Inferenzschritt entfernen, doch DSGVO, EU-KI-Verordnung, HIPAA und ähnliche Regeln gelten weiter für Nutzung, Absicherung, Protokollierung und Dokumentation des Systems."
          },
          {
            "type": "plain-terms",
            "text": "Gesetze wie DSGVO und HIPAA regeln, was Sie mit personenbezogenen Daten tun, nicht wo das Modell läuft. Ein lokales Modell heißt: Prompts gehen an einen Server, den Sie kontrollieren, also steht ein externes Unternehmen weniger in der Kette. Sie brauchen trotzdem eine Rechtsgrundlage, Sicherheit, Nachweise und einen Weg, Anfragen von Personen zu beantworten."
          }
        ],
        "items": [
          "**DSGVO (Verordnung (EU) 2016/679):** gilt für die Verarbeitung personenbezogener Daten durch Verantwortliche und Auftragsverarbeiter in der EU und in bestimmten Fällen auch außerhalb (Art. 3). Sie verlangt nicht, dass Daten in der EU bleiben; Kapitel V (Art. 44-50) regelt die Bedingungen für Übermittlungen in Drittländer.",
          "**EU-KI-Verordnung (Verordnung (EU) 2024/1689) in der Fassung der Verordnung (EU) 2026/1744:** Verbote bestimmter Praktiken gelten seit dem 2. Februar 2025, Pflichten für KI-Modelle mit allgemeinem Verwendungszweck seit dem 2. August 2025. Nach der Änderung gelten Hochrisiko-Pflichten nach Anhang III ab dem 2. Dezember 2027 und nach Anhang I ab dem 2. August 2028.",
          "**HIPAA-Sicherheitsregel (45 CFR Part 164, Subpart C):** verpflichtet Covered Entities und Business Associates, elektronische geschützte Gesundheitsinformationen mit administrativen, physischen und technischen Schutzmaßnahmen auf Basis einer Risikoanalyse zu schützen.",
          "**SOC 2** ist ein Prüfbericht des AICPA, kein Gesetz. Kunden können ihn verlangen; kein Gesetz schreibt ihn vor.",
          "**Was ein lokaler Betrieb ändert:** Prompts gehen an ein Modell auf Hardware, die Sie kontrollieren, daher ist für die Inferenz kein separater Modellanbieter beteiligt. Rechtsgrundlage, Sicherheit, Datenschutz-Folgenabschätzungen, Verzeichnisse, Protokollierung und Ihre Rolle nach der KI-Verordnung bleiben Ihre Aufgabe.",
          "**Bußgelder:** Art. 83 Abs. 5 DSGVO sieht für die schwersten Verstöße bis zu 20 Mio. EUR oder 4 % des weltweiten Jahresumsatzes vor (der höhere Betrag). Art. 99 der KI-Verordnung sieht für verbotene Praktiken bis zu 35 Mio. EUR oder 7 % vor."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "Was verlangt die DSGVO von einem LLM-Betrieb?",
        "items": [
          "**Anwendungsbereich (Art. 3):** Die DSGVO gilt für Verantwortliche und Auftragsverarbeiter mit Niederlassung in der EU und in bestimmten Fällen für Anbieter, die Personen in der EU Waren oder Dienstleistungen anbieten oder deren Verhalten beobachten.",
          "**Übermittlungen (Art. 44-50):** Personenbezogene Daten dürfen nur unter den Bedingungen des Kapitels V in ein Drittland übermittelt werden, etwa mit Angemessenheitsbeschluss (Art. 45) oder geeigneten Garantien wie Standardvertragsklauseln (Art. 46). Ob ein Cloud-KI-Dienst eine Übermittlung einschließt, hängt von Anbieter, Region und Zugriffsmöglichkeiten ab.",
          "**Auftragsverarbeitung (Art. 28):** Verarbeitet ein Dienstleister Daten in Ihrem Auftrag, ist ein schriftlicher Vertrag mit bestimmten Inhalten nötig.",
          "**Sicherheit und Risiko (Art. 32, 35):** Sie müssen geeignete technische und organisatorische Maßnahmen treffen und bei voraussichtlich hohem Risiko eine Datenschutz-Folgenabschätzung durchführen.",
          "**Betroffenenrechte (Art. 12-22):** Anfragen zu Auskunft, Löschung und weiteren Rechten sind unverzüglich, spätestens innerhalb eines Monats zu beantworten; die Frist kann bei Bedarf um bis zu zwei weitere Monate verlängert werden (Art. 12 Abs. 3).",
          "**Datenpannen (Art. 33-34):** Melden Sie der Aufsichtsbehörde unverzüglich und möglichst binnen 72 Stunden nach Kenntnis, es sei denn, die Verletzung führt voraussichtlich nicht zu einem Risiko; bei hohem Risiko sind auch die Betroffenen zu benachrichtigen.",
          "**Bußgelder (Art. 83):** bis zu 20 Mio. EUR oder 4 % des weltweiten Jahresumsatzes bei Verstößen etwa gegen Grundsätze, Betroffenenrechte und Übermittlungen; bis zu 10 Mio. EUR oder 2 % bei mehreren anderen Pflichten."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "Was verlangt die EU-KI-Verordnung und ab wann?",
        "items": [
          "**Stand:** Die Verordnung (EU) 2024/1689 ist am 1. August 2024 in Kraft getreten. Verbotene Praktiken (Art. 5) gelten seit dem 2. Februar 2025; Pflichten für KI-Modelle mit allgemeinem Verwendungszweck seit dem 2. August 2025.",
          "**Digital-Omnibus:** Die Verordnung (EU) 2026/1744 ändert die KI-Verordnung. Sie wurde am 24. Juli 2026 im Amtsblatt veröffentlicht (ABl. L, 2026/1744) und ist am 27. Juli 2026 in Kraft getreten. Außerdem ergänzt sie in Art. 5 Verbote für KI-Systeme, die nicht einvernehmliches intimes Material oder Darstellungen sexuellen Kindesmissbrauchs erzeugen oder manipulieren, unter den im Text genannten Voraussetzungen; diese Verbote gelten ab dem 2. Dezember 2026.",
          "**Neue Fristen nach der Änderung:** eigenständige Hochrisiko-Systeme nach Anhang III ab dem 2. Dezember 2027 statt 2. August 2026; in Produkte eingebettete Hochrisiko-Systeme nach Anhang I ab dem 2. August 2028; die Kennzeichnung KI-generierter Inhalte (Art. 50 Abs. 2) für vor dem 2. August 2026 in Verkehr gebrachte Systeme ist auf den 2. Dezember 2026 verschoben.",
          "**Die Rolle entscheidet:** Die meisten Pflichten hängen davon ab, ob Sie Anbieter oder Betreiber sind, und von der Risikoklasse. Wer ein Open-Weight-Modell intern betreibt, ist meist Betreiber; ein eigenes KI-System in Verkehr zu bringen oder ein Hochrisiko-System wesentlich zu verändern, kann Sie zum Anbieter machen (Art. 25). Ordnen Sie jeden Anwendungsfall ein.",
          "**Lokal befreit nicht:** Der Betrieb vor Ort hebt die Pflichten der KI-Verordnung nicht auf. Dokumentation, menschliche Aufsicht und Transparenz hängen am Anwendungsfall, nicht am Hosting-Ort.",
          "**Bußgelder (Art. 99):** bis zu 35 Mio. EUR oder 7 % des weltweiten Jahresumsatzes bei verbotenen Praktiken; bis zu 15 Mio. EUR oder 3 % bei den meisten anderen Pflichten."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "Was verlangt HIPAA, wenn PHI in ein LLM gelangt?",
        "items": [
          "**Wer erfasst ist:** Covered Entities (Krankenversicherungen, Clearingstellen, die meisten Leistungserbringer) und ihre Business Associates (45 CFR 160.103).",
          "**Sicherheitsregel (45 CFR 164.302-164.318):** verlangt administrative, physische und technische Schutzmaßnahmen für elektronische PHI auf Grundlage einer dokumentierten Risikoanalyse (164.308(a)(1)(ii)(A)). Einige Vorgaben sind \"addressable\": Sie müssen sie prüfen und umsetzen, eine gleichwertige Alternative wählen oder begründen, warum nicht.",
          "**Cloud ist nicht verboten:** Laut HHS-Leitfaden zu Cloud Computing ist ein Cloud-Anbieter, der ePHI für eine Covered Entity erstellt, empfängt, speichert oder übermittelt, ein Business Associate und braucht einen Business Associate Agreement (164.502(e), 164.504(e)). Ob ein bestimmter KI-Anbieter für einen bestimmten Dienst einen solchen anbietet, hängt von Anbieter und Vertrag ab.",
          "**Audit Controls (164.312(b)):** Systeme mit ePHI brauchen Mechanismen zur Aufzeichnung und Prüfung von Aktivitäten. Prompt- und Ausgabeprotokolle eines internen LLM, das PHI berührt, gehören in Ihre eigene Risikoanalyse.",
          "**Meldung von Verletzungen (164.400-164.414):** Betroffene sind unverzüglich, spätestens 60 Tage nach Entdeckung zu benachrichtigen. Die Stufen der zivilrechtlichen Strafen stehen in 45 CFR 160.404 und werden an die Inflation angepasst; aktuelle Beträge nennt HHS."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "Was ergänzen LGPD, PIPL und regionale Vorgaben?",
        "items": [
          "**Brasilien, LGPD (Lei 13.709/2018):** durchgesetzt von der ANPD; internationale Übermittlungen sind in Art. 33-36 geregelt; Verwaltungsbußgelder betragen bis zu 2 % des Umsatzes in Brasilien, begrenzt auf 50 Mio. BRL je Verstoß (Art. 52).",
          "**China, PIPL (in Kraft seit 1. November 2021):** die grenzüberschreitende Bereitstellung personenbezogener Daten setzt eine Grundlage wie Sicherheitsbewertung, Zertifizierung oder Standardvertrag voraus (Art. 38); Bußgelder können bis zu 50 Mio. RMB oder 5 % des Vorjahresumsatzes erreichen (Art. 66). Datensicherheitsgesetz und Cybersicherheitsgesetz gelten für viele Einsätze zusätzlich.",
          "**Deutschland und DACH:** Neben DSGVO und Bundesdatenschutzgesetz veröffentlicht das BSI Orientierungshilfen wie IT-Grundschutz und den Kriterienkatalog C5 für Cloud-Dienste. Das sind Leitlinien und Prüfstandards, keine Gesetze; prüfen Sie, ob eine verbindliche Vorgabe für Sie gilt.",
          "**Weitere Rechtsordnungen:** viele Länder haben vergleichbare Datenschutzgesetze, etwa Korea (PIPA), Saudi-Arabien (PDPL) und die VAE (Federal Decree-Law 45/2021). Maßgeblich ist das Recht, das für die Personen gilt, deren Daten Sie verarbeiten."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "Was ist SOC 2 und ist es Pflicht?",
        "items": [
          "**Was es ist:** Ein SOC-2-Bericht ist eine unabhängige Bestätigung eines Wirtschaftsprüfers (CPA) zu Kontrollen entlang der AICPA Trust Services Criteria (Sicherheit, Verfügbarkeit, Verarbeitungsintegrität, Vertraulichkeit, Datenschutz). Er ist kein Gesetz, und keine Behörde stellt ein Zertifikat aus.",
          "**Typ I und Typ II:** Typ I betrachtet die Ausgestaltung der Kontrollen zu einem Stichtag; Typ II die Wirksamkeit über einen mit dem Prüfer vereinbarten Zeitraum. Das AICPA schreibt keinen festen Mindestzeitraum vor.",
          "**Umfang:** Der SOC-2-Bericht eines Anbieters deckt die Systeme des Anbieters ab, nicht Ihre. Ein lokaler LLM-Server liegt in Ihrem eigenen Prüfumfang; Zugriffskontrolle, Änderungsmanagement und Protokollierung werden zu Ihren Nachweisen."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "Was ändert ein lokaler Betrieb und was bleibt Ihre Aufgabe?",
        "items": [
          "**Was sich ändern kann:** Läuft die Inferenz auf Hardware, die Sie kontrollieren, müssen Prompts und Ausgaben nicht an einen separaten Modellanbieter gehen. Das kann für diesen Schritt ein Auftragsverarbeitungsverhältnis (DSGVO Art. 28), eine Drittlandübermittlung und einen Business Associate Agreement entfallen lassen.",
          "**Was sich nicht ändert:** Rechtsgrundlage, Zweckbindung, Datenminimierung, Speicherbegrenzung, Betroffenenrechte, Folgenabschätzungen, Absicherung des Hosts und Ihre Rolle nach der KI-Verordnung. Chatverläufe, Protokolle und Vektorspeicher können personenbezogene Daten enthalten und müssen von Lösch- und Auskunftsanfragen erfasst werden.",
          "**Ränder prüfen:** Telemetrie, Update-Prüfungen, Websuche- oder Tool-Plugins, Cloud-Backups und gehostete Observability können Daten vom Rechner senden. Wenn Sie das Modell an einem Netzwerkport bereitstellen (etwa durch Binden an 0.0.0.0), hat die API in vielen Laufzeitumgebungen standardmäßig keine Authentifizierung: richten Sie zuerst Authentifizierung und Netzwerkkontrollen ein.",
          "**Nachweise führen:** ein Verzeichnis von Verarbeitungstätigkeiten (Art. 30), ein Inventar von Modellen und Versionen, Zugriffs- und Änderungsprotokolle sowie ein Aufbewahrungsplan unterstützen Prüfungen in allen genannten Rahmen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Compliance-Fehler",
        "items": [
          "**\"Lokal\" mit \"konform\" gleichsetzen.** Der Hosting-Ort ist ein Faktor; Rechtsgrundlage, Sicherheit und Dokumentation sind eigene Pflichten.",
          "**Gespeichertes vergessen.** Prompt-Protokolle, Chatverläufe und Embeddings können personenbezogene Daten sein, daher müssen Lösch- und Auskunftsanfragen sie erreichen.",
          "**Rollenanalyse nach der KI-Verordnung überspringen.** Pflichten von Anbieter und Betreiber unterscheiden sich; entscheiden Sie je Anwendungsfall und prüfen Sie die geänderten Fristen.",
          "**Das SOC 2 eines Anbieters als eigenes verwenden.** Es deckt die Systeme des Anbieters ab; Ihr Betrieb braucht eigene Kontrollen und Nachweise.",
          "**Kein Prozess für Datenpannen.** DSGVO und HIPAA setzen Meldefristen; legen Sie Rollen und Kontakte vor einem Vorfall fest."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufige Fragen zu Enterprise Compliance",
        "faqs": [
          {
            "q": "Macht der lokale Betrieb eines LLM uns DSGVO-konform?",
            "a": "Nein. Ein lokaler Betrieb kann für den Inferenzschritt einen Modellanbieter und eine Übermittlung entfallen lassen, doch Sie brauchen weiterhin eine Rechtsgrundlage, Sicherheitsmaßnahmen, Verzeichnisse, wo nötig eine Folgenabschätzung und einen Weg, Anfragen Betroffener zu beantworten."
          },
          {
            "q": "Verlangt die DSGVO, dass personenbezogene Daten in der EU bleiben?",
            "a": "Nein. Die DSGVO verlangt keine Datenlokalisierung. Kapitel V (Art. 44-50) erlaubt Übermittlungen in Drittländer unter Bedingungen wie einem Angemessenheitsbeschluss oder geeigneten Garantien."
          },
          {
            "q": "Ab wann gelten die Hochrisiko-Regeln der EU-KI-Verordnung jetzt?",
            "a": "Nach der Verordnung (EU) 2026/1744 gelten Hochrisiko-Pflichten nach Anhang III ab dem 2. Dezember 2027 und nach Anhang I ab dem 2. August 2028. Verbotene Praktiken gelten seit dem 2. Februar 2025, Pflichten für KI mit allgemeinem Verwendungszweck seit dem 2. August 2025. Prüfen Sie dies am Amtsblatt."
          },
          {
            "q": "Darf eine HIPAA-Covered-Entity einen Cloud-KI-Dienst nutzen?",
            "a": "HIPAA verbietet das nicht. Ein Anbieter, der ePHI in Ihrem Auftrag verarbeitet, ist Business Associate, und ein Business Associate Agreement ist erforderlich; ob ein Anbieter einen anbietet, hängt von Dienst und Vertrag ab."
          },
          {
            "q": "Ist SOC 2 gesetzlich vorgeschrieben?",
            "a": "Nein. Es ist ein Attestierungsrahmen des AICPA. Kunden oder Partner können einen Bericht verlangen, aber kein Gesetz schreibt ihn vor."
          },
          {
            "q": "Welche Meldefristen gelten bei Datenpannen?",
            "a": "DSGVO: Meldung an die Aufsichtsbehörde unverzüglich und möglichst binnen 72 Stunden (Art. 33). HIPAA: Benachrichtigung der Betroffenen spätestens 60 Tage nach Entdeckung. Andere Gesetze setzen eigene Fristen."
          },
          {
            "q": "Was, wenn wir Cloud-Skalierung brauchen, aber die DSGVO einhalten müssen?",
            "a": "Siehe unseren [Vergleich von EU-Cloud-GPUs](/de/local-llms/eu-cloud-gpu-gdpr-2026) mit Anbietern und den Fragen zur Übermittlung. Übermittlungen und Auftragsverarbeitung brauchen weiterhin eine rechtliche Prüfung."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Ressourcen",
        "items": [
          "[Warum Unternehmensorganisationen Local LLMs verwenden](/de/local-llms/why-enterprises-use-local-llms) -- Geschäftsfall.",
          "[On-Prem Air-Gapped Local LLM](/de/local-llms/on-prem-air-gapped-local-llm) -- Maximale Sicherheit für klassifizierte Daten.",
          "[Scaling Local LLMs Enterprise](/de/local-llms/scaling-local-llms-enterprise) -- Produktionsdeployment mit Compliance-Kontrollen.",
          "[Local LLM Security & Privacy Checklist](/de/local-llms/local-llm-security-privacy-checklist) -- Compliance-Überprüfungsschritte.",
          "[SOC 2 & ISO 27001: Audit-Bereitschaft für selbst gehostete LLMs](/de/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- vertiefende Betrachtung der Trust Services Criteria und Annex-A-Kontrollen.",
          "[Datenresidenz & souveräne KI: DSGVO-konforme Enterprise-LLM-Bereitstellung](/de/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- Schrems-II-Risiko und ein Entscheidungsrahmen für multinationale Bereitstellungen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Enterprise Compliance für lokale LLMs",
      "description": "Was DSGVO, EU-KI-Verordnung, HIPAA, LGPD, PIPL und SOC 2 von lokalen LLMs verlangen, mit aktuellen Fristen der KI-Verordnung. Keine Rechtsberatung.",
      "url": "https://www.promptquorum.com/de/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Macht der lokale Betrieb eines LLM uns DSGVO-konform?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Ein lokaler Betrieb kann für den Inferenzschritt einen Modellanbieter und eine Übermittlung entfallen lassen, doch Sie brauchen weiterhin eine Rechtsgrundlage, Sicherheitsmaßnahmen, Verzeichnisse, wo nötig eine Folgenabschätzung und einen Weg, Anfragen Betroffener zu beantworten."
          }
        },
        {
          "@type": "Question",
          "name": "Verlangt die DSGVO, dass personenbezogene Daten in der EU bleiben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Die DSGVO verlangt keine Datenlokalisierung. Kapitel V (Art. 44-50) erlaubt Übermittlungen in Drittländer unter Bedingungen wie einem Angemessenheitsbeschluss oder geeigneten Garantien."
          }
        },
        {
          "@type": "Question",
          "name": "Ab wann gelten die Hochrisiko-Regeln der EU-KI-Verordnung jetzt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nach der Verordnung (EU) 2026/1744 gelten Hochrisiko-Pflichten nach Anhang III ab dem 2. Dezember 2027 und nach Anhang I ab dem 2. August 2028. Verbotene Praktiken gelten seit dem 2. Februar 2025, Pflichten für KI mit allgemeinem Verwendungszweck seit dem 2. August 2025. Prüfen Sie dies am Amtsblatt."
          }
        },
        {
          "@type": "Question",
          "name": "Darf eine HIPAA-Covered-Entity einen Cloud-KI-Dienst nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA verbietet das nicht. Ein Anbieter, der ePHI in Ihrem Auftrag verarbeitet, ist Business Associate, und ein Business Associate Agreement ist erforderlich; ob ein Anbieter einen anbietet, hängt von Dienst und Vertrag ab."
          }
        },
        {
          "@type": "Question",
          "name": "Ist SOC 2 gesetzlich vorgeschrieben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Es ist ein Attestierungsrahmen des AICPA. Kunden oder Partner können einen Bericht verlangen, aber kein Gesetz schreibt ihn vor."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Meldefristen gelten bei Datenpannen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "DSGVO: Meldung an die Aufsichtsbehörde unverzüglich und möglichst binnen 72 Stunden (Art. 33). HIPAA: Benachrichtigung der Betroffenen spätestens 60 Tage nach Entdeckung. Andere Gesetze setzen eigene Fristen."
          }
        },
        {
          "@type": "Question",
          "name": "Was, wenn wir Cloud-Skalierung brauchen, aber die DSGVO einhalten müssen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Siehe unseren [Vergleich von EU-Cloud-GPUs](/de/local-llms/eu-cloud-gpu-gdpr-2026) mit Anbietern und den Fragen zur Übermittlung. Übermittlungen und Auftragsverarbeitung brauchen weiterhin eine rechtliche Prüfung."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Enterprise Compliance für lokale LLMs",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "DSGVO und Übermittlungen",
          "description": "Die DSGVO verlangt keine Datenlokalisierung in der EU; Übermittlungen in Drittländer brauchen eine Grundlage nach Kapitel V."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA und PHI",
          "description": "HIPAA verlangt Schutzmaßnahmen für ePHI und Business Associate Agreements für Anbieter, die sie verarbeiten."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 und EU-KI-Verordnung",
          "description": "SOC 2 ist ein Attestierungsrahmen, und die KI-Verordnung setzt rollenbasierte Pflichten mit durch die Verordnung (EU) 2026/1744 geänderten Fristen."
        }
      ]
    }
  },
  "fr": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "Conformité en entreprise pour les LLM locaux : RGPD, règlement européen sur l'IA, HIPAA et SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-fr.webp",
    "seoTitle": "Conformité entreprise des LLM locaux",
    "intro": "Cette page présente les principaux cadres juridiques et d'audit applicables quand une entreprise exécute un LLM sur son propre matériel : ce que dit chacun, ce qui relève de la loi ou de simples recommandations, et ce que change un déploiement local. Ce sont des informations générales, pas un avis juridique ; vérifiez votre situation avec un conseil qualifié et les sources primaires indiquées ci-dessous.",
    "metaDescription": "Ce que le RGPD, le règlement européen sur l'IA, HIPAA, la LGPD, la PIPL et SOC 2 demandent à un LLM local, avec les dates à jour. Pas un avis juridique.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Exécuter un LLM sur du matériel que vous contrôlez change qui traite les données pendant l'inférence, mais cela ne rend pas à lui seul un déploiement conforme : base légale, mesures de sécurité, documentation, droits des personnes et votre rôle au titre du règlement européen sur l'IA continuent de s'appliquer. Cette page est une information générale, pas un avis juridique.**",
    "audience": "Ingénieurs déploient Local LLMs dans des environnements de production ou d'entreprise",
    "readTime": "12 min de lecture",
    "educationalLevel": "Advanced",
    "primaryTerm": "conformité IA",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "RGPD",
        "anchor": "#gdpr"
      },
      {
        "label": "Règlement européen sur l'IA",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL et règles régionales",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "Déploiement local : ce qui change",
        "anchor": "#local-deployment"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Questions courantes sur la conformité d'entreprise",
        "anchor": "#faq"
      },
      {
        "label": "Lectures associées",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "Pas un avis juridique. Les lois, dates et recommandations évoluent et dépendent de votre secteur, de votre pays et de votre rôle ; vérifiez avec un conseil qualifié et les sources primaires listées à la fin.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Exécuter un LLM sur votre propre matériel peut retirer un sous-traitant et un transfert hors UE de l'étape d'inférence, mais le RGPD, le règlement sur l'IA, HIPAA et des règles similaires s'appliquent toujours à l'usage, à la sécurisation, à la journalisation et à la documentation du système."
          },
          {
            "type": "plain-terms",
            "text": "Des lois comme le RGPD et HIPAA encadrent ce que vous faites des données personnelles, pas l'endroit où tourne le modèle. Un modèle local signifie que les prompts vont vers un serveur que vous contrôlez, donc une entreprise externe de moins dans la chaîne. Il vous faut toujours une base légale, de la sécurité, des registres et un moyen de répondre aux demandes des personnes."
          }
        ],
        "items": [
          "**RGPD (règlement (UE) 2016/679) :** s'applique au traitement de données personnelles par des responsables de traitement et sous-traitants dans l'UE et, dans certains cas, hors de l'UE (art. 3). Il n'impose pas que les données restent dans l'UE ; le chapitre V (art. 44 à 50) fixe les conditions des transferts vers des pays tiers.",
          "**Règlement européen sur l'IA (règlement (UE) 2024/1689), modifié par le règlement (UE) 2026/1744 :** les interdictions de certaines pratiques s'appliquent depuis le 2 février 2025 et les obligations pour les modèles d'IA à usage général depuis le 2 août 2025. Après la modification, les obligations des systèmes à haut risque de l'annexe III s'appliquent à partir du 2 décembre 2027 et celles de l'annexe I à partir du 2 août 2028.",
          "**Règle de sécurité HIPAA (45 CFR Part 164, Subpart C) :** impose aux entités couvertes et à leurs associés de protéger les informations de santé électroniques par des mesures administratives, physiques et techniques fondées sur une analyse de risques.",
          "**SOC 2** est un rapport d'attestation de l'AICPA, pas une loi. Des clients peuvent le demander ; aucune loi ne l'impose.",
          "**Ce que change un déploiement local :** les prompts vont vers un modèle sur du matériel que vous contrôlez, donc aucun fournisseur de modèle distinct n'intervient dans l'inférence. Base légale, sécurité, analyses d'impact, registres, journalisation et votre rôle au titre du règlement sur l'IA restent de votre responsabilité.",
          "**Amendes :** l'art. 83, par. 5 du RGPD prévoit jusqu'à 20 millions EUR ou 4 % du chiffre d'affaires annuel mondial (le montant le plus élevé) pour les infractions les plus graves. L'art. 99 du règlement sur l'IA prévoit jusqu'à 35 millions EUR ou 7 % pour les pratiques interdites."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "Que demande le RGPD à un déploiement de LLM ?",
        "items": [
          "**Champ d'application (art. 3) :** le RGPD s'applique aux responsables de traitement et sous-traitants établis dans l'UE et, dans des cas définis, à ceux qui offrent des biens ou services à des personnes dans l'UE ou suivent leur comportement.",
          "**Transferts (art. 44 à 50) :** des données personnelles ne peuvent être transférées vers un pays tiers que dans les conditions du chapitre V, par exemple une décision d'adéquation (art. 45) ou des garanties appropriées comme les clauses contractuelles types (art. 46). Qu'un service d'IA en nuage implique ou non un transfert dépend du fournisseur, de la région et des personnes pouvant accéder aux données.",
          "**Contrats de sous-traitance (art. 28) :** si un prestataire traite des données personnelles pour votre compte, un contrat écrit comportant des clauses précises est requis.",
          "**Sécurité et risque (art. 32, 35) :** vous devez appliquer des mesures techniques et organisationnelles appropriées et réaliser une analyse d'impact lorsque le traitement est susceptible d'engendrer un risque élevé.",
          "**Droits des personnes (art. 12 à 22) :** vous devez répondre aux demandes d'accès, d'effacement et autres sans retard injustifié et, en tout état de cause, dans un délai d'un mois, prorogeable de deux mois supplémentaires si nécessaire (art. 12, par. 3).",
          "**Violations (art. 33 et 34) :** notifiez l'autorité de contrôle dans les meilleurs délais et, si possible, dans les 72 heures après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque ; informez les personnes si le risque est élevé.",
          "**Amendes (art. 83) :** jusqu'à 20 millions EUR ou 4 % du chiffre d'affaires annuel mondial pour des infractions comme les principes de base, les droits des personnes et les transferts ; jusqu'à 10 millions EUR ou 2 % pour plusieurs autres obligations."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "Que demande le règlement européen sur l'IA, et à partir de quand ?",
        "items": [
          "**Situation :** le règlement (UE) 2024/1689 est entré en vigueur le 1er août 2024. Les pratiques interdites (art. 5) s'appliquent depuis le 2 février 2025 ; les obligations pour les modèles d'IA à usage général depuis le 2 août 2025.",
          "**Omnibus numérique :** le règlement (UE) 2026/1744 modifie le règlement sur l'IA. Il a été publié au Journal officiel le 24 juillet 2026 (JO L, 2026/1744) et est entré en vigueur le 27 juillet 2026. Il ajoute aussi à l'article 5 des interdictions visant les systèmes d'IA qui génèrent ou manipulent des contenus intimes non consentis ou des contenus pédocriminels, dans les conditions prévues par le texte, applicables à partir du 2 décembre 2026.",
          "**Nouvelles dates après la modification :** systèmes à haut risque autonomes de l'annexe III à partir du 2 décembre 2027 au lieu du 2 août 2026 ; systèmes à haut risque intégrés à des produits de l'annexe I à partir du 2 août 2028 ; le marquage des contenus générés par IA (art. 50, par. 2) pour les systèmes mis sur le marché avant le 2 août 2026 est reporté au 2 décembre 2026.",
          "**Le rôle compte :** la plupart des obligations dépendent de votre qualité de fournisseur ou de déployeur et de la classe de risque. Une entreprise qui exécute en interne un modèle à poids ouverts est généralement déployeur, mais mettre sur le marché son propre système d'IA ou modifier substantiellement un système à haut risque peut faire de vous un fournisseur (art. 25). Classez chaque cas d'usage.",
          "**Le local n'exonère pas :** exécuter un modèle sur site ne supprime pas les obligations du règlement sur l'IA. Documentation, contrôle humain et transparence se rattachent au cas d'usage, pas au lieu d'hébergement.",
          "**Amendes (art. 99) :** jusqu'à 35 millions EUR ou 7 % du chiffre d'affaires annuel mondial pour les pratiques interdites ; jusqu'à 15 millions EUR ou 3 % pour la plupart des autres obligations."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "Que demande HIPAA quand des PHI arrivent dans un LLM ?",
        "items": [
          "**Qui est concerné :** les entités couvertes (régimes d'assurance santé, chambres de compensation, la plupart des prestataires de soins) et leurs associés (45 CFR 160.103).",
          "**Règle de sécurité (45 CFR 164.302 à 164.318) :** exige des mesures administratives, physiques et techniques pour les ePHI, fondées sur une analyse de risques documentée (164.308(a)(1)(ii)(A)). Certaines spécifications sont « addressable » : vous devez les évaluer et les mettre en oeuvre, ou retenir une alternative équivalente, ou documenter pourquoi pas.",
          "**Le nuage n'est pas interdit :** selon le guide du HHS sur l'informatique en nuage, un fournisseur qui crée, reçoit, conserve ou transmet des ePHI pour une entité couverte est un associé et requiert un contrat d'associé (164.502(e), 164.504(e)). Qu'un fournisseur d'IA en propose un pour un service donné dépend du fournisseur et du contrat.",
          "**Contrôles d'audit (164.312(b)) :** les systèmes qui détiennent ou utilisent des ePHI doivent permettre d'enregistrer et d'examiner l'activité. Les journaux de prompts et de sorties d'un LLM interne touchant des PHI relèvent de votre propre analyse de risques.",
          "**Notification des violations (164.400 à 164.414) :** les personnes concernées doivent être informées sans retard déraisonnable et au plus tard 60 jours après la découverte. Les niveaux de sanctions civiles figurent à 45 CFR 160.404 et sont ajustés à l'inflation ; consultez le HHS pour les montants actuels."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "Qu'ajoutent la LGPD, la PIPL et les règles régionales ?",
        "items": [
          "**Brésil, LGPD (Lei 13.709/2018) :** appliquée par l'ANPD ; les transferts internationaux sont régis par les art. 33 à 36 ; les sanctions administratives vont jusqu'à 2 % du chiffre d'affaires au Brésil, plafonnées à 50 millions BRL par infraction (art. 52).",
          "**Chine, PIPL (en vigueur depuis le 1er novembre 2021) :** la fourniture transfrontalière de données personnelles requiert une base telle qu'une évaluation de sécurité, une certification ou un contrat type (art. 38) ; les amendes peuvent atteindre 50 millions RMB ou 5 % du chiffre d'affaires de l'année précédente (art. 66). La loi sur la sécurité des données et la loi sur la cybersécurité s'appliquent aussi à de nombreux déploiements.",
          "**France :** la CNIL publie des recommandations sur l'IA et les données personnelles, notamment pour les données professionnelles sensibles (financières, médicales, juridiques). Ce sont des recommandations, pas des lois ; vérifiez si une règle contraignante s'applique à vous.",
          "**Autres juridictions :** de nombreux pays ont des lois comparables de protection des données, par exemple la Corée (PIPA), l'Arabie saoudite (PDPL) et les Émirats (Federal Decree-Law 45/2021). Le droit pertinent est celui qui s'applique aux personnes dont vous traitez les données."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "Qu'est-ce que SOC 2 et est-ce obligatoire ?",
        "items": [
          "**Ce que c'est :** un rapport SOC 2 est une attestation indépendante d'un expert-comptable (CPA) sur des contrôles liés aux critères Trust Services de l'AICPA (sécurité, disponibilité, intégrité du traitement, confidentialité, vie privée). Ce n'est pas une loi et aucun régulateur ne délivre de certificat.",
          "**Type I et Type II :** le Type I couvre la conception des contrôles à une date donnée ; le Type II leur efficacité opérationnelle sur une période convenue avec l'auditeur. L'AICPA ne prescrit pas de durée minimale fixe.",
          "**Périmètre :** le rapport SOC 2 d'un fournisseur couvre les systèmes du fournisseur, pas les vôtres. Un serveur LLM local est dans votre propre périmètre d'audit : contrôle d'accès, gestion des changements et journalisation deviennent vos preuves."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "Que change un déploiement local, et que reste-t-il à votre charge ?",
        "items": [
          "**Ce qui peut changer :** avec une inférence sur du matériel que vous contrôlez, prompts et sorties n'ont pas à aller chez un fournisseur de modèle distinct. Cela peut supprimer, pour cette étape, une relation de sous-traitance (RGPD art. 28), un transfert vers un pays tiers et un contrat d'associé.",
          "**Ce qui ne change pas :** base légale, limitation des finalités, minimisation, durée de conservation, droits des personnes, analyses d'impact, sécurité de l'hôte et votre rôle au titre du règlement sur l'IA. Historiques de discussion, journaux et bases vectorielles peuvent contenir des données personnelles et doivent être couverts par les demandes d'effacement et d'accès.",
          "**Vérifiez les bords :** télémétrie, vérification des mises à jour, plugins de recherche web ou d'outils, sauvegardes en nuage et observabilité hébergée peuvent envoyer des données hors de la machine. Si vous exposez le modèle sur un port réseau (par exemple en le liant à 0.0.0.0), l'API n'a par défaut aucune authentification dans de nombreux environnements : mettez d'abord en place authentification et contrôles réseau.",
          "**Tenez des registres :** un registre des traitements (art. 30), un inventaire des modèles et versions, des journaux d'accès et de modification et un calendrier de conservation facilitent les audits dans tous les cadres ci-dessus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs de conformité fréquentes",
        "items": [
          "**Confondre « local » et « conforme ».** Le lieu d'hébergement est un facteur ; base légale, sécurité et documentation sont des obligations distinctes.",
          "**Oublier ce qui est stocké.** Journaux de prompts, historiques et embeddings peuvent être des données personnelles : les demandes d'effacement et d'accès doivent les atteindre.",
          "**Sauter l'analyse du rôle au titre du règlement sur l'IA.** Les obligations du fournisseur et du déployeur diffèrent ; décidez par cas d'usage et revérifiez les dates modifiées.",
          "**Réutiliser le SOC 2 d'un fournisseur comme le vôtre.** Il couvre les systèmes du fournisseur ; votre déploiement exige ses propres contrôles et preuves.",
          "**Pas de processus en cas de violation.** Le RGPD et HIPAA fixent des délais de notification ; définissez rôles et contacts avant un incident."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions courantes sur la conformité d'entreprise",
        "faqs": [
          {
            "q": "Exécuter un LLM en local nous rend-il conformes au RGPD ?",
            "a": "Non. Un déploiement local peut retirer un fournisseur de modèle et un transfert de l'étape d'inférence, mais il faut toujours une base légale, des mesures de sécurité, des registres, une analyse d'impact si nécessaire et un moyen de répondre aux demandes des personnes."
          },
          {
            "q": "Le RGPD exige-t-il que les données personnelles restent dans l'UE ?",
            "a": "Non. Le RGPD n'impose pas de localisation des données. Le chapitre V (art. 44 à 50) autorise les transferts vers des pays tiers sous conditions, comme une décision d'adéquation ou des garanties appropriées."
          },
          {
            "q": "À partir de quand les règles à haut risque du règlement européen sur l'IA s'appliquent-elles ?",
            "a": "Selon le règlement (UE) 2026/1744, les obligations à haut risque de l'annexe III s'appliquent à partir du 2 décembre 2027 et celles de l'annexe I à partir du 2 août 2028. Les pratiques interdites s'appliquent depuis le 2 février 2025 et les obligations pour l'IA à usage général depuis le 2 août 2025. Vérifiez sur le Journal officiel."
          },
          {
            "q": "Une entité couverte par HIPAA peut-elle utiliser un service d'IA en nuage ?",
            "a": "HIPAA ne l'interdit pas. Un fournisseur qui traite des ePHI pour votre compte est un associé et un contrat d'associé est requis ; qu'un fournisseur en propose un dépend du service et du contrat."
          },
          {
            "q": "SOC 2 est-il obligatoire par la loi ?",
            "a": "Non. C'est un cadre d'attestation de l'AICPA. Des clients ou partenaires peuvent demander un rapport, mais aucune loi ne l'impose."
          },
          {
            "q": "Quels sont les délais de notification des violations ?",
            "a": "RGPD : notifier l'autorité de contrôle dans les meilleurs délais et si possible sous 72 heures (art. 33). HIPAA : informer les personnes concernées au plus tard 60 jours après la découverte. D'autres lois fixent leurs propres délais."
          },
          {
            "q": "Et si nous avons besoin d'échelle en nuage tout en respectant le RGPD ?",
            "a": "Consultez notre [comparatif des GPU en nuage dans l'UE](/fr/local-llms/eu-cloud-gpu-gdpr-2026) pour les fournisseurs et les questions de transfert à poser. Transferts et clauses de sous-traitance exigent toujours une analyse juridique."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures connexes",
        "items": [
          "[Pourquoi les entreprises utilisent les Local LLMs](/fr/local-llms/why-enterprises-use-local-llms) -- Cas d'usage commercial.",
          "[Local LLM Air-Gappé On-Prem](/fr/local-llms/on-prem-air-gapped-local-llm) -- Sécurité maximale pour données classifiées.",
          "[Mise à l'échelle des Local LLMs Entreprise](/fr/local-llms/scaling-local-llms-enterprise) -- Déploiement en production avec contrôles de conformité.",
          "[Liste de contrôle Sécurité & Confidentialité Local LLM](/fr/local-llms/local-llm-security-privacy-checklist) -- Étapes de vérification de conformité.",
          "[SOC 2 et ISO 27001 : préparer un déploiement de LLM auto-hébergé](/fr/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- approfondissement des Trust Services Criteria et des contrôles Annex A.",
          "[Résidence des données et IA souveraine : déploiement de LLM d'entreprise sous RGPD/UE](/fr/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- exposition Schrems II et cadre de décision pour les déploiements multinationaux."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Conformité entreprise des LLM locaux",
      "description": "Ce que le RGPD, le règlement européen sur l'IA, HIPAA, la LGPD, la PIPL et SOC 2 demandent à un LLM local, avec les dates à jour. Pas un avis juridique.",
      "url": "https://www.promptquorum.com/fr/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Exécuter un LLM en local nous rend-il conformes au RGPD ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. Un déploiement local peut retirer un fournisseur de modèle et un transfert de l'étape d'inférence, mais il faut toujours une base légale, des mesures de sécurité, des registres, une analyse d'impact si nécessaire et un moyen de répondre aux demandes des personnes."
          }
        },
        {
          "@type": "Question",
          "name": "Le RGPD exige-t-il que les données personnelles restent dans l'UE ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. Le RGPD n'impose pas de localisation des données. Le chapitre V (art. 44 à 50) autorise les transferts vers des pays tiers sous conditions, comme une décision d'adéquation ou des garanties appropriées."
          }
        },
        {
          "@type": "Question",
          "name": "À partir de quand les règles à haut risque du règlement européen sur l'IA s'appliquent-elles ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Selon le règlement (UE) 2026/1744, les obligations à haut risque de l'annexe III s'appliquent à partir du 2 décembre 2027 et celles de l'annexe I à partir du 2 août 2028. Les pratiques interdites s'appliquent depuis le 2 février 2025 et les obligations pour l'IA à usage général depuis le 2 août 2025. Vérifiez sur le Journal officiel."
          }
        },
        {
          "@type": "Question",
          "name": "Une entité couverte par HIPAA peut-elle utiliser un service d'IA en nuage ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA ne l'interdit pas. Un fournisseur qui traite des ePHI pour votre compte est un associé et un contrat d'associé est requis ; qu'un fournisseur en propose un dépend du service et du contrat."
          }
        },
        {
          "@type": "Question",
          "name": "SOC 2 est-il obligatoire par la loi ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. C'est un cadre d'attestation de l'AICPA. Des clients ou partenaires peuvent demander un rapport, mais aucune loi ne l'impose."
          }
        },
        {
          "@type": "Question",
          "name": "Quels sont les délais de notification des violations ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "RGPD : notifier l'autorité de contrôle dans les meilleurs délais et si possible sous 72 heures (art. 33). HIPAA : informer les personnes concernées au plus tard 60 jours après la découverte. D'autres lois fixent leurs propres délais."
          }
        },
        {
          "@type": "Question",
          "name": "Et si nous avons besoin d'échelle en nuage tout en respectant le RGPD ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consultez notre [comparatif des GPU en nuage dans l'UE](/fr/local-llms/eu-cloud-gpu-gdpr-2026) pour les fournisseurs et les questions de transfert à poser. Transferts et clauses de sous-traitance exigent toujours une analyse juridique."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Conformité entreprise des LLM locaux",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "RGPD et transferts",
          "description": "Le RGPD n'impose pas de localisation des données dans l'UE ; les transferts vers des pays tiers exigent une base du chapitre V."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA et PHI",
          "description": "HIPAA exige des mesures de protection des ePHI et des contrats d'associé pour les prestataires qui les traitent."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 et règlement européen sur l'IA",
          "description": "SOC 2 est un cadre d'attestation, et le règlement sur l'IA fixe des obligations selon le rôle, avec des dates modifiées par le règlement (UE) 2026/1744."
        }
      ]
    }
  },
  "ja": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "ローカルLLMのエンタープライズ・コンプライアンス:GDPR、EU AI法、HIPAA、SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-ja.webp",
    "seoTitle": "ローカルLLMのコンプライアンス",
    "intro": "自社ハードウェアでLLMを動かす企業に関わる主な法的枠組みと監査枠組みを整理します。各枠組みの内容、法律とガイドラインの区別、ローカル運用で何が変わるかを扱います。一般的な情報であり法的助言ではありません。個別の状況は専門家と、下記の一次情報で確認してください。",
    "metaDescription": "GDPR、EU AI法、HIPAA、LGPD、PIPL、SOC 2がローカルLLMに求めること。EU AI法の最新日程付き。法的助言ではありません。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**自社で管理するハードウェアでLLMを動かすと、推論時にデータを処理する主体は変わりますが、それだけで適合が成立するわけではありません。適法性の根拠、安全管理措置、文書化、本人の権利、EU AI法上の立場は引き続き問われます。本ページは一般的な情報であり、法的助言ではありません。**",
    "audience": "エンタープライズLocal LLMs本番環境を展開するエンジニア",
    "readTime": "13分で読める",
    "educationalLevel": "Advanced",
    "primaryTerm": "AIコンプライアンス",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "EU AI法",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD、PIPL、地域別の規則",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "ローカル運用で何が変わるか",
        "anchor": "#local-deployment"
      },
      {
        "label": "よくある誤り",
        "anchor": "#common-mistakes"
      },
      {
        "label": "エンタープライズコンプライアンスについてよくある質問",
        "anchor": "#faq"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "法的助言ではありません。法令、日程、ガイドラインは変わり、業種・国・立場によって異なります。末尾の一次情報と専門家で確認してください。",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "自社ハードウェアでLLMを動かすと、推論の段階から外部の処理者や越境移転を外せる場合がありますが、GDPR、EU AI法、HIPAAなどの規制は、システムの利用、保護、ログ記録、文書化に引き続き適用されます。"
          },
          {
            "type": "plain-terms",
            "text": "GDPRやHIPAAなどの法律が規制するのは、個人データをどう扱うかであり、モデルがどこで動くかではありません。ローカルモデルではプロンプトが自社管理のサーバーに送られるため、連鎖に入る外部企業が1社減ります。それでも、適法性の根拠、セキュリティ、記録、本人からの請求への対応手段は必要です。"
          }
        ],
        "items": [
          "**GDPR(規則(EU)2016/679):** EU域内の管理者・処理者による個人データの処理に適用され、場合によっては域外にも及びます(第3条)。データをEU内にとどめることは求めておらず、第5章(第44〜50条)が第三国への移転の条件を定めています。",
          "**EU AI法(規則(EU)2024/1689)、規則(EU)2026/1744による改正後:** 特定の行為の禁止は2025年2月2日から、汎用AIモデルの義務は2025年8月2日から適用されています。改正後、附属書IIIの高リスク義務は2027年12月2日から、附属書Iは2028年8月2日から適用されます。",
          "**HIPAAセキュリティ規則(45 CFR Part 164 Subpart C):** 対象事業体とビジネスアソシエイトに、リスク分析に基づく管理的・物理的・技術的保護措置で電子的な保護対象医療情報を守ることを求めます。",
          "**SOC 2** はAICPAの保証報告書であり、法律ではありません。顧客が提出を求めることはありますが、法令上の義務ではありません。",
          "**ローカル運用で変わること:** プロンプトは自社管理のハードウェア上のモデルに送られるため、推論に別のモデル提供者は関与しません。適法性の根拠、セキュリティ、DPIA、記録、ログ、AI法上の立場は引き続き自社の責任です。",
          "**制裁金:** GDPR第83条5項は、最も重大な違反について最大2,000万ユーロまたは全世界年間売上高の4%(いずれか高い方)を認めています。AI法第99条は、禁止行為について最大3,500万ユーロまたは7%を認めています。"
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "GDPRはLLM運用に何を求めますか?",
        "items": [
          "**適用範囲(第3条):** GDPRはEU域内に拠点を持つ管理者・処理者に適用され、定められた場合には、EU域内の人に商品・サービスを提供する者や行動を監視する者にも適用されます。",
          "**移転(第44〜50条):** 個人データを第三国へ移転できるのは第5章の条件を満たす場合のみで、十分性認定(第45条)や標準契約条項などの適切な保護措置(第46条)があります。クラウドAIサービスが移転に当たるかどうかは、提供者、リージョン、データにアクセスできる主体によります。",
          "**処理者との契約(第28条):** ベンダーが自社に代わって個人データを処理する場合、所定の内容を含む書面契約が必要です。",
          "**安全管理とリスク(第32条、第35条):** 適切な技術的・組織的措置を講じ、高いリスクが生じうる処理ではデータ保護影響評価を行う必要があります。",
          "**本人の権利(第12〜22条):** アクセス、消去などの請求には不当な遅滞なく、遅くとも1か月以内に対応します。必要な場合はさらに2か月延長できます(第12条3項)。",
          "**侵害(第33〜34条):** 侵害を認識してから不当な遅滞なく、可能であれば72時間以内に監督機関へ通知します。リスクが生じる可能性が低い場合は除きます。リスクが高い場合は本人にも通知します。",
          "**制裁金(第83条):** 基本原則、本人の権利、移転などの違反は最大2,000万ユーロまたは全世界年間売上高の4%、他の複数の義務は最大1,000万ユーロまたは2%です。"
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "EU AI法は何を求め、いつから適用されますか?",
        "items": [
          "**現状:** 規則(EU)2024/1689は2024年8月1日に発効しました。禁止行為(第5条)は2025年2月2日から、汎用AIモデルの義務は2025年8月2日から適用されています。",
          "**デジタル・オムニバス:** 規則(EU)2026/1744がAI法を改正しました。2026年7月24日に官報(OJ L, 2026/1744)に掲載され、2026年7月27日に発効しています。あわせて第5条に、同意のない性的な画像などや児童性的虐待コンテンツを生成・加工するAIシステムに関する禁止が、本文の定める条件のもとで追加され、2026年12月2日から適用されます。",
          "**改正後の新しい日程:** 附属書IIIの単独の高リスクシステムは2026年8月2日ではなく2027年12月2日から、附属書Iの製品組込み型は2028年8月2日から。2026年8月2日より前に市場に投入されたシステムのAI生成コンテンツの表示(第50条2項)は2026年12月2日に延期されました。",
          "**立場が重要:** 義務の多くは、提供者か導入者か、そしてリスク区分によって決まります。オープンウェイトのモデルを社内で動かす企業は通常は導入者ですが、自社のAIシステムを市場に出す、または高リスクシステムを大きく変更すると提供者になる場合があります(第25条)。ユースケースごとに分類してください。",
          "**ローカルでも免除されません:** オンプレミスで動かしてもAI法上の義務はなくなりません。文書化、人間による監督、透明性は、ホスティング場所ではなくユースケースに付随します。",
          "**制裁金(第99条):** 禁止行為は最大3,500万ユーロまたは全世界年間売上高の7%、その他の大半の義務は最大1,500万ユーロまたは3%です。"
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "PHIがLLMに入る場合、HIPAAは何を求めますか?",
        "items": [
          "**対象者:** 対象事業体(医療保険、クリアリングハウス、大半の医療提供者)とそのビジネスアソシエイト(45 CFR 160.103)。",
          "**セキュリティ規則(45 CFR 164.302〜164.318):** 文書化したリスク分析(164.308(a)(1)(ii)(A))に基づき、ePHIに管理的・物理的・技術的保護措置を求めます。一部の仕様は「addressable」で、評価した上で実装するか、同等の代替策を採るか、採らない理由を文書化します。",
          "**クラウドは禁止されていません:** HHSのクラウド・コンピューティングに関するガイダンスによれば、対象事業体のためにePHIを作成・受領・保管・送信するクラウド事業者はビジネスアソシエイトであり、BAAが必要です(164.502(e)、164.504(e))。特定のAIベンダーが特定のサービスでBAAを提供するかは、ベンダーと契約によります。",
          "**監査管理(164.312(b)):** ePHIを保持・使用するシステムには、活動を記録・検査する仕組みが必要です。PHIに触れる社内LLMのプロンプトと出力のログは、自社のリスク分析の対象です。",
          "**侵害通知(164.400〜164.414):** 影響を受けた個人へ、不当な遅滞なく、発見から遅くとも60日以内に通知します。民事制裁金の区分は45 CFR 160.404にあり、インフレ調整されます。現在の金額はHHSで確認してください。"
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "LGPD、PIPL、各地域の規則は何を加えますか?",
        "items": [
          "**ブラジル LGPD(Lei 13.709/2018):** ANPDが執行し、国際移転は第33〜36条で規律されます。行政制裁金はブラジルでの売上の最大2%、1違反あたり5,000万BRLが上限です(第52条)。",
          "**中国 PIPL(2021年11月1日施行):** 個人情報の越境提供には、安全評価、認証、標準契約などの根拠が必要です(第38条)。制裁金は最大5,000万RMBまたは前年度売上高の5%に達しえます(第66条)。データ安全法やサイバーセキュリティ法も多くの運用に適用されます。",
          "**日本:** 個人情報保護法(個人情報保護委員会が所管)が適用されます。経済産業省・総務省の「AI事業者ガイドライン」は法的拘束力のないガイドラインです。ガイドラインは法律ではないため、拘束力のある規則が自社に適用されるかを確認してください。",
          "**その他の法域:** 韓国(PIPA)、サウジアラビア(PDPL)、UAE(連邦法令2021年第45号)など、多くの国に同様のデータ保護法があります。処理対象の人々に適用される法が基準です。"
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "SOC 2とは何か、義務ですか?",
        "items": [
          "**位置づけ:** SOC 2報告書は、AICPAのトラストサービス規準(セキュリティ、可用性、処理のインテグリティ、機密保持、プライバシー)に関する統制について、公認会計士が行う独立した保証です。法律ではなく、規制当局が証明書を発行するものでもありません。",
          "**Type IとType II:** Type Iは特定時点での統制の設計、Type IIは監査人と合意した期間にわたる運用の有効性を対象にします。AICPAは固定の最低期間を定めていません。",
          "**範囲:** ベンダーのSOC 2報告書はベンダーのシステムを対象とし、自社のシステムは含みません。ローカルのLLMサーバーは自社の監査範囲に入り、アクセス管理、変更管理、ログが自社の証跡になります。"
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "ローカル運用で何が変わり、何が自社の責任のままですか?",
        "items": [
          "**変わりうること:** 推論を自社管理のハードウェアで行えば、プロンプトと出力を別のモデル提供者へ送る必要はありません。その段階について、処理者関係(GDPR第28条)、第三国移転、BAAが不要になる場合があります。",
          "**変わらないこと:** 適法性の根拠、目的の限定、データ最小化、保存期間、本人の権利、影響評価、ホストの安全管理、AI法上の立場。チャット履歴、ログ、ベクトルストアには個人データが含まれうるため、消去・アクセス請求の対象にする必要があります。",
          "**境界を確認:** テレメトリ、更新確認、Web検索やツールのプラグイン、クラウドバックアップ、ホスト型の可観測性ツールは、データをマシンの外へ送ることがあります。モデルをネットワークポートで公開する場合(例:0.0.0.0へのバインド)、多くの実行環境ではAPIに既定で認証がありません。先に認証とネットワーク制御を設定してください。",
          "**記録を残す:** 処理活動の記録(第30条)、モデルとバージョンの一覧、アクセスと変更のログ、保存期間の計画は、上記すべての枠組みでの監査に役立ちます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるコンプライアンスの誤り",
        "items": [
          "**「ローカル」を「適合」と同一視する。** ホスティング場所は要素の一つであり、適法性の根拠、セキュリティ、文書化は別の義務です。",
          "**保存されるものを忘れる。** プロンプトのログ、チャット履歴、埋め込みは個人データになりえるため、消去・アクセス請求が届く必要があります。",
          "**AI法上の立場の分析を省く。** 提供者と導入者の義務は異なります。ユースケースごとに判断し、改正後の日程を確認してください。",
          "**ベンダーのSOC 2を自社のものとして使う。** ベンダーのシステムを対象としており、自社の運用には自社の統制と証跡が必要です。",
          "**侵害対応の手順がない。** GDPRとHIPAAには通知期限があります。事前に担当と連絡先を決めてください。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "エンタープライズコンプライアンスについてよくある質問",
        "faqs": [
          {
            "q": "LLMをローカルで動かせばGDPRに適合しますか?",
            "a": "いいえ。ローカル運用で推論の段階からモデル提供者と移転を外せる場合はありますが、適法性の根拠、安全管理措置、記録、必要な場合の影響評価、本人からの請求への対応手段は引き続き必要です。"
          },
          {
            "q": "GDPRは個人データをEU内にとどめることを求めますか?",
            "a": "いいえ。GDPRはデータのローカライズを求めていません。第5章(第44〜50条)は、十分性認定や適切な保護措置などの条件の下で第三国への移転を認めています。"
          },
          {
            "q": "EU AI法の高リスク規則は現在いつから適用されますか?",
            "a": "規則(EU)2026/1744により、附属書IIIの高リスク義務は2027年12月2日から、附属書Iは2028年8月2日から適用されます。禁止行為は2025年2月2日から、汎用AIの義務は2025年8月2日から適用されています。官報で確認してください。"
          },
          {
            "q": "HIPAAの対象事業体はクラウドAIサービスを使えますか?",
            "a": "HIPAAは禁止していません。自社に代わってePHIを扱うベンダーはビジネスアソシエイトであり、BAAが必要です。ベンダーがBAAを提供するかは、サービスと契約によります。"
          },
          {
            "q": "SOC 2は法律で義務付けられていますか?",
            "a": "いいえ。AICPAの保証の枠組みです。顧客やパートナーが報告書を求めることはありますが、法律上の義務ではありません。"
          },
          {
            "q": "侵害通知の期限は?",
            "a": "GDPR:不当な遅滞なく、可能であれば72時間以内に監督機関へ通知(第33条)。HIPAA:発見から遅くとも60日以内に影響を受けた個人へ通知。他の法律はそれぞれ独自の期限を定めています。"
          },
          {
            "q": "クラウドの規模が必要だが、GDPRも満たす必要がある場合は?",
            "a": "[EUクラウドGPU比較](/ja/local-llms/eu-cloud-gpu-gdpr-2026)で、提供者と確認すべき移転上の論点を参照してください。移転や処理者条項には、引き続き法的な評価が必要です。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[エンタープライズがLocal LLMを使用する理由](/ja/local-llms/why-enterprises-use-local-llms) -- ビジネスケース。",
          "[On-Prem Air-Gapped Local LLM](/ja/local-llms/on-prem-air-gapped-local-llm) -- 機密データの最大セキュリティ。",
          "[Scaling Local LLMs Enterprise](/ja/local-llms/scaling-local-llms-enterprise) -- コンプライアンスコントロール付き本番展開。",
          "[Local LLM Security & Privacy Checklist](/ja/local-llms/local-llm-security-privacy-checklist) -- コンプライアンス確認ステップ。",
          "[セルフホストLLMのSOC 2・ISO 27001監査対応ガイド](/ja/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- Trust Services CriteriaとAnnex A統制を深掘り。",
          "[データレジデンシーと主権AI:EU/GDPR企業向けLLM導入ガイド](/ja/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- Schrems IIリスクと多国籍展開の意思決定フレームワーク。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "ソース",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ローカルLLMのコンプライアンス",
      "description": "GDPR、EU AI法、HIPAA、LGPD、PIPL、SOC 2がローカルLLMに求めること。EU AI法の最新日程付き。法的助言ではありません。",
      "url": "https://www.promptquorum.com/ja/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "LLMをローカルで動かせばGDPRに適合しますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。ローカル運用で推論の段階からモデル提供者と移転を外せる場合はありますが、適法性の根拠、安全管理措置、記録、必要な場合の影響評価、本人からの請求への対応手段は引き続き必要です。"
          }
        },
        {
          "@type": "Question",
          "name": "GDPRは個人データをEU内にとどめることを求めますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。GDPRはデータのローカライズを求めていません。第5章(第44〜50条)は、十分性認定や適切な保護措置などの条件の下で第三国への移転を認めています。"
          }
        },
        {
          "@type": "Question",
          "name": "EU AI法の高リスク規則は現在いつから適用されますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "規則(EU)2026/1744により、附属書IIIの高リスク義務は2027年12月2日から、附属書Iは2028年8月2日から適用されます。禁止行為は2025年2月2日から、汎用AIの義務は2025年8月2日から適用されています。官報で確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "HIPAAの対象事業体はクラウドAIサービスを使えますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAAは禁止していません。自社に代わってePHIを扱うベンダーはビジネスアソシエイトであり、BAAが必要です。ベンダーがBAAを提供するかは、サービスと契約によります。"
          }
        },
        {
          "@type": "Question",
          "name": "SOC 2は法律で義務付けられていますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。AICPAの保証の枠組みです。顧客やパートナーが報告書を求めることはありますが、法律上の義務ではありません。"
          }
        },
        {
          "@type": "Question",
          "name": "侵害通知の期限は?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR:不当な遅滞なく、可能であれば72時間以内に監督機関へ通知(第33条)。HIPAA:発見から遅くとも60日以内に影響を受けた個人へ通知。他の法律はそれぞれ独自の期限を定めています。"
          }
        },
        {
          "@type": "Question",
          "name": "クラウドの規模が必要だが、GDPRも満たす必要がある場合は?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "[EUクラウドGPU比較](/ja/local-llms/eu-cloud-gpu-gdpr-2026)で、提供者と確認すべき移転上の論点を参照してください。移転や処理者条項には、引き続き法的な評価が必要です。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "ローカルLLMのコンプライアンス",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPRと移転",
          "description": "GDPRはEU内へのデータのローカライズを求めておらず、第三国への移転には第5章の根拠が必要です。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAAとPHI",
          "description": "HIPAAはePHIの保護措置と、それを扱うベンダーとのBAAを求めます。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2とEU AI法",
          "description": "SOC 2は保証の枠組みであり、AI法は立場に応じた義務を定め、日程は規則(EU)2026/1744で改正されました。"
        }
      ]
    }
  },
  "zh": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "Enterprise",
    "title": "本地大模型的企业合规:GDPR、欧盟《人工智能法》、HIPAA 与 SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-zh.webp",
    "seoTitle": "本地大模型企业合规指南",
    "intro": "本文梳理企业在自有硬件上运行大模型时涉及的主要法律与审计框架:各自的内容、哪些是法律、哪些只是指引,以及本地部署带来的变化。以下为一般性信息,不构成法律意见;请结合您的具体情况,咨询合格的法律专业人士并核对下方一手来源。",
    "metaDescription": "GDPR、欧盟《人工智能法》、HIPAA、LGPD、PIPL 与 SOC 2 对本地大模型部署的要求,含最新适用日期。不构成法律意见。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**在自己掌控的硬件上运行大模型,会改变推理阶段由谁处理数据,但这本身并不会使部署自动合规:处理的法律依据、安全措施、文档记录、个人权利以及您在欧盟《人工智能法》下的角色仍然适用。本文为一般性信息,不构成法律意见。**",
    "audience": "在生产或企业环境中部署 Local LLMs 的工程师",
    "readTime": "阅读约13分钟",
    "educationalLevel": "Advanced",
    "primaryTerm": "AI 合规",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "欧盟《人工智能法》",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD、PIPL 与各地规则",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "本地部署:有何变化",
        "anchor": "#local-deployment"
      },
      {
        "label": "常见误区",
        "anchor": "#common-mistakes"
      },
      {
        "label": "关于企业合规的常见问题",
        "anchor": "#faq"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "不构成法律意见。法律、日期和指引会变化,并取决于您的行业、国家和角色;请咨询合格的法律专业人士,并核对文末列出的一手来源。",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "在自有硬件上运行大模型,可以把外部处理者和跨境传输从推理环节中去掉,但 GDPR、欧盟《人工智能法》、HIPAA 等规则仍然适用于系统的使用、保护、日志与文档。"
          },
          {
            "type": "plain-terms",
            "text": "GDPR 和 HIPAA 这类法律规范的是您如何处理个人数据,而不是模型在哪里运行。本地模型意味着提示词发往您自己控制的服务器,链条中少了一家外部公司。您仍然需要法律依据、安全措施、记录,以及回应个人请求的途径。"
          }
        ],
        "items": [
          "**GDPR(条例(EU)2016/679):** 适用于欧盟境内的控制者和处理者处理个人数据,在某些情况下也适用于境外(第3条)。它并不要求数据留在欧盟;第五章(第44至50条)规定了向第三国传输的条件。",
          "**欧盟《人工智能法》(条例(EU)2024/1689),经条例(EU)2026/1744修订:** 对某些行为的禁令自2025年2月2日起适用,通用人工智能模型的义务自2025年8月2日起适用。修订后,附件三的高风险义务自2027年12月2日起适用,附件一的自2028年8月2日起适用。",
          "**HIPAA 安全规则(45 CFR Part 164,Subpart C):** 要求受保实体及其业务伙伴基于风险分析,以行政、物理和技术保障措施保护电子受保护健康信息。",
          "**SOC 2** 是 AICPA 的鉴证报告,不是法律。客户可能要求提供,但没有法律强制要求。",
          "**本地部署带来的变化:** 提示词发往您掌控的硬件上的模型,因此推理环节不涉及单独的模型供应商。法律依据、安全、数据保护影响评估、记录、日志以及您在《人工智能法》下的角色仍由您负责。",
          "**罚款:** GDPR 第83条第5款对最严重的违规规定最高2000万欧元或全球年营业额的4%(取较高者)。《人工智能法》第99条对禁止性行为规定最高3500万欧元或7%。"
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "GDPR 对大模型部署有什么要求?",
        "items": [
          "**适用范围(第3条):** GDPR 适用于在欧盟设立的控制者和处理者,并在特定情形下适用于向欧盟境内的人提供商品或服务、或监控其行为的主体。",
          "**传输(第44至50条):** 个人数据只有在满足第五章条件时才能传输至第三国,例如充分性决定(第45条)或标准合同条款等适当保障措施(第46条)。某项云端 AI 服务是否涉及传输,取决于服务商、区域以及谁能访问数据。",
          "**处理者合同(第28条):** 如果供应商代您处理个人数据,需要订立包含特定内容的书面合同。",
          "**安全与风险(第32、35条):** 您必须采取适当的技术和组织措施,并在处理可能带来高风险时开展数据保护影响评估。",
          "**个人权利(第12至22条):** 对查阅、删除等请求,应无不当延迟地答复,且无论如何在一个月内;必要时可再延长两个月(第12条第3款)。",
          "**数据泄露(第33至34条):** 在知悉后应无不当延迟地通知监管机构,可行时在72小时内,除非该泄露不太可能造成风险;若风险较高,还应通知个人。",
          "**罚款(第83条):** 违反基本原则、个人权利和数据传输等规定,最高2000万欧元或全球年营业额的4%;违反其他若干义务,最高1000万欧元或2%。"
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "欧盟《人工智能法》有什么要求,从何时适用?",
        "items": [
          "**现状:** 条例(EU)2024/1689 于2024年8月1日生效。禁止性行为(第5条)自2025年2月2日起适用;通用人工智能模型的义务自2025年8月2日起适用。",
          "**数字综合法案:** 条例(EU)2026/1744 修订了《人工智能法》。该条例于2026年7月24日刊登于《官方公报》(OJ L, 2026/1744),并于2026年7月27日生效。它还在第5条中新增禁令,按文本规定的条件,针对生成或篡改未经同意的私密内容或儿童性虐待内容的人工智能系统,自2026年12月2日起适用。",
          "**修订后的新日期:** 附件三中的独立高风险系统自2027年12月2日起适用(原为2026年8月2日);附件一中嵌入产品的高风险系统自2028年8月2日起适用;对2026年8月2日前投放市场的系统,AI 生成内容的标识(第50条第2款)推迟至2026年12月2日。",
          "**角色很关键:** 多数义务取决于您是提供者还是部署者,以及风险等级。在内部运行开放权重模型的公司通常是部署者,但把自有 AI 系统投放市场,或对高风险系统作实质性修改,可能使您成为提供者(第25条)。请按用例逐一分类。",
          "**本地部署并不免除:** 在本地运行模型不会消除《人工智能法》的义务。文档、人工监督和透明度义务取决于用例,而非托管位置。",
          "**罚款(第99条):** 禁止性行为最高3500万欧元或全球年营业额的7%;其他大多数义务最高1500万欧元或3%。"
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "当 PHI 进入大模型时,HIPAA 有什么要求?",
        "items": [
          "**适用对象:** 受保实体(健康计划、清算机构、大多数医疗服务提供者)及其业务伙伴(45 CFR 160.103)。",
          "**安全规则(45 CFR 164.302至164.318):** 基于有文档记录的风险分析(164.308(a)(1)(ii)(A)),要求对电子 PHI 采取行政、物理和技术保障措施。部分规范为\"addressable\":须评估后实施,或采用等效替代方案,或记录不采用的理由。",
          "**并未禁止云:** HHS 的云计算指引指出,为受保实体创建、接收、维护或传输 ePHI 的云服务商属于业务伙伴,需要业务伙伴协议(164.502(e)、164.504(e))。某个 AI 供应商是否就某项服务提供此类协议,取决于供应商和合同。",
          "**审计控制(164.312(b)):** 存放或使用 ePHI 的系统需要记录和检查活动的机制。接触 PHI 的内部大模型的提示词与输出日志,属于您自己风险分析的范围。",
          "**泄露通知(164.400至164.414):** 须无不合理延迟地通知受影响个人,最迟在发现后60天内。民事处罚等级见 45 CFR 160.404,并按通胀调整;当前金额请查阅 HHS。"
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "LGPD、PIPL 与各地规则还增加了什么?",
        "items": [
          "**中国,PIPL(2021年11月1日起施行):** 向境外提供个人信息需要具备安全评估、认证或标准合同等依据(第38条);罚款可达5000万元人民币或上一年度营业额的5%(第66条)。**《数据安全法》**(2021年9月1日起施行)和《网络安全法》也适用于许多部署。本地部署可以减少向境外提供数据的环节,但不会自动满足这些要求。",
          "**境内企业部署:** 金融、医疗、法律等行业还可能适用行业主管部门的规定。请核实适用于您行业的具体规则;监管机构的指引不是法律。",
          "**巴西,LGPD(Lei 13.709/2018):** 由 ANPD 执行;国际传输见第33至36条;行政罚款最高为在巴西营业额的2%,每次违规以5000万巴西雷亚尔为上限(第52条)。",
          "**其他法域:** 许多国家有类似的数据保护法,例如韩国(PIPA)、沙特阿拉伯(PDPL)和阿联酋(联邦法令2021年第45号)。以适用于您所处理数据对应个人的法律为准。"
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "什么是 SOC 2,是否强制?",
        "items": [
          "**是什么:** SOC 2 报告是注册会计师(CPA)依据 AICPA 信任服务标准(安全性、可用性、处理完整性、保密性、隐私)对控制措施出具的独立鉴证。它不是法律,也没有监管机构颁发证书。",
          "**Type I 与 Type II:** Type I 针对某一时点控制措施的设计;Type II 针对与审计师约定的一段期间内的运行有效性。AICPA 没有规定固定的最短期间。",
          "**范围:** 供应商的 SOC 2 报告涵盖供应商的系统,不涵盖您的系统。本地大模型服务器在您自己的审计范围内,其访问控制、变更管理和日志将成为您的证据。"
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "本地部署改变了什么,哪些仍是您的责任?",
        "items": [
          "**可能改变的:** 推理在您掌控的硬件上进行时,提示词和输出不必发往单独的模型供应商。这可能使该环节不再涉及处理者关系(GDPR 第28条)、第三国传输和业务伙伴协议。",
          "**不会改变的:** 法律依据、目的限制、数据最小化、保存期限、个人权利、影响评估、主机安全,以及您在《人工智能法》下的角色。聊天记录、日志和向量库可能包含个人数据,必须纳入删除和查阅请求的覆盖范围。",
          "**检查边界:** 遥测、更新检查、联网搜索或工具插件、云备份和托管式可观测性服务都可能把数据发出本机。如果在网络端口上提供模型服务(例如绑定到 0.0.0.0),许多运行环境的 API 默认没有身份验证:请先配置身份验证和网络控制。",
          "**保留记录:** 处理活动记录(第30条)、模型与版本清单、访问与变更日志以及保留期限安排,有助于上述各框架下的审计。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见的合规误区",
        "items": [
          "**把\"本地\"等同于\"合规\"。** 托管位置只是因素之一;法律依据、安全和文档是单独的义务。",
          "**忘记存储了什么。** 提示词日志、聊天记录和嵌入向量都可能是个人数据,因此删除和查阅请求必须覆盖它们。",
          "**跳过《人工智能法》下的角色分析。** 提供者与部署者的义务不同;请按用例判断,并核对修订后的日期。",
          "**把供应商的 SOC 2 当作自己的。** 它涵盖供应商的系统;您的部署需要自己的控制措施和证据。",
          "**没有泄露应对流程。** GDPR 和 HIPAA 都有通知期限;请在事件发生前确定角色和联系人。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "关于企业合规的常见问题",
        "faqs": [
          {
            "q": "在本地运行大模型,就能符合 GDPR 吗?",
            "a": "不能。本地部署可以让推理环节不再涉及模型供应商和数据传输,但仍需要法律依据、安全措施、记录、必要时的影响评估,以及回应个人请求的途径。"
          },
          {
            "q": "GDPR 是否要求个人数据留在欧盟?",
            "a": "不要求。GDPR 没有数据本地化要求。第五章(第44至50条)允许在充分性决定或适当保障措施等条件下向第三国传输。"
          },
          {
            "q": "欧盟《人工智能法》的高风险规则现在从何时适用?",
            "a": "根据条例(EU)2026/1744,附件三的高风险义务自2027年12月2日起适用,附件一的自2028年8月2日起适用。禁止性行为自2025年2月2日起适用,通用人工智能义务自2025年8月2日起适用。请以《官方公报》为准核对。"
          },
          {
            "q": "受 HIPAA 约束的实体可以使用云端 AI 服务吗?",
            "a": "HIPAA 并未禁止。代您处理 ePHI 的供应商属于业务伙伴,需要业务伙伴协议;供应商是否提供,取决于具体服务和合同。"
          },
          {
            "q": "SOC 2 是法律强制要求吗?",
            "a": "不是。它是 AICPA 的鉴证框架。客户或合作伙伴可能要求报告,但没有法律强制要求。"
          },
          {
            "q": "数据泄露的通知期限是多久?",
            "a": "GDPR:无不当延迟地通知监管机构,可行时在72小时内(第33条)。HIPAA:最迟在发现后60天内通知受影响个人。其他法律各有自己的期限。"
          },
          {
            "q": "需要云端规模但又必须满足 GDPR,怎么办?",
            "a": "请参阅我们的[欧盟云 GPU 对比](/zh/local-llms/eu-cloud-gpu-gdpr-2026),了解服务商以及应提出的传输问题。传输和处理者条款仍需要法律评估。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[企业为何使用 Local LLMs](/zh/local-llms/why-enterprises-use-local-llms) -- 业务案例。",
          "[本地空气隔离 Local LLM](/zh/local-llms/on-prem-air-gapped-local-llm) -- 机密数据的最大安全性。",
          "[扩展企业 Local LLMs](/zh/local-llms/scaling-local-llms-enterprise) -- 具有合规控制的生产部署。",
          "[Local LLM 安全与隐私检查清单](/zh/local-llms/local-llm-security-privacy-checklist) -- 合规验证步骤。",
          "[自托管LLM部署的SOC 2与ISO 27001审计准备指南](/zh/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- 深入解读Trust Services Criteria与Annex A控制项。",
          "[数据驻留与主权AI：欧盟/GDPR企业级LLM部署指南](/zh/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- Schrems II风险敞口与跨国部署决策框架。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "参考资源",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "本地大模型企业合规指南",
      "description": "GDPR、欧盟《人工智能法》、HIPAA、LGPD、PIPL 与 SOC 2 对本地大模型部署的要求,含最新适用日期。不构成法律意见。",
      "url": "https://www.promptquorum.com/zh/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "在本地运行大模型,就能符合 GDPR 吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不能。本地部署可以让推理环节不再涉及模型供应商和数据传输,但仍需要法律依据、安全措施、记录、必要时的影响评估,以及回应个人请求的途径。"
          }
        },
        {
          "@type": "Question",
          "name": "GDPR 是否要求个人数据留在欧盟?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不要求。GDPR 没有数据本地化要求。第五章(第44至50条)允许在充分性决定或适当保障措施等条件下向第三国传输。"
          }
        },
        {
          "@type": "Question",
          "name": "欧盟《人工智能法》的高风险规则现在从何时适用?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "根据条例(EU)2026/1744,附件三的高风险义务自2027年12月2日起适用,附件一的自2028年8月2日起适用。禁止性行为自2025年2月2日起适用,通用人工智能义务自2025年8月2日起适用。请以《官方公报》为准核对。"
          }
        },
        {
          "@type": "Question",
          "name": "受 HIPAA 约束的实体可以使用云端 AI 服务吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA 并未禁止。代您处理 ePHI 的供应商属于业务伙伴,需要业务伙伴协议;供应商是否提供,取决于具体服务和合同。"
          }
        },
        {
          "@type": "Question",
          "name": "SOC 2 是法律强制要求吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不是。它是 AICPA 的鉴证框架。客户或合作伙伴可能要求报告,但没有法律强制要求。"
          }
        },
        {
          "@type": "Question",
          "name": "数据泄露的通知期限是多久?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR:无不当延迟地通知监管机构,可行时在72小时内(第33条)。HIPAA:最迟在发现后60天内通知受影响个人。其他法律各有自己的期限。"
          }
        },
        {
          "@type": "Question",
          "name": "需要云端规模但又必须满足 GDPR,怎么办?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "请参阅我们的[欧盟云 GPU 对比](/zh/local-llms/eu-cloud-gpu-gdpr-2026),了解服务商以及应提出的传输问题。传输和处理者条款仍需要法律评估。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "本地大模型企业合规指南",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPR 与数据传输",
          "description": "GDPR 不要求数据在欧盟本地化;向第三国传输需要第五章规定的依据。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA 与 PHI",
          "description": "HIPAA 要求对 ePHI 采取保障措施,并与处理 ePHI 的供应商订立业务伙伴协议。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2 与欧盟《人工智能法》",
          "description": "SOC 2 是鉴证框架;《人工智能法》按角色设定义务,日期已由条例(EU)2026/1744修订。"
        }
      ]
    }
  },
  "ko": {
    "freshness_tier": "annual",
    "designSkin": "hub",
    "theme": "기업",
    "title": "로컬 LLM 기업 컴플라이언스: GDPR, EU AI법, HIPAA, SOC 2",
    "heroImage": "/images/enterprise-compliance-local-llms-overview-hero-ko.webp",
    "seoTitle": "로컬 LLM 기업 컴플라이언스",
    "intro": "이 페이지는 기업이 자체 하드웨어에서 LLM을 실행할 때 관련되는 주요 법률 및 감사 체계를 정리합니다. 각 체계의 내용, 법률과 지침의 구분, 로컬 도입으로 달라지는 점을 다룹니다. 일반 정보이며 법률 자문이 아닙니다. 개별 상황은 자격 있는 전문가와 아래 1차 출처로 확인하십시오.",
    "metaDescription": "GDPR, EU AI법, HIPAA, LGPD, PIPL, SOC 2가 로컬 LLM 도입에 요구하는 사항과 최신 EU AI법 일정. 법률 자문이 아닙니다.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**직접 관리하는 하드웨어에서 LLM을 실행하면 추론 시 데이터를 처리하는 주체가 달라지지만, 그것만으로 도입이 규정을 충족하는 것은 아닙니다. 처리의 법적 근거, 보안 조치, 문서화, 정보주체의 권리, EU AI법상 역할은 그대로 적용됩니다. 이 페이지는 일반 정보이며 법률 자문이 아닙니다.**",
    "audience": "프로덕션 또는 기업 환경에서 로컬 LLM을 배포하는 엔지니어",
    "readTime": "13분 읽기",
    "educationalLevel": "Advanced",
    "primaryTerm": "AI 컴플라이언스",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "GDPR",
        "anchor": "#gdpr"
      },
      {
        "label": "EU AI법",
        "anchor": "#eu-ai-act"
      },
      {
        "label": "HIPAA",
        "anchor": "#hipaa"
      },
      {
        "label": "LGPD, PIPL 및 지역 규정",
        "anchor": "#other-laws"
      },
      {
        "label": "SOC 2",
        "anchor": "#soc2"
      },
      {
        "label": "로컬 도입: 달라지는 점",
        "anchor": "#local-deployment"
      },
      {
        "label": "흔한 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "기업 컴플라이언스에 대한 일반적인 질문은 무엇입니까?",
        "anchor": "#faq"
      },
      {
        "label": "관련 글",
        "anchor": "#related-reading"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "note": "법률 자문이 아닙니다. 법률, 일정, 지침은 바뀌며 업종, 국가, 역할에 따라 다릅니다. 자격 있는 전문가와 말미의 1차 출처로 확인하십시오.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "자체 하드웨어에서 LLM을 실행하면 추론 단계에서 외부 처리자와 국외 이전을 없앨 수 있지만, GDPR, EU AI법, HIPAA 등의 규정은 시스템의 사용, 보호, 로깅, 문서화에 계속 적용됩니다."
          },
          {
            "type": "plain-terms",
            "text": "GDPR과 HIPAA 같은 법률은 개인정보를 어떻게 다루는지를 규율하며, 모델이 어디서 실행되는지를 규율하지 않습니다. 로컬 모델은 프롬프트가 직접 관리하는 서버로 가므로 연결 고리에서 외부 회사가 하나 줄어듭니다. 그래도 법적 근거, 보안, 기록, 개인의 요청에 응답할 방법은 필요합니다."
          }
        ],
        "items": [
          "**GDPR(규정 (EU) 2016/679):** EU 내 관리자와 처리자의 개인정보 처리에 적용되며, 경우에 따라 역외에도 적용됩니다(제3조). 데이터를 EU 안에 두라고 요구하지 않으며, 제5장(제44~50조)이 제3국 이전의 조건을 정합니다.",
          "**EU AI법(규정 (EU) 2024/1689), 규정 (EU) 2026/1744로 개정:** 특정 관행의 금지는 2025년 2월 2일부터, 범용 AI 모델 의무는 2025년 8월 2일부터 적용됩니다. 개정 후 부속서 III의 고위험 의무는 2027년 12월 2일부터, 부속서 I은 2028년 8월 2일부터 적용됩니다.",
          "**HIPAA 보안 규칙(45 CFR Part 164, Subpart C):** 적용 대상 기관과 비즈니스 어소시에이트가 위험 분석에 근거한 관리적, 물리적, 기술적 보호 조치로 전자 보호 건강 정보를 보호하도록 요구합니다.",
          "**SOC 2**는 AICPA의 인증 보고서이며 법률이 아닙니다. 고객이 요청할 수는 있지만 법적으로 의무는 아닙니다.",
          "**로컬 도입으로 달라지는 점:** 프롬프트가 직접 관리하는 하드웨어의 모델로 가므로 추론에는 별도의 모델 공급자가 관여하지 않습니다. 법적 근거, 보안, 영향평가, 기록, 로깅, AI법상 역할은 계속 귀사의 책임입니다.",
          "**과징금:** GDPR 제83조 제5항은 가장 중대한 위반에 대해 최대 2,000만 유로 또는 전 세계 연간 매출의 4%(둘 중 높은 금액)를 허용합니다. AI법 제99조는 금지 관행에 대해 최대 3,500만 유로 또는 7%를 허용합니다."
        ]
      },
      "gdpr": {
        "id": "gdpr",
        "title": "GDPR은 LLM 도입에 무엇을 요구합니까?",
        "items": [
          "**적용 범위(제3조):** GDPR은 EU에 설립된 관리자와 처리자에게 적용되며, 정해진 경우에는 EU 내 사람에게 재화나 서비스를 제공하거나 그 행동을 모니터링하는 자에게도 적용됩니다.",
          "**이전(제44~50조):** 개인정보는 제5장의 조건, 예컨대 적정성 결정(제45조)이나 표준계약조항 같은 적절한 보호 조치(제46조)가 있을 때만 제3국으로 이전할 수 있습니다. 클라우드 AI 서비스가 이전에 해당하는지는 공급자, 리전, 데이터에 접근할 수 있는 주체에 따라 다릅니다.",
          "**처리자 계약(제28조):** 공급업체가 귀사를 대신해 개인정보를 처리하면, 정해진 내용을 담은 서면 계약이 필요합니다.",
          "**보안과 위험(제32조, 제35조):** 적절한 기술적, 조직적 조치를 적용해야 하며, 처리가 높은 위험을 초래할 가능성이 있으면 데이터 보호 영향평가를 수행해야 합니다.",
          "**정보주체의 권리(제12~22조):** 열람, 삭제 등의 요청에는 부당한 지체 없이, 어떤 경우에도 1개월 이내에 응답해야 하며, 필요하면 2개월 더 연장할 수 있습니다(제12조 제3항).",
          "**침해(제33~34조):** 침해를 인지한 후 부당한 지체 없이, 가능하면 72시간 이내에 감독기관에 통지합니다. 위험을 초래할 가능성이 낮은 경우는 제외입니다. 위험이 높으면 개인에게도 알려야 합니다.",
          "**과징금(제83조):** 기본 원칙, 정보주체의 권리, 이전 등의 위반은 최대 2,000만 유로 또는 전 세계 연간 매출의 4%, 그 밖의 여러 의무는 최대 1,000만 유로 또는 2%입니다."
        ]
      },
      "euAiAct": {
        "id": "eu-ai-act",
        "title": "EU AI법은 무엇을 요구하며 언제부터 적용됩니까?",
        "items": [
          "**현황:** 규정 (EU) 2024/1689는 2024년 8월 1일 발효되었습니다. 금지 관행(제5조)은 2025년 2월 2일부터, 범용 AI 모델 의무는 2025년 8월 2일부터 적용됩니다.",
          "**디지털 옴니버스:** 규정 (EU) 2026/1744가 AI법을 개정합니다. 2026년 7월 24일 관보(OJ L, 2026/1744)에 게재되어 2026년 7월 27일 발효되었습니다. 또한 제5조에, 동의 없는 성적 합성물 등 사적 콘텐츠나 아동 성착취물을 생성·조작하는 AI 시스템에 대한 금지를 본문이 정한 조건에 따라 추가하며, 2026년 12월 2일부터 적용됩니다.",
          "**개정 후 새 일정:** 부속서 III의 독립형 고위험 시스템은 2026년 8월 2일이 아니라 2027년 12월 2일부터, 부속서 I의 제품 내장형은 2028년 8월 2일부터입니다. 2026년 8월 2일 이전에 시장에 출시된 시스템의 AI 생성 콘텐츠 표시(제50조 제2항)는 2026년 12월 2일로 연기되었습니다.",
          "**역할이 중요합니다:** 대부분의 의무는 공급자인지 배포자인지와 위험 등급에 따라 달라집니다. 오픈 웨이트 모델을 사내에서 실행하는 기업은 보통 배포자이지만, 자체 AI 시스템을 시장에 출시하거나 고위험 시스템을 실질적으로 변경하면 공급자가 될 수 있습니다(제25조). 사용 사례별로 분류하십시오.",
          "**로컬이라고 면제되지 않습니다:** 온프레미스로 실행해도 AI법상 의무는 사라지지 않습니다. 문서화, 인간의 감독, 투명성 의무는 호스팅 위치가 아니라 사용 사례에 따릅니다.",
          "**과징금(제99조):** 금지 관행은 최대 3,500만 유로 또는 전 세계 연간 매출의 7%, 그 밖의 대부분 의무는 최대 1,500만 유로 또는 3%입니다."
        ]
      },
      "hipaa": {
        "id": "hipaa",
        "title": "PHI가 LLM에 들어가면 HIPAA는 무엇을 요구합니까?",
        "items": [
          "**적용 대상:** 적용 대상 기관(건강보험, 청구 대행기관, 대부분의 의료 제공자)과 그 비즈니스 어소시에이트(45 CFR 160.103).",
          "**보안 규칙(45 CFR 164.302~164.318):** 문서화된 위험 분석(164.308(a)(1)(ii)(A))에 근거해 ePHI에 대한 관리적, 물리적, 기술적 보호 조치를 요구합니다. 일부 사양은 \"addressable\"이며, 평가 후 구현하거나 동등한 대안을 채택하거나 그렇게 하지 않는 이유를 문서화해야 합니다.",
          "**클라우드가 금지된 것은 아닙니다:** HHS의 클라우드 컴퓨팅 지침에 따르면, 적용 대상 기관을 위해 ePHI를 생성, 수신, 유지, 전송하는 클라우드 공급자는 비즈니스 어소시에이트이며 비즈니스 어소시에이트 계약이 필요합니다(164.502(e), 164.504(e)). 특정 AI 공급업체가 특정 서비스에 대해 이를 제공하는지는 공급업체와 계약에 따릅니다.",
          "**감사 통제(164.312(b)):** ePHI를 보관하거나 사용하는 시스템에는 활동을 기록하고 검토하는 메커니즘이 필요합니다. PHI를 다루는 사내 LLM의 프롬프트와 출력 로그는 자체 위험 분석의 범위에 포함됩니다.",
          "**침해 통지(164.400~164.414):** 영향을 받은 개인에게 부당한 지체 없이, 발견 후 늦어도 60일 이내에 통지해야 합니다. 민사 제재 구간은 45 CFR 160.404에 있으며 물가에 따라 조정됩니다. 현재 금액은 HHS를 확인하십시오."
        ]
      },
      "otherLaws": {
        "id": "other-laws",
        "title": "LGPD, PIPL 및 지역 규정은 무엇을 더합니까?",
        "items": [
          "**브라질 LGPD(Lei 13.709/2018):** ANPD가 집행하며 국제 이전은 제33~36조가 규율합니다. 행정 과징금은 브라질 내 매출의 최대 2%, 위반 1건당 5,000만 BRL이 상한입니다(제52조).",
          "**중국 PIPL(2021년 11월 1일 시행):** 개인정보의 국외 제공에는 보안 평가, 인증, 표준계약 등의 근거가 필요합니다(제38조). 과징금은 최대 5,000만 위안 또는 전년도 매출의 5%에 이를 수 있습니다(제66조). 데이터보안법과 사이버보안법도 많은 도입에 적용됩니다.",
          "**한국:** 개인정보 보호법(PIPA)이 적용되며 개인정보보호위원회(PIPC)가 감독합니다. 위원회의 안내와 지침은 법률이 아니므로, 구속력 있는 규정이 자사에 적용되는지 확인하십시오.",
          "**기타 법역:** 사우디아라비아(PDPL), UAE(연방 법령 2021년 제45호) 등 많은 나라에 유사한 개인정보 보호법이 있습니다. 처리하는 데이터의 당사자에게 적용되는 법이 기준입니다."
        ]
      },
      "soc2": {
        "id": "soc2",
        "title": "SOC 2란 무엇이며 의무입니까?",
        "items": [
          "**무엇인가:** SOC 2 보고서는 AICPA 신뢰 서비스 기준(보안, 가용성, 처리 무결성, 기밀성, 개인정보보호)과 관련된 통제에 대한 공인회계사의 독립적 인증입니다. 법률이 아니며 규제 기관이 증명서를 발급하지도 않습니다.",
          "**Type I과 Type II:** Type I은 특정 시점의 통제 설계를, Type II는 감사인과 합의한 기간 동안의 운영 효과성을 다룹니다. AICPA는 고정된 최소 기간을 정하지 않습니다.",
          "**범위:** 공급업체의 SOC 2 보고서는 공급업체의 시스템을 다루며 귀사의 시스템은 포함하지 않습니다. 로컬 LLM 서버는 자체 감사 범위에 들어가며, 접근 통제, 변경 관리, 로그가 귀사의 증거가 됩니다."
        ]
      },
      "localDeployment": {
        "id": "local-deployment",
        "title": "로컬 도입은 무엇을 바꾸고, 무엇이 여전히 귀사의 몫입니까?",
        "items": [
          "**달라질 수 있는 점:** 추론을 직접 관리하는 하드웨어에서 수행하면 프롬프트와 출력을 별도의 모델 공급자에게 보낼 필요가 없습니다. 그 단계에서는 처리자 관계(GDPR 제28조), 제3국 이전, 비즈니스 어소시에이트 계약이 불필요해질 수 있습니다.",
          "**달라지지 않는 점:** 법적 근거, 목적 제한, 데이터 최소화, 보관, 정보주체의 권리, 영향평가, 호스트 보안, AI법상 역할. 채팅 기록, 로그, 벡터 저장소에는 개인정보가 포함될 수 있으므로 삭제 및 열람 요청 범위에 들어와야 합니다.",
          "**경계 확인:** 텔레메트리, 업데이트 확인, 웹 검색이나 도구 플러그인, 클라우드 백업, 호스팅형 관측 서비스는 데이터를 기기 밖으로 보낼 수 있습니다. 모델을 네트워크 포트로 제공하면(예: 0.0.0.0에 바인딩) 많은 런타임에서 API에 기본 인증이 없습니다. 먼저 인증과 네트워크 통제를 설정하십시오.",
          "**기록 유지:** 처리 활동 기록(제30조), 모델과 버전 목록, 접근 및 변경 로그, 보관 일정은 위 모든 체계의 감사에 도움이 됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 컴플라이언스 실수",
        "items": [
          "**\"로컬\"을 \"준수\"와 동일시하기.** 호스팅 위치는 한 요소일 뿐이며, 법적 근거, 보안, 문서화는 별도의 의무입니다.",
          "**저장된 것을 잊기.** 프롬프트 로그, 채팅 기록, 임베딩은 개인정보일 수 있으므로 삭제 및 열람 요청이 이들에 닿아야 합니다.",
          "**AI법상 역할 분석 생략.** 공급자와 배포자의 의무가 다르므로 사용 사례별로 판단하고 개정된 일정을 확인하십시오.",
          "**공급업체의 SOC 2를 자사 것으로 사용하기.** 공급업체의 시스템을 다루므로, 자사 도입에는 자체 통제와 증거가 필요합니다.",
          "**침해 대응 절차 부재.** GDPR과 HIPAA에는 통지 기한이 있습니다. 사고 전에 역할과 연락처를 정해 두십시오."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "기업 컴플라이언스에 대한 일반적인 질문은 무엇입니까?",
        "faqs": [
          {
            "q": "LLM을 로컬에서 실행하면 GDPR을 준수하게 됩니까?",
            "a": "아니요. 로컬 도입으로 추론 단계에서 모델 공급자와 이전을 없앨 수는 있지만, 법적 근거, 보안 조치, 기록, 필요한 경우 영향평가, 개인의 요청에 응답할 방법은 여전히 필요합니다."
          },
          {
            "q": "GDPR은 개인정보를 EU 안에 두도록 요구합니까?",
            "a": "아니요. GDPR은 데이터 현지 저장을 요구하지 않습니다. 제5장(제44~50조)은 적정성 결정이나 적절한 보호 조치 같은 조건 아래 제3국 이전을 허용합니다."
          },
          {
            "q": "EU AI법의 고위험 규칙은 이제 언제부터 적용됩니까?",
            "a": "규정 (EU) 2026/1744에 따라 부속서 III의 고위험 의무는 2027년 12월 2일부터, 부속서 I은 2028년 8월 2일부터 적용됩니다. 금지 관행은 2025년 2월 2일부터, 범용 AI 의무는 2025년 8월 2일부터 적용됩니다. 관보로 확인하십시오."
          },
          {
            "q": "HIPAA 적용 대상 기관이 클라우드 AI 서비스를 사용할 수 있습니까?",
            "a": "HIPAA는 이를 금지하지 않습니다. 귀사를 대신해 ePHI를 처리하는 공급업체는 비즈니스 어소시에이트이며 비즈니스 어소시에이트 계약이 필요합니다. 공급업체가 이를 제공하는지는 서비스와 계약에 따릅니다."
          },
          {
            "q": "SOC 2는 법으로 의무입니까?",
            "a": "아니요. AICPA의 인증 체계입니다. 고객이나 파트너가 보고서를 요청할 수는 있지만 법적 의무는 아닙니다."
          },
          {
            "q": "침해 통지 기한은 어떻게 됩니까?",
            "a": "GDPR: 부당한 지체 없이, 가능하면 72시간 이내에 감독기관에 통지(제33조). HIPAA: 발견 후 늦어도 60일 이내에 영향을 받은 개인에게 통지. 다른 법률은 각자의 기한을 정합니다."
          },
          {
            "q": "클라우드 규모가 필요하지만 GDPR도 충족해야 한다면?",
            "a": "공급자와 물어볼 이전 관련 질문은 [EU 클라우드 GPU 비교](/ko/local-llms/eu-cloud-gpu-gdpr-2026)를 참고하십시오. 이전과 처리자 조건에는 여전히 법적 평가가 필요합니다."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 읽기 자료",
        "items": [
          "[기업이 로컬 LLM을 사용하는 이유](/ko/local-llms/why-enterprises-use-local-llms) -- 비즈니스 사례.",
          "[온프레미스 에어갭 로컬 LLM](/ko/local-llms/on-prem-air-gapped-local-llm) -- 기밀 데이터를 위한 최고 수준의 보안.",
          "[로컬 LLM 기업 확장](/ko/local-llms/scaling-local-llms-enterprise) -- 컴플라이언스 통제를 갖춘 프로덕션 배포.",
          "[로컬 LLM 보안 및 프라이버시 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist) -- 컴플라이언스 검증 단계.",
          "[셀프호스팅 LLM을 위한 SOC 2·ISO 27001 감사 준비 가이드](/ko/local-llms/soc2-iso27001-self-hosted-llm-compliance) -- Trust Services Criteria와 Annex A 통제에 대한 심층 분석.",
          "[데이터 레지던시와 주권 AI: EU/GDPR 기업용 LLM 배포 가이드](/ko/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise) -- Schrems II 리스크와 다국적 배포 의사결정 프레임워크.",
          "[Conformidade de LLMs Locais para Empresas (Português)](/pt/local-llms/enterprise-compliance-local-llms) — versão em português deste guia"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) -- Regulation (EU) 2016/679",
          "[EU AI Act (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) -- Regulation (EU) 2024/1689",
          "[Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) -- OJ L, 24.7.2026",
          "[Digital Omnibus on AI (European Parliament Legislative Train)](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai)",
          "[HIPAA Security and Privacy Rules, 45 CFR Part 164 (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)",
          "[HHS guidance on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)",
          "[LGPD, Lei 13.709/2018 (Planalto)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)",
          "[PIPL text, National People's Congress (npc.gov.cn)](http://www.npc.gov.cn/npc/c2597/c5854/bfflywwb/202311/t20231117_433007.html) -- adopted 2021-08-20, in force 2021-11-01",
          "[SOC 2, AICPA & CIMA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "로컬 LLM 기업 컴플라이언스",
      "description": "GDPR, EU AI법, HIPAA, LGPD, PIPL, SOC 2가 로컬 LLM 도입에 요구하는 사항과 최신 EU AI법 일정. 법률 자문이 아닙니다.",
      "url": "https://www.promptquorum.com/local-llms/enterprise-compliance-local-llms",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "LLM을 로컬에서 실행하면 GDPR을 준수하게 됩니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. 로컬 도입으로 추론 단계에서 모델 공급자와 이전을 없앨 수는 있지만, 법적 근거, 보안 조치, 기록, 필요한 경우 영향평가, 개인의 요청에 응답할 방법은 여전히 필요합니다."
          }
        },
        {
          "@type": "Question",
          "name": "GDPR은 개인정보를 EU 안에 두도록 요구합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. GDPR은 데이터 현지 저장을 요구하지 않습니다. 제5장(제44~50조)은 적정성 결정이나 적절한 보호 조치 같은 조건 아래 제3국 이전을 허용합니다."
          }
        },
        {
          "@type": "Question",
          "name": "EU AI법의 고위험 규칙은 이제 언제부터 적용됩니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "규정 (EU) 2026/1744에 따라 부속서 III의 고위험 의무는 2027년 12월 2일부터, 부속서 I은 2028년 8월 2일부터 적용됩니다. 금지 관행은 2025년 2월 2일부터, 범용 AI 의무는 2025년 8월 2일부터 적용됩니다. 관보로 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "HIPAA 적용 대상 기관이 클라우드 AI 서비스를 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HIPAA는 이를 금지하지 않습니다. 귀사를 대신해 ePHI를 처리하는 공급업체는 비즈니스 어소시에이트이며 비즈니스 어소시에이트 계약이 필요합니다. 공급업체가 이를 제공하는지는 서비스와 계약에 따릅니다."
          }
        },
        {
          "@type": "Question",
          "name": "SOC 2는 법으로 의무입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. AICPA의 인증 체계입니다. 고객이나 파트너가 보고서를 요청할 수는 있지만 법적 의무는 아닙니다."
          }
        },
        {
          "@type": "Question",
          "name": "침해 통지 기한은 어떻게 됩니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GDPR: 부당한 지체 없이, 가능하면 72시간 이내에 감독기관에 통지(제33조). HIPAA: 발견 후 늦어도 60일 이내에 영향을 받은 개인에게 통지. 다른 법률은 각자의 기한을 정합니다."
          }
        },
        {
          "@type": "Question",
          "name": "클라우드 규모가 필요하지만 GDPR도 충족해야 한다면?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "공급자와 물어볼 이전 관련 질문은 [EU 클라우드 GPU 비교](/ko/local-llms/eu-cloud-gpu-gdpr-2026)를 참고하십시오. 이전과 처리자 조건에는 여전히 법적 평가가 필요합니다."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "로컬 LLM 기업 컴플라이언스",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GDPR과 이전",
          "description": "GDPR은 EU 내 데이터 현지 저장을 요구하지 않으며, 제3국 이전에는 제5장의 근거가 필요합니다."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "HIPAA와 PHI",
          "description": "HIPAA는 ePHI에 대한 보호 조치와 이를 처리하는 공급업체와의 비즈니스 어소시에이트 계약을 요구합니다."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SOC 2와 EU AI법",
          "description": "SOC 2는 인증 체계이며, AI법은 역할에 따른 의무를 정하고 일정은 규정 (EU) 2026/1744로 개정되었습니다."
        }
      ]
    }
  }
}
