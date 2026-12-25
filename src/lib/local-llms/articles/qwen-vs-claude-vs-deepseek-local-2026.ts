// Slug: qwen-vs-claude-vs-deepseek-local-2026

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-en.webp',
    title: 'Qwen 3.6 vs Claude Sonnet 5 vs DeepSeek API: Local or Cloud in 2026',
    seoTitle: 'Qwen 3.6 vs Claude Sonnet 5 vs DeepSeek API (2026)',
    intro: 'Qwen 3.6 27B is an open-weight model you can run on your own hardware. Claude Sonnet 5 and the DeepSeek models are used here through their paid APIs. This page compares what the checked primary pages state about benchmarks, hardware, API prices and where data is processed at the time of the last update.',
    metaDescription: 'Qwen 3.6 27B locally vs Claude Sonnet 5 and the DeepSeek API: vendor benchmarks, 17 GB model size, API prices and where your data is processed (2026).',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-27',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    audience: 'Developers and EU teams choosing between local and cloud LLMs for production workflows',
    primaryTerm: 'Qwen vs Claude vs DeepSeek local 2026',
    leadAnswerBlock: '**Choose by your constraints. Qwen 3.6 27B runs on your own hardware (17 GB Q4_K_M download, Apache 2.0). Claude Sonnet 5 costs $2 input and $10 output per million tokens. DeepSeek lists deepseek-flash at $0.15–0.30 input; its privacy policy names China as the place of processing. Running a model locally does not by itself make your processing GDPR-compliant.**',
    ctaText: 'Want to compare answers from several models side by side?',
    quickAnswerTop: {
      en: {
        question: 'Qwen 3.6 27B, Claude Sonnet 5 or the DeepSeek API: which should I use in 2026?',
        answer: 'It depends on data, budget and hardware. Qwen 3.6 27B can run on your own machine with no per-token API fee, but you pay for hardware, power and upkeep. Claude Sonnet 5 needs no local hardware ($2 / $10 per million tokens). DeepSeek’s API has a lower list price, but its privacy policy names China as the processing location. Test all candidates on your own tasks.',
        bullets: [
          'Qwen 3.6 27B: 17 GB Q4_K_M download; 77.2% SWE-bench Verified (vendor-reported)',
          'Claude Sonnet 5: $2 input / $10 output per million tokens, no local hardware',
          'DeepSeek: deepseek-flash $0.15–0.30 input / $0.60–1.20 output per million tokens',
          'Local processing alone does not make your use GDPR-compliant',
          'We did not benchmark these models; no head-to-head score is given',
        ],
        updatedDate: '2026-11',
      },
      de: {
        question: 'Qwen 3.6 27B, Claude Sonnet 5 oder DeepSeek-API: Was passt 2026?',
        answer: 'Das hängt von Daten, Budget und Hardware ab. Qwen 3.6 27B kann auf dem eigenen Rechner ohne API-Gebühr je Token laufen, Hardware, Strom und Pflege kosten aber Geld. Claude Sonnet 5 braucht keine lokale Hardware (2 $ / 10 $ je Million Token). Die DeepSeek-API hat niedrigere Listenpreise, ihre Datenschutzerklärung nennt jedoch China als Verarbeitungsort. Testen Sie die Kandidaten mit eigenen Aufgaben.',
        bullets: [
          'Qwen 3.6 27B: 17 GB Q4_K_M-Download; 77,2 % SWE-bench Verified (Herstellerangabe)',
          'Claude Sonnet 5: 2 $ Eingabe / 10 $ Ausgabe je Million Token, keine lokale Hardware',
          'DeepSeek: deepseek-flash 0,15–0,30 $ Eingabe / 0,60–1,20 $ Ausgabe je Million Token',
          'Lokale Verarbeitung allein macht Ihre Nutzung nicht DSGVO-konform',
          'Wir haben diese Modelle nicht gebenchmarkt; es gibt keinen direkten Vergleichswert',
        ],
        updatedDate: '2026-11',
      },
      fr: {
        question: 'Qwen 3.6 27B, Claude Sonnet 5 ou API DeepSeek : que choisir en 2026 ?',
        answer: 'Cela dépend de vos données, de votre budget et de votre matériel. Qwen 3.6 27B peut tourner sur votre machine sans frais d’API par token, mais le matériel, l’électricité et la maintenance ont un coût. Claude Sonnet 5 ne demande aucun matériel local (2 $ / 10 $ par million de tokens). L’API DeepSeek a un tarif affiché plus bas, mais sa politique de confidentialité désigne la Chine comme lieu de traitement. Testez les candidats sur vos tâches.',
        bullets: [
          'Qwen 3.6 27B : téléchargement Q4_K_M de 17 Go ; 77.2 % SWE-bench Verified (éditeur)',
          'Claude Sonnet 5 : 2 $ en entrée / 10 $ en sortie par million, sans matériel local',
          'DeepSeek : deepseek-flash 0.15–0.30 $ en entrée / 0.60–1.20 $ en sortie par million',
          'Le traitement local seul ne rend pas votre usage conforme au RGPD',
          'Nous n’avons pas testé ces modèles ; aucun score comparatif direct n’est donné',
        ],
        updatedDate: '2026-11',
      },
      ja: {
        question: 'Qwen 3.6 27B、Claude Sonnet 5、DeepSeek APIは2026年にどう使い分ける？',
        answer: 'データ、予算、ハードウェアによります。Qwen 3.6 27BはトークンごとのAPI料金なしで手元のマシンで実行できますが、機器代、電気代、保守の費用がかかります。Claude Sonnet 5はローカル機器が不要です（100万トークンあたり2ドル／10ドル）。DeepSeek APIは表示価格が低めですが、プライバシーポリシーでは処理場所が中国とされています。自分の業務で試してください。',
        bullets: [
          'Qwen 3.6 27B：Q4_K_Mは17GB、SWE-bench Verified 77.2%（メーカー公表値）',
          'Claude Sonnet 5：100万トークンあたり入力2ドル／出力10ドル、ローカル機器不要',
          'DeepSeek：deepseek-flashは100万トークンあたり入力0.15〜0.30ドル／出力0.60〜1.20ドル',
          'ローカル処理だけではGDPRや個人情報保護法への準拠にはなりません',
          '当サイトはこれらのモデルを計測していないため、直接比較のスコアは示しません',
        ],
        updatedDate: '2026-11',
      },
      zh: {
        question: '2026年该用 Qwen 3.6 27B、Claude Sonnet 5 还是 DeepSeek API？',
        answer: '取决于数据、预算和硬件。Qwen 3.6 27B 可在自己的机器上运行，没有按令牌计费的 API 费用，但硬件、电费和维护需要花钱。Claude Sonnet 5 无需本地硬件（每百万令牌 2 / 10 美元）。DeepSeek API 标价较低，但其隐私政策写明处理地点在中国。请用自己的任务测试候选模型。',
        bullets: [
          'Qwen 3.6 27B：Q4_K_M 下载 17 GB；SWE-bench Verified 77.2%（厂商公布）',
          'Claude Sonnet 5：每百万令牌输入 2 美元、输出 10 美元，无需本地硬件',
          'DeepSeek：deepseek-flash 每百万令牌输入 0.15–0.30 美元、输出 0.60–1.20 美元',
          '仅靠本地处理并不能使您的使用符合数据保护法律',
          '我们未对这些模型做基准测试，因此不给出直接对比分数',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: '2026 Local LLM Landscape', anchor: '#landscape-2026' },
      { label: 'Benchmark Snapshot', anchor: '#benchmark-snapshot' },
      { label: 'Hardware Reality Check', anchor: '#hardware-reality' },
      { label: 'GDPR and EU Jurisdiction', anchor: '#gdpr-eu' },
      { label: 'Cost per 1M Tokens', anchor: '#cost-comparison' },
      { label: 'The Dispatch Layer Problem', anchor: '#dispatch-layer' },
      { label: 'Verdict', anchor: '#verdict' },
      { label: 'Related Reading', anchor: '#related-reading' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Benchmarks:** Qwen’s model card reports 77.2% SWE-bench Verified for Qwen 3.6 27B. The Claude and DeepSeek pages checked show no matching figure, so this page ranks nobody.',
          '**API prices:** Claude Sonnet 5 is $2 input / $10 output per million tokens. DeepSeek lists deepseek-flash at $0.15–0.30 / $0.60–1.20 (off-peak to peak).',
          '**Hardware:** the Q4_K_M download is 17 GB before context memory, so a 16 GB graphics card cannot hold all of it.',
          '**Data protection:** local inference removes the transfer to a model provider. It does not settle your other GDPR duties. This is not legal advice.',
          '**Method:** test each model on your own prompts before routing real work to it.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: '2026 Local LLM Landscape',
        content: [
          'Qwen 3.6 27B is a 27-billion-parameter open-weight model from the Qwen team, licensed under Apache 2.0 according to its [model card](https://huggingface.co/Qwen/Qwen3.6-27B).',
          'Claude Sonnet 5 is Anthropic’s API model, [announced on 30 June 2026](https://www.anthropic.com/news/claude-sonnet-5). Anthropic’s price list also shows the newer Claude Sonnet 5.5 at the same base prices. DeepSeek’s [pricing page](https://api-docs.deepseek.com/quick_start/pricing) lists deepseek-flash and deepseek-v4-pro; it showed no model called R2 when checked.',
          'Mistral, a company based in France, publishes open-weight and API models that EU teams can also evaluate. A European vendor does not by itself make a deployment compliant.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B can run on your own hardware, while Claude Sonnet 5 and the DeepSeek models are compared here as paid APIs.',
          },
          {
            type: 'plain-terms',
            text: 'A local LLM runs on your own computer or server, so the model itself needs no cloud service. Apps, plugins, update checks, logs and backups can still send or keep data, so check your whole setup.',
          },
        ],
        columns: [
'Model',
'SWE-bench Verified',
'Local setup',
'Input / 1M',
'Output / 1M',
'Data processing'],
        rows: [
{ Model: 'Qwen 3.6 27B (local)', 'SWE-bench Verified': '77.2% (vendor)', 'Local setup': '17 GB download', 'Input / 1M': 'No API fee', 'Output / 1M': 'No API fee', 'Data processing': 'Your own machine' },
{ Model: 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'Not on pages checked', 'Local setup': 'None', 'Input / 1M': '$2', 'Output / 1M': '$10', 'Data processing': 'Global (default) or US' },
{ Model: 'deepseek-flash (API)', 'SWE-bench Verified': 'Not on pages checked', 'Local setup': 'None', 'Input / 1M': '$0.15–0.30', 'Output / 1M': '$0.60–1.20', 'Data processing': 'China (privacy policy)' },
{ Model: 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'Not on pages checked', 'Local setup': 'None', 'Input / 1M': '$0.66–1.32', 'Output / 1M': '$1.98–3.96', 'Data processing': 'China (privacy policy)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'Benchmark Snapshot',
        content: 'The figures below come from the [Qwen 3.6 27B model card](https://huggingface.co/Qwen/Qwen3.6-27B) and are reported by the vendor. PromptQuorum has not reproduced them. The Claude Sonnet 5 launch page does not report SWE-bench; no DeepSeek benchmark was checked for this page.',
        rows: [
          {
            Benchmark: 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': 'Not compared',
            DeepSeek: 'Not compared',
          },
          {
            Benchmark: 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': 'Not compared',
            DeepSeek: 'Not compared',
          },
          {
            Benchmark: 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': 'Not compared',
            DeepSeek: 'Not compared',
          },
          {
            Benchmark: 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': 'Not compared',
            DeepSeek: 'Not compared',
          },
        ],
        columns: ['Benchmark', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'Scores from different test setups are not directly comparable.',
        callouts: [
          {
            type: 'tip',
            text: 'Build a small test set from your own tasks, run it against each model and compare error rates, speed and cost.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'Hardware Reality Check',
        content: [
          'The qwen3.6:27b Q4_K_M download in the [Ollama library](https://ollama.com/library/qwen3.6/tags) is 17 GB, and the model needs extra memory for context while it runs. A 24 GB graphics card or a Mac with enough unified memory gives room; a 16 GB card cannot hold the whole model, so part of it would run from system RAM and be slower.',
          'Speed was not measured. Our rule-of-thumb estimate is 60–80% of memory bandwidth divided by model file size: about 33–44 tokens per second on an RTX 3090 (936 GB/s) and about 11–14 on a Mac mini M5 Pro (307 GB/s). Real results can differ.',
        ],
        items: [
          'RTX 3090 or RTX 4090 (24 GB): the 17 GB download fits, with limited room for long context',
          '16 GB graphics cards: not enough for the whole model',
          'Mac mini M6 with 32 GB (from $1,299; the $899 base model has 16 GB)',
          'Mac mini M5 Pro: 24 GB from $1,699; 64 GB from $2,699',
          'Mac Studio M5 Max or M5 Ultra: more memory for larger models',
          'Prices are US list prices and differ by country',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Set the context length explicitly (num_ctx in Ollama). The default can be too small for coding work, and a longer context needs more memory.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'GDPR and EU Jurisdiction',
        content: [
          '[GDPR Chapter V, starting with Article 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj), sets conditions for transferring personal data outside the EU/EEA. The Commission’s [adequacy list](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) covers US commercial organisations only if they participate in the EU-US Data Privacy Framework; China is not on the list. Without adequacy, a transfer needs another mechanism such as appropriate safeguards, plus its own assessment.',
          'Anthropic’s [data residency page](https://platform.claude.com/docs/en/manage-claude/data-residency) lists only global and US inference for its own API, with US workspace storage; it lists no EU option there. Other platforms have their own regional terms. DeepSeek’s [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (10 February 2026) says it processes and stores personal data in China. The policy does not name the API, so check the API terms that apply to you.',
          'Running Qwen locally can avoid sending prompts to a model provider. It does not by itself make your processing GDPR-compliant: you still need, among other things, a legal basis, security measures, retention rules and, where required, an impact assessment. Whether the EU AI Act applies depends on your role and use case, not only on where the model runs. This is general information, not legal advice; ask your data protection officer or a lawyer.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Local inference can remove one data transfer, but it does not by itself make a system GDPR-compliant.',
          },
          {
            type: 'plain-terms',
            text: 'If your prompts contain names, emails or other personal data and you send them to an online AI service, check who receives the data, where it is processed and on what legal basis. This is not legal advice.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'Cost per 1M Tokens',
        content: 'List prices per million tokens, checked for the last update: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing). DeepSeek ranges run from off-peak to peak rates for input without a cache hit.',
        rows: [
          {
            Model: 'deepseek-flash',
            'Input ($/1M)': '$0.15–0.30',
            'Output ($/1M)': '$0.60–1.20',
            '300M input tokens': '$45–90',
            'EU data check': 'No adequacy (China)',
          },
          {
            Model: 'deepseek-v4-pro',
            'Input ($/1M)': '$0.66–1.32',
            'Output ($/1M)': '$1.98–3.96',
            '300M input tokens': '$198–396',
            'EU data check': 'No adequacy (China)',
          },
          {
            Model: 'Claude Sonnet 5',
            'Input ($/1M)': '$2',
            'Output ($/1M)': '$10',
            '300M input tokens': '$600',
            'EU data check': 'Check basis and region',
          },
          {
            Model: 'Qwen 3.6 27B (local)',
            'Input ($/1M)': 'No API fee',
            'Output ($/1M)': 'No API fee',
            '300M input tokens': 'Hardware + power',
            'EU data check': 'GDPR duties remain',
          },
        ],
        columns: ['Model', 'Input ($/1M)', 'Output ($/1M)', '300M input tokens', 'EU data check'],
        tableFormat: true,
        note: 'The 300M column counts input tokens only, without caching or batch discounts, taxes or exchange rates.',
        items: [
          '**Break-even:** divide your hardware cost by (monthly API bill minus monthly electricity and upkeep). Use your own quotes; the result changes strongly with usage.',
          '**Check throughput first:** at an estimated 14 tokens per second, one machine generates about 36 million tokens in 30 days of non-stop output. Large workloads can need more hardware.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'The Dispatch Layer Problem',
        content: [
          'One model does not have to handle every task. A routing layer can send each request to a model based on rules you set, for example data sensitivity first, then task type and budget.',
          'The example below is illustrative pseudo-configuration, not the file format of PromptQuorum or any other product. PromptQuorum sends one prompt to several models so you can compare their answers.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'Block cloud fallback for data that must not leave your systems; a silent fallback would break that rule.',
          'Do not rely on keywords alone to detect personal data. Classification can miss cases.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Start with a few clear rules, log which model handled each task, and review quality and cost regularly.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'There is no overall winner here, because the checked sources give no like-for-like benchmark for all three.',
          'Consider local Qwen 3.6 27B if you want the weights on your own hardware and can run a 17 GB model. Consider Claude Sonnet 5 if you want a hosted model without local hardware. Consider the DeepSeek API for work where its price, terms and processing location are acceptable.',
          'For personal or confidential data, clarify the legal and contractual questions before you use any option, including the local one. This is not legal advice.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[How to Run Qwen 3 Locally — Full Setup Guide 2026](/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder vs DeepSeek vs Mistral: Local Coding Benchmark 2026](/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[The Local LLM Privacy Manifesto 2026](/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[Best Local LLMs for Coding 2026](/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Qwen 3.6 27B better than Claude Sonnet 5?',
            a: 'This page cannot say. Qwen’s model card reports 77.2% SWE-bench Verified, and Anthropic’s launch page reports no SWE-bench score. Test both on your own tasks.',
          },
          {
            q: 'Can I use the DeepSeek API with EU personal data?',
            a: 'Not without checking first. DeepSeek’s privacy policy names China as the processing location, and the EU has no adequacy decision for China. You would need a valid transfer mechanism, an assessment and the other GDPR requirements. Ask your data protection officer or a lawyer; this is not legal advice.',
          },
          {
            q: 'What hardware do I need for Qwen 3.6 27B?',
            a: 'The Q4_K_M download is 17 GB before context memory. A 24 GB graphics card or a Mac with 32 GB or more of unified memory is a practical starting point; a 16 GB card cannot hold the whole model.',
          },
          {
            q: 'How can I route work between local and cloud models?',
            a: 'Define rules in your application: data sensitivity first, then task type and budget. Decide what may fall back to a cloud model, and log every routing decision.',
          },
          {
            q: 'What licence does Qwen 3.6 27B use?',
            a: 'Its Hugging Face model card states Apache 2.0. Other Qwen models can have different terms, so check each model card before commercial use.',
          },
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-es.webp',
    title: 'Qwen 3.6 vs Claude Sonnet 5 vs API de DeepSeek: local o nube en 2026',
    seoTitle: 'Qwen 3.6, Claude Sonnet 5 y API DeepSeek: comparativa 2026',
    intro: 'Qwen 3.6 27B es un modelo de pesos abiertos que puede ejecutarse en tu propio hardware. Claude Sonnet 5 y los modelos de DeepSeek se analizan aquí mediante sus API de pago. Esta página compara lo que indican las fuentes primarias consultadas sobre benchmarks, hardware, precios y lugar de tratamiento en la última actualización.',
    metaDescription: 'Qwen 3.6 27B en local frente a Claude Sonnet 5 y la API de DeepSeek: benchmarks del fabricante, modelo de 17 GB, precios y lugar de tratamiento (2026).',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores y equipos de la UE que eligen entre modelos locales y en la nube para producción',
    primaryTerm: 'Qwen vs Claude vs DeepSeek local 2026',
    leadAnswerBlock: '**Elige según tus requisitos. Qwen 3.6 27B funciona en tu hardware (descarga Q4_K_M de 17 GB, Apache 2.0). Claude Sonnet 5 cuesta 2 $ de entrada y 10 $ de salida por millón de tokens. DeepSeek publica deepseek-flash a 0.15–0.30 $ de entrada; su política de privacidad señala China como lugar de tratamiento. Ejecutar en local no basta para que tu tratamiento cumpla el RGPD.**',
    ctaText: '¿Quieres comparar respuestas de varios modelos lado a lado?',
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Panorama de LLM local en 2026', anchor: '#landscape-2026' },
      { label: 'Resumen de benchmarks', anchor: '#benchmark-snapshot' },
      { label: 'Realidad del hardware', anchor: '#hardware-reality' },
      { label: 'GDPR y jurisdicción de la UE', anchor: '#gdpr-eu' },
      { label: 'Coste por 1M de tokens', anchor: '#cost-comparison' },
      { label: 'El problema de la capa de despacho', anchor: '#dispatch-layer' },
      { label: 'Veredicto', anchor: '#verdict' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Benchmarks:** la ficha del modelo indica 77.2 % en SWE-bench Verified para Qwen 3.6 27B. Las páginas consultadas de Claude y DeepSeek no dan una cifra equivalente, así que aquí no hay clasificación.',
          '**Precios:** Claude Sonnet 5 cuesta 2 $ de entrada / 10 $ de salida por millón de tokens. DeepSeek publica deepseek-flash a 0.15–0.30 $ / 0.60–1.20 $ (horas valle a punta).',
          '**Hardware:** la descarga Q4_K_M ocupa 17 GB sin contar el contexto; una tarjeta de 16 GB no puede alojarla entera.',
          '**Datos:** la inferencia local evita enviar datos a un proveedor de modelos, pero no resuelve tus demás obligaciones del RGPD. No es asesoramiento legal.',
          '**Método:** prueba cada modelo con tus propios prompts antes de darle trabajo real.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: 'Panorama de LLM local en 2026',
        content: [
          'Qwen 3.6 27B es un modelo de pesos abiertos de 27.000 millones de parámetros del equipo Qwen, con licencia Apache 2.0 según su [ficha](https://huggingface.co/Qwen/Qwen3.6-27B).',
          'Claude Sonnet 5 es un modelo por API de Anthropic, [anunciado el 30 de junio de 2026](https://www.anthropic.com/news/claude-sonnet-5). La lista de precios de Anthropic muestra además el más reciente Claude Sonnet 5.5 con los mismos precios base. La [página de precios de DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) incluye deepseek-flash y deepseek-v4-pro; al revisarla no aparecía ningún modelo llamado R2.',
          'Mistral, empresa con sede en Francia, ofrece modelos de pesos abiertos y por API que los equipos de la UE también pueden evaluar. Un proveedor europeo no basta por sí solo para que un despliegue cumpla la normativa.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B puede ejecutarse en tu hardware; Claude Sonnet 5 y los modelos de DeepSeek se comparan aquí como API de pago.',
          },
          {
            type: 'plain-terms',
            text: 'Un LLM local se ejecuta en tu PC o servidor, así que el modelo no necesita un servicio en la nube. Las aplicaciones, complementos, comprobaciones de actualización, registros y copias de seguridad pueden enviar o guardar datos. Revisa toda la instalación.',
          },
        ],
        columns: [
'Modelo',
'SWE-bench Verified',
'Equipo local',
'Entrada / 1M',
'Salida / 1M',
'Tratamiento de datos'],
        rows: [
{ Modelo: 'Qwen 3.6 27B (local)', 'SWE-bench Verified': '77.2 % (fabricante)', 'Equipo local': 'Descarga de 17 GB', 'Entrada / 1M': 'Sin tarifa de API', 'Salida / 1M': 'Sin tarifa de API', 'Tratamiento de datos': 'Tu propio equipo' },
{ Modelo: 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'No figura en lo revisado', 'Equipo local': 'Ninguno', 'Entrada / 1M': '$2', 'Salida / 1M': '$10', 'Tratamiento de datos': 'Global (por defecto) o EE. UU.' },
{ Modelo: 'deepseek-flash (API)', 'SWE-bench Verified': 'No figura en lo revisado', 'Equipo local': 'Ninguno', 'Entrada / 1M': '$0.15–0.30', 'Salida / 1M': '$0.60–1.20', 'Tratamiento de datos': 'China (política)' },
{ Modelo: 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'No figura en lo revisado', 'Equipo local': 'Ninguno', 'Entrada / 1M': '$0.66–1.32', 'Salida / 1M': '$1.98–3.96', 'Tratamiento de datos': 'China (política)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'Resumen de benchmarks',
        content: 'Las cifras siguientes proceden de la [ficha de Qwen 3.6 27B](https://huggingface.co/Qwen/Qwen3.6-27B) y son datos del fabricante. PromptQuorum no las ha reproducido. El anuncio de Claude Sonnet 5 no publica SWE-bench y para esta página no se revisó ningún benchmark de DeepSeek.',
        rows: [
          {
            Benchmark: 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': 'No comparado',
            DeepSeek: 'No comparado',
          },
          {
            Benchmark: 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': 'No comparado',
            DeepSeek: 'No comparado',
          },
          {
            Benchmark: 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': 'No comparado',
            DeepSeek: 'No comparado',
          },
          {
            Benchmark: 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': 'No comparado',
            DeepSeek: 'No comparado',
          },
        ],
        columns: ['Benchmark', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'Las puntuaciones de montajes de prueba distintos no son directamente comparables.',
        callouts: [
          {
            type: 'tip',
            text: 'Crea un pequeño conjunto de pruebas con tus tareas, ejecútalo en cada modelo y compara errores, velocidad y coste.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'Realidad del hardware',
        content: [
          'La descarga qwen3.6:27b Q4_K_M de la [biblioteca de Ollama](https://ollama.com/library/qwen3.6/tags) ocupa 17 GB y el contexto necesita memoria adicional. Una tarjeta de 24 GB o un Mac con suficiente memoria unificada deja margen; una de 16 GB no aloja el modelo completo y la parte en RAM iría más lenta.',
          'No se ha medido la velocidad. Nuestra regla de estimación, el 60–80 % del ancho de banda de memoria dividido por el tamaño del archivo, da unos 33–44 tokens por segundo en una RTX 3090 (936 GB/s) y unos 11–14 en un Mac mini M5 Pro (307 GB/s). Los resultados reales pueden variar.',
        ],
        items: [
          'RTX 3090 o RTX 4090 (24 GB): la descarga de 17 GB cabe, con margen limitado para contexto largo',
          'Tarjetas de 16 GB: insuficientes para el modelo completo',
          'Mac mini M6 de 32 GB (desde 1.299 $; el modelo base de 899 $ tiene 16 GB)',
          'Mac mini M5 Pro: 24 GB desde 1.699 $; 64 GB desde 2.699 $',
          'Mac Studio M5 Max o M5 Ultra: más memoria para modelos mayores',
          'Son precios de lista de EE. UU. y varían según el país',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Fija la longitud de contexto de forma explícita (num_ctx en Ollama). El valor por defecto puede quedarse corto para programar y un contexto mayor usa más memoria.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'GDPR y jurisdicción de la UE',
        content: [
          'El [capítulo V del RGPD, a partir del artículo 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj), condiciona las transferencias de datos personales fuera de la UE/EEE. La [lista de adecuación](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) de la Comisión incluye a empresas de EE. UU. solo si participan en el Marco de Privacidad de Datos UE-EE. UU.; China no figura. Sin adecuación se necesita otro mecanismo, como garantías adecuadas, con su propia evaluación.',
          'La [página de residencia de datos](https://platform.claude.com/docs/en/manage-claude/data-residency) de Anthropic indica para su propia API solo inferencia global o en EE. UU., con almacenamiento del espacio de trabajo en EE. UU.; no menciona ninguna opción de la UE. Otras plataformas tienen sus condiciones regionales. La [política de privacidad de DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (10 de febrero de 2026) dice que trata y almacena datos personales en China. No menciona la API, así que revisa las condiciones de API que te correspondan.',
          'Ejecutar Qwen en local puede evitar el envío de prompts a un proveedor de modelos. Eso no basta para que tu tratamiento cumpla el RGPD: siguen haciendo falta, entre otras cosas, una base jurídica, medidas de seguridad, plazos de conservación y, cuando proceda, una evaluación de impacto. Que se aplique el Reglamento europeo de IA depende de tu función y del caso de uso, no solo del lugar de ejecución. Es información general, no asesoramiento legal; consulta a tu delegado de protección de datos o a un abogado.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La inferencia local puede evitar una transferencia de datos, pero por sí sola no hace que un sistema cumpla el RGPD.',
          },
          {
            type: 'plain-terms',
            text: 'Si tus prompts contienen nombres, correos u otros datos personales y los envías a un servicio de IA en línea, comprueba quién los recibe, dónde se tratan y con qué base jurídica. No es asesoramiento legal.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'Coste por 1M de tokens',
        content: 'Precios de lista por millón de tokens, revisados para la última actualización: [precios de Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) y [precios de DeepSeek](https://api-docs.deepseek.com/quick_start/pricing). Los rangos de DeepSeek van de horas valle a punta, para entrada sin acierto de caché.',
        rows: [
          {
            Modelo: 'deepseek-flash',
            'Entrada ($/1M)': '$0.15–0.30',
            'Salida ($/1M)': '$0.60–1.20',
            '300M de entrada': '$45–90',
            'Revisión UE': 'Sin adecuación (China)',
          },
          {
            Modelo: 'deepseek-v4-pro',
            'Entrada ($/1M)': '$0.66–1.32',
            'Salida ($/1M)': '$1.98–3.96',
            '300M de entrada': '$198–396',
            'Revisión UE': 'Sin adecuación (China)',
          },
          {
            Modelo: 'Claude Sonnet 5',
            'Entrada ($/1M)': '$2',
            'Salida ($/1M)': '$10',
            '300M de entrada': '$600',
            'Revisión UE': 'Revisar base y región',
          },
          {
            Modelo: 'Qwen 3.6 27B (local)',
            'Entrada ($/1M)': 'Sin tarifa de API',
            'Salida ($/1M)': 'Sin tarifa de API',
            '300M de entrada': 'Hardware + energía',
            'Revisión UE': 'Sigue aplicando el RGPD',
          },
        ],
        columns: ['Modelo', 'Entrada ($/1M)', 'Salida ($/1M)', '300M de entrada', 'Revisión UE'],
        tableFormat: true,
        note: 'La columna de 300M cuenta solo tokens de entrada, sin descuentos por caché o lotes, impuestos ni tipo de cambio.',
        items: [
          '**Punto de equilibrio:** divide el coste del hardware entre (factura mensual de API menos electricidad y mantenimiento mensuales). Usa tus propios presupuestos; el resultado cambia mucho con el uso.',
          '**Revisa antes el rendimiento:** con 14 tokens por segundo estimados, un equipo genera unos 36 millones de tokens en 30 días sin parar. Las cargas grandes pueden requerir más hardware.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'El problema de la capa de despacho',
        content: [
          'Un solo modelo no tiene que encargarse de todo. Una capa de enrutamiento puede repartir peticiones según tus reglas: primero la sensibilidad de los datos, luego el tipo de tarea y el presupuesto.',
          'El ejemplo siguiente es una pseudoconfiguración ilustrativa, no el formato de archivo de PromptQuorum ni de otro producto. PromptQuorum envía un mismo prompt a varios modelos para que compares sus respuestas.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'Bloquea el respaldo en la nube para datos que no deben salir de tus sistemas; un respaldo silencioso rompería esa regla.',
          'No detectes datos personales solo con palabras clave. Una clasificación puede pasar casos por alto.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Empieza con pocas reglas claras, registra qué modelo atendió cada tarea y revisa calidad y coste con regularidad.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Aquí no hay un ganador absoluto porque las fuentes revisadas no ofrecen un benchmark comparable para los tres.',
          'Valora Qwen 3.6 27B en local si quieres los pesos en tu hardware y puedes ejecutar un modelo de 17 GB. Valora Claude Sonnet 5 si prefieres un modelo alojado sin hardware local. Valora la API de DeepSeek cuando su precio, condiciones y lugar de tratamiento sean aceptables.',
          'Con datos personales o confidenciales, aclara las cuestiones legales y contractuales antes de usar cualquier opción, también la local. No es asesoramiento legal.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Cómo ejecutar Qwen 3 localmente — Guía completa de configuración 2026](/es/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder vs DeepSeek vs Mistral: Benchmark de código local 2026](/es/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[El manifiesto de privacidad de LLM local 2026](/es/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[Mejores LLMs locales para código 2026](/es/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es Qwen 3.6 27B mejor que Claude Sonnet 5?',
            a: 'Esta página no puede afirmarlo. La ficha indica 77.2 % en SWE-bench Verified y el anuncio de Anthropic no publica SWE-bench. Prueba ambos con tus tareas.',
          },
          {
            q: '¿Puedo usar la API de DeepSeek con datos personales de la UE?',
            a: 'No sin revisarlo antes. La política de privacidad señala China como lugar de tratamiento y la UE no tiene decisión de adecuación para China. Harían falta un mecanismo de transferencia válido, una evaluación y el resto de requisitos del RGPD. Consulta a tu delegado de protección de datos o a un abogado; no es asesoramiento legal.',
          },
          {
            q: '¿Qué hardware necesita Qwen 3.6 27B?',
            a: 'La descarga Q4_K_M ocupa 17 GB sin el contexto. Una tarjeta de 24 GB o un Mac con 32 GB de memoria unificada o más es un punto de partida práctico; una de 16 GB no aloja el modelo completo.',
          },
          {
            q: '¿Cómo reparto el trabajo entre modelos locales y en la nube?',
            a: 'Define reglas en tu aplicación: primero sensibilidad de los datos, luego tipo de tarea y presupuesto. Decide qué puede pasar a la nube y registra cada decisión.',
          },
          {
            q: '¿Qué licencia tiene Qwen 3.6 27B?',
            a: 'Su ficha en Hugging Face indica Apache 2.0. Otros modelos Qwen pueden tener otras condiciones; revisa cada ficha antes del uso comercial.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/es/local-llms/qwen-vs-claude-vs-deepseek-local-2026',
      inLanguage: 'es',
      headline: 'Qwen 3.6 vs Claude Sonnet 5 vs API de DeepSeek: local o nube en 2026',
      description: 'Qwen 3.6 27B en local frente a Claude Sonnet 5 y la API de DeepSeek: benchmarks del fabricante, modelo de 17 GB, precios y lugar de tratamiento (2026).',
      author: { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      datePublished: '2026-05-16',
      dateModified: '2026-12-13',
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', 'name': 'Qwen 3.6 27B' },
        { '@type': 'Thing', 'name': 'Claude Sonnet 5' },
        { '@type': 'Thing', 'name': 'DeepSeek' },
        { '@type': 'Thing', 'name': 'LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', 'name': 'Ollama' },
        { '@type': 'SoftwareApplication', 'name': 'Qwen' },
        { '@type': 'SoftwareApplication', 'name': 'Claude' },
        { '@type': 'SoftwareApplication', 'name': 'DeepSeek' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.article-intro', '.key-takeaways'],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-ar.webp',
    title: 'Qwen 3.6 مقابل Claude Sonnet 5 مقابل واجهة DeepSeek: محلي أم سحابي في 2026',
    seoTitle: 'مقارنة Qwen 3.6 وClaude Sonnet 5 وDeepSeek لعام 2026',
    intro: 'Qwen 3.6 27B نموذج مفتوح الأوزان يمكنك تشغيله على أجهزتك. أما Claude Sonnet 5 ونماذج DeepSeek فنتناولها هنا عبر واجهاتها البرمجية المدفوعة. تقارن هذه الصفحة ما تذكره المصادر الأولية التي راجعناها عن الاختبارات المعيارية والعتاد والأسعار ومكان معالجة البيانات، عند آخر تحديث.',
    metaDescription: 'مقارنة تشغيل Qwen 3.6 27B محلياً مع Claude Sonnet 5 وواجهة DeepSeek: اختبارات معلنة من المطوّر، حجم 17 جيجابايت، الأسعار ومكان معالجة البيانات في 2026.',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7 دقائق قراءة',
    educationalLevel: 'Intermediate',
    audience: 'المطورون والفرق التي تختار بين النماذج المحلية والسحابية في بيئة الإنتاج',
    primaryTerm: 'Qwen مقابل Claude مقابل DeepSeek محلي 2026',
    leadAnswerBlock: '**اختر بحسب قيودك. يعمل Qwen 3.6 27B على أجهزتك (تنزيل Q4_K_M بحجم 17 جيجابايت، برخصة Apache 2.0). تبلغ كلفة Claude Sonnet 5 دولارين للإدخال و10 دولارات للإخراج لكل مليون رمز. وتعرض DeepSeek النموذج deepseek-flash بسعر إدخال 0.15 إلى 0.30 دولار، وتذكر سياسة الخصوصية لديها أن المعالجة تتم في الصين. تشغيل النموذج محلياً لا يكفي وحده لجعل معالجتك ممتثلة للائحة GDPR.**',
    ctaText: 'هل تريد مقارنة إجابات عدة نماذج جنباً إلى جنب؟',
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'مشهد LLM المحلي في 2026', anchor: '#landscape-2026' },
      { label: 'لمحة عن المعايير', anchor: '#benchmark-snapshot' },
      { label: 'واقع الأجهزة', anchor: '#hardware-reality' },
      { label: 'GDPR وولاية الاتحاد الأوروبي', anchor: '#gdpr-eu' },
      { label: 'التكلفة لكل 1M token', anchor: '#cost-comparison' },
      { label: 'مشكلة طبقة التوزيع', anchor: '#dispatch-layer' },
      { label: 'الحكم', anchor: '#verdict' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**الاختبارات:** تذكر بطاقة النموذج أن Qwen 3.6 27B حقق 77.2% في SWE-bench Verified. ولا تعرض صفحات Claude وDeepSeek التي راجعناها رقماً مقابلاً، لذا لا نرتب النماذج.',
          '**الأسعار:** ‏Claude Sonnet 5 بدولارين للإدخال و10 للإخراج لكل مليون رمز. وتعرض DeepSeek النموذج deepseek-flash بسعر 0.15–0.30 / 0.60–1.20 دولار (من خارج الذروة إلى الذروة).',
          '**العتاد:** حجم تنزيل Q4_K_M هو 17 جيجابايت دون ذاكرة السياق، فلا تتسع له بالكامل بطاقة بسعة 16 جيجابايت.',
          '**البيانات:** الاستدلال المحلي يتجنب إرسال البيانات إلى مزود النموذج، لكنه لا يعفيك من التزاماتك الأخرى. هذا ليس استشارة قانونية.',
          '**الطريقة:** اختبر كل نموذج بطلباتك قبل أن تسند إليه عملاً فعلياً.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: 'مشهد LLM المحلي في 2026',
        content: [
          'Qwen 3.6 27B نموذج مفتوح الأوزان من فريق Qwen يضم 27 مليار معامل، وتذكر [بطاقة النموذج](https://huggingface.co/Qwen/Qwen3.6-27B) أنه برخصة Apache 2.0.',
          'Claude Sonnet 5 نموذج عبر الواجهة البرمجية من Anthropic، [أُعلن في 30 يونيو 2026](https://www.anthropic.com/news/claude-sonnet-5). وتتضمن قائمة أسعار Anthropic أيضاً الإصدار الأحدث Claude Sonnet 5.5 بالأسعار الأساسية نفسها. وتعرض [صفحة أسعار DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) النموذجين deepseek-flash وdeepseek-v4-pro، ولم يظهر عند المراجعة نموذج باسم R2.',
          'تقدم Mistral، وهي شركة مقرها فرنسا، نماذج مفتوحة الأوزان وأخرى عبر الواجهة البرمجية يمكن تقييمها أيضاً. واختيار مزود أوروبي لا يجعل النشر ممتثلاً من تلقاء نفسه.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يمكن تشغيل Qwen 3.6 27B على أجهزتك، بينما نقارن Claude Sonnet 5 ونماذج DeepSeek هنا بوصفها واجهات برمجية مدفوعة.',
          },
          {
            type: 'plain-terms',
            text: 'يعمل النموذج المحلي على حاسوبك أو خادمك، فلا يحتاج النموذج نفسه إلى خدمة سحابية. لكن التطبيقات والإضافات وفحص التحديثات والسجلات والنسخ الاحتياطية قد ترسل البيانات أو تحفظها، فراجع الإعداد كله.',
          },
        ],
        columns: [
'النموذج',
'SWE-bench Verified',
'الإعداد المحلي',
'الإدخال / مليون',
'الإخراج / مليون',
'معالجة البيانات'],
        rows: [
{ 'النموذج': 'Qwen 3.6 27B (محلي)', 'SWE-bench Verified': '77.2% (المطوّر)', 'الإعداد المحلي': 'تنزيل 17 جيجابايت', 'الإدخال / مليون': 'بلا رسوم API', 'الإخراج / مليون': 'بلا رسوم API', 'معالجة البيانات': 'جهازك' },
{ 'النموذج': 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'غير مذكور فيما راجعناه', 'الإعداد المحلي': 'لا شيء', 'الإدخال / مليون': '$2', 'الإخراج / مليون': '$10', 'معالجة البيانات': 'عالمي (افتراضي) أو أمريكا' },
{ 'النموذج': 'deepseek-flash (API)', 'SWE-bench Verified': 'غير مذكور فيما راجعناه', 'الإعداد المحلي': 'لا شيء', 'الإدخال / مليون': '$0.15–0.30', 'الإخراج / مليون': '$0.60–1.20', 'معالجة البيانات': 'الصين (حسب السياسة)' },
{ 'النموذج': 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'غير مذكور فيما راجعناه', 'الإعداد المحلي': 'لا شيء', 'الإدخال / مليون': '$0.66–1.32', 'الإخراج / مليون': '$1.98–3.96', 'معالجة البيانات': 'الصين (حسب السياسة)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'لمحة عن المعايير',
        content: 'الأرقام أدناه من [بطاقة Qwen 3.6 27B](https://huggingface.co/Qwen/Qwen3.6-27B) وهي معلنة من المطوّر، ولم تُعِد PromptQuorum إنتاجها. ولا تذكر صفحة إعلان Claude Sonnet 5 نتيجة SWE-bench، ولم نراجع أي اختبار لـ DeepSeek لهذه الصفحة.',
        rows: [
          {
            'الاختبار': 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': 'لم تتم المقارنة',
            DeepSeek: 'لم تتم المقارنة',
          },
          {
            'الاختبار': 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': 'لم تتم المقارنة',
            DeepSeek: 'لم تتم المقارنة',
          },
          {
            'الاختبار': 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': 'لم تتم المقارنة',
            DeepSeek: 'لم تتم المقارنة',
          },
          {
            'الاختبار': 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': 'لم تتم المقارنة',
            DeepSeek: 'لم تتم المقارنة',
          },
        ],
        columns: ['الاختبار', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'لا تصح المقارنة المباشرة بين درجات من إعدادات اختبار مختلفة.',
        callouts: [
          {
            type: 'tip',
            text: 'أنشئ مجموعة اختبار صغيرة من مهامك، وشغّلها على كل نموذج، ثم قارن الأخطاء والسرعة والكلفة.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'واقع الأجهزة',
        content: [
          'حجم تنزيل qwen3.6:27b Q4_K_M في [مكتبة Ollama](https://ollama.com/library/qwen3.6/tags) هو 17 جيجابايت، ويحتاج السياق إلى ذاكرة إضافية أثناء التشغيل. بطاقة بسعة 24 جيجابايت أو جهاز Mac بذاكرة موحدة كافية يترك مجالاً، أما بطاقة 16 جيجابايت فلا تتسع للنموذج كله، والجزء الذي يعمل من ذاكرة النظام يكون أبطأ.',
          'لم نقِس السرعة. وبحسب قاعدة تقديرية، وهي 60–80% من عرض نطاق الذاكرة مقسوماً على حجم ملف النموذج، تكون النتيجة نحو 33–44 رمزاً في الثانية على RTX 3090 ‏(936 GB/s) ونحو 11–14 على Mac mini M5 Pro ‏(307 GB/s). قد تختلف النتائج الفعلية.',
        ],
        items: [
          'RTX 3090 أو RTX 4090 ‏(24 جيجابايت): يتسع للتنزيل مع مجال محدود للسياق الطويل',
          'بطاقات 16 جيجابايت: لا تكفي للنموذج كاملاً',
          'Mac mini M6 بذاكرة 32 جيجابايت (من 1,299 دولاراً؛ والطراز الأساسي بسعر 899 دولاراً بذاكرة 16)',
          'Mac mini M5 Pro: ‏24 جيجابايت من 1,699 دولاراً، و64 جيجابايت من 2,699 دولاراً',
          'Mac Studio M5 Max أو M5 Ultra: ذاكرة أكبر لنماذج أكبر',
          'هذه أسعار القائمة في الولايات المتحدة وتختلف بين الدول',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'حدد طول السياق صراحةً (num_ctx في Ollama). قد تكون القيمة الافتراضية قصيرة جداً للبرمجة، والسياق الأطول يستهلك ذاكرة أكبر.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'GDPR وولاية الاتحاد الأوروبي',
        content: [
          'يضع [الفصل الخامس من GDPR بدءاً من المادة 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj) شروطاً لنقل البيانات الشخصية خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية. وتشمل [قائمة قرارات الملاءمة](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) المؤسسات التجارية الأمريكية المشاركة في إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة فقط، ولا تشمل الصين. وبغياب قرار ملاءمة يلزم أساس آخر، مثل الضمانات المناسبة، مع تقييم خاص. وقد تفرض قوانين حماية البيانات في دول الخليج وغيرها شروطاً خاصة بها.',
          'تذكر [صفحة إقامة البيانات](https://platform.claude.com/docs/en/manage-claude/data-residency) لدى Anthropic أن الاستدلال في واجهتها الخاصة عالمي أو في الولايات المتحدة فقط، مع تخزين مساحة العمل في الولايات المتحدة، دون ذكر خيار أوروبي. وللمنصات الأخرى شروطها الإقليمية. وتقول [سياسة خصوصية DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) ‏(10 فبراير 2026) إنها تعالج البيانات الشخصية وتخزنها في الصين. ولا تذكر السياسة الواجهة البرمجية بالاسم، فراجع شروطها التي تنطبق عليك.',
          'قد يغنيك تشغيل Qwen محلياً عن إرسال الطلبات إلى مزود نماذج. لكن ذلك لا يكفي وحده للامتثال: ما زلت تحتاج، ضمن أمور أخرى، إلى أساس قانوني وتدابير أمنية وقواعد للاحتفاظ، وإلى تقييم أثر حيث يلزم. وانطباق قانون الذكاء الاصطناعي الأوروبي يعتمد على دورك وحالة الاستخدام، لا على مكان التشغيل وحده. هذه معلومات عامة وليست استشارة قانونية؛ استشر مسؤول حماية البيانات أو محامياً.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'قد يلغي الاستدلال المحلي عملية نقل للبيانات، لكنه لا يجعل النظام ممتثلاً بمفرده.',
          },
          {
            type: 'plain-terms',
            text: 'إذا احتوت طلباتك على أسماء أو عناوين بريد أو بيانات شخصية أخرى وأرسلتها إلى خدمة ذكاء اصطناعي عبر الإنترنت، فتحقق من المتلقي ومكان المعالجة والأساس القانوني. هذا ليس استشارة قانونية.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'التكلفة لكل 1M token',
        content: 'أسعار القائمة لكل مليون رمز، روجعت عند آخر تحديث: [أسعار Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) و[أسعار DeepSeek](https://api-docs.deepseek.com/quick_start/pricing). تمتد نطاقات DeepSeek من خارج الذروة إلى الذروة، للإدخال غير المخزن مؤقتاً.',
        rows: [
          {
            'النموذج': 'deepseek-flash',
            'الإدخال ($/مليون)': '$0.15–0.30',
            'الإخراج ($/مليون)': '$0.60–1.20',
            '300 مليون إدخال': '$45–90',
            'فحص البيانات (EU)': 'لا قرار ملاءمة (الصين)',
          },
          {
            'النموذج': 'deepseek-v4-pro',
            'الإدخال ($/مليون)': '$0.66–1.32',
            'الإخراج ($/مليون)': '$1.98–3.96',
            '300 مليون إدخال': '$198–396',
            'فحص البيانات (EU)': 'لا قرار ملاءمة (الصين)',
          },
          {
            'النموذج': 'Claude Sonnet 5',
            'الإدخال ($/مليون)': '$2',
            'الإخراج ($/مليون)': '$10',
            '300 مليون إدخال': '$600',
            'فحص البيانات (EU)': 'تحقق من الأساس والمنطقة',
          },
          {
            'النموذج': 'Qwen 3.6 27B (محلي)',
            'الإدخال ($/مليون)': 'بلا رسوم API',
            'الإخراج ($/مليون)': 'بلا رسوم API',
            '300 مليون إدخال': 'العتاد والكهرباء',
            'فحص البيانات (EU)': 'الالتزامات قائمة',
          },
        ],
        columns: [
          'النموذج',
          'الإدخال ($/مليون)',
          'الإخراج ($/مليون)',
          '300 مليون إدخال',
          'فحص البيانات (EU)',
        ],
        tableFormat: true,
        note: 'يحسب عمود 300 مليون رموز الإدخال فقط، دون خصومات التخزين المؤقت أو الدفعات أو الضرائب أو أسعار الصرف.',
        items: [
          '**نقطة التعادل:** اقسم كلفة العتاد على (فاتورة الواجهة الشهرية ناقص الكهرباء والصيانة الشهرية). استخدم عروض أسعارك، فالنتيجة تتغير كثيراً بحسب الاستخدام.',
          '**تحقق من الإنتاجية أولاً:** بسرعة تقديرية قدرها 14 رمزاً في الثانية، ينتج جهاز واحد نحو 36 مليون رمز خلال 30 يوماً من العمل المتواصل. وقد تتطلب الأحمال الكبيرة عتاداً أكثر.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'مشكلة طبقة التوزيع',
        content: [
          'ليس على نموذج واحد أن يتولى كل المهام. يمكن لطبقة توجيه أن توزع الطلبات وفق قواعدك: حساسية البيانات أولاً، ثم نوع المهمة والميزانية.',
          'المثال التالي إعداد توضيحي زائف، وليس صيغة ملفات PromptQuorum أو أي منتج آخر. ترسل PromptQuorum الطلب نفسه إلى عدة نماذج لتقارن إجاباتها.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'امنع التحويل الاحتياطي إلى السحابة للبيانات التي يجب ألا تغادر أنظمتك، فالتحويل الصامت يكسر هذه القاعدة.',
          'لا تعتمد على الكلمات المفتاحية وحدها لكشف البيانات الشخصية، فقد يفوّت التصنيف حالات.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ابدأ بقواعد قليلة وواضحة، وسجّل النموذج الذي عالج كل مهمة، وراجع الجودة والكلفة بانتظام.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: [
          'لا نعلن فائزاً عاماً، لأن المصادر التي راجعناها لا تقدم اختباراً متماثلاً للثلاثة.',
          'فكّر في Qwen 3.6 27B محلياً إذا أردت الأوزان على أجهزتك وكان بإمكانك تشغيل نموذج بحجم 17 جيجابايت. وفكّر في Claude Sonnet 5 إذا أردت نموذجاً مستضافاً دون عتاد محلي. وفكّر في واجهة DeepSeek للمهام التي تقبل فيها سعرها وشروطها ومكان المعالجة.',
          'عند التعامل مع بيانات شخصية أو سرية، احسم المسائل القانونية والتعاقدية قبل استخدام أي خيار، بما فيه المحلي. هذا ليس استشارة قانونية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[كيفية تشغيل Qwen 3 محليًا — دليل إعداد كامل 2026](/ar/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder مقابل DeepSeek مقابل Mistral: معيار الكود المحلي 2026](/ar/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[بيان خصوصية نموذج LLM المحلي 2026](/ar/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[أفضل نماذج LLM المحلية للكود 2026](/ar/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Qwen 3.6 27B أفضل من Claude Sonnet 5؟',
            a: 'لا يمكن لهذه الصفحة الجزم. تذكر بطاقة النموذج 77.2% في SWE-bench Verified، ولا يعرض إعلان Anthropic أي نتيجة SWE-bench. اختبر الاثنين على مهامك.',
          },
          {
            q: 'هل أستطيع استخدام واجهة DeepSeek مع بيانات شخصية من الاتحاد الأوروبي؟',
            a: 'ليس دون تحقق مسبق. تحدد سياسة الخصوصية الصين مكاناً للمعالجة، ولا يوجد قرار ملاءمة أوروبي للصين. ستحتاج إلى أساس نقل صالح وتقييم واستيفاء متطلبات GDPR الأخرى. استشر مسؤول حماية البيانات أو محامياً؛ هذا ليس استشارة قانونية.',
          },
          {
            q: 'ما العتاد اللازم لتشغيل Qwen 3.6 27B؟',
            a: 'حجم تنزيل Q4_K_M هو 17 جيجابايت دون السياق. تعد بطاقة 24 جيجابايت أو جهاز Mac بذاكرة موحدة 32 جيجابايت أو أكثر بداية عملية، ولا تتسع بطاقة 16 جيجابايت للنموذج كاملاً.',
          },
          {
            q: 'كيف أوزع العمل بين النماذج المحلية والسحابية؟',
            a: 'حدد قواعد في تطبيقك: حساسية البيانات أولاً، ثم نوع المهمة والميزانية. قرر ما يمكن تحويله إلى السحابة وسجّل كل قرار.',
          },
          {
            q: 'ما رخصة Qwen 3.6 27B؟',
            a: 'تذكر بطاقته على Hugging Face رخصة Apache 2.0. قد تختلف شروط نماذج Qwen الأخرى، فراجع كل بطاقة قبل الاستخدام التجاري.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ar/local-llms/qwen-vs-claude-vs-deepseek-local-2026',
      inLanguage: 'ar',
      headline: 'Qwen 3.6 مقابل Claude Sonnet 5 مقابل واجهة DeepSeek: محلي أم سحابي في 2026',
      description: 'مقارنة تشغيل Qwen 3.6 27B محلياً مع Claude Sonnet 5 وواجهة DeepSeek: اختبارات معلنة من المطوّر، حجم 17 جيجابايت، الأسعار ومكان معالجة البيانات في 2026.',
      author: { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      datePublished: '2026-05-16',
      dateModified: '2026-12-13',
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', 'name': 'Qwen 3.6 27B' },
        { '@type': 'Thing', 'name': 'Claude Sonnet 5' },
        { '@type': 'Thing', 'name': 'DeepSeek' },
        { '@type': 'Thing', 'name': 'LLM محلي' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', 'name': 'Ollama' },
        { '@type': 'SoftwareApplication', 'name': 'Qwen' },
        { '@type': 'SoftwareApplication', 'name': 'Claude' },
        { '@type': 'SoftwareApplication', 'name': 'DeepSeek' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.article-intro', '.key-takeaways'],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-pt.webp',
    title: 'Qwen 3.6 vs Claude Sonnet 5 vs API DeepSeek: local ou nuvem em 2026',
    seoTitle: 'Qwen 3.6, Claude Sonnet 5 e API DeepSeek: comparação 2026',
    intro: 'O Qwen 3.6 27B é um modelo de pesos abertos que pode rodar no seu próprio hardware. O Claude Sonnet 5 e os modelos DeepSeek são analisados aqui pelas APIs pagas. Esta página compara o que as fontes primárias consultadas informam sobre benchmarks, hardware, preços e local de tratamento na última atualização.',
    metaDescription: 'Qwen 3.6 27B local x Claude Sonnet 5 e API DeepSeek: benchmarks do fabricante, modelo de 17 GB, preços de API e local de tratamento dos dados (2026).',
    publishDate: '2026-05-16',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores e equipes que escolhem entre modelos locais e em nuvem para produção',
    primaryTerm: 'Qwen vs Claude vs DeepSeek local 2026',
    leadAnswerBlock: '**Escolha conforme suas exigências. O Qwen 3.6 27B roda no seu hardware (download Q4_K_M de 17 GB, Apache 2.0). O Claude Sonnet 5 custa US$ 2 de entrada e US$ 10 de saída por milhão de tokens. A DeepSeek lista o deepseek-flash a US$ 0.15–0.30 de entrada; sua política de privacidade aponta a China como local de tratamento. Rodar localmente não basta para que o seu tratamento esteja em conformidade com a LGPD ou o GDPR.**',
    quickAnswerTop: {
      pt: {
        question: 'Qwen 3.6 27B, Claude Sonnet 5 ou API DeepSeek: qual usar em 2026?',
        answer: 'Depende dos dados, do orçamento e do hardware. O Qwen 3.6 27B pode rodar na sua máquina sem tarifa de API por token, mas você paga hardware, energia e manutenção. O Claude Sonnet 5 dispensa hardware local (US$ 2 / US$ 10 por milhão de tokens). A API DeepSeek tem preço de tabela menor, mas a política de privacidade aponta a China como local de tratamento. Teste os candidatos nas suas tarefas.',
        bullets: [
          'Qwen 3.6 27B: download Q4_K_M de 17 GB; 77.2% no SWE-bench Verified (fabricante)',
          'Claude Sonnet 5: US$ 2 entrada / US$ 10 saída por milhão, sem hardware local',
          'DeepSeek: deepseek-flash US$ 0.15–0.30 entrada / US$ 0.60–1.20 saída por milhão',
          'O processamento local sozinho não garante conformidade com a LGPD ou o GDPR',
          'Não testamos esses modelos; não há pontuação comparável direta',
        ],
        updatedDate: '2026-11',
      },
    },
    ctaText: 'Quer comparar respostas de vários modelos lado a lado?',
    toc: [
      { label: 'Principais conclusões', anchor: '#key-takeaways' },
      { label: 'Panorama de LLM local em 2026', anchor: '#landscape-2026' },
      { label: 'Resumo de benchmarks', anchor: '#benchmark-snapshot' },
      { label: 'Realidade do hardware', anchor: '#hardware-reality' },
      { label: 'LGPD, GDPR e jurisdição', anchor: '#gdpr-eu' },
      { label: 'Custo por 1M de tokens', anchor: '#cost-comparison' },
      { label: 'O problema da camada de despacho', anchor: '#dispatch-layer' },
      { label: 'Veredicto', anchor: '#verdict' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Benchmarks:** a ficha do modelo informa 77.2% no SWE-bench Verified para o Qwen 3.6 27B. As páginas consultadas sobre Claude e DeepSeek não trazem valor equivalente, por isso não há ranking aqui.',
          '**Preços:** o Claude Sonnet 5 custa US$ 2 de entrada / US$ 10 de saída por milhão de tokens. A DeepSeek lista o deepseek-flash a US$ 0.15–0.30 / 0.60–1.20 (fora de pico a pico).',
          '**Hardware:** o download Q4_K_M tem 17 GB, sem contar o contexto; uma placa de 16 GB não comporta o modelo inteiro.',
          '**Dados:** a inferência local evita enviar dados a um provedor de modelo, mas não resolve as demais obrigações legais. Isto não é aconselhamento jurídico.',
          '**Método:** teste cada modelo com os seus prompts antes de lhe dar trabalho real.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: 'Panorama de LLM local em 2026',
        content: [
          'O Qwen 3.6 27B é um modelo de pesos abertos com 27 bilhões de parâmetros da equipe Qwen, com licença Apache 2.0 segundo a [ficha do modelo](https://huggingface.co/Qwen/Qwen3.6-27B).',
          'O Claude Sonnet 5 é um modelo por API da Anthropic, [anunciado em 30 de junho de 2026](https://www.anthropic.com/news/claude-sonnet-5). A tabela da Anthropic mostra também o mais novo Claude Sonnet 5.5 com os mesmos preços-base. A [página de preços da DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) lista deepseek-flash e deepseek-v4-pro; nenhum modelo chamado R2 aparecia na verificação.',
          'A Mistral, empresa sediada na França, oferece modelos de pesos abertos e via API que também podem ser avaliados. Um fornecedor europeu, por si só, não torna uma implantação conforme.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Qwen 3.6 27B pode rodar no seu hardware; o Claude Sonnet 5 e os modelos DeepSeek são comparados aqui como APIs pagas.',
          },
          {
            type: 'plain-terms',
            text: 'Um LLM local roda no seu computador ou servidor, então o próprio modelo não precisa de serviço em nuvem. Apps, plugins, verificações de atualização, registros e backups ainda podem enviar ou guardar dados. Revise todo o ambiente.',
          },
        ],
        columns: [
'Modelo',
'SWE-bench Verified',
'Setup local',
'Entrada / 1M',
'Saída / 1M',
'Tratamento de dados'],
        rows: [
{ Modelo: 'Qwen 3.6 27B (local)', 'SWE-bench Verified': '77.2% (fabricante)', 'Setup local': 'Download de 17 GB', 'Entrada / 1M': 'Sem tarifa de API', 'Saída / 1M': 'Sem tarifa de API', 'Tratamento de dados': 'Sua própria máquina' },
{ Modelo: 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'Não consta no que vimos', 'Setup local': 'Nenhum', 'Entrada / 1M': '$2', 'Saída / 1M': '$10', 'Tratamento de dados': 'Global (padrão) ou EUA' },
{ Modelo: 'deepseek-flash (API)', 'SWE-bench Verified': 'Não consta no que vimos', 'Setup local': 'Nenhum', 'Entrada / 1M': '$0.15–0.30', 'Saída / 1M': '$0.60–1.20', 'Tratamento de dados': 'China (política)' },
{ Modelo: 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'Não consta no que vimos', 'Setup local': 'Nenhum', 'Entrada / 1M': '$0.66–1.32', 'Saída / 1M': '$1.98–3.96', 'Tratamento de dados': 'China (política)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'Resumo de benchmarks',
        content: 'Os números abaixo vêm da [ficha do Qwen 3.6 27B](https://huggingface.co/Qwen/Qwen3.6-27B) e são informados pelo fabricante. A PromptQuorum não os reproduziu. O anúncio do Claude Sonnet 5 não informa SWE-bench, e nenhum benchmark da DeepSeek foi verificado para esta página.',
        rows: [
          {
            Benchmark: 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': 'Não comparado',
            DeepSeek: 'Não comparado',
          },
          {
            Benchmark: 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': 'Não comparado',
            DeepSeek: 'Não comparado',
          },
          {
            Benchmark: 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': 'Não comparado',
            DeepSeek: 'Não comparado',
          },
          {
            Benchmark: 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': 'Não comparado',
            DeepSeek: 'Não comparado',
          },
        ],
        columns: ['Benchmark', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'Pontuações de metodologias de teste diferentes não são diretamente comparáveis.',
        callouts: [
          {
            type: 'tip',
            text: 'Monte um pequeno conjunto de testes com suas tarefas, rode em cada modelo e compare erros, velocidade e custo.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'Realidade do hardware',
        content: [
          'O download qwen3.6:27b Q4_K_M na [biblioteca do Ollama](https://ollama.com/library/qwen3.6/tags) tem 17 GB, e o contexto exige memória extra. Uma placa de 24 GB ou um Mac com memória unificada suficiente dá folga; uma placa de 16 GB não comporta o modelo inteiro, e a parte na RAM ficaria mais lenta.',
          'A velocidade não foi medida. Nossa regra de estimativa, 60–80% da largura de banda de memória dividida pelo tamanho do arquivo, dá cerca de 33–44 tokens por segundo em uma RTX 3090 (936 GB/s) e cerca de 11–14 em um Mac mini M5 Pro (307 GB/s). Resultados reais podem variar.',
        ],
        items: [
          'RTX 3090 ou RTX 4090 (24 GB): o download de 17 GB cabe, com folga limitada para contexto longo',
          'Placas de 16 GB: insuficientes para o modelo inteiro',
          'Mac mini M6 de 32 GB (a partir de US$ 1.299; o modelo base de US$ 899 tem 16 GB)',
          'Mac mini M5 Pro: 24 GB a partir de US$ 1.699; 64 GB a partir de US$ 2.699',
          'Mac Studio M5 Max ou M5 Ultra: mais memória para modelos maiores',
          'São preços de tabela dos EUA e variam por país',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Defina o tamanho do contexto explicitamente (num_ctx no Ollama). O padrão pode ser curto demais para programação, e um contexto maior usa mais memória.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'LGPD, GDPR e jurisdição',
        content: [
          'O [capítulo V do GDPR, a partir do artigo 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj), impõe condições para transferir dados pessoais para fora da UE/EEE. A [lista de adequação](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) da Comissão inclui empresas dos EUA apenas se participarem do EU-US Data Privacy Framework; a China não está nela. A lista também inclui o Brasil. No Brasil, a LGPD tem regras próprias para transferência internacional.',
          'A [página de residência de dados](https://platform.claude.com/docs/en/manage-claude/data-residency) da Anthropic cita, para a API própria, apenas inferência global ou nos EUA, com armazenamento do workspace nos EUA; não menciona opção na UE. Outras plataformas têm condições regionais próprias. A [política de privacidade da DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (10 de fevereiro de 2026) diz que os dados pessoais são tratados e armazenados na China. Ela não cita a API, então confira os termos de API aplicáveis a você.',
          'Rodar o Qwen localmente pode evitar o envio de prompts a um provedor de modelo. Isso não basta para que o tratamento esteja em conformidade com o GDPR ou a LGPD: continuam necessários, entre outros pontos, uma base legal, medidas de segurança, regras de retenção e, quando exigido, um relatório de impacto. A aplicação da lei europeia de IA depende do seu papel e do caso de uso, não só do local de execução. Informação geral, não é aconselhamento jurídico; consulte o encarregado de dados ou um advogado.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A inferência local pode evitar uma transferência de dados, mas sozinha não torna um sistema conforme à LGPD ou ao GDPR.',
          },
          {
            type: 'plain-terms',
            text: 'Se os seus prompts têm nomes, e-mails ou outros dados pessoais e você os envia a um serviço de IA online, verifique quem recebe, onde são tratados e com qual base legal. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'Custo por 1M de tokens',
        content: 'Preços de tabela por milhão de tokens, verificados para a última atualização: [preços da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) e [preços da DeepSeek](https://api-docs.deepseek.com/quick_start/pricing). As faixas da DeepSeek vão de fora de pico a pico, para entrada sem acerto de cache.',
        rows: [
          {
            Modelo: 'deepseek-flash',
            'Entrada (US$/1M)': '$0.15–0.30',
            'Saída (US$/1M)': '$0.60–1.20',
            '300M de entrada': '$45–90',
            'Checagem UE': 'Sem adequação (China)',
          },
          {
            Modelo: 'deepseek-v4-pro',
            'Entrada (US$/1M)': '$0.66–1.32',
            'Saída (US$/1M)': '$1.98–3.96',
            '300M de entrada': '$198–396',
            'Checagem UE': 'Sem adequação (China)',
          },
          {
            Modelo: 'Claude Sonnet 5',
            'Entrada (US$/1M)': '$2',
            'Saída (US$/1M)': '$10',
            '300M de entrada': '$600',
            'Checagem UE': 'Rever base e região',
          },
          {
            Modelo: 'Qwen 3.6 27B (local)',
            'Entrada (US$/1M)': 'Sem tarifa de API',
            'Saída (US$/1M)': 'Sem tarifa de API',
            '300M de entrada': 'Hardware + energia',
            'Checagem UE': 'Obrigações continuam',
          },
        ],
        columns: ['Modelo', 'Entrada (US$/1M)', 'Saída (US$/1M)', '300M de entrada', 'Checagem UE'],
        tableFormat: true,
        note: 'A coluna de 300M conta só tokens de entrada, sem descontos de cache ou lote, impostos ou câmbio.',
        items: [
          '**Ponto de equilíbrio:** divida o custo do hardware por (fatura mensal de API menos energia e manutenção mensais). Use seus próprios orçamentos; o resultado muda muito com o uso.',
          '**Verifique antes a vazão:** a 14 tokens por segundo estimados, uma máquina gera cerca de 36 milhões de tokens em 30 dias sem parar. Cargas grandes podem exigir mais hardware.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'O problema da camada de despacho',
        content: [
          'Um único modelo não precisa cuidar de tudo. Uma camada de roteamento pode distribuir pedidos conforme suas regras: primeiro a sensibilidade dos dados, depois o tipo de tarefa e o orçamento.',
          'O exemplo abaixo é uma pseudoconfiguração ilustrativa, não o formato de arquivo da PromptQuorum nem de outro produto. A PromptQuorum envia um mesmo prompt a vários modelos para você comparar as respostas.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'Bloqueie o fallback para a nuvem em dados que não podem sair dos seus sistemas; um fallback silencioso quebraria essa regra.',
          'Não detecte dados pessoais só por palavras-chave. Uma classificação pode deixar casos passarem.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Comece com poucas regras claras, registre qual modelo atendeu cada tarefa e revise qualidade e custo regularmente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Não há vencedor geral aqui, porque as fontes consultadas não trazem benchmark comparável para os três.',
          'Considere o Qwen 3.6 27B local se quiser os pesos no seu hardware e puder rodar um modelo de 17 GB. Considere o Claude Sonnet 5 se preferir um modelo hospedado sem hardware local. Considere a API DeepSeek quando preço, termos e local de tratamento forem aceitáveis.',
          'Com dados pessoais ou confidenciais, esclareça as questões legais e contratuais antes de usar qualquer opção, inclusive a local. Isto não é aconselhamento jurídico.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Como executar o Qwen 3 localmente — Guia completo de configuração 2026](/pt/local-llms/run-qwen-locally-guide-2026)',
          '[Manifesto de privacidade de LLM local 2026](/pt/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[Melhores LLMs locais para código 2026](/pt/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Qwen 3.6 27B é melhor que o Claude Sonnet 5?',
            a: 'Esta página não permite afirmar. A ficha informa 77.2% no SWE-bench Verified e o anúncio da Anthropic não traz SWE-bench. Teste os dois nas suas tarefas.',
          },
          {
            q: 'Posso usar a API DeepSeek com dados pessoais?',
            a: 'Não sem verificar antes. A política de privacidade aponta a China como local de tratamento, e a UE não tem decisão de adequação para a China. Seriam necessários um mecanismo válido de transferência, uma avaliação e as demais exigências da lei aplicável (GDPR ou LGPD). Consulte o encarregado de dados ou um advogado; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Que hardware o Qwen 3.6 27B exige?',
            a: 'O download Q4_K_M tem 17 GB sem o contexto. Uma placa de 24 GB ou um Mac com 32 GB de memória unificada ou mais é um ponto de partida prático; uma placa de 16 GB não comporta o modelo inteiro.',
          },
          {
            q: 'Como dividir o trabalho entre modelos locais e em nuvem?',
            a: 'Defina regras na sua aplicação: sensibilidade dos dados, depois tipo de tarefa e orçamento. Decida o que pode ir para a nuvem e registre cada decisão.',
          },
          {
            q: 'Qual é a licença do Qwen 3.6 27B?',
            a: 'A ficha no Hugging Face informa Apache 2.0. Outros modelos Qwen podem ter termos diferentes; confira cada ficha antes do uso comercial.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/pt/local-llms/qwen-vs-claude-vs-deepseek-local-2026',
      inLanguage: 'pt-BR',
      headline: 'Qwen 3.6 vs Claude Sonnet 5 vs API DeepSeek: local ou nuvem em 2026',
      description: 'Qwen 3.6 27B local x Claude Sonnet 5 e API DeepSeek: benchmarks do fabricante, modelo de 17 GB, preços de API e local de tratamento dos dados (2026).',
      author: { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      datePublished: '2026-05-16',
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.article-intro', '.key-takeaways'],
      },
    },
    dateModified: '2026-12-13',
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-de.webp',
    title: 'Qwen 3.6 vs. Claude Sonnet 5 vs. DeepSeek-API: lokal oder Cloud 2026',
    seoTitle: 'Qwen 3.6, Claude Sonnet 5, DeepSeek-API im Vergleich 2026',
    intro: 'Qwen 3.6 27B ist ein Open-Weight-Modell, das auf eigener Hardware laufen kann. Claude Sonnet 5 und die DeepSeek-Modelle werden hier über ihre kostenpflichtigen APIs betrachtet. Diese Seite vergleicht, was die geprüften Primärquellen zu Benchmarks, Hardware, API-Preisen und Verarbeitungsort angeben (Stand der letzten Aktualisierung).',
    metaDescription: 'Qwen 3.6 27B lokal vs. Claude Sonnet 5 und DeepSeek-API: Herstellerangaben zu Benchmarks, 17 GB Modellgröße, API-Preise und Verarbeitungsort, Stand 2026.',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Entwickler und EU-Teams, die für produktive Abläufe zwischen lokalen und Cloud-Modellen wählen',
    primaryTerm: 'Qwen vs Claude vs DeepSeek lokal 2026',
    leadAnswerBlock: '**Entscheiden Sie nach Ihren Anforderungen. Qwen 3.6 27B läuft auf eigener Hardware (17 GB Q4_K_M-Download, Apache 2.0). Claude Sonnet 5 kostet 2 $ je Million Eingabe- und 10 $ je Million Ausgabetoken. DeepSeek führt deepseek-flash mit 0,15–0,30 $ Eingabe; die Datenschutzerklärung nennt China als Verarbeitungsort. Lokaler Betrieb allein macht Ihre Verarbeitung nicht DSGVO-konform.**',
    ctaText: 'Antworten mehrerer Modelle nebeneinander vergleichen?',
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Lokale KI-Landschaft 2026', anchor: '#landscape-2026' },
      { label: 'Benchmark-Übersicht', anchor: '#benchmark-snapshot' },
      { label: 'Hardware-Realität', anchor: '#hardware-reality' },
      { label: 'DSGVO und EU-Jurisdiktion', anchor: '#gdpr-eu' },
      { label: 'Kosten pro 1M Token', anchor: '#cost-comparison' },
      { label: 'Das Dispatch-Layer-Problem', anchor: '#dispatch-layer' },
      { label: 'Fazit', anchor: '#verdict' },
      { label: 'Weiterführende Ressourcen', anchor: '#related-reading' },
      { label: 'Häufig gestellte Fragen', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Benchmarks:** Die Modellkarte nennt für Qwen 3.6 27B 77,2 % SWE-bench Verified. Die geprüften Seiten zu Claude und DeepSeek zeigen keinen passenden Wert, daher gibt es hier keine Rangliste.',
          '**API-Preise:** Claude Sonnet 5 kostet 2 $ Eingabe / 10 $ Ausgabe je Million Token. DeepSeek nennt für deepseek-flash 0,15–0,30 $ / 0,60–1,20 $ (Neben- bis Hauptzeit).',
          '**Hardware:** Der Q4_K_M-Download hat 17 GB, ohne Kontextspeicher. Eine 16-GB-Grafikkarte fasst ihn nicht vollständig.',
          '**Datenschutz:** Lokale Inferenz vermeidet die Übermittlung an einen Modellanbieter. Ihre übrigen DSGVO-Pflichten sind damit nicht erledigt. Keine Rechtsberatung.',
          '**Vorgehen:** Prüfen Sie jedes Modell mit eigenen Prompts, bevor Sie echte Aufgaben dorthin leiten.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: 'Lokale KI-Landschaft 2026',
        content: [
          'Qwen 3.6 27B ist ein Open-Weight-Modell des Qwen-Teams mit 27 Milliarden Parametern. Laut [Modellkarte](https://huggingface.co/Qwen/Qwen3.6-27B) steht es unter Apache 2.0.',
          'Claude Sonnet 5 ist ein API-Modell von Anthropic, [vorgestellt am 30. Juni 2026](https://www.anthropic.com/news/claude-sonnet-5). Die Preisliste von Anthropic führt auch das neuere Claude Sonnet 5.5 mit denselben Basispreisen. Die [Preisseite von DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) listet deepseek-flash und deepseek-v4-pro; ein Modell namens R2 war bei der Prüfung nicht aufgeführt.',
          'Mistral, ein Unternehmen mit Sitz in Frankreich, bietet Open-Weight- und API-Modelle an, die EU-Teams ebenfalls prüfen können. Ein europäischer Anbieter allein macht einen Einsatz noch nicht rechtskonform.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B kann auf eigener Hardware laufen, Claude Sonnet 5 und die DeepSeek-Modelle werden hier als kostenpflichtige APIs verglichen.',
          },
          {
            type: 'plain-terms',
            text: 'Ein lokales LLM läuft auf Ihrem eigenen Rechner oder Server, das Modell selbst braucht also keinen Cloud-Dienst. Apps, Plugins, Update-Prüfungen, Protokolle und Backups können trotzdem Daten senden oder speichern. Prüfen Sie das gesamte Setup.',
          },
        ],
        columns: [
'Modell',
'SWE-bench Verified',
'Lokales Setup',
'Eingabe / 1 Mio.',
'Ausgabe / 1 Mio.',
'Datenverarbeitung'],
        rows: [
{ Modell: 'Qwen 3.6 27B (lokal)', 'SWE-bench Verified': '77,2 % (Hersteller)', 'Lokales Setup': '17 GB Download', 'Eingabe / 1 Mio.': 'Keine API-Gebühr', 'Ausgabe / 1 Mio.': 'Keine API-Gebühr', Datenverarbeitung: 'Eigener Rechner' },
{ Modell: 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'Nicht auf geprüften Seiten', 'Lokales Setup': 'Keines', 'Eingabe / 1 Mio.': '$2', 'Ausgabe / 1 Mio.': '$10', Datenverarbeitung: 'Global (Standard) oder USA' },
{ Modell: 'deepseek-flash (API)', 'SWE-bench Verified': 'Nicht auf geprüften Seiten', 'Lokales Setup': 'Keines', 'Eingabe / 1 Mio.': '$0,15–0,30', 'Ausgabe / 1 Mio.': '$0,60–1,20', Datenverarbeitung: 'China (Datenschutzerkl.)' },
{ Modell: 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'Nicht auf geprüften Seiten', 'Lokales Setup': 'Keines', 'Eingabe / 1 Mio.': '$0,66–1,32', 'Ausgabe / 1 Mio.': '$1,98–3,96', Datenverarbeitung: 'China (Datenschutzerkl.)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'Benchmark-Übersicht',
        content: 'Die folgenden Werte stammen aus der [Modellkarte von Qwen 3.6 27B](https://huggingface.co/Qwen/Qwen3.6-27B) und sind Herstellerangaben. PromptQuorum hat sie nicht nachgestellt. Die Ankündigung von Claude Sonnet 5 nennt keinen SWE-bench-Wert; DeepSeek-Benchmarks wurden für diese Seite nicht geprüft.',
        rows: [
          {
            Benchmark: 'SWE-bench Verified',
            'Qwen 3.6 27B': '77,2%',
            'Claude Sonnet 5': 'Nicht verglichen',
            DeepSeek: 'Nicht verglichen',
          },
          {
            Benchmark: 'SWE-bench Pro',
            'Qwen 3.6 27B': '53,5%',
            'Claude Sonnet 5': 'Nicht verglichen',
            DeepSeek: 'Nicht verglichen',
          },
          {
            Benchmark: 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83,9%',
            'Claude Sonnet 5': 'Nicht verglichen',
            DeepSeek: 'Nicht verglichen',
          },
          {
            Benchmark: 'GPQA Diamond',
            'Qwen 3.6 27B': '87,8%',
            'Claude Sonnet 5': 'Nicht verglichen',
            DeepSeek: 'Nicht verglichen',
          },
        ],
        columns: ['Benchmark', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'Werte aus unterschiedlichen Testaufbauten sind nicht direkt vergleichbar.',
        callouts: [
          {
            type: 'tip',
            text: 'Erstellen Sie eine kleine Testsammlung aus eigenen Aufgaben, lassen Sie jedes Modell darauf laufen und vergleichen Sie Fehlerquote, Tempo und Kosten.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'Hardware-Realität',
        content: [
          'Der Download qwen3.6:27b Q4_K_M in der [Ollama-Bibliothek](https://ollama.com/library/qwen3.6/tags) ist 17 GB groß, im Betrieb kommt Speicher für den Kontext hinzu. Eine 24-GB-Grafikkarte oder ein Mac mit genügend Unified Memory bietet Platz. Eine 16-GB-Karte fasst das Modell nicht ganz; ein Teil liefe dann langsamer aus dem Arbeitsspeicher.',
          'Die Geschwindigkeit wurde nicht gemessen. Unsere Faustformel schätzt 60–80 % der Speicherbandbreite geteilt durch die Modelldateigröße: etwa 33–44 Token pro Sekunde auf einer RTX 3090 (936 GB/s) und etwa 11–14 auf einem Mac mini M5 Pro (307 GB/s). Reale Werte können abweichen.',
        ],
        items: [
          'RTX 3090 oder RTX 4090 (24 GB): Der 17-GB-Download passt, für langen Kontext bleibt begrenzt Platz',
          '16-GB-Grafikkarten: nicht genug für das ganze Modell',
          'Mac mini M6 mit 32 GB (ab 1.299 $; das Basismodell für 899 $ hat 16 GB)',
          'Mac mini M5 Pro: 24 GB ab 1.699 $; 64 GB ab 2.699 $',
          'Mac Studio M5 Max oder M5 Ultra: mehr Speicher für größere Modelle',
          'Die Preise sind US-Listenpreise und weichen je nach Land ab',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Legen Sie die Kontextlänge ausdrücklich fest (num_ctx in Ollama). Der Standardwert kann für Programmieraufgaben zu klein sein, und längerer Kontext braucht mehr Speicher.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'DSGVO und EU-Jurisdiktion',
        content: [
          '[Kapitel V der DSGVO ab Artikel 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj) regelt, unter welchen Bedingungen personenbezogene Daten aus der EU bzw. dem EWR übermittelt werden dürfen. Die [Angemessenheitsliste](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) der Kommission erfasst US-Unternehmen nur, wenn sie am EU-US Data Privacy Framework teilnehmen; China steht nicht darauf. Ohne Angemessenheitsbeschluss braucht eine Übermittlung eine andere Grundlage, etwa geeignete Garantien, samt eigener Prüfung.',
          'Die [Seite zur Datenresidenz](https://platform.claude.com/docs/en/manage-claude/data-residency) von Anthropic nennt für die eigene API nur globale und US-Inferenz sowie Workspace-Speicherung in den USA; eine EU-Option ist dort nicht aufgeführt. Andere Plattformen haben eigene Regionalbedingungen. Laut [Datenschutzerklärung von DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (10. Februar 2026) werden personenbezogene Daten in China verarbeitet und gespeichert. Die Erklärung nennt die API nicht ausdrücklich; prüfen Sie die für Sie geltenden API-Bedingungen.',
          'Qwen lokal zu betreiben kann vermeiden, dass Prompts an einen Modellanbieter gehen. Das allein macht Ihre Verarbeitung nicht DSGVO-konform: Sie brauchen unter anderem weiterhin eine Rechtsgrundlage, Sicherheitsmaßnahmen, Löschregeln und gegebenenfalls eine Datenschutz-Folgenabschätzung. Ob die EU-KI-Verordnung greift, hängt von Ihrer Rolle und dem Anwendungsfall ab, nicht nur vom Betriebsort. Dies sind allgemeine Informationen, keine Rechtsberatung; wenden Sie sich an Datenschutzbeauftragte oder eine Anwaltskanzlei.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Lokale Inferenz kann eine Datenübermittlung vermeiden, macht ein System aber nicht allein dadurch DSGVO-konform.',
          },
          {
            type: 'plain-terms',
            text: 'Wenn Ihre Prompts Namen, E-Mail-Adressen oder andere personenbezogene Daten enthalten und Sie sie an einen Online-KI-Dienst senden, klären Sie Empfänger, Verarbeitungsort und Rechtsgrundlage. Keine Rechtsberatung.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'Kosten pro 1M Token',
        content: 'Listenpreise je Million Token, geprüft zur letzten Aktualisierung: [Anthropic-Preise](https://platform.claude.com/docs/en/about-claude/pricing) und [DeepSeek-Preise](https://api-docs.deepseek.com/quick_start/pricing). Die DeepSeek-Spannen reichen von der Neben- zur Hauptzeit, für Eingaben ohne Cache-Treffer.',
        rows: [
          {
            Modell: 'deepseek-flash',
            'Eingabe ($/1 Mio.)': '$0,15–0,30',
            'Ausgabe ($/1 Mio.)': '$0,60–1,20',
            '300 Mio. Eingabe': '$45–90',
            'EU-Datenprüfung': 'Kein Angemessenheitsbeschl.',
          },
          {
            Modell: 'deepseek-v4-pro',
            'Eingabe ($/1 Mio.)': '$0,66–1,32',
            'Ausgabe ($/1 Mio.)': '$1,98–3,96',
            '300 Mio. Eingabe': '$198–396',
            'EU-Datenprüfung': 'Kein Angemessenheitsbeschl.',
          },
          {
            Modell: 'Claude Sonnet 5',
            'Eingabe ($/1 Mio.)': '$2',
            'Ausgabe ($/1 Mio.)': '$10',
            '300 Mio. Eingabe': '$600',
            'EU-Datenprüfung': 'Grundlage + Region prüfen',
          },
          {
            Modell: 'Qwen 3.6 27B (lokal)',
            'Eingabe ($/1 Mio.)': 'Keine API-Gebühr',
            'Ausgabe ($/1 Mio.)': 'Keine API-Gebühr',
            '300 Mio. Eingabe': 'Hardware + Strom',
            'EU-Datenprüfung': 'DSGVO-Pflichten bleiben',
          },
        ],
        columns: [
          'Modell',
          'Eingabe ($/1 Mio.)',
          'Ausgabe ($/1 Mio.)',
          '300 Mio. Eingabe',
          'EU-Datenprüfung',
        ],
        tableFormat: true,
        note: 'Die 300-Mio.-Spalte zählt nur Eingabetoken, ohne Caching- oder Batch-Rabatte, Steuern oder Wechselkurse.',
        items: [
          '**Amortisation:** Teilen Sie die Hardwarekosten durch (monatliche API-Rechnung minus monatlichen Strom und Pflege). Nutzen Sie eigene Angebote; das Ergebnis hängt stark von der Nutzung ab.',
          '**Zuerst den Durchsatz prüfen:** Bei geschätzt 14 Token pro Sekunde erzeugt ein Rechner in 30 Tagen Dauerbetrieb rund 36 Millionen Ausgabetoken. Große Lasten können mehr Hardware erfordern.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'Das Dispatch-Layer-Problem',
        content: [
          'Nicht ein einziges Modell muss jede Aufgabe übernehmen. Eine Routing-Schicht kann Anfragen nach eigenen Regeln verteilen, etwa zuerst nach Datensensibilität, dann nach Aufgabentyp und Budget.',
          'Das folgende Beispiel ist eine illustrative Pseudo-Konfiguration, nicht das Dateiformat von PromptQuorum oder eines anderen Produkts. PromptQuorum sendet einen Prompt an mehrere Modelle, damit Sie die Antworten vergleichen können.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'Sperren Sie den Cloud-Fallback für Daten, die Ihre Systeme nicht verlassen dürfen; ein stiller Fallback würde diese Regel brechen.',
          'Erkennen Sie personenbezogene Daten nicht nur an Schlüsselwörtern. Eine Klassifizierung kann Fälle übersehen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Beginnen Sie mit wenigen klaren Regeln, protokollieren Sie das jeweils genutzte Modell und prüfen Sie Qualität und Kosten regelmäßig.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Einen Gesamtsieger gibt es hier nicht, weil die geprüften Quellen keinen vergleichbaren Benchmark für alle drei liefern.',
          'Lokales Qwen 3.6 27B kommt in Betracht, wenn Sie die Gewichte auf eigener Hardware wollen und ein 17-GB-Modell betreiben können. Claude Sonnet 5, wenn Sie ein gehostetes Modell ohne lokale Hardware wünschen. Die DeepSeek-API für Aufgaben, bei denen Preis, Bedingungen und Verarbeitungsort akzeptabel sind.',
          'Bei personenbezogenen oder vertraulichen Daten klären Sie rechtliche und vertragliche Fragen vor jeder Option, auch vor der lokalen. Keine Rechtsberatung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Ressourcen',
        items: [
          '[Qwen 3 lokal ausführen — Vollständiges Setup-Handbuch 2026](/de/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder vs DeepSeek vs Mistral: Lokales Coding-Benchmark 2026](/de/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[Das Local LLM Privacy Manifesto 2026](/de/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[Best Local LLMs für Coding 2026](/de/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Qwen 3.6 27B besser als Claude Sonnet 5?',
            a: 'Das kann diese Seite nicht sagen. Die Modellkarte nennt 77,2 % SWE-bench Verified, die Ankündigung von Anthropic nennt keinen SWE-bench-Wert. Testen Sie beide mit eigenen Aufgaben.',
          },
          {
            q: 'Darf ich die DeepSeek-API für personenbezogene EU-Daten nutzen?',
            a: 'Nicht ohne vorherige Prüfung. Die Datenschutzerklärung nennt China als Verarbeitungsort, und für China gibt es keinen Angemessenheitsbeschluss der EU. Nötig wären ein gültiges Übermittlungsinstrument, eine Prüfung und die übrigen DSGVO-Anforderungen. Fragen Sie Datenschutzbeauftragte oder eine Anwaltskanzlei; dies ist keine Rechtsberatung.',
          },
          {
            q: 'Welche Hardware braucht Qwen 3.6 27B?',
            a: 'Der Q4_K_M-Download hat 17 GB, ohne Kontextspeicher. Eine 24-GB-Grafikkarte oder ein Mac mit 32 GB Unified Memory oder mehr ist ein praktikabler Einstieg; eine 16-GB-Karte fasst das Modell nicht vollständig.',
          },
          {
            q: 'Wie verteile ich Aufgaben zwischen lokalen und Cloud-Modellen?',
            a: 'Definieren Sie Regeln in Ihrer Anwendung: zuerst Datensensibilität, dann Aufgabentyp und Budget. Legen Sie fest, was auf ein Cloud-Modell ausweichen darf, und protokollieren Sie jede Entscheidung.',
          },
          {
            q: 'Unter welcher Lizenz steht Qwen 3.6 27B?',
            a: 'Die Modellkarte auf Hugging Face nennt Apache 2.0. Andere Qwen-Modelle können andere Bedingungen haben; prüfen Sie vor kommerzieller Nutzung jede Modellkarte.',
          },
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-fr.webp',
    title: 'Qwen 3.6 vs Claude Sonnet 5 vs API DeepSeek : local ou cloud en 2026',
    seoTitle: 'Qwen 3.6, Claude Sonnet 5, API DeepSeek : comparatif 2026',
    intro: 'Qwen 3.6 27B est un modèle à poids ouverts que vous pouvez exécuter sur votre propre matériel. Claude Sonnet 5 et les modèles DeepSeek sont examinés ici via leurs API payantes. Cette page compare ce qu’indiquent les sources primaires consultées sur les benchmarks, le matériel, les tarifs et le lieu de traitement lors de la dernière mise à jour.',
    metaDescription: 'Qwen 3.6 27B en local face à Claude Sonnet 5 et l’API DeepSeek : benchmarks éditeur, modèle de 17 Go, tarifs API et lieu de traitement, état 2026.',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Développeurs et équipes de l’UE qui choisissent entre modèles locaux et cloud en production',
    primaryTerm: 'Qwen vs Claude vs DeepSeek local 2026',
    leadAnswerBlock: '**Choisissez selon vos contraintes. Qwen 3.6 27B tourne sur votre matériel (téléchargement Q4_K_M de 17 Go, Apache 2.0). Claude Sonnet 5 coûte 2 $ en entrée et 10 $ en sortie par million de tokens. DeepSeek affiche deepseek-flash à 0.15–0.30 $ en entrée ; sa politique de confidentialité désigne la Chine comme lieu de traitement. L’exécution locale ne suffit pas à rendre votre traitement conforme au RGPD.**',
    ctaText: 'Comparer côte à côte les réponses de plusieurs modèles ?',
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Paysage des IA locales 2026', anchor: '#landscape-2026' },
      { label: 'Aperçu des benchmarks', anchor: '#benchmark-snapshot' },
      { label: 'Réalité du matériel', anchor: '#hardware-reality' },
      { label: 'RGPD et juridiction UE', anchor: '#gdpr-eu' },
      { label: 'Coût par 1M tokens', anchor: '#cost-comparison' },
      { label: 'Le problème de la couche dispatch', anchor: '#dispatch-layer' },
      { label: 'Conclusion', anchor: '#verdict' },
      { label: 'Ressources connexes', anchor: '#related-reading' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Benchmarks :** la fiche du modèle annonce 77.2 % au SWE-bench Verified pour Qwen 3.6 27B. Les pages consultées sur Claude et DeepSeek ne donnent pas de valeur équivalente : aucun classement ici.',
          '**Tarifs API :** Claude Sonnet 5 coûte 2 $ en entrée / 10 $ en sortie par million de tokens. DeepSeek affiche deepseek-flash à 0.15–0.30 $ / 0.60–1.20 $ (heures creuses à pleines).',
          '**Matériel :** le téléchargement Q4_K_M pèse 17 Go, hors mémoire de contexte ; une carte de 16 Go ne peut pas le contenir en entier.',
          '**Données :** l’inférence locale évite un transfert vers un fournisseur de modèle, mais ne règle pas vos autres obligations RGPD. Ceci n’est pas un conseil juridique.',
          '**Méthode :** testez chaque modèle avec vos prompts avant de lui confier un travail réel.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: 'Paysage des IA locales 2026',
        content: [
          'Qwen 3.6 27B est un modèle à poids ouverts de 27 milliards de paramètres de l’équipe Qwen, sous licence Apache 2.0 selon sa [fiche modèle](https://huggingface.co/Qwen/Qwen3.6-27B).',
          'Claude Sonnet 5 est un modèle API d’Anthropic, [annoncé le 30 juin 2026](https://www.anthropic.com/news/claude-sonnet-5). La grille d’Anthropic mentionne aussi le plus récent Claude Sonnet 5.5 aux mêmes prix de base. La [page tarifaire de DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) liste deepseek-flash et deepseek-v4-pro ; aucun modèle nommé R2 n’y figurait lors de la vérification.',
          'Mistral, société établie en France, propose des modèles à poids ouverts et par API que les équipes de l’UE peuvent aussi évaluer. Un fournisseur européen ne rend pas à lui seul un déploiement conforme.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B peut tourner sur votre propre matériel, tandis que Claude Sonnet 5 et les modèles DeepSeek sont comparés ici comme API payantes.',
          },
          {
            type: 'plain-terms',
            text: 'Un LLM local s’exécute sur votre ordinateur ou votre serveur : le modèle lui-même n’a pas besoin d’un service cloud. Les applications, extensions, vérifications de mise à jour, journaux et sauvegardes peuvent toutefois envoyer ou conserver des données. Vérifiez toute l’installation.',
          },
        ],
        columns: [
'Modèle',
'SWE-bench Verified',
'Installation locale',
'Entrée / 1 M',
'Sortie / 1 M',
'Traitement des données'],
        rows: [
{ 'Modèle': 'Qwen 3.6 27B (local)', 'SWE-bench Verified': '77.2 % (éditeur)', 'Installation locale': 'Fichier de 17 Go', 'Entrée / 1 M': 'Sans frais d’API', 'Sortie / 1 M': 'Sans frais d’API', 'Traitement des données': 'Votre machine' },
{ 'Modèle': 'Claude Sonnet 5 (API)', 'SWE-bench Verified': 'Absent des pages vues', 'Installation locale': 'Aucune', 'Entrée / 1 M': '$2', 'Sortie / 1 M': '$10', 'Traitement des données': 'Mondial (défaut) ou USA' },
{ 'Modèle': 'deepseek-flash (API)', 'SWE-bench Verified': 'Absent des pages vues', 'Installation locale': 'Aucune', 'Entrée / 1 M': '$0.15–0.30', 'Sortie / 1 M': '$0.60–1.20', 'Traitement des données': 'Chine (politique)' },
{ 'Modèle': 'deepseek-v4-pro (API)', 'SWE-bench Verified': 'Absent des pages vues', 'Installation locale': 'Aucune', 'Entrée / 1 M': '$0.66–1.32', 'Sortie / 1 M': '$1.98–3.96', 'Traitement des données': 'Chine (politique)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'Aperçu des benchmarks',
        content: 'Les chiffres ci-dessous proviennent de la [fiche modèle de Qwen 3.6 27B](https://huggingface.co/Qwen/Qwen3.6-27B) et sont déclarés par l’éditeur. PromptQuorum ne les a pas reproduits. L’annonce de Claude Sonnet 5 ne donne pas de score SWE-bench ; aucun benchmark DeepSeek n’a été vérifié pour cette page.',
        rows: [
          {
            Benchmark: 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': 'Non comparé',
            DeepSeek: 'Non comparé',
          },
          {
            Benchmark: 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': 'Non comparé',
            DeepSeek: 'Non comparé',
          },
          {
            Benchmark: 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': 'Non comparé',
            DeepSeek: 'Non comparé',
          },
          {
            Benchmark: 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': 'Non comparé',
            DeepSeek: 'Non comparé',
          },
        ],
        columns: ['Benchmark', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: 'Des scores issus de protocoles différents ne sont pas directement comparables.',
        callouts: [
          {
            type: 'tip',
            text: 'Constituez un petit jeu de tests à partir de vos tâches, passez-le sur chaque modèle et comparez erreurs, vitesse et coût.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'Réalité du matériel',
        content: [
          'Le téléchargement qwen3.6:27b Q4_K_M de la [bibliothèque Ollama](https://ollama.com/library/qwen3.6/tags) pèse 17 Go, et le contexte demande de la mémoire en plus. Une carte graphique de 24 Go ou un Mac avec assez de mémoire unifiée laisse de la place ; une carte de 16 Go ne contient pas le modèle entier, et la partie en RAM serait plus lente.',
          'La vitesse n’a pas été mesurée. Notre règle d’estimation, 60 à 80 % de la bande passante mémoire divisés par la taille du fichier, donne environ 33–44 tokens par seconde sur une RTX 3090 (936 Go/s) et environ 11–14 sur un Mac mini M5 Pro (307 Go/s). Les résultats réels peuvent différer.',
        ],
        items: [
          'RTX 3090 ou RTX 4090 (24 Go) : le fichier de 17 Go tient, avec une marge limitée pour un long contexte',
          'Cartes de 16 Go : insuffisantes pour le modèle entier',
          'Mac mini M6 32 Go (à partir de 1 299 $ ; le modèle de base à 899 $ a 16 Go)',
          'Mac mini M5 Pro : 24 Go à partir de 1 699 $ ; 64 Go à partir de 2 699 $',
          'Mac Studio M5 Max ou M5 Ultra : plus de mémoire pour de plus grands modèles',
          'Prix catalogue américains, différents selon les pays',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Définissez explicitement la longueur de contexte (num_ctx dans Ollama). La valeur par défaut peut être trop courte pour du code, et un contexte plus long consomme plus de mémoire.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'RGPD et juridiction UE',
        content: [
          'Le [chapitre V du RGPD, à partir de l’article 44](https://eur-lex.europa.eu/eli/reg/2016/679/oj), encadre les transferts de données personnelles hors de l’UE/EEE. La [liste d’adéquation](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) de la Commission ne couvre les entreprises américaines que si elles participent au Data Privacy Framework UE-États-Unis ; la Chine n’y figure pas. Sans adéquation, un transfert exige un autre mécanisme, par exemple des garanties appropriées, avec sa propre évaluation.',
          'La [page de résidence des données](https://platform.claude.com/docs/en/manage-claude/data-residency) d’Anthropic n’indique pour sa propre API qu’une inférence mondiale ou aux États-Unis, avec un stockage d’espace de travail aux États-Unis ; aucune option UE n’y est mentionnée. Les autres plateformes ont leurs conditions régionales. La [politique de confidentialité de DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) (10 février 2026) indique que les données personnelles sont traitées et stockées en Chine. Elle ne cite pas l’API : vérifiez les conditions d’API qui vous concernent.',
          'Exécuter Qwen en local peut éviter d’envoyer les prompts à un fournisseur de modèle. Cela ne suffit pas à rendre votre traitement conforme au RGPD : il vous faut notamment une base légale, des mesures de sécurité, des règles de conservation et, le cas échéant, une analyse d’impact. L’application du règlement européen sur l’IA dépend de votre rôle et de l’usage, pas seulement du lieu d’exécution. Information générale, et non un conseil juridique ; consultez votre DPO ou un juriste.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'L’inférence locale peut éviter un transfert de données, mais ne rend pas à elle seule un système conforme au RGPD.',
          },
          {
            type: 'plain-terms',
            text: 'Si vos prompts contiennent des noms, des e-mails ou d’autres données personnelles et que vous les envoyez à un service d’IA en ligne, vérifiez qui les reçoit, où elles sont traitées et sur quelle base légale. Ceci n’est pas un conseil juridique.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: 'Coût par 1M tokens',
        content: 'Prix catalogue par million de tokens, vérifiés pour la dernière mise à jour : [tarifs Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) et [tarifs DeepSeek](https://api-docs.deepseek.com/quick_start/pricing). Les fourchettes DeepSeek vont des heures creuses aux heures pleines, pour une entrée sans cache.',
        rows: [
          {
            'Modèle': 'deepseek-flash',
            'Entrée ($/1 M)': '$0.15–0.30',
            'Sortie ($/1 M)': '$0.60–1.20',
            '300 M en entrée': '$45–90',
            'Contrôle UE': 'Pas d’adéquation (Chine)',
          },
          {
            'Modèle': 'deepseek-v4-pro',
            'Entrée ($/1 M)': '$0.66–1.32',
            'Sortie ($/1 M)': '$1.98–3.96',
            '300 M en entrée': '$198–396',
            'Contrôle UE': 'Pas d’adéquation (Chine)',
          },
          {
            'Modèle': 'Claude Sonnet 5',
            'Entrée ($/1 M)': '$2',
            'Sortie ($/1 M)': '$10',
            '300 M en entrée': '$600',
            'Contrôle UE': 'Base et région à vérifier',
          },
          {
            'Modèle': 'Qwen 3.6 27B (local)',
            'Entrée ($/1 M)': 'Sans frais d’API',
            'Sortie ($/1 M)': 'Sans frais d’API',
            '300 M en entrée': 'Matériel + énergie',
            'Contrôle UE': 'Obligations RGPD restent',
          },
        ],
        columns: ['Modèle', 'Entrée ($/1 M)', 'Sortie ($/1 M)', '300 M en entrée', 'Contrôle UE'],
        tableFormat: true,
        note: 'La colonne 300 M ne compte que l’entrée, sans remise de cache ou de traitement par lots, taxes ni taux de change.',
        items: [
          '**Seuil de rentabilité :** divisez le coût du matériel par (facture API mensuelle moins électricité et maintenance mensuelles). Utilisez vos propres devis ; le résultat varie fortement avec l’usage.',
          '**Vérifiez d’abord le débit :** à 14 tokens par seconde estimés, une machine produit environ 36 millions de tokens en 30 jours sans interruption. Les gros volumes peuvent exiger plus de matériel.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'Le problème de la couche dispatch',
        content: [
          'Un seul modèle n’a pas à traiter toutes les tâches. Une couche de routage peut répartir les requêtes selon vos règles, par exemple d’abord la sensibilité des données, puis le type de tâche et le budget.',
          'L’exemple ci-dessous est une pseudo-configuration illustrative, et non le format de fichier de PromptQuorum ou d’un autre produit. PromptQuorum envoie un même prompt à plusieurs modèles pour comparer leurs réponses.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          'Interdisez le repli vers le cloud pour les données qui ne doivent pas quitter vos systèmes ; un repli silencieux violerait cette règle.',
          'Ne détectez pas les données personnelles par simples mots-clés. Une classification peut manquer des cas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Commencez avec quelques règles claires, journalisez le modèle utilisé pour chaque tâche et réexaminez régulièrement qualité et coût.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Conclusion',
        content: [
          'Aucun vainqueur global ici, car les sources consultées ne fournissent pas de benchmark comparable pour les trois.',
          'Envisagez Qwen 3.6 27B en local si vous voulez les poids sur votre matériel et pouvez faire tourner un modèle de 17 Go. Envisagez Claude Sonnet 5 pour un modèle hébergé sans matériel local. Envisagez l’API DeepSeek quand son prix, ses conditions et son lieu de traitement sont acceptables.',
          'Pour des données personnelles ou confidentielles, réglez les questions juridiques et contractuelles avant toute option, y compris locale. Ceci n’est pas un conseil juridique.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Ressources connexes',
        items: [
          '[Comment exécuter Qwen 3 localement — Guide complet 2026](/fr/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder vs DeepSeek vs Mistral : Benchmark code local 2026](/fr/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[Le manifeste IA locale 2026](/fr/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[Meilleures IA locales pour code 2026](/fr/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qwen 3.6 27B est-il meilleur que Claude Sonnet 5 ?',
            a: 'Cette page ne permet pas de le dire. La fiche modèle annonce 77.2 % au SWE-bench Verified et l’annonce d’Anthropic ne donne aucun score SWE-bench. Testez les deux sur vos tâches.',
          },
          {
            q: 'Puis-je utiliser l’API DeepSeek avec des données personnelles de l’UE ?',
            a: 'Pas sans vérification préalable. La politique de confidentialité désigne la Chine comme lieu de traitement, et l’UE n’a pas de décision d’adéquation pour la Chine. Il faudrait un mécanisme de transfert valable, une évaluation et le respect des autres exigences du RGPD. Consultez votre DPO ou un juriste ; ceci n’est pas un conseil juridique.',
          },
          {
            q: 'Quel matériel faut-il pour Qwen 3.6 27B ?',
            a: 'Le téléchargement Q4_K_M pèse 17 Go hors contexte. Une carte de 24 Go ou un Mac avec 32 Go de mémoire unifiée ou plus est un point de départ réaliste ; une carte de 16 Go ne contient pas le modèle entier.',
          },
          {
            q: 'Comment répartir le travail entre modèles locaux et cloud ?',
            a: 'Définissez des règles dans votre application : sensibilité des données, puis type de tâche et budget. Décidez ce qui peut basculer vers le cloud et journalisez chaque décision.',
          },
          {
            q: 'Sous quelle licence est Qwen 3.6 27B ?',
            a: 'Sa fiche sur Hugging Face indique Apache 2.0. D’autres modèles Qwen peuvent avoir d’autres conditions : vérifiez chaque fiche avant un usage commercial.',
          },
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-zh.webp',
    title: 'Qwen 3.6、Claude Sonnet 5 与 DeepSeek API 对比：2026年本地还是云端',
    seoTitle: 'Qwen 3.6、Claude Sonnet 5、DeepSeek API 对比 2026',
    intro: 'Qwen 3.6 27B 是可在自有硬件上运行的开放权重模型。本页将 Claude Sonnet 5 和 DeepSeek 模型作为付费 API 来看待，并比较所查一手资料中关于基准测试、硬件、API 价格和数据处理地点的说明（以最后更新时为准）。',
    metaDescription: 'Qwen 3.6 27B 本地运行与 Claude Sonnet 5、DeepSeek API 对比：厂商公布的基准成绩、17 GB 模型体积、API 价格以及数据处理地点，信息依据官方页面核对。',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    audience: '在生产流程中权衡本地与云端大模型的开发者和团队',
    primaryTerm: 'Qwen vs Claude vs DeepSeek 本地推理 2026',
    leadAnswerBlock: '**请按自身限制来选择。Qwen 3.6 27B 可在自有硬件上运行（Q4_K_M 下载为 17 GB，Apache 2.0）。Claude Sonnet 5 每百万令牌输入 2 美元、输出 10 美元。DeepSeek 列出的 deepseek-flash 输入价为 0.15–0.30 美元；其隐私政策写明在中国处理数据。仅在本地运行，并不意味着您的处理活动符合《个人信息保护法》或 GDPR。**',
    ctaText: '想并排比较多个模型的回答吗？',
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '2026年本地LLM格局', anchor: '#landscape-2026' },
      { label: '基准测试快照', anchor: '#benchmark-snapshot' },
      { label: '硬件现实检查', anchor: '#hardware-reality' },
      { label: '数据法规与全球合规', anchor: '#gdpr-eu' },
      { label: '每1M令牌成本对比', anchor: '#cost-comparison' },
      { label: '多模型分发层问题', anchor: '#dispatch-layer' },
      { label: '结论', anchor: '#verdict' },
      { label: '相关阅读', anchor: '#related-reading' },
      { label: '常见问答', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**基准测试：** 模型卡显示 Qwen 3.6 27B 的 SWE-bench Verified 为 77.2%。所查的 Claude 和 DeepSeek 页面没有对应数值，因此本页不做排名。',
          '**API 价格：** Claude Sonnet 5 每百万令牌输入 2 美元、输出 10 美元。DeepSeek 的 deepseek-flash 为 0.15–0.30 / 0.60–1.20 美元（平峰至高峰）。',
          '**硬件：** Q4_K_M 下载为 17 GB（不含上下文内存），16 GB 显卡无法完整装下。',
          '**数据保护：** 本地推理可避免把数据发给模型提供商，但并不免除其他法律义务。本文不构成法律建议。',
          '**方法：** 在把实际工作交给某个模型之前，先用自己的提示词测试。',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: '2026年本地LLM格局',
        content: [
          'Qwen 3.6 27B 是 Qwen 团队发布的 270 亿参数开放权重模型，[模型卡](https://huggingface.co/Qwen/Qwen3.6-27B)注明采用 Apache 2.0 许可证。',
          'Claude Sonnet 5 是 Anthropic 的 API 模型，[于2026年6月30日发布](https://www.anthropic.com/news/claude-sonnet-5)。Anthropic 价目表中还列有基础价格相同的更新版本 Claude Sonnet 5.5。[DeepSeek 价格页](https://api-docs.deepseek.com/quick_start/pricing)列出 deepseek-flash 和 deepseek-v4-pro；核对时没有名为 R2 的模型。',
          '总部位于法国的 Mistral 也提供开放权重和 API 模型，可一并评估。仅仅选择欧洲厂商，并不意味着部署就合规。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B 可在自有硬件上运行，Claude Sonnet 5 和 DeepSeek 模型在本页作为付费 API 进行比较。',
          },
          {
            type: 'plain-terms',
            text: '本地大模型运行在您自己的电脑或服务器上，模型本身不需要云服务。但应用、插件、更新检查、日志和备份仍可能发送或保存数据，请检查整个环境。',
          },
        ],
        columns: [
'模型',
'SWE-bench Verified',
'本地环境',
'输入/百万',
'输出/百万',
'数据处理'],
        rows: [
{ '模型': 'Qwen 3.6 27B（本地）', 'SWE-bench Verified': '77.2%（厂商）', '本地环境': '下载 17 GB', '输入/百万': '无 API 费用', '输出/百万': '无 API 费用', '数据处理': '自己的机器' },
{ '模型': 'Claude Sonnet 5 (API)', 'SWE-bench Verified': '所查页面未列出', '本地环境': '无需', '输入/百万': '$2', '输出/百万': '$10', '数据处理': '全球（默认）或美国' },
{ '模型': 'deepseek-flash (API)', 'SWE-bench Verified': '所查页面未列出', '本地环境': '无需', '输入/百万': '$0.15–0.30', '输出/百万': '$0.60–1.20', '数据处理': '中国（隐私政策）' },
{ '模型': 'deepseek-v4-pro (API)', 'SWE-bench Verified': '所查页面未列出', '本地环境': '无需', '输入/百万': '$0.66–1.32', '输出/百万': '$1.98–3.96', '数据处理': '中国（隐私政策）' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: '基准测试快照',
        content: '下列数值来自 [Qwen 3.6 27B 模型卡](https://huggingface.co/Qwen/Qwen3.6-27B)，为厂商公布数据，PromptQuorum 未做复现。Claude Sonnet 5 发布页未公布 SWE-bench 成绩，本页也未核对任何 DeepSeek 基准数据。',
        rows: [
          {
            '基准': 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': '未比较',
            DeepSeek: '未比较',
          },
          {
            '基准': 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': '未比较',
            DeepSeek: '未比较',
          },
          {
            '基准': 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': '未比较',
            DeepSeek: '未比较',
          },
          {
            '基准': 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': '未比较',
            DeepSeek: '未比较',
          },
        ],
        columns: ['基准', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: '不同测试条件下的分数不能直接比较。',
        callouts: [
          {
            type: 'tip',
            text: '从自己的任务中整理一小套测试用例，让每个模型运行，再比较错误率、速度和成本。',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: '硬件现实检查',
        content: [
          '[Ollama 模型库](https://ollama.com/library/qwen3.6/tags)中的 qwen3.6:27b Q4_K_M 下载为 17 GB，运行时上下文还需额外内存。24 GB 显卡或统一内存充足的 Mac 能留出余量；16 GB 显卡装不下整个模型，放在系统内存里的部分会更慢。',
          '速度未经实测。按“内存带宽的 60–80% ÷ 模型文件大小”的经验法则估算：RTX 3090（936 GB/s）约每秒 33–44 个令牌，Mac mini M5 Pro（307 GB/s）约 11–14 个。实际结果可能不同。',
        ],
        items: [
          'RTX 3090 或 RTX 4090（24 GB）：能装下 17 GB 模型，但长上下文余量有限',
          '16 GB 显卡：装不下完整模型',
          '32 GB Mac mini M6（1,299 美元起；899 美元基础款为 16 GB）',
          'Mac mini M5 Pro：24 GB 款 1,699 美元起，64 GB 款 2,699 美元起',
          'Mac Studio M5 Max 或 M5 Ultra：内存更大，可运行更大的模型',
          '以上为美国标价，各国价格不同',
        ],
        callouts: [
          {
            type: 'warning',
            text: '请明确设置上下文长度（Ollama 中为 num_ctx）。默认值对编程任务可能偏小，而上下文越长占用内存越多。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: '数据法规与全球合规',
        content: [
          '[GDPR 第五章（第44条起）](https://eur-lex.europa.eu/eli/reg/2016/679/oj)规定了将个人数据传出欧盟/欧洲经济区的条件。欧盟委员会的[充分性认定清单](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)仅涵盖参加欧美数据隐私框架的美国商业机构，中国不在清单上。中国的《个人信息保护法》对向境外提供个人信息另有要求。',
          'Anthropic 的[数据驻留页面](https://platform.claude.com/docs/en/manage-claude/data-residency)显示，其自有 API 的推理地域仅有全球和美国，工作区存储在美国，页面未列出欧盟选项；其他平台另有地域条款。[DeepSeek 隐私政策](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（2026年2月10日版）称在中国处理和存储个人数据。该政策未点名 API，请核对适用于您的 API 条款。',
          '在本地运行 Qwen 可以避免把提示词发给模型提供商，但这本身并不能使处理活动合规：您仍需要合法性基础、安全措施、保存期限规则，以及依法需要时的影响评估等。适用哪些人工智能监管规定取决于您的角色和用途，而不仅是运行地点。以上为一般信息，不构成法律建议；请咨询数据保护负责人或律师。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本地推理可以减少一次数据外传，但仅凭这一点并不能使系统合规。',
          },
          {
            type: 'plain-terms',
            text: '如果提示词中含有姓名、邮箱等个人信息，并发送给在线 AI 服务，请核实接收方、处理地点和法律依据。本文不构成法律建议。',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: '每1M令牌成本对比',
        content: '每百万令牌标价，最后一次更新时核对：[Anthropic 价格](https://platform.claude.com/docs/en/about-claude/pricing)和 [DeepSeek 价格](https://api-docs.deepseek.com/quick_start/pricing)。DeepSeek 区间为平峰至高峰价格，指未命中缓存的输入。',
        rows: [
          {
            '模型': 'deepseek-flash',
            '输入（美元/百万）': '$0.15–0.30',
            '输出（美元/百万）': '$0.60–1.20',
            '3亿输入令牌': '$45–90',
            '欧盟数据核查': '无充分性认定（中国）',
          },
          {
            '模型': 'deepseek-v4-pro',
            '输入（美元/百万）': '$0.66–1.32',
            '输出（美元/百万）': '$1.98–3.96',
            '3亿输入令牌': '$198–396',
            '欧盟数据核查': '无充分性认定（中国）',
          },
          {
            '模型': 'Claude Sonnet 5',
            '输入（美元/百万）': '$2',
            '输出（美元/百万）': '$10',
            '3亿输入令牌': '$600',
            '欧盟数据核查': '核查依据与地域',
          },
          {
            '模型': 'Qwen 3.6 27B（本地）',
            '输入（美元/百万）': '无 API 费用',
            '输出（美元/百万）': '无 API 费用',
            '3亿输入令牌': '硬件和电费',
            '欧盟数据核查': '法律义务仍适用',
          },
        ],
        columns: ['模型', '输入（美元/百万）', '输出（美元/百万）', '3亿输入令牌', '欧盟数据核查'],
        tableFormat: true,
        note: '“3亿”一列只计输入令牌，不含缓存或批量折扣、税费和汇率。',
        items: [
          '**回本周期：** 用硬件成本除以（每月 API 账单减去每月电费和维护费）。请使用自己的报价，结果随用量变化很大。',
          '**先核算吞吐量：** 按每秒 14 个令牌的估算值，一台机器连续输出30天约生成 3,600 万令牌。大负载可能需要更多硬件。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '“3亿”一列只计输入令牌，不含缓存或批量折扣、税费和汇率。',
          },
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: '多模型分发层问题',
        content: [
          '不必让一个模型处理所有任务。路由层可以按您设定的规则分配请求，例如先看数据敏感度，再看任务类型和预算。',
          '下面的示例是示意性的伪配置，并非 PromptQuorum 或任何其他产品的配置文件格式。PromptQuorum 把同一条提示词发给多个模型，便于比较回答。',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: ['对不得离开自有系统的数据，应禁止回退到云端；静默回退会破坏这条规则。', '不要只靠关键词识别个人信息，分类可能有遗漏。'],
        callouts: [
          {
            type: 'tip',
            text: '从少量清晰的规则开始，记录每项任务由哪个模型处理，并定期复查质量和成本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '本页不评出总冠军，因为所查资料没有对三者做同条件的基准测试。',
          '如果想把权重放在自有硬件上并能运行 17 GB 模型，可考虑本地 Qwen 3.6 27B；想要无需本地硬件的托管模型，可考虑 Claude Sonnet 5；当价格、条款和处理地点都可接受时，可考虑 DeepSeek API。',
          '涉及个人或机密数据时，使用任何方案（包括本地方案）之前都应先弄清法律和合同问题。本文不构成法律建议。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[如何本地运行Qwen 3 — 完整安装指南2026](/zh/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen编码器 vs DeepSeek vs Mistral：本地编程基准2026](/zh/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[本地LLM隐私宣言2026](/zh/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[2026年最佳编程本地LLM](/zh/local-llms/best-local-llms-for-coding)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Qwen 3.6 27B 比 Claude Sonnet 5 更好吗？',
            a: '本页无法下结论。模型卡显示 SWE-bench Verified 为 77.2%，而 Anthropic 发布页没有 SWE-bench 成绩。请用自己的任务测试两者。',
          },
          {
            q: '可以用 DeepSeek API 处理欧盟个人数据吗？',
            a: '未经核查不应使用。其隐私政策写明在中国处理数据，欧盟也没有对中国的充分性认定。需要有效的传输机制、评估以及满足 GDPR 的其他要求。请咨询数据保护负责人或律师；本文不构成法律建议。',
          },
          {
            q: '运行 Qwen 3.6 27B 需要什么硬件？',
            a: 'Q4_K_M 下载为 17 GB（不含上下文）。24 GB 显卡或统一内存 32 GB 及以上的 Mac 是较实际的起点；16 GB 显卡装不下完整模型。',
          },
          {
            q: '如何在本地模型和云端模型之间分配任务？',
            a: '在应用中定义规则：先看数据敏感度，再看任务类型和预算。明确哪些内容允许回退到云端，并记录每次决定。',
          },
          {
            q: 'Qwen 3.6 27B 采用什么许可证？',
            a: '其 Hugging Face 模型卡注明 Apache 2.0。其他 Qwen 模型条款可能不同，商用前请逐一查看模型卡。',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@language': 'zh',
      url: 'https://www.promptquorum.com/zh/local-llms/qwen-vs-claude-vs-deepseek-local-2026',
      inLanguage: 'zh',
      headline: 'Qwen 3.6、Claude Sonnet 5 与 DeepSeek API 对比：2026年本地还是云端',
      description: 'Qwen 3.6 27B 本地运行与 Claude Sonnet 5、DeepSeek API 对比：厂商公布的基准成绩、17 GB 模型体积、API 价格以及数据处理地点，信息依据官方页面核对。',
      author: { '@type': 'Organization', 'name': 'PromptQuorum' },
      datePublished: '2026-05-16',
      dateModified: '2026-12-13',
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', 'name': 'Qwen 3.6 27B' },
        { '@type': 'Thing', 'name': 'Claude Sonnet 5' },
        { '@type': 'Thing', 'name': 'DeepSeek' },
        { '@type': 'Thing', 'name': '本地LLM' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', 'name': 'Ollama' },
        { '@type': 'SoftwareApplication', 'name': 'Qwen' },
        { '@type': 'SoftwareApplication', 'name': 'Claude' },
        { '@type': 'SoftwareApplication', 'name': 'DeepSeek' },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'zh',
      name: 'Qwen 3.6 27B硬件选项',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'RTX 3090 或 RTX 4090（24 GB）：能装下 17 GB 模型，但长上下文余量有限',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '16 GB 显卡：装不下完整模型',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '32 GB Mac mini M6（1,299 美元起；899 美元基础款为 16 GB）',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Mac mini M5 Pro：24 GB 款 1,699 美元起，64 GB 款 2,699 美元起',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Mac Studio M5 Max 或 M5 Ultra：内存更大，可运行更大的模型',
        },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-ja.webp',
    title: 'Qwen 3.6・Claude Sonnet 5・DeepSeek API比較：ローカルかクラウドか（2026年）',
    seoTitle: 'Qwen 3.6・Claude Sonnet 5・DeepSeek API比較 2026',
    intro: 'Qwen 3.6 27Bは自分のハードウェアで動かせるオープンウェイトモデルです。Claude Sonnet 5とDeepSeekのモデルは、ここでは有料APIとして扱います。このページでは、ベンチマーク、ハードウェア、API料金、データの処理場所について、確認した一次情報の記載内容を比較します（最終更新時点）。',
    metaDescription: 'Qwen 3.6 27Bのローカル実行とClaude Sonnet 5、DeepSeek APIを比較。メーカー公表ベンチマーク、17GBのモデルサイズ、API料金、データの処理場所を2026年版で確認。',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    audience: '本番業務でローカルLLMとクラウドLLMのどちらを使うか検討する開発者とEU向けチーム',
    primaryTerm: 'Qwen vs Claude vs DeepSeek ローカル 2026',
    leadAnswerBlock: '**条件に合わせて選びます。Qwen 3.6 27Bは自分のハードウェアで動きます（Q4_K_Mのダウンロードは17GB、Apache 2.0）。Claude Sonnet 5は100万トークンあたり入力2ドル、出力10ドルです。DeepSeekはdeepseek-flashの入力を0.15〜0.30ドルとしており、プライバシーポリシーでは処理場所を中国としています。ローカルで実行するだけでGDPRや個人情報保護法に準拠することにはなりません。**',
    toc: [
      { label: 'キーポイント', anchor: '#key-takeaways' },
      { label: '2026年ローカルLLM環境', anchor: '#landscape-2026' },
      { label: 'ベンチマーク概況', anchor: '#benchmark-snapshot' },
      { label: 'ハードウェア実況', anchor: '#hardware-reality' },
      { label: 'GDPR と日本の AI 規制', anchor: '#gdpr-eu' },
      { label: '1M トークンあたりのコスト', anchor: '#cost-comparison' },
      { label: 'ディスパッチレイヤー問題', anchor: '#dispatch-layer' },
      { label: '結論', anchor: '#verdict' },
      { label: '関連記事', anchor: '#related-reading' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**ベンチマーク：** モデルカードではQwen 3.6 27BのSWE-bench Verifiedは77.2%です。確認したClaudeとDeepSeekのページに対応する数値はないため、順位付けはしません。',
          '**API料金：** Claude Sonnet 5は100万トークンあたり入力2ドル／出力10ドル。DeepSeekのdeepseek-flashは0.15〜0.30ドル／0.60〜1.20ドル（オフピーク〜ピーク）です。',
          '**ハードウェア：** Q4_K_Mはコンテキスト分を除いて17GBあり、16GBのGPUには全体が収まりません。',
          '**データ保護：** ローカル推論ならモデル提供者への送信を避けられますが、その他の法的義務がなくなるわけではありません。法的助言ではありません。',
          '**進め方：** 実際の業務を任せる前に、自分のプロンプトで各モデルを試してください。',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: '2026年ローカルLLM環境',
        content: [
          'Qwen 3.6 27BはQwenチームによる270億パラメータのオープンウェイトモデルで、[モデルカード](https://huggingface.co/Qwen/Qwen3.6-27B)ではApache 2.0ライセンスとされています。',
          'Claude Sonnet 5はAnthropicのAPIモデルで、[2026年6月30日に発表](https://www.anthropic.com/news/claude-sonnet-5)されました。同社の料金表には、同じ基本料金の新しいClaude Sonnet 5.5も載っています。[DeepSeekの料金ページ](https://api-docs.deepseek.com/quick_start/pricing)に掲載されているのはdeepseek-flashとdeepseek-v4-proで、確認時点でR2という名前のモデルはありませんでした。',
          'フランスに拠点を置くMistralもオープンウェイトとAPIのモデルを提供しており、比較候補になります。欧州の事業者を選ぶだけで法令に準拠するわけではありません。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27Bは自分のハードウェアで実行でき、Claude Sonnet 5とDeepSeekのモデルはここでは有料APIとして比較します。',
          },
          {
            type: 'plain-terms',
            text: 'ローカルLLMは自分のPCやサーバーで動くため、モデル自体はクラウドサービスを必要としません。ただしアプリ、プラグイン、更新確認、ログ、バックアップがデータを送信・保存することはあります。環境全体を確認してください。',
          },
        ],
        columns: [
'モデル',
'SWE-bench Verified',
'ローカル環境',
'入力／100万',
'出力／100万',
'データ処理'],
        rows: [
{ 'モデル': 'Qwen 3.6 27B（ローカル）', 'SWE-bench Verified': '77.2%（公表値）', 'ローカル環境': '17GBのダウンロード', '入力／100万': 'API料金なし', '出力／100万': 'API料金なし', 'データ処理': '自分のマシン' },
{ 'モデル': 'Claude Sonnet 5 (API)', 'SWE-bench Verified': '確認ページに記載なし', 'ローカル環境': '不要', '入力／100万': '$2', '出力／100万': '$10', 'データ処理': 'グローバル（既定）か米国' },
{ 'モデル': 'deepseek-flash (API)', 'SWE-bench Verified': '確認ページに記載なし', 'ローカル環境': '不要', '入力／100万': '$0.15–0.30', '出力／100万': '$0.60–1.20', 'データ処理': '中国（ポリシー記載）' },
{ 'モデル': 'deepseek-v4-pro (API)', 'SWE-bench Verified': '確認ページに記載なし', 'ローカル環境': '不要', '入力／100万': '$0.66–1.32', '出力／100万': '$1.98–3.96', 'データ処理': '中国（ポリシー記載）' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: 'ベンチマーク概況',
        content: '以下の数値は[Qwen 3.6 27Bのモデルカード](https://huggingface.co/Qwen/Qwen3.6-27B)に記載されたメーカー公表値で、PromptQuorumは再現していません。Claude Sonnet 5の発表ページにSWE-benchの記載はなく、DeepSeekのベンチマークはこのページでは確認していません。',
        rows: [
          {
            'ベンチマーク': 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': '比較対象外',
            DeepSeek: '比較対象外',
          },
          {
            'ベンチマーク': 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': '比較対象外',
            DeepSeek: '比較対象外',
          },
          {
            'ベンチマーク': 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': '比較対象外',
            DeepSeek: '比較対象外',
          },
          {
            'ベンチマーク': 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': '比較対象外',
            DeepSeek: '比較対象外',
          },
        ],
        columns: ['ベンチマーク', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: '測定条件が異なるスコアは直接比較できません。',
        callouts: [
          {
            type: 'tip',
            text: '自分の業務から小さなテストセットを作り、各モデルで実行して、誤り、速度、費用を比べてください。',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: 'ハードウェア実況',
        content: [
          '[Ollamaライブラリ](https://ollama.com/library/qwen3.6/tags)のqwen3.6:27b Q4_K_Mは17GBで、実行時にはコンテキスト用のメモリも必要です。24GBのGPUか、十分なユニファイドメモリを持つMacなら余裕ができます。16GBのGPUには全体が収まらず、一部がシステムRAMで動くため遅くなります。',
          '速度は実測していません。目安として「メモリ帯域の60〜80%÷モデルファイルサイズ」で推定すると、RTX 3090（936GB/s）で毎秒約33〜44トークン、Mac mini M5 Pro（307GB/s）で約11〜14トークンです。実際の値は異なる場合があります。',
        ],
        items: [
          'RTX 3090／RTX 4090（24GB）：17GBのモデルは収まるが、長いコンテキストの余裕は限られる',
          '16GBのGPU：モデル全体は収まらない',
          'Mac mini M6 32GB（1,299ドルから。899ドルの基本モデルは16GB）',
          'Mac mini M5 Pro：24GBは1,699ドルから、64GBは2,699ドルから',
          'Mac Studio M5 Max／M5 Ultra：より大きなモデル向けにメモリを増やせる',
          '価格は米国の定価で、国によって異なります',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'コンテキスト長は明示的に設定してください（Ollamaではnum_ctx）。既定値はコーディングには短すぎる場合があり、長くするとメモリ使用量も増えます。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'GDPR と日本の AI 責任ある展開',
        content: [
          '[GDPR第5章（第44条以下）](https://eur-lex.europa.eu/eli/reg/2016/679/oj)は、個人データをEU/EEA域外へ移転する条件を定めています。欧州委員会の[十分性認定の一覧](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)では、米国はEU-米国データプライバシーフレームワークに参加する事業者に限られ、中国は含まれません。認定がない場合は、適切な保護措置など別の仕組みと評価が必要です。日本の個人情報保護法にも外国にある第三者への提供に関する規定があります。',
          'Anthropicの[データレジデンシーのページ](https://platform.claude.com/docs/en/manage-claude/data-residency)では、自社APIの推論地域はグローバルか米国のみ、ワークスペースの保存先は米国とされ、EUの選択肢は記載されていません。他のプラットフォームには独自の地域条件があります。[DeepSeekのプライバシーポリシー](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)（2026年2月10日版）は、個人データを中国で処理・保存するとしています。APIへの言及はないため、適用されるAPI規約を確認してください。',
          'Qwenをローカルで動かせば、プロンプトをモデル提供者へ送らずに済む場合があります。それだけでGDPRや個人情報保護法に準拠することにはならず、適法な根拠、安全管理措置、保存期間のルール、必要な場合の影響評価などは引き続き必要です。EUのAI法が適用されるかは、実行場所だけでなく立場と用途によります。これは一般的な情報であり、法的助言ではありません。専門家や社内のデータ保護担当者に相談してください。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ローカル推論はデータ送信を一つ減らせますが、それだけでシステムが法令に準拠するわけではありません。',
          },
          {
            type: 'plain-terms',
            text: '氏名やメールアドレスなどの個人データを含むプロンプトをオンラインAIサービスに送る場合は、受け取る相手、処理場所、法的根拠を確認してください。法的助言ではありません。',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: '1M トークンあたりのコスト',
        content: '100万トークンあたりの定価です（最終更新時に確認）：[Anthropicの料金](https://platform.claude.com/docs/en/about-claude/pricing)、[DeepSeekの料金](https://api-docs.deepseek.com/quick_start/pricing)。DeepSeekの幅はオフピークからピークまでで、キャッシュに当たらない入力の価格です。',
        rows: [
          {
            'モデル': 'deepseek-flash',
            '入力（$/100万）': '$0.15–0.30',
            '出力（$/100万）': '$0.60–1.20',
            '入力3億トークン': '$45–90',
            'EUデータ確認': '十分性認定なし（中国）',
          },
          {
            'モデル': 'deepseek-v4-pro',
            '入力（$/100万）': '$0.66–1.32',
            '出力（$/100万）': '$1.98–3.96',
            '入力3億トークン': '$198–396',
            'EUデータ確認': '十分性認定なし（中国）',
          },
          {
            'モデル': 'Claude Sonnet 5',
            '入力（$/100万）': '$2',
            '出力（$/100万）': '$10',
            '入力3億トークン': '$600',
            'EUデータ確認': '根拠と地域を確認',
          },
          {
            'モデル': 'Qwen 3.6 27B（ローカル）',
            '入力（$/100万）': 'API料金なし',
            '出力（$/100万）': 'API料金なし',
            '入力3億トークン': '機器代＋電気代',
            'EUデータ確認': '法的義務は残る',
          },
        ],
        columns: ['モデル', '入力（$/100万）', '出力（$/100万）', '入力3億トークン', 'EUデータ確認'],
        tableFormat: true,
        numberedItems: [
          {
            title: '損益分岐点',
            whyItMatters: '機器代を「月々のAPI料金−月々の電気代と保守費」で割ります。自分の見積もりを使ってください。結果は利用量で大きく変わります。',
          },
          {
            title: '先に処理能力を確認',
            whyItMatters: '推定毎秒14トークンの場合、1台が30日間休まず出力しても約3,600万トークンです。大きな負荷には追加の機器が必要になることがあります。',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: '3億トークンの列は入力のみで、キャッシュやバッチの割引、税金、為替は含みません。',
          },
        ],
        note: '3億トークンの列は入力のみで、キャッシュやバッチの割引、税金、為替は含みません。',
      },
      dispatch: {
        id: 'dispatch-layer',
        title: 'ディスパッチレイヤー問題',
        content: [
          'すべての作業を1つのモデルに任せる必要はありません。ルーティング層を使えば、まずデータの機密性、次に作業の種類と予算といった独自ルールで振り分けられます。',
          '下の例は説明用の疑似設定で、PromptQuorumなどの製品の設定ファイル形式ではありません。PromptQuorumは1つのプロンプトを複数のモデルに送り、回答を比較できるようにします。',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        callouts: [
          {
            type: 'tip',
            text: '少数の明確なルールから始め、各作業を処理したモデルを記録し、品質と費用を定期的に見直してください。',
          },
        ],
        items: [
          '外部に出してはいけないデータでは、クラウドへのフォールバックを禁止してください。自動で切り替わるとこのルールが破られます。',
          '個人データの判定をキーワードだけに頼らないでください。分類は見落とすことがあります。',
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '確認した情報源には3者を同条件で比べたベンチマークがないため、総合的な勝者は決めません。',
          '重みを手元に置きたく、17GBのモデルを動かせるならローカルのQwen 3.6 27Bが候補です。ローカル機器なしでホスト型モデルを使いたいならClaude Sonnet 5、料金・規約・処理場所を受け入れられる作業ならDeepSeek APIが候補です。',
          '個人データや機密データを扱う場合は、ローカルを含むどの選択肢でも、先に法務と契約の確認をしてください。法的助言ではありません。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Ollama: ローカルLLM実行完全ガイド](/ja/local-llms/how-to-install-ollama)',
          '[LM Studioでローカル開発](/ja/local-llms/lm-studio-advanced-features)',
          '[Qwen 3.6 27B モデルカード（Hugging Face）](https://huggingface.co/Qwen/Qwen3.6-27B)',
          '[GDPR Article 44 — EU データ転送規制](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Qwen 3.6 27BはClaude Sonnet 5より優れていますか？',
            a: 'このページでは判断できません。モデルカードのSWE-bench Verifiedは77.2%ですが、Anthropicの発表ページにSWE-benchの記載はありません。両方を自分の業務で試してください。',
          },
          {
            q: 'EUの個人データにDeepSeek APIを使えますか？',
            a: '事前の確認なしには使えません。プライバシーポリシーは処理場所を中国としており、EUは中国に十分性認定を出していません。有効な移転の仕組み、評価、その他のGDPR要件が必要です。専門家に相談してください。法的助言ではありません。',
          },
          {
            q: 'Qwen 3.6 27Bにはどんなハードウェアが必要ですか？',
            a: 'Q4_K_Mはコンテキスト分を除いて17GBです。24GBのGPUか、ユニファイドメモリ32GB以上のMacが現実的な出発点で、16GBのGPUには全体が収まりません。',
          },
          {
            q: 'ローカルとクラウドのモデルをどう使い分ければよいですか？',
            a: 'アプリ側でルールを決めます。まずデータの機密性、次に作業の種類と予算です。クラウドに切り替えてよい対象を決め、判断を毎回記録してください。',
          },
          {
            q: 'Qwen 3.6 27Bのライセンスは何ですか？',
            a: 'Hugging FaceのモデルカードではApache 2.0です。他のQwenモデルは条件が異なる場合があるため、商用利用の前に各モデルカードを確認してください。',
          },
        ],
      },
    },
    ctaText: '複数モデルの回答を並べて比べてみませんか？',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': 'https://www.promptquorum.com/ja/local-llms/qwen-vs-claude-vs-deepseek-local-2026',
      headline: 'Qwen 3.6・Claude Sonnet 5・DeepSeek API比較：ローカルかクラウドか（2026年）',
      description: 'Qwen 3.6 27Bのローカル実行とClaude Sonnet 5、DeepSeek APIを比較。メーカー公表ベンチマーク、17GBのモデルサイズ、API料金、データの処理場所を2026年版で確認。',
      inLanguage: 'ja',
      image: 'https://www.promptquorum.com/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-ja.webp',
      datePublished: '2026-05-16',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com?lang=ja' },
      about: [
        { '@type': 'Thing', name: 'Qwen 3.6 27B' },
        { '@type': 'Thing', name: 'Claude Sonnet 5' },
        { '@type': 'Thing', name: 'DeepSeek' },
        { '@type': 'Thing', name: 'ローカルLLM' },
        { '@type': 'Thing', name: 'GDPRデータ主権' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'vLLM' },
        { '@type': 'SoftwareApplication', name: 'LM Studio' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '#key-takeaways', '#benchmark-snapshot', '#verdict'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ja',
      name: 'Qwen 3.6 27B ハードウェアの選択肢',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'RTX 3090／RTX 4090（24GB）：17GBのモデルは収まるが、長いコンテキストの余裕は限られる',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '16GBのGPU：モデル全体は収まらない',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Mac mini M6 32GB（1,299ドルから。899ドルの基本モデルは16GB）',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Mac mini M5 Pro：24GBは1,699ドルから、64GBは2,699ドルから',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Mac Studio M5 Max／M5 Ultra：より大きなモデル向けにメモリを増やせる',
        },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/qwen-vs-claude-vs-deepseek-local-2026-overview-hero-ko.webp',
    title: 'Qwen 3.6, Claude Sonnet 5, DeepSeek API 비교: 2026년 로컬인가 클라우드인가',
    seoTitle: 'Qwen 3.6·Claude Sonnet 5·DeepSeek API 비교 2026',
    intro: 'Qwen 3.6 27B는 자체 하드웨어에서 실행할 수 있는 오픈 웨이트 모델입니다. Claude Sonnet 5와 DeepSeek 모델은 여기에서 유료 API로 다룹니다. 이 페이지는 벤치마크, 하드웨어, API 가격, 데이터 처리 위치에 대해 확인한 1차 자료의 내용을 비교합니다(마지막 업데이트 기준).',
    metaDescription: '로컬 Qwen 3.6 27B와 Claude Sonnet 5, DeepSeek API 비교: 개발사 공개 벤치마크, 17GB 모델 크기, API 가격과 데이터 처리 위치를 2026년 기준으로 확인했습니다.',
    publishDate: '2026-05-16',
    dateModified: '2026-12-13',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    audience: '운영 업무에서 로컬 LLM과 클라우드 LLM 중 선택하려는 개발자와 팀',
    primaryTerm: 'Qwen vs Claude vs DeepSeek 로컬 2026',
    leadAnswerBlock: '**조건에 맞춰 선택하십시오. Qwen 3.6 27B는 자체 하드웨어에서 실행됩니다(Q4_K_M 다운로드 17GB, Apache 2.0). Claude Sonnet 5는 100만 토큰당 입력 2달러, 출력 10달러입니다. DeepSeek은 deepseek-flash 입력 가격을 0.15~0.30달러로 안내하며, 개인정보처리방침에는 처리 위치가 중국으로 적혀 있습니다. 로컬에서 실행하는 것만으로 GDPR이나 개인정보보호법을 준수하게 되지는 않습니다.**',
    ctaText: '여러 모델의 답변을 나란히 비교해 보시겠습니까?',
    quickAnswerTop: {
      ko: {
        question: '2026년에는 Qwen 3.6 27B, Claude Sonnet 5, DeepSeek API 중 무엇을 써야 합니까?',
        answer: '데이터, 예산, 하드웨어에 따라 다릅니다. Qwen 3.6 27B는 토큰당 API 요금 없이 내 장비에서 실행할 수 있지만 하드웨어, 전기, 유지보수 비용이 듭니다. Claude Sonnet 5는 로컬 장비가 필요 없습니다(100만 토큰당 2달러/10달러). DeepSeek API는 표시 가격이 더 낮지만 개인정보처리방침상 처리 위치가 중국입니다. 실제 업무로 후보를 시험해 보십시오.',
        bullets: [
          'Qwen 3.6 27B: Q4_K_M 17GB, SWE-bench Verified 77.2%(개발사 공개 수치)',
          'Claude Sonnet 5: 100만 토큰당 입력 2달러/출력 10달러, 로컬 장비 불필요',
          'DeepSeek: deepseek-flash 100만 토큰당 입력 0.15~0.30달러/출력 0.60~1.20달러',
          '로컬 처리만으로는 개인정보 보호 법령 준수가 되지 않습니다',
          '당 사이트는 이 모델들을 벤치마크하지 않았으며 직접 비교 점수를 제시하지 않습니다',
        ],
        updatedDate: '2026-11',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '2026년 로컬 LLM 현황', anchor: '#landscape-2026' },
      { label: '벤치마크 스냅샷', anchor: '#benchmark-snapshot' },
      { label: '하드웨어 현실 점검', anchor: '#hardware-reality' },
      { label: 'GDPR 및 EU 관할권', anchor: '#gdpr-eu' },
      { label: '1M 토큰당 비용', anchor: '#cost-comparison' },
      { label: '디스패치 레이어 문제', anchor: '#dispatch-layer' },
      { label: '최종 평가', anchor: '#verdict' },
      { label: '관련 읽기', anchor: '#related-reading' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**벤치마크:** 모델 카드에 따르면 Qwen 3.6 27B의 SWE-bench Verified는 77.2%입니다. 확인한 Claude와 DeepSeek 페이지에는 대응하는 수치가 없어 순위를 매기지 않습니다.',
          '**API 가격:** Claude Sonnet 5는 100만 토큰당 입력 2달러/출력 10달러입니다. DeepSeek의 deepseek-flash는 0.15~0.30/0.60~1.20달러(비피크~피크)입니다.',
          '**하드웨어:** Q4_K_M 다운로드는 컨텍스트 메모리를 제외하고 17GB이므로 16GB 그래픽카드에는 전부 올라가지 않습니다.',
          '**데이터 보호:** 로컬 추론은 모델 제공업체로의 전송을 피할 수 있지만 다른 법적 의무를 없애 주지는 않습니다. 법률 자문이 아닙니다.',
          '**방법:** 실제 업무를 맡기기 전에 자신의 프롬프트로 각 모델을 시험하십시오.',
        ],
      },
      landscape: {
        id: 'landscape-2026',
        title: '2026년 로컬 LLM 현황',
        content: [
          'Qwen 3.6 27B는 Qwen 팀의 270억 파라미터 오픈 웨이트 모델이며, [모델 카드](https://huggingface.co/Qwen/Qwen3.6-27B)에 Apache 2.0 라이선스로 표시되어 있습니다.',
          'Claude Sonnet 5는 Anthropic의 API 모델로 [2026년 6월 30일 발표](https://www.anthropic.com/news/claude-sonnet-5)되었습니다. Anthropic 가격표에는 기본 가격이 같은 최신 모델 Claude Sonnet 5.5도 있습니다. [DeepSeek 가격 페이지](https://api-docs.deepseek.com/quick_start/pricing)에는 deepseek-flash와 deepseek-v4-pro가 있으며, 확인 당시 R2라는 모델은 없었습니다.',
          '프랑스에 본사를 둔 Mistral도 오픈 웨이트 모델과 API 모델을 제공하므로 함께 검토할 수 있습니다. 유럽 업체를 선택하는 것만으로 도입이 법령에 맞게 되는 것은 아닙니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen 3.6 27B는 자체 하드웨어에서 실행할 수 있고, Claude Sonnet 5와 DeepSeek 모델은 여기에서 유료 API로 비교합니다.',
          },
          {
            type: 'plain-terms',
            text: '로컬 LLM은 자신의 컴퓨터나 서버에서 실행되므로 모델 자체에는 클라우드 서비스가 필요 없습니다. 하지만 앱, 플러그인, 업데이트 확인, 로그, 백업이 데이터를 보내거나 저장할 수 있으니 전체 환경을 점검하십시오.',
          },
        ],
        columns: [
'모델',
'SWE-bench Verified',
'로컬 구성',
'입력/100만',
'출력/100만',
'데이터 처리'],
        rows: [
{ '모델': 'Qwen 3.6 27B(로컬)', 'SWE-bench Verified': '77.2%(개발사)', '로컬 구성': '17GB 다운로드', '입력/100만': 'API 요금 없음', '출력/100만': 'API 요금 없음', '데이터 처리': '내 장비' },
{ '모델': 'Claude Sonnet 5 (API)', 'SWE-bench Verified': '확인한 페이지에 없음', '로컬 구성': '불필요', '입력/100만': '$2', '출력/100만': '$10', '데이터 처리': '글로벌(기본) 또는 미국' },
{ '모델': 'deepseek-flash (API)', 'SWE-bench Verified': '확인한 페이지에 없음', '로컬 구성': '불필요', '입력/100만': '$0.15–0.30', '출력/100만': '$0.60–1.20', '데이터 처리': '중국(처리방침)' },
{ '모델': 'deepseek-v4-pro (API)', 'SWE-bench Verified': '확인한 페이지에 없음', '로컬 구성': '불필요', '입력/100만': '$0.66–1.32', '출력/100만': '$1.98–3.96', '데이터 처리': '중국(처리방침)' }],
      },
      benchmarks: {
        id: 'benchmark-snapshot',
        title: '벤치마크 스냅샷',
        content: '아래 수치는 [Qwen 3.6 27B 모델 카드](https://huggingface.co/Qwen/Qwen3.6-27B)의 개발사 공개 값이며 PromptQuorum이 재현하지 않았습니다. Claude Sonnet 5 발표 페이지에는 SWE-bench 점수가 없고, DeepSeek 벤치마크는 이 페이지에서 확인하지 않았습니다.',
        rows: [
          {
            '벤치마크': 'SWE-bench Verified',
            'Qwen 3.6 27B': '77.2%',
            'Claude Sonnet 5': '비교하지 않음',
            DeepSeek: '비교하지 않음',
          },
          {
            '벤치마크': 'SWE-bench Pro',
            'Qwen 3.6 27B': '53.5%',
            'Claude Sonnet 5': '비교하지 않음',
            DeepSeek: '비교하지 않음',
          },
          {
            '벤치마크': 'LiveCodeBench v6',
            'Qwen 3.6 27B': '83.9%',
            'Claude Sonnet 5': '비교하지 않음',
            DeepSeek: '비교하지 않음',
          },
          {
            '벤치마크': 'GPQA Diamond',
            'Qwen 3.6 27B': '87.8%',
            'Claude Sonnet 5': '비교하지 않음',
            DeepSeek: '비교하지 않음',
          },
        ],
        columns: ['벤치마크', 'Qwen 3.6 27B', 'Claude Sonnet 5', 'DeepSeek'],
        tableFormat: true,
        note: '시험 조건이 다른 점수는 직접 비교할 수 없습니다.',
        callouts: [
          {
            type: 'tip',
            text: '자신의 업무로 작은 테스트 세트를 만들어 각 모델에서 실행하고 오류, 속도, 비용을 비교하십시오.',
          },
        ],
      },
      hardware: {
        id: 'hardware-reality',
        title: '하드웨어 현실 점검',
        content: [
          '[Ollama 라이브러리](https://ollama.com/library/qwen3.6/tags)의 qwen3.6:27b Q4_K_M 다운로드는 17GB이며, 실행 중에는 컨텍스트용 메모리가 더 필요합니다. 24GB 그래픽카드나 통합 메모리가 충분한 Mac이면 여유가 있습니다. 16GB 카드에는 모델 전체가 올라가지 않아 시스템 RAM에서 도는 부분이 느려집니다.',
          '속도는 측정하지 않았습니다. “메모리 대역폭의 60~80% ÷ 모델 파일 크기”라는 어림 계산으로는 RTX 3090(936GB/s)에서 초당 약 33~44토큰, Mac mini M5 Pro(307GB/s)에서 약 11~14토큰입니다. 실제 결과는 다를 수 있습니다.',
        ],
        items: [
          'RTX 3090 또는 RTX 4090(24GB): 17GB 모델은 들어가지만 긴 컨텍스트 여유는 제한적',
          '16GB 그래픽카드: 모델 전체를 담기에 부족',
          'Mac mini M6 32GB(1,299달러부터, 899달러 기본형은 16GB)',
          'Mac mini M5 Pro: 24GB 1,699달러부터, 64GB 2,699달러부터',
          'Mac Studio M5 Max 또는 M5 Ultra: 더 큰 모델을 위한 더 많은 메모리',
          '미국 정가 기준이며 국가별로 다릅니다',
        ],
        callouts: [
          {
            type: 'warning',
            text: '컨텍스트 길이를 직접 설정하십시오(Ollama의 num_ctx). 기본값은 코딩에 너무 짧을 수 있고, 길게 설정하면 메모리를 더 사용합니다.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr-eu',
        title: 'GDPR 및 EU 관할권',
        content: [
          '[GDPR 제5장(제44조 이하)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)은 개인정보를 EU/EEA 밖으로 이전하는 조건을 정합니다. 유럽연합 집행위원회의 [적정성 결정 목록](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)에서 미국은 EU-미국 데이터 프라이버시 프레임워크에 참여하는 기업만 해당되며 중국은 없습니다. 한국의 개인정보보호법에도 국외 이전에 관한 별도 규정이 있습니다.',
          'Anthropic의 [데이터 상주 페이지](https://platform.claude.com/docs/en/manage-claude/data-residency)는 자체 API의 추론 지역으로 글로벌과 미국만, 워크스페이스 저장 위치로 미국만 안내하며 EU 옵션은 없습니다. 다른 플랫폼에는 별도의 지역 조건이 있습니다. [DeepSeek 개인정보처리방침](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)(2026년 2월 10일)은 개인정보를 중국에서 처리하고 저장한다고 밝힙니다. API를 명시하지는 않으므로 적용되는 API 약관을 확인하십시오.',
          'Qwen을 로컬에서 실행하면 프롬프트를 모델 제공업체에 보내지 않을 수 있습니다. 그것만으로 법령을 준수하게 되지는 않으며, 적법한 처리 근거, 안전 조치, 보관 기간 규칙, 필요한 경우의 영향평가 등이 여전히 필요합니다. EU AI법 적용 여부는 실행 위치뿐 아니라 역할과 용도에 따라 달라집니다. 일반적인 정보이며 법률 자문이 아닙니다. 개인정보 보호책임자나 변호사와 상담하십시오.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 추론은 데이터 전송 한 단계를 없앨 수 있지만, 그것만으로 시스템이 법령을 준수하게 되지는 않습니다.',
          },
          {
            type: 'plain-terms',
            text: '이름, 이메일 등 개인정보가 담긴 프롬프트를 온라인 AI 서비스에 보낸다면 누가 받는지, 어디서 처리하는지, 법적 근거가 무엇인지 확인하십시오. 법률 자문이 아닙니다.',
          },
        ],
      },
      cost: {
        id: 'cost-comparison',
        title: '1M 토큰당 비용',
        content: '100만 토큰당 정가이며 마지막 업데이트 때 확인했습니다: [Anthropic 가격](https://platform.claude.com/docs/en/about-claude/pricing), [DeepSeek 가격](https://api-docs.deepseek.com/quick_start/pricing). DeepSeek 범위는 비피크~피크이며 캐시 미적중 입력 기준입니다.',
        rows: [
          {
            '모델': 'deepseek-flash',
            '입력($/100만)': '$0.15–0.30',
            '출력($/100만)': '$0.60–1.20',
            '입력 3억 토큰': '$45–90',
            'EU 데이터 점검': '적정성 결정 없음(중국)',
          },
          {
            '모델': 'deepseek-v4-pro',
            '입력($/100만)': '$0.66–1.32',
            '출력($/100만)': '$1.98–3.96',
            '입력 3억 토큰': '$198–396',
            'EU 데이터 점검': '적정성 결정 없음(중국)',
          },
          {
            '모델': 'Claude Sonnet 5',
            '입력($/100만)': '$2',
            '출력($/100만)': '$10',
            '입력 3억 토큰': '$600',
            'EU 데이터 점검': '근거와 지역 확인',
          },
          {
            '모델': 'Qwen 3.6 27B(로컬)',
            '입력($/100만)': 'API 요금 없음',
            '출력($/100만)': 'API 요금 없음',
            '입력 3억 토큰': '하드웨어+전기',
            'EU 데이터 점검': '법적 의무는 유지',
          },
        ],
        columns: ['모델', '입력($/100만)', '출력($/100만)', '입력 3억 토큰', 'EU 데이터 점검'],
        tableFormat: true,
        note: '3억 토큰 열은 입력만 계산하며 캐시·배치 할인, 세금, 환율은 제외합니다.',
        items: [
          '**손익분기점:** 하드웨어 비용을 (월 API 요금에서 월 전기료와 유지비를 뺀 값)으로 나누십시오. 직접 받은 견적을 사용하십시오. 사용량에 따라 결과가 크게 달라집니다.',
          '**처리량부터 확인:** 초당 14토큰 추정치라면 장비 한 대가 30일 내내 출력해도 약 3,600만 토큰입니다. 큰 작업량에는 장비가 더 필요할 수 있습니다.',
        ],
      },
      dispatch: {
        id: 'dispatch-layer',
        title: '디스패치 레이어 문제',
        content: [
          '모든 작업을 한 모델이 맡을 필요는 없습니다. 라우팅 계층은 직접 정한 규칙에 따라 요청을 나눌 수 있습니다. 예를 들어 데이터 민감도를 먼저, 그다음 작업 유형과 예산을 봅니다.',
          '아래 예시는 설명용 의사 설정이며 PromptQuorum이나 다른 제품의 설정 파일 형식이 아닙니다. PromptQuorum은 하나의 프롬프트를 여러 모델에 보내 답변을 비교할 수 있게 합니다.',
        ],
        codeBlock: '# Illustrative pseudo-configuration (not a product file format)\nrouting_rules:\n  - match: { data_class: personal_or_confidential }\n    model: local_qwen\n    cloud_fallback: false\n\n  - match: { task: code_generation }\n    model: local_qwen\n    fallback: [claude_sonnet_5]\n\n  - match: { task: bulk_summaries, data_class: non_personal }\n    model: deepseek_api   # only if its terms are acceptable\n\n  - match: { task: default, data_class: non_personal }\n    model: claude_sonnet_5',
        codeLanguage: 'YAML',
        items: [
          '시스템 밖으로 나가면 안 되는 데이터에는 클라우드 대체 경로를 차단하십시오. 자동 전환은 이 규칙을 깨뜨립니다.',
          '개인정보를 키워드만으로 판별하지 마십시오. 분류는 놓치는 경우가 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '몇 가지 명확한 규칙으로 시작하고, 작업마다 사용한 모델을 기록하며, 품질과 비용을 정기적으로 점검하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '최종 평가',
        content: [
          '확인한 자료에는 세 모델을 같은 조건으로 비교한 벤치마크가 없으므로 종합 우승자를 정하지 않습니다.',
          '가중치를 자체 하드웨어에 두고 17GB 모델을 실행할 수 있다면 로컬 Qwen 3.6 27B를, 로컬 장비 없는 호스팅 모델을 원하면 Claude Sonnet 5를, 가격·약관·처리 위치를 수용할 수 있는 작업이라면 DeepSeek API를 검토하십시오.',
          '개인정보나 기밀 데이터라면 로컬을 포함해 어떤 방식이든 사용 전에 법률·계약 문제를 확인하십시오. 법률 자문이 아닙니다.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[Qwen 3을 로컬로 실행하는 방법 — 2026 전체 설정 가이드](/ko/local-llms/run-qwen-locally-guide-2026)',
          '[Qwen Coder vs DeepSeek vs Mistral: 로컬 코딩 벤치마크 2026](/ko/local-llms/qwen-coder-vs-deepseek-mistral-local-2026)',
          '[로컬 LLM 프라이버시 선언문 2026](/ko/local-llms/qwen-gdpr-privacy-manifesto-2026)',
          '[2026년 코딩 최고 로컬 LLM](/ko/local-llms/best-local-llms-for-coding)',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Qwen 3.6 27B가 Claude Sonnet 5보다 낫습니까?',
            a: '이 페이지로는 판단할 수 없습니다. 모델 카드의 SWE-bench Verified는 77.2%이지만 Anthropic 발표 페이지에는 SWE-bench 점수가 없습니다. 두 모델을 실제 업무로 시험하십시오.',
          },
          {
            q: 'EU 개인정보에 DeepSeek API를 사용할 수 있습니까?',
            a: '사전 확인 없이는 안 됩니다. 개인정보처리방침상 처리 위치는 중국이며, EU는 중국에 대한 적정성 결정을 내리지 않았습니다. 유효한 이전 수단, 평가, 그 밖의 GDPR 요건이 필요합니다. 개인정보 보호책임자나 변호사와 상담하십시오. 법률 자문이 아닙니다.',
          },
          {
            q: 'Qwen 3.6 27B에는 어떤 하드웨어가 필요합니까?',
            a: 'Q4_K_M 다운로드는 컨텍스트를 제외하고 17GB입니다. 24GB 그래픽카드나 통합 메모리 32GB 이상의 Mac이 현실적인 출발점이며, 16GB 카드에는 전체가 올라가지 않습니다.',
          },
          {
            q: '로컬 모델과 클라우드 모델에 작업을 어떻게 나눕니까?',
            a: '애플리케이션에 규칙을 정하십시오. 데이터 민감도를 먼저, 그다음 작업 유형과 예산입니다. 클라우드로 넘겨도 되는 대상을 정하고 모든 결정을 기록하십시오.',
          },
          {
            q: 'Qwen 3.6 27B의 라이선스는 무엇입니까?',
            a: 'Hugging Face 모델 카드에는 Apache 2.0으로 표시되어 있습니다. 다른 Qwen 모델은 조건이 다를 수 있으니 상업적 이용 전에 각 모델 카드를 확인하십시오.',
          },
        ],
      },
    },
  },
};
