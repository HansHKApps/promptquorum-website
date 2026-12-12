import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-en.webp',
    title: "SGLang vs vLLM for Local Serving (2026): Which One?",
    seoTitle: "SGLang vs vLLM for Local Serving (2026): Which One?",
    metaDescription: "SGLang vs vLLM 2026: both cache shared prompt prefixes and support structured output. What differs, what SGLang 1.0 changed, and which one you should use.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Developers choosing a local model-serving framework for production or high-throughput workloads',
    affiliateDisclosure: true,
    affiliatePage: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Start with vLLM for most local serving setups; try SGLang when your traffic repeats long prompt prefixes, as in agent loops and multi-turn chat.</strong> The gap is smaller than it is often described: both engines reuse shared prefixes by default and both support structured output, so the reliable way to choose is to benchmark both on your own model and traffic. Neither is meant for a single user chatting with one model on a desktop.",
    quickAnswerTop: {
      en: {
        question: 'Should you use SGLang or vLLM for local model serving?',
        answer: "Use vLLM as the default: its project lists support for more than 200 model architectures and it has a wide ecosystem. Test SGLang if your requests share long prefixes (agents, multi-turn chat). Both cache shared prefixes automatically and both offer structured output, so measure on your own workload before switching.",
        bullets: ["vLLM: 200+ model architectures per the project, sensible default","SGLang: built around the RadixAttention prefix tree, worth testing for agent traffic","Both are serving engines for concurrent requests, not single-user desktop chat"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: "How Their Prefix Caching Differs", anchor: '#how-they-differ' },
      { label: 'Side-by-Side Comparison', anchor: '#comparison-table' },
      { label: 'Decision Guide', anchor: '#decision-guide' },
      { label: 'Choosing Based on Your Workload', anchor: '#when-to-choose' },
      { label: 'Hardware Reality Check', anchor: '#hardware-check' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM is the usual default: its project lists more than 200 supported model architectures and many integrations",
          "Both engines cache shared prompt prefixes automatically: vLLM hashes KV-cache blocks, SGLang keeps them in a radix tree (RadixAttention)",
          'Both are throughput-oriented serving engines for concurrent requests on a GPU, not tools for single-user local chat',
          "Pick by testing your own traffic: try SGLang for long shared prefixes and agent loops, stay with vLLM for broad model coverage",
          'Both expose OpenAI-compatible APIs, so switching later is usually just a base-URL change',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "vLLM is the sensible default for local serving; SGLang is worth testing when requests share long prompt prefixes." },
          { type: 'plain-terms', text: "In plain terms: both serve one model to many requests at once, and both skip recomputing text that requests have in common. They differ in how they organise that cache and in their ecosystems." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "How Their Prefix Caching Differs",
        content: [
          "<strong>Both engines avoid recomputing shared context; they organise the cache differently.</strong> vLLM's PagedAttention manages KV-cache memory in pages, much like an operating system manages virtual memory. Its [automatic prefix caching](https://docs.vllm.ai/en/latest/design/prefix_caching.html) hashes each block of tokens and reuses matching blocks, and it is enabled by default.",
          "SGLang stores cached prefixes in a radix tree, called RadixAttention. When several requests start with the same system prompt or the same earlier conversation turns, the matching branch is reused. When the cache is full, the least recently used prefixes are evicted by default, and other eviction policies can be selected.",
          "For unrelated requests with nothing in common, neither cache helps. Which engine is faster then depends on the model, the GPU, the settings and the version, so measure it yourself.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Side-by-Side Comparison',
        content: [
          'Both are actively maintained, production-grade serving engines — the differences below are about where each design puts its weight, not about one being unfinished.',
        "Current releases: [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (December 8, 2026) and [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (December 4, 2026). SGLang 1.0 is the first 1.x release: it removes options deprecated in the 0.5 series, and admin routes now need their own key, so check your launch commands before upgrading.",
        ],
        columns: ['Feature', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'Feature': "Prefix cache", 'vLLM': "Hashed KV blocks, on by default", 'SGLang': "Radix tree (RadixAttention)" },
          { 'Feature': "Worth picking for", 'vLLM': "Broad model coverage", 'SGLang': "Long shared prefixes, agents" },
          { 'Feature': "Model support", 'vLLM': "200+ architectures (project)", 'SGLang': "See the SGLang Cookbook" },
          { 'Feature': "Structured output", 'vLLM': "XGrammar or guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { 'Feature': "Latest release", 'vLLM': "0.35.0 (Dec 8, 2026)", 'SGLang': "1.0.0 (Dec 4, 2026)" },
          { 'Feature': "Multi-GPU (tensor parallel)", 'vLLM': "Yes", 'SGLang': "Yes" },
          { 'Feature': 'OpenAI-compatible API', 'vLLM': 'Yes', 'SGLang': 'Yes' },
          { 'Feature': 'Ideal for single-user chat', 'vLLM': 'No', 'SGLang': 'No' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'Decision Guide: Which Should You Use?',
        content: [
          'Still unsure? Start with vLLM — both expose OpenAI-compatible APIs, so switching later is usually just a base-URL change.',
        ],
        columns: ['Your workload', 'Recommended engine'],
        rows: [
          { 'Your workload': 'Broad model support, mostly unique prompts', 'Recommended engine': 'vLLM' },
          { 'Your workload': 'Multi-turn chat, long shared system prompts', 'Recommended engine': 'SGLang' },
          { 'Your workload': "Heavy structured output (JSON, function calls)", 'Recommended engine': "Either: test both" },
          { 'Your workload': 'Maximum throughput on independent batch jobs', 'Recommended engine': "Either: test both" },
          { 'Your workload': 'Single-user personal chat on desktop/laptop', 'Recommended engine': 'Neither — use Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'Choosing Based on Your Workload',
        items: [
          "**Choose vLLM if:** you need broad model architecture support, or your workload is mostly single-shot requests without much shared context.",
          "**Choose SGLang if:** your traffic is dominated by multi-turn conversations or agent loops that resend long context, and your own benchmark shows it ahead on your model and GPU.",
          '**Neither, if:** you\'re running a single model for personal, single-user use on a desktop or laptop — both engines are built for concurrent-request throughput and carry setup overhead that isn\'t worth it for that case. A frontend like Ollama or LM Studio is the better fit there.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Hardware Reality Check',
        content: [
          'Both engines shine on real GPUs with enough VRAM for concurrent requests. For serious local serving of larger models at useful concurrency, you generally want a GPU in a high-VRAM tier (24GB or more) — lower-VRAM cards work for lighter concurrent loads or smaller models, but you will hit memory limits faster.',
        ],
        callouts: [
          { type: 'note', text: 'GPU pricing has been unusually volatile, and high-VRAM cards in particular have moved a long way from their launch prices — check the price at the retailer rather than trusting a fixed figure here.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM GPU (24GB+)',
            productCategory: 'gpu',
            label: 'Check 24GB+ VRAM GPU prices on Amazon',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I switch between SGLang and vLLM without changing my application code?',
            a: 'Mostly yes — both expose an OpenAI-compatible API, so an application built against that interface can usually switch backends with only a base-URL change. Framework-specific features (e.g., SGLang\'s structured-generation extensions) won\'t carry over automatically.',
          },
          {
            q: 'Does SGLang\'s prefix caching help if every request is completely different?',
            a: "No. A prefix cache only helps when requests share their beginning. That applies to SGLang and to vLLM alike. With completely different requests, compare the two on raw speed with your own model.",
          },
          {
            q: 'Which framework has better multi-GPU support?',
            a: "Both support tensor parallelism across several GPUs for models too large for one card. The supported parallelism strategies differ by model and release, so check each project's documentation for your model.",
          },
          {
            q: 'Do I need a serving framework at all for local use?',
            a: 'Only if you\'re serving concurrent requests at meaningful scale. For single-user local chat, a simpler tool like Ollama or LM Studio is easier to set up and sufficient — serving frameworks like vLLM and SGLang add real value once you have multiple simultaneous users or an application making concurrent API calls.',
          },
          {
            q: 'Is one engine clearly faster than the other?',
            a: "There is no fixed winner. Speed depends on the model, GPU, request pattern and engine version, and both projects ship frequent performance changes. Benchmark both with your own prompts before deciding.",
          },
        {"q":"Does vLLM have prefix caching too?","a":"Yes. vLLM's <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>automatic prefix caching</a> is enabled by default. It matches blocks of tokens by hash, while SGLang uses a radix tree. Prefix caching is therefore not a reason on its own to pick SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- how these serving options compare to a simpler local-first frontend',
          '[Best Local LLM Benchmarking Tools](/prompt-bites/best-local-llm-benchmarking-tool) -- measuring throughput and latency on your own hardware',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-de.webp',
    title: "SGLang vs. vLLM für lokales Serving (2026): Was passt?",
    seoTitle: "SGLang vs. vLLM für lokales Serving (2026): Was passt?",
    metaDescription: "SGLang vs. vLLM 2026: Beide cachen gemeinsame Prompt-Präfixe und können strukturierte Ausgaben. Was sich unterscheidet, was neu ist und was zu wem passt.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Entwickler, die ein lokales Model-Serving-Framework für Produktions- oder Hochdurchsatz-Workloads auswählen',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Beginnen Sie bei den meisten lokalen Serving-Setups mit vLLM; testen Sie SGLang, wenn sich in Ihren Anfragen lange Prompt-Präfixe wiederholen, etwa bei Agenten-Schleifen und Mehrfachdialogen.</strong> Der Abstand ist kleiner als oft dargestellt: Beide Engines nutzen gemeinsame Präfixe standardmäßig wieder und beide unterstützen strukturierte Ausgaben. Verlässlich entscheiden Sie deshalb mit einem Benchmark auf Ihrem eigenen Modell und Traffic. Für eine einzelne Person, die auf dem Desktop mit einem Modell chattet, ist keine der beiden gedacht.",
    quickAnswerTop: {
      de: {
        question: 'Sollten Sie SGLang oder vLLM für lokales Model-Serving verwenden?',
        answer: "Nehmen Sie vLLM als Standard: Laut Projekt werden über 200 Modellarchitekturen unterstützt, und das Ökosystem ist breit. Testen Sie SGLang, wenn Ihre Anfragen lange Präfixe teilen (Agenten, Mehrfachdialoge). Beide cachen gemeinsame Präfixe automatisch und beide bieten strukturierte Ausgaben, messen Sie also vor einem Wechsel mit Ihrem eigenen Workload.",
        bullets: ["vLLM: laut Projekt über 200 Modellarchitekturen, sinnvoller Standard","SGLang: um den Präfixbaum RadixAttention gebaut, bei Agenten-Traffic einen Test wert","Beide sind Serving-Engines für parallele Anfragen, nicht für den Einzelnutzer-Chat am Desktop"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Das Wichtigste in Kürze', anchor: '#key-takeaways' },
      { label: "Wie sich das Prefix-Caching unterscheidet", anchor: '#how-they-differ' },
      { label: 'Direkter Vergleich', anchor: '#comparison-table' },
      { label: 'Entscheidungshilfe', anchor: '#decision-guide' },
      { label: 'Die Wahl anhand Ihres Workloads treffen', anchor: '#when-to-choose' },
      { label: 'Hardware-Realitätscheck', anchor: '#hardware-check' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM ist die übliche Standardwahl: Das Projekt nennt über 200 unterstützte Modellarchitekturen und viele Integrationen",
          "Beide Engines cachen gemeinsame Prompt-Präfixe automatisch: vLLM hasht KV-Cache-Blöcke, SGLang verwaltet sie in einem Radixbaum (RadixAttention)",
          'Beide sind durchsatzorientierte Serving-Engines für gleichzeitige Anfragen auf einer GPU, keine Werkzeuge für lokalen Einzelnutzer-Chat',
          "Entscheiden Sie per Test mit eigenem Traffic: SGLang bei langen gemeinsamen Präfixen und Agenten-Schleifen ausprobieren, für breite Modellabdeckung bei vLLM bleiben",
          'Beide bieten OpenAI-kompatible APIs — ein späterer Wechsel ist meist nur eine Änderung der Basis-URL',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "vLLM ist der sinnvolle Standard für lokales Serving; SGLang lohnt einen Test, wenn Anfragen lange Prompt-Präfixe teilen." },
          { type: 'plain-terms', text: "Einfach gesagt: Beide stellen ein Modell für viele Anfragen gleichzeitig bereit, und beide rechnen gemeinsamen Text nicht neu. Sie unterscheiden sich darin, wie sie diesen Cache organisieren, und im Ökosystem." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "Wie sich das Prefix-Caching unterscheidet",
        content: [
          "<strong>Beide Engines vermeiden es, gemeinsamen Kontext neu zu berechnen, organisieren den Cache aber unterschiedlich.</strong> PagedAttention verwaltet bei vLLM den KV-Cache-Speicher seitenweise, ähnlich wie ein Betriebssystem den virtuellen Speicher. Das [automatische Prefix-Caching](https://docs.vllm.ai/en/latest/design/prefix_caching.html) hasht jeden Token-Block, verwendet passende Blöcke wieder und ist standardmäßig aktiv.",
          "SGLang speichert gecachte Präfixe in einem Radixbaum namens RadixAttention. Beginnen mehrere Anfragen mit demselben Systemprompt oder denselben früheren Dialogrunden, wird der passende Zweig wiederverwendet. Ist der Cache voll, werden standardmäßig die am längsten ungenutzten Präfixe verdrängt; andere Verdrängungsstrategien sind wählbar.",
          "Bei Anfragen ohne Gemeinsamkeiten hilft keiner der beiden Caches. Welche Engine dann schneller ist, hängt von Modell, GPU, Einstellungen und Version ab, messen Sie es also selbst.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Direkter Vergleich',
        content: [
          'Beide sind aktiv gepflegte, produktionsreife Serving-Engines — die folgenden Unterschiede betreffen den Design-Schwerpunkt, nicht den Reifegrad.',
        "Aktuelle Versionen: [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (8. Dezember 2026) und [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (4. Dezember 2026). SGLang 1.0 ist die erste 1.x-Version: In der 0.5-Reihe als veraltet markierte Optionen sind entfernt, und Admin-Routen brauchen nun einen eigenen Schlüssel. Prüfen Sie vor dem Update Ihre Startbefehle.",
        ],
        columns: ['Merkmal', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'Merkmal': "Prefix-Cache", 'vLLM': "Gehashte KV-Blöcke, Standard an", 'SGLang': "Radixbaum (RadixAttention)" },
          { 'Merkmal': "Sinnvoll für", 'vLLM': "Breite Modellabdeckung", 'SGLang': "Lange gemeinsame Präfixe, Agenten" },
          { 'Merkmal': "Modellunterstützung", 'vLLM': "Über 200 Architekturen (Projekt)", 'SGLang': "Siehe SGLang Cookbook" },
          { 'Merkmal': "Strukturierte Ausgabe", 'vLLM': "XGrammar oder guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { 'Merkmal': "Neueste Version", 'vLLM': "0.35.0 (8.12.2026)", 'SGLang': "1.0.0 (4.12.2026)" },
          { 'Merkmal': "Multi-GPU (Tensor-parallel)", 'vLLM': "Ja", 'SGLang': "Ja" },
          { 'Merkmal': 'OpenAI-kompatible API', 'vLLM': 'Ja', 'SGLang': 'Ja' },
          { 'Merkmal': 'Für Einzelnutzer-Chat geeignet', 'vLLM': 'Nein', 'SGLang': 'Nein' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'Entscheidungshilfe: Welches sollten Sie verwenden?',
        content: [
          'Noch unsicher? Beginnen Sie mit vLLM — beide bieten OpenAI-kompatible APIs, ein späterer Wechsel ist meist nur eine Änderung der Basis-URL.',
        ],
        columns: ['Ihr Workload', 'Empfohlene Engine'],
        rows: [
          { 'Ihr Workload': 'Breite Modellunterstützung, meist einzigartige Prompts', 'Empfohlene Engine': 'vLLM' },
          { 'Ihr Workload': 'Mehrfachdialoge, lange gemeinsame Systemprompts', 'Empfohlene Engine': 'SGLang' },
          { 'Ihr Workload': "Viel strukturierte Ausgabe (JSON, Funktionsaufrufe)", 'Empfohlene Engine': "Beide: selbst testen" },
          { 'Ihr Workload': 'Maximaler Durchsatz bei unabhängigen Batch-Jobs', 'Empfohlene Engine': "Beide: selbst testen" },
          { 'Ihr Workload': 'Einzelnutzer-Chat auf Desktop/Laptop', 'Empfohlene Engine': 'Keins — Ollama/LM Studio nutzen' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'Die Wahl anhand Ihres Workloads treffen',
        items: [
          "**Wählen Sie vLLM, wenn:** Sie breite Unterstützung für Modellarchitekturen benötigen oder Ihr Workload überwiegend aus einmaligen Anfragen ohne nennenswerten gemeinsamen Kontext besteht.",
          "**Wählen Sie SGLang, wenn:** Ihr Traffic überwiegend aus Mehrfachdialogen oder Agenten-Schleifen besteht, die langen Kontext erneut senden, und Ihr eigener Benchmark SGLang auf Ihrem Modell und Ihrer GPU vorn sieht.",
          '**Keines von beiden, wenn:** Sie ein einzelnes Modell für den persönlichen Einzelnutzer-Gebrauch auf einem Desktop oder Laptop betreiben — beide Engines sind für gleichzeitigen Anfrage-Durchsatz gebaut und bringen einen Einrichtungsaufwand mit, der sich dafür nicht lohnt. Ein Frontend wie Ollama oder LM Studio passt dort besser.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Hardware-Realitätscheck',
        content: [
          'Beide Engines glänzen auf echten GPUs mit genügend VRAM für gleichzeitige Anfragen. Für ernsthaftes lokales Serving größerer Modelle bei sinnvoller Nebenläufigkeit brauchen Sie in der Regel eine GPU einer hohen VRAM-Stufe (24 GB oder mehr) — Karten mit weniger VRAM funktionieren für leichtere gleichzeitige Lasten oder kleinere Modelle, stoßen aber schneller an Speichergrenzen.',
        ],
        callouts: [
          { type: 'note', text: 'Die GPU-Preise waren zuletzt ungewöhnlich volatil, und gerade Karten mit viel VRAM haben sich weit von ihren Einführungspreisen entfernt — prüfen Sie den aktuellen Preis beim Händler, statt sich auf eine feste Zahl zu verlassen.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM-GPU (24GB+)',
            productCategory: 'gpu',
            label: 'Aktuelle Preise für GPUs mit 24GB+ VRAM auf Amazon prüfen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich zwischen SGLang und vLLM wechseln, ohne meinen Anwendungscode zu ändern?',
            a: 'Größtenteils ja — beide bieten eine OpenAI-kompatible API, sodass eine Anwendung, die gegen diese Schnittstelle gebaut wurde, in der Regel nur mit einer Änderung der Basis-URL das Backend wechseln kann. Framework-spezifische Funktionen (z. B. die strukturierten Generierungserweiterungen von SGLang) werden nicht automatisch übernommen.',
          },
          {
            q: 'Hilft das Prefix-Caching von SGLang, wenn jede Anfrage völlig unterschiedlich ist?',
            a: "Nein. Ein Prefix-Cache hilft nur, wenn Anfragen denselben Anfang haben. Das gilt für SGLang wie für vLLM. Bei völlig unterschiedlichen Anfragen vergleichen Sie die reine Geschwindigkeit mit Ihrem eigenen Modell.",
          },
          {
            q: 'Welches Framework hat die bessere Multi-GPU-Unterstützung?',
            a: "Beide unterstützen Tensor-Parallelismus über mehrere GPUs für Modelle, die nicht auf eine Karte passen. Die unterstützten Parallelisierungsstrategien unterscheiden sich je nach Modell und Version; prüfen Sie die Dokumentation für Ihr Modell.",
          },
          {
            q: 'Brauche ich für den lokalen Gebrauch überhaupt ein Serving-Framework?',
            a: 'Nur, wenn Sie gleichzeitige Anfragen in nennenswertem Umfang bedienen. Für lokalen Einzelnutzer-Chat ist ein einfacheres Werkzeug wie Ollama oder LM Studio leichter einzurichten und ausreichend — Serving-Frameworks wie vLLM und SGLang bieten echten Mehrwert, sobald Sie mehrere gleichzeitige Nutzer oder eine Anwendung mit parallelen API-Aufrufen haben.',
          },
          {
            q: 'Ist eine der beiden Engines klar schneller?',
            a: "Einen festen Sieger gibt es nicht. Das Tempo hängt von Modell, GPU, Anfragemuster und Engine-Version ab, und beide Projekte ändern ihre Performance häufig. Vergleichen Sie beide mit Ihren eigenen Prompts.",
          },
        {"q":"Hat vLLM auch Prefix-Caching?","a":"Ja. Das <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>automatische Prefix-Caching</a> von vLLM ist standardmäßig aktiv. Es erkennt Token-Blöcke per Hash, SGLang nutzt einen Radixbaum. Prefix-Caching allein ist deshalb kein Grund für SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Ollama vs. vLLM vs. TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- wie diese Serving-Optionen im Vergleich zu einem einfacheren lokalen Frontend abschneiden',
          '[Beste Tools zum Benchmarking lokaler LLMs](/prompt-bites/best-local-llm-benchmarking-tool) -- Durchsatz und Latenz auf eigener Hardware messen',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-fr.webp',
    title: "SGLang ou vLLM pour le serving en local (2026) ?",
    seoTitle: "SGLang ou vLLM pour le serving en local (2026) ?",
    metaDescription: "SGLang ou vLLM en 2026 : les deux mettent en cache les préfixes communs et gèrent la sortie structurée. Les vraies différences et lequel choisir.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Développeurs choisissant un framework de serving local de modèles pour la production ou des workloads à fort débit',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Commencez par vLLM dans la plupart des cas ; essayez SGLang si vos requêtes répètent de longs préfixes, comme les boucles d’agents ou les dialogues à plusieurs tours.</strong> L’écart est plus faible qu’on ne le dit souvent : les deux moteurs réutilisent les préfixes communs par défaut et gèrent la sortie structurée. Le moyen fiable de choisir est de les mesurer sur votre modèle et votre trafic. Aucun des deux ne vise un utilisateur seul sur son poste.",
    quickAnswerTop: {
      fr: {
        question: 'Faut-il utiliser SGLang ou vLLM pour le serving local de modèles ?',
        answer: "Prenez vLLM par défaut : le projet annonce plus de 200 architectures de modèles et son écosystème est large. Testez SGLang si vos requêtes partagent de longs préfixes (agents, dialogues). Les deux mettent ces préfixes en cache automatiquement et proposent la sortie structurée : mesurez sur votre charge avant de changer.",
        bullets: ["vLLM : plus de 200 architectures selon le projet, choix par défaut raisonnable","SGLang : construit autour de l’arbre RadixAttention, à tester pour le trafic d’agents","Deux moteurs de serving pour requêtes simultanées, pas pour le chat d’un seul utilisateur"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: "Ce qui distingue leur cache de préfixes", anchor: '#how-they-differ' },
      { label: 'Comparatif côte à côte', anchor: '#comparison-table' },
      { label: 'Guide de décision', anchor: '#decision-guide' },
      { label: 'Choisir selon votre workload', anchor: '#when-to-choose' },
      { label: 'Vérification matérielle', anchor: '#hardware-check' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM est le choix par défaut habituel : le projet annonce plus de 200 architectures prises en charge et de nombreuses intégrations",
          "Les deux moteurs mettent automatiquement en cache les préfixes communs : vLLM hache des blocs du cache KV, SGLang les range dans un arbre radix (RadixAttention)",
          'Les deux sont des moteurs de serving orientés débit pour requêtes concurrentes sur GPU, pas des outils pour le chat local mono-utilisateur',
          "Choisissez après test sur votre trafic : essayez SGLang pour les longs préfixes et les boucles d’agents, gardez vLLM pour la couverture de modèles",
          'Les deux exposent des API compatibles OpenAI — un changement ultérieur se limite généralement à modifier l’URL de base',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "vLLM est le choix raisonnable pour le serving local ; SGLang mérite un test quand les requêtes partagent de longs préfixes." },
          { type: 'plain-terms', text: "En clair : les deux servent un modèle à de nombreuses requêtes et évitent de recalculer le texte commun. La différence tient à l’organisation du cache et à l’écosystème." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "Ce qui distingue leur cache de préfixes",
        content: [
          "<strong>Les deux évitent de recalculer le contexte commun, mais organisent le cache différemment.</strong> PagedAttention, dans vLLM, gère la mémoire du cache KV par pages, comme la mémoire virtuelle d’un système d’exploitation. Son [cache de préfixes automatique](https://docs.vllm.ai/en/latest/design/prefix_caching.html) hache chaque bloc de tokens, réutilise les blocs identiques et est activé par défaut.",
          "SGLang range les préfixes en cache dans un arbre radix appelé RadixAttention. Quand plusieurs requêtes commencent par le même prompt système ou les mêmes tours précédents, la branche correspondante est réutilisée. Quand le cache est plein, les préfixes les moins récemment utilisés sont évincés par défaut ; d’autres politiques sont disponibles.",
          "Pour des requêtes sans rien de commun, aucun des deux caches n’aide. La vitesse dépend alors du modèle, du GPU, des réglages et de la version : mesurez-la vous-même.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparatif côte à côte',
        content: [
          'Les deux sont des moteurs de serving activement maintenus et de qualité production — les différences ci-dessous concernent l’accent mis par chaque conception, pas la maturité.',
        "Versions actuelles : [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (8 décembre 2026) et [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (4 décembre 2026). SGLang 1.0 est la première version 1.x : les options dépréciées de la série 0.5 sont supprimées et les routes d’administration exigent leur propre clé. Vérifiez vos commandes de lancement avant la mise à jour.",
        ],
        columns: ['Caractéristique', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'Caractéristique': "Cache de préfixes", 'vLLM': "Blocs KV hachés, activé", 'SGLang': "Arbre radix (RadixAttention)" },
          { 'Caractéristique': "À choisir pour", 'vLLM': "Large couverture de modèles", 'SGLang': "Longs préfixes, agents" },
          { 'Caractéristique': "Modèles pris en charge", 'vLLM': "200+ architectures (projet)", 'SGLang': "Voir le SGLang Cookbook" },
          { 'Caractéristique': "Sortie structurée", 'vLLM': "XGrammar ou guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { 'Caractéristique': "Dernière version", 'vLLM': "0.35.0 (8 déc. 2026)", 'SGLang': "1.0.0 (4 déc. 2026)" },
          { 'Caractéristique': "Multi-GPU (tensor parallel)", 'vLLM': "Oui", 'SGLang': "Oui" },
          { 'Caractéristique': 'API compatible OpenAI', 'vLLM': 'Oui', 'SGLang': 'Oui' },
          { 'Caractéristique': 'Idéal pour chat mono-utilisateur', 'vLLM': 'Non', 'SGLang': 'Non' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'Guide de décision : lequel choisir ?',
        content: [
          'Encore hésitant ? Commencez par vLLM — les deux exposent des API compatibles OpenAI, un changement ultérieur se limite généralement à modifier l’URL de base.',
        ],
        columns: ['Votre workload', 'Moteur recommandé'],
        rows: [
          { 'Votre workload': 'Large support de modèles, prompts surtout uniques', 'Moteur recommandé': 'vLLM' },
          { 'Votre workload': 'Chat multi-tours, longs prompts système partagés', 'Moteur recommandé': 'SGLang' },
          { 'Votre workload': "Beaucoup de sortie structurée (JSON, appels de fonctions)", 'Moteur recommandé': "L’un ou l’autre : testez" },
          { 'Votre workload': 'Débit maximal sur des jobs batch indépendants', 'Moteur recommandé': "L’un ou l’autre : testez" },
          { 'Votre workload': 'Chat mono-utilisateur sur poste de travail', 'Moteur recommandé': 'Aucun — utilisez Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'Choisir selon votre workload',
        items: [
          "**Choisissez vLLM si :** vous avez besoin d’une large prise en charge d’architectures, ou si votre charge se compose surtout de requêtes isolées avec peu de contexte commun.",
          "**Choisissez SGLang si :** votre trafic est dominé par des dialogues à plusieurs tours ou des boucles d’agents qui renvoient un long contexte, et si vos propres mesures le placent devant sur votre modèle et votre GPU.",
          '**Aucun des deux, si :** vous faites tourner un seul modèle pour un usage personnel mono-utilisateur sur un poste de travail ou un ordinateur portable — les deux moteurs sont conçus pour le débit de requêtes concurrentes et impliquent une surcharge de configuration qui n\'en vaut pas la peine dans ce cas. Une interface comme Ollama ou LM Studio convient mieux.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Vérification matérielle',
        content: [
          'Les deux moteurs excellent sur de vraies GPU disposant d’assez de VRAM pour des requêtes concurrentes. Pour un vrai serving local de modèles plus volumineux à une concurrence utile, il faut généralement une GPU d’un niveau de VRAM élevé (24 Go ou plus) — les cartes avec moins de VRAM conviennent pour des charges concurrentes plus légères ou des modèles plus petits, mais vous atteindrez les limites de mémoire plus vite.',
        ],
        callouts: [
          { type: 'note', text: 'Les prix des GPU ont été particulièrement volatils, et les cartes à forte VRAM se sont notamment beaucoup éloignées de leur prix de lancement — vérifiez le prix actuel chez le revendeur plutôt que de vous fier à un chiffre fixe.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=GPU+24GB+VRAM',
            productName: 'GPU haute VRAM (24 Go+)',
            productCategory: 'gpu',
            label: 'Vérifier les prix actuels des GPU 24 Go+ de VRAM sur Amazon',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je basculer entre SGLang et vLLM sans modifier le code de mon application ?',
            a: 'Le plus souvent, oui — les deux exposent une API compatible OpenAI, donc une application construite sur cette interface peut généralement changer de backend en modifiant simplement l\'URL de base. Les fonctionnalités spécifiques à un framework (par ex. les extensions de génération structurée de SGLang) ne seront pas reprises automatiquement.',
          },
          {
            q: 'Le cache de préfixe de SGLang aide-t-il si chaque requête est complètement différente ?',
            a: "Non. Un cache de préfixes n’aide que si les requêtes commencent de la même façon, avec SGLang comme avec vLLM. Pour des requêtes toutes différentes, comparez la vitesse brute sur votre modèle.",
          },
          {
            q: 'Quel framework offre le meilleur support multi-GPU ?',
            a: "Les deux gèrent le parallélisme de tenseurs sur plusieurs GPU pour les modèles trop grands pour une seule carte. Les stratégies disponibles varient selon le modèle et la version : consultez la documentation de chaque projet.",
          },
          {
            q: 'Ai-je vraiment besoin d\'un framework de serving pour un usage local ?',
            a: 'Seulement si vous servez des requêtes concurrentes à une échelle significative. Pour du chat local mono-utilisateur, un outil plus simple comme Ollama ou LM Studio est plus facile à mettre en place et suffisant — les frameworks de serving comme vLLM et SGLang apportent une réelle valeur ajoutée dès que vous avez plusieurs utilisateurs simultanés ou une application effectuant des appels API concurrents.',
          },
          {
            q: 'L’un des deux moteurs est-il clairement plus rapide ?',
            a: "Il n’y a pas de vainqueur fixe. La vitesse dépend du modèle, du GPU, du profil des requêtes et de la version, et les deux projets évoluent souvent. Mesurez les deux avec vos propres prompts.",
          },
        {"q":"vLLM a-t-il aussi un cache de préfixes ?","a":"Oui. Le <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>cache de préfixes automatique</a> de vLLM est activé par défaut. Il identifie les blocs de tokens par hachage, SGLang utilise un arbre radix. Ce cache ne suffit donc pas à justifier le choix de SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- comment ces options de serving se comparent à un frontend local plus simple',
          '[Meilleurs outils de benchmark pour LLM local](/prompt-bites/best-local-llm-benchmarking-tool) -- mesurer le débit et la latence sur votre propre matériel',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-ja.webp',
    title: "SGLangとvLLM、ローカル配信はどっち？(2026年)",
    seoTitle: "SGLangとvLLM、ローカル配信はどっち？(2026年)",
    metaDescription: "SGLangとvLLMを2026年の状況で比較。どちらも共通プレフィックスのキャッシュと構造化出力に対応します。実際の違いと選び方を解説します。",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: '本番環境や高スループットのワークロード向けにローカルモデルサービングフレームワークを選定する開発者',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>多くのローカル配信ではまずvLLMを使い、エージェントや複数ターン会話のように長いプロンプトの先頭が繰り返される場合はSGLangを試してください。</strong>両者の差はよく言われるほど大きくありません。どちらも共通プレフィックスの再利用が標準で有効で、構造化出力にも対応しています。自分のモデルとトラフィックで両方を計測して選ぶのが確実です。1人がデスクトップで1つのモデルと会話する用途には、どちらも向きません。",
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルサービングにはSGLangとvLLMのどちらを使うべきですか?',
        answer: "基本はvLLMです。プロジェクトは200以上のモデルアーキテクチャ対応を掲げ、周辺ツールも豊富です。長いプレフィックスを共有するリクエスト(エージェント、複数ターン会話)ならSGLangも試してください。どちらも自動キャッシュと構造化出力を備えるため、乗り換え前に自分の負荷で計測しましょう。",
        bullets: ["vLLM：プロジェクトによると200以上のアーキテクチャに対応。標準の選択肢","SGLang：RadixAttentionの木構造が中心。エージェント用途で試す価値あり","どちらも同時リクエスト向けの配信エンジンで、1人用のチャットには不向き"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '要点まとめ', anchor: '#key-takeaways' },
      { label: "プレフィックスキャッシュの違い", anchor: '#how-they-differ' },
      { label: '横並び比較', anchor: '#comparison-table' },
      { label: '選択ガイド', anchor: '#decision-guide' },
      { label: 'ワークロードに応じた選び方', anchor: '#when-to-choose' },
      { label: 'ハードウェアの現実', anchor: '#hardware-check' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "標準の選択はvLLMです。プロジェクトは200以上の対応アーキテクチャと多くの連携を掲げています",
          "どちらも共通プレフィックスを自動でキャッシュします。vLLMはKVキャッシュのブロックをハッシュ化し、SGLangは基数木(RadixAttention)で管理します",
          'どちらもGPU上で同時リクエストを処理するスループット重視のサービングエンジンであり、単一ユーザーのローカルチャット用ツールではありません',
          "自分のトラフィックで試して選びます。長い共通プレフィックスやエージェントならSGLang、幅広いモデル対応ならvLLMです",
          'どちらもOpenAI互換APIを公開しているため、後から切り替える場合も通常はベースURLの変更だけで済みます',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "ローカル配信の標準はvLLMで、長いプレフィックスを共有する場合はSGLangも試す価値があります。" },
          { type: 'plain-terms', text: "簡単に言うと、どちらも1つのモデルを多数のリクエストに同時に提供し、共通部分の再計算を省きます。違いはキャッシュの整理方法と周辺環境です。" },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "プレフィックスキャッシュの違い",
        content: [
          "<strong>どちらも共通する文脈の再計算を避けますが、キャッシュの整理方法が異なります。</strong>vLLMのPagedAttentionは、OSの仮想メモリのようにKVキャッシュをページ単位で管理します。[自動プレフィックスキャッシュ](https://docs.vllm.ai/en/latest/design/prefix_caching.html)はトークンのブロックをハッシュ化して一致するブロックを再利用し、標準で有効です。",
          "SGLangはキャッシュしたプレフィックスをRadixAttentionと呼ばれる基数木に保存します。複数のリクエストが同じシステムプロンプトや過去の会話で始まる場合、一致する枝を再利用します。キャッシュが満杯になると、標準では最も長く使われていないものから削除され、他の方式も選べます。",
          "共通部分のないリクエストでは、どちらのキャッシュも効きません。その場合の速さはモデル、GPU、設定、バージョンによるため、自分で計測してください。",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '横並び比較',
        content: [
          'どちらも活発にメンテナンスされている本番品質のサービングエンジンです。以下の違いは設計の重点の差であり、成熟度の差ではありません。',
        "現行リリースは[vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)(2026年12月8日)と[SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0)(2026年12月4日)です。SGLang 1.0は初の1.x系で、0.5系で非推奨になったオプションは削除され、管理用ルートには専用キーが必要になりました。更新前に起動コマンドを確認してください。",
        ],
        columns: ['項目', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { '項目': "プレフィックスキャッシュ", 'vLLM': "ハッシュ化KVブロック(標準で有効)", 'SGLang': "基数木(RadixAttention)" },
          { '項目': "向いている用途", 'vLLM': "幅広いモデル対応", 'SGLang': "長い共通プレフィックス、エージェント" },
          { '項目': "対応モデル", 'vLLM': "200以上(公式発表)", 'SGLang': "SGLang Cookbookを参照" },
          { '項目': "構造化出力", 'vLLM': "XGrammarまたはguidance", 'SGLang': "XGrammar、Outlines、llguidance" },
          { '項目': "最新リリース", 'vLLM': "0.35.0(2026/12/8)", 'SGLang': "1.0.0(2026/12/4)" },
          { '項目': "マルチGPU(テンソル並列)", 'vLLM': "対応", 'SGLang': "対応" },
          { '項目': 'OpenAI互換API', 'vLLM': 'あり', 'SGLang': 'あり' },
          { '項目': '単一ユーザーチャットへの適性', 'vLLM': 'なし', 'SGLang': 'なし' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: '選択ガイド：どちらを使うべきか？',
        content: [
          'まだ迷っていますか？まずはvLLMから始めてください。どちらもOpenAI互換APIを公開しているため、後から切り替える場合も通常はベースURLの変更だけで済みます。',
        ],
        columns: ['ワークロード', '推奨エンジン'],
        rows: [
          { 'ワークロード': '幅広いモデル対応、ほぼ一意なプロンプト', '推奨エンジン': 'vLLM' },
          { 'ワークロード': 'マルチターンチャット、長い共有システムプロンプト', '推奨エンジン': 'SGLang' },
          { 'ワークロード': "構造化出力が多い(JSON、関数呼び出し)", '推奨エンジン': "どちらも可：両方を試す" },
          { 'ワークロード': '独立したバッチジョブでの最大スループット', '推奨エンジン': "どちらも可：両方を試す" },
          { 'ワークロード': 'デスクトップ・ノートPCでの単一ユーザーチャット', '推奨エンジン': 'どちらでもない — Ollama/LM Studioを使用' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'ワークロードに応じた選び方',
        items: [
          "**vLLMを選ぶ場合：** 幅広いモデルアーキテクチャ対応が必要なときや、共通の文脈が少ない単発リクエストが中心のときです。",
          "**SGLangを選ぶ場合：** 長い文脈を毎回送り直す複数ターン会話やエージェントが中心で、自分のモデルとGPUでの計測でもSGLangが上回るときです。",
          '**どちらも選ばないべき場合:** デスクトップやノートPCで個人・単一ユーザー用に1つのモデルを動かすだけの場合。両エンジンとも同時リクエストのスループット向けに作られており、その用途には見合わないセットアップの手間がかかります。この場合はOllamaやLM Studioのようなフロントエンドの方が適しています。',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'ハードウェアの現実',
        content: [
          'どちらのエンジンも、同時リクエストに十分なVRAMを備えた実際のGPU上で真価を発揮します。より大きなモデルを実用的な同時実行数で本格的にローカルサービングするには、一般に高VRAM帯（24GB以上）のGPUが必要です。VRAMが少ないカードでも軽めの同時負荷や小型モデルには対応できますが、より早くメモリ上限に達します。',
        ],
        callouts: [
          { type: 'note', text: 'GPUの価格はここ最近きわめて変動が大きく、とくに大容量VRAMのカードは発売時の価格から大きく動いています。ここに書かれた固定の数字を鵜呑みにせず、販売サイトで現在の価格をご確認ください。' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM GPU (24GB+)',
            productCategory: 'gpu',
            label: 'Amazonで24GB以上のVRAMを搭載したGPUの現在価格を確認する',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'アプリケーションのコードを変更せずにSGLangとvLLMを切り替えられますか?',
            a: 'ほとんどの場合は可能です。どちらもOpenAI互換のAPIを公開しているため、このインターフェースに対して構築されたアプリケーションは、通常ベースURLの変更だけでバックエンドを切り替えられます。ただし、フレームワーク固有の機能(SGLangの構造化生成拡張など)は自動的には引き継がれません。',
          },
          {
            q: 'すべてのリクエストが完全に異なる場合、SGLangのプレフィックスキャッシュは役立ちますか?',
            a: "いいえ。プレフィックスキャッシュは、リクエストの先頭が共通のときだけ効きます。これはSGLangもvLLMも同じです。内容がまったく異なる場合は、自分のモデルで素の速度を比べてください。",
          },
          {
            q: 'マルチGPU対応が優れているのはどちらのフレームワークですか?',
            a: "どちらも、1枚に収まらないモデルを複数GPUに分けるテンソル並列に対応します。使える並列方式はモデルやバージョンで異なるため、各プロジェクトのドキュメントで確認してください。",
          },
          {
            q: 'ローカル利用でもサービングフレームワークは必要ですか?',
            a: '意味のある規模で同時リクエストをサービングする場合のみ必要です。単一ユーザーのローカルチャットであれば、OllamaやLM Studioのようなよりシンプルなツールの方が導入も簡単で十分です。vLLMやSGLangのようなサービングフレームワークは、複数の同時ユーザーや並行してAPIを呼び出すアプリケーションがある場合に本当の価値を発揮します。',
          },
          {
            q: 'どちらかのエンジンが明らかに高速ということはありますか？',
            a: "決まった勝者はありません。速度はモデル、GPU、リクエストの傾向、バージョンで変わり、両プロジェクトとも頻繁に性能を改善しています。自分のプロンプトで両方を計測してください。",
          },
        {"q":"vLLMにもプレフィックスキャッシュはありますか？","a":"あります。vLLMの<a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>自動プレフィックスキャッシュ</a>は標準で有効です。vLLMはハッシュでブロックを照合し、SGLangは基数木を使います。そのため、キャッシュの有無だけではSGLangを選ぶ理由になりません。"},
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- これらのサービング選択肢がよりシンプルなローカルフロントエンドとどう比較されるか',
          '[ローカルLLMベンチマークツールのおすすめ](/prompt-bites/best-local-llm-benchmarking-tool) -- 自分のハードウェアでスループットとレイテンシを測定する',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-zh.webp',
    title: "SGLang 与 vLLM：本地推理服务该选谁（2026）",
    seoTitle: "SGLang 与 vLLM：本地推理服务该选谁（2026）",
    metaDescription: "2026 年 SGLang 与 vLLM 对比：两者都能缓存共享的提示前缀，也都支持结构化输出。本文说明实际差异、最新版本变化以及该如何选择。",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: '为生产环境或高吞吐量工作负载选择本地模型服务框架的开发者',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>大多数本地部署先用 vLLM；如果请求反复携带很长的相同前缀（如智能体循环、多轮对话），再试 SGLang。</strong>两者的差距没有常说的那么大：它们都默认复用共享前缀，也都支持结构化输出，所以最可靠的办法是用自己的模型和流量实测。两者都不是为单人桌面聊天设计的。",
    quickAnswerTop: {
      zh: {
        question: '本地模型服务应该用SGLang还是vLLM?',
        answer: "默认选 vLLM：项目称支持 200 多种模型架构，生态也很广。如果请求共享很长的前缀（智能体、多轮对话），可以测试 SGLang。两者都自动缓存共享前缀并支持结构化输出，切换前请先用自己的负载测量。",
        bullets: ["vLLM：项目称支持 200+ 种模型架构，适合作为默认选择","SGLang：围绕 RadixAttention 前缀树设计，智能体流量值得一试","两者都是面向并发请求的服务引擎，不适合单用户桌面聊天"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '要点速览', anchor: '#key-takeaways' },
      { label: "两者的前缀缓存有何不同", anchor: '#how-they-differ' },
      { label: '并排对比', anchor: '#comparison-table' },
      { label: '选择指南', anchor: '#decision-guide' },
      { label: '根据工作负载做选择', anchor: '#when-to-choose' },
      { label: '硬件现实检查', anchor: '#hardware-check' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM 是常见的默认选择：项目称支持 200 多种模型架构，集成也很多",
          "两者都自动缓存共享的提示前缀：vLLM 对 KV 缓存块做哈希，SGLang 用基数树（RadixAttention）管理",
          '两者都是面向GPU上并发请求的吞吐量导向服务引擎,不是单用户本地聊天工具',
          "用自己的流量测试后再选：长共享前缀和智能体循环试 SGLang，需要广泛的模型支持就用 vLLM",
          '两者都提供兼容OpenAI的API，以后切换通常只需修改基础URL',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "本地部署默认用 vLLM；请求共享很长前缀时，值得测试 SGLang。" },
          { type: 'plain-terms', text: "简单说：两者都能让一个模型同时服务多个请求，并且都不会重复计算相同的文本。区别在于缓存的组织方式和生态。" },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "两者的前缀缓存有何不同",
        content: [
          "<strong>两个引擎都避免重复计算共享上下文，只是缓存的组织方式不同。</strong>vLLM 的 PagedAttention 像操作系统管理虚拟内存那样分页管理 KV 缓存。它的[自动前缀缓存](https://docs.vllm.ai/en/latest/design/prefix_caching.html)对每个 token 块做哈希并复用匹配的块，默认开启。",
          "SGLang 把缓存的前缀存放在称为 RadixAttention 的基数树中。当多个请求以相同的系统提示或相同的历史对话开头时，匹配的分支会被复用。缓存写满后默认淘汰最久未使用的前缀，也可以选择其他淘汰策略。",
          "如果请求之间毫无共同点，两种缓存都帮不上忙。此时谁更快取决于模型、GPU、设置和版本，需要自己实测。",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '并排对比',
        content: [
          '两者都是持续维护、生产级质量的服务引擎——下面的差异体现的是各自设计的侧重点，而不是成熟度的差距。',
        "当前版本：[vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)（2026 年 12 月 8 日）和 [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0)（2026 年 12 月 4 日）。SGLang 1.0 是首个 1.x 版本：0.5 系列中弃用的选项已移除，管理接口现在需要单独的密钥，升级前请检查启动命令。",
        ],
        columns: ['特性', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { '特性': "前缀缓存", 'vLLM': "哈希 KV 块，默认开启", 'SGLang': "基数树（RadixAttention）" },
          { '特性': "适合场景", 'vLLM': "广泛的模型支持", 'SGLang': "长共享前缀、智能体" },
          { '特性': "模型支持", 'vLLM': "200+ 种架构（项目称）", 'SGLang': "见 SGLang Cookbook" },
          { '特性': "结构化输出", 'vLLM': "XGrammar 或 guidance", 'SGLang': "XGrammar、Outlines、llguidance" },
          { '特性': "最新版本", 'vLLM': "0.35.0（2026-12-08）", 'SGLang': "1.0.0（2026-12-04）" },
          { '特性': "多 GPU（张量并行）", 'vLLM': "支持", 'SGLang': "支持" },
          { '特性': '兼容OpenAI的API', 'vLLM': '是', 'SGLang': '是' },
          { '特性': '适合单用户聊天', 'vLLM': '否', 'SGLang': '否' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: '选择指南：该用哪个？',
        content: [
          '还不确定？先从vLLM开始——两者都提供兼容OpenAI的API，以后切换通常只需修改基础URL。',
        ],
        columns: ['你的工作负载', '推荐引擎'],
        rows: [
          { '你的工作负载': '需要广泛模型支持，提示大多独特', '推荐引擎': 'vLLM' },
          { '你的工作负载': '多轮对话，长且共享的系统提示', '推荐引擎': 'SGLang' },
          { '你的工作负载': "大量结构化输出（JSON、函数调用）", '推荐引擎': "均可：两者都测试" },
          { '你的工作负载': '独立批处理任务追求最大吞吐量', '推荐引擎': "均可：两者都测试" },
          { '你的工作负载': '桌面/笔记本上的单用户个人聊天', '推荐引擎': '都不用——改用Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: '根据工作负载做选择',
        items: [
          "**选 vLLM 的情况：**需要广泛的模型架构支持，或者请求大多是共享上下文很少的单次请求。",
          "**选 SGLang 的情况：**流量以多轮对话或反复发送长上下文的智能体循环为主，并且你在自己的模型和 GPU 上实测它更快。",
          '**两者都不选的情况:** 你只是在桌面或笔记本电脑上为个人单用户使用运行一个模型——两个引擎都是为并发请求吞吐量设计的,带来的搭建成本在这种场景下并不划算。像Ollama或LM Studio这样的前端工具更适合这种情况。',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: '硬件现实检查',
        content: [
          '两个引擎都需要真正的GPU、并配备足够处理并发请求的显存才能发挥优势。要以有实用价值的并发度在本地认真服务更大的模型，通常需要高显存级别（24GB或更高）的GPU——显存较小的显卡也能应付较轻的并发负载或较小的模型，但会更快触及内存上限。',
        ],
        callouts: [
          { type: 'note', text: 'GPU价格近期波动异常剧烈，高显存型号尤其已远离发布时的定价——请以零售商网站上的当前价格为准，不要依赖此处的固定数字。' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM GPU (24GB+)',
            productCategory: 'gpu',
            label: '在Amazon上查看24GB以上显存GPU的当前价格',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我可以在不修改应用代码的情况下切换SGLang和vLLM吗?',
            a: '大多数情况下可以——两者都暴露了兼容OpenAI的API,因此基于该接口构建的应用通常只需修改基础URL即可切换后端。但框架特有的功能(例如SGLang的结构化生成扩展)不会自动迁移过去。',
          },
          {
            q: '如果每个请求都完全不同,SGLang的前缀缓存还有帮助吗?',
            a: "没有。前缀缓存只有在请求开头相同时才起作用，SGLang 和 vLLM 都是如此。如果请求完全不同，请用自己的模型比较两者的原始速度。",
          },
          {
            q: '哪个框架的多GPU支持更好?',
            a: "两者都支持跨多张 GPU 的张量并行，用来运行单卡放不下的模型。可用的并行策略因模型和版本而异，请查阅各项目针对你所用模型的文档。",
          },
          {
            q: '本地使用真的需要服务框架吗?',
            a: '只有在需要以有意义的规模处理并发请求时才需要。对于单用户本地聊天,像Ollama或LM Studio这样更简单的工具更容易搭建,也已经够用——只有当你有多个并发用户,或应用会发起并发API调用时,像vLLM和SGLang这样的服务框架才能带来真正的价值。',
          },
          {
            q: '两个引擎中有一个明显更快吗？',
            a: "没有固定的赢家。速度取决于模型、GPU、请求模式和引擎版本，两个项目的性能都在频繁变化。决定前请用自己的提示词测试两者。",
          },
        {"q":"vLLM 也有前缀缓存吗？","a":"有。vLLM 的<a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>自动前缀缓存</a>默认开启，它按哈希匹配 token 块，SGLang 则使用基数树。因此仅凭前缀缓存并不能成为选择 SGLang 的理由。"},
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- 这些服务方案与更简单的本地前端相比如何',
          '[最佳本地LLM基准测试工具](/prompt-bites/best-local-llm-benchmarking-tool) -- 在你自己的硬件上测量吞吐量和延迟',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-es.webp',
    title: "SGLang o vLLM para servir modelos en local (2026)",
    seoTitle: "SGLang o vLLM para servir modelos en local (2026)",
    metaDescription: "SGLang o vLLM en 2026: ambos guardan en caché los prefijos compartidos y admiten salida estructurada. Qué cambia de verdad y cuál te conviene elegir.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Desarrolladores que eligen un framework de serving local de modelos para producción o cargas de trabajo de alto rendimiento',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Empieza con vLLM en la mayoría de los casos; prueba SGLang si tus peticiones repiten prefijos largos, como en bucles de agentes o chats de varios turnos.</strong> La diferencia es menor de lo que suele decirse: ambos motores reutilizan los prefijos compartidos por defecto y ambos admiten salida estructurada. La forma fiable de elegir es medirlos con tu modelo y tu tráfico. Ninguno está pensado para una sola persona chateando en su equipo.",
    quickAnswerTop: {
      es: {
        question: '¿Debes usar SGLang o vLLM para el serving local de modelos?',
        answer: "Usa vLLM por defecto: el proyecto declara más de 200 arquitecturas de modelos y tiene un ecosistema amplio. Prueba SGLang si tus peticiones comparten prefijos largos (agentes, chats de varios turnos). Ambos los guardan en caché automáticamente y ofrecen salida estructurada, así que mide con tu carga antes de cambiar.",
        bullets: ["vLLM: más de 200 arquitecturas según el proyecto, buena opción por defecto","SGLang: construido sobre el árbol RadixAttention, merece una prueba con tráfico de agentes","Ambos son motores para peticiones simultáneas, no para el chat de un solo usuario"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: "En qué se diferencia su caché de prefijos", anchor: '#how-they-differ' },
      { label: 'Comparativa directa', anchor: '#comparison-table' },
      { label: 'Guía de decisión', anchor: '#decision-guide' },
      { label: 'Elegir según tu carga de trabajo', anchor: '#when-to-choose' },
      { label: 'Comprobación de hardware', anchor: '#hardware-check' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM es la opción habitual: el proyecto declara más de 200 arquitecturas compatibles y muchas integraciones",
          "Ambos motores guardan automáticamente los prefijos compartidos: vLLM aplica hash a bloques de la caché KV y SGLang los organiza en un árbol radix (RadixAttention)",
          'Ambos son motores de serving orientados al rendimiento para solicitudes concurrentes en una GPU, no herramientas para chat local de un solo usuario',
          "Elige probando con tu tráfico: SGLang para prefijos largos y bucles de agentes, vLLM para una cobertura amplia de modelos",
          'Ambos exponen API compatibles con OpenAI, así que cambiar más adelante suele ser solo un cambio de URL base',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "vLLM es la opción sensata para servir modelos en local; SGLang merece una prueba cuando las peticiones comparten prefijos largos." },
          { type: 'plain-terms', text: "En pocas palabras: ambos sirven un modelo a muchas peticiones a la vez y no recalculan el texto común. Se distinguen en cómo organizan esa caché y en su ecosistema." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "En qué se diferencia su caché de prefijos",
        content: [
          "<strong>Ambos evitan recalcular el contexto compartido, pero organizan la caché de forma distinta.</strong> PagedAttention, en vLLM, gestiona la memoria de la caché KV por páginas, como la memoria virtual de un sistema operativo. Su [caché automática de prefijos](https://docs.vllm.ai/en/latest/design/prefix_caching.html) aplica un hash a cada bloque de tokens, reutiliza los que coinciden y está activada por defecto.",
          "SGLang guarda los prefijos en un árbol radix llamado RadixAttention. Cuando varias peticiones empiezan con el mismo prompt de sistema o los mismos turnos anteriores, se reutiliza la rama correspondiente. Si la caché se llena, por defecto se expulsan los prefijos usados hace más tiempo, y hay otras políticas disponibles.",
          "Con peticiones sin nada en común, ninguna de las dos cachés ayuda. La velocidad depende entonces del modelo, la GPU, los ajustes y la versión, así que mídela tú.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparativa directa',
        content: [
          'Ambos son motores de serving mantenidos activamente y de calidad de producción — las diferencias siguientes reflejan dónde pone el peso cada diseño, no cuál está menos terminado.',
        "Versiones actuales: [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (8 de diciembre de 2026) y [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (4 de diciembre de 2026). SGLang 1.0 es la primera versión 1.x: elimina las opciones obsoletas de la serie 0.5 y las rutas de administración exigen su propia clave, así que revisa tus comandos de arranque antes de actualizar.",
        ],
        columns: ['Característica', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'Característica': "Caché de prefijos", 'vLLM': "Bloques KV con hash, activa", 'SGLang': "Árbol radix (RadixAttention)" },
          { 'Característica': "Conviene para", 'vLLM': "Amplia cobertura de modelos", 'SGLang': "Prefijos largos, agentes" },
          { 'Característica': "Modelos compatibles", 'vLLM': "200+ arquitecturas (proyecto)", 'SGLang': "Ver SGLang Cookbook" },
          { 'Característica': "Salida estructurada", 'vLLM': "XGrammar o guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { 'Característica': "Última versión", 'vLLM': "0.35.0 (8 dic 2026)", 'SGLang': "1.0.0 (4 dic 2026)" },
          { 'Característica': "Multi-GPU (tensor parallel)", 'vLLM': "Sí", 'SGLang': "Sí" },
          { 'Característica': 'API compatible con OpenAI', 'vLLM': 'Sí', 'SGLang': 'Sí' },
          { 'Característica': 'Ideal para chat de un solo usuario', 'vLLM': 'No', 'SGLang': 'No' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'Guía de decisión: ¿cuál deberías usar?',
        content: [
          '¿Todavía no lo tienes claro? Empieza con vLLM — ambos exponen API compatibles con OpenAI, así que cambiar más adelante suele ser solo un cambio de URL base.',
        ],
        columns: ['Tu carga de trabajo', 'Motor recomendado'],
        rows: [
          { 'Tu carga de trabajo': 'Soporte amplio de modelos, prompts mayormente únicos', 'Motor recomendado': 'vLLM' },
          { 'Tu carga de trabajo': 'Chat multi-turno, prompts de sistema largos y compartidos', 'Motor recomendado': 'SGLang' },
          { 'Tu carga de trabajo': "Mucha salida estructurada (JSON, llamadas a funciones)", 'Motor recomendado': "Cualquiera: prueba ambos" },
          { 'Tu carga de trabajo': 'Máximo rendimiento en trabajos batch independientes', 'Motor recomendado': "Cualquiera: prueba ambos" },
          { 'Tu carga de trabajo': 'Chat personal de un solo usuario en escritorio/portátil', 'Motor recomendado': 'Ninguno — usa Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'Elegir según tu carga de trabajo',
        items: [
          "**Elige vLLM si:** necesitas compatibilidad con muchas arquitecturas de modelos o tu carga son sobre todo peticiones aisladas con poco contexto compartido.",
          "**Elige SGLang si:** tu tráfico son sobre todo chats de varios turnos o bucles de agentes que reenvían mucho contexto, y tus propias mediciones lo ponen por delante con tu modelo y tu GPU.",
          '**Ninguno de los dos, si:** estás ejecutando un solo modelo para uso personal de un solo usuario en un escritorio o portátil — ambos motores están diseñados para el rendimiento de solicitudes concurrentes y conllevan una sobrecarga de configuración que no compensa en ese caso. Un frontend como Ollama o LM Studio es mejor opción ahí.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Comprobación de hardware',
        content: [
          'Ambos motores brillan en GPU reales con suficiente VRAM para solicitudes concurrentes. Para un serving local serio de modelos más grandes con concurrencia útil, generalmente necesitas una GPU de un nivel alto de VRAM (24 GB o más) — las tarjetas con menos VRAM funcionan para cargas concurrentes más ligeras o modelos más pequeños, pero alcanzarás los límites de memoria antes.',
        ],
        callouts: [
          { type: 'note', text: 'Los precios de las GPU han sido inusualmente volátiles, y las tarjetas con mucha VRAM en particular se han alejado bastante de su precio de lanzamiento — consulta el precio actual en la tienda en lugar de confiar en una cifra fija.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=GPU+24GB+VRAM',
            productName: 'GPU de alta VRAM (24GB+)',
            productCategory: 'gpu',
            label: 'Consultar precios actuales de GPU con 24GB+ de VRAM en Amazon',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo cambiar entre SGLang y vLLM sin modificar el código de mi aplicación?',
            a: 'En su mayoría, sí — ambos exponen una API compatible con OpenAI, así que una aplicación construida contra esa interfaz normalmente puede cambiar de backend solo con un cambio de URL base. Las funciones específicas de cada framework (por ejemplo, las extensiones de generación estructurada de SGLang) no se trasladan automáticamente.',
          },
          {
            q: '¿El caché de prefijos de SGLang ayuda si cada solicitud es completamente diferente?',
            a: "No. Una caché de prefijos solo ayuda cuando las peticiones empiezan igual, tanto en SGLang como en vLLM. Si son totalmente distintas, compara la velocidad bruta con tu modelo.",
          },
          {
            q: '¿Qué framework tiene mejor soporte multi-GPU?',
            a: "Ambos admiten paralelismo de tensores entre varias GPU para modelos que no caben en una sola tarjeta. Las estrategias disponibles varían según el modelo y la versión: consulta la documentación de cada proyecto.",
          },
          {
            q: '¿Necesito realmente un framework de serving para uso local?',
            a: 'Solo si vas a servir solicitudes concurrentes a una escala significativa. Para chat local de un solo usuario, una herramienta más simple como Ollama o LM Studio es más fácil de configurar y suficiente — los frameworks de serving como vLLM y SGLang aportan valor real cuando tienes varios usuarios simultáneos o una aplicación que realiza llamadas API concurrentes.',
          },
          {
            q: '¿Es uno de los dos motores claramente más rápido?',
            a: "No hay un ganador fijo. La velocidad depende del modelo, la GPU, el patrón de peticiones y la versión, y ambos proyectos cambian a menudo. Mide los dos con tus propios prompts.",
          },
        {"q":"¿vLLM también tiene caché de prefijos?","a":"Sí. La <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>caché automática de prefijos</a> de vLLM está activada por defecto. Identifica bloques de tokens mediante hash, mientras SGLang usa un árbol radix. Por sí sola, no es motivo para elegir SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- cómo se comparan estas opciones de serving con un frontend local más simple',
          '[Mejores herramientas de benchmarking para LLM local](/prompt-bites/best-local-llm-benchmarking-tool) -- medir rendimiento y latencia en tu propio hardware',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-pt.webp',
    title: "SGLang ou vLLM para servir modelos locais (2026)",
    seoTitle: "SGLang ou vLLM para servir modelos locais (2026)",
    metaDescription: "SGLang ou vLLM em 2026: os dois armazenam em cache prefixos compartilhados e aceitam saída estruturada. O que realmente muda e qual escolher.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Desenvolvedores escolhendo um framework de serving local de modelos para produção ou cargas de trabalho de alto throughput',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Comece com o vLLM na maioria dos casos; teste o SGLang se as suas requisições repetem prefixos longos, como em loops de agentes ou conversas de vários turnos.</strong> A diferença é menor do que se costuma dizer: os dois motores reaproveitam prefixos compartilhados por padrão e os dois aceitam saída estruturada. O jeito confiável de escolher é medir ambos com o seu modelo e o seu tráfego. Nenhum deles foi pensado para uma pessoa conversando sozinha no computador.",
    quickAnswerTop: {
      pt: {
        question: 'Você deve usar SGLang ou vLLM para servir modelos localmente?',
        answer: "Use o vLLM como padrão: o projeto informa suporte a mais de 200 arquiteturas de modelos e tem um ecossistema amplo. Teste o SGLang se as requisições compartilham prefixos longos (agentes, conversas de vários turnos). Os dois fazem cache automático e oferecem saída estruturada, então meça com a sua carga antes de trocar.",
        bullets: ["vLLM: mais de 200 arquiteturas segundo o projeto, bom padrão","SGLang: baseado na árvore RadixAttention, vale testar com tráfego de agentes","Os dois são motores para requisições simultâneas, não para chat de um único usuário"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Principais conclusões', anchor: '#key-takeaways' },
      { label: "O que muda no cache de prefixos", anchor: '#how-they-differ' },
      { label: 'Comparação lado a lado', anchor: '#comparison-table' },
      { label: 'Guia de decisão', anchor: '#decision-guide' },
      { label: 'Escolhendo de acordo com sua carga de trabalho', anchor: '#when-to-choose' },
      { label: 'Checagem de hardware', anchor: '#hardware-check' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Leitura relacionada', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "O vLLM é o padrão habitual: o projeto informa mais de 200 arquiteturas compatíveis e muitas integrações",
          "Os dois motores fazem cache automático de prefixos compartilhados: o vLLM aplica hash a blocos do cache KV e o SGLang os organiza em uma árvore radix (RadixAttention)",
          'Ambos são engines de serving voltados a throughput para requisições concorrentes em uma GPU, não ferramentas para chat local de usuário único',
          "Escolha testando com o seu tráfego: SGLang para prefixos longos e loops de agentes, vLLM para ampla cobertura de modelos",
          'Ambos expõem APIs compatíveis com OpenAI, então trocar depois costuma ser só uma mudança de URL base',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "O vLLM é o padrão sensato para servir modelos localmente; o SGLang vale um teste quando as requisições compartilham prefixos longos." },
          { type: 'plain-terms', text: "Em resumo: os dois servem um modelo para muitas requisições ao mesmo tempo e não recalculam o texto em comum. Eles diferem na organização desse cache e no ecossistema." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "O que muda no cache de prefixos",
        content: [
          "<strong>Os dois evitam recalcular o contexto compartilhado, mas organizam o cache de formas diferentes.</strong> O PagedAttention do vLLM gerencia a memória do cache KV em páginas, como a memória virtual de um sistema operacional. O [cache automático de prefixos](https://docs.vllm.ai/en/latest/design/prefix_caching.html) aplica hash a cada bloco de tokens, reaproveita os blocos iguais e vem ativado por padrão.",
          "O SGLang guarda os prefixos em uma árvore radix chamada RadixAttention. Quando várias requisições começam com o mesmo prompt de sistema ou os mesmos turnos anteriores, o ramo correspondente é reaproveitado. Com o cache cheio, por padrão são descartados os prefixos usados há mais tempo, e há outras políticas disponíveis.",
          "Em requisições sem nada em comum, nenhum dos dois caches ajuda. A velocidade passa a depender do modelo, da GPU, das configurações e da versão, então meça você mesmo.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparação lado a lado',
        content: [
          'Ambos são engines de serving mantidos ativamente e prontos para produção — as diferenças abaixo mostram onde cada design coloca seu peso, não qual é menos acabado.',
        "Versões atuais: [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (8 de dezembro de 2026) e [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (4 de dezembro de 2026). O SGLang 1.0 é a primeira versão 1.x: remove opções descontinuadas da série 0.5 e as rotas de administração agora exigem chave própria, portanto revise seus comandos de inicialização antes de atualizar.",
        ],
        columns: ['Recurso', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'Recurso': "Cache de prefixos", 'vLLM': "Blocos KV com hash, ativo", 'SGLang': "Árvore radix (RadixAttention)" },
          { 'Recurso': "Vale a pena para", 'vLLM': "Ampla cobertura de modelos", 'SGLang': "Prefixos longos, agentes" },
          { 'Recurso': "Modelos compatíveis", 'vLLM': "200+ arquiteturas (projeto)", 'SGLang': "Ver SGLang Cookbook" },
          { 'Recurso': "Saída estruturada", 'vLLM': "XGrammar ou guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { 'Recurso': "Última versão", 'vLLM': "0.35.0 (8 dez 2026)", 'SGLang': "1.0.0 (4 dez 2026)" },
          { 'Recurso': "Multi-GPU (tensor parallel)", 'vLLM': "Sim", 'SGLang': "Sim" },
          { 'Recurso': 'API compatível com OpenAI', 'vLLM': 'Sim', 'SGLang': 'Sim' },
          { 'Recurso': 'Ideal para chat de usuário único', 'vLLM': 'Não', 'SGLang': 'Não' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'Guia de decisão: qual usar?',
        content: [
          'Ainda em dúvida? Comece com o vLLM — ambos expõem APIs compatíveis com OpenAI, então trocar depois costuma ser só uma mudança de URL base.',
        ],
        columns: ['Sua carga de trabalho', 'Engine recomendada'],
        rows: [
          { 'Sua carga de trabalho': 'Amplo suporte a modelos, prompts majoritariamente únicos', 'Engine recomendada': 'vLLM' },
          { 'Sua carga de trabalho': 'Chat multi-turno, prompts de sistema longos e compartilhados', 'Engine recomendada': 'SGLang' },
          { 'Sua carga de trabalho': "Muita saída estruturada (JSON, chamadas de função)", 'Engine recomendada': "Qualquer um: teste os dois" },
          { 'Sua carga de trabalho': 'Throughput máximo em jobs batch independentes', 'Engine recomendada': "Qualquer um: teste os dois" },
          { 'Sua carga de trabalho': 'Chat pessoal de usuário único em desktop/notebook', 'Engine recomendada': 'Nenhuma — use Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'Escolhendo de acordo com sua carga de trabalho',
        items: [
          "**Escolha o vLLM se:** você precisa de suporte a muitas arquiteturas de modelos ou sua carga é principalmente de requisições isoladas, com pouco contexto compartilhado.",
          "**Escolha o SGLang se:** seu tráfego é principalmente de conversas de vários turnos ou loops de agentes que reenviam muito contexto, e as suas medições o colocam na frente com o seu modelo e a sua GPU.",
          '**Nenhum dos dois, se:** você está rodando um único modelo para uso pessoal de usuário único em um desktop ou notebook — ambos os engines são feitos para throughput de requisições concorrentes e trazem uma sobrecarga de configuração que não compensa nesse caso. Um frontend como Ollama ou LM Studio é a opção melhor aqui.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Checagem de hardware',
        content: [
          'Ambas as engines brilham em GPUs reais com VRAM suficiente para requisições concorrentes. Para servir localmente modelos maiores com concorrência útil, você geralmente precisa de uma GPU em um nível alto de VRAM (24GB ou mais) — placas com menos VRAM funcionam para cargas concorrentes mais leves ou modelos menores, mas você vai bater no limite de memória mais rápido.',
        ],
        callouts: [
          { type: 'note', text: 'Os preços de GPU têm estado incomumente voláteis, e as placas com muita VRAM em particular se afastaram bastante do preço de lançamento — confira o preço atual no varejista em vez de confiar em um número fixo.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=GPU+24GB+VRAM',
            productName: 'GPU de alta VRAM (24GB+)',
            productCategory: 'gpu',
            label: 'Ver preços atuais de GPU com 24GB+ de VRAM na Amazon',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso alternar entre SGLang e vLLM sem mudar o código da minha aplicação?',
            a: 'Na maioria dos casos, sim — ambos expõem uma API compatível com OpenAI, então uma aplicação construída sobre essa interface geralmente consegue trocar de backend apenas mudando a URL base. Recursos específicos de cada framework (como as extensões de geração estruturada do SGLang) não são transferidos automaticamente.',
          },
          {
            q: 'O cache de prefixos do SGLang ajuda se cada requisição for completamente diferente?',
            a: "Não. Um cache de prefixos só ajuda quando as requisições começam igual, tanto no SGLang quanto no vLLM. Se forem totalmente diferentes, compare a velocidade bruta com o seu modelo.",
          },
          {
            q: 'Qual framework tem melhor suporte a múltiplas GPUs?',
            a: "Os dois aceitam paralelismo de tensores entre várias GPUs para modelos que não cabem em uma só placa. As estratégias disponíveis variam por modelo e versão: consulte a documentação de cada projeto.",
          },
          {
            q: 'Eu realmente preciso de um framework de serving para uso local?',
            a: 'Só se você for servir requisições concorrentes em escala significativa. Para chat local de usuário único, uma ferramenta mais simples como Ollama ou LM Studio é mais fácil de configurar e já é suficiente — frameworks de serving como vLLM e SGLang trazem valor real quando você tem vários usuários simultâneos ou uma aplicação fazendo chamadas de API concorrentes.',
          },
          {
            q: 'Uma das engines é claramente mais rápida?',
            a: "Não há vencedor fixo. A velocidade depende do modelo, da GPU, do padrão de requisições e da versão, e os dois projetos mudam com frequência. Meça ambos com os seus próprios prompts.",
          },
        {"q":"O vLLM também tem cache de prefixos?","a":"Sim. O <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>cache automático de prefixos</a> do vLLM vem ativado por padrão. Ele identifica blocos de tokens por hash, enquanto o SGLang usa uma árvore radix. Sozinho, isso não é motivo para escolher o SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura relacionada',
        items: [
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- como essas opções de serving se comparam a um frontend local mais simples',
          '[Melhores ferramentas de benchmark para LLM local](/prompt-bites/best-local-llm-benchmarking-tool) -- medir throughput e latência no seu próprio hardware',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-ar.webp',
    title: "SGLang أم vLLM لتقديم النماذج محلياً (2026)؟",
    seoTitle: "SGLang أم vLLM لتقديم النماذج محلياً (2026)؟",
    metaDescription: "مقارنة SGLang وvLLM في 2026: كلاهما يخزّن بدايات الطلبات المشتركة ويدعم المخرجات المهيكلة. ما الذي يختلف فعلاً، وما الجديد، وأيهما تختار.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'المطورون الذين يختارون إطار عمل لخدمة النماذج محليًا للإنتاج أو أحمال العمل عالية الإنتاجية',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>ابدأ بـ vLLM في معظم الإعدادات المحلية، وجرّب SGLang إذا كانت طلباتك تكرر بدايات طويلة، كما في حلقات الوكلاء والمحادثات متعددة الأدوار.</strong> الفارق أصغر مما يُقال عادة: كلا المحركين يعيد استخدام البدايات المشتركة افتراضياً ويدعم المخرجات المهيكلة، لذا فالطريقة الموثوقة للاختيار هي قياسهما على نموذجك وحركة طلباتك. ولا يناسب أيٌّ منهما مستخدماً واحداً يحادث نموذجاً على حاسوبه.",
    quickAnswerTop: {
      ar: {
        question: 'هل يجب استخدام SGLang أم vLLM لخدمة النماذج محليًا؟',
        answer: "استخدم vLLM خياراً افتراضياً: يذكر المشروع دعم أكثر من 200 بنية نماذج، ومنظومته واسعة. واختبر SGLang إذا كانت طلباتك تشترك في بدايات طويلة (وكلاء، محادثات متعددة الأدوار). كلاهما يخزّنها تلقائياً ويقدم مخرجات مهيكلة، فقِس على حملك قبل التبديل.",
        bullets: ["vLLM: أكثر من 200 بنية بحسب المشروع، خيار افتراضي معقول","SGLang: مبني حول شجرة RadixAttention، ويستحق التجربة مع طلبات الوكلاء","كلاهما محرك لخدمة الطلبات المتزامنة، لا لمحادثة مستخدم واحد"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'أهم النقاط', anchor: '#key-takeaways' },
      { label: "كيف يختلف تخزين البدايات المشتركة", anchor: '#how-they-differ' },
      { label: 'مقارنة جنبًا إلى جنب', anchor: '#comparison-table' },
      { label: 'دليل القرار', anchor: '#decision-guide' },
      { label: 'الاختيار بناءً على حِمل العمل لديك', anchor: '#when-to-choose' },
      { label: 'التحقق من واقع العتاد', anchor: '#hardware-check' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "vLLM هو الخيار المعتاد: يذكر المشروع دعم أكثر من 200 بنية نماذج وتكاملات كثيرة",
          "كلا المحركين يخزّن البدايات المشتركة تلقائياً: vLLM يجزّئ كتل ذاكرة KV بالتجزئة (hash)، وSGLang ينظمها في شجرة radix (RadixAttention)",
          'كلاهما محركا خدمة موجّهان نحو الإنتاجية للطلبات المتزامنة على وحدة GPU، وليسا أداتين للمحادثة المحلية مع مستخدم واحد',
          "اختر بعد التجربة على طلباتك: SGLang للبدايات الطويلة وحلقات الوكلاء، وvLLM لتغطية واسعة للنماذج",
          'يوفّر كلاهما واجهات برمجية متوافقة مع OpenAI، لذا فإن التبديل لاحقًا يقتصر عادةً على تغيير عنوان URL الأساسي',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "vLLM خيار معقول لتقديم النماذج محلياً، وSGLang يستحق الاختبار عندما تشترك الطلبات في بدايات طويلة." },
          { type: 'plain-terms', text: "ببساطة: كلاهما يقدّم نموذجاً واحداً لطلبات كثيرة معاً ولا يعيد حساب النص المشترك. الاختلاف في طريقة تنظيم هذه الذاكرة وفي المنظومة المحيطة." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "كيف يختلف تخزين البدايات المشتركة",
        content: [
          "<strong>كلا المحركين يتجنب إعادة حساب السياق المشترك، لكنهما ينظمان الذاكرة المؤقتة بطريقتين مختلفتين.</strong> تدير PagedAttention في vLLM ذاكرة KV على شكل صفحات، كما يدير نظام التشغيل الذاكرة الافتراضية. ويقوم [التخزين التلقائي للبدايات](https://docs.vllm.ai/en/latest/design/prefix_caching.html) بتجزئة كل كتلة من الرموز وإعادة استخدام المتطابقة منها، وهو مفعّل افتراضياً.",
          "يحفظ SGLang البدايات المخزنة في شجرة radix تسمى RadixAttention. عندما تبدأ عدة طلبات بتعليمات النظام نفسها أو بالأدوار السابقة نفسها، يعاد استخدام الفرع المطابق. وحين تمتلئ الذاكرة تُحذف افتراضياً البدايات الأقدم استخداماً، ويمكن اختيار سياسات أخرى.",
          "في الطلبات التي لا يجمعها شيء لا تفيد أيٌّ من الذاكرتين. وتتوقف السرعة حينها على النموذج وبطاقة GPU والإعدادات والإصدار، فقِسها بنفسك.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'مقارنة جنبًا إلى جنب',
        content: [
          'كلاهما محركا خدمة يُصانان بنشاط وجاهزان للإنتاج — الفروقات أدناه تعكس أين يضع كل تصميم ثقله، وليس أيهما أقل اكتمالًا.',
        "الإصدارات الحالية: [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (8 ديسمبر 2026) و[SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) (4 ديسمبر 2026). يُعد SGLang 1.0 أول إصدار من سلسلة 1.x: أزيلت الخيارات المهملة من سلسلة 0.5، وصارت مسارات الإدارة تتطلب مفتاحاً خاصاً، فراجع أوامر التشغيل قبل الترقية.",
        ],
        columns: ['الميزة', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { 'الميزة': "تخزين البدايات", 'vLLM': "كتل KV مجزأة، مفعّل افتراضياً", 'SGLang': "شجرة radix (RadixAttention)" },
          { 'الميزة': "مناسب لـ", 'vLLM': "تغطية واسعة للنماذج", 'SGLang': "بدايات طويلة، وكلاء" },
          { 'الميزة': "دعم النماذج", 'vLLM': "أكثر من 200 بنية (المشروع)", 'SGLang': "راجع SGLang Cookbook" },
          { 'الميزة': "المخرجات المهيكلة", 'vLLM': "XGrammar أو guidance", 'SGLang': "XGrammar وOutlines وllguidance" },
          { 'الميزة': "أحدث إصدار", 'vLLM': "0.35.0 (8 ديسمبر 2026)", 'SGLang': "1.0.0 (4 ديسمبر 2026)" },
          { 'الميزة': "تعدد GPU (توازي الموترات)", 'vLLM': "نعم", 'SGLang': "نعم" },
          { 'الميزة': 'واجهة متوافقة مع OpenAI', 'vLLM': 'نعم', 'SGLang': 'نعم' },
          { 'الميزة': 'مناسب لمحادثة مستخدم واحد', 'vLLM': 'لا', 'SGLang': 'لا' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: 'دليل القرار: أيهما يجب أن تستخدم؟',
        content: [
          'لا تزال غير متأكد؟ ابدأ بـ vLLM — فكلاهما يوفر واجهات برمجية متوافقة مع OpenAI، لذا فإن التبديل لاحقًا يقتصر عادةً على تغيير عنوان URL الأساسي.',
        ],
        columns: ['حِمل العمل لديك', 'المحرك الموصى به'],
        rows: [
          { 'حِمل العمل لديك': 'دعم واسع للنماذج، طلبات فريدة غالبًا', 'المحرك الموصى به': 'vLLM' },
          { 'حِمل العمل لديك': 'محادثة متعددة الأدوار، موجّهات نظام مشتركة طويلة', 'المحرك الموصى به': 'SGLang' },
          { 'حِمل العمل لديك': "مخرجات مهيكلة كثيرة (JSON، استدعاء دوال)", 'المحرك الموصى به': "أيٌّ منهما: جرّب الاثنين" },
          { 'حِمل العمل لديك': 'أقصى إنتاجية في مهام دفعية مستقلة', 'المحرك الموصى به': "أيٌّ منهما: جرّب الاثنين" },
          { 'حِمل العمل لديك': 'محادثة شخصية بمستخدم واحد على سطح مكتب/محمول', 'المحرك الموصى به': 'لا أحد — استخدم Ollama/LM Studio' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: 'الاختيار بناءً على حِمل العمل لديك',
        items: [
          "**اختر vLLM إذا:** كنت تحتاج إلى دعم واسع لبنى النماذج، أو كان معظم حملك طلبات منفردة لا يجمعها سياق مشترك يُذكر.",
          "**اختر SGLang إذا:** كانت طلباتك في معظمها محادثات متعددة الأدوار أو حلقات وكلاء تعيد إرسال سياق طويل، وأظهرت قياساتك تقدمه على نموذجك وبطاقتك.",
          '**لا هذا ولا ذاك، إذا:** كنت تشغّل نموذجًا واحدًا للاستخدام الشخصي من مستخدم واحد على جهاز مكتبي أو محمول — فكلا المحركين مصمم لإنتاجية الطلبات المتزامنة ويحمل عبء إعداد لا يستحق العناء في هذه الحالة. واجهة أمامية مثل Ollama أو LM Studio تناسب هذه الحالة بشكل أفضل.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'التحقق من واقع العتاد',
        content: [
          'يتألق كلا المحركين على وحدات GPU حقيقية بذاكرة VRAM كافية للطلبات المتزامنة. لخدمة نماذج أكبر محليًا بجدية وبتزامن مفيد، تحتاج عادةً إلى وحدة GPU من فئة VRAM عالية (24 جيجابايت أو أكثر) — البطاقات ذات VRAM الأقل تعمل مع أحمال متزامنة أخف أو نماذج أصغر، لكنك ستصطدم بحدود الذاكرة أسرع.',
        ],
        callouts: [
          { type: 'note', text: 'كانت أسعار وحدات GPU متقلبة بشكل غير معتاد، وابتعدت البطاقات ذات الذاكرة الكبيرة تحديدًا كثيرًا عن أسعار إطلاقها — تحقق من السعر الحالي لدى البائع بدلًا من الاعتماد على رقم ثابت.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM GPU (24GB+)',
            productCategory: 'gpu',
            label: 'تحقق من الأسعار الحالية لوحدات GPU بذاكرة 24 جيجابايت أو أكثر على أمازون',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني التبديل بين SGLang وvLLM دون تغيير كود تطبيقي؟',
            a: 'في معظم الحالات نعم — فكلاهما يوفر واجهة برمجية متوافقة مع OpenAI، لذا فإن التطبيق المبني على هذه الواجهة يمكنه عادةً تبديل الخادم الخلفي بمجرد تغيير عنوان URL الأساسي فقط. أما الميزات الخاصة بإطار عمل معين (مثل امتدادات التوليد المهيكل في SGLang) فلن تنتقل تلقائيًا.',
          },
          {
            q: 'هل يساعد التخزين المؤقت للبادئات في SGLang إذا كان كل طلب مختلفًا تمامًا؟',
            a: "لا. تخزين البدايات يفيد فقط عندما تبدأ الطلبات بالنص نفسه، وهذا ينطبق على SGLang وvLLM معاً. إذا كانت الطلبات مختلفة تماماً فقارن السرعة الخام على نموذجك.",
          },
          {
            q: 'أي إطار عمل يوفر دعمًا أفضل لتعدد وحدات GPU؟',
            a: "كلاهما يدعم توازي الموترات عبر عدة بطاقات GPU للنماذج التي لا تتسع لها بطاقة واحدة. وتختلف استراتيجيات التوازي المتاحة حسب النموذج والإصدار، فراجع توثيق كل مشروع.",
          },
          {
            q: 'هل أحتاج فعلًا إلى إطار عمل للخدمة عند الاستخدام المحلي؟',
            a: 'فقط إذا كنت ستخدم طلبات متزامنة بحجم ملموس. بالنسبة للمحادثة المحلية مع مستخدم واحد، فإن أداة أبسط مثل Ollama أو LM Studio أسهل في الإعداد وكافية — أما أطر عمل الخدمة مثل vLLM وSGLang فتضيف قيمة حقيقية عندما يكون لديك عدة مستخدمين متزامنين أو تطبيق يجري استدعاءات API متزامنة.',
          },
          {
            q: 'هل أحد المحركين أسرع بوضوح من الآخر؟',
            a: "لا يوجد فائز ثابت. تتوقف السرعة على النموذج وبطاقة GPU ونمط الطلبات وإصدار المحرك، والمشروعان يغيّران أداءهما باستمرار. قِس الاثنين بطلباتك قبل القرار.",
          },
        {"q":"هل يدعم vLLM تخزين البدايات أيضاً؟","a":"نعم. <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>التخزين التلقائي للبدايات</a> في vLLM مفعّل افتراضياً. يطابق vLLM كتل الرموز بالتجزئة، بينما يستخدم SGLang شجرة radix. لذلك لا تكفي هذه الميزة وحدها سبباً لاختيار SGLang."},
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[Ollama مقابل vLLM مقابل TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) -- كيف تقارن خيارات الخدمة هذه بواجهة أمامية محلية أبسط',
          '[أفضل أدوات قياس أداء LLM محليًا](/prompt-bites/best-local-llm-benchmarking-tool) -- قياس الإنتاجية وزمن الاستجابة على عتادك الخاص',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/sglang-vs-vllm-local-serving-overview-hero-ko.webp',
    title: "SGLang과 vLLM, 로컬 서빙에는 무엇을? (2026)",
    seoTitle: "SGLang과 vLLM, 로컬 서빙에는 무엇을? (2026)",
    metaDescription: "2026년 SGLang과 vLLM 비교: 둘 다 공유 프롬프트 접두부를 캐시하고 구조화 출력을 지원합니다. 실제 차이와 최신 버전, 선택 방법을 정리합니다.",
    publishDate: '2026-07-15',
    dateModified: "2026-12-12",
    freshness_tier: "semi_annual",
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: '프로덕션 또는 고처리량 워크로드를 위한 로컬 모델 서빙 프레임워크를 선택하는 개발자',
    affiliateDisclosure: true,
    siblingBites: ['ollama-vs-vllm-vs-tgi', 'best-local-llm-benchmarking-tool'],
    is_living_page: false,
    leadAnswerBlock: "<strong>대부분의 로컬 서빙은 vLLM으로 시작하고, 에이전트 루프나 멀티턴 대화처럼 긴 접두부가 반복된다면 SGLang을 시험해 보십시오.</strong> 두 엔진의 차이는 흔히 알려진 것보다 작습니다. 둘 다 공유 접두부 재사용이 기본으로 켜져 있고 구조화 출력을 지원하므로, 자신의 모델과 트래픽으로 직접 측정해 고르는 것이 확실합니다. 한 사람이 데스크톱에서 모델 하나와 대화하는 용도라면 둘 다 적합하지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: '로컬 모델 서빙에는 SGLang과 vLLM 중 무엇을 사용해야 합니까?',
        answer: "기본 선택은 vLLM입니다. 프로젝트는 200개 이상의 모델 아키텍처 지원을 밝히고 있고 생태계도 넓습니다. 요청이 긴 접두부를 공유한다면(에이전트, 멀티턴 대화) SGLang을 시험하십시오. 둘 다 자동 캐시와 구조화 출력을 제공하므로 바꾸기 전에 자신의 워크로드로 측정하십시오.",
        bullets: ["vLLM: 프로젝트 기준 200개 이상의 아키텍처 지원, 무난한 기본 선택","SGLang: RadixAttention 접두부 트리 중심, 에이전트 트래픽이라면 시험해 볼 만함","둘 다 동시 요청용 서빙 엔진이며 1인용 데스크톱 채팅에는 맞지 않음"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: "접두부 캐시는 어떻게 다른가", anchor: '#how-they-differ' },
      { label: '나란히 비교', anchor: '#comparison-table' },
      { label: '선택 가이드', anchor: '#decision-guide' },
      { label: '워크로드에 따른 선택 기준', anchor: '#when-to-choose' },
      { label: '하드웨어 현실 점검', anchor: '#hardware-check' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "일반적인 기본 선택은 vLLM입니다. 프로젝트는 200개 이상의 지원 아키텍처와 많은 연동을 밝히고 있습니다",
          "두 엔진 모두 공유 접두부를 자동으로 캐시합니다. vLLM은 KV 캐시 블록을 해시하고, SGLang은 radix 트리(RadixAttention)로 관리합니다",
          '두 엔진 모두 GPU에서 동시 요청을 처리하는 처리량 중심 서빙 엔진이며, 단일 사용자 로컬 채팅용 도구가 아닙니다',
          "자신의 트래픽으로 시험해 고르십시오. 긴 공유 접두부와 에이전트 루프라면 SGLang, 폭넓은 모델 지원이 필요하면 vLLM입니다",
          '둘 다 OpenAI 호환 API를 제공하므로, 나중에 전환할 때도 보통 기본 URL만 변경하면 됩니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "로컬 서빙의 기본 선택은 vLLM이며, 요청이 긴 접두부를 공유한다면 SGLang을 시험해 볼 만합니다." },
          { type: 'plain-terms', text: "쉽게 말해 둘 다 모델 하나로 여러 요청을 동시에 처리하고 공통된 텍스트는 다시 계산하지 않습니다. 차이는 캐시를 정리하는 방식과 생태계입니다." },
        ],
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: "접두부 캐시는 어떻게 다른가",
        content: [
          "<strong>두 엔진 모두 공유 문맥의 재계산을 피하지만 캐시를 정리하는 방식이 다릅니다.</strong> vLLM의 PagedAttention은 운영체제의 가상 메모리처럼 KV 캐시를 페이지 단위로 관리합니다. [자동 접두부 캐시](https://docs.vllm.ai/en/latest/design/prefix_caching.html)는 토큰 블록을 해시해 일치하는 블록을 재사용하며 기본으로 켜져 있습니다.",
          "SGLang은 캐시한 접두부를 RadixAttention이라는 radix 트리에 저장합니다. 여러 요청이 같은 시스템 프롬프트나 같은 이전 대화로 시작하면 일치하는 가지를 재사용합니다. 캐시가 가득 차면 기본적으로 가장 오래 사용하지 않은 접두부부터 제거하며, 다른 정책도 선택할 수 있습니다.",
          "공통점이 없는 요청에는 어느 캐시도 도움이 되지 않습니다. 이때의 속도는 모델, GPU, 설정, 버전에 따라 달라지므로 직접 측정해야 합니다.",
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '나란히 비교',
        content: [
          '두 엔진 모두 활발히 유지 관리되는 프로덕션급 서빙 엔진입니다. 아래 차이는 각 설계가 어디에 무게를 두는지를 보여줄 뿐, 어느 쪽이 미완성이라는 뜻이 아닙니다.',
        "현재 릴리스는 [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)(2026년 12월 8일)과 [SGLang 1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0)(2026년 12월 4일)입니다. SGLang 1.0은 첫 1.x 버전으로, 0.5 계열에서 지원 중단된 옵션이 제거되었고 관리 경로에는 별도의 키가 필요합니다. 업그레이드 전에 실행 명령을 확인하십시오.",
        ],
        columns: ['특성', '[vLLM](https://github.com/vllm-project/vllm)', '[SGLang](https://github.com/sgl-project/sglang)'],
        rows: [
          { '특성': "접두부 캐시", 'vLLM': "해시된 KV 블록, 기본 활성화", 'SGLang': "radix 트리(RadixAttention)" },
          { '특성': "적합한 용도", 'vLLM': "폭넓은 모델 지원", 'SGLang': "긴 공유 접두부, 에이전트" },
          { '특성': "모델 지원", 'vLLM': "200개 이상(프로젝트 발표)", 'SGLang': "SGLang Cookbook 참조" },
          { '특성': "구조화 출력", 'vLLM': "XGrammar 또는 guidance", 'SGLang': "XGrammar, Outlines, llguidance" },
          { '특성': "최신 릴리스", 'vLLM': "0.35.0 (2026.12.8)", 'SGLang': "1.0.0 (2026.12.4)" },
          { '특성': "멀티 GPU(텐서 병렬)", 'vLLM': "지원", 'SGLang': "지원" },
          { '특성': 'OpenAI 호환 API', 'vLLM': '있음', 'SGLang': '있음' },
          { '특성': '단일 사용자 채팅에 적합', 'vLLM': '아님', 'SGLang': '아님' },
        ],
      },
      decisionGuide: {
        id: 'decision-guide',
        title: '선택 가이드: 어느 것을 사용해야 하는가?',
        content: [
          '아직 확신이 서지 않습니까? vLLM부터 시작하십시오. 둘 다 OpenAI 호환 API를 제공하므로, 나중에 전환할 때도 보통 기본 URL만 변경하면 됩니다.',
        ],
        columns: ['워크로드', '권장 엔진'],
        rows: [
          { '워크로드': '폭넓은 모델 지원, 대부분 고유한 프롬프트', '권장 엔진': 'vLLM' },
          { '워크로드': '멀티턴 채팅, 길고 공유되는 시스템 프롬프트', '권장 엔진': 'SGLang' },
          { '워크로드': "구조화 출력이 많음(JSON, 함수 호출)", '권장 엔진': "둘 다 가능: 직접 비교" },
          { '워크로드': '독립적인 배치 작업에서 최대 처리량', '권장 엔진': "둘 다 가능: 직접 비교" },
          { '워크로드': '데스크톱/노트북에서의 개인 단일 사용자 채팅', '권장 엔진': '둘 다 아님 — Ollama/LM Studio 사용' },
        ],
      },
      whenToChoose: {
        id: 'when-to-choose',
        title: '워크로드에 따른 선택 기준',
        items: [
          "**vLLM을 선택할 경우:** 폭넓은 모델 아키텍처 지원이 필요하거나, 공유 문맥이 거의 없는 단발성 요청이 대부분일 때입니다.",
          "**SGLang을 선택할 경우:** 긴 문맥을 반복해서 보내는 멀티턴 대화나 에이전트 루프가 대부분이고, 자신의 모델과 GPU에서 측정했을 때 SGLang이 앞설 때입니다.",
          '**둘 다 아닌 경우:** 데스크톱이나 노트북에서 개인 단일 사용자 용도로 모델 하나만 실행하는 경우입니다. 두 엔진 모두 동시 요청 처리량을 위해 설계되었으며, 이런 경우에는 그만한 가치가 없는 설정 부담이 따릅니다. 이 경우에는 Ollama나 LM Studio 같은 프런트엔드가 더 적합합니다.',
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: '하드웨어 현실 점검',
        content: [
          '두 엔진 모두 동시 요청을 처리할 만큼 충분한 VRAM을 갖춘 실제 GPU에서 진가를 발휘합니다. 유의미한 동시성으로 더 큰 모델을 본격적으로 로컬 서빙하려면 일반적으로 고VRAM 등급(24GB 이상)의 GPU가 필요합니다. VRAM이 적은 카드는 더 가벼운 동시 부하나 더 작은 모델에는 작동하지만 메모리 한계에 더 빨리 도달합니다.',
        ],
        callouts: [
          { type: 'note', text: 'GPU 가격은 최근 유난히 변동이 심했고, 특히 고용량 VRAM 카드는 출시 당시 가격에서 크게 벗어났습니다. 여기 적힌 고정된 수치를 그대로 믿기보다 판매처에서 현재 가격을 확인하십시오.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=24GB+VRAM+GPU',
            productName: 'High-VRAM GPU (24GB+)',
            productCategory: 'gpu',
            label: 'Amazon에서 24GB 이상 VRAM GPU의 현재 가격 확인하기',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '애플리케이션 코드를 변경하지 않고 SGLang과 vLLM을 전환할 수 있습니까?',
            a: '대부분의 경우 가능합니다. 두 엔진 모두 OpenAI 호환 API를 제공하므로, 이 인터페이스에 맞춰 만든 애플리케이션은 보통 기본 URL만 변경하면 백엔드를 전환할 수 있습니다. 다만 특정 프레임워크에만 있는 기능(예: SGLang의 구조화된 생성 확장 기능)은 자동으로 이전되지 않습니다.',
          },
          {
            q: '모든 요청이 완전히 다르다면 SGLang의 프리픽스 캐싱이 도움이 됩니까?',
            a: "아닙니다. 접두부 캐시는 요청의 시작 부분이 같을 때만 효과가 있으며, SGLang과 vLLM 모두 마찬가지입니다. 요청이 완전히 다르다면 자신의 모델로 순수 속도를 비교하십시오.",
          },
          {
            q: '어느 프레임워크가 멀티 GPU 지원이 더 우수합니까?',
            a: "둘 다 카드 한 장에 들어가지 않는 모델을 위해 여러 GPU에 걸친 텐서 병렬을 지원합니다. 사용할 수 있는 병렬 방식은 모델과 버전에 따라 다르므로 각 프로젝트 문서를 확인하십시오.",
          },
          {
            q: '로컬 사용에도 서빙 프레임워크가 꼭 필요합니까?',
            a: '의미 있는 규모로 동시 요청을 처리해야 하는 경우에만 필요합니다. 단일 사용자 로컬 채팅이라면 Ollama나 LM Studio 같은 더 간단한 도구가 설정하기 쉽고 그것으로 충분합니다. vLLM과 SGLang 같은 서빙 프레임워크는 동시 사용자가 여러 명이거나 애플리케이션이 동시에 API를 호출할 때 실질적인 가치를 발휘합니다.',
          },
          {
            q: '두 엔진 중 하나가 명백히 더 빠릅니까?',
            a: "정해진 승자는 없습니다. 속도는 모델, GPU, 요청 패턴, 엔진 버전에 따라 달라지며 두 프로젝트 모두 성능이 자주 바뀝니다. 결정하기 전에 자신의 프롬프트로 둘 다 측정하십시오.",
          },
        {"q":"vLLM에도 접두부 캐시가 있습니까?","a":"있습니다. vLLM의 <a href='https://docs.vllm.ai/en/latest/design/prefix_caching.html' target='_blank' rel='noopener noreferrer'>자동 접두부 캐시</a>는 기본으로 켜져 있습니다. vLLM은 해시로 토큰 블록을 찾고 SGLang은 radix 트리를 사용합니다. 따라서 접두부 캐시만으로는 SGLang을 고를 이유가 되지 않습니다."},
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[Ollama vs vLLM vs TGI](/ko/prompt-bites/ollama-vs-vllm-vs-tgi) -- 이러한 서빙 옵션들이 더 단순한 로컬 프런트엔드와 어떻게 비교되는지',
          '[최고의 로컬 LLM 벤치마킹 도구](/ko/prompt-bites/best-local-llm-benchmarking-tool) -- 자신의 하드웨어에서 처리량과 지연 시간을 측정하기',
        ],
      },
    },
        "next_refresh_due": "2027-06-11",
  },
}
