import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-en.webp',
    title: 'How Much VRAM Do You Need for a Local LLM?',
    dateModified: '2026-12-23',
    seoTitle: 'How Much VRAM for a Local LLM? Tiers and Context 2026',
    metaDescription: 'VRAM holds the model file plus a context cache that grows with prompt length. Ollama library download sizes for 4 GB to 48 GB cards plus Q4_K_M arithmetic.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Llama 3.2 3B', 'Llama 3.1 8B', 'Qwen3.5 9B', 'Qwen3 14B', 'Gemma 4 12B', 'gpt-oss 20B', 'Qwen3.5 27B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 5060', 'RTX 5060 Ti'],
    educationalLevel: 'Beginner',
    audience: 'Developers and enthusiasts running local LLMs',
    parentArticle: '/local-llms/how-much-vram-local-llm',
    siblingBites: ['how-much-ram-for-7b-model', 'best-local-llm-6gb-vram', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock:
      'VRAM must hold the model file plus a context cache that grows with prompt length. According to the Ollama library (read on 23 December 2026), Q4_K_M downloads are 2.0 GB for Llama 3.2 3B, 4.9 GB for Llama 3.1 8B and 9.3 GB for Qwen3 14B.',
    quickAnswerTop: {
      en: {
        question: 'How much VRAM do you need for a local LLM?',
        answer: 'According to the Ollama library (read on 23 December 2026), Q4_K_M downloads are 2.0 GB for Llama 3.2 3B, 4.9 GB for Llama 3.1 8B, 9.3 GB for Qwen3 14B and 43 GB for Llama 3.3 70B. Add the context cache, about 0.16 GB per 1,000 tokens for Qwen3 14B by PromptQuorum\'s arithmetic, and leave headroom for the driver and display.',
        bullets: [
          '4 GB: Llama 3.2 3B (2.0 GB download)',
          '6 GB: Llama 3.1 8B Q4_K_M (4.9 GB download, about 1.1 GB left)',
          '8 GB: Qwen3.5 9B (6.6 GB per Ollama)',
          '12 GB: Gemma 4 12B (8.0 GB), Qwen3 14B (9.3 GB)',
          '24 GB and up: Qwen3.5 27B (17 GB); Llama 3.3 70B (Q4_K_M) is 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'VRAM has to hold the model file, the KV cache for your context length and some runtime overhead, so the download size is only the first part of the total',
          'According to the Ollama library (read on 23 December 2026), Q4_K_M downloads are 2.0 GB for Llama 3.2 3B, 4.9 GB for Llama 3.1 8B, 9.3 GB for Qwen3 14B and 20 GB for Qwen3 32B',
          'By PromptQuorum\'s arithmetic from the Qwen3 14B config, a 16-bit cache costs about 0.16 GB per 1,000 tokens: about 0.7 GB at 4,096 tokens and 5.4 GB at 32,768 tokens',
          'Llama 3.3 70B (Q4_K_M) is 43 GB (Ollama library): one 24 GB card cannot hold it, and two 24 GB cards leave about 5 GB for cache and overhead',
          'Ollama\'s documentation says agents and coding tools should use at least 64000 tokens of context, which can need far more VRAM than short chats; all figures here are download sizes and arithmetic, not PromptQuorum measurements',
        ],
      },
      body1: {
        title: 'VRAM Requirements by Model Size',
        content: [
          '<strong>VRAM must hold the model file plus the context cache and runtime overhead.</strong> For the file, PromptQuorum uses the rule of thumb parameter count in billions × 0.6 ≈ GB at Q4_K_M, its own arithmetic and not a measurement. Against the Q4_K_M download sizes in the Ollama library, read on 23 December 2026, the rule gives 1.8 GB for a 3B model (listed: 2.0 GB), 4.8 GB for 8B (4.9 GB), 8.4 GB for 14B (9.3 GB), 19.2 GB for 32B (20 GB) and 42 GB for 70B (43 GB). It runs 0.1 to 1 GB low, so treat it as a floor. These are download sizes and arithmetic, not PromptQuorum measurements.',
          'The table pairs each VRAM size with an example 4-bit model from the Ollama library. "Left for cache" is the VRAM minus the download, before the driver, display and runtime take their share; <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> estimates that about 90% of a discrete GPU\'s memory is usable (page dated 15 December 2026).',
          'On a 6 GB card the 4.9 GB Llama 3.1 8B download leaves about 1.1 GB, which a longer context can use up; check the real split with <code>ollama ps</code> before relying on it. For the 6 GB tier, see <a href="/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">best local LLMs for 6 GB VRAM</a>.',
        ],
        columns: ['VRAM', 'Example model (4-bit)', 'Download', 'Left for cache'],
        rows: [
          { 'VRAM': '4 GB', 'Example model (4-bit)': 'Llama 3.2 3B Q4_K_M', 'Download': '2.0 GB', 'Left for cache': '2.0 GB' },
          { 'VRAM': '6 GB', 'Example model (4-bit)': 'Llama 3.1 8B Q4_K_M', 'Download': '4.9 GB', 'Left for cache': '1.1 GB' },
          { 'VRAM': '8 GB', 'Example model (4-bit)': 'Qwen3.5 9B Q4_K_M', 'Download': '6.6 GB', 'Left for cache': '1.4 GB' },
          { 'VRAM': '12 GB', 'Example model (4-bit)': 'Qwen3 14B Q4_K_M', 'Download': '9.3 GB', 'Left for cache': '2.7 GB' },
          { 'VRAM': '12 GB', 'Example model (4-bit)': 'Gemma 4 12B Q4_K_M', 'Download': '8.0 GB', 'Left for cache': '4.0 GB' },
          { 'VRAM': '16 GB', 'Example model (4-bit)': 'gpt-oss 20B (MXFP4)', 'Download': '14 GB', 'Left for cache': '2.0 GB' },
          { 'VRAM': '24 GB', 'Example model (4-bit)': 'Qwen3.5 27B Q4_K_M', 'Download': '17 GB', 'Left for cache': '7.0 GB' },
          { 'VRAM': '48 GB', 'Example model (4-bit)': 'Llama 3.3 70B Q4_K_M', 'Download': '43 GB', 'Left for cache': '5.0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VRAM has to hold the model file plus a context cache; according to the Ollama library (read on 23 December 2026), a Q4_K_M download is 2.0 GB for Llama 3.2 3B, 4.9 GB for Llama 3.1 8B and 9.3 GB for Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Take the model\'s download size, add the cache for your context length, and compare the total with your card\'s VRAM minus the share the driver and display use; then check the result with ollama ps.',
          },
        ],
      },
      body2: {
        title: 'Context Length Adds VRAM on Top of the Model File',
        content: [
          '<strong>The KV cache grows linearly with context length and sits in VRAM on top of the model file.</strong> Its size per token is 2 × layers × KV heads × head dimension × bytes per value, and the architecture numbers are in the model\'s <code>config.json</code>. The <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">Qwen3 14B config</a> (read on 23 December 2026) lists 40 layers, 8 KV heads and 128 dimensions per head, so a 16-bit cache takes 2 × 40 × 8 × 128 × 2 = 163,840 bytes per token, about 0.16 GB per 1,000 tokens. This is PromptQuorum\'s arithmetic, not a measurement; other models differ, and that config sets a native context of 40,960 tokens.',
          'Ollama picks its default context length from the VRAM. According to its <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">context-length page</a> (read on 23 December 2026), the default is 4k tokens below 24 GiB, 32k from 24 to 48 GiB and 256k from 48 GiB, and tasks that need large context, such as web search, agents and coding tools, should be set to at least 64000 tokens. For a model with Qwen3 14B\'s per-token size, 64,000 tokens would take about 10.5 GB of cache alone, so agent workloads can need far more VRAM than short chats.',
          'Ollama can also store the cache in 8-bit. Its <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a> (read on 23 December 2026) says <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> uses approximately half the memory of the default f16 with a very small loss in precision, that q4_0 uses about a quarter with a small-to-medium loss that may be more noticeable at larger context sizes, and that K/V cache quantization applies when Flash Attention is enabled.',
          'Example for a 12 GB card, using the Qwen3 14B figures: the 9.3 GB download plus 0.7 GB of cache at 4,096 tokens is about 10.0 GB and fits; at 32,768 tokens the cache adds 5.4 GB, for about 14.7 GB, and it does not. The table shows the cache for the same model shape.',
        ],
        columns: ['Context (tokens)', 'f16 cache', 'q8_0 cache (about half)'],
        rows: [
          { 'Context (tokens)': '4,096', 'f16 cache': '0.7 GB', 'q8_0 cache (about half)': '0.3 GB' },
          { 'Context (tokens)': '8,192', 'f16 cache': '1.3 GB', 'q8_0 cache (about half)': '0.7 GB' },
          { 'Context (tokens)': '32,768', 'f16 cache': '5.4 GB', 'q8_0 cache (about half)': '2.7 GB' },
        ],
      },
      body3: {
        title: 'When Your VRAM Is Not Enough',
        content: [
          'If a model plus its cache exceeds your VRAM, you have four options: pick a smaller or lower-bit file (for Llama 3.1 8B the Ollama library lists Q5_K_M at 5.7 GB, Q4_K_M at 4.9 GB and Q3_K_S at 3.7 GB), shorten the context with <code>/set parameter num_ctx 4096</code>, store the cache in 8-bit as described above, or let Ollama place the remaining layers in system RAM.',
          'CPU offload works but costs speed: Ollama\'s context-length page advises avoiding offloading the model to CPU for best performance. Run <code>ollama ps</code> to see the split: according to the Ollama FAQ (read on 23 December 2026), the PROCESSOR column shows <code>100% GPU</code> when the model sits entirely in VRAM and a split such as <code>48%/52% CPU/GPU</code> when part of it is in system memory.',
          'Shortening the context saves only the cache: at Qwen3 14B\'s per-token size, going from 4,096 to 2,048 tokens frees about 0.3 GB, while a smaller file saves gigabytes.',
          'For a full breakdown of model sizes and the math behind VRAM estimates, see the <a href="/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">complete VRAM guide for local LLMs</a>. For the 7B tier specifically, see <a href="/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">how much RAM a 7B model needs</a>.',
          'If a larger card is not in the budget yet, compare providers that rent GPUs by the hour: <a href="/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">No GPU with enough VRAM? Rent one</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About VRAM',
        faqs: [
          {
            q: 'Is 8 GB VRAM enough for local LLMs?',
            a: 'It depends on the model and the context. According to the Ollama library (read on 23 December 2026), Qwen3.5 9B at Q4_K_M is a 6.6 GB download and Llama 3.1 8B at Q5_K_M is 5.7 GB, which leaves 1.4 to 2.3 GB for the cache on an 8 GB card. PC Games Hardware (German, 25 September 2026) reports that in LTT Labs\' agent tests an 8 GiB RTX 5060 completed one of eight tasks fully, and that LTT Labs still considers 8 GiB enough to try local AI or for narrow tasks. PromptQuorum did not run these tests.',
          },
          {
            q: 'Can I run a 7B model on 4 GB VRAM?',
            a: 'Not at Q4_K_M. According to the Ollama library (read on 23 December 2026), the Llama 3.1 8B Q4_K_M download is 4.9 GB, larger than the card. Lower-bit files are smaller (Q3_K_S 3.7 GB, Q2_K 3.2 GB) but leave 0.8 GB or less for the cache and runtime. A 3B model such as Llama 3.2 3B (2.0 GB) fits. See <a href="/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">how much RAM a 7B model needs</a> for the full breakdown.',
          },
          {
            q: 'Does context window size affect VRAM usage?',
            a: 'Yes, the KV cache grows linearly with context. By PromptQuorum\'s arithmetic from the Qwen3 14B config (read on 23 December 2026), a 16-bit cache costs about 0.16 GB per 1,000 tokens: about 0.7 GB at 4,096 tokens and 5.4 GB at 32,768 tokens. Other models differ; the formula is 2 × layers × KV heads × head dimension × bytes per value.',
          },
          {
            q: 'What should I do if my model uses more VRAM than expected?',
            a: 'Run <code>ollama ps</code> and read the CONTEXT and PROCESSOR columns; according to Ollama\'s documentation (read on 23 December 2026), <code>100% GPU</code> means the model sits entirely in VRAM. If the context is larger than you need, type <code>/set parameter num_ctx 4096</code> in an <code>ollama run</code> session, or set <code>OLLAMA_CONTEXT_LENGTH</code> when starting the server. Setting <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> roughly halves the cache, and a smaller or lower-bit model file saves more than a shorter context.',
          },
          {
            q: 'How much VRAM do you need for local LLM agentic workflows?',
            a: 'More than for short chats. According to Ollama\'s context-length page (read on 23 December 2026), agents and coding tools should use at least 64000 tokens, which is about 10.5 GB of cache for a model with Qwen3 14B\'s per-token size, on top of the model file. PC Games Hardware (German, 25 September 2026) reports that LTT Labs\' Hermes agent needed at least 64,000 tokens of context, that an 8 GiB card completed one of eight tasks, and that a 16 GiB RTX 5060 Ti ran Gemma 4 E4B at Q8_0 with 131,072 tokens and gave the most complete results. PromptQuorum did not run these tests.',
          },
          {
            q: 'How much RAM do you need for a local LLM?',
            a: 'If the model fits entirely in VRAM, system RAM matters little. According to the Ollama FAQ (read on 23 December 2026), a model that does not fit is split between GPU and system memory, shown as a split such as 48%/52% CPU/GPU, and PC Games Hardware (German, 25 September 2026) reports that LTT Labs found offloading costs considerable performance. The part that spills over has to fit in RAM; see <a href="/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">how much RAM a 7B model needs</a>.',
          },
          {
            q: 'Do mixture-of-experts models need less VRAM?',
            a: 'Not by their file size. According to the Qwen3-30B-A3B model card (read on 23 December 2026), the model has 30.5B parameters in total and 3.3B activated per token, but the Ollama library lists the qwen3:30b-a3b download at 19 GB, close to the 20 GB of the dense qwen3:32b. Contabo\'s guide (read on 23 December 2026) says all experts must sit in memory because the router can send each token to a different expert.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama library: Llama 3.2](https://ollama.com/library/llama3.2/tags) — 3B download size',
          '[Ollama library: Llama 3.1](https://ollama.com/library/llama3.1/tags) — 8B quantization sizes',
          '[Ollama library: Llama 3.3](https://ollama.com/library/llama3.3/tags) — 70B download size',
          '[Ollama library: Qwen3](https://ollama.com/library/qwen3/tags) — 14B, 32B and 30B-A3B download sizes',
          '[Ollama library: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — 9B and 27B download sizes',
          '[Ollama library: Gemma 4](https://ollama.com/library/gemma4/tags) — 12B download size',
          '[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) — 20B download size',
          '[Ollama documentation: Context length](https://docs.ollama.com/context-length) — default context by VRAM, 64000-token advice',
          '[Ollama documentation: FAQ](https://docs.ollama.com/faq) — ollama ps, num_ctx, KV cache quantization',
          '[Hugging Face: Qwen3-14B config.json](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — layers, KV heads, head dimension',
          '[Hugging Face: Qwen3-30B-A3B model card](https://huggingface.co/Qwen/Qwen3-30B-A3B) — total and active parameters',
          '[Flavio Copes: LLM VRAM requirements guide](https://flaviocopes.com/llm-vram-requirements/) — usable share of GPU memory (dated 15 December 2026)',
          '[Contabo: How Much VRAM Do You Need to Run an LLM? Model Size Guide](https://contabo.com/blog/how-much-vram-for-llm/) — mixture-of-experts memory',
          '[PC Games Hardware (German): Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — LTT Labs agent tests (25 September 2026)',
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Complete VRAM guide for local LLMs](/local-llms/how-much-vram-local-llm)',
          '[How much RAM a 7B model needs](/prompt-bites/how-much-ram-for-7b-model)',
          '[Best local LLMs for 6 GB VRAM](/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-de.webp',
    title: 'Wie viel VRAM brauchen Sie für ein lokales LLM?',
    seoTitle: 'Wie viel VRAM für lokale LLMs? Stufen und Kontext 2026',
    metaDescription: 'Der VRAM muss die Modelldatei plus einen Kontext-Cache fassen. Download-Größen aus der Ollama-Bibliothek für Karten von 4 bis 48 GB, mit Q4_K_M-Rechnung.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Der VRAM muss die Modelldatei plus einen Kontext-Cache fassen, der mit der Promptlänge wächst. Laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) sind die Q4_K_M-Downloads 2,0 GB für Llama 3.2 3B, 4,9 GB für Llama 3.1 8B und 9,3 GB für Qwen3 14B.',
    quickAnswerTop: {
      de: {
        question: 'Wie viel VRAM benötigen Sie für ein lokales LLM?',
        answer: 'Laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) sind die Q4_K_M-Downloads 2,0 GB für Llama 3.2 3B, 4,9 GB für Llama 3.1 8B, 9,3 GB für Qwen3 14B und 43 GB für Llama 3.3 70B. Dazu kommt der Kontext-Cache, nach PromptQuorums Rechnung etwa 0,16 GB je 1.000 Tokens bei Qwen3 14B, sowie Reserve für Treiber und Bildschirmausgabe.',
        bullets: [
          '4 GB: Llama 3.2 3B (2,0 GB Download)',
          '6 GB: Llama 3.1 8B Q4_K_M (4,9 GB Download, etwa 1,1 GB bleiben)',
          '8 GB: Qwen3.5 9B (6,6 GB laut Ollama)',
          '12 GB: Gemma 4 12B (8,0 GB), Qwen3 14B (9,3 GB)',
          'Ab 24 GB: Qwen3.5 27B (17 GB); Llama 3.3 70B ist bei Q4_K_M ein 43-GB-Download',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Der VRAM muss die Modelldatei, den KV-Cache für Ihre Kontextlänge und etwas Laufzeit-Overhead fassen; die Download-Größe ist daher nur der erste Teil der Summe',
          'Laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) sind die Q4_K_M-Downloads 2,0 GB für Llama 3.2 3B, 4,9 GB für Llama 3.1 8B, 9,3 GB für Qwen3 14B und 20 GB für Qwen3 32B',
          'Nach PromptQuorums Rechnung aus der Qwen3-14B-Konfiguration kostet ein 16-Bit-Cache etwa 0,16 GB je 1.000 Tokens: rund 0,7 GB bei 4.096 Tokens und 5,4 GB bei 32.768 Tokens',
          'Llama 3.3 70B ist bei Q4_K_M ein 43-GB-Download (Ollama-Bibliothek): Eine 24-GB-Karte fasst es nicht, und zwei 24-GB-Karten lassen etwa 5 GB für Cache und Overhead',
          'Laut Ollama-Dokumentation sollten Agenten und Coding-Tools mindestens 64000 Tokens Kontext nutzen, was weit mehr VRAM als kurze Chats brauchen kann; alle Zahlen hier sind Download-Größen und Rechnungen, keine PromptQuorum-Messungen',
        ],
      },
      body1: {
        title: 'VRAM-Anforderungen nach Modellgröße',
        content: [
          '<strong>Der VRAM muss die Modelldatei plus Kontext-Cache und Laufzeit-Overhead fassen.</strong> Für die Datei rechnet PromptQuorum mit der Faustregel Parameterzahl in Milliarden × 0,6 ≈ GB bei Q4_K_M; das ist eine eigene Rechnung, keine Messung. Gegen die Q4_K_M-Download-Größen der Ollama-Bibliothek, gelesen am 23. Dezember 2026, ergibt die Regel 1,8 GB für ein 3B-Modell (gelistet: 2,0 GB), 4,8 GB für 8B (4,9 GB), 8,4 GB für 14B (9,3 GB), 19,2 GB für 32B (20 GB) und 42 GB für 70B (43 GB). Sie liegt 0,1 bis 1 GB zu niedrig, nehmen Sie sie also als Untergrenze. Das sind Download-Größen und Rechnungen, keine PromptQuorum-Messungen.',
          'Die Tabelle ordnet jeder VRAM-Größe ein 4-Bit-Beispielmodell aus der Ollama-Bibliothek zu. „Rest für Cache“ ist der VRAM minus Download, bevor Treiber, Bildschirmausgabe und Laufzeit ihren Anteil nehmen; <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> schätzt, dass etwa 90 % des Speichers einer dedizierten GPU nutzbar sind (Seite aktualisiert am 15. Dezember 2026).',
          'Auf einer 6-GB-Karte lässt der 4,9-GB-Download von Llama 3.1 8B etwa 1,1 GB übrig, die ein längerer Kontext aufbrauchen kann; prüfen Sie die tatsächliche Aufteilung mit <code>ollama ps</code>, bevor Sie sich darauf verlassen. Für die 6-GB-Stufe siehe <a href="/de/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">beste lokale LLMs für 6 GB VRAM</a>.',
        ],
        columns: ['VRAM', 'Beispielmodell (4 Bit)', 'Download', 'Rest für Cache'],
        rows: [
          { 'VRAM': '4 GB', 'Beispielmodell (4 Bit)': 'Llama 3.2 3B Q4_K_M', 'Download': '2,0 GB', 'Rest für Cache': '2,0 GB' },
          { 'VRAM': '6 GB', 'Beispielmodell (4 Bit)': 'Llama 3.1 8B Q4_K_M', 'Download': '4,9 GB', 'Rest für Cache': '1,1 GB' },
          { 'VRAM': '8 GB', 'Beispielmodell (4 Bit)': 'Qwen3.5 9B Q4_K_M', 'Download': '6,6 GB', 'Rest für Cache': '1,4 GB' },
          { 'VRAM': '12 GB', 'Beispielmodell (4 Bit)': 'Qwen3 14B Q4_K_M', 'Download': '9,3 GB', 'Rest für Cache': '2,7 GB' },
          { 'VRAM': '12 GB', 'Beispielmodell (4 Bit)': 'Gemma 4 12B Q4_K_M', 'Download': '8,0 GB', 'Rest für Cache': '4,0 GB' },
          { 'VRAM': '16 GB', 'Beispielmodell (4 Bit)': 'gpt-oss 20B (MXFP4)', 'Download': '14 GB', 'Rest für Cache': '2,0 GB' },
          { 'VRAM': '24 GB', 'Beispielmodell (4 Bit)': 'Qwen3.5 27B Q4_K_M', 'Download': '17 GB', 'Rest für Cache': '7,0 GB' },
          { 'VRAM': '48 GB', 'Beispielmodell (4 Bit)': 'Llama 3.3 70B Q4_K_M', 'Download': '43 GB', 'Rest für Cache': '5,0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Der VRAM muss die Modelldatei plus einen Kontext-Cache fassen; laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) ist ein Q4_K_M-Download 2,0 GB für Llama 3.2 3B, 4,9 GB für Llama 3.1 8B und 9,3 GB für Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Nehmen Sie die Download-Größe des Modells, addieren Sie den Cache für Ihre Kontextlänge und vergleichen Sie die Summe mit dem VRAM Ihrer Karte abzüglich des Anteils für Treiber und Bildschirmausgabe; prüfen Sie das Ergebnis anschließend mit ollama ps.',
          },
        ],
      },
      body2: {
        title: 'Die Kontextlänge kommt zur Modelldatei hinzu',
        content: [
          '<strong>Der KV-Cache wächst linear mit der Kontextlänge und liegt zusätzlich zur Modelldatei im VRAM.</strong> Seine Größe je Token ist 2 × Schichten × KV-Heads × Dimension je Head × Bytes pro Wert; die Architekturwerte stehen in der <code>config.json</code> des Modells. Die <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">Qwen3-14B-Konfiguration</a> (gelesen am 23. Dezember 2026) nennt 40 Schichten, 8 KV-Heads und 128 Dimensionen je Head; ein 16-Bit-Cache belegt damit 2 × 40 × 8 × 128 × 2 = 163.840 Byte je Token, etwa 0,16 GB je 1.000 Tokens. Das ist PromptQuorums Rechnung, keine Messung; andere Modelle weichen ab, und diese Konfiguration legt einen nativen Kontext von 40.960 Tokens fest.',
          'Ollama wählt die Standard-Kontextlänge anhand des VRAM. Laut <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">Seite zur Kontextlänge</a> (gelesen am 23. Dezember 2026) sind es 4k Tokens unter 24 GiB, 32k von 24 bis 48 GiB und 256k ab 48 GiB; Aufgaben mit großem Kontext wie Websuche, Agenten und Coding-Tools sollten auf mindestens 64000 Tokens gesetzt werden. Bei einem Modell mit der Token-Größe von Qwen3 14B wären 64.000 Tokens allein für den Cache etwa 10,5 GB, Agenten-Workloads können also weit mehr VRAM brauchen als kurze Chats.',
          'Ollama kann den Cache auch in 8 Bit speichern. Laut <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a> (gelesen am 23. Dezember 2026) braucht <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> etwa die Hälfte des Speichers des Standards f16 bei sehr geringem Genauigkeitsverlust, q4_0 etwa ein Viertel bei geringem bis mittlerem Verlust, der bei größeren Kontexten deutlicher werden kann; die Quantisierung des K/V-Caches greift, wenn Flash Attention aktiviert ist.',
          'Beispiel für eine 12-GB-Karte mit den Zahlen von Qwen3 14B: Der 9,3-GB-Download plus 0,7 GB Cache bei 4.096 Tokens sind etwa 10,0 GB und passen; bei 32.768 Tokens kommen 5,4 GB Cache hinzu, zusammen etwa 14,7 GB, und das passt nicht. Die Tabelle zeigt den Cache für dieselbe Modellform.',
        ],
        columns: ['Kontext (Tokens)', 'f16-Cache', 'q8_0-Cache (etwa halb)'],
        rows: [
          { 'Kontext (Tokens)': '4.096', 'f16-Cache': '0,7 GB', 'q8_0-Cache (etwa halb)': '0,3 GB' },
          { 'Kontext (Tokens)': '8.192', 'f16-Cache': '1,3 GB', 'q8_0-Cache (etwa halb)': '0,7 GB' },
          { 'Kontext (Tokens)': '32.768', 'f16-Cache': '5,4 GB', 'q8_0-Cache (etwa halb)': '2,7 GB' },
        ],
      },
      body3: {
        title: 'Was tun, wenn der VRAM nicht ausreicht',
        content: [
          'Wenn ein Modell samt Cache Ihren VRAM überschreitet, haben Sie vier Möglichkeiten: eine kleinere oder niedrigere Bit-Variante wählen (für Llama 3.1 8B nennt die Ollama-Bibliothek Q5_K_M mit 5,7 GB, Q4_K_M mit 4,9 GB und Q3_K_S mit 3,7 GB), den Kontext mit <code>/set parameter num_ctx 4096</code> verkürzen, den Cache wie oben beschrieben in 8 Bit speichern oder Ollama die übrigen Schichten in den System-RAM auslagern lassen.',
          'CPU-Offload funktioniert, kostet aber Geschwindigkeit: Die Ollama-Seite zur Kontextlänge rät, für beste Leistung das Auslagern des Modells auf die CPU zu vermeiden. Mit <code>ollama ps</code> sehen Sie die Aufteilung: Laut Ollama-FAQ (gelesen am 23. Dezember 2026) zeigt die Spalte PROCESSOR <code>100% GPU</code>, wenn das Modell vollständig im VRAM liegt, und eine Aufteilung wie <code>48%/52% CPU/GPU</code>, wenn ein Teil im Systemspeicher liegt.',
          'Ein kürzerer Kontext spart nur den Cache: Bei der Token-Größe von Qwen3 14B gibt der Wechsel von 4.096 auf 2.048 Tokens etwa 0,3 GB frei, eine kleinere Datei spart dagegen Gigabytes.',
          'Für eine vollständige Aufschlüsselung der Modellgrößen und die Berechnung hinter VRAM-Schätzungen siehe den <a href="/de/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">vollständigen VRAM-Leitfaden für lokale LLMs</a>. Speziell für die 7B-Stufe siehe <a href="/de/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">wie viel RAM ein 7B-Modell benötigt</a>.',
          'Falls eine größere Karte noch nicht ins Budget passt, vergleichen Sie Anbieter, die GPUs stundenweise vermieten: <a href="/de/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">Keine GPU mit genug VRAM? Mieten Sie eine</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zum Thema VRAM',
        faqs: [
          {
            q: 'Reichen 8 GB VRAM für lokale LLMs aus?',
            a: 'Das hängt von Modell und Kontext ab. Laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) ist Qwen3.5 9B bei Q4_K_M ein 6,6-GB-Download und Llama 3.1 8B bei Q5_K_M 5,7 GB, womit auf einer 8-GB-Karte 1,4 bis 2,3 GB für den Cache bleiben. PC Games Hardware (25. September 2026) berichtet, dass bei den Agententests von LTT Labs eine 8-GiB-RTX-5060 eine von acht Aufgaben vollständig löste und LTT Labs 8 GiB weiterhin für ausreichend hält, für erste Versuche mit lokaler KI oder für begrenzte Aufgaben. PromptQuorum hat diese Tests nicht durchgeführt.',
          },
          {
            q: 'Kann ich ein 7B-Modell auf 4 GB VRAM betreiben?',
            a: 'Nicht bei Q4_K_M. Laut Ollama-Bibliothek (gelesen am 23. Dezember 2026) ist der Download von Llama 3.1 8B bei Q4_K_M 4,9 GB groß, also größer als die Karte. Varianten mit weniger Bit sind kleiner (Q3_K_S 3,7 GB, Q2_K 3,2 GB), lassen aber höchstens 0,8 GB für Cache und Laufzeit. Ein 3B-Modell wie Llama 3.2 3B (2,0 GB) passt. Siehe <a href="/de/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">wie viel RAM ein 7B-Modell benötigt</a> für die vollständige Aufschlüsselung.',
          },
          {
            q: 'Beeinflusst die Kontextfenstergröße den VRAM-Verbrauch?',
            a: 'Ja, der KV-Cache wächst linear mit dem Kontext. Nach PromptQuorums Rechnung aus der Qwen3-14B-Konfiguration (gelesen am 23. Dezember 2026) kostet ein 16-Bit-Cache etwa 0,16 GB je 1.000 Tokens: rund 0,7 GB bei 4.096 Tokens und 5,4 GB bei 32.768 Tokens. Andere Modelle weichen ab; die Formel lautet 2 × Schichten × KV-Heads × Dimension je Head × Bytes pro Wert.',
          },
          {
            q: 'Was sollte ich tun, wenn mein Modell mehr VRAM als erwartet verbraucht?',
            a: 'Führen Sie <code>ollama ps</code> aus und lesen Sie die Spalten CONTEXT und PROCESSOR; laut Ollama-Dokumentation (gelesen am 23. Dezember 2026) bedeutet <code>100% GPU</code>, dass das Modell vollständig im VRAM liegt. Ist der Kontext größer als nötig, geben Sie in einer <code>ollama run</code>-Sitzung <code>/set parameter num_ctx 4096</code> ein oder setzen Sie <code>OLLAMA_CONTEXT_LENGTH</code> beim Start des Servers. <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> halbiert den Cache ungefähr, und eine kleinere oder niedrigere Bit-Variante der Modelldatei spart mehr als ein kürzerer Kontext.',
          },
          {
            q: 'Wie viel VRAM braucht man für lokale LLM-Agenten-Workflows?',
            a: 'Mehr als für kurze Chats. Laut Ollama-Seite zur Kontextlänge (gelesen am 23. Dezember 2026) sollten Agenten und Coding-Tools mindestens 64000 Tokens nutzen; das sind bei der Token-Größe von Qwen3 14B etwa 10,5 GB Cache zusätzlich zur Modelldatei. PC Games Hardware (25. September 2026) berichtet, dass der Hermes-Agent von LTT Labs mindestens 64.000 Tokens Kontext brauchte, eine 8-GiB-Karte eine von acht Aufgaben schaffte und eine 16-GiB-RTX-5060-Ti Gemma 4 E4B bei Q8_0 mit 131.072 Tokens ausführte und die vollständigsten Ergebnisse lieferte. PromptQuorum hat diese Tests nicht durchgeführt.',
          },
          {
            q: 'Wie viel RAM braucht man für ein lokales LLM?',
            a: 'Passt das Modell vollständig in den VRAM, spielt der System-RAM kaum eine Rolle. Laut Ollama-FAQ (gelesen am 23. Dezember 2026) wird ein Modell, das nicht passt, auf GPU und Systemspeicher aufgeteilt, angezeigt etwa als 48%/52% CPU/GPU, und PC Games Hardware (25. September 2026) berichtet, dass LTT Labs beim Auslagern erhebliche Leistungseinbußen fand. Der überlaufende Teil muss in den RAM passen; siehe <a href="/de/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">wie viel RAM ein 7B-Modell benötigt</a>.',
          },
          {
            q: 'Brauchen Mixture-of-Experts-Modelle weniger VRAM?',
            a: 'Nicht nach ihrer Dateigröße. Laut Modellkarte von Qwen3-30B-A3B (gelesen am 23. Dezember 2026) hat das Modell insgesamt 30,5B Parameter und 3,3B aktivierte je Token, doch die Ollama-Bibliothek nennt den Download von qwen3:30b-a3b mit 19 GB, nahe an den 20 GB des dichten qwen3:32b. Der Leitfaden von Contabo (gelesen am 23. Dezember 2026) sagt, dass alle Experten im Speicher liegen müssen, weil der Router jedes Token einem anderen Experten zuweisen kann.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama-Bibliothek: Llama 3.2](https://ollama.com/library/llama3.2/tags) — Download-Größe 3B',
          '[Ollama-Bibliothek: Llama 3.1](https://ollama.com/library/llama3.1/tags) — Quantisierungsgrößen 8B',
          '[Ollama-Bibliothek: Llama 3.3](https://ollama.com/library/llama3.3/tags) — Download-Größe 70B',
          '[Ollama-Bibliothek: Qwen3](https://ollama.com/library/qwen3/tags) — Download-Größen 14B, 32B und 30B-A3B',
          '[Ollama-Bibliothek: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — Download-Größen 9B und 27B',
          '[Ollama-Bibliothek: Gemma 4](https://ollama.com/library/gemma4/tags) — Download-Größe 12B',
          '[Ollama-Bibliothek: gpt-oss](https://ollama.com/library/gpt-oss) — Download-Größe 20B',
          '[Ollama-Dokumentation: Kontextlänge (Englisch)](https://docs.ollama.com/context-length) — Standardkontext nach VRAM, Empfehlung 64000 Tokens',
          '[Ollama-Dokumentation: FAQ (Englisch)](https://docs.ollama.com/faq) — ollama ps, num_ctx, KV-Cache-Quantisierung',
          '[Hugging Face: Qwen3-14B config.json](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — Schichten, KV-Heads, Dimension je Head',
          '[Hugging Face: Qwen3-30B-A3B Modellkarte](https://huggingface.co/Qwen/Qwen3-30B-A3B) — Gesamt- und aktive Parameter',
          '[Flavio Copes: LLM VRAM requirements guide (Englisch)](https://flaviocopes.com/llm-vram-requirements/) — nutzbarer Anteil des GPU-Speichers (aktualisiert am 15. Dezember 2026)',
          '[Contabo: Wie viel VRAM braucht ein LLM? Leitfaden zur Modellgröße](https://contabo.com/blog/de/vram-bedarf-fuer-llms/) — Speicherbedarf bei Mixture-of-Experts',
          '[PC Games Hardware: Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — Agententests von LTT Labs (25. September 2026)',
        ],
      },
      relatedReading: {
        title: 'Weiterführende Artikel',
        items: [
          '[Vollständiger VRAM-Leitfaden für lokale LLMs](/de/local-llms/how-much-vram-local-llm)',
          '[Wie viel RAM ein 7B-Modell benötigt](/de/prompt-bites/how-much-ram-for-7b-model)',
          '[Beste lokale LLMs für 6 GB VRAM](/de/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-fr.webp',
    title: 'De combien de VRAM avez-vous besoin pour un LLM local ?',
    seoTitle: 'Quelle VRAM pour un LLM local ? Paliers et contexte 2026',
    metaDescription: 'La VRAM contient le fichier du modèle et un cache de contexte. Tailles de téléchargement Ollama pour des cartes de 4 à 48 Go, avec calcul Q4_K_M.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'La VRAM contient le fichier du modèle et un cache de contexte qui grandit avec le prompt. Selon la bibliothèque Ollama (lu le 23 décembre 2026), Q4_K_M pèse 2,0 Go pour Llama 3.2 3B, 4,9 Go pour Llama 3.1 8B, 9,3 Go pour Qwen3 14B.',
    quickAnswerTop: {
      fr: {
        question: 'De combien de VRAM avez-vous besoin pour un LLM local ?',
        answer: 'Selon la bibliothèque Ollama (lu le 23 décembre 2026), les téléchargements Q4_K_M pèsent 2,0 Go pour Llama 3.2 3B, 4,9 Go pour Llama 3.1 8B, 9,3 Go pour Qwen3 14B et 43 Go pour Llama 3.3 70B. Ajoutez le cache de contexte, environ 0,16 Go pour 1 000 tokens avec Qwen3 14B d\'après le calcul de PromptQuorum, et gardez de la marge pour le pilote et l\'affichage.',
        bullets: [
          '4 Go : Llama 3.2 3B (2,0 Go à télécharger)',
          '6 Go : Llama 3.1 8B Q4_K_M (4,9 Go à télécharger, environ 1,1 Go restent)',
          '8 Go : Qwen3.5 9B (6,6 Go selon Ollama)',
          '12 Go : Gemma 4 12B (8,0 Go), Qwen3 14B (9,3 Go)',
          '24 Go et plus : Qwen3.5 27B (17 Go) ; Llama 3.3 70B en Q4_K_M pèse 43 Go',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La VRAM doit contenir le fichier du modèle, le cache KV pour votre longueur de contexte et un peu de surcharge d\'exécution : la taille du téléchargement n\'est donc que le premier terme du total',
          'Selon la bibliothèque Ollama (lu le 23 décembre 2026), les téléchargements Q4_K_M pèsent 2,0 Go pour Llama 3.2 3B, 4,9 Go pour Llama 3.1 8B, 9,3 Go pour Qwen3 14B et 20 Go pour Qwen3 32B',
          'D\'après le calcul de PromptQuorum à partir de la configuration de Qwen3 14B, un cache en 16 bits coûte environ 0,16 Go pour 1 000 tokens : environ 0,7 Go à 4 096 tokens et 5,4 Go à 32 768 tokens',
          'Llama 3.3 70B en Q4_K_M pèse 43 Go (bibliothèque Ollama) : une carte de 24 Go ne peut pas le contenir, et deux cartes de 24 Go laissent environ 5 Go pour le cache et la surcharge',
          'Selon la documentation d\'Ollama, les agents et les outils de code devraient utiliser au moins 64000 tokens de contexte, ce qui peut exiger bien plus de VRAM que de courts échanges ; tous les chiffres ici sont des tailles de téléchargement et des calculs, pas des mesures de PromptQuorum',
        ],
      },
      body1: {
        title: 'Besoins en VRAM par taille de modèle',
        content: [
          '<strong>La VRAM doit contenir le fichier du modèle, plus le cache de contexte et la surcharge d\'exécution.</strong> Pour le fichier, PromptQuorum utilise la règle empirique nombre de paramètres en milliards × 0,6 ≈ Go en Q4_K_M ; c’est un calcul propre à PromptQuorum, pas une mesure. Comparée aux tailles de téléchargement Q4_K_M de la bibliothèque Ollama, lues le 23 décembre 2026, la règle donne 1,8 Go pour un modèle 3B (affiché : 2,0 Go), 4,8 Go pour 8B (4,9 Go), 8,4 Go pour 14B (9,3 Go), 19,2 Go pour 32B (20 Go) et 42 Go pour 70B (43 Go). Elle tombe 0,1 à 1 Go trop bas : prenez-la comme un plancher. Ce sont des tailles de téléchargement et des calculs, pas des mesures de PromptQuorum.',
          'Le tableau associe à chaque taille de VRAM un modèle d\'exemple en 4 bits de la bibliothèque Ollama. « Reste pour le cache » est la VRAM moins le téléchargement, avant la part du pilote, de l\'affichage et de l\'exécution ; <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> estime qu\'environ 90 % de la mémoire d\'un GPU dédié est utilisable (page mise à jour le 15 décembre 2026).',
          'Sur une carte de 6 Go, le téléchargement de 4,9 Go de Llama 3.1 8B laisse environ 1,1 Go, qu\'un contexte plus long peut épuiser ; vérifiez la répartition réelle avec <code>ollama ps</code> avant de vous y fier. Pour le palier de 6 Go, voir <a href="/fr/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">les meilleurs LLMs locaux pour 6 Go de VRAM</a>.',
        ],
        columns: ['VRAM', 'Modèle exemple (4 bits)', 'Téléchargement', 'Reste pour le cache'],
        rows: [
          { 'VRAM': '4 Go', 'Modèle exemple (4 bits)': 'Llama 3.2 3B Q4_K_M', 'Téléchargement': '2,0 Go', 'Reste pour le cache': '2,0 Go' },
          { 'VRAM': '6 Go', 'Modèle exemple (4 bits)': 'Llama 3.1 8B Q4_K_M', 'Téléchargement': '4,9 Go', 'Reste pour le cache': '1,1 Go' },
          { 'VRAM': '8 Go', 'Modèle exemple (4 bits)': 'Qwen3.5 9B Q4_K_M', 'Téléchargement': '6,6 Go', 'Reste pour le cache': '1,4 Go' },
          { 'VRAM': '12 Go', 'Modèle exemple (4 bits)': 'Qwen3 14B Q4_K_M', 'Téléchargement': '9,3 Go', 'Reste pour le cache': '2,7 Go' },
          { 'VRAM': '12 Go', 'Modèle exemple (4 bits)': 'Gemma 4 12B Q4_K_M', 'Téléchargement': '8,0 Go', 'Reste pour le cache': '4,0 Go' },
          { 'VRAM': '16 Go', 'Modèle exemple (4 bits)': 'gpt-oss 20B (MXFP4)', 'Téléchargement': '14 Go', 'Reste pour le cache': '2,0 Go' },
          { 'VRAM': '24 Go', 'Modèle exemple (4 bits)': 'Qwen3.5 27B Q4_K_M', 'Téléchargement': '17 Go', 'Reste pour le cache': '7,0 Go' },
          { 'VRAM': '48 Go', 'Modèle exemple (4 bits)': 'Llama 3.3 70B Q4_K_M', 'Téléchargement': '43 Go', 'Reste pour le cache': '5,0 Go' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La VRAM doit contenir le fichier du modèle et un cache de contexte ; selon la bibliothèque Ollama (lu le 23 décembre 2026), un téléchargement Q4_K_M pèse 2,0 Go pour Llama 3.2 3B, 4,9 Go pour Llama 3.1 8B et 9,3 Go pour Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Prenez la taille de téléchargement du modèle, ajoutez le cache pour votre longueur de contexte, puis comparez le total à la VRAM de votre carte moins la part du pilote et de l\'affichage ; vérifiez ensuite le résultat avec ollama ps.',
          },
        ],
      },
      body2: {
        title: 'La longueur du contexte s\'ajoute au fichier du modèle',
        content: [
          '<strong>Le cache KV grandit linéairement avec la longueur du contexte et occupe la VRAM en plus du fichier du modèle.</strong> Sa taille par token vaut 2 × couches × têtes KV × dimension de tête × octets par valeur, et les valeurs d\'architecture figurent dans le <code>config.json</code> du modèle. La <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">configuration de Qwen3 14B</a> (lue le 23 décembre 2026) indique 40 couches, 8 têtes KV et une dimension de tête de 128 ; un cache en 16 bits occupe donc 2 × 40 × 8 × 128 × 2 = 163 840 octets par token, soit environ 0,16 Go pour 1 000 tokens. C\'est un calcul de PromptQuorum, pas une mesure ; d\'autres modèles diffèrent, et cette configuration fixe un contexte natif de 40 960 tokens.',
          'Ollama choisit la longueur de contexte par défaut selon la VRAM. D\'après sa <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">page sur la longueur de contexte</a> (lue le 23 décembre 2026), c\'est 4k tokens sous 24 GiB, 32k de 24 à 48 GiB et 256k à partir de 48 GiB, et les tâches qui demandent un grand contexte, comme la recherche web, les agents et les outils de code, devraient être réglées sur au moins 64000 tokens. Pour un modèle de la taille par token de Qwen3 14B, 64 000 tokens représenteraient à eux seuls environ 10,5 Go de cache : les charges d\'agents peuvent donc exiger bien plus de VRAM que de courts échanges.',
          'Ollama peut aussi stocker le cache en 8 bits. Sa <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a> (lue le 23 décembre 2026) indique que <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> utilise environ la moitié de la mémoire du f16 par défaut avec une très faible perte de précision, que q4_0 en utilise environ le quart avec une perte faible à moyenne, parfois plus visible pour de grands contextes, et que la quantification du cache K/V intervient lorsque Flash Attention est activé.',
          'Exemple pour une carte de 12 Go, avec les chiffres de Qwen3 14B : le téléchargement de 9,3 Go plus 0,7 Go de cache à 4 096 tokens font environ 10,0 Go et tiennent ; à 32 768 tokens, le cache ajoute 5,4 Go, soit environ 14,7 Go au total, et cela ne tient pas. Le tableau montre le cache pour le même gabarit de modèle.',
        ],
        columns: ['Contexte (tokens)', 'Cache f16', 'Cache q8_0 (~moitié)'],
        rows: [
          { 'Contexte (tokens)': '4 096', 'Cache f16': '0,7 Go', 'Cache q8_0 (~moitié)': '0,3 Go' },
          { 'Contexte (tokens)': '8 192', 'Cache f16': '1,3 Go', 'Cache q8_0 (~moitié)': '0,7 Go' },
          { 'Contexte (tokens)': '32 768', 'Cache f16': '5,4 Go', 'Cache q8_0 (~moitié)': '2,7 Go' },
        ],
      },
      body3: {
        title: 'Quand votre VRAM est insuffisante',
        content: [
          'Si un modèle et son cache dépassent votre VRAM, vous avez quatre options : choisir un fichier plus petit ou à moins de bits (pour Llama 3.1 8B, la bibliothèque Ollama liste Q5_K_M à 5,7 Go, Q4_K_M à 4,9 Go et Q3_K_S à 3,7 Go), réduire le contexte avec <code>/set parameter num_ctx 4096</code>, stocker le cache en 8 bits comme décrit plus haut, ou laisser Ollama placer les couches restantes dans la RAM système.',
          'Le déchargement CPU fonctionne mais coûte de la vitesse : la page d\'Ollama sur la longueur de contexte conseille d\'éviter de décharger le modèle sur le CPU pour de meilleures performances. Lancez <code>ollama ps</code> pour voir la répartition : selon la FAQ d\'Ollama (lue le 23 décembre 2026), la colonne PROCESSOR affiche <code>100% GPU</code> quand le modèle tient entièrement en VRAM et une répartition comme <code>48%/52% CPU/GPU</code> quand une partie se trouve en mémoire système.',
          'Réduire le contexte n\'économise que le cache : avec la taille par token de Qwen3 14B, passer de 4 096 à 2 048 tokens libère environ 0,3 Go, alors qu\'un fichier plus petit économise des gigaoctets.',
          'Pour une répartition complète des tailles de modèles et les calculs derrière les estimations VRAM, voir le <a href="/fr/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">guide VRAM complet pour les LLMs locaux</a>. Pour le palier 7B spécifiquement, voir <a href="/fr/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">combien de RAM nécessite un modèle 7B</a>.',
          'Si une carte plus puissante n\'entre pas encore dans votre budget, comparez les fournisseurs qui louent des GPU à l\'heure : <a href="/fr/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">Pas de GPU avec assez de VRAM ? Louez-en une</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur la VRAM',
        faqs: [
          {
            q: '8 Go de VRAM suffisent-ils pour les LLMs locaux ?',
            a: 'Cela dépend du modèle et du contexte. Selon la bibliothèque Ollama (lu le 23 décembre 2026), Qwen3.5 9B en Q4_K_M se télécharge en 6,6 Go et Llama 3.1 8B en Q5_K_M en 5,7 Go, ce qui laisse 1,4 à 2,3 Go pour le cache sur une carte de 8 Go. PC Games Hardware (en allemand, 25 septembre 2026) rapporte que, lors des tests d\'agents de LTT Labs, une RTX 5060 de 8 GiB a réussi entièrement une tâche sur huit, et que LTT Labs juge toujours 8 GiB suffisants pour essayer l\'IA locale ou pour des tâches limitées. PromptQuorum n\'a pas réalisé ces tests.',
          },
          {
            q: 'Puis-je faire tourner un modèle 7B sur 4 Go de VRAM ?',
            a: 'Pas en Q4_K_M. Selon la bibliothèque Ollama (lu le 23 décembre 2026), le téléchargement de Llama 3.1 8B en Q4_K_M pèse 4,9 Go, soit plus que la carte. Les fichiers à moins de bits sont plus petits (Q3_K_S 3,7 Go, Q2_K 3,2 Go) mais laissent 0,8 Go ou moins pour le cache et l\'exécution. Un modèle 3B comme Llama 3.2 3B (2,0 Go) tient. Voir <a href="/fr/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">combien de RAM nécessite un modèle 7B</a> pour la répartition complète.',
          },
          {
            q: 'La taille de la fenêtre de contexte affecte-t-elle l\'utilisation de la VRAM ?',
            a: 'Oui, le cache KV grandit linéairement avec le contexte. D\'après le calcul de PromptQuorum à partir de la configuration de Qwen3 14B (lue le 23 décembre 2026), un cache en 16 bits coûte environ 0,16 Go pour 1 000 tokens : environ 0,7 Go à 4 096 tokens et 5,4 Go à 32 768 tokens. D\'autres modèles diffèrent ; la formule est 2 × couches × têtes KV × dimension de tête × octets par valeur.',
          },
          {
            q: 'Que faire si mon modèle consomme plus de VRAM que prévu ?',
            a: 'Lancez <code>ollama ps</code> et lisez les colonnes CONTEXT et PROCESSOR ; selon la documentation d\'Ollama (lue le 23 décembre 2026), <code>100% GPU</code> signifie que le modèle tient entièrement en VRAM. Si le contexte est plus grand que nécessaire, saisissez <code>/set parameter num_ctx 4096</code> dans une session <code>ollama run</code>, ou définissez <code>OLLAMA_CONTEXT_LENGTH</code> au démarrage du serveur. <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> divise le cache par deux environ, et un fichier de modèle plus petit ou à moins de bits économise plus qu\'un contexte plus court.',
          },
          {
            q: 'De combien de VRAM a-t-on besoin pour des workflows d\'agents avec un LLM local ?',
            a: 'De plus que pour de courts échanges. Selon la page d\'Ollama sur la longueur de contexte (lue le 23 décembre 2026), les agents et les outils de code devraient utiliser au moins 64000 tokens, soit environ 10,5 Go de cache pour un modèle de la taille par token de Qwen3 14B, en plus du fichier du modèle. PC Games Hardware (en allemand, 25 septembre 2026) rapporte que l\'agent Hermes de LTT Labs avait besoin d\'au moins 64 000 tokens de contexte, qu\'une carte de 8 GiB a réussi une tâche sur huit, et qu\'une RTX 5060 Ti de 16 GiB a exécuté Gemma 4 E4B en Q8_0 avec 131 072 tokens et donné les résultats les plus complets. PromptQuorum n\'a pas réalisé ces tests.',
          },
          {
            q: 'De combien de RAM a-t-on besoin pour un LLM local ?',
            a: 'Si le modèle tient entièrement en VRAM, la RAM système compte peu. Selon la FAQ d\'Ollama (lue le 23 décembre 2026), un modèle qui ne tient pas est réparti entre GPU et mémoire système, affiché par exemple comme 48%/52% CPU/GPU, et PC Games Hardware (en allemand, 25 septembre 2026) rapporte que LTT Labs a constaté une perte de performances importante avec le déchargement. La partie qui déborde doit tenir en RAM ; voir <a href="/fr/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">combien de RAM nécessite un modèle 7B</a>.',
          },
          {
            q: 'Les modèles à mélange d\'experts demandent-ils moins de VRAM ?',
            a: 'Pas selon la taille de leur fichier. D\'après la fiche du modèle Qwen3-30B-A3B (lue le 23 décembre 2026), il compte 30,5B de paramètres au total et 3,3B activés par token, mais la bibliothèque Ollama indique un téléchargement de 19 Go pour qwen3:30b-a3b, proche des 20 Go du modèle dense qwen3:32b. Le guide de Contabo (lu le 23 décembre 2026) indique que tous les experts doivent rester en mémoire, car n\'importe quel token peut être dirigé vers n\'importe quel expert.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Bibliothèque Ollama : Llama 3.2](https://ollama.com/library/llama3.2/tags) — taille de téléchargement du 3B',
          '[Bibliothèque Ollama : Llama 3.1](https://ollama.com/library/llama3.1/tags) — tailles de quantification du 8B',
          '[Bibliothèque Ollama : Llama 3.3](https://ollama.com/library/llama3.3/tags) — taille de téléchargement du 70B',
          '[Bibliothèque Ollama : Qwen3](https://ollama.com/library/qwen3/tags) — tailles de téléchargement 14B, 32B et 30B-A3B',
          '[Bibliothèque Ollama : Qwen3.5](https://ollama.com/library/qwen3.5/tags) — tailles de téléchargement 9B et 27B',
          '[Bibliothèque Ollama : Gemma 4](https://ollama.com/library/gemma4/tags) — taille de téléchargement du 12B',
          '[Bibliothèque Ollama : gpt-oss](https://ollama.com/library/gpt-oss) — taille de téléchargement du 20B',
          '[Documentation Ollama : longueur de contexte (en anglais)](https://docs.ollama.com/context-length) — contexte par défaut selon la VRAM, conseil de 64000 tokens',
          '[Documentation Ollama : FAQ (en anglais)](https://docs.ollama.com/faq) — ollama ps, num_ctx, quantification du cache KV',
          '[Hugging Face : config.json de Qwen3-14B](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — couches, têtes KV, dimension de tête',
          '[Hugging Face : fiche du modèle Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B) — paramètres totaux et actifs',
          '[Flavio Copes : LLM VRAM requirements guide (en anglais)](https://flaviocopes.com/llm-vram-requirements/) — part utilisable de la mémoire GPU (mis à jour le 15 décembre 2026)',
          '[Contabo : How Much VRAM Do You Need to Run an LLM? Model Size Guide (en anglais)](https://contabo.com/blog/how-much-vram-for-llm/) — mémoire des modèles à mélange d\'experts',
          '[PC Games Hardware (en allemand) : Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — tests d\'agents de LTT Labs (25 septembre 2026)',
        ],
      },
      relatedReading: {
        title: 'Lectures associées',
        items: [
          '[Guide VRAM complet pour les LLMs locaux](/fr/local-llms/how-much-vram-local-llm)',
          '[Combien de RAM nécessite un modèle 7B](/fr/prompt-bites/how-much-ram-for-7b-model)',
          '[Les meilleurs LLMs locaux pour 6 Go de VRAM](/fr/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-ja.webp',
    title: 'ローカルLLMに必要なVRAM量は？',
    seoTitle: 'ローカルLLMのVRAM目安：容量別とコンテキスト 2026',
    metaDescription: 'VRAMにはモデルファイルとコンテキストキャッシュが載ります。Ollamaライブラリのダウンロードサイズから、4GBから48GBまでのカードごとの目安とQ4_K_Mの計算を整理しました。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'VRAMにはモデルファイルと、プロンプトの長さに応じて増えるコンテキストキャッシュが載ります。Ollamaライブラリ（2026年12月23日に読み取り）によると、Q4_K_Mのダウンロードサイズは Llama 3.2 3B が2.0GB、Llama 3.1 8B が4.9GB、Qwen3 14B が9.3GBです。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMにはどれくらいのVRAMが必要ですか？',
        answer: 'Ollamaライブラリ（2026年12月23日に読み取り）によると、Q4_K_Mのダウンロードサイズは Llama 3.2 3B が2.0GB、Llama 3.1 8B が4.9GB、Qwen3 14B が9.3GB、Llama 3.3 70B が43GBです。これにコンテキストキャッシュを足します。PromptQuorumの計算では、Qwen3 14Bで1,000トークンあたり約0.16GBです。ドライバーと画面表示の分の余裕も残してください。',
        bullets: [
          '4GB：Llama 3.2 3B（ダウンロード2.0GB）',
          '6GB：Llama 3.1 8B Q4_K_M（ダウンロード4.9GB、残りは約1.1GB）',
          '8GB：Qwen3.5 9B（Ollamaの掲載値で6.6GB）',
          '12GB：Gemma 4 12B（8.0GB）、Qwen3 14B（9.3GB）',
          '24GB以上：Qwen3.5 27B（17GB）。Llama 3.3 70BのQ4_K_Mは43GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'VRAMにはモデルファイル、コンテキスト長に応じたKVキャッシュ、実行時のオーバーヘッドが載るため、ダウンロードサイズは合計の最初の項目にすぎません',
          'Ollamaライブラリ（2026年12月23日に読み取り）によると、Q4_K_Mのダウンロードサイズは Llama 3.2 3B が2.0GB、Llama 3.1 8B が4.9GB、Qwen3 14B が9.3GB、Qwen3 32B が20GBです',
          'PromptQuorumがQwen3 14Bの設定から計算したところ、16ビットのキャッシュは1,000トークンあたり約0.16GBで、4,096トークンで約0.7GB、32,768トークンで5.4GBです',
          'Llama 3.3 70BのQ4_K_Mは43GB（Ollamaライブラリ）です。24GBのカード1枚には載らず、24GBのカード2枚でもキャッシュとオーバーヘッドに残るのは約5GBです',
          'Ollamaのドキュメントによると、エージェントやコーディングツールには64000トークン以上のコンテキストを使うべきで、短いチャットよりはるかに多くのVRAMが必要になることがあります。ここにある数値はダウンロードサイズと計算値であり、PromptQuorumの測定値ではありません',
        ],
      },
      body1: {
        title: 'モデルサイズ別のVRAM要件',
        content: [
          '<strong>VRAMには、モデルファイルに加えてコンテキストキャッシュと実行時のオーバーヘッドが載ります。</strong>ファイルサイズについては、PromptQuorumはパラメータ数（十億単位）×0.6 ≈ Q4_K_MでのGB数という目安を使います。これはPromptQuorum独自の計算で、測定値ではありません。2026年12月23日に読み取ったOllamaライブラリのQ4_K_Mダウンロードサイズと比べると、この式は3Bで1.8GB（掲載値2.0GB）、8Bで4.8GB（4.9GB）、14Bで8.4GB（9.3GB）、32Bで19.2GB（20GB）、70Bで42GB（43GB）になります。掲載値より0.1〜1GB小さく出るので、下限の目安として使ってください。数値はダウンロードサイズと計算値で、PromptQuorumの測定値ではありません。',
          '表では、VRAM容量ごとにOllamaライブラリの4ビットモデルを例として挙げています。「キャッシュ用の残り」はVRAMからダウンロードサイズを引いた値で、ドライバー、画面表示、実行時の分はまだ引いていません。<a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a>は、専用GPUのメモリの約90％が使えると見積もっています（ページは2026年12月15日に更新）。',
          '6GBのカードでは、Llama 3.1 8Bの4.9GBをダウンロードすると残りは約1.1GBで、長いコンテキストを使うと使い切ることがあります。頼る前に<code>ollama ps</code>で実際の配分を確認してください。6GBクラスについては<a href="/ja/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">6GB VRAM向けのおすすめローカルLLM</a>をご覧ください。',
        ],
        columns: ['VRAM', '例のモデル（4ビット）', 'ダウンロード', 'キャッシュ用の残り'],
        rows: [
          { 'VRAM': '4GB', '例のモデル（4ビット）': 'Llama 3.2 3B Q4_K_M', 'ダウンロード': '2.0GB', 'キャッシュ用の残り': '2.0GB' },
          { 'VRAM': '6GB', '例のモデル（4ビット）': 'Llama 3.1 8B Q4_K_M', 'ダウンロード': '4.9GB', 'キャッシュ用の残り': '1.1GB' },
          { 'VRAM': '8GB', '例のモデル（4ビット）': 'Qwen3.5 9B Q4_K_M', 'ダウンロード': '6.6GB', 'キャッシュ用の残り': '1.4GB' },
          { 'VRAM': '12GB', '例のモデル（4ビット）': 'Qwen3 14B Q4_K_M', 'ダウンロード': '9.3GB', 'キャッシュ用の残り': '2.7GB' },
          { 'VRAM': '12GB', '例のモデル（4ビット）': 'Gemma 4 12B Q4_K_M', 'ダウンロード': '8.0GB', 'キャッシュ用の残り': '4.0GB' },
          { 'VRAM': '16GB', '例のモデル（4ビット）': 'gpt-oss 20B（MXFP4）', 'ダウンロード': '14GB', 'キャッシュ用の残り': '2.0GB' },
          { 'VRAM': '24GB', '例のモデル（4ビット）': 'Qwen3.5 27B Q4_K_M', 'ダウンロード': '17GB', 'キャッシュ用の残り': '7.0GB' },
          { 'VRAM': '48GB', '例のモデル（4ビット）': 'Llama 3.3 70B Q4_K_M', 'ダウンロード': '43GB', 'キャッシュ用の残り': '5.0GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VRAMにはモデルファイルとコンテキストキャッシュが載ります。Ollamaライブラリ（2026年12月23日に読み取り）によると、Q4_K_Mのダウンロードサイズは Llama 3.2 3B が2.0GB、Llama 3.1 8B が4.9GB、Qwen3 14B が9.3GBです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルのダウンロードサイズに、自分のコンテキスト長に合うキャッシュを足し、その合計をカードのVRAMからドライバーと画面表示の分を引いた値と比べます。結果はollama psで確認してください。',
          },
        ],
      },
      body2: {
        title: 'コンテキスト長はモデルファイルの上に積み上がる',
        content: [
          '<strong>KVキャッシュはコンテキスト長に比例して増え、モデルファイルに加えてVRAMを使います。</strong>1トークンあたりのサイズは、レイヤー数×KVヘッド数×ヘッド次元×1値あたりのバイト数×2で、アーキテクチャの値はモデルの<code>config.json</code>に載っています。<a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">Qwen3 14Bの設定</a>（2026年12月23日に読み取り）では、40レイヤー、KVヘッド8、ヘッド次元128なので、16ビットのキャッシュは2×40×8×128×2＝163,840バイト／トークン、つまり1,000トークンあたり約0.16GBです。これはPromptQuorumの計算で測定値ではなく、他のモデルでは異なります。またこの設定のネイティブなコンテキストは40,960トークンです。',
          'Ollamaは、VRAMに応じて既定のコンテキスト長を選びます。<a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">コンテキスト長のページ</a>（2026年12月23日に読み取り）によると、24GiB未満は4kトークン、24〜48GiBは32k、48GiB以上は256kで、Web検索、エージェント、コーディングツールのように大きなコンテキストが必要な作業は64000トークン以上に設定すべきとされています。Qwen3 14Bと同じトークンあたりのサイズのモデルなら、64,000トークンだけで約10.5GBのキャッシュになります。エージェント用途では、短いチャットよりはるかに多くのVRAMが必要になることがあります。',
          'Ollamaはキャッシュを8ビットで保持することもできます。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a>（2026年12月23日に読み取り）によると、<code>OLLAMA_KV_CACHE_TYPE=q8_0</code>は既定のf16の約半分のメモリで済み、精度の低下はごくわずかです。q4_0は約4分の1で、低下は小〜中程度であり、大きなコンテキストでは目立つことがあります。K/Vキャッシュの量子化は、Flash Attentionが有効な場合に適用されます。',
          '12GBのカードでQwen3 14Bの数値を使った例です。ダウンロード9.3GBに4,096トークンのキャッシュ0.7GBを足すと約10.0GBで収まります。32,768トークンではキャッシュが5.4GB増えて合計約14.7GBになり、収まりません。表は同じサイズ感のモデルでのキャッシュを示します。',
        ],
        columns: ['コンテキスト（トークン）', 'f16キャッシュ', 'q8_0キャッシュ（約半分）'],
        rows: [
          { 'コンテキスト（トークン）': '4,096', 'f16キャッシュ': '0.7GB', 'q8_0キャッシュ（約半分）': '0.3GB' },
          { 'コンテキスト（トークン）': '8,192', 'f16キャッシュ': '1.3GB', 'q8_0キャッシュ（約半分）': '0.7GB' },
          { 'コンテキスト（トークン）': '32,768', 'f16キャッシュ': '5.4GB', 'q8_0キャッシュ（約半分）': '2.7GB' },
        ],
      },
      body3: {
        title: 'VRAMが足りないとき',
        content: [
          'モデルとキャッシュがVRAMを超える場合、選択肢は4つあります。より小さい、またはビット数の少ないファイルを選ぶ（Llama 3.1 8Bでは、OllamaライブラリにQ5_K_Mが5.7GB、Q4_K_Mが4.9GB、Q3_K_Sが3.7GBと載っています）、<code>/set parameter num_ctx 4096</code>でコンテキストを減らす、前述のようにキャッシュを8ビットにする、残りのレイヤーをOllamaにシステムRAMへ置かせる、の4つです。',
          'CPUへのオフロードは動きますが、速度が落ちます。Ollamaのコンテキスト長のページは、最高の性能を得るにはCPUへのオフロードを避けるよう勧めています。<code>ollama ps</code>で配分を確認できます。OllamaのFAQ（2026年12月23日に読み取り）によると、PROCESSOR列はモデルがVRAMに全部載っていれば<code>100% GPU</code>、一部がシステムメモリにあれば<code>48%/52% CPU/GPU</code>のような配分を示します。',
          '日本語の実例として、DevelopersIOの記事（2026年7月4日付、2026年12月23日に読み取り）では、VRAM 16GBのRadeon RX 7800 XT環境で<code>ollama ps</code>が ornith:9b を5.3GB・100% GPU、ornith:35b を21GB・27%/73% CPU/GPUと表示しています。PromptQuorumはこれを試していません。',
          'コンテキストを減らして節約できるのはキャッシュだけです。Qwen3 14Bのトークンあたりのサイズなら、4,096から2,048トークンへ減らしても空くのは約0.3GBで、小さいファイルに替えれば数GB節約できます。',
          'モデルサイズ別の詳しい内訳とVRAM見積もりの計算は、<a href="/ja/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">ローカルLLM向けVRAM完全ガイド</a>をご覧ください。7Bクラスについては<a href="/ja/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7Bモデルに必要なRAM</a>をご覧ください。',
          'より強力なカードがまだ予算に収まらない場合は、GPUを時間単位で貸し出す事業者を比べてみてください。<a href="/ja/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">VRAMの足りるGPUがない？レンタルしましょう</a>。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'VRAMに関するクイック回答',
        faqs: [
          {
            q: '8 GB VRAMはローカルLLMに十分ですか？',
            a: 'モデルとコンテキスト次第です。Ollamaライブラリ（2026年12月23日に読み取り）によると、Qwen3.5 9BのQ4_K_Mは6.6GB、Llama 3.1 8BのQ5_K_Mは5.7GBで、8GBのカードではキャッシュ用に1.4〜2.3GBが残ります。PC Games Hardware（ドイツ語、2026年9月25日）は、LTT Labsのエージェントテストで8GiBのRTX 5060が8つ中1つのタスクを完了したと伝えており、LTT Labsはローカルのテスト利用や限られた用途には8GiBで足りると今も見ています。PromptQuorumはこれらのテストを実施していません。',
          },
          {
            q: '4 GB VRAMで7Bモデルを動かせますか？',
            a: 'Q4_K_Mでは動きません。Ollamaライブラリ（2026年12月23日に読み取り）によると、Llama 3.1 8BのQ4_K_Mのダウンロードサイズは4.9GBで、カードの容量を超えます。ビット数の少ないファイルは小さくなります（Q3_K_Sは3.7GB、Q2_Kは3.2GB）が、キャッシュと実行時に残るのは0.8GB以下です。Llama 3.2 3B（2.0GB）のような3Bモデルなら収まります。詳しくは<a href="/ja/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7Bモデルに必要なRAM</a>をご覧ください。',
          },
          {
            q: 'コンテキストウィンドウのサイズはVRAM使用量に影響しますか？',
            a: 'はい、KVキャッシュはコンテキストに比例して増えます。PromptQuorumがQwen3 14Bの設定（2026年12月23日に読み取り）から計算したところ、16ビットのキャッシュは1,000トークンあたり約0.16GBで、4,096トークンで約0.7GB、32,768トークンで5.4GBです。他のモデルでは異なります。式は、レイヤー数×KVヘッド数×ヘッド次元×1値あたりのバイト数×2です。',
          },
          {
            q: 'モデルが予想より多くのVRAMを使用している場合はどうすればいいですか？',
            a: '<code>ollama ps</code>を実行し、CONTEXT列とPROCESSOR列を見てください。Ollamaのドキュメント（2026年12月23日に読み取り）によると、<code>100% GPU</code>はモデルがVRAMに全部載っているという意味です。コンテキストが必要以上に大きければ、<code>ollama run</code>のセッションで<code>/set parameter num_ctx 4096</code>と入力するか、サーバー起動時に<code>OLLAMA_CONTEXT_LENGTH</code>を設定します。<code>OLLAMA_KV_CACHE_TYPE=q8_0</code>でキャッシュはおよそ半分になり、より小さい、またはビット数の少ないモデルファイルに替えるほうが、コンテキストを短くするより多く節約できます。',
          },
          {
            q: 'ローカルLLMのエージェント型ワークフローにはどれくらいのVRAMが必要ですか？',
            a: '短いチャットより多く必要です。Ollamaのコンテキスト長のページ（2026年12月23日に読み取り）によると、エージェントやコーディングツールには64000トークン以上を使うべきで、Qwen3 14Bと同じトークンあたりのサイズのモデルならモデルファイルとは別に約10.5GBのキャッシュになります。PC Games Hardware（ドイツ語、2026年9月25日）は、LTT LabsのHermesエージェントが64,000トークン以上のコンテキストを必要としたこと、8GiBのカードが8つ中1つのタスクを完了したこと、16GiBのRTX 5060 TiがGemma 4 E4BをQ8_0・131,072トークンで動かして最も完全な結果を出したことを伝えています。PromptQuorumはこれらのテストを実施していません。',
          },
          {
            q: 'ローカルLLMにはどれくらいのRAMが必要ですか？',
            a: 'モデルがVRAMに全部載るなら、システムRAMはあまり影響しません。OllamaのFAQ（2026年12月23日に読み取り）によると、載りきらないモデルはGPUとシステムメモリに分割され、たとえば48%/52% CPU/GPUと表示されます。PC Games Hardware（ドイツ語、2026年9月25日）は、LTT Labsがオフロードで大きな性能低下を確認したと伝えています。あふれた分はRAMに収まる必要があります。<a href="/ja/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7Bモデルに必要なRAM</a>をご覧ください。',
          },
          {
            q: 'Mixture-of-Experts（MoE）モデルは必要なVRAMが少なくなりますか？',
            a: 'ファイルサイズの面では少なくなりません。Qwen3-30B-A3Bのモデルカード（2026年12月23日に読み取り）によると、総パラメータは30.5B、トークンあたりの有効パラメータは3.3Bですが、Ollamaライブラリではqwen3:30b-a3bのダウンロードサイズが19GBで、密なモデルqwen3:32bの20GBに近い値です。Contaboのガイド（2026年12月23日に読み取り）によると、どのトークンもどのエキスパートに振り分けられる可能性があるため、すべてのエキスパートをメモリに置く必要があります。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollamaライブラリ：Llama 3.2](https://ollama.com/library/llama3.2/tags) — 3Bのダウンロードサイズ',
          '[Ollamaライブラリ：Llama 3.1](https://ollama.com/library/llama3.1/tags) — 8Bの量子化サイズ',
          '[Ollamaライブラリ：Llama 3.3](https://ollama.com/library/llama3.3/tags) — 70Bのダウンロードサイズ',
          '[Ollamaライブラリ：Qwen3](https://ollama.com/library/qwen3/tags) — 14B、32B、30B-A3Bのダウンロードサイズ',
          '[Ollamaライブラリ：Qwen3.5](https://ollama.com/library/qwen3.5/tags) — 9Bと27Bのダウンロードサイズ',
          '[Ollamaライブラリ：Gemma 4](https://ollama.com/library/gemma4/tags) — 12Bのダウンロードサイズ',
          '[Ollamaライブラリ：gpt-oss](https://ollama.com/library/gpt-oss) — 20Bのダウンロードサイズ',
          '[Ollamaドキュメント：コンテキスト長（英語）](https://docs.ollama.com/context-length) — VRAM別の既定コンテキスト、64000トークンの推奨',
          '[Ollamaドキュメント：FAQ（英語）](https://docs.ollama.com/faq) — ollama ps、num_ctx、KVキャッシュの量子化',
          '[Hugging Face：Qwen3-14Bのconfig.json](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — レイヤー数、KVヘッド数、ヘッド次元',
          '[Hugging Face：Qwen3-30B-A3Bのモデルカード](https://huggingface.co/Qwen/Qwen3-30B-A3B) — 総パラメータと有効パラメータ',
          '[Flavio Copes：LLM VRAM requirements guide（英語）](https://flaviocopes.com/llm-vram-requirements/) — GPUメモリの使用可能な割合（2026年12月15日更新）',
          '[Contabo：How Much VRAM Do You Need to Run an LLM? Model Size Guide（英語）](https://contabo.com/blog/how-much-vram-for-llm/) — Mixture-of-Expertsモデルのメモリ',
          '[PC Games Hardware（ドイツ語）：Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — LTT Labsのエージェントテスト（2026年9月25日）',
          '[DevelopersIO（日本語）：ゲーム用のPCでローカルLLMはどこまで動く？Ollamaで試してみた](https://dev.classmethod.jp/articles/local-llm-on-gaming-pc-ollama/) — Radeon RX 7800 XT（16GB）でのollama ps（2026年7月4日付）',
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[ローカルLLM向けVRAM完全ガイド](/ja/local-llms/how-much-vram-local-llm)',
          '[7Bモデルに必要なRAM](/ja/prompt-bites/how-much-ram-for-7b-model)',
          '[6GB VRAM向けのおすすめローカルLLM](/ja/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-zh.webp',
    title: '运行本地LLM需要多少显存？',
    seoTitle: '本地大模型需要多少显存？按档位与上下文 2026',
    metaDescription: '显存要装下模型文件和随提示词变长而增长的上下文缓存。依据 Ollama 模型库的下载大小，给出 4 GB 到 48 GB 显卡的分档和 Q4_K_M 推算。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      '显存要装下模型文件，以及随提示词变长而增长的上下文缓存。据 Ollama 模型库（读取于2026年12月23日），Q4_K_M 下载大小为：Llama 3.2 3B 为 2.0 GB，Llama 3.1 8B 为 4.9 GB，Qwen3 14B 为 9.3 GB。',
    quickAnswerTop: {
      zh: {
        question: '运行本地LLM需要多少显存？',
        answer: '据 Ollama 模型库（读取于2026年12月23日），Q4_K_M 下载大小为：Llama 3.2 3B 为 2.0 GB，Llama 3.1 8B 为 4.9 GB，Qwen3 14B 为 9.3 GB，Llama 3.3 70B 为 43 GB。再加上上下文缓存：据 PromptQuorum 推算，Qwen3 14B 每 1,000 个令牌约 0.16 GB。同时为驱动和显示留出余量。',
        bullets: [
          '4 GB：Llama 3.2 3B（下载 2.0 GB）',
          '6 GB：Llama 3.1 8B Q4_K_M（下载 4.9 GB，约剩 1.1 GB）',
          '8 GB：Qwen3.5 9B（Ollama 列出 6.6 GB）',
          '12 GB：Gemma 4 12B（8.0 GB）、Qwen3 14B（9.3 GB）',
          '24 GB 及以上：Qwen3.5 27B（17 GB）；Llama 3.3 70B 的 Q4_K_M 为 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '显存要装下模型文件、对应上下文长度的 KV 缓存和一部分运行开销，所以下载大小只是总量的第一项',
          '据 Ollama 模型库（读取于2026年12月23日），Q4_K_M 下载大小为：Llama 3.2 3B 为 2.0 GB，Llama 3.1 8B 为 4.9 GB，Qwen3 14B 为 9.3 GB，Qwen3 32B 为 20 GB',
          '据 PromptQuorum 依据 Qwen3 14B 配置的推算，16 位缓存每 1,000 个令牌约 0.16 GB：4,096 个令牌约 0.7 GB，32,768 个令牌为 5.4 GB',
          'Llama 3.3 70B 的 Q4_K_M 为 43 GB（Ollama 模型库）：一张 24 GB 显卡装不下，两张 24 GB 显卡留给缓存和开销的只剩约 5 GB',
          '据 Ollama 文档，智能体和编码工具应使用至少 64000 个令牌的上下文，所需显存可能远多于短对话；这里的数字都是下载大小和推算值，不是 PromptQuorum 的实测',
        ],
      },
      body1: {
        title: '按模型大小划分的显存需求',
        content: [
          '<strong>显存要装下模型文件，外加上下文缓存和运行开销。</strong>对于文件大小，PromptQuorum 采用经验公式：参数量（十亿）× 0.6 ≈ Q4_K_M 下的 GB 数，这是 PromptQuorum 自己的推算，不是实测。对照 Ollama 模型库在2026年12月23日读取的 Q4_K_M 下载大小，公式给出：3B 为 1.8 GB（列出 2.0 GB），8B 为 4.8 GB（4.9 GB），14B 为 8.4 GB（9.3 GB），32B 为 19.2 GB（20 GB），70B 为 42 GB（43 GB）。结果比列出值低 0.1 到 1 GB，所以只能当作下限。这些是下载大小和推算值，不是 PromptQuorum 的实测。',
          '表中为每个显存档位配了一个 Ollama 模型库里的 4 位示例模型。“缓存剩余”是显存减去下载大小，尚未扣除驱动、显示和运行的占用；<a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> 估计独立显卡约 90% 的显存可用（页面更新于2026年12月15日）。',
          '在 6 GB 显卡上，下载 4.9 GB 的 Llama 3.1 8B 后约剩 1.1 GB，较长的上下文可能把它用完；依赖之前请先用 <code>ollama ps</code> 查看实际的分配。6 GB 档位见<a href="/zh/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">适合 6 GB 显存的本地大模型</a>。',
        ],
        columns: ['显存', '示例模型（4位）', '下载大小', '缓存剩余'],
        rows: [
          { '显存': '4 GB', '示例模型（4位）': 'Llama 3.2 3B Q4_K_M', '下载大小': '2.0 GB', '缓存剩余': '2.0 GB' },
          { '显存': '6 GB', '示例模型（4位）': 'Llama 3.1 8B Q4_K_M', '下载大小': '4.9 GB', '缓存剩余': '1.1 GB' },
          { '显存': '8 GB', '示例模型（4位）': 'Qwen3.5 9B Q4_K_M', '下载大小': '6.6 GB', '缓存剩余': '1.4 GB' },
          { '显存': '12 GB', '示例模型（4位）': 'Qwen3 14B Q4_K_M', '下载大小': '9.3 GB', '缓存剩余': '2.7 GB' },
          { '显存': '12 GB', '示例模型（4位）': 'Gemma 4 12B Q4_K_M', '下载大小': '8.0 GB', '缓存剩余': '4.0 GB' },
          { '显存': '16 GB', '示例模型（4位）': 'gpt-oss 20B（MXFP4）', '下载大小': '14 GB', '缓存剩余': '2.0 GB' },
          { '显存': '24 GB', '示例模型（4位）': 'Qwen3.5 27B Q4_K_M', '下载大小': '17 GB', '缓存剩余': '7.0 GB' },
          { '显存': '48 GB', '示例模型（4位）': 'Llama 3.3 70B Q4_K_M', '下载大小': '43 GB', '缓存剩余': '5.0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '显存要装下模型文件和上下文缓存；据 Ollama 模型库（读取于2026年12月23日），Q4_K_M 下载大小为：Llama 3.2 3B 为 2.0 GB，Llama 3.1 8B 为 4.9 GB，Qwen3 14B 为 9.3 GB。',
          },
          {
            type: 'plain-terms',
            text: '取模型的下载大小，加上你的上下文长度对应的缓存，再把总量与显卡显存减去驱动和显示占用后的数值比较；最后用 ollama ps 检查实际结果。',
          },
        ],
      },
      body2: {
        title: '上下文长度会叠加在模型文件之上',
        content: [
          '<strong>KV 缓存随上下文长度线性增长，在模型文件之外再占用显存。</strong>每个令牌的大小等于 2 × 层数 × KV 头数 × 头维度 × 每个值的字节数，架构参数写在模型的 <code>config.json</code> 里。<a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">Qwen3 14B 的配置</a>（读取于2026年12月23日）给出 40 层、8 个 KV 头、头维度 128，因此 16 位缓存每个令牌占 2 × 40 × 8 × 128 × 2 = 163,840 字节，每 1,000 个令牌约 0.16 GB。这是 PromptQuorum 的推算而非实测；其他模型会有差异，而且该配置的原生上下文为 40,960 个令牌。',
          'Ollama 会根据显存选择默认上下文长度。据其<a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">上下文长度页面</a>（读取于2026年12月23日），不足 24 GiB 为 4k 个令牌，24 到 48 GiB 为 32k，48 GiB 及以上为 256k；网页搜索、智能体和编码工具这类需要大上下文的任务，应设置为至少 64000 个令牌。对于与 Qwen3 14B 每令牌大小相同的模型，仅 64,000 个令牌就约需 10.5 GB 缓存：智能体负载所需的显存可能远多于短对话。',
          'Ollama 也可以用 8 位保存缓存。其 <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a>（读取于2026年12月23日）称，<code>OLLAMA_KV_CACHE_TYPE=q8_0</code> 占用的内存约为默认 f16 的一半，精度损失很小；q4_0 约为四分之一，损失为小到中等，在大上下文下可能更明显；K/V 缓存量化在启用 Flash Attention 时适用。',
          '以 12 GB 显卡和 Qwen3 14B 的数字为例：下载 9.3 GB，加上 4,096 个令牌的缓存 0.7 GB，合计约 10.0 GB，装得下；32,768 个令牌时缓存增加 5.4 GB，合计约 14.7 GB，装不下。下表给出同样规格模型的缓存大小。',
        ],
        columns: ['上下文（令牌）', 'f16缓存', 'q8_0缓存（约一半）'],
        rows: [
          { '上下文（令牌）': '4,096', 'f16缓存': '0.7 GB', 'q8_0缓存（约一半）': '0.3 GB' },
          { '上下文（令牌）': '8,192', 'f16缓存': '1.3 GB', 'q8_0缓存（约一半）': '0.7 GB' },
          { '上下文（令牌）': '32,768', 'f16缓存': '5.4 GB', 'q8_0缓存（约一半）': '2.7 GB' },
        ],
      },
      body3: {
        title: '显存不够时怎么办',
        content: [
          '如果模型和缓存超出显存，有四个选择：换更小或位数更少的文件（Llama 3.1 8B 在 Ollama 模型库中，Q5_K_M 为 5.7 GB，Q4_K_M 为 4.9 GB，Q3_K_S 为 3.7 GB）；用 <code>/set parameter num_ctx 4096</code> 缩短上下文；按前文所述把缓存改为 8 位；或让 Ollama 把剩余的层放进系统内存。',
          '卸载到 CPU 能运行，但会损失速度：Ollama 的上下文长度页面建议，为获得最佳性能，应避免把模型卸载到 CPU。运行 <code>ollama ps</code> 可以看到分配情况：据 Ollama FAQ（读取于2026年12月23日），模型完全装进显存时，PROCESSOR 列显示 <code>100% GPU</code>，部分在系统内存时则显示类似 <code>48%/52% CPU/GPU</code> 的比例。',
          '缩短上下文只能节省缓存：按 Qwen3 14B 的每令牌大小，从 4,096 减到 2,048 个令牌只腾出约 0.3 GB，而换更小的文件能省下数 GB。',
          '想看按模型大小划分的完整表格和显存估算的算法，请见<a href="/zh/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">本地大模型显存完整指南</a>。7B 档位请见<a href="/zh/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 模型需要多少内存</a>。',
          '如果更强的显卡暂时超出预算，可以比较按小时出租 GPU 的服务商：<a href="/zh/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">没有足够显存的 GPU？租一块</a>。',
        ],
      },
      faq: {
        id: 'faq',
        title: '显存快速解答',
        faqs: [
          {
            q: '8 GB显存足够运行本地LLM吗？',
            a: '取决于模型和上下文。据 Ollama 模型库（读取于2026年12月23日），Qwen3.5 9B 的 Q4_K_M 下载为 6.6 GB，Llama 3.1 8B 的 Q5_K_M 为 5.7 GB，在 8 GB 显卡上留给缓存的约为 1.4 到 2.3 GB。PC Games Hardware（德语，2026年9月25日）报道，在 LTT Labs 的智能体测试中，8 GiB 的 RTX 5060 完成了八项任务中的一项，而 LTT Labs 仍认为 8 GiB 足够尝试本地 AI 或做有限的任务。PromptQuorum 没有做过这些测试。',
          },
          {
            q: '4 GB显存能运行7B模型吗？',
            a: '用 Q4_K_M 不行。据 Ollama 模型库（读取于2026年12月23日），Llama 3.1 8B 的 Q4_K_M 下载大小为 4.9 GB，超过显卡容量。位数更少的文件更小（Q3_K_S 为 3.7 GB，Q2_K 为 3.2 GB），但留给缓存和运行的只有 0.8 GB 或更少。像 Llama 3.2 3B（2.0 GB）这样的 3B 模型则装得下。完整对照见<a href="/zh/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 模型需要多少内存</a>。',
          },
          {
            q: '上下文窗口大小会影响显存使用量吗？',
            a: '会，KV 缓存随上下文线性增长。据 PromptQuorum 依据 Qwen3 14B 配置（读取于2026年12月23日）的推算，16 位缓存每 1,000 个令牌约 0.16 GB：4,096 个令牌约 0.7 GB，32,768 个令牌为 5.4 GB。其他模型会有差异；公式是 2 × 层数 × KV 头数 × 头维度 × 每个值的字节数。',
          },
          {
            q: '如果模型占用的显存超出预期怎么办？',
            a: '运行 <code>ollama ps</code>，查看 CONTEXT 和 PROCESSOR 两列；据 Ollama 文档（读取于2026年12月23日），<code>100% GPU</code> 表示模型完全装进了显存。如果上下文比需要的大，可在 <code>ollama run</code> 会话中输入 <code>/set parameter num_ctx 4096</code>，或在启动服务时设置 <code>OLLAMA_CONTEXT_LENGTH</code>。<code>OLLAMA_KV_CACHE_TYPE=q8_0</code> 可把缓存减到约一半，换成更小或位数更少的模型文件比缩短上下文省得更多。',
          },
          {
            q: '本地大模型的智能体工作流需要多少显存？',
            a: '比短对话更多。据 Ollama 上下文长度页面（读取于2026年12月23日），智能体和编码工具应使用至少 64000 个令牌，对于与 Qwen3 14B 每令牌大小相同的模型，约需 10.5 GB 缓存，另外还要加上模型文件。PC Games Hardware（德语，2026年9月25日）报道，LTT Labs 的 Hermes 智能体需要至少 64,000 个令牌的上下文，8 GiB 显卡完成了八项任务中的一项，16 GiB 的 RTX 5060 Ti 以 Q8_0 和 131,072 个令牌运行 Gemma 4 E4B，给出了最完整的结果。PromptQuorum 没有做过这些测试。',
          },
          {
            q: '本地大模型需要多少内存（RAM）？',
            a: '如果模型完全装进显存，系统内存的影响不大。据 Ollama FAQ（读取于2026年12月23日），装不下的模型会拆分到 GPU 和系统内存，例如显示为 48%/52% CPU/GPU；PC Games Hardware（德语，2026年9月25日）报道，LTT Labs 发现卸载会带来相当大的性能损失。溢出的部分必须装进内存；见<a href="/zh/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 模型需要多少内存</a>。',
          },
          {
            q: '混合专家（MoE）模型需要的显存更少吗？',
            a: '按文件大小来说并不少。据 Qwen3-30B-A3B 模型卡（读取于2026年12月23日），它总共有 30.5B 参数，每个令牌激活 3.3B，但 Ollama 模型库中 qwen3:30b-a3b 的下载大小为 19 GB，与稠密模型 qwen3:32b 的 20 GB 接近。Contabo 的指南（读取于2026年12月23日）指出，所有专家都必须留在内存中，因为任何令牌都可能被路由到任何专家。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ollama 模型库：Llama 3.2](https://ollama.com/library/llama3.2/tags) — 3B 的下载大小',
          '[Ollama 模型库：Llama 3.1](https://ollama.com/library/llama3.1/tags) — 8B 的量化大小',
          '[Ollama 模型库：Llama 3.3](https://ollama.com/library/llama3.3/tags) — 70B 的下载大小',
          '[Ollama 模型库：Qwen3](https://ollama.com/library/qwen3/tags) — 14B、32B 和 30B-A3B 的下载大小',
          '[Ollama 模型库：Qwen3.5](https://ollama.com/library/qwen3.5/tags) — 9B 和 27B 的下载大小',
          '[Ollama 模型库：Gemma 4](https://ollama.com/library/gemma4/tags) — 12B 的下载大小',
          '[Ollama 模型库：gpt-oss](https://ollama.com/library/gpt-oss) — 20B 的下载大小',
          '[Ollama 文档：上下文长度（英文）](https://docs.ollama.com/context-length) — 按显存划分的默认上下文，64000 个令牌的建议',
          '[Ollama 文档：FAQ（英文）](https://docs.ollama.com/faq) — ollama ps、num_ctx、KV 缓存量化',
          '[Hugging Face：Qwen3-14B 的 config.json](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — 层数、KV 头数、头维度',
          '[Hugging Face：Qwen3-30B-A3B 模型卡](https://huggingface.co/Qwen/Qwen3-30B-A3B) — 总参数与激活参数',
          '[Flavio Copes：LLM VRAM requirements guide（英文）](https://flaviocopes.com/llm-vram-requirements/) — GPU 显存的可用比例（更新于2026年12月15日）',
          '[Contabo：How Much VRAM Do You Need to Run an LLM? Model Size Guide（英文）](https://contabo.com/blog/how-much-vram-for-llm/) — 混合专家模型的内存',
          '[PC Games Hardware（德语）：Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — LTT Labs 的智能体测试（2026年9月25日）',
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[本地大模型显存完整指南](/zh/local-llms/how-much-vram-local-llm)',
          '[7B 模型需要多少内存](/zh/prompt-bites/how-much-ram-for-7b-model)',
          '[适合 6 GB 显存的本地大模型](/zh/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-pt.webp',
    title: 'Quanta VRAM você precisa para um LLM local?',
    seoTitle: 'Quanta VRAM para um LLM local? Faixas e contexto 2026',
    metaDescription: 'A VRAM comporta o arquivo do modelo e um cache de contexto. Tamanhos de download do Ollama para placas de 4 a 48 GB, conta em Q4_K_M e cache por contexto.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'A VRAM comporta o arquivo do modelo e um cache de contexto que cresce com o prompt. Segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), Q4_K_M ocupa 2,0 GB (Llama 3.2 3B), 4,9 GB (Llama 3.1 8B), 9,3 GB (Qwen3 14B).',
    quickAnswerTop: {
      pt: {
        question: 'Quanta VRAM você precisa para um LLM local?',
        answer: 'Segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), os downloads Q4_K_M são 2,0 GB para o Llama 3.2 3B, 4,9 GB para o Llama 3.1 8B, 9,3 GB para o Qwen3 14B e 43 GB para o Llama 3.3 70B. Some o cache de contexto, cerca de 0,16 GB a cada 1.000 tokens com o Qwen3 14B segundo a conta da PromptQuorum, e deixe folga para o driver e a tela.',
        bullets: [
          '4 GB: Llama 3.2 3B (2,0 GB de download)',
          '6 GB: Llama 3.1 8B Q4_K_M (4,9 GB de download, sobram cerca de 1,1 GB)',
          '8 GB: Qwen3.5 9B (6,6 GB segundo o Ollama)',
          '12 GB: Gemma 4 12B (8,0 GB), Qwen3 14B (9,3 GB)',
          '24 GB ou mais: Qwen3.5 27B (17 GB); o Llama 3.3 70B em Q4_K_M tem 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A VRAM precisa comportar o arquivo do modelo, o cache KV do seu tamanho de contexto e um pouco de sobrecarga de execução: o tamanho do download é só a primeira parcela do total',
          'Segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), os downloads Q4_K_M são 2,0 GB para o Llama 3.2 3B, 4,9 GB para o Llama 3.1 8B, 9,3 GB para o Qwen3 14B e 20 GB para o Qwen3 32B',
          'Segundo a conta da PromptQuorum a partir da configuração do Qwen3 14B, um cache de 16 bits custa cerca de 0,16 GB a cada 1.000 tokens: cerca de 0,7 GB com 4.096 tokens e 5,4 GB com 32.768 tokens',
          'O Llama 3.3 70B em Q4_K_M tem 43 GB (biblioteca do Ollama): uma placa de 24 GB não o comporta, e duas placas de 24 GB deixam cerca de 5 GB para o cache e a sobrecarga',
          'Segundo a documentação do Ollama, agentes e ferramentas de código deveriam usar pelo menos 64000 tokens de contexto, o que pode exigir bem mais VRAM do que conversas curtas; todos os números aqui são tamanhos de download e contas, não medições da PromptQuorum',
        ],
      },
      body1: {
        title: 'Requisitos de VRAM por tamanho de modelo',
        content: [
          '<strong>A VRAM precisa comportar o arquivo do modelo, mais o cache de contexto e a sobrecarga de execução.</strong> Para o arquivo, o PromptQuorum usa a regra prática parâmetros em bilhões × 0,6 ≈ GB em Q4_K_M, um cálculo próprio e não uma medição. Comparada com os tamanhos de download Q4_K_M da biblioteca do Ollama, lidos em 23 de dezembro de 2026, a regra dá 1,8 GB para um modelo de 3B (listado: 2,0 GB), 4,8 GB para 8B (4,9 GB), 8,4 GB para 14B (9,3 GB), 19,2 GB para 32B (20 GB) e 42 GB para 70B (43 GB). Ela fica de 0,1 a 1 GB abaixo: use-a como piso. São tamanhos de download e contas, não medições da PromptQuorum.',
          'A tabela associa a cada tamanho de VRAM um modelo de exemplo de 4 bits da biblioteca do Ollama. «Sobra para cache» é a VRAM menos o download, antes da parte do driver, da tela e da execução; <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> estima que cerca de 90 % da memória de uma GPU dedicada é utilizável (página atualizada em 15 de dezembro de 2026).',
          'Em uma placa de 6 GB, o download de 4,9 GB do Llama 3.1 8B deixa cerca de 1,1 GB, que um contexto longo pode esgotar; confira a divisão real com <code>ollama ps</code> antes de confiar. Para a faixa de 6 GB, veja <a href="/pt/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">os melhores LLMs locais para 6 GB de VRAM</a>.',
        ],
        columns: ['VRAM', 'Modelo exemplo (4 bits)', 'Download', 'Sobra para cache'],
        rows: [
          { 'VRAM': '4 GB', 'Modelo exemplo (4 bits)': 'Llama 3.2 3B Q4_K_M', 'Download': '2,0 GB', 'Sobra para cache': '2,0 GB' },
          { 'VRAM': '6 GB', 'Modelo exemplo (4 bits)': 'Llama 3.1 8B Q4_K_M', 'Download': '4,9 GB', 'Sobra para cache': '1,1 GB' },
          { 'VRAM': '8 GB', 'Modelo exemplo (4 bits)': 'Qwen3.5 9B Q4_K_M', 'Download': '6,6 GB', 'Sobra para cache': '1,4 GB' },
          { 'VRAM': '12 GB', 'Modelo exemplo (4 bits)': 'Qwen3 14B Q4_K_M', 'Download': '9,3 GB', 'Sobra para cache': '2,7 GB' },
          { 'VRAM': '12 GB', 'Modelo exemplo (4 bits)': 'Gemma 4 12B Q4_K_M', 'Download': '8,0 GB', 'Sobra para cache': '4,0 GB' },
          { 'VRAM': '16 GB', 'Modelo exemplo (4 bits)': 'gpt-oss 20B (MXFP4)', 'Download': '14 GB', 'Sobra para cache': '2,0 GB' },
          { 'VRAM': '24 GB', 'Modelo exemplo (4 bits)': 'Qwen3.5 27B Q4_K_M', 'Download': '17 GB', 'Sobra para cache': '7,0 GB' },
          { 'VRAM': '48 GB', 'Modelo exemplo (4 bits)': 'Llama 3.3 70B Q4_K_M', 'Download': '43 GB', 'Sobra para cache': '5,0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A VRAM precisa comportar o arquivo do modelo e um cache de contexto; segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), um download Q4_K_M tem 2,0 GB para o Llama 3.2 3B, 4,9 GB para o Llama 3.1 8B e 9,3 GB para o Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Pegue o tamanho de download do modelo, some o cache do seu tamanho de contexto e compare o total com a VRAM da sua placa menos a parte do driver e da tela; depois confira o resultado com ollama ps.',
          },
        ],
      },
      body2: {
        title: 'O tamanho do contexto se soma ao arquivo do modelo',
        content: [
          '<strong>O cache KV cresce de forma linear com o tamanho do contexto e ocupa VRAM além do arquivo do modelo.</strong> O tamanho por token é 2 × camadas × cabeças KV × dimensão da cabeça × bytes por valor, e os dados da arquitetura estão no <code>config.json</code> do modelo. A <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">configuração do Qwen3 14B</a> (lida em 23 de dezembro de 2026) indica 40 camadas, 8 cabeças KV e dimensão de cabeça 128; um cache de 16 bits ocupa então 2 × 40 × 8 × 128 × 2 = 163.840 bytes por token, cerca de 0,16 GB a cada 1.000 tokens. É uma conta da PromptQuorum, não uma medição; outros modelos diferem, e essa configuração define um contexto nativo de 40.960 tokens.',
          'O Ollama escolhe o tamanho de contexto padrão conforme a VRAM. Segundo a <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">página sobre tamanho de contexto</a> (lida em 23 de dezembro de 2026), são 4k tokens abaixo de 24 GiB, 32k entre 24 e 48 GiB e 256k a partir de 48 GiB, e tarefas que pedem muito contexto, como busca na web, agentes e ferramentas de código, deveriam ser ajustadas para pelo menos 64000 tokens. Para um modelo com o tamanho por token do Qwen3 14B, 64.000 tokens seriam sozinhos cerca de 10,5 GB de cache: cargas com agentes podem exigir bem mais VRAM do que conversas curtas.',
          'O Ollama também pode guardar o cache em 8 bits. A <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a> (lida em 23 de dezembro de 2026) diz que <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> usa cerca de metade da memória do f16 padrão com perda de precisão muito pequena, que o q4_0 usa cerca de um quarto com perda de pequena a média, mais perceptível em contextos grandes, e que a quantização do cache K/V se aplica quando o Flash Attention está ativado.',
          'Exemplo para uma placa de 12 GB com os números do Qwen3 14B: o download de 9,3 GB mais 0,7 GB de cache com 4.096 tokens somam cerca de 10,0 GB e cabem; com 32.768 tokens o cache soma 5,4 GB, cerca de 14,7 GB no total, e não cabe. A tabela mostra o cache para esse mesmo porte de modelo.',
        ],
        columns: ['Contexto (tokens)', 'Cache f16', 'Cache q8_0 (~metade)'],
        rows: [
          { 'Contexto (tokens)': '4.096', 'Cache f16': '0,7 GB', 'Cache q8_0 (~metade)': '0,3 GB' },
          { 'Contexto (tokens)': '8.192', 'Cache f16': '1,3 GB', 'Cache q8_0 (~metade)': '0,7 GB' },
          { 'Contexto (tokens)': '32.768', 'Cache f16': '5,4 GB', 'Cache q8_0 (~metade)': '2,7 GB' },
        ],
      },
      body3: {
        title: 'Quando a sua VRAM não basta',
        content: [
          'Se um modelo e seu cache passam da sua VRAM, você tem quatro opções: escolher um arquivo menor ou com menos bits (para o Llama 3.1 8B, a biblioteca do Ollama lista Q5_K_M com 5,7 GB, Q4_K_M com 4,9 GB e Q3_K_S com 3,7 GB), reduzir o contexto com <code>/set parameter num_ctx 4096</code>, guardar o cache em 8 bits como descrito acima, ou deixar o Ollama colocar as camadas restantes na RAM do sistema.',
          'O descarregamento para a CPU funciona, mas custa velocidade: a página do Ollama sobre tamanho de contexto recomenda evitar o descarregamento para a CPU para obter o melhor desempenho. Execute <code>ollama ps</code> para ver a divisão: segundo a FAQ do Ollama (lida em 23 de dezembro de 2026), a coluna PROCESSOR mostra <code>100% GPU</code> quando o modelo cabe inteiro na VRAM e uma divisão como <code>48%/52% CPU/GPU</code> quando parte está na memória do sistema.',
          'Reduzir o contexto só economiza cache: com o tamanho por token do Qwen3 14B, passar de 4.096 para 2.048 tokens libera cerca de 0,3 GB, enquanto um arquivo menor economiza gigabytes.',
          'Para um detalhamento completo dos tamanhos de modelo e das contas por trás das estimativas de VRAM, veja o <a href="/pt/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">guia completo de VRAM para LLMs locais</a>. Para a faixa de 7B em especial, veja <a href="/pt/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">quanta RAM um modelo de 7B precisa</a>.',
          'Se uma placa mais potente ainda não cabe no orçamento, compare os provedores que alugam GPU por hora: <a href="/pt/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">Sem GPU com VRAM suficiente? Alugue uma</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre VRAM',
        faqs: [
          {
            q: '8 GB de VRAM são suficientes para LLMs locais?',
            a: 'Depende do modelo e do contexto. Segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), o Qwen3.5 9B em Q4_K_M tem download de 6,6 GB e o Llama 3.1 8B em Q5_K_M de 5,7 GB, o que deixa de 1,4 a 2,3 GB para o cache em uma placa de 8 GB. O PC Games Hardware (em alemão, 25 de setembro de 2026) relata que, nos testes de agentes da LTT Labs, uma RTX 5060 de 8 GiB concluiu uma de oito tarefas, e que a LTT Labs ainda considera 8 GiB suficientes para experimentar IA local ou para tarefas limitadas. A PromptQuorum não realizou esses testes.',
          },
          {
            q: 'Posso rodar um modelo 7B com 4 GB de VRAM?',
            a: 'Não em Q4_K_M. Segundo a biblioteca do Ollama (lido em 23 de dezembro de 2026), o download do Llama 3.1 8B em Q4_K_M tem 4,9 GB, mais do que a placa. Arquivos com menos bits são menores (Q3_K_S 3,7 GB, Q2_K 3,2 GB), mas deixam 0,8 GB ou menos para o cache e a execução. Um modelo de 3B como o Llama 3.2 3B (2,0 GB) cabe. Veja <a href="/pt/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">quanta RAM um modelo de 7B precisa</a> para o detalhamento completo.',
          },
          {
            q: 'O tamanho da janela de contexto afeta o uso de VRAM?',
            a: 'Sim, o cache KV cresce de forma linear com o contexto. Segundo a conta da PromptQuorum a partir da configuração do Qwen3 14B (lida em 23 de dezembro de 2026), um cache de 16 bits custa cerca de 0,16 GB a cada 1.000 tokens: cerca de 0,7 GB com 4.096 tokens e 5,4 GB com 32.768 tokens. Outros modelos diferem; a fórmula é 2 × camadas × cabeças KV × dimensão da cabeça × bytes por valor.',
          },
          {
            q: 'O que fazer se meu modelo usa mais VRAM do que o esperado?',
            a: 'Execute <code>ollama ps</code> e leia as colunas CONTEXT e PROCESSOR; segundo a documentação do Ollama (lida em 23 de dezembro de 2026), <code>100% GPU</code> significa que o modelo cabe inteiro na VRAM. Se o contexto for maior que o necessário, digite <code>/set parameter num_ctx 4096</code> em uma sessão do <code>ollama run</code>, ou defina <code>OLLAMA_CONTEXT_LENGTH</code> ao iniciar o servidor. <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> reduz o cache a cerca de metade, e um arquivo de modelo menor ou com menos bits economiza mais do que um contexto mais curto.',
          },
          {
            q: 'De quanta VRAM preciso para fluxos de trabalho com agentes em um LLM local?',
            a: 'De mais do que para conversas curtas. Segundo a página do Ollama sobre tamanho de contexto (lida em 23 de dezembro de 2026), agentes e ferramentas de código deveriam usar pelo menos 64000 tokens, cerca de 10,5 GB de cache para um modelo com o tamanho por token do Qwen3 14B, além do arquivo do modelo. O PC Games Hardware (em alemão, 25 de setembro de 2026) relata que o agente Hermes da LTT Labs precisava de pelo menos 64.000 tokens de contexto, que uma placa de 8 GiB concluiu uma de oito tarefas e que uma RTX 5060 Ti de 16 GiB rodou o Gemma 4 E4B em Q8_0 com 131.072 tokens e deu os resultados mais completos. A PromptQuorum não realizou esses testes.',
          },
          {
            q: 'De quanta RAM preciso para um LLM local?',
            a: 'Se o modelo cabe inteiro na VRAM, a RAM do sistema pesa pouco. Segundo a FAQ do Ollama (lida em 23 de dezembro de 2026), um modelo que não cabe é dividido entre a GPU e a memória do sistema, por exemplo 48%/52% CPU/GPU, e o PC Games Hardware (em alemão, 25 de setembro de 2026) relata que a LTT Labs viu uma perda considerável de desempenho com o descarregamento. A parte que sobra precisa caber na RAM; veja <a href="/pt/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">quanta RAM um modelo de 7B precisa</a>.',
          },
          {
            q: 'Modelos de mistura de especialistas precisam de menos VRAM?',
            a: 'Não pelo tamanho do arquivo. Segundo a ficha do modelo Qwen3-30B-A3B (lida em 23 de dezembro de 2026), ele tem 30,5B de parâmetros no total e 3,3B ativos por token, mas a biblioteca do Ollama lista um download de 19 GB para o qwen3:30b-a3b, perto dos 20 GB do modelo denso qwen3:32b. O guia da Contabo (lido em 23 de dezembro de 2026) diz que todos os especialistas precisam ficar na memória, porque qualquer token pode ser encaminhado a qualquer especialista.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Biblioteca do Ollama: Llama 3.2](https://ollama.com/library/llama3.2/tags) — tamanho de download do 3B',
          '[Biblioteca do Ollama: Llama 3.1](https://ollama.com/library/llama3.1/tags) — tamanhos de quantização do 8B',
          '[Biblioteca do Ollama: Llama 3.3](https://ollama.com/library/llama3.3/tags) — tamanho de download do 70B',
          '[Biblioteca do Ollama: Qwen3](https://ollama.com/library/qwen3/tags) — tamanhos de download 14B, 32B e 30B-A3B',
          '[Biblioteca do Ollama: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — tamanhos de download 9B e 27B',
          '[Biblioteca do Ollama: Gemma 4](https://ollama.com/library/gemma4/tags) — tamanho de download do 12B',
          '[Biblioteca do Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — tamanho de download do 20B',
          '[Documentação do Ollama: tamanho de contexto (em inglês)](https://docs.ollama.com/context-length) — contexto padrão conforme a VRAM, recomendação de 64000 tokens',
          '[Documentação do Ollama: FAQ (em inglês)](https://docs.ollama.com/faq) — ollama ps, num_ctx, quantização do cache KV',
          '[Hugging Face: config.json do Qwen3-14B](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — camadas, cabeças KV, dimensão da cabeça',
          '[Hugging Face: ficha do modelo Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B) — parâmetros totais e ativos',
          '[Flavio Copes: LLM VRAM requirements guide (em inglês)](https://flaviocopes.com/llm-vram-requirements/) — parte utilizável da memória da GPU (atualizado em 15 de dezembro de 2026)',
          '[Contabo: How Much VRAM Do You Need to Run an LLM? Model Size Guide (em inglês)](https://contabo.com/blog/how-much-vram-for-llm/) — memória dos modelos de mistura de especialistas',
          '[PC Games Hardware (em alemão): Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — testes de agentes da LTT Labs (25 de setembro de 2026)',
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Guia completo de VRAM para LLMs locais](/pt/local-llms/how-much-vram-local-llm)',
          '[Quanta RAM um modelo de 7B precisa](/pt/prompt-bites/how-much-ram-for-7b-model)',
          '[Os melhores LLMs locais para 6 GB de VRAM](/pt/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-es.webp',
    title: '¿Cuánta VRAM necesitas para un LLM local?',
    seoTitle: '¿Cuánta VRAM para un LLM local? Niveles y contexto 2026',
    metaDescription: 'La VRAM aloja el archivo del modelo y una caché de contexto. Tamaños de descarga de Ollama para tarjetas de 4 a 48 GB, cálculo Q4_K_M y caché de contexto.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'La VRAM aloja el archivo del modelo y una caché de contexto que crece con el prompt. Según la biblioteca de Ollama (leído el 23 de diciembre de 2026), Q4_K_M ocupa 2,0 GB (Llama 3.2 3B), 4,9 GB (Llama 3.1 8B), 9,3 GB (Qwen3 14B).',
    quickAnswerTop: {
      es: {
        question: '¿Cuánta VRAM necesitas para un LLM local?',
        answer: 'Según la biblioteca de Ollama (leído el 23 de diciembre de 2026), las descargas Q4_K_M son 2,0 GB para Llama 3.2 3B, 4,9 GB para Llama 3.1 8B, 9,3 GB para Qwen3 14B y 43 GB para Llama 3.3 70B. Suma la caché de contexto, unos 0,16 GB por cada 1.000 tokens con Qwen3 14B según el cálculo de PromptQuorum, y deja margen para el controlador y la pantalla.',
        bullets: [
          '4 GB: Llama 3.2 3B (2,0 GB de descarga)',
          '6 GB: Llama 3.1 8B Q4_K_M (4,9 GB de descarga, quedan unos 1,1 GB)',
          '8 GB: Qwen3.5 9B (6,6 GB según Ollama)',
          '12 GB: Gemma 4 12B (8,0 GB), Qwen3 14B (9,3 GB)',
          '24 GB o más: Qwen3.5 27B (17 GB); Llama 3.3 70B en Q4_K_M son 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La VRAM debe alojar el archivo del modelo, la caché KV de tu longitud de contexto y algo de sobrecarga de ejecución: el tamaño de descarga es solo el primer sumando del total',
          'Según la biblioteca de Ollama (leído el 23 de diciembre de 2026), las descargas Q4_K_M son 2,0 GB para Llama 3.2 3B, 4,9 GB para Llama 3.1 8B, 9,3 GB para Qwen3 14B y 20 GB para Qwen3 32B',
          'Según el cálculo de PromptQuorum a partir de la configuración de Qwen3 14B, una caché de 16 bits cuesta unos 0,16 GB por cada 1.000 tokens: unos 0,7 GB con 4.096 tokens y 5,4 GB con 32.768 tokens',
          'Llama 3.3 70B en Q4_K_M son 43 GB (biblioteca de Ollama): una tarjeta de 24 GB no puede alojarlo, y dos tarjetas de 24 GB dejan unos 5 GB para la caché y la sobrecarga',
          'Según la documentación de Ollama, los agentes y las herramientas de código deberían usar al menos 64000 tokens de contexto, lo que puede exigir mucha más VRAM que los chats cortos; todas las cifras de aquí son tamaños de descarga y cálculos, no mediciones de PromptQuorum',
        ],
      },
      body1: {
        title: 'Requisitos de VRAM por tamaño de modelo',
        content: [
          '<strong>La VRAM debe alojar el archivo del modelo, más la caché de contexto y la sobrecarga de ejecución.</strong> Para el archivo, PromptQuorum usa la regla práctica parámetros en miles de millones × 0,6 ≈ GB en Q4_K_M, un cálculo propio y no una medición. Comparada con los tamaños de descarga Q4_K_M de la biblioteca de Ollama, leídos el 23 de diciembre de 2026, la regla da 1,8 GB para un modelo de 3B (listado: 2,0 GB), 4,8 GB para 8B (4,9 GB), 8,4 GB para 14B (9,3 GB), 19,2 GB para 32B (20 GB) y 42 GB para 70B (43 GB). Se queda entre 0,1 y 1 GB corta: tómala como un mínimo. Son tamaños de descarga y cálculos, no mediciones de PromptQuorum.',
          'La tabla asigna a cada tamaño de VRAM un modelo de ejemplo de 4 bits de la biblioteca de Ollama. «Resto para caché» es la VRAM menos la descarga, antes de la parte del controlador, la pantalla y la ejecución; <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> estima que se puede usar alrededor del 90 % de la memoria de una GPU dedicada (página actualizada el 15 de diciembre de 2026).',
          'En una tarjeta de 6 GB, la descarga de 4,9 GB de Llama 3.1 8B deja unos 1,1 GB, que un contexto largo puede agotar; comprueba el reparto real con <code>ollama ps</code> antes de fiarte. Para el nivel de 6 GB, consulta <a href="/es/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">los mejores LLM locales para 6 GB de VRAM</a>.',
        ],
        columns: ['VRAM', 'Modelo ejemplo (4 bits)', 'Descarga', 'Resto para caché'],
        rows: [
          { 'VRAM': '4 GB', 'Modelo ejemplo (4 bits)': 'Llama 3.2 3B Q4_K_M', 'Descarga': '2,0 GB', 'Resto para caché': '2,0 GB' },
          { 'VRAM': '6 GB', 'Modelo ejemplo (4 bits)': 'Llama 3.1 8B Q4_K_M', 'Descarga': '4,9 GB', 'Resto para caché': '1,1 GB' },
          { 'VRAM': '8 GB', 'Modelo ejemplo (4 bits)': 'Qwen3.5 9B Q4_K_M', 'Descarga': '6,6 GB', 'Resto para caché': '1,4 GB' },
          { 'VRAM': '12 GB', 'Modelo ejemplo (4 bits)': 'Qwen3 14B Q4_K_M', 'Descarga': '9,3 GB', 'Resto para caché': '2,7 GB' },
          { 'VRAM': '12 GB', 'Modelo ejemplo (4 bits)': 'Gemma 4 12B Q4_K_M', 'Descarga': '8,0 GB', 'Resto para caché': '4,0 GB' },
          { 'VRAM': '16 GB', 'Modelo ejemplo (4 bits)': 'gpt-oss 20B (MXFP4)', 'Descarga': '14 GB', 'Resto para caché': '2,0 GB' },
          { 'VRAM': '24 GB', 'Modelo ejemplo (4 bits)': 'Qwen3.5 27B Q4_K_M', 'Descarga': '17 GB', 'Resto para caché': '7,0 GB' },
          { 'VRAM': '48 GB', 'Modelo ejemplo (4 bits)': 'Llama 3.3 70B Q4_K_M', 'Descarga': '43 GB', 'Resto para caché': '5,0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La VRAM debe alojar el archivo del modelo y una caché de contexto; según la biblioteca de Ollama (leído el 23 de diciembre de 2026), una descarga Q4_K_M son 2,0 GB para Llama 3.2 3B, 4,9 GB para Llama 3.1 8B y 9,3 GB para Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Toma el tamaño de descarga del modelo, suma la caché de tu longitud de contexto y compara el total con la VRAM de tu tarjeta menos la parte del controlador y la pantalla; luego comprueba el resultado con ollama ps.',
          },
        ],
      },
      body2: {
        title: 'La longitud del contexto se suma al archivo del modelo',
        content: [
          '<strong>La caché KV crece de forma lineal con la longitud del contexto y ocupa VRAM además del archivo del modelo.</strong> Su tamaño por token es 2 × capas × cabezas KV × dimensión de cabeza × bytes por valor, y los datos de la arquitectura están en el <code>config.json</code> del modelo. La <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">configuración de Qwen3 14B</a> (leída el 23 de diciembre de 2026) indica 40 capas, 8 cabezas KV y una dimensión de cabeza de 128; una caché de 16 bits ocupa por tanto 2 × 40 × 8 × 128 × 2 = 163.840 bytes por token, unos 0,16 GB por cada 1.000 tokens. Es un cálculo de PromptQuorum, no una medición; otros modelos difieren, y esa configuración fija un contexto nativo de 40.960 tokens.',
          'Ollama elige la longitud de contexto por defecto según la VRAM. Según su <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">página sobre longitud de contexto</a> (leída el 23 de diciembre de 2026), son 4k tokens por debajo de 24 GiB, 32k entre 24 y 48 GiB y 256k a partir de 48 GiB, y las tareas que necesitan mucho contexto, como la búsqueda web, los agentes y las herramientas de código, deberían ajustarse a al menos 64000 tokens. Para un modelo con el tamaño por token de Qwen3 14B, 64.000 tokens serían por sí solos unos 10,5 GB de caché: las cargas de trabajo con agentes pueden exigir mucha más VRAM que los chats cortos.',
          'Ollama también puede guardar la caché en 8 bits. Su <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a> (leída el 23 de diciembre de 2026) indica que <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> usa más o menos la mitad de la memoria del f16 por defecto con una pérdida de precisión muy pequeña, que q4_0 usa aproximadamente una cuarta parte con una pérdida de pequeña a media, más visible con contextos grandes, y que la cuantización de la caché K/V se aplica cuando Flash Attention está activado.',
          'Ejemplo para una tarjeta de 12 GB con las cifras de Qwen3 14B: la descarga de 9,3 GB más 0,7 GB de caché con 4.096 tokens suman unos 10,0 GB y caben; con 32.768 tokens la caché añade 5,4 GB, unos 14,7 GB en total, y no cabe. La tabla muestra la caché para ese mismo tamaño de modelo.',
        ],
        columns: ['Contexto (tokens)', 'Caché f16', 'Caché q8_0 (~mitad)'],
        rows: [
          { 'Contexto (tokens)': '4.096', 'Caché f16': '0,7 GB', 'Caché q8_0 (~mitad)': '0,3 GB' },
          { 'Contexto (tokens)': '8.192', 'Caché f16': '1,3 GB', 'Caché q8_0 (~mitad)': '0,7 GB' },
          { 'Contexto (tokens)': '32.768', 'Caché f16': '5,4 GB', 'Caché q8_0 (~mitad)': '2,7 GB' },
        ],
      },
      body3: {
        title: 'Cuando tu VRAM no es suficiente',
        content: [
          'Si un modelo y su caché superan tu VRAM, tienes cuatro opciones: elegir un archivo más pequeño o con menos bits (para Llama 3.1 8B, la biblioteca de Ollama lista Q5_K_M con 5,7 GB, Q4_K_M con 4,9 GB y Q3_K_S con 3,7 GB), reducir el contexto con <code>/set parameter num_ctx 4096</code>, guardar la caché en 8 bits como se describió antes, o dejar que Ollama coloque las capas restantes en la RAM del sistema.',
          'La descarga a la CPU funciona, pero cuesta velocidad: la página de Ollama sobre longitud de contexto aconseja evitar descargar el modelo a la CPU para obtener el mejor rendimiento. Ejecuta <code>ollama ps</code> para ver el reparto: según la FAQ de Ollama (leída el 23 de diciembre de 2026), la columna PROCESSOR muestra <code>100% GPU</code> cuando el modelo cabe por completo en la VRAM y un reparto como <code>48%/52% CPU/GPU</code> cuando parte está en la memoria del sistema.',
          'Reducir el contexto solo ahorra caché: con el tamaño por token de Qwen3 14B, pasar de 4.096 a 2.048 tokens libera unos 0,3 GB, mientras que un archivo más pequeño ahorra gigabytes.',
          'Para un desglose completo de tamaños de modelo y las cuentas detrás de las estimaciones de VRAM, consulta la <a href="/es/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">guía completa de VRAM para LLM locales</a>. Para el nivel de 7B en concreto, consulta <a href="/es/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">cuánta RAM necesita un modelo de 7B</a>.',
          'Si una tarjeta más potente aún no entra en tu presupuesto, compara los proveedores que alquilan GPU por horas: <a href="/es/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">¿Sin GPU con suficiente VRAM? Alquila una</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre VRAM',
        faqs: [
          {
            q: '¿Son suficientes 8 GB de VRAM para LLMs locales?',
            a: 'Depende del modelo y del contexto. Según la biblioteca de Ollama (leído el 23 de diciembre de 2026), Qwen3.5 9B en Q4_K_M se descarga con 6,6 GB y Llama 3.1 8B en Q5_K_M con 5,7 GB, lo que deja de 1,4 a 2,3 GB para la caché en una tarjeta de 8 GB. PC Games Hardware (en alemán, 25 de septiembre de 2026) informa de que, en las pruebas de agentes de LTT Labs, una RTX 5060 de 8 GiB completó una de ocho tareas, y de que LTT Labs sigue viendo 8 GiB como suficientes para probar la IA local o para tareas acotadas. PromptQuorum no realizó esas pruebas.',
          },
          {
            q: '¿Puedo ejecutar un modelo 7B con 4 GB de VRAM?',
            a: 'No en Q4_K_M. Según la biblioteca de Ollama (leído el 23 de diciembre de 2026), la descarga de Llama 3.1 8B en Q4_K_M son 4,9 GB, más que la tarjeta. Los archivos con menos bits son más pequeños (Q3_K_S 3,7 GB, Q2_K 3,2 GB), pero dejan 0,8 GB o menos para la caché y la ejecución. Un modelo de 3B como Llama 3.2 3B (2,0 GB) sí cabe. Consulta <a href="/es/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">cuánta RAM necesita un modelo de 7B</a> para el desglose completo.',
          },
          {
            q: '¿Afecta el tamaño de la ventana de contexto al uso de VRAM?',
            a: 'Sí, la caché KV crece de forma lineal con el contexto. Según el cálculo de PromptQuorum a partir de la configuración de Qwen3 14B (leída el 23 de diciembre de 2026), una caché de 16 bits cuesta unos 0,16 GB por cada 1.000 tokens: unos 0,7 GB con 4.096 tokens y 5,4 GB con 32.768 tokens. Otros modelos difieren; la fórmula es 2 × capas × cabezas KV × dimensión de cabeza × bytes por valor.',
          },
          {
            q: '¿Qué hago si mi modelo usa más VRAM de lo esperado?',
            a: 'Ejecuta <code>ollama ps</code> y lee las columnas CONTEXT y PROCESSOR; según la documentación de Ollama (leída el 23 de diciembre de 2026), <code>100% GPU</code> significa que el modelo cabe por completo en la VRAM. Si el contexto es mayor de lo necesario, escribe <code>/set parameter num_ctx 4096</code> en una sesión de <code>ollama run</code>, o define <code>OLLAMA_CONTEXT_LENGTH</code> al iniciar el servidor. <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> reduce la caché más o menos a la mitad, y un archivo de modelo más pequeño o con menos bits ahorra más que un contexto más corto.',
          },
          {
            q: '¿Cuánta VRAM hace falta para flujos de trabajo con agentes en un LLM local?',
            a: 'Más que para chats cortos. Según la página de Ollama sobre longitud de contexto (leída el 23 de diciembre de 2026), los agentes y las herramientas de código deberían usar al menos 64000 tokens, unos 10,5 GB de caché para un modelo con el tamaño por token de Qwen3 14B, además del archivo del modelo. PC Games Hardware (en alemán, 25 de septiembre de 2026) informa de que el agente Hermes de LTT Labs necesitaba al menos 64.000 tokens de contexto, de que una tarjeta de 8 GiB completó una de ocho tareas y de que una RTX 5060 Ti de 16 GiB ejecutó Gemma 4 E4B en Q8_0 con 131.072 tokens y dio los resultados más completos. PromptQuorum no realizó esas pruebas.',
          },
          {
            q: '¿Cuánta RAM hace falta para un LLM local?',
            a: 'Si el modelo cabe por completo en la VRAM, la RAM del sistema importa poco. Según la FAQ de Ollama (leída el 23 de diciembre de 2026), un modelo que no cabe se reparte entre la GPU y la memoria del sistema, por ejemplo 48%/52% CPU/GPU, y PC Games Hardware (en alemán, 25 de septiembre de 2026) informa de que LTT Labs observó una pérdida considerable de rendimiento con la descarga. La parte que sobra debe caber en la RAM; consulta <a href="/es/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">cuánta RAM necesita un modelo de 7B</a>.',
          },
          {
            q: '¿Necesitan menos VRAM los modelos de mezcla de expertos?',
            a: 'No según el tamaño de su archivo. Según la ficha del modelo Qwen3-30B-A3B (leída el 23 de diciembre de 2026), tiene 30,5B de parámetros en total y 3,3B activos por token, pero la biblioteca de Ollama indica una descarga de 19 GB para qwen3:30b-a3b, cerca de los 20 GB del modelo denso qwen3:32b. La guía de Contabo (leída el 23 de diciembre de 2026) indica que todos los expertos deben permanecer en memoria, porque cualquier token puede dirigirse a cualquier experto.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Biblioteca de Ollama: Llama 3.2](https://ollama.com/library/llama3.2/tags) — tamaño de descarga del 3B',
          '[Biblioteca de Ollama: Llama 3.1](https://ollama.com/library/llama3.1/tags) — tamaños de cuantización del 8B',
          '[Biblioteca de Ollama: Llama 3.3](https://ollama.com/library/llama3.3/tags) — tamaño de descarga del 70B',
          '[Biblioteca de Ollama: Qwen3](https://ollama.com/library/qwen3/tags) — tamaños de descarga 14B, 32B y 30B-A3B',
          '[Biblioteca de Ollama: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — tamaños de descarga 9B y 27B',
          '[Biblioteca de Ollama: Gemma 4](https://ollama.com/library/gemma4/tags) — tamaño de descarga del 12B',
          '[Biblioteca de Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — tamaño de descarga del 20B',
          '[Documentación de Ollama: longitud de contexto (en inglés)](https://docs.ollama.com/context-length) — contexto por defecto según la VRAM, consejo de 64000 tokens',
          '[Documentación de Ollama: FAQ (en inglés)](https://docs.ollama.com/faq) — ollama ps, num_ctx, cuantización de la caché KV',
          '[Hugging Face: config.json de Qwen3-14B](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — capas, cabezas KV, dimensión de cabeza',
          '[Hugging Face: ficha del modelo Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B) — parámetros totales y activos',
          '[Flavio Copes: LLM VRAM requirements guide (en inglés)](https://flaviocopes.com/llm-vram-requirements/) — parte utilizable de la memoria de la GPU (actualizado el 15 de diciembre de 2026)',
          '[Contabo: ¿Cuánta VRAM necesitas para ejecutar un LLM? Guía por tamaño](https://contabo.com/blog/es/cuanta-vram-necesita-un-llm/) — memoria de los modelos de mezcla de expertos',
          '[PC Games Hardware (en alemán): Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — pruebas de agentes de LTT Labs (25 de septiembre de 2026)',
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Guía completa de VRAM para LLM locales](/es/local-llms/how-much-vram-local-llm)',
          '[Cuánta RAM necesita un modelo de 7B](/es/prompt-bites/how-much-ram-for-7b-model)',
          '[Los mejores LLM locales para 6 GB de VRAM](/es/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-ar.webp',
    title: 'كم ⁨VRAM⁩ تحتاج للنماذج اللغوية المحلية؟',
    seoTitle: 'كم ⁨VRAM⁩ للنماذج المحلية؟ الفئات والسياق ⁨2026⁩',
    metaDescription: 'تتسع ⁨VRAM⁩ لملف النموذج وذاكرة السياق التي تكبر مع طول الموجّه. أحجام تنزيل مكتبة ⁨Ollama⁩ لبطاقات من ⁨4 GB⁩ إلى ⁨48 GB⁩ مع حساب ⁨Q4_K_M⁩.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'يجب أن تتسع VRAM لملف النموذج ولذاكرة سياق تكبر مع طول الموجّه. وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، أحجام تنزيل Q4_K_M هي 2.0 GB لنموذج Llama 3.2 3B و4.9 GB لنموذج Llama 3.1 8B و9.3 GB لنموذج Qwen3 14B.',
    quickAnswerTop: {
      ar: {
        question: 'كم VRAM تحتاج للنماذج اللغوية المحلية؟',
        answer: 'وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، أحجام تنزيل Q4_K_M هي 2.0 GB لنموذج Llama 3.2 3B و4.9 GB لنموذج Llama 3.1 8B و9.3 GB لنموذج Qwen3 14B و43 GB لنموذج Llama 3.3 70B. أضف ذاكرة السياق، وهي نحو 0.16 GB لكل 1,000 توكن مع Qwen3 14B بحسب حساب PromptQuorum، واترك هامشًا لبرنامج التشغيل والشاشة.',
        bullets: [
          '4 GB: ‏Llama 3.2 3B (تنزيل 2.0 GB)',
          '6 GB: ‏Llama 3.1 8B Q4_K_M (تنزيل 4.9 GB ويبقى نحو 1.1 GB)',
          '8 GB: ‏Qwen3.5 9B (6.6 GB بحسب Ollama)',
          '12 GB: ‏Gemma 4 12B (8.0 GB) وQwen3 14B (9.3 GB)',
          '24 GB فأكثر: ‏Qwen3.5 27B (17 GB)؛ أما Llama 3.3 70B بصيغة Q4_K_M فحجمه 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يجب أن تتسع VRAM لملف النموذج ولذاكرة KV الخاصة بطول سياقك ولقدر من حمل التشغيل، فحجم التنزيل هو الحد الأول فقط في المجموع',
          'وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، أحجام تنزيل Q4_K_M هي 2.0 GB لنموذج Llama 3.2 3B و4.9 GB لنموذج Llama 3.1 8B و9.3 GB لنموذج Qwen3 14B و20 GB لنموذج Qwen3 32B',
          'بحسب حساب PromptQuorum المبني على إعدادات Qwen3 14B، تكلّف ذاكرة 16 بت نحو 0.16 GB لكل 1,000 توكن: نحو 0.7 GB عند 4,096 توكن و5.4 GB عند 32,768 توكن',
          'حجم Llama 3.3 70B بصيغة Q4_K_M هو 43 GB (مكتبة Ollama): لا تتسع له بطاقة 24 GB، وبطاقتان بسعة 24 GB تتركان نحو 5 GB للذاكرة المؤقتة وحمل التشغيل',
          'بحسب وثائق Ollama، ينبغي أن يستخدم الوكلاء وأدوات البرمجة سياقًا لا يقل عن 64000 توكن، وقد يتطلب ذلك VRAM أكثر بكثير من المحادثات القصيرة؛ كل الأرقام هنا أحجام تنزيل وحسابات وليست قياسات أجرتها PromptQuorum',
        ],
      },
      body1: {
        title: 'متطلبات VRAM حسب حجم النموذج',
        content: [
          '<strong>يجب أن تتسع VRAM لملف النموذج إضافةً إلى ذاكرة السياق وحمل التشغيل.</strong> للملف تستخدم PromptQuorum قاعدة تقريبية: عدد المعاملات بالمليار × 0.6 ≈ عدد GB بصيغة Q4_K_M، وهي حسابها الخاص وليست قياسًا. وبمقارنتها بأحجام تنزيل Q4_K_M في مكتبة Ollama التي قُرئت في 23 ديسمبر 2026، تعطي القاعدة 1.8 GB لنموذج 3B (المدرج: 2.0 GB) و4.8 GB لنموذج 8B (4.9 GB) و8.4 GB لنموذج 14B (9.3 GB) و19.2 GB لنموذج 32B (20 GB) و42 GB لنموذج 70B (43 GB). تأتي أقل من المدرج بمقدار 0.1 إلى 1 GB، فاعتبرها حدًا أدنى. هذه أحجام تنزيل وحسابات وليست قياسات أجرتها PromptQuorum.',
          'يربط الجدول كل حجم من VRAM بنموذج مثال بدقة 4 بت من مكتبة Ollama. «المتبقي للذاكرة المؤقتة» هو VRAM مطروحًا منها حجم التنزيل، قبل حصة برنامج التشغيل والشاشة والتشغيل؛ ويقدّر <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a> أن نحو 90% من ذاكرة بطاقة الرسوميات المنفصلة قابل للاستخدام (الصفحة محدّثة في 15 ديسمبر 2026).',
          'في بطاقة 6 GB يترك تنزيل Llama 3.1 8B البالغ 4.9 GB نحو 1.1 GB، وقد ينفدها سياق طويل؛ فاطّلع على التوزيع الفعلي عبر <code>ollama ps</code> قبل الاعتماد عليه. لفئة 6 GB راجع <a href="/ar/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">أفضل النماذج اللغوية المحلية لبطاقة 6 GB</a>.',
        ],
        columns: ['VRAM', 'نموذج مثال (4 بت)', 'التنزيل', 'المتبقي للذاكرة المؤقتة'],
        rows: [
          { 'VRAM': '4 GB', 'نموذج مثال (4 بت)': 'Llama 3.2 3B Q4_K_M', 'التنزيل': '2.0 GB', 'المتبقي للذاكرة المؤقتة': '2.0 GB' },
          { 'VRAM': '6 GB', 'نموذج مثال (4 بت)': 'Llama 3.1 8B Q4_K_M', 'التنزيل': '4.9 GB', 'المتبقي للذاكرة المؤقتة': '1.1 GB' },
          { 'VRAM': '8 GB', 'نموذج مثال (4 بت)': 'Qwen3.5 9B Q4_K_M', 'التنزيل': '6.6 GB', 'المتبقي للذاكرة المؤقتة': '1.4 GB' },
          { 'VRAM': '12 GB', 'نموذج مثال (4 بت)': 'Qwen3 14B Q4_K_M', 'التنزيل': '9.3 GB', 'المتبقي للذاكرة المؤقتة': '2.7 GB' },
          { 'VRAM': '12 GB', 'نموذج مثال (4 بت)': 'Gemma 4 12B Q4_K_M', 'التنزيل': '8.0 GB', 'المتبقي للذاكرة المؤقتة': '4.0 GB' },
          { 'VRAM': '16 GB', 'نموذج مثال (4 بت)': 'gpt-oss 20B (MXFP4)', 'التنزيل': '14 GB', 'المتبقي للذاكرة المؤقتة': '2.0 GB' },
          { 'VRAM': '24 GB', 'نموذج مثال (4 بت)': 'Qwen3.5 27B Q4_K_M', 'التنزيل': '17 GB', 'المتبقي للذاكرة المؤقتة': '7.0 GB' },
          { 'VRAM': '48 GB', 'نموذج مثال (4 بت)': 'Llama 3.3 70B Q4_K_M', 'التنزيل': '43 GB', 'المتبقي للذاكرة المؤقتة': '5.0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يجب أن تتسع VRAM لملف النموذج ولذاكرة السياق؛ وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، حجم تنزيل Q4_K_M هو 2.0 GB لنموذج Llama 3.2 3B و4.9 GB لنموذج Llama 3.1 8B و9.3 GB لنموذج Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'خذ حجم تنزيل النموذج وأضف إليه ذاكرة السياق لطول سياقك، ثم قارن المجموع بـ VRAM بطاقتك مطروحًا منها حصة برنامج التشغيل والشاشة؛ وبعد ذلك اطّلع على النتيجة عبر ollama ps.',
          },
        ],
      },
      body2: {
        title: 'طول السياق يُضاف فوق ملف النموذج',
        content: [
          '<strong>تكبر ذاكرة KV خطيًا مع طول السياق وتشغل VRAM فوق ملف النموذج.</strong> حجمها لكل توكن يساوي 2 × عدد الطبقات × عدد رؤوس KV × بُعد الرأس × البايتات لكل قيمة، وقيم البنية مكتوبة في ملف <code>config.json</code> الخاص بالنموذج. تُظهر <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">إعدادات Qwen3 14B</a> (قُرئت في 23 ديسمبر 2026) 40 طبقة و8 رؤوس KV وبُعد رأس 128، فتشغل ذاكرة 16 بت 2 × 40 × 8 × 128 × 2 = 163,840 بايت لكل توكن، أي نحو 0.16 GB لكل 1,000 توكن. هذا حساب من PromptQuorum وليس قياسًا؛ وتختلف النماذج الأخرى، وتحدد هذه الإعدادات سياقًا أصليًا قدره 40,960 توكن.',
          'يختار Ollama طول السياق الافتراضي بحسب VRAM. وفقًا <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">لصفحة طول السياق</a> (قُرئت في 23 ديسمبر 2026) هو 4k توكن دون 24 GiB و32k بين 24 و48 GiB و256k من 48 GiB فأكثر، وينبغي ضبط المهام التي تحتاج سياقًا كبيرًا، مثل البحث في الويب والوكلاء وأدوات البرمجة، على 64000 توكن على الأقل. ولنموذج بحجم التوكن نفسه في Qwen3 14B، يعني 64,000 توكن وحدها نحو 10.5 GB من الذاكرة المؤقتة: قد تتطلب أحمال الوكلاء VRAM أكثر بكثير من المحادثات القصيرة.',
          'يمكن لـ Ollama أيضًا حفظ الذاكرة المؤقتة بدقة 8 بت. تذكر <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">الأسئلة الشائعة</a> (قُرئت في 23 ديسمبر 2026) أن <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> يستخدم نحو نصف ذاكرة f16 الافتراضية بفقدان دقة صغير جدًا، وأن q4_0 يستخدم نحو الربع بفقدان من صغير إلى متوسط قد يكون أوضح مع السياقات الكبيرة، وأن تكميم ذاكرة K/V ينطبق عند تفعيل Flash Attention.',
          'مثال لبطاقة 12 GB بأرقام Qwen3 14B: تنزيل 9.3 GB مع 0.7 GB من الذاكرة المؤقتة عند 4,096 توكن يساوي نحو 10.0 GB ويتسع؛ وعند 32,768 توكن تضيف الذاكرة المؤقتة 5.4 GB فيبلغ المجموع نحو 14.7 GB ولا يتسع. يعرض الجدول الذاكرة المؤقتة لنموذج بالحجم نفسه.',
        ],
        columns: ['السياق (توكن)', 'ذاكرة f16', 'ذاكرة q8_0 (~النصف)'],
        rows: [
          { 'السياق (توكن)': '4,096', 'ذاكرة f16': '0.7 GB', 'ذاكرة q8_0 (~النصف)': '0.3 GB' },
          { 'السياق (توكن)': '8,192', 'ذاكرة f16': '1.3 GB', 'ذاكرة q8_0 (~النصف)': '0.7 GB' },
          { 'السياق (توكن)': '32,768', 'ذاكرة f16': '5.4 GB', 'ذاكرة q8_0 (~النصف)': '2.7 GB' },
        ],
      },
      body3: {
        title: 'ماذا تفعل عندما تكون VRAM غير كافية',
        content: [
          'إذا تجاوز النموذج وذاكرته المؤقتة سعة VRAM فأمامك أربعة خيارات: اختيار ملف أصغر أو بعدد بتات أقل (لنموذج Llama 3.1 8B تدرج مكتبة Ollama الصيغة Q5_K_M بحجم 5.7 GB وQ4_K_M بحجم 4.9 GB وQ3_K_S بحجم 3.7 GB)، أو تقصير السياق عبر <code>/set parameter num_ctx 4096</code>، أو حفظ الذاكرة المؤقتة بدقة 8 بت كما سبق، أو ترك Ollama يضع الطبقات المتبقية في ذاكرة النظام RAM.',
          'التفريغ إلى المعالج يعمل لكنه يكلّف سرعة: تنصح صفحة Ollama عن طول السياق بتجنب تفريغ النموذج إلى المعالج للحصول على أفضل أداء. شغّل <code>ollama ps</code> لرؤية التوزيع: وفقًا للأسئلة الشائعة في Ollama (قُرئت في 23 ديسمبر 2026) يعرض عمود PROCESSOR القيمة <code>100% GPU</code> عندما يتسع النموذج كله في VRAM، وتوزيعًا مثل <code>48%/52% CPU/GPU</code> عندما يكون جزء منه في ذاكرة النظام.',
          'تقصير السياق يوفّر الذاكرة المؤقتة فقط: بحجم التوكن في Qwen3 14B، يحرر الانتقال من 4,096 إلى 2,048 توكن نحو 0.3 GB فقط، بينما يوفر ملف أصغر عدة غيغابايت.',
          'للاطلاع على تفصيل كامل لأحجام النماذج والحسابات وراء تقديرات VRAM راجع <a href="/ar/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">الدليل الكامل لـ VRAM للنماذج اللغوية المحلية</a>. ولفئة 7B تحديدًا راجع <a href="/ar/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">كم ذاكرة RAM يحتاج نموذج 7B</a>.',
          'وإذا كانت بطاقة أقوى خارج ميزانيتك حاليًا فقارن مزودي تأجير وحدات GPU بالساعة: <a href="/ar/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">لا تملك وحدة GPU بـ VRAM كافية؟ استأجر واحدة</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول VRAM',
        faqs: [
          {
            q: 'هل 8 GB من VRAM كافية للنماذج اللغوية المحلية؟',
            a: 'يعتمد ذلك على النموذج والسياق. وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، يُنزَّل Qwen3.5 9B بصيغة Q4_K_M بحجم 6.6 GB وLlama 3.1 8B بصيغة Q5_K_M بحجم 5.7 GB، ما يترك من 1.4 إلى 2.3 GB للذاكرة المؤقتة في بطاقة 8 GB. وتنقل PC Games Hardware (بالألمانية، 25 سبتمبر 2026) أن بطاقة RTX 5060 بسعة 8 GiB أنجزت مهمة واحدة من ثماني في اختبارات الوكلاء لدى LTT Labs، وأن LTT Labs ما زالت ترى 8 GiB كافية لتجربة الذكاء الاصطناعي المحلي أو لمهام محدودة. لم تجرِ PromptQuorum هذه الاختبارات.',
          },
          {
            q: 'هل يمكن تشغيل نموذج 7B بـ 4 GB VRAM؟',
            a: 'ليس بصيغة Q4_K_M. وفقًا لمكتبة Ollama (قُرئ في 23 ديسمبر 2026)، حجم تنزيل Llama 3.1 8B بصيغة Q4_K_M هو 4.9 GB، أي أكبر من البطاقة. الملفات بعدد بتات أقل أصغر (Q3_K_S بحجم 3.7 GB وQ2_K بحجم 3.2 GB) لكنها تترك 0.8 GB أو أقل للذاكرة المؤقتة والتشغيل. أما نموذج 3B مثل Llama 3.2 3B (2.0 GB) فيتسع. راجع <a href="/ar/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">كم ذاكرة RAM يحتاج نموذج 7B</a> للتفصيل الكامل.',
          },
          {
            q: 'هل يؤثر حجم نافذة السياق على استهلاك VRAM؟',
            a: 'نعم، تكبر ذاكرة KV خطيًا مع السياق. بحسب حساب PromptQuorum المبني على إعدادات Qwen3 14B (قُرئت في 23 ديسمبر 2026)، تكلّف ذاكرة 16 بت نحو 0.16 GB لكل 1,000 توكن: نحو 0.7 GB عند 4,096 توكن و5.4 GB عند 32,768 توكن. تختلف النماذج الأخرى؛ والمعادلة هي 2 × الطبقات × رؤوس KV × بُعد الرأس × البايتات لكل قيمة.',
          },
          {
            q: 'ماذا أفعل إذا استخدم نموذجي VRAM أكثر من المتوقع؟',
            a: 'شغّل <code>ollama ps</code> واقرأ عمودي CONTEXT وPROCESSOR؛ وفقًا لوثائق Ollama (قُرئت في 23 ديسمبر 2026) تعني <code>100% GPU</code> أن النموذج يتسع كله في VRAM. إذا كان السياق أكبر من اللازم فاكتب <code>/set parameter num_ctx 4096</code> داخل جلسة <code>ollama run</code>، أو اضبط <code>OLLAMA_CONTEXT_LENGTH</code> عند تشغيل الخادم. ويخفض <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> الذاكرة المؤقتة إلى نحو النصف، ويوفر ملف نموذج أصغر أو بعدد بتات أقل أكثر مما يوفره سياق أقصر.',
          },
          {
            q: 'كم VRAM يلزم لسير عمل الوكلاء على نموذج لغوي محلي؟',
            a: 'أكثر مما تحتاجه المحادثات القصيرة. وفقًا لصفحة Ollama عن طول السياق (قُرئت في 23 ديسمبر 2026)، ينبغي أن يستخدم الوكلاء وأدوات البرمجة 64000 توكن على الأقل، أي نحو 10.5 GB من الذاكرة المؤقتة لنموذج بحجم التوكن نفسه في Qwen3 14B، إضافةً إلى ملف النموذج. وتنقل PC Games Hardware (بالألمانية، 25 سبتمبر 2026) أن وكيل Hermes لدى LTT Labs احتاج سياقًا لا يقل عن 64,000 توكن، وأن بطاقة 8 GiB أنجزت مهمة من ثماني، وأن بطاقة RTX 5060 Ti بسعة 16 GiB شغّلت Gemma 4 E4B بصيغة Q8_0 مع 131,072 توكن وأعطت أكمل النتائج. لم تجرِ PromptQuorum هذه الاختبارات.',
          },
          {
            q: 'كم ذاكرة RAM يحتاج نموذج لغوي محلي؟',
            a: 'إذا اتسع النموذج كله في VRAM فلا تؤثر ذاكرة النظام كثيرًا. وفقًا للأسئلة الشائعة في Ollama (قُرئت في 23 ديسمبر 2026)، يُقسَّم النموذج الذي لا يتسع بين وحدة GPU وذاكرة النظام، فيظهر مثلًا 48%/52% CPU/GPU، وتنقل PC Games Hardware (بالألمانية، 25 سبتمبر 2026) أن LTT Labs لاحظت خسارة كبيرة في الأداء مع التفريغ. ويجب أن يتسع الجزء الزائد في RAM؛ راجع <a href="/ar/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">كم ذاكرة RAM يحتاج نموذج 7B</a>.',
          },
          {
            q: 'هل تحتاج نماذج خليط الخبراء إلى VRAM أقل؟',
            a: 'ليس من حيث حجم الملف. وفقًا لبطاقة نموذج Qwen3-30B-A3B (قُرئت في 23 ديسمبر 2026) يضم 30.5B معاملًا في المجموع و3.3B نشطة لكل توكن، لكن مكتبة Ollama تدرج حجم تنزيل 19 GB لنموذج qwen3:30b-a3b، قريبًا من 20 GB للنموذج الكثيف qwen3:32b. ويذكر دليل Contabo (قُرئ في 23 ديسمبر 2026) أن كل الخبراء يجب أن يبقوا في الذاكرة لأن أي توكن قد يُوجَّه إلى أي خبير.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مكتبة Ollama: Llama 3.2](https://ollama.com/library/llama3.2/tags) — حجم تنزيل 3B',
          '[مكتبة Ollama: Llama 3.1](https://ollama.com/library/llama3.1/tags) — أحجام تكميم 8B',
          '[مكتبة Ollama: Llama 3.3](https://ollama.com/library/llama3.3/tags) — حجم تنزيل 70B',
          '[مكتبة Ollama: Qwen3](https://ollama.com/library/qwen3/tags) — أحجام تنزيل 14B و32B و30B-A3B',
          '[مكتبة Ollama: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — أحجام تنزيل 9B و27B',
          '[مكتبة Ollama: Gemma 4](https://ollama.com/library/gemma4/tags) — حجم تنزيل 12B',
          '[مكتبة Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — حجم تنزيل 20B',
          '[وثائق Ollama: طول السياق (بالإنجليزية)](https://docs.ollama.com/context-length) — السياق الافتراضي بحسب VRAM وتوصية 64000 توكن',
          '[وثائق Ollama: الأسئلة الشائعة (بالإنجليزية)](https://docs.ollama.com/faq) — ollama ps وnum_ctx وتكميم ذاكرة KV',
          '[Hugging Face: ملف config.json لنموذج Qwen3-14B](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — الطبقات ورؤوس KV وبُعد الرأس',
          '[Hugging Face: بطاقة نموذج Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B) — المعاملات الكلية والنشطة',
          '[Flavio Copes: LLM VRAM requirements guide (بالإنجليزية)](https://flaviocopes.com/llm-vram-requirements/) — النسبة القابلة للاستخدام من ذاكرة GPU (محدّث في 15 ديسمبر 2026)',
          '[Contabo: How Much VRAM Do You Need to Run an LLM? Model Size Guide (بالإنجليزية)](https://contabo.com/blog/how-much-vram-for-llm/) — ذاكرة نماذج خليط الخبراء',
          '[PC Games Hardware (بالألمانية): Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — اختبارات الوكلاء لدى LTT Labs (25 سبتمبر 2026)',
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[الدليل الكامل لـ VRAM للنماذج اللغوية المحلية](/ar/local-llms/how-much-vram-local-llm)',
          '[كم ذاكرة RAM يحتاج نموذج 7B](/ar/prompt-bites/how-much-ram-for-7b-model)',
          '[أفضل النماذج اللغوية المحلية لبطاقة 6 GB](/ar/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/how-much-vram-for-local-llm-overview-hero-ko.webp',
    title: '로컬 LLM에 VRAM이 얼마나 필요합니까?',
    seoTitle: '로컬 LLM에 필요한 VRAM 구간과 컨텍스트 2026',
    metaDescription: 'VRAM에는 모델 파일과 프롬프트가 길어질수록 커지는 컨텍스트 캐시가 들어갑니다. Ollama 라이브러리 다운로드 크기로 4 GB부터 48 GB까지 구간별 기준과 Q4_K_M 계산을 정리했습니다.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    readTime: '6분 분량',
    targetKeywords: [
      '로컬 LLM VRAM 용량',
      'LLM 실행 VRAM 요구사항',
      '로컬 LLM 그래픽카드 메모리',
      'Ollama VRAM 얼마나 필요',
      'Llama 8B VRAM 용량',
    ],
    leadAnswerBlock:
      'VRAM에는 모델 파일과 프롬프트 길이에 따라 커지는 컨텍스트 캐시가 들어갑니다. Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Q4_K_M 다운로드 크기는 Llama 3.2 3B가 2.0 GB, Llama 3.1 8B가 4.9 GB, Qwen3 14B가 9.3 GB입니다.',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM에 VRAM이 얼마나 필요합니까?',
        answer: 'Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Q4_K_M 다운로드 크기는 Llama 3.2 3B가 2.0 GB, Llama 3.1 8B가 4.9 GB, Qwen3 14B가 9.3 GB, Llama 3.3 70B가 43 GB입니다. 여기에 컨텍스트 캐시를 더해야 하며, PromptQuorum의 계산으로는 Qwen3 14B 기준 1,000 토큰당 약 0.16 GB입니다. 드라이버와 화면 출력용 여유도 남겨 두십시오.',
        bullets: [
          '4 GB: Llama 3.2 3B (다운로드 2.0 GB)',
          '6 GB: Llama 3.1 8B Q4_K_M (다운로드 4.9 GB, 약 1.1 GB 남음)',
          '8 GB: Qwen3.5 9B (Ollama 기준 6.6 GB)',
          '12 GB: Gemma 4 12B (8.0 GB), Qwen3 14B (9.3 GB)',
          '24 GB 이상: Qwen3.5 27B (17 GB). Llama 3.3 70B의 Q4_K_M은 43 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    schema: {
      inLanguage: 'ko',
      mainEntityOfPage: 'https://www.promptquorum.com/ko/prompt-bites/how-much-vram-for-local-llm',
    },
    breadcrumbSchema: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Prompt Bites',
          item: 'https://www.promptquorum.com/ko/prompt-bites',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '로컬 LLM에 VRAM이 얼마나 필요합니까?',
          item: 'https://www.promptquorum.com/ko/prompt-bites/how-much-vram-for-local-llm',
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'VRAM에는 모델 파일, 컨텍스트 길이에 맞는 KV 캐시, 실행 오버헤드가 들어가므로 다운로드 크기는 합계의 첫 번째 항목일 뿐입니다',
          'Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Q4_K_M 다운로드 크기는 Llama 3.2 3B가 2.0 GB, Llama 3.1 8B가 4.9 GB, Qwen3 14B가 9.3 GB, Qwen3 32B가 20 GB입니다',
          'PromptQuorum이 Qwen3 14B 설정으로 계산한 결과 16비트 캐시는 1,000 토큰당 약 0.16 GB이며, 4,096 토큰에서 약 0.7 GB, 32,768 토큰에서 5.4 GB입니다',
          'Llama 3.3 70B의 Q4_K_M은 43 GB(Ollama 라이브러리)입니다. 24 GB 카드 한 장에는 들어가지 않고, 24 GB 카드 두 장이면 캐시와 오버헤드에 약 5 GB가 남습니다',
          'Ollama 문서에 따르면 에이전트와 코딩 도구는 64000 토큰 이상의 컨텍스트를 사용해야 하며, 짧은 채팅보다 훨씬 많은 VRAM이 필요할 수 있습니다. 이 글의 수치는 다운로드 크기와 계산값이며 PromptQuorum의 측정값이 아닙니다',
        ],
      },
      body1: {
        title: '모델 크기별 VRAM 요구사항',
        content: [
          '<strong>VRAM에는 모델 파일과 함께 컨텍스트 캐시와 실행 오버헤드가 들어갑니다.</strong> 파일 크기에는 PromptQuorum이 어림 공식을 씁니다. 파라미터 수(십억 단위) × 0.6 ≈ Q4_K_M 기준 GB이며, PromptQuorum 자체 계산이지 측정값이 아닙니다. 2026년 12월 23일에 읽은 Ollama 라이브러리의 Q4_K_M 다운로드 크기와 비교하면, 이 공식은 3B에서 1.8 GB(표기 2.0 GB), 8B에서 4.8 GB(4.9 GB), 14B에서 8.4 GB(9.3 GB), 32B에서 19.2 GB(20 GB), 70B에서 42 GB(43 GB)를 줍니다. 표기값보다 0.1~1 GB 낮게 나오므로 하한선으로 보십시오. 수치는 다운로드 크기와 계산값이며 PromptQuorum의 측정값이 아닙니다.',
          '표는 VRAM 용량마다 Ollama 라이브러리의 4비트 예시 모델을 짝지었습니다. "캐시용 잔여"는 VRAM에서 다운로드 크기를 뺀 값이며 드라이버, 화면 출력, 실행 몫은 아직 빼지 않았습니다. <a href="https://flaviocopes.com/llm-vram-requirements/" class="text-primary hover:underline">Flavio Copes</a>는 전용 GPU 메모리의 약 90%를 쓸 수 있다고 추정합니다(페이지는 2026년 12월 15일에 업데이트됨).',
          '6 GB 카드에서는 Llama 3.1 8B의 4.9 GB를 내려받으면 약 1.1 GB가 남고, 긴 컨텍스트에서는 이 여유가 바닥날 수 있습니다. 의존하기 전에 <code>ollama ps</code>로 실제 배분을 살펴보십시오. 6 GB 구간은 <a href="/ko/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">6 GB VRAM 최적 로컬 LLM</a>을 참조하십시오.',
        ],
        columns: ['VRAM', '예시 모델 (4비트)', '다운로드', '캐시용 잔여'],
        rows: [
          { 'VRAM': '4 GB', '예시 모델 (4비트)': 'Llama 3.2 3B Q4_K_M', '다운로드': '2.0 GB', '캐시용 잔여': '2.0 GB' },
          { 'VRAM': '6 GB', '예시 모델 (4비트)': 'Llama 3.1 8B Q4_K_M', '다운로드': '4.9 GB', '캐시용 잔여': '1.1 GB' },
          { 'VRAM': '8 GB', '예시 모델 (4비트)': 'Qwen3.5 9B Q4_K_M', '다운로드': '6.6 GB', '캐시용 잔여': '1.4 GB' },
          { 'VRAM': '12 GB', '예시 모델 (4비트)': 'Qwen3 14B Q4_K_M', '다운로드': '9.3 GB', '캐시용 잔여': '2.7 GB' },
          { 'VRAM': '12 GB', '예시 모델 (4비트)': 'Gemma 4 12B Q4_K_M', '다운로드': '8.0 GB', '캐시용 잔여': '4.0 GB' },
          { 'VRAM': '16 GB', '예시 모델 (4비트)': 'gpt-oss 20B (MXFP4)', '다운로드': '14 GB', '캐시용 잔여': '2.0 GB' },
          { 'VRAM': '24 GB', '예시 모델 (4비트)': 'Qwen3.5 27B Q4_K_M', '다운로드': '17 GB', '캐시용 잔여': '7.0 GB' },
          { 'VRAM': '48 GB', '예시 모델 (4비트)': 'Llama 3.3 70B Q4_K_M', '다운로드': '43 GB', '캐시용 잔여': '5.0 GB' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VRAM에는 모델 파일과 컨텍스트 캐시가 들어갑니다. Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Q4_K_M 다운로드 크기는 Llama 3.2 3B가 2.0 GB, Llama 3.1 8B가 4.9 GB, Qwen3 14B가 9.3 GB입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델의 다운로드 크기에 내 컨텍스트 길이에 맞는 캐시를 더하고, 그 합계를 카드 VRAM에서 드라이버와 화면 출력 몫을 뺀 값과 비교하십시오. 결과는 ollama ps로 살펴보십시오.',
          },
        ],
      },
      body2: {
        title: '컨텍스트 길이는 모델 파일 위에 더해집니다',
        content: [
          '<strong>KV 캐시는 컨텍스트 길이에 비례해 커지며, 모델 파일 외에 VRAM을 차지합니다.</strong> 토큰당 크기는 2 × 레이어 수 × KV 헤드 수 × 헤드당 차원 × 값당 바이트 수이고, 아키텍처 값은 모델의 <code>config.json</code>에 적혀 있습니다. <a href="https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json" class="text-primary hover:underline">Qwen3 14B 설정</a>(2026년 12월 23일에 읽은 내용)은 40개 레이어, KV 헤드 8개, 헤드당 차원 128을 보여 주므로, 16비트 캐시는 2 × 40 × 8 × 128 × 2 = 163,840바이트/토큰, 즉 1,000 토큰당 약 0.16 GB입니다. 이는 PromptQuorum의 계산이지 측정값이 아니며, 다른 모델은 다릅니다. 또한 이 설정의 기본 컨텍스트는 40,960 토큰입니다.',
          'Ollama는 VRAM에 따라 기본 컨텍스트 길이를 정합니다. <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">컨텍스트 길이 페이지</a>(2026년 12월 23일에 읽은 내용)에 따르면 24 GiB 미만은 4k 토큰, 24~48 GiB는 32k, 48 GiB 이상은 256k이며, 웹 검색, 에이전트, 코딩 도구처럼 큰 컨텍스트가 필요한 작업은 64000 토큰 이상으로 설정해야 합니다. Qwen3 14B와 토큰당 크기가 같은 모델이라면 64,000 토큰만으로 캐시가 약 10.5 GB입니다. 에이전트 작업은 짧은 채팅보다 훨씬 많은 VRAM이 필요할 수 있습니다.',
          'Ollama는 캐시를 8비트로 저장할 수도 있습니다. <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ</a>(2026년 12월 23일에 읽은 내용)에 따르면 <code>OLLAMA_KV_CACHE_TYPE=q8_0</code>은 기본 f16의 약 절반 메모리를 쓰고 정확도 손실은 아주 작으며, q4_0은 약 4분의 1을 쓰고 손실은 작음에서 중간 정도라 큰 컨텍스트에서 더 두드러질 수 있습니다. K/V 캐시 양자화는 Flash Attention이 활성화되어 있을 때 적용됩니다.',
          '12 GB 카드에서 Qwen3 14B 수치를 쓴 예입니다. 다운로드 9.3 GB에 4,096 토큰 캐시 0.7 GB를 더하면 약 10.0 GB로 들어갑니다. 32,768 토큰에서는 캐시가 5.4 GB 늘어 합계 약 14.7 GB가 되어 들어가지 않습니다. 표는 같은 규모의 모델에서 캐시 크기를 보여 줍니다.',
        ],
        columns: ['컨텍스트 (토큰)', 'f16 캐시', 'q8_0 캐시 (약 절반)'],
        rows: [
          { '컨텍스트 (토큰)': '4,096', 'f16 캐시': '0.7 GB', 'q8_0 캐시 (약 절반)': '0.3 GB' },
          { '컨텍스트 (토큰)': '8,192', 'f16 캐시': '1.3 GB', 'q8_0 캐시 (약 절반)': '0.7 GB' },
          { '컨텍스트 (토큰)': '32,768', 'f16 캐시': '5.4 GB', 'q8_0 캐시 (약 절반)': '2.7 GB' },
        ],
      },
      body3: {
        title: 'VRAM이 부족할 때',
        content: [
          '모델과 캐시가 VRAM을 넘으면 선택지는 네 가지입니다. 더 작거나 비트 수가 적은 파일을 고르기(Llama 3.1 8B는 Ollama 라이브러리에 Q5_K_M 5.7 GB, Q4_K_M 4.9 GB, Q3_K_S 3.7 GB로 올라 있습니다), <code>/set parameter num_ctx 4096</code>으로 컨텍스트 줄이기, 앞서 설명한 대로 캐시를 8비트로 저장하기, 남는 레이어를 Ollama가 시스템 RAM에 두게 하기입니다.',
          'CPU 오프로드는 동작하지만 속도를 잃습니다. Ollama의 컨텍스트 길이 페이지는 최고의 성능을 위해 CPU 오프로드를 피하라고 권합니다. <code>ollama ps</code>로 배분을 볼 수 있습니다. Ollama FAQ(2026년 12월 23일에 읽은 내용)에 따르면 PROCESSOR 열은 모델이 VRAM에 전부 들어가면 <code>100% GPU</code>를, 일부가 시스템 메모리에 있으면 <code>48%/52% CPU/GPU</code> 같은 배분을 보여 줍니다.',
          '한국어 자료로, Tilnote의 VRAM 계산 가이드(2026년 12월 23일에 읽은 내용)는 Q4_K_M을 가중치당 약 4.83비트로 보고 32B 모델을 약 19.3 GB로 계산하며, RTX 4090 24 GB에서는 약 4.7 GB가 남는다고 설명합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          '컨텍스트를 줄여서 아끼는 것은 캐시뿐입니다. Qwen3 14B의 토큰당 크기라면 4,096에서 2,048 토큰으로 줄여도 약 0.3 GB만 비고, 더 작은 파일로 바꾸면 수 GB를 아낄 수 있습니다.',
          '모델 크기별 전체 내역과 VRAM 추정의 계산은 <a href="/ko/local-llms/how-much-vram-local-llm" class="text-primary hover:underline">로컬 LLM VRAM 완전 가이드</a>를 참조하십시오. 7B 구간은 <a href="/ko/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 모델에 필요한 RAM 용량</a>을 참조하십시오.',
          '더 강력한 카드가 아직 예산에 맞지 않는다면 GPU를 시간 단위로 빌려 주는 업체를 비교해 보십시오. <a href="/ko/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">VRAM이 충분한 GPU가 없다면? 한 대 빌리십시오</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'VRAM 빠른 답변',
        faqs: [
          {
            q: '8 GB VRAM으로 로컬 LLM을 실행하기에 충분합니까?',
            a: '모델과 컨텍스트에 따라 다릅니다. Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Qwen3.5 9B의 Q4_K_M은 6.6 GB, Llama 3.1 8B의 Q5_K_M은 5.7 GB를 내려받으며, 8 GB 카드에서는 캐시용으로 1.4~2.3 GB가 남습니다. PC Games Hardware(독일어, 2026년 9월 25일)는 LTT Labs의 에이전트 테스트에서 8 GiB RTX 5060이 여덟 개 작업 중 하나를 완료했다고 전하며, LTT Labs는 로컬 AI를 시험하거나 제한된 작업을 하기에는 8 GiB도 여전히 충분하다고 봅니다. PromptQuorum은 이 테스트를 수행하지 않았습니다.',
          },
          {
            q: '4 GB VRAM으로 7B 모델을 실행할 수 있습니까?',
            a: 'Q4_K_M으로는 어렵습니다. Ollama 라이브러리(2026년 12월 23일에 읽은 내용)에 따르면 Llama 3.1 8B의 Q4_K_M 다운로드 크기는 4.9 GB로 카드 용량을 넘습니다. 비트 수가 적은 파일은 더 작지만(Q3_K_S 3.7 GB, Q2_K 3.2 GB) 캐시와 실행용으로 남는 것은 0.8 GB 이하입니다. Llama 3.2 3B(2.0 GB) 같은 3B 모델은 들어갑니다. 전체 내역은 <a href="/ko/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 모델에 필요한 RAM 용량</a>을 참조하십시오.',
          },
          {
            q: '컨텍스트 창 크기가 VRAM 사용량에 영향을 줍니까?',
            a: '예, KV 캐시는 컨텍스트에 비례해 커집니다. PromptQuorum이 Qwen3 14B 설정(2026년 12월 23일에 읽은 내용)으로 계산한 결과 16비트 캐시는 1,000 토큰당 약 0.16 GB이며, 4,096 토큰에서 약 0.7 GB, 32,768 토큰에서 5.4 GB입니다. 다른 모델은 다르며, 공식은 2 × 레이어 수 × KV 헤드 수 × 헤드당 차원 × 값당 바이트 수입니다.',
          },
          {
            q: '모델이 예상보다 더 많은 VRAM을 사용할 때 어떻게 해야 합니까?',
            a: '<code>ollama ps</code>를 실행하고 CONTEXT와 PROCESSOR 열을 보십시오. Ollama 문서(2026년 12월 23일에 읽은 내용)에 따르면 <code>100% GPU</code>는 모델이 VRAM에 전부 들어갔다는 뜻입니다. 컨텍스트가 필요 이상으로 크다면 <code>ollama run</code> 세션에서 <code>/set parameter num_ctx 4096</code>을 입력하거나, 서버 시작 시 <code>OLLAMA_CONTEXT_LENGTH</code>를 설정하십시오. <code>OLLAMA_KV_CACHE_TYPE=q8_0</code>은 캐시를 약 절반으로 줄이며, 더 작거나 비트 수가 적은 모델 파일로 바꾸면 컨텍스트를 줄이는 것보다 더 많이 아낄 수 있습니다.',
          },
          {
            q: '로컬 LLM의 에이전트 워크플로에는 VRAM이 얼마나 필요합니까?',
            a: '짧은 채팅보다 더 필요합니다. Ollama 컨텍스트 길이 페이지(2026년 12월 23일에 읽은 내용)에 따르면 에이전트와 코딩 도구는 64000 토큰 이상을 사용해야 하며, Qwen3 14B와 토큰당 크기가 같은 모델이라면 모델 파일과 별도로 캐시가 약 10.5 GB입니다. PC Games Hardware(독일어, 2026년 9월 25일)는 LTT Labs의 Hermes 에이전트가 64,000 토큰 이상의 컨텍스트를 필요로 했고, 8 GiB 카드가 여덟 개 작업 중 하나를 완료했으며, 16 GiB RTX 5060 Ti가 Gemma 4 E4B를 Q8_0과 131,072 토큰으로 실행해 가장 완전한 결과를 냈다고 전합니다. PromptQuorum은 이 테스트를 수행하지 않았습니다.',
          },
          {
            q: '로컬 LLM에는 RAM이 얼마나 필요합니까?',
            a: '모델이 VRAM에 전부 들어가면 시스템 RAM은 크게 중요하지 않습니다. Ollama FAQ(2026년 12월 23일에 읽은 내용)에 따르면 들어가지 않는 모델은 GPU와 시스템 메모리로 나뉘어 예를 들어 48%/52% CPU/GPU로 표시되며, PC Games Hardware(독일어, 2026년 9월 25일)는 LTT Labs가 오프로드에서 상당한 성능 저하를 보았다고 전합니다. 넘치는 부분은 RAM에 들어가야 합니다. <a href="/ko/prompt-bites/how-much-ram-for-7b-model" class="text-primary hover:underline">7B 모델에 필요한 RAM 용량</a>을 참조하십시오.',
          },
          {
            q: '전문가 혼합(MoE) 모델은 VRAM이 더 적게 듭니까?',
            a: '파일 크기로는 그렇지 않습니다. Qwen3-30B-A3B 모델 카드(2026년 12월 23일에 읽은 내용)에 따르면 전체 파라미터는 30.5B, 토큰당 활성 파라미터는 3.3B이지만, Ollama 라이브러리는 qwen3:30b-a3b의 다운로드 크기를 19 GB로 올려 두었고 이는 밀집 모델 qwen3:32b의 20 GB에 가깝습니다. Contabo 가이드(2026년 12월 23일에 읽은 내용)는 어떤 토큰이든 어떤 전문가로도 보내질 수 있으므로 모든 전문가가 메모리에 있어야 한다고 설명합니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama 라이브러리: Llama 3.2](https://ollama.com/library/llama3.2/tags) — 3B 다운로드 크기',
          '[Ollama 라이브러리: Llama 3.1](https://ollama.com/library/llama3.1/tags) — 8B 양자화 크기',
          '[Ollama 라이브러리: Llama 3.3](https://ollama.com/library/llama3.3/tags) — 70B 다운로드 크기',
          '[Ollama 라이브러리: Qwen3](https://ollama.com/library/qwen3/tags) — 14B, 32B, 30B-A3B 다운로드 크기',
          '[Ollama 라이브러리: Qwen3.5](https://ollama.com/library/qwen3.5/tags) — 9B와 27B 다운로드 크기',
          '[Ollama 라이브러리: Gemma 4](https://ollama.com/library/gemma4/tags) — 12B 다운로드 크기',
          '[Ollama 라이브러리: gpt-oss](https://ollama.com/library/gpt-oss) — 20B 다운로드 크기',
          '[Ollama 문서: 컨텍스트 길이 (영어)](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트, 64000 토큰 권고',
          '[Ollama 문서: FAQ (영어)](https://docs.ollama.com/faq) — ollama ps, num_ctx, KV 캐시 양자화',
          '[Hugging Face: Qwen3-14B config.json](https://huggingface.co/Qwen/Qwen3-14B/blob/main/config.json) — 레이어 수, KV 헤드 수, 헤드당 차원',
          '[Hugging Face: Qwen3-30B-A3B 모델 카드](https://huggingface.co/Qwen/Qwen3-30B-A3B) — 전체 및 활성 파라미터',
          '[Flavio Copes: LLM VRAM requirements guide (영어)](https://flaviocopes.com/llm-vram-requirements/) — GPU 메모리 중 사용 가능한 비율 (2026년 12월 15일 업데이트)',
          '[Contabo: How Much VRAM Do You Need to Run an LLM? Model Size Guide (영어)](https://contabo.com/blog/how-much-vram-for-llm/) — 전문가 혼합 모델의 메모리',
          '[PC Games Hardware (독일어): Lokale KI auf der Gaming-GPU, 8, 12 und 16 GiB VRAM](https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Lokale-KI-Gaming-GPU-VRAM-8-12-16-GB-Test-1554851/) — LTT Labs 에이전트 테스트 (2026년 9월 25일)',
          '[Tilnote (한국어): VRAM 요구량을 직접 계산하는 법](https://tilnote.io/books/69fac79861d4abc7e5be0419/69fac79761d4abc7e5be03f4) — 32B Q4_K_M과 RTX 4090 24 GB 계산 예',
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[로컬 LLM VRAM 완전 가이드](/ko/local-llms/how-much-vram-local-llm)',
          '[7B 모델에 필요한 RAM 용량](/ko/prompt-bites/how-much-ram-for-7b-model)',
          '[6 GB VRAM 최적 로컬 LLM](/ko/prompt-bites/best-local-llm-6gb-vram)',
        ],
      },
    },
  },
}
