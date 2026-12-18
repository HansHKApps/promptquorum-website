import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-en.webp',
    title: 'Is Qwen GDPR Compliant?',
    dateModified: '2026-12-13',
    seoTitle: 'Is Qwen GDPR Compliant? 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Running Qwen locally avoids a third-country transfer for inference, but does not by itself make you GDPR compliant. The Qwen API needs a region check.',
    publishDate: '2026-05-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    current_models_mentioned: ['Qwen3 14B', 'Qwen3 8B'],
    current_hardware_mentioned: ['RTX 3080', 'RTX 4070'],
    educationalLevel: 'Intermediate',
    audience: 'DPOs, IT leads, and developers in GDPR-regulated organisations',
    parentArticle: '/local-llms/qwen-gdpr-privacy-manifesto-2026',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Is Qwen GDPR compliant?',
        answer: 'Running Qwen on your own hardware keeps prompts on your infrastructure, so inference itself creates no Article 44 third-country transfer. That does not by itself make your processing GDPR compliant. With the Qwen API via Alibaba Cloud, it depends on the region and deployment mode: processing outside the EU needs a transfer mechanism such as Standard Contractual Clauses plus a Transfer Impact Assessment.',
        bullets: [
          'Local Qwen: no inference data leaves your server, so no Article 44 transfer for that step',
          'Qwen API (Alibaba Cloud): requires SCCs + TIA under post-Schrems II rules',
          'Recommended: Qwen3 14B or Qwen3 8B locally via Ollama for data-sensitive tasks',
        ],
        updatedDate: '2026-09',
      },
      de: { question: 'Ist Qwen DSGVO-konform?', answer: 'Läuft Qwen auf eigener Hardware, bleiben die Prompts in Ihrer Infrastruktur; die Inferenz selbst löst also keinen Drittlandtransfer nach Artikel 44 aus. Damit ist Ihre Verarbeitung aber noch nicht automatisch DSGVO-konform. Bei der Qwen-API über Alibaba Cloud kommt es auf Region und Bereitstellungsmodus an: Eine Verarbeitung außerhalb der EU braucht einen Übermittlungsmechanismus wie Standardvertragsklauseln samt Transferfolgenabschätzung.', bullets: ['Lokales Qwen: Bei der Inferenz verlassen keine Daten den Server, für diesen Schritt also kein Artikel-44-Transfer', 'Qwen-API (Alibaba Cloud): erfordert SCC + TIA nach Post-Schrems-II-Regeln', 'Empfehlung: Qwen3 14B oder Qwen3 8B lokal über Ollama für datensensible Aufgaben'], updatedDate: '2026-09' },
      fr: { question: 'Qwen est-il conforme au RGPD ?', answer: 'Exécuté sur votre propre matériel, Qwen garde les prompts dans votre infrastructure : l\'inférence elle-même ne crée aucun transfert vers un pays tiers au sens de l\'Article 44. Cela ne rend pas à lui seul votre traitement conforme au RGPD. Avec l\'API Qwen via Alibaba Cloud, tout dépend de la région et du mode de déploiement : un traitement hors UE exige un mécanisme de transfert, par exemple des Clauses Contractuelles Types et une Évaluation d\'Impact de Transfert.', bullets: ['Qwen local : aucune donnée ne quitte votre serveur pour l\'inférence, donc pas de transfert au titre de l\'Article 44 à cette étape', 'API Qwen (Alibaba Cloud) : nécessite CCT + EIT selon les règles post-Schrems II', 'Recommandé : Qwen3 14B ou Qwen3 8B en local via Ollama pour les tâches sensibles'], updatedDate: '2026-09' },
      ja: { question: 'QwenはGDPR準拠ですか？', answer: '自社ハードウェアでQwenを実行すればプロンプトは自社インフラ内にとどまるため、推論そのものは第44条の第三国転送を生じません。ただし、それだけで処理全体がGDPR準拠になるわけではありません。Alibaba Cloud経由のQwen APIはリージョンと展開モードによります。EU域外で処理する場合は、標準契約条項と転送影響評価などの移転手段が必要です。', bullets: ['ローカルQwen：推論でデータがサーバー外に出ないため、この工程では第44条の転送なし', 'Qwen API（Alibaba Cloud）：Post-Schrems II規則下でSCC + TIAが必要', '推奨：データ機密タスクにはOllama経由でQwen3 14BまたはQwen3 8Bをローカル実行'], updatedDate: '2026-09' },
      zh: { question: 'Qwen符合GDPR吗？', answer: '在自有硬件上运行Qwen时，提示词留在您的基础设施内，因此推理本身不会产生第44条规定的第三国转移。但这本身并不使您的数据处理自动符合GDPR。通过阿里云使用Qwen API则取决于区域和部署模式：在欧盟以外处理需要传输机制，例如标准合同条款加传输影响评估。', bullets: ['本地Qwen：推理时数据不离开服务器，该环节不涉及第44条转移', 'Qwen API（阿里云）：Post-Schrems II规则下需要SCCs + TIA', '推荐：数据敏感任务使用Ollama本地运行Qwen3 14B或Qwen3 8B'], updatedDate: '2026-09' },
      es: { question: '¿Es Qwen compatible con el RGPD?', answer: 'Si ejecutas Qwen en tu propio hardware, los prompts se quedan en tu infraestructura, así que la inferencia en sí no genera ninguna transferencia a terceros países según el Artículo 44. Eso no basta para que tu tratamiento cumpla el RGPD. Con la API de Qwen a través de Alibaba Cloud depende de la región y del modo de despliegue: tratar datos fuera de la UE exige un mecanismo de transferencia, como Cláusulas Contractuales Tipo más una Evaluación de Impacto de Transferencia.', bullets: ['Qwen local: ningún dato sale de tu servidor en la inferencia, así que ese paso no implica transferencia según el Artículo 44', 'API de Qwen (Alibaba Cloud): requiere CCT + EIT según las reglas post-Schrems II', 'Recomendado: Qwen3 14B o Qwen3 8B localmente via Ollama para tareas con datos sensibles'], updatedDate: '2026-09' },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Local Qwen keeps prompts on your server, so inference itself creates no Article 44 third-country transfer. Other GDPR duties still apply',
          'Qwen API via Alibaba Cloud requires Standard Contractual Clauses + Transfer Impact Assessment — the same burden as OpenAI or Anthropic API',
          'Apache 2.0 weights can be downloaded and run offline, which supports data protection by design under Article 25 but does not satisfy it on its own',
          'For data-sensitive tasks (HR, legal, medical), local Qwen is the lower-risk path over any cloud LLM API',
          'This is not legal advice. Ask your Data Protection Officer or qualified counsel about your case',
        ],
      },
      body1: {
        title: 'Local Qwen and GDPR: Why the Architecture Matters',
        content: [
          '<strong>GDPR Article 44 prohibits transferring personal data to a country outside the EU without an adequate legal basis. When you run Qwen locally, no data transfer occurs — the model processes everything on your hardware, inside your jurisdiction. That is why local deployment is the most defensible GDPR position.</strong>',
          'The Qwen model weights (Qwen3 14B, Qwen3 8B) are released under Apache 2.0. This means you can download them and run them on your own server, and the licence grant is perpetual. Keeping prompts on your own hardware supports data protection by design (Article 25), provided the surrounding tools send nothing externally.',
          'Run Qwen locally via Ollama: <code>ollama run qwen3:14b</code> for general tasks, or <code>ollama run qwen3:8b</code> for lighter hardware. The 14B model needs 10–12 GB VRAM at Q4_K_M (a standard RTX 3080 or RTX 4070 is sufficient); the 8B model runs on 6–8 GB VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Running Qwen locally means no prompt data leaves your infrastructure for inference, which removes the Article 44 transfer question for that step.' },
          { type: 'plain-terms', text: 'Running Qwen on your own computer or server means your prompts stay on your machine. That removes one GDPR question, the transfer abroad. You still need a lawful basis, security measures and records for the personal data you process.' },
        ],
      },
      body2: {
        title: 'Qwen API via Alibaba Cloud — A Different Risk Profile',
        content: [
          '<strong>Where the Qwen API via Alibaba Cloud processes data depends on the region and deployment mode you choose; Alibaba Cloud lists regions including China (Beijing), Singapore, the US and Germany (Frankfurt). Processing personal data outside the EU is a third-country transfer under GDPR Article 44.</strong> China has no EU adequacy decision, so a transfer there needs a mechanism such as Standard Contractual Clauses (SCCs) plus a Transfer Impact Assessment (TIA).',
          'Transfers to other non-EU cloud LLMs raise the same kind of question, although US providers certified under the EU-US Data Privacy Framework can rely on its adequacy decision. For China, the TIA should also consider laws such as the National Intelligence Law, which can require organisations to cooperate with state authorities.',
          'If you must use the Qwen API, use it only for non-personal data (e.g., public documents, code generation with no PII). For personal or business-confidential data, use local deployment instead.',
        ],
        columns: ['Deployment', 'Data leaves server?', 'GDPR Article 44 applies?', 'Action needed'],
        rows: [
          { 'Deployment': 'Qwen local (Ollama)', 'Data leaves server?': 'No', 'GDPR Article 44 applies?': 'No', 'Action needed': 'No Article 44 transfer for inference' },
          { 'Deployment': 'Qwen API (Alibaba Cloud)', 'Data leaves server?': 'Yes', 'GDPR Article 44 applies?': 'Yes', 'Action needed': 'SCCs + TIA if processed outside the EU' },
          { 'Deployment': 'Claude / OpenAI (EU region)', 'Data leaves server?': 'Yes (EU)', 'GDPR Article 44 applies?': 'Partial', 'Action needed': 'SCCs still required; TIA may be lighter' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers: Qwen and GDPR',
        faqs: [
          {
            q: 'Does running Qwen locally satisfy GDPR Article 25?',
            a: 'It helps, but it is not enough on its own. Article 25 requires data protection by design and default. Running Qwen locally on an isolated server, with no outbound network calls, is one such technical measure. You still need measures such as disk encryption (dm-crypt or FileVault), access controls, data minimisation and retention rules.',
          },
          {
            q: 'Is Alibaba Cloud GDPR compliant?',
            a: 'Alibaba Cloud states that it supports GDPR compliance and offers a Frankfurt region. Whether your use complies depends on your contract, region, deployment mode and processing. The Qwen API ([api.qwen.ai](https://api.qwen.ai)) may be a separate product, so verify which region processes your requests.',
          },
          {
            q: 'Which Qwen model is best for GDPR-sensitive workflows?',
            a: 'For 12 GB VRAM: Qwen3 14B at Q4_K_M (general tasks) or Qwen2.5-Coder 14B (code-heavy workflows). For 6–8 GB VRAM: Qwen3 8B at Q4_K_M. Both run fully offline via Ollama. See the <a href="/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">complete GDPR Qwen setup guide</a> for Ollama installation steps.',
          },
          {
            q: 'Do I need a Data Processing Agreement with Ollama?',
            a: 'No. Ollama is a local runtime — it has no server component and processes no data on your behalf. There is no DPA required because Ollama is not a data processor under GDPR Article 28. The model runs entirely on your hardware.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[How to Set Up Qwen Locally for GDPR-Conscious Workflows](/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Is DeepSeek GDPR Safe to Use?](/prompt-bites/is-deepseek-gdpr-safe)',
          '[Can a Local LLM Help with GDPR Compliance?](/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-de.webp',
    title: 'Ist Qwen DSGVO-konform?',
    seoTitle: 'Ist Qwen DSGVO-konform? 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Lokales Qwen vermeidet bei der Inferenz den Drittlandtransfer, macht Sie aber nicht allein DSGVO-konform. Bei der Qwen-API zählt die Region.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      de: {
        question: 'Ist Qwen DSGVO-konform?',
        answer: 'Läuft Qwen auf eigener Hardware, bleiben die Prompts in Ihrer Infrastruktur; die Inferenz selbst löst also keinen Drittlandtransfer nach Artikel 44 aus. Damit ist Ihre Verarbeitung aber noch nicht automatisch DSGVO-konform. Bei der Qwen-API über Alibaba Cloud kommt es auf Region und Bereitstellungsmodus an: Eine Verarbeitung außerhalb der EU braucht einen Übermittlungsmechanismus wie Standardvertragsklauseln samt Transferfolgenabschätzung.',
        bullets: [
          'Lokales Qwen: Bei der Inferenz verlassen keine Daten den Server, für diesen Schritt also kein Artikel-44-Transfer',
          'Qwen-API (Alibaba Cloud): SCC + TIA nach Post-Schrems-II erforderlich',
          'Empfehlung: Qwen3 14B oder Qwen3 8B lokal via Ollama für datensensible Aufgaben',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Lokales Qwen hält die Prompts auf Ihrem Server; die Inferenz selbst löst keinen Drittlandtransfer nach Artikel 44 aus. Die übrigen DSGVO-Pflichten bleiben bestehen',
          'Qwen-API über Alibaba Cloud erfordert Standardvertragsklauseln + Transferfolgenabschätzung — dieselbe Anforderung wie bei OpenAI oder Anthropic-API',
          'Apache-2.0-Gewichte lassen sich herunterladen und offline betreiben. Das unterstützt den Datenschutz durch Technikgestaltung nach Artikel 25, erfüllt ihn aber nicht allein',
          'Für datensensible Aufgaben (HR, Recht, Medizin) ist lokales Qwen der risikoärmere Weg gegenüber jeder Cloud-LLM-API',
          'Dies ist keine Rechtsberatung. Klären Sie Ihren Fall mit Ihrem Datenschutzbeauftragten oder einem Rechtsberater',
        ],
      },
      body1: {
        title: 'Lokales Qwen und DSGVO: Warum die Architektur zählt',
        content: [
          '<strong>DSGVO-Artikel 44 verbietet die Übermittlung personenbezogener Daten in ein Land außerhalb der EU ohne angemessene Rechtsgrundlage. Wenn Sie Qwen lokal betreiben, findet keine Datenübermittlung statt — das Modell verarbeitet alles auf Ihrer Hardware innerhalb Ihrer Jurisdiktion. Das ist der Grund, warum die lokale Bereitstellung die am besten verteidigbare DSGVO-Position ist.</strong>',
          'Die Qwen-Modellgewichte (Qwen3 14B, Qwen3 8B) werden unter Apache 2.0 veröffentlicht. Sie können sie herunterladen und auf eigenem Server betreiben; die Lizenz wird unbefristet erteilt. Bleiben die Prompts auf Ihrer Hardware, unterstützt das den Datenschutz durch Technikgestaltung (Artikel 25), sofern die umgebenden Werkzeuge nichts nach außen senden.',
          'Betreiben Sie Qwen lokal via Ollama: <code>ollama run qwen3:14b</code> für allgemeine Aufgaben oder <code>ollama run qwen3:8b</code> für schwächere Hardware. Das 14B-Modell benötigt 10–12 GB VRAM bei Q4_K_M (eine Standard-RTX-3080 oder RTX-4070 ist ausreichend); das 8B-Modell läuft mit 6–8 GB VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Beim lokalen Betrieb von Qwen verlassen für die Inferenz keine Prompt-Daten Ihre Infrastruktur, womit für diesen Schritt die Frage der Übermittlung nach Artikel 44 entfällt.' },
          { type: 'plain-terms', text: 'Qwen auf Ihrem eigenen Computer oder Server bedeutet: Ihre Prompts bleiben auf Ihrem Gerät. Damit entfällt eine DSGVO-Frage, nämlich die Übermittlung ins Ausland. Rechtsgrundlage, Sicherheitsmaßnahmen und Dokumentation brauchen Sie für personenbezogene Daten trotzdem.' },
        ],
      },
      body2: {
        title: 'Qwen-API über Alibaba Cloud — ein anderes Risikoprofil',
        content: [
          '<strong>Wo die Qwen-API über Alibaba Cloud Daten verarbeitet, hängt von der gewählten Region und dem Bereitstellungsmodus ab; Alibaba Cloud nennt unter anderem China (Peking), Singapur, die USA und Deutschland (Frankfurt). Eine Verarbeitung personenbezogener Daten außerhalb der EU ist ein Drittlandtransfer nach DSGVO-Artikel 44.</strong> Für China gibt es keinen Angemessenheitsbeschluss der EU; eine Übermittlung dorthin braucht einen Mechanismus wie Standardvertragsklauseln (SCC) samt Transferfolgenabschätzung (TIA).',
          'Auch bei anderen Cloud-LLMs außerhalb der EU stellt sich diese Frage, wobei sich US-Anbieter mit Zertifizierung unter dem EU-US Data Privacy Framework auf dessen Angemessenheitsbeschluss stützen können. Für China sollte die TIA auch Gesetze wie das Nationale Geheimdienstgesetz berücksichtigen, das Organisationen zur Zusammenarbeit mit staatlichen Stellen verpflichten kann.',
          'Wenn Sie die Qwen-API verwenden müssen, tun Sie dies nur für nicht-personenbezogene Daten (z. B. öffentliche Dokumente, Code-Generierung ohne personenbezogene Daten). Für personenbezogene oder geschäftlich vertrauliche Daten verwenden Sie stattdessen die lokale Bereitstellung.',
        ],
        columns: ['Bereitstellung', 'Daten verlassen Server?', 'DSGVO-Artikel 44 gilt?', 'Erforderliche Maßnahme'],
        rows: [
          { 'Bereitstellung': 'Qwen lokal (Ollama)', 'Daten verlassen Server?': 'Nein', 'DSGVO-Artikel 44 gilt?': 'Nein', 'Erforderliche Maßnahme': 'Kein Artikel-44-Transfer bei der Inferenz' },
          { 'Bereitstellung': 'Qwen-API (Alibaba Cloud)', 'Daten verlassen Server?': 'Ja', 'DSGVO-Artikel 44 gilt?': 'Ja', 'Erforderliche Maßnahme': 'SCC + TIA bei Verarbeitung außerhalb der EU' },
          { 'Bereitstellung': 'Claude / OpenAI (EU-Region)', 'Daten verlassen Server?': 'Ja (EU)', 'DSGVO-Artikel 44 gilt?': 'Teilweise', 'Erforderliche Maßnahme': 'SCC noch erforderlich; TIA kann leichter sein' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten: Qwen und DSGVO',
        faqs: [
          {
            q: 'Erfüllt der lokale Betrieb von Qwen DSGVO-Artikel 25?',
            a: 'Er hilft, reicht aber allein nicht. Artikel 25 fordert Datenschutz durch Technikgestaltung und datenschutzfreundliche Voreinstellungen. Qwen auf einem isolierten Server ohne ausgehende Verbindungen zu betreiben, ist eine solche technische Maßnahme. Hinzukommen müssen etwa Festplattenverschlüsselung, Zugriffskontrollen, Datenminimierung und Löschfristen.',
          },
          {
            q: 'Ist Alibaba Cloud DSGVO-konform?',
            a: 'Alibaba Cloud gibt an, die DSGVO-Konformität zu unterstützen, und bietet eine Region Frankfurt. Ob Ihre Nutzung konform ist, hängt von Vertrag, Region, Bereitstellungsmodus und Verarbeitung ab. Die Qwen-API ([api.qwen.ai](https://api.qwen.ai)) kann ein separates Produkt sein; prüfen Sie, welche Region Ihre Anfragen verarbeitet.',
          },
          {
            q: 'Welches Qwen-Modell ist am besten für DSGVO-sensible Workflows?',
            a: 'Für 12 GB VRAM: Qwen3 14B bei Q4_K_M (allgemeine Aufgaben) oder Qwen2.5-Coder 14B (code-intensive Workflows). Für 6–8 GB VRAM: Qwen3 8B bei Q4_K_M. Beide laufen vollständig offline via Ollama. Vollständige Einrichtungsschritte finden Sie im <a href="/de/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">vollständigen DSGVO-Qwen-Einrichtungsleitfaden</a>.',
          },
          {
            q: 'Benötige ich einen Auftragsverarbeitungsvertrag mit Ollama?',
            a: 'Nein. Ollama ist eine lokale Laufzeitumgebung — sie hat keine Serverkomponente und verarbeitet keine Daten in Ihrem Auftrag. Es ist kein AVV erforderlich, da Ollama kein Auftragsverarbeiter nach DSGVO-Artikel 28 ist. Das Modell läuft vollständig auf Ihrer Hardware.',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Literatur',
        items: [
          '[Qwen lokal einrichten für DSGVO-bewusste Workflows](/de/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Ist DeepSeek DSGVO-sicher?](/de/prompt-bites/is-deepseek-gdpr-safe)',
          '[Kann ein lokales LLM bei der DSGVO-Compliance helfen?](/de/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-fr.webp',
    title: 'Qwen est-il conforme au RGPD ?',
    seoTitle: 'Qwen conforme RGPD 2026 ? | Prompt Bites | PromptQuorum',
    metaDescription: 'Qwen en local évite un transfert hors UE pour l\'inférence, sans vous rendre à lui seul conforme au RGPD. Pour l\'API Qwen, vérifiez la région.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      fr: {
        question: 'Qwen est-il conforme au RGPD ?',
        answer: 'Exécuté sur votre propre matériel, Qwen garde les prompts dans votre infrastructure : l\'inférence elle-même ne crée aucun transfert vers un pays tiers au sens de l\'Article 44. Cela ne rend pas à lui seul votre traitement conforme au RGPD. Avec l\'API Qwen via Alibaba Cloud, tout dépend de la région et du mode de déploiement : un traitement hors UE exige un mécanisme de transfert, par exemple des Clauses Contractuelles Types et une Évaluation d\'Impact de Transfert.',
        bullets: [
          'Qwen local : aucune donnée ne quitte votre serveur pour l\'inférence, donc pas de transfert au titre de l\'Article 44 à cette étape',
          'API Qwen (Alibaba Cloud) : CCT + EIT requis selon les règles post-Schrems II',
          'Recommandé : Qwen3 14B ou Qwen3 8B en local via Ollama pour les tâches sensibles',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen en local garde les prompts sur votre serveur : l\'inférence elle-même ne crée aucun transfert au titre de l\'Article 44. Les autres obligations du RGPD demeurent',
          'L\'API Qwen via Alibaba Cloud nécessite des CCT + EIT — la même contrainte qu\'avec l\'API OpenAI ou Anthropic',
          'Les poids sous Apache 2.0 peuvent être téléchargés et exécutés hors ligne, ce qui favorise la protection des données dès la conception (Article 25) sans suffire à elle seule',
          'Pour les tâches sensibles (RH, juridique, médical), Qwen local est la voie la moins risquée face à toute API LLM cloud',
          'Ceci ne constitue pas un conseil juridique. Soumettez votre cas à votre DPO ou à un juriste',
        ],
      },
      body1: {
        title: 'Qwen en local et RGPD : pourquoi l\'architecture compte',
        content: [
          '<strong>L\'Article 44 du RGPD interdit le transfert de données personnelles vers un pays hors UE sans base légale adéquate. Lorsque vous exécutez Qwen localement, aucun transfert de données n\'a lieu — le modèle traite tout sur votre matériel, dans votre juridiction. C\'est pourquoi le déploiement local est la position RGPD la plus défendable.</strong>',
          'Les poids des modèles Qwen (Qwen3 14B, Qwen3 8B) sont publiés sous Apache 2.0. Vous pouvez les télécharger et les exécuter sur votre propre serveur, et la licence est accordée à titre perpétuel. Garder les prompts sur votre matériel favorise la protection des données dès la conception (Article 25), à condition que les outils autour n\'envoient rien à l\'extérieur.',
          'Exécutez Qwen localement via Ollama : <code>ollama run qwen3:14b</code> pour les tâches générales, ou <code>ollama run qwen3:8b</code> pour du matériel plus léger. Le modèle 14B nécessite 10–12 Go de VRAM en Q4_K_M (une RTX 3080 ou RTX 4070 standard suffit) ; le modèle 8B fonctionne avec 6–8 Go de VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'En exécutant Qwen en local, aucune donnée de prompt ne quitte votre infrastructure pour l\'inférence, ce qui écarte la question du transfert de l\'Article 44 pour cette étape.' },
          { type: 'plain-terms', text: 'Exécuter Qwen sur votre ordinateur ou serveur signifie que vos prompts restent sur votre machine. Cela règle une question du RGPD, le transfert à l\'étranger. Il vous faut toujours une base légale, des mesures de sécurité et une documentation pour les données personnelles traitées.' },
        ],
      },
      body2: {
        title: 'L\'API Qwen via Alibaba Cloud — un profil de risque différent',
        content: [
          '<strong>Le lieu de traitement de l\'API Qwen via Alibaba Cloud dépend de la région et du mode de déploiement choisis ; Alibaba Cloud cite notamment la Chine (Pékin), Singapour, les États-Unis et l\'Allemagne (Francfort). Traiter des données personnelles hors UE constitue un transfert vers un pays tiers au sens de l\'Article 44 du RGPD.</strong> La Chine ne bénéficie pas d\'une décision d\'adéquation de l\'UE : un transfert vers ce pays exige un mécanisme comme les Clauses Contractuelles Types (CCT) et une Évaluation d\'Impact de Transfert (EIT).',
          'La même question se pose pour d\'autres LLM cloud hors UE, même si les fournisseurs américains certifiés au titre du cadre de protection des données UE-États-Unis peuvent s\'appuyer sur sa décision d\'adéquation. Pour la Chine, l\'EIT doit aussi tenir compte de lois comme la loi sur le renseignement national, qui peut obliger les organisations à coopérer avec les autorités.',
          'Si vous devez utiliser l\'API Qwen, réservez-la aux données non personnelles (ex. : documents publics, génération de code sans PII). Pour les données personnelles ou confidentielles, utilisez le déploiement local.',
        ],
        columns: ['Déploiement', 'Données quittent le serveur ?', 'Article 44 RGPD s\'applique ?', 'Action requise'],
        rows: [
          { 'Déploiement': 'Qwen local (Ollama)', 'Données quittent le serveur ?': 'Non', 'Article 44 RGPD s\'applique ?': 'Non', 'Action requise': 'Pas de transfert Article 44 à l\'inférence' },
          { 'Déploiement': 'API Qwen (Alibaba Cloud)', 'Données quittent le serveur ?': 'Oui', 'Article 44 RGPD s\'applique ?': 'Oui', 'Action requise': 'CCT + EIT si traitement hors UE' },
          { 'Déploiement': 'Claude / OpenAI (région UE)', 'Données quittent le serveur ?': 'Oui (UE)', 'Article 44 RGPD s\'applique ?': 'Partiel', 'Action requise': 'CCT toujours requis ; EIT peut être allégée' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides : Qwen et RGPD',
        faqs: [
          {
            q: 'L\'exécution locale de Qwen satisfait-elle l\'Article 25 du RGPD ?',
            a: 'Cela aide, mais ne suffit pas. L\'Article 25 exige la protection des données dès la conception et par défaut. Exécuter Qwen sur un serveur isolé, sans connexion sortante, est une mesure technique de ce type. Il faut aussi notamment le chiffrement du disque, des contrôles d\'accès, la minimisation des données et des durées de conservation.',
          },
          {
            q: 'Alibaba Cloud est-il conforme au RGPD ?',
            a: 'Alibaba Cloud indique accompagner la conformité au RGPD et propose une région à Francfort. La conformité de votre usage dépend du contrat, de la région, du mode de déploiement et du traitement. L\'API Qwen ([api.qwen.ai](https://api.qwen.ai)) peut être un produit distinct : vérifiez quelle région traite vos requêtes.',
          },
          {
            q: 'Quel modèle Qwen est le mieux adapté aux flux de travail sensibles sous RGPD ?',
            a: 'Pour 12 Go de VRAM : Qwen3 14B en Q4_K_M (tâches générales) ou Qwen2.5-Coder 14B (flux de travail code-intensifs). Pour 6–8 Go de VRAM : Qwen3 8B en Q4_K_M. Les deux fonctionnent entièrement hors ligne via Ollama. Consultez le <a href="/fr/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guide complet de configuration Qwen pour le RGPD</a>.',
          },
          {
            q: 'Ai-je besoin d\'un accord de traitement des données avec Ollama ?',
            a: 'Non. Ollama est un runtime local — il n\'a pas de composant serveur et ne traite aucune donnée en votre nom. Aucun DPA n\'est requis car Ollama n\'est pas un sous-traitant au sens de l\'Article 28 du RGPD. Le modèle s\'exécute entièrement sur votre matériel.',
          },
        ],
      },
      relatedReading: {
        title: 'Lectures complémentaires',
        items: [
          '[Configurer Qwen localement pour des workflows attentifs au RGPD](/fr/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[DeepSeek est-il sûr au regard du RGPD ?](/fr/prompt-bites/is-deepseek-gdpr-safe)',
          '[Un LLM local peut-il aider à la conformité RGPD ?](/fr/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-ja.webp',
    title: 'QwenはGDPR準拠ですか？',
    seoTitle: 'QwenはGDPR準拠？2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Qwenのローカル実行は推論での第三国転送を避けますが、それだけでGDPR準拠にはなりません。Qwen APIはリージョンの確認が必要です。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      ja: {
        question: 'QwenはGDPR準拠ですか？',
        answer: '自社ハードウェアでQwenを実行すればプロンプトは自社インフラ内にとどまるため、推論そのものは第44条の第三国転送を生じません。ただし、それだけで処理全体がGDPR準拠になるわけではありません。Alibaba Cloud経由のQwen APIはリージョンと展開モードによります。EU域外で処理する場合は、標準契約条項と転送影響評価などの移転手段が必要です。',
        bullets: [
          'ローカルQwen：推論でデータがサーバー外に出ないため、この工程では第44条の転送なし',
          'Qwen API（Alibaba Cloud）：Post-Schrems II規則でSCC + TIA必要',
          '推奨：Ollama経由Qwen3 14BまたはQwen3 8Bをローカル実行（データ機密タスク）',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'ローカルQwenはプロンプトを自社サーバーにとどめるため、推論そのものは第44条の第三国転送を生じない。その他のGDPR上の義務は残る',
          'Alibaba Cloud経由Qwen APIは標準契約条項 + 転送影響評価が必要——OpenAIやAnthropicのAPIと同じ要件',
          'Apache 2.0の重みはダウンロードしてオフライン実行でき、第25条の「設計段階からのデータ保護」を後押しするが、それだけでは満たせない',
          'HR・法務・医療などデータ機密タスクには、ローカルQwenがあらゆるクラウドLLM APIより低リスク',
          '本記事は法的助言ではありません。個別の事案はデータ保護責任者や弁護士にご相談ください',
        ],
      },
      body1: {
        title: 'ローカルQwenとGDPR：アーキテクチャが重要な理由',
        content: [
          '<strong>GDPR第44条はEU外の国への個人データ転送を適切な法的根拠なしに禁じています。Qwenをローカル実行する場合、データ転送は発生しません——モデルはお客様の管轄内のハードウェアで全処理を行います。これがローカル展開が最も防御しやすいGDPRポジションである理由です。</strong>',
          'Qwenのモデル重み（Qwen3 14B、Qwen3 8B）はApache 2.0で公開されています。ダウンロードして自社サーバーで実行でき、ライセンスは期限なく付与されます。プロンプトを自社ハードウェアにとどめることは、周辺ツールが外部に何も送信しない限り、設計段階からのデータ保護（第25条）に役立ちます。',
          'OllamaでQwenをローカル実行：一般的なタスクには<code>ollama run qwen3:14b</code>、軽量なハードウェアには<code>ollama run qwen3:8b</code>を使用します。14BモデルはQ4_K_Mで10〜12 GB VRAMが必要（標準的なRTX 3080またはRTX 4070で十分）、8Bモデルは6〜8 GB VRAMで動作します。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwenをローカル実行すると推論のためにプロンプトデータがインフラ外へ出ないため、この工程では第44条の転送の問題がなくなります。' },
          { type: 'plain-terms', text: '自分のコンピュータやサーバーでQwenを動かせば、プロンプトは手元に残ります。これでGDPRの論点の一つである国外移転はなくなります。ただし、扱う個人データについては法的根拠、安全管理措置、記録が引き続き必要です。' },
        ],
      },
      body2: {
        title: 'Alibaba Cloud経由Qwen API——異なるリスクプロファイル',
        content: [
          '<strong>Alibaba Cloud経由のQwen APIがどこでデータを処理するかは、選ぶリージョンと展開モードによります。Alibaba Cloudは中国（北京）、シンガポール、米国、ドイツ（フランクフルト）などを挙げています。EU域外で個人データを処理すれば、GDPR第44条の第三国転送です。</strong>中国にはEUの十分性認定がないため、中国への転送には標準契約条項（SCC）と転送影響評価（TIA）などの手段が必要です。',
          'EU域外の他のクラウドLLMでも同様の論点が生じますが、EU-米国データプライバシーフレームワークの認証を受けた米国事業者はその十分性認定を利用できます。中国の場合、TIAでは国家情報法のように組織に当局への協力を義務付けうる法律も考慮すべきです。',
          'Qwen APIを使用しなければならない場合は、非個人データ（公開文書、PIIを含まないコード生成など）のみに限定してください。個人データや業務機密データにはローカル展開を使用してください。',
        ],
        columns: ['展開方法', 'データはサーバーを出るか', 'GDPR第44条は適用か', '必要なアクション'],
        rows: [
          { '展開方法': 'Qwenローカル（Ollama）', 'データはサーバーを出るか': 'いいえ', 'GDPR第44条は適用か': 'いいえ', '必要なアクション': '推論で第44条の転送なし' },
          { '展開方法': 'Qwen API（Alibaba Cloud）', 'データはサーバーを出るか': 'はい', 'GDPR第44条は適用か': 'はい', '必要なアクション': 'EU域外処理ならSCC + TIA' },
          { '展開方法': 'Claude / OpenAI（EU地域）', 'データはサーバーを出るか': 'はい（EU内）', 'GDPR第44条は適用か': '一部', '必要なアクション': 'SCC依然必要；TIAは軽微でも可' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'QwenとGDPRに関するよくある質問',
        faqs: [
          {
            q: 'QwenをローカルでGDPR第25条を満たせますか？',
            a: '役立ちますが、それだけでは不十分です。第25条は設計段階および初期設定でのデータ保護を求めます。外向き通信のない隔離サーバーでQwenを動かすことは、その技術的措置の一つです。ディスク暗号化、アクセス制御、データ最小化、保存期間の管理なども必要です。',
          },
          {
            q: 'Alibaba CloudはGDPR準拠ですか？',
            a: 'Alibaba CloudはGDPR準拠を支援するとしており、フランクフルトリージョンを提供しています。利用が準拠するかは、契約、リージョン、展開モード、処理内容によります。Qwen API（api.qwen.ai）は別製品の場合があるため、どのリージョンがリクエストを処理するか確認してください。',
          },
          {
            q: 'GDPRに配慮したワークフローに最適なQwenモデルは？',
            a: '12 GB VRAM：Qwen3 14B（Q4_K_M、汎用タスク）またはQwen2.5-Coder 14B（コード重視）。6〜8 GB VRAM：Qwen3 8B（Q4_K_M）。どちらもOllama経由で完全オフライン動作。詳細なセットアップ手順は<a href="/ja/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPRセットアップガイド</a>を参照してください。',
          },
          {
            q: 'OllamaとのデータProcessing Agreementは必要ですか？',
            a: 'いいえ。Ollamaはローカルランタイムで、サーバーコンポーネントはなくお客様に代わってデータを処理しません。OllamaはGDPR第28条の意味における処理者ではないためDPAは不要です。モデルはお客様のハードウェア上でのみ実行されます。',
          },
        ],
      },
      relatedReading: {
        title: '関連読書',
        items: [
          '[GDPRに配慮したワークフローのためのQwenローカルセットアップ方法](/ja/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[DeepSeekはGDPR的に安全ですか？](/ja/prompt-bites/is-deepseek-gdpr-safe)',
          '[ローカルLLMはGDPRコンプライアンスに役立ちますか？](/ja/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-zh.webp',
    title: 'Qwen符合GDPR吗？',
    seoTitle: 'Qwen符合GDPR吗？2026 | Prompt Bites | PromptQuorum',
    metaDescription: '本地运行Qwen可避免推理环节的第三国转移，但这本身并不等于符合GDPR。使用Qwen API需核实处理区域。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      zh: {
        question: 'Qwen符合GDPR吗？',
        answer: '在自有硬件上运行Qwen时，提示词留在您的基础设施内，因此推理本身不会产生第44条规定的第三国转移。但这本身并不使您的数据处理自动符合GDPR。通过阿里云使用Qwen API则取决于区域和部署模式：在欧盟以外处理需要传输机制，例如标准合同条款加传输影响评估。',
        bullets: [
          '本地Qwen：推理时数据不离开服务器，该环节不涉及第44条转移',
          'Qwen API（阿里云）：Post-Schrems II规则下需要SCCs + TIA',
          '推荐：Ollama本地运行Qwen3 14B或Qwen3 8B处理敏感数据任务',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '本地部署Qwen使提示词保留在您的服务器上，推理本身不产生第44条规定的第三国转移。其他GDPR义务依然适用',
          'Qwen API（阿里云）需要标准合同条款 + 传输影响评估——与OpenAI或Anthropic API相同的要求',
          'Apache 2.0权重可下载并离线运行，有助于落实第25条的设计数据保护，但仅凭这一点并不能满足要求',
          '对于敏感数据任务（HR、法务、医疗），本地Qwen是比任何云LLM API更低风险的选择',
          '本文不构成法律建议。请就您的具体情况咨询数据保护官或律师',
        ],
      },
      body1: {
        title: '本地Qwen与GDPR：架构为何重要',
        content: [
          '<strong>GDPR第44条禁止在没有充分法律依据的情况下将个人数据转移到欧盟以外的国家。在本地运行Qwen时，不会发生任何数据传输——模型在您的硬件上、在您的管辖范围内处理所有内容。这就是为什么本地部署是最站得住脚的GDPR合规立场。</strong>',
          'Qwen模型权重（Qwen3 14B、Qwen3 8B）以Apache 2.0发布。您可以下载并在自己的服务器上运行，许可为永久授予。只要周边工具不向外发送任何内容，将提示词保留在自有硬件上有助于实现设计数据保护（第25条）。',
          '通过Ollama本地运行Qwen：通用任务使用<code>ollama run qwen3:14b</code>，硬件较弱时使用<code>ollama run qwen3:8b</code>。14B模型在Q4_K_M下需要10-12 GB VRAM（标准RTX 3080或RTX 4070即可）；8B模型仅需6-8 GB VRAM。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '本地运行Qwen时，推理过程中提示词数据不会离开您的基础设施，因此该环节不存在第44条的传输问题。' },
          { type: 'plain-terms', text: '在自己的电脑或服务器上运行Qwen，意味着提示词留在您的设备上。这解决了GDPR中的一个问题，即向境外传输。对于所处理的个人数据，您仍需要合法依据、安全措施和处理记录。' },
        ],
      },
      body2: {
        title: '通过阿里云的Qwen API——不同的风险状况',
        content: [
          '<strong>通过阿里云使用Qwen API时，数据在何处处理取决于您选择的区域和部署模式；阿里云列出的区域包括中国（北京）、新加坡、美国和德国（法兰克福）。在欧盟以外处理个人数据属于GDPR第44条规定的第三国转移。</strong>中国没有欧盟充分性认定，因此向中国传输需要标准合同条款（SCCs）加传输影响评估（TIA）等机制。',
          '向欧盟以外的其他云端LLM传输也会遇到同样的问题，不过经欧美数据隐私框架认证的美国提供商可依据其充分性决定。就中国而言，TIA还应考虑《国家情报法》等可要求组织配合国家机关的法律。',
          '如果必须使用Qwen API，请仅用于非个人数据（如公共文件、不含PII的代码生成）。对于个人或商业机密数据，请改用本地部署。',
        ],
        columns: ['部署方式', '数据会离开服务器吗？', 'GDPR第44条适用吗？', '所需操作'],
        rows: [
          { '部署方式': 'Qwen本地（Ollama）', '数据会离开服务器吗？': '否', 'GDPR第44条适用吗？': '否', '所需操作': '推理环节无第44条转移' },
          { '部署方式': 'Qwen API（阿里云）', '数据会离开服务器吗？': '是', 'GDPR第44条适用吗？': '是', '所需操作': '欧盟外处理需SCCs + TIA' },
          { '部署方式': 'Claude / OpenAI（欧盟区域）', '数据会离开服务器吗？': '是（欧盟内）', 'GDPR第44条适用吗？': '部分', '所需操作': 'SCCs仍需要；TIA可以更轻松' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Qwen与GDPR快速解答',
        faqs: [
          {
            q: '本地运行Qwen能满足GDPR第25条吗？',
            a: '有帮助，但仅此不够。第25条要求设计和默认层面的数据保护。在无任何外联的隔离服务器上运行Qwen是这类技术措施之一。您还需要磁盘加密、访问控制、数据最小化和保存期限等措施。',
          },
          {
            q: '阿里云是否符合GDPR？',
            a: '阿里云表示支持GDPR合规，并提供法兰克福区域。您的使用是否合规取决于合同、区域、部署模式和处理活动。Qwen API（api.qwen.ai）可能是独立产品，请核实处理您请求的区域。',
          },
          {
            q: '哪种Qwen模型最适合GDPR敏感工作流程？',
            a: '12 GB VRAM：Qwen3 14B（Q4_K_M，通用任务）或Qwen2.5-Coder 14B（代码密集型工作流）。6-8 GB VRAM：Qwen3 8B（Q4_K_M）。两者均通过Ollama完全离线运行。完整设置步骤请参阅<a href="/zh/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPR完整设置指南</a>。',
          },
          {
            q: '我需要与Ollama签署数据处理协议吗？',
            a: '不需要。Ollama是本地运行时——它没有服务器组件，不代表您处理任何数据。由于Ollama不是GDPR第28条意义上的处理者，因此不需要DPA。模型完全在您的硬件上运行。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[为注重GDPR的工作流本地配置Qwen](/zh/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[DeepSeek在GDPR方面安全吗？](/zh/prompt-bites/is-deepseek-gdpr-safe)',
          '[本地LLM能帮助GDPR合规吗？](/zh/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-pt.webp',
    title: 'O Qwen é compatível com o RGPD?',
    seoTitle: 'O Qwen é compatível com o RGPD? 2026 | PromptQuorum',
    metaDescription: 'O Qwen local evita transferência para fora da UE na inferência, mas sozinho não garante conformidade com o RGPD. Na API do Qwen, confira a região.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      pt: {
        question: 'O Qwen é compatível com o RGPD?',
        answer: 'Ao executar o Qwen no seu próprio hardware, os prompts ficam na sua infraestrutura, portanto a inferência em si não gera transferência para país terceiro segundo o Artigo 44. Isso, sozinho, não torna o seu tratamento conforme ao RGPD. Com a API do Qwen via Alibaba Cloud, depende da região e do modo de implantação: tratar dados fora da UE exige um mecanismo de transferência, como Cláusulas Contratuais Padrão e uma Avaliação de Impacto de Transferência.',
        bullets: [
          'Qwen local: nenhum dado sai do seu servidor na inferência, portanto não há transferência segundo o Artigo 44 nessa etapa',
          'API do Qwen (Alibaba Cloud): requer CCT + AIT conforme as regras pós-Schrems II',
          'Recomendado: Qwen3 14B ou Qwen3 8B localmente via Ollama para tarefas com dados sensíveis',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Qwen local mantém os prompts no seu servidor, portanto a inferência em si não gera transferência segundo o Artigo 44. As demais obrigações do RGPD continuam valendo',
          'A API do Qwen via Alibaba Cloud requer Cláusulas Contratuais Padrão + Avaliação de Impacto de Transferência — o mesmo requisito que a API OpenAI ou Anthropic',
          'Os pesos sob Apache 2.0 podem ser baixados e executados offline, o que apoia a proteção de dados desde a concepção (Artigo 25), mas não a cumpre sozinho',
          'Para tarefas com dados sensíveis (RH, jurídico, médico), o Qwen local é o caminho de menor risco em relação a qualquer API de LLM em nuvem',
          'Isto não é aconselhamento jurídico. Avalie o seu caso com o encarregado de proteção de dados ou um advogado',
        ],
      },
      body1: {
        title: 'Qwen local e RGPD: por que a arquitetura importa',
        content: [
          '<strong>O Artigo 44 do RGPD proíbe a transferência de dados pessoais para um país fora da UE sem base jurídica adequada. Quando você executa o Qwen localmente, nenhuma transferência de dados ocorre — o modelo processa tudo no seu hardware, dentro da sua jurisdição. É por isso que a implantação local é a posição mais defensável em relação ao RGPD.</strong>',
          'Os pesos dos modelos Qwen (Qwen3 14B, Qwen3 8B) são publicados sob Apache 2.0. Você pode baixá-los e executá-los no seu próprio servidor, e a licença é concedida em caráter perpétuo. Manter os prompts no seu hardware apoia a proteção de dados desde a concepção (Artigo 25), desde que as ferramentas ao redor não enviem nada para fora.',
          'Execute o Qwen localmente via Ollama: <code>ollama run qwen3:14b</code> para tarefas gerais, ou <code>ollama run qwen3:8b</code> para hardware mais limitado. O modelo 14B precisa de 10–12 GB de VRAM em Q4_K_M (uma RTX 3080 ou RTX 4070 padrão é suficiente); o modelo 8B roda com 6–8 GB de VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ao executar o Qwen localmente, nenhum dado de prompt sai da sua infraestrutura na inferência, o que elimina a questão da transferência do Artigo 44 nessa etapa.' },
          { type: 'plain-terms', text: 'Executar o Qwen no seu computador ou servidor significa que seus prompts ficam na sua máquina. Isso resolve uma questão do RGPD, a transferência ao exterior. Você ainda precisa de base legal, medidas de segurança e registros para os dados pessoais que trata.' },
        ],
      },
      body2: {
        title: 'A API do Qwen via Alibaba Cloud — um perfil de risco diferente',
        content: [
          '<strong>O local onde a API do Qwen via Alibaba Cloud trata os dados depende da região e do modo de implantação escolhidos; a Alibaba Cloud lista, entre outras, China (Pequim), Singapura, EUA e Alemanha (Frankfurt). Tratar dados pessoais fora da UE é uma transferência para país terceiro segundo o Artigo 44 do RGPD.</strong> A China não tem decisão de adequação da UE, portanto uma transferência para lá exige um mecanismo como Cláusulas Contratuais Padrão (CCT) e uma Avaliação de Impacto de Transferência (AIT).',
          'A mesma questão surge com outros LLMs em nuvem fora da UE, embora fornecedores dos EUA certificados no Quadro de Privacidade de Dados UE-EUA possam se apoiar na respectiva decisão de adequação. No caso da China, a AIT também deve considerar leis como a Lei de Inteligência Nacional, que pode obrigar organizações a cooperar com as autoridades.',
          'Se você precisar usar a API do Qwen, use-a apenas para dados não pessoais (p. ex., documentos públicos, geração de código sem PII). Para dados pessoais ou confidenciais do negócio, use a implantação local.',
        ],
        columns: ['Implantação', 'Dados saem do servidor?', 'RGPD Artigo 44 se aplica?', 'Ação requerida'],
        rows: [
          { 'Implantação': 'Qwen local (Ollama)', 'Dados saem do servidor?': 'Não', 'RGPD Artigo 44 se aplica?': 'Não', 'Ação requerida': 'Sem transferência Art. 44 na inferência' },
          { 'Implantação': 'API do Qwen (Alibaba Cloud)', 'Dados saem do servidor?': 'Sim', 'RGPD Artigo 44 se aplica?': 'Sim', 'Ação requerida': 'CCT + AIT se tratado fora da UE' },
          { 'Implantação': 'Claude / OpenAI (região UE)', 'Dados saem do servidor?': 'Sim (UE)', 'RGPD Artigo 44 se aplica?': 'Parcial', 'Ação requerida': 'CCT ainda requeridas; AIT pode ser mais leve' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas: Qwen e o RGPD',
        faqs: [
          {
            q: 'Executar o Qwen localmente satisfaz o Artigo 25 do RGPD?',
            a: 'Ajuda, mas não basta. O Artigo 25 exige proteção de dados desde a concepção e por padrão. Executar o Qwen num servidor isolado, sem conexões de saída, é uma dessas medidas técnicas. Também são necessários, por exemplo, criptografia de disco, controle de acesso, minimização de dados e prazos de retenção.',
          },
          {
            q: 'A Alibaba Cloud é compatível com o RGPD?',
            a: 'A Alibaba Cloud afirma apoiar a conformidade com o RGPD e oferece uma região em Frankfurt. A conformidade do seu uso depende do contrato, da região, do modo de implantação e do tratamento. A API do Qwen ([api.qwen.ai](https://api.qwen.ai)) pode ser um produto separado: verifique qual região processa suas solicitações.',
          },
          {
            q: 'Qual modelo Qwen é mais adequado para fluxos de trabalho sensíveis sob o RGPD?',
            a: 'Para 12 GB de VRAM: Qwen3 14B em Q4_K_M (tarefas gerais) ou Qwen2.5-Coder 14B (fluxos de trabalho intensivos em código). Para 6–8 GB de VRAM: Qwen3 8B em Q4_K_M. Ambos funcionam completamente offline via Ollama. Consulte o <a href="/pt/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guia completo de configuração do Qwen para o RGPD</a> para os passos de instalação com Ollama.',
          },
          {
            q: 'Preciso de um Acordo de Processamento de Dados com o Ollama?',
            a: 'Não. O Ollama é um runtime local — não tem componente de servidor e não processa nenhum dado em seu nome. Não é necessário um DPA porque o Ollama não é um processador de dados segundo o Artigo 28 do RGPD. O modelo é executado inteiramente no seu hardware.',
          },
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Como configurar o Qwen localmente para fluxos de trabalho atentos ao GDPR](/pt/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[O DeepSeek é seguro para uso sob o RGPD?](/pt/prompt-bites/is-deepseek-gdpr-safe)',
          '[Um LLM local pode ajudar com a conformidade do RGPD?](/pt/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-es.webp',
    title: '¿Es Qwen compatible con el RGPD?',
    seoTitle: '¿Es Qwen compatible con el RGPD? 2026 | PromptQuorum',
    metaDescription: 'Qwen en local evita una transferencia fuera de la UE en la inferencia, pero no basta para cumplir el RGPD. En la API de Qwen, revisa la región.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      es: {
        question: '¿Es Qwen compatible con el RGPD?',
        answer: 'Si ejecutas Qwen en tu propio hardware, los prompts se quedan en tu infraestructura, así que la inferencia en sí no genera ninguna transferencia a terceros países según el Artículo 44. Eso no basta para que tu tratamiento cumpla el RGPD. Con la API de Qwen a través de Alibaba Cloud depende de la región y del modo de despliegue: tratar datos fuera de la UE exige un mecanismo de transferencia, como Cláusulas Contractuales Tipo más una Evaluación de Impacto de Transferencia.',
        bullets: [
          'Qwen local: ningún dato sale de tu servidor en la inferencia, así que ese paso no implica transferencia según el Artículo 44',
          'API de Qwen (Alibaba Cloud): requiere CCT + EIT según las reglas post-Schrems II',
          'Recomendado: Qwen3 14B o Qwen3 8B localmente via Ollama para tareas con datos sensibles',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen en local mantiene los prompts en tu servidor, así que la inferencia en sí no genera transferencia según el Artículo 44. Las demás obligaciones del RGPD siguen vigentes',
          'La API de Qwen via Alibaba Cloud requiere Cláusulas Contractuales Tipo + Evaluación de Impacto de Transferencia, el mismo requisito que la API de OpenAI o Anthropic',
          'Los pesos con licencia Apache 2.0 se pueden descargar y ejecutar sin conexión, lo que apoya la protección de datos desde el diseño (Artículo 25), pero no la cumple por sí solo',
          'Para tareas con datos sensibles (RRHH, legal, médico), Qwen local es el camino de menor riesgo frente a cualquier API de LLM en la nube',
          'Esto no es asesoramiento legal. Consulta tu caso con tu delegado de protección de datos o un abogado',
        ],
      },
      body1: {
        title: 'Qwen en local y RGPD: por qué importa la arquitectura',
        content: [
          '<strong>El Artículo 44 del RGPD prohíbe transferir datos personales a un país fuera de la UE sin una base legal adecuada. Cuando ejecutas Qwen localmente, no ocurre ninguna transferencia de datos: el modelo procesa todo en tu hardware, dentro de tu jurisdicción. Por eso el despliegue local es la posición más defendible frente al RGPD.</strong>',
          'Los pesos de los modelos Qwen (Qwen3 14B, Qwen3 8B) se publican bajo Apache 2.0. Puedes descargarlos y ejecutarlos en tu propio servidor, y la licencia se concede a perpetuidad. Mantener los prompts en tu hardware apoya la protección de datos desde el diseño (Artículo 25), siempre que las herramientas que lo rodean no envíen nada fuera.',
          'Ejecuta Qwen localmente via Ollama: <code>ollama run qwen3:14b</code> para tareas generales, o <code>ollama run qwen3:8b</code> para hardware más modesto. El modelo 14B necesita 10–12 GB de VRAM en Q4_K_M (una RTX 3080 o RTX 4070 estándar es suficiente); el modelo 8B funciona con 6–8 GB de VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Al ejecutar Qwen en local, ningún dato de prompt sale de tu infraestructura durante la inferencia, lo que elimina la cuestión de la transferencia del Artículo 44 en ese paso.' },
          { type: 'plain-terms', text: 'Ejecutar Qwen en tu ordenador o servidor significa que tus prompts se quedan en tu máquina. Eso resuelve una cuestión del RGPD, la transferencia al extranjero. Sigues necesitando base jurídica, medidas de seguridad y registros para los datos personales que tratas.' },
        ],
      },
      body2: {
        title: 'La API de Qwen via Alibaba Cloud — un perfil de riesgo diferente',
        content: [
          '<strong>El lugar donde la API de Qwen a través de Alibaba Cloud trata los datos depende de la región y del modo de despliegue que elijas; Alibaba Cloud indica, entre otras, China (Pekín), Singapur, EE. UU. y Alemania (Fráncfort). Tratar datos personales fuera de la UE es una transferencia a un tercer país según el Artículo 44 del RGPD.</strong> China no tiene decisión de adecuación de la UE, así que una transferencia allí requiere un mecanismo como las Cláusulas Contractuales Tipo (CCT) más una Evaluación de Impacto de Transferencia (EIT).',
          'La misma cuestión surge con otros LLM en la nube fuera de la UE, aunque los proveedores estadounidenses certificados en el Marco de Privacidad de Datos UE-EE. UU. pueden apoyarse en su decisión de adecuación. Para China, la EIT debe considerar además leyes como la Ley de Inteligencia Nacional, que puede obligar a las organizaciones a cooperar con las autoridades.',
          'Si debes usar la API de Qwen, úsala solo para datos no personales (p. ej., documentos públicos, generación de código sin PII). Para datos personales o confidenciales de negocio, utiliza en cambio el despliegue local.',
        ],
        columns: ['Despliegue', '¿Datos salen del servidor?', '¿RGPD Artículo 44 aplica?', 'Acción requerida'],
        rows: [
          { 'Despliegue': 'Qwen local (Ollama)', '¿Datos salen del servidor?': 'No', '¿RGPD Artículo 44 aplica?': 'No', 'Acción requerida': 'Sin transferencia Art. 44 en la inferencia' },
          { 'Despliegue': 'API de Qwen (Alibaba Cloud)', '¿Datos salen del servidor?': 'Sí', '¿RGPD Artículo 44 aplica?': 'Sí', 'Acción requerida': 'CCT + EIT si se trata fuera de la UE' },
          { 'Despliegue': 'Claude / OpenAI (región UE)', '¿Datos salen del servidor?': 'Sí (UE)', '¿RGPD Artículo 44 aplica?': 'Parcial', 'Acción requerida': 'CCT aún requeridas; EIT puede ser más ligera' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas: Qwen y el RGPD',
        faqs: [
          {
            q: '¿Ejecutar Qwen localmente cumple el Artículo 25 del RGPD?',
            a: 'Ayuda, pero no basta. El Artículo 25 exige protección de datos desde el diseño y por defecto. Ejecutar Qwen en un servidor aislado, sin conexiones salientes, es una de esas medidas técnicas. También necesitas, por ejemplo, cifrado de disco, control de accesos, minimización de datos y plazos de conservación.',
          },
          {
            q: '¿Es Alibaba Cloud compatible con el RGPD?',
            a: 'Alibaba Cloud afirma que apoya el cumplimiento del RGPD y ofrece una región en Fráncfort. Que tu uso cumpla depende del contrato, la región, el modo de despliegue y el tratamiento. La API de Qwen ([api.qwen.ai](https://api.qwen.ai)) puede ser un producto aparte: verifica qué región procesa tus solicitudes.',
          },
          {
            q: '¿Qué modelo de Qwen es el más adecuado para flujos de trabajo sensibles bajo el RGPD?',
            a: 'Para 12 GB de VRAM: Qwen3 14B en Q4_K_M (tareas generales) o Qwen2.5-Coder 14B (flujos de trabajo intensivos en código). Para 6–8 GB de VRAM: Qwen3 8B en Q4_K_M. Ambos funcionan completamente offline via Ollama. Consulta la <a href="/es/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guía completa de configuración de Qwen para el RGPD</a> para los pasos de instalación con Ollama.',
          },
          {
            q: '¿Necesito un Acuerdo de Procesamiento de Datos con Ollama?',
            a: 'No. Ollama es un runtime local: no tiene componente de servidor y no procesa ningún dato en tu nombre. No se requiere un DPA porque Ollama no es un encargado del tratamiento según el Artículo 28 del RGPD. El modelo se ejecuta íntegramente en tu hardware.',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Cómo configurar Qwen en local para flujos de trabajo atentos al RGPD](/es/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[¿Es seguro usar DeepSeek bajo el RGPD?](/es/prompt-bites/is-deepseek-gdpr-safe)',
          '[¿Puede un LLM local ayudar con el cumplimiento del RGPD?](/es/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-ar.webp',
    title: 'هل ⁨Qwen⁩ متوافق مع اللائحة الأوروبية لحماية البيانات ⁨GDPR⁩؟',
    seoTitle: '⁨Qwen⁩ و⁨GDPR 2026⁩: محلياً آمن تماماً، ⁨API⁩ يتطلب ⁨SCCs⁩',
    metaDescription: 'تشغيل Qwen محليًا يتجنب نقل البيانات إلى دولة ثالثة أثناء الاستدلال، لكنه لا يجعلك وحده متوافقًا مع GDPR. تحقق من منطقة واجهة Qwen.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      ar: {
        question: 'هل Qwen متوافق مع اللائحة الأوروبية لحماية البيانات GDPR؟',
        answer: 'عند تشغيل Qwen على عتادك تبقى المطالبات داخل بنيتك التحتية، فلا يُنشئ الاستدلال نفسه نقلاً إلى دولة ثالثة وفق المادة 44. وهذا وحده لا يجعل معالجتك متوافقة مع GDPR. أما واجهة Qwen البرمجية عبر Alibaba Cloud فالأمر يتوقف على المنطقة ونمط النشر: المعالجة خارج الاتحاد الأوروبي تتطلب آلية نقل مثل البنود التعاقدية القياسية مع تقييم أثر النقل.',
        bullets: [
          'Qwen محليًا: لا تغادر البيانات خادمك أثناء الاستدلال، فلا نقل وفق المادة 44 في هذه الخطوة',
          'واجهة Qwen البرمجية (Alibaba Cloud): تتطلب SCCs + TIA وفق قواعد ما بعد Schrems II',
          'موصى به: Qwen3 14B أو Qwen3 8B محلياً عبر Ollama للمهام ذات البيانات الحساسة',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تشغيل Qwen محليًا يُبقي المطالبات على خادمك، فلا يُنشئ الاستدلال نفسه نقلاً وفق المادة 44. وتظل التزامات GDPR الأخرى قائمة',
          'واجهة Qwen البرمجية عبر Alibaba Cloud تتطلب بنوداً تعاقدية قياسية + تقييم أثر النقل، وهو نفس المتطلب لواجهة OpenAI أو Anthropic',
          'يمكن تنزيل أوزان Apache 2.0 وتشغيلها دون اتصال، وهذا يدعم حماية البيانات منذ التصميم وفق المادة 25 لكنه لا يحققها وحده',
          'للمهام ذات البيانات الحساسة (الموارد البشرية، القانون، الطب)، Qwen المحلي هو المسار الأقل خطورة مقارنة بأي واجهة برمجية لنموذج لغوي سحابي',
          'لا يُعد هذا استشارة قانونية. اعرض حالتك على مسؤول حماية البيانات أو محامٍ مختص',
        ],
      },
      body1: {
        title: 'Qwen المحلي وGDPR: لماذا تهم البنية التقنية',
        content: [
          '<strong>المادة 44 من GDPR تحظر نقل البيانات الشخصية إلى بلد خارج الاتحاد الأوروبي دون أساس قانوني مناسب. عند تشغيل Qwen محلياً، لا يحدث أي نقل بيانات: النموذج يعالج كل شيء على أجهزتك، داخل اختصاصك القانوني. ولهذا النشر المحلي هو الموقف الأكثر دفاعاً أمام GDPR.</strong>',
          'تُنشر أوزان نماذج Qwen (Qwen3 14B وQwen3 8B) برخصة Apache 2.0. يمكنك تنزيلها وتشغيلها على خادمك، والرخصة ممنوحة بصفة دائمة. إبقاء المطالبات على عتادك يدعم حماية البيانات منذ التصميم (المادة 25)، بشرط ألا ترسل الأدوات المحيطة أي شيء إلى الخارج.',
          'شغّل Qwen محلياً عبر Ollama: <code>ollama run qwen3:14b</code> للمهام العامة، أو <code>ollama run qwen3:8b</code> للأجهزة الأخف. يحتاج نموذج 14B إلى 10–12 GB VRAM عند Q4_K_M (تكفي RTX 3080 أو RTX 4070 قياسية)؛ ويعمل نموذج 8B بـ 6–8 GB VRAM.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'عند تشغيل Qwen محليًا لا تغادر بيانات المطالبات بنيتك التحتية أثناء الاستدلال، فتنتفي مسألة النقل وفق المادة 44 في هذه الخطوة.' },
          { type: 'plain-terms', text: 'تشغيل Qwen على حاسوبك أو خادمك يعني أن مطالباتك تبقى على جهازك. هذا يحل مسألة واحدة من مسائل GDPR، وهي النقل إلى الخارج. وتظل بحاجة إلى أساس قانوني وتدابير أمنية وسجلات للبيانات الشخصية التي تعالجها.' },
        ],
      },
      body2: {
        title: 'واجهة Qwen البرمجية عبر Alibaba Cloud — ملف مخاطر مختلف',
        content: [
          '<strong>يتوقف مكان معالجة البيانات في واجهة Qwen البرمجية عبر Alibaba Cloud على المنطقة ونمط النشر اللذين تختارهما؛ وتذكر Alibaba Cloud مناطق منها الصين (بكين) وسنغافورة والولايات المتحدة وألمانيا (فرانكفورت). ومعالجة البيانات الشخصية خارج الاتحاد الأوروبي تُعد نقلاً إلى دولة ثالثة وفق المادة 44 من GDPR.</strong> لا يوجد قرار كفاية أوروبي للصين، لذا يتطلب النقل إليها آلية مثل البنود التعاقدية القياسية (SCCs) مع تقييم أثر النقل (TIA).',
          'تُطرح المسألة نفسها مع نماذج سحابية أخرى خارج الاتحاد الأوروبي، وإن كان بإمكان المزودين الأمريكيين المعتمدين ضمن إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة الاستناد إلى قرار الكفاية الخاص به. وبالنسبة للصين ينبغي أن يراعي تقييم أثر النقل قوانين مثل قانون الاستخبارات الوطني الذي قد يُلزم المؤسسات بالتعاون مع السلطات.',
          'إذا كان يجب عليك استخدام واجهة Qwen البرمجية، استخدمها فقط للبيانات غير الشخصية (مثل المستندات العامة، توليد الكود بدون PII). للبيانات الشخصية أو السرية التجارية، استخدم النشر المحلي بدلاً من ذلك.',
        ],
        columns: ['النشر', 'هل تغادر البيانات الخادم؟', 'هل تنطبق المادة 44 من GDPR؟', 'الإجراء المطلوب'],
        rows: [
          { 'النشر': 'Qwen محلي (Ollama)', 'هل تغادر البيانات الخادم؟': 'لا', 'هل تنطبق المادة 44 من GDPR؟': 'لا', 'الإجراء المطلوب': 'لا نقل وفق المادة 44 أثناء الاستدلال' },
          { 'النشر': 'واجهة Qwen البرمجية (Alibaba Cloud)', 'هل تغادر البيانات الخادم؟': 'نعم', 'هل تنطبق المادة 44 من GDPR؟': 'نعم', 'الإجراء المطلوب': 'SCCs + TIA عند المعالجة خارج الاتحاد' },
          { 'النشر': 'Claude / OpenAI (منطقة الاتحاد الأوروبي)', 'هل تغادر البيانات الخادم؟': 'نعم (الاتحاد الأوروبي)', 'هل تنطبق المادة 44 من GDPR؟': 'جزئياً', 'الإجراء المطلوب': 'SCCs لا تزال مطلوبة؛ TIA قد تكون أخف' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة: Qwen وGDPR',
        faqs: [
          {
            q: 'هل تشغيل Qwen محلياً يستوفي المادة 25 من GDPR؟',
            a: 'يساعد، لكنه لا يكفي وحده. تشترط المادة 25 حماية البيانات منذ التصميم وبشكل افتراضي. وتشغيل Qwen على خادم معزول دون اتصالات صادرة أحد هذه التدابير التقنية. ويلزمك أيضًا تشفير القرص وضبط الوصول وتقليل البيانات وتحديد مدد الاحتفاظ.',
          },
          {
            q: 'هل Alibaba Cloud متوافق مع GDPR؟',
            a: 'تذكر Alibaba Cloud أنها تدعم الامتثال لـ GDPR وتوفر منطقة فرانكفورت. أما امتثال استخدامك فيتوقف على العقد والمنطقة ونمط النشر والمعالجة. قد تكون واجهة Qwen ([api.qwen.ai](https://api.qwen.ai)) منتجًا منفصلاً، فتحقق من المنطقة التي تعالج طلباتك.',
          },
          {
            q: 'ما هو نموذج Qwen الأنسب لسير العمل الحساسة وفق GDPR؟',
            a: 'لـ 12 GB VRAM: Qwen3 14B بتكميم Q4_K_M (المهام العامة) أو Qwen2.5-Coder 14B (سير عمل البرمجة المكثفة). لـ 6–8 GB VRAM: Qwen3 8B بتكميم Q4_K_M. كلاهما يعمل بالكامل دون اتصال عبر Ollama. راجع <a href="/ar/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">الدليل الكامل لإعداد Qwen لـ GDPR</a> لخطوات التثبيت مع Ollama.',
          },
          {
            q: 'هل أحتاج إلى اتفاقية معالجة بيانات مع Ollama؟',
            a: 'لا. Ollama هو بيئة تشغيل محلية: لا يوجد مكوّن خادم ولا يعالج أي بيانات نيابةً عنك. لا يُشترط DPA لأن Ollama ليس معالجاً وفق المادة 28 من GDPR. النموذج يعمل بالكامل على أجهزتك.',
          },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[كيفية إعداد ⁨Qwen⁩ محليًا لسير عمل يراعي ⁨GDPR⁩](/ar/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[هل استخدام DeepSeek آمن وفق اللائحة الأوروبية لحماية البيانات GDPR؟](/ar/prompt-bites/is-deepseek-gdpr-safe)',
          '[هل يمكن لنموذج LLM المحلي المساعدة في الامتثال للائحة GDPR؟](/ar/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    siblingBites: ['is-deepseek-gdpr-safe', 'can-local-llm-help-gdpr', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/is-qwen-gdpr-compliant-overview-hero-ko.webp',
    title: 'Qwen은 GDPR을 준수합니까?',
    seoTitle: 'Qwen GDPR 준수 여부 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Qwen을 로컬에서 실행하면 추론 시 제3국 이전을 피할 수 있지만, 그것만으로 GDPR을 준수하게 되는 것은 아닙니다. Qwen API는 처리 리전을 확인해야 합니다.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    targetKeywords: [
      'Qwen GDPR 준수',
      'Qwen 로컬 개인정보보호',
      '로컬 LLM GDPR',
      'Ollama GDPR 준수',
    ],
    readTime: '4분 분량',
    quickAnswerTop: {
      ko: {
        question: 'Qwen은 GDPR을 준수합니까?',
        answer: '자체 하드웨어에서 Qwen을 실행하면 프롬프트가 내부 인프라에 남으므로 추론 자체는 제44조의 제3국 이전을 발생시키지 않습니다. 그렇다고 처리 전체가 자동으로 GDPR을 준수하는 것은 아닙니다. Alibaba Cloud를 통한 Qwen API는 리전과 배포 모드에 따라 다릅니다. EU 외부에서 처리하려면 표준 계약 조항과 이전 영향 평가 같은 이전 수단이 필요합니다.',
        bullets: [
          '로컬 Qwen: 추론 시 데이터가 서버를 벗어나지 않아 이 단계에는 제44조 이전 없음',
          'Qwen API (Alibaba Cloud): Post-Schrems II 규정에 따라 SCCs + TIA 필요',
          '권장 사항: 데이터 민감 작업에는 Ollama를 통해 Qwen3 14B 또는 Qwen3 8B를 로컬에서 실행',
        ],
        updatedDate: '2026-09',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '로컬 Qwen은 프롬프트를 자체 서버에 두므로 추론 자체는 제44조의 제3국 이전을 발생시키지 않습니다. 그 밖의 GDPR 의무는 그대로 적용됩니다.',
          'Alibaba Cloud를 통한 Qwen API는 표준 계약 조항 + 전송 영향 평가가 필요합니다. OpenAI 또는 Anthropic API와 동일한 요건입니다.',
          'Apache 2.0 가중치는 내려받아 오프라인으로 실행할 수 있어 제25조의 설계 기반 개인정보보호에 도움이 되지만, 그것만으로 충족되지는 않습니다.',
          '데이터 민감 작업(HR, 법무, 의료)에서는 클라우드 LLM API보다 로컬 Qwen이 낮은 위험 경로입니다.',
          '이 글은 법률 자문이 아닙니다. 개별 사안은 개인정보보호 책임자나 변호사와 상의하십시오',
        ],
      },
      body1: {
        title: '로컬 Qwen과 GDPR: 아키텍처가 중요한 이유',
        content: [
          '<strong>GDPR 제44조는 적절한 법적 근거 없이 개인 데이터를 EU 외부 국가로 전송하는 것을 금지합니다. Qwen을 로컬에서 실행하면 데이터 전송이 발생하지 않습니다. 모델이 귀하의 관할 내 하드웨어에서 모든 것을 처리합니다. 이 때문에 로컬 배포가 GDPR에 대해 가장 방어 가능한 입장입니다.</strong>',
          'Qwen 모델 가중치(Qwen3 14B, Qwen3 8B)는 Apache 2.0 라이선스로 배포됩니다. 내려받아 자체 서버에서 실행할 수 있으며 라이선스는 기한 없이 부여됩니다. 주변 도구가 외부로 아무것도 보내지 않는다면, 프롬프트를 자체 하드웨어에 두는 것은 설계 기반 개인정보보호(제25조)에 도움이 됩니다.',
          'Ollama를 통해 Qwen을 로컬에서 실행하십시오. 일반 작업에는 <code>ollama run qwen3:14b</code>를, 더 가벼운 하드웨어에는 <code>ollama run qwen3:8b</code>를 사용하십시오. 14B 모델은 Q4_K_M에서 10~12 GB VRAM이 필요합니다(표준 RTX 3080 또는 RTX 4070으로 충분). 8B 모델은 6~8 GB VRAM으로 작동합니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen을 로컬에서 실행하면 추론 과정에서 프롬프트 데이터가 인프라를 벗어나지 않으므로, 이 단계에서는 제44조 이전 문제가 없습니다.' },
          { type: 'plain-terms', text: '자신의 컴퓨터나 서버에서 Qwen을 실행하면 프롬프트가 기기에 남습니다. 이로써 GDPR 문제 중 하나인 국외 이전은 해소됩니다. 처리하는 개인정보에 대해서는 여전히 법적 근거, 보안 조치, 처리 기록이 필요합니다.' },
        ],
      },
      body2: {
        title: 'Alibaba Cloud를 통한 Qwen API — 다른 위험 프로파일',
        content: [
          '<strong>Alibaba Cloud를 통한 Qwen API가 데이터를 처리하는 위치는 선택한 리전과 배포 모드에 따라 다릅니다. Alibaba Cloud는 중국(베이징), 싱가포르, 미국, 독일(프랑크푸르트) 등의 리전을 안내합니다. EU 외부에서 개인정보를 처리하면 GDPR 제44조의 제3국 이전에 해당합니다.</strong> 중국에는 EU 적정성 결정이 없으므로 중국으로 이전하려면 표준 계약 조항(SCCs)과 이전 영향 평가(TIA) 같은 수단이 필요합니다.',
          'EU 외부의 다른 클라우드 LLM에도 같은 문제가 생기지만, EU-미국 데이터 프라이버시 프레임워크 인증을 받은 미국 사업자는 해당 적정성 결정을 근거로 할 수 있습니다. 중국의 경우 TIA에서 국가정보법처럼 조직에 당국 협조를 요구할 수 있는 법률도 고려해야 합니다.',
          'Qwen API를 사용해야 한다면 비개인 데이터(공개 문서, PII 없는 코드 생성 등)에만 사용하십시오. 개인 데이터나 기밀 비즈니스 데이터에는 로컬 배포를 사용하십시오.',
        ],
        columns: ['배포 방식', '데이터가 서버를 벗어납니까?', 'GDPR 제44조 적용 여부', '필요한 조치'],
        rows: [
          { '배포 방식': 'Qwen 로컬 (Ollama)', '데이터가 서버를 벗어납니까?': '아니요', 'GDPR 제44조 적용 여부': '아니요', '필요한 조치': '추론 시 제44조 이전 없음' },
          { '배포 방식': 'Qwen API (Alibaba Cloud)', '데이터가 서버를 벗어납니까?': '예', 'GDPR 제44조 적용 여부': '예', '필요한 조치': 'EU 외부 처리 시 SCCs + TIA' },
          { '배포 방식': 'Claude / OpenAI (EU 리전)', '데이터가 서버를 벗어납니까?': '예 (EU)', 'GDPR 제44조 적용 여부': '부분적', '필요한 조치': 'SCCs 여전히 필요; TIA는 경미할 수 있음' },
        ],
      },
      faq: {
        id: 'faq',
        title: '빠른 답변: Qwen과 GDPR',
        faqs: [
          {
            q: 'Qwen을 로컬에서 실행하면 GDPR 제25조를 충족합니까?',
            a: '도움은 되지만 그것만으로는 부족합니다. 제25조는 설계 및 기본 설정 단계의 개인정보보호를 요구합니다. 외부 통신이 없는 격리 서버에서 Qwen을 실행하는 것은 그러한 기술적 조치 중 하나입니다. 디스크 암호화, 접근 통제, 데이터 최소화, 보존 기간 관리도 필요합니다.',
          },
          {
            q: 'Alibaba Cloud는 GDPR을 준수합니까?',
            a: 'Alibaba Cloud는 GDPR 준수를 지원한다고 밝히며 프랑크푸르트 리전을 제공합니다. 사용이 규정에 맞는지는 계약, 리전, 배포 모드, 처리 내용에 달려 있습니다. Qwen API([api.qwen.ai](https://api.qwen.ai))는 별도 제품일 수 있으므로 어느 리전이 요청을 처리하는지 확인하십시오.',
          },
          {
            q: 'GDPR 민감 워크플로우에 가장 적합한 Qwen 모델은 무엇입니까?',
            a: '12 GB VRAM의 경우: 범용 작업에는 Q4_K_M의 Qwen3 14B, 코드 집약적 워크플로우에는 Qwen2.5-Coder 14B를 권장합니다. 6~8 GB VRAM의 경우: Q4_K_M의 Qwen3 8B를 권장합니다. 두 모델 모두 Ollama를 통해 완전히 오프라인으로 실행됩니다. Ollama 설치 단계는 <a href="/ko/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">완전한 GDPR Qwen 설정 가이드</a>를 참조하십시오.',
          },
          {
            q: 'Ollama와 데이터 처리 계약(DPA)이 필요합니까?',
            a: '아니요. Ollama는 로컬 런타임입니다. 서버 구성 요소가 없으며 귀하를 대신하여 데이터를 처리하지 않습니다. Ollama는 GDPR 제28조에 따른 데이터 처리자가 아니므로 DPA가 필요하지 않습니다. 모델은 전적으로 귀하의 하드웨어에서 실행됩니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[GDPR을 고려한 워크플로를 위한 Qwen 로컬 설치 가이드](/ko/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[DeepSeek는 GDPR에 안전합니까?](/ko/prompt-bites/is-deepseek-gdpr-safe)',
          '[로컬 LLM이 GDPR 준수에 도움이 됩니까?](/ko/prompt-bites/can-local-llm-help-gdpr)',
        ],
      },
    },
  },
}
