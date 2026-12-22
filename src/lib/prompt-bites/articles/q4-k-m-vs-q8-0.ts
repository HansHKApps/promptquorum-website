import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-en.webp',
    title: 'Q4_K_M vs Q8_0: Which Should You Pick?',
    seoTitle: 'Q4_K_M vs Q8_0: Which? 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Q4_K_M for 8 GB VRAM or less, Q8_0 for 12+ GB. On Llama 3 8B, Q4_K_M takes 4.58 GiB at +2.8% perplexity vs f16; Q8_0 is only +0.02% (calculated). Sourced.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    last_full_refresh: '2026-12-22',
    current_models_mentioned: ['Llama 3 8B', 'Llama 3.1 8B', 'Qwen3.5 9B'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing quantization for local LLMs',
    parentArticle: '/local-llms/quantization-levels-comparison',
    siblingBites: ['what-is-q4-k-m-quantization', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '**Q4_K_M and Q8_0 are two llama.cpp quantization formats: on Llama 3 8B, Q8_0 is practically identical to f16 by perplexity (+0.02%), while Q4_K_M adds +2.8% but needs a 4.58 GiB file instead of 7.95 GiB (Llama 3.1 8B).** The choice mostly depends on your VRAM.',
    quickAnswerTop: {
      en: {
        question: 'Q4_K_M vs Q8_0: which should you pick?',
        answer: 'Use Q4_K_M with 8 GB VRAM or less and Q8_0 with 12+ GB. For Llama 3.1 8B, Q4_K_M is 4.58 GiB and Q8_0 is 7.95 GiB; by perplexity on Llama 3 8B, Q8_0 stays closer to f16.',
        bullets: [
          'Q4_K_M: 4.58 GiB for Llama 3.1 8B, about 5.1 GiB with a 4k KV cache (calculated)',
          'Q8_0: 7.95 GiB for Llama 3.1 8B, about 8.5 GiB with a 4k KV cache (calculated)',
          'Perplexity vs f16 on Llama 3 8B: Q4_K_M +2.8%, Q8_0 +0.02% (llama.cpp, calculated)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '8 GB VRAM or less: use Q4_K_M — its 8B file is 4.58 GiB, while Q8_0 (7.95 GiB) no longer fits once a KV cache is added',
          '12+ GB VRAM: Q8_0 is worth it for near-f16 output, but it generates text more slowly: 50.93 versus 71.93 tokens/s for Llama 3.1 8B in the llama.cpp quantize README (the README does not name the hardware)',
          'With llama.cpp\'s -hf download option, leaving out the quantization gives you Q4_K_M, or the repo\'s first file if it has no Q4_K_M; Q8_0 has to be requested by name (llama.cpp server README)',
        ],
      },
      body1: {
        title: 'The Quick Verdict',
        content: [
          '<strong>On Llama 3 8B, Q8_0 is practically identical to f16 by perplexity, and Q4_K_M adds a small increase.</strong> llama.cpp\'s perplexity test on wikitext gives 6.2332 for f16, 6.2343 for Q8_0 and 6.4071 for Q4_K_M without an importance matrix: +0.02% and +2.8% (calculated; <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp perplexity README</a>). Perplexity is a language-modelling score, not a task benchmark, so it does not show how much a particular chat, coding or summarization task changes.',
          'Q4_K_M is what llama.cpp\'s -hf option downloads by default; its Llama 3.1 8B file is 4.58 GiB instead of 7.95 GiB, and it stays close to f16 on that test. Choose Q8_0 when memory is not the limit. We did not measure task quality ourselves; if one task matters to you, run both quantizations on it.',
          '<strong>The average gap hides a tail.</strong> On the same Llama 3 8B test, Q4_K_M picks the same most-likely next token as f16 at 91.9% of positions and Q8_0 at 97.7%, and the single biggest fall in the correct token\'s probability was 98.7 points with Q4_K_M versus 24.3 points with Q8_0 (llama.cpp perplexity README, minimum Δp). The size of the gap depends on the model: the README lists a Q4_K_M perplexity ratio of 1.014 for Llama 2 7B and 1.028 for Llama 3 8B.',
          'On tasks, a 2026 preprint (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) evaluated llama.cpp-quantized Llama-3.1-8B-Instruct files on GSM8K, HellaSwag, IFEval, MMLU and TruthfulQA: the five-benchmark average is 69.15 for Q4_K_M, 69.41 for Q8_0 and 69.47 for f16, and the widest gap between the two quantizations is 1.0 point on MMLU. It covers a single model and evaluation setup, and the paper notes that finite benchmark sets introduce evaluation variance.',
        ],
      },
      body2: {
        title: 'Side-by-Side Comparison',
        content: [
          'The table uses Llama 3.1 8B file sizes from the <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp quantize README</a>, a calculated KV cache (32 layers, 8 key-value heads, head dimension 128, f16: 0.5 GiB for 4,096 tokens) and Llama 3 8B perplexity from the llama.cpp perplexity README. Both are GGUF formats that llama.cpp loads, and the Ollama library lists both as tags. Task averages come from the <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">arXiv preprint</a>, the Qwen3.5 9B download size from the <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama library</a> and the <code>-hf</code> default from the <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp server README</a>.',
          'For context on what Q4_K_M means and how k-quant compression works, see the <a href="/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M explained guide</a>. For the full quantization reference, see <a href="/local-llms/quantization-levels-comparison" class="text-primary hover:underline">quantization levels compared</a>.',
          '<strong>None of the sources tests long-document recall or long code generation, so this page makes no claim about them.</strong> The preprint\'s multi-step math benchmark GSM8K gives 77.41 for Q4_K_M and 77.48 for Q8_0 on one model. Q8_0 has lower perplexity than Q4_K_M, so if you have the memory it is the lower-risk choice by that metric, but test both on tasks where small errors matter. For a refresher, see <a href="/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">what Q4_K_M means</a>.',
        ],
        columns: ['Metric', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'Metric': 'File size (Llama 3.1 8B)', 'Q4_K_M': '4.58 GiB', 'Q8_0': '7.95 GiB' },
          { 'Metric': 'VRAM with 4k KV cache (calculated, without runtime overhead)', 'Q4_K_M': '~5.1 GiB', 'Q8_0': '~8.5 GiB' },
          { 'Metric': 'Perplexity, Llama 3 8B (f16: 6.23)', 'Q4_K_M': '6.41 (+2.8%)', 'Q8_0': '6.23 (+0.02%)' },
          { 'Metric': 'Same top token as f16, Llama 3 8B', 'Q4_K_M': '91.9%', 'Q8_0': '97.7%' },
          { 'Metric': 'Task average, Llama 3.1 8B Instruct (arXiv; f16: 69.47)', 'Q4_K_M': '69.15', 'Q8_0': '69.41' },
          { 'Metric': 'Generation tokens/s, Llama 3.1 8B (README; hardware unnamed)', 'Q4_K_M': '71.93', 'Q8_0': '50.93' },
          { 'Metric': 'Ollama download, Qwen3.5 9B (library; sizes change)', 'Q4_K_M': '6.6 GB', 'Q8_0': '10 GB' },
          { 'Metric': 'Best for', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (with headroom for longer context)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M is the quantization format this page recommends for 8 GB VRAM or less: it brings a Llama 3.1 8B file down to 4.58 GiB, and its perplexity on Llama 3 8B is +2.8% vs f16.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M uses a smaller file (4.58 GiB) than Q8_0 (7.95 GiB) but has higher perplexity (6.41 vs 6.23), and these sources do not confirm whether the difference is noticeable in everyday tasks.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Q4_K_M vs Q8_0',
        faqs: [
          {
            q: 'Is Q8_0 noticeably better than Q4_K_M?',
            a: 'Possibly, but these sources do not show where. Q8_0 has less quantization error: +0.02% perplexity vs f16 on Llama 3 8B, against +2.8% for Q4_K_M (llama.cpp, calculated). Perplexity does not measure chat, coding or summarization quality directly, so test both on your own task. A 2026 preprint on Llama-3.1-8B-Instruct reports a five-benchmark average of 69.15 for Q4_K_M and 69.41 for Q8_0.',
          },
          {
            q: 'Does Q8_0 run faster than Q4_K_M?',
            a: 'Not when generating text: Q8_0 is larger and needs more memory bandwidth per token. The llama.cpp quantize README lists 71.93 tokens/s for Q4_K_M and 50.93 tokens/s for Q8_0 on Llama 3.1 8B (speeds depend on hardware), but 821.81 against 865.09 tokens/s for prompt processing, where Q8_0 is slightly ahead. See <a href="/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">what Q4_K_M means</a> for the underlying reason.',
          },
          {
            q: 'Can I switch between Q4_K_M and Q8_0 for different tasks?',
            a: 'Only by pulling and running different model tags. In Ollama: <code>ollama pull llama3:8b-instruct-q4_K_M</code> and <code>ollama pull llama3:8b-instruct-q8_0</code> are separate downloads. You switch by specifying the tag in <code>ollama run</code>. The tag pattern differs by model, for example <code>qwen3.5:9b-q4_K_M</code> and <code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama library</a>).',
          },
          {
            q: 'How does the file size of Q4_K_M compare with Q4_K_S, Q5_K_M, Q6_K and Q8_0?',
            a: 'On Llama 3.1 8B, the Q4_K_M file is 4.58 GiB, Q5_K_M 5.33 GiB, Q6_K 6.14 GiB and Q8_0 7.95 GiB (llama.cpp quantize README). Q4_K_S is 0.22 GiB smaller than Q4_K_M (4.36 vs 4.58 GiB for Llama 3.1 8B) and has higher perplexity (6.50 vs 6.41 on Llama 3 8B without an importance matrix). Use Q4_K_S only if Q4_K_M does not fit; otherwise Q4_K_M has the lower perplexity. Q5_K_M and Q6_K sit between the two formats on this page, with +0.9% and +0.3% perplexity against f16 on Llama 3 8B (llama.cpp, calculated).',
          },
          {
            q: 'Is KV cache q8_0 (-ctk q8_0 -ctv q8_0) the same as a Q8_0 model?',
            a: 'No: Q8_0 as a model file quantizes the weights, while <code>-ctk</code> and <code>-ctv</code> in llama.cpp (<code>OLLAMA_KV_CACHE_TYPE</code> in Ollama, with Flash Attention) set the type of the cache that stores your context, and both default to f16. According to the <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">Ollama FAQ</a>, q8_0 uses about half the memory of f16 with usually no noticeable impact and q4_0 about a quarter with a loss that can show at long context; the effect depends on the model and task (<a href="/local-llms/long-context-local-llms" class="text-primary hover:underline">long-context guide</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[What Is Q4_K_M Quantization?](/prompt-bites/what-is-q4-k-m-quantization)',
          '[How Much VRAM Does a Local LLM Need?](/local-llms/how-much-vram-local-llm)',
          '[Quantization Levels Compared](/local-llms/quantization-levels-comparison)',
          '[Best Quantization for 6 GB VRAM](/prompt-bites/best-quantization-6gb-vram)',
          '[Long Context Local LLMs](/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-de.webp',
    title: 'Q4_K_M vs. Q8_0: Was sollten Sie wählen?',
    seoTitle: 'Q4_K_M vs. Q8_0: Wählen 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Q4_K_M bei 8 GB VRAM oder weniger, Q8_0 ab 12+ GB. Bei Llama 3 8B ist Q4_K_M 4,58 GiB groß (+2,8 % Perplexität vs. f16), Q8_0 nur +0,02 % (berechnet).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M und Q8_0 sind zwei Quantisierungsformate von llama.cpp: Bei Llama 3 8B liegt Q8_0 bei der Perplexity auf dem Niveau von f16 (+0,02 %), Q4_K_M liegt +2,8 % darüber, braucht aber nur eine 4,58-GiB-Datei statt 7,95 GiB (Llama 3.1 8B).** Die Wahl hängt vom VRAM ab.',
    quickAnswerTop: {
      de: {
        question: 'Q4_K_M vs. Q8_0: Was sollten Sie wählen?',
        answer: 'Verwenden Sie Q4_K_M bei 8 GB VRAM oder weniger und Q8_0 bei 12+ GB. Bei Llama 3.1 8B ist Q4_K_M 4,58 GiB und Q8_0 7,95 GiB groß; bei der Perplexität auf Llama 3 8B bleibt Q8_0 näher an f16.',
        bullets: [
          'Q4_K_M: 4,58 GiB für Llama 3.1 8B, etwa 5,1 GiB mit 4k-KV-Cache (berechnet)',
          'Q8_0: 7,95 GiB für Llama 3.1 8B, etwa 8,5 GiB mit 4k-KV-Cache (berechnet)',
          'Perplexität vs. f16 bei Llama 3 8B: Q4_K_M +2,8 %, Q8_0 +0,02 % (llama.cpp, berechnet)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Bis 8 GB VRAM: Q4_K_M (4,58 GiB); Q8_0 (7,95 GiB) passt mit KV-Cache nicht mehr',
          '12+ GB VRAM: Q8_0 lohnt sich für nahezu f16-nahe Ausgaben, ist aber bei der Textgenerierung langsamer: 50,93 gegenüber 71,93 Tokens/s bei Llama 3.1 8B laut llama.cpp-Quantize-README (das README nennt keine Hardware)',
          'Mit der Download-Option -hf von llama.cpp erhalten Sie ohne Angabe einer Quantisierung Q4_K_M, oder die erste Datei des Repos, falls es kein Q4_K_M gibt; Q8_0 müssen Sie ausdrücklich angeben (llama.cpp-Server-README)',
        ],
      },
      body1: {
        title: 'Das schnelle Fazit',
        content: [
          '<strong>Bei Llama 3 8B ist Q8_0 laut Perplexität praktisch identisch mit f16, Q4_K_M erhöht sie leicht.</strong> Der Perplexitätstest von llama.cpp auf wikitext ergibt 6,2332 für f16, 6,2343 für Q8_0 und 6,4071 für Q4_K_M ohne Importance-Matrix: +0,02 % bzw. +2,8 % (berechnet; <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp-Perplexity-README</a>). Perplexität ist ein Sprachmodell-Maß, kein Aufgaben-Benchmark; sie zeigt daher nicht, wie stark sich eine bestimmte Chat-, Coding- oder Zusammenfassungsaufgabe ändert.',
          'Q4_K_M ist das, was die Option -hf von llama.cpp standardmäßig herunterlädt; die Datei von Llama 3.1 8B ist nur 4,58 statt 7,95 GiB groß, und Q4_K_M bleibt in diesem Test nah an f16. Wählen Sie Q8_0, wenn Speicher nicht der Engpass ist. Wir haben die Aufgabenqualität nicht selbst gemessen; wenn eine Aufgabe für Sie wichtig ist, testen Sie beide Quantisierungen damit.',
          '<strong>Der Durchschnitt verbirgt die Ausreißer.</strong> Im selben Test mit Llama 3 8B wählt Q4_K_M an 91,9 % der Positionen dasselbe wahrscheinlichste nächste Token wie f16, Q8_0 an 97,7 %; der größte Einbruch der Wahrscheinlichkeit des richtigen Tokens betrug bei Q4_K_M 98,7 Prozentpunkte, bei Q8_0 24,3 (llama.cpp-Perplexity-README). Wie groß die Lücke ist, hängt vom Modell ab: Das README nennt für Q4_K_M ein Perplexitätsverhältnis von 1,014 bei Llama 2 7B und 1,028 bei Llama 3 8B.',
          'Zu Aufgaben: Ein Preprint von 2026 (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) bewertete mit llama.cpp quantisierte Dateien von Llama-3.1-8B-Instruct mit GSM8K, HellaSwag, IFEval, MMLU und TruthfulQA: Der Durchschnitt über die fünf Benchmarks beträgt 69,15 für Q4_K_M, 69,41 für Q8_0 und 69,47 für f16, der größte Abstand zwischen beiden Quantisierungen liegt bei 1,0 Punkt (MMLU). Es betrifft ein einzelnes Modell mit einem Evaluierungsaufbau, und die Arbeit weist darauf hin, dass endliche Benchmark-Sätze Auswertungsvarianz erzeugen.',
        ],
      },
      body2: {
        title: 'Direkter Vergleich',
        content: [
          'Die Tabelle nutzt Dateigrößen von Llama 3.1 8B aus dem <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp-Quantize-README</a>, einen berechneten KV-Cache (32 Schichten, 8 Key-Value-Köpfe, Kopfdimension 128, f16: 0,5 GiB für 4.096 Tokens) und die Perplexität von Llama 3 8B aus dem llama.cpp-Perplexity-README. Beide sind GGUF-Formate, die llama.cpp lädt, und die Ollama-Bibliothek führt beide als Tags auf. Die Aufgaben-Durchschnitte stammen aus dem <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">arXiv-Preprint</a>, die Download-Größe von Qwen3.5 9B aus der <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama-Bibliothek</a> und der <code>-hf</code>-Standard aus dem <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp-Server-README</a>.',
          'Für Kontext zu Q4_K_M und K-Quant-Kompression, siehe den <a href="/de/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M Erklärungsleitfaden</a>. Für die vollständige Quantisierungsreferenz, siehe <a href="/de/local-llms/quantization-levels-comparison" class="text-primary hover:underline">Quantisierungsstufen verglichen</a>.',
          '<strong>Keine der Quellen testet den Abruf aus langen Dokumenten oder lange Code-Generierung; diese Seite trifft dazu daher keine Aussage.</strong> Der Benchmark GSM8K für mehrstufige Mathematik ergibt im Preprint 77,41 für Q4_K_M und 77,48 für Q8_0 bei einem Modell. Q8_0 hat eine niedrigere Perplexität als Q4_K_M; wenn Sie den Speicher haben, ist es nach diesem Maß die risikoärmere Wahl, doch testen Sie bei Aufgaben, in denen kleine Fehler zählen, beide. Zur Auffrischung siehe <a href="/de/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">was Q4_K_M bedeutet</a>.',
        ],
        columns: ['Metrik', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'Metrik': 'Dateigröße (Llama 3.1 8B)', 'Q4_K_M': '4,58 GiB', 'Q8_0': '7,95 GiB' },
          { 'Metrik': 'VRAM mit 4k-KV-Cache (berechnet, ohne Laufzeit-Overhead)', 'Q4_K_M': '~5,1 GiB', 'Q8_0': '~8,5 GiB' },
          { 'Metrik': 'Perplexität, Llama 3 8B (f16: 6,23)', 'Q4_K_M': '6,41 (+2,8 %)', 'Q8_0': '6,23 (+0,02 %)' },
          { 'Metrik': 'Gleiches Top-Token wie f16, Llama 3 8B', 'Q4_K_M': '91,9 %', 'Q8_0': '97,7 %' },
          { 'Metrik': 'Aufgaben-Schnitt, Llama 3.1 8B Instruct (arXiv; f16: 69,47)', 'Q4_K_M': '69,15', 'Q8_0': '69,41' },
          { 'Metrik': 'Generierung Tokens/s, Llama 3.1 8B (README, ohne Hardware)', 'Q4_K_M': '71,93', 'Q8_0': '50,93' },
          { 'Metrik': 'Ollama-Download, Qwen3.5 9B (Bibliothek; Größen ändern sich)', 'Q4_K_M': '6,6 GB', 'Q8_0': '10 GB' },
          { 'Metrik': 'Am besten für', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (mit Reserve für längeren Kontext)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M ist das Quantisierungsformat, das diese Seite für 8 GB VRAM oder weniger empfiehlt: Es verkleinert eine Llama-3.1-8B-Datei auf 4,58 GiB, und die Perplexität liegt bei Llama 3 8B +2,8 % über f16.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M nutzt eine kleinere Datei (4,58 GiB) als Q8_0 (7,95 GiB), hat aber eine höhere Perplexität (6,41 gegenüber 6,23); ob der Unterschied bei alltäglichen Aufgaben spürbar ist, bestätigen diese Quellen nicht.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Q4_K_M vs. Q8_0',
        faqs: [
          {
            q: 'Ist Q8_0 merklich besser als Q4_K_M?',
            a: 'Möglicherweise, aber diese Quellen zeigen nicht, wo. Q8_0 hat weniger Quantisierungsfehler: +0,02 % Perplexität vs. f16 bei Llama 3 8B gegenüber +2,8 % bei Q4_K_M (llama.cpp, berechnet). Perplexität misst die Qualität bei Chat, Coding oder Zusammenfassung nicht direkt; testen Sie daher beide mit Ihrer eigenen Aufgabe. Ein Preprint von 2026 zu Llama-3.1-8B-Instruct nennt einen Durchschnitt über fünf Benchmarks von 69,15 für Q4_K_M und 69,41 für Q8_0.',
          },
          {
            q: 'Ist Q8_0 schneller als Q4_K_M?',
            a: 'Nicht bei der Textgenerierung: Q8_0 ist größer und braucht pro Token mehr Speicherbandbreite. Das llama.cpp-Quantize-README nennt für Llama 3.1 8B 71,93 Tokens/s bei Q4_K_M und 50,93 Tokens/s bei Q8_0 (die Geschwindigkeit hängt von der Hardware ab), bei der Prompt-Verarbeitung dagegen 821,81 gegenüber 865,09 Tokens/s, wo Q8_0 etwas vorn liegt. Siehe <a href="/de/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">was Q4_K_M bedeutet</a> für den Hintergrund.',
          },
          {
            q: 'Kann ich für verschiedene Aufgaben zwischen Q4_K_M und Q8_0 wechseln?',
            a: 'Nur durch Herunterladen und Ausführen verschiedener Modell-Tags. In Ollama: <code>ollama pull llama3:8b-instruct-q4_K_M</code> und <code>ollama pull llama3:8b-instruct-q8_0</code> sind separate Downloads. Sie wechseln, indem Sie den Tag in <code>ollama run</code> angeben. Das Tag-Muster unterscheidet sich je nach Modell, zum Beispiel <code>qwen3.5:9b-q4_K_M</code> und <code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama-Bibliothek</a>).',
          },
          {
            q: 'Wie groß ist die Datei bei Q4_K_M im Vergleich zu Q4_K_S, Q5_K_M, Q6_K und Q8_0?',
            a: 'Bei Llama 3.1 8B ist die Q4_K_M-Datei 4,58 GiB groß, Q5_K_M 5,33 GiB, Q6_K 6,14 GiB und Q8_0 7,95 GiB (llama.cpp-Quantize-README). Q4_K_S ist 0,22 GiB kleiner als Q4_K_M (4,36 vs. 4,58 GiB bei Llama 3.1 8B) und hat eine höhere Perplexität (6,50 vs. 6,41 bei Llama 3 8B ohne Importance-Matrix). Verwenden Sie Q4_K_S nur, wenn Q4_K_M nicht passt; sonst ist Q4_K_M die bessere Wahl. Q5_K_M und Q6_K liegen zwischen den beiden Formaten dieser Seite, mit +0,9 % und +0,3 % Perplexität gegenüber f16 bei Llama 3 8B (llama.cpp, berechnet).',
          },
          {
            q: 'Ist ein KV-Cache mit q8_0 (-ctk q8_0 -ctv q8_0) dasselbe wie ein Q8_0-Modell?',
            a: 'Nein: Q8_0 als Modelldatei quantisiert die Gewichte, während <code>-ctk</code> und <code>-ctv</code> in llama.cpp (in Ollama <code>OLLAMA_KV_CACHE_TYPE</code>, mit Flash Attention) den Typ des Caches festlegen, der Ihren Kontext speichert; beide stehen standardmäßig auf f16. Laut <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">Ollama-FAQ</a> braucht q8_0 etwa die Hälfte des Speichers von f16 und hat meist keine spürbare Wirkung, q4_0 etwa ein Viertel mit einem Verlust, der bei langem Kontext auffallen kann; die Wirkung hängt von Modell und Aufgabe ab (<a href="/de/local-llms/long-context-local-llms" class="text-primary hover:underline">Leitfaden zu langem Kontext</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Literatur',
        items: [
          '[Was ist Q4_K_M-Quantisierung?](/de/prompt-bites/what-is-q4-k-m-quantization)',
          '[Wie viel VRAM braucht ein lokales LLM?](/de/local-llms/how-much-vram-local-llm)',
          '[Quantisierungsstufen verglichen](/de/local-llms/quantization-levels-comparison)',
          '[Beste Quantisierung für 6 GB VRAM](/de/prompt-bites/best-quantization-6gb-vram)',
          '[Lokale LLMs mit langem Kontext](/de/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-fr.webp',
    title: 'Q4_K_M ou Q8_0 : lequel choisir ?',
    seoTitle: 'Q4_K_M/Q8_0 2026 : lequel ? | Prompt Bites | PromptQuorum',
    metaDescription: 'Q4_K_M avec 8 Go de VRAM ou moins, Q8_0 dès 12 Go. Sur Llama 3 8B, Q4_K_M fait 4,58 GiB (+2,8 % de perplexité vs f16), Q8_0 seulement +0,02 % (calculé).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M et Q8_0 sont deux formats de quantification de llama.cpp : sur Llama 3 8B, Q8_0 est pratiquement identique à f16 en perplexité (+0,02 %), tandis que Q4_K_M ajoute +2,8 % mais tient dans un fichier de 4,58 GiB au lieu de 7,95 GiB (Llama 3.1 8B).**',
    quickAnswerTop: {
      fr: {
        question: 'Q4_K_M ou Q8_0 : lequel choisir ?',
        answer: 'Utilisez Q4_K_M avec 8 Go de VRAM ou moins et Q8_0 avec 12+ Go. Pour Llama 3.1 8B, Q4_K_M fait 4,58 GiB et Q8_0 7,95 GiB ; en perplexité sur Llama 3 8B, Q8_0 reste plus proche de f16.',
        bullets: [
          'Q4_K_M : 4,58 GiB pour Llama 3.1 8B, environ 5,1 GiB avec un cache KV de 4k (calculé)',
          'Q8_0 : 7,95 GiB pour Llama 3.1 8B, environ 8,5 GiB avec un cache KV de 4k (calculé)',
          'Perplexité vs f16 sur Llama 3 8B : Q4_K_M +2,8 %, Q8_0 +0,02 % (llama.cpp, calculé)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '8 Go de VRAM ou moins : utiliser Q4_K_M — son fichier 8B fait 4,58 GiB, alors que Q8_0 (7,95 GiB) ne tient plus une fois le cache KV ajouté',
          '12+ Go de VRAM : Q8_0 vaut le coup pour une sortie proche de f16, mais il génère le texte plus lentement : 50,93 contre 71,93 tokens/s pour Llama 3.1 8B dans le README de quantize de llama.cpp (le README ne précise pas le matériel)',
          'Avec l\'option de téléchargement -hf de llama.cpp, sans quantisation indiquée vous obtenez Q4_K_M, ou le premier fichier du dépôt s\'il n\'y a pas de Q4_K_M ; Q8_0 doit être demandé explicitement (README du serveur llama.cpp)',
        ],
      },
      body1: {
        title: 'Le verdict rapide',
        content: [
          '<strong>Sur Llama 3 8B, Q8_0 est pratiquement identique à f16 en perplexité, et Q4_K_M ajoute une petite hausse.</strong> Le test de perplexité de llama.cpp sur wikitext donne 6,2332 pour f16, 6,2343 pour Q8_0 et 6,4071 pour Q4_K_M sans matrice d\'importance : +0,02 % et +2,8 % (calculé ; <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README perplexity de llama.cpp</a>). La perplexité est un score de modélisation du langage, pas un benchmark de tâches ; elle ne montre donc pas dans quelle mesure une tâche précise de chat, de code ou de résumé change.',
          'Q4_K_M est ce que l\'option -hf de llama.cpp télécharge par défaut ; son fichier Llama 3.1 8B fait 4,58 GiB au lieu de 7,95 GiB, et il reste proche de f16 sur ce test. Choisissez Q8_0 quand la mémoire n\'est pas la limite. Nous n\'avons pas mesuré nous-mêmes la qualité par tâche ; si une tâche compte pour vous, essayez les deux quantisations dessus.',
          '<strong>La moyenne cache les cas extrêmes.</strong> Sur le même test avec Llama 3 8B, Q4_K_M choisit le même token suivant le plus probable que f16 dans 91,9 % des positions, Q8_0 dans 97,7 % ; la plus forte baisse de probabilité du bon token est de 98,7 points de pourcentage pour Q4_K_M contre 24,3 pour Q8_0 (README perplexity de llama.cpp). L\'écart dépend du modèle : le README indique pour Q4_K_M un rapport de perplexité de 1,014 sur Llama 2 7B et de 1,028 sur Llama 3 8B.',
          'Côté tâches, un preprint de 2026 (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) a évalué des fichiers Llama-3.1-8B-Instruct quantisés avec llama.cpp sur GSM8K, HellaSwag, IFEval, MMLU et TruthfulQA : la moyenne des cinq benchmarks est de 69,15 pour Q4_K_M, 69,41 pour Q8_0 et 69,47 pour f16, et le plus grand écart entre les deux quantisations est de 1,0 point (MMLU). Il porte sur un seul modèle et un seul cadre d\'évaluation, et l\'article note que des jeux de test finis introduisent de la variance d\'évaluation.',
        ],
      },
      body2: {
        title: 'Comparaison côte à côte',
        content: [
          'Le tableau utilise les tailles de fichier de Llama 3.1 8B du <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README de quantize de llama.cpp</a>, un cache KV calculé (32 couches, 8 têtes clé-valeur, dimension de tête 128, f16 : 0,5 GiB pour 4 096 tokens) et la perplexité de Llama 3 8B du README perplexity de llama.cpp. Les deux sont des formats GGUF que llama.cpp charge, et la bibliothèque Ollama liste les deux comme tags. Les moyennes de tâches viennent du <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">preprint arXiv</a>, la taille de téléchargement de Qwen3.5 9B de la <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">bibliothèque Ollama</a> et la valeur par défaut de <code>-hf</code> du <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README du serveur llama.cpp</a>.',
          'Pour comprendre Q4_K_M et la compression k-quant, voir le <a href="/fr/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">guide explicatif Q4_K_M</a>. Pour la référence complète, voir <a href="/fr/local-llms/quantization-levels-comparison" class="text-primary hover:underline">les niveaux de quantisation comparés</a>.',
          '<strong>Aucune des sources ne teste le rappel sur de longs documents ni la génération de long code ; cette page n\'affirme donc rien à ce sujet.</strong> Le benchmark de mathématiques multi-étapes GSM8K du preprint donne 77,41 pour Q4_K_M et 77,48 pour Q8_0 sur un modèle. Q8_0 a une perplexité plus basse que Q4_K_M ; si vous avez la mémoire, c\'est le choix le moins risqué selon cette mesure, mais testez les deux pour les tâches où les petites erreurs comptent. Pour un rappel, voir <a href="/fr/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">ce que signifie Q4_K_M</a>.',
        ],
        columns: ['Métrique', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'Métrique': 'Taille du fichier (Llama 3.1 8B)', 'Q4_K_M': '4,58 GiB', 'Q8_0': '7,95 GiB' },
          { 'Métrique': 'VRAM avec cache KV 4k (calculé, hors surcoût d\'exécution)', 'Q4_K_M': '~5,1 GiB', 'Q8_0': '~8,5 GiB' },
          { 'Métrique': 'Perplexité, Llama 3 8B (f16 : 6,23)', 'Q4_K_M': '6,41 (+2,8 %)', 'Q8_0': '6,23 (+0,02 %)' },
          { 'Métrique': 'Même token en tête que f16, Llama 3 8B', 'Q4_K_M': '91,9 %', 'Q8_0': '97,7 %' },
          { 'Métrique': 'Moyenne tâches, Llama 3.1 8B Instruct (arXiv ; f16 : 69,47)', 'Q4_K_M': '69,15', 'Q8_0': '69,41' },
          { 'Métrique': 'Génération tokens/s, Llama 3.1 8B (README, matériel inconnu)', 'Q4_K_M': '71,93', 'Q8_0': '50,93' },
          { 'Métrique': 'Ollama, Qwen3.5 9B (bibliothèque ; tailles changeantes)', 'Q4_K_M': '6,6 Go', 'Q8_0': '10 Go' },
          { 'Métrique': 'Idéal pour', 'Q4_K_M': '6–8 Go de VRAM', 'Q8_0': '12+ Go de VRAM (avec marge pour un contexte plus long)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M est le format de quantisation que cette page recommande pour 8 Go de VRAM ou moins : il ramène un fichier Llama 3.1 8B à 4,58 GiB, et sa perplexité sur Llama 3 8B est de +2,8 % par rapport à f16.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M utilise un fichier plus petit (4,58 GiB) que Q8_0 (7,95 GiB) mais a une perplexité plus élevée (6,41 contre 6,23) ; ces sources ne confirment pas si la différence se remarque dans des tâches courantes.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Q4_K_M vs Q8_0',
        faqs: [
          {
            q: 'Q8_0 est-il sensiblement meilleur que Q4_K_M ?',
            a: 'Peut-être, mais ces sources ne montrent pas où. Q8_0 a moins d\'erreur de quantisation : +0,02 % de perplexité vs f16 sur Llama 3 8B, contre +2,8 % pour Q4_K_M (llama.cpp, calculé). La perplexité ne mesure pas directement la qualité en chat, code ou résumé ; testez donc les deux sur votre propre tâche. Un preprint de 2026 sur Llama-3.1-8B-Instruct donne une moyenne sur cinq benchmarks de 69,15 pour Q4_K_M et de 69,41 pour Q8_0.',
          },
          {
            q: 'Q8_0 est-il plus rapide que Q4_K_M ?',
            a: 'Pas pour générer du texte : Q8_0 est plus lourd et demande plus de bande passante mémoire par token. Le README de quantize de llama.cpp indique 71,93 tokens/s pour Q4_K_M et 50,93 tokens/s pour Q8_0 sur Llama 3.1 8B (la vitesse dépend du matériel), mais 821,81 contre 865,09 tokens/s pour le traitement du prompt, où Q8_0 est légèrement devant. Voir <a href="/fr/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">ce que signifie Q4_K_M</a> pour la raison de fond.',
          },
          {
            q: 'Puis-je alterner entre Q4_K_M et Q8_0 selon les tâches ?',
            a: 'Seulement en téléchargeant et exécutant des tags de modèle différents. Dans Ollama : <code>ollama pull llama3:8b-instruct-q4_K_M</code> et <code>ollama pull llama3:8b-instruct-q8_0</code> sont des téléchargements séparés. Vous basculez en spécifiant le tag dans <code>ollama run</code>. Le format des tags varie selon le modèle, par exemple <code>qwen3.5:9b-q4_K_M</code> et <code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">bibliothèque Ollama</a>).',
          },
          {
            q: 'Quelle est la taille du fichier Q4_K_M par rapport à Q4_K_S, Q5_K_M, Q6_K et Q8_0 ?',
            a: 'Sur Llama 3.1 8B, le fichier Q4_K_M fait 4,58 GiB, Q5_K_M 5,33 GiB, Q6_K 6,14 GiB et Q8_0 7,95 GiB (README quantize de llama.cpp). Q4_K_S est plus petit de 0,22 GiB que Q4_K_M (4,36 contre 4,58 GiB pour Llama 3.1 8B) et a une perplexité plus élevée (6,50 contre 6,41 sur Llama 3 8B sans matrice d\'importance). N\'utilisez Q4_K_S que si Q4_K_M ne tient pas ; sinon Q4_K_M a une perplexité plus basse. Q5_K_M et Q6_K se situent entre les deux formats de cette page, avec +0,9 % et +0,3 % de perplexité vs f16 sur Llama 3 8B (llama.cpp, calculé).',
          },
          {
            q: 'Le cache KV en q8_0 (-ctk q8_0 -ctv q8_0) est-il identique à un modèle Q8_0 ?',
            a: 'Non : Q8_0 en tant que fichier de modèle quantise les poids, alors que <code>-ctk</code> et <code>-ctv</code> dans llama.cpp (dans Ollama, <code>OLLAMA_KV_CACHE_TYPE</code>, avec Flash Attention) fixent le type du cache qui stocke votre contexte ; les deux valent f16 par défaut. D\'après la <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">FAQ d\'Ollama</a>, q8_0 utilise environ la moitié de la mémoire de f16 et n\'a généralement pas d\'impact notable, q4_0 environ un quart avec une perte qui peut se voir en contexte long ; l\'effet dépend du modèle et de la tâche (<a href="/fr/local-llms/long-context-local-llms" class="text-primary hover:underline">guide du contexte long</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'Lectures associées',
        items: [
          '[Qu\'est-ce que la quantisation Q4_K_M ?](/fr/prompt-bites/what-is-q4-k-m-quantization)',
          '[De combien de VRAM un LLM local a-t-il besoin ?](/fr/local-llms/how-much-vram-local-llm)',
          '[Niveaux de quantisation comparés](/fr/local-llms/quantization-levels-comparison)',
          '[Meilleure quantisation pour 6 Go de VRAM](/fr/prompt-bites/best-quantization-6gb-vram)',
          '[LLM locaux à contexte long](/fr/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-ja.webp',
    title: 'Q4_K_M vs Q8_0：どちらを選ぶべきですか？',
    seoTitle: 'Q4_K_M vs Q8_0：2026年の選び方',
    metaDescription: 'VRAM 8 GB以下ならQ4_K_M、12 GB以上ならQ8_0。Llama 3 8Bではf16比でQ4_K_Mは4.58 GiB・パープレキシティ+2.8%、Q8_0は+0.02%です（llama.cppの計算値）。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_MとQ8_0はllama.cppの量子化形式です。Llama 3 8Bでは、Q8_0のパープレキシティはf16とほぼ同じ（+0.02%）、Q4_K_Mは+2.8%で、ファイルは4.58 GiBです。** 選択は主にVRAMによって決まります。',
    quickAnswerTop: {
      ja: {
        question: 'Q4_K_MとQ8_0：どちらを選ぶべきですか？',
        answer: 'VRAMが8 GB以下ならQ4_K_M、12 GB以上ならQ8_0を使用してください。Llama 3.1 8BではQ4_K_Mが4.58 GiB、Q8_0が7.95 GiBで、Llama 3 8Bのパープレキシティでは、Q8_0のほうがf16に近くなります。',
        bullets: [
          'Q4_K_M：Llama 3.1 8Bで4.58 GiB、4k KVキャッシュ込みで約5.1 GiB（計算値）',
          'Q8_0：Llama 3.1 8Bで7.95 GiB、4k KVキャッシュ込みで約8.5 GiB（計算値）',
          'Llama 3 8Bのf16比パープレキシティ：Q4_K_M +2.8%、Q8_0 +0.02%（llama.cpp、計算値）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'VRAM 8 GB以下：Q4_K_Mを使用 — 8Bファイルは4.58 GiBで、Q8_0（7.95 GiB）はKVキャッシュを加えると収まりません',
          'VRAM 12 GB以上：f16に近い出力が必要ならQ8_0に価値がありますが、テキスト生成は遅くなります。llama.cppのquantize READMEではLlama 3.1 8Bで50.93対71.93 tokens/sです（READMEはハードウェアを明記していません）',
          'llama.cppの-hfダウンロードオプションは、量子化を指定しないとQ4_K_Mを取得します（リポジトリにQ4_K_Mがない場合は最初のファイル）。Q8_0は名前を指定して要求する必要があります（llama.cpp server README）',
        ],
      },
      body1: {
        title: '簡潔な結論',
        content: [
          '<strong>Llama 3 8Bでは、パープレキシティ上Q8_0はf16とほぼ同一で、Q4_K_Mはわずかに増加します。</strong>llama.cppのwikitextパープレキシティテストでは、f16が6.2332、Q8_0が6.2343、Q4_K_M（重要度行列なし）が6.4071で、それぞれ+0.02%と+2.8%です（計算値、<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp perplexity README</a>）。パープレキシティは言語モデリングの指標でありタスクのベンチマークではないため、特定のチャット・コーディング・要約タスクがどれだけ変わるかは示しません。',
          'Q4_K_Mはllama.cppの-hfオプションが既定でダウンロードする形式で、Llama 3.1 8Bのファイルは7.95 GiBではなく4.58 GiBで済み、このテストでf16に近い値を保ちます。メモリが制約でない場合はQ8_0を選んでください。当サイトではタスク品質を自前で測定していません。重要なタスクがある場合は、両方の量子化で試してください。',
          '<strong>平均値の差は、外れ値を隠します。</strong>同じLlama 3 8Bのテストでは、f16と同じ最有力の次トークンを選ぶ位置の割合がQ4_K_Mで91.9%、Q8_0で97.7%で、正解トークンの確率の最大低下はQ4_K_Mで98.7ポイント、Q8_0で24.3ポイントでした（llama.cpp perplexity README）。差の大きさはモデルによって異なり、READMEではQ4_K_Mのパープレキシティ比がLlama 2 7Bで1.014、Llama 3 8Bで1.028です。',
          'タスクについては、2026年のプレプリント（<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>）がllama.cppで量子化したLlama-3.1-8B-InstructのファイルをGSM8K、HellaSwag、IFEval、MMLU、TruthfulQAで評価しています。5ベンチマークの平均はQ4_K_Mが69.15、Q8_0が69.41、f16が69.47で、2つの量子化の差が最大なのはMMLUの1.0ポイントです。対象は単一モデル・単一の評価設定であり、論文も有限のベンチマークでは評価のばらつきが生じると述べています。',
        ],
      },
      body2: {
        title: '並列比較',
        content: [
          'この表は、<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp quantize README</a>のLlama 3.1 8Bのファイルサイズ、計算によるKVキャッシュ（32層、キー・バリューヘッド8、ヘッド次元128、f16で4,096トークンあたり0.5 GiB）、llama.cpp perplexity READMEのLlama 3 8Bのパープレキシティを使用しています。両方ともllama.cppが読み込むGGUF形式で、Ollamaライブラリには両方がタグとして掲載されています。タスク平均は<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">arXivプレプリント</a>、Qwen3.5 9Bのダウンロードサイズは<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollamaライブラリ</a>、<code>-hf</code>の既定値は<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp server README</a>によります。',
          'Q4_K_Mとk-quant圧縮について理解するには、<a href="/ja/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M解説ガイド</a>を参照してください。完全な量子化リファレンスは<a href="/ja/local-llms/quantization-levels-comparison" class="text-primary hover:underline">量子化レベル比較</a>を参照してください。',
          '<strong>いずれの出典も、長文書の想起や長いコード生成を検証していないため、本ページはそれらについて主張しません。</strong>プレプリントの多段階数学ベンチマークGSM8Kでは、単一モデルでQ4_K_Mが77.41、Q8_0が77.48です。Q8_0はQ4_K_Mよりパープレキシティが低いため、メモリに余裕があるならその指標ではリスクの低い選択ですが、小さな誤差が重要なタスクでは両方を試してください。おさらいは<a href="/ja/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_Mの意味</a>を参照してください。',
        ],
        columns: ['指標', 'Q4_K_M', 'Q8_0'],
        rows: [
          { '指標': 'ファイルサイズ（Llama 3.1 8B）', 'Q4_K_M': '4.58 GiB', 'Q8_0': '7.95 GiB' },
          { '指標': '4k KVキャッシュ込みVRAM（計算値、実行時オーバーヘッド除く）', 'Q4_K_M': '約5.1 GiB', 'Q8_0': '約8.5 GiB' },
          { '指標': 'パープレキシティ、Llama 3 8B（f16：6.23）', 'Q4_K_M': '6.41（+2.8%）', 'Q8_0': '6.23（+0.02%）' },
          { '指標': 'f16と同じ最有力トークン、Llama 3 8B', 'Q4_K_M': '91.9%', 'Q8_0': '97.7%' },
          { '指標': 'タスク平均、Llama 3.1 8B Instruct（arXiv、f16：69.47）', 'Q4_K_M': '69.15', 'Q8_0': '69.41' },
          { '指標': '生成Tokens/s、Llama 3.1 8B（README、ハード記載なし）', 'Q4_K_M': '71.93', 'Q8_0': '50.93' },
          { '指標': 'Ollamaダウンロード、Qwen3.5 9B（ライブラリ、サイズは変動）', 'Q4_K_M': '6.6 GB', 'Q8_0': '10 GB' },
          { '指標': '最適な対象', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM（より長いコンテキスト用の余裕込み）' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_Mは、本ページがVRAM 8 GB以下の環境に推奨する量子化形式で、Llama 3.1 8Bのファイルを4.58 GiBまで小さくし、Llama 3 8Bでのf16比パープレキシティは+2.8%です。',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_MはQ8_0（7.95 GiB）より小さいファイル（4.58 GiB）で済みますが、パープレキシティは高く（6.41対6.23）、日常的なタスクでその差が体感できるかは、これらの出典では確認できません。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Q4_K_M vs Q8_0に関するよくある質問',
        faqs: [
          {
            q: 'Q8_0はQ4_K_Mより明らかに優れていますか？',
            a: 'あり得ますが、これらの出典ではどこで差が出るかは分かりません。Q8_0は量子化誤差が小さく、Llama 3 8Bのf16比パープレキシティは+0.02%で、Q4_K_Mの+2.8%より小さいです（llama.cpp、計算値）。パープレキシティはチャット・コーディング・要約の品質を直接測るものではないため、ご自身のタスクで両方を試してください。Llama-3.1-8B-Instructに関する2026年のプレプリントでは、5ベンチマークの平均がQ4_K_Mで69.15、Q8_0で69.41と報告されています。',
          },
          {
            q: 'Q8_0はQ4_K_Mより速いですか？',
            a: 'テキスト生成では速くありません。Q8_0はより大きく、トークンあたりより多くのメモリ帯域幅を必要とします。llama.cppのquantize READMEでは、Llama 3.1 8BでQ4_K_Mが71.93 tokens/s、Q8_0が50.93 tokens/sと記載されていますが（速度はハードウェアによって異なります）、プロンプト処理では821.81対865.09 tokens/sでQ8_0がやや上回ります。基本的な理由については<a href="/ja/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_Mの意味</a>を参照してください。',
          },
          {
            q: '異なるタスクでQ4_K_MとQ8_0を切り替えられますか？',
            a: '異なるモデルタグをプルして実行することでのみ可能です。Ollamaでは：<code>ollama pull llama3:8b-instruct-q4_K_M</code>と<code>ollama pull llama3:8b-instruct-q8_0</code>は別々のダウンロードです。<code>ollama run</code>でタグを指定して切り替えます。タグの形式はモデルごとに異なり、例えば<code>qwen3.5:9b-q4_K_M</code>と<code>qwen3.5:9b-q8_0</code>です（<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollamaライブラリ</a>）。',
          },
          {
            q: 'Q4_K_Mのファイルサイズは、Q8_0、Q6_K、Q5_K_M、Q4_K_Sと比べてどうですか？',
            a: 'Llama 3.1 8Bでは、Q4_K_Mのファイルが4.58 GiB、Q5_K_Mが5.33 GiB、Q6_Kが6.14 GiB、Q8_0が7.95 GiBです（llama.cpp quantize README）。Q4_K_SはQ4_K_Mより0.22 GiB小さく（Llama 3.1 8Bで4.36対4.58 GiB）、パープレキシティは高くなります（Llama 3 8B、重要度行列なしで6.50対6.41）。Q4_K_Mが収まらない場合にのみQ4_K_Sを使用してください。それ以外はQ4_K_Mが良い選択です。Q5_K_MとQ6_Kはこのページの2つの形式の中間に位置し、Llama 3 8Bのf16比パープレキシティは+0.9%と+0.3%です（llama.cpp、計算値）。',
          },
          {
            q: 'KVキャッシュのq8_0（-ctk q8_0 -ctv q8_0）はQ8_0モデルと同じですか？',
            a: 'いいえ。モデルファイルのQ8_0は重みを量子化しますが、llama.cppの<code>-ctk</code>と<code>-ctv</code>（Ollamaでは、Flash Attentionを使う<code>OLLAMA_KV_CACHE_TYPE</code>）はコンテキストを保持するキャッシュの型を設定するもので、どちらも既定値はf16です。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">Ollama FAQ</a>によると、q8_0はf16の約半分のメモリで通常は目立った影響がなく、q4_0は約4分の1のメモリで長いコンテキストでは損失が目立つ場合があり、影響はモデルとタスクによって異なります（<a href="/ja/local-llms/long-context-local-llms" class="text-primary hover:underline">長いコンテキストのガイド</a>）。',
          },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[Q4_K_M量子化とは何ですか？](/ja/prompt-bites/what-is-q4-k-m-quantization)',
          '[ローカルLLMに必要なVRAM容量](/ja/local-llms/how-much-vram-local-llm)',
          '[量子化レベル比較](/ja/local-llms/quantization-levels-comparison)',
          '[6 GB VRAMに最適な量子化レベル](/ja/prompt-bites/best-quantization-6gb-vram)',
          '[ロングコンテキスト対応ローカルLLM](/ja/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-zh.webp',
    title: 'Q4_K_M与Q8_0：该如何选择？',
    seoTitle: 'Q4_K_M对比Q8_0：2026年选择指南与取舍',
    metaDescription: '显存8 GB或更少用Q4_K_M，12 GB以上用Q8_0。在Llama 3 8B上，Q4_K_M为4.58 GiB，困惑度比f16高2.8%；Q8_0仅高0.02%（llama.cpp，计算值）。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M与Q8_0是llama.cpp的量化格式。在Llama 3 8B上，Q8_0的困惑度（perplexity）与f16基本持平（+0.02%），Q4_K_M的困惑度比f16高2.8%，但文件仅4.58 GiB。**选择主要取决于你的显存。',
    quickAnswerTop: {
      zh: {
        question: 'Q4_K_M和Q8_0：该选哪个？',
        answer: '显存为8 GB或更少时使用Q4_K_M，12 GB以上时使用Q8_0。在Llama 3.1 8B上，Q4_K_M为4.58 GiB，Q8_0为7.95 GiB；按Llama 3 8B的困惑度，Q8_0更接近f16。',
        bullets: [
          'Q4_K_M：Llama 3.1 8B为4.58 GiB，含4k KV缓存约5.1 GiB（计算值）',
          'Q8_0：Llama 3.1 8B为7.95 GiB，含4k KV缓存约8.5 GiB（计算值）',
          'Llama 3 8B相对f16的困惑度：Q4_K_M +2.8%，Q8_0 +0.02%（llama.cpp，计算值）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '显存8 GB或更少：使用Q4_K_M——其8B文件为4.58 GiB，而Q8_0（7.95 GiB）加上KV缓存后就放不下了',
          '显存12 GB以上：想要接近f16的输出时Q8_0值得选，但生成文本更慢：llama.cpp quantize README中Llama 3.1 8B为50.93对71.93 tokens/秒（README未说明硬件）',
          'llama.cpp的-hf下载选项在不指定量化时会获取Q4_K_M（仓库中没有Q4_K_M时则取第一个文件）；Q8_0需要按名称明确指定（llama.cpp server README）',
        ],
      },
      body1: {
        title: '快速结论',
        content: [
          '<strong>在Llama 3 8B上，按困惑度衡量Q8_0与f16几乎相同，而Q4_K_M略有上升。</strong>llama.cpp在wikitext上的困惑度测试中，f16为6.2332，Q8_0为6.2343，Q4_K_M（无重要性矩阵）为6.4071，即分别高出0.02%和2.8%（计算值；<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp perplexity README</a>）。困惑度是语言建模指标，不是任务基准，因此无法说明某个具体的聊天、编程或摘要任务会变化多少。',
          'Q4_K_M是llama.cpp的-hf选项默认下载的格式；Llama 3.1 8B的文件为4.58 GiB而非7.95 GiB，并且在该测试中仍接近f16。内存不是限制时选择Q8_0。我们没有自行测量任务质量；如果某项任务对你很重要，请用两种量化分别试一下。',
          '<strong>平均值会掩盖极端情况。</strong>在同一个Llama 3 8B测试中，Q4_K_M在91.9%的位置上选出与f16相同的最可能下一个token，Q8_0为97.7%；正确token概率的最大降幅，Q4_K_M为98.7个百分点，Q8_0为24.3个百分点（llama.cpp perplexity README）。差距大小取决于模型：该README给出Q4_K_M的困惑度比值，Llama 2 7B为1.014，Llama 3 8B为1.028。',
          '在任务方面，一篇2026年的预印本（<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>）用GSM8K、HellaSwag、IFEval、MMLU和TruthfulQA评测了经llama.cpp量化的Llama-3.1-8B-Instruct文件：五项基准的平均值，Q4_K_M为69.15，Q8_0为69.41，f16为69.47，两种量化之间最大的差距是MMLU上的1.0分。它只涉及单个模型和一种评测设置，论文也指出有限的基准集会带来评测方差。',
        ],
      },
      body2: {
        title: '并排对比',
        content: [
          '该表使用<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp quantize README</a>中Llama 3.1 8B的文件大小、计算得出的KV缓存（32层、8个键值头、头维度128、f16下4,096个token为0.5 GiB），以及llama.cpp perplexity README中Llama 3 8B的困惑度。两者都是llama.cpp可加载的GGUF格式，Ollama库中也把两者列为标签。任务平均值来自<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">arXiv预印本</a>，Qwen3.5 9B的下载大小来自<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama库</a>，<code>-hf</code>的默认值来自<a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp server README</a>。',
          '关于Q4_K_M的含义和k-quant压缩原理，请参阅<a href="/zh/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M详解指南</a>。完整量化参考请查看<a href="/zh/local-llms/quantization-levels-comparison" class="text-primary hover:underline">量化级别比较</a>。',
          '<strong>上述来源均未测试长文档回忆或长代码生成，因此本页对这些场景不作断言。</strong>预印本中的多步数学基准GSM8K，在单个模型上Q4_K_M为77.41，Q8_0为77.48。Q8_0的困惑度低于Q4_K_M，所以如果内存足够，按该指标它是风险更低的选择，但对于小误差也很重要的任务，请两者都试一下。回顾请见<a href="/zh/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M的含义</a>。',
        ],
        columns: ['指标', 'Q4_K_M', 'Q8_0'],
        rows: [
          { '指标': '文件大小（Llama 3.1 8B）', 'Q4_K_M': '4.58 GiB', 'Q8_0': '7.95 GiB' },
          { '指标': '含4k KV缓存的显存（计算值，不含运行时开销）', 'Q4_K_M': '约5.1 GiB', 'Q8_0': '约8.5 GiB' },
          { '指标': '困惑度，Llama 3 8B（f16：6.23）', 'Q4_K_M': '6.41（+2.8%）', 'Q8_0': '6.23（+0.02%）' },
          { '指标': '与f16相同的最可能token，Llama 3 8B', 'Q4_K_M': '91.9%', 'Q8_0': '97.7%' },
          { '指标': '任务平均值，Llama 3.1 8B Instruct（arXiv，f16：69.47）', 'Q4_K_M': '69.15', 'Q8_0': '69.41' },
          { '指标': '生成Tokens/秒，Llama 3.1 8B（README，未说明硬件）', 'Q4_K_M': '71.93', 'Q8_0': '50.93' },
          { '指标': 'Ollama下载，Qwen3.5 9B（库；大小会变）', 'Q4_K_M': '6.6 GB', 'Q8_0': '10 GB' },
          { '指标': '最适合', 'Q4_K_M': '6–8 GB显存', 'Q8_0': '12+ GB显存（为更长上下文留出余量）' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M是本页针对8 GB显存或更少环境推荐的量化格式：它把Llama 3.1 8B的文件缩小到4.58 GiB，在Llama 3 8B上相对f16的困惑度为+2.8%。',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M的文件（4.58 GiB）比Q8_0（7.95 GiB）小，但困惑度更高（6.41对6.23）；这些来源无法确认这种差异在日常任务中是否能被察觉。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于Q4_K_M与Q8_0的常见问题',
        faqs: [
          {
            q: 'Q8_0明显优于Q4_K_M吗？',
            a: '可能，但这些来源并未显示差异出现在哪里。Q8_0的量化误差更小：在Llama 3 8B上相对f16的困惑度为+0.02%，而Q4_K_M为+2.8%（llama.cpp，计算值）。困惑度并不直接衡量聊天、编程或摘要的质量，请在自己的任务上试用两者。一篇2026年关于Llama-3.1-8B-Instruct的预印本报告，五项基准的平均值Q4_K_M为69.15，Q8_0为69.41。',
          },
          {
            q: 'Q8_0比Q4_K_M快吗？',
            a: '生成文本时不快：Q8_0更大，每个token需要更多内存带宽。llama.cpp quantize README给出Llama 3.1 8B上Q4_K_M为71.93 tokens/秒，Q8_0为50.93 tokens/秒（速度取决于硬件），但提示词处理为821.81对865.09 tokens/秒，Q8_0略快。根本原因请见<a href="/zh/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M的含义</a>。',
          },
          {
            q: '我能在不同任务间切换Q4_K_M和Q8_0吗？',
            a: '只能通过拉取和运行不同的模型标签来实现。在Ollama中：<code>ollama pull llama3:8b-instruct-q4_K_M</code>和<code>ollama pull llama3:8b-instruct-q8_0</code>是独立的下载。通过在<code>ollama run</code>中指定标签来切换。标签格式因模型而异，例如<code>qwen3.5:9b-q4_K_M</code>和<code>qwen3.5:9b-q8_0</code>（<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama库</a>）。',
          },
          {
            q: 'Q4_K_M的文件大小与Q4_K_S、Q5_K_M、Q6_K和Q8_0相比如何？',
            a: '在Llama 3.1 8B上，Q4_K_M的文件为4.58 GiB，Q5_K_M为5.33 GiB，Q6_K为6.14 GiB，Q8_0为7.95 GiB（llama.cpp quantize README）。Q4_K_S比Q4_K_M小0.22 GiB（Llama 3.1 8B上为4.36对4.58 GiB），困惑度更高（Llama 3 8B、无重要性矩阵时为6.50对6.41）。只有在Q4_K_M放不下时才使用Q4_K_S；否则Q4_K_M是更好的选择。Q5_K_M和Q6_K介于本页两种格式之间，在Llama 3 8B上相对f16的困惑度为+0.9%和+0.3%（llama.cpp，计算值）。',
          },
          {
            q: 'KV缓存的q8_0（-ctk q8_0 -ctv q8_0）与Q8_0模型相同吗？',
            a: '不相同：模型文件的Q8_0量化的是权重，而llama.cpp中的<code>-ctk</code>和<code>-ctv</code>（Ollama中为需要Flash Attention的<code>OLLAMA_KV_CACHE_TYPE</code>）设置的是存放上下文的缓存类型，二者默认都是f16。根据<a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">Ollama FAQ</a>，q8_0约占f16一半的内存，通常没有明显影响；q4_0约占四分之一，长上下文下损失可能更明显；影响取决于模型和任务（<a href="/zh/local-llms/long-context-local-llms" class="text-primary hover:underline">长上下文指南</a>）。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[Q4_K_M量化是什么？](/zh/prompt-bites/what-is-q4-k-m-quantization)',
          '[本地LLM需要多少显存？](/zh/local-llms/how-much-vram-local-llm)',
          '[量化级别比较](/zh/local-llms/quantization-levels-comparison)',
          '[6 GB显存最佳量化等级](/zh/prompt-bites/best-quantization-6gb-vram)',
          '[长上下文本地LLM](/zh/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-pt.webp',
    title: 'Q4_K_M vs Q8_0: qual escolher?',
    seoTitle: 'Q4_K_M vs Q8_0: qual? 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Q4_K_M com 8 GB de VRAM ou menos, Q8_0 com 12+ GB. No Llama 3 8B, Q4_K_M tem 4,58 GiB (+2,8% de perplexidade vs f16); Q8_0 só +0,02% (calculado).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M e Q8_0 são dois formatos de quantização do llama.cpp: no Llama 3 8B, o Q8_0 fica praticamente igual ao f16 em perplexidade (+0,02%), e o Q4_K_M soma +2,8%, mas usa um arquivo de 4,58 GiB em vez de 7,95 GiB (Llama 3.1 8B).** A escolha depende sobretudo da VRAM.',
    quickAnswerTop: {
      pt: {
        question: 'Q4_K_M vs Q8_0: qual escolher?',
        answer: 'Use Q4_K_M com 8 GB de VRAM ou menos e Q8_0 com 12+ GB. No Llama 3.1 8B, Q4_K_M tem 4,58 GiB e Q8_0 tem 7,95 GiB; pela perplexidade no Llama 3 8B, Q8_0 fica mais perto do f16.',
        bullets: [
          'Q4_K_M: 4,58 GiB para o Llama 3.1 8B, cerca de 5,1 GiB com cache KV de 4k (calculado)',
          'Q8_0: 7,95 GiB para o Llama 3.1 8B, cerca de 8,5 GiB com cache KV de 4k (calculado)',
          'Perplexidade vs f16 no Llama 3 8B: Q4_K_M +2,8%, Q8_0 +0,02% (llama.cpp, calculado)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '8 GB de VRAM ou menos: use Q4_K_M — o arquivo 8B tem 4,58 GiB, enquanto o Q8_0 (7,95 GiB) já não cabe com o cache KV',
          '12+ GB de VRAM: Q8_0 vale a pena para saída próxima de f16, mas gera texto mais devagar: 50,93 contra 71,93 tokens/s no Llama 3.1 8B, segundo o README do quantize do llama.cpp (o README não informa o hardware)',
          'Com a opção de download -hf do llama.cpp, sem indicar a quantização você recebe Q4_K_M, ou o primeiro arquivo do repositório se não houver Q4_K_M; Q8_0 precisa ser pedido pelo nome (README do servidor do llama.cpp)',
        ],
      },
      body1: {
        title: 'O veredicto rápido',
        content: [
          '<strong>No Llama 3 8B, o Q8_0 é praticamente idêntico ao f16 em perplexidade, e o Q4_K_M acrescenta um pequeno aumento.</strong> O teste de perplexidade do llama.cpp em wikitext dá 6,2332 para f16, 6,2343 para Q8_0 e 6,4071 para Q4_K_M sem matriz de importância: +0,02% e +2,8% (calculado; <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README de perplexity do llama.cpp</a>). Perplexidade é uma pontuação de modelagem de linguagem, não um benchmark de tarefas; por isso não mostra quanto muda uma tarefa específica de chat, código ou resumo.',
          'Q4_K_M é o que a opção -hf do llama.cpp baixa por padrão; o arquivo do Llama 3.1 8B tem 4,58 GiB em vez de 7,95 GiB, e ele fica próximo do f16 nesse teste. Escolha Q8_0 quando a memória não for o limite. Não medimos a qualidade por tarefa por conta própria; se uma tarefa é importante para você, teste as duas quantizações nela.',
          '<strong>A média esconde os casos extremos.</strong> No mesmo teste com o Llama 3 8B, o Q4_K_M escolhe o mesmo próximo token mais provável que o f16 em 91,9% das posições e o Q8_0 em 97,7%; a maior queda na probabilidade do token correto foi de 98,7 pontos percentuais no Q4_K_M contra 24,3 no Q8_0 (README de perplexity do llama.cpp). O tamanho da diferença depende do modelo: o README indica para o Q4_K_M uma razão de perplexidade de 1,014 no Llama 2 7B e de 1,028 no Llama 3 8B.',
          'Quanto às tarefas, um preprint de 2026 (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) avaliou arquivos do Llama-3.1-8B-Instruct quantizados com o llama.cpp em GSM8K, HellaSwag, IFEval, MMLU e TruthfulQA: a média dos cinco benchmarks é 69,15 para o Q4_K_M, 69,41 para o Q8_0 e 69,47 para o f16, e a maior diferença entre as duas quantizações é de 1,0 ponto (MMLU). Ele cobre um único modelo e uma configuração de avaliação, e o artigo observa que conjuntos de benchmark finitos introduzem variância de avaliação.',
        ],
      },
      body2: {
        title: 'Comparação lado a lado',
        content: [
          'A tabela usa tamanhos de arquivo do Llama 3.1 8B do <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README do quantize do llama.cpp</a>, um cache KV calculado (32 camadas, 8 cabeças chave-valor, dimensão de cabeça 128, f16: 0,5 GiB para 4.096 tokens) e a perplexidade do Llama 3 8B do README de perplexity do llama.cpp. Ambos são formatos GGUF que o llama.cpp carrega, e a biblioteca do Ollama lista os dois como tags. As médias de tarefas vêm do <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">preprint do arXiv</a>, o tamanho de download do Qwen3.5 9B da <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">biblioteca do Ollama</a> e o padrão de <code>-hf</code> do <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README do servidor do llama.cpp</a>.',
          'Para contexto sobre o que Q4_K_M significa e como funciona a compressão k-quant, veja o <a href="/pt/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">guia explicativo do Q4_K_M</a>. Para a referência completa de quantização, veja <a href="/pt/local-llms/quantization-levels-comparison" class="text-primary hover:underline">níveis de quantização comparados</a>.',
          '<strong>Nenhuma das fontes testa recuperação em documentos longos nem geração de código longo; por isso esta página não afirma nada sobre isso.</strong> O benchmark de matemática de várias etapas GSM8K do preprint dá 77,41 para o Q4_K_M e 77,48 para o Q8_0 em um modelo. Q8_0 tem perplexidade menor que Q4_K_M; se você tem a memória, é a escolha de menor risco por essa métrica, mas teste os dois em tarefas em que pequenos erros importam. Para relembrar, veja <a href="/pt/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">o que Q4_K_M significa</a>.',
        ],
        columns: ['Métrica', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'Métrica': 'Tamanho do arquivo (Llama 3.1 8B)', 'Q4_K_M': '4,58 GiB', 'Q8_0': '7,95 GiB' },
          { 'Métrica': 'VRAM com cache KV 4k (calculado, sem overhead de execução)', 'Q4_K_M': '~5,1 GiB', 'Q8_0': '~8,5 GiB' },
          { 'Métrica': 'Perplexidade, Llama 3 8B (f16: 6,23)', 'Q4_K_M': '6,41 (+2,8%)', 'Q8_0': '6,23 (+0,02%)' },
          { 'Métrica': 'Mesmo token principal do f16, Llama 3 8B', 'Q4_K_M': '91,9%', 'Q8_0': '97,7%' },
          { 'Métrica': 'Média de tarefas, Llama 3.1 8B Instruct (arXiv; f16: 69,47)', 'Q4_K_M': '69,15', 'Q8_0': '69,41' },
          { 'Métrica': 'Geração tokens/s, Llama 3.1 8B (README, sem hardware)', 'Q4_K_M': '71,93', 'Q8_0': '50,93' },
          { 'Métrica': 'Download no Ollama, Qwen3.5 9B (biblioteca; tamanhos mudam)', 'Q4_K_M': '6,6 GB', 'Q8_0': '10 GB' },
          { 'Métrica': 'Melhor para', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (com folga para contexto maior)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M é o formato de quantização que esta página recomenda para 8 GB de VRAM ou menos: reduz um arquivo do Llama 3.1 8B para 4,58 GiB, e sua perplexidade no Llama 3 8B é +2,8% em relação ao f16.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M usa um arquivo menor (4,58 GiB) que o Q8_0 (7,95 GiB), mas tem perplexidade maior (6,41 contra 6,23); essas fontes não confirmam se a diferença é perceptível em tarefas do dia a dia.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Q4_K_M vs Q8_0',
        faqs: [
          {
            q: 'Q8_0 é notavelmente melhor que Q4_K_M?',
            a: 'Possivelmente, mas essas fontes não mostram onde. Q8_0 tem menos erro de quantização: +0,02% de perplexidade vs f16 no Llama 3 8B, contra +2,8% do Q4_K_M (llama.cpp, calculado). Perplexidade não mede diretamente a qualidade em chat, código ou resumo; teste os dois na sua própria tarefa. Um preprint de 2026 sobre o Llama-3.1-8B-Instruct relata uma média de cinco benchmarks de 69,15 para o Q4_K_M e 69,41 para o Q8_0.',
          },
          {
            q: 'Q8_0 é mais rápido que Q4_K_M?',
            a: 'Não ao gerar texto: Q8_0 é maior e exige mais largura de banda de memória por token. O README do quantize do llama.cpp lista 71,93 tokens/s para Q4_K_M e 50,93 tokens/s para Q8_0 no Llama 3.1 8B (a velocidade depende do hardware), mas 821,81 contra 865,09 tokens/s no processamento do prompt, em que o Q8_0 sai um pouco na frente. Veja <a href="/pt/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">o que Q4_K_M significa</a> para o motivo de fundo.',
          },
          {
            q: 'Posso alternar entre Q4_K_M e Q8_0 para diferentes tarefas?',
            a: 'Apenas baixando e executando diferentes tags de modelo. No Ollama: <code>ollama pull llama3:8b-instruct-q4_K_M</code> e <code>ollama pull llama3:8b-instruct-q8_0</code> são downloads separados. Você alterna especificando a tag em <code>ollama run</code>. O padrão das tags varia conforme o modelo, por exemplo <code>qwen3.5:9b-q4_K_M</code> e <code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">biblioteca do Ollama</a>).',
          },
          {
            q: 'Qual é o tamanho do arquivo do Q4_K_M em comparação com Q4_K_S, Q5_K_M, Q6_K e Q8_0?',
            a: 'No Llama 3.1 8B, o arquivo do Q4_K_M tem 4,58 GiB, o Q5_K_M 5,33 GiB, o Q6_K 6,14 GiB e o Q8_0 7,95 GiB (README do quantize do llama.cpp). Q4_K_S é 0,22 GiB menor que Q4_K_M (4,36 contra 4,58 GiB no Llama 3.1 8B) e tem perplexidade maior (6,50 contra 6,41 no Llama 3 8B sem matriz de importância). Use Q4_K_S apenas se Q4_K_M não couber; caso contrário, Q4_K_M tem perplexidade menor. Q5_K_M e Q6_K ficam entre os dois formatos desta página, com +0,9% e +0,3% de perplexidade em relação ao f16 no Llama 3 8B (llama.cpp, calculado).',
          },
          {
            q: 'O cache KV em q8_0 (-ctk q8_0 -ctv q8_0) é o mesmo que um modelo Q8_0?',
            a: 'Não: Q8_0 como arquivo de modelo quantiza os pesos, enquanto <code>-ctk</code> e <code>-ctv</code> no llama.cpp (no Ollama, <code>OLLAMA_KV_CACHE_TYPE</code>, com Flash Attention) definem o tipo do cache que guarda o seu contexto; ambos são f16 por padrão. Segundo o <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">FAQ do Ollama</a>, q8_0 usa cerca de metade da memória do f16 e geralmente não tem impacto perceptível, e q4_0 cerca de um quarto, com uma perda que pode aparecer em contexto longo; o efeito depende do modelo e da tarefa (<a href="/pt/local-llms/long-context-local-llms" class="text-primary hover:underline">guia de contexto longo</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'Leitura relacionada',
        items: [
          '[O que é a quantização Q4_K_M?](/pt/prompt-bites/what-is-q4-k-m-quantization)',
          '[Quanta VRAM um LLM local precisa?](/pt/local-llms/how-much-vram-local-llm)',
          '[Níveis de quantização comparados](/pt/local-llms/quantization-levels-comparison)',
          '[Melhor quantização para 6 GB de VRAM](/pt/prompt-bites/best-quantization-6gb-vram)',
          '[LLMs locais com contexto longo](/pt/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-es.webp',
    title: 'Q4_K_M vs Q8_0: ¿cuál elegir?',
    seoTitle: 'Q4_K_M vs Q8_0: ¿cuál? 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Q4_K_M con 8 GB de VRAM o menos, Q8_0 con 12+ GB. En Llama 3 8B, Q4_K_M ocupa 4,58 GiB (+2,8 % de perplejidad vs f16); Q8_0 solo +0,02 % (calculado).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M y Q8_0 son dos formatos de cuantización de llama.cpp: en Llama 3 8B, Q8_0 es prácticamente idéntico a f16 en perplejidad (+0,02 %), mientras que Q4_K_M suma +2,8 % pero ocupa un archivo de 4,58 GiB en lugar de 7,95 GiB (Llama 3.1 8B).** Depende de la VRAM.',
    quickAnswerTop: {
      es: {
        question: 'Q4_K_M vs Q8_0: ¿cuál elegir?',
        answer: 'Usa Q4_K_M con 8 GB de VRAM o menos y Q8_0 con 12+ GB. En Llama 3.1 8B, Q4_K_M ocupa 4,58 GiB y Q8_0 7,95 GiB; por perplejidad en Llama 3 8B, Q8_0 queda más cerca de f16.',
        bullets: [
          'Q4_K_M: 4,58 GiB para Llama 3.1 8B, unos 5,1 GiB con caché KV de 4k (calculado)',
          'Q8_0: 7,95 GiB para Llama 3.1 8B, unos 8,5 GiB con caché KV de 4k (calculado)',
          'Perplejidad vs f16 en Llama 3 8B: Q4_K_M +2,8 %, Q8_0 +0,02 % (llama.cpp, calculado)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '8 GB de VRAM o menos: usa Q4_K_M — su archivo 8B ocupa 4,58 GiB, mientras que Q8_0 (7,95 GiB) ya no cabe al añadir la caché KV',
          '12+ GB de VRAM: Q8_0 vale la pena para una salida cercana a f16, pero genera texto más despacio: 50,93 frente a 71,93 tokens/s en Llama 3.1 8B según el README de quantize de llama.cpp (el README no indica el hardware)',
          'Con la opción de descarga -hf de llama.cpp, si no indicas la cuantización obtienes Q4_K_M, o el primer archivo del repositorio si no existe Q4_K_M; Q8_0 hay que pedirlo por su nombre (README del servidor de llama.cpp)',
        ],
      },
      body1: {
        title: 'El veredicto rápido',
        content: [
          '<strong>En Llama 3 8B, Q8_0 es prácticamente idéntico a f16 en perplejidad, y Q4_K_M añade un pequeño aumento.</strong> La prueba de perplejidad de llama.cpp en wikitext da 6,2332 para f16, 6,2343 para Q8_0 y 6,4071 para Q4_K_M sin matriz de importancia: +0,02 % y +2,8 % (calculado; <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README de perplexity de llama.cpp</a>). La perplejidad es una puntuación de modelado de lenguaje, no un benchmark de tareas, así que no indica cuánto cambia una tarea concreta de chat, programación o resumen.',
          'Q4_K_M es lo que descarga por defecto la opción -hf de llama.cpp; el archivo de Llama 3.1 8B ocupa 4,58 GiB en lugar de 7,95 GiB, y se mantiene cerca de f16 en esa prueba. Elige Q8_0 cuando la memoria no sea el límite. No hemos medido la calidad por tarea por nuestra cuenta; si una tarea te importa, prueba ambas cuantizaciones con ella.',
          '<strong>La media oculta los casos extremos.</strong> En la misma prueba con Llama 3 8B, Q4_K_M elige el mismo siguiente token más probable que f16 en el 91,9 % de las posiciones y Q8_0 en el 97,7 %; la mayor caída en la probabilidad del token correcto fue de 98,7 puntos porcentuales con Q4_K_M frente a 24,3 con Q8_0 (README de perplexity de llama.cpp). El tamaño de la diferencia depende del modelo: el README indica para Q4_K_M una razón de perplejidad de 1,014 en Llama 2 7B y de 1,028 en Llama 3 8B.',
          'En cuanto a tareas, un preprint de 2026 (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) evaluó archivos de Llama-3.1-8B-Instruct cuantizados con llama.cpp en GSM8K, HellaSwag, IFEval, MMLU y TruthfulQA: la media de los cinco benchmarks es 69,15 para Q4_K_M, 69,41 para Q8_0 y 69,47 para f16, y la mayor diferencia entre las dos cuantizaciones es de 1,0 punto (MMLU). Abarca un solo modelo y una configuración de evaluación, y el artículo señala que los conjuntos de prueba finitos introducen varianza de evaluación.',
        ],
      },
      body2: {
        title: 'Comparación lado a lado',
        content: [
          'La tabla usa tamaños de archivo de Llama 3.1 8B del <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README de quantize de llama.cpp</a>, una caché KV calculada (32 capas, 8 cabezas clave-valor, dimensión de cabeza 128, f16: 0,5 GiB para 4.096 tokens) y la perplejidad de Llama 3 8B del README de perplexity de llama.cpp. Ambos son formatos GGUF que llama.cpp carga, y la biblioteca de Ollama lista los dos como etiquetas. Los promedios de tareas proceden del <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">preprint de arXiv</a>, el tamaño de descarga de Qwen3.5 9B de la <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">biblioteca de Ollama</a> y el valor predeterminado de <code>-hf</code> del <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">README del servidor de llama.cpp</a>.',
          'Para entender Q4_K_M y cómo funciona la compresión k-quant, consulta la <a href="/es/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">guía explicativa de Q4_K_M</a>. Para la referencia completa de cuantización, consulta <a href="/es/local-llms/quantization-levels-comparison" class="text-primary hover:underline">niveles de cuantización comparados</a>.',
          '<strong>Ninguna de las fuentes prueba la recuperación en documentos largos ni la generación de código largo; por eso esta página no afirma nada al respecto.</strong> El benchmark de matemáticas de varios pasos GSM8K del preprint da 77,41 para Q4_K_M y 77,48 para Q8_0 en un modelo. Q8_0 tiene menor perplejidad que Q4_K_M; si tienes la memoria, es la opción de menor riesgo según esa métrica, pero prueba ambos en tareas en las que importan los errores pequeños. Para repasar, consulta <a href="/es/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">qué significa Q4_K_M</a>.',
        ],
        columns: ['Métrica', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'Métrica': 'Tamaño de archivo (Llama 3.1 8B)', 'Q4_K_M': '4,58 GiB', 'Q8_0': '7,95 GiB' },
          { 'Métrica': 'VRAM con caché KV 4k (calculado, sin overhead de ejecución)', 'Q4_K_M': '~5,1 GiB', 'Q8_0': '~8,5 GiB' },
          { 'Métrica': 'Perplejidad, Llama 3 8B (f16: 6,23)', 'Q4_K_M': '6,41 (+2,8 %)', 'Q8_0': '6,23 (+0,02 %)' },
          { 'Métrica': 'Mismo token principal que f16, Llama 3 8B', 'Q4_K_M': '91,9 %', 'Q8_0': '97,7 %' },
          { 'Métrica': 'Media de tareas, Llama 3.1 8B Instruct (arXiv; f16: 69,47)', 'Q4_K_M': '69,15', 'Q8_0': '69,41' },
          { 'Métrica': 'Generación tokens/s, Llama 3.1 8B (README, sin hardware)', 'Q4_K_M': '71,93', 'Q8_0': '50,93' },
          { 'Métrica': 'Descarga en Ollama, Qwen3.5 9B (biblioteca; tamaños varían)', 'Q4_K_M': '6,6 GB', 'Q8_0': '10 GB' },
          { 'Métrica': 'Mejor para', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (con margen para un contexto más largo)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M es el formato de cuantización que esta página recomienda para 8 GB de VRAM o menos: reduce un archivo de Llama 3.1 8B a 4,58 GiB, y su perplejidad en Llama 3 8B es +2,8 % frente a f16.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M usa un archivo más pequeño (4,58 GiB) que Q8_0 (7,95 GiB), pero tiene mayor perplejidad (6,41 frente a 6,23); estas fuentes no confirman si la diferencia se nota en tareas cotidianas.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Q4_K_M vs Q8_0',
        faqs: [
          {
            q: '¿Es Q8_0 notablemente mejor que Q4_K_M?',
            a: 'Posiblemente, pero estas fuentes no muestran dónde. Q8_0 tiene menos error de cuantización: +0,02 % de perplejidad vs f16 en Llama 3 8B, frente a +2,8 % de Q4_K_M (llama.cpp, calculado). La perplejidad no mide directamente la calidad en chat, programación o resumen; prueba ambos en tu propia tarea. Un preprint de 2026 sobre Llama-3.1-8B-Instruct informa una media de cinco benchmarks de 69,15 para Q4_K_M y 69,41 para Q8_0.',
          },
          {
            q: '¿Es Q8_0 más rápido que Q4_K_M?',
            a: 'No al generar texto: Q8_0 es más grande y necesita más ancho de banda de memoria por token. El README de quantize de llama.cpp indica 71,93 tokens/s para Q4_K_M y 50,93 tokens/s para Q8_0 en Llama 3.1 8B (la velocidad depende del hardware), pero 821,81 frente a 865,09 tokens/s en el procesamiento del prompt, donde Q8_0 va ligeramente por delante. Consulta <a href="/es/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">qué significa Q4_K_M</a> para ver la razón de fondo.',
          },
          {
            q: '¿Puedo alternar entre Q4_K_M y Q8_0 para diferentes tareas?',
            a: 'Solo descargando y ejecutando diferentes etiquetas de modelo. En Ollama: <code>ollama pull llama3:8b-instruct-q4_K_M</code> y <code>ollama pull llama3:8b-instruct-q8_0</code> son descargas separadas. Cambias especificando la etiqueta en <code>ollama run</code>. El patrón de las etiquetas cambia según el modelo, por ejemplo <code>qwen3.5:9b-q4_K_M</code> y <code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">biblioteca de Ollama</a>).',
          },
          {
            q: '¿Cómo es el tamaño de archivo de Q4_K_M frente a Q4_K_S, Q5_K_M, Q6_K y Q8_0?',
            a: 'En Llama 3.1 8B, el archivo de Q4_K_M ocupa 4,58 GiB, Q5_K_M 5,33 GiB, Q6_K 6,14 GiB y Q8_0 7,95 GiB (README de quantize de llama.cpp). Q4_K_S es 0,22 GiB más pequeño que Q4_K_M (4,36 frente a 4,58 GiB en Llama 3.1 8B) y tiene mayor perplejidad (6,50 frente a 6,41 en Llama 3 8B sin matriz de importancia). Usa Q4_K_S solo si Q4_K_M no cabe; si no, Q4_K_M tiene menor perplejidad. Q5_K_M y Q6_K quedan entre los dos formatos de esta página, con +0,9 % y +0,3 % de perplejidad frente a f16 en Llama 3 8B (llama.cpp, calculado).',
          },
          {
            q: '¿La caché KV en q8_0 (-ctk q8_0 -ctv q8_0) es lo mismo que un modelo Q8_0?',
            a: 'No: Q8_0 como archivo de modelo cuantiza los pesos, mientras que <code>-ctk</code> y <code>-ctv</code> en llama.cpp (en Ollama, <code>OLLAMA_KV_CACHE_TYPE</code>, con Flash Attention) fijan el tipo de la caché que guarda tu contexto; ambos son f16 por defecto. Según las <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">preguntas frecuentes de Ollama</a>, q8_0 usa aproximadamente la mitad de la memoria de f16 y normalmente no tiene un impacto apreciable, y q4_0 aproximadamente una cuarta parte, con una pérdida que puede notarse en contextos largos; el efecto depende del modelo y de la tarea (<a href="/es/local-llms/long-context-local-llms" class="text-primary hover:underline">guía de contexto largo</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[¿Qué es la cuantización Q4_K_M?](/es/prompt-bites/what-is-q4-k-m-quantization)',
          '[¿Cuánta VRAM necesita un LLM local?](/es/local-llms/how-much-vram-local-llm)',
          '[Niveles de cuantización comparados](/es/local-llms/quantization-levels-comparison)',
          '[Mejor cuantización para 6 GB de VRAM](/es/prompt-bites/best-quantization-6gb-vram)',
          '[LLM locales con contexto largo](/es/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-ar.webp',
    title: '⁨Q4⁩_⁨K⁩_⁨M⁩ مقابل ⁨Q8⁩_⁨0⁩: أيهما تختار؟',
    seoTitle: '⁨Q4⁩_⁨K⁩_⁨M⁩ مقابل ⁨Q8⁩_⁨0⁩ ⁨2026⁩: أيهما تختار؟',
    metaDescription: 'استخدم Q4_K_M مع 8 GB VRAM أو أقل، وQ8_0 مع 12+ GB. في Llama 3 8B حجم Q4_K_M هو 4.58 GiB (حيرة أعلى بـ 2.8% من f16) وQ8_0 أعلى بـ 0.02% فقط (محسوب).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M وQ8_0 صيغتان للتكميم في llama.cpp: في Llama 3 8B يساوي Q8_0 قيمة perplexity الخاصة بـ f16 تقريبًا (+0.02%)، بينما يزيد Q4_K_M بنسبة +2.8% لكن حجم ملفه 4.58 GiB بدلًا من 7.95 GiB (Llama 3.1 8B).** ويعتمد الاختيار أساسًا على VRAM لديك.',
    quickAnswerTop: {
      ar: {
        question: 'Q4_K_M مقابل Q8_0: أيهما تختار؟',
        answer: 'استخدم Q4_K_M مع 8 GB من VRAM أو أقل، وQ8_0 مع 12+ GB. في Llama 3.1 8B حجم Q4_K_M هو 4.58 GiB وحجم Q8_0 هو 7.95 GiB، ومن حيث الحيرة في Llama 3 8B يبقى Q8_0 أقرب إلى f16.',
        bullets: [
          'Q4_K_M: ‏4.58 GiB لنموذج Llama 3.1 8B، وحوالي 5.1 GiB مع ذاكرة KV بسياق 4k (محسوب)',
          'Q8_0: ‏7.95 GiB لنموذج Llama 3.1 8B، وحوالي 8.5 GiB مع ذاكرة KV بسياق 4k (محسوب)',
          'الحيرة (perplexity) نسبةً إلى f16 في Llama 3 8B: ‏Q4_K_M ‏+2.8%، وQ8_0 ‏+0.02% (llama.cpp، محسوب)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '8 GB VRAM أو أقل: استخدم Q4_K_M — حجم ملف 8B فيه 4.58 GiB، بينما لا يتسع Q8_0 (7.95 GiB) بعد إضافة ذاكرة KV',
          '12+ GB VRAM: يستحق Q8_0 العناء للحصول على مخرجات قريبة من f16، لكنه أبطأ في توليد النص: 50.93 مقابل 71.93 رمزًا/ثانية لـ Llama 3.1 8B في ملف README الخاص بـ quantize في llama.cpp (لا يذكر الملف العتاد المستخدم)',
          'مع خيار التنزيل -hf في llama.cpp إذا لم تحدد صيغة تكميم تحصل على Q4_K_M، أو على أول ملف في المستودع إذا لم يوجد Q4_K_M، أما Q8_0 فيجب طلبه بالاسم (ملف README الخاص بخادم llama.cpp)',
        ],
      },
      body1: {
        title: 'الحكم السريع',
        content: [
          '<strong>في Llama 3 8B يكاد Q8_0 يطابق f16 من حيث الحيرة (perplexity)، ويضيف Q4_K_M زيادة صغيرة.</strong> يعطي اختبار الحيرة في llama.cpp على wikitext القيمة 6.2332 لـ f16 و6.2343 لـ Q8_0 و6.4071 لـ Q4_K_M دون مصفوفة أهمية، أي +0.02% و+2.8% (محسوب؛ <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">ملف README الخاص بـ perplexity في llama.cpp</a>). الحيرة مقياس لنمذجة اللغة وليست اختبار أداء للمهام، لذا لا تُظهر مقدار تغيّر مهمة محددة في الدردشة أو البرمجة أو التلخيص.',
          'Q4_K_M هو ما ينزّله خيار -hf في llama.cpp افتراضيًا، وملف Llama 3.1 8B يبلغ 4.58 GiB بدلًا من 7.95 GiB ويبقى قريبًا من f16 في هذا الاختبار. اختر Q8_0 عندما لا تكون الذاكرة هي القيد. لم نقِس جودة المهام بأنفسنا؛ إذا كانت مهمة معينة تهمك، فجرّب التكميمين عليها.',
          '<strong>المتوسط يُخفي الحالات القصوى.</strong> في اختبار Llama 3 8B نفسه يختار Q4_K_M الرمز التالي الأكثر احتمالًا ذاته الذي يختاره f16 في 91.9% من المواضع، ويختاره Q8_0 في 97.7%؛ وكان أكبر انخفاض في احتمال الرمز الصحيح 98.7 نقطة مئوية مع Q4_K_M مقابل 24.3 مع Q8_0 (ملف README الخاص بـ perplexity في llama.cpp). ويتوقف حجم الفارق على النموذج: يذكر الملف نسبة حيرة لـ Q4_K_M تبلغ 1.014 في Llama 2 7B و1.028 في Llama 3 8B.',
          'وعلى مستوى المهام، اختبرت ورقة بحثية أولية (preprint) من 2026 (<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>) ملفات Llama-3.1-8B-Instruct المكمّمة بواسطة llama.cpp على GSM8K وHellaSwag وIFEval وMMLU وTruthfulQA: متوسط المقاييس الخمسة 69.15 لـ Q4_K_M و69.41 لـ Q8_0 و69.47 لـ f16، وأوسع فارق بين التكميمين نقطة واحدة (1.0) في MMLU. وهي تغطي نموذجًا واحدًا وإعداد تقييم واحدًا، وتشير الورقة إلى أن مجموعات الاختبار المحدودة تُدخل تباينًا في التقييم.',
        ],
      },
      body2: {
        title: 'مقارنة جانبًا إلى جانب',
        content: [
          'يستخدم الجدول أحجام ملفات Llama 3.1 8B من <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">ملف README الخاص بـ quantize في llama.cpp</a>، وذاكرة KV محسوبة (32 طبقة، و8 رؤوس مفتاح-قيمة، وبُعد رأس 128، بدقة f16: ‏0.5 GiB لكل 4,096 رمز)، وحيرة Llama 3 8B من ملف README الخاص بـ perplexity في llama.cpp. كلتا الصيغتين بتنسيق GGUF يحمّلهما llama.cpp، وتدرج مكتبة Ollama كلتيهما كوسوم. وتأتي متوسطات المهام من <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">الورقة الأولية على arXiv</a>، وحجم تنزيل Qwen3.5 9B من <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">مكتبة Ollama</a>، والقيمة الافتراضية لـ <code>-hf</code> من <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">ملف README الخاص بخادم llama.cpp</a>.',
          'لفهم ماهية Q4_K_M وكيفية عمل ضغط k-quant، راجع <a href="/ar/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">دليل شرح Q4_K_M</a>. للمرجع الكامل حول التكميم، راجع <a href="/ar/local-llms/quantization-levels-comparison" class="text-primary hover:underline">مستويات التكميم مقارنةً</a>.',
          '<strong>لا يختبر أي من المصادر استرجاع المستندات الطويلة أو توليد الشيفرة الطويلة، لذلك لا تقدّم هذه الصفحة أي ادعاء بشأنهما.</strong> يعطي اختبار GSM8K للرياضيات متعددة الخطوات في الورقة الأولية 77.41 لـ Q4_K_M و77.48 لـ Q8_0 على نموذج واحد. للحيرة في Q8_0 قيمة أقل منها في Q4_K_M، فإن توفرت لديك الذاكرة فهو الخيار الأقل مخاطرة وفق هذا المقياس، لكن جرّب الاثنين في المهام التي تهمّ فيها الأخطاء الصغيرة. للمراجعة، راجع <a href="/ar/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">معنى Q4_K_M</a>.',
        ],
        columns: ['المقياس', 'Q4_K_M', 'Q8_0'],
        rows: [
          { 'المقياس': 'حجم الملف (Llama 3.1 8B)', 'Q4_K_M': '4.58 GiB', 'Q8_0': '7.95 GiB' },
          { 'المقياس': 'VRAM مع ذاكرة KV بسياق 4k (محسوب، دون حمل وقت التشغيل)', 'Q4_K_M': '~5.1 GiB', 'Q8_0': '~8.5 GiB' },
          { 'المقياس': 'الحيرة، Llama 3 8B (‏f16: ‏6.23)', 'Q4_K_M': '6.41 (+2.8%)', 'Q8_0': '6.23 (+0.02%)' },
          { 'المقياس': 'نفس الرمز الأعلى احتمالًا مثل f16، Llama 3 8B', 'Q4_K_M': '91.9%', 'Q8_0': '97.7%' },
          { 'المقياس': 'متوسط المهام، Llama 3.1 8B Instruct (‏arXiv؛ f16: ‏69.47)', 'Q4_K_M': '69.15', 'Q8_0': '69.41' },
          { 'المقياس': 'رمز/ثانية للتوليد، Llama 3.1 8B (README، العتاد غير مذكور)', 'Q4_K_M': '71.93', 'Q8_0': '50.93' },
          { 'المقياس': 'تنزيل Ollama، Qwen3.5 9B (المكتبة؛ الأحجام تتغير)', 'Q4_K_M': '6.6 GB', 'Q8_0': '10 GB' },
          { 'المقياس': 'الأنسب لـ', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (مع هامش لسياق أطول)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M هي صيغة التكميم التي توصي بها هذه الصفحة لـ 8 GB من VRAM أو أقل: يخفض حجم ملف Llama 3.1 8B إلى 4.58 GiB، وحيرته في Llama 3 8B أعلى من f16 بنسبة +2.8%.',
          },
          {
            type: 'plain-terms',
            text: 'يستخدم Q4_K_M ملفًا أصغر (4.58 GiB) من Q8_0 (7.95 GiB) لكن حيرته أعلى (6.41 مقابل 6.23)، ولا تؤكد هذه المصادر ما إذا كان الفارق محسوسًا في المهام اليومية.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول Q4_K_M مقابل Q8_0',
        faqs: [
          {
            q: 'هل يتفوق Q8_0 بشكل ملحوظ على Q4_K_M؟',
            a: 'ربما، لكن هذه المصادر لا تبيّن أين. يحمل Q8_0 خطأ تكميم أقل: حيرة أعلى بـ 0.02% فقط من f16 في Llama 3 8B مقابل 2.8% لـ Q4_K_M (llama.cpp، محسوب). لا تقيس الحيرة جودة الدردشة أو البرمجة أو التلخيص مباشرة، لذا جرّب الاثنين على مهمتك الخاصة. وتذكر ورقة بحثية أولية من 2026 حول Llama-3.1-8B-Instruct متوسطًا لخمسة اختبارات قدره 69.15 لـ Q4_K_M و69.41 لـ Q8_0.',
          },
          {
            q: 'هل Q8_0 أسرع من Q4_K_M؟',
            a: 'ليس في توليد النص: Q8_0 أكبر حجمًا ويحتاج نطاقًا تردديًا أعلى للذاكرة لكل رمز. يذكر ملف README الخاص بـ quantize في llama.cpp القيمة 71.93 رمزًا/ثانية لـ Q4_K_M و50.93 رمزًا/ثانية لـ Q8_0 في Llama 3.1 8B (تعتمد السرعة على العتاد)، لكن 821.81 مقابل 865.09 رمزًا/ثانية في معالجة الـ prompt، حيث يتقدم Q8_0 قليلًا. راجع <a href="/ar/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">معنى Q4_K_M</a> لمعرفة السبب الأساسي.',
          },
          {
            q: 'هل يمكنني التبديل بين Q4_K_M و Q8_0 لمهام مختلفة؟',
            a: 'فقط بتنزيل وتشغيل وسوم نماذج مختلفة. في Ollama: <code>ollama pull llama3:8b-instruct-q4_K_M</code> و <code>ollama pull llama3:8b-instruct-q8_0</code> تنزيلان منفصلان. تتبادل بينهما بتحديد الوسم في <code>ollama run</code>. يختلف نمط الوسوم حسب النموذج، مثل <code>qwen3.5:9b-q4_K_M</code> و<code>qwen3.5:9b-q8_0</code> (<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">مكتبة Ollama</a>).',
          },
          {
            q: 'كيف يقارن حجم ملف Q4_K_M بحجم Q4_K_S وQ5_K_M وQ6_K وQ8_0؟',
            a: 'في Llama 3.1 8B يبلغ حجم ملف Q4_K_M ‏4.58 GiB، وQ5_K_M ‏5.33 GiB، وQ6_K ‏6.14 GiB، وQ8_0 ‏7.95 GiB (ملف README الخاص بـ quantize في llama.cpp). Q4_K_S أصغر من Q4_K_M بمقدار 0.22 GiB (4.36 مقابل 4.58 GiB في Llama 3.1 8B) وحيرته أعلى (6.50 مقابل 6.41 في Llama 3 8B دون مصفوفة أهمية). استخدم Q4_K_S فقط إذا لم يتسع Q4_K_M؛ وإلا فـ Q4_K_M حيرته أقل. ويقع Q5_K_M وQ6_K بين الصيغتين في هذه الصفحة، بحيرة أعلى من f16 بنسبة +0.9% و+0.3% في Llama 3 8B (llama.cpp، محسوب).',
          },
          {
            q: 'هل ذاكرة KV بصيغة q8_0 ‏(-ctk q8_0 -ctv q8_0) هي نفسها نموذج Q8_0؟',
            a: 'لا: Q8_0 كملف نموذج يكمّم الأوزان، بينما يحدد <code>-ctk</code> و<code>-ctv</code> في llama.cpp (وفي Ollama المتغير <code>OLLAMA_KV_CACHE_TYPE</code> مع Flash Attention) نوع الذاكرة التي تخزّن سياقك، وكلاهما f16 افتراضيًا. وبحسب <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">الأسئلة الشائعة في Ollama</a> يستخدم q8_0 نحو نصف ذاكرة f16 وعادةً بلا أثر ملحوظ، ويستخدم q4_0 نحو الربع مع خسارة قد تظهر في السياق الطويل؛ ويتوقف الأثر على النموذج والمهمة (<a href="/ar/local-llms/long-context-local-llms" class="text-primary hover:underline">دليل السياق الطويل</a>).',
          },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[ما هو تكميم Q4_K_M؟](/ar/prompt-bites/what-is-q4-k-m-quantization)',
          '[كم VRAM يحتاج LLM محلي؟](/ar/local-llms/how-much-vram-local-llm)',
          '[مستويات التكميم مقارنةً](/ar/local-llms/quantization-levels-comparison)',
          '[أفضل تكميم لـ 6 GB VRAM](/ar/prompt-bites/best-quantization-6gb-vram)',
          '[نماذج LLM المحلية ذات السياق الطويل](/ar/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/q4-k-m-vs-q8-0-overview-hero-ko.webp',
    title: 'Q4_K_M vs Q8_0: 어느 것을 선택해야 합니까?',
    seoTitle: 'Q4_K_M vs Q8_0: 2026년 선택 가이드',
    metaDescription: 'VRAM 8 GB 이하는 Q4_K_M, 12 GB 이상은 Q8_0. Llama 3 8B: Q4_K_M 4.58 GiB(퍼플렉시티 +2.8%), Q8_0은 +0.02%(llama.cpp 계산값).',
    publishDate: '2026-05-18',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M과 Q8_0은 llama.cpp의 양자화 형식입니다. Llama 3 8B에서 Q8_0의 perplexity는 f16과 거의 같고(+0.02%), Q4_K_M은 +2.8%이며 파일은 4.58 GiB입니다.** 선택은 주로 VRAM에 따라 결정됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'Q4_K_M vs Q8_0: 어느 것을 선택해야 합니까?',
        answer: 'VRAM이 8 GB 이하이면 Q4_K_M을, 12 GB 이상이면 Q8_0을 사용하십시오. Llama 3.1 8B에서 Q4_K_M은 4.58 GiB, Q8_0은 7.95 GiB이며, Llama 3 8B의 퍼플렉시티 기준으로는 Q8_0이 f16에 더 가깝습니다.',
        bullets: [
          'Q4_K_M: Llama 3.1 8B 기준 4.58 GiB, 4k KV 캐시 포함 약 5.1 GiB (계산값)',
          'Q8_0: Llama 3.1 8B 기준 7.95 GiB, 4k KV 캐시 포함 약 8.5 GiB (계산값)',
          'Llama 3 8B의 f16 대비 퍼플렉시티: Q4_K_M +2.8%, Q8_0 +0.02% (llama.cpp, 계산값)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'VRAM 8 GB 이하: Q4_K_M을 사용하십시오 — 8B 파일이 4.58 GiB인 반면 Q8_0(7.95 GiB)은 KV 캐시를 더하면 들어가지 않습니다',
          'VRAM 12 GB 이상: f16에 가까운 출력을 원하면 Q8_0이 가치가 있지만 텍스트 생성은 더 느립니다. llama.cpp quantize README에서 Llama 3.1 8B는 50.93 대 71.93 tokens/s입니다(README는 하드웨어를 밝히지 않습니다)',
          'llama.cpp의 -hf 다운로드 옵션은 양자화를 지정하지 않으면 Q4_K_M을 받습니다(저장소에 Q4_K_M이 없으면 첫 번째 파일). Q8_0은 이름을 지정해 요청해야 합니다(llama.cpp server README)',
        ],
      },
      body1: {
        title: '빠른 결론',
        content: [
          '<strong>Llama 3 8B에서 퍼플렉시티 기준으로 Q8_0은 f16과 사실상 같고, Q4_K_M은 소폭 높아집니다.</strong> llama.cpp의 wikitext 퍼플렉시티 테스트에서 f16은 6.2332, Q8_0은 6.2343, Q4_K_M(중요도 행렬 없음)은 6.4071로, 각각 +0.02%와 +2.8%입니다(계산값, <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp perplexity README</a>). 퍼플렉시티는 언어 모델링 지표이지 작업 벤치마크가 아니므로, 특정 채팅·코딩·요약 작업이 얼마나 달라지는지는 보여주지 않습니다.',
          'Q4_K_M은 llama.cpp의 -hf 옵션이 기본으로 내려받는 형식이며, Llama 3.1 8B 파일은 7.95 GiB가 아니라 4.58 GiB이고 이 테스트에서 f16에 가깝게 유지됩니다. 메모리가 제약이 아니라면 Q8_0을 선택하십시오. 작업 품질은 직접 측정하지 않았습니다. 중요한 작업이 있다면 두 양자화를 모두 그 작업에서 시험해 보십시오.',
          '<strong>평균은 극단적인 경우를 가립니다.</strong> 같은 Llama 3 8B 테스트에서 f16과 같은 가장 확률 높은 다음 토큰을 고른 위치의 비율은 Q4_K_M이 91.9%, Q8_0이 97.7%이며, 정답 토큰 확률의 최대 하락폭은 Q4_K_M이 98.7%포인트, Q8_0이 24.3%포인트였습니다(llama.cpp perplexity README). 차이의 크기는 모델에 따라 다르며, README는 Q4_K_M의 퍼플렉시티 비율을 Llama 2 7B에서 1.014, Llama 3 8B에서 1.028로 제시합니다.',
          '작업 성능에 대해서는, 2026년 프리프린트(<a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">Kurt, arXiv:2601.14277</a>)가 llama.cpp로 양자화한 Llama-3.1-8B-Instruct 파일을 GSM8K, HellaSwag, IFEval, MMLU, TruthfulQA로 평가했습니다. 다섯 벤치마크 평균은 Q4_K_M 69.15, Q8_0 69.41, f16 69.47이며, 두 양자화 사이의 가장 큰 차이는 MMLU의 1.0점입니다. 단일 모델과 단일 평가 설정이며, 논문도 유한한 벤치마크 세트는 평가 편차를 만든다고 언급합니다.',
        ],
      },
      body2: {
        title: '나란히 비교',
        content: [
          '이 표는 <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp quantize README</a>의 Llama 3.1 8B 파일 크기, 계산한 KV 캐시(32개 레이어, 키-값 헤드 8개, 헤드 차원 128, f16에서 4,096토큰당 0.5 GiB), llama.cpp perplexity README의 Llama 3 8B 퍼플렉시티를 사용합니다. 두 형식 모두 llama.cpp가 불러오는 GGUF 형식이며, Ollama 라이브러리에 둘 다 태그로 올라와 있습니다. 작업 평균은 <a href="https://arxiv.org/abs/2601.14277" class="text-primary hover:underline" rel="noopener noreferrer">arXiv 프리프린트</a>, Qwen3.5 9B 다운로드 크기는 <a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama 라이브러리</a>, <code>-hf</code> 기본값은 <a href="https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md" class="text-primary hover:underline" rel="noopener noreferrer">llama.cpp server README</a>에서 가져왔습니다.',
          'Q4_K_M의 의미와 k-quant 압축이 어떻게 작동하는지 이해하려면 <a href="/ko/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M 설명 가이드</a>를 참조하십시오. 전체 양자화 참조 자료는 <a href="/ko/local-llms/quantization-levels-comparison" class="text-primary hover:underline">양자화 레벨 비교</a>를 참조하십시오.',
          '<strong>어떤 출처도 긴 문서 회상이나 긴 코드 생성을 시험하지 않았으므로 이 페이지는 그에 대해 주장하지 않습니다.</strong> 프리프린트의 다단계 수학 벤치마크 GSM8K에서는 단일 모델 기준 Q4_K_M이 77.41, Q8_0이 77.48입니다. Q8_0은 Q4_K_M보다 퍼플렉시티가 낮으므로 메모리가 있다면 그 지표상 위험이 더 낮은 선택이지만, 작은 오류가 중요한 작업에서는 둘 다 시험해 보십시오. 복습은 <a href="/ko/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M의 의미</a>를 참조하십시오.',
        ],
        columns: ['지표', 'Q4_K_M', 'Q8_0'],
        rows: [
          { '지표': '파일 크기 (Llama 3.1 8B)', 'Q4_K_M': '4.58 GiB', 'Q8_0': '7.95 GiB' },
          { '지표': '4k KV 캐시 포함 VRAM (계산값, 런타임 오버헤드 제외)', 'Q4_K_M': '약 5.1 GiB', 'Q8_0': '약 8.5 GiB' },
          { '지표': '퍼플렉시티, Llama 3 8B (f16: 6.23)', 'Q4_K_M': '6.41 (+2.8%)', 'Q8_0': '6.23 (+0.02%)' },
          { '지표': 'f16과 같은 최상위 토큰, Llama 3 8B', 'Q4_K_M': '91.9%', 'Q8_0': '97.7%' },
          { '지표': '작업 평균, Llama 3.1 8B Instruct (arXiv, f16: 69.47)', 'Q4_K_M': '69.15', 'Q8_0': '69.41' },
          { '지표': '생성 Tokens/s, Llama 3.1 8B (README, 하드웨어 미기재)', 'Q4_K_M': '71.93', 'Q8_0': '50.93' },
          { '지표': 'Ollama 다운로드, Qwen3.5 9B (라이브러리, 크기 변동)', 'Q4_K_M': '6.6 GB', 'Q8_0': '10 GB' },
          { '지표': '최적 VRAM', 'Q4_K_M': '6–8 GB VRAM', 'Q8_0': '12+ GB VRAM (더 긴 컨텍스트를 위한 여유 포함)' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M은 이 페이지가 VRAM 8 GB 이하 환경에 권장하는 양자화 형식으로, 파일 크기를 4.58 GiB(Llama 3.1 8B)로 줄여 주며, Llama 3 8B에서 f16 대비 퍼플렉시티는 +2.8%입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Q4_K_M은 Q8_0(7.95 GiB)보다 작은 파일(4.58 GiB)을 사용하지만 퍼플렉시티가 더 높고(6.41 대 6.23), 일상적인 작업에서 그 차이가 체감되는지는 이 출처들로는 확인되지 않습니다.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Q4_K_M vs Q8_0에 관한 빠른 답변',
        faqs: [
          {
            q: 'Q8_0은 Q4_K_M보다 눈에 띄게 우수합니까?',
            a: '가능성은 있지만 이 출처들로는 어디서 차이가 나는지 알 수 없습니다. Q8_0은 양자화 오류가 더 적어, Llama 3 8B에서 f16 대비 퍼플렉시티가 +0.02%이고 Q4_K_M은 +2.8%입니다(llama.cpp, 계산값). 퍼플렉시티는 채팅·코딩·요약 품질을 직접 측정하지 않으므로 직접 하는 작업에서 둘 다 시험해 보십시오. Llama-3.1-8B-Instruct를 다룬 2026년 프리프린트는 다섯 벤치마크 평균을 Q4_K_M 69.15, Q8_0 69.41로 보고합니다.',
          },
          {
            q: 'Q8_0이 Q4_K_M보다 빠릅니까?',
            a: '텍스트 생성에서는 아닙니다. Q8_0은 더 크고 토큰당 더 많은 메모리 대역폭을 필요로 합니다. llama.cpp quantize README는 Llama 3.1 8B에서 Q4_K_M 71.93 tokens/s, Q8_0 50.93 tokens/s로 기재하지만(속도는 하드웨어에 따라 다릅니다), 프롬프트 처리에서는 821.81 대 865.09 tokens/s로 Q8_0이 약간 앞섭니다. 근본적인 이유는 <a href="/ko/prompt-bites/what-is-q4-k-m-quantization" class="text-primary hover:underline">Q4_K_M의 의미</a>를 참조하십시오.',
          },
          {
            q: '작업에 따라 Q4_K_M과 Q8_0을 전환할 수 있습니까?',
            a: '다른 모델 태그를 다운로드하여 실행하면 가능합니다. Ollama에서는 <code>ollama pull llama3:8b-instruct-q4_K_M</code>과 <code>ollama pull llama3:8b-instruct-q8_0</code>이 별도의 다운로드입니다. <code>ollama run</code>에서 태그를 지정하여 전환합니다. 태그 형식은 모델마다 다르며, 예를 들어 <code>qwen3.5:9b-q4_K_M</code>과 <code>qwen3.5:9b-q8_0</code>이 있습니다(<a href="https://ollama.com/library/qwen3.5/tags" class="text-primary hover:underline" rel="noopener noreferrer">Ollama 라이브러리</a>).',
          },
          {
            q: 'Q4_K_M의 파일 크기는 Q8_0, Q6_K, Q5_K_M, Q4_K_S와 비교하면 어떻습니까?',
            a: 'Llama 3.1 8B에서 Q4_K_M 파일은 4.58 GiB, Q5_K_M은 5.33 GiB, Q6_K는 6.14 GiB, Q8_0은 7.95 GiB입니다(llama.cpp quantize README). Q4_K_S는 Q4_K_M보다 0.22 GiB 작고(Llama 3.1 8B에서 4.36 대 4.58 GiB) 퍼플렉시티가 더 높습니다(Llama 3 8B, 중요도 행렬 없음에서 6.50 대 6.41). Q4_K_M이 들어가지 않을 때만 Q4_K_S를 사용하십시오. 그 외에는 Q4_K_M이 더 나은 선택입니다. Q5_K_M과 Q6_K는 이 페이지의 두 형식 중간에 위치하며, Llama 3 8B의 f16 대비 퍼플렉시티는 +0.9%와 +0.3%입니다(llama.cpp, 계산값).',
          },
          {
            q: 'KV 캐시의 q8_0(-ctk q8_0 -ctv q8_0)은 Q8_0 모델과 같습니까?',
            a: '아닙니다. 모델 파일의 Q8_0은 가중치를 양자화하지만, llama.cpp의 <code>-ctk</code>와 <code>-ctv</code>(Ollama에서는 Flash Attention이 필요한 <code>OLLAMA_KV_CACHE_TYPE</code>)는 컨텍스트를 저장하는 캐시의 유형을 정하며, 둘 다 기본값은 f16입니다. <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener noreferrer">Ollama FAQ</a>에 따르면 q8_0은 f16의 약 절반 메모리를 쓰고 대체로 눈에 띄는 영향이 없으며, q4_0은 약 4분의 1을 쓰는 대신 긴 컨텍스트에서 손실이 드러날 수 있습니다. 영향은 모델과 작업에 따라 다릅니다(<a href="/ko/local-llms/long-context-local-llms" class="text-primary hover:underline">긴 컨텍스트 가이드</a>).',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[Q4_K_M 양자화란 무엇입니까?](/ko/prompt-bites/what-is-q4-k-m-quantization)',
          '[로컬 LLM에 필요한 VRAM 용량](/ko/local-llms/how-much-vram-local-llm)',
          '[양자화 레벨 비교](/ko/local-llms/quantization-levels-comparison)',
          '[6GB VRAM을 위한 최적의 양자화](/ko/prompt-bites/best-quantization-6gb-vram)',
          '[긴 컨텍스트 로컬 LLM](/ko/local-llms/long-context-local-llms)',
        ],
      },
    },
  },
}
