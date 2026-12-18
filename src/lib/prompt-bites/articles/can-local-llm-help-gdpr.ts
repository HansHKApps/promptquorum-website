import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-en.webp',
    title: 'Can a Local LLM Help with GDPR Compliance?',
    seoTitle: 'Local LLM and GDPR Compliance: What Changes (2026)',
    metaDescription: 'A local LLM keeps prompts on your own hardware, avoiding a third-country transfer. What GDPR still requires, plus models and a setup checklist.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3 14B', 'Qwen2.5-Coder 14B', 'Qwen3 8B', 'Qwen3 30B', 'Qwen3.5', 'Llama 4 Scout'],
    current_hardware_mentioned: [],
    educationalLevel: 'Beginner',
    audience: 'DPOs, legal ops, HR, and IT teams investigating AI compliance options',
    parentArticle: '/local-llms/qwen-local-gdpr-setup-guide-2026',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    is_living_page: false,
    targetKeywords: ['gdpr compliant llm', 'local llm gdpr', 'gdpr compliant llm api'],
    leadAnswerBlock: '**A local LLM can help with GDPR compliance because prompts can stay on hardware you control. It removes a transfer problem, not your duties as controller.**',
    quickAnswerTop: {
      en: {
        question: 'Can a Local LLM Help with GDPR Compliance?',
        answer: 'Yes, in part. When an open-weight model runs on your own EU hardware in local-only mode, prompts and answers are not sent to an AI provider, so this step involves no third-country transfer under Article 44. It does not make you compliant on its own: you still need a lawful basis, records, security and, where the risk is high, an impact assessment.',
        bullets: [
          'Local processing avoids the transfer question for inference, not the other GDPR duties',
          'Article 25 (data protection by design): a local setup supports it, but does not satisfy it by itself',
          'Starting point on a 12 GB graphics card: Qwen3 14B via Ollama (9.3 GB download)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'With cloud AI, sending personal data to a provider outside the EU needs a transfer basis under Chapter V (Articles 44 to 49)',
          'Running the model on your own EU hardware in local-only mode avoids that transfer for your prompts',
          'Lawful basis, processing records, security, data subject rights and impact assessments still apply',
          'Starting point: Qwen3 14B via Ollama on a graphics card with 12 GB of memory (our estimate)',
        ],
      },
      body1: {
        title: 'What a local LLM changes under GDPR',
        content: [
          '<strong>A prompt that contains personal data and goes to an AI provider outside the EU is a third-country transfer. Article 44 allows it only if the conditions of Chapter V are met. A model running on your own EU hardware does not need to send the prompt anywhere, so that question does not arise for the inference step.</strong>',
          'Cloud AI is not automatically unlawful. Some providers offer processing inside the EU. For US companies certified under the EU-US Data Privacy Framework, an adequacy decision applies; the General Court upheld it on 3 September 2025 (case T-553/23), and an appeal is before the Court of Justice (C-703/25 P). Otherwise, providers usually rely on Standard Contractual Clauses with a transfer assessment.',
          '"Local" depends on where the machine is and who runs it. A server rented from a hosting company makes that company a processor, which needs a contract under Article 28. A server outside the EU, remote support from abroad, cloud backups or a chat interface with cloud sync can bring a transfer back.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'A local LLM can help with GDPR compliance by keeping prompts on hardware you control, which avoids sending them to a third-country AI provider.' },
          { type: 'plain-terms', text: 'Cloud AI sends your text to someone else\'s computers. A local AI model works on your own. That removes one legal hurdle, but you still have to handle the personal data lawfully and securely.' },
        ],
      },
      body2: {
        title: 'Which local models fit GDPR-regulated work',
        content: [
          '<strong>Qwen3 14B is a general starting point for HR, legal and document drafting, Qwen2.5-Coder 14B for code and technical documentation, and Qwen3 8B for smaller graphics cards. All three are published under Apache 2.0. PromptQuorum has not tested them on your documents, so check output quality yourself.</strong>',
          'Ollama downloads each model once from its own model library and can then run without an internet connection. Set the context length for long files: by default Ollama uses 4,096 tokens below 24 GB of graphics memory, so raise it with OLLAMA_CONTEXT_LENGTH.',
          'Llama 4 Scout is often suggested for very long documents, but it is a 67 GB download, not a single 24 GB card model. Meta\'s [Llama 4 use policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) also does not grant rights to its multimodal models to individuals domiciled in the EU or companies with their principal place of business there. Newer [Qwen3.5](https://ollama.com/library/qwen3.5) tags exist; check their licence before switching. The GPU memory figures are our estimates.',
        ],
        columns: ['Workflow', 'Model', 'Download / GPU memory', 'Ollama command'],
        rows: [
          { 'Workflow': 'HR documents, summaries', 'Model': 'Qwen3 14B', 'Download / GPU memory': '9.3 GB / about 12 GB', 'Ollama command': 'ollama run qwen3:14b' },
          { 'Workflow': 'Legal drafting, contracts', 'Model': 'Qwen3 14B', 'Download / GPU memory': '9.3 GB / about 12 GB', 'Ollama command': 'ollama run qwen3:14b' },
          { 'Workflow': 'Code, technical docs', 'Model': 'Qwen2.5-Coder 14B', 'Download / GPU memory': '9.0 GB / about 12 GB', 'Ollama command': 'ollama run qwen2.5-coder:14b' },
          { 'Workflow': 'Smaller graphics card', 'Model': 'Qwen3 8B', 'Download / GPU memory': '5.2 GB / about 8 GB', 'Ollama command': 'ollama run qwen3:8b' },
          { 'Workflow': 'Long documents', 'Model': 'Qwen3 30B', 'Download / GPU memory': '19 GB / about 24 GB', 'Ollama command': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'What a GDPR-compliant local LLM setup still needs',
        content: [
          'The General Data Protection Regulation judges the processing, not the model. Check these points before personal data goes into any local model.',
          'This is general information, not legal advice; ask your data protection officer or a lawyer about your case.',
        ],
        items: [
          '**Lawful basis:** Article 6 for personal data; health and other special categories also need an Article 9 exception.',
          '**Record of processing (Article 30):** note the purpose, data categories, recipients, retention and security measures.',
          '**Impact assessment (Article 35):** required where high risk is likely, for example large-scale processing of health data.',
          '**Security (Article 32):** Ollama\'s local API asks for no password, so do not expose port 11434 to a network without authentication in front.',
          '**Local-only mode:** Ollama has optional cloud models; turn them off with OLLAMA_NO_CLOUD=1 or "disable_ollama_cloud" in server.json.',
          '**Logs and retention:** chat histories and document indexes are personal data too; set access rights and deletion periods.',
          '**Data subject rights and notice:** tell people about the processing and be able to answer access and erasure requests.',
          '**Model origin:** the EDPB expects deployers to assess that a model was not built by unlawfully processing personal data ([Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers: Local LLMs and GDPR',
        faqs: [
          {
            q: 'Does using a local LLM mean I have no GDPR obligations at all?',
            a: 'No. GDPR applies whenever you process personal data, with or without AI. A local LLM can remove the third-country transfer for inference. Lawful basis, records, data minimisation, security and data subject rights remain.',
          },
          {
            q: 'Which local model should I start with for GDPR-sensitive work?',
            a: 'Qwen3 14B via Ollama is a practical first choice on a 12 GB graphics card: a 9.3 GB download under Apache 2.0. With 8 GB, try Qwen3 8B. The model does not decide compliance; your processing does. Setup steps are in the <a href="/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPR setup guide</a>.',
          },
          {
            q: 'Can I use Ollama in a company that has to follow GDPR?',
            a: 'Yes, if you configure it. Ollama states that it does not see prompts or data when you run models locally. Turn off cloud features, note the Ollama and model versions in your records, manage app updates (the macOS and Windows apps download them automatically) and restrict network access.',
          },
          {
            q: 'Is a local LLM enough for processing medical or legal data?',
            a: 'No. It can avoid a transfer, but health data also needs an Article 9 exception on top of an Article 6 basis, confidentiality duties of your profession may apply, and a Data Protection Impact Assessment is often required.',
          },
          {
            q: 'Do open-weight models carry GDPR risk from their training data?',
            a: 'Possibly. The EDPB says unlawful processing during development can affect the lawfulness of later use unless the model is anonymised. Read the model card and technical report, document your assessment, and do not assume that an open licence answers this. PromptQuorum has not audited any model\'s training data.',
          },
          {
            q: 'Is there a GDPR-compliant LLM API?',
            a: 'No API is compliant by itself. With a cloud API you need a processor contract (Article 28), a transfer basis if data leaves the EU, and suitable retention settings. The self-hosted route is an API on your own server: Ollama offers an OpenAI-compatible endpoint.',
          },
          {
            q: 'Does the EU AI Act change anything if the model runs locally?',
            a: 'Local hosting does not change the risk class. An AI system used for hiring or staff evaluation can be high-risk under Annex III. Regulation (EU) 2026/1744 moved those obligations to 2 December 2027.',
          },
        ],
      },
      relatedReading: {
        title: 'Related guides',
        items: [
          '[Qwen GDPR setup guide](/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Is Qwen GDPR compliant?](/prompt-bites/is-qwen-gdpr-compliant)',
          '[Is DeepSeek GDPR safe?](/prompt-bites/is-deepseek-gdpr-safe)',
          '[GDPR risk comparison for LLMs](/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-de.webp',
    title: 'Kann ein lokales LLM bei der DSGVO-Compliance helfen?',
    seoTitle: 'Lokales LLM und DSGVO: Was sich wirklich ändert (2026)',
    metaDescription: 'Ein lokales LLM hält Prompts auf eigener Hardware und vermeidet den Drittlandtransfer. Was die DSGVO weiter verlangt, mit Modellen und Checkliste.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**Ein lokales LLM kann bei der DSGVO helfen, weil Prompts auf Hardware bleiben können, die Sie kontrollieren. Es beseitigt ein Transferproblem, nicht Ihre Pflichten als Verantwortlicher.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ein lokales LLM bei der DSGVO-Compliance helfen?',
        answer: 'Ja, teilweise. Läuft ein Open-Weight-Modell im reinen Lokalmodus auf eigener Hardware in der EU, werden Prompts und Antworten nicht an einen KI-Anbieter gesendet; für diesen Schritt entsteht also kein Drittlandtransfer nach Artikel 44. Konform sind Sie damit noch nicht: Rechtsgrundlage, Verzeichnis, Sicherheit und bei hohem Risiko eine Folgenabschätzung bleiben nötig.',
        bullets: [
          'Lokale Verarbeitung erledigt die Transferfrage bei der Inferenz, nicht die übrigen DSGVO-Pflichten',
          'Artikel 25 (Datenschutz durch Technikgestaltung): Ein lokaler Aufbau unterstützt ihn, erfüllt ihn aber nicht allein',
          'Einstieg mit 12-GB-Grafikkarte: Qwen3 14B über Ollama (9,3 GB Download)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Bei Cloud-KI braucht die Übermittlung personenbezogener Daten in Drittländer eine Grundlage nach Kapitel V (Art. 44 bis 49)',
          'Läuft das Modell im Lokalmodus auf eigener Hardware in der EU, entfällt dieser Transfer für Ihre Prompts',
          'Rechtsgrundlage, Verzeichnis, Sicherheit, Betroffenenrechte und Folgenabschätzung gelten weiter',
          'Einstieg: Qwen3 14B über Ollama auf einer Grafikkarte mit 12 GB Speicher (unsere Schätzung)',
        ],
      },
      body1: {
        title: 'Was ein lokales LLM unter der DSGVO ändert',
        content: [
          '<strong>Ein Prompt mit personenbezogenen Daten an einen KI-Anbieter außerhalb der EU ist eine Drittlandübermittlung. Artikel 44 erlaubt sie nur, wenn die Bedingungen von Kapitel V erfüllt sind. Ein Modell auf eigener Hardware in der EU muss den Prompt nirgendwohin senden, daher stellt sich diese Frage bei der Inferenz nicht.</strong>',
          'Cloud-KI ist nicht automatisch unzulässig. Manche Anbieter verarbeiten innerhalb der EU. Für US-Unternehmen, die nach dem EU-US Data Privacy Framework zertifiziert sind, gilt ein Angemessenheitsbeschluss; das Gericht der EU hat ihn am 3. September 2025 bestätigt (Rechtssache T-553/23), ein Rechtsmittel liegt beim Gerichtshof (C-703/25 P). Sonst stützen sich Anbieter meist auf Standardvertragsklauseln mit Transferfolgenabschätzung.',
          '„Lokal“ hängt davon ab, wo der Rechner steht und wer ihn betreibt. Ein gemieteter Server macht den Hoster zum Auftragsverarbeiter, was einen Vertrag nach Artikel 28 erfordert. Ein Server außerhalb der EU, Fernwartung aus dem Ausland, Cloud-Backups oder eine Chat-Oberfläche mit Cloud-Sync können wieder einen Transfer auslösen.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ein lokales LLM kann bei der DSGVO-Compliance helfen, weil Prompts auf Ihrer Hardware bleiben und nicht an einen KI-Anbieter in einem Drittland gehen.' },
          { type: 'plain-terms', text: 'Cloud-KI schickt Ihren Text auf fremde Rechner. Ein lokales KI-Modell arbeitet auf Ihrem eigenen. Damit fällt eine rechtliche Hürde weg, aber Sie müssen die Daten weiterhin rechtmäßig und sicher verarbeiten.' },
        ],
      },
      body2: {
        title: 'Welche lokalen Modelle zu DSGVO-regulierter Arbeit passen',
        content: [
          '<strong>Qwen3 14B ist ein allgemeiner Einstieg für HR, Recht und Dokumentenentwürfe, Qwen2.5-Coder 14B für Code und technische Dokumentation und Qwen3 8B für kleinere Grafikkarten. Alle drei stehen unter Apache 2.0. PromptQuorum hat sie nicht mit Ihren Dokumenten getestet; prüfen Sie die Qualität selbst.</strong>',
          'Ollama lädt jedes Modell einmal aus der eigenen Modellbibliothek und kann danach ohne Internetverbindung laufen. Stellen Sie für lange Dateien die Kontextlänge ein: Unter 24 GB Grafikspeicher nutzt Ollama standardmäßig 4.096 Token; erhöhen Sie das mit OLLAMA_CONTEXT_LENGTH.',
          'Für sehr lange Dokumente wird oft Llama 4 Scout vorgeschlagen, doch der Download umfasst 67 GB und passt nicht auf eine einzelne 24-GB-Karte. Die [Nutzungsrichtlinie von Llama 4](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) räumt Personen mit Wohnsitz in der EU und Unternehmen mit Hauptsitz dort zudem keine Rechte an den multimodalen Modellen ein. Es gibt neuere [Qwen3.5](https://ollama.com/library/qwen3.5)-Versionen; prüfen Sie vor dem Wechsel die Lizenz. Die Angaben zum Grafikspeicher sind unsere Schätzungen.',
        ],
        columns: ['Workflow', 'Modell', 'Download / Grafikspeicher', 'Ollama-Befehl'],
        rows: [
          { 'Workflow': 'HR-Dokumente, Zusammenfassungen', 'Modell': 'Qwen3 14B', 'Download / Grafikspeicher': '9,3 GB / ca. 12 GB', 'Ollama-Befehl': 'ollama run qwen3:14b' },
          { 'Workflow': 'Rechtsentwürfe, Verträge', 'Modell': 'Qwen3 14B', 'Download / Grafikspeicher': '9,3 GB / ca. 12 GB', 'Ollama-Befehl': 'ollama run qwen3:14b' },
          { 'Workflow': 'Code, technische Dokumente', 'Modell': 'Qwen2.5-Coder 14B', 'Download / Grafikspeicher': '9,0 GB / ca. 12 GB', 'Ollama-Befehl': 'ollama run qwen2.5-coder:14b' },
          { 'Workflow': 'Kleinere Grafikkarte', 'Modell': 'Qwen3 8B', 'Download / Grafikspeicher': '5,2 GB / ca. 8 GB', 'Ollama-Befehl': 'ollama run qwen3:8b' },
          { 'Workflow': 'Lange Dokumente', 'Modell': 'Qwen3 30B', 'Download / Grafikspeicher': '19 GB / ca. 24 GB', 'Ollama-Befehl': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'Was ein DSGVO-konformer lokaler LLM-Aufbau noch braucht',
        content: [
          'Die DSGVO bewertet die Verarbeitung, nicht das Modell. Prüfen Sie diese Punkte, bevor personenbezogene Daten in ein lokales Modell gelangen.',
          'Dies ist eine allgemeine Information, keine Rechtsberatung; klären Sie Ihren Fall mit Datenschutzbeauftragten oder Anwälten.',
        ],
        items: [
          '**Rechtsgrundlage:** Artikel 6 für personenbezogene Daten; Gesundheitsdaten und andere besondere Kategorien brauchen zusätzlich eine Ausnahme nach Artikel 9.',
          '**Verzeichnis (Artikel 30):** Zweck, Datenkategorien, Empfänger, Löschfristen und Sicherheitsmaßnahmen festhalten.',
          '**Folgenabschätzung (Artikel 35):** nötig bei voraussichtlich hohem Risiko, etwa bei umfangreicher Verarbeitung von Gesundheitsdaten.',
          '**Sicherheit (Artikel 32):** Die lokale Ollama-API verlangt kein Passwort; geben Sie Port 11434 nicht ohne vorgeschaltete Anmeldung im Netz frei.',
          '**Reiner Lokalmodus:** Ollama bietet optionale Cloud-Modelle; abschalten mit OLLAMA_NO_CLOUD=1 oder "disable_ollama_cloud" in server.json.',
          '**Protokolle und Löschung:** Auch Chatverläufe und Dokumentindizes sind personenbezogene Daten; regeln Sie Zugriffe und Fristen.',
          '**Betroffenenrechte und Information:** Informieren Sie über die Verarbeitung und beantworten Sie Auskunfts- und Löschanfragen.',
          '**Modellherkunft:** Laut EDSA sollten Betreiber prüfen, dass ein Modell nicht durch unrechtmäßige Verarbeitung personenbezogener Daten entstanden ist ([Stellungnahme 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten: Lokale LLMs und DSGVO',
        faqs: [
          {
            q: 'Habe ich mit einem lokalen LLM keine DSGVO-Pflichten mehr?',
            a: 'Doch. Die DSGVO gilt immer, wenn personenbezogene Daten verarbeitet werden, mit oder ohne KI. Ein lokales LLM kann den Drittlandtransfer bei der Inferenz vermeiden. Rechtsgrundlage, Verzeichnis, Datenminimierung, Sicherheit und Betroffenenrechte bleiben.',
          },
          {
            q: 'Mit welchem lokalen Modell sollte ich bei sensiblen Daten beginnen?',
            a: 'Qwen3 14B über Ollama ist auf einer 12-GB-Grafikkarte ein praktischer Einstieg: 9,3 GB Download, Apache 2.0. Bei 8 GB eignet sich Qwen3 8B. Über die Konformität entscheidet nicht das Modell, sondern Ihre Verarbeitung. Schritte im <a href="/de/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen-DSGVO-Leitfaden</a>.',
          },
          {
            q: 'Kann ich Ollama in einem DSGVO-pflichtigen Unternehmen einsetzen?',
            a: 'Ja, mit passender Konfiguration. Ollama gibt an, bei lokaler Ausführung weder Prompts noch Daten zu sehen. Schalten Sie Cloud-Funktionen ab, dokumentieren Sie Ollama- und Modellversionen, steuern Sie Updates (die Apps für macOS und Windows laden sie automatisch) und beschränken Sie den Netzzugriff.',
          },
          {
            q: 'Reicht ein lokales LLM für medizinische oder juristische Daten?',
            a: 'Nein. Es kann einen Transfer vermeiden, doch Gesundheitsdaten brauchen neben Artikel 6 eine Ausnahme nach Artikel 9, berufliche Verschwiegenheitspflichten können gelten und eine Datenschutz-Folgenabschätzung ist oft erforderlich.',
          },
          {
            q: 'Bergen Open-Weight-Modelle ein DSGVO-Risiko durch ihre Trainingsdaten?',
            a: 'Möglicherweise. Laut EDSA kann eine unrechtmäßige Verarbeitung bei der Entwicklung die spätere Nutzung berühren, sofern das Modell nicht anonymisiert ist. Lesen Sie Modellkarte und technischen Bericht, dokumentieren Sie Ihre Prüfung und verlassen Sie sich nicht allein auf die offene Lizenz. PromptQuorum hat keine Trainingsdaten geprüft.',
          },
          {
            q: 'Gibt es eine DSGVO-konforme LLM-API?',
            a: 'Keine API ist für sich allein konform. Bei einer Cloud-API brauchen Sie einen Auftragsverarbeitungsvertrag (Art. 28), eine Transfergrundlage, falls Daten die EU verlassen, und passende Speichereinstellungen. Die selbst gehostete Variante ist eine API auf eigenem Server: Ollama bietet einen OpenAI-kompatiblen Endpunkt.',
          },
          {
            q: 'Ändert die EU-KI-Verordnung etwas, wenn das Modell lokal läuft?',
            a: 'Lokales Hosting ändert die Risikoklasse nicht. KI zur Einstellung oder Bewertung von Beschäftigten kann nach Anhang III hochriskant sein. Die Verordnung (EU) 2026/1744 hat diese Pflichten auf den 2. Dezember 2027 verschoben.',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Anleitungen',
        items: [
          '[Qwen-DSGVO-Einrichtungsleitfaden](/de/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Ist Qwen DSGVO-konform?](/de/prompt-bites/is-qwen-gdpr-compliant)',
          '[Ist DeepSeek DSGVO-sicher?](/de/prompt-bites/is-deepseek-gdpr-safe)',
          '[DSGVO-Risikovergleich für LLMs](/de/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-fr.webp',
    title: 'Un LLM local peut-il aider à la conformité RGPD ?',
    seoTitle: 'LLM local et RGPD : ce que cela change vraiment (2026)',
    metaDescription: 'Un LLM local garde les prompts sur votre matériel et évite un transfert hors UE. Ce que le RGPD exige encore, avec modèles et liste de contrôle.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**Un LLM local peut aider à respecter le RGPD, car les prompts peuvent rester sur un matériel que vous maîtrisez. Il supprime un problème de transfert, pas vos obligations de responsable du traitement.**',
    quickAnswerTop: {
      fr: {
        question: 'Un LLM local peut-il aider à la conformité RGPD ?',
        answer: 'Oui, en partie. Quand un modèle open-weight tourne sur votre propre matériel dans l\'UE, en mode uniquement local, les prompts et les réponses ne sont pas envoyés à un fournisseur d\'IA : cette étape n\'entraîne donc pas de transfert au sens de l\'article 44. Cela ne suffit pas à être conforme : base légale, registre, sécurité et, en cas de risque élevé, analyse d\'impact restent nécessaires.',
        bullets: [
          'Le traitement local règle la question du transfert pour l\'inférence, pas les autres obligations du RGPD',
          'Article 25 (protection des données dès la conception) : une installation locale y contribue sans suffire à elle seule',
          'Point de départ avec une carte de 12 Go : Qwen3 14B via Ollama (9,3 Go à télécharger)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Avec une IA cloud, envoyer des données personnelles hors UE exige une base prévue au chapitre V (articles 44 à 49)',
          'Un modèle exécuté en mode local sur votre matériel dans l\'UE évite ce transfert pour vos prompts',
          'Base légale, registre, sécurité, droits des personnes et analyse d\'impact s\'appliquent toujours',
          'Point de départ : Qwen3 14B via Ollama sur une carte graphique de 12 Go (notre estimation)',
        ],
      },
      body1: {
        title: 'Ce qu\'un LLM local change au regard du RGPD',
        content: [
          '<strong>Un prompt contenant des données personnelles envoyé à un fournisseur d\'IA hors UE constitue un transfert vers un pays tiers. L\'article 44 ne l\'autorise que si les conditions du chapitre V sont remplies. Un modèle exécuté sur votre matériel dans l\'UE n\'a pas besoin d\'envoyer le prompt ailleurs : la question ne se pose pas pour l\'inférence.</strong>',
          'L\'IA cloud n\'est pas automatiquement illicite. Certains fournisseurs traitent les données dans l\'UE. Pour les entreprises américaines certifiées au titre du Data Privacy Framework UE-États-Unis, une décision d\'adéquation s\'applique ; le Tribunal de l\'UE l\'a confirmée le 3 septembre 2025 (affaire T-553/23) et un pourvoi est pendant devant la Cour de justice (C-703/25 P). Sinon, les fournisseurs s\'appuient généralement sur des clauses contractuelles types avec une analyse de transfert.',
          '« Local » dépend de l\'emplacement de la machine et de son exploitant. Un serveur loué fait de l\'hébergeur un sous-traitant, ce qui impose un contrat au titre de l\'article 28. Un serveur hors UE, une télémaintenance depuis l\'étranger, des sauvegardes cloud ou une interface de chat synchronisée peuvent recréer un transfert.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Un LLM local peut aider à la conformité RGPD en gardant les prompts sur votre matériel, sans les envoyer à un fournisseur d\'IA dans un pays tiers.' },
          { type: 'plain-terms', text: 'L\'IA cloud envoie votre texte sur les ordinateurs d\'un tiers. Un modèle local travaille sur les vôtres. Un obstacle juridique disparaît, mais vous devez toujours traiter les données de façon licite et sûre.' },
        ],
      },
      body2: {
        title: 'Quels modèles locaux conviennent au travail soumis au RGPD',
        content: [
          '<strong>Qwen3 14B est un point de départ général pour les RH, le juridique et la rédaction, Qwen2.5-Coder 14B pour le code et la documentation technique, et Qwen3 8B pour les petites cartes graphiques. Les trois sont publiés sous Apache 2.0. PromptQuorum ne les a pas testés sur vos documents : vérifiez la qualité vous-même.</strong>',
          'Ollama télécharge chaque modèle une fois depuis sa bibliothèque puis peut fonctionner sans connexion Internet. Réglez la longueur de contexte pour les longs fichiers : sous 24 Go de mémoire graphique, Ollama utilise par défaut 4 096 tokens ; augmentez-la avec OLLAMA_CONTEXT_LENGTH.',
          'Llama 4 Scout est souvent proposé pour les très longs documents, mais il pèse 67 Go et ne tient pas sur une seule carte de 24 Go. La [politique d\'utilisation de Llama 4](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) n\'accorde en outre aucun droit sur ses modèles multimodaux aux personnes domiciliées dans l\'UE ni aux entreprises qui y ont leur siège principal. Des versions [Qwen3.5](https://ollama.com/library/qwen3.5) plus récentes existent ; vérifiez leur licence avant de changer. Les besoins en mémoire graphique sont nos estimations.',
        ],
        columns: ['Tâche', 'Modèle', 'Téléchargement / mémoire GPU', 'Commande Ollama'],
        rows: [
          { 'Tâche': 'Documents RH, résumés', 'Modèle': 'Qwen3 14B', 'Téléchargement / mémoire GPU': '9,3 Go / env. 12 Go', 'Commande Ollama': 'ollama run qwen3:14b' },
          { 'Tâche': 'Rédaction juridique, contrats', 'Modèle': 'Qwen3 14B', 'Téléchargement / mémoire GPU': '9,3 Go / env. 12 Go', 'Commande Ollama': 'ollama run qwen3:14b' },
          { 'Tâche': 'Code, documentation technique', 'Modèle': 'Qwen2.5-Coder 14B', 'Téléchargement / mémoire GPU': '9,0 Go / env. 12 Go', 'Commande Ollama': 'ollama run qwen2.5-coder:14b' },
          { 'Tâche': 'Petite carte graphique', 'Modèle': 'Qwen3 8B', 'Téléchargement / mémoire GPU': '5,2 Go / env. 8 Go', 'Commande Ollama': 'ollama run qwen3:8b' },
          { 'Tâche': 'Longs documents', 'Modèle': 'Qwen3 30B', 'Téléchargement / mémoire GPU': '19 Go / env. 24 Go', 'Commande Ollama': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'Ce qu\'il faut encore à une installation LLM locale conforme au RGPD',
        content: [
          'Le RGPD juge le traitement, pas le modèle. Vérifiez ces points avant de confier des données personnelles à un modèle local.',
          'Ceci est une information générale et non un conseil juridique ; soumettez votre cas à votre délégué à la protection des données ou à un avocat.',
        ],
        items: [
          '**Base légale :** article 6 pour les données personnelles ; les données de santé et autres catégories particulières exigent en plus une exception de l\'article 9.',
          '**Registre des traitements (article 30) :** finalité, catégories de données, destinataires, durées de conservation et mesures de sécurité.',
          '**Analyse d\'impact (article 35) :** requise en cas de risque élevé probable, par exemple un traitement à grande échelle de données de santé.',
          '**Sécurité (article 32) :** l\'API locale d\'Ollama ne demande aucun mot de passe ; n\'exposez pas le port 11434 sur un réseau sans authentification en amont.',
          '**Mode uniquement local :** Ollama propose des modèles cloud facultatifs ; désactivez-les avec OLLAMA_NO_CLOUD=1 ou "disable_ollama_cloud" dans server.json.',
          '**Journaux et conservation :** historiques de chat et index de documents sont aussi des données personnelles ; fixez accès et délais de suppression.',
          '**Droits et information :** informez les personnes et soyez en mesure de répondre aux demandes d\'accès et d\'effacement.',
          '**Origine du modèle :** le CEPD attend des déployeurs qu\'ils vérifient qu\'un modèle n\'a pas été développé par un traitement illicite ([avis 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides : LLM locaux et RGPD',
        faqs: [
          {
            q: 'Un LLM local supprime-t-il toutes mes obligations RGPD ?',
            a: 'Non. Le RGPD s\'applique dès que vous traitez des données personnelles, avec ou sans IA. Un LLM local peut éviter le transfert hors UE pour l\'inférence. Base légale, registre, minimisation, sécurité et droits des personnes demeurent.',
          },
          {
            q: 'Par quel modèle local commencer pour des données sensibles ?',
            a: 'Qwen3 14B via Ollama est un premier choix pratique sur une carte de 12 Go : 9,3 Go à télécharger, licence Apache 2.0. Avec 8 Go, essayez Qwen3 8B. La conformité dépend de votre traitement, pas du modèle. Les étapes sont dans le <a href="/fr/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guide RGPD pour Qwen</a>.',
          },
          {
            q: 'Puis-je utiliser Ollama dans une entreprise soumise au RGPD ?',
            a: 'Oui, avec la bonne configuration. Ollama indique ne voir ni les prompts ni les données quand les modèles tournent en local. Désactivez les fonctions cloud, notez les versions d\'Ollama et des modèles, maîtrisez les mises à jour (les applications macOS et Windows les téléchargent automatiquement) et limitez l\'accès réseau.',
          },
          {
            q: 'Un LLM local suffit-il pour des données médicales ou juridiques ?',
            a: 'Non. Il peut éviter un transfert, mais les données de santé exigent aussi une exception de l\'article 9 en plus d\'une base de l\'article 6, le secret professionnel peut s\'appliquer et une analyse d\'impact est souvent requise.',
          },
          {
            q: 'Les modèles open-weight présentent-ils un risque lié aux données d\'entraînement ?',
            a: 'Possiblement. Selon le CEPD, un traitement illicite pendant le développement peut affecter l\'usage ultérieur, sauf si le modèle est anonymisé. Lisez la fiche du modèle et le rapport technique, documentez votre évaluation et ne vous fiez pas à la seule licence ouverte. PromptQuorum n\'a audité aucune donnée d\'entraînement.',
          },
          {
            q: 'Existe-t-il une API LLM conforme au RGPD ?',
            a: 'Aucune API n\'est conforme à elle seule. Avec une API cloud, il faut un contrat de sous-traitance (article 28), une base de transfert si les données quittent l\'UE et des réglages de conservation adaptés. L\'option auto-hébergée est une API sur votre serveur : Ollama propose un point d\'accès compatible OpenAI.',
          },
          {
            q: 'Le règlement européen sur l\'IA change-t-il quelque chose en local ?',
            a: 'L\'hébergement local ne change pas la classe de risque. Une IA utilisée pour recruter ou évaluer des salariés peut être à haut risque selon l\'annexe III. Le règlement (UE) 2026/1744 a reporté ces obligations au 2 décembre 2027.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Guide de configuration RGPD pour Qwen](/fr/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Qwen est-il conforme au RGPD ?](/fr/prompt-bites/is-qwen-gdpr-compliant)',
          '[DeepSeek est-il sûr au regard du RGPD ?](/fr/prompt-bites/is-deepseek-gdpr-safe)',
          '[Comparatif des risques RGPD des LLM](/fr/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-ja.webp',
    title: 'ローカルLLMはGDPRコンプライアンスに役立ちますか？',
    seoTitle: 'ローカルLLMとGDPR対応：何が変わるのか（2026）',
    metaDescription: 'ローカルLLMはプロンプトを自社ハードウェアに留め、第三国移転を避けられます。GDPRで引き続き残る義務、適したモデル、設定の確認項目をまとめて解説します。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**ローカルLLMは、プロンプトを自分で管理するハードウェアに留められるため、GDPR対応に役立ちます。なくなるのは移転の問題であり、管理者としての義務ではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMはGDPRコンプライアンスに役立ちますか？',
        answer: 'はい、部分的に役立ちます。オープンウェイトモデルをEU内の自社ハードウェアでローカル専用モードで動かせば、プロンプトと回答はAI事業者に送られないため、この工程では第44条の第三国移転が生じません。ただしそれだけで準拠にはなりません。適法な根拠、処理記録、安全管理、高リスクの場合の影響評価は引き続き必要です。',
        bullets: [
          'ローカル処理は推論時の移転の問題を避けるもので、他のGDPR義務はなくならない',
          '第25条（データ保護バイデザイン）：ローカル構成は助けになるが、それだけで満たすわけではない',
          '12 GBのグラフィックカードなら、OllamaのQwen3 14B（ダウンロード9.3 GB）が出発点',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'クラウドAIでは、個人データをEU外へ送るには第V章（第44～49条）の移転根拠が必要',
          'EU内の自社ハードウェアでローカル専用モードで動かせば、プロンプトの移転は避けられる',
          '適法な根拠、処理記録、安全管理、本人の権利、影響評価は引き続き適用される',
          '出発点：12 GBのメモリを持つグラフィックカードでOllamaのQwen3 14B（当サイトの推定）',
        ],
      },
      body1: {
        title: 'ローカルLLMでGDPR上なにが変わるか',
        content: [
          '<strong>個人データを含むプロンプトをEU外のAI事業者に送ることは第三国移転です。第44条は、第V章の条件を満たす場合にのみこれを認めます。EU内の自社ハードウェアで動くモデルはプロンプトを外部に送る必要がないため、推論の工程ではこの問題が生じません。</strong>',
          'クラウドAIが自動的に違法になるわけではありません。EU内での処理を提供する事業者もあります。EU・米国データプライバシーフレームワークの認証を受けた米国企業には十分性認定が適用されます。EU一般裁判所は2025年9月3日にこれを支持し（事件T-553/23）、司法裁判所に上訴が係属しています（C-703/25 P）。それ以外では通常、標準契約条項と移転影響評価が使われます。',
          '「ローカル」かどうかは、機器の場所と運用者で決まります。サーバーを借りる場合、ホスティング会社は処理者となり、第28条の契約が必要です。EU外のサーバー、海外からの遠隔保守、クラウドバックアップ、クラウド同期するチャット画面は、移転を再び発生させる可能性があります。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'ローカルLLMは、プロンプトを自社ハードウェアに留め、第三国のAI事業者に送らないことでGDPR対応を助けます。' },
          { type: 'plain-terms', text: 'クラウドAIは文章を他社のコンピューターに送ります。ローカルAIは自分のコンピューターで動きます。法的な壁が一つ減りますが、データは引き続き適法かつ安全に扱う必要があります。' },
        ],
      },
      body2: {
        title: 'GDPR対象の業務に向くローカルモデル',
        content: [
          '<strong>人事、法務、文書作成の出発点はQwen3 14B、コードと技術文書はQwen2.5-Coder 14B、小さめのグラフィックカードはQwen3 8Bです。3つともApache 2.0で公開されています。PromptQuorumはお客様の文書では検証していないため、出力品質はご自身で確認してください。</strong>',
          'Ollamaは各モデルを自社のモデルライブラリから一度ダウンロードすれば、インターネット接続なしで動かせます。長いファイルにはコンテキスト長を設定してください。グラフィックメモリが24 GB未満の場合、初期値は4,096トークンで、OLLAMA_CONTEXT_LENGTHで増やせます。',
          '非常に長い文書にはLlama 4 Scoutがよく挙げられますが、ダウンロードは67 GBで、24 GBのカード1枚には収まりません。また[Llama 4の利用ポリシー](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)は、EUに居住する個人やEUに主たる事業所を置く企業に、マルチモーダルモデルの権利を付与していません。新しい[Qwen3.5](https://ollama.com/library/qwen3.5)もありますが、切り替える前にライセンスを確認してください。GPUメモリの数値は当サイトの推定です。',
        ],
        columns: ['用途', 'モデル', 'ダウンロード / GPUメモリ', 'Ollamaコマンド'],
        rows: [
          { '用途': '人事文書、要約', 'モデル': 'Qwen3 14B', 'ダウンロード / GPUメモリ': '9.3 GB / 約12 GB', 'Ollamaコマンド': 'ollama run qwen3:14b' },
          { '用途': '法務の下書き、契約書', 'モデル': 'Qwen3 14B', 'ダウンロード / GPUメモリ': '9.3 GB / 約12 GB', 'Ollamaコマンド': 'ollama run qwen3:14b' },
          { '用途': 'コード、技術文書', 'モデル': 'Qwen2.5-Coder 14B', 'ダウンロード / GPUメモリ': '9.0 GB / 約12 GB', 'Ollamaコマンド': 'ollama run qwen2.5-coder:14b' },
          { '用途': '小さめのグラフィックカード', 'モデル': 'Qwen3 8B', 'ダウンロード / GPUメモリ': '5.2 GB / 約8 GB', 'Ollamaコマンド': 'ollama run qwen3:8b' },
          { '用途': '長い文書', 'モデル': 'Qwen3 30B', 'ダウンロード / GPUメモリ': '19 GB / 約24 GB', 'Ollamaコマンド': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'GDPRに対応するローカルLLM構成にまだ必要なもの',
        content: [
          'GDPRが評価するのはモデルではなく処理です。ローカルモデルに個人データを入れる前に、次の点を確認してください。',
          'これは一般的な情報であり、法的助言ではありません。個別の事案はデータ保護責任者や弁護士にご相談ください。',
        ],
        items: [
          '**適法な根拠：**個人データには第6条。健康情報などの特別な種類のデータには、第9条の例外も必要です。',
          '**処理活動の記録（第30条）：**目的、データの種類、受領者、保存期間、安全管理措置を記載します。',
          '**影響評価（第35条）：**健康データの大規模な処理など、高いリスクが見込まれる場合に必要です。',
          '**安全管理（第32条）：**OllamaのローカルAPIはパスワードを求めません。認証を挟まずに11434番ポートをネットワークに公開しないでください。',
          '**ローカル専用モード：**Ollamaには任意のクラウドモデルがあります。OLLAMA_NO_CLOUD=1かserver.jsonの"disable_ollama_cloud"で無効にできます。',
          '**ログと保存：**チャット履歴や文書インデックスも個人データです。アクセス権と削除期限を定めてください。',
          '**本人の権利と通知：**処理について知らせ、開示や削除の請求に対応できるようにします。',
          '**モデルの出所：**EDPBは、モデルが個人データの違法な処理で作られていないかを利用者が評価することを求めています（[意見28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)）。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'ローカルLLMとGDPRに関するよくある質問',
        faqs: [
          {
            q: 'ローカルLLMを使えばGDPRの義務はなくなりますか？',
            a: 'いいえ。AIの有無にかかわらず、個人データを処理すればGDPRが適用されます。ローカルLLMは推論時の第三国移転を避けられますが、適法な根拠、記録、データ最小化、安全管理、本人の権利は残ります。',
          },
          {
            q: '機微なデータを扱うなら、どのモデルから始めるべきですか？',
            a: '12 GBのカードならOllamaのQwen3 14Bが現実的です。ダウンロードは9.3 GB、Apache 2.0です。8 GBならQwen3 8Bを試してください。準拠を左右するのはモデルではなく処理方法です。手順は<a href="/ja/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPR設定ガイド</a>をご覧ください。',
          },
          {
            q: 'GDPRが適用される企業でOllamaを使えますか？',
            a: '設定すれば使えます。Ollamaは、ローカル実行時にはプロンプトやデータを見ないと説明しています。クラウド機能を無効にし、Ollamaとモデルのバージョンを記録し、更新を管理し（macOS版とWindows版は自動でダウンロードします）、ネットワークアクセスを制限してください。',
          },
          {
            q: '医療や法務のデータにはローカルLLMで十分ですか？',
            a: 'いいえ。移転は避けられても、健康データには第6条の根拠に加えて第9条の例外が必要で、職業上の守秘義務がかかる場合もあり、データ保護影響評価がしばしば必要です。',
          },
          {
            q: 'オープンウェイトモデルは学習データによるGDPRリスクがありますか？',
            a: 'あり得ます。EDPBは、開発段階の違法な処理は、モデルが匿名化されていない限り、その後の利用の適法性に影響し得るとしています。モデルカードと技術報告書を読み、評価を文書化してください。オープンなライセンスだけでは判断できません。PromptQuorumは学習データを監査していません。',
          },
          {
            q: 'GDPRに準拠したLLM APIはありますか？',
            a: 'APIそれ自体で準拠になるものはありません。クラウドAPIでは、処理者との契約（第28条）、EU外に出る場合の移転根拠、適切な保存設定が必要です。自社ホストなら自社サーバー上のAPIになり、OllamaはOpenAI互換のエンドポイントを提供します。',
          },
          {
            q: 'モデルがローカルで動けばEU AI法の扱いは変わりますか？',
            a: 'ローカル運用でもリスク区分は変わりません。採用や人事評価に使うAIは附属書IIIの高リスクに当たる場合があります。規則(EU) 2026/1744により、その義務の適用は2027年12月2日に延期されました。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[Qwen GDPR設定ガイド](/ja/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[QwenはGDPRに準拠していますか？](/ja/prompt-bites/is-qwen-gdpr-compliant)',
          '[DeepSeekはGDPR上安全ですか？](/ja/prompt-bites/is-deepseek-gdpr-safe)',
          '[LLMのGDPRリスク比較](/ja/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-zh.webp',
    title: '本地LLM能帮助GDPR合规吗？',
    seoTitle: '本地LLM与GDPR合规：究竟改变了什么（2026）',
    metaDescription: '本地LLM让提示词留在自有硬件上，避免向第三国传输。本文详细说明GDPR对企业和机构仍然要求哪些事项，并附上适用的本地开源模型与部署配置检查清单。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**本地LLM有助于GDPR合规，因为提示词可以留在您掌控的硬件上。它消除的是一个传输问题，而不是您作为控制者的义务。**',
    quickAnswerTop: {
      zh: {
        question: '本地LLM能帮助GDPR合规吗？',
        answer: '可以，但只是部分帮助。当开源权重模型以纯本地模式运行在欧盟境内的自有硬件上时，提示词和回答不会发送给AI服务商，因此这一步不产生第44条意义上的第三国传输。但这并不等于合规：合法依据、处理记录、安全措施以及高风险情况下的影响评估仍然需要。',
        bullets: [
          '本地处理解决的是推理环节的传输问题，而非其他GDPR义务',
          '第25条（通过设计保护数据）：本地部署有助于满足，但本身并不等于满足',
          '12 GB显卡的起点：通过Ollama运行Qwen3 14B（下载9.3 GB）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '使用云AI时，把个人数据发往欧盟以外需要第五章（第44至49条）的传输依据',
          '模型以纯本地模式运行在欧盟境内自有硬件上，提示词就无需跨境传输',
          '合法依据、处理记录、安全措施、数据主体权利和影响评估依然适用',
          '起点：在12 GB显存的显卡上通过Ollama运行Qwen3 14B（本站估计）',
        ],
      },
      body1: {
        title: '本地LLM在GDPR下改变了什么',
        content: [
          '<strong>把含个人数据的提示词发给欧盟以外的AI服务商，属于向第三国传输。第44条只在满足第五章条件时才允许。运行在欧盟境内自有硬件上的模型无需把提示词发出去，因此推理环节不存在这个问题。</strong>',
          '云AI并非当然违法。有些服务商提供欧盟境内处理。对于通过欧美数据隐私框架认证的美国公司，适用充分性决定；欧盟普通法院于2025年9月3日予以维持（T-553/23案），上诉正在欧盟法院审理（C-703/25 P）。其他情况下，服务商通常依靠标准合同条款并做传输影响评估。',
          '是否“本地”取决于机器在哪里、由谁运营。租用服务器时，托管公司就是处理者，需要依第28条签订合同。欧盟境外的服务器、来自境外的远程维护、云备份或带云同步的聊天界面，都可能重新产生传输。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '本地LLM把提示词留在您自己的硬件上、不发给第三国AI服务商，从而有助于GDPR合规。' },
          { type: 'plain-terms', text: '云AI把您的文字发到别人的电脑上，本地AI模型在您自己的电脑上工作。这样少了一道法律门槛，但您仍须合法、安全地处理数据。' },
        ],
      },
      body2: {
        title: '适合GDPR监管工作的本地模型',
        content: [
          '<strong>人事、法务和文档起草可从Qwen3 14B起步，代码和技术文档用Qwen2.5-Coder 14B，显卡较小则用Qwen3 8B。三者均以Apache 2.0发布。PromptQuorum未在您的文档上测试过，请自行检查输出质量。</strong>',
          'Ollama从自己的模型库下载一次模型后，即可在断网状态下运行。处理长文件时请设置上下文长度：显存低于24 GB时默认为4,096个token，可用OLLAMA_CONTEXT_LENGTH调高。',
          '超长文档常被推荐使用Llama 4 Scout，但其下载大小为67 GB，单张24 GB显卡装不下。此外，[Llama 4使用政策](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)不向居住在欧盟的个人或主要营业地在欧盟的公司授予其多模态模型的权利。已有更新的[Qwen3.5](https://ollama.com/library/qwen3.5)版本，切换前请核对许可证。显存数值为本站估计。',
        ],
        columns: ['工作流程', '模型', '下载大小 / 显存', 'Ollama命令'],
        rows: [
          { '工作流程': '人事文档、摘要', '模型': 'Qwen3 14B', '下载大小 / 显存': '9.3 GB / 约12 GB', 'Ollama命令': 'ollama run qwen3:14b' },
          { '工作流程': '法律起草、合同', '模型': 'Qwen3 14B', '下载大小 / 显存': '9.3 GB / 约12 GB', 'Ollama命令': 'ollama run qwen3:14b' },
          { '工作流程': '代码、技术文档', '模型': 'Qwen2.5-Coder 14B', '下载大小 / 显存': '9.0 GB / 约12 GB', 'Ollama命令': 'ollama run qwen2.5-coder:14b' },
          { '工作流程': '较小的显卡', '模型': 'Qwen3 8B', '下载大小 / 显存': '5.2 GB / 约8 GB', 'Ollama命令': 'ollama run qwen3:8b' },
          { '工作流程': '长文档', '模型': 'Qwen3 30B', '下载大小 / 显存': '19 GB / 约24 GB', 'Ollama命令': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: '符合GDPR的本地LLM部署还需要什么',
        content: [
          'GDPR评判的是处理活动，而不是模型。在把个人数据交给本地模型之前，请检查以下各项。',
          '本文为一般性信息，不构成法律意见；具体情况请咨询数据保护官或律师。',
        ],
        items: [
          '**合法依据：**个人数据依第6条；健康等特殊类别数据还需第9条的例外。',
          '**处理活动记录（第30条）：**记录目的、数据类别、接收方、保存期限和安全措施。',
          '**影响评估（第35条）：**在可能产生高风险时必须进行，例如大规模处理健康数据。',
          '**安全（第32条）：**Ollama本地API不要求密码，未加认证前不要把11434端口暴露到网络。',
          '**纯本地模式：**Ollama提供可选的云端模型，可用OLLAMA_NO_CLOUD=1或server.json中的"disable_ollama_cloud"关闭。',
          '**日志与保存：**聊天记录和文档索引同样是个人数据，应设定访问权限和删除期限。',
          '**数据主体权利与告知：**告知处理情况，并能答复查阅和删除请求。',
          '**模型来源：**EDPB要求部署方评估模型是否并非通过非法处理个人数据开发（[第28/2024号意见](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)）。',
        ],
      },
      faq: {
        id: 'faq',
        title: '本地LLM与GDPR快速解答',
        faqs: [
          {
            q: '使用本地LLM就完全没有GDPR义务了吗？',
            a: '不是。只要处理个人数据，无论是否使用AI，GDPR都适用。本地LLM可避免推理环节的第三国传输，但合法依据、记录、数据最小化、安全和数据主体权利依旧存在。',
          },
          {
            q: '处理敏感数据应从哪个本地模型开始？',
            a: '12 GB显卡上通过Ollama运行Qwen3 14B是务实的起点：下载9.3 GB，Apache 2.0许可。8 GB可试Qwen3 8B。是否合规取决于您的处理方式，而非模型。步骤见<a href="/zh/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPR配置指南</a>。',
          },
          {
            q: '受GDPR约束的公司可以使用Ollama吗？',
            a: '配置得当即可。Ollama表示，在本地运行时不会看到提示词或数据。请关闭云功能，记录Ollama和模型版本，管理应用更新（macOS和Windows版会自动下载更新），并限制网络访问。',
          },
          {
            q: '处理医疗或法律数据，本地LLM就够了吗？',
            a: '不够。它可以避免传输，但健康数据除第6条依据外还需第9条例外，职业保密义务可能适用，并且常常需要数据保护影响评估。',
          },
          {
            q: '开源权重模型的训练数据会带来GDPR风险吗？',
            a: '有可能。EDPB认为，除非模型已匿名化，开发阶段的非法处理可能影响后续使用的合法性。请阅读模型卡和技术报告，记录您的评估，不要认为开放许可证就解决了问题。PromptQuorum未审计过任何模型的训练数据。',
          },
          {
            q: '有符合GDPR的LLM API吗？',
            a: '没有哪个API本身就合规。使用云API需要处理者合同（第28条）、数据离开欧盟时的传输依据以及合适的保存设置。自托管则是在自己服务器上提供API：Ollama提供兼容OpenAI的接口。',
          },
          {
            q: '模型在本地运行，欧盟AI法案的要求会改变吗？',
            a: '本地部署不改变风险类别。用于招聘或员工评估的AI系统可能属于附件三的高风险系统。(EU) 2026/1744号条例将这些义务推迟至2027年12月2日。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[Qwen GDPR配置指南](/zh/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Qwen符合GDPR吗？](/zh/prompt-bites/is-qwen-gdpr-compliant)',
          '[DeepSeek符合GDPR吗？](/zh/prompt-bites/is-deepseek-gdpr-safe)',
          '[LLM的GDPR风险比较](/zh/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-pt.webp',
    title: 'Um LLM local pode ajudar com a conformidade do RGPD?',
    seoTitle: 'LLM local e RGPD: o que realmente muda na prática (2026)',
    metaDescription: 'Um LLM local mantém os prompts no seu hardware e evita a transferência para outro país. Veja o que o RGPD ainda exige, com modelos e checklist.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**Um LLM local pode ajudar na conformidade com o RGPD porque os prompts podem ficar em um hardware sob seu controle. Ele elimina um problema de transferência, não os seus deveres de controlador.**',
    quickAnswerTop: {
      pt: {
        question: 'Um LLM local pode ajudar com a conformidade do RGPD?',
        answer: 'Sim, em parte. Quando um modelo de pesos abertos roda no seu próprio hardware na UE, em modo somente local, prompts e respostas não são enviados a um fornecedor de IA, portanto essa etapa não gera transferência internacional nos termos do Artigo 44. Isso não torna você conforme: base legal, registro, segurança e, em caso de alto risco, avaliação de impacto continuam necessários.',
        bullets: [
          'O processamento local resolve a questão da transferência na inferência, não os demais deveres do RGPD',
          'Artigo 25 (proteção de dados desde a concepção): a instalação local ajuda, mas sozinha não cumpre',
          'Ponto de partida com placa de 12 GB: Qwen3 14B via Ollama (download de 9,3 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Na IA em nuvem, enviar dados pessoais para fora da UE exige uma base do Capítulo V (Artigos 44 a 49)',
          'Rodando o modelo em modo local no seu hardware na UE, seus prompts não precisam ser transferidos',
          'Base legal, registro, segurança, direitos dos titulares e avaliação de impacto continuam valendo',
          'Ponto de partida: Qwen3 14B via Ollama em placa de vídeo com 12 GB (nossa estimativa)',
        ],
      },
      body1: {
        title: 'O que um LLM local muda sob o RGPD',
        content: [
          '<strong>Um prompt com dados pessoais enviado a um fornecedor de IA fora da UE é uma transferência para país terceiro. O Artigo 44 só a permite se as condições do Capítulo V forem atendidas. Um modelo rodando no seu hardware na UE não precisa enviar o prompt a lugar nenhum, então a questão não surge na inferência.</strong>',
          'IA em nuvem não é automaticamente ilegal. Alguns fornecedores processam os dados dentro da UE. Para empresas dos EUA certificadas no Data Privacy Framework UE-EUA, vale uma decisão de adequação; o Tribunal Geral da UE a manteve em 3 de setembro de 2025 (processo T-553/23) e há um recurso no Tribunal de Justiça (C-703/25 P). Nos demais casos, os fornecedores costumam usar cláusulas contratuais padrão com avaliação da transferência.',
          '"Local" depende de onde está a máquina e de quem a opera. Um servidor alugado faz da hospedagem um operador (subcontratante), o que exige contrato pelo Artigo 28. Servidor fora da UE, suporte remoto do exterior, backup em nuvem ou uma interface de chat com sincronização podem recriar a transferência.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Um LLM local pode ajudar na conformidade com o RGPD ao manter os prompts no seu hardware, sem enviá-los a um fornecedor de IA em outro país.' },
          { type: 'plain-terms', text: 'A IA em nuvem envia seu texto para computadores de terceiros. Um modelo local trabalha no seu. Um obstáculo jurídico desaparece, mas você ainda precisa tratar os dados de forma lícita e segura.' },
        ],
      },
      body2: {
        title: 'Quais modelos locais servem para trabalho regulado pelo RGPD',
        content: [
          '<strong>Qwen3 14B é um ponto de partida geral para RH, jurídico e redação de documentos, Qwen2.5-Coder 14B para código e documentação técnica e Qwen3 8B para placas menores. Os três são publicados sob Apache 2.0. A PromptQuorum não os testou com os seus documentos, então verifique a qualidade.</strong>',
          'O Ollama baixa cada modelo uma vez da própria biblioteca e depois pode rodar sem internet. Ajuste o tamanho do contexto para arquivos longos: abaixo de 24 GB de memória de vídeo, o padrão é 4.096 tokens; aumente com OLLAMA_CONTEXT_LENGTH.',
          'O Llama 4 Scout é muito sugerido para documentos enormes, mas o download tem 67 GB e não cabe em uma única placa de 24 GB. A [política de uso do Llama 4](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) também não concede direitos sobre os modelos multimodais a pessoas domiciliadas na UE nem a empresas com sede principal lá. Existem versões [Qwen3.5](https://ollama.com/library/qwen3.5) mais novas; confira a licença antes de trocar. Os valores de memória de GPU são estimativas nossas.',
        ],
        columns: ['Fluxo de trabalho', 'Modelo', 'Download / memória da GPU', 'Comando Ollama'],
        rows: [
          { 'Fluxo de trabalho': 'Documentos de RH, resumos', 'Modelo': 'Qwen3 14B', 'Download / memória da GPU': '9,3 GB / cerca de 12 GB', 'Comando Ollama': 'ollama run qwen3:14b' },
          { 'Fluxo de trabalho': 'Redação jurídica, contratos', 'Modelo': 'Qwen3 14B', 'Download / memória da GPU': '9,3 GB / cerca de 12 GB', 'Comando Ollama': 'ollama run qwen3:14b' },
          { 'Fluxo de trabalho': 'Código, documentação técnica', 'Modelo': 'Qwen2.5-Coder 14B', 'Download / memória da GPU': '9,0 GB / cerca de 12 GB', 'Comando Ollama': 'ollama run qwen2.5-coder:14b' },
          { 'Fluxo de trabalho': 'Placa de vídeo menor', 'Modelo': 'Qwen3 8B', 'Download / memória da GPU': '5,2 GB / cerca de 8 GB', 'Comando Ollama': 'ollama run qwen3:8b' },
          { 'Fluxo de trabalho': 'Documentos longos', 'Modelo': 'Qwen3 30B', 'Download / memória da GPU': '19 GB / cerca de 24 GB', 'Comando Ollama': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'O que uma instalação local de LLM ainda precisa para cumprir o RGPD',
        content: [
          'O RGPD avalia o tratamento, não o modelo. Confira estes pontos antes de colocar dados pessoais em um modelo local.',
          'Esta é uma informação geral, não um aconselhamento jurídico; leve o seu caso ao encarregado de proteção de dados ou a um advogado.',
        ],
        items: [
          '**Base legal:** Artigo 6 para dados pessoais; dados de saúde e outras categorias especiais exigem também uma exceção do Artigo 9.',
          '**Registro de atividades (Artigo 30):** finalidade, categorias de dados, destinatários, prazos e medidas de segurança.',
          '**Avaliação de impacto (Artigo 35):** obrigatória quando houver provável alto risco, como tratamento em larga escala de dados de saúde.',
          '**Segurança (Artigo 32):** a API local do Ollama não pede senha; não exponha a porta 11434 na rede sem autenticação na frente.',
          '**Modo somente local:** o Ollama tem modelos em nuvem opcionais; desative com OLLAMA_NO_CLOUD=1 ou "disable_ollama_cloud" no server.json.',
          '**Logs e retenção:** históricos de chat e índices de documentos também são dados pessoais; defina acesso e prazos de exclusão.',
          '**Direitos e transparência:** informe as pessoas sobre o tratamento e esteja pronto para pedidos de acesso e exclusão.',
          '**Origem do modelo:** o EDPB espera que quem implanta avalie se o modelo não foi criado com tratamento ilícito de dados ([Parecer 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas: LLMs locais e o RGPD',
        faqs: [
          {
            q: 'Usar um LLM local significa que não tenho obrigações sob o RGPD?',
            a: 'Não. O RGPD se aplica sempre que você trata dados pessoais, com ou sem IA. Um LLM local pode evitar a transferência internacional na inferência. Base legal, registro, minimização, segurança e direitos dos titulares permanecem.',
          },
          {
            q: 'Com qual modelo local começar para dados sensíveis?',
            a: 'O Qwen3 14B via Ollama é uma primeira opção prática em placa de 12 GB: download de 9,3 GB, licença Apache 2.0. Com 8 GB, teste o Qwen3 8B. A conformidade depende do seu tratamento, não do modelo. Veja o <a href="/pt/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guia de configuração do Qwen para o RGPD</a>.',
          },
          {
            q: 'Posso usar o Ollama em uma empresa sujeita ao RGPD?',
            a: 'Sim, com a configuração adequada. O Ollama afirma não ver prompts nem dados quando os modelos rodam localmente. Desative os recursos em nuvem, registre as versões do Ollama e dos modelos, controle as atualizações (os apps para macOS e Windows as baixam automaticamente) e restrinja o acesso à rede.',
          },
          {
            q: 'Um LLM local basta para dados médicos ou jurídicos?',
            a: 'Não. Ele pode evitar uma transferência, mas dados de saúde exigem uma exceção do Artigo 9 além de uma base do Artigo 6, o sigilo profissional pode se aplicar e uma avaliação de impacto costuma ser necessária.',
          },
          {
            q: 'Modelos de pesos abertos trazem risco por causa dos dados de treinamento?',
            a: 'Possivelmente. Segundo o EDPB, um tratamento ilícito no desenvolvimento pode afetar o uso posterior, a menos que o modelo seja anonimizado. Leia a ficha do modelo e o relatório técnico, documente sua avaliação e não confie só na licença aberta. A PromptQuorum não auditou dados de treinamento.',
          },
          {
            q: 'Existe uma API de LLM compatível com o RGPD?',
            a: 'Nenhuma API é conforme por si só. Numa API em nuvem, você precisa de contrato de operador (Artigo 28), base de transferência se os dados saírem da UE e retenção adequada. A alternativa auto-hospedada é uma API no seu servidor: o Ollama oferece um endpoint compatível com a OpenAI.',
          },
          {
            q: 'O Regulamento de IA da UE muda algo se o modelo roda localmente?',
            a: 'Hospedar localmente não muda a classe de risco. IA usada para contratar ou avaliar funcionários pode ser de alto risco pelo Anexo III. O Regulamento (UE) 2026/1744 adiou essas obrigações para 2 de dezembro de 2027.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Guia de configuração do Qwen para o RGPD](/pt/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[O Qwen é compatível com o RGPD?](/pt/prompt-bites/is-qwen-gdpr-compliant)',
          '[O DeepSeek é seguro sob o RGPD?](/pt/prompt-bites/is-deepseek-gdpr-safe)',
          '[Comparativo de riscos do RGPD para LLMs](/pt/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-es.webp',
    title: '¿Puede un LLM local ayudar con el cumplimiento del RGPD?',
    seoTitle: 'LLM local y RGPD: qué cambia realmente al usarlo (2026)',
    metaDescription: 'Un LLM local mantiene los prompts en tu hardware y evita una transferencia a terceros países. Qué sigue exigiendo el RGPD, con modelos y lista.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**Un LLM local puede ayudar a cumplir el RGPD porque los prompts pueden quedarse en un hardware que controlas. Elimina un problema de transferencia, no tus obligaciones como responsable.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede un LLM local ayudar con el cumplimiento del RGPD?',
        answer: 'Sí, en parte. Cuando un modelo de pesos abiertos se ejecuta en tu propio hardware en la UE en modo solo local, los prompts y las respuestas no se envían a un proveedor de IA, así que ese paso no genera una transferencia a terceros países según el Artículo 44. No te hace cumplir por sí solo: siguen haciendo falta base jurídica, registro, seguridad y, si el riesgo es alto, evaluación de impacto.',
        bullets: [
          'El tratamiento local resuelve la transferencia en la inferencia, no el resto de obligaciones del RGPD',
          'Artículo 25 (protección de datos desde el diseño): una instalación local ayuda, pero no basta por sí sola',
          'Punto de partida con una gráfica de 12 GB: Qwen3 14B con Ollama (descarga de 9,3 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Con IA en la nube, enviar datos personales fuera de la UE exige una base del Capítulo V (Artículos 44 a 49)',
          'Con el modelo en modo local en tu propio hardware en la UE, tus prompts no necesitan transferirse',
          'Base jurídica, registro, seguridad, derechos de las personas y evaluación de impacto siguen aplicando',
          'Punto de partida: Qwen3 14B con Ollama en una gráfica con 12 GB (estimación nuestra)',
        ],
      },
      body1: {
        title: 'Qué cambia un LLM local ante el RGPD',
        content: [
          '<strong>Un prompt con datos personales enviado a un proveedor de IA fuera de la UE es una transferencia a un tercer país. El Artículo 44 solo la permite si se cumplen las condiciones del Capítulo V. Un modelo que corre en tu hardware en la UE no necesita enviar el prompt a ningún sitio, así que la cuestión no surge en la inferencia.</strong>',
          'La IA en la nube no es ilegal por sí misma. Algunos proveedores tratan los datos dentro de la UE. Para las empresas estadounidenses certificadas en el Marco de Privacidad de Datos UE-EE. UU. rige una decisión de adecuación; el Tribunal General la confirmó el 3 de septiembre de 2025 (asunto T-553/23) y hay un recurso ante el Tribunal de Justicia (C-703/25 P). En los demás casos se suele recurrir a cláusulas contractuales tipo con evaluación de la transferencia.',
          '«Local» depende de dónde está la máquina y de quién la opera. Un servidor alquilado convierte al proveedor de alojamiento en encargado del tratamiento, lo que exige un contrato según el Artículo 28. Un servidor fuera de la UE, soporte remoto desde el extranjero, copias en la nube o una interfaz de chat con sincronización pueden volver a generar una transferencia.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Un LLM local puede ayudar a cumplir el RGPD al mantener los prompts en tu hardware, sin enviarlos a un proveedor de IA en un tercer país.' },
          { type: 'plain-terms', text: 'La IA en la nube envía tu texto a ordenadores ajenos. Un modelo local trabaja en el tuyo. Desaparece un obstáculo legal, pero sigues teniendo que tratar los datos de forma lícita y segura.' },
        ],
      },
      body2: {
        title: 'Qué modelos locales encajan en trabajo regulado por el RGPD',
        content: [
          '<strong>Qwen3 14B es un punto de partida general para RR. HH., legal y redacción de documentos, Qwen2.5-Coder 14B para código y documentación técnica y Qwen3 8B para gráficas más pequeñas. Los tres se publican con licencia Apache 2.0. PromptQuorum no los ha probado con tus documentos: comprueba la calidad.</strong>',
          'Ollama descarga cada modelo una vez desde su propia biblioteca y después puede funcionar sin internet. Ajusta la longitud de contexto para archivos largos: por debajo de 24 GB de memoria gráfica, el valor por defecto es 4096 tokens; súbelo con OLLAMA_CONTEXT_LENGTH.',
          'Para documentos muy largos se suele proponer Llama 4 Scout, pero la descarga ocupa 67 GB y no cabe en una sola tarjeta de 24 GB. Además, la [política de uso de Llama 4](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) no concede derechos sobre sus modelos multimodales a personas domiciliadas en la UE ni a empresas con su sede principal allí. Hay versiones [Qwen3.5](https://ollama.com/library/qwen3.5) más recientes; revisa su licencia antes de cambiar. Las cifras de memoria de GPU son estimaciones nuestras.',
        ],
        columns: ['Flujo de trabajo', 'Modelo', 'Descarga / memoria de GPU', 'Comando Ollama'],
        rows: [
          { 'Flujo de trabajo': 'Documentos de RRHH, resúmenes', 'Modelo': 'Qwen3 14B', 'Descarga / memoria de GPU': '9,3 GB / unos 12 GB', 'Comando Ollama': 'ollama run qwen3:14b' },
          { 'Flujo de trabajo': 'Redacción legal, contratos', 'Modelo': 'Qwen3 14B', 'Descarga / memoria de GPU': '9,3 GB / unos 12 GB', 'Comando Ollama': 'ollama run qwen3:14b' },
          { 'Flujo de trabajo': 'Código, documentación técnica', 'Modelo': 'Qwen2.5-Coder 14B', 'Descarga / memoria de GPU': '9,0 GB / unos 12 GB', 'Comando Ollama': 'ollama run qwen2.5-coder:14b' },
          { 'Flujo de trabajo': 'Gráfica más pequeña', 'Modelo': 'Qwen3 8B', 'Descarga / memoria de GPU': '5,2 GB / unos 8 GB', 'Comando Ollama': 'ollama run qwen3:8b' },
          { 'Flujo de trabajo': 'Documentos largos', 'Modelo': 'Qwen3 30B', 'Descarga / memoria de GPU': '19 GB / unos 24 GB', 'Comando Ollama': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'Qué necesita además una instalación de LLM local conforme al RGPD',
        content: [
          'El RGPD juzga el tratamiento, no el modelo. Revisa estos puntos antes de introducir datos personales en un modelo local.',
          'Esto es información general, no asesoramiento jurídico; consulta tu caso con tu delegado de protección de datos o un abogado.',
        ],
        items: [
          '**Base jurídica:** Artículo 6 para datos personales; los datos de salud y otras categorías especiales exigen además una excepción del Artículo 9.',
          '**Registro de actividades (Artículo 30):** finalidad, categorías de datos, destinatarios, plazos y medidas de seguridad.',
          '**Evaluación de impacto (Artículo 35):** obligatoria si es probable un alto riesgo, por ejemplo el tratamiento a gran escala de datos de salud.',
          '**Seguridad (Artículo 32):** la API local de Ollama no pide contraseña; no expongas el puerto 11434 en una red sin autenticación delante.',
          '**Modo solo local:** Ollama tiene modelos en la nube opcionales; desactívalos con OLLAMA_NO_CLOUD=1 o "disable_ollama_cloud" en server.json.',
          '**Registros y conservación:** los historiales de chat y los índices de documentos también son datos personales; fija accesos y plazos de borrado.',
          '**Derechos e información:** informa del tratamiento y prepárate para solicitudes de acceso y supresión.',
          '**Origen del modelo:** el CEPD espera que quien lo despliega evalúe que no se desarrolló con un tratamiento ilícito de datos ([Dictamen 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas: LLMs locales y el RGPD',
        faqs: [
          {
            q: '¿Usar un LLM local me libera de las obligaciones del RGPD?',
            a: 'No. El RGPD se aplica siempre que tratas datos personales, con o sin IA. Un LLM local puede evitar la transferencia a terceros países en la inferencia. Siguen la base jurídica, el registro, la minimización, la seguridad y los derechos de las personas.',
          },
          {
            q: '¿Con qué modelo local empiezo para datos sensibles?',
            a: 'Qwen3 14B con Ollama es una primera opción práctica en una gráfica de 12 GB: descarga de 9,3 GB, licencia Apache 2.0. Con 8 GB, prueba Qwen3 8B. El cumplimiento depende de tu tratamiento, no del modelo. Los pasos están en la <a href="/es/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">guía de Qwen para el RGPD</a>.',
          },
          {
            q: '¿Puedo usar Ollama en una empresa sujeta al RGPD?',
            a: 'Sí, si lo configuras. Ollama afirma que no ve los prompts ni los datos cuando los modelos se ejecutan en local. Desactiva las funciones en la nube, anota las versiones de Ollama y de los modelos, controla las actualizaciones (las apps de macOS y Windows las descargan automáticamente) y limita el acceso de red.',
          },
          {
            q: '¿Basta un LLM local para datos médicos o legales?',
            a: 'No. Puede evitar una transferencia, pero los datos de salud exigen una excepción del Artículo 9 además de una base del Artículo 6, puede aplicarse el secreto profesional y a menudo se requiere una evaluación de impacto.',
          },
          {
            q: '¿Los modelos de pesos abiertos tienen riesgo por sus datos de entrenamiento?',
            a: 'Posiblemente. Según el CEPD, un tratamiento ilícito durante el desarrollo puede afectar al uso posterior salvo que el modelo esté anonimizado. Lee la ficha del modelo y el informe técnico, documenta tu evaluación y no te fíes solo de la licencia abierta. PromptQuorum no ha auditado datos de entrenamiento.',
          },
          {
            q: '¿Existe una API de LLM que cumpla el RGPD?',
            a: 'Ninguna API cumple por sí sola. Con una API en la nube necesitas contrato de encargado (Artículo 28), base de transferencia si los datos salen de la UE y ajustes de conservación adecuados. La vía autoalojada es una API en tu servidor: Ollama ofrece un endpoint compatible con OpenAI.',
          },
          {
            q: '¿Cambia algo el Reglamento de IA de la UE si el modelo es local?',
            a: 'El alojamiento local no cambia la clase de riesgo. Una IA usada para contratar o evaluar personal puede ser de alto riesgo según el Anexo III. El Reglamento (UE) 2026/1744 aplazó esas obligaciones al 2 de diciembre de 2027.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Guía de configuración de Qwen para el RGPD](/es/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[¿Cumple Qwen el RGPD?](/es/prompt-bites/is-qwen-gdpr-compliant)',
          '[¿Es seguro DeepSeek según el RGPD?](/es/prompt-bites/is-deepseek-gdpr-safe)',
          '[Comparativa de riesgos RGPD de los LLM](/es/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-ar.webp',
    title: 'هل يمكن لنموذج ⁨LLM⁩ المحلي المساعدة في الامتثال للائحة ⁨GDPR⁩؟',
    seoTitle: 'نموذج LLM محلي وGDPR: ما الذي يتغير فعليًا (2026)',
    metaDescription: 'يُبقي النموذج المحلي المطالبات على أجهزتك فيتجنب نقلها إلى دولة ثالثة. تعرّف على ما تظل GDPR تشترطه، مع نماذج وقائمة تحقق للإعداد.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    leadAnswerBlock: '**يمكن لنموذج LLM محلي أن يساعد في الامتثال لـ GDPR لأن المطالبات تبقى على أجهزة تتحكم فيها. إنه يزيل مشكلة النقل، لا واجباتك بصفتك متحكمًا في البيانات.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن لنموذج ⁨LLM⁩ المحلي المساعدة في الامتثال للائحة ⁨GDPR⁩؟',
        answer: 'نعم، جزئيًا. عندما يعمل نموذج مفتوح الأوزان على أجهزتك داخل الاتحاد الأوروبي في وضع محلي بحت، لا تُرسَل المطالبات والردود إلى مزوّد ذكاء اصطناعي، فلا ينشأ في هذه الخطوة نقل إلى دولة ثالثة بموجب المادة 44. لكن هذا وحده لا يجعلك ممتثلًا: ما زلت بحاجة إلى أساس قانوني وسجل معالجة وأمن، وإلى تقييم أثر عند ارتفاع المخاطر.',
        bullets: [
          'المعالجة المحلية تحل مسألة النقل عند الاستدلال، لا بقية التزامات GDPR',
          'المادة 25 (حماية البيانات بالتصميم): الإعداد المحلي يساعد عليها لكنه لا يحققها وحده',
          'نقطة بداية ببطاقة 12 GB: ‏Qwen3 14B عبر Ollama (تنزيل 9.3 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'في الذكاء السحابي، يتطلب إرسال البيانات الشخصية خارج الاتحاد الأوروبي أساسًا وفق الباب الخامس (المواد 44–49)',
          'تشغيل النموذج محليًا على أجهزتك داخل الاتحاد يغني عن نقل مطالباتك',
          'يبقى الأساس القانوني وسجل المعالجة والأمن وحقوق الأفراد وتقييم الأثر واجبة',
          'نقطة البداية: Qwen3 14B عبر Ollama على بطاقة رسوميات بذاكرة 12 GB (تقديرنا)',
        ],
      },
      body1: {
        title: 'ما الذي يغيّره النموذج المحلي في ظل GDPR',
        content: [
          '<strong>المطالبة التي تحتوي بيانات شخصية وتُرسَل إلى مزوّد ذكاء اصطناعي خارج الاتحاد الأوروبي تُعد نقلًا إلى دولة ثالثة. ولا تسمح المادة 44 بذلك إلا عند استيفاء شروط الباب الخامس. أما النموذج العامل على أجهزتك داخل الاتحاد فلا يحتاج إلى إرسال المطالبة، فلا تُطرح المسألة عند الاستدلال.</strong>',
          'الذكاء الاصطناعي السحابي ليس غير قانوني تلقائيًا. فبعض المزوّدين يعالجون البيانات داخل الاتحاد الأوروبي. وللشركات الأمريكية المعتمدة ضمن إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة قرار ملاءمة؛ وقد أيدته المحكمة العامة في 3 سبتمبر 2025 (القضية T-553/23)، ويُنظر استئناف أمام محكمة العدل (C-703/25 P). وفي غير ذلك يُعتمد عادةً على البنود التعاقدية القياسية مع تقييم للنقل.',
          'يتوقف وصف "المحلي" على مكان الجهاز ومن يشغّله. فالخادم المستأجر يجعل شركة الاستضافة معالِجًا، ويستلزم عقدًا وفق المادة 28. وقد يعيد النقلَ خادمٌ خارج الاتحاد، أو دعم عن بُعد من الخارج، أو نسخ احتياطية سحابية، أو واجهة محادثة بمزامنة سحابية.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'يساعد النموذج المحلي في الامتثال لـ GDPR بإبقاء المطالبات على أجهزتك دون إرسالها إلى مزوّد ذكاء اصطناعي في دولة ثالثة.' },
          { type: 'plain-terms', text: 'الذكاء الاصطناعي السحابي يرسل نصك إلى حواسيب غيرك، أما النموذج المحلي فيعمل على حاسوبك. يزول بذلك عائق قانوني، لكن عليك معالجة البيانات بشكل مشروع وآمن.' },
        ],
      },
      body2: {
        title: 'النماذج المحلية المناسبة للأعمال الخاضعة لـ GDPR',
        content: [
          '<strong>يصلح Qwen3 14B نقطة بداية عامة للموارد البشرية والشؤون القانونية وصياغة الوثائق، وQwen2.5-Coder 14B للشيفرة والتوثيق التقني، وQwen3 8B للبطاقات الأصغر. والثلاثة منشورة برخصة Apache 2.0. لم تختبرها PromptQuorum على وثائقك، فتحقق من الجودة بنفسك.</strong>',
          'ينزّل Ollama كل نموذج مرة واحدة من مكتبته الخاصة، ثم يمكنه العمل دون اتصال بالإنترنت. اضبط طول السياق للملفات الطويلة: فعند ذاكرة رسوميات أقل من 24 GB يكون الافتراضي 4,096 رمزًا، ويمكن رفعه بالمتغير OLLAMA_CONTEXT_LENGTH.',
          'كثيرًا ما يُقترح Llama 4 Scout للوثائق الطويلة جدًا، لكن حجم تنزيله 67 GB ولا تتسع له بطاقة واحدة بذاكرة 24 GB. كما أن [سياسة استخدام Llama 4](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) لا تمنح حقوق نماذجه متعددة الوسائط للأفراد المقيمين في الاتحاد الأوروبي ولا للشركات التي مقرها الرئيسي فيه. توجد إصدارات [Qwen3.5](https://ollama.com/library/qwen3.5) أحدث؛ راجع رخصتها قبل الانتقال. أرقام ذاكرة GPU تقديرات من جانبنا.',
        ],
        columns: ['سير العمل', 'النموذج', 'حجم التنزيل / ذاكرة GPU', 'أمر Ollama'],
        rows: [
          { 'سير العمل': 'وثائق الموارد البشرية والملخصات', 'النموذج': 'Qwen3 14B', 'حجم التنزيل / ذاكرة GPU': '9.3 GB / نحو 12 GB', 'أمر Ollama': 'ollama run qwen3:14b' },
          { 'سير العمل': 'الصياغة القانونية والعقود', 'النموذج': 'Qwen3 14B', 'حجم التنزيل / ذاكرة GPU': '9.3 GB / نحو 12 GB', 'أمر Ollama': 'ollama run qwen3:14b' },
          { 'سير العمل': 'الشيفرة والتوثيق التقني', 'النموذج': 'Qwen2.5-Coder 14B', 'حجم التنزيل / ذاكرة GPU': '9.0 GB / نحو 12 GB', 'أمر Ollama': 'ollama run qwen2.5-coder:14b' },
          { 'سير العمل': 'بطاقة رسوميات أصغر', 'النموذج': 'Qwen3 8B', 'حجم التنزيل / ذاكرة GPU': '5.2 GB / نحو 8 GB', 'أمر Ollama': 'ollama run qwen3:8b' },
          { 'سير العمل': 'الوثائق الطويلة', 'النموذج': 'Qwen3 30B', 'حجم التنزيل / ذاكرة GPU': '19 GB / نحو 24 GB', 'أمر Ollama': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'ما يحتاجه أيضًا إعداد LLM محلي ممتثل لـ GDPR',
        content: [
          'تقيّم GDPR عملية المعالجة لا النموذج. راجع هذه النقاط قبل إدخال بيانات شخصية في أي نموذج محلي.',
          'هذه معلومات عامة وليست استشارة قانونية؛ راجع حالتك مع مسؤول حماية البيانات أو مع محامٍ.',
        ],
        items: [
          '**الأساس القانوني:** المادة 6 للبيانات الشخصية؛ وتحتاج بيانات الصحة والفئات الخاصة أيضًا إلى استثناء وفق المادة 9.',
          '**سجل المعالجة (المادة 30):** الغرض وفئات البيانات والمستلمون ومدد الحفظ وتدابير الأمن.',
          '**تقييم الأثر (المادة 35):** واجب عند ترجيح خطر مرتفع، مثل معالجة بيانات صحية على نطاق واسع.',
          '**الأمن (المادة 32):** واجهة Ollama المحلية لا تطلب كلمة مرور؛ لا تفتح المنفذ 11434 على الشبكة دون مصادقة أمامه.',
          '**الوضع المحلي البحت:** لدى Ollama نماذج سحابية اختيارية؛ أوقفها بالمتغير OLLAMA_NO_CLOUD=1 أو "disable_ollama_cloud" في server.json.',
          '**السجلات والحفظ:** سجل المحادثات وفهارس الوثائق بيانات شخصية أيضًا؛ حدّد صلاحيات الوصول ومدد الحذف.',
          '**حقوق الأفراد وإعلامهم:** أبلغهم بالمعالجة واستعد للرد على طلبات الاطلاع والمحو.',
          '**مصدر النموذج:** يتوقع EDPB أن يقيّم من ينشر النموذج أنه لم يُطوَّر بمعالجة غير مشروعة للبيانات ([الرأي 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة: نماذج LLM المحلية ولائحة GDPR',
        faqs: [
          {
            q: 'هل يعني استخدام نموذج محلي أنه لا التزامات عليّ بموجب GDPR؟',
            a: 'لا. تنطبق GDPR كلما عالجت بيانات شخصية، بذكاء اصطناعي أو دونه. قد يغني النموذج المحلي عن النقل إلى دولة ثالثة عند الاستدلال، لكن الأساس القانوني والسجل وتقليل البيانات والأمن وحقوق الأفراد تبقى.',
          },
          {
            q: 'بأي نموذج محلي أبدأ مع البيانات الحساسة؟',
            a: 'يُعد Qwen3 14B عبر Ollama خيارًا أول عمليًا على بطاقة 12 GB: تنزيل 9.3 GB برخصة Apache 2.0. ومع 8 GB جرّب Qwen3 8B. الامتثال تحدده طريقة المعالجة لا النموذج. الخطوات في <a href="/ar/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">دليل إعداد Qwen للامتثال لـ GDPR</a>.',
          },
          {
            q: 'هل يمكنني استخدام Ollama في شركة خاضعة لـ GDPR؟',
            a: 'نعم، بإعداد مناسب. يذكر Ollama أنه لا يرى المطالبات ولا البيانات عند التشغيل المحلي. أوقف المزايا السحابية، ووثّق إصدارات Ollama والنماذج، وتحكم في التحديثات (تطبيقا macOS وWindows ينزّلانها تلقائيًا)، وقيّد الوصول الشبكي.',
          },
          {
            q: 'هل يكفي نموذج محلي للبيانات الطبية أو القانونية؟',
            a: 'لا. قد يغني عن النقل، لكن البيانات الصحية تحتاج إلى استثناء المادة 9 فوق أساس المادة 6، وقد تنطبق واجبات السرية المهنية، وكثيرًا ما يلزم تقييم أثر حماية البيانات.',
          },
          {
            q: 'هل تحمل النماذج مفتوحة الأوزان خطرًا بسبب بيانات تدريبها؟',
            a: 'ربما. يرى EDPB أن المعالجة غير المشروعة أثناء التطوير قد تؤثر في مشروعية الاستخدام اللاحق ما لم يكن النموذج مجهّل الهوية. اقرأ بطاقة النموذج والتقرير التقني ووثّق تقييمك، ولا تكتفِ بالرخصة المفتوحة. لم تدقّق PromptQuorum في أي بيانات تدريب.',
          },
          {
            q: 'هل توجد واجهة برمجية LLM ممتثلة لـ GDPR؟',
            a: 'لا توجد واجهة ممتثلة بمفردها. في الواجهة السحابية تحتاج إلى عقد معالِج (المادة 28)، وأساس للنقل إن خرجت البيانات من الاتحاد، وإعدادات حفظ مناسبة. والبديل المستضاف ذاتيًا واجهة على خادمك: يوفر Ollama نقطة اتصال متوافقة مع OpenAI.',
          },
          {
            q: 'هل يغيّر قانون الذكاء الاصطناعي الأوروبي شيئًا إذا كان النموذج محليًا؟',
            a: 'الاستضافة المحلية لا تغيّر فئة المخاطر. فالذكاء الاصطناعي المستخدم في التوظيف أو تقييم الموظفين قد يكون عالي المخاطر وفق الملحق الثالث. وقد أجّلت اللائحة (EU) 2026/1744 هذه الالتزامات إلى 2 ديسمبر 2027.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[دليل إعداد Qwen للامتثال لـ GDPR](/ar/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[هل يمتثل Qwen لـ GDPR؟](/ar/prompt-bites/is-qwen-gdpr-compliant)',
          '[هل DeepSeek آمن في ظل GDPR؟](/ar/prompt-bites/is-deepseek-gdpr-safe)',
          '[مقارنة مخاطر GDPR لنماذج LLM](/ar/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    siblingBites: ['is-qwen-gdpr-compliant', 'is-deepseek-gdpr-safe', 'best-pii-redaction-tool-local-llm'],
    theme: 'Privacy & Security',
    heroImage: '/images/can-local-llm-help-gdpr-overview-hero-ko.webp',
    title: '로컬 LLM이 GDPR 컴플라이언스에 도움이 됩니까?',
    seoTitle: '로컬 LLM과 GDPR 대응: 실제로 달라지는 점 (2026)',
    metaDescription: '로컬 LLM은 프롬프트를 자체 장비에 두어 제3국 이전을 피할 수 있습니다. GDPR이 여전히 요구하는 사항과 모델, 점검 목록을 정리했습니다.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    targetKeywords: [
      '로컬 LLM GDPR',
      'GDPR AI 컴플라이언스',
      '로컬 LLM 개인정보보호',
      '로컬 AI GDPR 제44조',
      'Ollama GDPR 기업 사용',
    ],
    readTime: '6분 분량',
    leadAnswerBlock: '**로컬 LLM은 프롬프트를 직접 관리하는 장비에 둘 수 있어 GDPR 대응에 도움이 됩니다. 없어지는 것은 이전 문제이지 컨트롤러로서의 의무가 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM이 GDPR 컴플라이언스에 도움이 됩니까?',
        answer: '네, 부분적으로 도움이 됩니다. 오픈 웨이트 모델을 EU 내 자체 장비에서 로컬 전용 모드로 실행하면 프롬프트와 응답이 AI 제공업체로 전송되지 않으므로, 이 단계에서는 제44조의 제3국 이전이 발생하지 않습니다. 그러나 이것만으로 준수가 되지는 않습니다. 적법 근거, 처리 기록, 보안, 고위험인 경우의 영향 평가는 여전히 필요합니다.',
        bullets: [
          '로컬 처리는 추론 단계의 이전 문제를 해결할 뿐, 다른 GDPR 의무는 남습니다',
          '제25조(설계에 의한 개인정보 보호): 로컬 구성은 도움이 되지만 그것만으로 충족되지는 않습니다',
          '12 GB 그래픽 카드의 출발점: Ollama의 Qwen3 14B(다운로드 9.3 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '클라우드 AI에서 개인정보를 EU 밖으로 보내려면 제5장(제44~49조)의 이전 근거가 필요합니다',
          'EU 내 자체 장비에서 로컬 전용으로 실행하면 프롬프트를 이전할 필요가 없습니다',
          '적법 근거, 처리 기록, 보안, 정보주체 권리, 영향 평가는 계속 적용됩니다',
          '출발점: 메모리 12 GB 그래픽 카드에서 Ollama의 Qwen3 14B(자체 추정)',
        ],
      },
      body1: {
        title: '로컬 LLM이 GDPR에서 바꾸는 것',
        content: [
          '<strong>개인정보가 담긴 프롬프트를 EU 밖의 AI 제공업체에 보내면 제3국 이전입니다. 제44조는 제5장의 조건을 충족할 때만 이를 허용합니다. EU 내 자체 장비에서 실행되는 모델은 프롬프트를 내보낼 필요가 없으므로 추론 단계에서는 이 문제가 생기지 않습니다.</strong>',
          '클라우드 AI가 자동으로 위법인 것은 아닙니다. EU 안에서 처리하는 제공업체도 있습니다. EU-미국 데이터 프라이버시 프레임워크 인증을 받은 미국 기업에는 적정성 결정이 적용됩니다. EU 일반법원은 2025년 9월 3일 이를 유지했고(사건 T-553/23), 사법재판소에 상소가 계류 중입니다(C-703/25 P). 그 밖의 경우에는 보통 표준계약조항과 이전 평가를 사용합니다.',
          '"로컬"인지는 장비의 위치와 운영 주체에 달려 있습니다. 서버를 임차하면 호스팅 업체가 프로세서가 되어 제28조 계약이 필요합니다. EU 밖의 서버, 해외 원격 지원, 클라우드 백업, 클라우드 동기화가 켜진 채팅 화면은 다시 이전을 만들 수 있습니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '로컬 LLM은 프롬프트를 자체 장비에 두고 제3국 AI 제공업체에 보내지 않아 GDPR 대응을 돕습니다.' },
          { type: 'plain-terms', text: '클라우드 AI는 글을 남의 컴퓨터로 보내고, 로컬 AI 모델은 내 컴퓨터에서 작동합니다. 법적 장벽 하나는 사라지지만 데이터는 여전히 적법하고 안전하게 처리해야 합니다.' },
        ],
      },
      body2: {
        title: 'GDPR 규제 업무에 맞는 로컬 모델',
        content: [
          '<strong>HR, 법무, 문서 작성은 Qwen3 14B, 코드와 기술 문서는 Qwen2.5-Coder 14B, 작은 그래픽 카드는 Qwen3 8B가 출발점입니다. 세 모델 모두 Apache 2.0으로 공개되어 있습니다. PromptQuorum은 귀사의 문서로 시험하지 않았으므로 품질을 직접 확인하십시오.</strong>',
          'Ollama는 자체 모델 라이브러리에서 모델을 한 번 내려받으면 인터넷 없이 실행할 수 있습니다. 긴 파일에는 컨텍스트 길이를 설정하십시오. 그래픽 메모리가 24 GB 미만이면 기본값은 4,096 토큰이며 OLLAMA_CONTEXT_LENGTH로 늘릴 수 있습니다.',
          '아주 긴 문서에는 Llama 4 Scout가 자주 추천되지만, 다운로드 용량이 67 GB라 24 GB 카드 한 장에 들어가지 않습니다. 또한 [Llama 4 사용 정책](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)은 EU에 거주하는 개인이나 주된 사업장이 EU에 있는 기업에 멀티모달 모델의 권리를 부여하지 않습니다. 더 새로운 [Qwen3.5](https://ollama.com/library/qwen3.5) 버전도 있으니 바꾸기 전에 라이선스를 확인하십시오. GPU 메모리 수치는 자체 추정치입니다.',
        ],
        columns: ['업무 흐름', '모델', '다운로드 / GPU 메모리', 'Ollama 명령어'],
        rows: [
          { '업무 흐름': 'HR 문서, 요약', '모델': 'Qwen3 14B', '다운로드 / GPU 메모리': '9.3 GB / 약 12 GB', 'Ollama 명령어': 'ollama run qwen3:14b' },
          { '업무 흐름': '법무 초안, 계약서', '모델': 'Qwen3 14B', '다운로드 / GPU 메모리': '9.3 GB / 약 12 GB', 'Ollama 명령어': 'ollama run qwen3:14b' },
          { '업무 흐름': '코드, 기술 문서', '모델': 'Qwen2.5-Coder 14B', '다운로드 / GPU 메모리': '9.0 GB / 약 12 GB', 'Ollama 명령어': 'ollama run qwen2.5-coder:14b' },
          { '업무 흐름': '작은 그래픽 카드', '모델': 'Qwen3 8B', '다운로드 / GPU 메모리': '5.2 GB / 약 8 GB', 'Ollama 명령어': 'ollama run qwen3:8b' },
          { '업무 흐름': '긴 문서', '모델': 'Qwen3 30B', '다운로드 / GPU 메모리': '19 GB / 약 24 GB', 'Ollama 명령어': 'ollama run qwen3:30b' },
        ],
      },
      body3: {
        title: 'GDPR을 준수하는 로컬 LLM 구성에 추가로 필요한 것',
        content: [
          'GDPR이 평가하는 것은 모델이 아니라 처리 활동입니다. 로컬 모델에 개인정보를 넣기 전에 다음을 확인하십시오.',
          '이 내용은 일반 정보이며 법률 자문이 아닙니다. 개별 사안은 개인정보 보호책임자나 변호사와 상의하십시오.',
        ],
        items: [
          '**적법 근거:** 개인정보는 제6조, 건강 정보 등 특수 범주는 제9조의 예외도 필요합니다.',
          '**처리 활동 기록(제30조):** 목적, 데이터 범주, 수령자, 보관 기간, 보안 조치를 기록합니다.',
          '**영향 평가(제35조):** 건강 정보의 대규모 처리처럼 높은 위험이 예상되면 필요합니다.',
          '**보안(제32조):** Ollama 로컬 API는 비밀번호를 요구하지 않습니다. 인증 없이 11434 포트를 네트워크에 열지 마십시오.',
          '**로컬 전용 모드:** Ollama에는 선택형 클라우드 모델이 있습니다. OLLAMA_NO_CLOUD=1 또는 server.json의 "disable_ollama_cloud"로 끄십시오.',
          '**로그와 보관:** 채팅 기록과 문서 색인도 개인정보입니다. 접근 권한과 삭제 기한을 정하십시오.',
          '**정보주체 권리와 고지:** 처리 사실을 알리고 열람 및 삭제 요청에 대응할 수 있어야 합니다.',
          '**모델 출처:** EDPB는 모델이 개인정보의 위법한 처리로 만들어지지 않았는지 배포자가 평가하기를 기대합니다([의견 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)).',
        ],
      },
      faq: {
        id: 'faq',
        title: '빠른 답변: 로컬 LLM과 GDPR',
        faqs: [
          {
            q: '로컬 LLM을 쓰면 GDPR 의무가 없어집니까?',
            a: '아닙니다. AI 사용 여부와 관계없이 개인정보를 처리하면 GDPR이 적용됩니다. 로컬 LLM은 추론 단계의 제3국 이전을 피할 수 있지만 적법 근거, 기록, 데이터 최소화, 보안, 정보주체 권리는 남습니다.',
          },
          {
            q: '민감한 데이터에는 어떤 로컬 모델로 시작해야 합니까?',
            a: '12 GB 카드에서는 Ollama의 Qwen3 14B가 실용적인 첫 선택입니다. 다운로드 9.3 GB, Apache 2.0입니다. 8 GB라면 Qwen3 8B를 시도하십시오. 준수 여부는 모델이 아니라 처리 방식이 결정합니다. 절차는 <a href="/ko/local-llms/qwen-local-gdpr-setup-guide-2026" class="text-primary hover:underline">Qwen GDPR 설정 가이드</a>를 참조하십시오.',
          },
          {
            q: 'GDPR 적용 기업에서 Ollama를 사용할 수 있습니까?',
            a: '설정을 갖추면 가능합니다. Ollama는 로컬 실행 시 프롬프트나 데이터를 보지 않는다고 밝힙니다. 클라우드 기능을 끄고, Ollama와 모델 버전을 기록하며, 업데이트를 관리하고(macOS와 Windows 앱은 자동으로 내려받습니다), 네트워크 접근을 제한하십시오.',
          },
          {
            q: '의료나 법률 데이터에는 로컬 LLM으로 충분합니까?',
            a: '아닙니다. 이전은 피할 수 있지만 건강 정보에는 제6조 근거 외에 제9조 예외가 필요하고, 직무상 비밀유지 의무가 적용될 수 있으며, 개인정보 영향 평가가 필요한 경우가 많습니다.',
          },
          {
            q: '오픈 웨이트 모델은 학습 데이터 때문에 GDPR 위험이 있습니까?',
            a: '있을 수 있습니다. EDPB는 모델이 익명화되지 않았다면 개발 단계의 위법한 처리가 이후 사용의 적법성에 영향을 줄 수 있다고 봅니다. 모델 카드와 기술 보고서를 읽고 평가를 문서화하십시오. 공개 라이선스만으로는 판단할 수 없습니다. PromptQuorum은 학습 데이터를 감사하지 않았습니다.',
          },
          {
            q: 'GDPR을 준수하는 LLM API가 있습니까?',
            a: 'API 자체만으로 준수가 되는 것은 없습니다. 클라우드 API에는 프로세서 계약(제28조), 데이터가 EU를 벗어날 때의 이전 근거, 적절한 보관 설정이 필요합니다. 자체 호스팅은 내 서버의 API이며 Ollama는 OpenAI 호환 엔드포인트를 제공합니다.',
          },
          {
            q: '모델을 로컬에서 실행하면 EU AI 법의 적용이 달라집니까?',
            a: '로컬 호스팅은 위험 등급을 바꾸지 않습니다. 채용이나 직원 평가에 쓰는 AI는 부속서 III의 고위험에 해당할 수 있습니다. 규정 (EU) 2026/1744는 해당 의무를 2027년 12월 2일로 연기했습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[Qwen GDPR 설정 가이드](/ko/local-llms/qwen-local-gdpr-setup-guide-2026)',
          '[Qwen은 GDPR을 준수합니까?](/ko/prompt-bites/is-qwen-gdpr-compliant)',
          '[DeepSeek는 GDPR에 안전합니까?](/ko/prompt-bites/is-deepseek-gdpr-safe)',
          '[LLM GDPR 위험 비교](/ko/local-llms/gdpr-llm-risk-comparison-2026)',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[GDPR (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)',
          '[EDPB Opinion 28/2024](https://www.edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API authentication](https://docs.ollama.com/api/authentication)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: llama4](https://ollama.com/library/llama4)',
          '[Llama 4 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md)',
          '[Latombe appeal C-703/25 P (Official Journal)](https://eur-lex.europa.eu/eli/C/2025/6610/oj)',
          '[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)',
        ],
      },
    },
  },
}
