import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-en.webp',
    title: 'What Is Prompt Caching for Local LLMs?',
    seoTitle: 'Local LLM Prompt Caching: llama.cpp, Ollama, LM Studio',
    metaDescription: 'Local LLM prompt caching in llama.cpp, Ollama, LM Studio and vLLM: default behavior, how to check for cache hits and how to structure your prompts.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers wanting faster repeated local LLM inference through prompt or context caching',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Prompt caching stores the KV cache computed for a prompt\'s prefix, so a later request with the same beginning skips that work.</strong> It helps with fixed system prompts, reused documents and ongoing conversations, but not with requests that share nothing.',
    quickAnswerTop: {
      en: {
        question: 'What is prompt caching and when does it help local LLM inference?',
        answer: 'Prompt caching stores the computed key-value (KV) cache for a prompt\'s prefix so it doesn\'t need to be recomputed when a later request shares that same prefix — a fixed system prompt, a reused document, or earlier conversation turns. It cuts prompt-processing time significantly for repeated-prefix workloads, but provides no benefit when every request is unrelated.',
        bullets: [
          'Caches the KV cache for a prompt prefix, not the model\'s output',
          'Biggest win: long fixed system prompts, reused documents, multi-turn conversations',
          'No benefit for one-off requests with no shared prefix across calls',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Prompt caching stores the KV cache computed for a prompt\'s prefix, letting a later request reuse it instead of reprocessing the same tokens',
          'The bigger and more repeated the shared prefix, the bigger the speedup — a long, unchanging system prompt reused across thousands of requests benefits enormously',
          'Multi-turn conversations benefit automatically in most local serving setups, since each new turn shares the entire prior conversation as its prefix',
          'Caching only helps prompt processing (the input), not token generation (the output) — it reduces time-to-first-token, not tokens-per-second once generation starts',
          "Prompt caching and prefix caching mean reusing the KV cache across separate requests; the KV cache itself already exists inside every single generation",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Prompt caching stores the computed KV cache for a shared prompt prefix so later requests skip reprocessing it.' },
          { type: 'plain-terms', text: 'In plain terms: if many of your requests start with the same text, caching means the model only has to "read" that shared part once, not every time.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'How Caching Actually Speeds Things Up',
        content: [
          '<strong>Processing a prompt means the model computes a key-value (KV) representation for every input token before it can start generating a response.</strong> This step — prompt processing — happens before generation begins, and its cost scales with prompt length. Without caching, a 2,000-token system prompt gets fully reprocessed on every single request, even if it\'s byte-for-byte identical each time.',
          'Caching stores that computed KV representation for a given prefix, keyed to the exact token sequence. When a new request starts with the same tokens, the cached KV values are reused directly, and only the new, non-cached portion of the prompt needs processing. The practical effect is that time-to-first-token drops sharply for cache hits, since most of the input no longer needs recomputation.',
          'This is why multi-turn conversations benefit almost automatically: turn 3 of a conversation includes turns 1 and 2 as its prefix, so a caching-aware serving setup only processes the newly added turn, not the entire conversation history over again.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "Prompt Caching, Prefix Caching and KV Caching: How They Differ",
        content: [
          "<strong>Prompt caching, prefix caching and KV caching are related but not the same thing.</strong> The KV cache is the data structure: the key and value tensors a model computes for each token, which it keeps during generation so earlier tokens are not recomputed at every step. Every transformer inference engine has one, and it exists within a single request.",
          "Prefix caching and prompt caching both mean keeping that KV data and reusing it across separate requests. \"Prefix caching\" names the mechanism (matching a shared token prefix); \"prompt caching\" is the broader, user-facing term. vLLM calls its implementation automatic prefix caching: it caches the KV cache of earlier queries so a new query with the same prefix skips that computation. The llama.cpp server exposes the same idea as a per-request cache_prompt option, enabled by default, so only the part of the prompt that differs is processed.",
          "In short: KV caching happens inside every generation, while prompt or prefix caching carries the KV cache from one request to the next and depends on your serving tool and on an exact-match prefix. The table below shows what each of four common local tools does by default.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'Prompt Caching in llama.cpp, Ollama, LM Studio and vLLM',
        content: [
          '<strong>llama.cpp\'s server and vLLM reuse a shared prompt prefix by default, and Ollama requests it for you; what differs is how long the cache survives and what you can change.</strong> The details below come from each project\'s own documentation or source code, not from tests by us.',
        ],
        columns: ['Tool', 'Default behavior', 'Setting to check'],
        rows: [
          { 'Tool': 'llama.cpp server', 'Default behavior': 'Prompt caching on', 'Setting to check': '--cache-reuse, --cache-ram' },
          { 'Tool': 'Ollama', 'Default behavior': 'Requested automatically', 'Setting to check': 'keep_alive' },
          { 'Tool': 'LM Studio (MLX models)', 'Default behavior': 'KV cache checkpoints on disk', 'Setting to check': 'Idle TTL' },
          { 'Tool': 'vLLM', 'Default behavior': 'Prefix caching on', 'Setting to check': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [`--cache-prompt` is enabled by default](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N` (default 0, off) also tries to reuse later chunks by shifting the KV cache, and `--cache-ram` (default 8192 MiB) keeps earlier prompts in system RAM. `--slot-save-path` lets you save and restore a slot\'s cache to a file. With hybrid or sliding-window models, a prompt that changes before its end can only be reused from a saved checkpoint.',
          '**Ollama:** for GGUF models Ollama runs llama-server and [sends `cache_prompt: true` itself](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). Models stay loaded for [5 minutes by default](https://docs.ollama.com/faq); change that with `keep_alive` or `OLLAMA_KEEP_ALIVE`, because an unloaded model loses its in-memory cache. For MLX models, Ollama also keeps a conversation cache on disk (`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** its MLX engine (v1.8.5 or later) [saves KV cache checkpoints to disk](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) in 256-token blocks and restores the longest matching prefix; that disk cache is removed when the model is unloaded. For GGUF models, we found no switch for prompt caching in the LM Studio pages we checked. Models loaded on demand through the API are [unloaded after 60 idle minutes by default](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) is [on by default in the current source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py); `--no-enable-prefix-caching` turns it off. Only full blocks of tokens are reused. On a shared server, a per-request `cache_salt` [limits reuse to requests with the same salt](https://docs.vllm.ai/en/stable/design/prefix_caching/).',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'How to Check That the Cache Is Working',
        content: [
          '<strong>Send the same long prompt twice and read the cached-token count in the second response.</strong> A count near zero means the start of the request changed or the cached entry is gone.',
        ],
        items: [
          '**llama.cpp:** `timings.cache_n` is the number of prompt tokens reused, `prompt_n` the number processed.',
          '**Ollama:** `prompt_eval_cached_count` [counts the prompt tokens that came from the cache](https://docs.ollama.com/api/usage).',
          '**vLLM:** start with `--enable-prompt-tokens-details` and read `usage.prompt_tokens_details.cached_tokens`, or compare the `vllm:prefix_cache_hits` and `vllm:prefix_cache_queries` metrics.',
          '**If there are no hits:** look for a timestamp or random ID near the start, an edited earlier message, a changed model or a model that was unloaded between the two requests (which clears its in-memory cache).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'Structuring Prompts to Actually Benefit',
        items: [
          '**Put shared, unchanging content first.** System prompts, instructions, and reference documents that stay identical across requests should come before the variable, request-specific content — caching only works on an exact-match prefix, so anything before the first point of difference is what gets reused.',
          '**Keep the shared prefix byte-identical across requests.** Even a single-character difference in a system prompt (a timestamp, a random ID) breaks the prefix match and forces full reprocessing — move any per-request variation to the end of the prompt, after the reusable content.',
          '**Don\'t expect caching to help unrelated, one-off requests.** If your workload is mostly single-shot questions with no shared setup, there\'s nothing for caching to reuse — the technique\'s value is proportional to how much of your traffic actually shares a common prefix.',
          '**Long-running conversations benefit most from cache retention settings.** Check how long your serving setup keeps cached prefixes before evicting them — a cache that\'s evicted too aggressively won\'t help conversations with gaps between turns.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does prompt caching change the model\'s output?',
            a: "In principle no — caching reuses the same computed KV values instead of recomputing them, so it changes speed, not model behavior or quality. In practice the llama.cpp server documentation notes that results are not guaranteed to be bit-for-bit identical across different batch sizes, so tiny numerical differences between a cached and an uncached run are possible.",
          },
          {
            q: 'Does prompt caching help token generation speed, or just the initial response time?',
            a: 'Only the initial response time (time-to-first-token). Once generation starts, tokens are still produced one at a time at the same generation speed regardless of caching — caching eliminates redundant prompt-processing work, not the generation step itself.',
          },
          {
            q: 'How much VRAM does caching use?',
            a: 'Cached KV data for the active context sits in the same memory as the model (VRAM when the model runs on a GPU) and grows with context length and the number of parallel conversations. Some tools also keep older prompts elsewhere: llama-server has a prompt cache in system RAM (`--cache-ram`, default 8192 MiB), and LM Studio\'s MLX engine writes checkpoints to disk.',
          },
          {
            q: 'Does every local serving tool support prompt caching?',
            a: 'Support and default behavior vary by tool — some cache automatically for multi-turn use within a session, others require explicit configuration, and cache retention (how long a prefix stays cached before eviction) is also tool-specific. Check your specific serving tool\'s documentation for its caching behavior and any settings that control it.',
          },
          {
            q: "Is prompt caching the same as KV caching?",
            a: "No. The KV cache is the per-token key and value data a model keeps while generating, and it exists in every request. Prompt caching (also called prefix caching) is the reuse of that KV data across separate requests that share the same beginning, so the shared part is not computed again.",
          },
          {
            q: "What is prefix caching?",
            a: "Prefix caching is the mechanism behind prompt caching: the serving engine stores the KV cache for a sequence of tokens and, when a new request starts with exactly the same tokens, reuses it and processes only the remaining suffix. It requires an exact token-for-token match from the start of the prompt, and it speeds up prompt processing only, not token generation.",
          },
          {
            q: 'Does Ollama cache prompts?',
            a: 'Yes, for a shared prefix. For GGUF models Ollama asks llama-server to cache the prompt on its own, and `prompt_eval_cached_count` in the response shows how many tokens were reused. By default the model is unloaded after 5 minutes without requests, which drops the in-memory cache; `keep_alive` changes that.',
          },
          {
            q: 'Does LM Studio cache prompts?',
            a: 'For MLX models, yes: LM Studio\'s MLX engine saves KV cache checkpoints and reuses the longest matching prefix until the entry is evicted or the model is unloaded. For GGUF models we found no prompt cache switch in the LM Studio pages we checked, so compare the time to first token on a repeated prompt.',
          },
          {
            q: 'Why is my prompt cache not working?',
            a: 'The usual causes are a change near the start of the request (timestamp, random ID, edited history), a model that was unloaded between requests, or a cache that was evicted to make room. Hybrid and sliding-window models can also need a saved checkpoint to reuse a prefix.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-de.webp',
    title: 'Was ist Prompt-Caching für lokale LLMs?',
    seoTitle: 'Was ist Prompt-Caching? llama.cpp, Ollama, LM Studio',
    metaDescription: 'Prompt-Caching bei lokalen LLMs in llama.cpp, Ollama, LM Studio und vLLM: Standardverhalten, Cache-Treffer prüfen und Prompts richtig aufbauen.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die durch Prompt- oder Kontext-Caching schnellere wiederholte lokale LLM-Inferenz erzielen möchten',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Prompt-Caching speichert den KV-Cache für das Präfix eines Prompts, sodass eine spätere Anfrage mit gleichem Anfang diese Arbeit überspringt.</strong> Das hilft bei festen System-Prompts, wiederverwendeten Dokumenten und laufenden Gesprächen, nicht aber bei Anfragen ohne Gemeinsamkeiten.',
    quickAnswerTop: {
      de: {
        question: 'Was ist Prompt-Caching und wann hilft es bei lokaler LLM-Inferenz?',
        answer: 'Prompt-Caching speichert den berechneten Key-Value-(KV)-Cache für das Präfix eines Prompts, sodass er nicht neu berechnet werden muss, wenn eine spätere Anfrage dasselbe Präfix teilt — einen festen System-Prompt, ein wiederverwendetes Dokument oder frühere Gesprächsrunden. Das verkürzt die Prompt-Verarbeitungszeit bei Workloads mit wiederholtem Präfix deutlich, bringt aber keinen Vorteil, wenn jede Anfrage unabhängig ist.',
        bullets: [
          'Speichert den KV-Cache für ein Prompt-Präfix, nicht die Ausgabe des Modells',
          'Größter Vorteil: lange feste System-Prompts, wiederverwendete Dokumente, mehrstufige Gespräche',
          'Kein Vorteil bei Einzelanfragen ohne gemeinsames Präfix über mehrere Aufrufe hinweg',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Prompt-Caching speichert den für das Präfix eines Prompts berechneten KV-Cache, sodass eine spätere Anfrage ihn wiederverwenden kann, statt dieselben Token erneut zu verarbeiten',
          'Je größer und häufiger wiederholt das gemeinsame Präfix ist, desto größer der Geschwindigkeitsgewinn — ein langer, unveränderter System-Prompt, der bei Tausenden Anfragen wiederverwendet wird, profitiert enorm',
          'Mehrstufige Gespräche profitieren in den meisten lokalen Serving-Setups automatisch, da jede neue Runde das gesamte bisherige Gespräch als Präfix teilt',
          'Caching hilft nur bei der Prompt-Verarbeitung (der Eingabe), nicht bei der Token-Generierung (der Ausgabe) — es verkürzt die Zeit bis zum ersten Token, nicht die Tokens pro Sekunde nach Beginn der Generierung',
          "Prompt-Caching und Präfix-Caching bedeuten, den KV-Cache über getrennte Anfragen hinweg wiederzuverwenden; der KV-Cache selbst existiert bereits in jeder einzelnen Generierung",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Prompt-Caching speichert den berechneten KV-Cache für ein gemeinsames Prompt-Präfix, sodass spätere Anfragen die erneute Verarbeitung überspringen.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Wenn viele Ihrer Anfragen mit demselben Text beginnen, bedeutet Caching, dass das Modell diesen gemeinsamen Teil nur einmal „lesen" muss, nicht jedes Mal.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Wie Caching die Verarbeitung tatsächlich beschleunigt',
        content: [
          '<strong>Die Verarbeitung eines Prompts bedeutet, dass das Modell für jedes Eingabe-Token eine Key-Value-(KV)-Repräsentation berechnet, bevor es mit der Generierung der Antwort beginnen kann.</strong> Dieser Schritt — die Prompt-Verarbeitung — findet vor Beginn der Generierung statt, und seine Kosten skalieren mit der Prompt-Länge. Ohne Caching wird ein langer System-Prompt bei jeder einzelnen Anfrage vollständig neu verarbeitet, selbst wenn er jedes Mal byte-identisch ist.',
          'Caching speichert diese berechnete KV-Repräsentation für ein gegebenes Präfix, verknüpft mit der exakten Token-Sequenz. Beginnt eine neue Anfrage mit denselben Token, werden die zwischengespeicherten KV-Werte direkt wiederverwendet, und nur der neue, nicht zwischengespeicherte Teil des Prompts muss verarbeitet werden. In der Praxis sinkt dadurch die Zeit bis zum ersten Token bei Cache-Treffern deutlich, da der Großteil der Eingabe nicht neu berechnet werden muss.',
          'Deshalb profitieren mehrstufige Gespräche fast automatisch: Runde 3 eines Gesprächs enthält die Runden 1 und 2 als Präfix, sodass ein caching-bewusstes Serving-Setup nur die neueste Runde verarbeitet, nicht den gesamten Gesprächsverlauf erneut.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "Prompt-Caching, Präfix-Caching und KV-Caching: die Unterschiede",
        content: [
          "<strong>Prompt-Caching, Präfix-Caching und KV-Caching sind verwandt, aber nicht dasselbe.</strong> Der KV-Cache ist die Datenstruktur: die Key- und Value-Tensoren, die ein Modell für jedes Token berechnet und während der Generierung behält, damit frühere Token nicht bei jedem Schritt neu berechnet werden. Jede Transformer-Inferenz-Engine hat einen, und er existiert innerhalb einer einzelnen Anfrage.",
          "Präfix-Caching und Prompt-Caching bedeuten beide, diese KV-Daten aufzubewahren und über getrennte Anfragen hinweg wiederzuverwenden. „Präfix-Caching“ benennt den Mechanismus (Abgleich eines gemeinsamen Token-Präfixes), „Prompt-Caching“ ist der weitere, anwendernahe Begriff. vLLM nennt seine Umsetzung Automatic Prefix Caching: Sie speichert den KV-Cache früherer Anfragen, sodass eine neue Anfrage mit demselben Präfix diese Berechnung überspringt. Der llama.cpp-Server bietet dieselbe Idee als Option cache_prompt pro Anfrage an, standardmäßig aktiviert, sodass nur der abweichende Teil des Prompts verarbeitet wird.",
          "Kurz gesagt: KV-Caching findet in jeder Generierung statt, während Prompt- oder Präfix-Caching den KV-Cache von einer Anfrage zur nächsten mitnimmt und vom Serving-Tool sowie einem exakt übereinstimmenden Präfix abhängt. Die folgende Tabelle zeigt, was vier verbreitete lokale Tools standardmäßig tun.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'Prompt-Caching in llama.cpp, Ollama, LM Studio und vLLM',
        content: [
          '<strong>Der llama.cpp-Server und vLLM verwenden ein gemeinsames Prompt-Präfix standardmäßig wieder, und Ollama fordert das selbst an; die Unterschiede liegen darin, wie lange der Cache erhalten bleibt und was Sie ändern können.</strong> Die Angaben stammen aus der Dokumentation oder dem Quellcode der jeweiligen Projekte, nicht aus eigenen Tests.',
        ],
        columns: ['Tool', 'Standardverhalten', 'Wichtige Einstellung'],
        rows: [
          { 'Tool': 'llama.cpp-Server', 'Standardverhalten': 'Prompt-Caching aktiv', 'Wichtige Einstellung': '--cache-reuse, --cache-ram' },
          { 'Tool': 'Ollama', 'Standardverhalten': 'Wird automatisch angefordert', 'Wichtige Einstellung': 'keep_alive' },
          { 'Tool': 'LM Studio (MLX-Modelle)', 'Standardverhalten': 'KV-Cache-Checkpoints auf Platte', 'Wichtige Einstellung': 'Idle TTL' },
          { 'Tool': 'vLLM', 'Standardverhalten': 'Präfix-Caching aktiv', 'Wichtige Einstellung': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [`--cache-prompt` ist standardmäßig aktiv](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N` (Standard 0, aus) versucht zusätzlich, spätere Blöcke durch Verschieben im KV-Cache wiederzuverwenden, und `--cache-ram` (Standard 8192 MiB) hält frühere Prompts im Arbeitsspeicher. Mit `--slot-save-path` können Sie den Cache eines Slots in eine Datei sichern und wiederherstellen. Bei Hybrid- oder Sliding-Window-Modellen lässt sich ein Prompt, der sich vor seinem Ende ändert, nur ab einem gespeicherten Checkpoint wiederverwenden.',
          '**Ollama:** Für GGUF-Modelle startet Ollama llama-server und [sendet `cache_prompt: true` selbst](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). Modelle bleiben [standardmäßig 5 Minuten geladen](https://docs.ollama.com/faq); ändern Sie das mit `keep_alive` oder `OLLAMA_KEEP_ALIVE`, denn ein entladenes Modell verliert seinen Cache im Speicher. Für MLX-Modelle hält Ollama zusätzlich einen Gesprächs-Cache auf der Platte (`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** Die MLX-Engine (ab v1.8.5) [speichert KV-Cache-Checkpoints auf der Platte](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) in Blöcken zu 256 Token und stellt das längste passende Präfix wieder her; dieser Platten-Cache wird beim Entladen des Modells gelöscht. Für GGUF-Modelle haben wir in den geprüften LM-Studio-Seiten keinen Schalter für Prompt-Caching gefunden. Über die API bei Bedarf geladene Modelle werden [standardmäßig nach 60 Minuten Leerlauf entladen](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** [Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) ist [im aktuellen Quellcode standardmäßig aktiv](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py); `--no-enable-prefix-caching` schaltet es ab. Wiederverwendet werden nur vollständige Token-Blöcke. Auf einem gemeinsam genutzten Server [beschränkt ein `cache_salt` pro Anfrage die Wiederverwendung](https://docs.vllm.ai/en/stable/design/prefix_caching/) auf Anfragen mit demselben Salt.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'So prüfen Sie, ob der Cache greift',
        content: [
          '<strong>Senden Sie denselben langen Prompt zweimal und lesen Sie in der zweiten Antwort die Zahl der Cache-Token ab.</strong> Ein Wert nahe null bedeutet, dass sich der Anfang der Anfrage geändert hat oder der Eintrag nicht mehr vorhanden ist.',
        ],
        items: [
          '**llama.cpp:** `timings.cache_n` ist die Zahl der wiederverwendeten Prompt-Token, `prompt_n` die der verarbeiteten.',
          '**Ollama:** `prompt_eval_cached_count` [gibt an, wie viele Prompt-Token aus dem Cache gelesen wurden](https://docs.ollama.com/api/usage).',
          '**vLLM:** Starten Sie mit `--enable-prompt-tokens-details` und lesen Sie `usage.prompt_tokens_details.cached_tokens`, oder vergleichen Sie die Metriken `vllm:prefix_cache_hits` und `vllm:prefix_cache_queries`.',
          '**Keine Treffer?** Suchen Sie nach einem Zeitstempel oder einer Zufalls-ID am Anfang, einer bearbeiteten früheren Nachricht, einem anderen Modell oder einem zwischen den Anfragen entladenen Modell (das Entladen leert den Cache im Speicher).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'Prompts so strukturieren, dass sie wirklich profitieren',
        items: [
          '**Gemeinsamen, unveränderten Inhalt zuerst platzieren.** System-Prompts, Anweisungen und Referenzdokumente, die über Anfragen hinweg identisch bleiben, sollten vor dem variablen, anfragespezifischen Inhalt stehen — Caching funktioniert nur bei einem exakt übereinstimmenden Präfix, also wird alles vor der ersten Abweichung wiederverwendet.',
          '**Das gemeinsame Präfix über Anfragen hinweg byte-identisch halten.** Schon ein einzelnes Zeichen Unterschied in einem System-Prompt (ein Zeitstempel, eine zufällige ID) bricht die Präfix-Übereinstimmung und erzwingt vollständige Neuverarbeitung — jede anfragespezifische Variation ans Ende des Prompts verschieben, nach dem wiederverwendbaren Inhalt.',
          '**Bei unabhängigen Einzelanfragen keinen Nutzen von Caching erwarten.** Wenn Ihr Workload größtenteils aus einmaligen Fragen ohne gemeinsamen Aufbau besteht, gibt es nichts, was Caching wiederverwenden könnte — der Wert der Technik ist proportional dazu, wie viel Ihres Traffics tatsächlich ein gemeinsames Präfix teilt.',
          '**Lang laufende Gespräche profitieren am meisten von den Cache-Aufbewahrungseinstellungen.** Prüfen Sie, wie lange Ihr Serving-Setup zwischengespeicherte Präfixe hält, bevor sie verdrängt werden — ein zu aggressiv geleertes Cache hilft Gesprächen mit Pausen zwischen den Runden nicht.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ändert Prompt-Caching die Ausgabe des Modells?',
            a: "Im Prinzip nein — Caching verwendet dieselben berechneten KV-Werte wieder, statt sie neu zu berechnen, und ändert daher die Geschwindigkeit, nicht Verhalten oder Qualität des Modells. In der Praxis weist die Dokumentation des llama.cpp-Servers darauf hin, dass Ergebnisse bei unterschiedlichen Batch-Größen nicht garantiert bitgenau identisch sind; winzige numerische Abweichungen zwischen einem Lauf mit und ohne Cache sind daher möglich.",
          },
          {
            q: 'Hilft Prompt-Caching bei der Geschwindigkeit der Token-Generierung oder nur bei der anfänglichen Antwortzeit?',
            a: 'Nur bei der anfänglichen Antwortzeit (Zeit bis zum ersten Token). Sobald die Generierung beginnt, werden Token weiterhin einzeln mit derselben Generierungsgeschwindigkeit erzeugt, unabhängig vom Caching — Caching eliminiert redundante Prompt-Verarbeitungsarbeit, nicht den Generierungsschritt selbst.',
          },
          {
            q: 'Wie viel VRAM benötigt Caching?',
            a: 'Die KV-Daten des aktiven Kontexts liegen im selben Speicher wie das Modell (im VRAM, wenn das Modell auf der GPU läuft) und wachsen mit der Kontextlänge und der Zahl paralleler Gespräche. Manche Tools halten ältere Prompts zusätzlich anderswo: llama-server hat einen Prompt-Cache im Arbeitsspeicher (`--cache-ram`, Standard 8192 MiB), und die MLX-Engine von LM Studio schreibt Checkpoints auf die Platte.',
          },
          {
            q: 'Unterstützt jedes lokale Serving-Tool Prompt-Caching?',
            a: 'Unterstützung und Standardverhalten variieren je nach Tool — manche cachen automatisch für mehrstufige Nutzung innerhalb einer Sitzung, andere erfordern explizite Konfiguration, und auch die Cache-Aufbewahrung (wie lange ein Präfix vor der Verdrängung zwischengespeichert bleibt) ist tool-spezifisch. Prüfen Sie die Dokumentation Ihres jeweiligen Serving-Tools für dessen Caching-Verhalten und steuernde Einstellungen.',
          },
          {
            q: "Ist Prompt-Caching dasselbe wie KV-Caching?",
            a: "Nein. Der KV-Cache sind die Key- und Value-Daten pro Token, die ein Modell während der Generierung hält, und er existiert in jeder Anfrage. Prompt-Caching (auch Präfix-Caching genannt) ist die Wiederverwendung dieser KV-Daten über getrennte Anfragen mit gleichem Anfang hinweg, sodass der gemeinsame Teil nicht erneut berechnet wird.",
          },
          {
            q: "Was ist Präfix-Caching?",
            a: "Präfix-Caching ist der Mechanismus hinter Prompt-Caching: Die Serving-Engine speichert den KV-Cache für eine Token-Folge und verwendet ihn bei einer neuen Anfrage, die mit exakt denselben Token beginnt, wieder und verarbeitet nur den übrigen Rest. Es erfordert eine Token-für-Token-Übereinstimmung ab dem Prompt-Anfang und beschleunigt nur die Prompt-Verarbeitung, nicht die Token-Generierung.",
          },
          {
            q: 'Speichert Ollama Prompts im Cache?',
            a: 'Ja, bei gemeinsamem Präfix. Für GGUF-Modelle fordert Ollama bei llama-server selbst das Prompt-Caching an, und `prompt_eval_cached_count` in der Antwort zeigt, wie viele Token wiederverwendet wurden. Standardmäßig wird das Modell nach 5 Minuten ohne Anfragen entladen, wodurch der Cache im Speicher verloren geht; `keep_alive` ändert das.',
          },
          {
            q: 'Hat LM Studio Prompt-Caching?',
            a: 'Bei MLX-Modellen ja: Die MLX-Engine speichert KV-Cache-Checkpoints und verwendet das längste passende Präfix wieder, bis der Eintrag verdrängt oder das Modell entladen wird. Für GGUF-Modelle haben wir in den geprüften LM-Studio-Seiten keinen Schalter gefunden; vergleichen Sie daher die Zeit bis zum ersten Token bei einem wiederholten Prompt.',
          },
          {
            q: 'Warum funktioniert mein Prompt-Cache nicht?',
            a: 'Typische Ursachen sind eine Änderung nahe am Anfang der Anfrage (Zeitstempel, Zufalls-ID, bearbeiteter Verlauf), ein zwischen den Anfragen entladenes Modell oder ein aus Platzgründen verdrängter Eintrag. Hybrid- und Sliding-Window-Modelle brauchen zudem teils einen gespeicherten Checkpoint, um ein Präfix wiederzuverwenden.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-fr.webp',
    title: "Qu'est-ce que le cache de prompt pour les LLM locaux ?",
    seoTitle: 'Cache de prompt local : llama.cpp, Ollama, LM Studio',
    metaDescription: 'Cache de prompt pour LLM locaux avec llama.cpp, Ollama, LM Studio et vLLM : comportement par défaut, vérification des hits et structure des prompts.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: "Développeurs souhaitant accélérer l'inférence LLM locale répétée grâce au cache de prompt ou de contexte",
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Le cache de prompt stocke le cache KV du préfixe d\'un prompt, afin qu\'une requête au même début évite ce calcul.</strong> Il aide avec les prompts système fixes, les documents réutilisés et les conversations en cours, pas avec des requêtes sans rien en commun.',
    quickAnswerTop: {
      fr: {
        question: "Qu'est-ce que le cache de prompt et quand aide-t-il l'inférence LLM locale ?",
        answer: "Le cache de prompt stocke le cache clé-valeur (KV) calculé pour le préfixe d'un prompt, afin qu'il n'ait pas besoin d'être recalculé lorsqu'une requête ultérieure partage ce même préfixe — un prompt système fixe, un document réutilisé, ou des tours de conversation précédents. Cela réduit nettement le temps de traitement du prompt pour les charges de travail à préfixe répété, mais n'apporte aucun bénéfice lorsque chaque requête est indépendante.",
        bullets: [
          "Met en cache le cache KV d'un préfixe de prompt, pas la sortie du modèle",
          'Gain le plus important : longs prompts système fixes, documents réutilisés, conversations à plusieurs tours',
          "Aucun bénéfice pour les requêtes isolées sans préfixe partagé entre les appels",
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Le cache de prompt stocke le cache KV calculé pour le préfixe d'un prompt, permettant à une requête ultérieure de le réutiliser au lieu de retraiter les mêmes tokens",
          "Plus le préfixe partagé est long et répété, plus le gain de vitesse est important — un prompt système long et inchangé, réutilisé pour des milliers de requêtes, en bénéficie énormément",
          "Les conversations à plusieurs tours en profitent automatiquement dans la plupart des configurations de serving locales, car chaque nouveau tour partage toute la conversation précédente comme préfixe",
          "Le cache n'aide que le traitement du prompt (l'entrée), pas la génération de tokens (la sortie) — il réduit le délai avant le premier token, pas le nombre de tokens par seconde une fois la génération lancée",
          "Le cache de prompt et le cache de préfixe consistent à réutiliser le cache KV entre requêtes distinctes ; le cache KV lui-même existe déjà dans chaque génération",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le cache de prompt stocke le cache KV calculé pour un préfixe de prompt partagé, afin que les requêtes ultérieures évitent de le retraiter.' },
          { type: 'plain-terms', text: "En clair : si beaucoup de vos requêtes commencent par le même texte, le cache permet au modèle de ne « lire » cette partie commune qu'une seule fois, pas à chaque fois." },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Comment le cache accélère réellement les choses',
        content: [
          "<strong>Traiter un prompt signifie que le modèle calcule une représentation clé-valeur (KV) pour chaque token d'entrée avant de pouvoir commencer à générer une réponse.</strong> Cette étape — le traitement du prompt — a lieu avant le début de la génération, et son coût augmente avec la longueur du prompt. Sans cache, un prompt système de 2 000 tokens est entièrement retraité à chaque requête, même s'il est identique au bit près à chaque fois.",
          "Le cache stocke cette représentation KV calculée pour un préfixe donné, indexée sur la séquence de tokens exacte. Lorsqu'une nouvelle requête commence par les mêmes tokens, les valeurs KV mises en cache sont directement réutilisées, et seule la partie nouvelle, non mise en cache, du prompt doit être traitée. En pratique, le délai avant le premier token chute nettement pour les correspondances en cache, puisque la majeure partie de l'entrée n'a plus besoin d'être recalculée.",
          "C'est pourquoi les conversations à plusieurs tours en profitent presque automatiquement : le tour 3 d'une conversation inclut les tours 1 et 2 comme préfixe, donc une configuration de serving qui gère le cache ne traite que le tour le plus récent, pas tout l'historique de la conversation.",
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "Cache de prompt, cache de préfixe et cache KV : les différences",
        content: [
          "<strong>Le cache de prompt, le cache de préfixe et le cache KV sont liés mais ne sont pas la même chose.</strong> Le cache KV est la structure de données : les tenseurs clés et valeurs que le modèle calcule pour chaque token et conserve pendant la génération afin de ne pas recalculer les tokens précédents à chaque étape. Tout moteur d'inférence de type transformer en possède un, et il existe au sein d'une seule requête.",
          "Le cache de préfixe et le cache de prompt désignent tous deux la conservation de ces données KV et leur réutilisation entre requêtes distinctes. « Cache de préfixe » nomme le mécanisme (faire correspondre un préfixe de tokens partagé) ; « cache de prompt » est le terme plus large, orienté utilisateur. vLLM appelle son implémentation automatic prefix caching : elle met en cache le cache KV des requêtes précédentes pour qu'une nouvelle requête au même préfixe évite ce calcul. Le serveur llama.cpp propose la même idée via l'option cache_prompt, par requête et activée par défaut, de sorte que seule la partie différente du prompt est traitée.",
          "En bref : le cache KV intervient dans chaque génération, tandis que le cache de prompt ou de préfixe transporte le cache KV d'une requête à la suivante et dépend de votre outil de serving et d'un préfixe strictement identique. Le tableau ci-dessous indique ce que font par défaut quatre outils locaux courants.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'Le cache de prompt dans llama.cpp, Ollama, LM Studio et vLLM',
        content: [
          '<strong>Le serveur llama.cpp et vLLM réutilisent par défaut un préfixe de prompt partagé, et Ollama le demande pour vous ; la différence porte sur la durée de vie du cache et sur ce que vous pouvez régler.</strong> Ces informations viennent de la documentation ou du code source de chaque projet, et non de nos propres tests.',
        ],
        columns: ['Outil', 'Comportement par défaut', 'Réglage à vérifier'],
        rows: [
          { 'Outil': 'Serveur llama.cpp', 'Comportement par défaut': 'Cache de prompt activé', 'Réglage à vérifier': '--cache-reuse, --cache-ram' },
          { 'Outil': 'Ollama', 'Comportement par défaut': 'Demandé automatiquement', 'Réglage à vérifier': 'keep_alive' },
          { 'Outil': 'LM Studio (modèles MLX)', 'Comportement par défaut': 'Points de contrôle KV sur disque', 'Réglage à vérifier': 'Idle TTL' },
          { 'Outil': 'vLLM', 'Comportement par défaut': 'Cache de préfixe activé', 'Réglage à vérifier': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp :** [`--cache-prompt` est activé par défaut](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N` (0 par défaut, désactivé) tente aussi de réutiliser des blocs plus loin en décalant le cache KV, et `--cache-ram` (8192 MiB par défaut) conserve d\'anciens prompts en mémoire vive. `--slot-save-path` permet d\'enregistrer et de restaurer le cache d\'un slot dans un fichier. Avec les modèles hybrides ou à fenêtre glissante, un prompt modifié avant sa fin ne peut être réutilisé qu\'à partir d\'un point de contrôle enregistré.',
          '**Ollama :** pour les modèles GGUF, Ollama lance llama-server et [envoie lui-même `cache_prompt: true`](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). Les modèles restent chargés [5 minutes par défaut](https://docs.ollama.com/faq) ; modifiez-le avec `keep_alive` ou `OLLAMA_KEEP_ALIVE`, car un modèle déchargé perd son cache en mémoire. Pour les modèles MLX, Ollama garde aussi un cache de conversation sur disque (`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio :** son moteur MLX (v1.8.5 ou ultérieur) [enregistre des points de contrôle du cache KV sur disque](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) par blocs de 256 tokens et restaure le plus long préfixe correspondant ; ce cache disque est supprimé au déchargement du modèle. Pour les modèles GGUF, nous n\'avons trouvé aucun interrupteur de cache de prompt dans les pages LM Studio consultées. Les modèles chargés à la demande via l\'API sont [déchargés après 60 minutes d\'inactivité par défaut](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM :** l\'[automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) est [activé par défaut dans le code actuel](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py) ; `--no-enable-prefix-caching` le désactive. Seuls des blocs complets de tokens sont réutilisés. Sur un serveur partagé, un `cache_salt` par requête [limite la réutilisation](https://docs.vllm.ai/en/stable/design/prefix_caching/) aux requêtes portant le même sel.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'Vérifier que le cache fonctionne',
        content: [
          '<strong>Envoyez deux fois le même long prompt et lisez le nombre de tokens en cache dans la seconde réponse.</strong> Une valeur proche de zéro signifie que le début de la requête a changé ou que l\'entrée n\'existe plus.',
        ],
        items: [
          '**llama.cpp :** `timings.cache_n` est le nombre de tokens de prompt réutilisés, `prompt_n` le nombre traité.',
          '**Ollama :** `prompt_eval_cached_count` [indique combien de tokens du prompt ont été lus dans le cache](https://docs.ollama.com/api/usage).',
          '**vLLM :** démarrez avec `--enable-prompt-tokens-details` et lisez `usage.prompt_tokens_details.cached_tokens`, ou comparez les métriques `vllm:prefix_cache_hits` et `vllm:prefix_cache_queries`.',
          '**Aucun hit ?** Cherchez un horodatage ou un identifiant aléatoire au début, un ancien message modifié, un changement de modèle ou un modèle déchargé entre les deux requêtes (ce qui vide son cache en mémoire).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'Structurer les prompts pour vraiment en profiter',
        items: [
          "**Placez le contenu partagé et invariable en premier.** Les prompts système, instructions et documents de référence qui restent identiques entre les requêtes doivent précéder le contenu variable propre à chaque requête — le cache ne fonctionne que sur un préfixe correspondant exactement, donc tout ce qui précède le premier point de différence est ce qui sera réutilisé.",
          "**Gardez le préfixe partagé identique au bit près entre les requêtes.** Ne serait-ce qu'un seul caractère de différence dans un prompt système (un horodatage, un identifiant aléatoire) rompt la correspondance du préfixe et force un retraitement complet — déplacez toute variation propre à la requête à la fin du prompt, après le contenu réutilisable.",
          "**Ne comptez pas sur le cache pour des requêtes isolées et indépendantes.** Si votre charge de travail est surtout composée de questions ponctuelles sans configuration partagée, il n'y a rien à réutiliser pour le cache — la valeur de la technique est proportionnelle à la part de votre trafic qui partage réellement un préfixe commun.",
          "**Les conversations longues bénéficient le plus des paramètres de rétention du cache.** Vérifiez combien de temps votre configuration de serving conserve les préfixes en cache avant de les évincer — un cache évincé trop agressivement n'aidera pas les conversations avec des pauses entre les tours.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le cache de prompt modifie-t-il la sortie du modèle ?',
            a: "En principe non — le cache réutilise les mêmes valeurs KV déjà calculées au lieu de les recalculer, il change donc la vitesse, pas le comportement ni la qualité du modèle. En pratique, la documentation du serveur llama.cpp précise que les résultats ne sont pas garantis identiques au bit près selon la taille de lot ; de minimes écarts numériques entre une exécution avec et sans cache sont donc possibles.",
          },
          {
            q: 'Le cache de prompt améliore-t-il la vitesse de génération des tokens, ou seulement le temps de réponse initial ?',
            a: "Seulement le temps de réponse initial (délai avant le premier token). Une fois la génération lancée, les tokens continuent d'être produits un par un à la même vitesse de génération, indépendamment du cache — le cache élimine le travail redondant de traitement du prompt, pas l'étape de génération elle-même.",
          },
          {
            q: 'Quelle quantité de VRAM le cache utilise-t-il ?',
            a: 'Les données KV du contexte actif occupent la même mémoire que le modèle (la VRAM lorsqu\'il tourne sur un GPU) et augmentent avec la longueur du contexte et le nombre de conversations parallèles. Certains outils conservent aussi d\'anciens prompts ailleurs : llama-server dispose d\'un cache de prompts en mémoire vive (`--cache-ram`, 8192 MiB par défaut) et le moteur MLX de LM Studio écrit des points de contrôle sur disque.',
          },
          {
            q: 'Tous les outils de serving locaux prennent-ils en charge le cache de prompt ?',
            a: "La prise en charge et le comportement par défaut varient selon l'outil — certains mettent en cache automatiquement pour un usage à plusieurs tours au sein d'une session, d'autres nécessitent une configuration explicite, et la rétention du cache (durée pendant laquelle un préfixe reste en cache avant éviction) est également spécifique à chaque outil. Consultez la documentation de votre outil de serving pour connaître son comportement de cache et les paramètres qui le contrôlent.",
          },
          {
            q: "Le cache de prompt est-il la même chose que le cache KV ?",
            a: "Non. Le cache KV correspond aux données clés et valeurs par token que le modèle conserve pendant la génération, et il existe dans chaque requête. Le cache de prompt (ou cache de préfixe) est la réutilisation de ces données KV entre requêtes distinctes qui partagent le même début, afin que la partie commune ne soit pas recalculée.",
          },
          {
            q: "Qu'est-ce que le cache de préfixe ?",
            a: "Le cache de préfixe est le mécanisme qui sous-tend le cache de prompt : le moteur de serving stocke le cache KV d'une séquence de tokens et, lorsqu'une nouvelle requête commence par exactement les mêmes tokens, le réutilise et ne traite que le reste. Il exige une correspondance token par token dès le début du prompt et n'accélère que le traitement du prompt, pas la génération de tokens.",
          },
          {
            q: 'Ollama met-il les prompts en cache ?',
            a: 'Oui, pour un préfixe partagé. Pour les modèles GGUF, Ollama demande lui-même à llama-server de mettre le prompt en cache, et `prompt_eval_cached_count` dans la réponse indique le nombre de tokens réutilisés. Par défaut, le modèle est déchargé après 5 minutes sans requête, ce qui efface le cache en mémoire ; `keep_alive` modifie ce délai.',
          },
          {
            q: 'LM Studio met-il les prompts en cache ?',
            a: 'Pour les modèles MLX, oui : le moteur MLX enregistre des points de contrôle du cache KV et réutilise le plus long préfixe correspondant jusqu\'à l\'éviction de l\'entrée ou au déchargement du modèle. Pour les modèles GGUF, nous n\'avons trouvé aucun interrupteur dans les pages LM Studio consultées ; comparez donc le délai avant le premier token sur un prompt répété.',
          },
          {
            q: 'Pourquoi mon cache de prompt ne fonctionne-t-il pas ?',
            a: 'Les causes habituelles sont un changement près du début de la requête (horodatage, identifiant aléatoire, historique modifié), un modèle déchargé entre deux requêtes ou une entrée évincée pour faire de la place. Les modèles hybrides ou à fenêtre glissante peuvent aussi exiger un point de contrôle enregistré.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-ja.webp',
    title: 'ローカルLLMのプロンプトキャッシュとは？',
    seoTitle: 'ローカルLLMのプロンプトキャッシュとOllama',
    metaDescription: 'llama.cpp、Ollama、LM Studio、vLLMのプロンプトキャッシュを解説。デフォルトの挙動、キャッシュヒットの確認方法、効果が出るプロンプトの組み立て方をまとめます。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'プロンプトキャッシュやコンテキストキャッシュで繰り返しのローカルLLM推論を高速化したい開発者',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>プロンプトキャッシュは、プロンプトのプレフィックス（先頭部分）の中間計算結果（KVキャッシュ）を保存し、繰り返しや拡張されたプロンプトがそのプレフィックスをゼロから再処理しなくて済むようにする仕組みです。</strong>固定のシステムプロンプト、複数の質問で再利用される長い文書、進行中の会話の過去のやり取りなど、リクエストが共通の先頭部分を共有するワークロードを高速化しますが、共有される内容がないリクエストには効果がありません。',
    quickAnswerTop: {
      ja: {
        question: 'プロンプトキャッシュとは何で、ローカルLLM推論のどこで役立ちますか？',
        answer: 'プロンプトキャッシュは、プロンプトのプレフィックスについて計算されたキー・バリュー（KV）キャッシュを保存し、後続のリクエストが同じプレフィックスを共有する場合に再計算を不要にする仕組みです（固定のシステムプロンプト、再利用される文書、過去の会話ターンなど）。プレフィックスが繰り返されるワークロードではプロンプト処理時間を大幅に短縮しますが、すべてのリクエストが無関係であれば効果はありません。',
        bullets: [
          'プロンプトのプレフィックスのKVキャッシュを保存するもので、モデルの出力そのものではない',
          '最大の効果：長い固定システムプロンプト、再利用される文書、複数ターンの会話',
          '呼び出しごとに共有プレフィックスがない単発リクエストには効果なし',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'プロンプトキャッシュはプロンプトのプレフィックスについて計算されたKVキャッシュを保存し、後のリクエストが同じトークンを再処理する代わりに再利用できるようにする',
          '共有されるプレフィックスが大きく、繰り返される頻度が高いほど高速化の効果も大きい — 数千のリクエストで再利用される長く変化しないシステムプロンプトは大きな恩恵を受ける',
          'ほとんどのローカルサービング環境では複数ターンの会話が自動的に恩恵を受ける。新しいターンごとにそれまでの会話全体をプレフィックスとして共有するため',
          'キャッシュはプロンプト処理（入力側）にのみ効果があり、トークン生成（出力側）には効果がない — 最初のトークンが出るまでの時間を短縮するのであって、生成開始後のトークン毎秒には影響しない',
          "プロンプトキャッシュとプレフィックスキャッシュは、別々のリクエスト間でKVキャッシュを再利用することを指します。KVキャッシュ自体はすべての生成にすでに存在します",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'プロンプトキャッシュは共有されるプロンプトのプレフィックスについて計算されたKVキャッシュを保存し、後続のリクエストが再処理をスキップできるようにします。' },
          { type: 'plain-terms', text: '簡単に言うと、多くのリクエストが同じテキストで始まる場合、キャッシュを使えばモデルはその共通部分を毎回ではなく一度だけ「読む」だけで済みます。' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'キャッシュが実際に処理を高速化する仕組み',
        content: [
          '<strong>プロンプトを処理するとは、モデルが応答の生成を始める前に、入力の各トークンについてキー・バリュー（KV）表現を計算することです。</strong>このプロンプト処理のステップは生成が始まる前に発生し、そのコストはプロンプトの長さに比例します。キャッシュがなければ、2,000トークンのシステムプロンプトは、毎回バイト単位で同一であっても、リクエストのたびに完全に再処理されます。',
          'キャッシュは、特定のプレフィックスについて計算されたこのKV表現を、正確なトークン列に紐づけて保存します。新しいリクエストが同じトークンで始まる場合、キャッシュされたKV値がそのまま再利用され、プロンプトのうち新しい・未キャッシュの部分のみが処理されます。実際の効果として、入力の大部分を再計算する必要がなくなるため、キャッシュがヒットした場合は最初のトークンが出るまでの時間が大幅に短縮されます。',
          'これが、複数ターンの会話がほぼ自動的に恩恵を受ける理由です。会話の3ターン目には1ターン目と2ターン目がプレフィックスとして含まれるため、キャッシュを意識したサービング環境では、会話履歴全体ではなく最新のターンのみを処理すれば済みます。',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "プロンプトキャッシュ、プレフィックスキャッシュ、KVキャッシュの違い",
        content: [
          "<strong>プロンプトキャッシュ、プレフィックスキャッシュ、KVキャッシュは関連していますが、同じものではありません。</strong>KVキャッシュはデータ構造そのものです。モデルがトークンごとに計算するキーとバリューのテンソルで、生成中に保持することで、各ステップで過去のトークンを再計算せずに済みます。あらゆるTransformer推論エンジンが持っており、1回のリクエストの内部で機能します。",
          "プレフィックスキャッシュとプロンプトキャッシュは、どちらもそのKVデータを保持し、別々のリクエスト間で再利用することを指します。「プレフィックスキャッシュ」は仕組み（共通するトークンの先頭部分を照合すること）を指し、「プロンプトキャッシュ」はより広い、ユーザー向けの呼び方です。vLLMはこの実装をautomatic prefix cachingと呼び、過去のクエリのKVキャッシュを保存して、同じ先頭を持つ新しいクエリがその計算を省略できるようにします。llama.cppサーバーは同じ考え方をリクエスト単位のcache_promptオプション（デフォルトで有効）として提供し、プロンプトのうち異なる部分だけが処理されます。",
          "要するに、KVキャッシュはすべての生成の内部で働き、プロンプトキャッシュ／プレフィックスキャッシュはKVキャッシュをリクエストからリクエストへ引き継ぐもので、利用するサービングツールと完全に一致する先頭部分に依存します。次の表は、代表的な4つのローカルツールのデフォルトの挙動です。",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'llama.cpp・Ollama・LM Studio・vLLMのプロンプトキャッシュ',
        content: [
          '<strong>llama.cppサーバーとvLLMは共通の先頭部分をデフォルトで再利用し、Ollamaは自動でキャッシュを要求します。違いはキャッシュが残る期間と変更できる設定です。</strong>以下は各プロジェクトのドキュメントまたはソースコードに基づく内容で、当サイトの実測ではありません。',
        ],
        columns: ['ツール', 'デフォルトの挙動', '確認する設定'],
        rows: [
          { 'ツール': 'llama.cppサーバー', 'デフォルトの挙動': 'プロンプトキャッシュ有効', '確認する設定': '--cache-reuse、--cache-ram' },
          { 'ツール': 'Ollama', 'デフォルトの挙動': '自動でキャッシュを要求', '確認する設定': 'keep_alive' },
          { 'ツール': 'LM Studio（MLXモデル）', 'デフォルトの挙動': 'KVキャッシュをディスクに保存', '確認する設定': 'Idle TTL' },
          { 'ツール': 'vLLM', 'デフォルトの挙動': 'プレフィックスキャッシュ有効', '確認する設定': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp：** [`--cache-prompt`はデフォルトで有効](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)です。`--cache-reuse N`（デフォルト0で無効）はKVキャッシュをずらして後ろのブロックも再利用しようとし、`--cache-ram`（デフォルト8192 MiB）は過去のプロンプトをメインメモリに保持します。`--slot-save-path`を使うとスロットのキャッシュをファイルに保存・復元できます。ハイブリッドモデルやスライディングウィンドウ型のモデルでは、末尾より前が変わったプロンプトは保存済みのチェックポイントからしか再利用できません。',
          '**Ollama：** GGUFモデルではllama-serverを起動し、[`cache_prompt: true`を自分で送ります](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)。モデルは[デフォルトで5分間ロード](https://docs.ollama.com/faq)されたままです。アンロードするとメモリ上のキャッシュは失われるため、`keep_alive`または`OLLAMA_KEEP_ALIVE`で調整します。MLXモデルでは会話キャッシュをディスクにも保持します（`OLLAMA_KV_CACHE_DISK_SIZE`、`OLLAMA_KV_CACHE_DISK_TTL`）。',
          '**LM Studio：** MLXエンジン（v1.8.5以降）は256トークンのブロック単位で[KVキャッシュのチェックポイントをディスクに保存](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)し、一致する最長の先頭部分を復元します。このディスクキャッシュはモデルをアンロードすると削除されます。GGUFモデルについては、確認したLM Studioのページにプロンプトキャッシュの切り替え設定は見つかりませんでした。API経由でオンデマンドにロードしたモデルは、[デフォルトで60分間アイドルになるとアンロード](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)されます。',
          '**vLLM：** [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)は[現在のソースコードではデフォルトで有効](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)で、`--no-enable-prefix-caching`で無効にできます。再利用されるのは満たされたトークンブロックのみです。共有サーバーでは、リクエストごとの`cache_salt`で[同じソルトのリクエストだけに再利用を限定](https://docs.vllm.ai/en/stable/design/prefix_caching/)できます。',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'キャッシュが効いているかの確認方法',
        content: [
          '<strong>同じ長いプロンプトを2回送り、2回目の応答でキャッシュされたトークン数を確認します。</strong>ほぼ0の場合、リクエストの先頭が変わったか、キャッシュが残っていません。',
        ],
        items: [
          '**llama.cpp：** `timings.cache_n`は再利用されたプロンプトトークン数、`prompt_n`は処理されたトークン数です。',
          '**Ollama：** `prompt_eval_cached_count`が[キャッシュから読み込んだプロンプトトークン数を返します](https://docs.ollama.com/api/usage)。',
          '**vLLM：** `--enable-prompt-tokens-details`を付けて起動し、`usage.prompt_tokens_details.cached_tokens`を読むか、`vllm:prefix_cache_hits`と`vllm:prefix_cache_queries`の指標を比べます。',
          '**ヒットしない場合：** 先頭付近のタイムスタンプやランダムID、編集した過去のメッセージ、モデルの変更、2回の間のアンロード（メモリ上のキャッシュが消えます）を確認します。',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: '実際に恩恵を受けるためのプロンプト構成',
        items: [
          '**共有される変化しない内容を先頭に置く。** リクエスト間で同一のまま変わらないシステムプロンプト、指示、参照文書は、リクエストごとに異なる可変部分より前に置きます。キャッシュは完全一致するプレフィックスにのみ機能するため、最初の相違点より前の部分が再利用の対象になります。',
          '**共有プレフィックスをリクエスト間でバイト単位で同一に保つ。** システムプロンプト内のたった1文字の違い（タイムスタンプやランダムなIDなど）でもプレフィックスの一致が崩れ、完全な再処理を強制されます — リクエストごとに変化する部分は、再利用可能な内容の後、プロンプトの末尾に移動させます。',
          '**無関係な単発リクエストにキャッシュの効果を期待しない。** 共有される前提のない単発の質問が中心のワークロードでは、キャッシュが再利用できるものがありません — このテクニックの価値は、トラフィックのうちどれだけ実際に共通のプレフィックスを共有しているかに比例します。',
          '**長時間続く会話は、キャッシュ保持設定の恩恵を最も受けます。** サービング環境がキャッシュされたプレフィックスを破棄するまでどれくらい保持するかを確認しましょう — 破棄が積極的すぎるキャッシュは、ターン間に間隔のある会話には役立ちません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'プロンプトキャッシュはモデルの出力を変えますか？',
            a: "原則として変わりません。キャッシュは計算済みの同じKV値を再計算せずに再利用するため、変わるのは速度であり、モデルの挙動や品質ではありません。ただし実際には、llama.cppサーバーのドキュメントが、バッチサイズが異なる場合に結果がビット単位で同一であることは保証されないと注記しているため、キャッシュありとなしの実行の間でごくわずかな数値差が生じることはあり得ます。",
          },
          {
            q: 'プロンプトキャッシュはトークン生成速度に役立ちますか、それとも初回応答時間だけですか？',
            a: '初回応答時間（最初のトークンが出るまでの時間）にのみ役立ちます。生成が始まると、キャッシュの有無にかかわらずトークンは同じ生成速度で1つずつ生成されます — キャッシュが取り除くのは無駄なプロンプト処理であり、生成ステップ自体ではありません。',
          },
          {
            q: 'キャッシュはどれくらいVRAMを使いますか？',
            a: 'アクティブなコンテキストのKVデータはモデルと同じメモリ（GPUで動かす場合はVRAM）に置かれ、コンテキスト長と同時進行の会話数に応じて増えます。古いプロンプトを別の場所に保持するツールもあります。llama-serverはメインメモリ上のプロンプトキャッシュ（`--cache-ram`、デフォルト8192 MiB）を持ち、LM StudioのMLXエンジンはチェックポイントをディスクに書き出します。',
          },
          {
            q: 'ローカルのサービングツールはすべてプロンプトキャッシュに対応していますか？',
            a: '対応状況やデフォルトの挙動はツールによって異なります — セッション内の複数ターン利用で自動的にキャッシュするツールもあれば、明示的な設定が必要なツールもあり、キャッシュ保持期間（プレフィックスが破棄されるまでキャッシュされ続ける時間）もツールごとに異なります。使用しているサービングツールのドキュメントで、キャッシュの挙動と制御可能な設定を確認してください。',
          },
          {
            q: "プロンプトキャッシュとKVキャッシュは同じものですか？",
            a: "いいえ。KVキャッシュは、モデルが生成中に保持するトークンごとのキーとバリューのデータで、すべてのリクエストに存在します。プロンプトキャッシュ（プレフィックスキャッシュとも呼ばれます）は、同じ先頭を共有する別々のリクエスト間でそのKVデータを再利用し、共通部分を再計算しないようにすることです。",
          },
          {
            q: "プレフィックスキャッシュとは何ですか？",
            a: "プレフィックスキャッシュはプロンプトキャッシュの背後にある仕組みです。サービングエンジンがトークン列のKVキャッシュを保存し、新しいリクエストが完全に同じトークンで始まる場合にそれを再利用して、残りの部分だけを処理します。プロンプトの先頭からトークン単位で完全に一致する必要があり、高速化されるのはプロンプト処理のみで、トークン生成は速くなりません。",
          },
          {
            q: 'Ollamaはプロンプトをキャッシュしますか？',
            a: 'はい、共通する先頭部分が対象です。GGUFモデルではOllamaがllama-serverにキャッシュを自動で指示し、応答の`prompt_eval_cached_count`で再利用されたトークン数を確認できます。デフォルトではリクエストがないまま5分経つとモデルがアンロードされ、メモリ上のキャッシュも消えます。`keep_alive`で変更できます。',
          },
          {
            q: 'LM Studioにプロンプトキャッシュはありますか？',
            a: 'MLXモデルではあります。MLXエンジンがKVキャッシュのチェックポイントを保存し、エントリが削除されるかモデルをアンロードするまで、一致する最長の先頭部分を再利用します。GGUFモデルは確認したページに切り替え設定がなかったため、同じプロンプトを繰り返して最初のトークンまでの時間を比べてください。',
          },
          {
            q: 'プロンプトキャッシュが効かないのはなぜですか？',
            a: 'よくある原因は、先頭付近の変化（タイムスタンプ、ランダムID、編集した履歴）、リクエスト間のアンロード、空き確保のためのキャッシュ破棄です。ハイブリッドモデルやスライディングウィンドウ型では、保存済みチェックポイントがないと先頭部分を再利用できない場合もあります。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-zh.webp',
    title: '什么是本地LLM的提示词缓存？',
    seoTitle: '本地LLM提示词缓存：llama.cpp与Ollama设置',
    metaDescription: '本地LLM提示词缓存详解：llama.cpp、Ollama、LM Studio与vLLM的默认行为、如何查看缓存命中，以及如何组织提示词让缓存真正生效。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '希望通过提示词或上下文缓存加快重复本地LLM推理速度的开发者',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>提示词缓存会保存提示词前缀的中间计算结果（KV缓存），这样重复或延续的提示词就不必从头重新处理该前缀。</strong>只要请求之间共享相同的开头——固定的系统提示词、跨多个问题重复使用的长文档，或正在进行的对话中的前几轮——它就能提升速度；但对没有共享内容的请求没有任何帮助。',
    quickAnswerTop: {
      zh: {
        question: '什么是提示词缓存？它在什么情况下能帮助本地LLM推理？',
        answer: '提示词缓存会保存为提示词前缀计算出的键值（KV）缓存，这样当后续请求共享相同前缀时——固定的系统提示词、重复使用的文档，或此前的对话轮次——就无需重新计算。对于前缀重复的工作负载，它能显著缩短提示词处理时间；但如果每个请求都互不相关，就没有任何收益。',
        bullets: [
          '缓存的是提示词前缀的KV缓存，而不是模型的输出',
          '最大收益场景：长而固定的系统提示词、重复使用的文档、多轮对话',
          '各次调用之间没有共享前缀的单次请求不会受益',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '提示词缓存保存为提示词前缀计算出的KV缓存，让后续请求可以直接复用，而不必重新处理相同的token',
          '共享前缀越大、重复次数越多，加速效果越明显——一段长而不变的系统提示词若被数千次请求复用，收益会非常可观',
          '在大多数本地服务部署中，多轮对话会自动受益，因为每一轮新的对话都会把之前的全部对话作为前缀共享',
          '缓存只对提示词处理（输入端）有帮助，对token生成（输出端）没有帮助——它缩短的是首个token出现的时间，而不是生成开始后每秒生成的token数',
          "提示词缓存和前缀缓存指的是在不同请求之间复用KV缓存；KV缓存本身在每一次生成中就已存在",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '提示词缓存保存共享提示词前缀计算出的KV缓存，让后续请求跳过重复处理。' },
          { type: 'plain-terms', text: '简单来说：如果你的很多请求都以相同的文本开头，缓存能让模型只"读取"一次这段共同内容，而不必每次都重新读取。' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '缓存究竟如何加快速度',
        content: [
          '<strong>处理一段提示词，意味着模型要在开始生成回复之前，为每一个输入token计算出键值（KV）表示。</strong>这一步——提示词处理——发生在生成开始之前，其成本随提示词长度增加而增加。如果没有缓存，一段2000个token的系统提示词会在每一次请求中被完整地重新处理，即使它每次都是逐字节相同的内容。',
          '缓存会保存针对某个前缀计算出的KV表示，并将其与确切的token序列绑定。当新请求以相同的token开头时，缓存的KV值会被直接复用，只有提示词中新增的、未缓存的部分才需要处理。实际效果是：对于命中缓存的情况，首个token出现所需的时间会显著缩短，因为大部分输入不再需要重新计算。',
          '这也是多轮对话几乎自动受益的原因：对话的第3轮会将第1轮和第2轮作为其前缀，因此支持缓存的服务部署只需要处理最新一轮，而不必重新处理整个对话历史。',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "提示词缓存、前缀缓存与KV缓存的区别",
        content: [
          "<strong>提示词缓存、前缀缓存和KV缓存相互关联，但并不是同一回事。</strong>KV缓存是数据结构本身：模型为每个token计算出的键（key）和值（value）张量，在生成过程中保留下来，这样每一步都不必重新计算之前的token。所有Transformer推理引擎都有它，且它存在于单个请求之内。",
          "前缀缓存和提示词缓存都指保留这些KV数据并在不同请求之间复用。“前缀缓存”指的是机制（匹配共享的token前缀），“提示词缓存”则是更宽泛、面向用户的说法。vLLM将其实现称为automatic prefix caching：缓存之前查询的KV缓存，使具有相同前缀的新查询跳过这部分计算。llama.cpp服务器则以按请求设置的cache_prompt选项提供同样的功能，默认启用，因此只需处理提示词中不同的部分。",
          "简而言之：KV缓存发生在每一次生成内部，而提示词缓存或前缀缓存把KV缓存从一个请求带到下一个请求，并取决于你使用的服务工具以及完全一致的前缀。下表列出四种常见本地工具的默认行为。",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'llama.cpp、Ollama、LM Studio与vLLM中的提示词缓存',
        content: [
          '<strong>llama.cpp服务器和vLLM默认复用相同的提示词前缀，Ollama会自动请求缓存；区别在于缓存能保留多久以及可以调整哪些设置。</strong>以下内容来自各项目自己的文档或源代码，并非本站实测。',
        ],
        columns: ['工具', '默认行为', '需要查看的设置'],
        rows: [
          { '工具': 'llama.cpp服务器', '默认行为': '提示词缓存已开启', '需要查看的设置': '--cache-reuse、--cache-ram' },
          { '工具': 'Ollama', '默认行为': '自动请求缓存', '需要查看的设置': 'keep_alive' },
          { '工具': 'LM Studio（MLX模型）', '默认行为': 'KV缓存检查点写入磁盘', '需要查看的设置': 'Idle TTL' },
          { '工具': 'vLLM', '默认行为': '前缀缓存已开启', '需要查看的设置': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp：**[`--cache-prompt`默认开启](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)。`--cache-reuse N`（默认0，即关闭）还会尝试通过移动KV缓存复用靠后的片段，`--cache-ram`（默认8192 MiB）把之前的提示词保存在系统内存中。`--slot-save-path`可将某个slot的缓存保存到文件并恢复。对于混合架构或滑动窗口模型，结尾之前发生变化的提示词只能从已保存的检查点处复用。',
          '**Ollama：**对GGUF模型，Ollama运行llama-server并[自行发送`cache_prompt: true`](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)。模型[默认保持加载5分钟](https://docs.ollama.com/faq)；模型一旦卸载，内存中的缓存就会丢失，可用`keep_alive`或`OLLAMA_KEEP_ALIVE`调整。对MLX模型，Ollama还会在磁盘上保存对话缓存（`OLLAMA_KV_CACHE_DISK_SIZE`、`OLLAMA_KV_CACHE_DISK_TTL`）。',
          '**LM Studio：**其MLX引擎（v1.8.5或更高版本）按256个token的块[把KV缓存检查点保存到磁盘](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)，并恢复最长的匹配前缀；模型卸载时该磁盘缓存会被删除。对GGUF模型，我们在查阅过的LM Studio页面中没有找到提示词缓存开关。通过API按需加载的模型[默认空闲60分钟后卸载](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)。',
          '**vLLM：**[automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)[在当前源代码中默认开启](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)，可用`--no-enable-prefix-caching`关闭。只复用完整的token块。在共享服务器上，可通过每个请求的`cache_salt`[将复用限制在相同salt的请求之间](https://docs.vllm.ai/en/stable/design/prefix_caching/)。',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: '如何确认缓存已生效',
        content: [
          '<strong>把同一段长提示词发送两次，在第二次的响应中查看缓存token数。</strong>如果接近0，说明请求开头发生了变化，或缓存条目已经不在。',
        ],
        items: [
          '**llama.cpp：**`timings.cache_n`是复用的提示词token数，`prompt_n`是实际处理的数量。',
          '**Ollama：**`prompt_eval_cached_count`[返回从缓存读取的提示词token数](https://docs.ollama.com/api/usage)。',
          '**vLLM：**启动时加`--enable-prompt-tokens-details`，读取`usage.prompt_tokens_details.cached_tokens`，或比较`vllm:prefix_cache_hits`与`vllm:prefix_cache_queries`指标。',
          '**没有命中时：**检查开头附近是否有时间戳或随机ID、是否修改过之前的消息、是否换了模型，或模型是否在两次请求之间被卸载（这会清除其内存缓存）。',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: '如何构建提示词才能真正受益',
        items: [
          '**把共享、不变的内容放在最前面。** 在不同请求间保持一致的系统提示词、指令和参考文档，应该放在会随请求变化的内容之前——缓存只对完全匹配的前缀生效，所以第一处出现差异之前的所有内容才是可以被复用的部分。',
          '**让请求之间的共享前缀保持逐字节一致。** 系统提示词中哪怕只有一个字符的差异（比如时间戳、随机ID）都会打破前缀匹配，从而触发完整的重新处理——把每次请求特有的可变内容放到提示词末尾，放在可复用内容之后。',
          '**不要指望缓存能帮到互不相关的单次请求。** 如果你的工作负载主要是没有共享设置的一次性提问，那么缓存就没有可以复用的内容——这项技术的价值，取决于你有多少流量真正共享着同一个前缀。',
          '**长时间持续的对话最能从缓存保留设置中受益。** 检查你所用的服务部署会把缓存的前缀保留多久才驱逐——如果驱逐过于激进，对于轮次之间存在间隔的对话就起不到帮助。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '提示词缓存会改变模型的输出吗？',
            a: "原则上不会——缓存复用的是已计算好的相同KV值，而不是重新计算，所以改变的是速度，而不是模型的行为或质量。但在实践中，llama.cpp服务器文档指出，在不同批大小下结果不保证逐位完全相同，因此使用缓存与不使用缓存的两次运行之间可能出现极微小的数值差异。",
          },
          {
            q: '提示词缓存能提升token生成速度，还是只影响首次响应时间？',
            a: '只影响首次响应时间（即首个token出现所需的时间）。一旦生成开始，无论是否使用了缓存，token仍然会以相同的生成速度逐个产生——缓存消除的是冗余的提示词处理工作，而不是生成步骤本身。',
          },
          {
            q: '缓存会占用多少VRAM？',
            a: '当前上下文的KV数据与模型占用同一块内存（模型在GPU上运行时即VRAM），并随上下文长度和并发对话数增长。有些工具还把较早的提示词保存在别处：llama-server在系统内存中有提示词缓存（`--cache-ram`，默认8192 MiB），LM Studio的MLX引擎会把检查点写入磁盘。',
          },
          {
            q: '所有本地服务工具都支持提示词缓存吗？',
            a: '支持情况和默认行为因工具而异——有些工具会在同一会话内的多轮使用中自动缓存，有些则需要显式配置，缓存保留时间（前缀在被驱逐前保持缓存的时长）也因工具而不同。请查阅你所使用的具体服务工具的文档，了解其缓存行为及可控制的相关设置。',
          },
          {
            q: "提示词缓存和KV缓存是一回事吗？",
            a: "不是。KV缓存是模型在生成时为每个token保留的键和值数据，每个请求中都存在。提示词缓存（也称前缀缓存）是在开头相同的不同请求之间复用这些KV数据，使共享部分不必重新计算。",
          },
          {
            q: "什么是前缀缓存？",
            a: "前缀缓存是提示词缓存背后的机制：服务引擎保存某段token序列的KV缓存，当新请求以完全相同的token开头时直接复用，只处理其余部分。它要求从提示词开头起逐个token完全匹配，并且只加速提示词处理，不加速token生成。",
          },
          {
            q: 'Ollama会缓存提示词吗？',
            a: '会，针对相同的前缀。对GGUF模型，Ollama自行要求llama-server缓存提示词，响应中的`prompt_eval_cached_count`显示复用了多少token。默认情况下，模型在5分钟无请求后卸载，内存中的缓存随之丢失；可用`keep_alive`修改。',
          },
          {
            q: 'LM Studio支持提示词缓存吗？',
            a: '对MLX模型支持：MLX引擎保存KV缓存检查点，并在条目被淘汰或模型卸载前复用最长的匹配前缀。对GGUF模型，我们在查阅的页面中没有找到开关，因此请用重复提示词比较首个token的时间。',
          },
          {
            q: '为什么我的提示词缓存不起作用？',
            a: '常见原因是请求开头附近发生变化（时间戳、随机ID、修改过的历史）、模型在两次请求之间被卸载，或缓存为腾出空间被驱逐。混合架构和滑动窗口模型还可能需要已保存的检查点才能复用前缀。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-es.webp',
    title: '¿Qué es el caching de prompts para LLMs locales?',
    seoTitle: 'Caché de prompts local: llama.cpp, Ollama y LM Studio',
    metaDescription: 'Caché de prompts en LLMs locales con llama.cpp, Ollama, LM Studio y vLLM: comportamiento por defecto, cómo ver los aciertos y cómo ordenar tus prompts.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que buscan una inferencia local de LLM más rápida en solicitudes repetidas mediante el caching de prompts o contexto',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>El caching de prompts guarda la caché KV del prefijo de un prompt, para que una solicitud con el mismo comienzo omita ese cálculo.</strong> Ayuda con prompts de sistema fijos, documentos reutilizados y conversaciones en curso, no con solicitudes sin nada en común.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es el caching de prompts y cuándo ayuda a la inferencia de LLM local?',
        answer: 'El caching de prompts guarda la caché de clave-valor (KV) calculada para el prefijo de un prompt, de modo que no necesite recalcularse cuando una solicitud posterior comparte ese mismo prefijo — un prompt de sistema fijo, un documento reutilizado o turnos de conversación anteriores. Reduce significativamente el tiempo de procesamiento del prompt en cargas de trabajo con prefijo repetido, pero no aporta ningún beneficio cuando cada solicitud es independiente.',
        bullets: [
          'Guarda en caché el KV del prefijo de un prompt, no la salida del modelo',
          'Mayor beneficio: prompts de sistema largos y fijos, documentos reutilizados, conversaciones de varios turnos',
          'Sin beneficio para solicitudes puntuales sin prefijo compartido entre llamadas',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'El caching de prompts guarda la caché KV calculada para el prefijo de un prompt, permitiendo que una solicitud posterior la reutilice en lugar de reprocesar los mismos tokens',
          'Cuanto mayor y más repetido sea el prefijo compartido, mayor será la mejora de velocidad — un prompt de sistema largo e inmutable, reutilizado en miles de solicitudes, se beneficia enormemente',
          'Las conversaciones de varios turnos se benefician automáticamente en la mayoría de las configuraciones de serving local, ya que cada nuevo turno comparte toda la conversación previa como prefijo',
          'El caching solo ayuda en el procesamiento del prompt (la entrada), no en la generación de tokens (la salida) — reduce el tiempo hasta el primer token, no los tokens por segundo una vez que empieza la generación',
          "El caching de prompts y de prefijos consiste en reutilizar la caché KV entre solicitudes distintas; la caché KV en sí ya existe dentro de cada generación",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'El caching de prompts guarda la caché KV calculada para un prefijo de prompt compartido, para que las solicitudes posteriores omitan su reprocesamiento.' },
          { type: 'plain-terms', text: 'En términos simples: si muchas de tus solicitudes empiezan con el mismo texto, el caching hace que el modelo solo tenga que "leer" esa parte compartida una vez, no cada vez.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Cómo el caching acelera realmente las cosas',
        content: [
          '<strong>Procesar un prompt significa que el modelo calcula una representación clave-valor (KV) para cada token de entrada antes de poder empezar a generar una respuesta.</strong> Este paso — el procesamiento del prompt — ocurre antes de que comience la generación, y su coste escala con la longitud del prompt. Sin caching, un prompt de sistema largo se reprocesa por completo en cada solicitud, incluso si es idéntico byte a byte cada vez.',
          'El caching guarda esa representación KV calculada para un prefijo determinado, indexada según la secuencia exacta de tokens. Cuando una nueva solicitud comienza con los mismos tokens, los valores KV en caché se reutilizan directamente, y solo la porción nueva y no cacheada del prompt necesita procesarse. El efecto práctico es que el tiempo hasta el primer token cae drásticamente en los aciertos de caché, ya que la mayor parte de la entrada ya no necesita recalcularse.',
          'Por eso las conversaciones de varios turnos se benefician casi automáticamente: el turno 3 de una conversación incluye los turnos 1 y 2 como su prefijo, así que una configuración de serving consciente del caching solo procesa el turno más reciente, no todo el historial de la conversación de nuevo.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "Caching de prompts, de prefijos y de KV: en qué se diferencian",
        content: [
          "<strong>El caching de prompts, el caching de prefijos y el caching de KV están relacionados, pero no son lo mismo.</strong> La caché KV es la estructura de datos: los tensores de claves y valores que el modelo calcula para cada token y conserva durante la generación para no recalcular los tokens anteriores en cada paso. Todo motor de inferencia de transformers tiene una, y existe dentro de una sola solicitud.",
          "El caching de prefijos y el de prompts significan conservar esos datos KV y reutilizarlos entre solicitudes distintas. «Caching de prefijos» nombra el mecanismo (coincidir con un prefijo de tokens compartido); «caching de prompts» es el término más amplio, de cara al usuario. vLLM llama a su implementación automatic prefix caching: guarda la caché KV de consultas anteriores para que una nueva consulta con el mismo prefijo omita ese cálculo. El servidor de llama.cpp ofrece la misma idea como opción cache_prompt por solicitud, activada por defecto, de modo que solo se procesa la parte del prompt que difiere.",
          "En resumen: el caching de KV ocurre dentro de cada generación, mientras que el caching de prompts o de prefijos lleva la caché KV de una solicitud a la siguiente y depende de tu herramienta de serving y de un prefijo exactamente igual. La tabla siguiente muestra qué hacen por defecto cuatro herramientas locales habituales.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'Caching de prompts en llama.cpp, Ollama, LM Studio y vLLM',
        content: [
          '<strong>El servidor de llama.cpp y vLLM reutilizan por defecto un prefijo de prompt compartido, y Ollama lo pide por ti; lo que cambia es cuánto dura la caché y qué puedes ajustar.</strong> Los datos proceden de la documentación o el código fuente de cada proyecto, no de pruebas nuestras.',
        ],
        columns: ['Herramienta', 'Comportamiento por defecto', 'Ajuste a revisar'],
        rows: [
          { 'Herramienta': 'Servidor llama.cpp', 'Comportamiento por defecto': 'Caching de prompts activo', 'Ajuste a revisar': '--cache-reuse, --cache-ram' },
          { 'Herramienta': 'Ollama', 'Comportamiento por defecto': 'Se solicita automáticamente', 'Ajuste a revisar': 'keep_alive' },
          { 'Herramienta': 'LM Studio (modelos MLX)', 'Comportamiento por defecto': 'Puntos de control KV en disco', 'Ajuste a revisar': 'Idle TTL' },
          { 'Herramienta': 'vLLM', 'Comportamiento por defecto': 'Caching de prefijos activo', 'Ajuste a revisar': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [`--cache-prompt` está activado por defecto](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N` (0 por defecto, desactivado) intenta además reutilizar bloques posteriores desplazando la caché KV, y `--cache-ram` (8192 MiB por defecto) guarda prompts anteriores en la RAM del sistema. Con `--slot-save-path` puedes guardar y restaurar en un archivo la caché de un slot. En modelos híbridos o de ventana deslizante, un prompt que cambia antes del final solo se reutiliza desde un punto de control guardado.',
          '**Ollama:** para modelos GGUF, Ollama ejecuta llama-server y [envía `cache_prompt: true` por sí mismo](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). Los modelos siguen cargados [5 minutos por defecto](https://docs.ollama.com/faq); cámbialo con `keep_alive` u `OLLAMA_KEEP_ALIVE`, porque un modelo descargado pierde su caché en memoria. Para modelos MLX, Ollama guarda además una caché de conversaciones en disco (`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** su motor MLX (v1.8.5 o posterior) [guarda puntos de control de la caché KV en disco](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) en bloques de 256 tokens y restaura el prefijo coincidente más largo; esa caché en disco se borra al descargar el modelo. Para modelos GGUF no encontramos ningún interruptor de caching de prompts en las páginas de LM Studio que revisamos. Los modelos cargados bajo demanda por la API se [descargan tras 60 minutos de inactividad por defecto](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** el [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) está [activado por defecto en el código actual](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py); `--no-enable-prefix-caching` lo desactiva. Solo se reutilizan bloques completos de tokens. En un servidor compartido, un `cache_salt` por solicitud [limita la reutilización](https://docs.vllm.ai/en/stable/design/prefix_caching/) a solicitudes con la misma sal.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'Cómo comprobar que la caché funciona',
        content: [
          '<strong>Envía dos veces el mismo prompt largo y mira en la segunda respuesta cuántos tokens vinieron de la caché.</strong> Un valor cercano a cero indica que cambió el comienzo de la solicitud o que la entrada ya no existe.',
        ],
        items: [
          '**llama.cpp:** `timings.cache_n` es el número de tokens del prompt reutilizados y `prompt_n` el de procesados.',
          '**Ollama:** `prompt_eval_cached_count` [indica cuántos tokens del prompt se leyeron de la caché](https://docs.ollama.com/api/usage).',
          '**vLLM:** arranca con `--enable-prompt-tokens-details` y lee `usage.prompt_tokens_details.cached_tokens`, o compara las métricas `vllm:prefix_cache_hits` y `vllm:prefix_cache_queries`.',
          '**Si no hay aciertos:** busca una marca de tiempo o un ID aleatorio al principio, un mensaje anterior editado, otro modelo o un modelo descargado entre las dos solicitudes (lo que borra su caché en memoria).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'Cómo estructurar prompts para beneficiarte realmente',
        items: [
          '**Coloca primero el contenido compartido e invariable.** Los prompts de sistema, instrucciones y documentos de referencia que permanecen idénticos entre solicitudes deben ir antes del contenido variable y específico de cada solicitud — el caching solo funciona con un prefijo que coincida exactamente, así que todo lo que precede al primer punto de diferencia es lo que se reutiliza.',
          '**Mantén el prefijo compartido idéntico byte a byte entre solicitudes.** Incluso una sola diferencia de carácter en un prompt de sistema (una marca de tiempo, un ID aleatorio) rompe la coincidencia del prefijo y fuerza un reprocesamiento completo — mueve cualquier variación específica de la solicitud al final del prompt, después del contenido reutilizable.',
          '**No esperes que el caching ayude en solicitudes puntuales y no relacionadas.** Si tu carga de trabajo consiste sobre todo en preguntas de un solo uso sin configuración compartida, no hay nada que el caching pueda reutilizar — el valor de la técnica es proporcional a cuánto de tu tráfico realmente comparte un prefijo común.',
          '**Las conversaciones de larga duración se benefician más de los ajustes de retención de caché.** Comprueba durante cuánto tiempo tu configuración de serving conserva los prefijos en caché antes de descartarlos — una caché que se descarta demasiado agresivamente no ayudará a conversaciones con pausas entre turnos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿El caching de prompts cambia la salida del modelo?',
            a: "En principio no: el caching reutiliza los mismos valores KV ya calculados en lugar de recalcularlos, así que cambia la velocidad, no el comportamiento ni la calidad del modelo. En la práctica, la documentación del servidor de llama.cpp señala que los resultados no están garantizados bit a bit idénticos con distintos tamaños de lote, por lo que son posibles diferencias numéricas mínimas entre una ejecución con caché y otra sin ella.",
          },
          {
            q: '¿El caching de prompts ayuda a la velocidad de generación de tokens, o solo al tiempo de respuesta inicial?',
            a: 'Solo al tiempo de respuesta inicial (tiempo hasta el primer token). Una vez que empieza la generación, los tokens se siguen produciendo uno a uno a la misma velocidad de generación sin importar el caching — el caching elimina el trabajo redundante de procesamiento del prompt, no el paso de generación en sí.',
          },
          {
            q: '¿Cuánta VRAM usa el caching?',
            a: 'Los datos KV del contexto activo ocupan la misma memoria que el modelo (la VRAM si se ejecuta en GPU) y crecen con la longitud del contexto y el número de conversaciones en paralelo. Algunas herramientas guardan además prompts antiguos en otro sitio: llama-server tiene una caché de prompts en la RAM del sistema (`--cache-ram`, 8192 MiB por defecto) y el motor MLX de LM Studio escribe puntos de control en disco.',
          },
          {
            q: '¿Todas las herramientas de serving local admiten el caching de prompts?',
            a: 'El soporte y el comportamiento por defecto varían según la herramienta — algunas cachean automáticamente para uso de varios turnos dentro de una sesión, otras requieren configuración explícita, y la retención de caché (cuánto tiempo permanece un prefijo en caché antes de descartarse) también depende de la herramienta. Consulta la documentación de tu herramienta de serving específica para conocer su comportamiento de caching y los ajustes que lo controlan.',
          },
          {
            q: "¿Es lo mismo el caching de prompts que el caching de KV?",
            a: "No. La caché KV son los datos de clave y valor por token que el modelo conserva al generar, y existe en cada solicitud. El caching de prompts (también llamado caching de prefijos) es la reutilización de esos datos KV entre solicitudes distintas que comparten el mismo comienzo, para no recalcular la parte común.",
          },
          {
            q: "¿Qué es el caching de prefijos?",
            a: "El caching de prefijos es el mecanismo detrás del caching de prompts: el motor de serving guarda la caché KV de una secuencia de tokens y, cuando una nueva solicitud empieza exactamente con los mismos tokens, la reutiliza y procesa solo el resto. Exige coincidencia token a token desde el inicio del prompt y solo acelera el procesamiento del prompt, no la generación de tokens.",
          },
          {
            q: '¿Ollama guarda los prompts en caché?',
            a: 'Sí, para un prefijo compartido. En modelos GGUF, Ollama pide por sí mismo a llama-server que cachee el prompt, y `prompt_eval_cached_count` en la respuesta muestra cuántos tokens se reutilizaron. Por defecto el modelo se descarga tras 5 minutos sin solicitudes, con lo que se pierde la caché en memoria; `keep_alive` lo cambia.',
          },
          {
            q: '¿LM Studio tiene caché de prompts?',
            a: 'En modelos MLX, sí: el motor MLX guarda puntos de control de la caché KV y reutiliza el prefijo coincidente más largo hasta que se expulsa la entrada o se descarga el modelo. Para modelos GGUF no encontramos un interruptor en las páginas revisadas, así que compara el tiempo hasta el primer token con un prompt repetido.',
          },
          {
            q: '¿Por qué no funciona mi caché de prompts?',
            a: 'Las causas habituales son un cambio cerca del comienzo (marca de tiempo, ID aleatorio, historial editado), un modelo descargado entre solicitudes o una entrada descartada para liberar espacio. Los modelos híbridos o de ventana deslizante también pueden necesitar un punto de control guardado.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-pt.webp',
    title: 'O Que É Cache de Prompt para LLMs Locais?',
    seoTitle: 'Cache de prompt local: llama.cpp, Ollama e LM Studio',
    metaDescription: 'Cache de prompt em LLMs locais com llama.cpp, Ollama, LM Studio e vLLM: comportamento padrão, como ver os acertos e como organizar seus prompts.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que querem inferência local de LLM mais rápida em solicitações repetidas por meio de cache de prompt ou de contexto',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>O cache de prompt guarda o cache KV do prefixo de um prompt, para que uma solicitação com o mesmo início pule esse cálculo.</strong> Ele ajuda com prompts de sistema fixos, documentos reutilizados e conversas em andamento, não com solicitações sem nada em comum.',
    quickAnswerTop: {
      pt: {
        question: 'O que é cache de prompt e quando ele ajuda a inferência local de LLM?',
        answer: 'O cache de prompt armazena o cache de chave-valor (KV) calculado para o prefixo de um prompt, para que não precise ser recalculado quando uma solicitação posterior compartilha esse mesmo prefixo — um prompt de sistema fixo, um documento reutilizado ou turnos anteriores de conversa. Isso reduz significativamente o tempo de processamento do prompt em cargas de trabalho com prefixo repetido, mas não traz nenhum benefício quando cada solicitação é independente.',
        bullets: [
          'Armazena em cache o KV do prefixo de um prompt, não a saída do modelo',
          'Maior ganho: prompts de sistema longos e fixos, documentos reutilizados, conversas de vários turnos',
          'Nenhum benefício para solicitações avulsas sem prefixo compartilhado entre chamadas',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O cache de prompt armazena o cache KV calculado para o prefixo de um prompt, permitindo que uma solicitação posterior o reutilize em vez de reprocessar os mesmos tokens',
          'Quanto maior e mais repetido o prefixo compartilhado, maior o ganho de velocidade — um prompt de sistema longo e imutável, reutilizado em milhares de solicitações, se beneficia enormemente',
          'Conversas de vários turnos se beneficiam automaticamente na maioria das configurações de serving local, já que cada novo turno compartilha toda a conversa anterior como prefixo',
          'O cache só ajuda no processamento do prompt (a entrada), não na geração de tokens (a saída) — ele reduz o tempo até o primeiro token, não os tokens por segundo depois que a geração começa',
          "Cache de prompt e cache de prefixo significam reutilizar o cache KV entre requisições separadas; o cache KV em si já existe dentro de cada geração",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'O cache de prompt armazena o cache KV calculado para um prefixo de prompt compartilhado, para que solicitações posteriores pulem o reprocessamento.' },
          { type: 'plain-terms', text: 'Em termos simples: se várias das suas solicitações começam com o mesmo texto, o cache faz o modelo "ler" essa parte comum apenas uma vez, não a cada solicitação.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Como o Cache Realmente Acelera as Coisas',
        content: [
          '<strong>Processar um prompt significa que o modelo calcula uma representação de chave-valor (KV) para cada token de entrada antes de começar a gerar uma resposta.</strong> Essa etapa — o processamento do prompt — acontece antes do início da geração, e seu custo cresce com o comprimento do prompt. Sem cache, um prompt de sistema longo é totalmente reprocessado a cada solicitação, mesmo sendo idêntico byte a byte em todas as vezes.',
          'O cache armazena essa representação KV calculada para um determinado prefixo, indexada pela sequência exata de tokens. Quando uma nova solicitação começa com os mesmos tokens, os valores KV em cache são reutilizados diretamente, e apenas a parte nova e não cacheada do prompt precisa ser processada. O efeito prático é que o tempo até o primeiro token cai bastante nos acertos de cache, já que a maior parte da entrada não precisa mais ser recalculada.',
          'É por isso que conversas de vários turnos se beneficiam quase automaticamente: o turno 3 de uma conversa inclui os turnos 1 e 2 como seu prefixo, então uma configuração de serving com cache processa apenas o turno mais recente, não todo o histórico da conversa novamente.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "Cache de prompt, de prefixo e de KV: quais são as diferenças",
        content: [
          "<strong>O cache de prompt, o cache de prefixo e o cache de KV são relacionados, mas não são a mesma coisa.</strong> O cache KV é a estrutura de dados: os tensores de chaves e valores que o modelo calcula para cada token e mantém durante a geração para não recalcular os tokens anteriores a cada passo. Todo mecanismo de inferência de transformers tem um, e ele existe dentro de uma única requisição.",
          "O cache de prefixo e o cache de prompt significam manter esses dados KV e reutilizá-los entre requisições separadas. “Cache de prefixo” nomeia o mecanismo (casar um prefixo de tokens compartilhado); “cache de prompt” é o termo mais amplo, voltado ao usuário. O vLLM chama sua implementação de automatic prefix caching: ela guarda o cache KV de consultas anteriores para que uma nova consulta com o mesmo prefixo pule esse cálculo. O servidor do llama.cpp oferece a mesma ideia como a opção cache_prompt por requisição, ativada por padrão, de modo que só a parte do prompt que difere é processada.",
          "Em resumo: o cache KV acontece dentro de cada geração, enquanto o cache de prompt ou de prefixo leva o cache KV de uma requisição para a seguinte e depende da sua ferramenta de serving e de um prefixo exatamente igual. A tabela abaixo mostra o que quatro ferramentas locais comuns fazem por padrão.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'Cache de prompt no llama.cpp, Ollama, LM Studio e vLLM',
        content: [
          '<strong>O servidor do llama.cpp e o vLLM reutilizam por padrão um prefixo de prompt compartilhado, e o Ollama pede isso por você; o que muda é por quanto tempo o cache dura e o que você pode ajustar.</strong> As informações vêm da documentação ou do código-fonte de cada projeto, não de testes nossos.',
        ],
        columns: ['Ferramenta', 'Comportamento padrão', 'Ajuste a conferir'],
        rows: [
          { 'Ferramenta': 'Servidor llama.cpp', 'Comportamento padrão': 'Cache de prompt ativado', 'Ajuste a conferir': '--cache-reuse, --cache-ram' },
          { 'Ferramenta': 'Ollama', 'Comportamento padrão': 'Solicitado automaticamente', 'Ajuste a conferir': 'keep_alive' },
          { 'Ferramenta': 'LM Studio (modelos MLX)', 'Comportamento padrão': 'Checkpoints de cache KV em disco', 'Ajuste a conferir': 'Idle TTL' },
          { 'Ferramenta': 'vLLM', 'Comportamento padrão': 'Cache de prefixo ativado', 'Ajuste a conferir': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [`--cache-prompt` vem ativado por padrão](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N` (0 por padrão, desativado) também tenta reaproveitar blocos posteriores deslocando o cache KV, e `--cache-ram` (8192 MiB por padrão) guarda prompts anteriores na RAM do sistema. Com `--slot-save-path` você salva e restaura em arquivo o cache de um slot. Em modelos híbridos ou de janela deslizante, um prompt alterado antes do fim só é reaproveitado a partir de um checkpoint salvo.',
          '**Ollama:** para modelos GGUF, o Ollama executa o llama-server e [envia `cache_prompt: true` por conta própria](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). Os modelos ficam carregados [por 5 minutos por padrão](https://docs.ollama.com/faq); mude isso com `keep_alive` ou `OLLAMA_KEEP_ALIVE`, porque um modelo descarregado perde o cache em memória. Para modelos MLX, o Ollama também mantém um cache de conversas em disco (`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** o motor MLX (v1.8.5 ou posterior) [salva checkpoints do cache KV em disco](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) em blocos de 256 tokens e restaura o maior prefixo correspondente; esse cache em disco é apagado quando o modelo é descarregado. Para modelos GGUF, não encontramos nenhuma chave de cache de prompt nas páginas do LM Studio que consultamos. Modelos carregados sob demanda pela API são [descarregados após 60 minutos ociosos por padrão](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** o [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) vem [ativado por padrão no código atual](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py); `--no-enable-prefix-caching` o desativa. Só blocos completos de tokens são reutilizados. Em um servidor compartilhado, um `cache_salt` por requisição [restringe o reaproveitamento](https://docs.vllm.ai/en/stable/design/prefix_caching/) a requisições com o mesmo salt.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'Como verificar se o cache está funcionando',
        content: [
          '<strong>Envie o mesmo prompt longo duas vezes e veja na segunda resposta quantos tokens vieram do cache.</strong> Um valor próximo de zero indica que o início da requisição mudou ou que a entrada não existe mais.',
        ],
        items: [
          '**llama.cpp:** `timings.cache_n` é o número de tokens de prompt reutilizados e `prompt_n` o de processados.',
          '**Ollama:** `prompt_eval_cached_count` [informa quantos tokens do prompt foram lidos do cache](https://docs.ollama.com/api/usage).',
          '**vLLM:** inicie com `--enable-prompt-tokens-details` e leia `usage.prompt_tokens_details.cached_tokens`, ou compare as métricas `vllm:prefix_cache_hits` e `vllm:prefix_cache_queries`.',
          '**Sem acertos?** Procure um timestamp ou ID aleatório no começo, uma mensagem anterior editada, outro modelo ou um modelo descarregado entre as duas requisições (o que apaga o cache em memória).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'Estruturando Prompts para Realmente Aproveitar o Cache',
        items: [
          '**Coloque o conteúdo compartilhado e imutável primeiro.** Prompts de sistema, instruções e documentos de referência que permanecem idênticos entre solicitações devem vir antes do conteúdo variável e específico de cada solicitação — o cache só funciona com um prefixo que corresponda exatamente, então tudo antes do primeiro ponto de diferença é o que será reutilizado.',
          '**Mantenha o prefixo compartilhado idêntico byte a byte entre solicitações.** Até mesmo uma única diferença de caractere em um prompt de sistema (um timestamp, um ID aleatório) quebra a correspondência do prefixo e força o reprocessamento completo — mova qualquer variação específica da solicitação para o final do prompt, depois do conteúdo reutilizável.',
          '**Não espere que o cache ajude em solicitações avulsas e não relacionadas.** Se sua carga de trabalho é composta majoritariamente por perguntas pontuais sem configuração compartilhada, não há nada para o cache reutilizar — o valor da técnica é proporcional a quanto do seu tráfego realmente compartilha um prefixo comum.',
          '**Conversas de longa duração se beneficiam mais das configurações de retenção de cache.** Verifique por quanto tempo sua configuração de serving mantém prefixos em cache antes de descartá-los — um cache descartado de forma muito agressiva não vai ajudar conversas com intervalos entre os turnos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O cache de prompt muda a saída do modelo?',
            a: "Em princípio não — o cache reutiliza os mesmos valores KV já calculados em vez de recalculá-los, então muda a velocidade, não o comportamento nem a qualidade do modelo. Na prática, a documentação do servidor do llama.cpp observa que os resultados não são garantidos bit a bit idênticos com tamanhos de lote diferentes, então pequenas diferenças numéricas entre uma execução com cache e outra sem são possíveis.",
          },
          {
            q: 'O cache de prompt ajuda na velocidade de geração de tokens, ou só no tempo de resposta inicial?',
            a: 'Apenas no tempo de resposta inicial (tempo até o primeiro token). Depois que a geração começa, os tokens continuam sendo produzidos um a um na mesma velocidade de geração, independentemente do cache — o cache elimina o trabalho redundante de processamento do prompt, não a etapa de geração em si.',
          },
          {
            q: 'Quanto de VRAM o cache usa?',
            a: 'Os dados KV do contexto ativo ocupam a mesma memória do modelo (a VRAM quando ele roda na GPU) e crescem com o tamanho do contexto e o número de conversas em paralelo. Algumas ferramentas também guardam prompts antigos em outro lugar: o llama-server tem um cache de prompts na RAM do sistema (`--cache-ram`, 8192 MiB por padrão) e o motor MLX do LM Studio grava checkpoints em disco.',
          },
          {
            q: 'Toda ferramenta de serving local tem suporte a cache de prompt?',
            a: 'O suporte e o comportamento padrão variam de acordo com a ferramenta — algumas fazem cache automaticamente para uso de vários turnos dentro de uma sessão, outras exigem configuração explícita, e a retenção do cache (por quanto tempo um prefixo permanece em cache antes de ser descartado) também é específica de cada ferramenta. Consulte a documentação da sua ferramenta de serving específica para saber o comportamento de cache e as configurações que o controlam.',
          },
          {
            q: "Cache de prompt é a mesma coisa que cache KV?",
            a: "Não. O cache KV são os dados de chave e valor por token que o modelo mantém ao gerar, e existe em toda requisição. O cache de prompt (também chamado de cache de prefixo) é a reutilização desses dados KV entre requisições separadas que compartilham o mesmo início, para que a parte comum não seja recalculada.",
          },
          {
            q: "O que é cache de prefixo?",
            a: "O cache de prefixo é o mecanismo por trás do cache de prompt: o mecanismo de serving guarda o cache KV de uma sequência de tokens e, quando uma nova requisição começa exatamente com os mesmos tokens, o reutiliza e processa apenas o restante. Exige correspondência token a token desde o início do prompt e acelera apenas o processamento do prompt, não a geração de tokens.",
          },
          {
            q: 'O Ollama faz cache de prompts?',
            a: 'Sim, para um prefixo compartilhado. Em modelos GGUF, o próprio Ollama pede ao llama-server o cache do prompt, e `prompt_eval_cached_count` na resposta mostra quantos tokens foram reutilizados. Por padrão o modelo é descarregado após 5 minutos sem requisições, o que apaga o cache em memória; `keep_alive` muda isso.',
          },
          {
            q: 'O LM Studio tem cache de prompt?',
            a: 'Em modelos MLX, sim: o motor MLX salva checkpoints do cache KV e reutiliza o maior prefixo correspondente até a entrada ser removida ou o modelo ser descarregado. Para modelos GGUF não encontramos uma chave nas páginas consultadas, então compare o tempo até o primeiro token com um prompt repetido.',
          },
          {
            q: 'Por que meu cache de prompt não funciona?',
            a: 'As causas comuns são uma mudança perto do início (timestamp, ID aleatório, histórico editado), um modelo descarregado entre requisições ou uma entrada removida para liberar espaço. Modelos híbridos ou de janela deslizante também podem precisar de um checkpoint salvo.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-ar.webp',
    title: 'ما هو التخزين المؤقت للـ Prompt في نماذج LLM المحلية؟',
    seoTitle: 'التخزين المؤقت للـ Prompt: llama.cpp وOllama وLM Studio',
    metaDescription: 'التخزين المؤقت للـ prompt في نماذج LLM المحلية مع llama.cpp وOllama وLM Studio وvLLM: السلوك الافتراضي، والتحقق من الإصابات، وترتيب الطلبات.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يريدون استدلالاً محليًا أسرع لنماذج LLM في الطلبات المتكررة عبر التخزين المؤقت للـ prompt أو السياق',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>يحفظ التخزين المؤقت للـ prompt ذاكرة KV لبادئة الـ prompt، فيتخطى الطلب اللاحق ذو البداية نفسها هذا الحساب.</strong> يفيد مع system prompt الثابت والمستندات المعاد استخدامها والمحادثات الجارية، لا مع طلبات لا يجمعها شيء.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو التخزين المؤقت للـ prompt، ومتى يساعد استدلال LLM المحلي؟',
        answer: 'يحفظ التخزين المؤقت للـ prompt ذاكرة key-value (KV) المحسوبة لبادئة الـ prompt، بحيث لا تحتاج إلى إعادة حسابها عندما يشترك طلب لاحق في البادئة نفسها — سواء كان system prompt ثابتًا، أو مستندًا معاد استخدامه، أو أدوارًا سابقة من المحادثة. يقلّص هذا وقت معالجة الـ prompt بشكل كبير في أحمال العمل ذات البادئة المتكررة، لكنه لا يقدّم أي فائدة عندما يكون كل طلب غير مرتبط بغيره.',
        bullets: [
          'يخزّن ذاكرة KV المؤقتة لبادئة الـ prompt، وليس مخرجات النموذج نفسها',
          'أكبر فائدة: أوامر system prompt طويلة وثابتة، مستندات معاد استخدامها، محادثات متعددة الأدوار',
          'لا فائدة للطلبات المنفردة التي لا تشترك في بادئة عبر الاستدعاءات',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يحفظ التخزين المؤقت للـ prompt ذاكرة KV المحسوبة لبادئة الـ prompt، ما يتيح لطلب لاحق إعادة استخدامها بدل إعادة معالجة الـ tokens نفسها',
          'كلما كانت البادئة المشتركة أكبر وأكثر تكرارًا، زادت سرعة التحسّن — فـ system prompt طويل وثابت يُعاد استخدامه عبر آلاف الطلبات يستفيد بشكل هائل',
          'تستفيد المحادثات متعددة الأدوار تلقائيًا في معظم إعدادات الـ serving المحلية، لأن كل دور جديد يشترك في المحادثة السابقة بأكملها كبادئة له',
          'التخزين المؤقت يساعد فقط في معالجة الـ prompt (المدخلات)، وليس في توليد الـ tokens (المخرجات) — فهو يقلّل الوقت حتى ظهور أول token، وليس عدد الـ tokens في الثانية بعد بدء التوليد',
          "التخزين المؤقت للـ prompt والبادئة يعني إعادة استخدام KV cache بين طلبات منفصلة؛ أما KV cache نفسه فموجود أصلًا داخل كل عملية توليد",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'يحفظ التخزين المؤقت للـ prompt ذاكرة KV المحسوبة لبادئة prompt مشتركة، بحيث تتخطى الطلبات اللاحقة إعادة معالجتها.' },
          { type: 'plain-terms', text: 'بعبارة أبسط: إذا كانت الكثير من طلباتك تبدأ بالنص نفسه، فإن التخزين المؤقت يجعل النموذج "يقرأ" ذلك الجزء المشترك مرة واحدة فقط، وليس في كل مرة.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'كيف يُسرّع التخزين المؤقت العمل فعليًا',
        content: [
          '<strong>معالجة الـ prompt تعني أن النموذج يحسب تمثيل key-value (KV) لكل token من المدخلات قبل أن يبدأ في توليد الرد.</strong> هذه الخطوة — معالجة الـ prompt — تحدث قبل بدء التوليد، وتكلفتها تتناسب مع طول الـ prompt. بدون تخزين مؤقت، يُعاد معالجة system prompt بطول 2000 token بالكامل في كل طلب على حدة، حتى لو كان مطابقًا تمامًا في كل مرة.',
          'يحفظ التخزين المؤقت ذلك التمثيل KV المحسوب لبادئة معينة، مرتبطًا بتسلسل الـ tokens الدقيق. عندما يبدأ طلب جديد بالـ tokens نفسها، يُعاد استخدام قيم KV المخزّنة مؤقتًا مباشرة، ولا يحتاج إلى المعالجة سوى الجزء الجديد وغير المخزّن من الـ prompt. الأثر العملي هو انخفاض حاد في الوقت حتى ظهور أول token عند تطابق الذاكرة المؤقتة، لأن معظم المدخلات لم تعد بحاجة إلى إعادة حساب.',
          'وهذا سبب استفادة المحادثات متعددة الأدوار بشكل شبه تلقائي: الدور الثالث من المحادثة يتضمن الدورين الأول والثاني كبادئة له، لذا فإن إعداد serving المدرك للتخزين المؤقت يعالج فقط أحدث دور، وليس سجل المحادثة بأكمله مرة أخرى.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "التخزين المؤقت للـ Prompt والبادئة وKV cache: ما الفرق؟",
        content: [
          "<strong>التخزين المؤقت للـ prompt والتخزين المؤقت للبادئة وKV cache مفاهيم مترابطة لكنها ليست الشيء نفسه.</strong> الـ KV cache هو بنية البيانات نفسها: موترات المفاتيح والقيم (key/value) التي يحسبها النموذج لكل token ويحتفظ بها أثناء التوليد كي لا يعيد حساب الـ tokens السابقة في كل خطوة. يمتلكه كل محرك استدلال يعتمد على transformers، ويوجد داخل طلب واحد.",
          "يعني التخزين المؤقت للبادئة والتخزين المؤقت للـ prompt الاحتفاظ ببيانات KV هذه وإعادة استخدامها بين طلبات منفصلة. «التخزين المؤقت للبادئة» يسمّي الآلية (مطابقة بادئة tokens مشتركة)، أما «التخزين المؤقت للـ prompt» فهو المصطلح الأوسع الموجّه للمستخدم. يسمّي vLLM تنفيذه automatic prefix caching: يخزّن KV cache للاستعلامات السابقة ليتجاوز الاستعلام الجديد ذو البادئة نفسها هذا الحساب. ويوفّر خادم llama.cpp الفكرة نفسها كخيار cache_prompt لكل طلب، وهو مفعّل افتراضيًا، فيُعالَج فقط الجزء المختلف من الـ prompt.",
          "باختصار: KV cache يحدث داخل كل عملية توليد، بينما ينقل التخزين المؤقت للـ prompt أو للبادئة الـ KV cache من طلب إلى التالي ويعتمد على أداة الخدمة لديك وعلى بادئة مطابقة تمامًا. يوضح الجدول التالي ما تفعله أربع أدوات محلية شائعة افتراضيًا.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'التخزين المؤقت للـ Prompt في llama.cpp وOllama وLM Studio وvLLM',
        content: [
          '<strong>يعيد خادم llama.cpp وvLLM استخدام بادئة الـ prompt المشتركة افتراضيًا، ويطلب Ollama ذلك نيابة عنك؛ ويختلفون في مدة بقاء الذاكرة المؤقتة وفيما يمكنك ضبطه.</strong> هذه المعلومات مأخوذة من وثائق كل مشروع أو شيفرته المصدرية، وليست من اختبارات أجريناها.',
        ],
        columns: ['الأداة', 'السلوك الافتراضي', 'الإعداد الواجب مراجعته'],
        rows: [
          { 'الأداة': 'خادم llama.cpp', 'السلوك الافتراضي': 'التخزين المؤقت مفعّل', 'الإعداد الواجب مراجعته': '--cache-reuse, --cache-ram' },
          { 'الأداة': 'Ollama', 'السلوك الافتراضي': 'يُطلب تلقائيًا', 'الإعداد الواجب مراجعته': 'keep_alive' },
          { 'الأداة': 'LM Studio (نماذج MLX)', 'السلوك الافتراضي': 'نقاط حفظ KV cache على القرص', 'الإعداد الواجب مراجعته': 'Idle TTL' },
          { 'الأداة': 'vLLM', 'السلوك الافتراضي': 'تخزين البادئة مفعّل', 'الإعداد الواجب مراجعته': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [الخيار `--cache-prompt` مفعّل افتراضيًا](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). ويحاول `--cache-reuse N` (القيمة الافتراضية 0 أي معطّل) إعادة استخدام أجزاء لاحقة بإزاحة KV cache، ويحتفظ `--cache-ram` (الافتراضي 8192 MiB) بالطلبات السابقة في ذاكرة النظام RAM. ويتيح `--slot-save-path` حفظ ذاكرة slot في ملف واستعادتها. في النماذج الهجينة أو ذات النافذة المنزلقة، لا يمكن إعادة استخدام prompt تغيّر قبل نهايته إلا من نقطة حفظ محفوظة.',
          '**Ollama:** في نماذج GGUF يشغّل Ollama الخادم llama-server و[يرسل `cache_prompt: true` بنفسه](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). تبقى النماذج محمّلة [5 دقائق افتراضيًا](https://docs.ollama.com/faq)؛ غيّر ذلك عبر `keep_alive` أو `OLLAMA_KEEP_ALIVE`، لأن النموذج المُفرّغ يفقد ذاكرته المؤقتة. وفي نماذج MLX يحتفظ Ollama أيضًا بذاكرة محادثات على القرص (`OLLAMA_KV_CACHE_DISK_SIZE`، `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** [يحفظ محرك MLX نقاط حفظ لـ KV cache على القرص](https://lmstudio.ai/blog/mlx-engine-agentic-workloads) (الإصدار v1.8.5 أو أحدث) في كتل من 256 token ويستعيد أطول بادئة مطابقة، وتُحذف هذه الذاكرة عند تفريغ النموذج. أما نماذج GGUF فلم نجد في صفحات LM Studio التي راجعناها أي مفتاح للتخزين المؤقت للـ prompt. والنماذج المحمّلة عند الطلب عبر API [تُفرّغ بعد 60 دقيقة خمول افتراضيًا](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** ميزة [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) [مفعّلة افتراضيًا في الشيفرة الحالية](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)، ويعطّلها `--no-enable-prefix-caching`. لا يُعاد استخدام إلا كتل tokens المكتملة. وفي الخادم المشترك يمكن لقيمة `cache_salt` في كل طلب أن [تقصر إعادة الاستخدام](https://docs.vllm.ai/en/stable/design/prefix_caching/) على الطلبات ذات القيمة نفسها.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: 'كيف تتحقق من أن الذاكرة المؤقتة تعمل',
        content: [
          '<strong>أرسل الـ prompt الطويل نفسه مرتين واقرأ في الرد الثاني عدد الـ tokens المأخوذة من الذاكرة المؤقتة.</strong> القيمة القريبة من الصفر تعني أن بداية الطلب تغيّرت أو أن المدخل لم يعد موجودًا.',
        ],
        items: [
          '**llama.cpp:** القيمة `timings.cache_n` هي عدد tokens المعاد استخدامها، و`prompt_n` عدد المعالَجة.',
          '**Ollama:** الحقل `prompt_eval_cached_count` [يبيّن عدد tokens الـ prompt المقروءة من الذاكرة المؤقتة](https://docs.ollama.com/api/usage).',
          '**vLLM:** شغّله مع `--enable-prompt-tokens-details` واقرأ `usage.prompt_tokens_details.cached_tokens`، أو قارن المقياسين `vllm:prefix_cache_hits` و`vllm:prefix_cache_queries`.',
          '**إن لم توجد إصابات:** ابحث عن طابع زمني أو معرّف عشوائي قرب البداية، أو رسالة سابقة معدّلة، أو تغيير النموذج، أو تفريغ النموذج بين الطلبين (ما يمسح ذاكرته المؤقتة الموجودة في الذاكرة العشوائية أو VRAM).',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: 'هيكلة الطلبات للاستفادة الفعلية',
        items: [
          '**ضع المحتوى المشترك والثابت أولاً.** يجب أن تأتي أوامر system prompt والتعليمات والمستندات المرجعية التي تبقى ثابتة عبر الطلبات قبل المحتوى المتغيّر والخاص بكل طلب — فالتخزين المؤقت يعمل فقط مع بادئة متطابقة تمامًا، لذا فإن كل ما يسبق أول نقطة اختلاف هو ما يُعاد استخدامه.',
          '**حافظ على تطابق البادئة المشتركة تمامًا عبر الطلبات.** حتى اختلاف حرف واحد في system prompt (طابع زمني، معرّف عشوائي) يكسر تطابق البادئة ويفرض إعادة معالجة كاملة — انقل أي تغيّر خاص بالطلب إلى نهاية الـ prompt، بعد المحتوى القابل لإعادة الاستخدام.',
          '**لا تتوقّع أن يساعد التخزين المؤقت الطلبات المنفردة وغير المرتبطة.** إذا كان حمل عملك يتكوّن غالبًا من أسئلة منفردة بلا إعداد مشترك، فلا يوجد شيء يمكن للتخزين المؤقت إعادة استخدامه — قيمة هذه التقنية تتناسب مع مقدار حركة المرور التي تشترك فعليًا في بادئة مشتركة.',
          '**تستفيد المحادثات الطويلة الأمد أكثر من إعدادات الاحتفاظ بالذاكرة المؤقتة.** تحقق من المدة التي يحتفظ فيها إعداد الـ serving لديك بالبادئات المخزّنة مؤقتًا قبل إزالتها — فذاكرة مؤقتة تُزال بسرعة مفرطة لن تفيد المحادثات التي تتخللها فجوات بين الأدوار.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يغيّر التخزين المؤقت للـ prompt مخرجات النموذج؟',
            a: "من حيث المبدأ لا — فالتخزين المؤقت يعيد استخدام قيم KV المحسوبة نفسها بدل إعادة حسابها، لذا يغيّر السرعة لا سلوك النموذج ولا جودته. عمليًا، تشير وثائق خادم llama.cpp إلى أن النتائج غير مضمونة التطابق بت ببت عند اختلاف أحجام الدفعات، لذا قد تظهر فروق عددية طفيفة جدًا بين تشغيل بذاكرة مؤقتة وآخر بدونها.",
          },
          {
            q: 'هل يساعد التخزين المؤقت للـ prompt سرعة توليد الـ tokens، أم فقط وقت الاستجابة الأولي؟',
            a: 'فقط وقت الاستجابة الأولي (الوقت حتى ظهور أول token). بمجرد بدء التوليد، تستمر الـ tokens في الإنتاج واحدًا تلو الآخر بنفس سرعة التوليد بغض النظر عن التخزين المؤقت — فالتخزين المؤقت يزيل العمل الزائد لمعالجة الـ prompt، وليس خطوة التوليد نفسها.',
          },
          {
            q: 'كم من VRAM يستخدمه التخزين المؤقت؟',
            a: 'تقيم بيانات KV للسياق النشط في الذاكرة نفسها التي يشغلها النموذج (VRAM إذا كان يعمل على GPU)، وتزيد مع طول السياق وعدد المحادثات المتوازية. وتحتفظ بعض الأدوات بالطلبات الأقدم في مكان آخر أيضًا: فلدى llama-server ذاكرة prompt في RAM (`--cache-ram`، الافتراضي 8192 MiB)، ويكتب محرك MLX في LM Studio نقاط الحفظ على القرص.',
          },
          {
            q: 'هل تدعم كل أداة serving محلية التخزين المؤقت للـ prompt؟',
            a: 'يختلف الدعم والسلوك الافتراضي حسب الأداة — بعضها يخزّن تلقائيًا للاستخدام متعدد الأدوار ضمن الجلسة الواحدة، وبعضها الآخر يتطلب إعدادًا صريحًا، كما أن مدة الاحتفاظ بالذاكرة المؤقتة (المدة التي تبقى فيها البادئة مخزّنة قبل إزالتها) تختلف أيضًا حسب الأداة. راجع توثيق أداة الـ serving المحددة التي تستخدمها لمعرفة سلوك التخزين المؤقت والإعدادات التي تتحكم فيه.',
          },
          {
            q: "هل التخزين المؤقت للـ prompt هو نفسه KV cache؟",
            a: "لا. الـ KV cache هو بيانات المفتاح والقيمة لكل token التي يحتفظ بها النموذج أثناء التوليد، وهو موجود في كل طلب. أما التخزين المؤقت للـ prompt (ويُسمّى أيضًا التخزين المؤقت للبادئة) فهو إعادة استخدام بيانات KV هذه بين طلبات منفصلة تشترك في البداية نفسها، فلا يُعاد حساب الجزء المشترك.",
          },
          {
            q: "ما هو التخزين المؤقت للبادئة؟",
            a: "هو الآلية الكامنة وراء التخزين المؤقت للـ prompt: يخزّن محرك الخدمة KV cache لتسلسل من الـ tokens، وعندما يبدأ طلب جديد بالـ tokens نفسها تمامًا يعيد استخدامه ويعالج الجزء المتبقي فقط. يتطلب مطابقة token بـ token من بداية الـ prompt، ويسرّع معالجة الـ prompt فقط لا توليد الـ tokens.",
          },
          {
            q: 'هل يخزّن Ollama الـ prompts مؤقتًا؟',
            a: 'نعم، للبادئة المشتركة. في نماذج GGUF يطلب Ollama بنفسه من llama-server تخزين الـ prompt، ويوضح `prompt_eval_cached_count` في الرد عدد tokens المعاد استخدامها. افتراضيًا يُفرّغ النموذج بعد 5 دقائق بلا طلبات فتضيع الذاكرة المؤقتة؛ ويغيّر `keep_alive` ذلك.',
          },
          {
            q: 'هل يدعم LM Studio التخزين المؤقت للـ prompt؟',
            a: 'في نماذج MLX نعم: يحفظ محرك MLX نقاط حفظ لـ KV cache ويعيد استخدام أطول بادئة مطابقة حتى تُزال المدخلة أو يُفرّغ النموذج. أما نماذج GGUF فلم نجد مفتاحًا في الصفحات التي راجعناها، لذا قارن زمن أول token عند تكرار الـ prompt.',
          },
          {
            q: 'لماذا لا تعمل ذاكرة الـ prompt المؤقتة لدي؟',
            a: 'الأسباب المعتادة: تغيّر قرب بداية الطلب (طابع زمني، معرّف عشوائي، سجل معدّل)، أو تفريغ النموذج بين الطلبات، أو إزالة المدخل لتوفير مساحة. وقد تحتاج النماذج الهجينة أو ذات النافذة المنزلقة إلى نقطة حفظ محفوظة.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/prompt-caching-for-local-llm-explained-overview-hero-ko.webp',
    title: '로컬 LLM을 위한 프롬프트 캐싱이란 무엇입니까?',
    seoTitle: '로컬 LLM 프롬프트 캐싱: llama.cpp·Ollama',
    metaDescription: 'llama.cpp, Ollama, LM Studio, vLLM의 프롬프트 캐싱을 설명합니다. 기본 동작, 캐시 적중 확인 방법, 효과를 얻기 위한 프롬프트 구성까지 정리했습니다.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-19',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '프롬프트 또는 컨텍스트 캐싱을 통해 반복적인 로컬 LLM 추론을 더 빠르게 만들고자 하는 개발자',
    siblingBites: ['speculative-decoding-explained', 'how-much-vram-for-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>프롬프트 캐싱은 프롬프트 접두부(prefix)에 대한 중간 계산 결과(KV 캐시)를 저장하여, 반복되거나 확장된 프롬프트가 그 접두부를 처음부터 다시 처리하지 않아도 되도록 합니다.</strong> 요청들이 공통된 시작 부분을 공유하는 워크로드—고정된 system prompt, 여러 질문에서 재사용되는 긴 문서, 또는 진행 중인 대화의 이전 턴—라면 어디든 속도를 높여주지만, 공유되는 내용이 없는 요청에는 아무런 도움이 되지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: '프롬프트 캐싱이란 무엇이며, 로컬 LLM 추론에서 언제 도움이 됩니까?',
        answer: '프롬프트 캐싱은 프롬프트 접두부에 대해 계산된 key-value(KV) 캐시를 저장하여, 이후 요청이 동일한 접두부를 공유할 때—고정된 system prompt, 재사용되는 문서, 또는 이전 대화 턴 등—다시 계산할 필요가 없도록 합니다. 접두부가 반복되는 워크로드에서는 프롬프트 처리 시간을 크게 줄여주지만, 모든 요청이 서로 무관하다면 아무런 이점이 없습니다.',
        bullets: [
          '모델의 출력이 아니라 프롬프트 접두부의 KV 캐시를 저장함',
          '가장 큰 이점: 길고 고정된 system prompt, 재사용되는 문서, 다중 턴 대화',
          '호출 간에 공유되는 접두부가 없는 단발성 요청에는 이점 없음',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '프롬프트 캐싱은 프롬프트 접두부에 대해 계산된 KV 캐시를 저장하여, 이후 요청이 동일한 토큰을 다시 처리하는 대신 이를 재사용할 수 있게 합니다',
          '공유되는 접두부가 크고 자주 반복될수록 속도 향상 폭이 커집니다 — 수천 건의 요청에서 재사용되는 길고 변하지 않는 system prompt는 매우 큰 이점을 얻습니다',
          '대부분의 로컬 서빙 환경에서는 다중 턴 대화가 자동으로 이점을 얻습니다. 새로운 턴마다 이전 대화 전체를 접두부로 공유하기 때문입니다',
          '캐싱은 프롬프트 처리(입력) 측면에서만 도움이 되며, 토큰 생성(출력)에는 도움이 되지 않습니다 — 첫 토큰까지의 시간을 줄여줄 뿐, 생성이 시작된 이후의 초당 토큰 수에는 영향을 주지 않습니다',
          "프롬프트 캐싱과 프리픽스 캐싱은 별개의 요청 사이에서 KV 캐시를 재사용하는 것을 뜻하며, KV 캐시 자체는 모든 생성 안에 이미 존재합니다",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '프롬프트 캐싱은 공유되는 프롬프트 접두부에 대해 계산된 KV 캐시를 저장하여, 이후 요청이 재처리를 건너뛸 수 있게 합니다.' },
          { type: 'plain-terms', text: '쉽게 말해, 많은 요청이 동일한 텍스트로 시작한다면 캐싱을 통해 모델은 그 공통 부분을 매번이 아니라 한 번만 "읽으면" 됩니다.' },
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '캐싱이 실제로 속도를 높이는 방식',
        content: [
          '<strong>프롬프트를 처리한다는 것은, 모델이 응답 생성을 시작하기 전에 모든 입력 토큰에 대해 key-value(KV) 표현을 계산한다는 의미입니다.</strong> 이 프롬프트 처리 단계는 생성이 시작되기 전에 이루어지며, 그 비용은 프롬프트 길이에 비례합니다. 캐싱이 없다면 2,000토큰 규모의 system prompt는 매번 바이트 단위로 동일하더라도 모든 요청마다 처음부터 다시 처리됩니다.',
          '캐싱은 특정 접두부에 대해 계산된 이 KV 표현을 정확한 토큰 시퀀스에 연결하여 저장합니다. 새 요청이 동일한 토큰으로 시작하면, 캐시된 KV 값이 그대로 재사용되고 프롬프트 중 새롭고 캐시되지 않은 부분만 처리하면 됩니다. 실제 효과로는, 입력 대부분을 다시 계산할 필요가 없어지므로 캐시 히트가 발생할 때 첫 토큰까지의 시간이 크게 줄어듭니다.',
          '이것이 다중 턴 대화가 거의 자동으로 이점을 얻는 이유입니다. 대화의 3번째 턴은 1번째와 2번째 턴을 접두부로 포함하므로, 캐싱을 인식하는 서빙 환경은 전체 대화 기록을 다시 처리하지 않고 가장 최근 턴만 처리합니다.',
        ],
      },
      cachingTerms: {
        id: 'caching-terms',
        title: "프롬프트 캐싱, 프리픽스 캐싱, KV 캐시의 차이",
        content: [
          "<strong>프롬프트 캐싱, 프리픽스 캐싱, KV 캐시는 서로 관련되어 있지만 같은 것이 아닙니다.</strong> KV 캐시는 데이터 구조 자체입니다. 모델이 토큰마다 계산하는 키와 값 텐서로, 생성 중에 보관해 두어 매 단계마다 이전 토큰을 다시 계산하지 않게 합니다. 모든 트랜스포머 추론 엔진에 있으며 단일 요청 안에서 존재합니다.",
          "프리픽스 캐싱과 프롬프트 캐싱은 둘 다 그 KV 데이터를 보관해 별개의 요청 사이에서 재사용하는 것을 뜻합니다. '프리픽스 캐싱'은 메커니즘(공유되는 토큰 접두부 매칭)을 가리키고, '프롬프트 캐싱'은 더 넓은 사용자 대상 용어입니다. vLLM은 이 구현을 automatic prefix caching이라 부르며, 이전 쿼리의 KV 캐시를 저장해 같은 접두부를 가진 새 쿼리가 그 계산을 건너뛰게 합니다. llama.cpp 서버는 같은 개념을 요청별 cache_prompt 옵션(기본 활성화)으로 제공하여 프롬프트에서 달라진 부분만 처리합니다.",
          "요약하면, KV 캐시는 모든 생성 내부에서 작동하는 반면 프롬프트/프리픽스 캐싱은 KV 캐시를 한 요청에서 다음 요청으로 이어 주며, 사용하는 서빙 도구와 정확히 일치하는 접두부에 좌우됩니다. 아래 표는 널리 쓰이는 네 가지 로컬 도구의 기본 동작을 보여 줍니다.",
        ],
      },
      toolSettings: {
        id: 'in-your-tool',
        title: 'llama.cpp·Ollama·LM Studio·vLLM의 프롬프트 캐싱',
        content: [
          '<strong>llama.cpp 서버와 vLLM은 공유되는 프롬프트 접두부를 기본으로 재사용하며, Ollama는 캐싱을 자동으로 요청합니다. 차이는 캐시가 유지되는 시간과 바꿀 수 있는 설정입니다.</strong> 아래 내용은 각 프로젝트의 문서 또는 소스 코드를 기준으로 하며, 직접 측정한 결과가 아닙니다.',
        ],
        columns: ['도구', '기본 동작', '확인할 설정'],
        rows: [
          { '도구': 'llama.cpp 서버', '기본 동작': '프롬프트 캐싱 켜짐', '확인할 설정': '--cache-reuse, --cache-ram' },
          { '도구': 'Ollama', '기본 동작': '자동으로 요청', '확인할 설정': 'keep_alive' },
          { '도구': 'LM Studio(MLX 모델)', '기본 동작': 'KV 캐시 체크포인트를 디스크에 저장', '확인할 설정': 'Idle TTL' },
          { '도구': 'vLLM', '기본 동작': '프리픽스 캐싱 켜짐', '확인할 설정': '--no-enable-prefix-caching' },
        ],
        items: [
          '**llama.cpp:** [`--cache-prompt`는 기본으로 켜져 있습니다](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). `--cache-reuse N`(기본값 0, 꺼짐)은 KV 캐시를 밀어 뒤쪽 블록까지 재사용하려 시도하며, `--cache-ram`(기본값 8192 MiB)은 이전 프롬프트를 시스템 RAM에 보관합니다. `--slot-save-path`를 쓰면 슬롯의 캐시를 파일로 저장하고 복원할 수 있습니다. 하이브리드 모델이나 슬라이딩 윈도우 모델에서는 끝보다 앞에서 달라진 프롬프트는 저장된 체크포인트에서만 재사용됩니다.',
          '**Ollama:** GGUF 모델에서는 llama-server를 실행하고 [`cache_prompt: true`를 직접 보냅니다](https://github.com/ollama/ollama/blob/main/llm/llama_server.go). 모델은 [기본 5분 동안 메모리에 남습니다](https://docs.ollama.com/faq). 모델이 내려가면 메모리의 캐시도 사라지므로 `keep_alive` 또는 `OLLAMA_KEEP_ALIVE`로 조정하십시오. MLX 모델의 경우 대화 캐시를 디스크에도 보관합니다(`OLLAMA_KV_CACHE_DISK_SIZE`, `OLLAMA_KV_CACHE_DISK_TTL`).',
          '**LM Studio:** MLX 엔진(v1.8.5 이상)은 256토큰 블록 단위로 [KV 캐시 체크포인트를 디스크에 저장](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)하고 가장 긴 일치 접두부를 복원하며, 이 디스크 캐시는 모델을 내리면 삭제됩니다. GGUF 모델은 확인한 LM Studio 페이지에서 프롬프트 캐싱 스위치를 찾지 못했습니다. API로 필요할 때 불러온 모델은 [기본적으로 60분 동안 유휴 상태이면 내려갑니다](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict).',
          '**vLLM:** [automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)은 [현재 소스 코드에서 기본으로 켜져 있으며](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py) `--no-enable-prefix-caching`으로 끕니다. 꽉 찬 토큰 블록만 재사용합니다. 공유 서버에서는 요청별 `cache_salt`로 [같은 salt를 쓰는 요청끼리만 재사용하도록 제한](https://docs.vllm.ai/en/stable/design/prefix_caching/)할 수 있습니다.',
        ],
      },
      checkCache: {
        id: 'check-cache-hits',
        title: '캐시가 작동하는지 확인하는 방법',
        content: [
          '<strong>같은 긴 프롬프트를 두 번 보내고 두 번째 응답에서 캐시된 토큰 수를 확인하십시오.</strong> 0에 가깝다면 요청의 시작 부분이 바뀌었거나 캐시 항목이 남아 있지 않은 것입니다.',
        ],
        items: [
          '**llama.cpp:** `timings.cache_n`은 재사용된 프롬프트 토큰 수, `prompt_n`은 처리한 토큰 수입니다.',
          '**Ollama:** `prompt_eval_cached_count`가 [캐시에서 읽은 프롬프트 토큰 수를 알려 줍니다](https://docs.ollama.com/api/usage).',
          '**vLLM:** `--enable-prompt-tokens-details`로 실행해 `usage.prompt_tokens_details.cached_tokens`를 읽거나, `vllm:prefix_cache_hits`와 `vllm:prefix_cache_queries` 지표를 비교합니다.',
          '**적중이 없다면:** 시작 부분의 타임스탬프나 무작위 ID, 수정된 이전 메시지, 바뀐 모델, 두 요청 사이에 내려간 모델(메모리의 캐시가 지워집니다)을 확인하십시오.',
        ],
      },
      structuringPrompts: {
        id: 'structuring-prompts',
        title: '실제로 이점을 얻기 위한 프롬프트 구성 방법',
        items: [
          '**공유되고 변하지 않는 내용을 앞에 배치합니다.** 요청 간에 동일하게 유지되는 system prompt, 지침, 참고 문서는 요청마다 달라지는 가변 콘텐츠보다 앞에 와야 합니다 — 캐싱은 정확히 일치하는 접두부에서만 작동하므로, 첫 번째 차이점 이전의 모든 내용이 재사용되는 부분입니다.',
          '**요청 간에 공유 접두부를 바이트 단위로 동일하게 유지합니다.** system prompt에서 한 글자만 달라져도(타임스탬프, 무작위 ID 등) 접두부 일치가 깨져 전체 재처리가 강제됩니다 — 요청별로 달라지는 부분은 재사용 가능한 내용 뒤, 즉 프롬프트 끝부분으로 옮기십시오.',
          '**서로 무관한 단발성 요청에는 캐싱이 도움이 될 것이라 기대하지 마십시오.** 워크로드가 공유되는 설정 없이 대부분 일회성 질문으로 구성되어 있다면, 캐싱이 재사용할 것이 없습니다 — 이 기법의 가치는 실제로 공통 접두부를 공유하는 트래픽의 비율에 비례합니다.',
          '**장시간 이어지는 대화는 캐시 보존 설정에서 가장 큰 이점을 얻습니다.** 사용 중인 서빙 환경이 캐시된 접두부를 제거하기 전까지 얼마나 오래 유지하는지 확인하십시오 — 너무 공격적으로 제거되는 캐시는 턴 사이에 간격이 있는 대화에는 도움이 되지 않습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '프롬프트 캐싱이 모델의 출력을 변경합니까?',
            a: "원칙적으로는 아닙니다. 캐싱은 이미 계산된 동일한 KV 값을 다시 계산하지 않고 재사용하므로 바뀌는 것은 속도이지 모델의 동작이나 품질이 아닙니다. 다만 실제로는 llama.cpp 서버 문서에서 배치 크기가 다르면 결과가 비트 단위로 동일하다고 보장되지 않는다고 밝히고 있어, 캐시를 쓴 실행과 쓰지 않은 실행 사이에 아주 미세한 수치 차이가 생길 수 있습니다.",
          },
          {
            q: '프롬프트 캐싱이 토큰 생성 속도에도 도움이 됩니까, 아니면 초기 응답 시간에만 도움이 됩니까?',
            a: '초기 응답 시간(첫 토큰까지의 시간)에만 도움이 됩니다. 생성이 시작되면 캐싱 여부와 관계없이 토큰은 동일한 생성 속도로 하나씩 생성됩니다 — 캐싱은 중복된 프롬프트 처리 작업을 제거할 뿐, 생성 단계 자체를 없애지는 않습니다.',
          },
          {
            q: '캐싱은 VRAM을 얼마나 사용합니까?',
            a: '활성 컨텍스트의 KV 데이터는 모델과 같은 메모리(GPU에서 실행하면 VRAM)에 있으며, 컨텍스트 길이와 동시 대화 수에 따라 늘어납니다. 일부 도구는 이전 프롬프트를 다른 곳에도 보관합니다. llama-server는 시스템 RAM에 프롬프트 캐시(`--cache-ram`, 기본값 8192 MiB)를 두고, LM Studio의 MLX 엔진은 체크포인트를 디스크에 씁니다.',
          },
          {
            q: '모든 로컬 서빙 도구가 프롬프트 캐싱을 지원합니까?',
            a: '지원 여부와 기본 동작은 도구마다 다릅니다 — 일부는 세션 내 다중 턴 사용에 대해 자동으로 캐싱하고, 일부는 명시적인 설정이 필요하며, 캐시 보존 기간(접두부가 제거되기 전까지 캐시로 유지되는 시간) 또한 도구마다 다릅니다. 사용 중인 서빙 도구의 문서를 확인하여 캐싱 동작 방식과 이를 제어하는 설정을 확인하십시오.',
          },
          {
            q: "프롬프트 캐싱은 KV 캐싱과 같은 것인가요?",
            a: "아닙니다. KV 캐시는 모델이 생성하는 동안 토큰마다 보관하는 키·값 데이터이며 모든 요청에 존재합니다. 프롬프트 캐싱(프리픽스 캐싱이라고도 함)은 시작 부분이 같은 별개의 요청 사이에서 그 KV 데이터를 재사용해 공통 부분을 다시 계산하지 않는 것입니다.",
          },
          {
            q: "프리픽스 캐싱이란 무엇인가요?",
            a: "프리픽스 캐싱은 프롬프트 캐싱의 바탕이 되는 메커니즘입니다. 서빙 엔진이 토큰 시퀀스의 KV 캐시를 저장해 두었다가, 새 요청이 정확히 같은 토큰으로 시작하면 그것을 재사용하고 나머지만 처리합니다. 프롬프트 시작부터 토큰 단위로 정확히 일치해야 하며, 프롬프트 처리만 빨라지고 토큰 생성은 빨라지지 않습니다.",
          },
          {
            q: 'Ollama는 프롬프트를 캐싱합니까?',
            a: '네, 공유되는 접두부가 대상입니다. GGUF 모델에서는 Ollama가 llama-server에 프롬프트 캐싱을 직접 요청하며, 응답의 `prompt_eval_cached_count`에서 재사용된 토큰 수를 확인할 수 있습니다. 기본적으로 요청이 5분간 없으면 모델이 내려가 메모리의 캐시가 사라지며, `keep_alive`로 바꿀 수 있습니다.',
          },
          {
            q: 'LM Studio에도 프롬프트 캐싱이 있습니까?',
            a: 'MLX 모델에는 있습니다. MLX 엔진이 KV 캐시 체크포인트를 저장하고 항목이 제거되거나 모델을 내리기 전까지 가장 긴 일치 접두부를 재사용합니다. GGUF 모델은 확인한 페이지에서 스위치를 찾지 못했으므로, 같은 프롬프트를 반복해 첫 토큰까지의 시간을 비교하십시오.',
          },
          {
            q: '프롬프트 캐시가 작동하지 않는 이유는 무엇입니까?',
            a: '흔한 원인은 요청 시작 부분의 변화(타임스탬프, 무작위 ID, 수정한 기록), 요청 사이에 모델이 내려간 경우, 공간 확보를 위해 캐시가 삭제된 경우입니다. 하이브리드 모델과 슬라이딩 윈도우 모델은 저장된 체크포인트가 있어야 접두부를 재사용할 수 있는 경우도 있습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)',
          '[Ollama FAQ](https://docs.ollama.com/faq)',
          '[Ollama API usage metrics](https://docs.ollama.com/api/usage)',
          '[Ollama llama_server.go](https://github.com/ollama/ollama/blob/main/llm/llama_server.go)',
          '[Ollama envconfig/config.go](https://github.com/ollama/ollama/blob/main/envconfig/config.go)',
          '[LM Studio MLX engine blog](https://lmstudio.ai/blog/mlx-engine-agentic-workloads)',
          '[LM Studio Idle TTL docs](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict)',
          '[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)',
          '[vLLM prefix caching design](https://docs.vllm.ai/en/stable/design/prefix_caching/)',
          '[vLLM cache config source](https://github.com/vllm-project/vllm/blob/main/vllm/config/cache.py)',
        ],
      },
    },
  },
}
