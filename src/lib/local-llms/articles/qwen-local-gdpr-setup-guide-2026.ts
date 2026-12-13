import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '../types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-en.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'How to Set Up Qwen Locally for GDPR-Conscious Workflows',
    seoTitle: 'Local LLM Setup for GDPR Work with Qwen 2026 | PromptQuorum',
    metaDescription: 'Step-by-step guide to running Qwen3 14B locally for GDPR-sensitive work: Ollama install, network isolation, disk encryption and an Article 30 log.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    audience: 'DPOs, IT leads, and legal ops teams setting up a local LLM stack for GDPR-sensitive work',
    primaryTerm: 'local LLM setup for GDPR',
    leadAnswerBlock: '**Running Qwen3 14B locally via Ollama on your own hardware keeps prompt data for inference on your own machines. That supports GDPR Articles 25 and 5(1)(f) and avoids an Article 44 transfer for this step, but does not by itself make you compliant; this is not legal advice.**',
    current_models_mentioned: ['Qwen3 14B', 'Qwen2.5-Coder 14B', 'Qwen3 8B'],
    current_hardware_mentioned: ['RTX 3080', 'RTX 4070', 'RTX 3090'],
    quickAnswerTop: {
      en: {
        question: 'How do I set up Qwen locally for GDPR compliance?',
        answer: 'Install Ollama, run ollama run qwen3:14b on a machine with 12 GB VRAM, block all outbound network calls from the inference process, enable full-disk encryption, and log prompt/response hashes (not content) for your Article 30 processing record. This is a technical setup, not legal advice or proof of compliance.',
        bullets: [
          'Hardware: RTX 3080 / RTX 4070 / any 12 GB VRAM GPU — minimum for Qwen3 14B at Q4',
          'Isolation: firewall the Ollama port (11434) to LAN-only; turn off Ollama cloud features (OLLAMA_NO_CLOUD=1)',
          'Article 30 record: log model name, quantization, timestamp, and prompt hash — never raw PII',
        ],
        updatedDate: '2026-08',
      },
      de: {
        question: 'Wie richte ich Qwen lokal für DSGVO-Compliance ein?',
        answer: 'Ollama installieren, ollama run qwen3:14b auf einer Maschine mit 12 GB VRAM ausführen, alle ausgehenden Netzwerkaufrufe des Inferenzprozesses blockieren, Festplattenverschlüsselung aktivieren und Prompt/Antwort-Hashes (nicht den Inhalt) für das Verarbeitungsverzeichnis nach Artikel 30 protokollieren. Das ist eine technische Einrichtung, keine Rechtsberatung und kein Konformitätsnachweis.',
        bullets: [
          'Hardware: RTX 3080 / RTX 4070 / beliebige 12-GB-VRAM-GPU — Minimum für Qwen3 14B bei Q4',
          'Isolation: Ollama-Port (11434) per Firewall auf LAN beschränken; Ollama-Cloud-Funktionen abschalten (OLLAMA_NO_CLOUD=1)',
          'Artikel-30-Verzeichnis: Modellname, Quantisierung, Zeitstempel und Prompt-Hash protokollieren — keine rohen personenbezogenen Daten',
        ],
        updatedDate: '2026-08',
      },
      fr: {
        question: 'Comment configurer Qwen localement pour la conformité RGPD ?',
        answer: 'Installez Ollama, exécutez ollama run qwen3:14b sur une machine avec 12 Go de VRAM, bloquez tous les appels réseau sortants du processus d\'inférence, activez le chiffrement intégral du disque, et journalisez les hachages de prompt/réponse (pas le contenu) pour votre registre de traitement Article 30. Il s’agit d’une configuration technique, ni un conseil juridique ni une preuve de conformité.',
        bullets: [
          'Matériel : RTX 3080 / RTX 4070 / toute GPU 12 Go VRAM — minimum pour Qwen3 14B en Q4',
          'Isolation : restreindre le port Ollama (11434) au LAN par pare-feu ; désactiver les fonctions cloud d’Ollama (OLLAMA_NO_CLOUD=1)',
          'Registre Article 30 : journaliser nom du modèle, quantisation, horodatage et hash du prompt — jamais les données personnelles brutes',
        ],
        updatedDate: '2026-08',
      },
      ja: {
        question: 'GDPR準拠のためにQwenをローカルでセットアップするには？',
        answer: 'Ollamaをインストールし、12 GB VRAMのマシンでollama run qwen3:14bを実行し、推論プロセスのすべての外部ネットワーク呼び出しをブロックし、フルディスク暗号化を有効にし、第30条処理記録のためにプロンプト/レスポンスのハッシュ（内容でなく）をログに記録します。これは技術的な設定手順であり、法的助言や準拠の証明ではありません。',
        bullets: [
          'ハードウェア：RTX 3080 / RTX 4070 / 12 GB VRAM以上のGPU——Q4でのQwen3 14Bの最低要件',
          '分離：ファイアウォールでOllamaポート（11434）をLAN専用に制限；Ollamaのクラウド機能をオフ（OLLAMA_NO_CLOUD=1）',
          '第30条記録：モデル名・量子化・タイムスタンプ・プロンプトハッシュをログ記録——生の個人データは含めない',
        ],
        updatedDate: '2026-08',
      },
      zh: {
        question: '如何为GDPR合规本地设置Qwen？',
        answer: '安装Ollama，在12 GB VRAM的机器上运行ollama run qwen3:14b，阻止推理进程的所有外部网络调用，启用全盘加密，并记录提示词/响应哈希（非内容）用于第30条处理记录。这只是技术配置，不构成法律意见，也不能证明合规。',
        bullets: [
          '硬件：RTX 3080 / RTX 4070 / 任意12 GB VRAM GPU——Q4运行Qwen3 14B的最低要求',
          '隔离：防火墙限制Ollama端口（11434）仅限局域网；关闭Ollama云功能（OLLAMA_NO_CLOUD=1）',
          '第30条记录：记录模型名称、量化、时间戳和提示词哈希——绝不包含原始个人数据',
        ],
        updatedDate: '2026-08',
      },
    },
    toc: [
      { label: 'Why Local Deployment Helps With GDPR', anchor: 'gdpr-case' },
      { label: 'Hardware Requirements', anchor: 'hardware' },
      { label: 'Ollama Installation', anchor: 'ollama-install' },
      { label: 'Network Isolation', anchor: 'network-isolation' },
      { label: 'Disk Encryption', anchor: 'disk-encryption' },
      { label: 'Article 30 Audit Trail', anchor: 'article-30' },
      { label: 'What to Document for Your DPA', anchor: 'dpa-docs' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Running Qwen locally can support GDPR Articles 25 (privacy by design) and 5(1)(f) (integrity and confidentiality), and avoids an Article 44 transfer for the inference step. It does not by itself make you compliant',
          'Minimum hardware: any 12 GB VRAM GPU (RTX 3080, RTX 4070 Ti, or equivalent) running Qwen3 14B at Q4_K_M via Ollama',
          'Critical isolation steps: firewall Ollama port 11434 to LAN-only, turn off Ollama cloud features, run on an isolated network segment',
          'Article 30 processing record: log model version, quantization level, session timestamp, and a SHA-256 hash of the prompt — never log PII content itself',
          'Before go-live, confirm legal basis, access rights and retention with your DPO: the technical setup alone is not proof of compliance',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'Why Local Deployment Helps With GDPR',
        content: [
          '<strong>The three GDPR articles most directly implicated by AI usage are Article 44 (international data transfers), Article 25 (data protection by design and by default), and Article 5(1)(f) (integrity and confidentiality). Running the model on your own hardware helps with all three, because prompts need not leave your network. It does not by itself satisfy them.</strong>',
          'Article 44 is the hardest to satisfy for cloud AI. Every prompt containing personal data sent to OpenAI, Anthropic, or Alibaba Cloud requires a legal basis for the transfer — Standard Contractual Clauses at minimum, often plus a Transfer Impact Assessment. When the inference happens locally, no Article 44 transfer occurs. Your other GDPR duties, such as a legal basis for the processing, still apply.',
          'Article 25 requires that processing be designed from the ground up to protect personal data. A local model can support this, because prompts stay on your own machines by default. You still need access controls, retention rules and documentation. This guide is general information, not legal advice; have your DPO or a lawyer assess your case.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Running Qwen locally keeps the inference step on your own hardware, which supports GDPR Articles 25 and 5(1)(f) and avoids an Article 44 transfer for that step, but does not by itself make you compliant.' },
          { type: 'plain-terms', text: 'GDPR has strict rules about sending personal data to other countries. A local AI model can keep prompts on your own machines, so the model itself causes no cross-border transfer. Backups, cloud features and other tools still need checking.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Hardware Requirements by Organisation Size',
        content: [
          '<strong>For a single DPO or legal ops analyst: any GPU with 12 GB VRAM handles Qwen3 14B Q4_K_M at practical inference speeds. For a team of 5–10 users sharing a central server: 24 GB VRAM (RTX 3090 or RTX 4090) handles multiple simultaneous requests.</strong> Enterprise multi-user deployment requires multi-GPU setup — out of scope for this guide.',
          'Minimum viable setup: RTX 3080, RTX 4070 Ti, or any GPU with 12 GB VRAM. Dedicated GPU recommended over shared workstation GPU — you want inference-only, not a GPU switching between gaming and LLM workloads. CPU fallback is possible via Ollama but is much slower.',
        ],
        columns: ['Team Size', 'Recommended GPU', 'Model'],
        rows: [
          { 'Team Size': '1 user', 'Recommended GPU': 'RTX 3080 (12 GB)', 'Model': 'Qwen3 14B Q4' },
          { 'Team Size': '2–5 users (queued)', 'Recommended GPU': 'RTX 4070 Ti (12 GB)', 'Model': 'Qwen3 14B Q4' },
          { 'Team Size': '5–10 users (shared)', 'Recommended GPU': 'RTX 3090 / 4090 (24 GB)', 'Model': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Ollama Installation — Step by Step',
        content: [
          '<strong>Install Ollama on Linux, macOS, or Windows. Pull Qwen3 14B once over HTTPS. After that, inference is fully offline.</strong>',
        ],
        numberedItems: [
          {
            title: 'Install Ollama',
            whyItMatters: 'One-line install on Linux: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: download the .app from ollama.com. Windows: download the .exe installer. Verify: <code>ollama --version</code> should return a version number.',
          },
          {
            title: 'Pull the model (one-time HTTPS download)',
            whyItMatters: 'Run <code>ollama pull qwen3:14b</code>. This downloads ~9 GB from the Ollama model library via HTTPS. This is the only time external network access is required. For an air-gapped environment: download on a networked machine, transfer the GGUF file via USB, write a Modelfile with the line <code>FROM /path/to/file.gguf</code>, and run <code>ollama create qwen3-local -f Modelfile</code>.',
          },
          {
            title: 'Turn off cloud features',
            whyItMatters: 'Ollama has two switches: set <code>OLLAMA_NO_CLOUD=1</code> for the Ollama service, or add <code>{"disable_ollama_cloud": true}</code> to <code>~/.ollama/server.json</code>. Restart Ollama and look for "Ollama cloud disabled: true" in the log. Model downloads and update checks can still connect, so block outbound traffic at the firewall if none is allowed.',
          },
          {
            title: 'Test inference',
            whyItMatters: 'Run <code>ollama run qwen3:14b</code> and type a prompt. Confirm the response generates locally. Use <code>ss -tnp | grep ollama</code> (Linux) or Wireshark to verify no outbound connections occur during inference.',
          },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'Network Isolation',
        content: [
          '<strong>Ollama serves an HTTP API on port 11434 by default. This port must be restricted to LAN access only — never exposed to the internet. Running a local model needs no outbound connection, but verify this on your machine: model downloads, update checks and cloud features can connect.</strong>',
          'On Linux with UFW: <code>ufw allow from 192.168.0.0/16 to any port 11434</code> followed by <code>ufw deny 11434</code>. This allows LAN clients and blocks all external access. For single-user local use, bind Ollama to localhost only by setting the environment variable: <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
          'Additional hardening: run Ollama as a non-root system user, restrict the model directory to that user, and audit outbound connections monthly via <code>conntrack -L | grep ESTABLISHED</code> during an inference session to confirm no external calls.',
        ],
        callouts: [
          {
            type: 'important',
            text: 'If you use Open WebUI or any browser-accessible frontend for Ollama, ensure the frontend is also restricted to LAN-only access. The isolation of the Ollama API is not sufficient if the frontend is publicly accessible.',
          },
        ],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'Disk Encryption — GDPR Article 5(1)(f)',
        content: [
          '<strong>GDPR Article 5(1)(f) requires that personal data is processed with appropriate security, including protection against unauthorised access. Full-disk encryption ensures that if a hardware asset is lost or stolen, the model files and any logged data cannot be accessed.</strong>',
          'Linux: LUKS2 with dm-crypt is the standard. Enable at OS install time for best coverage. Existing systems: <code>cryptsetup</code> can encrypt specific partitions. macOS: FileVault is built-in — enable in System Settings → Privacy & Security → FileVault. Windows: BitLocker on Pro/Enterprise editions.',
          'Encrypt both the OS drive and any external drives used to store model files or session logs. The Qwen model weights themselves do not contain personal data, but any session logs or fine-tuned models should be treated as potentially containing it.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'Article 30 Audit Trail — What to Log and How',
        content: [
          '<strong>GDPR Article 30 requires organisations to maintain a record of processing activities involving personal data. For an LLM deployment, this means documenting: the purpose of processing, the categories of data processed, the technical and organisational measures, and retention periods.</strong>',
          'What to log per inference session: (1) model name and version (e.g., qwen3:14b), (2) quantization level (Q4_K_M), (3) session timestamp (ISO 8601), (4) SHA-256 hash of the input prompt — not the raw text. The hash allows you to demonstrate consistency without retaining PII. (5) User identifier (pseudonymous) if applicable.',
          'What NOT to log: the raw prompt text, the raw response text, any personally identifiable information extracted from the response. The purpose of the hash is to create a tamper-evident record without creating a new personal data retention problem.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'One-line prompt hash in Python: <code>import hashlib; hashlib.sha256(prompt.encode()).hexdigest()</code>. Store this alongside the session metadata, not the original prompt.',
          },
        ],
      },
      dpaDoc: {
        id: 'dpa-docs',
        title: 'What to Document for Your DPA or Internal Audit',
        content: [
          '<strong>If a Data Protection Authority audits your LLM deployment, four documents are a sensible starting point: (1) Article 30 processing register entry, (2) Technical architecture diagram showing data flow, (3) Evidence of disk encryption, (4) Network monitoring log showing absence of outbound inference traffic.</strong>',
          'Article 30 entry for local LLM: Controller identity, Purpose of processing (e.g., "Legal document summarisation"), Categories of personal data (e.g., "Contractual party names, financial terms"), Technical measures (local model, full-disk encryption, LAN-only access), Retention period for session logs (typically 30–90 days of hashes only).',
          'The architecture diagram is the single most important document for a DPA. A one-page diagram showing: User → Ollama API (LAN-only) → Model inference → Response, with a clear "no outbound internet connection" annotation, helps explain why the inference step involves no Article 44 transfer.',
        ],
        faqs: [
          {
            q: 'Does a local LLM require a Data Protection Impact Assessment (DPIA)?',
            a: 'Possibly. A DPIA is required when processing is likely to result in a high risk to individuals — for example, processing medical records, employee performance data, or legal documents at scale. The "systematic and large-scale" threshold is the trigger, not the AI tool itself. A single analyst using Qwen3 14B for contract review likely does not trigger mandatory DPIA. A healthcare organisation processing hundreds of patient records per day likely does.',
          },
          {
            q: 'Can I use Open WebUI with Ollama for GDPR-compliant access?',
            a: 'Yes, if Open WebUI is also LAN-restricted. Run Open WebUI on the same isolated network as Ollama, bind its port to the internal interface only, and enable authentication. Open WebUI supports user accounts — this also gives you a user-level audit trail that maps to Article 30 requirements. This supports your security measures but does not by itself make the deployment GDPR-compliant.',
          },
          {
            q: 'Which Qwen model variant is best for legal and HR text in European languages?',
            a: 'Qwen3 14B Q4_K_M is the recommended baseline: strong across German, French, Italian, Spanish, and English at the 14B tier. For code-heavy legal workflows (e.g., processing contracts with embedded code clauses or structured data), Qwen2.5-Coder 14B Q4_K_M. For organisations limited to 6–8 GB VRAM, Qwen3 8B performs well on multilingual text.',
          },
          {
            q: 'Do I need a Data Processing Agreement with Ollama?',
            a: 'Usually not for purely local inference: the model runs on your hardware, so Ollama as a company does not receive your prompts. This changes if you use cloud models or another hosted service. Confirm with your DPO.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[GDPR Risk Comparison for LLM Providers 2026](/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Qwen Local Deployment Guide 2026](/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[Enterprise Compliance with Local LLMs](/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[Air-Gapped On-Prem Local LLM Setup](/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'Related Reading',
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-de.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'Qwen lokal einrichten für DSGVO-bewusste Workflows',
    seoTitle: 'Lokales LLM für DSGVO-Arbeit mit Qwen 2026 | PromptQuorum',
    metaDescription: 'Qwen lokal für DSGVO-sensible Aufgaben einrichten: Ollama, Netzwerkisolierung, Festplattenverschlüsselung und Protokoll nach Artikel 30.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 Min. Lesezeit',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen lokal zu betreiben kann die DSGVO-Artikel 25 (Datenschutz durch Technikgestaltung) und 5(1)(f) (Integrität und Vertraulichkeit) unterstützen und vermeidet für die Inferenz einen Drittlandtransfer nach Artikel 44. Allein dadurch sind Sie nicht konform',
          'Mindest-Hardware: beliebige 12-GB-VRAM-GPU (RTX 3080, RTX 4070 Ti oder ähnlich) für Qwen3 14B bei Q4_K_M via Ollama',
          'Kritische Isolierungsschritte: Ollama-Port 11434 per Firewall auf LAN beschränken, Ollama-Cloud-Funktionen abschalten, auf isoliertem Netzwerksegment betreiben',
          'Artikel-30-Verarbeitungsverzeichnis: Modellversion, Quantisierung, Sitzungszeitstempel und SHA-256-Hash des Prompts protokollieren — niemals personenbezogene Dateninhalte selbst',
          'Klären Sie vor dem Produktivbetrieb Rechtsgrundlage, Zugriffsrechte und Löschfristen mit Ihrem Datenschutzbeauftragten: Die Technik allein ist kein Konformitätsnachweis',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'Warum lokale Bereitstellung bei der DSGVO hilft',
        content: [
          '<strong>Die drei DSGVO-Artikel, die durch KI-Nutzung am direktesten betroffen sind, sind Artikel 44 (internationale Datentransfers), Artikel 25 (Datenschutz durch Technikgestaltung) und Artikel 5(1)(f) (Integrität und Vertraulichkeit). Läuft das Modell auf Ihrer eigenen Hardware, hilft das bei allen drei, weil Prompts Ihr Netzwerk nicht verlassen müssen. Erfüllt sind sie damit allein noch nicht.</strong>',
          'Artikel 44 ist für Cloud-KI am schwierigsten zu erfüllen. Jeder Prompt mit personenbezogenen Daten, der an OpenAI, Anthropic oder Alibaba Cloud gesendet wird, erfordert eine Rechtsgrundlage für den Transfer — mindestens Standardvertragsklauseln, oft auch eine Transferfolgenabschätzung. Bei lokaler Inferenz findet kein Artikel-44-Transfer statt. Ihre übrigen DSGVO-Pflichten, etwa eine Rechtsgrundlage für die Verarbeitung, bleiben bestehen.',
          'Artikel 25 verlangt, dass die Verarbeitung von Grund auf zum Schutz personenbezogener Daten konzipiert ist. Ein lokales Modell kann das unterstützen, weil Prompts standardmäßig auf Ihren eigenen Maschinen bleiben. Zugriffskontrollen, Löschregeln und Dokumentation brauchen Sie trotzdem. Dieser Leitfaden ist eine allgemeine Information und keine Rechtsberatung; lassen Sie Ihren Fall vom Datenschutzbeauftragten oder einer Anwaltskanzlei prüfen.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen lokal zu betreiben hält die Inferenz auf Ihrer eigenen Hardware: Das unterstützt die DSGVO-Artikel 25 und 5(1)(f) und vermeidet dafür einen Transfer nach Artikel 44, macht Sie aber allein nicht konform.' },
          { type: 'plain-terms', text: 'Die DSGVO hat strenge Regeln für die Übermittlung personenbezogener Daten ins Ausland. Ein lokales KI-Modell kann Prompts auf Ihren eigenen Maschinen halten, sodass das Modell selbst keine Übermittlung auslöst. Backups, Cloud-Funktionen und andere Werkzeuge müssen Sie trotzdem prüfen.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Hardware-Anforderungen nach Organisationsgröße',
        content: [
          '<strong>Für einen einzelnen Datenschutzbeauftragten oder eine Rechtsabteilung: jede GPU mit 12 GB VRAM ermöglicht Qwen3 14B Q4_K_M bei praktischen Inferenzgeschwindigkeiten. Für ein Team mit 5–10 gemeinsamen Nutzern: 24 GB VRAM (RTX 3090 oder RTX 4090) verarbeitet mehrere gleichzeitige Anfragen.</strong>',
          'Mindest-Setup: RTX 3080, RTX 4070 Ti oder beliebige 12-GB-VRAM-GPU. Dedizierte GPU empfohlen — keine GPU, die zwischen Gaming und LLM wechselt. CPU-Fallback über Ollama ist möglich, aber deutlich langsamer.',
        ],
        columns: ['Teamgröße', 'Empfohlene GPU', 'Modell'],
        rows: [
          { 'Teamgröße': '1 Nutzer', 'Empfohlene GPU': 'RTX 3080 (12 GB)', 'Modell': 'Qwen3 14B Q4' },
          { 'Teamgröße': '2–5 Nutzer (gereihte Anfragen)', 'Empfohlene GPU': 'RTX 4070 Ti (12 GB)', 'Modell': 'Qwen3 14B Q4' },
          { 'Teamgröße': '5–10 Nutzer (geteilt)', 'Empfohlene GPU': 'RTX 3090 / 4090 (24 GB)', 'Modell': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Ollama-Installation — Schritt für Schritt',
        content: ['<strong>Ollama auf Linux, macOS oder Windows installieren. Qwen3 14B einmalig über HTTPS herunterladen. Danach ist Inferenz vollständig offline.</strong>'],
        numberedItems: [
          { title: 'Ollama installieren', whyItMatters: 'Einzeiler auf Linux: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: .app von ollama.com herunterladen. Windows: .exe-Installer. Überprüfen: <code>ollama --version</code> gibt Versionsnummer aus.' },
          { title: 'Modell herunterladen (einmaliger HTTPS-Download)', whyItMatters: '<code>ollama pull qwen3:14b</code> ausführen. ~9 GB werden aus der Ollama-Modellbibliothek über HTTPS heruntergeladen. Dies ist die einzige erforderliche externe Netzwerkverbindung. Für Air-Gap-Umgebungen: auf vernetztem Rechner herunterladen, GGUF-Datei per USB übertragen ein Modelfile mit der Zeile <code>FROM /pfad/zur/datei.gguf</code> anlegen und <code>ollama create qwen3-local -f Modelfile</code> ausführen.' },
          { title: 'Cloud-Funktionen abschalten', whyItMatters: 'Ollama hat dafür zwei Schalter: <code>OLLAMA_NO_CLOUD=1</code> für den Ollama-Dienst setzen oder <code>{"disable_ollama_cloud": true}</code> in <code>~/.ollama/server.json</code> eintragen. Ollama neu starten und im Log nach "Ollama cloud disabled: true" suchen. Modell-Downloads und Update-Prüfungen können weiterhin Verbindungen aufbauen; blockieren Sie ausgehenden Verkehr per Firewall, falls keiner erlaubt ist.' },
          { title: 'Inferenz testen', whyItMatters: '<code>ollama run qwen3:14b</code> ausführen und Prompt eingeben. Bestätigen, dass Antwort lokal generiert wird. Mit <code>ss -tnp | grep ollama</code> (Linux) oder Wireshark verifizieren, dass keine ausgehenden Verbindungen während der Inferenz entstehen.' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'Netzwerkisolierung',
        content: [
          '<strong>Ollama bietet standardmäßig eine HTTP-API auf Port 11434 an. Dieser Port muss auf LAN-Zugang beschränkt werden — niemals zum Internet geöffnet. Ein lokales Modell braucht zur Inferenz keine ausgehende Verbindung; prüfen Sie das auf Ihrem Rechner, denn Modell-Downloads, Update-Prüfungen und Cloud-Funktionen können Verbindungen aufbauen.</strong>',
          'Auf Linux mit UFW: <code>ufw allow from 192.168.0.0/16 to any port 11434</code>, dann <code>ufw deny 11434</code>. Für Single-User-Nutzung Ollama nur an Localhost binden: <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
        ],
        callouts: [{ type: 'important', text: 'Wenn Sie Open WebUI oder ein browserbasiertes Frontend für Ollama verwenden, stellen Sie sicher, dass auch das Frontend nur LAN-zugänglich ist. Die Isolierung der Ollama-API reicht nicht aus, wenn das Frontend öffentlich zugänglich ist.' }],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'Festplattenverschlüsselung — DSGVO-Artikel 5(1)(f)',
        content: [
          '<strong>DSGVO-Artikel 5(1)(f) verlangt, dass personenbezogene Daten mit angemessener Sicherheit verarbeitet werden, einschließlich Schutz vor unbefugtem Zugriff. Vollständige Festplattenverschlüsselung stellt sicher, dass bei Verlust oder Diebstahl eines Hardware-Assets die Modelldateien und protokollierten Daten nicht zugänglich sind.</strong>',
          'Linux: LUKS2 mit dm-crypt ist der Standard — am besten bei OS-Installation aktivieren. macOS: FileVault ist integriert. Windows: BitLocker (Pro/Enterprise). Modell-Weights enthalten keine personenbezogenen Daten, aber Sitzungsprotokolle und Fine-Tuned-Modelle sollten als möglicherweise solche enthaltend behandelt werden.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'Artikel-30-Protokoll — Was und wie protokollieren',
        content: [
          '<strong>DSGVO-Artikel 30 verpflichtet Organisationen zur Führung eines Verzeichnisses der Verarbeitungstätigkeiten, die personenbezogene Daten betreffen. Für eine LLM-Bereitstellung bedeutet das: Dokumentation von Verarbeitungszweck, Datenkategorien, technischen Maßnahmen und Aufbewahrungsfristen.</strong>',
          'Was pro Inferenzsitzung protokolliert wird: (1) Modellname und -version, (2) Quantisierungsstufe, (3) Sitzungszeitstempel (ISO 8601), (4) SHA-256-Hash des Eingabe-Prompts — nicht der Rohtext. (5) Nutzerkennung (pseudonymisiert) falls zutreffend. Was NICHT protokolliert wird: Rohtext des Prompts, Rohtext der Antwort, extrahierte personenbezogene Daten.',
        ],
        faqs: [
          { q: 'Erfordert ein lokales LLM eine Datenschutz-Folgenabschätzung (DSFA)?', a: 'Möglicherweise. Eine DSFA ist erforderlich, wenn die Verarbeitung voraussichtlich ein hohes Risiko für Personen birgt — z. B. bei medizinischen Unterlagen, Mitarbeiterleistungsdaten oder Rechtsdokumenten im großen Maßstab. Ein einzelner Analyst, der Qwen3 14B für Vertragsprüfung nutzt, löst wahrscheinlich keine obligatorische DSFA aus. Eine Gesundheitsorganisation, die täglich Hunderte von Patientenakten verarbeitet, wahrscheinlich schon.' },
          { q: 'Welches Qwen-Modell ist am besten für Rechts- und HR-Text in europäischen Sprachen?', a: 'Qwen3 14B Q4_K_M ist die empfohlene Basis: stark in Deutsch, Französisch, Italienisch, Spanisch und Englisch auf dem 14B-Tier. Für VRAM-begrenzte Umgebungen (6–8 GB): Qwen3 8B bietet gute mehrsprachige Leistung.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[GDPR-Risikoverteilung für LLM-Anbieter 2026](/de/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Qwen lokaler Deployment-Guide 2026](/de/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[Enterprise Compliance mit lokalen LLMs](/de/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[On-Prem Air-Gapped LLM-Setup](/de/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'Weiterführende Artikel',
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-fr.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'Configurer Qwen localement pour des workflows attentifs au RGPD',
    seoTitle: 'LLM local pour le travail RGPD avec Qwen 2026 | PromptQuorum',
    metaDescription: 'Guide étape par étape pour faire tourner Qwen3 14B en local sur des tâches sensibles au RGPD : Ollama, isolation réseau, chiffrement, registre Article 30.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 min de lecture',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Faire tourner Qwen en local peut soutenir les Articles 25 (protection dès la conception) et 5(1)(f) (intégrité et confidentialité) du RGPD et évite un transfert au sens de l’Article 44 pour l’inférence. Cela ne suffit pas à vous rendre conforme',
          'Matériel minimum : toute GPU 12 Go VRAM (RTX 3080, RTX 4070 Ti ou équivalent) pour Qwen3 14B en Q4_K_M via Ollama',
          'Étapes d\'isolation critiques : restreindre le port Ollama 11434 au LAN par pare-feu, désactiver les fonctions cloud d’Ollama, faire tourner sur un segment réseau isolé',
          'Registre de traitement Article 30 : journaliser version du modèle, quantisation, horodatage de session et hash SHA-256 du prompt — jamais le contenu personnel brut',
          'Avant la mise en production, validez la base légale, les droits d’accès et les durées de conservation avec votre DPO : la technique seule ne prouve pas la conformité',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'Pourquoi le déploiement local aide à respecter le RGPD',
        content: [
          '<strong>Les trois articles du RGPD les plus directement impliqués par l\'utilisation de l\'IA sont l\'Article 44 (transferts internationaux), l\'Article 25 (protection dès la conception) et l\'Article 5(1)(f) (intégrité et confidentialité). Faire tourner le modèle sur votre propre matériel aide pour les trois, car les prompts n’ont pas à quitter votre réseau. Cela ne suffit pas à les satisfaire.</strong>',
          'L\'Article 44 est le plus difficile à satisfaire pour l\'IA cloud. Chaque prompt contenant des données personnelles envoyé à OpenAI, Anthropic ou Alibaba Cloud nécessite une base légale — des CCT au minimum, souvent plus une EIT. Avec une inférence locale, aucun transfert Article 44 n’a lieu. Vos autres obligations RGPD, comme une base légale du traitement, demeurent.',
          'L’Article 25 exige que le traitement soit conçu dès le départ pour protéger les données personnelles. Un modèle local peut y contribuer, car les prompts restent par défaut sur vos machines. Il vous faut quand même des contrôles d’accès, des règles de conservation et une documentation. Ce guide est une information générale, pas un conseil juridique ; faites évaluer votre cas par votre DPO ou un juriste.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Exécuter Qwen en local garde l’inférence sur votre matériel : cela soutient les Articles 25 et 5(1)(f) du RGPD et évite pour cette étape un transfert au sens de l’Article 44, sans suffire à vous rendre conforme.' },
          { type: 'plain-terms', text: 'Le RGPD encadre strictement l’envoi de données personnelles à l’étranger. Un modèle IA local peut garder les prompts sur vos machines : le modèle lui-même ne provoque alors aucun transfert. Sauvegardes, fonctions cloud et autres outils restent à vérifier.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Besoins matériels selon la taille de l\'organisation',
        content: [
          '<strong>Pour un DPO ou analyste juridique seul : toute GPU 12 Go VRAM gère Qwen3 14B Q4_K_M à des vitesses pratiques. Pour une équipe de 5 à 10 utilisateurs partageant un serveur central : 24 Go VRAM (RTX 3090 ou RTX 4090).</strong>',
          'Configuration minimale viable : RTX 3080, RTX 4070 Ti, ou toute GPU 12 Go VRAM. GPU dédié recommandé. Le fallback CPU via Ollama est possible mais nettement plus lent.',
        ],
        columns: ['Taille d\'équipe', 'GPU recommandée', 'Modèle'],
        rows: [
          { 'Taille d\'équipe': '1 utilisateur', 'GPU recommandée': 'RTX 3080 (12 Go)', 'Modèle': 'Qwen3 14B Q4' },
          { 'Taille d\'équipe': '2–5 utilisateurs (file)', 'GPU recommandée': 'RTX 4070 Ti (12 Go)', 'Modèle': 'Qwen3 14B Q4' },
          { 'Taille d\'équipe': '5–10 utilisateurs (partagé)', 'GPU recommandée': 'RTX 3090 / 4090 (24 Go)', 'Modèle': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Installation Ollama — étape par étape',
        content: ['<strong>Installez Ollama sur Linux, macOS ou Windows. Téléchargez Qwen3 14B une fois via HTTPS. Ensuite, l\'inférence est entièrement hors ligne.</strong>'],
        numberedItems: [
          { title: 'Installer Ollama', whyItMatters: 'En une ligne sur Linux : <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS : télécharger le .app. Windows : télécharger l\'installateur .exe. Vérifier : <code>ollama --version</code>.' },
          { title: 'Télécharger le modèle (téléchargement HTTPS unique)', whyItMatters: 'Exécutez <code>ollama pull qwen3:14b</code>. Télécharge ~9 Go depuis la bibliothèque de modèles Ollama via HTTPS. C\'est la seule connexion réseau externe requise. En environnement isolé : téléchargez sur une machine connectée, transférez le fichier GGUF par USB créez un Modelfile contenant la ligne <code>FROM /chemin/fichier.gguf</code>, puis lancez <code>ollama create qwen3-local -f Modelfile</code>.' },
          { title: 'Désactiver les fonctions cloud', whyItMatters: 'Ollama propose deux réglages : définissez <code>OLLAMA_NO_CLOUD=1</code> pour le service Ollama, ou ajoutez <code>{"disable_ollama_cloud": true}</code> dans <code>~/.ollama/server.json</code>. Redémarrez Ollama et cherchez « Ollama cloud disabled: true » dans le journal. Les téléchargements de modèles et les vérifications de mise à jour peuvent encore se connecter : bloquez le trafic sortant au pare-feu si aucun n’est autorisé.' },
          { title: 'Tester l\'inférence', whyItMatters: 'Exécutez <code>ollama run qwen3:14b</code> et tapez un prompt. Utilisez <code>ss -tnp | grep ollama</code> (Linux) ou Wireshark pour vérifier qu\'aucune connexion sortante n\'a lieu pendant l\'inférence.' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'Isolation réseau',
        content: [
          '<strong>Ollama expose une API HTTP sur le port 11434 par défaut. Ce port doit être restreint à l\'accès LAN uniquement. L’inférence d’un modèle local ne nécessite aucune connexion sortante ; vérifiez-le sur votre machine, car téléchargements de modèles, vérifications de mise à jour et fonctions cloud peuvent se connecter.</strong>',
          'Sur Linux avec UFW : <code>ufw allow from 192.168.0.0/16 to any port 11434</code>, puis <code>ufw deny 11434</code>. Pour un usage mono-utilisateur, bindez Ollama sur localhost : <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
        ],
        callouts: [{ type: 'important', text: 'Si vous utilisez Open WebUI ou toute interface accessible par navigateur pour Ollama, assurez-vous que cette interface est également restreinte au LAN uniquement.' }],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'Chiffrement disque — Article 5(1)(f) du RGPD',
        content: [
          '<strong>L\'Article 5(1)(f) du RGPD exige que les données personnelles soient traitées avec une sécurité appropriée, incluant la protection contre les accès non autorisés. Le chiffrement intégral du disque garantit que si un actif matériel est perdu ou volé, les fichiers du modèle et les journaux sont inaccessibles.</strong>',
          'Linux : LUKS2 avec dm-crypt — activer à l\'installation OS. macOS : FileVault intégré. Windows : BitLocker (éditions Pro/Entreprise). Les poids du modèle Qwen ne contiennent pas de données personnelles, mais les journaux de session doivent être traités comme potentiellement en contenant.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'Journal d\'audit Article 30 — quoi journaliser et comment',
        content: [
          '<strong>L\'Article 30 du RGPD exige que les organisations tiennent un registre des activités de traitement impliquant des données personnelles. Pour un déploiement LLM, cela signifie documenter la finalité, les catégories de données, les mesures techniques et les durées de conservation.</strong>',
          'À journaliser par session d\'inférence : (1) nom et version du modèle, (2) niveau de quantisation, (3) horodatage de session (ISO 8601), (4) hash SHA-256 du prompt d\'entrée — pas le texte brut. À NE PAS journaliser : le texte brut du prompt, le texte brut de la réponse, toute donnée personnelle extraite.',
        ],
        faqs: [
          { q: 'Un LLM local nécessite-t-il une Analyse d\'Impact sur la Protection des Données (AIPD) ?', a: 'Peut-être. Une AIPD est requise quand le traitement est susceptible d\'engendrer un risque élevé pour les personnes — par exemple, traitement de dossiers médicaux ou données de performance à grande échelle. Un seul analyste utilisant Qwen3 14B pour la révision de contrats ne déclenche probablement pas d\'AIPD obligatoire. Une organisation de santé traitant des centaines de dossiers patients par jour, probablement si.' },
          { q: 'Quel modèle Qwen est le mieux adapté aux textes juridiques et RH en langues européennes ?', a: 'Qwen3 14B Q4_K_M est la base recommandée : fort sur l\'allemand, le français, l\'italien, l\'espagnol et l\'anglais au niveau 14B. Pour les environnements VRAM limités (6–8 Go) : Qwen3 8B offre de bonnes performances multilingues.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[Comparaison des risques GDPR pour les fournisseurs LLM 2026](/fr/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Guide de déploiement local Qwen 2026](/fr/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Installer Ollama](/fr/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[Conformité entreprise avec les LLM locaux](/fr/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[Configuration LLM local on-premise isolé du réseau](/fr/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'Lectures recommandées',
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-ja.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'GDPRに配慮したワークフローのためのQwenローカルセットアップ方法',
    seoTitle: 'GDPR業務向けQwenローカルLLM構築 2026 | PromptQuorum',
    metaDescription: 'GDPRに配慮が必要な業務でQwen3 14Bをローカル実行する手順：Ollama導入、ネットワーク分離、ディスク暗号化、第30条の処理記録。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9分で読める',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwenのローカル実行はGDPR第25条（データ保護バイデザイン）と第5条(1)(f)（完全性・機密性）への対応を助け、推論の工程では第44条の第三国移転を避けられます。それだけで準拠になるわけではありません',
          '最低ハードウェア：12 GB VRAM GPU（RTX 3080、RTX 4070 Ti相当）でOllama経由Qwen3 14B Q4_K_M実行',
          '重要な分離手順：Ollamaポート11434をファイアウォールでLAN専用に制限、クラウド機能をオフ、分離ネットワークセグメントで運用',
          '第30条処理記録：モデルバージョン・量子化・セッションタイムスタンプ・プロンプトSHA-256ハッシュを記録——個人データの内容自体は記録しない',
          '本番運用の前に、法的根拠・アクセス権限・保存期間をDPOと確認してください。技術構成だけでは準拠の証明になりません',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'ローカル展開がGDPR対応に役立つ理由',
        content: [
          '<strong>AI利用で最も直接関係するGDPR条文は第44条（国際データ転送）、第25条（プライバシーバイデザイン）、第5条(1)(f)（完全性と機密性）の3つです。モデルを自社のハードウェアで動かせば、プロンプトをネットワーク外に出さずに済むため、3つすべての対応に役立ちます。ただし、それだけで要件を満たすわけではありません。</strong>',
          '第44条はクラウドAIにとって最も満たしにくいです。OpenAI、Anthropic、Alibaba Cloudへの個人データ含むプロンプトにはすべて転送の法的根拠が必要です。ローカル推論では第44条転送が発生しません。処理の法的根拠など、その他のGDPR上の義務は引き続き適用されます。',
          '第25条はデータ保護を最初から設計することを要求します。ローカルモデルは、プロンプトが標準で自社のマシンに残るため、その助けになります。それでもアクセス制御、保存ルール、文書化は必要です。本ガイドは一般的な情報であり、法的助言ではありません。個別の判断はDPOや弁護士にご確認ください。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwenをローカル実行すると推論は自社のハードウェア内で完結し、GDPR第25条と第5条(1)(f)への対応を助け、その工程では第44条の移転を避けられます。ただし、それだけで準拠にはなりません。' },
          { type: 'plain-terms', text: 'GDPRは個人データの域外移転に厳しい規則を設けています。ローカルAIモデルはプロンプトを自社のマシンに保持できるため、モデル自体は国外移転を生じさせません。バックアップ、クラウド機能、他のツールは別途確認が必要です。' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: '組織規模別ハードウェア要件',
        content: [
          '<strong>単一のDPOや法務アナリスト：12 GB VRAMのGPUでQwen3 14B Q4_K_Mが実用的な推論速度で動作します。5〜10人のチームが中央サーバーを共有する場合：24 GB VRAM（RTX 3090またはRTX 4090）が複数の同時リクエストを処理します。</strong>',
          '最低限の構成：RTX 3080、RTX 4070 Ti、または12 GB VRAMのGPU。専用GPUを推奨。OllamaのCPUフォールバックは可能ですが、速度は大幅に落ちます。',
        ],
        columns: ['チーム規模', '推奨GPU', 'モデル'],
        rows: [
          { 'チーム規模': '1ユーザー', '推奨GPU': 'RTX 3080 (12 GB)', 'モデル': 'Qwen3 14B Q4' },
          { 'チーム規模': '2〜5ユーザー（キューあり）', '推奨GPU': 'RTX 4070 Ti (12 GB)', 'モデル': 'Qwen3 14B Q4' },
          { 'チーム規模': '5〜10ユーザー（共有）', '推奨GPU': 'RTX 3090 / 4090 (24 GB)', 'モデル': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Ollamaインストール——ステップバイステップ',
        content: ['<strong>Linux・macOS・WindowsにOllamaをインストール。Qwen3 14Bを一度だけHTTPSでダウンロード。その後、推論は完全にオフライン。</strong>'],
        numberedItems: [
          { title: 'Ollamaをインストール', whyItMatters: 'Linuxのワンライン：<code>curl -fsSL https://ollama.com/install.sh | sh</code>。macOS：ollama.comから.appをダウンロード。Windows：.exeインストーラーをダウンロード。確認：<code>ollama --version</code>。' },
          { title: 'モデルをダウンロード（一度限りのHTTPS）', whyItMatters: '<code>ollama pull qwen3:14b</code>を実行。OllamaのモデルライブラリからHTTPS経由で~9 GBをダウンロード。これが唯一必要な外部ネットワーク接続です。エアギャップ環境の場合：ネットワーク接続マシンでダウンロードし、USBでGGUFファイルを転送、<code>FROM /path/to/file.gguf</code>という行を含むModelfileを作成し、<code>ollama create qwen3-local -f Modelfile</code>を実行。' },
          { title: 'クラウド機能をオフにする', whyItMatters: 'Ollamaには2つの切り替え方法があります：Ollamaサービスに<code>OLLAMA_NO_CLOUD=1</code>を設定するか、<code>~/.ollama/server.json</code>に<code>{"disable_ollama_cloud": true}</code>を追加します。Ollamaを再起動し、ログに「Ollama cloud disabled: true」があることを確認します。モデルのダウンロードや更新確認は接続することがあるため、外部通信が許されない場合はファイアウォールで遮断してください。' },
          { title: '推論をテスト', whyItMatters: '<code>ollama run qwen3:14b</code>を実行してプロンプトを入力。Linux：<code>ss -tnp | grep ollama</code>またはWiresharkで推論中に外部接続がないことを確認。' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'ネットワーク分離',
        content: [
          '<strong>Ollamaはデフォルトでポート11434にHTTP APIを提供します。このポートはLANアクセスのみに制限する必要があります——インターネットに公開してはいけません。ローカルモデルの推論に外部接続は不要ですが、モデルのダウンロード、更新確認、クラウド機能は接続することがあるため、お使いのマシンで確認してください。</strong>',
          'Linux（UFW）：<code>ufw allow from 192.168.0.0/16 to any port 11434</code>の後<code>ufw deny 11434</code>。単一ユーザー用にはlocalhostのみにバインド：<code>OLLAMA_HOST=127.0.0.1 ollama serve</code>。',
        ],
        callouts: [{ type: 'important', text: 'Open WebUIやブラウザアクセス可能なOllamaフロントエンドを使用する場合、フロントエンドもLANのみアクセスに制限してください。フロントエンドが公開アクセス可能な場合、Ollama APIの分離は不十分です。' }],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'ディスク暗号化——GDPR第5条(1)(f)',
        content: [
          '<strong>GDPR第5条(1)(f)は個人データが不正アクセスから保護される適切なセキュリティで処理されることを要求します。フルディスク暗号化により、ハードウェアが紛失または盗難されても、モデルファイルとログデータにアクセスできません。</strong>',
          'Linux：LUKS2とdm-crypt——OSインストール時に有効化するのが最善。macOS：FileVaultは組み込み。Windows：BitLocker（Pro/Enterprise）。Qwenモデル重みには個人データは含まれませんが、セッションログとファインチューニング済みモデルは含む可能性があるものとして扱う必要があります。',
        ],
      },
      article30: {
        id: 'article-30',
        title: '第30条監査証跡——何をどのようにログに記録するか',
        content: [
          '<strong>GDPR第30条は組織に個人データを含む処理活動の記録維持を義務付けます。LLM展開では：処理の目的・処理データのカテゴリ・技術的措置・保管期間を文書化します。</strong>',
          '推論セッションごとに記録する内容：(1)モデル名とバージョン、(2)量子化レベル、(3)セッションタイムスタンプ（ISO 8601）、(4)入力プロンプトのSHA-256ハッシュ——生テキストではない。記録しないもの：プロンプト生テキスト・レスポンス生テキスト・抽出された個人データ。',
        ],
        faqs: [
          { q: 'ローカルLLMにはデータ保護影響評価（DPIA）が必要ですか？', a: '場合によります。DPIAは個人に高いリスクをもたらす可能性がある処理に必要です。Qwen3 14Bを契約レビューに使う単一アナリストは義務的DPIAをおそらく要しません。毎日何百もの患者記録を処理する医療機関はおそらく必要です。' },
          { q: 'ヨーロッパ言語での法務・HRテキストに最適なQwenモデルはどれですか？', a: 'Qwen3 14B Q4_K_Mが推奨基準：14Bティアでドイツ語・フランス語・イタリア語・スペイン語・英語に強い。VRAM制限環境（6〜8 GB）：Qwen3 8Bが多言語テキストで良好なパフォーマンスを発揮。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[LLMプロバイダーのGDPRリスク比較2026](/ja/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Qwen ローカルデプロイメントガイド 2026](/ja/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[ローカルLLMによる企業コンプライアンス](/ja/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[エアギャップ型オンプレミスLLMセットアップ](/ja/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: '関連記事',
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-es.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'Cómo configurar Qwen en local para flujos de trabajo atentos al RGPD',
    seoTitle: 'Qwen en local para trabajo con RGPD 2026',
    metaDescription: 'Guía paso a paso para ejecutar Qwen3 14B en local en tareas sensibles al RGPD: Ollama, aislamiento de red, cifrado y registro del Artículo 30.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 min de lectura',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ejecutar Qwen en local puede apoyar los Artículos 25 (protección desde el diseño) y 5(1)(f) (integridad y confidencialidad) del RGPD y evita una transferencia del Artículo 44 en el paso de inferencia. Por sí solo no te convierte en conforme',
          'Hardware mínimo: cualquier GPU con 12 GB de VRAM (RTX 3080, RTX 4070 Ti o equivalente) para ejecutar Qwen3 14B en Q4_K_M a través de Ollama',
          'Pasos de aislamiento críticos: restringir el puerto 11434 de Ollama solo a la LAN mediante firewall, desactivar las funciones en la nube de Ollama y ejecutar en un segmento de red aislado',
          'Registro de tratamiento del Artículo 30: registrar versión del modelo, cuantización, marca de tiempo de sesión y hash SHA-256 del prompt — nunca el contenido de datos personales en bruto',
          'Antes de pasar a producción, confirma con tu DPO la base legal, los permisos de acceso y los plazos de conservación: la configuración técnica por sí sola no demuestra el cumplimiento',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'Por qué el despliegue local ayuda con el RGPD',
        content: [
          '<strong>Los tres artículos del RGPD más directamente implicados por el uso de la IA son el Artículo 44 (transferencias internacionales de datos), el Artículo 25 (protección de datos desde el diseño) y el Artículo 5(1)(f) (integridad y confidencialidad). Ejecutar el modelo en tu propio hardware ayuda con los tres, porque los prompts no tienen que salir de tu red. Por sí solo no los cumple.</strong>',
          'El Artículo 44 es el más difícil de cumplir para la IA en la nube. Cada prompt que contiene datos personales enviado a OpenAI, Anthropic o Alibaba Cloud requiere una base legal para la transferencia — como mínimo Cláusulas Contractuales Estándar, y a menudo también una Evaluación de Impacto de la Transferencia. Cuando la inferencia ocurre localmente, no se produce ninguna transferencia del Artículo 44. Tus demás obligaciones del RGPD, como contar con una base legal para el tratamiento, siguen vigentes.',
          'El Artículo 25 exige que el tratamiento esté diseñado desde el principio para proteger los datos personales. Un modelo local puede ayudar, porque los prompts se quedan por defecto en tus máquinas. Aun así necesitas controles de acceso, reglas de conservación y documentación. Esta guía es información general, no asesoramiento jurídico; pide a tu DPO o a un abogado que valore tu caso.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ejecutar Qwen en local mantiene la inferencia en tu hardware: apoya los Artículos 25 y 5(1)(f) del RGPD y evita en ese paso una transferencia del Artículo 44, pero por sí solo no te hace conforme.' },
          { type: 'plain-terms', text: 'El RGPD tiene normas estrictas sobre el envío de datos personales a otros países. Un modelo de IA local puede mantener los prompts en tus propias máquinas, de modo que el modelo en sí no provoca ninguna transferencia. Copias de seguridad, funciones en la nube y otras herramientas siguen requiriendo revisión.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Requisitos de hardware según el tamaño de la organización',
        content: [
          '<strong>Para un solo DPO o analista legal: cualquier GPU con 12 GB de VRAM gestiona Qwen3 14B Q4_K_M a velocidades de inferencia prácticas. Para un equipo de 5 a 10 usuarios compartiendo un servidor central: 24 GB de VRAM (RTX 3090 o RTX 4090) gestiona múltiples solicitudes simultáneas.</strong> El despliegue empresarial multi-usuario requiere configuración multi-GPU, fuera del alcance de esta guía.',
          'Configuración mínima viable: RTX 3080, RTX 4070 Ti o cualquier GPU con 12 GB de VRAM. Se recomienda GPU dedicada sobre GPU de estación de trabajo compartida. La alternativa por CPU mediante Ollama es posible, pero es mucho más lenta.',
        ],
        columns: ['Tamaño del equipo', 'GPU recomendada', 'Modelo'],
        rows: [
          { 'Tamaño del equipo': '1 usuario', 'GPU recomendada': 'RTX 3080 (12 GB)', 'Modelo': 'Qwen3 14B Q4' },
          { 'Tamaño del equipo': '2–5 usuarios (cola)', 'GPU recomendada': 'RTX 4070 Ti (12 GB)', 'Modelo': 'Qwen3 14B Q4' },
          { 'Tamaño del equipo': '5–10 usuarios (compartido)', 'GPU recomendada': 'RTX 3090 / 4090 (24 GB)', 'Modelo': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Instalación de Ollama — paso a paso',
        content: ['<strong>Instala Ollama en Linux, macOS o Windows. Descarga Qwen3 14B una sola vez por HTTPS. A partir de ese momento, la inferencia es completamente sin conexión.</strong>'],
        numberedItems: [
          {
            title: 'Instalar Ollama',
            whyItMatters: 'Instalación en una línea en Linux: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: descarga el .app desde ollama.com. Windows: descarga el instalador .exe. Verificación: <code>ollama --version</code> debe devolver un número de versión.',
          },
          {
            title: 'Descargar el modelo (descarga única por HTTPS)',
            whyItMatters: 'Ejecuta <code>ollama pull qwen3:14b</code>. Esto descarga ~9 GB desde la biblioteca de modelos de Ollama a través de HTTPS. Esta es la única vez que se requiere acceso a red externa. En entornos con air-gap: descarga en una máquina conectada, transfiere el archivo GGUF por USB crea un Modelfile con la línea <code>FROM /ruta/al/archivo.gguf</code> y ejecuta <code>ollama create qwen3-local -f Modelfile</code>.',
          },
          {
            title: 'Desactivar las funciones en la nube',
            whyItMatters: 'Ollama tiene dos interruptores: define <code>OLLAMA_NO_CLOUD=1</code> para el servicio de Ollama o añade <code>{"disable_ollama_cloud": true}</code> en <code>~/.ollama/server.json</code>. Reinicia Ollama y busca "Ollama cloud disabled: true" en el registro. Las descargas de modelos y las comprobaciones de actualizaciones aún pueden conectarse, así que bloquea el tráfico saliente en el firewall si no se permite ninguno.',
          },
          {
            title: 'Probar la inferencia',
            whyItMatters: 'Ejecuta <code>ollama run qwen3:14b</code> e introduce un prompt. Confirma que la respuesta se genera localmente. Usa <code>ss -tnp | grep ollama</code> (Linux) o Wireshark para verificar que no se producen conexiones salientes durante la inferencia.',
          },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'Aislamiento de red',
        content: [
          '<strong>Ollama expone una API HTTP en el puerto 11434 por defecto. Este puerto debe estar restringido únicamente al acceso LAN — nunca expuesto a internet. La inferencia con un modelo local no necesita conexiones salientes, pero compruébalo en tu equipo: las descargas de modelos, las comprobaciones de actualizaciones y las funciones en la nube pueden conectarse.</strong>',
          'En Linux con UFW: <code>ufw allow from 192.168.0.0/16 to any port 11434</code> seguido de <code>ufw deny 11434</code>. Para uso local de un solo usuario, vincula Ollama solo a localhost configurando la variable de entorno: <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
          'Refuerzo adicional: ejecuta Ollama como usuario del sistema sin privilegios de root, restringe el directorio del modelo a ese usuario y audita las conexiones salientes mensualmente mediante <code>conntrack -L | grep ESTABLISHED</code> durante una sesión de inferencia para confirmar que no hay llamadas externas.',
        ],
        callouts: [
          {
            type: 'important',
            text: 'Si usas Open WebUI o cualquier frontend accesible desde el navegador para Ollama, asegúrate de que el frontend también esté restringido solo al acceso LAN. El aislamiento de la API de Ollama no es suficiente si el frontend es públicamente accesible.',
          },
        ],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'Cifrado de disco — Artículo 5(1)(f) del RGPD',
        content: [
          '<strong>El Artículo 5(1)(f) del RGPD exige que los datos personales se traten con la seguridad adecuada, incluida la protección contra el acceso no autorizado. El cifrado de disco completo garantiza que, si un activo de hardware se pierde o es robado, los archivos del modelo y cualquier dato registrado no puedan ser accedidos.</strong>',
          'Linux: LUKS2 con dm-crypt es el estándar. Actívalo en el momento de la instalación del SO para mayor cobertura. Para sistemas existentes: <code>cryptsetup</code> puede cifrar particiones específicas. macOS: FileVault está integrado — actívalo en Configuración del Sistema → Privacidad y Seguridad → FileVault. Windows: BitLocker en ediciones Pro/Enterprise.',
          'Cifra tanto la unidad del SO como cualquier unidad externa utilizada para almacenar archivos del modelo o registros de sesión. Los pesos del modelo Qwen en sí no contienen datos personales, pero cualquier registro de sesión o modelo ajustado debe tratarse como si potencialmente los contuviera.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'Registro de auditoría del Artículo 30 — qué registrar y cómo',
        content: [
          '<strong>El Artículo 30 del RGPD exige que las organizaciones mantengan un registro de las actividades de tratamiento que implican datos personales. Para un despliegue de LLM, esto significa documentar: la finalidad del tratamiento, las categorías de datos tratados, las medidas técnicas y organizativas, y los períodos de conservación.</strong>',
          'Qué registrar por sesión de inferencia: (1) nombre y versión del modelo (p. ej., qwen3:14b), (2) nivel de cuantización (Q4_K_M), (3) marca de tiempo de la sesión (ISO 8601), (4) hash SHA-256 del prompt de entrada — no el texto en bruto. El hash permite demostrar consistencia sin retener datos personales. (5) Identificador de usuario (seudónimo) si aplica.',
          'Qué NO registrar: el texto en bruto del prompt, el texto en bruto de la respuesta, ni ningún dato de identificación personal extraído de la respuesta. El propósito del hash es crear un registro a prueba de manipulaciones sin generar un nuevo problema de retención de datos personales.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Hash del prompt en una línea con Python: <code>import hashlib; hashlib.sha256(prompt.encode()).hexdigest()</code>. Almacena esto junto a los metadatos de la sesión, no el prompt original.',
          },
        ],
        faqs: [
          {
            q: '¿Un LLM local requiere una Evaluación de Impacto sobre la Protección de Datos (EIPD)?',
            a: 'Posiblemente. Se requiere una EIPD cuando el tratamiento es probable que genere un alto riesgo para las personas — por ejemplo, el tratamiento de registros médicos, datos de rendimiento de empleados o documentos legales a gran escala. El umbral de "sistemático y a gran escala" es el desencadenante, no la herramienta de IA en sí. Un solo analista que use Qwen3 14B para revisar contratos probablemente no active la EIPD obligatoria. Una organización sanitaria que procese cientos de registros de pacientes al día probablemente sí.',
          },
          {
            q: '¿Puedo usar Open WebUI con Ollama para el acceso conforme al RGPD?',
            a: 'Sí, si Open WebUI también está restringido a la LAN. Ejecuta Open WebUI en la misma red aislada que Ollama, vincula su puerto solo a la interfaz interna y habilita la autenticación. Open WebUI admite cuentas de usuario, lo que también proporciona un registro de auditoría a nivel de usuario que se asigna a los requisitos del Artículo 30. Esto apoya tus medidas de seguridad, pero por sí solo no hace que el despliegue cumpla el RGPD.',
          },
          {
            q: '¿Qué variante del modelo Qwen es mejor para texto legal y de RR.HH. en idiomas europeos?',
            a: 'Qwen3 14B Q4_K_M es la base recomendada: fuerte en alemán, francés, italiano, español e inglés en el nivel 14B. Para flujos de trabajo legales con mucho código (p. ej., procesamiento de contratos con cláusulas de código incorporado o datos estructurados), Qwen2.5-Coder 14B Q4_K_M. Para organizaciones limitadas a 6–8 GB de VRAM, Qwen3 8B rinde bien con texto multilingüe.',
          },
          {
            q: '¿Necesito un Acuerdo de Encargado del Tratamiento con Ollama?',
            a: 'Normalmente no para una inferencia puramente local: el modelo se ejecuta en tu hardware y la empresa Ollama no recibe tus prompts. Esto cambia si usas modelos en la nube u otro servicio alojado. Confírmalo con tu DPO.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[Comparación de riesgos GDPR para proveedores LLM 2026](/es/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Guía de despliegue local de Qwen 2026](/es/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[Cumplimiento empresarial con LLMs locales](/es/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[Configuración LLM local en instalaciones aisladas de la red](/es/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'Lecturas relacionadas',
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Cómo configurar Qwen en local para flujos de trabajo con RGPD 2026',
      description: 'Guía paso a paso para ejecutar Qwen3 14B en local en tareas sensibles al RGPD.',
      url: 'https://www.promptquorum.com/es/local-llms/qwen-local-gdpr-setup-guide-2026',
      inLanguage: 'es',
      datePublished: '2026-05-22',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-ar.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'كيفية إعداد ⁨Qwen⁩ محليًا لسير عمل يراعي ⁨GDPR⁩',
    seoTitle: 'إعداد ⁨Qwen3 14B⁩ محليًا لعمل ⁨GDPR 2026⁩',
    metaDescription: 'خطوات تشغيل ⁨Qwen3 14B⁩ محليًا للمهام الحساسة وفق ⁨GDPR⁩: تثبيت ⁨Ollama⁩ وعزل الشبكة وتشفير القرص وسجل المادة ⁨30⁩.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 دقائق قراءة',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تشغيل Qwen محليًا قد يدعم المادتين 25 (حماية البيانات بالتصميم) و5(1)(f) (السلامة والسرية) من GDPR، ويتجنب في خطوة الاستدلال نقلًا بموجب المادة 44. وهو لا يجعلك ممتثلًا بمفرده',
          'أقل أجهزة: أي بطاقة رسوم بسعة 12 GB من VRAM (RTX 3080 أو RTX 4070 Ti أو ما يعادلها) لتشغيل Qwen3 14B بـ Q4_K_M عبر Ollama',
          'خطوات عزل حرجة: تقييد منفذ Ollama 11434 على الشبكة المحلية فقط عبر جدار الحماية، وإيقاف الميزات السحابية في Ollama، والتشغيل في شريحة شبكة معزولة',
          'سجل المعالجة بموجب المادة 30: سجّل إصدار النموذج والتكميم وطابع وقت الجلسة وتجزئة SHA-256 للأمر — لا محتوى البيانات الشخصية الخام أبدًا',
          'قبل بدء التشغيل الفعلي، أكّد الأساس القانوني وصلاحيات الوصول ومدد الاحتفاظ مع مسؤول حماية البيانات: الإعداد التقني وحده ليس دليل امتثال',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'لماذا يساعد النشر المحلي في الالتزام بـ GDPR',
        content: [
          '<strong>مواد GDPR الثلاث الأكثر تأثرًا مباشرةً باستخدام الذكاء الاصطناعي هي المادة 44 (عمليات نقل البيانات الدولية) والمادة 25 (حماية البيانات بالتصميم) والمادة 5(1)(f) (السلامة والسرية). يساعد تشغيل النموذج على أجهزتك في المواد الثلاث، لأن الأوامر لا تحتاج إلى مغادرة شبكتك. لكنه لا يحققها بمفرده.</strong>',
          'المادة 44 هي الأصعب امتثالًا للذكاء الاصطناعي السحابي. كل أمر يحتوي على بيانات شخصية يُرسَل إلى OpenAI أو Anthropic أو Alibaba Cloud يتطلب أساسًا قانونيًا للنقل — كحد أدنى بنودًا تعاقدية قياسية، وغالبًا أيضًا تقييم أثر النقل. عندما يحدث الاستدلال محليًا، لا يحدث أي نقل بموجب المادة 44. وتبقى التزاماتك الأخرى بموجب GDPR، مثل وجود أساس قانوني للمعالجة.',
          'تتطلب المادة 25 أن تُصمَّم المعالجة من البداية لحماية البيانات الشخصية. قد يساعد النموذج المحلي في ذلك لأن الأوامر تبقى افتراضيًا على أجهزتك. ومع ذلك تحتاج إلى ضوابط وصول وقواعد احتفاظ وتوثيق. هذا الدليل معلومات عامة وليس استشارة قانونية؛ اطلب من مسؤول حماية البيانات أو محامٍ تقييم حالتك.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'تشغيل Qwen محليًا يُبقي الاستدلال على أجهزتك: يدعم المادتين 25 و5(1)(f) من GDPR ويتجنب في هذه الخطوة نقلًا بموجب المادة 44، لكنه لا يجعلك ممتثلًا بمفرده.' },
          { type: 'plain-terms', text: 'لـ GDPR قواعد صارمة بشأن نقل البيانات الشخصية إلى دول أخرى. يمكن للنموذج المحلي أن يُبقي الأوامر على أجهزتك، فلا يسبب النموذج نفسه أي نقل. وتبقى النسخ الاحتياطية والميزات السحابية والأدوات الأخرى بحاجة إلى مراجعة.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'متطلبات الأجهزة حسب حجم المؤسسة',
        content: [
          '<strong>لمسؤول حماية بيانات أو محلل قانوني واحد: أي بطاقة رسوم بسعة 12 GB من VRAM تتعامل مع Qwen3 14B Q4_K_M بسرعات استدلال عملية. لفريق من 5 إلى 10 مستخدمين يتشاركون خادمًا مركزيًا: 24 GB من VRAM (RTX 3090 أو RTX 4090) تتعامل مع طلبات متزامنة متعددة.</strong> يتطلب النشر المؤسسي متعدد المستخدمين إعداد بطاقات رسوم متعددة، وهو خارج نطاق هذا الدليل.',
          'أقل إعداد قابل للتطبيق: RTX 3080 أو RTX 4070 Ti أو أي بطاقة رسوم بسعة 12 GB من VRAM. يُنصح ببطاقة رسوم مخصصة بدلًا من بطاقة محطة عمل مشتركة. البديل عبر CPU باستخدام Ollama ممكن، لكنه أبطأ بكثير.',
        ],
        columns: ['حجم الفريق', 'بطاقة الرسوم الموصى بها', 'النموذج'],
        rows: [
          { 'حجم الفريق': 'مستخدم واحد', 'بطاقة الرسوم الموصى بها': 'RTX 3080 (12 GB)', 'النموذج': 'Qwen3 14B Q4' },
          { 'حجم الفريق': '2–5 مستخدمين (طابور)', 'بطاقة الرسوم الموصى بها': 'RTX 4070 Ti (12 GB)', 'النموذج': 'Qwen3 14B Q4' },
          { 'حجم الفريق': '5–10 مستخدمين (مشترك)', 'بطاقة الرسوم الموصى بها': 'RTX 3090 / 4090 (24 GB)', 'النموذج': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'تثبيت Ollama — خطوة بخطوة',
        content: ['<strong>ثبّت Ollama على Linux أو macOS أو Windows. نزّل Qwen3 14B مرة واحدة عبر HTTPS. بعد ذلك، يكون الاستدلال دون اتصال بالكامل.</strong>'],
        numberedItems: [
          {
            title: 'ثبّت Ollama',
            whyItMatters: 'تثبيت بسطر واحد على Linux: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: نزّل ملف .app من ollama.com. Windows: نزّل مثبّت .exe. التحقق: يجب أن يعيد <code>ollama --version</code> رقم إصدار.',
          },
          {
            title: 'نزّل النموذج (تنزيل واحد عبر HTTPS)',
            whyItMatters: 'نفّذ <code>ollama pull qwen3:14b</code>. يُنزّل هذا ~9 GB من مكتبة نماذج Ollama عبر HTTPS. هذه هي المرة الوحيدة التي يُطلب فيها وصول شبكة خارجي. في بيئات الفصل التام عن الشبكة: نزّل على جهاز متصل، وانقل ملف GGUF عبر USB ثم أنشئ ملف Modelfile يحتوي على السطر <code>FROM /path/to/file.gguf</code> ونفّذ <code>ollama create qwen3-local -f Modelfile</code>.',
          },
          {
            title: 'أوقف الميزات السحابية',
            whyItMatters: 'في Ollama مفتاحان: عيّن <code>OLLAMA_NO_CLOUD=1</code> لخدمة Ollama، أو أضف <code>{"disable_ollama_cloud": true}</code> إلى <code>~/.ollama/server.json</code>. أعد تشغيل Ollama وابحث في السجل عن "Ollama cloud disabled: true". قد تظل تنزيلات النماذج وفحوص التحديث تتصل بالشبكة، فاحجب حركة المرور الصادرة في جدار الحماية إن لم يكن مسموحًا بها.',
          },
          {
            title: 'اختبر الاستدلال',
            whyItMatters: 'نفّذ <code>ollama run qwen3:14b</code> وأدخل أمرًا. تأكد من توليد الاستجابة محليًا. استخدم <code>ss -tnp | grep ollama</code> (Linux) أو Wireshark للتحقق من عدم حدوث اتصالات صادرة أثناء الاستدلال.',
          },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'عزل الشبكة',
        content: [
          '<strong>يكشف Ollama واجهة API عبر HTTP على المنفذ 11434 افتراضيًا. يجب تقييد هذا المنفذ على وصول الشبكة المحلية فقط — وعدم تعريضه للإنترنت أبدًا. لا يحتاج الاستدلال بنموذج محلي إلى اتصال صادر، لكن تحقق من ذلك على جهازك: قد تتصل تنزيلات النماذج وفحوص التحديث والميزات السحابية.</strong>',
          'على Linux مع UFW: <code>ufw allow from 192.168.0.0/16 to any port 11434</code> متبوعًا بـ <code>ufw deny 11434</code>. للاستخدام المحلي لمستخدم واحد، اربط Ollama بـ localhost فقط بضبط متغير البيئة: <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
          'تقوية إضافية: شغّل Ollama كمستخدم نظام دون امتيازات root، وقيّد دليل النموذج على ذلك المستخدم، ودقّق الاتصالات الصادرة شهريًا عبر <code>conntrack -L | grep ESTABLISHED</code> أثناء جلسة استدلال للتأكد من عدم وجود استدعاءات خارجية.',
        ],
        callouts: [
          {
            type: 'important',
            text: 'إذا استخدمت Open WebUI أو أي واجهة أمامية يمكن الوصول إليها من المتصفح لـ Ollama، فتأكد من تقييد الواجهة الأمامية أيضًا على وصول الشبكة المحلية فقط. عزل واجهة API الخاصة بـ Ollama لا يكفي إذا كانت الواجهة الأمامية متاحة علنًا.',
          },
        ],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'تشفير القرص — المادة 5(1)(f) من GDPR',
        content: [
          '<strong>تتطلب المادة 5(1)(f) من GDPR معالجة البيانات الشخصية بأمان ملائم، بما في ذلك الحماية من الوصول غير المصرّح به. يضمن تشفير القرص الكامل أنه إذا فُقد أصل أجهزة أو سُرق، فلا يمكن الوصول إلى ملفات النموذج وأي بيانات مسجّلة.</strong>',
          'Linux: LUKS2 مع dm-crypt هو المعيار. فعّله وقت تثبيت نظام التشغيل لتغطية أوسع. للأنظمة القائمة: يمكن لـ <code>cryptsetup</code> تشفير أقسام محددة. macOS: FileVault مدمج — فعّله في إعدادات النظام ← الخصوصية والأمان ← FileVault. Windows: BitLocker في إصدارات Pro/Enterprise.',
          'شفّر كلًا من قرص نظام التشغيل وأي قرص خارجي يُستخدم لتخزين ملفات النموذج أو سجلات الجلسات. أوزان نموذج Qwen نفسها لا تحتوي على بيانات شخصية، لكن أي سجل جلسة أو نموذج مضبوط يجب التعامل معه كما لو كان يحتويها محتملًا.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'سجل تدقيق المادة 30 — ماذا تسجّل وكيف',
        content: [
          '<strong>تتطلب المادة 30 من GDPR أن تحتفظ المؤسسات بسجل لأنشطة المعالجة التي تتضمن بيانات شخصية. بالنسبة إلى نشر نموذج LLM، يعني ذلك توثيق: غرض المعالجة، وفئات البيانات المعالَجة، والتدابير التقنية والتنظيمية، وفترات الاحتفاظ.</strong>',
          'ماذا تسجّل لكل جلسة استدلال: (1) اسم النموذج وإصداره (مثلًا qwen3:14b)، (2) مستوى التكميم (Q4_K_M)، (3) طابع وقت الجلسة (ISO 8601)، (4) تجزئة SHA-256 لأمر الإدخال — لا النص الخام. تتيح التجزئة إثبات الاتساق دون الاحتفاظ ببيانات شخصية. (5) معرّف المستخدم (اسم مستعار) إن انطبق.',
          'ماذا لا تسجّل: النص الخام للأمر، والنص الخام للاستجابة، وأي بيانات تعريف شخصية مستخرجة من الاستجابة. الغرض من التجزئة هو إنشاء سجل مقاوم للتلاعب دون توليد مشكلة احتفاظ ببيانات شخصية جديدة.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تجزئة الأمر بسطر واحد بـ Python: <code>import hashlib; hashlib.sha256(prompt.encode()).hexdigest()</code>. خزّن هذا بجانب بيانات الجلسة الوصفية، لا الأمر الأصلي.',
          },
        ],
        faqs: [
          {
            q: 'هل يتطلب نموذج LLM محلي تقييم أثر حماية البيانات (DPIA)؟',
            a: 'ربما. يُطلب DPIA عندما يُرجَّح أن تولّد المعالجة مخاطر عالية للأفراد — مثلًا معالجة السجلات الطبية أو بيانات أداء الموظفين أو المستندات القانونية على نطاق واسع. عتبة "منهجي وواسع النطاق" هي المُحفّز، لا أداة الذكاء الاصطناعي نفسها. محلل واحد يستخدم Qwen3 14B لمراجعة العقود لن يُفعّل على الأرجح DPIA إلزاميًا. مؤسسة رعاية صحية تعالج مئات سجلات المرضى يوميًا ستفعّله على الأرجح.',
          },
          {
            q: 'هل يمكنني استخدام Open WebUI مع Ollama للوصول المتوافق مع GDPR؟',
            a: 'نعم، إذا كان Open WebUI مقيّدًا أيضًا على الشبكة المحلية. شغّل Open WebUI على الشبكة المعزولة نفسها مثل Ollama، واربط منفذه على الواجهة الداخلية فقط، وفعّل المصادقة. يدعم Open WebUI حسابات المستخدمين، مما يوفّر أيضًا سجل تدقيق على مستوى المستخدم يُطابق متطلبات المادة 30. يدعم ذلك تدابيرك الأمنية، لكنه لا يجعل النشر متوافقًا مع GDPR بمفرده.',
          },
          {
            q: 'أي متغير من نموذج Qwen أفضل للنصوص القانونية والموارد البشرية باللغات الأوروبية؟',
            a: 'Qwen3 14B Q4_K_M هو الأساس الموصى به: قوي في الألمانية والفرنسية والإيطالية والإسبانية والإنجليزية على مستوى 14B. لسير العمل القانوني كثيف الكود (مثلًا معالجة عقود ببنود كود مضمّنة أو بيانات منظمة)، Qwen2.5-Coder 14B Q4_K_M. للمؤسسات المحدودة بـ 6–8 GB من VRAM، يؤدي Qwen3 8B جيدًا مع النصوص متعددة اللغات.',
          },
          {
            q: 'هل أحتاج إلى اتفاقية معالجة بيانات مع Ollama؟',
            a: 'في الغالب لا عند الاستدلال المحلي البحت: يعمل النموذج على أجهزتك ولا تتلقى شركة Ollama أوامرك. يتغير ذلك إذا استخدمت نماذج سحابية أو خدمة مستضافة أخرى. أكّد ذلك مع مسؤول حماية البيانات.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[مقارنة مخاطر GDPR لمزودي LLM 2026](/ar/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[دليل نشر Qwen المحلي 2026](/ar/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[امتثال المؤسسات مع نماذج LLM المحلية](/ar/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[إعداد LLM المحلي المعزول داخلياً](/ar/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'قراءات ذات صلة',
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'كيفية إعداد Qwen محليًا لسير عمل GDPR 2026',
      description: 'دليل خطوة بخطوة لتشغيل Qwen3 14B محليًا للمهام الحساسة وفق GDPR.',
      url: 'https://www.promptquorum.com/ar/local-llms/qwen-local-gdpr-setup-guide-2026',
      inLanguage: 'ar',
      datePublished: '2026-05-22',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-zh.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: '为注重GDPR的工作流本地配置Qwen',
    seoTitle: '面向GDPR工作的Qwen本地LLM配置 2026 | PromptQuorum',
    metaDescription: '在涉及GDPR的敏感工作中本地运行Qwen3 14B的步骤指南：Ollama安装、网络隔离、磁盘加密与第30条处理记录。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9分钟阅读',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '本地运行Qwen有助于落实GDPR第25条（设计阶段的数据保护）和第5(1)(f)条（完整性与保密性），并使推理环节不发生第44条意义上的跨境传输。但仅凭这一点并不等于合规',
          '最低硬件：任意12 GB VRAM GPU（RTX 3080、RTX 4070 Ti或同等）通过Ollama运行Qwen3 14B Q4_K_M',
          '关键隔离步骤：防火墙将Ollama端口11434限制为仅限局域网，关闭Ollama云功能，在隔离网络段运行',
          '第30条处理记录：记录模型版本、量化、会话时间戳和提示词SHA-256哈希——绝不记录个人数据内容本身',
          '上线前请与数据保护官确认法律依据、访问权限和保留期限：仅有技术配置并不能证明合规',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: '为什么本地部署有助于应对GDPR',
        content: [
          '<strong>与AI使用最直接相关的三个GDPR条款是第44条（国际数据传输）、第25条（隐私设计）和第5(1)(f)条（完整性和保密性）。在自有硬件上运行模型对这三条都有帮助，因为提示词无需离开您的网络；但仅此并不能满足这些条款。</strong>',
          '第44条是云AI最难满足的。发送给OpenAI、Anthropic或阿里云的每个含个人数据的提示词都需要传输的法律依据——至少需要标准合同条款，通常还需要传输影响评估。本地推理时，不会发生第44条传输。您的其他GDPR义务（例如处理的法律依据）仍然适用。',
          '第25条要求从一开始就以保护个人数据为设计原则。本地模型有助于做到这一点，因为提示词默认留在您自己的机器上。您仍需访问控制、保留规则和文档。本指南仅为一般信息，不构成法律意见；请让数据保护官或律师评估您的具体情况。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '本地运行Qwen使推理留在您自己的硬件上：有助于落实GDPR第25条和第5(1)(f)条，并使该环节不发生第44条传输，但仅凭这一点并不等于合规。' },
          { type: 'plain-terms', text: 'GDPR对向其他国家传输个人数据有严格规定。本地AI模型可以把提示词保留在您自己的机器上，模型本身不会造成跨境传输。备份、云功能和其他工具仍需检查。' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: '按组织规模划分的硬件要求',
        content: [
          '<strong>单个DPO或法务分析师：任何12 GB VRAM GPU均可在实用推理速度下处理Qwen3 14B Q4_K_M。5-10人共享中央服务器的团队：24 GB VRAM（RTX 3090或RTX 4090）处理多个并发请求。</strong>',
          '最低可行配置：RTX 3080、RTX 4070 Ti或任意12 GB VRAM GPU。推荐专用GPU。Ollama的CPU后备可行，但速度慢得多。',
        ],
        columns: ['团队规模', '推荐GPU', '模型'],
        rows: [
          { '团队规模': '1个用户', '推荐GPU': 'RTX 3080 (12 GB)', '模型': 'Qwen3 14B Q4' },
          { '团队规模': '2-5用户（排队）', '推荐GPU': 'RTX 4070 Ti (12 GB)', '模型': 'Qwen3 14B Q4' },
          { '团队规模': '5-10用户（共享）', '推荐GPU': 'RTX 3090 / 4090 (24 GB)', '模型': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Ollama安装——分步指南',
        content: ['<strong>在Linux、macOS或Windows上安装Ollama。通过HTTPS一次性拉取Qwen3 14B。之后推理完全离线。</strong>'],
        numberedItems: [
          { title: '安装Ollama', whyItMatters: 'Linux单行安装：<code>curl -fsSL https://ollama.com/install.sh | sh</code>。macOS：从ollama.com下载.app。Windows：下载.exe安装程序。验证：<code>ollama --version</code>应返回版本号。' },
          { title: '拉取模型（一次性HTTPS下载）', whyItMatters: '运行<code>ollama pull qwen3:14b</code>。通过HTTPS从Ollama模型库下载约9 GB。这是唯一需要外部网络访问的时候。气隙环境：在联网机器上下载，通过USB传输GGUF文件，新建一个包含<code>FROM /path/to/file.gguf</code>一行的Modelfile，再运行<code>ollama create qwen3-local -f Modelfile</code>。' },
          { title: '关闭云功能', whyItMatters: 'Ollama提供两种开关：为Ollama服务设置<code>OLLAMA_NO_CLOUD=1</code>，或在<code>~/.ollama/server.json</code>中添加<code>{"disable_ollama_cloud": true}</code>。重启Ollama，并在日志中查找"Ollama cloud disabled: true"。模型下载和更新检查仍可能联网，如果不允许任何外连，请在防火墙处阻断。' },
          { title: '测试推理', whyItMatters: '运行<code>ollama run qwen3:14b</code>并输入提示词。使用Linux：<code>ss -tnp | grep ollama</code>或Wireshark确认推理期间没有外部连接。' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: '网络隔离',
        content: [
          '<strong>Ollama默认在端口11434上提供HTTP API。此端口必须限制为仅限局域网访问——绝不暴露在互联网上。本地模型推理不需要对外连接，但请在您的机器上核实：模型下载、更新检查和云功能可能会联网。</strong>',
          '在Linux（UFW）上：<code>ufw allow from 192.168.0.0/16 to any port 11434</code>，然后<code>ufw deny 11434</code>。单用户本地使用时，仅绑定到localhost：<code>OLLAMA_HOST=127.0.0.1 ollama serve</code>。',
        ],
        callouts: [{ type: 'important', text: '如果使用Open WebUI或任何浏览器可访问的Ollama前端，请确保该前端也仅限局域网访问。如果前端可公开访问，Ollama API的隔离是不够的。' }],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: '磁盘加密——GDPR第5(1)(f)条',
        content: [
          '<strong>GDPR第5(1)(f)条要求以适当的安全性处理个人数据，包括防止未授权访问。全盘加密确保即使硬件资产丢失或被盗，模型文件和任何记录的数据也无法访问。</strong>',
          'Linux：LUKS2配合dm-crypt——在OS安装时启用效果最佳。macOS：FileVault内置——在系统设置→隐私与安全→FileVault中启用。Windows：BitLocker（Pro/企业版）。Qwen模型权重本身不包含个人数据，但会话日志或微调模型应被视为可能包含个人数据。',
        ],
      },
      article30: {
        id: 'article-30',
        title: '第30条审计追踪——记录什么及如何记录',
        content: [
          '<strong>GDPR第30条要求组织维护涉及个人数据的处理活动记录。对于LLM部署，这意味着记录：处理目的、数据类别、技术和组织措施以及保留期限。</strong>',
          '每次推理会话记录内容：(1)模型名称和版本，(2)量化级别，(3)会话时间戳（ISO 8601），(4)输入提示词的SHA-256哈希——不是原始文本。不记录内容：提示词原始文本、响应原始文本、从响应中提取的任何个人身份信息。',
        ],
        faqs: [
          { q: '本地LLM是否需要数据保护影响评估（DPIA）？', a: '可能需要。当处理可能对个人产生高风险时（例如大规模处理医疗记录、员工绩效数据或法律文件）需要DPIA。单个分析师使用Qwen3 14B进行合同审查可能不触发强制DPIA。每天处理数百份患者记录的医疗机构可能需要。' },
          { q: '哪种Qwen模型最适合欧洲语言的法律和HR文本？', a: 'Qwen3 14B Q4_K_M是推荐基线：在14B级别上德语、法语、意大利语、西班牙语和英语都表现强劲。VRAM受限环境（6-8 GB）：Qwen3 8B在多语言文本上表现良好。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[LLM提供商GDPR风险比较2026](/zh/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Qwen本地部署指南2026](/zh/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[本地LLM企业合规](/zh/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[隔离内网本地LLM部署](/zh/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: '相关阅读',
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-pt.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'Como configurar o Qwen localmente para fluxos de trabalho atentos ao GDPR',
    seoTitle: 'Qwen local para trabalho com GDPR 2026',
    metaDescription: 'Guia passo a passo para rodar o Qwen3 14B localmente em tarefas sensíveis a GDPR/LGPD: Ollama, isolamento de rede, criptografia e registro do Artigo 30.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9 min de leitura',
    quickAnswerTop: {
      pt: {
        question: 'Como configuro o Qwen localmente para conformidade com o GDPR?',
        answer: 'Instale o Ollama, rode ollama run qwen3:14b em uma máquina com 12 GB de VRAM, bloqueie todas as chamadas de rede de saída do processo de inferência, ative a criptografia de disco completa e registre hashes de prompt/resposta (não o conteúdo) para o seu registro de tratamento do Artigo 30. Esta é uma configuração técnica, não um aconselhamento jurídico nem prova de conformidade.',
        bullets: [
          'Hardware: RTX 3080 / RTX 4070 / qualquer GPU com 12 GB de VRAM — mínimo para o Qwen3 14B em Q4',
          'Isolamento: restrinja a porta do Ollama (11434) apenas à LAN via firewall; desative os recursos em nuvem do Ollama (OLLAMA_NO_CLOUD=1)',
          'Registro do Artigo 30: registre nome do modelo, quantização, carimbo de data/hora e hash do prompt — nunca dados pessoais em texto bruto',
        ],
        updatedDate: '2026-08',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Rodar o Qwen localmente pode apoiar os Artigos 25 (proteção desde a concepção) e 5(1)(f) (integridade e confidencialidade) do GDPR, e evita uma transferência do Artigo 44 na etapa de inferência. A LGPD (Lei nº 13.709/2018) tem princípios semelhantes. Só isso não garante conformidade',
          'Hardware mínimo: qualquer GPU com 12 GB de VRAM (RTX 3080, RTX 4070 Ti ou equivalente) para rodar o Qwen3 14B em Q4_K_M via Ollama',
          'Passos críticos de isolamento: restringir a porta 11434 do Ollama apenas à LAN via firewall, desativar os recursos em nuvem do Ollama e executar em um segmento de rede isolado',
          'Registro de tratamento do Artigo 30: registrar versão do modelo, quantização, carimbo de data/hora da sessão e hash SHA-256 do prompt — nunca o conteúdo de dados pessoais em texto bruto',
          'Antes de entrar em produção, confirme com o DPO a base legal, as permissões de acesso e os prazos de retenção: a configuração técnica sozinha não comprova conformidade',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: 'Por que a implantação local ajuda com o GDPR',
        content: [
          '<strong>Os três artigos do GDPR mais diretamente implicados pelo uso de IA são o Artigo 44 (transferências internacionais de dados), o Artigo 25 (proteção de dados desde a concepção) e o Artigo 5(1)(f) (integridade e confidencialidade). Rodar o modelo no seu próprio hardware ajuda nos três, porque os prompts não precisam sair da sua rede. Isso sozinho não os cumpre. No Brasil, a LGPD (Lei nº 13.709/2018) impõe princípios equivalentes, fiscalizados pela ANPD.</strong>',
          'O Artigo 44 é o mais difícil de cumprir para a IA em nuvem. Cada prompt que contém dados pessoais enviado à OpenAI, à Anthropic ou à Alibaba Cloud exige uma base legal para a transferência — no mínimo Cláusulas Contratuais Padrão e, muitas vezes, também uma Avaliação de Impacto da Transferência. Quando a inferência ocorre localmente, não há nenhuma transferência do Artigo 44. Suas outras obrigações pelo GDPR, como ter uma base legal para o tratamento, continuam valendo.',
          'O Artigo 25 exige que o tratamento seja projetado desde o início para proteger os dados pessoais. Um modelo local pode ajudar, porque por padrão os prompts ficam nas suas máquinas. Ainda são necessários controles de acesso, regras de retenção e documentação. Este guia é informação geral, não aconselhamento jurídico; peça ao seu DPO ou a um advogado que avalie o seu caso.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Rodar o Qwen localmente mantém a inferência no seu hardware: apoia os Artigos 25 e 5(1)(f) do GDPR e evita nessa etapa uma transferência do Artigo 44, mas sozinho não garante conformidade.' },
          { type: 'plain-terms', text: 'O GDPR tem regras rígidas sobre o envio de dados pessoais a outros países. Um modelo de IA local pode manter os prompts nas suas máquinas, de modo que o próprio modelo não causa transferência. Backups, recursos em nuvem e outras ferramentas ainda precisam de verificação.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Requisitos de hardware conforme o tamanho da organização',
        content: [
          '<strong>Para um único DPO ou analista jurídico: qualquer GPU com 12 GB de VRAM dá conta do Qwen3 14B Q4_K_M em velocidades práticas de inferência. Para uma equipe de 5 a 10 usuários compartilhando um servidor central: 24 GB de VRAM (RTX 3090 ou RTX 4090) atende a várias solicitações simultâneas.</strong> A implantação empresarial multiusuário exige configuração multi-GPU, fora do escopo deste guia.',
          'Configuração mínima viável: RTX 3080, RTX 4070 Ti ou qualquer GPU com 12 GB de VRAM. Recomenda-se GPU dedicada em vez de GPU de estação de trabalho compartilhada. A alternativa por CPU via Ollama é possível, mas é bem mais lenta.',
        ],
        columns: ['Tamanho da equipe', 'GPU recomendada', 'Modelo'],
        rows: [
          { 'Tamanho da equipe': '1 usuário', 'GPU recomendada': 'RTX 3080 (12 GB)', 'Modelo': 'Qwen3 14B Q4' },
          { 'Tamanho da equipe': '2–5 usuários (fila)', 'GPU recomendada': 'RTX 4070 Ti (12 GB)', 'Modelo': 'Qwen3 14B Q4' },
          { 'Tamanho da equipe': '5–10 usuários (compartilhado)', 'GPU recomendada': 'RTX 3090 / 4090 (24 GB)', 'Modelo': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Instalação do Ollama — passo a passo',
        content: ['<strong>Instale o Ollama no Linux, macOS ou Windows. Baixe o Qwen3 14B uma única vez por HTTPS. A partir daí, a inferência é totalmente offline.</strong>'],
        numberedItems: [
          {
            title: 'Instalar o Ollama',
            whyItMatters: 'Instalação em uma linha no Linux: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: baixe o .app em ollama.com. Windows: baixe o instalador .exe. Verificação: <code>ollama --version</code> deve retornar um número de versão.',
          },
          {
            title: 'Baixar o modelo (download único por HTTPS)',
            whyItMatters: 'Execute <code>ollama pull qwen3:14b</code>. Isso baixa ~9 GB da biblioteca de modelos do Ollama via HTTPS. Esta é a única vez que o acesso à rede externa é necessário. Em ambientes air-gap: baixe em uma máquina conectada, transfira o arquivo GGUF por USB crie um Modelfile com a linha <code>FROM /caminho/para/o/arquivo.gguf</code> e execute <code>ollama create qwen3-local -f Modelfile</code>.',
          },
          {
            title: 'Desativar os recursos em nuvem',
            whyItMatters: 'O Ollama tem duas opções: defina <code>OLLAMA_NO_CLOUD=1</code> para o serviço do Ollama ou adicione <code>{"disable_ollama_cloud": true}</code> em <code>~/.ollama/server.json</code>. Reinicie o Ollama e procure "Ollama cloud disabled: true" no log. Downloads de modelos e verificações de atualização ainda podem se conectar; bloqueie o tráfego de saída no firewall se nenhum for permitido.',
          },
          {
            title: 'Testar a inferência',
            whyItMatters: 'Execute <code>ollama run qwen3:14b</code> e digite um prompt. Confirme que a resposta é gerada localmente. Use <code>ss -tnp | grep ollama</code> (Linux) ou o Wireshark para verificar que nenhuma conexão de saída ocorre durante a inferência.',
          },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: 'Isolamento de rede',
        content: [
          '<strong>O Ollama expõe uma API HTTP na porta 11434 por padrão. Essa porta deve ser restrita apenas ao acesso LAN — nunca exposta à internet. A inferência com um modelo local não precisa de conexão de saída, mas verifique na sua máquina: downloads de modelos, verificações de atualização e recursos em nuvem podem se conectar.</strong>',
          'No Linux com UFW: <code>ufw allow from 192.168.0.0/16 to any port 11434</code> seguido de <code>ufw deny 11434</code>. Para uso local de um único usuário, vincule o Ollama apenas ao localhost configurando a variável de ambiente: <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>.',
          'Reforço adicional: execute o Ollama como usuário do sistema sem privilégios de root, restrinja o diretório do modelo a esse usuário e audite as conexões de saída mensalmente com <code>conntrack -L | grep ESTABLISHED</code> durante uma sessão de inferência para confirmar que não há chamadas externas.',
        ],
        callouts: [
          {
            type: 'important',
            text: 'Se você usar o Open WebUI ou qualquer frontend acessível pelo navegador para o Ollama, garanta que o frontend também esteja restrito apenas ao acesso LAN. O isolamento da API do Ollama não basta se o frontend estiver acessível publicamente.',
          },
        ],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: 'Criptografia de disco — Artigo 5(1)(f) do GDPR',
        content: [
          '<strong>O Artigo 5(1)(f) do GDPR exige que os dados pessoais sejam tratados com a segurança adequada, incluindo proteção contra acesso não autorizado. A criptografia de disco completo garante que, se um ativo de hardware for perdido ou roubado, os arquivos do modelo e quaisquer dados registrados não possam ser acessados.</strong>',
          'Linux: LUKS2 com dm-crypt é o padrão. Ative-o no momento da instalação do SO para maior cobertura. Para sistemas existentes: o <code>cryptsetup</code> pode criptografar partições específicas. macOS: o FileVault é integrado — ative em Ajustes do Sistema → Privacidade e Segurança → FileVault. Windows: BitLocker nas edições Pro/Enterprise.',
          'Criptografe tanto a unidade do SO quanto qualquer unidade externa usada para armazenar arquivos do modelo ou registros de sessão. Os pesos do modelo Qwen em si não contêm dados pessoais, mas qualquer registro de sessão ou modelo ajustado deve ser tratado como se potencialmente os contivesse.',
        ],
      },
      article30: {
        id: 'article-30',
        title: 'Registro de auditoria do Artigo 30 — o que registrar e como',
        content: [
          '<strong>O Artigo 30 do GDPR exige que as organizações mantenham um registro das atividades de tratamento que envolvem dados pessoais. Para uma implantação de LLM, isso significa documentar: a finalidade do tratamento, as categorias de dados tratados, as medidas técnicas e organizacionais e os períodos de retenção. A LGPD brasileira prevê obrigação equivalente de registro das operações de tratamento.</strong>',
          'O que registrar por sessão de inferência: (1) nome e versão do modelo (p. ex., qwen3:14b), (2) nível de quantização (Q4_K_M), (3) carimbo de data/hora da sessão (ISO 8601), (4) hash SHA-256 do prompt de entrada — não o texto bruto. O hash permite demonstrar consistência sem reter dados pessoais. (5) Identificador de usuário (pseudônimo), se aplicável.',
          'O que NÃO registrar: o texto bruto do prompt, o texto bruto da resposta, nem qualquer dado de identificação pessoal extraído da resposta. O objetivo do hash é criar um registro à prova de adulteração sem gerar um novo problema de retenção de dados pessoais.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Hash do prompt em uma linha com Python: <code>import hashlib; hashlib.sha256(prompt.encode()).hexdigest()</code>. Armazene isso junto aos metadados da sessão, não o prompt original.',
          },
        ],
        faqs: [
          {
            q: 'Um LLM local exige uma Avaliação de Impacto à Proteção de Dados (DPIA/RIPD)?',
            a: 'Possivelmente. Uma DPIA (no Brasil, o relatório de impacto à proteção de dados — RIPD) é exigida quando o tratamento provavelmente gera alto risco para as pessoas — por exemplo, o tratamento de registros médicos, dados de desempenho de funcionários ou documentos jurídicos em larga escala. O gatilho é o tratamento "sistemático e em larga escala", não a ferramenta de IA em si. Um único analista usando o Qwen3 14B para revisar contratos provavelmente não aciona a DPIA obrigatória. Uma organização de saúde que processa centenas de registros de pacientes por dia provavelmente sim.',
          },
          {
            q: 'Posso usar o Open WebUI com o Ollama para acesso em conformidade com o GDPR?',
            a: 'Sim, se o Open WebUI também estiver restrito à LAN. Execute o Open WebUI na mesma rede isolada que o Ollama, vincule sua porta apenas à interface interna e habilite a autenticação. O Open WebUI suporta contas de usuário, o que também fornece um registro de auditoria por usuário que se mapeia aos requisitos do Artigo 30. Isso apoia as suas medidas de segurança, mas sozinho não torna a implantação conforme ao GDPR.',
          },
          {
            q: 'Qual variante do modelo Qwen é melhor para texto jurídico e de RH em idiomas europeus?',
            a: 'O Qwen3 14B Q4_K_M é a base recomendada: forte em alemão, francês, italiano, espanhol e inglês no nível 14B. Para fluxos jurídicos com muito código (p. ex., processamento de contratos com cláusulas de código incorporado ou dados estruturados), o Qwen2.5-Coder 14B Q4_K_M. Para organizações limitadas a 6–8 GB de VRAM, o Qwen3 8B se sai bem com texto multilíngue.',
          },
          {
            q: 'Preciso de um Acordo de Operador de Tratamento com o Ollama?',
            a: 'Em geral não para inferência puramente local: o modelo roda no seu hardware e a empresa Ollama não recebe seus prompts. Isso muda se você usar modelos em nuvem ou outro serviço hospedado. Confirme com o seu DPO.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[Comparação de Riscos GDPR para Provedores LLM 2026](/pt/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Guia de Implantação Local do Qwen 2026](/pt/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[Conformidade empresarial com LLMs locais](/pt/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[Configuração LLM local on-premise com air-gap](/pt/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: 'Leitura Relacionada',
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Como configurar o Qwen localmente para fluxos de trabalho com GDPR 2026',
      description: 'Guia passo a passo para rodar o Qwen3 14B localmente em tarefas sensíveis ao GDPR.',
      url: 'https://www.promptquorum.com/pt/local-llms/qwen-local-gdpr-setup-guide-2026',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-22',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Privacy & Security',
    heroImage: '/images/qwen-local-gdpr-setup-guide-2026-overview-hero-ko.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2026-11-22',
    title: 'GDPR을 고려한 워크플로를 위한 Qwen 로컬 설치 가이드',
    seoTitle: 'GDPR 업무용 Qwen 로컬 LLM 설정 2026 | PromptQuorum',
    metaDescription: 'GDPR에 민감한 업무에서 Qwen3 14B를 로컬로 실행하는 단계별 가이드: Ollama 설치, 네트워크 격리, 디스크 암호화, 제30조 처리 기록.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    audience: 'GDPR에 민감한 업무용 로컬 LLM 환경을 구성하는 DPO, IT 책임자, 법무 운영 팀',
    primaryTerm: 'GDPR 대응 로컬 LLM 설치',
    leadAnswerBlock: '자체 하드웨어에서 Ollama로 Qwen3 14B를 실행하면 추론에 쓰는 프롬프트 데이터가 자체 기기에 머뭅니다. 이는 GDPR 제25조와 제5조 제1항 (f)호 대응에 도움이 되고 이 단계의 제44조 이전을 피하지만, 그것만으로 준수가 되는 것은 아닙니다. 법률 자문이 아닙니다.',
    current_models_mentioned: ['Qwen3 14B', 'Qwen2.5-Coder 14B', 'Qwen3 8B'],
    current_hardware_mentioned: ['RTX 3080', 'RTX 4070', 'RTX 3090'],
    quickAnswerTop: {
      ko: {
        question: 'GDPR 준수를 위해 Qwen을 로컬에서 어떻게 설정합니까?',
        answer: 'Ollama를 설치하고, 12 GB VRAM이 탑재된 기기에서 ollama run qwen3:14b를 실행한 뒤, 추론 프로세스의 모든 외부 네트워크 호출을 차단하고, 전체 디스크 암호화를 활성화하며, 제30조 처리 기록을 위해 프롬프트/응답 해시(내용이 아닌)를 기록합니다. 이는 기술 설정 절차이며 법률 자문이나 준수 증명이 아닙니다.',
        bullets: [
          '하드웨어: RTX 3080 / RTX 4070 / 12 GB VRAM 이상의 GPU — Q4에서 Qwen3 14B 실행을 위한 최소 요건',
          '격리: 방화벽으로 Ollama 포트(11434)를 LAN 전용으로 제한; Ollama 클라우드 기능 끄기(OLLAMA_NO_CLOUD=1)',
          '제30조 기록: 모델명, 양자화 수준, 타임스탬프, 프롬프트 해시를 기록 — 원시 개인 식별 정보는 절대 포함 금지',
        ],
        updatedDate: '2026-08',
      },
    },
    toc: [
      { label: '로컬 배포가 GDPR 대응에 도움이 되는 이유', anchor: 'gdpr-case' },
      { label: '하드웨어 요건', anchor: 'hardware' },
      { label: 'Ollama 설치', anchor: 'ollama-install' },
      { label: '네트워크 격리', anchor: 'network-isolation' },
      { label: '디스크 암호화', anchor: 'disk-encryption' },
      { label: '제30조 감사 기록', anchor: 'article-30' },
      { label: 'DPA에 제출할 문서', anchor: 'dpa-docs' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen을 로컬에서 실행하면 GDPR 제25조(설계 단계의 개인정보 보호)와 제5조 제1항 (f)호(무결성 및 기밀성) 대응에 도움이 되고, 추론 단계에서는 제44조의 국외 이전을 피할 수 있습니다. 그것만으로 준수가 되는 것은 아닙니다.',
          '최소 하드웨어: 12 GB VRAM GPU(RTX 3080, RTX 4070 Ti 또는 동급) — Ollama를 통해 Qwen3 14B를 Q4_K_M으로 실행',
          '핵심 격리 조치: Ollama 포트 11434를 LAN 전용으로 방화벽 설정, Ollama 클라우드 기능 끄기, 격리된 네트워크 세그먼트에서 실행',
          '제30조 처리 기록: 모델 버전, 양자화 수준, 세션 타임스탬프, 프롬프트의 SHA-256 해시를 기록 — PII 내용 자체는 절대 기록 금지',
          '운영 전에 법적 근거, 접근 권한, 보존 기간을 DPO와 확인하십시오. 기술 구성만으로는 준수를 입증할 수 없습니다.',
        ],
      },
      gdprCase: {
        id: 'gdpr-case',
        title: '로컬 배포가 GDPR 대응에 도움이 되는 이유',
        content: [
          '<strong>AI 사용과 가장 직접적으로 관련된 세 가지 GDPR 조항은 제44조(국제 데이터 이전), 제25조(설계 단계의 개인정보 보호), 제5조 제1항 (f)호(무결성 및 기밀성)입니다. 모델을 자체 하드웨어에서 실행하면 프롬프트가 네트워크를 벗어날 필요가 없으므로 세 조항 모두에 도움이 됩니다. 다만 그것만으로 요건이 충족되지는 않습니다.</strong>',
          '제44조는 클라우드 AI에서 충족하기 가장 까다로운 조항입니다. 개인 데이터가 포함된 모든 프롬프트를 OpenAI, Anthropic 또는 Alibaba Cloud로 전송하려면 최소한 표준 계약 조항(SCC), 대부분의 경우 이전 영향 평가(TIA)까지 포함한 이전의 법적 근거가 필요합니다. 추론이 로컬에서 이루어지면 제44조의 이전 자체가 발생하지 않으며, 처리의 법적 근거 등 다른 GDPR 의무는 그대로 적용됩니다.',
          '제25조는 처리가 개인 데이터 보호를 근본적인 설계 원칙으로 삼아야 한다고 요구합니다. 로컬 모델은 프롬프트가 기본적으로 자체 기기에 남으므로 이에 도움이 됩니다. 그래도 접근 통제, 보존 규칙, 문서화는 필요합니다. 이 가이드는 일반 정보이며 법률 자문이 아닙니다. 개별 사안은 DPO 또는 변호사에게 검토를 받으십시오.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen을 로컬에서 실행하면 추론이 자체 하드웨어에 머물러 GDPR 제25조와 제5조 제1항 (f)호 대응에 도움이 되고 그 단계에서는 제44조 이전을 피할 수 있지만, 그것만으로 준수가 되는 것은 아닙니다.' },
          { type: 'plain-terms', text: 'GDPR은 개인 데이터의 국외 전송에 엄격한 규정을 적용합니다. 로컬 AI 모델은 프롬프트를 자체 기기에 보관할 수 있어 모델 자체는 국외 이전을 일으키지 않습니다. 백업, 클라우드 기능, 다른 도구는 별도로 확인해야 합니다.' },
        ],
      },
      hardware: {
        id: 'hardware',
        title: '조직 규모별 하드웨어 요건',
        content: [
          '<strong>단독 DPO 또는 법무 운영 분석가의 경우: 12 GB VRAM GPU로 Qwen3 14B Q4_K_M을 실용적인 속도로 실행할 수 있습니다. 5~10명이 중앙 서버를 공유하는 팀의 경우: 24 GB VRAM(RTX 3090 또는 RTX 4090)으로 여러 동시 요청을 처리할 수 있습니다.</strong> 기업의 대규모 멀티 유저 배포는 멀티 GPU 구성이 필요하며, 본 가이드의 범위를 벗어납니다.',
          '최소 실행 가능 구성: RTX 3080, RTX 4070 Ti, 또는 12 GB VRAM의 모든 GPU. 공유 워크스테이션 GPU보다 전용 GPU를 권장합니다. 추론만을 위한 GPU가 필요하며, 게이밍과 LLM 작업 부하를 번갈아 처리하는 GPU는 적합하지 않습니다. Ollama를 통한 CPU 폴백도 가능하지만 속도가 훨씬 느려집니다.',
        ],
        columns: ['팀 규모', '권장 GPU', '모델'],
        rows: [
          { '팀 규모': '1인 사용자', '권장 GPU': 'RTX 3080 (12 GB)', '모델': 'Qwen3 14B Q4' },
          { '팀 규모': '2~5인 사용자 (대기열)', '권장 GPU': 'RTX 4070 Ti (12 GB)', '모델': 'Qwen3 14B Q4' },
          { '팀 규모': '5~10인 사용자 (공유)', '권장 GPU': 'RTX 3090 / 4090 (24 GB)', '모델': 'Qwen3 14B Q5' },
        ],
      },
      ollamaInstall: {
        id: 'ollama-install',
        title: 'Ollama 설치 — 단계별 안내',
        content: [
          '<strong>Linux, macOS, 또는 Windows에 Ollama를 설치합니다. HTTPS를 통해 Qwen3 14B를 한 번 다운로드합니다. 이후 추론은 완전히 오프라인으로 실행됩니다.</strong>',
        ],
        numberedItems: [
          {
            title: 'Ollama 설치',
            whyItMatters: 'Linux에서의 한 줄 설치 명령: <code>curl -fsSL https://ollama.com/install.sh | sh</code>. macOS: ollama.com에서 .app 파일을 다운로드합니다. Windows: .exe 설치 프로그램을 다운로드합니다. 확인: <code>ollama --version</code>을 실행하여 버전 번호가 출력되는지 확인합니다.',
          },
          {
            title: '모델 다운로드 (최초 1회 HTTPS 다운로드)',
            whyItMatters: '<code>ollama pull qwen3:14b</code>를 실행합니다. Ollama 모델 라이브러리에서 HTTPS를 통해 약 9 GB를 다운로드합니다. 이것이 외부 네트워크 접근이 필요한 유일한 단계입니다. 에어갭(air-gapped) 환경의 경우: 네트워크가 연결된 기기에서 다운로드하고, USB를 통해 GGUF 파일을 전송한 뒤, <code>FROM /path/to/file.gguf</code> 줄이 있는 Modelfile을 만든 뒤 <code>ollama create qwen3-local -f Modelfile</code>을 실행합니다.',
          },
          {
            title: '클라우드 기능 끄기',
            whyItMatters: 'Ollama에는 두 가지 설정이 있습니다. Ollama 서비스에 <code>OLLAMA_NO_CLOUD=1</code>을 지정하거나 <code>~/.ollama/server.json</code>에 <code>{"disable_ollama_cloud": true}</code>를 추가합니다. Ollama를 다시 시작하고 로그에서 "Ollama cloud disabled: true"를 확인합니다. 모델 다운로드와 업데이트 확인은 여전히 연결할 수 있으므로, 외부 통신이 허용되지 않으면 방화벽에서 차단하십시오.',
          },
          {
            title: '추론 테스트',
            whyItMatters: '<code>ollama run qwen3:14b</code>를 실행하고 프롬프트를 입력합니다. 응답이 로컬에서 생성되는지 확인합니다. 추론 중 외부 연결이 발생하지 않는지 <code>ss -tnp | grep ollama</code>(Linux) 또는 Wireshark로 검증합니다.',
          },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama pull qwen3:14b\nollama run qwen3:14b',
      },
      networkIsolation: {
        id: 'network-isolation',
        title: '네트워크 격리',
        content: [
          '<strong>Ollama는 기본적으로 포트 11434에서 HTTP API를 제공합니다. 이 포트는 LAN 전용으로 제한되어야 하며, 인터넷에 절대 노출되어서는 안 됩니다. 로컬 모델 추론에는 외부 연결이 필요하지 않지만, 모델 다운로드, 업데이트 확인, 클라우드 기능은 연결할 수 있으므로 사용 중인 기기에서 확인하십시오.</strong>',
          'Linux에서 UFW 사용 시: <code>ufw allow from 192.168.0.0/16 to any port 11434</code>에 이어 <code>ufw deny 11434</code>를 실행합니다. 이렇게 하면 LAN 클라이언트는 허용하고 모든 외부 접근을 차단합니다. 단일 사용자 로컬 환경의 경우, 환경 변수 <code>OLLAMA_HOST=127.0.0.1 ollama serve</code>를 설정하여 Ollama를 localhost에만 바인딩합니다.',
          '추가 강화 조치: 비루트(non-root) 시스템 사용자로 Ollama를 실행하고, 모델 디렉터리를 해당 사용자로 제한하며, 추론 세션 중 <code>conntrack -L | grep ESTABLISHED</code>를 통해 외부 호출이 없음을 확인하는 월별 외부 연결 감사를 수행합니다.',
        ],
        callouts: [
          {
            type: 'important',
            text: 'Open WebUI 또는 Ollama용 브라우저 접근 가능한 프론트엔드를 사용하는 경우, 해당 프론트엔드도 LAN 전용으로 제한해야 합니다. 프론트엔드가 공개적으로 접근 가능한 상태라면 Ollama API를 격리하는 것만으로는 충분하지 않습니다.',
          },
        ],
      },
      diskEncryption: {
        id: 'disk-encryption',
        title: '디스크 암호화 — GDPR 제5조 제1항 (f)호',
        content: [
          '<strong>GDPR 제5조 제1항 (f)호는 개인 데이터가 무단 접근에 대한 보호를 포함한 적절한 보안 조치와 함께 처리되어야 한다고 규정합니다. 전체 디스크 암호화를 통해 하드웨어 자산을 분실하거나 도난당하더라도 모델 파일 및 기록된 데이터에 접근할 수 없도록 보장합니다.</strong>',
          'Linux: LUKS2와 dm-crypt가 표준입니다. OS 설치 시점에 활성화하면 가장 광범위한 보호가 적용됩니다. 기존 시스템의 경우: <code>cryptsetup</code>으로 특정 파티션을 암호화할 수 있습니다. macOS: FileVault가 내장되어 있습니다. 시스템 설정 → 개인정보 보호 및 보안 → FileVault에서 활성화합니다. Windows: Pro/Enterprise 에디션에서 BitLocker를 사용합니다.',
          'OS 드라이브뿐만 아니라 모델 파일이나 세션 로그를 저장하는 모든 외부 드라이브도 암호화합니다. Qwen 모델 가중치 자체에는 개인 데이터가 포함되지 않지만, 세션 로그나 파인튜닝된 모델은 개인 데이터를 포함할 가능성이 있는 것으로 취급해야 합니다.',
        ],
      },
      article30: {
        id: 'article-30',
        title: '제30조 감사 기록 — 기록 항목 및 방법',
        content: [
          '<strong>GDPR 제30조는 조직이 개인 데이터와 관련된 처리 활동의 기록을 유지할 것을 요구합니다. LLM 배포의 경우, 이는 처리의 목적, 처리되는 데이터의 범주, 기술적·조직적 조치, 보존 기간을 문서화하는 것을 의미합니다.</strong>',
          '추론 세션별 기록 항목: (1) 모델명 및 버전(예: qwen3:14b), (2) 양자화 수준(Q4_K_M), (3) 세션 타임스탬프(ISO 8601), (4) 입력 프롬프트의 SHA-256 해시 — 원시 텍스트가 아닌 해시만 기록. 해시를 통해 PII를 보존하지 않고도 일관성을 증명할 수 있습니다. (5) 해당하는 경우 사용자 식별자(가명 처리).',
          '기록하지 말아야 할 항목: 원시 프롬프트 텍스트, 원시 응답 텍스트, 응답에서 추출한 모든 개인 식별 정보. 해시의 목적은 새로운 개인 데이터 보존 문제를 만들지 않고 변조 방지 기록을 생성하는 것입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Python에서 한 줄로 프롬프트 해시 생성: <code>import hashlib; hashlib.sha256(prompt.encode()).hexdigest()</code>. 원본 프롬프트 대신 이 값을 세션 메타데이터와 함께 저장합니다.',
          },
        ],
      },
      dpaDoc: {
        id: 'dpa-docs',
        title: 'DPA 또는 내부 감사에 제출할 문서',
        content: [
          '<strong>개인정보 보호 감독기관(DPA)이 LLM 배포를 감사할 경우, 네 가지 문서가 좋은 출발점입니다: (1) 제30조 처리 등록부 항목, (2) 데이터 흐름을 보여주는 기술 아키텍처 다이어그램, (3) 디스크 암호화 증거, (4) 외부 추론 트래픽 부재를 보여주는 네트워크 모니터링 로그.</strong>',
          '로컬 LLM의 제30조 항목: 컨트롤러 신원, 처리 목적(예: "법률 문서 요약"), 개인 데이터의 범주(예: "계약 당사자 이름, 재무 조건"), 기술적 조치(로컬 모델, 전체 디스크 암호화, LAN 전용 접근), 세션 로그 보존 기간(통상 해시만 30~90일).',
          '아키텍처 다이어그램은 DPA에 제출하는 가장 중요한 문서입니다. 사용자 → Ollama API(LAN 전용) → 모델 추론 → 응답의 흐름을 보여주고 "외부 인터넷 연결 없음"이라는 명시적인 주석이 달린 단일 페이지 다이어그램으로 추론 단계에 제44조 이전이 없는 이유를 설명하는 데 도움이 됩니다.',
        ],
        faqs: [
          {
            q: '로컬 LLM에 데이터 보호 영향 평가(DPIA)가 필요합니까?',
            a: '경우에 따라 필요할 수 있습니다. DPIA는 처리가 개인에게 높은 위험을 초래할 가능성이 있는 경우, 예를 들어 의료 기록, 직원 성과 데이터 또는 대규모 법률 문서를 처리하는 경우에 요구됩니다. 트리거는 AI 도구 자체가 아니라 "체계적이고 대규모" 기준입니다. 계약서 검토를 위해 Qwen3 14B를 사용하는 단독 분석가는 DPIA 의무를 발생시키지 않을 가능성이 높습니다. 하루에 수백 건의 환자 기록을 처리하는 의료 기관은 DPIA가 필요할 가능성이 높습니다.',
          },
          {
            q: 'GDPR 준수 접근을 위해 Ollama와 함께 Open WebUI를 사용할 수 있습니까?',
            a: '가능합니다. Open WebUI도 LAN으로 제한된 경우에 한합니다. Open WebUI를 Ollama와 동일한 격리된 네트워크에서 실행하고, 내부 인터페이스에만 포트를 바인딩하며, 인증을 활성화합니다. Open WebUI는 사용자 계정을 지원하므로 제30조 요건에 매핑되는 사용자 수준 감사 추적도 확보할 수 있습니다. 이는 보안 조치에 도움이 되지만, 그것만으로 배포가 GDPR을 준수하게 되는 것은 아닙니다.',
          },
          {
            q: '유럽 언어로 된 법률 및 인사 텍스트에 가장 적합한 Qwen 모델 변형은 무엇입니까?',
            a: 'Qwen3 14B Q4_K_M이 권장 기준입니다. 독일어, 프랑스어, 이탈리아어, 스페인어, 영어 전반에서 14B 티어의 강력한 성능을 발휘합니다. 코드가 포함된 법률 워크플로우(예: 임베디드 코드 조항이나 구조화 데이터가 포함된 계약서 처리)의 경우 Qwen2.5-Coder 14B Q4_K_M을 사용합니다. 6~8 GB VRAM으로 제한된 조직에서는 Qwen3 8B가 다국어 텍스트에서 우수한 성능을 발휘합니다.',
          },
          {
            q: 'Ollama와 데이터 처리 계약(DPA)을 체결해야 합니까?',
            a: '순수한 로컬 추론이라면 대개 필요하지 않습니다. 모델이 자체 하드웨어에서 실행되어 Ollama 회사가 프롬프트를 받지 않기 때문입니다. 클라우드 모델이나 다른 호스팅 서비스를 사용하면 달라집니다. DPO에게 확인하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        items: [
          '[LLM 제공업체 GDPR 위험 비교 2026](/ko/local-llms/gdpr-llm-risk-comparison-2026) -- GDPR risk comparison for LLM providers',
          '[Qwen 로컬 배포 가이드 2026](/ko/local-llms/qwen-local-deployment-guide-2026) -- Qwen local deployment guide',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- how to install Ollama',
          '[로컬 LLM을 이용한 기업 컴플라이언스](/ko/local-llms/enterprise-compliance-local-llms) -- enterprise compliance with local LLMs',
          '[에어갭 온프레미스 로컬 LLM 설정](/ko/local-llms/on-prem-air-gapped-local-llm) -- air-gapped local LLM setup',
        ],
        title: '관련 읽을거리',
      },
    },
  },
}
