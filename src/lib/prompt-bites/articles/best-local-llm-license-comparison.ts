import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-en.webp',
    title: 'Open-Weight Model License Comparison for Commercial Use',
    seoTitle: 'Open-Weight vs Open-Source: License Comparison | Prompt Bites',
    metaDescription:
      'What an open-weight model is, how it differs from open source, and how MIT, Apache 2.0, copyleft, community and non-commercial licenses compare for commercial use.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers and businesses checking whether an open-weight model\'s license permits commercial use',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Permissive licenses like Apache 2.0 and MIT place no meaningful restriction on commercial use, while several open-weight model vendors ship custom licenses with usage caps, redistribution limits, or output-restriction clauses.</strong> Always read the specific model\'s license file rather than assuming "open-weight" means unrestricted.',
    toc: [
      { label: 'License Categories', anchor: '#license-categories' },
      { label: 'What Is an Open-Weight Model?', anchor: '#what-is-open-weight' },
      { label: 'License Families Compared', anchor: '#license-families' },
      { label: 'What to Check Before Commercial Deployment', anchor: '#what-to-check' },
      { label: 'Common License Clauses', anchor: '#common-clauses' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Can I use open-weight local LLMs commercially?',
        answer:
          'It depends on the specific license. Models released under Apache 2.0 or MIT can be used commercially with essentially no restriction. Some vendors instead use a custom license with conditions such as a monthly-active-user cap or restrictions on using outputs to train competing models — check the model\'s license file before deploying it commercially.',
        bullets: [
          'Apache 2.0 and MIT are permissive — commercial use is allowed with minimal conditions.',
          'Some vendors use custom licenses with usage caps or output-restriction clauses.',
          '"Open-weight" (weights are downloadable) is not the same guarantee as an open-source license.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apache 2.0 and MIT licenses place essentially no restriction on commercial use',
          'Some model vendors attach custom licenses with usage caps or output restrictions',
          'A monthly-active-user threshold is a common trigger requiring a separate commercial agreement',
          '"Open-weight" only guarantees downloadable weights, not any specific license freedom',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Permissive licenses like Apache 2.0 and MIT allow commercial use of open-weight models without license fees or user caps (keeping the license notices), while some vendors attach custom licenses with usage limits.' },
          { type: 'plain-terms', text: 'In plain terms: not every downloadable model is free to use commercially without conditions — always check the specific license file, not just the marketing description.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'License Categories',
        content: [
          'Open-weight models fall into two broad license categories. Permissive licenses (Apache 2.0, MIT) impose essentially no restriction on commercial use or redistribution — you can deploy, modify, and sell products built on the model without a separate agreement with the model\'s creator.',
          'Custom vendor licenses are the second category. These may include a monthly-active-user threshold above which a separate commercial agreement is required, or clauses restricting the use of model outputs to train a competing model. The term "open-weight" only guarantees that the weights are downloadable — it says nothing about the license terms attached to them, so two "open-weight" models can carry very different commercial obligations.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'What Is an Open-Weight Model?',
        content: [
          '<strong>An open-weight model is a trained AI model whose weights (parameters) are published for download, so you can run it on your own hardware.</strong> The term says nothing about the training data, the training code, or the legal terms of use.',
          'Open source, as defined by the Open Source Initiative\'s Open Source AI Definition, asks for more: the freedoms to use, study, modify, and share the system, backed by the weights, the complete training and inference code, and detailed information about the training data. Most open-weight releases publish the weights but not all three, so "open-weight" and "open-source" are not interchangeable.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'License Families Compared',
        content: [
          '<strong>Most open-weight models fall into one of seven license families, and only the first three carry almost no conditions for commercial use.</strong> The table summarizes typical terms; the exact text of each model\'s license always governs.',
          'Copyleft licenses such as GPL and AGPL are common for software but rare for model weights, and how they apply to weights is not settled. OpenRAIL-style licenses allow commercial use but require that listed prohibited uses are passed on to downstream users. This summary describes common license families, not any specific model, and is not legal advice.',
        ],
        columns: ['License type', 'Commercial use', 'Main condition', 'Common for weights'],
        rows: [
          { 'License type': 'MIT', 'Commercial use': 'Yes', 'Main condition': 'Keep the copyright notice', 'Common for weights': 'Common' },
          { 'License type': 'Apache 2.0', 'Commercial use': 'Yes', 'Main condition': 'Keep notices; express patent grant', 'Common for weights': 'Common' },
          { 'License type': 'OpenMDW', 'Commercial use': 'Yes', 'Main condition': 'Keep license and notices', 'Common for weights': 'Some' },
          { 'License type': 'Copyleft (GPL/AGPL)', 'Commercial use': 'Yes', 'Main condition': 'Derivatives share-alike', 'Common for weights': 'Rare' },
          { 'License type': 'Responsible-AI (OpenRAIL)', 'Commercial use': 'Yes, with use limits', 'Main condition': 'Banned uses pass downstream', 'Common for weights': 'Some' },
          { 'License type': 'Custom community license', 'Commercial use': 'Depends on terms', 'Main condition': 'User caps, output or naming clauses', 'Common for weights': 'Common' },
          { 'License type': 'Non-commercial / research-only', 'Commercial use': 'No', 'Main condition': 'No commercial deployment', 'Common for weights': 'Some' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'What to Check Before Commercial Deployment',
        content: [
          'Use a permissively licensed model (Apache 2.0, MIT) if you need to deploy without any usage-scale reporting or separate commercial negotiation. Check for a usage-scale threshold if the model ships with a custom license — some custom licenses require a separate agreement only above a stated user or revenue threshold, but other conditions can still apply below it.',
          'Watch for output-restriction clauses if you plan to use the model\'s outputs for further training — some custom licenses explicitly prohibit using generated outputs to train a competing model, which matters if you plan to fine-tune a different model on this model\'s generations. Avoid assuming a research-only license permits production use — a license phrase like "non-commercial" or "research purposes only" blocks commercial deployment entirely, regardless of how the weights are distributed.',
          'Read more than the headline license name. Check the LICENSE file in the model repository, the metadata on the model card, and any acceptable-use policy it points to, because a permissive license can sit next to a separate use policy. The license of the code repository and of any released training data can differ from the license of the weights.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'Common License Clauses',
        content: [
          'A monthly-active-user (MAU) cap is a common custom-license condition: above the stated threshold, a separate commercial agreement with the vendor is required, and other conditions can apply even below it. Some licenses use an annual revenue threshold instead, or require a separate agreement if you offer the model to third parties as a hosted service. Attribution requirements also appear, such as a credit line in your documentation or about page.',
          'Redistribution restrictions sometimes limit how you can package and re-share the model weights themselves, separate from any restriction on the applications built with them. Field-of-use restrictions occasionally appear, prohibiting use of the model in specific domains (such as weapons development) regardless of scale.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: MIT License](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: License Agreement](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: license identifiers for model repositories](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is a model "open-source" just because the weights are downloadable?',
            a: 'Not necessarily. Open-source implies specific license freedoms defined by standards bodies like the Open Source Initiative; many "open-weight" releases use custom licenses that fall short of those standard definitions, even though the weight files themselves are freely downloadable.',
          },
          {
            q: 'Does a permissive license like Apache 2.0 require attribution?',
            a: 'Apache 2.0 requires that you retain the original copyright notice and license text in redistributed copies, but it does not require prominent attribution in your product\'s user interface. Always check the specific license text, since requirements vary between permissive licenses.',
          },
          {
            q: 'Can a model\'s license change after I\'ve already deployed it?',
            a: 'It depends on the license text. Apache 2.0 states that its copyright and patent grants are perpetual and irrevocable, subject to its conditions. Custom licenses can include termination clauses or refer to usage policies that the vendor updates, and a vendor can release future versions under different terms. Keep a copy of the license that applied to the exact weights you deployed.',
          },
          {
            q: 'Do license restrictions apply to fine-tuned versions of a model?',
            a: 'It depends on the license. Apache 2.0 and MIT require you to keep the notices but do not force the same license on your own additions. Many custom licenses pass their conditions on to derivatives, including fine-tunes. Read the clause on derivative works before using a fine-tuned model commercially.',
          },
          {
            q: 'What is an open-weight model?',
            a: 'An open-weight model is an AI model whose trained weights are published for download so it can run on your own hardware. The term covers only the weights — training data, training code, and license terms vary by release and must be checked separately.',
          },
          {
            q: 'What is the difference between MIT and Apache 2.0?',
            a: 'Both are permissive and allow commercial use. MIT is shorter and only requires keeping the copyright and permission notice. Apache 2.0 additionally includes an express patent license, requires marking changes to modified files, and requires passing on the NOTICE file where one exists.',
          },
          {
            q: 'Which license type has the fewest conditions for commercial use?',
            a: 'MIT, Apache 2.0, and OpenMDW carry very few conditions, mainly keeping the license text and notices. Apache 2.0 and OpenMDW also address patent rights in their text. Even then, check for separate acceptable-use policies or addenda, and consult a lawyer before high-stakes or regulated deployments.',
          },
          {
            q: 'Which open-source foundation model has the most permissive commercial license?',
            a: 'No single model holds that position, because permissiveness comes from the license, and many models share the same one. Look for MIT, Apache 2.0, or OpenMDW on the exact checkpoint you plan to use, for example with the license filter of your model hub. Then check for a separate acceptable-use policy and whether the training code and data information are published if you need open source in the strict sense.',
          },
          {
            q: 'Are open-weight models free to use commercially?',
            a: 'Downloading the weights usually costs nothing, but free of charge is not the same as free of conditions. Permissive licenses mainly require keeping notices. Custom licenses can add user or revenue thresholds, hosted-service clauses, or use restrictions, and non-commercial licenses rule out commercial use. Hardware and operating costs apply in any case.',
          },
          {
            q: 'How do MIT, Apache 2.0, and GPL licenses compare?',
            a: 'MIT and Apache 2.0 are permissive: you can use the software in proprietary products if you keep the required notices, and Apache 2.0 adds an express patent grant. GPL is copyleft: if you distribute a derivative work, you must release it under the GPL with its source code. AGPL extends that duty to modified versions that users interact with over a network. These rules were written for software, so their effect on model weights is less clear.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-de.webp',
    title: 'Lizenzvergleich für Open-Weight-Modelle bei kommerzieller Nutzung',
    seoTitle: 'Open-Weight vs. Open-Source: Lizenzvergleich | Prompt Bites',
    metaDescription:
      'Was Open-Weight-Modelle sind, wie sie sich von Open Source unterscheiden und wie MIT, Apache 2.0, Copyleft- und Community-Lizenzen bei kommerzieller Nutzung abschneiden.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler und Unternehmen, die prüfen möchten, ob die Lizenz eines Open-Weight-Modells eine kommerzielle Nutzung erlaubt',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Freizügige Lizenzen wie Apache 2.0 und MIT schränken die kommerzielle Nutzung praktisch nicht ein, während mehrere Anbieter von Open-Weight-Modellen individuelle Lizenzen mit Nutzungsobergrenzen, Weitergabebeschränkungen oder Klauseln zur Einschränkung von Ausgaben verwenden.</strong> Lesen Sie immer die Lizenzdatei des jeweiligen Modells, statt anzunehmen, dass „Open-Weight" uneingeschränkte Nutzung bedeutet.',
    toc: [
      { label: 'Lizenzkategorien', anchor: '#license-categories' },
      { label: 'Was ist ein Open-Weight-Modell?', anchor: '#what-is-open-weight' },
      { label: 'Lizenzfamilien im Vergleich', anchor: '#license-families' },
      { label: 'Was Sie vor dem kommerziellen Einsatz prüfen sollten', anchor: '#what-to-check' },
      { label: 'Häufige Lizenzklauseln', anchor: '#common-clauses' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Darf ich Open-Weight-Local-LLMs kommerziell nutzen?',
        answer:
          'Das hängt von der jeweiligen Lizenz ab. Modelle, die unter Apache 2.0 oder MIT veröffentlicht werden, dürfen praktisch ohne Einschränkung kommerziell genutzt werden. Manche Anbieter verwenden stattdessen eine individuelle Lizenz mit Bedingungen wie einer Obergrenze für monatlich aktive Nutzer oder Einschränkungen bei der Verwendung von Ausgaben zum Training konkurrierender Modelle — prüfen Sie vor dem kommerziellen Einsatz die Lizenzdatei des Modells.',
        bullets: [
          'Apache 2.0 und MIT sind freizügig — kommerzielle Nutzung ist mit minimalen Bedingungen erlaubt.',
          'Manche Anbieter verwenden individuelle Lizenzen mit Nutzungsobergrenzen oder Klauseln zur Einschränkung von Ausgaben.',
          '„Open-Weight" (die Gewichte sind herunterladbar) ist keine Garantie für eine Open-Source-Lizenz.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apache-2.0- und MIT-Lizenzen schränken die kommerzielle Nutzung praktisch nicht ein',
          'Manche Modellanbieter fügen individuelle Lizenzen mit Nutzungsobergrenzen oder Ausgabebeschränkungen hinzu',
          'Eine Obergrenze für monatlich aktive Nutzer ist ein häufiger Auslöser, der eine separate kommerzielle Vereinbarung erfordert',
          '„Open-Weight" garantiert nur herunterladbare Gewichte, keine bestimmte Lizenzfreiheit',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Freizügige Lizenzen wie Apache 2.0 und MIT erlauben die kommerzielle Nutzung von Open-Weight-Modellen ohne Lizenzgebühren und Nutzergrenzen (Lizenzhinweise sind beizubehalten), während manche Anbieter individuelle Lizenzen mit Nutzungsgrenzen verwenden.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Nicht jedes herunterladbare Modell darf ohne Bedingungen kommerziell genutzt werden — prüfen Sie immer die konkrete Lizenzdatei und nicht nur die Marketingbeschreibung.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'Lizenzkategorien',
        content: [
          'Open-Weight-Modelle lassen sich grob in zwei Lizenzkategorien einteilen. Freizügige Lizenzen (Apache 2.0, MIT) schränken die kommerzielle Nutzung oder Weitergabe praktisch nicht ein — Sie können darauf aufbauende Produkte bereitstellen, verändern und verkaufen, ohne eine separate Vereinbarung mit dem Ersteller des Modells zu benötigen.',
          'Individuelle Anbieterlizenzen sind die zweite Kategorie. Diese können eine Obergrenze für monatlich aktive Nutzer enthalten, ab der eine separate kommerzielle Vereinbarung erforderlich ist, oder Klauseln, die die Verwendung von Modellausgaben zum Training eines konkurrierenden Modells einschränken. Der Begriff „Open-Weight" garantiert nur, dass die Gewichte herunterladbar sind — er sagt nichts über die damit verbundenen Lizenzbedingungen aus, sodass zwei „Open-Weight"-Modelle sehr unterschiedliche kommerzielle Verpflichtungen mit sich bringen können.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'Was ist ein Open-Weight-Modell?',
        content: [
          '<strong>Ein Open-Weight-Modell ist ein trainiertes KI-Modell, dessen Gewichte (Parameter) zum Download veröffentlicht sind, sodass Sie es auf eigener Hardware betreiben können.</strong> Der Begriff sagt nichts über die Trainingsdaten, den Trainingscode oder die rechtlichen Nutzungsbedingungen aus.',
          'Open Source im Sinne der Open Source AI Definition der Open Source Initiative verlangt mehr: die Freiheiten, das System zu nutzen, zu untersuchen, zu verändern und weiterzugeben, gestützt auf die Gewichte, den vollständigen Trainings- und Inferenzcode sowie detaillierte Angaben zu den Trainingsdaten. Die meisten Open-Weight-Veröffentlichungen enthalten die Gewichte, aber nicht alle drei Bestandteile — „Open-Weight" und „Open-Source" sind daher nicht austauschbar.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'Lizenzfamilien im Vergleich',
        content: [
          '<strong>Die meisten Open-Weight-Modelle fallen in eine von sieben Lizenzfamilien, und nur die ersten drei stellen für die kommerzielle Nutzung kaum Bedingungen.</strong> Die Tabelle fasst typische Bedingungen zusammen; maßgeblich ist immer der genaue Lizenztext des jeweiligen Modells.',
          'Copyleft-Lizenzen wie GPL und AGPL sind bei Software verbreitet, bei Modellgewichten jedoch selten, und ihre Anwendung auf Gewichte ist nicht abschließend geklärt. Lizenzen im OpenRAIL-Stil erlauben die kommerzielle Nutzung, verlangen aber, dass aufgelistete verbotene Verwendungen an nachgelagerte Nutzer weitergegeben werden. Diese Übersicht beschreibt gängige Lizenzfamilien, kein bestimmtes Modell, und ist keine Rechtsberatung.',
        ],
        columns: ['Lizenztyp', 'Kommerzielle Nutzung', 'Hauptbedingung', 'Üblich bei Gewichten'],
        rows: [
          { 'Lizenztyp': 'MIT', 'Kommerzielle Nutzung': 'Ja', 'Hauptbedingung': 'Copyright-Hinweis beibehalten', 'Üblich bei Gewichten': 'Üblich' },
          { 'Lizenztyp': 'Apache 2.0', 'Kommerzielle Nutzung': 'Ja', 'Hauptbedingung': 'Hinweise beibehalten; Patentlizenz', 'Üblich bei Gewichten': 'Üblich' },
          { 'Lizenztyp': 'OpenMDW', 'Kommerzielle Nutzung': 'Ja', 'Hauptbedingung': 'Lizenz und Hinweise beibehalten', 'Üblich bei Gewichten': 'Teilweise' },
          { 'Lizenztyp': 'Copyleft (GPL/AGPL)', 'Kommerzielle Nutzung': 'Ja', 'Hauptbedingung': 'Ableitungen unter gleicher Lizenz', 'Üblich bei Gewichten': 'Selten' },
          { 'Lizenztyp': 'Responsible-AI (OpenRAIL)', 'Kommerzielle Nutzung': 'Ja, mit Nutzungsgrenzen', 'Hauptbedingung': 'Verbotene Nutzungen weitergeben', 'Üblich bei Gewichten': 'Teilweise' },
          { 'Lizenztyp': 'Individuelle Community-Lizenz', 'Kommerzielle Nutzung': 'Je nach Bedingungen', 'Hauptbedingung': 'Nutzergrenzen, Ausgabe-/Namensklauseln', 'Üblich bei Gewichten': 'Üblich' },
          { 'Lizenztyp': 'Nicht kommerziell / nur Forschung', 'Kommerzielle Nutzung': 'Nein', 'Hauptbedingung': 'Kein kommerzieller Einsatz', 'Üblich bei Gewichten': 'Teilweise' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'Was Sie vor dem kommerziellen Einsatz prüfen sollten',
        content: [
          'Verwenden Sie ein freizügig lizenziertes Modell (Apache 2.0, MIT), wenn Sie ohne jede Meldepflicht zur Nutzungsgröße oder separate kommerzielle Verhandlung bereitstellen möchten. Prüfen Sie eine Nutzungsgrößen-Schwelle, wenn das Modell mit einer individuellen Lizenz ausgeliefert wird — manche individuellen Lizenzen verlangen erst oberhalb einer festgelegten Nutzer- oder Umsatzschwelle eine separate Vereinbarung, doch auch darunter können weitere Bedingungen gelten.',
          'Achten Sie auf Klauseln zur Einschränkung von Ausgaben, wenn Sie die Ausgaben des Modells für weiteres Training verwenden möchten — manche individuellen Lizenzen verbieten ausdrücklich, generierte Ausgaben zum Training eines konkurrierenden Modells zu verwenden, was relevant ist, wenn Sie ein anderes Modell mit den Generierungen dieses Modells feinabstimmen möchten. Gehen Sie nicht davon aus, dass eine reine Forschungslizenz die Produktionsnutzung erlaubt — eine Lizenzformulierung wie „nicht kommerziell" oder „nur für Forschungszwecke" schließt den kommerziellen Einsatz vollständig aus, unabhängig davon, wie die Gewichte verteilt werden.',
          'Lesen Sie mehr als nur den Namen der Lizenz. Prüfen Sie die LICENSE-Datei im Modell-Repository, die Metadaten der Modellkarte und jede dort verlinkte Nutzungsrichtlinie, denn neben einer freizügigen Lizenz kann eine separate Nutzungsrichtlinie gelten. Die Lizenz des Code-Repositorys und etwaiger veröffentlichter Trainingsdaten kann von der Lizenz der Gewichte abweichen.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'Häufige Lizenzklauseln',
        content: [
          'Eine Obergrenze für monatlich aktive Nutzer (Monthly Active Users, MAU) ist eine häufige Bedingung individueller Lizenzen: Oberhalb der festgelegten Schwelle ist eine separate kommerzielle Vereinbarung mit dem Anbieter erforderlich, und auch darunter können weitere Bedingungen gelten. Manche Lizenzen nutzen stattdessen eine Jahresumsatzschwelle oder verlangen eine separate Vereinbarung, wenn Sie das Modell Dritten als gehosteten Dienst anbieten. Auch Namensnennungspflichten kommen vor, etwa ein Hinweis in der Dokumentation oder auf der Über-uns-Seite.',
          'Weitergabebeschränkungen begrenzen manchmal, wie Sie die Modellgewichte selbst verpacken und weitergeben dürfen, unabhängig von etwaigen Einschränkungen der damit gebauten Anwendungen. Gelegentlich treten Einsatzbereichsbeschränkungen auf, die die Nutzung des Modells in bestimmten Bereichen (etwa der Waffenentwicklung) unabhängig vom Umfang verbieten.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: MIT-Lizenz](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: Lizenzvertrag](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: Lizenzkennungen für Modell-Repositorys](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist ein Modell allein deshalb „Open-Source", weil die Gewichte herunterladbar sind?',
            a: 'Nicht unbedingt. Open-Source setzt bestimmte, von Standardisierungsgremien wie der Open Source Initiative definierte Lizenzfreiheiten voraus; viele „Open-Weight"-Veröffentlichungen verwenden individuelle Lizenzen, die diese Standarddefinitionen nicht erfüllen, auch wenn die Gewichtsdateien selbst frei herunterladbar sind.',
          },
          {
            q: 'Erfordert eine freizügige Lizenz wie Apache 2.0 eine Namensnennung?',
            a: 'Apache 2.0 verlangt, dass Sie den ursprünglichen Copyright-Hinweis und den Lizenztext in weitergegebenen Kopien beibehalten, schreibt aber keine auffällige Namensnennung in der Benutzeroberfläche Ihres Produkts vor. Prüfen Sie stets den konkreten Lizenztext, da sich die Anforderungen zwischen freizügigen Lizenzen unterscheiden.',
          },
          {
            q: 'Kann sich die Lizenz eines Modells ändern, nachdem ich es bereits eingesetzt habe?',
            a: 'Das hängt vom Lizenztext ab. Apache 2.0 erklärt die Urheber- und Patentrechtseinräumungen für unbefristet und unwiderruflich, vorbehaltlich der Lizenzbedingungen. Individuelle Lizenzen können Kündigungsklauseln enthalten oder auf Nutzungsrichtlinien verweisen, die der Anbieter aktualisiert, und ein Anbieter kann künftige Versionen unter anderen Bedingungen veröffentlichen. Bewahren Sie eine Kopie der Lizenz auf, die für die von Ihnen eingesetzten Gewichte galt.',
          },
          {
            q: 'Gelten Lizenzbeschränkungen auch für feinabgestimmte Versionen eines Modells?',
            a: 'Das hängt von der Lizenz ab. Apache 2.0 und MIT verlangen, die Hinweise beizubehalten, schreiben aber für Ihre eigenen Ergänzungen nicht dieselbe Lizenz vor. Viele individuelle Lizenzen übertragen ihre Bedingungen auf abgeleitete Werke, einschließlich Feinabstimmungen. Lesen Sie die Klausel zu abgeleiteten Werken, bevor Sie ein feinabgestimmtes Modell kommerziell nutzen.',
          },
          {
            q: 'Was ist ein Open-Weight-Modell?',
            a: 'Ein Open-Weight-Modell ist ein KI-Modell, dessen trainierte Gewichte zum Download veröffentlicht sind, sodass es auf eigener Hardware laufen kann. Der Begriff umfasst nur die Gewichte — Trainingsdaten, Trainingscode und Lizenzbedingungen unterscheiden sich je nach Veröffentlichung und müssen separat geprüft werden.',
          },
          {
            q: 'Was ist der Unterschied zwischen MIT und Apache 2.0?',
            a: 'Beide sind freizügig und erlauben die kommerzielle Nutzung. MIT ist kürzer und verlangt nur, den Copyright- und Erlaubnishinweis beizubehalten. Apache 2.0 enthält zusätzlich eine ausdrückliche Patentlizenz, verlangt die Kennzeichnung von Änderungen an geänderten Dateien und die Weitergabe der NOTICE-Datei, sofern vorhanden.',
          },
          {
            q: 'Welcher Lizenztyp hat die wenigsten Bedingungen für die kommerzielle Nutzung?',
            a: 'MIT, Apache 2.0 und OpenMDW stellen sehr wenige Bedingungen, vor allem die Beibehaltung von Lizenztext und Hinweisen. Apache 2.0 und OpenMDW regeln in ihrem Text zusätzlich Patentrechte. Prüfen Sie dennoch separate Nutzungsrichtlinien oder Zusätze und ziehen Sie vor folgenreichen oder regulierten Einsätzen eine Rechtsberatung hinzu.',
          },
          {
            q: 'Welches Open-Source-Foundation-Modell hat die freizügigste kommerzielle Lizenz?',
            a: 'Kein einzelnes Modell nimmt diese Position ein, denn die Freizügigkeit ergibt sich aus der Lizenz, und viele Modelle teilen sich dieselbe. Achten Sie beim konkreten Checkpoint auf MIT, Apache 2.0 oder OpenMDW, etwa über den Lizenzfilter Ihres Modell-Hubs. Prüfen Sie dann, ob eine separate Nutzungsrichtlinie gilt und ob Trainingscode und Angaben zu den Trainingsdaten veröffentlicht sind, falls Sie Open Source im strengen Sinn benötigen.',
          },
          {
            q: 'Sind Open-Weight-Modelle kommerziell kostenlos nutzbar?',
            a: 'Der Download der Gewichte kostet meist nichts, doch kostenlos bedeutet nicht bedingungsfrei. Freizügige Lizenzen verlangen vor allem, Hinweise beizubehalten. Individuelle Lizenzen können Nutzer- oder Umsatzschwellen, Klauseln zu gehosteten Diensten oder Nutzungsbeschränkungen hinzufügen, und nicht kommerzielle Lizenzen schließen die kommerzielle Nutzung aus. Hardware- und Betriebskosten fallen in jedem Fall an.',
          },
          {
            q: 'Wie unterscheiden sich MIT, Apache 2.0 und GPL?',
            a: 'MIT und Apache 2.0 sind freizügig: Sie dürfen die Software in proprietären Produkten verwenden, wenn Sie die vorgeschriebenen Hinweise beibehalten, und Apache 2.0 ergänzt eine ausdrückliche Patentlizenz. Die GPL ist eine Copyleft-Lizenz: Wenn Sie ein abgeleitetes Werk weitergeben, müssen Sie es unter der GPL samt Quellcode bereitstellen. Die AGPL erstreckt diese Pflicht auf geänderte Versionen, mit denen Nutzer über ein Netzwerk interagieren. Diese Regeln wurden für Software geschrieben, ihre Wirkung auf Modellgewichte ist daher weniger klar.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-fr.webp',
    title: 'Comparatif des licences de modèles Open-Weight pour un usage commercial',
    seoTitle: 'Open-Weight vs open source : comparatif des licences | Prompt Bites',
    metaDescription:
      'Ce qu\'est un modèle Open-Weight, en quoi il diffère de l\'open source et comment se comparent les licences MIT, Apache 2.0, copyleft et communautaires en usage commercial.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: "Développeurs et entreprises vérifiant si la licence d'un modèle Open-Weight autorise un usage commercial",
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      "<strong>Les licences permissives comme Apache 2.0 et MIT n'imposent aucune restriction significative à l'usage commercial, tandis que plusieurs éditeurs de modèles Open-Weight utilisent des licences personnalisées avec plafonds d'utilisation, limites de redistribution ou clauses restreignant les sorties.</strong> Lisez toujours le fichier de licence du modèle concerné plutôt que de supposer qu'« Open-Weight » signifie sans restriction.",
    toc: [
      { label: 'Catégories de licences', anchor: '#license-categories' },
      { label: 'Qu\'est-ce qu\'un modèle Open-Weight ?', anchor: '#what-is-open-weight' },
      { label: 'Familles de licences comparées', anchor: '#license-families' },
      { label: "Ce qu'il faut vérifier avant un déploiement commercial", anchor: '#what-to-check' },
      { label: 'Clauses de licence courantes', anchor: '#common-clauses' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Puis-je utiliser des LLM locaux Open-Weight à des fins commerciales ?',
        answer:
          "Cela dépend de la licence spécifique. Les modèles publiés sous Apache 2.0 ou MIT peuvent être utilisés commercialement sans quasiment aucune restriction. Certains éditeurs utilisent plutôt une licence personnalisée avec des conditions comme un plafond d'utilisateurs actifs mensuels ou des restrictions sur l'utilisation des sorties pour entraîner des modèles concurrents — vérifiez le fichier de licence du modèle avant tout déploiement commercial.",
        bullets: [
          "Apache 2.0 et MIT sont permissives — l'usage commercial est autorisé avec des conditions minimales.",
          "Certains éditeurs utilisent des licences personnalisées avec des plafonds d'utilisation ou des clauses restreignant les sorties.",
          '« Open-Weight » (poids téléchargeables) n\'offre pas la même garantie qu\'une licence open source.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Les licences Apache 2.0 et MIT n'imposent quasiment aucune restriction à l'usage commercial",
          "Certains éditeurs de modèles ajoutent des licences personnalisées avec plafonds d'utilisation ou restrictions sur les sorties",
          "Un seuil d'utilisateurs actifs mensuels est un déclencheur courant nécessitant un accord commercial distinct",
          '« Open-Weight » garantit uniquement des poids téléchargeables, pas une liberté de licence particulière',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Les licences permissives comme Apache 2.0 et MIT autorisent l’usage commercial des modèles Open-Weight sans redevance ni plafond d’utilisateurs (en conservant les mentions de licence), tandis que certains éditeurs utilisent des licences personnalisées avec des limites d'utilisation." },
          { type: 'plain-terms', text: "En clair : tout modèle téléchargeable n'est pas forcément utilisable commercialement sans condition — vérifiez toujours le fichier de licence exact, pas seulement la description marketing." },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'Catégories de licences',
        content: [
          "Les modèles Open-Weight se répartissent globalement en deux catégories de licences. Les licences permissives (Apache 2.0, MIT) n'imposent quasiment aucune restriction à l'usage commercial ou à la redistribution — vous pouvez déployer, modifier et vendre des produits basés sur le modèle sans accord distinct avec son créateur.",
          "Les licences propriétaires personnalisées constituent la seconde catégorie. Elles peuvent inclure un seuil d'utilisateurs actifs mensuels au-delà duquel un accord commercial distinct est requis, ou des clauses restreignant l'utilisation des sorties du modèle pour entraîner un modèle concurrent. Le terme « Open-Weight » garantit uniquement que les poids sont téléchargeables — il ne dit rien des conditions de licence associées, si bien que deux modèles « Open-Weight » peuvent comporter des obligations commerciales très différentes.",
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'Qu\'est-ce qu\'un modèle Open-Weight ?',
        content: [
          '<strong>Un modèle Open-Weight est un modèle d\'IA entraîné dont les poids (paramètres) sont publiés en téléchargement, ce qui permet de l\'exécuter sur votre propre matériel.</strong> Ce terme ne dit rien des données d\'entraînement, du code d\'entraînement ni des conditions juridiques d\'utilisation.',
          'L\'open source, tel que défini par l\'Open Source AI Definition de l\'Open Source Initiative, exige davantage : les libertés d\'utiliser, d\'étudier, de modifier et de partager le système, appuyées par les poids, le code complet d\'entraînement et d\'inférence, et des informations détaillées sur les données d\'entraînement. La plupart des publications Open-Weight fournissent les poids mais pas ces trois éléments ; « Open-Weight » et « open source » ne sont donc pas interchangeables.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'Familles de licences comparées',
        content: [
          '<strong>La plupart des modèles Open-Weight relèvent d\'une de sept familles de licences, et seules les trois premières n\'imposent presque aucune condition à l\'usage commercial.</strong> Le tableau résume les conditions types ; le texte exact de la licence de chaque modèle fait toujours foi.',
          'Les licences copyleft comme GPL et AGPL sont courantes pour les logiciels mais rares pour les poids de modèles, et leur application aux poids n\'est pas tranchée. Les licences de type OpenRAIL autorisent l\'usage commercial mais exigent que les usages interdits listés soient transmis aux utilisateurs en aval. Ce résumé décrit des familles de licences courantes, pas un modèle précis, et ne constitue pas un conseil juridique.',
        ],
        columns: ['Type de licence', 'Usage commercial', 'Condition principale', 'Courant pour les poids'],
        rows: [
          { 'Type de licence': 'MIT', 'Usage commercial': 'Oui', 'Condition principale': 'Conserver l\'avis de copyright', 'Courant pour les poids': 'Courant' },
          { 'Type de licence': 'Apache 2.0', 'Usage commercial': 'Oui', 'Condition principale': 'Conserver les avis ; licence de brevet', 'Courant pour les poids': 'Courant' },
          { 'Type de licence': 'OpenMDW', 'Usage commercial': 'Oui', 'Condition principale': 'Conserver la licence et les avis', 'Courant pour les poids': 'Certains' },
          { 'Type de licence': 'Copyleft (GPL/AGPL)', 'Usage commercial': 'Oui', 'Condition principale': 'Dérivés sous la même licence', 'Courant pour les poids': 'Rare' },
          { 'Type de licence': 'Responsible-AI (OpenRAIL)', 'Usage commercial': 'Oui, avec limites d\'usage', 'Condition principale': 'Usages interdits transmis en aval', 'Courant pour les poids': 'Certains' },
          { 'Type de licence': 'Licence communautaire perso', 'Usage commercial': 'Selon les conditions', 'Condition principale': 'Plafonds, clauses de sortie ou de nom', 'Courant pour les poids': 'Courant' },
          { 'Type de licence': 'Non commercial / recherche', 'Usage commercial': 'Non', 'Condition principale': 'Aucun déploiement commercial', 'Courant pour les poids': 'Certains' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: "Ce qu'il faut vérifier avant un déploiement commercial",
        content: [
          "Utilisez un modèle sous licence permissive (Apache 2.0, MIT) si vous devez déployer sans obligation de déclaration liée à l'échelle d'utilisation ni négociation commerciale distincte. Vérifiez l'existence d'un seuil d'échelle d'utilisation si le modèle est fourni avec une licence personnalisée — certaines licences personnalisées n'exigent un accord distinct qu'au-delà d'un seuil d'utilisateurs ou de revenus, mais d'autres conditions peuvent s'appliquer en dessous.",
          "Surveillez les clauses restreignant les sorties si vous prévoyez d'utiliser les sorties du modèle pour un entraînement ultérieur — certaines licences personnalisées interdisent explicitement d'utiliser les sorties générées pour entraîner un modèle concurrent, ce qui compte si vous prévoyez d'affiner un autre modèle à partir des générations de celui-ci. Ne supposez pas qu'une licence réservée à la recherche autorise un usage en production — une mention comme « non commercial » ou « à des fins de recherche uniquement » exclut totalement le déploiement commercial, quelle que soit la manière dont les poids sont distribués.",
          'Ne vous arrêtez pas au nom de la licence. Vérifiez le fichier LICENSE du dépôt du modèle, les métadonnées de la fiche du modèle et toute politique d\'utilisation à laquelle elle renvoie, car une licence permissive peut s\'accompagner d\'une politique d\'utilisation distincte. La licence du dépôt de code et des données d\'entraînement publiées peut différer de celle des poids.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'Clauses de licence courantes',
        content: [
          'Un plafond d\'utilisateurs actifs mensuels (MAU) est une condition personnalisée courante : au-delà du seuil indiqué, un accord commercial distinct avec l\'éditeur est requis, et d\'autres conditions peuvent s\'appliquer même en dessous. Certaines licences utilisent plutôt un seuil de chiffre d\'affaires annuel, ou exigent un accord distinct si vous proposez le modèle à des tiers sous forme de service hébergé. Des obligations d\'attribution existent aussi, par exemple une mention dans la documentation ou la page « à propos ».',
          "Les restrictions de redistribution limitent parfois la manière dont vous pouvez empaqueter et repartager les poids du modèle eux-mêmes, indépendamment de toute restriction sur les applications construites avec. Des restrictions de domaine d'usage apparaissent occasionnellement, interdisant l'utilisation du modèle dans certains domaines (comme le développement d'armements) quelle que soit l'échelle.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Open Source Initiative : Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative : licence MIT](https://opensource.org/license/mit)',
          '[Apache Software Foundation : Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW : contrat de licence](https://openmdw.ai/license/1-1/)',
          '[Hugging Face : identifiants de licence des dépôts de modèles](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Un modèle est-il « open source » simplement parce que ses poids sont téléchargeables ?',
            a: "Pas nécessairement. L'open source implique des libertés de licence précises définies par des organismes comme l'Open Source Initiative ; de nombreuses publications « Open-Weight » utilisent des licences personnalisées qui n'atteignent pas ces définitions standard, même si les fichiers de poids eux-mêmes sont librement téléchargeables.",
          },
          {
            q: 'Une licence permissive comme Apache 2.0 exige-t-elle une attribution ?',
            a: "Apache 2.0 exige de conserver l'avis de copyright original et le texte de la licence dans les copies redistribuées, mais n'impose pas d'attribution visible dans l'interface utilisateur de votre produit. Vérifiez toujours le texte exact de la licence, car les exigences varient d'une licence permissive à l'autre.",
          },
          {
            q: "La licence d'un modèle peut-elle changer après son déploiement ?",
            a: 'Cela dépend du texte de la licence. Apache 2.0 indique que ses concessions de droits d\'auteur et de brevet sont perpétuelles et irrévocables, sous réserve de ses conditions. Les licences personnalisées peuvent contenir des clauses de résiliation ou renvoyer à des politiques d\'utilisation que l\'éditeur met à jour, et celui-ci peut publier les versions futures sous d\'autres conditions. Conservez une copie de la licence applicable aux poids exacts que vous avez déployés.',
          },
          {
            q: "Les restrictions de licence s'appliquent-elles aux versions affinées d'un modèle ?",
            a: 'Cela dépend de la licence. Apache 2.0 et MIT exigent de conserver les avis mais n\'imposent pas la même licence à vos propres ajouts. De nombreuses licences personnalisées transmettent leurs conditions aux œuvres dérivées, y compris les versions affinées. Lisez la clause sur les œuvres dérivées avant un usage commercial d\'un modèle affiné.',
          },
          {
            q: 'Qu\'est-ce qu\'un modèle Open-Weight ?',
            a: 'Un modèle Open-Weight est un modèle d\'IA dont les poids entraînés sont publiés en téléchargement afin de l\'exécuter sur votre propre matériel. Le terme ne couvre que les poids — données d\'entraînement, code d\'entraînement et conditions de licence varient selon la publication et doivent être vérifiés séparément.',
          },
          {
            q: 'Quelle est la différence entre MIT et Apache 2.0 ?',
            a: 'Les deux sont permissives et autorisent l\'usage commercial. MIT est plus courte et exige seulement de conserver l\'avis de copyright et de permission. Apache 2.0 inclut en plus une licence de brevet explicite, impose de signaler les modifications dans les fichiers modifiés et de transmettre le fichier NOTICE lorsqu\'il existe.',
          },
          {
            q: 'Quel type de licence impose le moins de conditions à l\'usage commercial ?',
            a: 'MIT, Apache 2.0 et OpenMDW imposent très peu de conditions, essentiellement conserver le texte de la licence et les avis. Apache 2.0 et OpenMDW traitent en outre les droits de brevet dans leur texte. Vérifiez néanmoins les politiques d\'utilisation acceptable ou avenants distincts, et consultez un juriste avant tout déploiement à enjeux élevés ou réglementé.',
          },
          {
            q: 'Quel modèle de fondation open source a la licence commerciale la plus permissive ?',
            a: 'Aucun modèle n\'occupe seul cette place, car la permissivité vient de la licence et de nombreux modèles partagent la même. Cherchez MIT, Apache 2.0 ou OpenMDW sur le checkpoint précis que vous comptez utiliser, par exemple avec le filtre de licence de votre plateforme de modèles. Vérifiez ensuite s\'il existe une politique d\'utilisation distincte et, si vous avez besoin d\'open source au sens strict, si le code d\'entraînement et les informations sur les données sont publiés.',
          },
          {
            q: 'Les modèles Open-Weight sont-ils gratuits pour un usage commercial ?',
            a: 'Le téléchargement des poids est généralement gratuit, mais gratuit ne veut pas dire sans condition. Les licences permissives exigent surtout de conserver les avis. Les licences personnalisées peuvent ajouter des seuils d\'utilisateurs ou de revenus, des clauses sur les services hébergés ou des restrictions d\'usage, et les licences non commerciales excluent tout usage commercial. Les coûts de matériel et d\'exploitation s\'appliquent dans tous les cas.',
          },
          {
            q: 'Comment se comparent les licences MIT, Apache 2.0 et GPL ?',
            a: 'MIT et Apache 2.0 sont permissives : vous pouvez utiliser le logiciel dans des produits propriétaires en conservant les avis requis, et Apache 2.0 ajoute une licence de brevet explicite. La GPL est une licence copyleft : si vous distribuez une œuvre dérivée, vous devez la diffuser sous GPL avec son code source. L\'AGPL étend cette obligation aux versions modifiées avec lesquelles des utilisateurs interagissent via un réseau. Ces règles ont été écrites pour des logiciels, leur effet sur les poids de modèles est donc moins net.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-ja.webp',
    title: '商用利用のためのOpen-Weightモデルライセンス比較',
    seoTitle: 'Open-WeightとOSSのライセンス比較 | Prompt Bites',
    metaDescription:
      'Open-Weightモデルとは何か、オープンソースとの違い、MIT・Apache 2.0・コピーレフト・コミュニティライセンスの商用利用上の違いを比較します。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Open-Weightモデルのライセンスが商用利用を許可しているかを確認したい開発者や企業',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Apache 2.0やMITのような寛容なライセンスは商用利用に実質的な制限を課しませんが、一部のOpen-Weightモデルベンダーは利用上限、再配布制限、出力制限条項を含む独自のカスタムライセンスを採用しています。</strong>「Open-Weight」だからといって無制限に使えると思い込まず、必ずそのモデル固有のライセンスファイルを確認してください。',
    toc: [
      { label: 'ライセンスカテゴリー', anchor: '#license-categories' },
      { label: 'Open-Weightモデルとは', anchor: '#what-is-open-weight' },
      { label: 'ライセンス種別の比較', anchor: '#license-families' },
      { label: '商用導入前に確認すべきこと', anchor: '#what-to-check' },
      { label: 'よくあるライセンス条項', anchor: '#common-clauses' },
      { label: '出典', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'Open-WeightのローカルLLMは商用利用できますか?',
        answer:
          'それは個別のライセンスによります。Apache 2.0やMITでリリースされたモデルは、実質的に制限なく商用利用できます。一部のベンダーは代わりに、月間アクティブユーザー数の上限や、出力を競合モデルの学習に使うことへの制限といった条件を含む独自のカスタムライセンスを採用しています——商用導入前にモデルのライセンスファイルを必ず確認してください。',
        bullets: [
          'Apache 2.0とMITは寛容なライセンスで、最小限の条件で商用利用が認められています。',
          '一部のベンダーは、利用上限や出力制限条項を含む独自のカスタムライセンスを採用しています。',
          '「Open-Weight」(重みがダウンロード可能)であることは、オープンソースライセンスと同じ保証を意味しません。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apache 2.0とMITライセンスは商用利用に実質的な制限を課しません',
          '一部のモデルベンダーは、利用上限や出力制限を含む独自のカスタムライセンスを追加しています',
          '月間アクティブユーザー数のしきい値は、別途商用契約が必要になる一般的なトリガーです',
          '「Open-Weight」は重みがダウンロード可能であることのみを保証し、特定のライセンス上の自由を保証するものではありません',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apache 2.0やMITのような寛容なライセンスは、ライセンス表示を保持すれば、使用料やユーザー数の上限なしにOpen-Weightモデルの商用利用を認めますが、一部のベンダーは利用制限を伴う独自のカスタムライセンスを採用しています。' },
          { type: 'plain-terms', text: '簡単に言うと、ダウンロード可能なモデルすべてが無条件で商用利用できるわけではありません——マーケティング上の説明だけでなく、必ず個別のライセンスファイルを確認してください。' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'ライセンスカテゴリー',
        content: [
          'Open-Weightモデルは、大きく2つのライセンスカテゴリーに分類されます。寛容なライセンス(Apache 2.0、MIT)は商用利用や再配布に実質的な制限を課さず、モデル作成者と別途契約を結ばなくても、モデルを基にした製品を導入・改変・販売できます。',
          '2つ目のカテゴリーはベンダー独自のカスタムライセンスです。これには、超えると別途商用契約が必要になる月間アクティブユーザー数のしきい値や、モデルの出力を競合モデルの学習に使うことを制限する条項が含まれる場合があります。「Open-Weight」という用語が保証するのは重みがダウンロード可能であることだけで、それに付随するライセンス条件については何も保証しません。そのため、同じ「Open-Weight」モデルでも、商用利用上の義務が大きく異なることがあります。',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'Open-Weightモデルとは',
        content: [
          '<strong>Open-Weightモデルとは、学習済みの重み（パラメータ）がダウンロード可能な形で公開されており、自分のハードウェアで実行できるAIモデルのことです。</strong>この用語は、学習データ、学習コード、法的な利用条件については何も示していません。',
          'Open Source InitiativeのOpen Source AI Definitionが定めるオープンソースは、より多くを求めます。システムを利用・調査・改変・共有する自由に加え、重み、学習および推論の完全なコード、学習データの詳細情報が必要です。多くのOpen-Weight公開は重みのみで、この3つすべてを公開しているわけではないため、「Open-Weight」と「オープンソース」は同義ではありません。',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'ライセンス種別の比較',
        content: [
          '<strong>Open-Weightモデルの多くは7つのライセンス種別のいずれかに当てはまり、商用利用にほぼ条件がないのは最初の3つだけです。</strong>表は一般的な条件をまとめたものであり、実際には各モデルのライセンス本文が優先されます。',
          'GPLやAGPLのようなコピーレフトライセンスはソフトウェアでは一般的ですが、モデルの重みでは稀で、重みへの適用については見解が定まっていません。OpenRAIL型ライセンスは商用利用を認めつつ、列挙された禁止用途を下流のユーザーにも引き継ぐことを求めます。この概要は一般的なライセンス種別の説明であり、特定のモデルや法的助言ではありません。',
        ],
        columns: ['ライセンス種別', '商用利用', '主な条件', '重みでの一般性'],
        rows: [
          { 'ライセンス種別': 'MIT', '商用利用': '可', '主な条件': '著作権表示の保持', '重みでの一般性': '一般的' },
          { 'ライセンス種別': 'Apache 2.0', '商用利用': '可', '主な条件': '表示の保持・特許ライセンス明記', '重みでの一般性': '一般的' },
          { 'ライセンス種別': 'OpenMDW', '商用利用': '可', '主な条件': 'ライセンスと表示の保持', '重みでの一般性': '一部' },
          { 'ライセンス種別': 'コピーレフト（GPL/AGPL）', '商用利用': '可', '主な条件': '派生物に同一ライセンス', '重みでの一般性': '稀' },
          { 'ライセンス種別': 'Responsible-AI（OpenRAIL）', '商用利用': '可（用途制限あり）', '主な条件': '禁止用途を下流に継承', '重みでの一般性': '一部' },
          { 'ライセンス種別': '独自コミュニティライセンス', '商用利用': '条件による', '主な条件': '利用者数上限・出力・名称条項', '重みでの一般性': '一般的' },
          { 'ライセンス種別': '非商用・研究専用', '商用利用': '不可', '主な条件': '商用展開は不可', '重みでの一般性': '一部' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '商用導入前に確認すべきこと',
        content: [
          '利用規模の報告や個別の商用交渉なしに導入したい場合は、寛容なライセンス(Apache 2.0、MIT)のモデルを使用してください。モデルが独自のカスタムライセンスで提供されている場合は、利用規模のしきい値を確認してください——一部のカスタムライセンスは、定められたユーザー数や収益のしきい値を超える場合にのみ別途契約を求めますが、しきい値未満でも他の条件が適用されることがあります。',
          'モデルの出力をさらなる学習に利用する予定がある場合は、出力制限条項に注意してください——一部のカスタムライセンスは、生成された出力を競合モデルの学習に使うことを明示的に禁止しており、このモデルの生成結果を使って別のモデルをファインチューニングする予定がある場合は特に重要です。研究専用ライセンスが本番利用を許可していると思い込まないでください——「非商用」や「研究目的限定」といったライセンス文言は、重みの配布方法にかかわらず、商用導入を完全に禁止します。',
          'ライセンス名だけで判断せず、モデルリポジトリのLICENSEファイル、モデルカードのメタデータ、そこから参照される利用ポリシーを確認してください。寛容なライセンスに別途の利用ポリシーが併記されることがあります。コードリポジトリや公開された学習データのライセンスは、重みのライセンスと異なる場合があります。',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'よくあるライセンス条項',
        content: [
          '月間アクティブユーザー数(MAU)の上限は、よく見られるカスタムライセンス条件です。定められたしきい値を超えるとベンダーとの別途商用契約が必要になり、しきい値未満でも他の条件が適用されることがあります。代わりに年間収益のしきい値を設けるライセンスや、モデルをホスティングサービスとして第三者に提供する場合に別途契約を求めるライセンスもあります。ドキュメントやAboutページへのクレジット表記などの帰属表示要件が定められる場合もあります。',
          '再配布制限は、モデルを使って構築したアプリケーションへの制限とは別に、モデルの重み自体をどのようにパッケージ化し再配布できるかを制限する場合があります。用途制限が設けられることもあり、規模にかかわらず、特定の分野(兵器開発など)でのモデル利用を禁止する場合があります。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Open Source Initiative：Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative：MITライセンス](https://opensource.org/license/mit)',
          '[Apache Software Foundation：Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW：ライセンス契約](https://openmdw.ai/license/1-1/)',
          '[Hugging Face：モデルリポジトリのライセンス識別子](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '重みがダウンロード可能というだけで、そのモデルは「オープンソース」と言えますか?',
            a: '必ずしもそうとは限りません。オープンソースには、Open Source Initiativeのような標準化団体が定める特定のライセンス上の自由が伴います。多くの「Open-Weight」リリースは、重みファイル自体は自由にダウンロードできても、こうした標準的な定義を満たさない独自のカスタムライセンスを採用しています。',
          },
          {
            q: 'Apache 2.0のような寛容なライセンスでも帰属表示は必要ですか?',
            a: 'Apache 2.0では、再配布するコピーに元の著作権表示とライセンス文書を保持することが求められますが、製品のユーザーインターフェース上での目立つ帰属表示までは求められません。要件は寛容なライセンスの間でも異なるため、必ず個別のライセンス文書を確認してください。',
          },
          {
            q: 'すでに導入した後で、モデルのライセンスが変更されることはありますか?',
            a: 'ライセンス本文によります。Apache 2.0は、条件に従うことを前提に、著作権と特許の許諾が永久かつ取消不能であると明記しています。カスタムライセンスには終了条項や、ベンダーが更新する利用ポリシーへの参照が含まれることがあり、今後のバージョンが別の条件で公開されることもあります。導入した重みに適用されたライセンスの写しを保管してください。',
          },
          {
            q: 'ライセンス制限は、モデルのファインチューニング版にも適用されますか?',
            a: 'ライセンスによります。Apache 2.0とMITは表示の保持を求めますが、自分で追加した部分に同じライセンスを強制しません。多くのカスタムライセンスは、ファインチューニングを含む派生物にも条件を引き継ぎます。ファインチューニングしたモデルを商用利用する前に、派生物に関する条項を確認してください。',
          },
          {
            q: 'Open-Weightモデルとは何ですか？',
            a: 'Open-Weightモデルとは、学習済みの重みがダウンロード可能な形で公開され、自分のハードウェアで実行できるAIモデルです。この用語が示すのは重みだけで、学習データ、学習コード、ライセンス条件は公開ごとに異なるため、個別に確認する必要があります。',
          },
          {
            q: 'MITとApache 2.0の違いは何ですか？',
            a: 'どちらも寛容なライセンスで商用利用が可能です。MITはより短く、著作権表示と許諾表示の保持だけを求めます。Apache 2.0はこれに加えて明示的な特許ライセンスを含み、変更したファイルに変更の旨を明記すること、NOTICEファイルがある場合はそれを引き継ぐことを求めます。',
          },
          {
            q: '商用利用の条件が最も少ないライセンス種別はどれですか？',
            a: 'MIT、Apache 2.0、OpenMDWは条件がごく少なく、主にライセンス本文と表示の保持を求めます。Apache 2.0とOpenMDWは本文で特許権にも触れています。それでも、別途の利用規定や追加条項がないか確認し、重大または規制対象の導入の前には弁護士に相談してください。',
          },
          {
            q: '商用ライセンスが最も寛容なオープンソース基盤モデルはどれですか？',
            a: '特定の1モデルがその位置にあるわけではありません。寛容さはライセンスで決まり、多くのモデルが同じライセンスを共有しています。利用予定のチェックポイントがMIT、Apache 2.0、OpenMDWのいずれかかを、モデルハブのライセンス絞り込みなどで確認してください。そのうえで別途の利用ポリシーの有無を確認し、厳密な意味のオープンソースが必要なら学習コードと学習データ情報の公開も確認してください。',
          },
          {
            q: 'Open-Weightモデルは商用で無料で使えますか？',
            a: '重みのダウンロードは通常無料ですが、無料と無条件は別です。寛容なライセンスは主に表示の保持を求めます。カスタムライセンスはユーザー数や収益のしきい値、ホスティングサービスに関する条項、用途制限を加えることがあり、非商用ライセンスは商用利用を認めません。ハードウェアと運用の費用はいずれの場合もかかります。',
          },
          {
            q: 'MIT、Apache 2.0、GPLはどう違いますか？',
            a: 'MITとApache 2.0は寛容なライセンスで、必要な表示を保持すればプロプライエタリ製品で利用できます。Apache 2.0には明示的な特許ライセンスが加わります。GPLはコピーレフトで、派生物を配布する場合はソースコードとともにGPLで公開する必要があります。AGPLはこの義務を、利用者がネットワーク経由でやり取りする改変版にも広げます。これらはソフトウェア向けに書かれたため、モデルの重みへの効果はそれほど明確ではありません。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-zh.webp',
    title: '开放权重模型商用许可对比',
    seoTitle: '开放权重与开源：许可证对比 | Prompt Bites',
    metaDescription:
      '开放权重模型是什么、与开源有何不同，以及 MIT、Apache 2.0、Copyleft 与社区许可证在商用场景下的对比。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '需要确认某个开放权重模型的许可证是否允许商用的开发者和企业',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Apache 2.0 和 MIT 等宽松许可证对商用几乎没有实质性限制,而部分开放权重模型厂商采用带使用上限、再分发限制或输出限制条款的自定义许可证。</strong>请始终查看具体模型的许可证文件,而不要假设"开放权重"就等于无限制使用。',
    toc: [
      { label: '许可证类别', anchor: '#license-categories' },
      { label: '什么是开放权重模型', anchor: '#what-is-open-weight' },
      { label: '许可证类型对比', anchor: '#license-families' },
      { label: '商用部署前应检查的内容', anchor: '#what-to-check' },
      { label: '常见许可条款', anchor: '#common-clauses' },
      { label: '资料来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
    ],
    quickAnswerTop: {
      zh: {
        question: '开放权重的本地大模型可以商用吗?',
        answer:
          '这取决于具体许可证。采用 Apache 2.0 或 MIT 许可证发布的模型基本上可以无限制商用。部分厂商则采用自定义许可证,附带月活跃用户数上限,或限制使用模型输出训练竞品模型等条件——部署前请务必检查该模型的许可证文件。',
        bullets: [
          'Apache 2.0 和 MIT 属于宽松许可证,商用条件极少。',
          '部分厂商采用带使用上限或输出限制条款的自定义许可证。',
          '「开放权重」(权重可下载)不等同于开源许可证的保障。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apache 2.0 和 MIT 许可证对商用几乎没有限制',
          '部分模型厂商附加带使用上限或输出限制的自定义许可证',
          '月活跃用户数阈值是触发需要单独商业协议的常见条件',
          '「开放权重」只保证权重可下载,不保证任何特定的许可自由度',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apache 2.0 和 MIT 等宽松许可证允许在保留许可声明的前提下商用开放权重模型,且无授权费和用户数上限,而部分厂商采用带使用限制的自定义许可证。' },
          { type: 'plain-terms', text: '简单来说:并非所有可下载的模型都能无条件商用——务必查看具体许可证文件,而不只是营销说明。' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: '许可证类别',
        content: [
          '开放权重模型大致分为两类许可证。宽松许可证(Apache 2.0、MIT)对商用或再分发几乎没有限制——你可以部署、修改并出售基于该模型构建的产品,无需与模型创建者另行签订协议。',
          '厂商自定义许可证是第二类。这类许可证可能设定月活跃用户数阈值,超过阈值需另行签订商业协议,或包含限制使用模型输出训练竞品模型的条款。「开放权重」一词仅保证权重可下载——不代表其附带的许可条款内容,因此两个同为「开放权重」的模型可能承担完全不同的商用义务。',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: '什么是开放权重模型',
        content: [
          '<strong>开放权重模型是指训练好的权重（参数）可供下载的 AI 模型，您可以在自己的硬件上运行它。</strong>这个术语并不说明训练数据、训练代码或法律使用条款。',
          '按开源促进会（Open Source Initiative）的 Open Source AI Definition，开源要求更多：拥有使用、研究、修改和分享系统的自由，并提供权重、完整的训练与推理代码，以及关于训练数据的详细信息。多数开放权重发布只提供权重，并不同时具备这三项，因此“开放权重”与“开源”不能互换使用。',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: '许可证类型对比',
        content: [
          '<strong>大多数开放权重模型属于七类许可证之一，其中只有前三类对商用几乎没有条件。</strong>下表概括了典型条款；具体以各模型许可证的原文为准。',
          'GPL、AGPL 等 Copyleft 许可证在软件中很常见，但在模型权重上较少见，其对权重的适用方式也尚无定论。OpenRAIL 类许可证允许商用，但要求将列明的禁止用途传递给下游用户。本概述描述的是常见许可证类型，而非某个具体模型，也不构成法律意见。',
        ],
        columns: ['许可证类型', '商用', '主要条件', '权重中的常见度'],
        rows: [
          { '许可证类型': 'MIT', '商用': '允许', '主要条件': '保留版权声明', '权重中的常见度': '常见' },
          { '许可证类型': 'Apache 2.0', '商用': '允许', '主要条件': '保留声明；明确专利授权', '权重中的常见度': '常见' },
          { '许可证类型': 'OpenMDW', '商用': '允许', '主要条件': '保留许可证和声明', '权重中的常见度': '部分' },
          { '许可证类型': 'Copyleft（GPL/AGPL）', '商用': '允许', '主要条件': '衍生作品须同样授权', '权重中的常见度': '少见' },
          { '许可证类型': '负责任 AI（OpenRAIL）', '商用': '允许，有用途限制', '主要条件': '禁止用途须传递给下游', '权重中的常见度': '部分' },
          { '许可证类型': '自定义社区许可证', '商用': '视条款而定', '主要条件': '用户数上限、输出或署名条款', '权重中的常见度': '常见' },
          { '许可证类型': '非商用/仅限研究', '商用': '不允许', '主要条件': '不得商业部署', '权重中的常见度': '部分' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '商用部署前应检查的内容',
        content: [
          '如果需要在无使用规模报告义务或单独商业谈判的情况下部署,请选用采用宽松许可证(Apache 2.0、MIT)的模型。若模型采用自定义许可证,请检查使用规模阈值——部分自定义许可证只在超过指定用户数或收入阈值时要求另行签订协议,但低于阈值时仍可能适用其他条件。',
          '如果计划使用模型输出做进一步训练,请留意输出限制条款——部分自定义许可证明确禁止将生成输出用于训练竞品模型,如果你打算用该模型的生成结果对另一个模型做微调,这点尤其重要。不要假设仅限研究用途的许可证允许生产环境使用——「非商用」或「仅限研究目的」这类许可措辞会完全禁止商用部署,无论权重以何种方式分发。',
          '不要只看许可证名称。请查看模型仓库中的 LICENSE 文件、模型卡的元数据以及其中指向的可接受使用政策，因为宽松许可证可能同时附带单独的使用政策。代码仓库以及公开训练数据的许可证可能与权重的许可证不同。',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: '常见许可条款',
        content: [
          '月活跃用户数(MAU)上限是常见的自定义许可条件：超过设定阈值需与厂商另行签订商业协议，低于阈值时也可能适用其他条件。有些许可证改用年收入阈值，或要求在以托管服务形式向第三方提供模型时另行签订协议。署名要求也会出现，例如在产品文档或关于页面中注明来源。',
          '再分发限制有时会限制你如何打包和再分享模型权重本身,这与基于权重构建的应用所受的限制是分开的。有时还会出现用途限制,禁止在特定领域(如武器开发)使用模型,无论规模大小。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Open Source Initiative：Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative：MIT 许可证](https://opensource.org/license/mit)',
          '[Apache 软件基金会：Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW：许可协议](https://openmdw.ai/license/1-1/)',
          '[Hugging Face：模型仓库的许可证标识符](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '仅凭权重可下载,就能说这个模型是「开源」的吗?',
            a: '不一定。开源意味着符合 Open Source Initiative 等标准化组织所定义的特定许可自由度;许多「开放权重」发布采用的自定义许可证并未达到这些标准定义,即便权重文件本身可以自由下载。',
          },
          {
            q: '像 Apache 2.0 这样的宽松许可证需要署名吗?',
            a: 'Apache 2.0 要求在再分发的副本中保留原始版权声明和许可证文本,但不要求在产品用户界面中显著署名。请务必查看具体的许可证文本,因为不同宽松许可证之间的要求存在差异。',
          },
          {
            q: '模型部署后,其许可证是否可能发生变化?',
            a: '这取决于许可证原文。Apache 2.0 写明，在遵守其条件的前提下，著作权与专利授权是永久且不可撤销的。自定义许可证可能包含终止条款，或引用厂商会更新的使用政策，厂商也可以用不同条款发布未来版本。请保存适用于您所部署权重的许可证副本。',
          },
          {
            q: '许可限制是否适用于模型的微调版本?',
            a: '这取决于许可证。Apache 2.0 和 MIT 要求保留声明，但不强制您自己新增的部分采用相同许可证。许多自定义许可证会把条件传递给衍生作品，包括微调版本。在商用微调模型前，请阅读有关衍生作品的条款。',
          },
          {
            q: '什么是开放权重模型？',
            a: '开放权重模型是训练好的权重可供下载、能在自己硬件上运行的 AI 模型。该术语只涵盖权重——训练数据、训练代码和许可条款因发布而异，必须分别核实。',
          },
          {
            q: 'MIT 与 Apache 2.0 有什么区别？',
            a: '两者都是宽松许可证，允许商用。MIT 更短，只要求保留版权和许可声明。Apache 2.0 另外包含明确的专利许可，要求在修改过的文件中标明改动，并在存在 NOTICE 文件时一并保留。',
          },
          {
            q: '哪种许可证类型对商用的条件最少？',
            a: 'MIT、Apache 2.0 和 OpenMDW 的条件很少，主要是保留许可证文本和声明。Apache 2.0 和 OpenMDW 的文本还涉及专利权。即便如此，也应核查是否另有可接受使用政策或附加条款，并在高风险或受监管的部署前咨询律师。',
          },
          {
            q: '哪个开源基础模型的商用许可最宽松？',
            a: '没有某一个模型独占这个位置，因为宽松程度取决于许可证，而许多模型使用同一种许可证。请确认您计划使用的具体检查点是否采用 MIT、Apache 2.0 或 OpenMDW，例如使用模型平台的许可证筛选功能。然后检查是否另有使用政策；如果您需要严格意义上的开源，还要确认训练代码和训练数据信息是否公开。',
          },
          {
            q: '开放权重模型可以免费商用吗？',
            a: '下载权重通常不收费，但免费不等于没有条件。宽松许可证主要要求保留声明。自定义许可证可能增加用户数或收入阈值、托管服务条款或用途限制，非商用许可证则不允许商业使用。无论哪种情况，硬件和运行成本都需要承担。',
          },
          {
            q: 'MIT、Apache 2.0 和 GPL 许可证有什么区别？',
            a: 'MIT 和 Apache 2.0 是宽松许可证：保留要求的声明即可在专有产品中使用软件，Apache 2.0 还包含明确的专利授权。GPL 是 Copyleft 许可证：分发衍生作品时必须以 GPL 授权并提供源代码。AGPL 把这一义务扩展到用户通过网络与之交互的修改版本。这些规则是为软件编写的，对模型权重的效力没有那么明确。',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-es.webp',
    title: 'Comparativa de licencias de modelos Open-Weight para uso comercial',
    seoTitle: 'Open-Weight vs código abierto: comparativa de licencias | Prompt Bites',
    metaDescription:
      'Qué es un modelo Open-Weight, en qué se diferencia del código abierto y cómo se comparan las licencias MIT, Apache 2.0, copyleft y de comunidad en uso comercial.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores y empresas que quieren confirmar si la licencia de un modelo Open-Weight permite el uso comercial',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Las licencias permisivas como Apache 2.0 y MIT no imponen restricciones significativas al uso comercial, mientras que varios proveedores de modelos Open-Weight usan licencias personalizadas con límites de uso, restricciones de redistribución o cláusulas que limitan las salidas.</strong> Lee siempre el archivo de licencia del modelo específico en lugar de asumir que "Open-Weight" significa sin restricciones.',
    toc: [
      { label: 'Categorías de licencia', anchor: '#license-categories' },
      { label: '¿Qué es un modelo Open-Weight?', anchor: '#what-is-open-weight' },
      { label: 'Familias de licencias comparadas', anchor: '#license-families' },
      { label: 'Qué revisar antes de un despliegue comercial', anchor: '#what-to-check' },
      { label: 'Cláusulas de licencia comunes', anchor: '#common-clauses' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar LLM locales Open-Weight con fines comerciales?',
        answer:
          'Depende de la licencia específica. Los modelos publicados bajo Apache 2.0 o MIT se pueden usar comercialmente sin apenas restricciones. Algunos proveedores usan en cambio una licencia personalizada con condiciones como un límite de usuarios activos mensuales o restricciones sobre el uso de las salidas para entrenar modelos de la competencia — revisa el archivo de licencia del modelo antes de desplegarlo comercialmente.',
        bullets: [
          'Apache 2.0 y MIT son permisivas: el uso comercial está permitido con condiciones mínimas.',
          'Algunos proveedores usan licencias personalizadas con límites de uso o cláusulas que restringen las salidas.',
          'Que un modelo sea "Open-Weight" (pesos descargables) no equivale a la garantía de una licencia open source.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Las licencias Apache 2.0 y MIT no imponen prácticamente ninguna restricción al uso comercial',
          'Algunos proveedores de modelos añaden licencias personalizadas con límites de uso o restricciones sobre las salidas',
          'Un umbral de usuarios activos mensuales es un desencadenante habitual que exige un acuerdo comercial aparte',
          '"Open-Weight" solo garantiza pesos descargables, no ninguna libertad de licencia en concreto',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Las licencias permisivas como Apache 2.0 y MIT permiten el uso comercial de modelos Open-Weight sin cuotas de licencia ni límites de usuarios (conservando los avisos de licencia), mientras que algunos proveedores usan licencias personalizadas con límites de uso.' },
          { type: 'plain-terms', text: 'En términos simples: no todos los modelos descargables se pueden usar comercialmente sin condiciones — revisa siempre el archivo de licencia concreto, no solo la descripción de marketing.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'Categorías de licencia',
        content: [
          'Los modelos Open-Weight se dividen a grandes rasgos en dos categorías de licencia. Las licencias permisivas (Apache 2.0, MIT) no imponen prácticamente ninguna restricción al uso comercial o a la redistribución: puedes desplegar, modificar y vender productos basados en el modelo sin necesidad de un acuerdo aparte con quien lo creó.',
          'Las licencias personalizadas de proveedores son la segunda categoría. Pueden incluir un umbral de usuarios activos mensuales por encima del cual se requiere un acuerdo comercial aparte, o cláusulas que restringen el uso de las salidas del modelo para entrenar un modelo de la competencia. El término "Open-Weight" solo garantiza que los pesos son descargables — no dice nada sobre las condiciones de licencia asociadas, por lo que dos modelos "Open-Weight" pueden conllevar obligaciones comerciales muy distintas.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: '¿Qué es un modelo Open-Weight?',
        content: [
          '<strong>Un modelo Open-Weight es un modelo de IA entrenado cuyos pesos (parámetros) se publican para descargar, de modo que puede ejecutarlo en su propio hardware.</strong> El término no dice nada sobre los datos de entrenamiento, el código de entrenamiento ni las condiciones legales de uso.',
          'El código abierto, tal como lo define la Open Source AI Definition de la Open Source Initiative, exige más: las libertades de usar, estudiar, modificar y compartir el sistema, respaldadas por los pesos, el código completo de entrenamiento e inferencia e información detallada sobre los datos de entrenamiento. La mayoría de las publicaciones Open-Weight ofrecen los pesos pero no los tres elementos, por lo que «Open-Weight» y «código abierto» no son intercambiables.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'Familias de licencias comparadas',
        content: [
          '<strong>La mayoría de los modelos Open-Weight pertenecen a una de siete familias de licencias, y solo las tres primeras imponen casi ninguna condición al uso comercial.</strong> La tabla resume las condiciones típicas; siempre rige el texto exacto de la licencia de cada modelo.',
          'Las licencias copyleft como GPL y AGPL son habituales en el software pero raras en los pesos de modelos, y su aplicación a los pesos no está resuelta. Las licencias de estilo OpenRAIL permiten el uso comercial pero exigen trasladar a los usuarios posteriores los usos prohibidos enumerados. Este resumen describe familias de licencias comunes, no un modelo concreto, y no constituye asesoramiento jurídico.',
        ],
        columns: ['Tipo de licencia', 'Uso comercial', 'Condición principal', 'Habitual en pesos'],
        rows: [
          { 'Tipo de licencia': 'MIT', 'Uso comercial': 'Sí', 'Condición principal': 'Conservar el aviso de copyright', 'Habitual en pesos': 'Habitual' },
          { 'Tipo de licencia': 'Apache 2.0', 'Uso comercial': 'Sí', 'Condición principal': 'Conservar avisos; licencia de patente', 'Habitual en pesos': 'Habitual' },
          { 'Tipo de licencia': 'OpenMDW', 'Uso comercial': 'Sí', 'Condición principal': 'Conservar la licencia y los avisos', 'Habitual en pesos': 'Algunas' },
          { 'Tipo de licencia': 'Copyleft (GPL/AGPL)', 'Uso comercial': 'Sí', 'Condición principal': 'Derivados con la misma licencia', 'Habitual en pesos': 'Raro' },
          { 'Tipo de licencia': 'Responsible-AI (OpenRAIL)', 'Uso comercial': 'Sí, con límites de uso', 'Condición principal': 'Usos prohibidos pasan a terceros', 'Habitual en pesos': 'Algunas' },
          { 'Tipo de licencia': 'Licencia de comunidad propia', 'Uso comercial': 'Según las condiciones', 'Condición principal': 'Límites de usuarios, salida o nombre', 'Habitual en pesos': 'Habitual' },
          { 'Tipo de licencia': 'No comercial / solo investigación', 'Uso comercial': 'No', 'Condición principal': 'Sin despliegue comercial', 'Habitual en pesos': 'Algunas' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'Qué revisar antes de un despliegue comercial',
        content: [
          'Usa un modelo con licencia permisiva (Apache 2.0, MIT) si necesitas desplegar sin ningún reporte de escala de uso ni negociación comercial aparte. Comprueba si existe un umbral de escala de uso si el modelo se distribuye con una licencia personalizada — algunas licencias personalizadas solo exigen un acuerdo aparte por encima de un umbral de usuarios o ingresos, pero por debajo pueden aplicarse otras condiciones.',
          'Presta atención a las cláusulas que restringen las salidas si planeas usar las salidas del modelo para entrenamiento adicional — algunas licencias personalizadas prohíben explícitamente usar las salidas generadas para entrenar un modelo de la competencia, algo relevante si piensas ajustar otro modelo con las generaciones de este. No asumas que una licencia solo para investigación permite su uso en producción — una frase como "no comercial" o "solo para fines de investigación" bloquea por completo el despliegue comercial, sin importar cómo se distribuyan los pesos.',
          'No te quedes en el nombre de la licencia. Revisa el archivo LICENSE del repositorio del modelo, los metadatos de la ficha del modelo y cualquier política de uso a la que remita, porque una licencia permisiva puede ir acompañada de una política de uso aparte. La licencia del repositorio de código y de los datos de entrenamiento publicados puede ser distinta de la de los pesos.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'Cláusulas de licencia comunes',
        content: [
          'Un límite de usuarios activos mensuales (MAU) es una condición habitual de las licencias personalizadas: por encima del umbral indicado se requiere un acuerdo comercial aparte con el proveedor, y pueden aplicarse otras condiciones incluso por debajo. Algunas licencias usan en su lugar un umbral de ingresos anuales, o exigen un acuerdo aparte si ofreces el modelo a terceros como servicio alojado. También hay requisitos de atribución, como una mención en la documentación o en la página "acerca de".',
          'Las restricciones de redistribución a veces limitan cómo puedes empaquetar y volver a compartir los propios pesos del modelo, algo independiente de cualquier restricción sobre las aplicaciones construidas con ellos. Ocasionalmente aparecen restricciones de campo de uso, que prohíben usar el modelo en dominios específicos (como el desarrollo de armamento) sin importar la escala.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: licencia MIT](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: acuerdo de licencia](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: identificadores de licencia de repositorios de modelos](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Un modelo es "open source" solo porque sus pesos se pueden descargar?',
            a: 'No necesariamente. Open source implica libertades de licencia específicas definidas por organismos de estandarización como la Open Source Initiative; muchas publicaciones "Open-Weight" usan licencias personalizadas que no llegan a cumplir esas definiciones estándar, aunque los archivos de pesos en sí se puedan descargar libremente.',
          },
          {
            q: '¿Una licencia permisiva como Apache 2.0 exige atribución?',
            a: 'Apache 2.0 exige conservar el aviso de copyright original y el texto de la licencia en las copias redistribuidas, pero no exige una atribución visible en la interfaz de usuario de tu producto. Revisa siempre el texto de licencia concreto, ya que los requisitos varían entre licencias permisivas.',
          },
          {
            q: '¿Puede cambiar la licencia de un modelo después de que ya lo haya desplegado?',
            a: 'Depende del texto de la licencia. Apache 2.0 declara que sus concesiones de derechos de autor y de patente son perpetuas e irrevocables, con sujeción a sus condiciones. Las licencias personalizadas pueden incluir cláusulas de terminación o remitir a políticas de uso que el proveedor actualiza, y este puede publicar versiones futuras con otras condiciones. Guarda una copia de la licencia que se aplicaba a los pesos exactos que desplegaste.',
          },
          {
            q: '¿Las restricciones de licencia se aplican a las versiones ajustadas (fine-tuned) de un modelo?',
            a: 'Depende de la licencia. Apache 2.0 y MIT exigen conservar los avisos, pero no imponen la misma licencia a tus propias aportaciones. Muchas licencias personalizadas trasladan sus condiciones a las obras derivadas, incluidos los ajustes finos. Lee la cláusula sobre obras derivadas antes de usar comercialmente un modelo ajustado.',
          },
          {
            q: '¿Qué es un modelo Open-Weight?',
            a: 'Un modelo Open-Weight es un modelo de IA cuyos pesos entrenados se publican para descargar y ejecutarlo en su propio hardware. El término cubre solo los pesos: los datos de entrenamiento, el código de entrenamiento y las condiciones de licencia varían según la publicación y deben revisarse por separado.',
          },
          {
            q: '¿Cuál es la diferencia entre MIT y Apache 2.0?',
            a: 'Ambas son permisivas y permiten el uso comercial. MIT es más breve y solo exige conservar el aviso de copyright y de permiso. Apache 2.0 incluye además una licencia de patente expresa, exige indicar los cambios en los archivos modificados y trasladar el archivo NOTICE cuando exista.',
          },
          {
            q: '¿Qué tipo de licencia impone menos condiciones al uso comercial?',
            a: 'MIT, Apache 2.0 y OpenMDW imponen muy pocas condiciones, sobre todo conservar el texto de la licencia y los avisos. Apache 2.0 y OpenMDW además tratan los derechos de patente en su texto. Aun así, comprueba si hay políticas de uso aceptable o anexos aparte y consulta a un abogado antes de despliegues de alto riesgo o regulados.',
          },
          {
            q: '¿Qué modelo fundacional de código abierto tiene la licencia comercial más permisiva?',
            a: 'Ningún modelo ocupa por sí solo ese puesto, porque lo permisivo depende de la licencia y muchos modelos comparten la misma. Busca MIT, Apache 2.0 u OpenMDW en el checkpoint exacto que vayas a usar, por ejemplo con el filtro de licencias de tu plataforma de modelos. Después comprueba si hay una política de uso aparte y, si necesitas código abierto en sentido estricto, si se publican el código de entrenamiento y la información sobre los datos.',
          },
          {
            q: '¿Los modelos Open-Weight son gratuitos para uso comercial?',
            a: 'Descargar los pesos no suele costar nada, pero gratuito no significa sin condiciones. Las licencias permisivas exigen sobre todo conservar los avisos. Las licencias personalizadas pueden añadir umbrales de usuarios o ingresos, cláusulas sobre servicios alojados o restricciones de uso, y las licencias no comerciales descartan el uso comercial. Los costes de hardware y funcionamiento existen en cualquier caso.',
          },
          {
            q: '¿En qué se diferencian las licencias MIT, Apache 2.0 y GPL?',
            a: 'MIT y Apache 2.0 son permisivas: puedes usar el software en productos propietarios si conservas los avisos exigidos, y Apache 2.0 añade una licencia de patente expresa. La GPL es copyleft: si distribuyes una obra derivada, debes publicarla bajo GPL con su código fuente. La AGPL amplía esa obligación a las versiones modificadas con las que los usuarios interactúan a través de una red. Estas reglas se escribieron para software, así que su efecto sobre los pesos de modelos es menos claro.',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-pt.webp',
    title: 'Comparativo de licenças de modelos Open-Weight para uso comercial',
    seoTitle: 'Open-Weight vs código aberto: comparativo de licenças | Prompt Bites',
    metaDescription:
      'O que é um modelo Open-Weight, como ele difere do código aberto e como se comparam as licenças MIT, Apache 2.0, copyleft e de comunidade no uso comercial.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores e empresas que querem verificar se a licença de um modelo Open-Weight permite uso comercial',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Licenças permissivas como Apache 2.0 e MIT não impõem restrição relevante ao uso comercial, enquanto vários fornecedores de modelos Open-Weight usam licenças personalizadas com limites de uso, restrições de redistribuição ou cláusulas que restringem as saídas.</strong> Sempre leia o arquivo de licença do modelo específico em vez de presumir que "Open-Weight" significa sem restrições.',
    toc: [
      { label: 'Categorias de licença', anchor: '#license-categories' },
      { label: 'O que é um modelo Open-Weight?', anchor: '#what-is-open-weight' },
      { label: 'Famílias de licenças comparadas', anchor: '#license-families' },
      { label: 'O que verificar antes de um deploy comercial', anchor: '#what-to-check' },
      { label: 'Cláusulas de licença comuns', anchor: '#common-clauses' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Posso usar LLMs locais Open-Weight comercialmente?',
        answer:
          'Depende da licença específica. Modelos lançados sob Apache 2.0 ou MIT podem ser usados comercialmente com praticamente nenhuma restrição. Alguns fornecedores usam, em vez disso, uma licença personalizada com condições como um limite de usuários ativos mensais ou restrições ao uso das saídas para treinar modelos concorrentes — verifique o arquivo de licença do modelo antes de implantá-lo comercialmente.',
        bullets: [
          'Apache 2.0 e MIT são permissivas — o uso comercial é permitido com condições mínimas.',
          'Alguns fornecedores usam licenças personalizadas com limites de uso ou cláusulas que restringem as saídas.',
          '"Open-Weight" (pesos disponíveis para download) não é a mesma garantia de uma licença open source.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Licenças Apache 2.0 e MIT praticamente não restringem o uso comercial',
          'Alguns fornecedores de modelos adicionam licenças personalizadas com limites de uso ou restrições sobre as saídas',
          'Um limite de usuários ativos mensais é um gatilho comum que exige um acordo comercial separado',
          '"Open-Weight" garante apenas pesos disponíveis para download, não nenhuma liberdade de licença específica',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Licenças permissivas como Apache 2.0 e MIT permitem o uso comercial de modelos Open-Weight sem taxas de licença nem limite de usuários (mantendo os avisos de licença), enquanto alguns fornecedores usam licenças personalizadas com limites de uso.' },
          { type: 'plain-terms', text: 'Em termos simples: nem todo modelo disponível para download pode ser usado comercialmente sem condições — sempre verifique o arquivo de licença específico, não apenas a descrição de marketing.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'Categorias de licença',
        content: [
          'Os modelos Open-Weight se dividem, de forma geral, em duas categorias de licença. Licenças permissivas (Apache 2.0, MIT) praticamente não restringem o uso comercial ou a redistribuição — você pode implantar, modificar e vender produtos baseados no modelo sem um acordo separado com quem o criou.',
          'Licenças personalizadas de fornecedores formam a segunda categoria. Elas podem incluir um limite de usuários ativos mensais acima do qual é exigido um acordo comercial separado, ou cláusulas que restringem o uso das saídas do modelo para treinar um modelo concorrente. O termo "Open-Weight" garante apenas que os pesos estão disponíveis para download — não diz nada sobre os termos de licença associados a eles, então dois modelos "Open-Weight" podem ter obrigações comerciais muito diferentes.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'O que é um modelo Open-Weight?',
        content: [
          '<strong>Um modelo Open-Weight é um modelo de IA treinado cujos pesos (parâmetros) são publicados para download, de modo que você possa executá-lo no seu próprio hardware.</strong> O termo não diz nada sobre os dados de treinamento, o código de treinamento ou os termos legais de uso.',
          'O código aberto, conforme a Open Source AI Definition da Open Source Initiative, exige mais: as liberdades de usar, estudar, modificar e compartilhar o sistema, sustentadas pelos pesos, pelo código completo de treinamento e inferência e por informações detalhadas sobre os dados de treinamento. A maioria das publicações Open-Weight oferece os pesos, mas não os três elementos, então «Open-Weight» e «código aberto» não são intercambiáveis.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'Famílias de licenças comparadas',
        content: [
          '<strong>A maioria dos modelos Open-Weight se enquadra em uma de sete famílias de licenças, e só as três primeiras impõem quase nenhuma condição ao uso comercial.</strong> A tabela resume os termos típicos; o texto exato da licença de cada modelo sempre prevalece.',
          'Licenças copyleft como GPL e AGPL são comuns em software, mas raras em pesos de modelos, e sua aplicação aos pesos não está pacificada. Licenças no estilo OpenRAIL permitem o uso comercial, mas exigem que os usos proibidos listados sejam repassados aos usuários seguintes. Este resumo descreve famílias de licenças comuns, não um modelo específico, e não é aconselhamento jurídico.',
        ],
        columns: ['Tipo de licença', 'Uso comercial', 'Condição principal', 'Comum em pesos'],
        rows: [
          { 'Tipo de licença': 'MIT', 'Uso comercial': 'Sim', 'Condição principal': 'Manter o aviso de copyright', 'Comum em pesos': 'Comum' },
          { 'Tipo de licença': 'Apache 2.0', 'Uso comercial': 'Sim', 'Condição principal': 'Manter avisos; licença de patente', 'Comum em pesos': 'Comum' },
          { 'Tipo de licença': 'OpenMDW', 'Uso comercial': 'Sim', 'Condição principal': 'Manter a licença e os avisos', 'Comum em pesos': 'Algumas' },
          { 'Tipo de licença': 'Copyleft (GPL/AGPL)', 'Uso comercial': 'Sim', 'Condição principal': 'Derivados com a mesma licença', 'Comum em pesos': 'Raro' },
          { 'Tipo de licença': 'Responsible-AI (OpenRAIL)', 'Uso comercial': 'Sim, com limites de uso', 'Condição principal': 'Usos proibidos passam adiante', 'Comum em pesos': 'Algumas' },
          { 'Tipo de licença': 'Licença de comunidade própria', 'Uso comercial': 'Depende dos termos', 'Condição principal': 'Limites de usuários, saída ou nome', 'Comum em pesos': 'Comum' },
          { 'Tipo de licença': 'Não comercial / só pesquisa', 'Uso comercial': 'Não', 'Condição principal': 'Sem implantação comercial', 'Comum em pesos': 'Algumas' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'O que verificar antes de um deploy comercial',
        content: [
          'Use um modelo com licença permissiva (Apache 2.0, MIT) se precisar implantar sem qualquer relatório de escala de uso ou negociação comercial separada. Verifique se há um limite de escala de uso se o modelo vier com uma licença personalizada — algumas licenças personalizadas exigem um acordo separado apenas acima de um limite definido de usuários ou receita, mas outras condições podem valer abaixo dele.',
          'Fique atento a cláusulas que restringem as saídas se você planeja usar as saídas do modelo para treinamento adicional — algumas licenças personalizadas proíbem explicitamente usar as saídas geradas para treinar um modelo concorrente, o que importa se você planeja fazer fine-tuning de outro modelo com as gerações deste modelo. Não presuma que uma licença apenas para pesquisa permite uso em produção — uma frase de licença como "não comercial" ou "apenas para fins de pesquisa" bloqueia totalmente a implantação comercial, independentemente de como os pesos são distribuídos.',
          'Não pare no nome da licença. Verifique o arquivo LICENSE no repositório do modelo, os metadados do model card e qualquer política de uso para a qual ele aponte, porque uma licença permissiva pode vir acompanhada de uma política de uso separada. A licença do repositório de código e dos dados de treinamento publicados pode ser diferente da licença dos pesos.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'Cláusulas de licença comuns',
        content: [
          'Um limite de usuários ativos mensais (MAU) é uma condição comum de licenças personalizadas: acima do limite indicado, é exigido um acordo comercial separado com o fornecedor, e outras condições podem valer mesmo abaixo dele. Algumas licenças usam um limite de receita anual, ou exigem um acordo separado se você oferecer o modelo a terceiros como serviço hospedado. Também há exigências de atribuição, como uma menção na documentação ou na página "sobre".',
          'Restrições de redistribuição às vezes limitam como você pode empacotar e recompartilhar os próprios pesos do modelo, separadamente de qualquer restrição sobre as aplicações construídas com eles. Restrições de campo de uso aparecem ocasionalmente, proibindo o uso do modelo em domínios específicos (como desenvolvimento de armas), independentemente da escala.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: licença MIT](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: contrato de licença](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: identificadores de licença de repositórios de modelos](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um modelo é "open source" só porque os pesos estão disponíveis para download?',
            a: 'Não necessariamente. Open source implica liberdades de licença específicas definidas por órgãos de padronização como a Open Source Initiative; muitos lançamentos "Open-Weight" usam licenças personalizadas que não atendem a essas definições padrão, mesmo que os arquivos de pesos em si sejam livremente disponíveis para download.',
          },
          {
            q: 'Uma licença permissiva como Apache 2.0 exige atribuição?',
            a: 'A Apache 2.0 exige que você mantenha o aviso de copyright original e o texto da licença nas cópias redistribuídas, mas não exige atribuição visível na interface do seu produto. Sempre verifique o texto específico da licença, já que os requisitos variam entre licenças permissivas.',
          },
          {
            q: 'A licença de um modelo pode mudar depois que eu já o implantei?',
            a: 'Depende do texto da licença. A Apache 2.0 declara que as concessões de direitos autorais e de patente são perpétuas e irrevogáveis, observadas as suas condições. Licenças personalizadas podem ter cláusulas de rescisão ou remeter a políticas de uso que o fornecedor atualiza, e ele pode lançar versões futuras com outros termos. Guarde uma cópia da licença que se aplicava aos pesos exatos que você implantou.',
          },
          {
            q: 'As restrições de licença se aplicam a versões com fine-tuning de um modelo?',
            a: 'Depende da licença. Apache 2.0 e MIT exigem manter os avisos, mas não impõem a mesma licença aos seus próprios acréscimos. Muitas licenças personalizadas repassam suas condições a obras derivadas, incluindo fine-tunings. Leia a cláusula sobre obras derivadas antes de usar comercialmente um modelo com fine-tuning.',
          },
          {
            q: 'O que é um modelo Open-Weight?',
            a: 'Um modelo Open-Weight é um modelo de IA cujos pesos treinados são publicados para download e execução no seu próprio hardware. O termo cobre apenas os pesos: dados de treinamento, código de treinamento e termos de licença variam conforme a publicação e devem ser verificados separadamente.',
          },
          {
            q: 'Qual é a diferença entre MIT e Apache 2.0?',
            a: 'Ambas são permissivas e permitem o uso comercial. A MIT é mais curta e exige apenas manter o aviso de copyright e de permissão. A Apache 2.0 inclui ainda uma licença de patente expressa, exige indicar as alterações nos arquivos modificados e repassar o arquivo NOTICE quando existir.',
          },
          {
            q: 'Qual tipo de licença tem menos condições para o uso comercial?',
            a: 'MIT, Apache 2.0 e OpenMDW têm pouquíssimas condições, principalmente manter o texto da licença e os avisos. Apache 2.0 e OpenMDW também tratam de direitos de patente em seu texto. Mesmo assim, verifique políticas de uso aceitável ou adendos separados e consulte um advogado antes de implantações de alto risco ou regulamentadas.',
          },
          {
            q: 'Qual modelo de base de código aberto tem a licença comercial mais permissiva?',
            a: 'Nenhum modelo ocupa sozinho essa posição, porque a permissividade vem da licença e muitos modelos compartilham a mesma. Procure MIT, Apache 2.0 ou OpenMDW no checkpoint exato que pretende usar, por exemplo com o filtro de licença da sua plataforma de modelos. Depois verifique se há uma política de uso separada e, se precisar de código aberto no sentido estrito, se o código de treinamento e as informações sobre os dados foram publicados.',
          },
          {
            q: 'Modelos Open-Weight são gratuitos para uso comercial?',
            a: 'Baixar os pesos normalmente não custa nada, mas gratuito não significa sem condições. Licenças permissivas exigem principalmente manter os avisos. Licenças personalizadas podem acrescentar limites de usuários ou receita, cláusulas sobre serviços hospedados ou restrições de uso, e licenças não comerciais impedem o uso comercial. Os custos de hardware e operação existem em qualquer caso.',
          },
          {
            q: 'Como se comparam as licenças MIT, Apache 2.0 e GPL?',
            a: 'MIT e Apache 2.0 são permissivas: você pode usar o software em produtos proprietários mantendo os avisos exigidos, e a Apache 2.0 acrescenta uma licença de patente expressa. A GPL é copyleft: se você distribuir uma obra derivada, deve disponibilizá-la sob a GPL com o código-fonte. A AGPL estende essa obrigação a versões modificadas com as quais usuários interagem pela rede. Essas regras foram escritas para software, então o efeito sobre pesos de modelos é menos claro.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-ar.webp',
    title: 'مقارنة تراخيص نماذج Open-Weight للاستخدام التجاري',
    seoTitle: 'Open-Weight مقابل المصدر المفتوح: مقارنة التراخيص | Prompt Bites',
    metaDescription:
      'ما هو نموذج Open-Weight، وكيف يختلف عن المصدر المفتوح، وكيف تتقارن تراخيص MIT وApache 2.0 وCopyleft وتراخيص المجتمع في الاستخدام التجاري.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون والشركات الذين يتحققون مما إذا كان ترخيص نموذج Open-Weight يسمح بالاستخدام التجاري',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>لا تفرض التراخيص المتساهلة مثل Apache 2.0 وMIT أي قيود جوهرية على الاستخدام التجاري، بينما يقدّم عدد من موردي نماذج Open-Weight تراخيص مخصصة تتضمن حدودًا للاستخدام أو قيودًا على إعادة التوزيع أو بنودًا تقيّد المخرجات.</strong> اقرأ دائمًا ملف الترخيص الخاص بالنموذج المحدد بدلًا من افتراض أن "Open-Weight" تعني عدم وجود أي قيود.',
    toc: [
      { label: 'فئات التراخيص', anchor: '#license-categories' },
      { label: 'ما هو نموذج Open-Weight؟', anchor: '#what-is-open-weight' },
      { label: 'مقارنة عائلات التراخيص', anchor: '#license-families' },
      { label: 'ما يجب التحقق منه قبل النشر التجاري', anchor: '#what-to-check' },
      { label: 'بنود الترخيص الشائعة', anchor: '#common-clauses' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام نماذج LLM المحلية من فئة Open-Weight تجاريًا؟',
        answer:
          'يعتمد ذلك على الترخيص المحدد. يمكن استخدام النماذج الصادرة بموجب Apache 2.0 أو MIT تجاريًا دون أي قيود تُذكر تقريبًا. يستخدم بعض الموردين بدلًا من ذلك ترخيصًا مخصصًا يتضمن شروطًا مثل حد أقصى لعدد المستخدمين النشطين شهريًا أو قيودًا على استخدام المخرجات لتدريب نماذج منافسة — تحقق من ملف ترخيص النموذج قبل نشره تجاريًا.',
        bullets: [
          'تُعد Apache 2.0 وMIT تراخيص متساهلة — الاستخدام التجاري مسموح بشروط محدودة.',
          'يستخدم بعض الموردين تراخيص مخصصة تتضمن حدودًا للاستخدام أو بنودًا تقيّد المخرجات.',
          'لا تعني عبارة "Open-Weight" (الأوزان قابلة للتنزيل) نفس ضمان ترخيص المصدر المفتوح.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تراخيص Apache 2.0 وMIT لا تفرض أي قيود تُذكر تقريبًا على الاستخدام التجاري',
          'يضيف بعض موردي النماذج تراخيص مخصصة تتضمن حدودًا للاستخدام أو قيودًا على المخرجات',
          'يُعد حد المستخدمين النشطين شهريًا محفزًا شائعًا يستلزم اتفاقية تجارية منفصلة',
          '"Open-Weight" تضمن فقط أن الأوزان قابلة للتنزيل، وليس أي حرية ترخيص محددة',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'تسمح التراخيص المتساهلة مثل Apache 2.0 وMIT بالاستخدام التجاري لنماذج Open-Weight دون رسوم ترخيص أو حد لعدد المستخدمين (مع الإبقاء على إشعارات الترخيص)، بينما يستخدم بعض الموردين تراخيص مخصصة تتضمن حدود استخدام.' },
          { type: 'plain-terms', text: 'بعبارة بسيطة: ليس كل نموذج قابل للتنزيل مجانيًا للاستخدام التجاري دون شروط — تحقق دائمًا من ملف الترخيص المحدد، لا من الوصف التسويقي فقط.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: 'فئات التراخيص',
        content: [
          'تنقسم نماذج Open-Weight بشكل عام إلى فئتين رئيسيتين من التراخيص. لا تفرض التراخيص المتساهلة (Apache 2.0، MIT) أي قيود تُذكر تقريبًا على الاستخدام التجاري أو إعادة التوزيع — يمكنك نشر المنتجات المبنية على النموذج وتعديلها وبيعها دون الحاجة إلى اتفاقية منفصلة مع منشئ النموذج.',
          'التراخيص المخصصة من الموردين هي الفئة الثانية. قد تتضمن حدًا أقصى لعدد المستخدمين النشطين شهريًا يستلزم تجاوزه إبرام اتفاقية تجارية منفصلة، أو بنودًا تقيّد استخدام مخرجات النموذج لتدريب نموذج منافس. لا تضمن عبارة "Open-Weight" سوى أن الأوزان قابلة للتنزيل — ولا تشير إلى شروط الترخيص المرتبطة بها، لذلك قد يحمل نموذجان من فئة "Open-Weight" التزامات تجارية مختلفة تمامًا.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'ما هو نموذج Open-Weight؟',
        content: [
          '<strong>نموذج Open-Weight هو نموذج ذكاء اصطناعي مدرَّب تُنشر أوزانه (معاملاته) للتنزيل، بحيث يمكنك تشغيله على جهازك الخاص.</strong> لا يقول المصطلح شيئاً عن بيانات التدريب أو شيفرة التدريب أو شروط الاستخدام القانونية.',
          'المصدر المفتوح كما تعرّفه Open Source AI Definition الصادرة عن Open Source Initiative يتطلب أكثر من ذلك: حريات استخدام النظام ودراسته وتعديله ومشاركته، مدعومة بالأوزان وشيفرة التدريب والاستدلال الكاملة ومعلومات تفصيلية عن بيانات التدريب. تنشر معظم إصدارات Open-Weight الأوزان دون العناصر الثلاثة جميعها، لذا فإن «Open-Weight» و«المصدر المفتوح» ليسا مترادفين.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: 'مقارنة عائلات التراخيص',
        content: [
          '<strong>تقع معظم نماذج Open-Weight ضمن إحدى سبع عائلات تراخيص، ولا تفرض شروطاً تُذكر على الاستخدام التجاري سوى العائلات الثلاث الأولى.</strong> يلخّص الجدول الشروط المعتادة؛ ويبقى نص ترخيص كل نموذج هو المرجع دائماً.',
          'تراخيص Copyleft مثل GPL وAGPL شائعة في البرمجيات لكنها نادرة في أوزان النماذج، ولم يُحسم بعدُ كيفية انطباقها على الأوزان. أما تراخيص نمط OpenRAIL فتسمح بالاستخدام التجاري لكنها تشترط تمرير الاستخدامات المحظورة المدرجة إلى المستخدمين اللاحقين. يصف هذا الملخص عائلات تراخيص شائعة لا نموذجاً بعينه، وليس استشارة قانونية.',
        ],
        columns: ['نوع الترخيص', 'الاستخدام التجاري', 'الشرط الرئيسي', 'شيوعه في الأوزان'],
        rows: [
          { 'نوع الترخيص': 'MIT', 'الاستخدام التجاري': 'نعم', 'الشرط الرئيسي': 'الاحتفاظ بإشعار حقوق النشر', 'شيوعه في الأوزان': 'شائع' },
          { 'نوع الترخيص': 'Apache 2.0', 'الاستخدام التجاري': 'نعم', 'الشرط الرئيسي': 'الاحتفاظ بالإشعارات؛ ترخيص براءات', 'شيوعه في الأوزان': 'شائع' },
          { 'نوع الترخيص': 'OpenMDW', 'الاستخدام التجاري': 'نعم', 'الشرط الرئيسي': 'الاحتفاظ بالترخيص والإشعارات', 'شيوعه في الأوزان': 'بعضها' },
          { 'نوع الترخيص': 'Copyleft (GPL/AGPL)', 'الاستخدام التجاري': 'نعم', 'الشرط الرئيسي': 'المشتقات بالترخيص نفسه', 'شيوعه في الأوزان': 'نادر' },
          { 'نوع الترخيص': 'Responsible-AI (OpenRAIL)', 'الاستخدام التجاري': 'نعم، مع حدود استخدام', 'الشرط الرئيسي': 'تمرير الاستخدامات المحظورة', 'شيوعه في الأوزان': 'بعضها' },
          { 'نوع الترخيص': 'ترخيص مجتمعي مخصص', 'الاستخدام التجاري': 'حسب الشروط', 'الشرط الرئيسي': 'حدود المستخدمين أو المخرجات أو الاسم', 'شيوعه في الأوزان': 'شائع' },
          { 'نوع الترخيص': 'غير تجاري / للبحث فقط', 'الاستخدام التجاري': 'لا', 'الشرط الرئيسي': 'لا نشر تجاري', 'شيوعه في الأوزان': 'بعضها' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'ما يجب التحقق منه قبل النشر التجاري',
        content: [
          'استخدم نموذجًا مرخصًا بترخيص متساهل (Apache 2.0، MIT) إذا كنت بحاجة إلى النشر دون أي إبلاغ عن حجم الاستخدام أو تفاوض تجاري منفصل. تحقق من وجود حد لحجم الاستخدام إذا كان النموذج مرفقًا بترخيص مخصص — فبعض التراخيص المخصصة لا تشترط اتفاقية منفصلة إلا فوق حد محدد من المستخدمين أو الإيرادات، لكن شروطاً أخرى قد تنطبق دون ذلك الحد.',
          'انتبه لبنود تقييد المخرجات إذا كنت تخطط لاستخدام مخرجات النموذج في تدريب إضافي — تحظر بعض التراخيص المخصصة صراحةً استخدام المخرجات المولدة لتدريب نموذج منافس، وهو أمر مهم إذا كنت تخطط لضبط نموذج آخر باستخدام مخرجات هذا النموذج. لا تفترض أن الترخيص المخصص للأبحاث فقط يسمح بالاستخدام في الإنتاج — فعبارات مثل "غير تجاري" أو "لأغراض البحث فقط" تمنع النشر التجاري تمامًا، بغض النظر عن طريقة توزيع الأوزان.',
          'لا تكتفِ باسم الترخيص. تحقق من ملف LICENSE في مستودع النموذج، ومن البيانات الوصفية في بطاقة النموذج، ومن أي سياسة استخدام تحيل إليها، فقد يرافق الترخيصَ المتساهل سياسةُ استخدام منفصلة. وقد يختلف ترخيص مستودع الشيفرة وبيانات التدريب المنشورة عن ترخيص الأوزان.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: 'بنود الترخيص الشائعة',
        content: [
          'يُعد حد المستخدمين النشطين شهريًا (MAU) شرطًا شائعًا في التراخيص المخصصة: فوق الحد المحدد يلزم إبرام اتفاقية تجارية منفصلة مع المورد، وقد تنطبق شروط أخرى حتى دونه. وتستخدم بعض التراخيص بدلاً من ذلك حداً للإيرادات السنوية، أو تشترط اتفاقية منفصلة إذا قدمت النموذج لأطراف ثالثة كخدمة مستضافة. وتظهر أيضاً متطلبات نسب الفضل، مثل إشارة في وثائق المنتج أو صفحة "حول".',
          'تحدّ قيود إعادة التوزيع أحيانًا من طريقة تعبئة أوزان النموذج نفسها وإعادة مشاركتها، بمعزل عن أي قيود على التطبيقات المبنية باستخدامها. تظهر أحيانًا قيود على مجال الاستخدام، تمنع استخدام النموذج في مجالات محددة (مثل تطوير الأسلحة) بغض النظر عن الحجم.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: ترخيص MIT](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: اتفاقية الترخيص](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: معرّفات التراخيص لمستودعات النماذج](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يُعد النموذج "مفتوح المصدر" لمجرد أن أوزانه قابلة للتنزيل؟',
            a: 'ليس بالضرورة. يستلزم مفهوم المصدر المفتوح حريات ترخيص محددة تحددها جهات معيارية مثل Open Source Initiative؛ تستخدم العديد من إصدارات Open-Weight تراخيص مخصصة لا ترقى إلى هذه التعريفات القياسية، حتى وإن كانت ملفات الأوزان نفسها قابلة للتنزيل بحرية.',
          },
          {
            q: 'هل يتطلب ترخيص متساهل مثل Apache 2.0 نسب الفضل؟',
            a: 'يتطلب Apache 2.0 الاحتفاظ بإشعار حقوق النشر الأصلي ونص الترخيص في النسخ المُعاد توزيعها، لكنه لا يتطلب نسب فضل بارزًا في واجهة مستخدم منتجك. تحقق دائمًا من نص الترخيص المحدد، لأن المتطلبات تختلف بين التراخيص المتساهلة.',
          },
          {
            q: 'هل يمكن أن يتغير ترخيص النموذج بعد أن أكون قد نشرته بالفعل؟',
            a: 'يعتمد ذلك على نص الترخيص. ينص Apache 2.0 على أن منح حقوق النشر وبراءات الاختراع دائم وغير قابل للإلغاء، مع مراعاة شروطه. وقد تتضمن التراخيص المخصصة بنود إنهاء أو تحيل إلى سياسات استخدام يحدّثها المورد، وقد يصدر المورد الإصدارات اللاحقة بشروط مختلفة. احتفظ بنسخة من الترخيص الذي سرى على الأوزان التي نشرتها تحديداً.',
          },
          {
            q: 'هل تنطبق قيود الترخيص على النسخ المضبوطة دقيقًا (fine-tuned) من النموذج؟',
            a: 'يعتمد ذلك على الترخيص. يشترط Apache 2.0 وMIT الاحتفاظ بالإشعارات لكنهما لا يفرضان الترخيص نفسه على إضافاتك الخاصة. وتمرر تراخيص مخصصة كثيرة شروطها إلى الأعمال المشتقة، ومنها الضبط الدقيق. اقرأ بند الأعمال المشتقة قبل الاستخدام التجاري لنموذج مضبوط دقيقاً.',
          },
          {
            q: 'ما هو نموذج Open-Weight؟',
            a: 'نموذج Open-Weight هو نموذج ذكاء اصطناعي تُنشر أوزانه المدرَّبة للتنزيل ليعمل على جهازك الخاص. يشمل المصطلح الأوزان فقط؛ أما بيانات التدريب وشيفرة التدريب وشروط الترخيص فتختلف من إصدار إلى آخر ويجب التحقق منها بشكل منفصل.',
          },
          {
            q: 'ما الفرق بين MIT وApache 2.0؟',
            a: 'كلاهما متساهل ويسمح بالاستخدام التجاري. ترخيص MIT أقصر ويشترط فقط الاحتفاظ بإشعار حقوق النشر والإذن. أما Apache 2.0 فيتضمن إضافةً ترخيص براءات اختراع صريحاً، ويشترط الإشارة إلى التعديلات في الملفات المعدَّلة وتمرير ملف NOTICE إن وُجد.',
          },
          {
            q: 'أي نوع من التراخيص يفرض أقل الشروط على الاستخدام التجاري؟',
            a: 'تفرض MIT وApache 2.0 وOpenMDW شروطاً قليلة جداً، أهمها الاحتفاظ بنص الترخيص والإشعارات. كما يتناول Apache 2.0 وOpenMDW حقوق براءات الاختراع في نصيهما. ومع ذلك تحقق من وجود سياسات استخدام مقبول أو ملاحق منفصلة، واستشر محامياً قبل عمليات النشر عالية المخاطر أو الخاضعة للتنظيم.',
          },
          {
            q: 'أي نموذج أساس مفتوح المصدر يملك أكثر ترخيص تجاري تساهلاً؟',
            a: 'لا يحتل نموذج بعينه هذه المرتبة، لأن التساهل يأتي من الترخيص، ونماذج كثيرة تشترك في الترخيص نفسه. ابحث عن MIT أو Apache 2.0 أو OpenMDW في نقطة التحقق (checkpoint) التي تنوي استخدامها تحديداً، مثلاً عبر مرشّح التراخيص في منصة النماذج. ثم تحقق من وجود سياسة استخدام منفصلة، وإذا كنت تحتاج إلى المصدر المفتوح بمعناه الدقيق فتحقق من نشر شيفرة التدريب ومعلومات بياناته.',
          },
          {
            q: 'هل نماذج Open-Weight مجانية للاستخدام التجاري؟',
            a: 'تنزيل الأوزان مجاني عادةً، لكن المجانية لا تعني انعدام الشروط. تشترط التراخيص المتساهلة أساساً الاحتفاظ بالإشعارات. وقد تضيف التراخيص المخصصة حدوداً للمستخدمين أو الإيرادات أو بنوداً للخدمات المستضافة أو قيوداً على الاستخدام، أما التراخيص غير التجارية فتمنع الاستخدام التجاري. وتبقى تكاليف العتاد والتشغيل قائمة في كل الأحوال.',
          },
          {
            q: 'ما الفرق بين تراخيص MIT وApache 2.0 وGPL؟',
            a: 'MIT وApache 2.0 ترخيصان متساهلان: يمكنك استخدام البرنامج في منتجات مملوكة إذا احتفظت بالإشعارات المطلوبة، ويضيف Apache 2.0 ترخيصاً صريحاً لبراءات الاختراع. أما GPL فترخيص copyleft: إذا وزعت عملاً مشتقاً وجب إتاحته بترخيص GPL مع شيفرته المصدرية. ويمد AGPL هذا الالتزام إلى النسخ المعدَّلة التي يتفاعل معها المستخدمون عبر الشبكة. وقد كُتبت هذه القواعد للبرمجيات، لذا فأثرها على أوزان النماذج أقل وضوحاً.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/best-local-llm-license-comparison-overview-hero-ko.webp',
    title: '상업적 이용을 위한 Open-Weight 모델 라이선스 비교',
    seoTitle: 'Open-Weight vs 오픈소스: 라이선스 비교 | Prompt Bites',
    metaDescription:
      'Open-Weight 모델이란 무엇이고 오픈소스와 어떻게 다른지, MIT·Apache 2.0·카피레프트·커뮤니티 라이선스를 상업적 이용 관점에서 비교합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Open-Weight 모델의 라이선스가 상업적 이용을 허용하는지 확인하려는 개발자와 기업',
    siblingBites: ['best-china-compliant-local-llm', 'best-local-llm-legal-medical-privacy', 'lora-vs-full-fine-tuning'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Apache 2.0, MIT와 같은 허용적 라이선스는 상업적 이용에 실질적인 제한을 두지 않지만, 일부 Open-Weight 모델 벤더는 사용 상한, 재배포 제한, 출력 제한 조항이 포함된 맞춤형 라이선스를 제공합니다.</strong> "Open-Weight"라고 해서 무제한 이용이 가능하다고 가정하지 말고, 항상 해당 모델의 라이선스 파일을 확인해야 합니다.',
    toc: [
      { label: '라이선스 범주', anchor: '#license-categories' },
      { label: 'Open-Weight 모델이란?', anchor: '#what-is-open-weight' },
      { label: '라이선스 유형 비교', anchor: '#license-families' },
      { label: '상업적 배포 전 확인 사항', anchor: '#what-to-check' },
      { label: '흔한 라이선스 조항', anchor: '#common-clauses' },
      { label: '출처', anchor: '#sources' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Open-Weight 로컬 LLM을 상업적으로 이용할 수 있습니까?',
        answer:
          '특정 라이선스에 따라 다릅니다. Apache 2.0 또는 MIT로 배포된 모델은 사실상 제한 없이 상업적으로 이용할 수 있습니다. 일부 벤더는 대신 월간 활성 사용자 수 상한이나, 출력을 경쟁 모델 학습에 사용하는 것을 제한하는 조건이 포함된 맞춤형 라이선스를 사용합니다 — 상업적으로 배포하기 전에 반드시 해당 모델의 라이선스 파일을 확인해야 합니다.',
        bullets: [
          'Apache 2.0과 MIT는 허용적 라이선스로, 최소한의 조건으로 상업적 이용이 가능합니다.',
          '일부 벤더는 사용 상한이나 출력 제한 조항이 포함된 맞춤형 라이선스를 사용합니다.',
          '"Open-Weight"(가중치를 다운로드할 수 있음)는 오픈소스 라이선스와 동일한 보장을 의미하지 않습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apache 2.0과 MIT 라이선스는 상업적 이용에 사실상 제한을 두지 않습니다',
          '일부 모델 벤더는 사용 상한이나 출력 제한이 포함된 맞춤형 라이선스를 추가합니다',
          '월간 활성 사용자 수 임계값은 별도의 상업적 계약이 필요해지는 흔한 조건입니다',
          '"Open-Weight"는 가중치를 다운로드할 수 있다는 것만 보장하며, 특정 라이선스상의 자유를 보장하지는 않습니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apache 2.0과 MIT 같은 허용적 라이선스는 라이선스 고지를 유지하면 라이선스 비용이나 사용자 수 제한 없이 Open-Weight 모델의 상업적 이용을 허용하지만, 일부 벤더는 사용 제한이 있는 맞춤형 라이선스를 사용합니다.' },
          { type: 'plain-terms', text: '쉽게 말해, 다운로드 가능한 모델이라고 해서 모두 조건 없이 상업적으로 이용할 수 있는 것은 아닙니다 — 마케팅 설명만이 아니라 항상 구체적인 라이선스 파일을 확인해야 합니다.' },
        ],
      },
      licenseCategories: {
        id: 'license-categories',
        title: '라이선스 범주',
        content: [
          'Open-Weight 모델은 크게 두 가지 라이선스 범주로 나뉩니다. 허용적 라이선스(Apache 2.0, MIT)는 상업적 이용이나 재배포에 사실상 제한을 두지 않으므로, 모델 제작자와 별도의 계약 없이도 해당 모델을 기반으로 한 제품을 배포·수정·판매할 수 있습니다.',
          '벤더 맞춤형 라이선스가 두 번째 범주입니다. 여기에는 초과 시 별도의 상업적 계약이 필요한 월간 활성 사용자 수 임계값이나, 모델 출력을 경쟁 모델 학습에 사용하는 것을 제한하는 조항이 포함될 수 있습니다. "Open-Weight"라는 용어는 가중치를 다운로드할 수 있다는 것만 보장할 뿐, 그에 수반되는 라이선스 조건에 대해서는 아무것도 말해주지 않으므로, 두 "Open-Weight" 모델이 서로 매우 다른 상업적 의무를 가질 수 있습니다.',
        ],
      },
      openWeightDefinition: {
        id: 'what-is-open-weight',
        title: 'Open-Weight 모델이란?',
        content: [
          '<strong>Open-Weight 모델은 학습된 가중치(파라미터)가 다운로드용으로 공개되어 자체 하드웨어에서 실행할 수 있는 AI 모델입니다.</strong> 이 용어는 학습 데이터, 학습 코드, 법적 이용 조건에 대해서는 아무것도 말해 주지 않습니다.',
          'Open Source Initiative의 Open Source AI Definition이 정의하는 오픈소스는 더 많은 것을 요구합니다. 시스템을 사용·연구·수정·공유할 자유와 함께 가중치, 전체 학습 및 추론 코드, 학습 데이터에 대한 상세 정보가 뒷받침되어야 합니다. 대부분의 Open-Weight 공개는 가중치만 제공하고 이 세 가지를 모두 갖추지 않으므로 "Open-Weight"와 "오픈소스"는 서로 바꿔 쓸 수 없습니다.',
        ],
      },
      licenseFamilies: {
        id: 'license-families',
        title: '라이선스 유형 비교',
        content: [
          '<strong>대부분의 Open-Weight 모델은 일곱 가지 라이선스 유형 중 하나에 속하며, 상업적 이용에 거의 조건이 없는 것은 앞의 세 가지뿐입니다.</strong> 표는 일반적인 조건을 요약한 것이며, 항상 각 모델의 라이선스 원문이 우선합니다.',
          'GPL, AGPL 같은 카피레프트 라이선스는 소프트웨어에서는 흔하지만 모델 가중치에서는 드물고, 가중치에 어떻게 적용되는지도 확정되지 않았습니다. OpenRAIL 방식 라이선스는 상업적 이용을 허용하되 명시된 금지 용도를 하위 사용자에게 전달하도록 요구합니다. 이 요약은 일반적인 라이선스 유형을 설명할 뿐 특정 모델이나 법률 자문이 아닙니다.',
        ],
        columns: ['라이선스 유형', '상업적 이용', '주요 조건', '가중치에서의 빈도'],
        rows: [
          { '라이선스 유형': 'MIT', '상업적 이용': '가능', '주요 조건': '저작권 고지 유지', '가중치에서의 빈도': '흔함' },
          { '라이선스 유형': 'Apache 2.0', '상업적 이용': '가능', '주요 조건': '고지 유지; 특허 라이선스 명시', '가중치에서의 빈도': '흔함' },
          { '라이선스 유형': 'OpenMDW', '상업적 이용': '가능', '주요 조건': '라이선스와 고지 유지', '가중치에서의 빈도': '일부' },
          { '라이선스 유형': '카피레프트 (GPL/AGPL)', '상업적 이용': '가능', '주요 조건': '파생물에 동일 라이선스', '가중치에서의 빈도': '드묾' },
          { '라이선스 유형': 'Responsible-AI (OpenRAIL)', '상업적 이용': '가능 (용도 제한)', '주요 조건': '금지 용도 하위 전달', '가중치에서의 빈도': '일부' },
          { '라이선스 유형': '자체 커뮤니티 라이선스', '상업적 이용': '조건에 따라 다름', '주요 조건': '사용자 수 상한, 출력·명칭 조항', '가중치에서의 빈도': '흔함' },
          { '라이선스 유형': '비상업 / 연구 전용', '상업적 이용': '불가', '주요 조건': '상업적 배포 불가', '가중치에서의 빈도': '일부' },
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '상업적 배포 전 확인 사항',
        content: [
          '사용 규모 보고나 별도의 상업적 협상 없이 배포해야 한다면 허용적 라이선스(Apache 2.0, MIT)를 사용하는 모델을 선택하십시오. 모델이 맞춤형 라이선스로 제공된다면 사용 규모 임계값을 확인하십시오 — 일부 맞춤형 라이선스는 정해진 사용자 수나 매출 임계값을 초과할 때만 별도 계약을 요구하지만, 그 이하에서도 다른 조건이 적용될 수 있습니다.',
          '모델의 출력을 추가 학습에 사용할 계획이라면 출력 제한 조항에 주의하십시오 — 일부 맞춤형 라이선스는 생성된 출력을 경쟁 모델 학습에 사용하는 것을 명시적으로 금지하며, 이 모델의 생성 결과로 다른 모델을 파인튜닝할 계획이라면 특히 중요합니다. 연구 전용 라이선스가 프로덕션 이용을 허용한다고 가정하지 마십시오 — "비상업적" 또는 "연구 목적 전용"과 같은 라이선스 문구는 가중치 배포 방식과 무관하게 상업적 배포를 완전히 막습니다.',
          '라이선스 이름만 보고 판단하지 마십시오. 모델 저장소의 LICENSE 파일, 모델 카드의 메타데이터, 그리고 거기서 안내하는 사용 정책을 확인하십시오. 허용적 라이선스에 별도의 사용 정책이 함께 적용될 수 있습니다. 코드 저장소와 공개된 학습 데이터의 라이선스는 가중치 라이선스와 다를 수 있습니다.',
        ],
      },
      commonClauses: {
        id: 'common-clauses',
        title: '흔한 라이선스 조항',
        content: [
          '월간 활성 사용자(MAU) 상한은 흔한 맞춤형 라이선스 조건입니다. 명시된 임계값을 넘으면 벤더와의 별도 상업적 계약이 필요하며, 그 이하에서도 다른 조건이 적용될 수 있습니다. 대신 연 매출 임계값을 두거나, 모델을 호스팅 서비스로 제3자에게 제공할 때 별도 계약을 요구하는 라이선스도 있습니다. 제품 문서나 소개 페이지의 출처 표기 같은 저작자 표시 요구가 있는 경우도 있습니다.',
          '재배포 제한은 이를 기반으로 구축된 애플리케이션에 대한 제한과는 별개로, 모델 가중치 자체를 어떻게 패키징하고 재공유할 수 있는지를 제한하는 경우가 있습니다. 사용 분야 제한이 가끔 나타나기도 하는데, 규모와 무관하게 특정 분야(예: 무기 개발)에서의 모델 이용을 금지합니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)',
          '[Open Source Initiative: MIT 라이선스](https://opensource.org/license/mit)',
          '[Apache Software Foundation: Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)',
          '[OpenMDW: 라이선스 계약](https://openmdw.ai/license/1-1/)',
          '[Hugging Face: 모델 저장소 라이선스 식별자](https://huggingface.co/docs/hub/repositories-licenses)',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '가중치를 다운로드할 수 있다는 이유만으로 모델이 "오픈소스"라고 할 수 있습니까?',
            a: '반드시 그런 것은 아닙니다. 오픈소스는 Open Source Initiative와 같은 표준화 기구가 정의한 특정 라이선스상의 자유를 전제로 합니다. 많은 "Open-Weight" 배포는 가중치 파일 자체는 자유롭게 다운로드할 수 있어도, 이러한 표준 정의에 미치지 못하는 맞춤형 라이선스를 사용합니다.',
          },
          {
            q: 'Apache 2.0 같은 허용적 라이선스도 저작자 표시가 필요합니까?',
            a: 'Apache 2.0은 재배포되는 사본에 원래의 저작권 고지와 라이선스 전문을 유지할 것을 요구하지만, 제품 사용자 인터페이스에 눈에 띄는 저작자 표시를 요구하지는 않습니다. 허용적 라이선스마다 요구 사항이 다르므로 항상 구체적인 라이선스 전문을 확인해야 합니다.',
          },
          {
            q: '이미 배포한 후에 모델의 라이선스가 변경될 수 있습니까?',
            a: '라이선스 원문에 따라 다릅니다. Apache 2.0은 조건 준수를 전제로 저작권 및 특허 허여가 영구적이며 취소할 수 없다고 명시합니다. 맞춤형 라이선스에는 종료 조항이나 벤더가 갱신하는 사용 정책 참조가 포함될 수 있고, 벤더는 이후 버전을 다른 조건으로 공개할 수 있습니다. 배포한 가중치에 적용된 라이선스 사본을 보관하십시오.',
          },
          {
            q: '라이선스 제한이 모델의 파인튜닝 버전에도 적용됩니까?',
            a: '라이선스에 따라 다릅니다. Apache 2.0과 MIT는 고지 유지를 요구하지만, 직접 추가한 부분에 같은 라이선스를 강제하지는 않습니다. 많은 맞춤형 라이선스는 파인튜닝을 포함한 파생물에도 조건을 전달합니다. 파인튜닝한 모델을 상업적으로 이용하기 전에 파생물 조항을 확인하십시오.',
          },
          {
            q: 'Open-Weight 모델이란 무엇인가요?',
            a: 'Open-Weight 모델은 학습된 가중치가 다운로드용으로 공개되어 자체 하드웨어에서 실행할 수 있는 AI 모델입니다. 이 용어는 가중치만 가리키며, 학습 데이터·학습 코드·라이선스 조건은 공개마다 다르므로 별도로 확인해야 합니다.',
          },
          {
            q: 'MIT와 Apache 2.0의 차이는 무엇인가요?',
            a: '둘 다 허용적 라이선스로 상업적 이용이 가능합니다. MIT는 더 짧고 저작권 및 허가 고지만 유지하면 됩니다. Apache 2.0은 여기에 명시적인 특허 라이선스가 더해지고, 수정한 파일에 변경 사실을 표시하며, NOTICE 파일이 있으면 함께 전달해야 합니다.',
          },
          {
            q: '상업적 이용 조건이 가장 적은 라이선스 유형은 무엇인가요?',
            a: 'MIT, Apache 2.0, OpenMDW는 조건이 매우 적으며 주로 라이선스 전문과 고지를 유지하면 됩니다. Apache 2.0과 OpenMDW는 본문에서 특허권도 다룹니다. 그래도 별도의 허용 가능 사용 정책이나 부속 조항이 있는지 확인하고, 위험이 크거나 규제 대상인 배포 전에는 변호사와 상담하십시오.',
          },
          {
            q: '상업적 이용 라이선스가 가장 허용적인 오픈소스 파운데이션 모델은 무엇입니까?',
            a: '어느 한 모델이 그 자리를 차지하지는 않습니다. 허용 정도는 라이선스에서 나오며 많은 모델이 같은 라이선스를 씁니다. 사용하려는 체크포인트가 MIT, Apache 2.0, OpenMDW 중 하나인지 모델 허브의 라이선스 필터 등으로 확인하십시오. 그런 다음 별도의 사용 정책이 있는지 확인하고, 엄격한 의미의 오픈소스가 필요하면 학습 코드와 학습 데이터 정보가 공개되었는지도 확인하십시오.',
          },
          {
            q: 'Open-Weight 모델은 상업적으로 무료로 이용할 수 있습니까?',
            a: '가중치 다운로드는 대체로 무료이지만, 무료라고 해서 조건이 없는 것은 아닙니다. 허용적 라이선스는 주로 고지 유지를 요구합니다. 맞춤형 라이선스는 사용자 수나 매출 임계값, 호스팅 서비스 조항, 용도 제한을 더할 수 있고, 비상업 라이선스는 상업적 이용을 허용하지 않습니다. 하드웨어와 운영 비용은 어느 경우에나 듭니다.',
          },
          {
            q: 'MIT, Apache 2.0, GPL 라이선스는 어떻게 다릅니까?',
            a: 'MIT와 Apache 2.0은 허용적 라이선스로, 필요한 고지를 유지하면 독점 제품에도 소프트웨어를 사용할 수 있으며 Apache 2.0에는 명시적 특허 라이선스가 더해집니다. GPL은 카피레프트로, 파생 저작물을 배포하면 소스 코드와 함께 GPL로 공개해야 합니다. AGPL은 이 의무를 사용자가 네트워크를 통해 상호작용하는 수정 버전까지 넓힙니다. 이 규칙들은 소프트웨어를 위해 작성되었기 때문에 모델 가중치에 대한 효력은 덜 분명합니다.',
          },
        ],
      },
    },
  },
}
