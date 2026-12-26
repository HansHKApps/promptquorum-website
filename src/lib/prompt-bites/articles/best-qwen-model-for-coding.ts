import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Best Qwen Model for Coding?',
    seoTitle: 'Best Qwen Model for Coding 2026: Qwen3.8-27B (24 GB)',
    metaDescription: 'Which Qwen model is best for coding? Qwen3.8-27B on 24 GB, Qwen2.5-Coder 14B on 12 GB, 7B on 8 GB. Qwen coder models by VRAM, with Ollama tags.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    last_full_refresh: '2026-12-12',
    current_models_mentioned: ['Qwen4-35B-A3B', 'Qwen3.8-27B', 'Qwen3.6 35B-A3B', 'Qwen3-Coder-30B-A3B', 'Qwen2.5-Coder 14B', 'Qwen2.5-Coder 7B', 'Qwen3.5 9B'],
    current_benchmarks_used: ['HumanEval', 'SWE-bench Pro', 'Terminal Bench 2.1', 'LiveCodeBench v6'],
    current_hardware_mentioned: ['RTX 3060', 'RTX 4060', 'RTX 4070', 'RTX 3090', 'RTX 4090', 'Mac 32 GB', 'Mac 48 GB'],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing a Qwen model for local coding',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best Qwen model for coding?',
        answer: 'Qwen3.8-27B is the best Qwen model for coding on a 24 GB GPU or a 32 GB Mac (18 GB download, Apache 2.0, 256K context). On 12 GB, Qwen2.5-Coder 14B (9.0 GB) is the dedicated Qwen coder that fits; on 8 GB, Qwen2.5-Coder 7B (4.7 GB). There is no Qwen3-Coder 14B: Qwen3-Coder starts at a 30B mixture-of-experts model (19 GB). This ranking rests on Qwen\'s own reported benchmarks, which we did not reproduce.',
        bullets: [
          '24 GB: Qwen3.8-27B (18 GB), or Qwen3-Coder-30B-A3B (19 GB, 3.3B active) for a coder-tuned model',
          '12 GB: Qwen2.5-Coder 14B (9.0 GB, 89.6 HumanEval)',
          '8 GB: Qwen2.5-Coder 7B (4.7 GB, 88.4 HumanEval)',
          'Qwen3-Coder has no 7B, 14B or 32B size: those belong to Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B (18 GB, Apache 2.0, 256K context) is the newest Qwen pick for 24 GB cards; Qwen reports 61.7 on SWE-bench Pro, up from 53.5 for Qwen3.6 27B',
          'Qwen4-35B-A3B (Apache 2.0, 3B active, 1M context) is the newest open Qwen model, but its 36–37 GB Ollama download does not fit a 24 GB card; PromptQuorum has not tested it',
          'Qwen3-Coder starts at 30B-A3B (19 GB), then 80B-A3B Coder-Next (52 GB) and 480B-A35B (290 GB): there is no Qwen3-Coder 7B, 14B or 32B',
          'Qwen2.5-Coder 14B (9.0 GB) and 7B (4.7 GB) remain the dedicated Qwen coders for 12 GB and 8 GB GPUs',
          'HumanEval is nearly flat across sizes: 88.4 (7B), 89.6 (14B), 92.7 (32B) for Qwen2.5-Coder instruct',
          'Install: `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` or `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'The best Qwen model for coding is Qwen3.8-27B on a 24 GB GPU, Qwen2.5-Coder 14B on 12 GB and Qwen2.5-Coder 7B on 8 GB.' },
          { type: 'plain-terms', text: 'Pick the largest model whose download fits your GPU memory with a few GB to spare for context. Newer Qwen releases are general models that are strong at coding, while the dedicated Coder line stops at Qwen3-Coder-30B-A3B. Test two candidates on your own code.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'Which Qwen Models Fit Which GPU',
        content: [
          '<strong>Qwen3.8-27B, Qwen3-Coder-30B-A3B and Qwen2.5-Coder 14B are the three Qwen models most readers should compare.</strong> Download sizes below come from the Ollama library (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>); add a few GB for the KV cache at long context.',
          'Qwen3-Coder is a different class from the 7B/14B/32B models many guides list: on Ollama it is a 30B mixture-of-experts model (30.5B total, 3.3B active, per its <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">model card</a>) plus Qwen3-Coder-Next (80B, 3B active, 52 GB) and a 480B flagship, with nothing smaller than 30B.',
          'Newer general Qwen releases now cover coding too: Qwen3.6 35B-A3B (3B active) and Qwen3.8-27B (dense, text and image input), both Apache 2.0. The <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8 repository</a> lists no Qwen3.8 model at or below 14B; the newest small Qwen models are the Qwen3.5 sizes from 0.8B to 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). The newest is Qwen4-35B-A3B (35B total, 3B active, Apache 2.0, text and image input, 1M-token context), whose open weights Qwen released on 4 December 2026 per the <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen4 repository</a>; its Ollama tag <code>qwen4:35b-a3b</code> is a 36–37 GB download (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). PromptQuorum has not tested it.',
        ],
        columns: ['Model', 'Ollama download', 'Context', 'Best for'],
        rows: [
            { 'Model': 'Qwen4-35B-A3B', 'Ollama download': '36–37 GB', 'Context': '1M', 'Best for': '48 GB or more: newest MoE, 3B active, not tested by PromptQuorum' },
            { 'Model': 'Qwen3.8-27B', 'Ollama download': '18 GB', 'Context': '256K', 'Best for': '24 GB GPU or 32 GB Mac: newest, general' },
            { 'Model': 'Qwen3.6 35B-A3B', 'Ollama download': '23 GB', 'Context': '256K', 'Best for': '32 GB memory: MoE, 3B active' },
            { 'Model': 'Qwen3-Coder-30B-A3B', 'Ollama download': '19 GB', 'Context': '256K', 'Best for': '24 GB GPU: coder-tuned MoE' },
            { 'Model': 'Qwen2.5-Coder 14B', 'Ollama download': '9.0 GB', 'Context': '32K', 'Best for': '12 GB GPU (RTX 3060 / 4070)' },
            { 'Model': 'Qwen2.5-Coder 7B', 'Ollama download': '4.7 GB', 'Context': '32K', 'Best for': '8 GB GPU: autocomplete' },
            { 'Model': 'Qwen3.5 9B', 'Ollama download': '6.6–7.6 GB', 'Context': '256K', 'Best for': '8 GB GPU: general + vision' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'Pick a Qwen Coding Model by VRAM Tier',
        content: [
          '<strong>24 GB (RTX 3090, RTX 4090) or a Mac with 32 GB or more (macOS reserves about 8 GB):</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>, 18 GB). <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> lists 16–19 GB of memory for 4-bit, so leave room for context. Choose Qwen3-Coder-30B-A3B (19 GB) if you want a coder-tuned model: only 3.3B parameters are active per token, and its model card documents a tool-calling format for coding agents.',
          '<strong>12–16 GB (RTX 3060 12 GB, RTX 4070):</strong> Qwen2.5-Coder 14B (9.0 GB). It is a November 2024 model with a 32K context window on Ollama, but it is still the newest dedicated Qwen coder at this size.',
          '<strong>8 GB (RTX 3060 8 GB, RTX 4060):</strong> Qwen2.5-Coder 7B (4.7 GB) for autocomplete and short functions. Qwen3.5 9B (6.6–7.6 GB) is the alternative if you also want chat and image input.',
          '<strong>48 GB of memory or more (for example a 48 GB Mac; macOS reserves about 8 GB):</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>, 36–37 GB). Only about 3B parameters are active per token, but all 35B weights must sit in memory, so it does not fit a single 24 GB card. PromptQuorum has not tested it; Qwen\'s own figures are on its <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">model card</a>.',
          '<strong>No GPU:</strong> a 7B or smaller model in system RAM works for occasional generation. Speed depends on memory bandwidth, so test it before you rely on it for live autocomplete.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'More Parameters Add Little on HumanEval',
        content: [
          '<strong>For Qwen2.5-Coder, moving from 7B to 14B adds 1.2 HumanEval points and from 14B to 32B adds 3.1.</strong> The <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder technical report</a> (Table 16, instruct models) lists 88.4, 89.6 and 92.7. HumanEval tests short functions and top models nearly saturate it, so it says little about multi-file work.',
          'Newer Qwen releases report agentic benchmarks instead. The <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8-27B model card</a> lists 61.7 on SWE-bench Pro, 73.0 on Terminal Bench 2.1 and 90.3 on LiveCodeBench v6, against 53.5, 63.4 and 83.9 for Qwen3.6 27B. These are vendor-reported figures, we did not reproduce them, and they are not comparable with the HumanEval numbers above.',
          'No Qwen coder model has a 70B size: Qwen2.5-Coder stops at 32B, and Qwen3-Coder goes from 30B to 80B (52 GB) and 480B (290 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Qwen Coding Models',
        faqs: [
          { q: 'Is there a Qwen3-Coder 14B?', a: 'No. Qwen3-Coder is published as a 30B-A3B mixture-of-experts model (30.5B total, 3.3B active), an 80B-A3B Coder-Next model (52 GB) and a 480B-A35B flagship. The 7B, 14B and 32B Coder sizes belong to Qwen2.5-Coder. The Ollama tag for the 30B model is <code>qwen3-coder:30b</code> (19 GB).' },
          { q: 'Best Qwen model for coding at 8 GB VRAM?', a: 'Qwen2.5-Coder 7B: a 4.7 GB download with 88.4 HumanEval in the technical report. <code>ollama pull qwen2.5-coder:7b</code>. Qwen3.5 9B (6.6–7.6 GB) is a general model with image input if you want one model for chat and code.' },
          { q: 'Best Qwen coding model at 12–16 GB VRAM?', a: 'Qwen2.5-Coder 14B: a 9.0 GB download with 89.6 HumanEval. <code>ollama pull qwen2.5-coder:14b</code>. We found no newer dedicated Qwen coder at this size.' },
          { q: 'Best Qwen model for coding at 24 GB VRAM?', a: 'Qwen3.8-27B (18 GB, <code>qwen3.8:27b</code>) is the newest option; Qwen3-Coder-30B-A3B (19 GB, <code>qwen3-coder:30b</code>) is the coder-tuned alternative with only 3.3B active parameters. Try both on your own repository.' },
          { q: 'Is Qwen2.5-Coder 32B still worth running?', a: 'It is a 20 GB download with a 32K context window on Ollama and 92.7 HumanEval. On a 24 GB card, Qwen3.8-27B (18 GB, 256K context) is newer, but Qwen has not benchmarked the two head to head. Test both, and keep the 32B if your tooling is already tuned to it.' },
          { q: 'What quantization level should I use?', a: 'Q4_K_M is a common default: about a third of the FP16 file size with a modest quality loss. Use Q8_0 only if you have spare VRAM and want maximum accuracy.' },
<<<<<<< HEAD
          { q: 'Can I use these models with Cline?', a: 'Yes. Cline supports Ollama backends: set the model to <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> or the size you chose in the Cline settings. Cline\'s team <a href="https://www.replit.com/news/replit-acquires-cline">joined Replit</a> on 16 December 2026 and Cline stays open source. Continue.dev, another common choice, is <a href="https://thenewstack.io/cursor-acquires-continue-coding/">discontinued</a> (final release 2.0.0), so do not start a new setup on it.' },
=======
          { q: 'Can I use these models with Cline?', a: 'Yes. Cline supports Ollama as a provider: set the model in the Cline settings to <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> or the size you chose. Continue.dev is no longer developed.' },
>>>>>>> origin/main
          { q: 'Qwen Coder or DeepSeek Coder?', a: 'Qwen has the newer local coding models. For the like-for-like comparison on a 12 GB GPU, read <a href="/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs DeepSeek Coder</a>.' },
          { q: "Is there a newer Qwen model than the ones compared here?", a: "Yes, Qwen4-35B-A3B. According to the <a href=\"https://github.com/QwenLM/Qwen4\">official Qwen4 repository</a>, Qwen released its open weights on 4 December 2026. The <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">model card</a> lists 35B parameters with 3B activated, an Apache 2.0 license and a native context of 1,048,576 tokens. It is included in the table above. PromptQuorum has not tested Qwen4-35B-A3B." },
          { q: "How much memory does Qwen4-35B-A3B need?", a: "The Ollama tag <code>qwen4:35b-a3b</code> is a 36–37 GB download with a 1M-token context window, so it does not fit a 24 GB GPU. A mixture-of-experts model activates only about 3B parameters per token, but all weights must still be in memory, and long contexts add KV cache on top. PromptQuorum has not tested it." },
          { q: "Is there a Qwen4-Coder?", a: "No. Qwen has not published a Qwen4-Coder. The <a href=\"https://github.com/QwenLM/Qwen4\">Qwen4 repository</a> and the Qwen organization on Hugging Face list only Qwen4-35B-A3B (plus an FP8 variant), a general model. The newest dedicated Qwen coder is Qwen3-Coder-Next (80B, 3B active, 52 GB on Ollama); at 7B and 14B it is still Qwen2.5-Coder. PromptQuorum has not tested Qwen4-35B-A3B." },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Qwen Coder vs DeepSeek Coder](/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Can You Run Qwen3 on Ollama?](/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[Best Local Coding Models](/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  de: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Bestes Qwen-Modell für Coding?',
    seoTitle: 'Qwen Coder 2026: Welches Qwen-Modell zum Programmieren?',
    metaDescription: 'Qwen-Modelle im Vergleich: Qwen3.8-27B bei 24 GB, Qwen2.5-Coder 14B bei 12 GB, 7B bei 8 GB. Ein Qwen3-Coder 14B existiert nicht. Ollama-Tags und VRAM.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die ein Qwen-Modell für lokales Coding auswählen',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      de: {
        question: 'Bestes Qwen-Modell für Coding?',
        answer: 'Qwen3.8-27B ist das beste Qwen-Modell für Coding auf einer 24-GB-GPU oder einem Mac mit 32 GB (18 GB Download, Apache 2.0, 256K Kontext). Mit 12 GB passt Qwen2.5-Coder 14B (9,0 GB) als dedizierter Qwen-Coder, mit 8 GB Qwen2.5-Coder 7B (4,7 GB). Ein Qwen3-Coder 14B gibt es nicht: Qwen3-Coder beginnt bei einem 30B-Mixture-of-Experts-Modell (19 GB). Dieses Ranking beruht auf Qwens eigenen Benchmark-Angaben, die wir nicht nachgemessen haben.',
        bullets: [
          '24 GB: Qwen3.8-27B (18 GB) oder Qwen3-Coder-30B-A3B (19 GB, 3,3B aktiv) als auf Code abgestimmtes Modell',
          '12 GB: Qwen2.5-Coder 14B (9,0 GB, 89,6 HumanEval)',
          '8 GB: Qwen2.5-Coder 7B (4,7 GB, 88,4 HumanEval)',
          'Qwen3-Coder gibt es nicht als 7B, 14B oder 32B: Diese Größen gehören zu Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B (18 GB, Apache 2.0, 256K Kontext) ist die neueste Qwen-Wahl für 24-GB-Karten; Qwen nennt 61,7 bei SWE-bench Pro, nach 53,5 bei Qwen3.6 27B',
          'Qwen4-35B-A3B (Apache 2.0, 3B aktiv, 1M Kontext) ist das neueste offene Qwen-Modell, doch sein Ollama-Download von 36–37 GB passt nicht auf eine 24-GB-Karte; PromptQuorum hat es nicht getestet',
          'Qwen3-Coder beginnt bei 30B-A3B (19 GB), darüber folgen Coder-Next 80B-A3B (52 GB) und 480B-A35B (290 GB): Ein Qwen3-Coder 7B, 14B oder 32B existiert nicht',
          'Qwen2.5-Coder 14B (9,0 GB) und 7B (4,7 GB) bleiben die dedizierten Qwen-Coder für 12-GB- und 8-GB-GPUs',
          'HumanEval ist über die Größen hinweg fast flach: 88,4 (7B), 89,6 (14B), 92,7 (32B) für Qwen2.5-Coder Instruct',
          'Installation: `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` oder `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Das beste Qwen-Modell für Coding ist Qwen3.8-27B auf einer 24-GB-GPU, Qwen2.5-Coder 14B bei 12 GB und Qwen2.5-Coder 7B bei 8 GB.' },
          { type: 'plain-terms', text: 'Wählen Sie das größte Modell, dessen Download in Ihren GPU-Speicher passt und einige GB für den Kontext übrig lässt. Neuere Qwen-Releases sind Allzweckmodelle mit starker Coding-Leistung, die dedizierte Coder-Reihe endet bei Qwen3-Coder-30B-A3B. Testen Sie zwei Kandidaten mit Ihrem eigenen Code.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'Welche Qwen-Modelle auf welche GPU passen',
        content: [
          '<strong>Qwen3.8-27B, Qwen3-Coder-30B-A3B und Qwen2.5-Coder 14B sind die drei Qwen-Modelle, die die meisten Leser vergleichen sollten.</strong> Die Download-Größen stammen aus der Ollama-Bibliothek (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>); für den KV-Cache bei langem Kontext kommen einige GB hinzu.',
          'Qwen3-Coder gehört zu einer anderen Klasse als die 7B/14B/32B-Modelle, die viele Ratgeber nennen: Auf Ollama ist es ein 30B-Mixture-of-Experts-Modell (30,5B gesamt, 3,3B aktiv, laut <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Model Card</a>) dazu Qwen3-Coder-Next (80B, 3B aktiv, 52 GB) und ein 480B-Flaggschiff; kleiner als 30B gibt es nichts.',
          'Neuere allgemeine Qwen-Releases decken inzwischen auch Coding ab: Qwen3.6 35B-A3B (3B aktiv) und Qwen3.8-27B (dicht, Text- und Bildeingabe), beide Apache 2.0. Das <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8-Repository</a> führt kein Qwen3.8-Modell mit höchstens 14B auf; die neuesten kleinen Qwen-Modelle sind die Qwen3.5-Größen von 0,8B bis 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). Das neueste ist Qwen4-35B-A3B (35B gesamt, 3B aktiv, Apache 2.0, Text- und Bildeingabe, 1M-Token-Kontext), dessen offene Gewichte Qwen laut <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen4-Repository</a> am 4. Dezember 2026 veröffentlicht hat; der Ollama-Tag <code>qwen4:35b-a3b</code> ist ein Download von 36–37 GB (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). PromptQuorum hat es nicht getestet.',
        ],
        columns: ['Modell', 'Ollama-Download', 'Kontext', 'Geeignet für'],
        rows: [
            { 'Modell': 'Qwen4-35B-A3B', 'Ollama-Download': '36–37 GB', 'Kontext': '1M', 'Geeignet für': 'Ab 48 GB: neueste MoE, 3B aktiv, von PromptQuorum nicht getestet' },
            { 'Modell': 'Qwen3.8-27B', 'Ollama-Download': '18 GB', 'Kontext': '256K', 'Geeignet für': '24-GB-GPU oder 32-GB-Mac: neu, allgemein' },
            { 'Modell': 'Qwen3.6 35B-A3B', 'Ollama-Download': '23 GB', 'Kontext': '256K', 'Geeignet für': '32 GB Speicher: MoE, 3B aktiv' },
            { 'Modell': 'Qwen3-Coder-30B-A3B', 'Ollama-Download': '19 GB', 'Kontext': '256K', 'Geeignet für': '24-GB-GPU: Coder-MoE' },
            { 'Modell': 'Qwen2.5-Coder 14B', 'Ollama-Download': '9,0 GB', 'Kontext': '32K', 'Geeignet für': '12-GB-GPU (RTX 3060 / 4070)' },
            { 'Modell': 'Qwen2.5-Coder 7B', 'Ollama-Download': '4,7 GB', 'Kontext': '32K', 'Geeignet für': '8-GB-GPU: Autovervollständigung' },
            { 'Modell': 'Qwen3.5 9B', 'Ollama-Download': '6,6–7,6 GB', 'Kontext': '256K', 'Geeignet für': '8-GB-GPU: allgemein + Bild' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'Qwen-Coding-Modell nach VRAM-Stufe wählen',
        content: [
          '<strong>24 GB (RTX 3090, RTX 4090) oder ein Mac mit 32 GB oder mehr (macOS belegt etwa 8 GB):</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>, 18 GB). <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> nennt 16–19 GB Speicher für 4-Bit, lassen Sie also Platz für den Kontext. Wählen Sie Qwen3-Coder-30B-A3B (19 GB), wenn Sie ein auf Code abgestimmtes Modell wollen: Pro Token sind nur 3,3B Parameter aktiv, und die Model Card dokumentiert ein Tool-Calling-Format für Coding-Agenten.',
          '<strong>12–16 GB (RTX 3060 12 GB, RTX 4070):</strong> Qwen2.5-Coder 14B (9,0 GB). Es ist ein Modell von November 2024 mit 32K Kontextfenster auf Ollama, aber weiterhin der neueste dedizierte Qwen-Coder dieser Größe.',
          '<strong>8 GB (RTX 3060 8 GB, RTX 4060):</strong> Qwen2.5-Coder 7B (4,7 GB) für Autovervollständigung und kurze Funktionen. Qwen3.5 9B (6,6–7,6 GB) ist die Alternative, wenn Sie zusätzlich Chat und Bildeingabe wollen.',
          '<strong>48 GB Speicher oder mehr (zum Beispiel ein Mac mit 48 GB; macOS reserviert etwa 8 GB):</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>, 36–37 GB). Pro Token sind nur etwa 3B Parameter aktiv, aber alle 35B Gewichte müssen im Speicher liegen, daher passt es nicht auf eine einzelne 24-GB-Karte. PromptQuorum hat es nicht getestet; Qwens eigene Angaben stehen auf der <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Model Card</a>.',
          '<strong>Ohne GPU:</strong> Ein Modell mit 7B oder weniger im Arbeitsspeicher genügt für gelegentliche Generierung. Die Geschwindigkeit hängt von der Speicherbandbreite ab, testen Sie also, bevor Sie sich für Live-Autovervollständigung darauf verlassen.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'Mehr Parameter bringen bei HumanEval wenig',
        content: [
          '<strong>Bei Qwen2.5-Coder bringt der Sprung von 7B auf 14B 1,2 HumanEval-Punkte und von 14B auf 32B 3,1.</strong> Der <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">technische Bericht zu Qwen2.5-Coder</a> (Tabelle 16, Instruct-Modelle) nennt 88,4, 89,6 und 92,7. HumanEval prüft kurze Funktionen und wird von Spitzenmodellen fast ausgereizt, sagt also wenig über Arbeit über mehrere Dateien aus.',
          'Neuere Qwen-Releases nennen stattdessen agentische Benchmarks. Die <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Model Card von Qwen3.8-27B</a> führt 61,7 bei SWE-bench Pro, 73,0 bei Terminal Bench 2.1 und 90,3 bei LiveCodeBench v6 auf, gegenüber 53,5, 63,4 und 83,9 bei Qwen3.6 27B. Das sind Herstellerangaben, wir haben sie nicht nachgemessen, und sie sind mit den HumanEval-Werten oben nicht vergleichbar.',
          'Kein Qwen-Coder-Modell hat 70B: Qwen2.5-Coder endet bei 32B, und Qwen3-Coder geht von 30B auf 80B (52 GB) und 480B (290 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Qwen-Coding-Modellen',
        faqs: [
          { q: 'Gibt es ein Qwen3-Coder 14B?', a: 'Nein. Qwen3-Coder erscheint als 30B-A3B-Mixture-of-Experts-Modell (30,5B gesamt, 3,3B aktiv), als 80B-A3B-Modell Coder-Next (52 GB) und als 480B-A35B-Flaggschiff. Die Coder-Größen 7B, 14B und 32B gehören zu Qwen2.5-Coder. Der Ollama-Tag des 30B-Modells lautet <code>qwen3-coder:30b</code> (19 GB).' },
          { q: 'Bestes Qwen-Modell für Coding bei 8 GB VRAM?', a: 'Qwen2.5-Coder 7B: 4,7 GB Download mit 88,4 HumanEval im technischen Bericht. <code>ollama pull qwen2.5-coder:7b</code>. Qwen3.5 9B (6,6–7,6 GB) ist ein Allzweckmodell mit Bildeingabe, falls Sie ein Modell für Chat und Code wollen.' },
          { q: 'Bestes Qwen-Coding-Modell bei 12–16 GB VRAM?', a: 'Qwen2.5-Coder 14B: 9,0 GB Download mit 89,6 HumanEval. <code>ollama pull qwen2.5-coder:14b</code>. Einen neueren dedizierten Qwen-Coder dieser Größe haben wir nicht gefunden.' },
          { q: 'Bestes Qwen-Modell für Coding bei 24 GB VRAM?', a: 'Qwen3.8-27B (18 GB, <code>qwen3.8:27b</code>) ist die neueste Option; Qwen3-Coder-30B-A3B (19 GB, <code>qwen3-coder:30b</code>) ist die auf Code abgestimmte Alternative mit nur 3,3B aktiven Parametern. Testen Sie beide an Ihrem eigenen Repository.' },
          { q: 'Lohnt sich Qwen2.5-Coder 32B noch?', a: 'Es sind 20 GB Download mit 32K Kontextfenster auf Ollama und 92,7 HumanEval. Auf einer 24-GB-Karte ist Qwen3.8-27B (18 GB, 256K Kontext) neuer, doch Qwen hat beide nicht direkt verglichen. Testen Sie beide. Behalten Sie das 32B, wenn Ihr Tooling bereits darauf abgestimmt ist.' },
          { q: 'Welches Quantisierungsniveau sollte ich verwenden?', a: 'Q4_K_M ist ein gängiger Standard: etwa ein Drittel der FP16-Dateigröße bei mäßigem Qualitätsverlust. Q8_0 nur, wenn Sie VRAM übrig haben und maximale Genauigkeit wollen.' },
<<<<<<< HEAD
          { q: 'Kann ich diese Modelle mit Cline verwenden?', a: 'Ja. Cline unterstützt Ollama-Backends: Setzen Sie das Modell in den Cline-Einstellungen auf <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> oder die gewählte Größe. Das Cline-Team ist seit dem 16. Dezember 2026 <a href="https://www.replit.com/news/replit-acquires-cline">bei Replit</a>, Cline bleibt Open Source. Continue.dev, eine weitere verbreitete Wahl, wurde <a href="https://thenewstack.io/cursor-acquires-continue-coding/">eingestellt</a> (letzte Version 2.0.0); richten Sie es nicht mehr neu ein.' },
=======
          { q: 'Kann ich diese Modelle mit Cline verwenden?', a: 'Ja. Cline unterstützt Ollama als Anbieter: Setzen Sie das Modell in den Cline-Einstellungen auf <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> oder die gewählte Größe. Continue.dev wird nicht mehr weiterentwickelt.' },
>>>>>>> origin/main
          { q: 'Qwen Coder oder DeepSeek Coder?', a: 'Qwen hat die neueren lokalen Coding-Modelle. Den direkten Vergleich auf einer 12-GB-GPU finden Sie in <a href="/de/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs. DeepSeek Coder</a>.' },
          { q: "Gibt es ein neueres Qwen-Modell als die hier verglichenen?", a: "Ja, Qwen4-35B-A3B. Laut dem <a href=\"https://github.com/QwenLM/Qwen4\">offiziellen Qwen4-Repository</a> hat Qwen die offenen Gewichte am 4. Dezember 2026 veröffentlicht. Die <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">Model Card</a> nennt 35B Parameter mit 3B aktiven, die Lizenz Apache 2.0 und einen nativen Kontext von 1.048.576 Tokens. Das Modell steht in der Tabelle oben. PromptQuorum hat Qwen4-35B-A3B nicht getestet." },
          { q: "Wie viel Speicher braucht Qwen4-35B-A3B?", a: "Der Ollama-Tag <code>qwen4:35b-a3b</code> ist ein Download von 36–37 GB mit 1M-Token-Kontext und passt daher nicht auf eine 24-GB-GPU. Ein Mixture-of-Experts-Modell aktiviert pro Token nur etwa 3B Parameter, alle Gewichte müssen aber trotzdem im Speicher liegen, und bei langem Kontext kommt KV-Cache hinzu. PromptQuorum hat es nicht getestet." },
          { q: "Gibt es ein Qwen4-Coder?", a: "Nein. Qwen hat kein Qwen4-Coder veröffentlicht. Das <a href=\"https://github.com/QwenLM/Qwen4\">Qwen4-Repository</a> und die Qwen-Organisation auf Hugging Face führen nur Qwen4-35B-A3B (plus eine FP8-Variante) auf, ein allgemeines Modell. Der neueste dedizierte Qwen-Coder ist Qwen3-Coder-Next (80B, 3B aktiv, 52 GB auf Ollama); bei 7B und 14B bleibt es Qwen2.5-Coder. PromptQuorum hat Qwen4-35B-A3B nicht getestet." },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Artikel',
        items: [
          '[Qwen Coder vs. DeepSeek Coder](/de/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Läuft Qwen3 auf Ollama?](/de/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[Beste lokale Coding-Modelle](/de/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Meilleur modèle Qwen pour le codage ?',
    seoTitle: 'Meilleur modèle Qwen pour coder (2026) : selon la VRAM',
    metaDescription: 'Meilleur modèle Qwen pour coder : Qwen3.8-27B à 24 Go, Qwen2.5-Coder 14B à 12 Go, 7B à 8 Go. Qwen3-Coder 14B n’existe pas. Tailles, tags Ollama, VRAM.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Développeurs qui choisissent un modèle Qwen pour le codage local',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      fr: {
        question: 'Meilleur modèle Qwen pour le codage ?',
        answer: 'Qwen3.8-27B est le meilleur modèle Qwen pour coder sur un GPU de 24 Go ou un Mac de 32 Go (18 Go à télécharger, Apache 2.0, contexte 256K). À 12 Go, Qwen2.5-Coder 14B (9,0 Go) est le modèle Qwen dédié au code qui convient ; à 8 Go, Qwen2.5-Coder 7B (4,7 Go). Qwen3-Coder 14B n’existe pas : Qwen3-Coder commence à un modèle à mélange d’experts de 30B (19 Go). Ce classement repose sur les benchmarks publiés par Qwen, que nous n’avons pas reproduits.',
        bullets: [
          '24 Go : Qwen3.8-27B (18 Go), ou Qwen3-Coder-30B-A3B (19 Go, 3,3B actifs) pour un modèle orienté code',
          '12 Go : Qwen2.5-Coder 14B (9,0 Go, 89,6 HumanEval)',
          '8 Go : Qwen2.5-Coder 7B (4,7 Go, 88,4 HumanEval)',
          'Qwen3-Coder n’existe pas en 7B, 14B ou 32B : ces tailles appartiennent à Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B (18 Go, Apache 2.0, contexte 256K) est le choix Qwen le plus récent pour les cartes de 24 Go ; Qwen annonce 61,7 sur SWE-bench Pro, contre 53,5 pour Qwen3.6 27B',
          'Qwen4-35B-A3B (Apache 2.0, 3B actifs, contexte de 1M) est le modèle Qwen ouvert le plus récent, mais son téléchargement Ollama de 36–37 Go ne tient pas sur une carte de 24 Go ; PromptQuorum ne l’a pas testé',
          'Qwen3-Coder commence à 30B-A3B (19 Go), puis Coder-Next 80B-A3B (52 Go) et 480B-A35B (290 Go) : il n’y a pas de Qwen3-Coder 7B, 14B ou 32B',
          'Qwen2.5-Coder 14B (9,0 Go) et 7B (4,7 Go) restent les modèles Qwen dédiés au code pour les GPU de 12 Go et 8 Go',
          'HumanEval varie peu selon la taille : 88,4 (7B), 89,6 (14B), 92,7 (32B) pour Qwen2.5-Coder Instruct',
          'Installation : `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` ou `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le meilleur modèle Qwen pour coder est Qwen3.8-27B sur un GPU de 24 Go, Qwen2.5-Coder 14B à 12 Go et Qwen2.5-Coder 7B à 8 Go.' },
          { type: 'plain-terms', text: 'Choisissez le plus grand modèle dont le téléchargement tient dans la mémoire de votre GPU, avec quelques Go de marge pour le contexte. Les versions Qwen récentes sont des modèles généralistes performants en code, tandis que la gamme Coder s’arrête à Qwen3-Coder-30B-A3B. Testez deux candidats sur votre propre code.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'Quels modèles Qwen pour quel GPU',
        content: [
          '<strong>Qwen3.8-27B, Qwen3-Coder-30B-A3B et Qwen2.5-Coder 14B sont les trois modèles Qwen que la plupart des lecteurs devraient comparer.</strong> Les tailles de téléchargement proviennent de la bibliothèque Ollama (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>) ; ajoutez quelques Go pour le cache KV avec un contexte long.',
          'Qwen3-Coder appartient à une autre classe que les modèles 7B/14B/32B cités par beaucoup de guides : sur Ollama, c’est un modèle à mélange d’experts de 30B (30,5B au total, 3,3B actifs, selon sa <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">fiche modèle</a>) plus Qwen3-Coder-Next (80B, 3B actifs, 52 Go) et un modèle phare de 480B, sans rien en dessous de 30B.',
          'Les modèles Qwen généralistes récents couvrent aussi le code : Qwen3.6 35B-A3B (3B actifs) et Qwen3.8-27B (dense, entrée texte et image), tous deux Apache 2.0. Le <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">dépôt Qwen3.8</a> ne liste aucun modèle Qwen3.8 de 14B ou moins ; les plus récents petits modèles Qwen sont les tailles Qwen3.5 de 0,8B à 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). Le plus récent est Qwen4-35B-A3B (35B au total, 3B actifs, Apache 2.0, entrée texte et image, contexte de 1M tokens), dont Qwen a publié les poids ouverts le 4 décembre 2026 selon le <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">dépôt Qwen4</a> ; son tag Ollama <code>qwen4:35b-a3b</code> représente un téléchargement de 36–37 Go (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). PromptQuorum ne l’a pas testé.',
        ],
        columns: ['Modèle', 'Téléchargement Ollama', 'Contexte', 'Idéal pour'],
        rows: [
            { 'Modèle': 'Qwen4-35B-A3B', 'Téléchargement Ollama': '36–37 GB', 'Contexte': '1M', 'Idéal pour': '48 Go ou plus : MoE la plus récente, 3B actifs, non testé par PromptQuorum' },
            { 'Modèle': 'Qwen3.8-27B', 'Téléchargement Ollama': '18 GB', 'Contexte': '256K', 'Idéal pour': 'GPU 24 Go ou Mac 32 Go : récent, généraliste' },
            { 'Modèle': 'Qwen3.6 35B-A3B', 'Téléchargement Ollama': '23 GB', 'Contexte': '256K', 'Idéal pour': '32 Go de mémoire : MoE, 3B actifs' },
            { 'Modèle': 'Qwen3-Coder-30B-A3B', 'Téléchargement Ollama': '19 GB', 'Contexte': '256K', 'Idéal pour': 'GPU 24 Go : MoE orienté code' },
            { 'Modèle': 'Qwen2.5-Coder 14B', 'Téléchargement Ollama': '9,0 GB', 'Contexte': '32K', 'Idéal pour': 'GPU 12 Go (RTX 3060 / 4070)' },
            { 'Modèle': 'Qwen2.5-Coder 7B', 'Téléchargement Ollama': '4,7 GB', 'Contexte': '32K', 'Idéal pour': 'GPU 8 Go : autocomplétion' },
            { 'Modèle': 'Qwen3.5 9B', 'Téléchargement Ollama': '6,6–7,6 GB', 'Contexte': '256K', 'Idéal pour': 'GPU 8 Go : généraliste + image' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'Choisir un modèle Qwen pour coder selon la VRAM',
        content: [
          '<strong>24 Go (RTX 3090, RTX 4090) ou Mac avec 32 Go ou plus (macOS en réserve environ 8 Go) :</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>, 18 Go). <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> indique 16–19 Go de mémoire en 4 bits, prévoyez donc de la place pour le contexte. Choisissez Qwen3-Coder-30B-A3B (19 Go) si vous voulez un modèle orienté code : seuls 3,3B paramètres sont actifs par token, et sa fiche modèle documente un format d’appel d’outils pour les agents de codage.',
          '<strong>12–16 Go (RTX 3060 12 Go, RTX 4070) :</strong> Qwen2.5-Coder 14B (9,0 Go). C’est un modèle de novembre 2024 avec une fenêtre de contexte de 32K sur Ollama, mais c’est toujours le modèle Qwen dédié au code le plus récent à cette taille.',
          '<strong>8 Go (RTX 3060 8 Go, RTX 4060) :</strong> Qwen2.5-Coder 7B (4,7 Go) pour l’autocomplétion et les fonctions courtes. Qwen3.5 9B (6,6–7,6 Go) est l’alternative si vous voulez aussi le chat et l’entrée image.',
          '<strong>48 Go de mémoire ou plus (par exemple un Mac avec 48 Go ; macOS en réserve environ 8 Go) :</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>, 36–37 Go). Seuls environ 3B paramètres sont actifs par token, mais les 35B de poids doivent tous tenir en mémoire : il ne tient donc pas sur une seule carte de 24 Go. PromptQuorum ne l’a pas testé ; les chiffres de Qwen figurent sur sa <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">fiche du modèle</a>.',
          '<strong>Sans GPU :</strong> un modèle de 7B ou moins en RAM convient à une génération occasionnelle. La vitesse dépend de la bande passante mémoire ; testez avant de compter dessus pour l’autocomplétion en direct.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'Plus de paramètres apportent peu sur HumanEval',
        content: [
          '<strong>Pour Qwen2.5-Coder, passer de 7B à 14B ajoute 1,2 point HumanEval et de 14B à 32B 3,1.</strong> Le <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">rapport technique de Qwen2.5-Coder</a> (tableau 16, modèles Instruct) indique 88,4, 89,6 et 92,7. HumanEval teste des fonctions courtes et les meilleurs modèles le saturent presque : il dit peu de chose du travail sur plusieurs fichiers.',
          'Les versions Qwen récentes publient plutôt des benchmarks agentiques. La <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">fiche modèle de Qwen3.8-27B</a> indique 61,7 sur SWE-bench Pro, 73,0 sur Terminal Bench 2.1 et 90,3 sur LiveCodeBench v6, contre 53,5, 63,4 et 83,9 pour Qwen3.6 27B. Ce sont des chiffres du fabricant, nous ne les avons pas reproduits, et ils ne sont pas comparables aux valeurs HumanEval ci-dessus.',
          'Aucun modèle Qwen dédié au code n’existe en 70B : Qwen2.5-Coder s’arrête à 32B, et Qwen3-Coder passe de 30B à 80B (52 Go) puis 480B (290 Go).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les modèles Qwen pour coder',
        faqs: [
          { q: 'Existe-t-il un Qwen3-Coder 14B ?', a: 'Non. Qwen3-Coder est publié en modèle à mélange d’experts 30B-A3B (30,5B au total, 3,3B actifs), en modèle Coder-Next 80B-A3B (52 Go) et en modèle phare 480B-A35B. Les tailles Coder 7B, 14B et 32B appartiennent à Qwen2.5-Coder. Le tag Ollama du modèle 30B est <code>qwen3-coder:30b</code> (19 Go).' },
          { q: 'Meilleur modèle Qwen pour coder à 8 Go de VRAM ?', a: 'Qwen2.5-Coder 7B : 4,7 Go à télécharger, 88,4 HumanEval dans le rapport technique. <code>ollama pull qwen2.5-coder:7b</code>. Qwen3.5 9B (6,6–7,6 Go) est un modèle généraliste avec entrée image si vous voulez un seul modèle pour le chat et le code.' },
          { q: 'Meilleur modèle Qwen pour coder à 12–16 Go de VRAM ?', a: 'Qwen2.5-Coder 14B : 9,0 Go à télécharger, 89,6 HumanEval. <code>ollama pull qwen2.5-coder:14b</code>. Nous n’avons pas trouvé de modèle Qwen dédié au code plus récent à cette taille.' },
          { q: 'Meilleur modèle Qwen pour coder à 24 Go de VRAM ?', a: 'Qwen3.8-27B (18 Go, <code>qwen3.8:27b</code>) est l’option la plus récente ; Qwen3-Coder-30B-A3B (19 Go, <code>qwen3-coder:30b</code>) est l’alternative orientée code avec seulement 3,3B paramètres actifs. Essayez les deux sur votre propre dépôt.' },
          { q: 'Qwen2.5-Coder 32B vaut-il encore la peine ?', a: 'Il pèse 20 Go, offre une fenêtre de 32K sur Ollama et 92,7 HumanEval. Sur une carte de 24 Go, Qwen3.8-27B (18 Go, contexte 256K) est plus récent, mais Qwen ne les a pas comparés directement. Testez les deux. Gardez le 32B si vos outils sont déjà réglés dessus.' },
          { q: 'Quel niveau de quantification utiliser ?', a: 'Q4_K_M est un défaut courant : environ un tiers de la taille du fichier FP16 pour une perte de qualité modérée. N’utilisez Q8_0 que si vous avez de la VRAM en réserve et voulez une précision maximale.' },
<<<<<<< HEAD
          { q: 'Puis-je utiliser ces modèles avec Cline ?', a: 'Oui. Cline prend en charge Ollama : réglez le modèle sur <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> ou la taille choisie dans les paramètres de Cline. L’équipe de Cline a <a href="https://www.replit.com/news/replit-acquires-cline">rejoint Replit</a> le 16 décembre 2026 et Cline reste open source. Continue.dev, autre choix courant, est <a href="https://thenewstack.io/cursor-acquires-continue-coding/">arrêté</a> (dernière version 2.0.0) ; ne démarrez pas une nouvelle installation avec lui.' },
=======
          { q: 'Puis-je utiliser ces modèles avec Cline ?', a: 'Oui. Cline prend en charge Ollama comme fournisseur : réglez le modèle dans les paramètres de Cline sur <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> ou la taille choisie. Continue.dev n’est plus développé.' },
>>>>>>> origin/main
          { q: 'Qwen Coder ou DeepSeek Coder ?', a: 'Qwen propose les modèles de codage locaux les plus récents. Pour la comparaison directe sur un GPU de 12 Go, lisez <a href="/fr/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs DeepSeek Coder</a>.' },
          { q: "Existe-t-il un modèle Qwen plus récent que ceux comparés ici ?", a: "Oui, Qwen4-35B-A3B. Selon le <a href=\"https://github.com/QwenLM/Qwen4\">dépôt officiel Qwen4</a>, Qwen a publié les poids ouverts le 4 décembre 2026. La <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">fiche du modèle</a> indique 35B paramètres dont 3B actifs, une licence Apache 2.0 et un contexte natif de 1 048 576 tokens. Le modèle figure dans le tableau ci-dessus. PromptQuorum n’a pas testé Qwen4-35B-A3B." },
          { q: "De quelle mémoire Qwen4-35B-A3B a-t-il besoin ?", a: "Le tag Ollama <code>qwen4:35b-a3b</code> représente un téléchargement de 36–37 Go avec une fenêtre de contexte de 1M tokens ; il ne tient donc pas sur un GPU de 24 Go. Un modèle à mélange d’experts n’active qu’environ 3B paramètres par token, mais tous les poids doivent rester en mémoire, et un long contexte ajoute du cache KV. PromptQuorum ne l’a pas testé." },
          { q: "Existe-t-il un Qwen4-Coder ?", a: "Non. Qwen n’a pas publié de Qwen4-Coder. Le <a href=\"https://github.com/QwenLM/Qwen4\">dépôt Qwen4</a> et l’organisation Qwen sur Hugging Face ne listent que Qwen4-35B-A3B (et une variante FP8), un modèle généraliste. Le modèle Qwen dédié au code le plus récent est Qwen3-Coder-Next (80B, 3B actifs, 52 Go sur Ollama) ; en 7B et 14B, il s’agit toujours de Qwen2.5-Coder. PromptQuorum n’a pas testé Qwen4-35B-A3B." },
        ],
      },
      relatedReading: {
        title: 'Lectures complémentaires',
        items: [
          '[Qwen Coder vs DeepSeek Coder](/fr/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Peut-on exécuter Qwen3 sur Ollama ?](/fr/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[Meilleurs modèles de codage locaux](/fr/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'コーディングに最適なQwenモデルは？',
    seoTitle: 'Qwen Coder最新2026：おすすめをVRAM別に選ぶ',
    metaDescription: 'Qwen Coderのおすすめ：24 GBはQwen3.8-27B、12 GBはQwen2.5-Coder 14B、8 GBは7B。Qwen3-Coder 14Bは存在しません。OllamaタグとVRAMを整理。',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'ローカルでのコーディング用にQwenモデルを選ぶ開発者',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      ja: {
        question: 'コーディングに最適なQwenモデルは？',
        answer: '24 GBのGPUまたは32 GBのMacならQwen3.8-27Bが最適です（ダウンロード18 GB、Apache 2.0、256Kコンテキスト）。12 GBで収まるコード専用Qwenは Qwen2.5-Coder 14B（9.0 GB）、8 GBならQwen2.5-Coder 7B（4.7 GB）です。Qwen3-Coder 14Bは存在せず、Qwen3-Coderは30Bのエキスパート混合モデル（19 GB）から始まります。このランキングはQwen自身が報告したベンチマークに基づいており、当サイトでは再現していません。',
        bullets: [
          '24 GB：Qwen3.8-27B（18 GB）、またはコード特化のQwen3-Coder-30B-A3B（19 GB、アクティブ3.3B）',
          '12 GB：Qwen2.5-Coder 14B（9.0 GB、HumanEval 89.6）',
          '8 GB：Qwen2.5-Coder 7B（4.7 GB、HumanEval 88.4）',
          'Qwen3-Coderに7B・14B・32Bはありません。これらはQwen2.5-Coderのサイズです',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B（18 GB、Apache 2.0、256Kコンテキスト）は24 GBカード向けの最新のQwenの選択肢で、QwenはSWE-bench Proで61.7（Qwen3.6 27Bは53.5）と報告しています',
          'Qwen4-35B-A3B（Apache 2.0、アクティブ3B、1Mコンテキスト）は最新のオープンQwenモデルですが、Ollamaのダウンロードサイズは36–37 GBで24 GBのカードには収まりません。PromptQuorumはテストしていません',
          'Qwen3-Coderは30B-A3B（19 GB）から始まり、その上にCoder-Next 80B-A3B（52 GB）と480B-A35B（290 GB）があります。Qwen3-Coderの7B・14B・32Bは存在しません',
          '12 GBと8 GBのGPUでは、Qwen2.5-Coder 14B（9.0 GB）と7B（4.7 GB）が引き続きコード専用Qwenです',
          'HumanEvalはサイズによる差が小さく、Qwen2.5-Coder Instructでは88.4（7B）、89.6（14B）、92.7（32B）です',
          'インストール：`ollama pull qwen3.8:27b`、`qwen3-coder:30b`、`qwen2.5-coder:14b`、`qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'コーディング向けの最適なQwenモデルは、24 GB GPUならQwen3.8-27B、12 GBならQwen2.5-Coder 14B、8 GBならQwen2.5-Coder 7Bです。' },
          { type: 'plain-terms', text: 'ダウンロードサイズがGPUメモリに収まり、コンテキスト用に数GBの余裕が残る最大のモデルを選んでください。新しいQwenはコーディングにも強い汎用モデルで、専用のCoderシリーズはQwen3-Coder-30B-A3Bで止まっています。自分のコードで2つの候補を試してください。' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'GPUごとに収まるQwenモデル',
        content: [
          '<strong>多くの読者が比較すべきQwenモデルは、Qwen3.8-27B、Qwen3-Coder-30B-A3B、Qwen2.5-Coder 14Bの3つです。</strong>下表のダウンロードサイズはOllamaライブラリ（<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>、<a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>、<a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>）によるものです。長いコンテキストではKVキャッシュ用に数GBを加えてください。',
          'Qwen3-Coderは、多くのガイドが挙げる7B/14B/32Bとは別クラスです。Ollamaでは30Bのエキスパート混合モデル（合計30.5B、アクティブ3.3B、<a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">モデルカード</a>より）に加え、Qwen3-Coder-Next（80B、アクティブ3B、52 GB）と480Bのフラッグシップがあり、30Bより小さいサイズはありません。',
          '新しい汎用Qwenもコーディングをカバーします。Qwen3.6 35B-A3B（アクティブ3B）とQwen3.8-27B（Dense、テキスト・画像入力）で、どちらもApache 2.0です。<a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8リポジトリ</a>には14B以下のQwen3.8モデルは掲載されていません。最新の小型QwenはQwen3.5の0.8B〜9Bです（<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>）。最新はQwen4-35B-A3B（合計35B、アクティブ3B、Apache 2.0、テキストと画像の入力、1Mトークンのコンテキスト）で、<a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen4リポジトリ</a>によると、Qwenは2026年12月4日にオープンウェイトを公開しました。Ollamaタグ<code>qwen4:35b-a3b</code>のダウンロードサイズは36–37 GBです（<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>）。PromptQuorumはテストしていません。',
        ],
        columns: ['モデル', 'Ollama DLサイズ', 'コンテキスト', '向いている環境'],
        rows: [
            { 'モデル': 'Qwen4-35B-A3B', 'Ollama DLサイズ': '36–37 GB', 'コンテキスト': '1M', '向いている環境': '48 GB以上：最新MoE、3Bアクティブ、PromptQuorum未テスト' },
            { 'モデル': 'Qwen3.8-27B', 'Ollama DLサイズ': '18 GB', 'コンテキスト': '256K', '向いている環境': '24 GB GPUまたは32 GB Mac：最新・汎用' },
            { 'モデル': 'Qwen3.6 35B-A3B', 'Ollama DLサイズ': '23 GB', 'コンテキスト': '256K', '向いている環境': '32 GBメモリ：MoE、3Bアクティブ' },
            { 'モデル': 'Qwen3-Coder-30B-A3B', 'Ollama DLサイズ': '19 GB', 'コンテキスト': '256K', '向いている環境': '24 GB GPU：コード特化MoE' },
            { 'モデル': 'Qwen2.5-Coder 14B', 'Ollama DLサイズ': '9.0 GB', 'コンテキスト': '32K', '向いている環境': '12 GB GPU（RTX 3060/4070）' },
            { 'モデル': 'Qwen2.5-Coder 7B', 'Ollama DLサイズ': '4.7 GB', 'コンテキスト': '32K', '向いている環境': '8 GB GPU：オートコンプリート' },
            { 'モデル': 'Qwen3.5 9B', 'Ollama DLサイズ': '6.6–7.6 GB', 'コンテキスト': '256K', '向いている環境': '8 GB GPU：汎用＋画像' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'VRAM別のQwenコーディングモデルの選び方',
        content: [
          '<strong>24 GB（RTX 3090、RTX 4090）または32 GB以上のMac（macOSが約8 GBを使用）：</strong>Qwen3.8-27B（<code>qwen3.8:27b</code>、18 GB）。<a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a>は4ビットで16〜19 GBのメモリを挙げているため、コンテキスト用の余裕を残してください。コード特化モデルが欲しければQwen3-Coder-30B-A3B（19 GB）を選びます。トークンごとにアクティブなパラメータは3.3Bのみで、モデルカードにはコーディングエージェント向けのツール呼び出し形式が記載されています。',
          '<strong>12〜16 GB（RTX 3060 12 GB、RTX 4070）：</strong>Qwen2.5-Coder 14B（9.0 GB）。2024年11月のモデルでOllamaでは32Kコンテキストですが、このサイズでは最新のコード専用Qwenです。',
          '<strong>8 GB（RTX 3060 8 GB、RTX 4060）：</strong>オートコンプリートや短い関数にはQwen2.5-Coder 7B（4.7 GB）。チャットや画像入力も使いたい場合はQwen3.5 9B（6.6〜7.6 GB）が代替です。',
          '<strong>48 GB以上のメモリ（たとえば48 GBのMac。macOSが約8 GBを確保します）：</strong>Qwen4-35B-A3B（<code>qwen4:35b-a3b</code>、36–37 GB）。トークンごとにアクティブなのは約3Bパラメータだけですが、35B分の重みをすべてメモリに載せる必要があるため、24 GBのカード1枚には収まりません。PromptQuorumはテストしていません。Qwen自身の数値は<a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">モデルカード</a>にあります。',
          '<strong>GPUなし：</strong>7B以下のモデルをシステムRAMで動かせば、時々の生成には使えます。速度はメモリ帯域に左右されるため、リアルタイムの補完に使う前に試してください。',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'HumanEvalではパラメータ増加の効果は小さい',
        content: [
          '<strong>Qwen2.5-Coderでは、7Bから14Bで1.2ポイント、14Bから32Bで3.1ポイントしか上がりません。</strong><a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder技術レポート</a>（表16、Instructモデル）では88.4、89.6、92.7です。HumanEvalは短い関数を測るもので、上位モデルはほぼ飽和しているため、複数ファイルにまたがる作業についてはほとんど分かりません。',
          '新しいQwenはエージェント系ベンチマークを報告しています。<a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8-27Bのモデルカード</a>ではSWE-bench Proが61.7、Terminal Bench 2.1が73.0、LiveCodeBench v6が90.3で、Qwen3.6 27Bはそれぞれ53.5、63.4、83.9です。これらはベンダー報告値で、当サイトでは再現しておらず、上のHumanEvalの数値とは比較できません。',
          '70Bサイズのコード専用Qwenはありません。Qwen2.5-Coderは32Bまでで、Qwen3-Coderは30Bの次が80B（52 GB）、その次が480B（290 GB）です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Qwenコーディングモデルのよくある質問',
        faqs: [
          { q: 'Qwen3-Coder 14Bはありますか？', a: 'ありません。Qwen3-Coderは30B-A3Bのエキスパート混合モデル（合計30.5B、アクティブ3.3B）、80B-A3BのCoder-Nextモデル（52 GB）、480B-A35Bのフラッグシップとして公開されています。Coderの7B・14B・32BはQwen2.5-Coderのサイズです。30BモデルのOllamaタグは<code>qwen3-coder:30b</code>（19 GB）です。' },
          { q: 'VRAM 8 GBで最適なQwenコーディングモデルは？', a: 'Qwen2.5-Coder 7B：ダウンロード4.7 GB、技術レポートのHumanEvalは88.4です。<code>ollama pull qwen2.5-coder:7b</code>。チャットとコードを1つのモデルで済ませたい場合は、画像入力に対応した汎用モデルのQwen3.5 9B（6.6〜7.6 GB）もあります。' },
          { q: 'VRAM 12〜16 GBで最適なQwenコーディングモデルは？', a: 'Qwen2.5-Coder 14B：ダウンロード9.0 GB、HumanEval 89.6です。<code>ollama pull qwen2.5-coder:14b</code>。このサイズでより新しいコード専用Qwenは見つかりませんでした。' },
          { q: 'VRAM 24 GBで最適なQwenコーディングモデルは？', a: 'Qwen3.8-27B（18 GB、<code>qwen3.8:27b</code>）が最新です。コード特化の代替はQwen3-Coder-30B-A3B（19 GB、<code>qwen3-coder:30b</code>）で、アクティブパラメータは3.3Bのみです。自分のリポジトリで両方試してください。' },
          { q: 'Qwen2.5-Coder 32Bは今も使う価値がありますか？', a: 'ダウンロード20 GB、Ollamaでは32Kコンテキスト、HumanEval 92.7です。24 GBカードではQwen3.8-27B（18 GB、256Kコンテキスト）の方が新しいものの、Qwenは両者を直接比較していません。両方試してください。ツールがすでに32Bに合わせてある場合は32Bを使い続けてください。' },
          { q: 'どの量子化レベルを使うべきですか？', a: 'Q4_K_Mが一般的な既定値で、FP16のファイルサイズの約3分の1に収まり、品質低下も小さめです。VRAMに余裕があり最大の精度が欲しい場合のみQ8_0を使います。' },
<<<<<<< HEAD
          { q: 'Clineで使えますか？', a: 'はい。ClineはOllamaバックエンドに対応しています。Clineの設定でモデルを<code>qwen3-coder:30b</code>、<code>qwen2.5-coder:14b</code>、または選んだサイズに設定してください。Clineの開発チームは2026年12月16日に<a href="https://www.replit.com/news/replit-acquires-cline">Replitに加わり</a>、Clineは引き続きオープンソースです。もう一つの定番だったContinue.devは<a href="https://thenewstack.io/cursor-acquires-continue-coding/">開発を終了</a>しており（最終版2.0.0）、新規導入はおすすめしません。' },
=======
          { q: 'これらのモデルはClineで使えますか？', a: 'はい。ClineはプロバイダーとしてOllamaに対応しています。Clineの設定でモデルを<code>qwen3-coder:30b</code>、<code>qwen2.5-coder:14b</code>、または選んだサイズに設定してください。Continue.devは開発が終了しています。' },
>>>>>>> origin/main
          { q: 'Qwen CoderとDeepSeek Coderはどちらが良いですか？', a: 'Qwenの方が新しいローカルコーディングモデルを揃えています。12 GB GPUでの直接比較は<a href="/ja/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder対DeepSeek Coder</a>をご覧ください。' },
          { q: "ここで比較しているモデルより新しいQwenモデルはありますか？", a: "はい、Qwen4-35B-A3Bです。<a href=\"https://github.com/QwenLM/Qwen4\">Qwen4の公式リポジトリ</a>によると、Qwenは2026年12月4日にオープンウェイトを公開しました。<a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">モデルカード</a>には、35Bパラメータ（アクティブ3B）、Apache 2.0ライセンス、ネイティブ1,048,576トークンのコンテキストと記載されています。上の表に掲載しています。PromptQuorumはQwen4-35B-A3Bをテストしていません。" },
          { q: "Qwen4-35B-A3Bにはどれくらいのメモリが必要ですか？", a: "Ollamaタグ<code>qwen4:35b-a3b</code>はダウンロードサイズが36–37 GB、コンテキストは1Mトークンで、24 GBのGPUには収まりません。Mixture-of-Expertsモデルはトークンごとに約3Bパラメータしかアクティブにしませんが、重みはすべてメモリに載せる必要があり、長いコンテキストではKVキャッシュがさらに加わります。PromptQuorumはテストしていません。" },
          { q: "Qwen4-Coderはありますか？", a: "ありません。QwenはQwen4-Coderを公開していません。<a href=\"https://github.com/QwenLM/Qwen4\">Qwen4リポジトリ</a>とHugging FaceのQwen組織に掲載されているのは、汎用モデルのQwen4-35B-A3B（とFP8版）だけです。コード専用の最新QwenはQwen3-Coder-Next（80B、アクティブ3B、Ollamaで52 GB）で、7Bと14BではQwen2.5-Coderのままです。PromptQuorumはQwen4-35B-A3Bをテストしていません。" },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[Qwen Coder対DeepSeek Coder](/ja/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Qwen3はOllamaで動かせる？](/ja/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[ローカルコーディングモデルのおすすめ](/ja/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '编程最佳Qwen模型是哪个？',
    seoTitle: '编程最佳Qwen模型（2026）：按显存选择',
    metaDescription: '编程最佳Qwen模型：24 GB选Qwen3.8-27B，12 GB选Qwen2.5-Coder 14B，8 GB选7B。不存在Qwen3-Coder 14B。尺寸、Ollama标签与显存对照。',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: '为本地编程选择Qwen模型的开发者',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      zh: {
        question: '编程最佳Qwen模型是哪个？',
        answer: '在24 GB显存的GPU或32 GB内存的Mac上，Qwen3.8-27B是编程的最佳Qwen模型（下载18 GB，Apache 2.0，256K上下文）。12 GB显存可用的专用Qwen编程模型是Qwen2.5-Coder 14B（9.0 GB），8 GB则选Qwen2.5-Coder 7B（4.7 GB）。不存在Qwen3-Coder 14B：Qwen3-Coder从30B混合专家模型（19 GB）起步。该排名基于Qwen自己报告的基准成绩，我们未复现。',
        bullets: [
          '24 GB：Qwen3.8-27B（18 GB），或面向代码的Qwen3-Coder-30B-A3B（19 GB，激活参数3.3B）',
          '12 GB：Qwen2.5-Coder 14B（9.0 GB，HumanEval 89.6）',
          '8 GB：Qwen2.5-Coder 7B（4.7 GB，HumanEval 88.4）',
          'Qwen3-Coder没有7B、14B或32B：这些尺寸属于Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B（18 GB，Apache 2.0，256K上下文）是适合24 GB显卡的最新Qwen选择；Qwen报告其SWE-bench Pro为61.7，Qwen3.6 27B为53.5',
          'Qwen4-35B-A3B（Apache 2.0，激活3B，1M上下文）是最新的开源Qwen模型，但其36–37 GB的Ollama下载放不进24 GB显卡；PromptQuorum未测试该模型',
          'Qwen3-Coder从30B-A3B（19 GB）起步，之后是Coder-Next 80B-A3B（52 GB）和480B-A35B（290 GB）：不存在Qwen3-Coder 7B、14B或32B',
          '对于12 GB和8 GB显存的GPU，Qwen2.5-Coder 14B（9.0 GB）和7B（4.7 GB）仍是专用的Qwen编程模型',
          'HumanEval随尺寸变化很小：Qwen2.5-Coder Instruct的7B为88.4，14B为89.6，32B为92.7',
          '安装：`ollama pull qwen3.8:27b`、`qwen3-coder:30b`、`qwen2.5-coder:14b` 或 `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '编程最佳Qwen模型：24 GB显存的GPU选Qwen3.8-27B，12 GB选Qwen2.5-Coder 14B，8 GB选Qwen2.5-Coder 7B。' },
          { type: 'plain-terms', text: '选择下载大小能放进GPU显存、并为上下文留出几GB余量的最大模型。较新的Qwen是编程能力很强的通用模型，而专用Coder系列止步于Qwen3-Coder-30B-A3B。请用自己的代码测试两个候选模型。' },
        ],
      },
      body1: {
        id: 'sizes',
        title: '哪些Qwen模型适合哪种GPU',
        content: [
          '<strong>大多数读者应当比较的三个Qwen模型是Qwen3.8-27B、Qwen3-Coder-30B-A3B和Qwen2.5-Coder 14B。</strong>下表的下载大小来自Ollama库（<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>、<a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>、<a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>）；长上下文时还需为KV缓存多留几GB。',
          'Qwen3-Coder与许多指南列出的7B/14B/32B不是同一类：在Ollama上它是30B混合专家模型（总计30.5B，激活3.3B，见其<a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">模型卡</a>）以及Qwen3-Coder-Next（80B，激活3B，52 GB）和480B旗舰模型，没有小于30B的尺寸。',
          '较新的通用Qwen版本同样覆盖编程：Qwen3.6 35B-A3B（激活3B）和Qwen3.8-27B（稠密，支持文本和图像输入），均为Apache 2.0。<a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8仓库</a>没有列出14B及以下的Qwen3.8模型；最新的小型Qwen模型是Qwen3.5的0.8B至9B（<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>）。最新的是Qwen4-35B-A3B（总参数35B，激活3B，Apache 2.0，支持文本和图像输入，1M token上下文）。据<a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen4仓库</a>，Qwen于2026年12月4日发布了其开放权重；Ollama标签<code>qwen4:35b-a3b</code>的下载大小为36–37 GB（<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>）。PromptQuorum未测试该模型。',
        ],
        columns: ['模型', 'Ollama下载大小', '上下文', '适用环境'],
        rows: [
            { '模型': 'Qwen4-35B-A3B', 'Ollama下载大小': '36–37 GB', '上下文': '1M', '适用环境': '48 GB及以上：最新MoE，激活3B，PromptQuorum未测试' },
            { '模型': 'Qwen3.8-27B', 'Ollama下载大小': '18 GB', '上下文': '256K', '适用环境': '24 GB GPU或32 GB Mac：最新、通用' },
            { '模型': 'Qwen3.6 35B-A3B', 'Ollama下载大小': '23 GB', '上下文': '256K', '适用环境': '32 GB内存：MoE，激活3B' },
            { '模型': 'Qwen3-Coder-30B-A3B', 'Ollama下载大小': '19 GB', '上下文': '256K', '适用环境': '24 GB GPU：面向代码的MoE' },
            { '模型': 'Qwen2.5-Coder 14B', 'Ollama下载大小': '9.0 GB', '上下文': '32K', '适用环境': '12 GB GPU（RTX 3060 / 4070）' },
            { '模型': 'Qwen2.5-Coder 7B', 'Ollama下载大小': '4.7 GB', '上下文': '32K', '适用环境': '8 GB GPU：代码补全' },
            { '模型': 'Qwen3.5 9B', 'Ollama下载大小': '6.6–7.6 GB', '上下文': '256K', '适用环境': '8 GB GPU：通用＋图像' },
        ],
      },
      body2: {
        id: 'verdict',
        title: '按显存档位选择Qwen编程模型',
        content: [
          '<strong>24 GB（RTX 3090、RTX 4090）或32 GB及以上的Mac（macOS约占用8 GB）：</strong>Qwen3.8-27B（<code>qwen3.8:27b</code>，18 GB）。<a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a>给出4位量化需要16–19 GB内存，请为上下文留出空间。如果想要面向代码的模型，选Qwen3-Coder-30B-A3B（19 GB）：每个token只激活3.3B参数，其模型卡记录了面向编程智能体的工具调用格式。',
          '<strong>12–16 GB（RTX 3060 12 GB、RTX 4070）：</strong>Qwen2.5-Coder 14B（9.0 GB）。它是2024年11月的模型，在Ollama上上下文为32K，但仍是该尺寸下最新的专用Qwen编程模型。',
          '<strong>8 GB（RTX 3060 8 GB、RTX 4060）：</strong>用Qwen2.5-Coder 7B（4.7 GB）做代码补全和短函数。若还想要聊天和图像输入，可选Qwen3.5 9B（6.6–7.6 GB）。',
          '<strong>48 GB及以上的内存（例如48 GB的Mac；macOS约占用8 GB）：</strong>Qwen4-35B-A3B（<code>qwen4:35b-a3b</code>，36–37 GB）。每个token只激活约3B参数，但35B的全部权重都必须放入内存，因此单张24 GB显卡放不下。PromptQuorum未测试该模型；Qwen自己公布的数据见其<a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">模型卡</a>。',
          '<strong>无GPU：</strong>在系统内存中运行7B或更小的模型，适合偶尔生成。速度取决于内存带宽，用于实时补全之前请先测试。',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: '在HumanEval上，更多参数带来的提升很小',
        content: [
          '<strong>对Qwen2.5-Coder而言，从7B到14B只增加1.2个HumanEval点，从14B到32B增加3.1个点。</strong><a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder技术报告</a>（表16，Instruct模型）给出88.4、89.6和92.7。HumanEval测试的是短函数，顶级模型已接近饱和，因此无法说明多文件任务的表现。',
          '较新的Qwen版本改为报告智能体类基准。<a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8-27B模型卡</a>给出SWE-bench Pro为61.7、Terminal Bench 2.1为73.0、LiveCodeBench v6为90.3，而Qwen3.6 27B分别为53.5、63.4和83.9。这些是厂商自报数据，我们未复现，也不能与上面的HumanEval数值比较。',
          '没有70B尺寸的Qwen编程模型：Qwen2.5-Coder止于32B，Qwen3-Coder则从30B到80B（52 GB），再到480B（290 GB）。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于Qwen编程模型的快速解答',
        faqs: [
          { q: '有Qwen3-Coder 14B吗？', a: '没有。Qwen3-Coder以30B-A3B混合专家模型（总计30.5B，激活3.3B）、80B-A3B的Coder-Next模型（52 GB）和480B-A35B旗舰模型发布。Coder的7B、14B和32B尺寸属于Qwen2.5-Coder。30B模型的Ollama标签是<code>qwen3-coder:30b</code>（19 GB）。' },
          { q: '8 GB显存下编程最佳的Qwen模型？', a: 'Qwen2.5-Coder 7B：下载4.7 GB，技术报告中HumanEval为88.4。<code>ollama pull qwen2.5-coder:7b</code>。若想用一个模型同时处理聊天和代码，Qwen3.5 9B（6.6–7.6 GB）是支持图像输入的通用模型。' },
          { q: '12–16 GB显存下编程最佳的Qwen模型？', a: 'Qwen2.5-Coder 14B：下载9.0 GB，HumanEval 89.6。<code>ollama pull qwen2.5-coder:14b</code>。我们没有找到该尺寸下更新的专用Qwen编程模型。' },
          { q: '24 GB显存下编程最佳的Qwen模型？', a: 'Qwen3.8-27B（18 GB，<code>qwen3.8:27b</code>）是最新选项；Qwen3-Coder-30B-A3B（19 GB，<code>qwen3-coder:30b</code>）是面向代码的替代方案，仅激活3.3B参数。请在自己的仓库上两个都试一试。' },
          { q: 'Qwen2.5-Coder 32B还值得运行吗？', a: '它下载20 GB，在Ollama上上下文为32K，HumanEval为92.7。在24 GB显卡上，Qwen3.8-27B（18 GB，256K上下文）更新，但Qwen没有对两者做直接对比。请两个都测试。如果你的工具链已针对32B调优，可继续使用32B。' },
          { q: '应该使用哪种量化级别？', a: 'Q4_K_M是常用默认值：文件约为FP16的三分之一，质量损失较小。只有显存充裕且追求最高精度时才用Q8_0。' },
<<<<<<< HEAD
          { q: '可以在Cline中使用这些模型吗？', a: '可以。Cline支持Ollama后端：在Cline设置中将模型设为<code>qwen3-coder:30b</code>、<code>qwen2.5-coder:14b</code>或你选择的尺寸。Cline团队已于2026年12月16日<a href="https://www.replit.com/news/replit-acquires-cline">加入Replit</a>，Cline仍保持开源。另一款常用工具Continue.dev已<a href="https://thenewstack.io/cursor-acquires-continue-coding/">停止开发</a>（最终版本2.0.0），不建议用它做新的配置。' },
=======
          { q: '可以在 Cline 中使用这些模型吗？', a: '可以。Cline 支持将 Ollama 作为提供方：在 Cline 设置中将模型设为<code>qwen3-coder:30b</code>、<code>qwen2.5-coder:14b</code>或你选择的尺寸。Continue.dev 已停止开发。' },
>>>>>>> origin/main
          { q: '选Qwen Coder还是DeepSeek Coder？', a: 'Qwen拥有更新的本地编程模型。12 GB GPU上的直接对比请阅读<a href="/zh/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder与DeepSeek Coder对比</a>。' },
          { q: "有没有比这里对比的更新的 Qwen 模型？", a: "有，即Qwen4-35B-A3B。据<a href=\"https://github.com/QwenLM/Qwen4\">Qwen4官方仓库</a>，Qwen于2026年12月4日发布了其开放权重。<a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">模型卡</a>列出35B参数（激活3B）、Apache 2.0许可证和1,048,576 token的原生上下文。该模型已列入上方表格。PromptQuorum未测试Qwen4-35B-A3B。" },
          { q: "Qwen4-35B-A3B需要多少内存？", a: "Ollama标签<code>qwen4:35b-a3b</code>的下载大小为36–37 GB，上下文窗口为1M token，因此放不进24 GB显卡。混合专家模型每个token只激活约3B参数，但全部权重仍须放入内存，长上下文还会额外增加KV缓存。PromptQuorum未测试该模型。" },
          { q: "有Qwen4-Coder吗？", a: "没有。Qwen尚未发布Qwen4-Coder。<a href=\"https://github.com/QwenLM/Qwen4\">Qwen4仓库</a>和Hugging Face上的Qwen组织只列出了通用模型Qwen4-35B-A3B（以及FP8版本）。最新的专用Qwen编程模型是Qwen3-Coder-Next（80B，激活3B，Ollama上52 GB）；7B和14B规格仍是Qwen2.5-Coder。PromptQuorum尚未测试Qwen4-35B-A3B。" },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[Qwen Coder与DeepSeek Coder对比](/zh/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[能在Ollama上运行Qwen3吗？](/zh/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[最佳本地编程模型](/zh/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '¿Cuál es el mejor modelo Qwen para programar?',
    seoTitle: '¿Cuál es el mejor modelo Qwen para programar? (2026)',
    metaDescription: 'Qwen3.8-27B con 24 GB, Qwen2.5-Coder 14B con 12 GB, 7B con 8 GB: elige la versión de Qwen según tu VRAM. No existe Qwen3-Coder 14B. Con tags de Ollama.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que eligen un modelo Qwen para programar en local',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor modelo Qwen para programar?',
        answer: 'Qwen3.8-27B es el mejor modelo Qwen para programar en una GPU de 24 GB o un Mac de 32 GB (descarga de 18 GB, Apache 2.0, contexto de 256K). Con 12 GB, Qwen2.5-Coder 14B (9,0 GB) es el Qwen dedicado a código que cabe; con 8 GB, Qwen2.5-Coder 7B (4,7 GB). No existe Qwen3-Coder 14B: Qwen3-Coder empieza en un modelo de mezcla de expertos de 30B (19 GB). Esta clasificación se basa en los benchmarks que publica Qwen, que no hemos reproducido.',
        bullets: [
          '24 GB: Qwen3.8-27B (18 GB), o Qwen3-Coder-30B-A3B (19 GB, 3,3B activos) como modelo orientado a código',
          '12 GB: Qwen2.5-Coder 14B (9,0 GB, 89,6 HumanEval)',
          '8 GB: Qwen2.5-Coder 7B (4,7 GB, 88,4 HumanEval)',
          'Qwen3-Coder no tiene tamaños 7B, 14B ni 32B: esos pertenecen a Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B (18 GB, Apache 2.0, contexto de 256K) es la opción Qwen más reciente para tarjetas de 24 GB; Qwen indica 61,7 en SWE-bench Pro, frente a 53,5 de Qwen3.6 27B',
          'Qwen4-35B-A3B (Apache 2.0, 3B activos, contexto de 1M) es el modelo Qwen abierto más reciente, pero su descarga de 36–37 GB en Ollama no cabe en una tarjeta de 24 GB; PromptQuorum no lo ha probado',
          'Qwen3-Coder empieza en 30B-A3B (19 GB) y sigue con Coder-Next 80B-A3B (52 GB) y 480B-A35B (290 GB): no hay Qwen3-Coder 7B, 14B ni 32B',
          'Qwen2.5-Coder 14B (9,0 GB) y 7B (4,7 GB) siguen siendo los Qwen dedicados a código para GPU de 12 GB y 8 GB',
          'HumanEval apenas varía con el tamaño: 88,4 (7B), 89,6 (14B), 92,7 (32B) en Qwen2.5-Coder Instruct',
          'Instalación: `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` o `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'El mejor modelo Qwen para programar es Qwen3.8-27B en una GPU de 24 GB, Qwen2.5-Coder 14B con 12 GB y Qwen2.5-Coder 7B con 8 GB.' },
          { type: 'plain-terms', text: 'Elige el modelo más grande cuya descarga quepa en la memoria de tu GPU y deje unos GB libres para el contexto. Las versiones recientes de Qwen son modelos generales muy buenos en código, mientras que la línea Coder termina en Qwen3-Coder-30B-A3B. Prueba dos candidatos con tu propio código.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'Qué modelos Qwen caben en qué GPU',
        content: [
          '<strong>Qwen3.8-27B, Qwen3-Coder-30B-A3B y Qwen2.5-Coder 14B son los tres modelos Qwen que la mayoría de lectores debería comparar.</strong> Los tamaños de descarga proceden de la biblioteca de Ollama (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>); suma unos GB para la caché KV con contexto largo.',
          'Qwen3-Coder es de otra clase que los modelos 7B/14B/32B que citan muchas guías: en Ollama es un modelo de mezcla de expertos de 30B (30,5B en total, 3,3B activos, según su <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">ficha del modelo</a>) más Qwen3-Coder-Next (80B, 3B activos, 52 GB) y un modelo insignia de 480B, sin nada por debajo de 30B.',
          'Las versiones generales recientes de Qwen también cubren código: Qwen3.6 35B-A3B (3B activos) y Qwen3.8-27B (denso, entrada de texto e imagen), ambos Apache 2.0. El <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">repositorio de Qwen3.8</a> no lista ningún modelo Qwen3.8 de 14B o menos; los modelos Qwen pequeños más recientes son los tamaños de Qwen3.5, de 0,8B a 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). El más reciente es Qwen4-35B-A3B (35B en total, 3B activos, Apache 2.0, entrada de texto e imagen, contexto de 1M de tokens), cuyos pesos abiertos Qwen publicó el 4 de diciembre de 2026 según el <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">repositorio de Qwen4</a>; su tag de Ollama <code>qwen4:35b-a3b</code> es una descarga de 36–37 GB (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). PromptQuorum no lo ha probado.',
        ],
        columns: ['Modelo', 'Descarga Ollama', 'Contexto', 'Ideal para'],
        rows: [
            { 'Modelo': 'Qwen4-35B-A3B', 'Descarga Ollama': '36–37 GB', 'Contexto': '1M', 'Ideal para': '48 GB o más: MoE más reciente, 3B activos, sin probar en PromptQuorum' },
            { 'Modelo': 'Qwen3.8-27B', 'Descarga Ollama': '18 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 24 GB o Mac de 32 GB: reciente, general' },
            { 'Modelo': 'Qwen3.6 35B-A3B', 'Descarga Ollama': '23 GB', 'Contexto': '256K', 'Ideal para': '32 GB de memoria: MoE, 3B activos' },
            { 'Modelo': 'Qwen3-Coder-30B-A3B', 'Descarga Ollama': '19 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 24 GB: MoE para código' },
            { 'Modelo': 'Qwen2.5-Coder 14B', 'Descarga Ollama': '9,0 GB', 'Contexto': '32K', 'Ideal para': 'GPU de 12 GB (RTX 3060 / 4070)' },
            { 'Modelo': 'Qwen2.5-Coder 7B', 'Descarga Ollama': '4,7 GB', 'Contexto': '32K', 'Ideal para': 'GPU de 8 GB: autocompletado' },
            { 'Modelo': 'Qwen3.5 9B', 'Descarga Ollama': '6,6–7,6 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 8 GB: general + imagen' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'Elige un modelo Qwen para programar según la VRAM',
        content: [
          '<strong>24 GB (RTX 3090, RTX 4090) o Mac con 32 GB o más (macOS reserva unos 8 GB):</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>, 18 GB). <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> indica 16–19 GB de memoria en 4 bits, así que deja espacio para el contexto. Elige Qwen3-Coder-30B-A3B (19 GB) si quieres un modelo orientado a código: solo 3,3B parámetros están activos por token y su ficha documenta un formato de llamada a herramientas para agentes de programación.',
          '<strong>12–16 GB (RTX 3060 12 GB, RTX 4070):</strong> Qwen2.5-Coder 14B (9,0 GB). Es un modelo de noviembre de 2024 con ventana de contexto de 32K en Ollama, pero sigue siendo el Qwen dedicado a código más reciente de este tamaño.',
          '<strong>8 GB (RTX 3060 8 GB, RTX 4060):</strong> Qwen2.5-Coder 7B (4,7 GB) para autocompletado y funciones cortas. Qwen3.5 9B (6,6–7,6 GB) es la alternativa si también quieres chat y entrada de imagen.',
          '<strong>48 GB de memoria o más (por ejemplo, un Mac con 48 GB; macOS reserva unos 8 GB):</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>, 36–37 GB). Solo unos 3B parámetros están activos por token, pero los 35B de pesos deben caber en memoria, así que no entra en una sola tarjeta de 24 GB. PromptQuorum no lo ha probado; las cifras de Qwen están en su <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">model card</a>.',
          '<strong>Sin GPU:</strong> un modelo de 7B o menos en la RAM sirve para generación ocasional. La velocidad depende del ancho de banda de memoria, así que pruébalo antes de usarlo para autocompletado en vivo.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'Más parámetros aportan poco en HumanEval',
        content: [
          '<strong>En Qwen2.5-Coder, pasar de 7B a 14B suma 1,2 puntos de HumanEval y de 14B a 32B suma 3,1.</strong> El <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">informe técnico de Qwen2.5-Coder</a> (tabla 16, modelos Instruct) indica 88,4, 89,6 y 92,7. HumanEval mide funciones cortas y los mejores modelos casi lo saturan, así que dice poco del trabajo con varios archivos.',
          'Las versiones recientes de Qwen publican benchmarks agénticos. La <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">ficha de Qwen3.8-27B</a> indica 61,7 en SWE-bench Pro, 73,0 en Terminal Bench 2.1 y 90,3 en LiveCodeBench v6, frente a 53,5, 63,4 y 83,9 de Qwen3.6 27B. Son cifras del fabricante, no las hemos reproducido y no son comparables con los valores de HumanEval de arriba.',
          'Ningún modelo Qwen para código tiene 70B: Qwen2.5-Coder termina en 32B y Qwen3-Coder pasa de 30B a 80B (52 GB) y 480B (290 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre los modelos Qwen para programar',
        faqs: [
          { q: '¿Existe Qwen3-Coder 14B?', a: 'No. Qwen3-Coder se publica como modelo de mezcla de expertos 30B-A3B (30,5B en total, 3,3B activos), como modelo Coder-Next 80B-A3B (52 GB) y como modelo insignia 480B-A35B. Los tamaños Coder 7B, 14B y 32B pertenecen a Qwen2.5-Coder. El tag de Ollama del modelo de 30B es <code>qwen3-coder:30b</code> (19 GB).' },
          { q: '¿Mejor modelo Qwen para programar con 8 GB de VRAM?', a: 'Qwen2.5-Coder 7B: descarga de 4,7 GB y 88,4 HumanEval en el informe técnico. <code>ollama pull qwen2.5-coder:7b</code>. Qwen3.5 9B (6,6–7,6 GB) es un modelo general con entrada de imagen si quieres un solo modelo para chat y código.' },
          { q: '¿Mejor modelo Qwen para programar con 12–16 GB de VRAM?', a: 'Qwen2.5-Coder 14B: descarga de 9,0 GB y 89,6 HumanEval. <code>ollama pull qwen2.5-coder:14b</code>. No hemos encontrado un Qwen dedicado a código más reciente de este tamaño.' },
          { q: '¿Mejor modelo Qwen para programar con 24 GB de VRAM?', a: 'Qwen3.8-27B (18 GB, <code>qwen3.8:27b</code>) es la opción más reciente; Qwen3-Coder-30B-A3B (19 GB, <code>qwen3-coder:30b</code>) es la alternativa orientada a código con solo 3,3B parámetros activos. Prueba ambos en tu propio repositorio.' },
          { q: '¿Sigue valiendo la pena Qwen2.5-Coder 32B?', a: 'Son 20 GB de descarga, ventana de 32K en Ollama y 92,7 HumanEval. En una tarjeta de 24 GB, Qwen3.8-27B (18 GB, contexto de 256K) es más reciente, pero Qwen no los ha comparado directamente. Prueba ambos. Conserva el 32B si tus herramientas ya están ajustadas a él.' },
          { q: '¿Qué nivel de cuantización debo usar?', a: 'Q4_K_M es un valor por defecto habitual: alrededor de un tercio del tamaño del archivo FP16 con una pérdida de calidad moderada. Usa Q8_0 solo si te sobra VRAM y quieres la máxima precisión.' },
<<<<<<< HEAD
          { q: '¿Puedo usar estos modelos con Cline?', a: 'Sí. Cline admite backends de Ollama: configura el modelo como <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> o el tamaño elegido en los ajustes de Cline. El equipo de Cline <a href="https://www.replit.com/news/replit-acquires-cline">se unió a Replit</a> el 16 de diciembre de 2026 y Cline sigue siendo código abierto. Continue.dev, otra opción habitual, está <a href="https://thenewstack.io/cursor-acquires-continue-coding/">descontinuado</a> (versión final 2.0.0); no empieces una instalación nueva con él.' },
=======
          { q: '¿Puedo usar estos modelos con Cline?', a: 'Sí. Cline admite Ollama como proveedor: configura el modelo en los ajustes de Cline como <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> o el tamaño elegido. Continue.dev ya no se desarrolla.' },
>>>>>>> origin/main
          { q: '¿Qwen Coder o DeepSeek Coder?', a: 'Qwen tiene los modelos de programación locales más recientes. Para la comparación directa en una GPU de 12 GB, lee <a href="/es/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs DeepSeek Coder</a>.' },
          { q: "¿Hay un modelo Qwen más reciente que los comparados aquí?", a: "Sí, Qwen4-35B-A3B. Según el <a href=\"https://github.com/QwenLM/Qwen4\">repositorio oficial de Qwen4</a>, Qwen publicó los pesos abiertos el 4 de diciembre de 2026. La <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">model card</a> indica 35B parámetros con 3B activos, licencia Apache 2.0 y un contexto nativo de 1.048.576 tokens. Está incluido en la tabla de arriba. PromptQuorum no ha probado Qwen4-35B-A3B." },
          { q: "¿Cuánta memoria necesita Qwen4-35B-A3B?", a: "El tag de Ollama <code>qwen4:35b-a3b</code> es una descarga de 36–37 GB con una ventana de contexto de 1M de tokens, así que no cabe en una GPU de 24 GB. Un modelo de mezcla de expertos activa solo unos 3B parámetros por token, pero todos los pesos deben seguir en memoria, y un contexto largo añade caché KV. PromptQuorum no lo ha probado." },
          { q: "¿Existe Qwen4-Coder?", a: "No. Qwen no ha publicado un Qwen4-Coder. El <a href=\"https://github.com/QwenLM/Qwen4\">repositorio de Qwen4</a> y la organización Qwen en Hugging Face solo listan Qwen4-35B-A3B (más una variante FP8), un modelo general. El modelo Qwen dedicado a código más reciente es Qwen3-Coder-Next (80B, 3B activos, 52 GB en Ollama); en 7B y 14B sigue siendo Qwen2.5-Coder. PromptQuorum no ha probado Qwen4-35B-A3B." },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Qwen Coder vs DeepSeek Coder](/es/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[¿Se puede ejecutar Qwen3 en Ollama?](/es/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[Mejores modelos de programación locales](/es/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Qual é o melhor modelo Qwen para programar?',
    seoTitle: 'Melhor modelo Qwen para programar (2026): por VRAM',
    metaDescription: 'Melhor modelo Qwen para programar: Qwen3.8-27B com 24 GB, Qwen2.5-Coder 14B com 12 GB, 7B com 8 GB. Não existe Qwen3-Coder 14B. Tamanhos, tags do Ollama, VRAM.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que escolhem um modelo Qwen para programar localmente',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor modelo Qwen para programar?',
        answer: 'O Qwen3.8-27B é o melhor modelo Qwen para programar em uma GPU de 24 GB ou Mac de 32 GB (download de 18 GB, Apache 2.0, contexto de 256K). Com 12 GB, o Qwen2.5-Coder 14B (9,0 GB) é o Qwen dedicado a código que cabe; com 8 GB, o Qwen2.5-Coder 7B (4,7 GB). Não existe Qwen3-Coder 14B: o Qwen3-Coder começa em um modelo de mistura de especialistas de 30B (19 GB). Este ranking se baseia nos benchmarks divulgados pela Qwen, que não reproduzimos.',
        bullets: [
          '24 GB: Qwen3.8-27B (18 GB) ou Qwen3-Coder-30B-A3B (19 GB, 3,3B ativos) como modelo voltado a código',
          '12 GB: Qwen2.5-Coder 14B (9,0 GB, 89,6 HumanEval)',
          '8 GB: Qwen2.5-Coder 7B (4,7 GB, 88,4 HumanEval)',
          'O Qwen3-Coder não tem tamanhos 7B, 14B ou 32B: eles pertencem ao Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Qwen3.8-27B (18 GB, Apache 2.0, contexto de 256K) é a escolha Qwen mais recente para placas de 24 GB; a Qwen informa 61,7 no SWE-bench Pro, contra 53,5 do Qwen3.6 27B',
          'O Qwen4-35B-A3B (Apache 2.0, 3B ativos, contexto de 1M) é o modelo Qwen aberto mais recente, mas o download de 36–37 GB no Ollama não cabe em uma placa de 24 GB; o PromptQuorum não o testou',
          'O Qwen3-Coder começa em 30B-A3B (19 GB) e segue com o Coder-Next 80B-A3B (52 GB) e o 480B-A35B (290 GB): não há Qwen3-Coder 7B, 14B ou 32B',
          'Qwen2.5-Coder 14B (9,0 GB) e 7B (4,7 GB) continuam sendo os Qwen dedicados a código para GPUs de 12 GB e 8 GB',
          'O HumanEval varia pouco com o tamanho: 88,4 (7B), 89,6 (14B), 92,7 (32B) no Qwen2.5-Coder Instruct',
          'Instalação: `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` ou `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'O melhor modelo Qwen para programar é o Qwen3.8-27B em uma GPU de 24 GB, o Qwen2.5-Coder 14B com 12 GB e o Qwen2.5-Coder 7B com 8 GB.' },
          { type: 'plain-terms', text: 'Escolha o maior modelo cujo download caiba na memória da sua GPU, deixando alguns GB livres para o contexto. As versões recentes do Qwen são modelos gerais muito bons em código, enquanto a linha Coder termina no Qwen3-Coder-30B-A3B. Teste dois candidatos com o seu próprio código.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'Quais modelos Qwen cabem em qual GPU',
        content: [
          '<strong>Qwen3.8-27B, Qwen3-Coder-30B-A3B e Qwen2.5-Coder 14B são os três modelos Qwen que a maioria dos leitores deve comparar.</strong> Os tamanhos de download vêm da biblioteca do Ollama (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>); some alguns GB para o cache KV com contexto longo.',
          'O Qwen3-Coder é de outra classe que os modelos 7B/14B/32B citados em muitos guias: no Ollama, é um modelo de mistura de especialistas de 30B (30,5B no total, 3,3B ativos, segundo a <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">ficha do modelo</a>) mais o Qwen3-Coder-Next (80B, 3B ativos, 52 GB) e um modelo principal de 480B, sem nada abaixo de 30B.',
          'As versões gerais recentes do Qwen também cobrem código: Qwen3.6 35B-A3B (3B ativos) e Qwen3.8-27B (denso, entrada de texto e imagem), ambos Apache 2.0. O <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">repositório do Qwen3.8</a> não lista nenhum modelo Qwen3.8 de 14B ou menos; os menores modelos Qwen mais recentes são os tamanhos do Qwen3.5, de 0,8B a 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). O mais recente é o Qwen4-35B-A3B (35B no total, 3B ativos, Apache 2.0, entrada de texto e imagem, contexto de 1M de tokens), cujos pesos abertos a Qwen publicou em 4 de dezembro de 2026, segundo o <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">repositório do Qwen4</a>; a tag do Ollama <code>qwen4:35b-a3b</code> é um download de 36–37 GB (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). O PromptQuorum não o testou.',
        ],
        columns: ['Modelo', 'Download no Ollama', 'Contexto', 'Ideal para'],
        rows: [
            { 'Modelo': 'Qwen4-35B-A3B', 'Download no Ollama': '36–37 GB', 'Contexto': '1M', 'Ideal para': '48 GB ou mais: MoE mais recente, 3B ativos, não testado pelo PromptQuorum' },
            { 'Modelo': 'Qwen3.8-27B', 'Download no Ollama': '18 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 24 GB ou Mac de 32 GB: recente, geral' },
            { 'Modelo': 'Qwen3.6 35B-A3B', 'Download no Ollama': '23 GB', 'Contexto': '256K', 'Ideal para': '32 GB de memória: MoE, 3B ativos' },
            { 'Modelo': 'Qwen3-Coder-30B-A3B', 'Download no Ollama': '19 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 24 GB: MoE para código' },
            { 'Modelo': 'Qwen2.5-Coder 14B', 'Download no Ollama': '9,0 GB', 'Contexto': '32K', 'Ideal para': 'GPU de 12 GB (RTX 3060 / 4070)' },
            { 'Modelo': 'Qwen2.5-Coder 7B', 'Download no Ollama': '4,7 GB', 'Contexto': '32K', 'Ideal para': 'GPU de 8 GB: autocompletar' },
            { 'Modelo': 'Qwen3.5 9B', 'Download no Ollama': '6,6–7,6 GB', 'Contexto': '256K', 'Ideal para': 'GPU de 8 GB: geral + imagem' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'Escolha um modelo Qwen para programar por faixa de VRAM',
        content: [
          '<strong>24 GB (RTX 3090, RTX 4090) ou Mac com 32 GB ou mais (o macOS reserva cerca de 8 GB):</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>, 18 GB). A <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> informa 16–19 GB de memória em 4 bits, então deixe espaço para o contexto. Escolha o Qwen3-Coder-30B-A3B (19 GB) se quiser um modelo voltado a código: apenas 3,3B parâmetros ficam ativos por token, e a ficha do modelo documenta um formato de chamada de ferramentas para agentes de programação.',
          '<strong>12–16 GB (RTX 3060 12 GB, RTX 4070):</strong> Qwen2.5-Coder 14B (9,0 GB). É um modelo de novembro de 2024 com janela de contexto de 32K no Ollama, mas continua sendo o Qwen dedicado a código mais recente nesse tamanho.',
          '<strong>8 GB (RTX 3060 8 GB, RTX 4060):</strong> Qwen2.5-Coder 7B (4,7 GB) para autocompletar e funções curtas. O Qwen3.5 9B (6,6–7,6 GB) é a alternativa se você também quiser chat e entrada de imagem.',
          '<strong>48 GB de memória ou mais (por exemplo, um Mac com 48 GB; o macOS reserva cerca de 8 GB):</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>, 36–37 GB). Só cerca de 3B parâmetros ficam ativos por token, mas todos os 35B de pesos precisam caber na memória, então ele não cabe em uma única placa de 24 GB. O PromptQuorum não o testou; os números da própria Qwen estão no <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">model card</a>.',
          '<strong>Sem GPU:</strong> um modelo de 7B ou menos na RAM serve para geração ocasional. A velocidade depende da largura de banda da memória, então teste antes de contar com ele para autocompletar ao vivo.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'Mais parâmetros rendem pouco no HumanEval',
        content: [
          '<strong>No Qwen2.5-Coder, passar de 7B para 14B soma 1,2 ponto de HumanEval e de 14B para 32B soma 3,1.</strong> O <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">relatório técnico do Qwen2.5-Coder</a> (tabela 16, modelos Instruct) informa 88,4, 89,6 e 92,7. O HumanEval testa funções curtas e os melhores modelos quase o saturam, então diz pouco sobre trabalho com vários arquivos.',
          'As versões recentes do Qwen divulgam benchmarks agênticos. A <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">ficha do Qwen3.8-27B</a> informa 61,7 no SWE-bench Pro, 73,0 no Terminal Bench 2.1 e 90,3 no LiveCodeBench v6, contra 53,5, 63,4 e 83,9 do Qwen3.6 27B. São números do fabricante, não os reproduzimos e eles não são comparáveis aos valores de HumanEval acima.',
          'Nenhum modelo Qwen para código tem 70B: o Qwen2.5-Coder termina em 32B e o Qwen3-Coder passa de 30B para 80B (52 GB) e 480B (290 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre modelos Qwen para programar',
        faqs: [
          { q: 'Existe Qwen3-Coder 14B?', a: 'Não. O Qwen3-Coder é lançado como modelo de mistura de especialistas 30B-A3B (30,5B no total, 3,3B ativos), como modelo Coder-Next 80B-A3B (52 GB) e como modelo principal 480B-A35B. Os tamanhos Coder 7B, 14B e 32B pertencem ao Qwen2.5-Coder. A tag do Ollama do modelo de 30B é <code>qwen3-coder:30b</code> (19 GB).' },
          { q: 'Melhor modelo Qwen para programar com 8 GB de VRAM?', a: 'Qwen2.5-Coder 7B: download de 4,7 GB e 88,4 HumanEval no relatório técnico. <code>ollama pull qwen2.5-coder:7b</code>. O Qwen3.5 9B (6,6–7,6 GB) é um modelo geral com entrada de imagem se você quiser um só modelo para chat e código.' },
          { q: 'Melhor modelo Qwen para programar com 12–16 GB de VRAM?', a: 'Qwen2.5-Coder 14B: download de 9,0 GB e 89,6 HumanEval. <code>ollama pull qwen2.5-coder:14b</code>. Não encontramos um Qwen dedicado a código mais recente nesse tamanho.' },
          { q: 'Melhor modelo Qwen para programar com 24 GB de VRAM?', a: 'O Qwen3.8-27B (18 GB, <code>qwen3.8:27b</code>) é a opção mais recente; o Qwen3-Coder-30B-A3B (19 GB, <code>qwen3-coder:30b</code>) é a alternativa voltada a código, com apenas 3,3B parâmetros ativos. Teste ambos no seu próprio repositório.' },
          { q: 'O Qwen2.5-Coder 32B ainda vale a pena?', a: 'São 20 GB de download, janela de 32K no Ollama e 92,7 HumanEval. Em uma placa de 24 GB, o Qwen3.8-27B (18 GB, contexto de 256K) é mais recente, mas a Qwen não os comparou diretamente. Teste ambos. Mantenha o 32B se suas ferramentas já estiverem ajustadas a ele.' },
          { q: 'Qual nível de quantização devo usar?', a: 'Q4_K_M é um padrão comum: cerca de um terço do tamanho do arquivo FP16, com perda de qualidade moderada. Use Q8_0 apenas se sobrar VRAM e você quiser a máxima precisão.' },
<<<<<<< HEAD
          { q: 'Posso usar esses modelos com o Cline?', a: 'Sim. O Cline aceita backends do Ollama: defina o modelo como <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> ou o tamanho escolhido nas configurações do Cline. A equipe do Cline <a href="https://www.replit.com/news/replit-acquires-cline">passou para a Replit</a> em 16 de dezembro de 2026 e o Cline continua open source. O Continue.dev, outra opção comum, foi <a href="https://thenewstack.io/cursor-acquires-continue-coding/">descontinuado</a> (versão final 2.0.0); não comece uma configuração nova com ele.' },
=======
          { q: 'Posso usar esses modelos com o Cline?', a: 'Sim. O Cline aceita o Ollama como provedor: defina o modelo nas configurações do Cline como <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> ou o tamanho escolhido. O Continue.dev não é mais desenvolvido.' },
>>>>>>> origin/main
          { q: 'Qwen Coder ou DeepSeek Coder?', a: 'A Qwen tem os modelos de programação locais mais recentes. Para a comparação direta em uma GPU de 12 GB, leia <a href="/pt/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs DeepSeek Coder</a>.' },
          { q: "Existe um modelo Qwen mais novo do que os comparados aqui?", a: "Sim, o Qwen4-35B-A3B. Segundo o <a href=\"https://github.com/QwenLM/Qwen4\">repositório oficial do Qwen4</a>, a Qwen publicou os pesos abertos em 4 de dezembro de 2026. O <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">model card</a> lista 35B parâmetros com 3B ativos, licença Apache 2.0 e contexto nativo de 1.048.576 tokens. Ele está na tabela acima. O PromptQuorum não testou o Qwen4-35B-A3B." },
          { q: "De quanta memória o Qwen4-35B-A3B precisa?", a: "A tag do Ollama <code>qwen4:35b-a3b</code> é um download de 36–37 GB com janela de contexto de 1M de tokens, então não cabe em uma GPU de 24 GB. Um modelo de mistura de especialistas ativa só cerca de 3B parâmetros por token, mas todos os pesos continuam precisando estar na memória, e um contexto longo soma cache KV. O PromptQuorum não o testou." },
          { q: "Existe um Qwen4-Coder?", a: "Não. A Qwen não publicou um Qwen4-Coder. O <a href=\"https://github.com/QwenLM/Qwen4\">repositório do Qwen4</a> e a organização Qwen no Hugging Face listam apenas o Qwen4-35B-A3B (mais uma variante FP8), um modelo geral. O Qwen dedicado a código mais recente é o Qwen3-Coder-Next (80B, 3B ativos, 52 GB no Ollama); em 7B e 14B continua sendo o Qwen2.5-Coder. A PromptQuorum não testou o Qwen4-35B-A3B." },
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Qwen Coder vs DeepSeek Coder](/pt/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Dá para rodar o Qwen3 no Ollama?](/pt/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[Melhores modelos de programação locais](/pt/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'ما هو أفضل نموذج Qwen للبرمجة؟',
    seoTitle: 'أفضل نموذج Qwen للبرمجة (2026): حسب VRAM',
    metaDescription: 'أفضل نموذج Qwen للبرمجة: Qwen3.8-27B عند 24 GB، وQwen2.5-Coder 14B عند 12 GB، و7B عند 8 GB. لا يوجد Qwen3-Coder 14B. الأحجام ووسوم Ollama وVRAM.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يختارون نموذج Qwen للبرمجة المحلية',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل نموذج Qwen للبرمجة؟',
        answer: 'Qwen3.8-27B هو أفضل نموذج Qwen للبرمجة على بطاقة GPU بذاكرة 24 GB أو جهاز Mac بذاكرة 32 GB (تنزيل 18 GB، ترخيص Apache 2.0، سياق 256K). عند 12 GB يناسبك Qwen2.5-Coder 14B (9.0 GB) وهو نموذج Qwen المخصص للبرمجة، وعند 8 GB يناسبك Qwen2.5-Coder 7B (4.7 GB). لا يوجد Qwen3-Coder 14B: يبدأ Qwen3-Coder من نموذج مزيج خبراء بحجم 30B (19 GB). يستند هذا الترتيب إلى معايير أعلنتها Qwen نفسها ولم نعد إنتاجها.',
        bullets: [
          '24 GB: Qwen3.8-27B (18 GB)، أو Qwen3-Coder-30B-A3B (19 GB، 3.3B نشطة) كنموذج موجّه للبرمجة',
          '12 GB: Qwen2.5-Coder 14B (9.0 GB، HumanEval 89.6)',
          '8 GB: Qwen2.5-Coder 7B (4.7 GB، HumanEval 88.4)',
          'لا يوجد لـQwen3-Coder حجم 7B أو 14B أو 32B: هذه الأحجام تخص Qwen2.5-Coder',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B (18 GB، Apache 2.0، سياق 256K) هو أحدث اختيار من Qwen لبطاقات 24 GB؛ وتذكر Qwen نتيجة 61.7 في SWE-bench Pro مقابل 53.5 لـQwen3.6 27B',
          'نموذج Qwen4-35B-A3B (Apache 2.0، 3B نشطة، سياق 1M) هو أحدث نموذج Qwen مفتوح، لكن تنزيل Ollama له (36–37 GB) لا يتسع في بطاقة بسعة 24 GB؛ ولم يختبره PromptQuorum',
          'يبدأ Qwen3-Coder من 30B-A3B (19 GB) ثم Coder-Next 80B-A3B (52 GB) و480B-A35B (290 GB): لا يوجد Qwen3-Coder 7B أو 14B أو 32B',
          'يبقى Qwen2.5-Coder 14B (9.0 GB) و7B (4.7 GB) نموذجي Qwen المخصصين للبرمجة لبطاقات 12 GB و8 GB',
          'يتغير HumanEval قليلاً مع الحجم: 88.4 (7B) و89.6 (14B) و92.7 (32B) لنموذج Qwen2.5-Coder Instruct',
          'التثبيت: `ollama pull qwen3.8:27b` أو `qwen3-coder:30b` أو `qwen2.5-coder:14b` أو `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'أفضل نموذج Qwen للبرمجة هو Qwen3.8-27B على بطاقة 24 GB، وQwen2.5-Coder 14B عند 12 GB، وQwen2.5-Coder 7B عند 8 GB.' },
          { type: 'plain-terms', text: 'اختر أكبر نموذج يتسع حجم تنزيله في ذاكرة بطاقتك مع بقاء بضعة GB للسياق. إصدارات Qwen الأحدث نماذج عامة قوية في البرمجة، بينما يتوقف خط Coder المخصص عند Qwen3-Coder-30B-A3B. جرّب مرشحَين على شيفرتك الخاصة.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'أي نماذج Qwen تناسب أي بطاقة GPU',
        content: [
          '<strong>نماذج Qwen الثلاثة التي ينبغي لمعظم القراء مقارنتها هي Qwen3.8-27B وQwen3-Coder-30B-A3B وQwen2.5-Coder 14B.</strong> أحجام التنزيل أدناه من مكتبة Ollama (<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>، <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>، <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>)؛ أضف بضعة GB لذاكرة KV مع السياق الطويل.',
          'Qwen3-Coder من فئة مختلفة عن نماذج 7B/14B/32B التي تذكرها أدلة كثيرة: في Ollama هو نموذج مزيج خبراء بحجم 30B (30.5B إجمالاً، 3.3B نشطة، بحسب <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">بطاقة النموذج</a>) إضافة إلى Qwen3-Coder-Next (80B، 3B نشطة، 52 GB) ونموذج رائد بحجم 480B، ولا يوجد ما هو أصغر من 30B.',
          'تغطي إصدارات Qwen العامة الأحدث البرمجة أيضاً: Qwen3.6 35B-A3B (3B نشطة) وQwen3.8-27B (كثيف، إدخال نص وصورة)، وكلاهما Apache 2.0. لا يسرد <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">مستودع Qwen3.8</a> أي نموذج Qwen3.8 بحجم 14B أو أقل؛ وأحدث نماذج Qwen الصغيرة هي أحجام Qwen3.5 من 0.8B إلى 9B (<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). أحدثها Qwen4-35B-A3B (إجمالي 35B، منها 3B نشطة، ترخيص Apache 2.0، إدخال نص وصورة، سياق بطول 1M رمز)، وقد نشرت Qwen أوزانه المفتوحة في 4 ديسمبر 2026 وفق <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">مستودع Qwen4</a>؛ وحجم تنزيل وسم Ollama <code>qwen4:35b-a3b</code> هو 36–37 GB (<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). لم يختبره PromptQuorum.',
        ],
        columns: ['النموذج', 'تنزيل Ollama', 'السياق', 'الأنسب لـ'],
        rows: [
            { 'النموذج': 'Qwen4-35B-A3B', 'تنزيل Ollama': '36–37 GB', 'السياق': '1M', 'الأنسب لـ': '48 GB أو أكثر: أحدث MoE، 3B نشطة، لم يختبره PromptQuorum' },
            { 'النموذج': 'Qwen3.8-27B', 'تنزيل Ollama': '18 GB', 'السياق': '256K', 'الأنسب لـ': 'GPU بـ24 GB أو Mac بـ32 GB: أحدث، عام' },
            { 'النموذج': 'Qwen3.6 35B-A3B', 'تنزيل Ollama': '23 GB', 'السياق': '256K', 'الأنسب لـ': 'ذاكرة 32 GB: MoE، 3B نشطة' },
            { 'النموذج': 'Qwen3-Coder-30B-A3B', 'تنزيل Ollama': '19 GB', 'السياق': '256K', 'الأنسب لـ': 'GPU بـ24 GB: MoE للبرمجة' },
            { 'النموذج': 'Qwen2.5-Coder 14B', 'تنزيل Ollama': '9.0 GB', 'السياق': '32K', 'الأنسب لـ': 'GPU بـ12 GB (RTX 3060 / 4070)' },
            { 'النموذج': 'Qwen2.5-Coder 7B', 'تنزيل Ollama': '4.7 GB', 'السياق': '32K', 'الأنسب لـ': 'GPU بـ8 GB: الإكمال التلقائي' },
            { 'النموذج': 'Qwen3.5 9B', 'تنزيل Ollama': '6.6–7.6 GB', 'السياق': '256K', 'الأنسب لـ': 'GPU بـ8 GB: عام + صور' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'اختر نموذج Qwen للبرمجة حسب فئة VRAM',
        content: [
          '<strong>24 GB (RTX 3090 وRTX 4090) أو Mac بذاكرة 32 GB أو أكثر (يحتفظ macOS بنحو 8 GB):</strong> Qwen3.8-27B (<code>qwen3.8:27b</code>، 18 GB). تذكر <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a> ما بين 16 و19 GB من الذاكرة لـ4 بت، فاترك مساحة للسياق. اختر Qwen3-Coder-30B-A3B (19 GB) إن أردت نموذجاً موجهاً للبرمجة: 3.3B معاملات فقط نشطة لكل رمز، وتوثق بطاقته صيغة استدعاء أدوات لوكلاء البرمجة.',
          '<strong>12–16 GB (RTX 3060 12 GB وRTX 4070):</strong> Qwen2.5-Coder 14B (9.0 GB). نموذج من نوفمبر 2024 بنافذة سياق 32K في Ollama، لكنه يظل أحدث نموذج Qwen مخصص للبرمجة بهذا الحجم.',
          '<strong>8 GB (RTX 3060 8 GB وRTX 4060):</strong> Qwen2.5-Coder 7B (4.7 GB) للإكمال التلقائي والدوال القصيرة. وQwen3.5 9B (6.6–7.6 GB) بديل إن أردت المحادثة وإدخال الصور أيضاً.',
          '<strong>48 GB من الذاكرة أو أكثر (مثل جهاز Mac بذاكرة 48 GB؛ يحجز macOS نحو 8 GB):</strong> Qwen4-35B-A3B (<code>qwen4:35b-a3b</code>، 36–37 GB). يُفعَّل نحو 3B معامل فقط لكل رمز، لكن أوزانه الـ35B كلها يجب أن تكون في الذاكرة، فلا يتسع في بطاقة واحدة بسعة 24 GB. لم يختبره PromptQuorum؛ وأرقام Qwen نفسها في <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">بطاقة النموذج</a>.',
          '<strong>بلا GPU:</strong> نموذج بحجم 7B أو أقل في ذاكرة النظام يصلح للتوليد العرضي. تعتمد السرعة على عرض نطاق الذاكرة، فاختبره قبل الاعتماد عليه في الإكمال التلقائي الفوري.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'زيادة المعاملات تضيف القليل في HumanEval',
        content: [
          '<strong>في Qwen2.5-Coder يضيف الانتقال من 7B إلى 14B نحو 1.2 نقطة HumanEval، ومن 14B إلى 32B نحو 3.1 نقطة.</strong> يذكر <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">التقرير الفني لـQwen2.5-Coder</a> (الجدول 16، نماذج Instruct) القيم 88.4 و89.6 و92.7. يختبر HumanEval دوال قصيرة وتكاد أفضل النماذج تشبعه، فهو لا يقول الكثير عن العمل على ملفات متعددة.',
          'تنشر إصدارات Qwen الأحدث معايير وكيلية بدلاً من ذلك. تذكر <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">بطاقة Qwen3.8-27B</a> النتائج 61.7 في SWE-bench Pro و73.0 في Terminal Bench 2.1 و90.3 في LiveCodeBench v6، مقابل 53.5 و63.4 و83.9 لـQwen3.6 27B. هذه أرقام أعلنتها الجهة المطورة ولم نعد إنتاجها، ولا يصح مقارنتها بقيم HumanEval أعلاه.',
          'لا يوجد نموذج Qwen للبرمجة بحجم 70B: يتوقف Qwen2.5-Coder عند 32B، وينتقل Qwen3-Coder من 30B إلى 80B (52 GB) ثم 480B (290 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن نماذج Qwen للبرمجة',
        faqs: [
          { q: 'هل يوجد Qwen3-Coder 14B؟', a: 'لا. يصدر Qwen3-Coder كنموذج مزيج خبراء 30B-A3B (30.5B إجمالاً، 3.3B نشطة) ونموذج Coder-Next 80B-A3B (52 GB) ونموذج رائد 480B-A35B. أحجام Coder البالغة 7B و14B و32B تخص Qwen2.5-Coder. وسم Ollama لنموذج 30B هو <code>qwen3-coder:30b</code> (19 GB).' },
          { q: 'ما أفضل نموذج Qwen للبرمجة عند 8 GB VRAM؟', a: 'Qwen2.5-Coder 7B: تنزيل 4.7 GB ونتيجة HumanEval 88.4 في التقرير الفني. <code>ollama pull qwen2.5-coder:7b</code>. أما Qwen3.5 9B (6.6–7.6 GB) فنموذج عام يدعم إدخال الصور إن أردت نموذجاً واحداً للمحادثة والشيفرة.' },
          { q: 'ما أفضل نموذج Qwen للبرمجة عند 12–16 GB VRAM؟', a: 'Qwen2.5-Coder 14B: تنزيل 9.0 GB وHumanEval 89.6. <code>ollama pull qwen2.5-coder:14b</code>. لم نجد نموذج Qwen مخصصاً للبرمجة أحدث بهذا الحجم.' },
          { q: 'ما أفضل نموذج Qwen للبرمجة عند 24 GB VRAM؟', a: 'Qwen3.8-27B (18 GB، <code>qwen3.8:27b</code>) هو الخيار الأحدث؛ وQwen3-Coder-30B-A3B (19 GB، <code>qwen3-coder:30b</code>) البديل الموجه للبرمجة بمعاملات نشطة 3.3B فقط. جرّب كليهما على مستودعك الخاص.' },
          { q: 'هل ما زال Qwen2.5-Coder 32B يستحق التشغيل؟', a: 'تنزيله 20 GB ونافذة سياقه 32K في Ollama وHumanEval 92.7. على بطاقة 24 GB يكون Qwen3.8-27B (18 GB، سياق 256K) أحدث، لكن Qwen لم تقارن بينهما مباشرة. اختبر كليهما. احتفظ بنموذج 32B إذا كانت أدواتك مضبوطة عليه أصلاً.' },
          { q: 'ما مستوى التكميم الذي يجب استخدامه؟', a: 'Q4_K_M افتراضي شائع: نحو ثلث حجم ملف FP16 مع فقدان جودة متواضع. استخدم Q8_0 فقط إذا كان لديك VRAM فائضة وتريد أقصى دقة.' },
<<<<<<< HEAD
          { q: 'هل يمكنني استخدام هذه النماذج مع Cline؟', a: 'نعم. يدعم Cline خلفيات Ollama: اضبط النموذج على <code>qwen3-coder:30b</code> أو <code>qwen2.5-coder:14b</code> أو الحجم الذي اخترته في إعدادات Cline. انضم فريق Cline <a href="https://www.replit.com/news/replit-acquires-cline">إلى Replit</a> في 16 ديسمبر 2026 ويبقى Cline مفتوح المصدر. أما Continue.dev، وهو خيار شائع آخر، فقد <a href="https://thenewstack.io/cursor-acquires-continue-coding/">توقّف تطويره</a> (الإصدار الأخير 2.0.0)، فلا تبدأ إعداداً جديداً عليه.' },
=======
          { q: 'هل يمكنني استخدام هذه النماذج مع Cline؟', a: 'نعم. يدعم Cline استخدام Ollama مزوّدًا: اضبط النموذج في إعدادات Cline على <code>qwen3-coder:30b</code> أو <code>qwen2.5-coder:14b</code> أو الحجم الذي اخترته. توقف تطوير Continue.dev.' },
>>>>>>> origin/main
          { q: 'Qwen Coder أم DeepSeek Coder؟', a: 'لدى Qwen نماذج البرمجة المحلية الأحدث. للمقارنة المباشرة على بطاقة 12 GB اقرأ <a href="/ar/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder مقابل DeepSeek Coder</a>.' },
          { q: "هل يوجد نموذج Qwen أحدث من النماذج المقارَنة هنا؟", a: "نعم، Qwen4-35B-A3B. وفق <a href=\"https://github.com/QwenLM/Qwen4\">المستودع الرسمي لـ Qwen4</a>، نشرت Qwen الأوزان المفتوحة في 4 ديسمبر 2026. وتذكر <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">بطاقة النموذج</a> 35B معامل منها 3B نشطة، وترخيص Apache 2.0، وسياقًا أصليًا بطول 1,048,576 رمز. وهو مدرج في الجدول أعلاه. لم يختبر PromptQuorum نموذج Qwen4-35B-A3B." },
          { q: "كم من الذاكرة يحتاج Qwen4-35B-A3B؟", a: "وسم Ollama <code>qwen4:35b-a3b</code> حجم تنزيله 36–37 GB مع نافذة سياق بطول 1M رمز، لذا لا يتسع في وحدة معالجة رسومية بسعة 24 GB. نموذج مزيج الخبراء يُفعِّل نحو 3B معامل فقط لكل رمز، لكن كل الأوزان تظل في الذاكرة، ويضيف السياق الطويل ذاكرة KV إضافية. لم يختبره PromptQuorum." },
          { q: "هل يوجد Qwen4-Coder؟", a: "لا. لم تنشر Qwen نموذج Qwen4-Coder. يسرد <a href=\"https://github.com/QwenLM/Qwen4\">مستودع Qwen4</a> ومؤسسة Qwen على Hugging Face نموذج Qwen4-35B-A3B فقط (مع نسخة FP8)، وهو نموذج عام. أحدث نموذج Qwen مخصص للبرمجة هو Qwen3-Coder-Next (80B، 3B نشطة، 52 GB على Ollama)، وعند حجمي 7B و14B يبقى Qwen2.5-Coder. لم تختبر PromptQuorum النموذج Qwen4-35B-A3B." },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[Qwen Coder مقابل DeepSeek Coder](/ar/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[هل يمكن تشغيل Qwen3 على Ollama؟](/ar/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[أفضل نماذج البرمجة المحلية](/ar/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '코딩에 가장 좋은 Qwen 모델은?',
    seoTitle: '코딩용 최고의 Qwen 모델(2026): VRAM별 선택',
    metaDescription: '코딩용 최고의 Qwen 모델: 24 GB는 Qwen3.8-27B, 12 GB는 Qwen2.5-Coder 14B, 8 GB는 7B. Qwen3-Coder 14B는 없습니다. 크기, Ollama 태그, VRAM 정리.',
    publishDate: '2026-05-26',
    dateModified: '2026-12-12',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: '로컬 코딩용 Qwen 모델을 고르는 개발자',
    parentArticle: '/power-local-llm/best-local-coding-models-2026',
    siblingBites: ['qwen-coder-vs-deepseek-coder', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: '코딩에 가장 좋은 Qwen 모델은?',
        answer: '24 GB GPU나 32 GB Mac에서는 Qwen3.8-27B가 코딩에 가장 좋은 Qwen 모델입니다(다운로드 18 GB, Apache 2.0, 256K 컨텍스트). 12 GB에서 들어가는 코딩 전용 Qwen은 Qwen2.5-Coder 14B(9.0 GB)이고, 8 GB에서는 Qwen2.5-Coder 7B(4.7 GB)입니다. Qwen3-Coder 14B는 없습니다. Qwen3-Coder는 30B 전문가 혼합 모델(19 GB)부터 시작합니다. 이 순위는 Qwen이 직접 보고한 벤치마크에 근거하며 우리가 재현하지 않았습니다.',
        bullets: [
          '24 GB: Qwen3.8-27B(18 GB), 또는 코드 특화 Qwen3-Coder-30B-A3B(19 GB, 활성 3.3B)',
          '12 GB: Qwen2.5-Coder 14B(9.0 GB, HumanEval 89.6)',
          '8 GB: Qwen2.5-Coder 7B(4.7 GB, HumanEval 88.4)',
          'Qwen3-Coder에는 7B, 14B, 32B 크기가 없습니다. 이 크기들은 Qwen2.5-Coder의 것입니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen3.8-27B(18 GB, Apache 2.0, 256K 컨텍스트)는 24 GB 카드용 최신 Qwen 선택지이며, Qwen은 SWE-bench Pro 61.7(Qwen3.6 27B는 53.5)을 보고합니다',
          'Qwen4-35B-A3B(Apache 2.0, 활성 3B, 1M 컨텍스트)는 가장 최신의 오픈 Qwen 모델이지만 Ollama 다운로드 36–37 GB는 24 GB 카드에 들어가지 않습니다. PromptQuorum은 테스트하지 않았습니다',
          'Qwen3-Coder는 30B-A3B(19 GB)부터 시작해 Coder-Next 80B-A3B(52 GB)와 480B-A35B(290 GB)로 이어지며, Qwen3-Coder 7B, 14B, 32B는 존재하지 않습니다',
          '12 GB와 8 GB GPU에서는 Qwen2.5-Coder 14B(9.0 GB)와 7B(4.7 GB)가 여전히 코딩 전용 Qwen입니다',
          'HumanEval은 크기에 따른 차이가 작습니다. Qwen2.5-Coder Instruct는 7B 88.4, 14B 89.6, 32B 92.7입니다',
          '설치: `ollama pull qwen3.8:27b`, `qwen3-coder:30b`, `qwen2.5-coder:14b` 또는 `qwen2.5-coder:7b`',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '코딩에 가장 좋은 Qwen 모델은 24 GB GPU에서는 Qwen3.8-27B, 12 GB에서는 Qwen2.5-Coder 14B, 8 GB에서는 Qwen2.5-Coder 7B입니다.' },
          { type: 'plain-terms', text: '다운로드 크기가 GPU 메모리에 들어가고 컨텍스트용으로 몇 GB가 남는 가장 큰 모델을 고르십시오. 최신 Qwen은 코딩에도 강한 범용 모델이며, 코딩 전용 Coder 계열은 Qwen3-Coder-30B-A3B에서 멈췄습니다. 자신의 코드로 후보 두 개를 테스트하십시오.' },
        ],
      },
      body1: {
        id: 'sizes',
        title: 'GPU별로 들어가는 Qwen 모델',
        content: [
          '<strong>대부분의 독자가 비교해야 할 Qwen 모델은 Qwen3.8-27B, Qwen3-Coder-30B-A3B, Qwen2.5-Coder 14B 세 가지입니다.</strong> 아래 다운로드 크기는 Ollama 라이브러리(<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8</a>, <a href="https://ollama.com/library/qwen3-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3-Coder</a>, <a href="https://ollama.com/library/qwen2.5-coder" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder</a>)에서 가져왔으며, 긴 컨텍스트에서는 KV 캐시용으로 몇 GB를 더해야 합니다.',
          'Qwen3-Coder는 많은 가이드가 나열하는 7B/14B/32B와는 다른 부류입니다. Ollama에서는 30B 전문가 혼합 모델(총 30.5B, 활성 3.3B, <a href="https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">모델 카드</a> 기준)과 Qwen3-Coder-Next(80B, 활성 3B, 52 GB), 480B 플래그십이 있고, 30B보다 작은 크기는 없습니다.',
          '최신 범용 Qwen도 코딩을 다룹니다. Qwen3.6 35B-A3B(활성 3B)와 Qwen3.8-27B(Dense, 텍스트·이미지 입력)이며 둘 다 Apache 2.0입니다. <a href="https://github.com/QwenLM/Qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8 저장소</a>에는 14B 이하의 Qwen3.8 모델이 없으며, 가장 새로운 소형 Qwen은 Qwen3.5의 0.8B~9B입니다(<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). 가장 최신은 Qwen4-35B-A3B(전체 35B, 활성 3B, Apache 2.0, 텍스트·이미지 입력, 1M 토큰 컨텍스트)로, <a href="https://github.com/QwenLM/Qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen4 저장소</a>에 따르면 Qwen은 2026년 12월 4일 오픈 웨이트를 공개했습니다. Ollama 태그 <code>qwen4:35b-a3b</code>의 다운로드 크기는 36–37 GB입니다(<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Ollama</a>). PromptQuorum은 이 모델을 테스트하지 않았습니다.',
        ],
        columns: ['모델', 'Ollama 다운로드', '컨텍스트', '적합한 환경'],
        rows: [
            { '모델': 'Qwen4-35B-A3B', 'Ollama 다운로드': '36–37 GB', '컨텍스트': '1M', '적합한 환경': '48 GB 이상: 최신 MoE, 활성 3B, PromptQuorum 미테스트' },
            { '모델': 'Qwen3.8-27B', 'Ollama 다운로드': '18 GB', '컨텍스트': '256K', '적합한 환경': '24 GB GPU 또는 32 GB Mac: 최신, 범용' },
            { '모델': 'Qwen3.6 35B-A3B', 'Ollama 다운로드': '23 GB', '컨텍스트': '256K', '적합한 환경': '32 GB 메모리: MoE, 활성 3B' },
            { '모델': 'Qwen3-Coder-30B-A3B', 'Ollama 다운로드': '19 GB', '컨텍스트': '256K', '적합한 환경': '24 GB GPU: 코드 특화 MoE' },
            { '모델': 'Qwen2.5-Coder 14B', 'Ollama 다운로드': '9.0 GB', '컨텍스트': '32K', '적합한 환경': '12 GB GPU(RTX 3060 / 4070)' },
            { '모델': 'Qwen2.5-Coder 7B', 'Ollama 다운로드': '4.7 GB', '컨텍스트': '32K', '적합한 환경': '8 GB GPU: 자동 완성' },
            { '모델': 'Qwen3.5 9B', 'Ollama 다운로드': '6.6–7.6 GB', '컨텍스트': '256K', '적합한 환경': '8 GB GPU: 범용+이미지' },
        ],
      },
      body2: {
        id: 'verdict',
        title: 'VRAM 구간별 Qwen 코딩 모델 선택',
        content: [
          '<strong>24 GB(RTX 3090, RTX 4090) 또는 32 GB 이상 Mac(macOS가 약 8 GB 사용):</strong> Qwen3.8-27B(<code>qwen3.8:27b</code>, 18 GB). <a href="https://unsloth.ai/docs/models/qwen3.8" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Unsloth</a>는 4비트에 16~19 GB 메모리를 제시하므로 컨텍스트 공간을 남겨 두십시오. 코드 특화 모델을 원하면 Qwen3-Coder-30B-A3B(19 GB)를 고르십시오. 토큰당 활성 파라미터는 3.3B뿐이며, 모델 카드에는 코딩 에이전트용 도구 호출 형식이 문서화되어 있습니다.',
          '<strong>12~16 GB(RTX 3060 12 GB, RTX 4070):</strong> Qwen2.5-Coder 14B(9.0 GB). 2024년 11월 모델로 Ollama에서는 32K 컨텍스트이지만, 이 크기에서는 여전히 가장 새로운 코딩 전용 Qwen입니다.',
          '<strong>8 GB(RTX 3060 8 GB, RTX 4060):</strong> 자동 완성과 짧은 함수에는 Qwen2.5-Coder 7B(4.7 GB). 채팅과 이미지 입력도 원하면 Qwen3.5 9B(6.6~7.6 GB)가 대안입니다.',
          '<strong>48 GB 이상의 메모리(예: 48 GB Mac, macOS가 약 8 GB를 예약합니다):</strong> Qwen4-35B-A3B(<code>qwen4:35b-a3b</code>, 36–37 GB). 토큰당 활성화되는 파라미터는 약 3B뿐이지만 35B 가중치 전체가 메모리에 올라와야 하므로 24 GB 카드 한 장에는 들어가지 않습니다. PromptQuorum은 테스트하지 않았습니다. Qwen이 직접 공개한 수치는 <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">모델 카드</a>에 있습니다.',
          '<strong>GPU 없음:</strong> 7B 이하 모델을 시스템 RAM에서 돌리면 가끔 생성하는 용도로는 충분합니다. 속도는 메모리 대역폭에 좌우되므로 실시간 자동 완성에 쓰기 전에 직접 테스트하십시오.',
        ],
      },
      body3: {
        id: 'benchmarks',
        title: 'HumanEval에서는 파라미터를 늘려도 이득이 작습니다',
        content: [
          '<strong>Qwen2.5-Coder에서 7B에서 14B로 가면 HumanEval이 1.2점, 14B에서 32B로 가면 3.1점 오릅니다.</strong> <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen2.5-Coder 기술 보고서</a>(표 16, Instruct 모델)는 88.4, 89.6, 92.7을 제시합니다. HumanEval은 짧은 함수를 측정하며 상위 모델은 거의 포화 상태여서 여러 파일에 걸친 작업에 대해서는 거의 알려주지 않습니다.',
          '최신 Qwen은 대신 에이전트형 벤치마크를 보고합니다. <a href="https://huggingface.co/Qwen/Qwen3.8-27B" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Qwen3.8-27B 모델 카드</a>는 SWE-bench Pro 61.7, Terminal Bench 2.1 73.0, LiveCodeBench v6 90.3을 제시하며, Qwen3.6 27B는 각각 53.5, 63.4, 83.9입니다. 이는 벤더 보고 수치로 우리가 재현하지 않았으며 위의 HumanEval 수치와 비교할 수 없습니다.',
          '70B 크기의 Qwen 코딩 모델은 없습니다. Qwen2.5-Coder는 32B까지이고, Qwen3-Coder는 30B 다음이 80B(52 GB), 그다음이 480B(290 GB)입니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Qwen 코딩 모델 빠른 답변',
        faqs: [
          { q: 'Qwen3-Coder 14B가 있나요?', a: '아니요. Qwen3-Coder는 30B-A3B 전문가 혼합 모델(총 30.5B, 활성 3.3B)과 80B-A3B Coder-Next 모델(52 GB), 480B-A35B 플래그십으로 공개됩니다. Coder의 7B, 14B, 32B 크기는 Qwen2.5-Coder의 것입니다. 30B 모델의 Ollama 태그는 <code>qwen3-coder:30b</code>(19 GB)입니다.' },
          { q: 'VRAM 8 GB에서 코딩에 가장 좋은 Qwen 모델은?', a: 'Qwen2.5-Coder 7B: 다운로드 4.7 GB, 기술 보고서의 HumanEval 88.4입니다. <code>ollama pull qwen2.5-coder:7b</code>. 채팅과 코드를 하나의 모델로 쓰고 싶다면 이미지 입력을 지원하는 범용 모델 Qwen3.5 9B(6.6~7.6 GB)도 있습니다.' },
          { q: 'VRAM 12~16 GB에서 코딩에 가장 좋은 Qwen 모델은?', a: 'Qwen2.5-Coder 14B: 다운로드 9.0 GB, HumanEval 89.6입니다. <code>ollama pull qwen2.5-coder:14b</code>. 이 크기에서 더 새로운 코딩 전용 Qwen은 찾지 못했습니다.' },
          { q: 'VRAM 24 GB에서 코딩에 가장 좋은 Qwen 모델은?', a: 'Qwen3.8-27B(18 GB, <code>qwen3.8:27b</code>)가 가장 최신입니다. 코드 특화 대안은 Qwen3-Coder-30B-A3B(19 GB, <code>qwen3-coder:30b</code>)로 활성 파라미터가 3.3B뿐입니다. 자신의 저장소에서 둘 다 시험해 보십시오.' },
          { q: 'Qwen2.5-Coder 32B는 여전히 쓸 만한가요?', a: '다운로드 20 GB, Ollama에서 32K 컨텍스트, HumanEval 92.7입니다. 24 GB 카드에서는 Qwen3.8-27B(18 GB, 256K 컨텍스트)가 더 새롭지만 Qwen은 둘을 직접 비교하지 않았습니다. 둘 다 테스트하십시오. 도구가 이미 32B에 맞춰져 있다면 32B를 유지하십시오.' },
          { q: '어떤 양자화 수준을 써야 하나요?', a: 'Q4_K_M이 흔한 기본값으로, FP16 파일 크기의 약 3분의 1이며 품질 손실은 작은 편입니다. VRAM에 여유가 있고 최대 정확도를 원할 때만 Q8_0을 쓰십시오.' },
<<<<<<< HEAD
          { q: 'Cline에서 사용할 수 있나요?', a: '예. Cline은 Ollama 백엔드를 지원합니다. Cline 설정에서 모델을 <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> 또는 선택한 크기로 지정하십시오. Cline 개발팀은 2026년 12월 16일 <a href="https://www.replit.com/news/replit-acquires-cline">Replit에 합류</a>했으며 Cline은 계속 오픈 소스입니다. 또 다른 인기 도구였던 Continue.dev는 <a href="https://thenewstack.io/cursor-acquires-continue-coding/">개발이 종료</a>되었으므로(최종 버전 2.0.0) 새로 설정하지 마십시오.' },
=======
          { q: '이 모델들을 Cline에서 사용할 수 있나요?', a: '예. Cline은 Ollama를 제공자로 지원합니다. Cline 설정에서 모델을 <code>qwen3-coder:30b</code>, <code>qwen2.5-coder:14b</code> 또는 선택한 크기로 지정하십시오. Continue.dev는 더 이상 개발되지 않습니다.' },
>>>>>>> origin/main
          { q: 'Qwen Coder와 DeepSeek Coder 중 무엇이 나은가요?', a: 'Qwen에 더 새로운 로컬 코딩 모델이 있습니다. 12 GB GPU에서의 직접 비교는 <a href="/ko/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder 대 DeepSeek Coder</a>를 읽어 보십시오.' },
          { q: "여기서 비교한 모델보다 더 새로운 Qwen 모델이 있나요?", a: "네, Qwen4-35B-A3B입니다. <a href=\"https://github.com/QwenLM/Qwen4\">Qwen4 공식 저장소</a>에 따르면 Qwen은 2026년 12월 4일 오픈 웨이트를 공개했습니다. <a href=\"https://huggingface.co/Qwen/Qwen4-35B-A3B\">모델 카드</a>에는 35B 파라미터(활성 3B), Apache 2.0 라이선스, 기본 1,048,576 토큰 컨텍스트가 기재되어 있습니다. 위 표에 포함되어 있습니다. PromptQuorum은 Qwen4-35B-A3B를 테스트하지 않았습니다." },
          { q: "Qwen4-35B-A3B에는 메모리가 얼마나 필요한가요?", a: "Ollama 태그 <code>qwen4:35b-a3b</code>는 다운로드 크기가 36–37 GB이고 컨텍스트 창은 1M 토큰이라 24 GB GPU에는 들어가지 않습니다. 전문가 혼합(MoE) 모델은 토큰당 약 3B 파라미터만 활성화하지만 모든 가중치는 여전히 메모리에 있어야 하며, 긴 컨텍스트는 KV 캐시를 추가로 요구합니다. PromptQuorum은 테스트하지 않았습니다." },
          { q: "Qwen4-Coder가 있습니까?", a: "없습니다. Qwen은 Qwen4-Coder를 공개하지 않았습니다. <a href=\"https://github.com/QwenLM/Qwen4\">Qwen4 저장소</a>와 Hugging Face의 Qwen 조직에는 범용 모델인 Qwen4-35B-A3B(와 FP8 변형)만 있습니다. 코딩 전용 최신 Qwen은 Qwen3-Coder-Next(80B, 활성 3B, Ollama 52 GB)이며, 7B와 14B에서는 여전히 Qwen2.5-Coder입니다. PromptQuorum은 Qwen4-35B-A3B를 테스트하지 않았습니다." },
        ],
      },
      relatedReading: {
        title: '관련 글',
        items: [
          '[Qwen Coder 대 DeepSeek Coder](/ko/prompt-bites/qwen-coder-vs-deepseek-coder)',
          '[Ollama에서 Qwen3를 실행할 수 있나요?](/ko/prompt-bites/can-you-run-qwen3-on-ollama)',
          '[최고의 로컬 코딩 모델](/ko/power-local-llm/best-local-coding-models-2026)',
        ],
      },
    },
  },
}
