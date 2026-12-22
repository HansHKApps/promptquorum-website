import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-en.webp',
    title: 'Is DeepSeek GDPR Safe to Use?',
    dateModified: '2026-12-22',
    seoTitle: 'Is DeepSeek GDPR Compliant? API vs Local Weights 2026',
    metaDescription: 'DeepSeek GDPR compliance: the API stores data in China with no EU adequacy decision, and Italy and Berlin acted. Local weights avoid the transfer.',
    publishDate: '2026-05-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    current_models_mentioned: ['DeepSeek-R1', 'DeepSeek-V3', 'DeepSeek-V4', 'DeepSeek Coder V2'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'DPOs, CISOs, and developers in GDPR-regulated organisations evaluating DeepSeek',
    parentArticle: '/local-llms/gdpr-llm-risk-comparison-2026',
    siblingBites: ['is-qwen-gdpr-compliant', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '**In PromptQuorum\'s assessment, the DeepSeek API is among the highest-risk options for GDPR-regulated data: DeepSeek\'s privacy policy says it stores personal data in China, and the EU has no adequacy decision for China.** Local open-weight models send no prompts to DeepSeek.',
    quickAnswerTop: {
      en: {
        question: 'Is DeepSeek GDPR safe to use?',
        answer: 'PromptQuorum rates the DeepSeek API among the highest-risk options for GDPR-regulated data: DeepSeek\'s privacy policy says it stores data in China, and the EU has no adequacy decision for China. Local open-weight DeepSeek models send no prompts to DeepSeek and carry a different, much lower transfer risk.',
        bullets: [
          'DeepSeek API: per its privacy policy (10 Feb 2026), data is stored in China; no EU adequacy decision for China',
          'Italy\'s Garante limited processing on 30 Jan 2025; Berlin\'s commissioner reported the app on 27 Jun 2025, and Apple and Google declined to block it, per her 2025 report',
          'Local weights: R1 and V4 are MIT, original V3 and Coder V2 have their own licence; no prompts go to DeepSeek',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Ist DeepSeek DSGVO-sicher?',
        answer: 'PromptQuorum stuft die DeepSeek-API als eine der riskantesten Optionen für DSGVO-regulierte Daten ein: Laut Datenschutzerklärung speichert DeepSeek Daten in China, und für China gibt es keinen EU-Angemessenheitsbeschluss. Lokale Open-Weight-Modelle von DeepSeek senden keine Prompts an DeepSeek und haben ein anderes, deutlich geringeres Transferrisiko.',
        bullets: [
          'DeepSeek-API: Laut Datenschutzerklärung (10.02.2026) liegen Daten in China; kein EU-Angemessenheitsbeschluss für China',
          'Die italienische Garante beschränkte die Verarbeitung am 30.01.2025; die Berliner Beauftragte meldete die App am 27.06.2025, Apple und Google lehnten laut ihrem Jahresbericht 2025 eine Sperrung ab',
          'Lokale Gewichte: R1 und V4 sind MIT, das ursprüngliche V3 und Coder V2 haben eine eigene Lizenz; keine Prompts an DeepSeek',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'DeepSeek est-il sûr au regard du RGPD ?',
        answer: 'PromptQuorum classe l\'API DeepSeek parmi les options les plus risquées pour les données soumises au RGPD : selon sa politique, DeepSeek stocke les données en Chine, et l\'UE n\'a pas de décision d\'adéquation pour la Chine. Les poids open-weight en local n\'envoient aucun prompt à DeepSeek.',
        bullets: [
          'API DeepSeek : selon sa politique (10 févr. 2026), données stockées en Chine ; pas de décision d\'adéquation UE pour la Chine',
          'Le Garante italien a limité le traitement le 30 janv. 2025 ; la commissaire de Berlin a signalé l\'application le 27 juin 2025, Apple et Google ont refusé de la bloquer selon son rapport 2025',
          'Poids locaux : R1 et V4 sont sous MIT, le V3 d\'origine et Coder V2 ont leur propre licence ; aucun prompt envoyé à DeepSeek',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: 'DeepSeekはGDPR的に安全ですか？',
        answer: 'PromptQuorumは、DeepSeek APIをGDPR規制対象データにとって最もリスクの高い選択肢の一つと評価しています。DeepSeekのプライバシーポリシーによればデータは中国に保存され、中国にはEUの十分性認定がありません。ローカルで動かすオープンウェイトモデルはプロンプトをDeepSeekに送らず、移転リスクは大きく異なり、はるかに低くなります。',
        bullets: [
          'DeepSeek API：プライバシーポリシー（2026年2月10日版）によればデータは中国に保存、中国のEU十分性認定なし',
          'イタリアのGaranteは2025年1月30日に処理を制限。ベルリンの監督官は2025年6月27日にアプリを通報し、2025年の年次報告書によればAppleとGoogleは遮断を拒否',
          'ローカル重み：R1とV4はMIT、当初のV3とCoder V2は独自ライセンス。プロンプトはDeepSeekに送られない',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: 'DeepSeek在GDPR方面安全吗？',
        answer: 'PromptQuorum将DeepSeek API评为GDPR监管数据中风险最高的选项之一：DeepSeek的隐私政策称数据存储在中国，而欧盟没有对中国的充分性认定。本地运行的DeepSeek开源权重模型不会向DeepSeek发送提示词，传输风险明显不同且低得多。',
        bullets: [
          'DeepSeek API：据其隐私政策（2026年2月10日版），数据存储在中国；欧盟无对中国的充分性认定',
          '意大利Garante于2025年1月30日限制处理；柏林专员于2025年6月27日举报该应用，据其2025年年度报告，苹果和谷歌拒绝封锁',
          '本地权重：R1和V4为MIT，最初的V3和Coder V2有各自许可；提示词不会发送给DeepSeek',
        ],
        updatedDate: '2026-12',
      },
      es: {
        question: '¿Es seguro usar DeepSeek bajo el RGPD?',
        answer: 'PromptQuorum sitúa la API de DeepSeek entre las opciones de mayor riesgo para datos sujetos al RGPD: según su política, DeepSeek almacena los datos en China, y la UE no tiene decisión de adecuación para China. Los pesos abiertos en local no envían prompts a DeepSeek.',
        bullets: [
          'API de DeepSeek: según su política (10 feb. 2026), datos almacenados en China; sin decisión de adecuación de la UE para China',
          'La Garante italiana limitó el tratamiento el 30 ene. 2025; la comisionada de Berlín notificó la app el 27 jun. 2025 y Apple y Google se negaron a bloquearla, según su informe de 2025',
          'Pesos locales: R1 y V4 son MIT, el V3 original y Coder V2 tienen licencia propia; ningún prompt va a DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'According to its privacy policy (version of 10 February 2026), DeepSeek\'s services store personal data in China; the EU has no adequacy decision for China, so API calls are third-country transfers',
          'Standard Contractual Clauses are one possible transfer tool, but a Transfer Impact Assessment for China is hard to pass for sensitive data; the Berlin commissioner stated in 2025 that DeepSeek did not convincingly show equivalent protection',
          'Open-weight DeepSeek models run on your own hardware are a different case from the hosted app and API: R1 and V4 weights are MIT, while original V3 and Coder V2 weights use the DeepSeek Model License',
          'PromptQuorum recommends not sending personal data to the DeepSeek API until your data protection officer or lawyer has approved it; local weights or an EU-hosted option are the lower-risk routes',
          'General information from public sources, not legal advice; the risk ratings are PromptQuorum\'s editorial assessment, not a data protection authority\'s. Ask your data protection officer or a qualified lawyer about your case.',
        ],
      },
      body1: {
        title: 'Why the DeepSeek API Is High-Risk Under GDPR',
        content: [
          'Three factors compound for the DeepSeek API. First: according to DeepSeek\'s privacy policy (version of 10 February 2026), the operator Hangzhou DeepSeek Artificial Intelligence Co., Ltd. collects, processes and stores personal data in the People\'s Republic of China, so each API call from the EU is a transfer to a third country under GDPR Chapter V (Article 44 onward). Second: there is no EU adequacy decision for China (unlike the US, which has the EU-US Data Privacy Framework). Third: Chinese law, notably the National Intelligence Law and the Data Security Law alongside PIPL, can oblige organisations to cooperate with state authorities, and the policy says DeepSeek may share data with law enforcement agencies and public authorities where it believes this necessary to comply with law, legal process or government requests.',
          'Standard Contractual Clauses (SCCs) are one transfer tool under Article 46 GDPR. After Schrems II, the exporter must also assess in a Transfer Impact Assessment (TIA) whether the destination country\'s law lets the clauses protect the data in practice. The EDPB\'s Recommendations 01/2020 (version 2.0, 18 June 2021) state that where no supplementary measure can ensure essentially equivalent protection, you must avoid, suspend or terminate the transfer. Whether a TIA for China can be passed for sensitive data is doubtful, because Chinese disclosure duties may conflict with contractual protection. That is a point for your data protection officer to assess, not a finding by an authority.',
          'This applies to any personal data in prompts: HR records, customer information, medical notes, legal correspondence. If prompts contain such data, sending them to the DeepSeek API creates regulatory exposure that SCCs alone may not resolve. Prompts without personal data, such as public text, raise a smaller GDPR issue.',
          'What regulators have published: the Berlin Data Protection Commissioner stated on 27 June 2025 that DeepSeek had not convincingly shown that German users\' data in China is protected at a level equivalent to the EU\'s ([press release, German](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). Italy\'s Garante ordered a limitation of processing on 30 January 2025 ([order, Italian](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Details and later steps are in the FAQ below.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'According to its privacy policy, DeepSeek stores personal data in China, and the EU has no adequacy decision for China, so the DeepSeek API is among the highest GDPR risks for LLM use in PromptQuorum\'s assessment.' },
          { type: 'plain-terms', text: 'Sending personal data to the DeepSeek API means sending it to China, and Chinese law can require companies to cooperate with the state. A contract may not hold up against that, so an EU organisation has to assess the risk itself before using the API.' },
        ],
      },
      body2: {
        title: 'DeepSeek Local Weights — A Completely Different Risk Profile',
        content: [
          '<strong>DeepSeek\'s open-weight models are a separate product from its hosted website, app and API. The R1 and V4 weights are published under the MIT licence; the original V3 and Coder V2 weights use the DeepSeek Model License (some V3 releases are MIT; check each model card). Run on your own hardware without a connection to DeepSeek\'s servers, the weights send no prompts to DeepSeek.</strong> That avoids the Article 44 transfer to DeepSeek, the same way local Qwen or local Llama does. Your other GDPR duties (security, access control, retention, and a contract with any hosting provider you use) still apply to your own deployment.',
          'Size matters. The full DeepSeek-R1 has 671 billion parameters and its Ollama download is 404 GB; the V4-Pro model card lists 1.6 trillion parameters. Both need data-centre hardware. The small Ollama tags are different models: according to the Ollama library page (retrieved 22 December 2026), deepseek-r1:7b is a Qwen-based distillation (4.7 GB download), deepseek-r1:8b a Qwen3-based distillation (5.2 GB) and deepseek-r1:70b a Llama-based distillation (43 GB). Each distillation also carries its base model\'s licence terms, so read the model card.',
          'One open question remains for local DeepSeek: training data. PromptQuorum found no full description from DeepSeek of the data used to train these models. For high-assurance environments (healthcare, legal, government) that may matter even for a local deployment. Qwen and Llama model cards give some information on training data, in varying detail; compare the model cards for your case.',
          'This page is general information based on publicly documented sources (such as the [DeepSeek privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), version of 10 February 2026, and the regulator publications linked here, consulted on 22 December 2026), not legal advice. The risk table is PromptQuorum\'s editorial assessment, not a ranking by a data protection authority. Statements about authorities describe what they published at the dates given; later decisions may exist. Have your data protection officer or a qualified lawyer assess your specific case.',
        ],
        columns: ['Deployment', 'Risk (PromptQuorum view)', 'Reason', 'Recommended Action'],
        rows: [
          { 'Deployment': 'DeepSeek app / web / API', 'Risk (PromptQuorum view)': 'Very high', 'Reason': 'Data stored in China per policy; no adequacy decision', 'Recommended Action': 'Needs DPO or legal sign-off first' },
          { 'Deployment': 'DeepSeek local (open weights)', 'Risk (PromptQuorum view)': 'Low', 'Reason': 'No transfer to DeepSeek; licence per model card', 'Recommended Action': 'Acceptable; training data not fully published' },
          { 'Deployment': 'Qwen local', 'Risk (PromptQuorum view)': 'Low', 'Reason': 'No transfer to Alibaba; licence per model card', 'Recommended Action': 'Suitable for data-sensitive use' },
          { 'Deployment': 'Claude / OpenAI API', 'Risk (PromptQuorum view)': 'Medium', 'Reason': 'US provider; EU region lowers, not removes, risk', 'Recommended Action': 'DPA, transfer basis; EU region where offered' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers: DeepSeek and GDPR',
        faqs: [
          {
            q: 'Which ways of using DeepSeek send data to China?',
            a: 'DeepSeek\'s website, app and API are hosted services run by DeepSeek, and its [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) states that it stores personal data in the People\'s Republic of China. For planning purposes, PromptQuorum treats all three as transfers to China. Open-weight models downloaded and run on your own hardware send no prompts to DeepSeek. Third-party hosts that offer DeepSeek models are separate providers with their own policies and server locations, so check each one.',
          },
          {
            q: 'Can I use the DeepSeek API with Standard Contractual Clauses for GDPR?',
            a: 'SCCs are one transfer tool under Article 46 GDPR. The DeepSeek privacy policy only says it will use appropriate safeguards where required; PromptQuorum found no published SCC or data processing agreement offer for EU customers (searched 22 December 2026), so ask DeepSeek in writing before relying on one. You would also need a Transfer Impact Assessment that weighs Chinese disclosure duties: under EDPB Recommendations 01/2020, where no supplementary measure can ensure essentially equivalent protection, the transfer must be avoided, suspended or terminated. For non-personal data (code, public text) the GDPR transfer issue does not arise in the same way.',
          },
          {
            q: 'Is DeepSeek-R1 the same as the DeepSeek API?',
            a: 'No. DeepSeek-R1 is the open-weight model on Hugging Face under the MIT licence. The DeepSeek API ([api.deepseek.com](https://api.deepseek.com)) is a separate cloud service with servers in China. The GDPR transfer risk applies to the API, not to the weights. Running R1 locally with Ollama sends your prompts nowhere. Note that the small tags are distillations: <code>ollama run deepseek-r1:7b</code> is based on Qwen, the 8b tag on Qwen3 and the 70b tag on Llama, and each base model\'s licence terms apply alongside the MIT licence.',
          },
          {
            q: 'What does DeepSeek\'s privacy policy say for EU users?',
            a: 'The [policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (last update 10 February 2026) names Hangzhou DeepSeek Artificial Intelligence Co., Ltd. as the data controller, states that personal data is stored in the People\'s Republic of China, and says data may be used to train and improve its models, with an opt-out among user rights. For the EEA, Switzerland and the UK it lists legal bases and rights such as access and erasure, and it names Prighter Group as representative for the EU and UK. It also allows sharing with law enforcement agencies and public authorities where DeepSeek believes this necessary to comply with law, legal process or government requests. Policies change, so read the current version.',
          },
          {
            q: 'What is the PIPL and why does it matter for GDPR?',
            a: 'China\'s Personal Information Protection Law (PIPL), effective November 2021, regulates how personal information is processed and transferred. Disclosure duties towards state authorities come from several laws — notably the National Intelligence Law (2017) and the Data Security Law (2021) — which oblige organisations and citizens to support state work. In practice, DeepSeek, as a company operating in China, may therefore be required to hand over data processed through its API. SCCs cannot override a mandatory disclosure obligation in the destination country\'s law. This is a core reason EU data protection authorities treat transfers to China with caution.',
          },
          {
            q: 'Have EU data protection authorities acted against DeepSeek, and is it banned?',
            a: 'Italy\'s Garante ordered a limitation of processing of Italian users\' data by DeepSeek on 30 January 2025, with immediate effect, citing among other points the missing EU representative and the storage of data in China ([order, Italian](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). No later Garante decision was found in a search on 22 December 2026. On 27 June 2025 the Berlin Data Protection Commissioner reported the DeepSeek app to Apple and Google as illegal content under Article 16 of the Digital Services Act, after DeepSeek did not comply with her request of 6 May 2025 (to remove the apps, stop the transfer to China or meet the legal requirements) ([press release, German](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). In her 2025 annual report she states that Google and Apple declined to block the app and that she intends to file a complaint under Article 20 DSA ([annual report, German](https://www.datenschutz-berlin.de/jahresbericht-2025/)). None of the sources checked announces a general ban on DeepSeek in Germany or the EU, and these actions concern the app and API, not open weights run locally.',
          },
          {
            q: 'Have authorities outside the EU acted on DeepSeek?',
            a: 'Yes. Japan\'s Personal Information Protection Commission published a notice on 3 February 2025 (revised 5 March 2025) stating that data obtained by DeepSeek, including personal information, is stored on servers in China and that Chinese law applies to it ([notice, Japanese](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). South Korea\'s Personal Information Protection Commission stated on 24 April 2025 that DeepSeek had sent user inputs to the cloud company Volcano Engine, which DeepSeek described as a ByteDance subsidiary but the PIPC states is an independent company, without user consent for the transfer at launch; DeepSeek stopped the transfer on 10 April 2025, added an opt-out from training use and recommended corrections including destroying data already transferred ([press release](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). These authorities apply their own national laws, not GDPR.',
          },
          {
            q: 'What GDPR steps still apply if I run DeepSeek locally?',
            a: 'Running weights on your own hardware removes the transfer to DeepSeek, not your other duties. If a hosting or GPU-rental provider runs the model for you, that provider is a processor and Article 28 GDPR requires a contract with it. A data protection impact assessment may be needed under Article 35 where processing is likely to result in a high risk. Block outbound calls to the DeepSeek API on your network and in developer tools so staff do not use both, and set a rule for logs, prompt history and retention.',
          },
          {
            q: 'Which LLM is safest for GDPR-regulated data?',
            a: 'In PromptQuorum\'s assessment, the lowest transfer risk comes from any open-weight model run locally with no external API calls (Qwen, Llama or DeepSeek weights). Training-data transparency differs by model, so compare the model cards. See the <a href="/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">full GDPR LLM risk comparison</a> for a structured decision tool.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-de.webp',
    title: 'Ist DeepSeek DSGVO-sicher?',
    seoTitle: 'Ist DeepSeek DSGVO-konform? Datenschutz-Risiko 2026',
    metaDescription: 'DeepSeek DSGVO-konform? Die API speichert Daten in China ohne Angemessenheitsbeschluss; Italien und Berlin griffen ein. Lokale Gewichte vermeiden das.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Nach Einschätzung von PromptQuorum gehört die DeepSeek-API zu den riskantesten Optionen für DSGVO-regulierte Daten: Laut Datenschutzerklärung speichert DeepSeek Daten in China, und für China gibt es keinen EU-Angemessenheitsbeschluss.** Lokale Open-Weight-Modelle senden keine Prompts an DeepSeek.',
    quickAnswerTop: {
      de: {
        question: 'Ist DeepSeek DSGVO-sicher?',
        answer: 'PromptQuorum stuft die DeepSeek-API als eine der riskantesten Optionen für DSGVO-regulierte Daten ein: Laut Datenschutzerklärung speichert DeepSeek Daten in China, und für China gibt es keinen EU-Angemessenheitsbeschluss. Lokale Open-Weight-Modelle von DeepSeek senden keine Prompts an DeepSeek und haben ein anderes, deutlich geringeres Transferrisiko.',
        bullets: [
          'DeepSeek-API: Laut Datenschutzerklärung (10.02.2026) liegen Daten in China; kein EU-Angemessenheitsbeschluss für China',
          'Die italienische Garante beschränkte die Verarbeitung am 30.01.2025; die Berliner Beauftragte meldete die App am 27.06.2025, Apple und Google lehnten laut ihrem Jahresbericht 2025 eine Sperrung ab',
          'Lokale Gewichte: R1 und V4 sind MIT, das ursprüngliche V3 und Coder V2 haben eine eigene Lizenz; keine Prompts an DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Laut Datenschutzerklärung (Stand 10. Februar 2026) speichern die DeepSeek-Dienste personenbezogene Daten in China; für China gibt es keinen EU-Angemessenheitsbeschluss, API-Aufrufe sind daher Drittlandübermittlungen',
          'Standardvertragsklauseln sind ein mögliches Übermittlungsinstrument, doch eine Transferfolgenabschätzung für China ist bei sensiblen Daten schwer zu bestehen; die Berliner Beauftragte erklärte 2025, DeepSeek habe ein gleichwertiges Schutzniveau nicht überzeugend nachgewiesen',
          'Open-Weight-Modelle von DeepSeek auf eigener Hardware sind etwas anderes als die gehostete App und API: R1- und V4-Gewichte stehen unter MIT, die ursprünglichen V3- und Coder-V2-Gewichte unter der DeepSeek Model License',
          'PromptQuorum empfiehlt, personenbezogene Daten erst nach Freigabe durch Ihre Datenschutzbeauftragte bzw. Ihren Datenschutzbeauftragten oder Ihre Rechtsberatung an die DeepSeek-API zu senden; lokale Gewichte oder eine EU-gehostete Option sind die risikoärmeren Wege',
          'Allgemeine Informationen aus öffentlichen Quellen, keine Rechtsberatung; die Risikobewertungen sind eine redaktionelle Einschätzung von PromptQuorum, nicht die einer Datenschutzbehörde. Lassen Sie Ihren Fall von Ihrer bzw. Ihrem Datenschutzbeauftragten oder einer Rechtsanwältin bzw. einem Rechtsanwalt prüfen.',
        ],
      },
      body1: {
        title: 'Warum die DeepSeek-API unter der DSGVO hohes Risiko birgt',
        content: [
          'Drei Faktoren wirken bei der DeepSeek-API zusammen. Erstens: Laut Datenschutzerklärung von DeepSeek (Stand 10. Februar 2026) erhebt, verarbeitet und speichert die Betreiberin Hangzhou DeepSeek Artificial Intelligence Co., Ltd. personenbezogene Daten in der Volksrepublik China, sodass jeder API-Aufruf aus der EU eine Übermittlung in ein Drittland nach Kapitel V DSGVO (ab Art. 44) ist. Zweitens: Für China gibt es keinen EU-Angemessenheitsbeschluss (anders als für die USA mit dem EU-US Data Privacy Framework). Drittens: Chinesisches Recht, insbesondere das Nachrichtendienstgesetz und das Datensicherheitsgesetz neben dem PIPL, kann Organisationen zur Zusammenarbeit mit staatlichen Stellen verpflichten, und laut Datenschutzerklärung darf DeepSeek Daten an Strafverfolgungs- und andere Behörden weitergeben, wenn es dies für erforderlich hält, um Gesetze, Gerichtsverfahren oder behördliche Anfragen zu erfüllen.',
          'Standardvertragsklauseln (SCC) sind ein Übermittlungsinstrument nach Art. 46 DSGVO. Nach Schrems II muss der Exporteur zusätzlich in einer Transferfolgenabschätzung (TFA) prüfen, ob das Recht des Ziellands den Schutz der Daten durch die Klauseln in der Praxis zulässt. Die EDSA-Empfehlungen 01/2020 (Version 2.0 vom 18. Juni 2021) besagen: Wenn keine ergänzende Maßnahme ein im Wesentlichen gleichwertiges Schutzniveau sicherstellen kann, muss die Übermittlung vermieden, ausgesetzt oder beendet werden. Ob eine TFA für China bei sensiblen Daten bestanden werden kann, ist zweifelhaft, weil chinesische Offenlegungspflichten mit vertraglichem Schutz kollidieren können. Das ist von Ihrer bzw. Ihrem Datenschutzbeauftragten zu beurteilen und keine Feststellung einer Behörde.',
          'Das gilt für alle personenbezogenen Daten in Prompts: Personalakten, Kundendaten, medizinische Notizen, Rechtskorrespondenz. Enthalten Prompts solche Daten, entsteht beim Senden an die DeepSeek-API ein regulatorisches Risiko, das SCC allein möglicherweise nicht beseitigen. Prompts ohne Personenbezug, etwa öffentliche Texte, werfen ein kleineres DSGVO-Problem auf.',
          'Was Aufsichtsbehörden veröffentlicht haben: Die Berliner Beauftragte für Datenschutz erklärte am 27. Juni 2025, DeepSeek habe nicht überzeugend nachweisen können, dass Daten deutscher Nutzer:innen in China auf einem der EU gleichwertigen Niveau geschützt sind ([Pressemitteilung](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). Die italienische Garante ordnete am 30. Januar 2025 eine Beschränkung der Verarbeitung an ([Anordnung, italienisch](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Einzelheiten und spätere Schritte stehen in den FAQ unten.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Laut Datenschutzerklärung speichert DeepSeek personenbezogene Daten in China, und für China gibt es keinen EU-Angemessenheitsbeschluss; die DeepSeek-API gehört daher nach Einschätzung von PromptQuorum zu den größten DSGVO-Risiken bei der LLM-Nutzung.' },
          { type: 'plain-terms', text: 'Wer personenbezogene Daten an die DeepSeek-API sendet, sendet sie nach China, und chinesisches Recht kann Unternehmen zur Zusammenarbeit mit dem Staat verpflichten. Ein Vertrag hält dem möglicherweise nicht stand, deshalb muss eine EU-Organisation das Risiko vor der Nutzung selbst bewerten.' },
        ],
      },
      body2: {
        title: 'Lokale DeepSeek-Gewichte — ein völlig anderes Risikoprofil',
        content: [
          '<strong>Die Open-Weight-Modelle von DeepSeek sind ein eigenes Produkt neben der gehosteten Website, App und API. Die R1- und V4-Gewichte stehen unter der MIT-Lizenz; die ursprünglichen V3- und Coder-V2-Gewichte unter der DeepSeek Model License (einige V3-Versionen sind MIT; Modellkarte prüfen). Auf eigener Hardware ohne Verbindung zu DeepSeek-Servern betrieben, senden die Gewichte keine Prompts an DeepSeek.</strong> Das vermeidet die Übermittlung nach Art. 44 an DeepSeek, genau wie lokales Qwen oder Llama. Ihre übrigen DSGVO-Pflichten (Sicherheit, Zugriffskontrolle, Aufbewahrung und ein Vertrag mit jedem genutzten Hosting-Anbieter) gelten für den eigenen Betrieb weiter.',
          'Die Größe ist entscheidend. Das vollständige DeepSeek-R1 hat 671 Milliarden Parameter, der Ollama-Download beträgt 404 GB; die Modellkarte von V4-Pro nennt 1,6 Billionen Parameter. Beides erfordert Rechenzentrums-Hardware. Die kleinen Ollama-Tags sind andere Modelle: Laut der Ollama-Bibliothek (geprüft am 22. Dezember 2026) ist deepseek-r1:7b eine Destillation auf Qwen-Basis (4,7 GB Download), deepseek-r1:8b eine Destillation auf Qwen3-Basis (5,2 GB) und deepseek-r1:70b eine Destillation auf Llama-Basis (43 GB). Jede Destillation unterliegt zudem den Lizenzbedingungen ihres Basismodells, lesen Sie daher die Modellkarte.',
          'Eine offene Frage bleibt bei lokalem DeepSeek: die Trainingsdaten. PromptQuorum fand keine von DeepSeek veröffentlichte vollständige Beschreibung der Trainingsdaten. In hochsicheren Umgebungen (Gesundheitswesen, Recht, Behörden) kann das auch bei lokalem Betrieb relevant sein. Die Modellkarten von Qwen und Llama enthalten unterschiedlich detaillierte Angaben zu Trainingsdaten; vergleichen Sie die Modellkarten für Ihren Fall.',
          'Diese Seite bietet allgemeine Informationen auf Grundlage öffentlich dokumentierter Quellen (z. B. der [Datenschutzerklärung von DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), Stand 10. Februar 2026, und der hier verlinkten Veröffentlichungen von Aufsichtsbehörden, geprüft am 22. Dezember 2026) und stellt keine Rechtsberatung dar. Die Risikotabelle ist eine redaktionelle Einschätzung von PromptQuorum, kein Ranking einer Datenschutzbehörde. Aussagen zu Behörden geben wieder, was diese zu den genannten Terminen veröffentlicht haben; spätere Entscheidungen können existieren. Lassen Sie Ihren konkreten Fall von Ihrer bzw. Ihrem Datenschutzbeauftragten oder einer Rechtsanwältin bzw. einem Rechtsanwalt prüfen.',
        ],
        columns: ['Bereitstellung', 'Risiko laut PromptQuorum', 'Begründung', 'Empfohlene Maßnahme'],
        rows: [
          { 'Bereitstellung': 'DeepSeek App / Web / API', 'Risiko laut PromptQuorum': 'Sehr hoch', 'Begründung': 'Laut Erklärung in China gespeichert; keine Angemessenheit', 'Empfohlene Maßnahme': 'Erst DSB- oder Rechtsfreigabe einholen' },
          { 'Bereitstellung': 'DeepSeek lokal (Open Weights)', 'Risiko laut PromptQuorum': 'Niedrig', 'Begründung': 'Kein Transfer an DeepSeek; Lizenz laut Modellkarte', 'Empfohlene Maßnahme': 'Akzeptabel; Trainingsdaten nicht vollständig veröffentlicht' },
          { 'Bereitstellung': 'Qwen lokal', 'Risiko laut PromptQuorum': 'Niedrig', 'Begründung': 'Kein Transfer an Alibaba; Lizenz laut Modellkarte', 'Empfohlene Maßnahme': 'Für datensensible Nutzung geeignet' },
          { 'Bereitstellung': 'Claude / OpenAI API', 'Risiko laut PromptQuorum': 'Mittel', 'Begründung': 'US-Anbieter; EU-Region senkt, beseitigt Risiko nicht', 'Empfohlene Maßnahme': 'AVV, Transfergrundlage; EU-Region, wo angeboten' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten: DeepSeek und DSGVO',
        faqs: [
          {
            q: 'Welche Arten der DeepSeek-Nutzung senden Daten nach China?',
            a: 'Website, App und API von DeepSeek sind gehostete Dienste von DeepSeek, und die [Datenschutzerklärung](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) besagt, dass personenbezogene Daten in der Volksrepublik China gespeichert werden. Zu Planungszwecken behandelt PromptQuorum alle drei als Übermittlungen nach China. Open-Weight-Modelle, die Sie herunterladen und auf eigener Hardware betreiben, senden keine Prompts an DeepSeek. Drittanbieter, die DeepSeek-Modelle hosten, sind eigene Anbieter mit eigenen Richtlinien und Serverstandorten; prüfen Sie jeden einzeln.',
          },
          {
            q: 'Kann ich die DeepSeek-API mit Standardvertragsklauseln für die DSGVO nutzen?',
            a: 'SCC sind ein Übermittlungsinstrument nach Art. 46 DSGVO. Die Datenschutzerklärung von DeepSeek sagt nur, dass bei Bedarf geeignete Garantien genutzt werden; PromptQuorum fand kein veröffentlichtes SCC- oder Auftragsverarbeitungs-Angebot für EU-Kunden (Suche am 22. Dezember 2026). Fragen Sie DeepSeek daher schriftlich, bevor Sie sich darauf verlassen. Zusätzlich brauchen Sie eine Transferfolgenabschätzung, die chinesische Offenlegungspflichten berücksichtigt: Nach den EDSA-Empfehlungen 01/2020 muss die Übermittlung vermieden, ausgesetzt oder beendet werden, wenn keine ergänzende Maßnahme ein im Wesentlichen gleichwertiges Schutzniveau sicherstellen kann. Bei nicht personenbezogenen Daten (Code, öffentliche Texte) stellt sich das DSGVO-Transferproblem nicht in gleicher Weise.',
          },
          {
            q: 'Ist DeepSeek-R1 dasselbe wie die DeepSeek-API?',
            a: 'Nein. DeepSeek-R1 ist das Open-Weight-Modell auf Hugging Face unter MIT-Lizenz. Die DeepSeek-API ([api.deepseek.com](https://api.deepseek.com)) ist ein separater Cloud-Dienst mit Servern in China. Das DSGVO-Transferrisiko betrifft die API, nicht die Gewichte. Wird R1 lokal mit Ollama ausgeführt, gehen Ihre Prompts nirgendwohin. Beachten Sie: Die kleinen Tags sind Destillationen. <code>ollama run deepseek-r1:7b</code> basiert auf Qwen, das Tag 8b auf Qwen3 und das Tag 70b auf Llama; die Lizenzbedingungen des jeweiligen Basismodells gelten neben der MIT-Lizenz.',
          },
          {
            q: 'Was steht in der Datenschutzerklärung von DeepSeek für EU-Nutzer?',
            a: 'Die [Erklärung](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (letzte Aktualisierung 10. Februar 2026) nennt Hangzhou DeepSeek Artificial Intelligence Co., Ltd. als Verantwortliche, besagt, dass personenbezogene Daten in der Volksrepublik China gespeichert werden, und dass Daten zum Training und zur Verbesserung der Modelle genutzt werden können, wobei unter den Nutzerrechten ein Widerspruch (Opt-out) aufgeführt ist. Für EWR, Schweiz und Vereinigtes Königreich nennt sie Rechtsgrundlagen und Rechte wie Auskunft und Löschung und benennt die Prighter Group als Vertreter für EU und Vereinigtes Königreich. Sie erlaubt außerdem die Weitergabe an Strafverfolgungs- und andere Behörden, wenn DeepSeek dies für erforderlich hält, um Gesetze, Gerichtsverfahren oder behördliche Anfragen zu erfüllen. Richtlinien ändern sich; lesen Sie die aktuelle Fassung.',
          },
          {
            q: 'Was ist PIPL und warum ist es für die DSGVO relevant?',
            a: 'Chinas Datenschutzgesetz für personenbezogene Informationen (PIPL, in Kraft seit November 2021) regelt die Verarbeitung und Übermittlung personenbezogener Daten. Offenlegungspflichten gegenüber staatlichen Stellen ergeben sich aus mehreren Gesetzen – insbesondere dem Nachrichtendienstgesetz (2017) und dem Datensicherheitsgesetz (2021), die Organisationen und Bürger zur Unterstützung staatlicher Arbeit verpflichten. In der Praxis kann DeepSeek als in China tätiges Unternehmen daher verpflichtet sein, über die API verarbeitete Daten herauszugeben. SCC können eine zwingende Offenlegungspflicht im Recht des Ziellands nicht außer Kraft setzen. Das ist ein Hauptgrund, warum EU-Datenschutzbehörden Transfers nach China mit Vorsicht behandeln.',
          },
          {
            q: 'Sind EU-Datenschutzbehörden gegen DeepSeek vorgegangen, und ist DeepSeek verboten?',
            a: 'Die italienische Garante ordnete am 30. Januar 2025 mit sofortiger Wirkung eine Beschränkung der Verarbeitung der Daten italienischer Nutzer durch DeepSeek an und nannte unter anderem den fehlenden EU-Vertreter und die Speicherung der Daten in China ([Anordnung, italienisch](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Bei einer Suche am 22. Dezember 2026 wurde keine spätere Entscheidung der Garante gefunden. Am 27. Juni 2025 meldete die Berliner Beauftragte für Datenschutz die DeepSeek-App bei Apple und Google als rechtswidrigen Inhalt nach Art. 16 des Digital Services Act, nachdem DeepSeek ihrer Aufforderung vom 6. Mai 2025 nicht nachgekommen war (Apps entfernen, Übermittlung nach China einstellen oder die gesetzlichen Voraussetzungen erfüllen) ([Pressemitteilung](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). Im Jahresbericht 2025 schreibt sie, Google und Apple hätten eine Sperrung abgelehnt, und sie wolle dagegen Beschwerde nach Art. 20 DSA einlegen ([Jahresbericht](https://www.datenschutz-berlin.de/jahresbericht-2025/)). Keine der geprüften Quellen kündigt ein allgemeines Verbot von DeepSeek in Deutschland oder der EU an; die Maßnahmen betreffen App und API, nicht lokal betriebene Open Weights.',
          },
          {
            q: 'Haben Behörden außerhalb der EU gegen DeepSeek gehandelt?',
            a: 'Ja. Die japanische Datenschutzbehörde (Personal Information Protection Commission) veröffentlichte am 3. Februar 2025 (aktualisiert am 5. März 2025) einen Hinweis, wonach von DeepSeek erhobene Daten einschließlich personenbezogener Informationen auf Servern in China gespeichert werden und chinesisches Recht darauf Anwendung findet ([Hinweis, japanisch](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). Die südkoreanische Datenschutzbehörde (Personal Information Protection Commission) erklärte am 24. April 2025, DeepSeek habe Nutzereingaben ohne Einwilligung der Nutzer zum Start an den Cloud-Anbieter Volcano Engine übermittelt, den DeepSeek als Tochter von ByteDance bezeichnete, der laut Behörde aber ein unabhängiges Unternehmen ist; DeepSeek habe die Übermittlung am 10. April 2025 gestoppt, ein Opt-out vom Training ergänzt und Korrekturempfehlungen erhalten, darunter die Vernichtung bereits übermittelter Daten ([Pressemitteilung, englisch](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). Diese Behörden wenden ihr eigenes nationales Recht an, nicht die DSGVO.',
          },
          {
            q: 'Welche DSGVO-Pflichten bleiben, wenn ich DeepSeek lokal betreibe?',
            a: 'Der Betrieb der Gewichte auf eigener Hardware beseitigt die Übermittlung an DeepSeek, nicht Ihre übrigen Pflichten. Betreibt ein Hosting- oder GPU-Miet-Anbieter das Modell für Sie, ist er Auftragsverarbeiter, und Art. 28 DSGVO verlangt einen Vertrag mit ihm. Eine Datenschutz-Folgenabschätzung kann nach Art. 35 nötig sein, wenn die Verarbeitung voraussichtlich ein hohes Risiko mit sich bringt. Sperren Sie ausgehende Aufrufe zur DeepSeek-API im Netzwerk und in Entwicklerwerkzeugen, damit Mitarbeitende nicht beides nutzen, und legen Sie Regeln für Logs, Prompt-Verläufe und Aufbewahrung fest.',
          },
          {
            q: 'Welches LLM ist für DSGVO-regulierte Daten am sichersten?',
            a: 'Nach Einschätzung von PromptQuorum entsteht das geringste Transferrisiko bei jedem lokal betriebenen Open-Weight-Modell ohne externe API-Aufrufe (Qwen, Llama oder DeepSeek-Gewichte). Die Transparenz bei Trainingsdaten unterscheidet sich je Modell; vergleichen Sie die Modellkarten. Ein strukturiertes Entscheidungswerkzeug bietet der <a href="/de/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">vollständige DSGVO-LLM-Risikovergleich</a>.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-fr.webp',
    title: 'DeepSeek est-il sûr au regard du RGPD ?',
    seoTitle: 'DeepSeek est-il conforme au RGPD ? API vs local 2026',
    metaDescription: 'DeepSeek en entreprise et RGPD : l\'API stocke les données en Chine, sans adéquation ; l\'Italie et Berlin sont intervenues. Le local évite le transfert.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Selon l\'évaluation de PromptQuorum, l\'API DeepSeek figure parmi les options les plus risquées pour les données soumises au RGPD : selon sa politique, DeepSeek stocke les données en Chine, sans décision d\'adéquation de l\'UE.** Les modèles open-weight en local n\'envoient aucun prompt à DeepSeek.',
    quickAnswerTop: {
      fr: {
        question: 'DeepSeek est-il sûr au regard du RGPD ?',
        answer: 'PromptQuorum classe l\'API DeepSeek parmi les options les plus risquées pour les données soumises au RGPD : selon sa politique, DeepSeek stocke les données en Chine, et l\'UE n\'a pas de décision d\'adéquation pour la Chine. Les poids open-weight en local n\'envoient aucun prompt à DeepSeek.',
        bullets: [
          'API DeepSeek : selon sa politique (10 févr. 2026), données stockées en Chine ; pas de décision d\'adéquation UE pour la Chine',
          'Le Garante italien a limité le traitement le 30 janv. 2025 ; la commissaire de Berlin a signalé l\'application le 27 juin 2025, Apple et Google ont refusé de la bloquer selon son rapport 2025',
          'Poids locaux : R1 et V4 sont sous MIT, le V3 d\'origine et Coder V2 ont leur propre licence ; aucun prompt envoyé à DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Selon sa politique de confidentialité (version du 10 février 2026), les services DeepSeek stockent les données personnelles en Chine ; l\'UE n\'a pas de décision d\'adéquation pour la Chine, donc les appels API sont des transferts vers un pays tiers',
          'Les CCT sont un instrument de transfert possible, mais une évaluation d\'impact du transfert (EIT) pour la Chine est difficile à valider pour les données sensibles ; la commissaire de Berlin a indiqué en 2025 que DeepSeek n\'avait pas démontré de façon convaincante une protection équivalente',
          'Les modèles open-weight DeepSeek exécutés sur votre matériel diffèrent de l\'application et de l\'API hébergées : les poids R1 et V4 sont sous licence MIT, ceux du V3 d\'origine et de Coder V2 sous la DeepSeek Model License',
          'PromptQuorum recommande de ne pas envoyer de données personnelles à l\'API DeepSeek avant validation par votre délégué à la protection des données ou un juriste ; les poids locaux ou une option hébergée dans l\'UE sont les voies à moindre risque',
          'Informations générales issues de sources publiques, et non un conseil juridique ; les niveaux de risque sont une appréciation éditoriale de PromptQuorum, pas celle d\'une autorité de protection des données. Faites évaluer votre cas par votre délégué à la protection des données ou un avocat.',
        ],
      },
      body1: {
        title: 'Pourquoi l\'API DeepSeek est à haut risque sous le RGPD',
        content: [
          'Trois facteurs se cumulent pour l\'API DeepSeek. Premièrement : selon la politique de confidentialité de DeepSeek (version du 10 février 2026), l\'exploitant Hangzhou DeepSeek Artificial Intelligence Co., Ltd. collecte, traite et stocke les données personnelles en République populaire de Chine, si bien que chaque appel API depuis l\'UE est un transfert vers un pays tiers au sens du chapitre V du RGPD (article 44 et suivants). Deuxièmement : l\'UE n\'a pas de décision d\'adéquation pour la Chine (contrairement aux États-Unis, avec le EU-US Data Privacy Framework). Troisièmement : le droit chinois, notamment la loi sur le renseignement national et la loi sur la sécurité des données en plus de la PIPL, peut obliger les organisations à coopérer avec les autorités, et la politique indique que DeepSeek peut partager des données avec les forces de l\'ordre et les autorités publiques lorsqu\'elle estime cela nécessaire pour respecter la loi, une procédure judiciaire ou des demandes gouvernementales.',
          'Les clauses contractuelles types (CCT) sont un instrument de transfert prévu à l\'article 46 du RGPD. Depuis Schrems II, l\'exportateur doit aussi évaluer, dans une évaluation d\'impact du transfert (EIT), si le droit du pays de destination permet aux clauses de protéger réellement les données. Les recommandations 01/2020 du CEPD (version 2.0 du 18 juin 2021) indiquent que, si aucune mesure supplémentaire ne peut garantir un niveau de protection essentiellement équivalent, il faut éviter, suspendre ou mettre fin au transfert. Qu\'une EIT pour la Chine puisse être validée pour des données sensibles est douteux, car les obligations chinoises de divulgation peuvent entrer en conflit avec la protection contractuelle. C\'est à votre délégué à la protection des données d\'en juger ; ce n\'est pas une constatation d\'une autorité.',
          'Cela vaut pour toutes les données personnelles contenues dans les prompts : dossiers RH, données clients, notes médicales, correspondance juridique. Si vos prompts en contiennent, leur envoi à l\'API DeepSeek crée une exposition réglementaire que les CCT seules peuvent ne pas résoudre. Des prompts sans données personnelles, comme un texte public, posent un problème RGPD plus limité.',
          'Ce que les autorités ont publié : la commissaire de Berlin à la protection des données a déclaré le 27 juin 2025 que DeepSeek n\'avait pas démontré de façon convaincante que les données d\'utilisateurs allemands en Chine sont protégées à un niveau équivalent à celui de l\'UE ([communiqué, en allemand](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). Le Garante italien a ordonné le 30 janvier 2025 une limitation du traitement ([décision, en italien](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Les détails et les suites figurent dans la FAQ ci-dessous.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Selon sa politique de confidentialité, DeepSeek stocke les données personnelles en Chine, et l\'UE n\'a pas de décision d\'adéquation pour la Chine ; l\'API DeepSeek figure donc, selon l\'évaluation de PromptQuorum, parmi les risques RGPD les plus élevés pour un LLM.' },
          { type: 'plain-terms', text: 'Envoyer des données personnelles à l\'API DeepSeek revient à les envoyer en Chine, et le droit chinois peut obliger les entreprises à coopérer avec l\'État. Un contrat peut ne pas y résister : une organisation de l\'UE doit donc évaluer elle-même le risque avant d\'utiliser l\'API.' },
        ],
      },
      body2: {
        title: 'Poids locaux DeepSeek — un profil de risque totalement différent',
        content: [
          '<strong>Les modèles open-weight de DeepSeek sont un produit distinct de son site, de son application et de son API hébergés. Les poids R1 et V4 sont publiés sous licence MIT ; ceux de V3 (version d\'origine) et de Coder V2 sont sous la DeepSeek Model License (certaines versions de V3 sont sous MIT ; vérifiez chaque fiche modèle). Exécutés sur votre propre matériel sans connexion aux serveurs de DeepSeek, les poids n\'envoient aucun prompt à DeepSeek.</strong> Cela évite le transfert de l\'article 44 vers DeepSeek, comme avec Qwen ou Llama en local. Vos autres obligations RGPD (sécurité, contrôle d\'accès, conservation, et un contrat avec tout hébergeur utilisé) continuent de s\'appliquer à votre propre déploiement.',
          'La taille compte. DeepSeek-R1 complet compte 671 milliards de paramètres et son téléchargement Ollama pèse 404 Go ; la fiche modèle de V4-Pro indique 1,6 billion de paramètres. Les deux exigent du matériel de centre de données. Les petits tags Ollama sont d\'autres modèles : selon la bibliothèque Ollama (consultée le 22 décembre 2026), deepseek-r1:7b est une distillation basée sur Qwen (téléchargement de 4,7 Go), deepseek-r1:8b une distillation basée sur Qwen3 (5,2 Go) et deepseek-r1:70b une distillation basée sur Llama (43 Go). Chaque distillation porte aussi les conditions de licence de son modèle de base : lisez la fiche modèle.',
          'Une question reste ouverte pour DeepSeek local : les données d\'entraînement. PromptQuorum n\'a trouvé aucune description complète, publiée par DeepSeek, des données utilisées pour entraîner ces modèles. Pour les environnements à haute assurance (santé, juridique, administration), cela peut compter même en déploiement local. Les fiches modèles de Qwen et de Llama donnent des informations plus ou moins détaillées sur les données d\'entraînement ; comparez-les pour votre cas.',
          'Cette page fournit des informations générales fondées sur des sources publiques (par exemple la [politique de confidentialité de DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), version du 10 février 2026, et les publications d\'autorités liées ici, consultées le 22 décembre 2026) et ne constitue pas un conseil juridique. Le tableau des risques est une appréciation éditoriale de PromptQuorum, et non un classement établi par une autorité de protection des données. Les propos sur les autorités décrivent ce qu\'elles ont publié aux dates indiquées ; des décisions ultérieures peuvent exister. Faites évaluer votre situation par votre délégué à la protection des données ou un avocat.',
        ],
        columns: ['Déploiement', 'Risque selon PromptQuorum', 'Raison', 'Action recommandée'],
        rows: [
          { 'Déploiement': 'DeepSeek appli / web / API', 'Risque selon PromptQuorum': 'Très élevé', 'Raison': 'Stockage en Chine selon la politique ; pas d\'adéquation', 'Action recommandée': 'Validation DPO ou juridique préalable' },
          { 'Déploiement': 'DeepSeek local (open weights)', 'Risque selon PromptQuorum': 'Faible', 'Raison': 'Pas de transfert à DeepSeek ; licence selon la fiche', 'Action recommandée': 'Acceptable ; données d\'entraînement non publiées en entier' },
          { 'Déploiement': 'Qwen local', 'Risque selon PromptQuorum': 'Faible', 'Raison': 'Pas de transfert à Alibaba ; licence selon la fiche', 'Action recommandée': 'Adapté aux usages sensibles' },
          { 'Déploiement': 'Claude / OpenAI API', 'Risque selon PromptQuorum': 'Moyen', 'Raison': 'Fournisseur US ; région UE réduit le risque sans l\'éliminer', 'Action recommandée': 'DPA, base de transfert ; région UE si proposée' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides : DeepSeek et RGPD',
        faqs: [
          {
            q: 'Quelles utilisations de DeepSeek envoient des données en Chine ?',
            a: 'Le site, l\'application et l\'API de DeepSeek sont des services hébergés exploités par DeepSeek, et sa [politique de confidentialité](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) indique que les données personnelles sont stockées en République populaire de Chine. Pour la planification, PromptQuorum traite les trois comme des transferts vers la Chine. Les modèles open-weight téléchargés et exécutés sur votre propre matériel n\'envoient aucun prompt à DeepSeek. Les hébergeurs tiers qui proposent des modèles DeepSeek sont des fournisseurs distincts, avec leurs propres politiques et lieux de serveurs : vérifiez-les un par un.',
          },
          {
            q: 'Puis-je utiliser l\'API DeepSeek avec des CCT pour le RGPD ?',
            a: 'Les CCT sont un instrument de transfert prévu à l\'article 46 du RGPD. La politique de DeepSeek dit seulement que des garanties appropriées seront utilisées lorsque c\'est requis ; PromptQuorum n\'a trouvé aucune offre publiée de CCT ni d\'accord de sous-traitance pour les clients de l\'UE (consulté le 22 décembre 2026) : demandez-le à DeepSeek par écrit avant de vous y fier. Il faut aussi une évaluation d\'impact du transfert qui pèse les obligations chinoises de divulgation : selon les recommandations 01/2020 du CEPD, si aucune mesure supplémentaire ne garantit un niveau de protection essentiellement équivalent, le transfert doit être évité, suspendu ou arrêté. Pour des données non personnelles (code, texte public), la question du transfert RGPD ne se pose pas de la même façon.',
          },
          {
            q: 'DeepSeek-R1 est-il identique à l\'API DeepSeek ?',
            a: 'Non. DeepSeek-R1 est le modèle open-weight publié sur Hugging Face sous licence MIT. L\'API DeepSeek ([api.deepseek.com](https://api.deepseek.com)) est un service cloud distinct dont les serveurs sont en Chine. Le risque de transfert RGPD concerne l\'API, pas les poids. Exécuter R1 en local avec Ollama n\'envoie vos prompts nulle part. Attention : les petits tags sont des distillations. <code>ollama run deepseek-r1:7b</code> est basé sur Qwen, le tag 8b sur Qwen3 et le tag 70b sur Llama ; les conditions de licence de chaque modèle de base s\'appliquent en plus de la licence MIT.',
          },
          {
            q: 'Que dit la politique de confidentialité de DeepSeek pour les utilisateurs de l\'UE ?',
            a: 'La [politique](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (dernière mise à jour le 10 février 2026) désigne Hangzhou DeepSeek Artificial Intelligence Co., Ltd. comme responsable du traitement, indique que les données personnelles sont stockées en République populaire de Chine et que les données peuvent servir à entraîner et améliorer ses modèles, avec une possibilité d\'opposition (opt-out) parmi les droits des utilisateurs. Pour l\'EEE, la Suisse et le Royaume-Uni, elle liste des bases juridiques et des droits comme l\'accès et l\'effacement, et désigne Prighter Group comme représentant pour l\'UE et le Royaume-Uni. Elle permet aussi le partage avec les forces de l\'ordre et les autorités publiques lorsque DeepSeek l\'estime nécessaire pour respecter la loi, une procédure judiciaire ou des demandes gouvernementales. Les politiques évoluent : lisez la version en vigueur.',
          },
          {
            q: 'Qu\'est-ce que la PIPL et pourquoi est-ce important pour le RGPD ?',
            a: 'La loi chinoise sur la protection des informations personnelles (PIPL, en vigueur depuis novembre 2021) encadre le traitement et le transfert des informations personnelles. Les obligations de divulgation envers les autorités de l\'État découlent de plusieurs lois — notamment la loi sur le renseignement national (2017) et la loi sur la sécurité des données (2021) — qui obligent organisations et citoyens à soutenir le travail de l\'État. En pratique, DeepSeek, entreprise opérant en Chine, peut donc être tenue de remettre des données traitées via son API. Les CCT ne peuvent pas neutraliser une obligation de divulgation impérative du droit du pays de destination. C\'est l\'une des raisons pour lesquelles les autorités de protection des données de l\'UE traitent les transferts vers la Chine avec prudence.',
          },
          {
            q: 'Des autorités de l\'UE ont-elles agi contre DeepSeek, et est-il interdit ?',
            a: 'Le Garante italien a ordonné le 30 janvier 2025, avec effet immédiat, une limitation du traitement des données des utilisateurs italiens par DeepSeek, en citant notamment l\'absence de représentant dans l\'UE et le stockage des données en Chine ([décision, en italien](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Aucune décision ultérieure du Garante n\'a été trouvée lors d\'une recherche le 22 décembre 2026. Le 27 juin 2025, la commissaire de Berlin à la protection des données a signalé l\'application DeepSeek à Apple et Google comme contenu illicite au titre de l\'article 16 du Digital Services Act, après que DeepSeek n\'a pas donné suite à sa demande du 6 mai 2025 (retirer les applications, cesser le transfert vers la Chine ou remplir les conditions légales) ([communiqué, en allemand](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). Dans son rapport annuel 2025, elle indique que Google et Apple ont refusé de bloquer l\'application et qu\'elle compte déposer une plainte au titre de l\'article 20 du DSA ([rapport annuel, en allemand](https://www.datenschutz-berlin.de/jahresbericht-2025/)). Aucune des sources consultées n\'annonce d\'interdiction générale de DeepSeek en Allemagne ou dans l\'UE, et ces mesures visent l\'application et l\'API, pas les poids ouverts exécutés en local.',
          },
          {
            q: 'Des autorités hors de l\'UE ont-elles agi contre DeepSeek ?',
            a: 'Oui. La Commission japonaise de protection des informations personnelles a publié le 3 février 2025 (mise à jour le 5 mars 2025) un avis indiquant que les données obtenues par DeepSeek, y compris des informations personnelles, sont stockées sur des serveurs en Chine et que le droit chinois s\'y applique ([avis, en japonais](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). La Commission sud-coréenne de protection des informations personnelles a déclaré le 24 avril 2025 que DeepSeek avait envoyé des saisies d\'utilisateurs à la société de cloud Volcano Engine, que DeepSeek décrit comme une filiale de ByteDance mais que la commission présente comme une société indépendante, sans consentement des utilisateurs au transfert au lancement ; DeepSeek a arrêté ce transfert le 10 avril 2025, ajouté une option de refus de l\'entraînement et reçu des recommandations de correction, dont la destruction des données déjà transférées ([communiqué, en anglais](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). Ces autorités appliquent leur propre droit national, pas le RGPD.',
          },
          {
            q: 'Quelles obligations RGPD restent si j\'exécute DeepSeek en local ?',
            a: 'Exécuter les poids sur votre propre matériel supprime le transfert vers DeepSeek, pas vos autres obligations. Si un hébergeur ou un loueur de GPU fait tourner le modèle pour vous, il est sous-traitant et l\'article 28 du RGPD exige un contrat avec lui. Une analyse d\'impact relative à la protection des données peut être nécessaire au titre de l\'article 35 lorsque le traitement est susceptible d\'engendrer un risque élevé. Bloquez les appels sortants vers l\'API DeepSeek sur votre réseau et dans les outils de développement pour que le personnel n\'utilise pas les deux, et fixez des règles pour les journaux, l\'historique des prompts et la conservation.',
          },
          {
            q: 'Quel LLM est le plus sûr pour les données réglementées RGPD ?',
            a: 'Selon l\'évaluation de PromptQuorum, le risque de transfert le plus faible vient de tout modèle open-weight exécuté en local sans appel API externe (poids Qwen, Llama ou DeepSeek). La transparence sur les données d\'entraînement varie selon le modèle : comparez les fiches modèles. Consultez la <a href="/fr/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">comparaison complète des risques RGPD des LLMs</a> pour un outil de décision structuré.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-ja.webp',
    title: 'DeepSeekはGDPR的に安全ですか？',
    seoTitle: 'DeepSeekのGDPR危険性｜APIとローカル比較',
    metaDescription: 'DeepSeek APIはデータを中国に保存し、EUの十分性認定がありません。イタリアとベルリンが措置を取りました。ローカル実行なら移転を避けられます。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**PromptQuorumの評価では、DeepSeek APIはGDPR規制対象データにとって最もリスクの高い選択肢の一つです。DeepSeekのプライバシーポリシーによれば個人データは中国に保存され、中国にはEUの十分性認定がありません。** ローカルのオープンウェイトモデルはプロンプトをDeepSeekに送りません。',
    quickAnswerTop: {
      ja: {
        question: 'DeepSeekはGDPR的に安全ですか？',
        answer: 'PromptQuorumは、DeepSeek APIをGDPR規制対象データにとって最もリスクの高い選択肢の一つと評価しています。DeepSeekのプライバシーポリシーによればデータは中国に保存され、中国にはEUの十分性認定がありません。ローカルで動かすオープンウェイトモデルはプロンプトをDeepSeekに送らず、移転リスクは大きく異なり、はるかに低くなります。',
        bullets: [
          'DeepSeek API：プライバシーポリシー（2026年2月10日版）によればデータは中国に保存、中国のEU十分性認定なし',
          'イタリアのGaranteは2025年1月30日に処理を制限。ベルリンの監督官は2025年6月27日にアプリを通報し、2025年の年次報告書によればAppleとGoogleは遮断を拒否',
          'ローカル重み：R1とV4はMIT、当初のV3とCoder V2は独自ライセンス。プロンプトはDeepSeekに送られない',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'プライバシーポリシー（2026年2月10日版）によれば、DeepSeekのサービスは個人データを中国に保存します。中国にはEUの十分性認定がないため、APIの呼び出しは第三国移転になります',
          'SCCは移転手段の一つですが、中国についてのTIAは機微データでは通過が難しく、ベルリンの監督官は2025年に、DeepSeekが同等の保護水準を十分に示せなかったと述べました',
          '自社のハードウェアで動かすDeepSeekのオープンウェイトモデルは、ホスト型のアプリやAPIとは別物です。R1とV4の重みはMIT、当初のV3とCoder V2の重みはDeepSeek Model Licenseです',
          'PromptQuorumは、データ保護責任者または弁護士の承認を得るまで、個人データをDeepSeek APIに送らないことを推奨します。ローカル重みやEUホストの選択肢が低リスクの道です',
          '公開情報に基づく一般的な情報であり、法的助言ではありません。リスク評価はPromptQuorum編集部の評価であり、データ保護当局のものではありません。個別のケースはデータ保護責任者または弁護士にご確認ください。',
        ],
      },
      body1: {
        title: 'DeepSeek APIがGDPR下で高リスクな理由',
        content: [
          'DeepSeek APIでは3つの要因が重なります。第一：DeepSeekのプライバシーポリシー（2026年2月10日版）によれば、運営会社Hangzhou DeepSeek Artificial Intelligence Co., Ltd.は個人データを中華人民共和国内で収集・処理・保存するため、EUからのAPI呼び出しはすべてGDPR第5章（第44条以下）の第三国移転になります。第二：中国にはEUの十分性認定がありません（EU-USデータプライバシーフレームワークのある米国とは異なります）。第三：中国法は、PIPLに加えて特に国家情報法とデータセキュリティ法により、組織に国家機関への協力を義務付けることがあり、同ポリシーは、法令・法的手続・政府の要請に従うために必要と信じる場合、DeepSeekが法執行機関や公的機関とデータを共有し得ると述べています。',
          '標準契約条項（SCC）はGDPR第46条の移転手段の一つです。Schrems II以降、輸出者は、移転先国の法律によって条項が実際にデータを保護できるかを、移転影響評価（TIA）で評価する必要もあります。EDPBの勧告01/2020（2021年6月18日、バージョン2.0）は、実質的に同等の保護を確保できる補完的措置がない場合、移転を避け、停止し、または終了しなければならないとしています。中国について機微データでTIAを通過できるかは疑問です。中国法上の開示義務が契約上の保護と衝突し得るためです。これはデータ保護責任者が評価すべき事項であり、当局の認定ではありません。',
          'これはプロンプトに含まれるすべての個人データ（人事記録、顧客情報、医療メモ、法的書類）に当てはまります。そうしたデータをDeepSeek APIに送ると、SCCだけでは解消できない規制上のリスクが生じ得ます。公開テキストなど個人データを含まないプロンプトでは、GDPR上の問題は小さくなります。',
          '監督当局が公表した内容：ベルリンのデータ保護監督官は2025年6月27日、DeepSeekはドイツの利用者のデータが中国でEUと同等の水準で保護されていることを説得力をもって示せなかったと述べました（[プレスリリース、ドイツ語](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)）。イタリアのGaranteは2025年1月30日に処理の制限を命じました（[命令、イタリア語](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)）。詳細と後続の動きは下のFAQにあります。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'プライバシーポリシーによればDeepSeekは個人データを中国に保存し、中国にはEUの十分性認定がないため、PromptQuorumの評価では、DeepSeek APIはLLM利用におけるGDPRリスクが最も高い部類に入ります。' },
          { type: 'plain-terms', text: '個人データをDeepSeek APIに送ることは中国に送ることを意味し、中国法は企業に国家への協力を義務付けることがあります。契約がそれに耐えられない可能性があるため、EUの組織は利用前に自らリスクを評価する必要があります。' },
        ],
      },
      body2: {
        title: 'ローカルDeepSeek重み——まったく異なるリスクプロファイル',
        content: [
          '<strong>DeepSeekのオープンウェイトモデルは、ホスト型のウェブサイト、アプリ、APIとは別製品です。R1とV4の重みはMITライセンスで公開されており、当初のV3とCoder V2の重みはDeepSeek Model Licenseです（一部のV3リリースはMITのため、各モデルカードで確認してください）。DeepSeekのサーバーに接続せず自社のハードウェアで実行すれば、重みはプロンプトをDeepSeekに送りません。</strong>これによりDeepSeekへの第44条の移転は避けられます。ローカルのQwenやLlamaと同様です。セキュリティ、アクセス管理、保存期間、利用するホスティング事業者との契約など、その他のGDPR上の義務は自社の運用に引き続き適用されます。',
          'サイズが重要です。完全版のDeepSeek-R1は6710億パラメータで、Ollamaのダウンロードは404 GBです。V4-Proのモデルカードは1.6兆パラメータとしています。いずれもデータセンター級のハードウェアが必要です。小さなOllamaタグは別のモデルです。Ollamaライブラリ（2026年12月22日確認）によれば、deepseek-r1:7bはQwenベースの蒸留モデル（ダウンロード4.7 GB）、deepseek-r1:8bはQwen3ベースの蒸留モデル（5.2 GB）、deepseek-r1:70bはLlamaベースの蒸留モデル（43 GB）です。各蒸留モデルにはベースモデルのライセンス条件も適用されるため、モデルカードを確認してください。',
          'ローカルDeepSeekに残る問題は訓練データです。確認できた範囲では、DeepSeekはこれらのモデルの訓練に使ったデータの全容を公開していません。医療・法務・政府などの高保証環境では、ローカル展開でもこの点が関係する場合があります。QwenやLlamaのモデルカードには訓練データに関する情報が詳しさに差はあれ載っているため、ご自身のケースで比較してください。',
          'このページは公開情報（例：[DeepSeekのプライバシーポリシー](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（2026年2月10日版）や、ここにリンクした監督当局の公表資料。2026年12月22日確認）に基づく一般的な情報であり、法的助言ではありません。リスク表はPromptQuorum編集部の評価であり、データ保護当局によるランキングではありません。当局に関する記述は、示した日付時点で公表された内容であり、その後の決定が存在する可能性があります。個別のケースについては、データ保護責任者または弁護士にご確認ください。',
        ],
        columns: ['展開方法', 'PromptQuorum評価リスク', '理由', '推奨アクション'],
        rows: [
          { '展開方法': 'DeepSeek アプリ/Web/API', 'PromptQuorum評価リスク': '非常に高い', '理由': 'ポリシー上は中国に保存、十分性認定なし', '推奨アクション': '先にDPOか法務の承認を得る' },
          { '展開方法': 'DeepSeek ローカル（オープンウェイト）', 'PromptQuorum評価リスク': '低', '理由': 'DeepSeekへの移転なし、ライセンスはカード参照', '推奨アクション': '許容可能、訓練データは全容未公開' },
          { '展開方法': 'Qwen ローカル', 'PromptQuorum評価リスク': '低', '理由': 'Alibabaへの移転なし、ライセンスはカード参照', '推奨アクション': 'データ機密用途に適する' },
          { '展開方法': 'Claude / OpenAI API', 'PromptQuorum評価リスク': '中', '理由': '米国事業者、EUリージョンで低減するが残る', '推奨アクション': 'DPAと移転根拠が必要、提供があればEU' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'DeepSeekとGDPRに関するよくある質問',
        faqs: [
          {
            q: 'DeepSeekのどの使い方でデータが中国に送られますか？',
            a: 'DeepSeekのウェブサイト、アプリ、APIはDeepSeekが運営するホスト型サービスで、[プライバシーポリシー](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)は個人データが中華人民共和国内に保存されると述べています。PromptQuorumは計画上、この3つをいずれも中国への移転として扱います。ダウンロードして自社のハードウェアで動かすオープンウェイトモデルは、プロンプトをDeepSeekに送りません。DeepSeekのモデルを提供するサードパーティのホストは別の事業者で、ポリシーもサーバーの所在地も異なるため、一つずつ確認してください。',
          },
          {
            q: 'GDPRのためにSCCでDeepSeek APIを使用できますか？',
            a: 'SCCはGDPR第46条の移転手段の一つです。DeepSeekのポリシーは、必要な場合に適切な保護措置を用いるとだけ述べており、EU顧客向けのSCCやデータ処理契約の公開された提供は確認できませんでした（2026年12月22日確認）。頼る前にDeepSeekへ書面で確認してください。中国法上の開示義務を考慮する移転影響評価（TIA）も必要です。EDPBの勧告01/2020によれば、実質的に同等の保護を確保できる補完的措置がない場合、移転は避け、停止し、または終了しなければなりません。個人データを含まないデータ（コード、公開テキスト）では、GDPRの移転問題は同じ形では生じません。',
          },
          {
            q: 'DeepSeek R1はDeepSeek APIと同じものですか？',
            a: 'いいえ。DeepSeek R1は、MITライセンスでHugging Faceに公開されているオープンウェイトモデルです。DeepSeek API（[api.deepseek.com](https://api.deepseek.com)）は、サーバーが中国にある別のクラウドサービスです。GDPRの移転リスクはAPIに関するもので、重みには当てはまりません。OllamaでR1をローカル実行すれば、プロンプトはどこにも送信されません。小さなタグは蒸留モデルである点に注意してください。<code>ollama run deepseek-r1:7b</code>はQwenベース、8bタグはQwen3ベース、70bタグはLlamaベースで、MITライセンスに加えて各ベースモデルのライセンス条件が適用されます。',
          },
          {
            q: 'DeepSeekのプライバシーポリシーはEUの利用者について何と述べていますか？',
            a: '[ポリシー](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（最終更新2026年2月10日）は、Hangzhou DeepSeek Artificial Intelligence Co., Ltd.を管理者とし、個人データは中華人民共和国内に保存されること、データはモデルの訓練・改善に使われ得ること（利用者の権利としてオプトアウトが挙げられています）を述べています。EEA、スイス、英国向けには法的根拠とアクセス・消去などの権利を示し、EUおよび英国の代理人としてPrighter Groupを挙げています。また、法令・法的手続・政府の要請に従うために必要だとDeepSeekが信じる場合、法執行機関や公的機関との共有を認めています。ポリシーは変更されるため、最新版をご確認ください。',
          },
          {
            q: 'PIPLとは何ですか？なぜGDPRにとって重要ですか？',
            a: '中国の個人情報保護法（PIPL、2021年11月施行）は、個人情報の処理と移転を規律します。国家機関への開示義務は複数の法律に由来し、特に国家情報法（2017年）とデータセキュリティ法（2021年）は、組織や市民に国家の活動への協力を義務付けています。実際には、中国で事業を行うDeepSeekは、API経由で処理されたデータの提出を求められる可能性があります。SCCは、移転先国の法律上の強制的な開示義務を覆すことはできません。これが、EUのデータ保護当局が中国への移転を慎重に扱う主な理由の一つです。',
          },
          {
            q: 'EUのデータ保護当局はDeepSeekに措置を取りましたか。禁止されていますか？',
            a: 'イタリアのGaranteは2025年1月30日、即時の効力でDeepSeekによるイタリア利用者のデータ処理の制限を命じ、とりわけEU内の代理人の不在とデータの中国での保存を挙げました（[命令、イタリア語](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)）。2026年12月22日時点で、Garanteによる後続の決定は確認できませんでした。2025年6月27日、ベルリンのデータ保護監督官は、2025年5月6日の要請（アプリの削除、中国への移転の停止、または法的要件の充足）にDeepSeekが従わなかったため、デジタルサービス法（DSA）第16条に基づきDeepSeekアプリを違法コンテンツとしてAppleとGoogleに通報しました（[プレスリリース、ドイツ語](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)）。2025年の年次報告書で同監督官は、GoogleとAppleが遮断を拒否したこと、これに対しDSA第20条に基づく異議申立てを行う意向であることを述べています（[年次報告書、ドイツ語](https://www.datenschutz-berlin.de/jahresbericht-2025/)）。確認した情報源に、ドイツやEUでのDeepSeekの全面的な禁止を告げるものはなく、これらの措置の対象はアプリとAPIであり、ローカルで実行するオープンウェイトではありません。',
          },
          {
            q: 'EU以外の当局はDeepSeekに対して措置を取りましたか？',
            a: 'はい。日本の個人情報保護委員会は2025年2月3日（2025年3月5日更新）、DeepSeekが取得したデータ（個人情報を含む）は中国所在のサーバーに保存され、中国の法令が適用されると情報提供しました（[情報提供ページ](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)）。韓国の個人情報保護委員会は2025年4月24日、DeepSeekが利用者の入力内容を、DeepSeekがByteDanceの子会社と説明するが同委員会は独立した法人としているクラウド事業者Volcano Engineへ、サービス開始時に利用者の同意なく送信していたと発表しました。DeepSeekは2025年4月10日に送信を停止し、訓練利用のオプトアウトを追加し、すでに移転したデータの破棄を含む是正勧告を受けました（[プレスリリース、英語](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)）。これらの当局は、GDPRではなく自国の法律を適用しています。',
          },
          {
            q: 'DeepSeekをローカルで動かす場合、GDPR上どの義務が残りますか？',
            a: '自社のハードウェアで重みを動かせば、DeepSeekへの移転はなくなりますが、その他の義務は残ります。ホスティング事業者やGPUレンタル事業者がモデルを代わりに運用する場合、その事業者は処理者となり、GDPR第28条により契約が必要です。処理が高いリスクをもたらす可能性が高い場合は、第35条に基づくデータ保護影響評価が必要になることがあります。担当者が両方を使わないよう、ネットワークと開発ツールでDeepSeek APIへの外向き通信を遮断し、ログ、プロンプト履歴、保存期間のルールを定めてください。',
          },
          {
            q: 'GDPR規制対象データに最も安全なLLMはどれですか？',
            a: 'PromptQuorumの評価では、外部API呼び出しなしでローカル実行するオープンウェイトモデル（Qwen、Llama、DeepSeekの重みなど）が、移転リスクを最も低くできます。訓練データの透明性はモデルごとに異なるため、モデルカードを比較してください。構造化された判断ツールとして<a href="/ja/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">GDPR LLMリスク比較全文</a>があります。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-zh.webp',
    title: 'DeepSeek在GDPR方面安全吗？',
    seoTitle: 'DeepSeek符合GDPR吗？API与本地权重对比',
    metaDescription: 'DeepSeek符合GDPR吗？据其隐私政策，API数据存储在中国，欧盟无充分性认定，意大利和柏林已采取行动。本地运行开源权重可避免向DeepSeek传输。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**按PromptQuorum的评估，DeepSeek API是GDPR监管数据中风险最高的选项之一：据DeepSeek的隐私政策，个人数据存储在中国，而欧盟对中国没有充分性认定。** 本地运行的开源权重模型不会向DeepSeek发送提示词。',
    quickAnswerTop: {
      zh: {
        question: 'DeepSeek在GDPR方面安全吗？',
        answer: 'PromptQuorum将DeepSeek API评为GDPR监管数据中风险最高的选项之一：DeepSeek的隐私政策称数据存储在中国，而欧盟没有对中国的充分性认定。本地运行的DeepSeek开源权重模型不会向DeepSeek发送提示词，传输风险明显不同且低得多。',
        bullets: [
          'DeepSeek API：据其隐私政策（2026年2月10日版），数据存储在中国；欧盟无对中国的充分性认定',
          '意大利Garante于2025年1月30日限制处理；柏林专员于2025年6月27日举报该应用，据其2025年年度报告，苹果和谷歌拒绝封锁',
          '本地权重：R1和V4为MIT，最初的V3和Coder V2有各自许可；提示词不会发送给DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '据其隐私政策（2026年2月10日版），DeepSeek的服务将个人数据存储在中国；欧盟对中国没有充分性认定，因此API调用属于第三国传输',
          'SCCs是可能的传输工具，但针对中国的TIA在敏感数据上很难通过；柏林专员在2025年表示，DeepSeek未能令人信服地证明提供同等保护',
          '在自有硬件上运行的DeepSeek开源权重模型不同于托管的应用和API：R1和V4权重为MIT，最初的V3和Coder V2权重适用DeepSeek Model License',
          'PromptQuorum建议，在数据保护官或律师批准之前，不要把个人数据发送到DeepSeek API；本地权重或欧盟托管选项风险更低',
          '本文是基于公开来源的一般信息，不构成法律建议；风险评级是PromptQuorum的编辑评估，并非数据保护机构的评级。请让您的数据保护官或律师评估您的具体情况。',
        ],
      },
      body1: {
        title: 'DeepSeek API在GDPR下高风险的原因',
        content: [
          'DeepSeek API有三个叠加因素。第一：据DeepSeek的隐私政策（2026年2月10日版），运营方Hangzhou DeepSeek Artificial Intelligence Co., Ltd.在中华人民共和国境内收集、处理并存储个人数据，因此来自欧盟的每次API调用都构成GDPR第五章（第44条起）所指的第三国传输。第二：欧盟对中国没有充分性认定（与拥有欧美数据隐私框架的美国不同）。第三：中国法律，尤其是《国家情报法》和《数据安全法》以及PIPL，可以要求组织配合国家机关；该政策称，DeepSeek在其认为为遵守法律、法律程序或政府要求所必需时，可与执法机构和公共机关共享数据。',
          '标准合同条款（SCCs）是GDPR第46条规定的传输工具之一。Schrems II之后，数据输出方还必须通过传输影响评估（TIA）评估目的地国法律是否使这些条款在实践中真正保护数据。EDPB第01/2020号建议（2021年6月18日，2.0版）指出，如果没有任何补充措施能够确保实质等同的保护水平，就必须避免、中止或终止该传输。针对中国的TIA能否在敏感数据上通过，存在疑问，因为中国的披露义务可能与合同保护相冲突。这应由您的数据保护官评估，并非监管机构的结论。',
          '这适用于提示词中的所有个人数据：HR记录、客户信息、医疗笔记、法律文件。如果提示词包含此类数据，发送到DeepSeek API会产生SCCs单独可能无法解决的监管风险。不含个人数据的提示词（如公开文本）带来的GDPR问题较小。',
          '监管机构已发布的内容：柏林数据保护专员于2025年6月27日表示，DeepSeek未能令人信服地证明德国用户在中国的数据受到与欧盟同等水平的保护（[新闻稿，德文](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)）。意大利Garante于2025年1月30日下令限制处理（[决定，意大利文](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)）。详情及后续进展见下方常见问题。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '据其隐私政策，DeepSeek将个人数据存储在中国，而欧盟对中国没有充分性认定；因此按PromptQuorum的评估，DeepSeek API是使用LLM时GDPR风险最高的选项之一。' },
          { type: 'plain-terms', text: '把个人数据发送到DeepSeek API，就是把数据发往中国，而中国法律可以要求企业配合国家。合同可能无法抵御这一点，因此欧盟组织在使用API之前必须自行评估风险。' },
        ],
      },
      body2: {
        title: '本地DeepSeek权重——完全不同的风险状况',
        content: [
          '<strong>DeepSeek的开源权重模型与其托管的网站、应用和API是不同的产品。R1和V4的权重以MIT许可发布；最初的V3和Coder V2权重适用DeepSeek Model License（部分V3版本为MIT，请查看各模型卡）。在自有硬件上运行、不连接DeepSeek服务器时，这些权重不会向DeepSeek发送提示词。</strong>这避免了向DeepSeek传输所涉的第44条问题，与本地Qwen或Llama相同。安全、访问控制、保留期限以及与所用托管服务商的合同等其他GDPR义务，仍适用于您自己的部署。',
          '体量很重要。完整的DeepSeek-R1有6710亿参数，Ollama下载量为404 GB；V4-Pro模型卡列出1.6万亿参数。两者都需要数据中心级硬件。小型Ollama标签是不同的模型：据Ollama库页面（2026年12月22日查看），deepseek-r1:7b是基于Qwen的蒸馏模型（下载4.7 GB），deepseek-r1:8b是基于Qwen3的蒸馏模型（5.2 GB），deepseek-r1:70b是基于Llama的蒸馏模型（43 GB）。每个蒸馏模型还适用其基础模型的许可条款，请阅读模型卡。',
          '本地DeepSeek仍有一个未决问题：训练数据。PromptQuorum未找到DeepSeek公布的这些模型所用训练数据的完整说明。对于高保证环境（医疗、法律、政府），即使是本地部署，这一点也可能相关。Qwen和Llama的模型卡对训练数据提供了详略不一的信息，请结合您的情况对比模型卡。',
          '本页提供基于公开来源（如[DeepSeek隐私政策](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（2026年2月10日版）以及此处链接的监管机构公开文件，2026年12月22日查看）的一般信息，不构成法律建议。风险表是PromptQuorum的编辑评估，并非数据保护机构的排名。关于监管机构的表述反映其在所示日期发布的内容，之后可能有新的决定。请让您的数据保护官或律师评估您的具体情况。',
        ],
        columns: ['部署方式', 'PromptQuorum风险评级', '原因', '推荐操作'],
        rows: [
          { '部署方式': 'DeepSeek应用/网页/API', 'PromptQuorum风险评级': '很高', '原因': '政策称存储在中国；无充分性认定', '推荐操作': '先取得DPO或法务批准' },
          { '部署方式': 'DeepSeek本地（开源权重）', 'PromptQuorum风险评级': '低', '原因': '不向DeepSeek传输；许可见模型卡', '推荐操作': '可接受；训练数据未完整公布' },
          { '部署方式': 'Qwen本地', 'PromptQuorum风险评级': '低', '原因': '不向阿里巴巴传输；许可见模型卡', '推荐操作': '适合数据敏感用途' },
          { '部署方式': 'Claude / OpenAI API', 'PromptQuorum风险评级': '中', '原因': '美国服务商；欧盟区域降低但不消除风险', '推荐操作': '需DPA和传输依据；如有则选欧盟区域' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'DeepSeek与GDPR快速解答',
        faqs: [
          {
            q: '哪些DeepSeek使用方式会把数据发送到中国？',
            a: 'DeepSeek的网站、应用和API都是DeepSeek运营的托管服务，其[隐私政策](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)称个人数据存储在中华人民共和国。出于规划目的，PromptQuorum将三者都视为向中国的传输。下载后在自有硬件上运行的开源权重模型不会向DeepSeek发送提示词。提供DeepSeek模型的第三方托管方是独立的服务商，有各自的政策和服务器位置，请逐一核查。',
          },
          {
            q: '我可以用标准合同条款在GDPR下使用DeepSeek API吗？',
            a: 'SCCs是GDPR第46条规定的传输工具之一。DeepSeek的政策只说在需要时会采取适当保障措施；PromptQuorum未找到面向欧盟客户公开提供的SCCs或数据处理协议（2026年12月22日查看），因此请在依赖之前书面向DeepSeek确认。您还需要一份权衡中国披露义务的传输影响评估：按EDPB第01/2020号建议，如果没有补充措施能确保实质等同的保护水平，就必须避免、中止或终止传输。对于非个人数据（代码、公开文本），GDPR传输问题的情形有所不同。',
          },
          {
            q: 'DeepSeek-R1与DeepSeek API是同一回事吗？',
            a: '不是。DeepSeek-R1是以MIT许可发布在Hugging Face上的开源权重模型。DeepSeek API（[api.deepseek.com](https://api.deepseek.com)）是服务器位于中国的独立云服务。GDPR传输风险适用于API，而非权重。通过Ollama本地运行R1，提示词不会发往任何地方。请注意，小型标签是蒸馏模型：<code>ollama run deepseek-r1:7b</code>基于Qwen，8b标签基于Qwen3，70b标签基于Llama，除MIT许可外还适用各基础模型的许可条款。',
          },
          {
            q: 'DeepSeek的隐私政策对欧盟用户有哪些说明？',
            a: '该[政策](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（最近更新于2026年2月10日）将Hangzhou DeepSeek Artificial Intelligence Co., Ltd.列为数据控制者，称个人数据存储在中华人民共和国，并称数据可用于训练和改进其模型，用户权利中列有退出（opt-out）选项。对于欧洲经济区、瑞士和英国，它列出了法律依据以及访问、删除等权利，并指定Prighter Group为欧盟和英国的代表。它还允许在DeepSeek认为为遵守法律、法律程序或政府要求所必需时，与执法机构和公共机关共享数据。政策会变化，请阅读现行版本。',
          },
          {
            q: 'PIPL是什么？为什么对GDPR重要？',
            a: '中国个人信息保护法（PIPL，2021年11月生效）规范个人信息的处理与传输。向国家机关披露的义务源自多部法律——尤其是《国家情报法》（2017年）和《数据安全法》（2021年），它们要求组织和公民支持国家工作。实际上，在中国运营的DeepSeek可能被要求交出通过API处理的数据。SCCs无法推翻目的地国法律中的强制披露义务。这是欧盟数据保护机构对向中国传输持谨慎态度的主要原因之一。',
          },
          {
            q: '欧盟数据保护机构是否对DeepSeek采取过行动？它被禁止了吗？',
            a: '意大利Garante于2025年1月30日下令立即限制DeepSeek处理意大利用户的数据，并特别提到未指定欧盟代表以及数据存储在中国（[决定，意大利文](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)）。在2026年12月22日的检索中未发现Garante的后续决定。2025年6月27日，柏林数据保护专员在DeepSeek未遵从其2025年5月6日的要求（下架应用、停止向中国传输或满足法律要求）后，依据《数字服务法》（DSA）第16条，将DeepSeek应用作为非法内容向苹果和谷歌举报（[新闻稿，德文](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)）。在2025年年度报告中，她称谷歌和苹果拒绝封锁该应用，她打算依据DSA第20条提出申诉（[年度报告，德文](https://www.datenschutz-berlin.de/jahresbericht-2025/)）。所查阅的来源均未宣布在德国或欧盟全面禁止DeepSeek，这些措施针对应用和API，而非本地运行的开源权重。',
          },
          {
            q: '欧盟以外的监管机构是否对DeepSeek采取过行动？',
            a: '是的。日本个人信息保护委员会于2025年2月3日（2025年3月5日更新）发布说明，称DeepSeek获取的数据（包括个人信息）存储在位于中国的服务器上，并适用中国法律（[说明，日文](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)）。韩国个人信息保护委员会于2025年4月24日表示，DeepSeek在服务上线时未经用户同意，就把用户输入内容发送给云服务公司Volcano Engine（DeepSeek称其为字节跳动的子公司，该委员会称其为独立法人）；DeepSeek已于2025年4月10日停止该传输，增加了退出训练使用的选项，并收到包括销毁已传输数据在内的整改建议（[新闻稿，英文](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)）。这些机构适用的是各自的本国法律，而非GDPR。',
          },
          {
            q: '在本地运行DeepSeek时，还有哪些GDPR义务？',
            a: '在自有硬件上运行权重，可消除向DeepSeek的传输，但不消除您的其他义务。如果托管或GPU租赁服务商替您运行模型，该服务商是处理者，GDPR第28条要求与其签订合同。当处理可能带来高风险时，第35条可能要求进行数据保护影响评估。请在网络和开发工具中阻止对DeepSeek API的外发调用，避免员工两者并用，并制定日志、提示词历史和保留期限的规则。',
          },
          {
            q: 'GDPR监管数据最安全的LLM是哪个？',
            a: 'PromptQuorum的评估认为，不调用外部API、在本地运行的开源权重模型（Qwen、Llama或DeepSeek权重）传输风险最低。不同模型的训练数据透明度不同，请对比模型卡。结构化决策工具请参阅<a href="/zh/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">GDPR LLM风险完整对比</a>。',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-pt.webp',
    title: 'O DeepSeek é seguro para uso sob o RGPD?',
    seoTitle: 'DeepSeek é seguro para o RGPD? API ou local 2026',
    metaDescription: 'O DeepSeek cumpre o RGPD? A API guarda dados na China sem decisão de adequação; Itália e Berlim agiram. Pesos locais evitam a transferência.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Na avaliação da PromptQuorum, a API do DeepSeek está entre as opções de maior risco para dados sujeitos ao RGPD: segundo sua política, armazena dados na China, e a UE não tem decisão de adequação para a China.** Pesos abertos executados localmente não enviam prompts ao DeepSeek.',
    quickAnswerTop: {
      pt: {
        question: 'O DeepSeek é seguro para uso sob o RGPD?',
        answer: 'A PromptQuorum coloca a API do DeepSeek entre as opções de maior risco para dados sujeitos ao RGPD: segundo sua política, o DeepSeek armazena dados na China, e a UE não tem decisão de adequação para a China. Pesos abertos executados localmente não enviam prompts ao DeepSeek.',
        bullets: [
          'API do DeepSeek: segundo sua política (10 fev. 2026), dados armazenados na China; sem decisão de adequação da UE para a China',
          'A Garante italiana limitou o tratamento em 30 jan. 2025; a comissária de Berlim denunciou o app em 27 jun. 2025 e Apple e Google recusaram bloquear, segundo seu relatório de 2025',
          'Pesos locais: R1 e V4 são MIT, o V3 original e o Coder V2 têm licença própria; nenhum prompt vai ao DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Segundo sua política de privacidade (versão de 10 de fevereiro de 2026), os serviços do DeepSeek armazenam dados pessoais na China; a UE não tem decisão de adequação para a China, então chamadas à API são transferências para país terceiro',
          'As CCT são um instrumento de transferência possível, mas uma Avaliação de Impacto da Transferência (AIT) para a China é difícil de superar com dados sensíveis; a comissária de Berlim declarou em 2025 que o DeepSeek não demonstrou de forma convincente proteção equivalente',
          'Os modelos de pesos abertos do DeepSeek executados no seu hardware são diferentes do app e da API hospedados: os pesos do R1 e do V4 são MIT, e os do V3 original e do Coder V2 usam a DeepSeek Model License',
          'A PromptQuorum recomenda não enviar dados pessoais à API do DeepSeek antes da aprovação do seu encarregado de proteção de dados ou de um advogado; pesos locais ou uma opção hospedada na UE são os caminhos de menor risco',
          'Informações gerais baseadas em fontes públicas, não aconselhamento jurídico; os níveis de risco são uma avaliação editorial da PromptQuorum, não de uma autoridade de proteção de dados. Peça ao seu encarregado de proteção de dados ou a um advogado que avalie o seu caso.',
        ],
      },
      body1: {
        title: 'Por que a API do DeepSeek tem alto risco sob o RGPD',
        content: [
          'Três fatores se acumulam na API do DeepSeek. Primeiro: segundo a política de privacidade do DeepSeek (versão de 10 de fevereiro de 2026), a operadora Hangzhou DeepSeek Artificial Intelligence Co., Ltd. coleta, trata e armazena dados pessoais na República Popular da China, de modo que cada chamada à API a partir da UE é uma transferência para país terceiro conforme o capítulo V do RGPD (artigo 44 e seguintes). Segundo: a UE não tem decisão de adequação para a China (ao contrário dos EUA, que têm o Quadro de Privacidade de Dados UE-EUA). Terceiro: a legislação chinesa, em especial a Lei de Inteligência Nacional e a Lei de Segurança de Dados além da PIPL, pode obrigar organizações a cooperar com autoridades estatais, e a política afirma que o DeepSeek pode compartilhar dados com autoridades policiais e públicas quando considerar necessário para cumprir a lei, um processo legal ou solicitações governamentais.',
          'As Cláusulas Contratuais Padrão (CCT) são um instrumento de transferência do artigo 46 do RGPD. Após o Schrems II, o exportador deve ainda avaliar, em uma Avaliação de Impacto da Transferência (AIT), se a lei do país de destino permite que as cláusulas protejam de fato os dados. As Recomendações 01/2020 do CEPD (versão 2.0, de 18 de junho de 2021) afirmam que, se nenhuma medida suplementar puder garantir um nível de proteção essencialmente equivalente, é preciso evitar, suspender ou encerrar a transferência. É duvidoso que uma AIT para a China possa ser superada com dados sensíveis, porque deveres chineses de divulgação podem colidir com a proteção contratual. Essa é uma avaliação para o seu encarregado de proteção de dados, não uma conclusão de uma autoridade.',
          'Isso vale para qualquer dado pessoal nos prompts: registros de RH, informações de clientes, notas médicas, correspondência jurídica. Se seus prompts contiverem esses dados, enviá-los à API do DeepSeek cria exposição regulatória que as CCT sozinhas podem não resolver. Prompts sem dados pessoais, como um texto público, levantam um problema menor de RGPD.',
          'O que as autoridades publicaram: a Comissária de Proteção de Dados de Berlim declarou em 27 de junho de 2025 que o DeepSeek não demonstrou de forma convincente que os dados de usuários alemães na China estejam protegidos em nível equivalente ao da UE ([comunicado, em alemão](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). A Garante italiana determinou em 30 de janeiro de 2025 uma limitação do tratamento ([decisão, em italiano](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Detalhes e passos posteriores estão no FAQ abaixo.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Segundo sua política de privacidade, o DeepSeek armazena dados pessoais na China e a UE não tem decisão de adequação para a China; por isso, na avaliação da PromptQuorum, a API do DeepSeek está entre os maiores riscos de RGPD ao usar LLMs.' },
          { type: 'plain-terms', text: 'Enviar dados pessoais à API do DeepSeek é enviá-los à China, e a lei chinesa pode obrigar empresas a cooperar com o Estado. Um contrato pode não resistir a isso, então uma organização da UE precisa avaliar o risco por conta própria antes de usar a API.' },
        ],
      },
      body2: {
        title: 'Pesos locais do DeepSeek — um perfil de risco completamente diferente',
        content: [
          '<strong>Os modelos de pesos abertos do DeepSeek são um produto distinto do seu site, app e API hospedados. Os pesos do R1 e do V4 são publicados sob licença MIT; os do V3 (versão original) e do Coder V2 usam a DeepSeek Model License (algumas versões do V3 são MIT; confira a ficha de cada modelo). Executados no seu próprio hardware, sem conexão com os servidores do DeepSeek, os pesos não enviam prompts ao DeepSeek.</strong> Isso evita a transferência do artigo 44 para o DeepSeek, assim como Qwen ou Llama locais. Suas demais obrigações do RGPD (segurança, controle de acesso, retenção e um contrato com qualquer provedor de hospedagem que você use) continuam valendo para a sua própria implantação.',
          'O tamanho importa. O DeepSeek-R1 completo tem 671 bilhões de parâmetros e seu download no Ollama é de 404 GB; a ficha do V4-Pro lista 1,6 trilhão de parâmetros. Ambos exigem hardware de data center. As tags pequenas do Ollama são outros modelos: segundo a biblioteca do Ollama (consultada em 22 de dezembro de 2026), deepseek-r1:7b é uma destilação baseada em Qwen (download de 4,7 GB), deepseek-r1:8b uma destilação baseada em Qwen3 (5,2 GB) e deepseek-r1:70b uma destilação baseada em Llama (43 GB). Cada destilação também carrega as condições de licença do seu modelo base, então leia a ficha do modelo.',
          'Resta uma pergunta em aberto para o DeepSeek local: os dados de treinamento. A PromptQuorum não encontrou uma descrição completa, publicada pelo DeepSeek, dos dados usados para treinar esses modelos. Em ambientes de alta garantia (saúde, jurídico, governo), isso pode ser relevante mesmo em implantação local. As fichas de Qwen e Llama trazem informações sobre dados de treinamento com níveis variados de detalhe; compare-as para o seu caso.',
          'Esta página traz informações gerais baseadas em fontes públicas (por exemplo, a [política de privacidade do DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), versão de 10 de fevereiro de 2026, e as publicações de autoridades citadas aqui, consultadas em 22 de dezembro de 2026) e não constitui aconselhamento jurídico. A tabela de riscos é uma avaliação editorial da PromptQuorum, não um ranking de uma autoridade de proteção de dados. As afirmações sobre autoridades descrevem o que elas publicaram nas datas indicadas; podem existir decisões posteriores. Peça ao seu encarregado de proteção de dados ou a um advogado que avalie o seu caso concreto.',
        ],
        columns: ['Implantação', 'Risco (PromptQuorum)', 'Motivo', 'Ação recomendada'],
        rows: [
          { 'Implantação': 'DeepSeek app / web / API', 'Risco (PromptQuorum)': 'Muito alto', 'Motivo': 'Dados na China segundo a política; sem adequação', 'Ação recomendada': 'Obter aval do DPO ou jurídico antes' },
          { 'Implantação': 'DeepSeek local (pesos abertos)', 'Risco (PromptQuorum)': 'Baixo', 'Motivo': 'Sem transferência ao DeepSeek; licença na ficha', 'Ação recomendada': 'Aceitável; dados de treino não totalmente públicos' },
          { 'Implantação': 'Qwen local', 'Risco (PromptQuorum)': 'Baixo', 'Motivo': 'Sem transferência à Alibaba; licença na ficha', 'Ação recomendada': 'Adequado para uso com dados sensíveis' },
          { 'Implantação': 'Claude / OpenAI API', 'Risco (PromptQuorum)': 'Médio', 'Motivo': 'Provedor dos EUA; região UE reduz, não elimina', 'Ação recomendada': 'DPA, base de transferência; região UE se houver' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas: DeepSeek e o RGPD',
        faqs: [
          {
            q: 'Quais formas de usar o DeepSeek enviam dados à China?',
            a: 'O site, o app e a API do DeepSeek são serviços hospedados operados pelo DeepSeek, e sua [política de privacidade](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) afirma que armazena dados pessoais na República Popular da China. Para fins de planejamento, a PromptQuorum trata os três como transferências para a China. Modelos de pesos abertos baixados e executados no seu próprio hardware não enviam prompts ao DeepSeek. Hospedagens de terceiros que oferecem modelos DeepSeek são outros provedores, com políticas e locais de servidores próprios; verifique cada um.',
          },
          {
            q: 'Posso usar a API do DeepSeek com Cláusulas Contratuais Padrão para o RGPD?',
            a: 'As CCT são um instrumento de transferência do artigo 46 do RGPD. A política do DeepSeek diz apenas que usará salvaguardas adequadas quando necessário; a PromptQuorum não encontrou oferta publicada de CCT nem de contrato de operador para clientes da UE (consultado em 22 de dezembro de 2026), então peça por escrito ao DeepSeek antes de confiar nela. Você também precisa de uma avaliação de impacto da transferência que pondere os deveres chineses de divulgação: segundo as Recomendações 01/2020 do CEPD, se nenhuma medida suplementar puder garantir um nível de proteção essencialmente equivalente, a transferência deve ser evitada, suspensa ou encerrada. Para dados não pessoais (código, texto público), a questão de transferência do RGPD não se coloca do mesmo modo.',
          },
          {
            q: 'DeepSeek-R1 é a mesma coisa que a API do DeepSeek?',
            a: 'Não. DeepSeek-R1 é o modelo de pesos abertos publicado no Hugging Face sob licença MIT. A API do DeepSeek ([api.deepseek.com](https://api.deepseek.com)) é um serviço de nuvem distinto, com servidores na China. O risco de transferência do RGPD se aplica à API, não aos pesos. Executar o R1 localmente com o Ollama não envia seus prompts a lugar nenhum. Observe que as tags pequenas são destilações: <code>ollama run deepseek-r1:7b</code> é baseada em Qwen, a tag 8b em Qwen3 e a tag 70b em Llama, e as condições de licença de cada modelo base valem junto com a licença MIT.',
          },
          {
            q: 'O que a política de privacidade do DeepSeek diz para usuários da UE?',
            a: 'A [política](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (última atualização em 10 de fevereiro de 2026) nomeia a Hangzhou DeepSeek Artificial Intelligence Co., Ltd. como controladora, afirma que os dados pessoais são armazenados na República Popular da China e que os dados podem ser usados para treinar e melhorar seus modelos, com uma opção de recusa (opt-out) entre os direitos dos usuários. Para o EEE, a Suíça e o Reino Unido, lista bases legais e direitos como acesso e exclusão, e nomeia a Prighter Group como representante para a UE e o Reino Unido. Também permite o compartilhamento com autoridades policiais e públicas quando o DeepSeek considerar necessário para cumprir a lei, um processo legal ou solicitações governamentais. Políticas mudam: leia a versão vigente.',
          },
          {
            q: 'O que é a PIPL e por que importa para o RGPD?',
            a: 'A Lei de Proteção de Informações Pessoais da China (PIPL), em vigor desde novembro de 2021, regula o tratamento e a transferência de informações pessoais. Os deveres de divulgação perante autoridades estatais decorrem de várias leis — em especial a Lei de Inteligência Nacional (2017) e a Lei de Segurança de Dados (2021) — que obrigam organizações e cidadãos a apoiar o trabalho do Estado. Na prática, o DeepSeek, como empresa que opera na China, pode ser obrigado a entregar dados processados por meio da API. As CCT não podem anular uma obrigação imperativa de divulgação prevista na lei do país de destino. Essa é uma das principais razões pelas quais as autoridades de proteção de dados da UE tratam transferências para a China com cautela.',
          },
          {
            q: 'As autoridades da UE agiram contra o DeepSeek, e ele é proibido?',
            a: 'A Garante italiana determinou em 30 de janeiro de 2025, com efeito imediato, uma limitação do tratamento de dados de usuários italianos pelo DeepSeek, citando entre outros pontos a ausência de representante na UE e o armazenamento dos dados na China ([decisão, em italiano](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Em busca feita em 22 de dezembro de 2026, nenhuma decisão posterior da Garante foi encontrada. Em 27 de junho de 2025, a Comissária de Proteção de Dados de Berlim denunciou o app do DeepSeek à Apple e ao Google como conteúdo ilícito com base no artigo 16 da Lei de Serviços Digitais (DSA), depois que o DeepSeek não atendeu ao seu pedido de 6 de maio de 2025 (retirar os apps, cessar a transferência para a China ou cumprir os requisitos legais) ([comunicado, em alemão](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). No relatório anual de 2025, ela afirma que Google e Apple recusaram bloquear o app e que pretende apresentar uma reclamação com base no artigo 20 da DSA ([relatório anual, em alemão](https://www.datenschutz-berlin.de/jahresbericht-2025/)). Nenhuma das fontes consultadas anuncia uma proibição geral do DeepSeek na Alemanha ou na UE, e essas medidas dizem respeito ao app e à API, não aos pesos abertos executados localmente.',
          },
          {
            q: 'Autoridades fora da UE agiram contra o DeepSeek?',
            a: 'Sim. A Comissão de Proteção de Informações Pessoais do Japão publicou em 3 de fevereiro de 2025 (atualizado em 5 de março de 2025) um aviso afirmando que os dados obtidos pelo DeepSeek, incluindo informações pessoais, são armazenados em servidores na China e que a legislação chinesa se aplica a eles ([aviso, em japonês](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). A Comissão de Proteção de Informações Pessoais da Coreia do Sul declarou em 24 de abril de 2025 que o DeepSeek havia enviado entradas de usuários à empresa de nuvem Volcano Engine, que o DeepSeek descreveu como subsidiária da ByteDance e que a comissão descreve como empresa independente, sem consentimento dos usuários para a transferência no lançamento; o DeepSeek interrompeu a transferência em 10 de abril de 2025, adicionou uma opção de recusa do uso para treinamento e recebeu recomendações de correção, incluindo destruir os dados já transferidos ([comunicado, em inglês](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). Essas autoridades aplicam suas próprias leis nacionais, não o RGPD.',
          },
          {
            q: 'Quais obrigações do RGPD continuam se eu executar o DeepSeek localmente?',
            a: 'Executar os pesos no seu próprio hardware elimina a transferência ao DeepSeek, não as suas demais obrigações. Se um provedor de hospedagem ou de aluguel de GPU executa o modelo por você, esse provedor é operador e o artigo 28 do RGPD exige um contrato com ele. Pode ser necessária uma avaliação de impacto sobre a proteção de dados nos termos do artigo 35 quando o tratamento for suscetível de resultar em alto risco. Bloqueie chamadas de saída para a API do DeepSeek na sua rede e nas ferramentas de desenvolvimento para que a equipe não use as duas, e defina regras para logs, histórico de prompts e retenção.',
          },
          {
            q: 'Qual LLM é o mais seguro para dados regulados pelo RGPD?',
            a: 'Na avaliação da PromptQuorum, o menor risco de transferência vem de qualquer modelo de pesos abertos executado localmente, sem chamadas a APIs externas (pesos de Qwen, Llama ou DeepSeek). A transparência sobre dados de treinamento varia conforme o modelo, então compare as fichas. Consulte a <a href="/pt/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">comparação completa de riscos RGPD entre LLMs</a> para uma ferramenta de decisão estruturada.',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-es.webp',
    title: '¿Es seguro usar DeepSeek bajo el RGPD?',
    seoTitle: '¿DeepSeek es segura? RGPD, API y pesos locales 2026',
    metaDescription: '¿Es segura DeepSeek bajo el RGPD? La API guarda datos en China sin adecuación; Italia y Berlín actuaron. Los pesos locales evitan la transferencia.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Según la valoración de PromptQuorum, la API de DeepSeek figura entre las opciones de mayor riesgo para datos sujetos al RGPD: según su política, almacena datos en China, y la UE no tiene decisión de adecuación para China.** Los pesos abiertos en local no envían prompts a DeepSeek.',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro usar DeepSeek bajo el RGPD?',
        answer: 'PromptQuorum sitúa la API de DeepSeek entre las opciones de mayor riesgo para datos sujetos al RGPD: según su política, DeepSeek almacena los datos en China, y la UE no tiene decisión de adecuación para China. Los pesos abiertos en local no envían prompts a DeepSeek.',
        bullets: [
          'API de DeepSeek: según su política (10 feb. 2026), datos almacenados en China; sin decisión de adecuación de la UE para China',
          'La Garante italiana limitó el tratamiento el 30 ene. 2025; la comisionada de Berlín notificó la app el 27 jun. 2025 y Apple y Google se negaron a bloquearla, según su informe de 2025',
          'Pesos locales: R1 y V4 son MIT, el V3 original y Coder V2 tienen licencia propia; ningún prompt va a DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Según su política de privacidad (versión del 10 de febrero de 2026), los servicios de DeepSeek almacenan datos personales en China; la UE no tiene decisión de adecuación para China, por lo que las llamadas a la API son transferencias a un tercer país',
          'Las CCT son un instrumento de transferencia posible, pero una evaluación de impacto de la transferencia (EIT) para China es difícil de superar con datos sensibles; la comisionada de Berlín afirmó en 2025 que DeepSeek no demostró de forma convincente una protección equivalente',
          'Los modelos de pesos abiertos de DeepSeek ejecutados en tu hardware son distintos de la app y la API alojadas: los pesos de R1 y V4 son MIT, y los del V3 original y de Coder V2 usan la DeepSeek Model License',
          'PromptQuorum recomienda no enviar datos personales a la API de DeepSeek hasta que tu delegado de protección de datos o un abogado lo apruebe; los pesos locales o una opción alojada en la UE son las vías de menor riesgo',
          'Información general basada en fuentes públicas, no asesoramiento jurídico; los niveles de riesgo son una valoración editorial de PromptQuorum, no de una autoridad de protección de datos. Haz que tu delegado de protección de datos o un abogado evalúe tu caso.',
        ],
      },
      body1: {
        title: 'Por qué la API de DeepSeek tiene alto riesgo bajo el RGPD',
        content: [
          'En la API de DeepSeek se acumulan tres factores. Primero: según la política de privacidad de DeepSeek (versión del 10 de febrero de 2026), la operadora Hangzhou DeepSeek Artificial Intelligence Co., Ltd. recopila, trata y almacena datos personales en la República Popular China, de modo que cada llamada a la API desde la UE es una transferencia a un tercer país según el capítulo V del RGPD (artículo 44 y siguientes). Segundo: la UE no tiene decisión de adecuación para China (a diferencia de EE. UU., con el Marco de Privacidad de Datos UE-EE. UU.). Tercero: la legislación china, en particular la Ley de Inteligencia Nacional y la Ley de Seguridad de Datos además de la PIPL, puede obligar a las organizaciones a cooperar con las autoridades estatales, y la política indica que DeepSeek puede compartir datos con las fuerzas de seguridad y las autoridades públicas cuando lo considere necesario para cumplir la ley, un procedimiento legal o solicitudes gubernamentales.',
          'Las Cláusulas Contractuales Tipo (CCT) son un instrumento de transferencia del artículo 46 del RGPD. Tras Schrems II, el exportador debe además evaluar, en una evaluación de impacto de la transferencia (EIT), si el derecho del país de destino permite que las cláusulas protejan realmente los datos. Las Recomendaciones 01/2020 del CEPD (versión 2.0, 18 de junio de 2021) indican que, si ninguna medida suplementaria puede garantizar un nivel de protección esencialmente equivalente, debes evitar, suspender o poner fin a la transferencia. Que una EIT para China pueda superarse con datos sensibles es dudoso, porque los deberes chinos de divulgación pueden chocar con la protección contractual. Es una valoración para tu delegado de protección de datos, no una conclusión de una autoridad.',
          'Esto se aplica a cualquier dato personal en los prompts: registros de RR. HH., información de clientes, notas médicas, correspondencia legal. Si tus prompts contienen estos datos, enviarlos a la API de DeepSeek crea una exposición regulatoria que las CCT por sí solas pueden no resolver. Los prompts sin datos personales, como un texto público, plantean un problema menor de RGPD.',
          'Lo que han publicado las autoridades: la Comisionada de Protección de Datos de Berlín declaró el 27 de junio de 2025 que DeepSeek no había demostrado de forma convincente que los datos de usuarios alemanes en China estén protegidos a un nivel equivalente al de la UE ([nota de prensa, en alemán](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). La Garante italiana ordenó el 30 de enero de 2025 una limitación del tratamiento ([resolución, en italiano](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). Los detalles y los pasos posteriores están en las preguntas frecuentes.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Según su política de privacidad, DeepSeek almacena datos personales en China y la UE no tiene decisión de adecuación para China; por eso, en la valoración de PromptQuorum, la API de DeepSeek figura entre los mayores riesgos de RGPD al usar LLMs.' },
          { type: 'plain-terms', text: 'Enviar datos personales a la API de DeepSeek es enviarlos a China, y la ley china puede obligar a las empresas a cooperar con el Estado. Un contrato puede no resistirlo, así que una organización de la UE debe evaluar el riesgo por sí misma antes de usar la API.' },
        ],
      },
      body2: {
        title: 'Pesos locales de DeepSeek — un perfil de riesgo completamente diferente',
        content: [
          '<strong>Los modelos de pesos abiertos de DeepSeek son un producto distinto de su sitio web, su app y su API alojados. Los pesos de R1 y V4 se publican bajo licencia MIT; los de V3 (versión original) y Coder V2 usan la DeepSeek Model License (algunas versiones de V3 son MIT; comprueba la ficha de cada modelo). Ejecutados en tu propio hardware sin conexión a los servidores de DeepSeek, los pesos no envían prompts a DeepSeek.</strong> Eso evita la transferencia del artículo 44 hacia DeepSeek, igual que con Qwen o Llama locales. Tus demás obligaciones del RGPD (seguridad, control de acceso, conservación y un contrato con cualquier proveedor de alojamiento que uses) siguen aplicándose a tu propio despliegue.',
          'El tamaño importa. DeepSeek-R1 completo tiene 671 000 millones de parámetros y su descarga en Ollama es de 404 GB; la ficha de V4-Pro indica 1,6 billones de parámetros. Ambos requieren hardware de centro de datos. Las etiquetas pequeñas de Ollama son otros modelos: según la biblioteca de Ollama (consultada el 22 de diciembre de 2026), deepseek-r1:7b es una destilación basada en Qwen (descarga de 4,7 GB), deepseek-r1:8b una destilación basada en Qwen3 (5,2 GB) y deepseek-r1:70b una destilación basada en Llama (43 GB). Cada destilación lleva además las condiciones de licencia de su modelo base, así que lee la ficha del modelo.',
          'Queda una pregunta abierta para DeepSeek local: los datos de entrenamiento. PromptQuorum no encontró una descripción completa, publicada por DeepSeek, de los datos usados para entrenar estos modelos. En entornos de alta garantía (sanidad, legal, administración pública) esto puede ser relevante incluso en despliegue local. Las fichas de Qwen y Llama ofrecen información sobre los datos de entrenamiento con distinto nivel de detalle; compáralas para tu caso.',
          'Esta página ofrece información general basada en fuentes públicas (por ejemplo, la [política de privacidad de DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), versión del 10 de febrero de 2026, y las publicaciones de autoridades enlazadas aquí, consultadas el 22 de diciembre de 2026) y no constituye asesoramiento jurídico. La tabla de riesgos es una valoración editorial de PromptQuorum, no una clasificación de una autoridad de protección de datos. Las afirmaciones sobre autoridades describen lo que publicaron en las fechas indicadas; pueden existir decisiones posteriores. Haz que tu delegado de protección de datos o un abogado evalúe tu caso concreto.',
        ],
        columns: ['Despliegue', 'Riesgo según PromptQuorum', 'Motivo', 'Acción recomendada'],
        rows: [
          { 'Despliegue': 'DeepSeek app / web / API', 'Riesgo según PromptQuorum': 'Muy alto', 'Motivo': 'Según su política, datos en China; sin adecuación', 'Acción recomendada': 'Pedir antes visto bueno del DPD o legal' },
          { 'Despliegue': 'DeepSeek local (pesos abiertos)', 'Riesgo según PromptQuorum': 'Bajo', 'Motivo': 'Sin transferencia a DeepSeek; licencia en la ficha', 'Acción recomendada': 'Aceptable; datos de entrenamiento no publicados' },
          { 'Despliegue': 'Qwen local', 'Riesgo según PromptQuorum': 'Bajo', 'Motivo': 'Sin transferencia a Alibaba; licencia en la ficha', 'Acción recomendada': 'Apto para uso con datos sensibles' },
          { 'Despliegue': 'Claude / OpenAI API', 'Riesgo según PromptQuorum': 'Medio', 'Motivo': 'Proveedor de EE. UU.; región UE reduce, no elimina', 'Acción recomendada': 'DPA, base de transferencia; región UE si existe' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas: DeepSeek y el RGPD',
        faqs: [
          {
            q: '¿Qué formas de usar DeepSeek envían datos a China?',
            a: 'El sitio web, la app y la API de DeepSeek son servicios alojados que opera DeepSeek, y su [política de privacidad](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) indica que almacena datos personales en la República Popular China. A efectos de planificación, PromptQuorum trata las tres como transferencias a China. Los modelos de pesos abiertos descargados y ejecutados en tu propio hardware no envían prompts a DeepSeek. Los proveedores terceros que ofrecen modelos DeepSeek son otros proveedores, con sus propias políticas y ubicaciones de servidores; compruébalos uno por uno.',
          },
          {
            q: '¿Puedo usar la API de DeepSeek con Cláusulas Contractuales Tipo para el RGPD?',
            a: 'Las CCT son un instrumento de transferencia del artículo 46 del RGPD. La política de DeepSeek solo dice que usará garantías adecuadas cuando sea necesario; PromptQuorum no ha encontrado una oferta publicada de CCT ni de contrato de encargado del tratamiento para clientes de la UE (consultado el 22 de diciembre de 2026), así que pídela por escrito a DeepSeek antes de confiar en ella. También necesitas una evaluación de impacto de la transferencia que pondere los deberes chinos de divulgación: según las Recomendaciones 01/2020 del CEPD, si ninguna medida suplementaria puede garantizar un nivel de protección esencialmente equivalente, la transferencia debe evitarse, suspenderse o terminarse. Con datos no personales (código, texto público) el problema de transferencia del RGPD no se plantea del mismo modo.',
          },
          {
            q: '¿DeepSeek-R1 es lo mismo que la API de DeepSeek?',
            a: 'No. DeepSeek-R1 es el modelo de pesos abiertos publicado en Hugging Face bajo licencia MIT. La API de DeepSeek ([api.deepseek.com](https://api.deepseek.com)) es un servicio en la nube distinto con servidores en China. El riesgo de transferencia del RGPD se aplica a la API, no a los pesos. Ejecutar R1 en local con Ollama no envía tus prompts a ninguna parte. Ten en cuenta que las etiquetas pequeñas son destilaciones: <code>ollama run deepseek-r1:7b</code> se basa en Qwen, la etiqueta 8b en Qwen3 y la 70b en Llama, y las condiciones de licencia de cada modelo base se aplican junto con la licencia MIT.',
          },
          {
            q: '¿Qué dice la política de privacidad de DeepSeek para usuarios de la UE?',
            a: 'La [política](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (última actualización el 10 de febrero de 2026) nombra a Hangzhou DeepSeek Artificial Intelligence Co., Ltd. como responsable del tratamiento, indica que los datos personales se almacenan en la República Popular China y que los datos pueden usarse para entrenar y mejorar sus modelos, con una opción de oposición (opt-out) entre los derechos de los usuarios. Para el EEE, Suiza y el Reino Unido enumera bases jurídicas y derechos como acceso y supresión, y nombra a Prighter Group como representante para la UE y el Reino Unido. También permite compartir datos con las fuerzas de seguridad y las autoridades públicas cuando DeepSeek lo considere necesario para cumplir la ley, un procedimiento legal o solicitudes gubernamentales. Las políticas cambian: lee la versión vigente.',
          },
          {
            q: '¿Qué es la PIPL y por qué importa para el RGPD?',
            a: 'La Ley de Protección de la Información Personal de China (PIPL), en vigor desde noviembre de 2021, regula el tratamiento y la transferencia de información personal. Los deberes de divulgación ante las autoridades estatales derivan de varias leyes —en particular la Ley de Inteligencia Nacional (2017) y la Ley de Seguridad de Datos (2021)—, que obligan a organizaciones y ciudadanos a apoyar la labor del Estado. En la práctica, DeepSeek, como empresa que opera en China, puede estar obligada a entregar datos tratados a través de su API. Las CCT no pueden anular una obligación imperativa de divulgación del derecho del país de destino. Es una de las razones principales por las que las autoridades de protección de datos de la UE tratan con cautela las transferencias a China.',
          },
          {
            q: '¿Han actuado las autoridades de la UE contra DeepSeek y está prohibida?',
            a: 'La Garante italiana ordenó el 30 de enero de 2025, con efecto inmediato, una limitación del tratamiento de los datos de usuarios italianos por DeepSeek, citando entre otros puntos la falta de representante en la UE y el almacenamiento de los datos en China ([resolución, en italiano](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). En una búsqueda realizada el 22 de diciembre de 2026 no se encontró ninguna decisión posterior de la Garante. El 27 de junio de 2025, la Comisionada de Protección de Datos de Berlín notificó la app de DeepSeek a Apple y Google como contenido ilícito según el artículo 16 de la Ley de Servicios Digitales (DSA), tras no atender DeepSeek su requerimiento del 6 de mayo de 2025 (retirar las apps, cesar la transferencia a China o cumplir los requisitos legales) ([nota de prensa, en alemán](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). En su informe anual de 2025 indica que Google y Apple se negaron a bloquear la app y que tiene intención de presentar una reclamación conforme al artículo 20 de la DSA ([informe anual, en alemán](https://www.datenschutz-berlin.de/jahresbericht-2025/)). Ninguna de las fuentes consultadas anuncia una prohibición general de DeepSeek en Alemania o en la UE, y estas medidas se refieren a la app y la API, no a los pesos abiertos ejecutados en local.',
          },
          {
            q: '¿Han actuado autoridades fuera de la UE contra DeepSeek?',
            a: 'Sí. La Comisión japonesa de Protección de la Información Personal publicó el 3 de febrero de 2025 (actualizado el 5 de marzo de 2025) un aviso en el que indica que los datos obtenidos por DeepSeek, incluida información personal, se almacenan en servidores en China y que se les aplica la legislación china ([aviso, en japonés](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). La Comisión surcoreana de Protección de la Información Personal declaró el 24 de abril de 2025 que DeepSeek había enviado entradas de usuarios a la empresa de nube Volcano Engine, que DeepSeek describió como filial de ByteDance y que la comisión describe como empresa independiente, sin consentimiento de los usuarios para esa transferencia en el lanzamiento; DeepSeek detuvo la transferencia el 10 de abril de 2025, añadió una opción de exclusión del uso para entrenamiento y recibió recomendaciones de corrección, entre ellas destruir los datos ya transferidos ([nota de prensa, en inglés](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). Estas autoridades aplican su propio derecho nacional, no el RGPD.',
          },
          {
            q: '¿Qué obligaciones del RGPD siguen si ejecuto DeepSeek en local?',
            a: 'Ejecutar los pesos en tu propio hardware elimina la transferencia a DeepSeek, no tus demás obligaciones. Si un proveedor de alojamiento o de alquiler de GPU ejecuta el modelo por ti, ese proveedor es encargado del tratamiento y el artículo 28 del RGPD exige un contrato con él. Puede hacer falta una evaluación de impacto relativa a la protección de datos según el artículo 35 cuando el tratamiento entrañe probablemente un alto riesgo. Bloquea las llamadas salientes a la API de DeepSeek en tu red y en las herramientas de desarrollo para que el personal no use ambas, y fija reglas para registros, historial de prompts y conservación.',
          },
          {
            q: '¿Qué LLM es el más seguro para datos regulados por el RGPD?',
            a: 'Según la valoración de PromptQuorum, el menor riesgo de transferencia procede de cualquier modelo de pesos abiertos ejecutado en local sin llamadas a API externas (pesos de Qwen, Llama o DeepSeek). La transparencia sobre los datos de entrenamiento varía según el modelo, así que compara las fichas. Consulta la <a href="/es/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">comparación completa de riesgos RGPD entre LLMs</a> para una herramienta de decisión estructurada.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-ar.webp',
    title: 'هل استخدام ⁨DeepSeek⁩ آمن وفق اللائحة الأوروبية لحماية البيانات ⁨GDPR⁩؟',
    seoTitle: '⁨DeepSeek GDPR 2026⁩: ⁨API⁩ الصيني أم أوزان محلية؟',
    metaDescription: 'هل DeepSeek متوافق مع GDPR؟ الواجهة البرمجية ترسل البيانات إلى الصين دون قرار كفاية أوروبي، وتدخلت إيطاليا وبرلين. الأوزان المحلية تتجنب النقل.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**بحسب تقييم PromptQuorum تُعد واجهة DeepSeek البرمجية من أعلى الخيارات خطورة على البيانات الخاضعة لـ GDPR: فبحسب سياسة الخصوصية تُخزّن DeepSeek البيانات الشخصية في الصين، ولا يوجد قرار كفاية أوروبي للصين.** والنماذج مفتوحة الأوزان المشغّلة محلياً لا ترسل مطالبات إلى DeepSeek.',
    quickAnswerTop: {
      ar: {
        question: 'هل استخدام DeepSeek آمن وفق اللائحة الأوروبية لحماية البيانات GDPR؟',
        answer: 'تصنّف PromptQuorum واجهة DeepSeek البرمجية ضمن أعلى الخيارات خطورة على البيانات الخاضعة لـ GDPR: فبحسب سياسة الخصوصية تُخزّن DeepSeek البيانات في الصين، ولا يوجد قرار كفاية أوروبي للصين. أما نماذج DeepSeek مفتوحة الأوزان المشغّلة محلياً فلا ترسل أي مطالبات إلى DeepSeek، وخطر النقل فيها مختلف وأقل بكثير.',
        bullets: [
          'واجهة DeepSeek البرمجية: بحسب سياستها (10 فبراير 2026) تُخزَّن البيانات في الصين، ولا قرار كفاية أوروبي للصين',
          'قيّدت هيئة Garante الإيطالية المعالجة في 30 يناير 2025، وأبلغت مفوضة برلين عن التطبيق في 27 يونيو 2025، ورفضت Apple وGoogle الحظر بحسب تقريرها لعام 2025',
          'الأوزان المحلية: R1 وV4 بترخيص MIT، وV3 الأصلي وCoder V2 لهما ترخيص خاص؛ ولا مطالبات تُرسل إلى DeepSeek',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'بحسب سياسة الخصوصية (نسخة 10 فبراير 2026) تُخزّن خدمات DeepSeek البيانات الشخصية في الصين؛ ولا يوجد قرار كفاية أوروبي للصين، ولذلك تُعد استدعاءات الواجهة البرمجية نقلاً إلى بلد ثالث',
          'البنود التعاقدية القياسية (SCCs) أداة نقل ممكنة، لكن اجتياز تقييم أثر النقل (TIA) للصين صعب مع البيانات الحساسة؛ وصرّحت مفوضة برلين عام 2025 بأن DeepSeek لم تثبت بشكل مقنع توفير حماية معادلة',
          'نماذج DeepSeek مفتوحة الأوزان المشغّلة على عتادك تختلف عن التطبيق والواجهة المستضافين: أوزان R1 وV4 بترخيص MIT، بينما تخضع أوزان V3 الأصلية وCoder V2 لترخيص DeepSeek Model License',
          'توصي PromptQuorum بعدم إرسال بيانات شخصية إلى واجهة DeepSeek البرمجية قبل موافقة مسؤول حماية البيانات أو محامٍ؛ والأوزان المحلية أو خيار مستضاف في الاتحاد الأوروبي أقل خطورة',
          'معلومات عامة من مصادر عامة وليست استشارة قانونية؛ ومستويات المخاطر تقييم تحريري من PromptQuorum وليست صادرة عن هيئة لحماية البيانات. اطلب من مسؤول حماية البيانات لديك أو من محامٍ تقييم حالتك.',
        ],
      },
      body1: {
        title: 'لماذا تُشكّل واجهة DeepSeek البرمجية خطراً مرتفعاً وفق GDPR',
        content: [
          'تتراكم ثلاثة عوامل في واجهة DeepSeek البرمجية. أولاً: بحسب سياسة خصوصية DeepSeek (نسخة 10 فبراير 2026) تجمع الجهة المشغّلة Hangzhou DeepSeek Artificial Intelligence Co., Ltd. البيانات الشخصية وتعالجها وتخزّنها في جمهورية الصين الشعبية، فيكون كل استدعاء API من الاتحاد الأوروبي نقلاً إلى بلد ثالث وفق الفصل الخامس من GDPR (المادة 44 وما بعدها). ثانياً: لا يوجد قرار كفاية أوروبي للصين (بخلاف الولايات المتحدة التي لديها إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة). ثالثاً: قد يُلزم القانون الصيني، ولا سيما قانون الاستخبارات الوطنية وقانون أمن البيانات إلى جانب PIPL، المنظمات بالتعاون مع السلطات الحكومية، وتذكر السياسة أن DeepSeek قد تشارك البيانات مع جهات إنفاذ القانون والسلطات العامة حين ترى ذلك ضرورياً للامتثال للقانون أو لإجراء قانوني أو لطلبات حكومية.',
          'البنود التعاقدية القياسية (SCCs) أداة نقل بموجب المادة 46 من GDPR. وبعد حكم Schrems II يجب على المصدِّر أيضاً أن يقيّم في تقييم أثر النقل (TIA) ما إذا كان قانون البلد المقصود يتيح لهذه البنود حماية البيانات فعلياً. وتنص توصيات EDPB رقم 01/2020 (الإصدار 2.0 بتاريخ 18 يونيو 2021) على أنه إذا لم يوجد إجراء تكميلي يضمن مستوى حماية معادلاً في جوهره، فيجب تجنّب النقل أو تعليقه أو إنهاؤه. ويُشكك في إمكانية اجتياز TIA للصين مع البيانات الحساسة، لأن واجبات الكشف الصينية قد تتعارض مع الحماية التعاقدية. وهذا تقييم يعود إلى مسؤول حماية البيانات لديك، وليس استنتاجاً صادراً عن سلطة.',
          'ينطبق هذا على أي بيانات شخصية في المطالبات: سجلات الموارد البشرية، معلومات العملاء، الملاحظات الطبية، المراسلات القانونية. وإذا احتوت مطالباتك على شيء من هذا، فإن إرسالها إلى واجهة DeepSeek البرمجية يُنشئ تعرضاً تنظيمياً قد لا تعالجه SCCs وحدها. أما المطالبات الخالية من البيانات الشخصية، كالنص العام، فتثير مشكلة أقل في GDPR.',
          'ما نشرته السلطات: صرّحت مفوضة حماية البيانات في برلين في 27 يونيو 2025 بأن DeepSeek لم تثبت بشكل مقنع أن بيانات المستخدمين الألمان في الصين محمية بمستوى معادل لمستوى الاتحاد الأوروبي ([بيان صحفي، بالألمانية](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). وأمرت هيئة Garante الإيطالية في 30 يناير 2025 بتقييد المعالجة ([القرار، بالإيطالية](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). وتجد التفاصيل والخطوات اللاحقة في الأسئلة الشائعة أدناه.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'بحسب سياسة الخصوصية تُخزّن DeepSeek البيانات الشخصية في الصين، ولا يوجد قرار كفاية أوروبي للصين؛ ولذلك تُعد واجهة DeepSeek البرمجية، وفق تقييم PromptQuorum، من أعلى مخاطر GDPR عند استخدام النماذج اللغوية.' },
          { type: 'plain-terms', text: 'إرسال البيانات الشخصية إلى واجهة DeepSeek البرمجية يعني إرسالها إلى الصين، وقد يُلزم القانون الصيني الشركات بالتعاون مع الدولة. وقد لا يصمد العقد أمام ذلك، لذا على المنظمة الأوروبية أن تقيّم الخطر بنفسها قبل استخدام الواجهة.' },
        ],
      },
      body2: {
        title: 'أوزان DeepSeek المحلية — ملف مخاطر مختلف تماماً',
        content: [
          '<strong>نماذج DeepSeek مفتوحة الأوزان منتج مستقل عن موقعها وتطبيقها وواجهتها البرمجية المستضافة. تُنشر أوزان R1 وV4 بترخيص MIT؛ أما أوزان V3 الأصلية وCoder V2 فتخضع لترخيص DeepSeek Model License (بعض إصدارات V3 بترخيص MIT؛ راجع بطاقة كل نموذج). وعند تشغيل الأوزان على عتادك الخاص دون اتصال بخوادم DeepSeek فإنها لا ترسل أي مطالبات إلى DeepSeek.</strong> وهذا يتجنب النقل وفق المادة 44 إلى DeepSeek، تماماً كما يفعل Qwen أو Llama المحليان. وتظل التزامات GDPR الأخرى (الأمان، التحكم في الوصول، مدة الاحتفاظ، وعقد مع أي مزوّد استضافة تستخدمه) سارية على نشرك الخاص.',
          'الحجم مهم. يضم DeepSeek-R1 الكامل 671 مليار معامل وتبلغ حزمة تنزيله في Ollama نحو 404 GB؛ وتذكر بطاقة V4-Pro 1.6 تريليون معامل. وكلاهما يتطلب عتاد مراكز بيانات. أما وسوم Ollama الصغيرة فنماذج مختلفة: بحسب مكتبة Ollama (اطُّلع عليها في 22 ديسمبر 2026) فإن deepseek-r1:7b نموذج مُقطَّر مبني على Qwen (تنزيل 4.7 GB)، وdeepseek-r1:8b مُقطَّر مبني على Qwen3 (5.2 GB)، وdeepseek-r1:70b مُقطَّر مبني على Llama (43 GB). ويحمل كل نموذج مُقطَّر أيضاً شروط ترخيص نموذجه الأساسي، فاقرأ بطاقة النموذج.',
          'يبقى سؤال مفتوح بشأن DeepSeek المحلي: بيانات التدريب. لم تعثر PromptQuorum على وصف كامل نشرته DeepSeek للبيانات المستخدمة في تدريب هذه النماذج. وفي البيئات عالية الضمان (الرعاية الصحية، القانون، الحكومة) قد يكون هذا مهماً حتى في النشر المحلي. وتقدم بطاقات Qwen وLlama معلومات عن بيانات التدريب بدرجات متفاوتة من التفصيل؛ قارن بين البطاقات بحسب حالتك.',
          'تقدم هذه الصفحة معلومات عامة مبنية على مصادر عامة (مثل [سياسة الخصوصية الخاصة بـ DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)، نسخة 10 فبراير 2026، ومنشورات هيئات الرقابة المرتبطة هنا، وقد اطُّلع عليها في 22 ديسمبر 2026) ولا تُعد استشارة قانونية. جدول المخاطر تقييم تحريري من PromptQuorum وليس تصنيفاً صادراً عن هيئة لحماية البيانات. وتصف العبارات المتعلقة بالسلطات ما نشرته في التواريخ المذكورة، وقد توجد قرارات لاحقة. اطلب من مسؤول حماية البيانات لديك أو من محامٍ تقييم حالتك المحددة.',
        ],
        columns: ['النشر', 'خطر بتقييم PromptQuorum', 'السبب', 'الإجراء الموصى به'],
        rows: [
          { 'النشر': 'DeepSeek تطبيق / ويب / API', 'خطر بتقييم PromptQuorum': 'مرتفع جداً', 'السبب': 'التخزين في الصين بحسب السياسة؛ لا قرار كفاية', 'الإجراء الموصى به': 'احصل أولاً على موافقة DPO أو القانونية' },
          { 'النشر': 'DeepSeek محلي (أوزان مفتوحة)', 'خطر بتقييم PromptQuorum': 'منخفض', 'السبب': 'لا نقل إلى DeepSeek؛ الترخيص في البطاقة', 'الإجراء الموصى به': 'مقبول؛ بيانات التدريب غير منشورة كاملة' },
          { 'النشر': 'Qwen محلي', 'خطر بتقييم PromptQuorum': 'منخفض', 'السبب': 'لا نقل إلى Alibaba؛ الترخيص في البطاقة', 'الإجراء الموصى به': 'مناسب للاستخدام مع البيانات الحساسة' },
          { 'النشر': 'Claude / OpenAI API', 'خطر بتقييم PromptQuorum': 'متوسط', 'السبب': 'مزوّد أمريكي؛ المنطقة الأوروبية تخفف ولا تزيل', 'الإجراء الموصى به': 'DPA وأساس نقل؛ المنطقة الأوروبية عند توفرها' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة: DeepSeek وGDPR',
        faqs: [
          {
            q: 'أي طرق استخدام DeepSeek ترسل البيانات إلى الصين؟',
            a: 'موقع DeepSeek وتطبيقها وواجهتها البرمجية خدمات مستضافة تشغّلها DeepSeek، وتنص [سياسة الخصوصية](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) على أنها تخزّن البيانات الشخصية في جمهورية الصين الشعبية. ولأغراض التخطيط تعامل PromptQuorum الثلاثة كنقل إلى الصين. أما النماذج مفتوحة الأوزان التي تنزّلها وتشغّلها على عتادك الخاص فلا ترسل أي مطالبات إلى DeepSeek. والمضيّفون من الأطراف الثالثة الذين يقدمون نماذج DeepSeek مزوّدون مستقلون لهم سياساتهم ومواقع خوادمهم، فتحقق من كل واحد منهم.',
          },
          {
            q: 'هل يمكنني استخدام واجهة DeepSeek البرمجية مع البنود التعاقدية القياسية لـ GDPR؟',
            a: 'البنود التعاقدية القياسية أداة نقل بموجب المادة 46 من GDPR. وتكتفي سياسة DeepSeek بالقول إنها ستستخدم ضمانات مناسبة عند الاقتضاء؛ ولم تجد PromptQuorum عرضاً منشوراً لـ SCCs أو لاتفاقية معالجة بيانات للعملاء الأوروبيين (اطُّلع عليه في 22 ديسمبر 2026)، فاسأل DeepSeek كتابةً قبل الاعتماد على ذلك. وتحتاج أيضاً إلى تقييم أثر النقل يزن واجبات الكشف الصينية: فبحسب توصيات EDPB رقم 01/2020 إذا لم يوجد إجراء تكميلي يضمن مستوى حماية معادلاً في جوهره، فيجب تجنّب النقل أو تعليقه أو إنهاؤه. وفي حالة البيانات غير الشخصية (كود، نص عام) لا تنشأ مشكلة النقل وفق GDPR بالشكل نفسه.',
          },
          {
            q: 'هل DeepSeek-R1 هو نفسه واجهة DeepSeek البرمجية؟',
            a: 'لا. DeepSeek-R1 هو النموذج مفتوح الأوزان المنشور على Hugging Face بترخيص MIT. أما واجهة DeepSeek البرمجية ([api.deepseek.com](https://api.deepseek.com)) فخدمة سحابية منفصلة بخوادم في الصين. ينطبق خطر النقل وفق GDPR على الواجهة لا على الأوزان. وتشغيل R1 محلياً عبر Ollama لا يرسل مطالباتك إلى أي جهة. لاحظ أن الوسوم الصغيرة نماذج مُقطَّرة: فـ <code>ollama run deepseek-r1:7b</code> مبني على Qwen، ووسم 8b على Qwen3، ووسم 70b على Llama، وتسري شروط ترخيص كل نموذج أساسي إلى جانب ترخيص MIT.',
          },
          {
            q: 'ماذا تقول سياسة خصوصية DeepSeek للمستخدمين في الاتحاد الأوروبي؟',
            a: 'تسمّي [السياسة](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (آخر تحديث 10 فبراير 2026) الشركة Hangzhou DeepSeek Artificial Intelligence Co., Ltd. بوصفها المتحكم في البيانات، وتنص على تخزين البيانات الشخصية في جمهورية الصين الشعبية، وعلى إمكان استخدام البيانات لتدريب نماذجها وتحسينها، مع إدراج خيار الاعتراض (opt-out) ضمن حقوق المستخدمين. وللمنطقة الاقتصادية الأوروبية وسويسرا والمملكة المتحدة تورد الأسس القانونية وحقوقاً مثل الاطلاع والمحو، وتسمّي Prighter Group ممثلاً للاتحاد الأوروبي والمملكة المتحدة. كما تجيز مشاركة البيانات مع جهات إنفاذ القانون والسلطات العامة حين ترى DeepSeek ذلك ضرورياً للامتثال للقانون أو لإجراء قانوني أو لطلبات حكومية. والسياسات تتغير، فاقرأ النسخة الحالية.',
          },
          {
            q: 'ما هو PIPL ولماذا يهم في GDPR؟',
            a: 'يُنظّم قانون حماية المعلومات الشخصية الصيني (PIPL)، النافذ منذ نوفمبر 2021، معالجة المعلومات الشخصية ونقلها. أما واجبات الكشف أمام السلطات الحكومية فتنبع من عدة قوانين — ولا سيما قانون الاستخبارات الوطنية (2017) وقانون أمن البيانات (2021) — اللذين يُلزمان المنظمات والمواطنين بدعم عمل الدولة. عملياً، قد تُلزَم DeepSeek، بوصفها شركة تعمل في الصين، بتسليم البيانات المعالجة عبر واجهتها البرمجية. ولا تستطيع SCCs إبطال التزام إلزامي بالكشف في قانون البلد المقصود. وهذا أحد الأسباب الرئيسية التي تجعل هيئات حماية البيانات الأوروبية تتعامل بحذر مع النقل إلى الصين.',
          },
          {
            q: 'هل اتخذت هيئات حماية البيانات في الاتحاد الأوروبي إجراءات ضد DeepSeek، وهل هي محظورة؟',
            a: 'أمرت هيئة Garante الإيطالية في 30 يناير 2025، بأثر فوري، بتقييد معالجة DeepSeek لبيانات المستخدمين الإيطاليين، مشيرةً من بين أمور أخرى إلى غياب ممثل في الاتحاد الأوروبي وتخزين البيانات في الصين ([القرار، بالإيطالية](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). ولم يُعثر على قرار لاحق من Garante في بحث أُجري في 22 ديسمبر 2026. وفي 27 يونيو 2025 أبلغت مفوضة حماية البيانات في برلين شركتي Apple وGoogle عن تطبيق DeepSeek بوصفه محتوى غير قانوني استناداً إلى المادة 16 من قانون الخدمات الرقمية (DSA)، بعد أن لم تمتثل DeepSeek لطلبها المؤرخ 6 مايو 2025 (إزالة التطبيقات أو وقف النقل إلى الصين أو استيفاء الشروط القانونية) ([بيان صحفي، بالألمانية](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). وفي تقريرها السنوي لعام 2025 تذكر أن Google وApple رفضتا حظر التطبيق وأنها تعتزم تقديم شكوى بموجب المادة 20 من DSA ([التقرير السنوي، بالألمانية](https://www.datenschutz-berlin.de/jahresbericht-2025/)). لا يعلن أي من المصادر التي جرت مراجعتها حظراً عاماً على DeepSeek في ألمانيا أو الاتحاد الأوروبي، وتتعلق هذه الإجراءات بالتطبيق والواجهة البرمجية لا بالأوزان المفتوحة المشغّلة محلياً.',
          },
          {
            q: 'هل اتخذت سلطات خارج الاتحاد الأوروبي إجراءات بشأن DeepSeek؟',
            a: 'نعم. نشرت لجنة حماية المعلومات الشخصية اليابانية في 3 فبراير 2025 (حُدّثت في 5 مارس 2025) إشعاراً يفيد بأن البيانات التي تحصل عليها DeepSeek، بما فيها المعلومات الشخصية، تُخزَّن على خوادم في الصين وأن القانون الصيني ينطبق عليها ([الإشعار، باليابانية](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). وصرّحت لجنة حماية المعلومات الشخصية في كوريا الجنوبية في 24 أبريل 2025 بأن DeepSeek أرسلت مدخلات المستخدمين إلى شركة الحوسبة السحابية Volcano Engine، التي وصفتها DeepSeek بأنها شركة تابعة لـ ByteDance بينما تقول اللجنة إنها شركة مستقلة، دون موافقة المستخدمين على النقل عند الإطلاق؛ وأوقفت DeepSeek النقل في 10 أبريل 2025، وأضافت خيار الاعتراض على استخدام البيانات في التدريب، وتلقت توصيات تصحيحية منها إتلاف البيانات المنقولة بالفعل ([بيان صحفي، بالإنجليزية](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). وتطبق هذه السلطات قوانينها الوطنية لا GDPR.',
          },
          {
            q: 'ما التزامات GDPR التي تبقى إذا شغّلت DeepSeek محلياً؟',
            a: 'تشغيل الأوزان على عتادك الخاص يزيل النقل إلى DeepSeek، لكنه لا يزيل التزاماتك الأخرى. وإذا كان مزوّد استضافة أو تأجير وحدات GPU يشغّل النموذج نيابةً عنك، فهو معالِج بيانات وتتطلب المادة 28 من GDPR عقداً معه. وقد تلزم تقييم أثر على حماية البيانات بموجب المادة 35 حين يُرجَّح أن تنطوي المعالجة على مخاطر عالية. احجب الاستدعاءات الصادرة إلى واجهة DeepSeek البرمجية في شبكتك وأدوات التطوير حتى لا يستخدم الموظفون الاثنين معاً، وضع قواعد للسجلات وتاريخ المطالبات ومدة الاحتفاظ.',
          },
          {
            q: 'أي نموذج لغوي هو الأكثر أماناً للبيانات الخاضعة لـ GDPR؟',
            a: 'بحسب تقييم PromptQuorum يأتي أقل خطر نقل من أي نموذج مفتوح الأوزان يُشغَّل محلياً دون استدعاءات API خارجية (أوزان Qwen أو Llama أو DeepSeek). وتختلف شفافية بيانات التدريب من نموذج إلى آخر، فقارن بين البطاقات. راجع <a href="/ar/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">مقارنة مخاطر GDPR الكاملة بين النماذج اللغوية</a> للحصول على أداة قرار منظمة.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-deepseek-gdpr-safe-overview-hero-ko.webp',
    title: 'DeepSeek는 GDPR에 안전한가?',
    seoTitle: 'DeepSeek GDPR 안전성: API vs 로컬 2026',
    metaDescription: 'DeepSeek API는 데이터를 중국에 저장하며 EU 적정성 결정이 없습니다. 이탈리아와 베를린이 조치했고, 로컬 실행은 이전을 피합니다.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    readTime: '5분 분량',
    targetKeywords: [
      'DeepSeek GDPR 안전성',
      'DeepSeek 개인정보보호',
      'DeepSeek PIPL',
      'DeepSeek API 위험성',
      'GDPR LLM 비교',
    ],
    leadAnswerBlock: '**PromptQuorum의 평가에서 DeepSeek API는 GDPR 규제 데이터에 대해 위험이 가장 높은 선택지 중 하나입니다. 처리방침에 따르면 DeepSeek는 개인정보를 중국에 저장하며, 중국에 대한 EU 적정성 결정이 없습니다.** 로컬 오픈 가중치 모델은 프롬프트를 DeepSeek로 보내지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: 'DeepSeek는 GDPR에 안전하게 사용할 수 있습니까?',
        answer: 'PromptQuorum은 DeepSeek API를 GDPR 규제 데이터에 대해 위험이 가장 높은 선택지 중 하나로 평가합니다. DeepSeek의 개인정보 처리방침에 따르면 데이터가 중국에 저장되고, 중국에 대한 EU 적정성 결정이 없습니다. 로컬에서 실행하는 오픈 가중치 모델은 프롬프트를 DeepSeek로 보내지 않으며 이전 위험이 분명히 다르고 훨씬 낮습니다.',
        bullets: [
          'DeepSeek API: 처리방침(2026년 2월 10일판)에 따르면 데이터는 중국에 저장, 중국에 대한 EU 적정성 결정 없음',
          '이탈리아 Garante는 2025년 1월 30일 처리를 제한했고, 베를린 책임자는 2025년 6월 27일 앱을 신고했으며, 2025년 연례 보고서에 따르면 Apple과 Google은 차단을 거부',
          '로컬 가중치: R1과 V4는 MIT, 초기 V3와 Coder V2는 별도 라이선스, 프롬프트는 DeepSeek로 전송되지 않음',
        ],
        updatedDate: '2026-12',
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'inLanguage': 'ko',
      'headline': 'DeepSeek는 GDPR에 안전한가?',
      'datePublished': '2026-05-22',
      'dateModified': '2026-12-22',
      'url': 'https://www.promptquorum.com/ko/prompt-bites/is-deepseek-gdpr-safe',
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': '홈',
          'item': 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Prompt Bites',
          'item': 'https://www.promptquorum.com/ko/prompt-bites',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'DeepSeek는 GDPR에 안전한가?',
          'item': 'https://www.promptquorum.com/ko/prompt-bites/is-deepseek-gdpr-safe',
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '개인정보 처리방침(2026년 2월 10일판)에 따르면 DeepSeek 서비스는 개인정보를 중국에 저장합니다. 중국에 대한 EU 적정성 결정이 없으므로 API 호출은 제3국 이전에 해당합니다',
          'SCCs는 이전 수단의 하나이지만, 중국에 대한 TIA는 민감 데이터의 경우 통과하기 어렵습니다. 베를린 데이터 보호 책임자는 2025년에 DeepSeek가 동등한 보호 수준을 설득력 있게 입증하지 못했다고 밝혔습니다',
          '자체 하드웨어에서 실행하는 DeepSeek 오픈 가중치 모델은 호스팅형 앱·API와 다릅니다. R1과 V4 가중치는 MIT이고, 초기 V3와 Coder V2 가중치는 DeepSeek Model License를 따릅니다',
          'PromptQuorum은 데이터 보호 책임자나 변호사의 승인 전에는 개인정보를 DeepSeek API로 보내지 않을 것을 권장합니다. 로컬 가중치나 EU 호스팅 옵션이 더 낮은 위험의 경로입니다',
          '공개 자료에 기반한 일반 정보이며 법률 자문이 아닙니다. 위험 등급은 PromptQuorum의 편집상 평가이며 데이터 보호 당국의 평가가 아닙니다. 구체적인 사례는 데이터 보호 책임자나 변호사에게 평가를 받으십시오.',
        ],
      },
      body1: {
        title: 'DeepSeek API가 GDPR에서 고위험인 이유',
        content: [
          'DeepSeek API에는 세 가지 요인이 겹칩니다. 첫째: DeepSeek의 개인정보 처리방침(2026년 2월 10일판)에 따르면 운영 법인 Hangzhou DeepSeek Artificial Intelligence Co., Ltd.는 개인정보를 중화인민공화국 내에서 수집·처리·저장하므로, EU에서 보내는 모든 API 호출은 GDPR 제5장(제44조 이하)의 제3국 이전이 됩니다. 둘째: 중국에는 EU 적정성 결정이 없습니다(EU-미국 데이터 프라이버시 프레임워크가 있는 미국과 다름). 셋째: 중국 법률은 PIPL 외에도 특히 국가정보법과 데이터보안법을 통해 조직에 국가 기관과의 협력을 의무화할 수 있으며, 처리방침은 DeepSeek가 법률, 법적 절차 또는 정부 요청을 준수하는 데 필요하다고 믿는 경우 법 집행 기관 및 공공기관과 데이터를 공유할 수 있다고 밝히고 있습니다.',
          '표준 계약 조항(SCCs)은 GDPR 제46조에 따른 이전 수단의 하나입니다. Schrems II 이후 수출자는 이전 영향 평가(TIA)에서 대상 국가의 법이 조항에 의한 데이터 보호를 실제로 가능하게 하는지도 평가해야 합니다. EDPB 권고 01/2020(2021년 6월 18일, 버전 2.0)은 본질적으로 동등한 보호 수준을 보장할 수 있는 보완 조치가 없다면 이전을 피하거나 중단하거나 종료해야 한다고 밝히고 있습니다. 중국에 대한 TIA가 민감 데이터에서 통과될 수 있는지는 의문입니다. 중국의 공개 의무가 계약상 보호와 충돌할 수 있기 때문입니다. 이는 데이터 보호 책임자가 평가할 사항이며 당국의 판단이 아닙니다.',
          '이는 프롬프트에 포함된 모든 개인정보에 적용됩니다: HR 기록, 고객 정보, 의료 메모, 법적 서신. 프롬프트에 이러한 데이터가 포함되어 있다면 DeepSeek API로 보내는 것은 SCCs만으로는 해결되지 않을 수 있는 규제 노출을 만듭니다. 공개 텍스트처럼 개인정보가 없는 프롬프트는 GDPR 문제가 더 작습니다.',
          '당국이 공개한 내용: 베를린 데이터 보호 책임자는 2025년 6월 27일 DeepSeek가 독일 이용자의 데이터가 중국에서 EU와 동등한 수준으로 보호된다는 점을 설득력 있게 입증하지 못했다고 밝혔습니다([보도자료, 독일어](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). 이탈리아 Garante는 2025년 1월 30일 처리 제한을 명령했습니다([명령, 이탈리아어](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). 자세한 내용과 이후 경과는 아래 자주 묻는 질문에 있습니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '처리방침에 따르면 DeepSeek는 개인정보를 중국에 저장하고 중국에 대한 EU 적정성 결정이 없으므로, PromptQuorum의 평가에서 DeepSeek API는 LLM 사용 시 GDPR 위험이 가장 높은 축에 속합니다.' },
          { type: 'plain-terms', text: '개인정보를 DeepSeek API로 보내는 것은 중국으로 보내는 것이며, 중국 법은 기업에 국가와의 협력을 의무화할 수 있습니다. 계약이 이를 견디지 못할 수 있으므로 EU 조직은 API를 쓰기 전에 위험을 직접 평가해야 합니다.' },
        ],
      },
      body2: {
        title: 'DeepSeek 로컬 가중치 — 완전히 다른 위험 프로필',
        content: [
          '<strong>DeepSeek 오픈 가중치 모델은 호스팅형 웹사이트·앱·API와 별개의 제품입니다. R1과 V4 가중치는 MIT 라이선스로 배포되고, 초기 V3와 Coder V2 가중치는 DeepSeek Model License를 따릅니다(일부 V3 릴리스는 MIT이므로 각 모델 카드를 확인하십시오). DeepSeek 서버에 연결하지 않고 자체 하드웨어에서 실행하면 가중치는 프롬프트를 DeepSeek로 보내지 않습니다.</strong> 이로써 DeepSeek로의 제44조 이전 문제를 피할 수 있으며, 이는 Qwen 또는 Llama 로컬과 동일합니다. 보안, 접근 통제, 보존 기간, 이용하는 호스팅 업체와의 계약 등 그 밖의 GDPR 의무는 자체 배포에 계속 적용됩니다.',
          '크기가 중요합니다. 전체 DeepSeek-R1은 6,710억 개 파라미터이며 Ollama 다운로드는 404 GB입니다. V4-Pro 모델 카드는 1.6조 개 파라미터를 명시합니다. 둘 다 데이터센터급 하드웨어가 필요합니다. 작은 Ollama 태그는 다른 모델입니다. Ollama 라이브러리(2026년 12월 22일 확인)에 따르면 deepseek-r1:7b는 Qwen 기반 증류 모델(다운로드 4.7 GB), deepseek-r1:8b는 Qwen3 기반 증류 모델(5.2 GB), deepseek-r1:70b는 Llama 기반 증류 모델(43 GB)입니다. 각 증류 모델에는 기반 모델의 라이선스 조건도 함께 적용되므로 모델 카드를 읽어 보십시오.',
          '로컬 DeepSeek에 남는 질문은 학습 데이터입니다. 확인한 범위에서 DeepSeek는 이 모델들의 학습에 사용된 데이터를 전부 설명한 문서를 공개하지 않았습니다. 의료, 법률, 공공 부문 같은 고보증 환경에서는 로컬 배포에서도 이 점이 관련될 수 있습니다. Qwen과 Llama의 모델 카드는 학습 데이터에 대해 상세한 정도가 다른 정보를 제공하므로, 사례에 맞게 모델 카드를 비교하십시오.',
          '이 페이지는 공개된 자료(예: [DeepSeek 개인정보 처리방침](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)(2026년 2월 10일판)과 여기에 링크한 감독 당국 공개 자료, 2026년 12월 22일 확인)에 기반한 일반 정보이며 법률 자문이 아닙니다. 위험 표는 PromptQuorum의 편집상 평가이며 데이터 보호 당국의 순위가 아닙니다. 당국에 관한 서술은 표시한 날짜에 공개된 내용을 설명하며, 이후 결정이 있을 수 있습니다. 구체적인 사례는 데이터 보호 책임자나 변호사에게 평가를 받으십시오.',
        ],
        columns: ['배포 방식', 'PromptQuorum 평가 위험', '이유', '권장 조치'],
        rows: [
          { '배포 방식': 'DeepSeek 앱/웹/API', 'PromptQuorum 평가 위험': '매우 높음', '이유': '처리방침상 중국 저장, 적정성 결정 없음', '권장 조치': 'DPO·법무 승인 먼저 받기' },
          { '배포 방식': 'DeepSeek 로컬 (오픈 가중치)', 'PromptQuorum 평가 위험': '낮음', '이유': 'DeepSeek로 이전 없음, 라이선스는 카드 참조', '권장 조치': '허용 가능, 학습 데이터 전체 미공개' },
          { '배포 방식': 'Qwen 로컬', 'PromptQuorum 평가 위험': '낮음', '이유': 'Alibaba로 이전 없음, 라이선스는 카드 참조', '권장 조치': '민감 데이터 사용에 적합' },
          { '배포 방식': 'Claude / OpenAI API', 'PromptQuorum 평가 위험': '중간', '이유': '미국 업체, EU 지역은 위험을 줄일 뿐 제거 못함', '권장 조치': 'DPA·이전 근거 필요, 제공 시 EU 지역' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문: DeepSeek와 GDPR',
        faqs: [
          {
            q: 'DeepSeek의 어떤 이용 방식이 데이터를 중국으로 보냅니까?',
            a: 'DeepSeek의 웹사이트, 앱, API는 DeepSeek가 운영하는 호스팅형 서비스이며, [개인정보 처리방침](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)은 개인정보가 중화인민공화국에 저장된다고 밝히고 있습니다. 계획 목적상 PromptQuorum은 세 가지를 모두 중국으로의 이전으로 취급합니다. 다운로드해 자체 하드웨어에서 실행하는 오픈 가중치 모델은 프롬프트를 DeepSeek로 보내지 않습니다. DeepSeek 모델을 제공하는 제3자 호스트는 별도 사업자로 정책과 서버 위치가 각기 다르므로 하나씩 확인하십시오.',
          },
          {
            q: 'GDPR을 위해 표준 계약 조항과 함께 DeepSeek API를 사용할 수 있습니까?',
            a: 'SCCs는 GDPR 제46조에 따른 이전 수단의 하나입니다. DeepSeek의 처리방침은 필요한 경우 적절한 보호조치를 사용한다고만 밝히며, EU 고객을 위한 SCCs나 데이터 처리 계약의 공개된 제공은 찾지 못했습니다(2026년 12월 22일 확인). 의존하기 전에 DeepSeek에 서면으로 문의하십시오. 중국의 공개 의무를 따져 보는 이전 영향 평가도 필요합니다. EDPB 권고 01/2020에 따르면 본질적으로 동등한 보호 수준을 보장할 보완 조치가 없다면 이전은 피하거나 중단하거나 종료해야 합니다. 개인정보가 아닌 데이터(코드, 공개 텍스트)는 GDPR 이전 문제가 같은 방식으로 생기지 않습니다.',
          },
          {
            q: 'DeepSeek R1은 DeepSeek API와 동일합니까?',
            a: '아닙니다. DeepSeek R1은 MIT 라이선스로 Hugging Face에 배포된 오픈 가중치 모델입니다. DeepSeek API([api.deepseek.com](https://api.deepseek.com))는 중국에 서버를 둔 별도의 클라우드 서비스입니다. GDPR 이전 위험은 API에 적용되며 가중치에는 해당되지 않습니다. Ollama로 R1을 로컬에서 실행하면 프롬프트가 어디로도 전송되지 않습니다. 작은 태그는 증류 모델이라는 점에 유의하십시오. <code>ollama run deepseek-r1:7b</code>는 Qwen 기반, 8b 태그는 Qwen3 기반, 70b 태그는 Llama 기반이며, MIT 라이선스와 함께 각 기반 모델의 라이선스 조건이 적용됩니다.',
          },
          {
            q: 'DeepSeek의 개인정보 처리방침은 EU 이용자에 대해 무엇을 말합니까?',
            a: '[처리방침](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)(최종 업데이트 2026년 2월 10일)은 Hangzhou DeepSeek Artificial Intelligence Co., Ltd.를 개인정보 처리자로 지정하고, 개인정보가 중화인민공화국에 저장되며 데이터가 모델 학습 및 개선에 사용될 수 있고 이용자 권리 중에 거부(opt-out)가 포함되어 있다고 밝힙니다. EEA, 스위스, 영국에 대해서는 법적 근거와 열람·삭제 등의 권리를 제시하고, Prighter Group을 EU와 영국의 대리인으로 지정합니다. 또한 법률, 법적 절차 또는 정부 요청을 준수하는 데 필요하다고 DeepSeek가 믿는 경우 법 집행 기관 및 공공기관과의 공유를 허용합니다. 정책은 바뀔 수 있으므로 현행 버전을 확인하십시오.',
          },
          {
            q: 'PIPL이란 무엇이며 GDPR에서 왜 중요합니까?',
            a: '중국 개인정보보호법(PIPL)은 2021년 11월부터 시행되며 개인정보의 처리와 이전을 규율합니다. 국가 기관에 대한 공개 의무는 여러 법률에서 비롯되며, 특히 국가정보법(2017)과 데이터보안법(2021)은 조직과 시민에게 국가 업무 지원을 의무화합니다. 실제로 중국에서 운영되는 DeepSeek는 API를 통해 처리된 데이터의 제출을 요구받을 수 있습니다. SCCs는 대상 국가 법률의 강제 공개 의무를 무효화할 수 없습니다. 이는 EU 데이터 보호 당국이 중국으로의 이전을 신중하게 다루는 주요 이유 중 하나입니다.',
          },
          {
            q: 'EU 데이터 보호 당국이 DeepSeek에 조치를 취했습니까? 금지되어 있습니까?',
            a: '이탈리아 Garante는 2025년 1월 30일 즉시 효력으로 DeepSeek의 이탈리아 이용자 데이터 처리를 제한하도록 명령했으며, 그 사유로 EU 내 대리인 부재와 데이터의 중국 저장 등을 들었습니다([명령, 이탈리아어](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10098477)). 2026년 12월 22일 기준으로 Garante의 후속 결정은 찾지 못했습니다. 2025년 6월 27일 베를린 데이터 보호 책임자는 2025년 5월 6일 요청(앱 삭제, 중국으로의 전송 중단 또는 법적 요건 충족)에 DeepSeek가 따르지 않자 디지털서비스법(DSA) 제16조에 따라 DeepSeek 앱을 불법 콘텐츠로 Apple과 Google에 신고했습니다([보도자료, 독일어](https://www.datenschutz-berlin.de/pressemitteilung/berliner-datenschutzbeauftragte-meldet-ki-app-deepseek-in-deutschland-bei-apple-und-google-als-rechtswidrigen-inhalt)). 2025년 연례 보고서에서 책임자는 Google과 Apple이 차단을 거부했으며 DSA 제20조에 따라 이의를 제기할 계획이라고 밝혔습니다([연례 보고서, 독일어](https://www.datenschutz-berlin.de/jahresbericht-2025/)). 확인한 자료 중 독일이나 EU에서의 DeepSeek 전면 금지를 알리는 것은 없으며, 이 조치들은 앱과 API에 관한 것이고 로컬에서 실행하는 오픈 가중치에는 해당하지 않습니다.',
          },
          {
            q: 'EU 밖의 당국도 DeepSeek에 조치를 취했습니까?',
            a: '네. 한국 개인정보보호위원회는 2025년 4월 24일 사전 실태점검 결과를 발표하면서, DeepSeek가 서비스 출시 당시 이용자 동의 없이 이용자 입력 정보를 클라우드 업체 볼케이노 엔진(Volcano Engine)에 전송했다고 밝혔습니다(DeepSeek는 이 업체를 바이트댄스 계열사라고 설명했으나 위원회 영문 보도자료는 독립 법인이라고 밝힙니다). DeepSeek는 2025년 4월 10일 전송을 차단하고, 학습 활용에 대한 거부(opt-out) 기능을 추가하고 한국어 처리방침을 위원회에 제출했으며, 이미 이전된 데이터의 파기를 포함한 시정 권고를 받았습니다([개인정보위 브리핑, 한국어](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156686001), [보도자료, 영어](https://pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2819)). 일본 개인정보보호위원회는 2025년 2월 3일(2025년 3월 5일 갱신) DeepSeek가 취득한 개인정보 등의 데이터가 중국 소재 서버에 저장되며 중국 법령이 적용된다고 안내했습니다([안내, 일본어](https://www.ppc.go.jp/news/careful_information/250203_alert_deepseek/)). 이 기관들은 GDPR이 아니라 각자의 국내법을 적용합니다.',
          },
          {
            q: 'DeepSeek를 로컬에서 실행해도 남는 GDPR 의무는 무엇입니까?',
            a: '자체 하드웨어에서 가중치를 실행하면 DeepSeek로의 이전은 사라지지만 그 밖의 의무는 남습니다. 호스팅 업체나 GPU 대여 업체가 대신 모델을 운영한다면 그 업체는 처리자이며 GDPR 제28조에 따라 계약이 필요합니다. 처리가 높은 위험을 초래할 가능성이 큰 경우 제35조에 따른 데이터 보호 영향 평가가 필요할 수 있습니다. 직원이 둘을 함께 쓰지 않도록 네트워크와 개발 도구에서 DeepSeek API로 나가는 호출을 차단하고, 로그, 프롬프트 기록, 보존 기간에 대한 규칙을 정하십시오.',
          },
          {
            q: 'GDPR 규제 데이터에 가장 안전한 LLM은 무엇입니까?',
            a: 'PromptQuorum의 평가로는 외부 API 호출 없이 로컬에서 실행하는 오픈 가중치 모델(Qwen, Llama 또는 DeepSeek 가중치)이 이전 위험이 가장 낮습니다. 학습 데이터의 투명성은 모델마다 다르므로 모델 카드를 비교하십시오. 구조화된 의사결정 도구로는 <a href="/ko/local-llms/gdpr-llm-risk-comparison-2026" class="text-primary hover:underline">LLM 간 GDPR 위험 완전 비교</a>를 참조하십시오.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[LLM GDPR 위험 비교 2026](/ko/local-llms/gdpr-llm-risk-comparison-2026)',
          '[Qwen은 GDPR에 안전합니까?](/ko/prompt-bites/is-qwen-gdpr-compliant)',
          '[로컬 LLM이 GDPR 준수에 도움이 됩니까?](/ko/prompt-bites/can-local-llm-help-gdpr)',
          '[Ollama 로컬 설치 가이드](/ko/local-llms/run-first-local-llm)',
        ],
      },
    },
  },
}
