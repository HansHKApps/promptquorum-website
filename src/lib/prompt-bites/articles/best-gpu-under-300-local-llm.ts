import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Best GPU Under $300 for Local LLMs: RTX 2060 12GB vs 3060 (2027)',
    seoTitle: 'Best GPU Under $300 for Local LLMs: 2060 vs 3060 12GB',
    metaDescription: 'Best GPU under $300 for local LLMs: a used RTX 2060 12GB, about $291. Step up to an RTX 3060 12GB, about $357, for 31–35 tok/s on Qwen3 14B.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'Budget buyers choosing a first GPU for local LLM inference',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**The best GPU under $300 for local LLMs is a used RTX 2060 12GB at about $291: 12 GB of VRAM with CUDA, enough for Qwen3 14B at Q4. Buying new, pick the Intel Arc B570 10GB, last seen in stock at $290.** We rank on price, VRAM and CUDA support. Used price: average of 15 eBay US listings, median $300, on 1 January 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). New price: Newegg on 29 December 2026; no store tracked by [vga.live](https://vga.live/gpus/arc-b570) had it in stock on 1 January. For about $357, a used RTX 3060 12GB runs Qwen3 14B at 31–35 tok/s and Qwen3 8B at 55–61 tok/s at Q4 with a 4K context ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/); not our tests).',
    toc: [
      { label: 'Our Pick Under $300', anchor: '#best-pick' },
      { label: 'Price and Card Comparison', anchor: '#comparison' },
      { label: 'Models That Fit', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    intro: 'All prices here are US prices, each labelled as a completed sale, a store price or a listing average, with its date. These are different bases, so compare them with care.',
    quickAnswerTop: {
      en: {
        question: 'What is the best GPU under $300 for local LLMs?',
        answer: 'The best GPU under $300 for local LLMs is a used RTX 2060 12GB at about $291 (average of 15 eBay US listings, 1 January 2027): 12 GB of VRAM with CUDA. Buying new, pick the Intel Arc B570 10GB, last seen in stock at $290 on 29 December 2026.',
        bullets: [
          'Used RTX 2060 12GB: best pick under $300, about $291',
          'New Arc B570 10GB: $290 at Newegg on 29 December; out of stock at tracked stores on 1 January',
          'Step up: used RTX 3060 12GB, median $357, Qwen3 14B at 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best pick under $300: used RTX 2060 12GB, about $291 (1 January 2027 listings)',
          'New-card pick: Arc B570 10GB, $290 at its last in-stock check',
          'Step up: used RTX 3060 12GB, median $357, with published speeds of 31–35 tok/s on Qwen3 14B',
          '12 GB holds a Qwen3 14B download (9.3 GB); none of these cards holds a 70B model',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'The best GPU under $300 for local LLMs is a used RTX 2060 12GB (about $291): 12 GB of VRAM with CUDA, enough for Qwen3 14B at Q4.' },
          { type: 'plain-terms', text: 'For under $300 you can get a used graphics card with 12 GB of memory, which holds a mid-sized local AI model.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Pick Under $300: Used RTX 2060 12GB',
        content: [
          '<strong>Our pick for the best GPU under $300 for local LLMs is a used RTX 2060 12GB.</strong> <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> showed an average of $291 and a median of $300 across 15 eBay US listings on 1 January 2027, with a fair asking range of $290–310 and single listings from $260. These are listing prices, so check the total with shipping and tax. A second tracker, <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>, showed a $200 median asking price for 11 listings of the 12 GB version on Facebook Marketplace, eBay and OfferUp (update of 31 December 2026), so both figures are under $300.',
          'You get 12 GB of VRAM, 2,176 CUDA cores and 336 GB/s of memory bandwidth (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer on the specifications</a>). The <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU docs</a> list the RTX 2060 as supported with driver 550 or newer. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama lists</a> Qwen3 14B at 9.3 GB and Qwen3 8B at 5.2 GB, so both fit; keep the context short with 14B. We have not benchmarked this card and found no published speed figure for the 12 GB version that we could verify. Check that the listing says 12 GB, because a 6 GB version exists, and test a used card within the return window.',
          '<strong>Buying new, our pick is the Intel Arc B570 10GB.</strong> It was last seen in stock at $290 at Newegg on 29 December 2026; its lowest store price in 90 days was $259.99 on 6 October, and no tracked store had it in stock on 1 January (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). With 10 GB, plan on 7B–8B models. The <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU docs</a> describe support through Vulkan, and the <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp SYCL docs</a> list the Arc B-Series. Do not start a new setup on IPEX-LLM: Intel has <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archived the project</a>, and its notice cites known security issues. We have not tested the B570.',
          '<strong>If you can spend about $357, the used RTX 3060 12GB is the step up.</strong> That is the median of 232 eBay US sales including shipping, in the 23 December 2026 price check by <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>. It runs Qwen3 14B at 31–35 tok/s and Qwen3 8B at 55–61 tok/s at Q4 with a 4K context (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). These are their measurements, not ours, and longer contexts are slower.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+2060+12GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'Check used RTX 2060 12GB prices on eBay',
          },
          {
            url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Check Intel Arc B570 10GB price on Newegg',
          },
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Check used RTX 3060 12GB prices on eBay',
          },
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Check used RX 6700 XT prices on eBay',
          },
          {
            url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Check Intel Arc B580 12GB price on Newegg',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB, RTX 3060, Arc B570, RX 6700 XT and Arc B580',
        content: [
          '<strong>The used RTX 2060 12GB is the 12 GB card here that averages under $300.</strong> Price bases differ: completed sales from <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23 December 2026, including shipping), listing averages from <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> and <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">its RX 6700 XT page</a> (1 January 2027), and a store price from <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29 December 2026).',
          'A used GTX 1080 Ti 11GB is cheaper, with a $207 listing average on 1 January 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), but it has 1 GB less memory and is an older Pascal card, so the RTX 2060 12GB stays our pick. The new Arc B580 12GB started at $380 at Micro Center on 1 January; one or two single stores had it for $299.99 on 28 December (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', 'US price and basis', 'Software', 'Our view'],
        rows: [
          { GPU: 'RTX 2060 12GB (used)', VRAM: '12 GB', 'US price and basis': '$291 listing avg, Jan 1', Software: 'CUDA', 'Our view': 'Pick under $300' },
          { GPU: 'Arc B570 (new)', VRAM: '10 GB', 'US price and basis': '$290 store, Dec 29', Software: 'Vulkan / SYCL', 'Our view': 'New-card pick' },
          { GPU: 'RTX 3060 (used)', VRAM: '12 GB', 'US price and basis': '$357 median sold, Dec 23', Software: 'CUDA', 'Our view': 'Step up' },
          { GPU: 'RX 6700 XT (used)', VRAM: '12 GB', 'US price and basis': '$396 listing avg, Jan 1', Software: 'Check Vulkan', 'Our view': 'Above $300' },
          { GPU: 'Arc B580 (used)', VRAM: '12 GB', 'US price and basis': '$402 median sold, Dec 23', Software: 'Vulkan / SYCL', 'Our view': 'Above $300' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'Models That Fit in 10 GB and 12 GB',
        columns: ['Model size', '12 GB card', '10 GB card'],
        rows: [
          {
            'Model size': '7B–8B (Q4)',
            '12 GB card': '🟢 Fits',
            '10 GB card': '🟢 Fits',
          },
          {
            'Model size': '14B (Q4)',
            '12 GB card': '🟢 Fits',
            '10 GB card': '🟡 Very tight',
          },
          {
            'Model size': '20B and up',
            '12 GB card': '🟡 Often too big',
            '10 GB card': '🔴 Too big for most',
          },
          {
            'Model size': '70B',
            '12 GB card': '🔴 No',
            '10 GB card': '🔴 No',
          },
        ],
        content: [
          'These are capacity estimates, not test results. The <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama library</a> lists Qwen3 8B at 5.2 GB and 14B at 9.3 GB; context and overhead need memory on top. A 70B model at Q4 needs roughly 40 GB, far beyond one card here.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About GPUs Under $300 for Local LLMs',
        faqs: [
          {
            q: 'What is the best GPU under $300 for local LLMs?',
            a: 'A used RTX 2060 12GB at about $291. It combines 12 GB of VRAM with CUDA support. The price is the average of 15 eBay US listings on 1 January 2027 (ResalePrices); the median was $300.',
          },
          {
            q: 'Is a used RTX 3060 12GB under $300?',
            a: 'It costs a little more: the median was $357 across 232 eBay US sales including shipping (Can I Run Local, 23 December 2026). For a $300 budget, take the RTX 2060 12GB.',
          },
          {
            q: 'RTX 2060 12GB or RTX 3060 12GB?',
            a: 'Take the RTX 3060 if you can spend about $357: it has more memory bandwidth (360 against 336 GB/s, per Hardware Corner and PC Gamer) and published local LLM speeds. Take the RTX 2060 12GB to stay near $300. Note that one price is a listing average and the other a sold median.',
          },
          {
            q: 'RTX 3060 or RX 6700 XT for local LLMs?',
            a: 'The RTX 3060. Both have 12 GB, and Ollama supports the RTX 3060 through CUDA. The RX 6700 XT averaged $396 in listings on 1 January 2027 (ResalePrices), so it does not fit a $300 budget either.',
          },
          {
            q: 'Should I buy the version with less than 12 GB?',
            a: 'No. Buy the 12 GB version of the RTX 2060 or 3060: less memory leaves much less room for the model and its context. Confirm the memory size in the listing before you pay.',
          },
          {
            q: 'Can a GPU under $300 run a 70B model?',
            a: 'Not fully on the card. A 70B model at Q4 needs roughly 40 GB of memory. A 10 or 12 GB card would move most of it to system RAM, which is much slower.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Best GPU Under $500 for Local LLMs](/local-llms/best-gpu-for-llm-inference-under-500): used RTX 3060 12GB first, Arc B580 second (editorial)',
          '[Which GPU Near $600 for Local LLMs?](/prompt-bites/best-gpu-under-600-local-llm): an RTX 4060 Ti 16GB only if you find it near $600 (editorial)',
          '[Best Ollama Models for RTX 3060 12GB](/prompt-bites/best-ollama-models-rtx-3060-12gb): what to run once you have the card',
          '[GPU Buying Guide for Local LLMs](/power-local-llm/best-gpu-buying-guide-local-llm): options across other budgets',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Beste GPU unter 300 $ für lokale LLMs: RTX 2060 12GB oder 3060 (2027)',
    seoTitle: 'Beste GPU unter 300 $ für lokale LLMs: RTX 2060 12GB',
    metaDescription: 'Beste GPU unter 300 $ für lokale LLMs: gebrauchte RTX 2060 12GB, rund 291 $. Eine Stufe höher: RTX 3060 12GB, rund 357 $, 31–35 tok/s mit Qwen3 14B.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'Budget-Käufer, die eine erste GPU für lokale LLM-Inferenz suchen',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**Die beste GPU unter 300 $ für lokale LLMs ist eine gebrauchte RTX 2060 12GB für rund 291 $: 12 GB VRAM mit CUDA, genug für Qwen3 14B in Q4. Neu gekauft wählen Sie die Intel Arc B570 10GB, zuletzt lieferbar für 290 $.** Wir ordnen nach Preis, VRAM und CUDA-Unterstützung. Gebrauchtpreis: Durchschnitt aus 15 US-Angeboten bei eBay, Median 300 $, am 1. Januar 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). Neupreis: Newegg am 29. Dezember 2026; am 1. Januar hatte kein von [vga.live](https://vga.live/gpus/arc-b570) erfasster Händler die Karte auf Lager. Für rund 357 $ schafft eine gebrauchte RTX 3060 12GB mit Qwen3 14B 31–35 tok/s und mit Qwen3 8B 55–61 tok/s in Q4 bei 4K-Kontext ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/); nicht unsere Tests).',
    toc: [
      { label: 'Unsere Wahl unter 300 $', anchor: '#best-pick' },
      { label: 'Preise und Karten im Vergleich', anchor: '#comparison' },
      { label: 'Modelle, die passen', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    intro: 'Preise in US-Dollar; die Preise in Deutschland können abweichen. Jeder Preis ist als abgeschlossener Verkauf, Händlerpreis oder Angebotsdurchschnitt mit Datum gekennzeichnet; diese Grundlagen sind nur vorsichtig vergleichbar.',
    quickAnswerTop: {
      de: {
        question: 'Was ist die beste GPU unter 300 $ für lokale LLMs?',
        answer: 'Die beste GPU unter 300 $ für lokale LLMs ist eine gebrauchte RTX 2060 12GB für rund 291 $ (Durchschnitt aus 15 US-Angeboten bei eBay, 1. Januar 2027): 12 GB VRAM mit CUDA. Neu gekauft wählen Sie die Intel Arc B570 10GB, am 29. Dezember 2026 zuletzt für 290 $ lieferbar.',
        bullets: [
          'Gebrauchte RTX 2060 12GB: beste Wahl unter 300 $, rund 291 $',
          'Neue Arc B570 10GB: 290 $ bei Newegg am 29. Dezember; am 1. Januar bei erfassten Händlern nicht lieferbar',
          'Eine Stufe höher: gebrauchte RTX 3060 12GB, Median 357 $, Qwen3 14B mit 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Wahl unter 300 $: gebrauchte RTX 2060 12GB, rund 291 $ (Angebote vom 1. Januar 2027)',
          'Neuware: Arc B570 10GB, 290 $ beim letzten lieferbaren Angebot',
          'Eine Stufe höher: gebrauchte RTX 3060 12GB, Median 357 $, veröffentlicht 31–35 tok/s mit Qwen3 14B',
          '12 GB fassen den Qwen3-14B-Download (9,3 GB); keine dieser Karten fasst ein 70B-Modell',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Die beste GPU unter 300 $ für lokale LLMs ist eine gebrauchte RTX 2060 12GB (rund 291 $): 12 GB VRAM mit CUDA, genug für Qwen3 14B in Q4.' },
          { type: 'plain-terms', text: 'Für unter 300 $ bekommen Sie eine gebrauchte Grafikkarte mit 12 GB Speicher, auf der ein mittelgroßes lokales KI-Modell Platz findet.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Wahl unter 300 $: gebrauchte RTX 2060 12GB',
        content: [
          '<strong>Unsere Wahl für die beste GPU unter 300 $ für lokale LLMs ist eine gebrauchte RTX 2060 12GB.</strong> <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> zeigte am 1. Januar 2027 über 15 US-Angebote bei eBay einen Durchschnitt von 291 $ und einen Median von 300 $, mit einer fairen Angebotsspanne von 290–310 $ und einzelnen Angeboten ab 260 $. Das sind Angebotspreise; prüfen Sie den Endbetrag mit Versand und Steuern. Ein zweiter Tracker, <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>, zeigte für 11 Angebote der 12-GB-Version auf Facebook Marketplace, eBay und OfferUp einen Angebotsmedian von 200 $ (Stand 31. Dezember 2026); beide Werte liegen unter 300 $.',
          'Sie erhalten 12 GB VRAM, 2.176 CUDA-Kerne und 336 GB/s Speicherbandbreite (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer zu den Daten</a>). Die <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">GPU-Dokumentation von Ollama</a> führt die RTX 2060 als unterstützt, ab Treiber 550. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama führt</a> Qwen3 14B mit 9,3 GB und Qwen3 8B mit 5,2 GB, beide passen also; halten Sie bei 14B den Kontext kurz. Wir haben die Karte nicht gebenchmarkt und für die 12-GB-Version keine veröffentlichte Geschwindigkeit gefunden, die wir prüfen konnten. Achten Sie darauf, dass das Angebot 12 GB nennt, denn es gibt eine 6-GB-Version, und testen Sie eine Gebrauchtkarte innerhalb der Rückgabefrist.',
          '<strong>Neu gekauft ist unsere Wahl die Intel Arc B570 10GB.</strong> Sie war zuletzt am 29. Dezember 2026 für 290 $ bei Newegg lieferbar; der niedrigste Händlerpreis in 90 Tagen waren 259,99 $ am 6. Oktober, und am 1. Januar hatte sie kein erfasster Händler auf Lager (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). Mit 10 GB sollten Sie 7B–8B-Modelle planen. Die <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">GPU-Dokumentation von Ollama</a> beschreibt Unterstützung über Vulkan, und die <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">SYCL-Dokumentation von llama.cpp</a> führt die Arc-B-Serie auf. Beginnen Sie keine neue Installation mit IPEX-LLM: Intel hat <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">das Projekt archiviert</a>, und der Hinweis nennt bekannte Sicherheitsprobleme. Wir haben die B570 nicht getestet.',
          '<strong>Wenn Sie rund 357 $ ausgeben können, ist die gebrauchte RTX 3060 12GB die nächste Stufe.</strong> Das ist der Median aus 232 US-Verkäufen bei eBay inklusive Versand, geprüft am 23. Dezember 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). Sie erreicht mit Qwen3 14B 31–35 tok/s und mit Qwen3 8B 55–61 tok/s in Q4 bei 4K-Kontext (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). Das sind deren Messungen, nicht unsere; längerer Kontext ist langsamer.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.kleinanzeigen.de/s-pc-zubehoer-software/grafikkarten/rtx-2060-12gb/k0c225+pc_zubehoer_software.art_s:grafikkarten',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'Gebrauchte RTX 2060 12GB auf Kleinanzeigen prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Intel Arc B570 10GB Preis bei Amazon.de prüfen',
          },
          {
            url: 'https://www.kleinanzeigen.de/s-pc-zubehoer-software/grafikkarten/rtx-3060-12gb/k0c225+pc_zubehoer_software.art_s:grafikkarten',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Gebrauchte RTX 3060 12GB auf Kleinanzeigen prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'RX 6700 XT Preis bei Amazon.de prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Intel Arc B580 12GB Preis bei Amazon.de prüfen',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB, RTX 3060, Arc B570, RX 6700 XT und Arc B580',
        content: [
          '<strong>Die gebrauchte RTX 2060 12GB ist hier die 12-GB-Karte, die im Schnitt unter 300 $ liegt.</strong> Die Preisgrundlagen unterscheiden sich: abgeschlossene Verkäufe von <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23. Dezember 2026, mit Versand), Angebotsdurchschnitte von <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> und <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">dessen RX-6700-XT-Seite</a> (1. Januar 2027) sowie ein Händlerpreis von <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29. Dezember 2026).',
          'Eine gebrauchte GTX 1080 Ti 11GB ist günstiger, mit 207 $ Angebotsdurchschnitt am 1. Januar 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), hat aber 1 GB weniger Speicher und ist eine ältere Pascal-Karte; unsere Wahl bleibt daher die RTX 2060 12GB. Die neue Arc B580 12GB begann am 1. Januar bei Micro Center bei 380 $; ein bis zwei einzelne Filialen hatten sie am 28. Dezember für 299,99 $ (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', 'US-Preis und Basis', 'Software', 'Unsere Sicht'],
        rows: [
          { GPU: 'RTX 2060 12GB (gebr.)', VRAM: '12 GB', 'US-Preis und Basis': '291 $ Angebotsschnitt, 1.1.', Software: 'CUDA', 'Unsere Sicht': 'Wahl unter 300 $' },
          { GPU: 'Arc B570 (neu)', VRAM: '10 GB', 'US-Preis und Basis': '290 $ Handel, 29.12.', Software: 'Vulkan / SYCL', 'Unsere Sicht': 'Neuware-Wahl' },
          { GPU: 'RTX 3060 (gebr.)', VRAM: '12 GB', 'US-Preis und Basis': '357 $ Median verkauft, 23.12.', Software: 'CUDA', 'Unsere Sicht': 'Nächste Stufe' },
          { GPU: 'RX 6700 XT (gebr.)', VRAM: '12 GB', 'US-Preis und Basis': '396 $ Angebotsschnitt, 1.1.', Software: 'Vulkan prüfen', 'Unsere Sicht': 'Über 300 $' },
          { GPU: 'Arc B580 (gebr.)', VRAM: '12 GB', 'US-Preis und Basis': '402 $ Median verkauft, 23.12.', Software: 'Vulkan / SYCL', 'Unsere Sicht': 'Über 300 $' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'Modelle, die in 10 GB und 12 GB passen',
        columns: ['Modellgröße', '12-GB-Karte', '10-GB-Karte'],
        rows: [
          {
            Modellgröße: '7B–8B (Q4)',
            '12-GB-Karte': '🟢 Passt',
            '10-GB-Karte': '🟢 Passt',
          },
          {
            Modellgröße: '14B (Q4)',
            '12-GB-Karte': '🟢 Passt',
            '10-GB-Karte': '🟡 Sehr knapp',
          },
          {
            Modellgröße: '20B und mehr',
            '12-GB-Karte': '🟡 Oft zu groß',
            '10-GB-Karte': '🔴 Meist zu groß',
          },
          {
            Modellgröße: '70B',
            '12-GB-Karte': '🔴 Nein',
            '10-GB-Karte': '🔴 Nein',
          },
        ],
        content: [
          'Das sind Kapazitätsschätzungen, keine Testergebnisse. Die <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama-Bibliothek</a> führt Qwen3 8B mit 5,2 GB und 14B mit 9,3 GB; Kontext und Overhead brauchen zusätzlichen Speicher. Ein 70B-Modell in Q4 benötigt rund 40 GB, weit mehr als eine dieser Karten bietet.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu GPUs unter 300 $ für lokale LLMs',
        faqs: [
          {
            q: 'Was ist die beste GPU unter 300 $ für lokale LLMs?',
            a: 'Eine gebrauchte RTX 2060 12GB für rund 291 $. Sie verbindet 12 GB VRAM mit CUDA. Der Preis ist der Durchschnitt aus 15 US-Angeboten bei eBay am 1. Januar 2027 (ResalePrices); der Median lag bei 300 $.',
          },
          {
            q: 'Ist eine gebrauchte RTX 3060 12GB unter 300 $ zu haben?',
            a: 'Sie kostet etwas mehr: Der Median lag bei 357 $ aus 232 US-Verkäufen bei eBay inklusive Versand, geprüft am 23. Dezember 2026 (Can I Run Local). Bei 300 $ Budget nehmen Sie die RTX 2060 12GB.',
          },
          {
            q: 'RTX 2060 12GB oder RTX 3060 12GB?',
            a: 'Nehmen Sie die RTX 3060, wenn rund 357 $ möglich sind: mehr Speicherbandbreite (360 gegenüber 336 GB/s laut Hardware Corner und PC Gamer) und veröffentlichte LLM-Geschwindigkeiten. Nehmen Sie die RTX 2060 12GB, um bei rund 300 $ zu bleiben. Ein Preis ist ein Angebotsdurchschnitt, der andere ein Verkaufsmedian.',
          },
          {
            q: 'RTX 3060 oder RX 6700 XT für lokale LLMs?',
            a: 'Die RTX 3060. Beide haben 12 GB, und Ollama unterstützt die RTX 3060 über CUDA. Die RX 6700 XT lag am 1. Januar 2027 bei einem Angebotsdurchschnitt von 396 $ (ResalePrices) und passt damit auch nicht in ein 300-$-Budget.',
          },
          {
            q: 'Soll ich die Version mit weniger als 12 GB kaufen?',
            a: 'Nein. Kaufen Sie die 12-GB-Version der RTX 2060 oder 3060: Weniger Speicher lässt deutlich weniger Platz für Modell und Kontext. Prüfen Sie die Speichergröße im Angebot vor dem Bezahlen.',
          },
          {
            q: 'Kann eine GPU unter 300 $ ein 70B-Modell ausführen?',
            a: 'Nicht vollständig auf der Karte. Ein 70B-Modell in Q4 braucht rund 40 GB Speicher. Eine Karte mit 10 oder 12 GB müsste das meiste in den Arbeitsspeicher auslagern, was viel langsamer ist.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste GPU unter 500 $ für lokale LLMs](/de/local-llms/best-gpu-for-llm-inference-under-500): gebrauchte RTX 3060 12GB vorn, Arc B580 auf Platz zwei (redaktionell)',
          '[Welche GPU um 600 $ für lokale LLMs?](/de/prompt-bites/best-gpu-under-600-local-llm): eine RTX 4060 Ti 16GB nur, wenn Sie sie nahe 600 $ finden (redaktionell)',
          '[Beste Ollama-Modelle für RTX 3060 12GB](/de/prompt-bites/best-ollama-models-rtx-3060-12gb): was nach dem Kauf läuft',
          '[GPU-Kaufberatung für lokale LLMs](/de/power-local-llm/best-gpu-buying-guide-local-llm): Optionen für andere Budgets',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Meilleur GPU sous 300 $ pour LLM locaux : RTX 2060 12 Go ou 3060 (2027)',
    seoTitle: 'Meilleur GPU sous 300 $ pour LLM local : RTX 2060 12 Go',
    metaDescription: 'Meilleur GPU sous 300 $ pour LLM locaux : RTX 2060 12 Go d’occasion, environ 291 $. Au-dessus : RTX 3060 12 Go, environ 357 $, 31–35 tok/s en Qwen3 14B.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs à budget limité choisissant une première GPU pour l\'inférence LLM locale',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**Le meilleur GPU sous 300 $ pour les LLM locaux est une RTX 2060 12 Go d’occasion à environ 291 $ : 12 Go de VRAM avec CUDA, assez pour Qwen3 14B en Q4. En neuf, choisissez l’Intel Arc B570 10 Go, vue en stock à 290 $ pour la dernière fois.** Nous classons selon le prix, la VRAM et la prise en charge de CUDA. Prix d’occasion : moyenne de 15 annonces eBay US, médiane 300 $, le 1er janvier 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). Prix neuf : Newegg le 29 décembre 2026 ; aucun revendeur suivi par [vga.live](https://vga.live/gpus/arc-b570) ne l’avait en stock le 1er janvier. Pour environ 357 $, une RTX 3060 12 Go d’occasion atteint 31–35 tok/s avec Qwen3 14B et 55–61 tok/s avec Qwen3 8B en Q4, contexte 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) ; ce ne sont pas nos tests).',
    toc: [
      { label: 'Notre choix sous 300 $', anchor: '#best-pick' },
      { label: 'Prix et cartes comparés', anchor: '#comparison' },
      { label: 'Modèles qui tiennent', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    intro: 'Prix en dollars US ; les prix en France peuvent varier. Chaque prix est indiqué comme vente conclue, prix de revendeur ou moyenne d’annonces, avec sa date ; ces bases se comparent avec prudence.',
    quickAnswerTop: {
      fr: {
        question: 'Quel est le meilleur GPU à moins de 300 $ pour les LLM locaux ?',
        answer: 'Le meilleur GPU sous 300 $ pour les LLM locaux est une RTX 2060 12 Go d’occasion à environ 291 $ (moyenne de 15 annonces eBay US, 1er janvier 2027) : 12 Go de VRAM avec CUDA. En neuf, choisissez l’Intel Arc B570 10 Go, vue en stock à 290 $ le 29 décembre 2026.',
        bullets: [
          'RTX 2060 12 Go d’occasion : meilleur choix sous 300 $, environ 291 $',
          'Arc B570 10 Go neuve : 290 $ chez Newegg le 29 décembre ; en rupture chez les revendeurs suivis le 1er janvier',
          'Au-dessus : RTX 3060 12 Go d’occasion, médiane 357 $, Qwen3 14B à 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur choix sous 300 $ : RTX 2060 12 Go d’occasion, environ 291 $ (annonces du 1er janvier 2027)',
          'Choix en neuf : Arc B570 10 Go, 290 $ au dernier relevé en stock',
          'Au-dessus : RTX 3060 12 Go d’occasion, médiane 357 $, vitesses publiées de 31–35 tok/s avec Qwen3 14B',
          '12 Go accueillent le téléchargement Qwen3 14B (9,3 Go) ; aucune de ces cartes ne tient un modèle 70B',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le meilleur GPU sous 300 $ pour les LLM locaux est une RTX 2060 12 Go d’occasion (environ 291 $) : 12 Go de VRAM avec CUDA, assez pour Qwen3 14B en Q4.' },
          { type: 'plain-terms', text: 'Pour moins de 300 $, vous obtenez une carte graphique d’occasion avec 12 Go de mémoire, capable d’accueillir un modèle d’IA locale de taille moyenne.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleur choix sous 300 $ : RTX 2060 12 Go d’occasion',
        content: [
          '<strong>Notre choix du meilleur GPU sous 300 $ pour les LLM locaux est une RTX 2060 12 Go d’occasion.</strong> <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> affichait le 1er janvier 2027, sur 15 annonces eBay US, une moyenne de 291 $ et une médiane de 300 $, avec une fourchette équitable de 290–310 $ et des annonces isolées dès 260 $. Ce sont des prix d’annonce : vérifiez le total avec port et taxes. Un second suivi, <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>, affichait une médiane de 200 $ pour 11 annonces de la version 12 Go sur Facebook Marketplace, eBay et OfferUp (mise à jour du 31 décembre 2026) : les deux chiffres sont sous 300 $.',
          'Vous obtenez 12 Go de VRAM, 2 176 cœurs CUDA et 336 Go/s de bande passante mémoire (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer sur les caractéristiques</a>). La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentation GPU d’Ollama</a> liste la RTX 2060 comme prise en charge avec un pilote 550 ou plus récent. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama indique</a> 9,3 Go pour Qwen3 14B et 5,2 Go pour Qwen3 8B : les deux tiennent ; gardez un contexte court avec le 14B. Nous n’avons pas benchmarké cette carte et n’avons trouvé pour la version 12 Go aucune vitesse publiée que nous puissions vérifier. Vérifiez que l’annonce indique 12 Go, car une version 6 Go existe, et testez une carte d’occasion pendant le délai de retour.',
          '<strong>En neuf, notre choix est l’Intel Arc B570 10 Go.</strong> Elle a été vue en stock pour la dernière fois à 290 $ chez Newegg le 29 décembre 2026 ; son prix revendeur le plus bas sur 90 jours était de 259,99 $ le 6 octobre, et aucun revendeur suivi ne l’avait le 1er janvier (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). Avec 10 Go, prévoyez des modèles 7B–8B. La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentation GPU d’Ollama</a> décrit la prise en charge via Vulkan et la <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentation SYCL de llama.cpp</a> liste la série Arc B. Ne démarrez pas une nouvelle installation avec IPEX-LLM : Intel a <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archivé le projet</a> et son avis signale des problèmes de sécurité connus. Nous n’avons pas testé la B570.',
          '<strong>Si vous pouvez mettre environ 357 $, la RTX 3060 12 Go d’occasion est le cran au-dessus.</strong> C’est la médiane de 232 ventes eBay US, port compris, vérifiée le 23 décembre 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). Elle atteint 31–35 tok/s avec Qwen3 14B et 55–61 tok/s avec Qwen3 8B en Q4, contexte 4K (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). Ce sont leurs mesures, pas les nôtres ; un contexte plus long est plus lent.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.leboncoin.fr/recherche?text=RTX%202060%2012GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'Vérifier la RTX 2060 12 Go d’occasion sur Leboncoin',
          },
          {
            url: 'https://www.amazon.fr/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Vérifier le prix de l’Arc B570 10 Go sur Amazon.fr',
          },
          {
            url: 'https://www.leboncoin.fr/recherche?text=RTX%203060%2012GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Vérifier les prix de la RTX 3060 12 Go sur leboncoin',
          },
          {
            url: 'https://www.amazon.fr/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Vérifier le prix de la RX 6700 XT sur Amazon.fr',
          },
          {
            url: 'https://www.amazon.fr/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Vérifier le prix de l’Arc B580 12 Go sur Amazon.fr',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12 Go, RTX 3060, Arc B570, RX 6700 XT et Arc B580',
        content: [
          '<strong>La RTX 2060 12 Go d’occasion est ici la carte 12 Go dont la moyenne est sous 300 $.</strong> Les bases de prix diffèrent : ventes conclues de <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23 décembre 2026, port compris), moyennes d’annonces de <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> et de <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">sa page RX 6700 XT</a> (1er janvier 2027), et prix revendeur de <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29 décembre 2026).',
          'Une GTX 1080 Ti 11 Go d’occasion est moins chère, avec une moyenne d’annonces de 207 $ le 1er janvier 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), mais elle a 1 Go de mémoire en moins et c’est une carte Pascal plus ancienne : la RTX 2060 12 Go reste notre choix. L’Arc B580 12 Go neuve démarrait à 380 $ chez Micro Center le 1er janvier ; un ou deux magasins isolés l’avaient à 299,99 $ le 28 décembre (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', 'Prix US et base', 'Logiciel', 'Notre avis'],
        rows: [
          { GPU: 'RTX 2060 12 Go (occ.)', VRAM: '12 Go', 'Prix US et base': '291 $ moy. annonces, 1/1', Logiciel: 'CUDA', 'Notre avis': 'Choix sous 300 $' },
          { GPU: 'Arc B570 (neuve)', VRAM: '10 Go', 'Prix US et base': '290 $ revendeur, 29/12', Logiciel: 'Vulkan / SYCL', 'Notre avis': 'Choix en neuf' },
          { GPU: 'RTX 3060 (occ.)', VRAM: '12 Go', 'Prix US et base': '357 $ médiane vendue, 23/12', Logiciel: 'CUDA', 'Notre avis': 'Cran au-dessus' },
          { GPU: 'RX 6700 XT (occ.)', VRAM: '12 Go', 'Prix US et base': '396 $ moy. annonces, 1/1', Logiciel: 'Vulkan à vérifier', 'Notre avis': 'Au-dessus de 300 $' },
          { GPU: 'Arc B580 (occ.)', VRAM: '12 Go', 'Prix US et base': '402 $ médiane vendue, 23/12', Logiciel: 'Vulkan / SYCL', 'Notre avis': 'Au-dessus de 300 $' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'Modèles qui tiennent dans 10 Go et 12 Go',
        columns: ['Taille du modèle', 'Carte 12 Go', 'Carte 10 Go'],
        rows: [
          {
            'Taille du modèle': '7B–8B (Q4)',
            'Carte 12 Go': '🟢 Tient',
            'Carte 10 Go': '🟢 Tient',
          },
          {
            'Taille du modèle': '14B (Q4)',
            'Carte 12 Go': '🟢 Tient',
            'Carte 10 Go': '🟡 Très juste',
          },
          {
            'Taille du modèle': '20B et plus',
            'Carte 12 Go': '🟡 Souvent trop gros',
            'Carte 10 Go': '🔴 Trop gros en général',
          },
          {
            'Taille du modèle': '70B',
            'Carte 12 Go': '🔴 Non',
            'Carte 10 Go': '🔴 Non',
          },
        ],
        content: [
          'Ce sont des estimations de capacité, pas des résultats de test. La <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">bibliothèque Ollama</a> indique 5,2 Go pour Qwen3 8B et 9,3 Go pour le 14B ; contexte et surcoût demandent de la mémoire en plus. Un modèle 70B en Q4 exige environ 40 Go, bien plus qu’une de ces cartes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les GPU sous 300 $ pour les LLM locaux',
        faqs: [
          {
            q: 'Quel est le meilleur GPU sous 300 $ pour les LLM locaux ?',
            a: 'Une RTX 2060 12 Go d’occasion à environ 291 $. Elle réunit 12 Go de VRAM et CUDA. Le prix est la moyenne de 15 annonces eBay US le 1er janvier 2027 (ResalePrices) ; la médiane était de 300 $.',
          },
          {
            q: 'La RTX 3060 12 Go d’occasion est-elle sous 300 $ ?',
            a: 'Elle coûte un peu plus : la médiane était de 357 $ sur 232 ventes eBay US, port compris, vérifiée le 23 décembre 2026 (Can I Run Local). Avec 300 $, prenez la RTX 2060 12 Go.',
          },
          {
            q: 'RTX 2060 12 Go ou RTX 3060 12 Go ?',
            a: 'Prenez la RTX 3060 si vous pouvez mettre environ 357 $ : plus de bande passante (360 contre 336 Go/s selon Hardware Corner et PC Gamer) et des vitesses LLM publiées. Prenez la RTX 2060 12 Go pour rester près de 300 $. L’un des prix est une moyenne d’annonces, l’autre une médiane de ventes.',
          },
          {
            q: 'RTX 3060 ou RX 6700 XT pour les LLM locaux ?',
            a: 'La RTX 3060. Les deux ont 12 Go, et Ollama prend en charge la RTX 3060 via CUDA. La RX 6700 XT affichait une moyenne d’annonces de 396 $ le 1er janvier 2027 (ResalePrices) : elle dépasse aussi un budget de 300 $.',
          },
          {
            q: 'Faut-il acheter la version de moins de 12 Go ?',
            a: 'Non. Achetez la version 12 Go de la RTX 2060 ou 3060 : moins de mémoire laisse bien moins de place au modèle et à son contexte. Vérifiez la capacité dans l’annonce avant de payer.',
          },
          {
            q: 'Un GPU sous 300 $ peut-il exécuter un modèle 70B ?',
            a: 'Pas entièrement sur la carte. Un modèle 70B en Q4 demande environ 40 Go de mémoire. Une carte de 10 ou 12 Go en déporterait la majorité en RAM, bien plus lente.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleur GPU à moins de 500 $ pour LLM locaux](/fr/local-llms/best-gpu-for-llm-inference-under-500) : RTX 3060 12 Go d’occasion en tête, Arc B580 deuxième (choix éditorial)',
          '[Quel GPU autour de 600 $ pour les LLM locaux ?](/fr/prompt-bites/best-gpu-under-600-local-llm) : une RTX 4060 Ti 16 Go seulement si vous la trouvez près de 600 $ (choix éditorial)',
          '[Meilleurs modèles Ollama pour RTX 3060 12 Go](/fr/prompt-bites/best-ollama-models-rtx-3060-12gb) : que lancer une fois la carte en main',
          '[Guide d’achat GPU pour LLM locaux](/fr/power-local-llm/best-gpu-buying-guide-local-llm) : les options pour d’autres budgets',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: '300ドル以下のローカルLLM向けGPUはRTX 2060 12GB、次の一枚はRTX 3060（2027年版）',
    seoTitle: 'ローカルLLM向け300ドル以下GPU：RTX 2060',
    metaDescription: '300ドル以下でローカルLLMを動かすなら中古RTX 2060 12GB（約291ドル）。ワンランク上は約357ドルの中古RTX 3060 12GBで、Qwen3 14Bが31〜35 tok/s。価格の出典と日付も掲載。',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'ローカルLLM推論向けに最初のGPUを選ぶ予算重視の購入者',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**300ドル以下のローカルLLM向けで一番のGPUは、約291ドルの中古RTX 2060 12GBです。12GBのVRAMとCUDAで、Q4のQwen3 14Bが載ります。新品ならIntel Arc B570 10GBで、直近の在庫確認価格は290ドルです。** 価格、VRAM、CUDA対応を基準に選びました。中古価格は2027年1月1日時点の米eBay出品15件の平均で、中央値は300ドルです（[ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)）。新品価格は2026年12月29日のNeweggで、1月1日時点では[vga.live](https://vga.live/gpus/arc-b570)が追跡する店舗に在庫はありませんでした。約357ドル出せるなら、中古RTX 3060 12GBはQ4・4KコンテキストでQwen3 14Bが31〜35 tok/s、Qwen3 8Bが55〜61 tok/sです（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/)、[ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)による測定で、当サイトの計測ではありません）。',
    toc: [
      { label: '300ドル以下のおすすめ', anchor: '#best-pick' },
      { label: '価格とカードの比較', anchor: '#comparison' },
      { label: '収まるモデル', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    intro: '価格は米ドル表記です。日本での価格は地域や販売店によって異なります。各価格には成約価格・販売店価格・出品平均の区別と日付を付けています。基準が違うため、比較には注意してください。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLM向けで300ドル以下の最適なGPUは？',
        answer: '300ドル以下のローカルLLM向けで一番のGPUは、約291ドルの中古RTX 2060 12GBです（2027年1月1日の米eBay出品15件の平均）。12GBのVRAMとCUDAが使えます。新品ならIntel Arc B570 10GBで、2026年12月29日の在庫価格は290ドルでした。',
        bullets: [
          '中古RTX 2060 12GB：300ドル以下の一番のおすすめ、約291ドル',
          '新品Arc B570 10GB：12月29日のNeweggで290ドル。1月1日は追跡店舗で在庫なし',
          'ワンランク上：中古RTX 3060 12GB、中央値357ドル、Qwen3 14Bが31〜35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '300ドル以下の一番：中古RTX 2060 12GB、約291ドル（2027年1月1日の出品）',
          '新品の選択：Arc B570 10GB、直近の在庫価格290ドル',
          'ワンランク上：中古RTX 3060 12GB、中央値357ドル、Qwen3 14Bで31〜35 tok/sの公表値',
          '12GBならQwen3 14Bのダウンロード（9.3GB）が入ります。これらのカードに70Bモデルは載りません',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '300ドル以下のローカルLLM向けで一番のGPUは中古RTX 2060 12GB（約291ドル）です。12GBのVRAMとCUDAで、Q4のQwen3 14Bが載ります。' },
          { type: 'plain-terms', text: '300ドル未満で、中規模のローカルAIモデルが入る12GBの中古グラフィックボードが手に入ります。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '300ドル以下の一番は中古RTX 2060 12GB',
        content: [
          '<strong>300ドル以下のローカルLLM向けGPUで、当サイトのおすすめは中古RTX 2060 12GBです。</strong><a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>では2027年1月1日時点で、米eBay出品15件の平均が291ドル、中央値が300ドル、適正な出品価格帯が290〜310ドル、個別の出品は260ドルからでした。出品価格なので、送料と税込みの総額を確認してください。別の価格追跡サイト<a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>では、Facebook Marketplace・eBay・OfferUpの12GB版11件の出品価格の中央値は200ドル（2026年12月31日更新）で、どちらの数字も300ドル未満です。',
          '12GBのVRAM、2,176基のCUDAコア、336GB/sのメモリ帯域を備えます（<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamerの仕様記事</a>）。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">OllamaのGPUドキュメント</a>はRTX 2060を対応カードに挙げており、ドライバー550以降が必要です。<a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollamaの一覧</a>ではQwen3 14Bが9.3GB、Qwen3 8Bが5.2GBで、どちらも収まります。14Bはコンテキストを短めにしてください。当サイトはこのカードをベンチマークしておらず、12GB版について確認できる公表速度も見つかりませんでした。6GB版もあるため出品に12GBとあることを確かめ、中古品は返品期間内に動作確認してください。',
          '<strong>新品ならIntel Arc B570 10GBがおすすめです。</strong>直近で在庫があったのは2026年12月29日のNeweggで290ドル、過去90日の店舗最安値は10月6日の259.99ドルで、1月1日は追跡店舗に在庫がありませんでした（<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>）。10GBなので7B〜8Bモデルを想定してください。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">OllamaのGPUドキュメント</a>はVulkan経由の対応を説明し、<a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cppのSYCLドキュメント</a>はArc Bシリーズを掲載しています。IPEX-LLMで新規に始めるのは避けてください。Intelは<a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">プロジェクトをアーカイブ</a>しており、告知には既知のセキュリティ問題があると記されています。B570は当サイトでは検証していません。',
          '<strong>約357ドル出せるなら、中古RTX 3060 12GBが次の選択肢です。</strong>これは2026年12月23日に確認された、送料込みの米eBay成約232件の中央値です（<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>）。Q4・4KコンテキストでQwen3 14Bが31〜35 tok/s、Qwen3 8Bが55〜61 tok/sです（<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>、<a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>）。これは各サイトの測定で、当サイトのものではありません。コンテキストが長いほど遅くなります。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.sofmap.com/search_result.aspx?keyword=RTX+2060+12GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: '中古のRTX 2060 12GBをソフマップで確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでArc B570 10GBの価格を確認する',
          },
          {
            url: 'https://www.sofmap.com/search_result.aspx?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'ソフマップで中古RTX 3060 12GBの価格を確認する',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでRX 6700 XTの価格を確認する',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでArc B580 12GBの価格を確認する',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB・RTX 3060・Arc B570・RX 6700 XT・Arc B580の比較',
        content: [
          '<strong>この中で平均が300ドルを下回る12GBカードは、中古RTX 2060 12GBです。</strong>価格の基準はそれぞれ異なります。<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>の成約価格（2026年12月23日、送料込み）、<a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>と<a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">同サイトのRX 6700 XTページ</a>の出品平均（2027年1月1日）、<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>の店舗価格（2026年12月29日）です。',
          '中古のGTX 1080 Ti 11GBは2027年1月1日の出品平均が207ドルとさらに安価ですが（<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>）、メモリが1GB少なく、旧世代のPascalカードのため、当サイトのおすすめはRTX 2060 12GBのままです。新品のArc B580 12GBは1月1日のMicro Centerで380ドルからで、12月28日にはごく一部の1〜2店舗で299.99ドルでした（<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>）。',
        ],
        columns: ['GPU', 'VRAM', '米国価格と基準', 'ソフト', '評価'],
        rows: [
          { GPU: 'RTX 2060 12GB（中古）', VRAM: '12 GB', '米国価格と基準': '291ドル出品平均 1/1', 'ソフト': 'CUDA', '評価': '300ドル以下の一番' },
          { GPU: 'Arc B570（新品）', VRAM: '10 GB', '米国価格と基準': '290ドル店舗 12/29', 'ソフト': 'Vulkan / SYCL', '評価': '新品の選択' },
          { GPU: 'RTX 3060（中古）', VRAM: '12 GB', '米国価格と基準': '357ドル成約中央値 12/23', 'ソフト': 'CUDA', '評価': 'ワンランク上' },
          { GPU: 'RX 6700 XT（中古）', VRAM: '12 GB', '米国価格と基準': '396ドル出品平均 1/1', 'ソフト': 'Vulkan要確認', '評価': '300ドル超' },
          { GPU: 'Arc B580（中古）', VRAM: '12 GB', '米国価格と基準': '402ドル成約中央値 12/23', 'ソフト': 'Vulkan / SYCL', '評価': '300ドル超' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: '10GBと12GBに収まるモデル',
        columns: ['モデル規模', '12GBカード', '10GBカード'],
        rows: [
          {
            モデル規模: '7B〜8B（Q4）',
            '12GBカード': '🟢 収まる',
            '10GBカード': '🟢 収まる',
          },
          {
            モデル規模: '14B（Q4）',
            '12GBカード': '🟢 収まる',
            '10GBカード': '🟡 かなり窮屈',
          },
          {
            モデル規模: '20B以上',
            '12GBカード': '🟡 収まらないことが多い',
            '10GBカード': '🔴 ほぼ収まらない',
          },
          {
            モデル規模: '70B',
            '12GBカード': '🔴 不可',
            '10GBカード': '🔴 不可',
          },
        ],
        content: [
          '以下は容量の目安で、テスト結果ではありません。<a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollamaライブラリ</a>ではQwen3 8Bが5.2GB、14Bが9.3GBで、コンテキストと処理用の領域が別に必要です。Q4の70Bモデルは約40GB必要で、これらのカード1枚では収まりません。',
          '日本語で使う場合、Qwen3は日本語を含む119の言語と方言に対応しています（<a href="https://qwenlm.github.io/blog/qwen3/" class="text-primary hover:underline">Qwen公式ブログ</a>）。',
        ],
      },
      faq: {
        id: 'faq',
        title: '300ドル以下のローカルLLM向けGPUのよくある質問',
        faqs: [
          {
            q: '300ドル以下のローカルLLM向けで一番のGPUは？',
            a: '約291ドルの中古RTX 2060 12GBです。12GBのVRAMとCUDAを両立します。価格は2027年1月1日の米eBay出品15件の平均（ResalePrices）で、中央値は300ドルでした。',
          },
          {
            q: '中古RTX 3060 12GBは300ドル以下で買えますか？',
            a: '少し高くなります。2026年12月23日確認の米eBay成約232件（送料込み）の中央値は357ドルです（Can I Run Local）。予算300ドルならRTX 2060 12GBを選びましょう。',
          },
          {
            q: 'RTX 2060 12GBとRTX 3060 12GBのどちらがよい？',
            a: '約357ドル出せるならRTX 3060です。メモリ帯域が広く（360対336GB/s、Hardware CornerとPC Gamerによる）、LLMの公表速度もあります。300ドル前後に抑えるならRTX 2060 12GBです。片方の価格は出品平均、もう片方は成約中央値です。',
          },
          {
            q: 'ローカルLLMにはRTX 3060とRX 6700 XTのどちら？',
            a: 'RTX 3060です。どちらも12GBで、OllamaはRTX 3060をCUDAでサポートします。RX 6700 XTは2027年1月1日の出品平均が396ドル（ResalePrices）で、300ドルの予算にも収まりません。',
          },
          {
            q: '12GB未満の版を買ってもよいですか？',
            a: 'おすすめしません。RTX 2060や3060は12GB版を選んでください。メモリが少ないとモデルとコンテキストの余裕が大きく減ります。支払い前に出品の容量を確認してください。',
          },
          {
            q: '300ドル以下のGPUで70Bモデルは動きますか？',
            a: 'カード上だけでは動きません。Q4の70Bモデルは約40GB必要です。10GBや12GBのカードでは大部分をシステムRAMに回すことになり、大幅に遅くなります。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[500ドル以下のローカルLLM向けGPU](/ja/local-llms/best-gpu-for-llm-inference-under-500)：1位は中古RTX 3060 12GB、2位はArc B580（編集上の順位）',
          '[600ドル前後ならどのGPU？](/ja/prompt-bites/best-gpu-under-600-local-llm)：RTX 4060 Ti 16GBは600ドル近くで見つかる場合のみ（編集上の判断）',
          '[RTX 3060 12GB向けのOllamaモデル](/ja/prompt-bites/best-ollama-models-rtx-3060-12gb)：カードを手に入れたら試すモデル',
          '[ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm)：ほかの予算の選択肢',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: '300美元内本地LLM显卡首选RTX 2060 12GB，进阶选RTX 3060（2027年）',
    seoTitle: '300美元内本地LLM显卡首选：RTX 2060 12GB',
    metaDescription: '300美元以内跑本地LLM，首选二手RTX 2060 12GB，均价约291美元，配12GB显存和CUDA。进阶可选约357美元的二手RTX 3060 12GB，Qwen3 14B达31–35 tok/s。附价格来源。',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: '为本地LLM推理选择第一张显卡的预算型买家',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**300美元以内跑本地LLM的最佳显卡是约291美元的二手RTX 2060 12GB：12GB显存加CUDA，足以运行Q4的Qwen3 14B。买新卡就选Intel Arc B570 10GB，最近一次有货价为290美元。** 我们按价格、显存和CUDA支持排序。二手价为2027年1月1日15条美国eBay挂牌的均价，中位数300美元（[ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)）。新卡价来自2026年12月29日的Newegg；1月1日[vga.live](https://vga.live/gpus/arc-b570)跟踪的商家均无货。如果能花约357美元，二手RTX 3060 12GB在Q4、4K上下文下运行Qwen3 14B为31–35 tok/s，Qwen3 8B为55–61 tok/s（数据来自[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/)、[ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)，并非本站测试）。',
    toc: [
      { label: '300美元内首选', anchor: '#best-pick' },
      { label: '价格与显卡对比', anchor: '#comparison' },
      { label: '能装下的模型', anchor: '#model-guide' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    intro: '本页价格均为美元，且为美国市场价。每个价格都标明是成交价、零售价还是挂牌均价，并附日期；口径不同，比较时请注意。',
    quickAnswerTop: {
      zh: {
        question: '300美元以内跑本地LLM最好的显卡是哪款？',
        answer: '300美元以内跑本地LLM的最佳显卡是约291美元的二手RTX 2060 12GB（2027年1月1日15条美国eBay挂牌均价），配12GB显存和CUDA。买新卡就选Intel Arc B570 10GB，2026年12月29日有货价为290美元。',
        bullets: [
          '二手RTX 2060 12GB：300美元内首选，约291美元',
          '全新Arc B570 10GB：12月29日Newegg 290美元；1月1日跟踪商家缺货',
          '进阶：二手RTX 3060 12GB，中位数357美元，Qwen3 14B达31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '300美元内首选：二手RTX 2060 12GB，约291美元（2027年1月1日挂牌）',
          '新卡选择：Arc B570 10GB，最近有货价290美元',
          '进阶：二手RTX 3060 12GB，中位数357美元，公开数据Qwen3 14B为31–35 tok/s',
          '12GB装得下Qwen3 14B的下载文件（9.3GB）；这些卡都装不下70B模型',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '300美元以内跑本地LLM的最佳显卡是二手RTX 2060 12GB（约291美元）：12GB显存加CUDA，足以运行Q4的Qwen3 14B。' },
          { type: 'plain-terms', text: '不到300美元就能买到12GB显存的二手显卡，装得下中等规模的本地AI模型。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '300美元内首选：二手RTX 2060 12GB',
        content: [
          '<strong>300美元以内的本地LLM显卡，我们首选二手RTX 2060 12GB。</strong><a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>显示，2027年1月1日15条美国eBay挂牌均价291美元、中位数300美元，合理挂牌区间290–310美元，个别挂牌低至260美元。这些是挂牌价，请核对含运费和税费的总价。另一家价格追踪网站 <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a> 显示，Facebook Marketplace、eBay 和 OfferUp 上 11 条 12GB 版挂牌的要价中位数为 200 美元（2026 年 12 月 31 日更新），两个数字都低于 300 美元。',
          '它提供12GB显存、2,176个CUDA核心和336GB/s显存带宽（<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer的规格报道</a>）。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama的GPU文档</a>将RTX 2060列为支持型号，需550或更新的驱动。<a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama列出</a>Qwen3 14B为9.3GB、Qwen3 8B为5.2GB，两者都放得下；运行14B时请缩短上下文。我们没有对这张卡做基准测试，也没有找到可核实的12GB版公开速度数据。请确认商品标明12GB（另有6GB版本），二手卡请在退货期内测试。',
          '<strong>买新卡，我们首选Intel Arc B570 10GB。</strong>最近一次有货是2026年12月29日Newegg的290美元；90天内最低商家价为10月6日的259.99美元，1月1日跟踪商家均无货（<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>）。10GB显存建议运行7B–8B模型。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama的GPU文档</a>说明可通过Vulkan支持，<a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp的SYCL文档</a>列出了Arc B系列。不要用IPEX-LLM搭建新环境：Intel已<a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">归档该项目</a>，归档说明指出存在已知安全问题。我们没有测试过B570。',
          '<strong>如果能花约357美元，二手RTX 3060 12GB是进阶选择。</strong>这是2026年12月23日核查的232笔美国eBay成交（含运费）中位数（<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>）。在Q4、4K上下文下，它运行Qwen3 14B为31–35 tok/s，Qwen3 8B为55–61 tok/s（<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>、<a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>）。这些是它们的测量结果，不是本站的；上下文越长速度越慢。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.goofish.com/search?q=RTX%202060%2012GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: '在闲鱼查看二手RTX 2060 12GB',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: '在Amazon查看Arc B570 10GB价格',
          },
          {
            url: 'https://www.goofish.com/search?q=RTX%203060%2012GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: '在闲鱼查看二手RTX 3060 12GB价格',
          },
          {
            url: 'https://www.amazon.com/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: '在Amazon查看RX 6700 XT价格',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: '在Amazon查看Arc B580 12GB价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB、RTX 3060、Arc B570、RX 6700 XT与Arc B580对比',
        content: [
          '<strong>这几张卡中，均价低于300美元的12GB显卡是二手RTX 2060 12GB。</strong>价格口径不同：<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>的成交价（2026年12月23日，含运费）、<a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>及其<a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">RX 6700 XT页面</a>的挂牌均价（2027年1月1日），以及<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>的商家价（2026年12月29日）。',
          '二手 GTX 1080 Ti 11GB 更便宜，2027 年 1 月 1 日挂牌均价为 207 美元（<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>），但显存少 1GB，且是较老的 Pascal 架构，因此我们的首选仍是 RTX 2060 12GB。全新 Arc B580 12GB 在 1 月 1 日 Micro Center 的起价为 380 美元；12 月 28 日个别一两家门店曾以 299.99 美元出售（<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>）。',
        ],
        columns: ['显卡', '显存', '美国价格与口径', '软件', '我们的看法'],
        rows: [
          { '显卡': 'RTX 2060 12GB（二手）', '显存': '12 GB', '美国价格与口径': '291美元挂牌均价 1/1', '软件': 'CUDA', '我们的看法': '300美元内首选' },
          { '显卡': 'Arc B570（全新）', '显存': '10 GB', '美国价格与口径': '290美元商家价 12/29', '软件': 'Vulkan / SYCL', '我们的看法': '新卡选择' },
          { '显卡': 'RTX 3060（二手）', '显存': '12 GB', '美国价格与口径': '357美元成交中位数 12/23', '软件': 'CUDA', '我们的看法': '进阶选择' },
          { '显卡': 'RX 6700 XT（二手）', '显存': '12 GB', '美国价格与口径': '396美元挂牌均价 1/1', '软件': '需确认Vulkan', '我们的看法': '超过300美元' },
          { '显卡': 'Arc B580（二手）', '显存': '12 GB', '美国价格与口径': '402美元成交中位数 12/23', '软件': 'Vulkan / SYCL', '我们的看法': '超过300美元' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: '10GB和12GB能装下的模型',
        columns: ['模型规模', '12GB显卡', '10GB显卡'],
        rows: [
          {
            模型规模: '7B–8B（Q4）',
            '12GB显卡': '🟢 装得下',
            '10GB显卡': '🟢 装得下',
          },
          {
            模型规模: '14B（Q4）',
            '12GB显卡': '🟢 装得下',
            '10GB显卡': '🟡 非常吃紧',
          },
          {
            模型规模: '20B及以上',
            '12GB显卡': '🟡 常常装不下',
            '10GB显卡': '🔴 多数装不下',
          },
          {
            模型规模: '70B',
            '12GB显卡': '🔴 不行',
            '10GB显卡': '🔴 不行',
          },
        ],
        content: [
          '以下为容量估算，并非测试结果。<a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama模型库</a>列出Qwen3 8B为5.2GB、14B为9.3GB；上下文和运行开销还需要额外显存。Q4的70B模型约需40GB，远超其中任何一张卡。',
        ],
      },
      faq: {
        id: 'faq',
        title: '300美元以内本地LLM显卡常见问题',
        faqs: [
          {
            q: '300美元以内跑本地LLM的最佳显卡是哪款？',
            a: '约291美元的二手RTX 2060 12GB。它兼具12GB显存和CUDA。价格为2027年1月1日15条美国eBay挂牌均价（ResalePrices），中位数为300美元。',
          },
          {
            q: '二手RTX 3060 12GB能在300美元以内买到吗？',
            a: '会略高一些：2026年12月23日核查的232笔美国eBay成交（含运费）中位数为357美元（Can I Run Local）。预算300美元就选RTX 2060 12GB。',
          },
          {
            q: 'RTX 2060 12GB和RTX 3060 12GB怎么选？',
            a: '能花约357美元就选RTX 3060：显存带宽更高（360对336GB/s，据Hardware Corner和PC Gamer），且有公开的LLM速度数据。想控制在300美元左右就选RTX 2060 12GB。两个价格一个是挂牌均价，一个是成交中位数。',
          },
          {
            q: '本地LLM选RTX 3060还是RX 6700 XT？',
            a: '选RTX 3060。两者都是12GB，Ollama通过CUDA支持RTX 3060。RX 6700 XT在2027年1月1日的挂牌均价为396美元（ResalePrices），同样超出300美元预算。',
          },
          {
            q: '可以买小于12GB的版本吗？',
            a: '不建议。RTX 2060或3060请买12GB版：显存更小，留给模型和上下文的空间会大幅减少。付款前请在商品页确认容量。',
          },
          {
            q: '300美元以内的显卡能跑70B模型吗？',
            a: '无法完全放在显卡上。Q4的70B模型约需40GB内存。10GB或12GB显卡需要把大部分转到系统内存，速度会慢很多。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[500美元以内本地LLM显卡](/zh/local-llms/best-gpu-for-llm-inference-under-500)：第一为二手RTX 3060 12GB，第二为Arc B580（编辑排序）',
          '[600美元左右该选哪款显卡？](/zh/prompt-bites/best-gpu-under-600-local-llm)：仅当RTX 4060 Ti 16GB接近600美元时才选它（编辑观点）',
          '[适合RTX 3060 12GB的Ollama模型](/zh/prompt-bites/best-ollama-models-rtx-3060-12gb)：拿到显卡后可以运行什么',
          '[本地LLM显卡购买指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm)：其他预算的选择',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Mejor GPU bajo $300 para LLM locales: RTX 2060 12GB o 3060 (2027)',
    seoTitle: 'Mejor GPU bajo $300 para LLM local: RTX 2060 12GB',
    metaDescription: 'Mejor GPU bajo $300 para LLM locales: una RTX 2060 12GB usada, unos $291. Un paso más: RTX 3060 12GB, unos $357, con 31–35 tok/s en Qwen3 14B.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores con presupuesto ajustado que eligen su primera GPU para inferencia de LLM local',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**La mejor GPU por menos de $300 para LLM locales es una RTX 2060 12GB usada por unos $291: 12 GB de VRAM con CUDA, suficiente para Qwen3 14B en Q4. Si compras nueva, elige la Intel Arc B570 10GB, vista en stock por última vez a $290.** Ordenamos por precio, VRAM y soporte CUDA. Precio usado: media de 15 anuncios de eBay EE. UU., mediana $300, el 1 de enero de 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). Precio nuevo: Newegg el 29 de diciembre de 2026; el 1 de enero ninguna tienda seguida por [vga.live](https://vga.live/gpus/arc-b570) la tenía en stock. Por unos $357, una RTX 3060 12GB usada alcanza 31–35 tok/s con Qwen3 14B y 55–61 tok/s con Qwen3 8B en Q4 con contexto 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/); no son pruebas nuestras).',
    toc: [
      { label: 'Nuestra elección bajo $300', anchor: '#best-pick' },
      { label: 'Precios y tarjetas comparados', anchor: '#comparison' },
      { label: 'Modelos que caben', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    intro: 'Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales. Cada precio indica si es venta cerrada, precio de tienda o media de anuncios, con su fecha; son bases distintas y conviene compararlas con cuidado.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor GPU por menos de $300 para LLM locales?',
        answer: 'La mejor GPU por menos de $300 para LLM locales es una RTX 2060 12GB usada por unos $291 (media de 15 anuncios de eBay EE. UU., 1 de enero de 2027): 12 GB de VRAM con CUDA. Si compras nueva, elige la Intel Arc B570 10GB, vista en stock a $290 el 29 de diciembre de 2026.',
        bullets: [
          'RTX 2060 12GB usada: la mejor elección bajo $300, unos $291',
          'Arc B570 10GB nueva: $290 en Newegg el 29 de diciembre; agotada en las tiendas seguidas el 1 de enero',
          'Un paso más: RTX 3060 12GB usada, mediana $357, Qwen3 14B a 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor elección bajo $300: RTX 2060 12GB usada, unos $291 (anuncios del 1 de enero de 2027)',
          'Elección nueva: Arc B570 10GB, $290 en la última comprobación con stock',
          'Un paso más: RTX 3060 12GB usada, mediana $357, con 31–35 tok/s publicados en Qwen3 14B',
          'En 12 GB cabe la descarga de Qwen3 14B (9,3 GB); ninguna de estas tarjetas alberga un modelo 70B',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'La mejor GPU por menos de $300 para LLM locales es una RTX 2060 12GB usada (unos $291): 12 GB de VRAM con CUDA, suficiente para Qwen3 14B en Q4.' },
          { type: 'plain-terms', text: 'Por menos de $300 consigues una tarjeta gráfica usada con 12 GB de memoria, capaz de alojar un modelo de IA local de tamaño medio.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor elección bajo $300: RTX 2060 12GB usada',
        content: [
          '<strong>Nuestra elección como mejor GPU por menos de $300 para LLM locales es una RTX 2060 12GB usada.</strong> <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> mostraba el 1 de enero de 2027, sobre 15 anuncios de eBay EE. UU., una media de $291 y una mediana de $300, con un rango justo de $290–310 y anuncios sueltos desde $260. Son precios de anuncio: revisa el total con envío e impuestos. Un segundo rastreador, <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>, mostraba una mediana de precio pedido de $200 en 11 anuncios de la versión de 12 GB en Facebook Marketplace, eBay y OfferUp (actualización del 31 de diciembre de 2026): ambas cifras están por debajo de $300.',
          'Obtienes 12 GB de VRAM, 2.176 núcleos CUDA y 336 GB/s de ancho de banda (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer sobre las especificaciones</a>). La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentación de GPU de Ollama</a> incluye la RTX 2060 como compatible con el controlador 550 o posterior. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama indica</a> 9,3 GB para Qwen3 14B y 5,2 GB para Qwen3 8B, así que ambos caben; usa un contexto corto con el 14B. No hemos hecho benchmarks de esta tarjeta ni encontramos para la versión de 12 GB una velocidad publicada que pudiéramos verificar. Comprueba que el anuncio diga 12 GB, porque existe una versión de 6 GB, y prueba una tarjeta usada dentro del plazo de devolución.',
          '<strong>Si compras nueva, nuestra elección es la Intel Arc B570 10GB.</strong> Se vio en stock por última vez a $290 en Newegg el 29 de diciembre de 2026; su precio de tienda más bajo en 90 días fue $259,99 el 6 de octubre, y el 1 de enero ninguna tienda seguida la tenía (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). Con 10 GB, planifica modelos 7B–8B. La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentación de GPU de Ollama</a> describe el soporte mediante Vulkan y la <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentación SYCL de llama.cpp</a> incluye la serie Arc B. No empieces una instalación nueva con IPEX-LLM: Intel ha <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archivado el proyecto</a> y su aviso señala problemas de seguridad conocidos. No hemos probado la B570.',
          '<strong>Si puedes gastar unos $357, la RTX 3060 12GB usada es el paso siguiente.</strong> Es la mediana de 232 ventas de eBay EE. UU. con envío, comprobada el 23 de diciembre de 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). Alcanza 31–35 tok/s con Qwen3 14B y 55–61 tok/s con Qwen3 8B en Q4 con contexto 4K (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). Son sus mediciones, no las nuestras; un contexto más largo es más lento.',
        ],
        affiliateLinks: [
          {
            url: 'https://es.wallapop.com/search?keywords=RTX%202060%2012GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'Ver RTX 2060 12GB usadas en Wallapop',
          },
          {
            url: 'https://www.amazon.es/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Consultar el precio de la Arc B570 10GB en Amazon.es',
          },
          {
            url: 'https://es.wallapop.com/search?keywords=RTX%203060%2012GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Consultar RTX 3060 12GB de segunda mano en Wallapop',
          },
          {
            url: 'https://www.amazon.es/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Consultar el precio de la RX 6700 XT en Amazon.es',
          },
          {
            url: 'https://www.amazon.es/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Consultar el precio de la Arc B580 12GB en Amazon.es',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB, RTX 3060, Arc B570, RX 6700 XT y Arc B580',
        content: [
          '<strong>La RTX 2060 12GB usada es aquí la tarjeta de 12 GB cuya media queda por debajo de $300.</strong> Las bases de precio difieren: ventas cerradas de <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23 de diciembre de 2026, con envío), medias de anuncios de <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> y de <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">su página de la RX 6700 XT</a> (1 de enero de 2027) y un precio de tienda de <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29 de diciembre de 2026).',
          'Una GTX 1080 Ti 11GB usada es más barata, con un promedio de anuncios de $207 el 1 de enero de 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), pero tiene 1 GB menos de memoria y es una tarjeta Pascal más antigua, así que nuestra elección sigue siendo la RTX 2060 12GB. La Arc B580 12GB nueva partía de $380 en Micro Center el 1 de enero; una o dos tiendas sueltas la tenían a $299,99 el 28 de diciembre (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', 'Precio EE. UU. y base', 'Software', 'Nuestra opinión'],
        rows: [
          { GPU: 'RTX 2060 12GB (usada)', VRAM: '12 GB', 'Precio EE. UU. y base': '$291 media anuncios, 1/1', Software: 'CUDA', 'Nuestra opinión': 'Elección bajo $300' },
          { GPU: 'Arc B570 (nueva)', VRAM: '10 GB', 'Precio EE. UU. y base': '$290 tienda, 29/12', Software: 'Vulkan / SYCL', 'Nuestra opinión': 'Elección nueva' },
          { GPU: 'RTX 3060 (usada)', VRAM: '12 GB', 'Precio EE. UU. y base': '$357 mediana vendida, 23/12', Software: 'CUDA', 'Nuestra opinión': 'Paso siguiente' },
          { GPU: 'RX 6700 XT (usada)', VRAM: '12 GB', 'Precio EE. UU. y base': '$396 media anuncios, 1/1', Software: 'Revisar Vulkan', 'Nuestra opinión': 'Sobre $300' },
          { GPU: 'Arc B580 (usada)', VRAM: '12 GB', 'Precio EE. UU. y base': '$402 mediana vendida, 23/12', Software: 'Vulkan / SYCL', 'Nuestra opinión': 'Sobre $300' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'Modelos que caben en 10 GB y 12 GB',
        columns: ['Tamaño del modelo', 'Tarjeta de 12 GB', 'Tarjeta de 10 GB'],
        rows: [
          {
            'Tamaño del modelo': '7B–8B (Q4)',
            'Tarjeta de 12 GB': '🟢 Cabe',
            'Tarjeta de 10 GB': '🟢 Cabe',
          },
          {
            'Tamaño del modelo': '14B (Q4)',
            'Tarjeta de 12 GB': '🟢 Cabe',
            'Tarjeta de 10 GB': '🟡 Muy justo',
          },
          {
            'Tamaño del modelo': '20B o más',
            'Tarjeta de 12 GB': '🟡 A menudo no cabe',
            'Tarjeta de 10 GB': '🔴 En general no cabe',
          },
          {
            'Tamaño del modelo': '70B',
            'Tarjeta de 12 GB': '🔴 No',
            'Tarjeta de 10 GB': '🔴 No',
          },
        ],
        content: [
          'Son estimaciones de capacidad, no resultados de pruebas. La <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">biblioteca de Ollama</a> indica 5,2 GB para Qwen3 8B y 9,3 GB para el 14B; el contexto y la sobrecarga necesitan memoria adicional. Un modelo 70B en Q4 necesita unos 40 GB, muy por encima de una de estas tarjetas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre GPU por menos de $300 para LLM locales',
        faqs: [
          {
            q: '¿Cuál es la mejor GPU por menos de $300 para LLM locales?',
            a: 'Una RTX 2060 12GB usada por unos $291. Combina 12 GB de VRAM con CUDA. El precio es la media de 15 anuncios de eBay EE. UU. el 1 de enero de 2027 (ResalePrices); la mediana fue $300.',
          },
          {
            q: '¿La RTX 3060 12GB usada está por debajo de $300?',
            a: 'Cuesta algo más: la mediana fue $357 en 232 ventas de eBay EE. UU. con envío, comprobada el 23 de diciembre de 2026 (Can I Run Local). Con $300, elige la RTX 2060 12GB.',
          },
          {
            q: '¿RTX 2060 12GB o RTX 3060 12GB?',
            a: 'Elige la RTX 3060 si puedes gastar unos $357: tiene más ancho de banda (360 frente a 336 GB/s según Hardware Corner y PC Gamer) y velocidades de LLM publicadas. Elige la RTX 2060 12GB para quedarte cerca de $300. Un precio es media de anuncios y el otro mediana de ventas.',
          },
          {
            q: '¿RTX 3060 o RX 6700 XT para LLM locales?',
            a: 'La RTX 3060. Ambas tienen 12 GB y Ollama soporta la RTX 3060 mediante CUDA. La RX 6700 XT promediaba $396 en anuncios el 1 de enero de 2027 (ResalePrices), así que tampoco entra en un presupuesto de $300.',
          },
          {
            q: '¿Compro la versión con menos de 12 GB?',
            a: 'No. Compra la versión de 12 GB de la RTX 2060 o 3060: menos memoria deja mucho menos espacio para el modelo y su contexto. Confirma la capacidad en el anuncio antes de pagar.',
          },
          {
            q: '¿Puede una GPU de menos de $300 ejecutar un modelo 70B?',
            a: 'No por completo en la tarjeta. Un modelo 70B en Q4 necesita unos 40 GB de memoria. Una tarjeta de 10 o 12 GB tendría que pasar la mayor parte a la RAM, mucho más lenta.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor GPU por menos de $500 para LLM locales](/es/local-llms/best-gpu-for-llm-inference-under-500): primero la RTX 3060 12GB usada, segunda la Arc B580 (editorial)',
          '[¿Qué GPU cerca de $600 para LLM locales?](/es/prompt-bites/best-gpu-under-600-local-llm): una RTX 4060 Ti 16GB solo si la encuentras cerca de $600 (editorial)',
          '[Mejores modelos de Ollama para RTX 3060 12GB](/es/prompt-bites/best-ollama-models-rtx-3060-12gb): qué ejecutar cuando tengas la tarjeta',
          '[Guía de compra de GPU para LLM locales](/es/power-local-llm/best-gpu-buying-guide-local-llm): opciones para otros presupuestos',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Melhor GPU até US$ 300 para LLMs locais: RTX 2060 12GB ou 3060 (2027)',
    seoTitle: 'Melhor GPU até US$ 300 para LLM local: RTX 2060 12GB',
    metaDescription: 'Melhor GPU até US$ 300 para LLMs locais: uma RTX 2060 12GB usada, cerca de US$ 291. Um degrau acima: RTX 3060 12GB, US$ 357, 31–35 tok/s no Qwen3 14B.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores com orçamento limitado escolhendo a primeira GPU para inferência de LLM local',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**A melhor GPU até US$ 300 para LLMs locais é uma RTX 2060 12GB usada por cerca de US$ 291: 12 GB de VRAM com CUDA, suficiente para o Qwen3 14B em Q4. Comprando nova, escolha a Intel Arc B570 10GB, vista em estoque pela última vez a US$ 290.** Ordenamos por preço, VRAM e suporte a CUDA. Preço usado: média de 15 anúncios do eBay dos EUA, mediana US$ 300, em 1º de janeiro de 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). Preço novo: Newegg em 29 de dezembro de 2026; em 1º de janeiro nenhuma loja acompanhada pelo [vga.live](https://vga.live/gpus/arc-b570) a tinha em estoque. Por cerca de US$ 357, uma RTX 3060 12GB usada roda o Qwen3 14B a 31–35 tok/s e o Qwen3 8B a 55–61 tok/s em Q4 com contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/); não são testes nossos).',
    toc: [
      { label: 'Nossa escolha até US$ 300', anchor: '#best-pick' },
      { label: 'Preços e placas comparados', anchor: '#comparison' },
      { label: 'Modelos que cabem', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    intro: 'Preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação. Cada valor é identificado como venda concluída, preço de loja ou média de anúncios, com a data; são bases diferentes, compare com cuidado.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor GPU abaixo de US$ 300 para LLMs locais?',
        answer: 'A melhor GPU até US$ 300 para LLMs locais é uma RTX 2060 12GB usada por cerca de US$ 291 (média de 15 anúncios do eBay dos EUA, 1º de janeiro de 2027): 12 GB de VRAM com CUDA. Comprando nova, escolha a Intel Arc B570 10GB, vista em estoque a US$ 290 em 29 de dezembro de 2026.',
        bullets: [
          'RTX 2060 12GB usada: melhor escolha até US$ 300, cerca de US$ 291',
          'Arc B570 10GB nova: US$ 290 na Newegg em 29 de dezembro; esgotada nas lojas acompanhadas em 1º de janeiro',
          'Um degrau acima: RTX 3060 12GB usada, mediana US$ 357, Qwen3 14B a 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor escolha até US$ 300: RTX 2060 12GB usada, cerca de US$ 291 (anúncios de 1º de janeiro de 2027)',
          'Escolha nova: Arc B570 10GB, US$ 290 na última verificação com estoque',
          'Um degrau acima: RTX 3060 12GB usada, mediana US$ 357, com 31–35 tok/s publicados no Qwen3 14B',
          '12 GB comportam o download do Qwen3 14B (9,3 GB); nenhuma dessas placas comporta um modelo 70B',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'A melhor GPU até US$ 300 para LLMs locais é uma RTX 2060 12GB usada (cerca de US$ 291): 12 GB de VRAM com CUDA, suficiente para o Qwen3 14B em Q4.' },
          { type: 'plain-terms', text: 'Com menos de US$ 300 você consegue uma placa de vídeo usada com 12 GB de memória, capaz de abrigar um modelo de IA local de porte médio.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor escolha até US$ 300: RTX 2060 12GB usada',
        content: [
          '<strong>Nossa escolha de melhor GPU até US$ 300 para LLMs locais é uma RTX 2060 12GB usada.</strong> O <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> mostrava em 1º de janeiro de 2027, em 15 anúncios do eBay dos EUA, média de US$ 291 e mediana de US$ 300, com faixa justa de US$ 290–310 e anúncios isolados a partir de US$ 260. São preços de anúncio: confira o total com frete e impostos. Um segundo rastreador, <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>, mostrava mediana de preço pedido de US$ 200 em 11 anúncios da versão de 12 GB no Facebook Marketplace, eBay e OfferUp (atualização de 31 de dezembro de 2026): os dois valores ficam abaixo de US$ 300.',
          'Você leva 12 GB de VRAM, 2.176 núcleos CUDA e 336 GB/s de largura de banda (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer sobre as especificações</a>). A <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentação de GPU do Ollama</a> lista a RTX 2060 como compatível com driver 550 ou mais recente. O <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama informa</a> 9,3 GB para o Qwen3 14B e 5,2 GB para o Qwen3 8B, então ambos cabem; use contexto curto com o 14B. Não fizemos benchmark desta placa nem achamos para a versão de 12 GB uma velocidade publicada que pudéssemos verificar. Confira se o anúncio diz 12 GB, pois há uma versão de 6 GB, e teste a placa usada dentro do prazo de devolução.',
          '<strong>Comprando nova, nossa escolha é a Intel Arc B570 10GB.</strong> Ela foi vista em estoque pela última vez a US$ 290 na Newegg em 29 de dezembro de 2026; o menor preço de loja em 90 dias foi US$ 259,99 em 6 de outubro, e em 1º de janeiro nenhuma loja acompanhada a tinha (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). Com 10 GB, planeje modelos 7B–8B. A <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentação de GPU do Ollama</a> descreve suporte via Vulkan e a <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentação SYCL do llama.cpp</a> lista a série Arc B. Não comece uma instalação nova com IPEX-LLM: a Intel <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">arquivou o projeto</a> e o aviso cita problemas de segurança conhecidos. Não testamos a B570.',
          '<strong>Se você pode gastar cerca de US$ 357, a RTX 3060 12GB usada é o degrau seguinte.</strong> É a mediana de 232 vendas do eBay dos EUA com frete, verificada em 23 de dezembro de 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). Ela roda o Qwen3 14B a 31–35 tok/s e o Qwen3 8B a 55–61 tok/s em Q4 com contexto de 4K (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). São medições deles, não nossas; contexto maior é mais lento.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.mercadolivre.com.br/c/eletronicos/computacao/placas-de-video?q=RTX+2060+12GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'Ver RTX 2060 12GB usadas no Mercado Livre',
          },
          {
            url: 'https://www.amazon.com.br/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Confira o preço da Arc B570 10GB na Amazon.com.br',
          },
          {
            url: 'https://www.mercadolivre.com.br/c/eletronicos/computacao/placas-de-video?q=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Confira a RTX 3060 12GB usada no Mercado Livre',
          },
          {
            url: 'https://www.amazon.com.br/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Confira o preço da RX 6700 XT na Amazon.com.br',
          },
          {
            url: 'https://www.amazon.com.br/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Confira o preço da Arc B580 12GB na Amazon.com.br',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB, RTX 3060, Arc B570, RX 6700 XT e Arc B580',
        content: [
          '<strong>A RTX 2060 12GB usada é aqui a placa de 12 GB cuja média fica abaixo de US$ 300.</strong> As bases de preço diferem: vendas concluídas do <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23 de dezembro de 2026, com frete), médias de anúncios do <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> e da <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">página dele sobre a RX 6700 XT</a> (1º de janeiro de 2027) e preço de loja do <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29 de dezembro de 2026).',
          'Uma GTX 1080 Ti 11GB usada é mais barata, com média de anúncios de US$ 207 em 1º de janeiro de 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), mas tem 1 GB a menos de memória e é uma placa Pascal mais antiga, por isso nossa escolha continua sendo a RTX 2060 12GB. A Arc B580 12GB nova partia de US$ 380 na Micro Center em 1º de janeiro; uma ou duas lojas isoladas a tinham por US$ 299,99 em 28 de dezembro (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', 'Preço nos EUA e base', 'Software', 'Nossa visão'],
        rows: [
          { GPU: 'RTX 2060 12GB (usada)', VRAM: '12 GB', 'Preço nos EUA e base': 'US$ 291 média anúncios, 1/1', Software: 'CUDA', 'Nossa visão': 'Escolha até US$ 300' },
          { GPU: 'Arc B570 (nova)', VRAM: '10 GB', 'Preço nos EUA e base': 'US$ 290 loja, 29/12', Software: 'Vulkan / SYCL', 'Nossa visão': 'Escolha nova' },
          { GPU: 'RTX 3060 (usada)', VRAM: '12 GB', 'Preço nos EUA e base': 'US$ 357 mediana vendida, 23/12', Software: 'CUDA', 'Nossa visão': 'Degrau acima' },
          { GPU: 'RX 6700 XT (usada)', VRAM: '12 GB', 'Preço nos EUA e base': 'US$ 396 média anúncios, 1/1', Software: 'Conferir Vulkan', 'Nossa visão': 'Acima de US$ 300' },
          { GPU: 'Arc B580 (usada)', VRAM: '12 GB', 'Preço nos EUA e base': 'US$ 402 mediana vendida, 23/12', Software: 'Vulkan / SYCL', 'Nossa visão': 'Acima de US$ 300' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'Modelos que cabem em 10 GB e 12 GB',
        columns: ['Tamanho do modelo', 'Placa de 12 GB', 'Placa de 10 GB'],
        rows: [
          {
            'Tamanho do modelo': '7B–8B (Q4)',
            'Placa de 12 GB': '🟢 Cabe',
            'Placa de 10 GB': '🟢 Cabe',
          },
          {
            'Tamanho do modelo': '14B (Q4)',
            'Placa de 12 GB': '🟢 Cabe',
            'Placa de 10 GB': '🟡 Muito apertado',
          },
          {
            'Tamanho do modelo': '20B ou mais',
            'Placa de 12 GB': '🟡 Muitas vezes não cabe',
            'Placa de 10 GB': '🔴 Em geral não cabe',
          },
          {
            'Tamanho do modelo': '70B',
            'Placa de 12 GB': '🔴 Não',
            'Placa de 10 GB': '🔴 Não',
          },
        ],
        content: [
          'São estimativas de capacidade, não resultados de teste. A <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">biblioteca do Ollama</a> informa 5,2 GB para o Qwen3 8B e 9,3 GB para o 14B; contexto e sobrecarga exigem memória extra. Um modelo 70B em Q4 precisa de cerca de 40 GB, muito além de uma dessas placas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre GPUs até US$ 300 para LLMs locais',
        faqs: [
          {
            q: 'Qual é a melhor GPU até US$ 300 para LLMs locais?',
            a: 'Uma RTX 2060 12GB usada por cerca de US$ 291. Ela reúne 12 GB de VRAM e CUDA. O preço é a média de 15 anúncios do eBay dos EUA em 1º de janeiro de 2027 (ResalePrices); a mediana foi US$ 300.',
          },
          {
            q: 'A RTX 3060 12GB usada custa menos de US$ 300?',
            a: 'Custa um pouco mais: a mediana foi US$ 357 em 232 vendas do eBay dos EUA com frete, verificada em 23 de dezembro de 2026 (Can I Run Local). Com US$ 300, escolha a RTX 2060 12GB.',
          },
          {
            q: 'RTX 2060 12GB ou RTX 3060 12GB?',
            a: 'Escolha a RTX 3060 se puder gastar cerca de US$ 357: mais largura de banda (360 contra 336 GB/s segundo Hardware Corner e PC Gamer) e velocidades de LLM publicadas. Escolha a RTX 2060 12GB para ficar perto de US$ 300. Um preço é média de anúncios e o outro mediana de vendas.',
          },
          {
            q: 'RTX 3060 ou RX 6700 XT para LLMs locais?',
            a: 'A RTX 3060. Ambas têm 12 GB e o Ollama suporta a RTX 3060 via CUDA. A RX 6700 XT tinha média de anúncios de US$ 396 em 1º de janeiro de 2027 (ResalePrices), então também não cabe em um orçamento de US$ 300.',
          },
          {
            q: 'Devo comprar a versão com menos de 12 GB?',
            a: 'Não. Compre a versão de 12 GB da RTX 2060 ou 3060: menos memória deixa muito menos espaço para o modelo e o contexto. Confirme a capacidade no anúncio antes de pagar.',
          },
          {
            q: 'Uma GPU de até US$ 300 roda um modelo 70B?',
            a: 'Não totalmente na placa. Um modelo 70B em Q4 precisa de cerca de 40 GB de memória. Uma placa de 10 ou 12 GB teria de levar a maior parte para a RAM, bem mais lenta.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor GPU abaixo de US$ 500 para LLMs locais](/pt/local-llms/best-gpu-for-llm-inference-under-500): RTX 3060 12GB usada em primeiro, Arc B580 em segundo (editorial)',
          '[Qual GPU perto de US$ 600 para LLMs locais?](/pt/prompt-bites/best-gpu-under-600-local-llm): uma RTX 4060 Ti 16GB só se você a encontrar perto de US$ 600 (editorial)',
          '[Melhores modelos do Ollama para RTX 3060 12GB](/pt/prompt-bites/best-ollama-models-rtx-3060-12gb): o que rodar depois de ter a placa',
          '[Guia de compra de GPU para LLMs locais](/pt/power-local-llm/best-gpu-buying-guide-local-llm): opções para outros orçamentos',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'أفضل بطاقة رسوميات تحت 300 دولار للنماذج المحلية: RTX 2060 12GB أم 3060 (2027)',
    seoTitle: 'أفضل بطاقة رسوميات تحت 300$ للنماذج المحلية: RTX 2060',
    metaDescription: 'أفضل بطاقة رسوميات تحت 300 دولار للنماذج المحلية: RTX 2060 12GB المستعملة بنحو 291 دولارًا. والدرجة الأعلى: RTX 3060 12GB بنحو 357 دولارًا.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: 'المشترون ذوو الميزانية المحدودة الذين يختارون أول بطاقة رسومات لاستدلال النماذج اللغوية المحلية',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**أفضل بطاقة رسوميات تحت 300 دولار لتشغيل النماذج اللغوية محليًا هي RTX 2060 12GB المستعملة بنحو 291 دولارًا: ذاكرة 12 GB مع CUDA تكفي لتشغيل Qwen3 14B بتكميم Q4. وعند الشراء جديدًا اختر Intel Arc B570 10GB، وآخر سعر متوفر لها 290 دولارًا.** نرتّب البطاقات حسب السعر وحجم الذاكرة ودعم CUDA. سعر المستعمل هو متوسط 15 إعلانًا على eBay الأمريكي، والوسيط 300 دولار، في 1 يناير 2027 ([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). وسعر الجديد من Newegg في 29 ديسمبر 2026؛ وفي 1 يناير لم تكن متوفرة لدى أي متجر يتابعه [vga.live](https://vga.live/gpus/arc-b570). وبنحو 357 دولارًا تحقق RTX 3060 12GB المستعملة 31–35 tok/s مع Qwen3 14B و55–61 tok/s مع Qwen3 8B بتكميم Q4 وسياق 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/)، [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)؛ وليست اختباراتنا).',
    toc: [
      { label: 'اختيارنا تحت 300 دولار', anchor: '#best-pick' },
      { label: 'مقارنة الأسعار والبطاقات', anchor: '#comparison' },
      { label: 'النماذج المناسبة', anchor: '#model-guide' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    intro: 'الأسعار بالدولار الأمريكي للسوق الأمريكية، وقد تختلف في منطقتك بسبب الرسوم والاستيراد. كل سعر موصوف بأنه بيع مكتمل أو سعر متجر أو متوسط إعلانات، مع تاريخه، وهذه أسس مختلفة فقارن بينها بحذر.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل بطاقة رسومات بأقل من 300 دولار للنماذج المحلية؟',
        answer: 'أفضل بطاقة رسوميات تحت 300 دولار للنماذج المحلية هي RTX 2060 12GB المستعملة بنحو 291 دولارًا (متوسط 15 إعلانًا على eBay الأمريكي، 1 يناير 2027): ذاكرة 12 GB مع CUDA. وعند الشراء جديدًا اختر Intel Arc B570 10GB، وكانت متوفرة بسعر 290 دولارًا في 29 ديسمبر 2026.',
        bullets: [
          'RTX 2060 12GB المستعملة: أفضل اختيار تحت 300 دولار، بنحو 291 دولارًا',
          'Arc B570 10GB الجديدة: 290 دولارًا لدى Newegg في 29 ديسمبر؛ غير متوفرة لدى المتاجر المتابَعة في 1 يناير',
          'الدرجة الأعلى: RTX 3060 12GB المستعملة، وسيط 357 دولارًا، وQwen3 14B بسرعة 31–35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أفضل اختيار تحت 300 دولار: RTX 2060 12GB المستعملة بنحو 291 دولارًا (إعلانات 1 يناير 2027)',
          'اختيار الجديد: Arc B570 10GB، بسعر 290 دولارًا في آخر توفر',
          'الدرجة الأعلى: RTX 3060 12GB المستعملة، وسيط 357 دولارًا، بسرعات منشورة 31–35 tok/s مع Qwen3 14B',
          'تتسع 12 GB لملف Qwen3 14B (9.3 GB)، ولا تتسع أي من هذه البطاقات لنموذج 70B',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'أفضل بطاقة رسوميات تحت 300 دولار للنماذج المحلية هي RTX 2060 12GB المستعملة (نحو 291 دولارًا): ذاكرة 12 GB مع CUDA تكفي لـ Qwen3 14B بتكميم Q4.' },
          { type: 'plain-terms', text: 'بأقل من 300 دولار تحصل على بطاقة رسوميات مستعملة بذاكرة 12 GB تستوعب نموذج ذكاء اصطناعي محليًا متوسط الحجم.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل اختيار تحت 300 دولار: RTX 2060 12GB المستعملة',
        content: [
          '<strong>اختيارنا لأفضل بطاقة تحت 300 دولار للنماذج المحلية هو RTX 2060 12GB المستعملة.</strong> أظهر <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> في 1 يناير 2027 متوسطًا قدره 291 دولارًا ووسيطًا قدره 300 دولار عبر 15 إعلانًا على eBay الأمريكي، بنطاق عرض عادل 290–310 دولارات وإعلانات فردية تبدأ من 260 دولارًا. هذه أسعار إعلانات، فتحقق من الإجمالي مع الشحن والضرائب. أظهر متتبّع ثانٍ، <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>، أن وسيط السعر المطلوب في 11 إعلانًا لنسخة 12 جيجابايت على Facebook Marketplace وeBay وOfferUp هو 200 دولار (تحديث 31 ديسمبر 2026)، فالرقمان كلاهما أقل من 300 دولار.',
          'تحصل على 12 GB من VRAM و2,176 نواة CUDA وعرض نطاق 336 GB/s (<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">تقرير PC Gamer عن المواصفات</a>). وتدرج <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">وثائق GPU في Ollama</a> البطاقة RTX 2060 ضمن المدعومة مع تعريف 550 أو أحدث. ويذكر <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama</a> حجم 9.3 GB لـ Qwen3 14B و5.2 GB لـ Qwen3 8B، فكلاهما يتسع؛ أبقِ السياق قصيرًا مع 14B. لم نُجرِ اختبارًا معياريًا لهذه البطاقة ولم نجد سرعة منشورة لنسخة 12 GB يمكننا التحقق منها. تأكد أن الإعلان يذكر 12 GB لوجود نسخة 6 GB، واختبر البطاقة المستعملة ضمن مهلة الإرجاع.',
          '<strong>عند الشراء جديدًا، اختيارنا هو Intel Arc B570 10GB.</strong> كان آخر توفر لها بسعر 290 دولارًا لدى Newegg في 29 ديسمبر 2026، وأدنى سعر متجر خلال 90 يومًا 259.99 دولارًا في 6 أكتوبر، ولم تكن متوفرة لدى أي متجر متابَع في 1 يناير (<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). مع 10 GB خطط لنماذج 7B–8B. وتصف <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">وثائق GPU في Ollama</a> الدعم عبر Vulkan، وتذكر <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">وثائق SYCL في llama.cpp</a> سلسلة Arc B. لا تبدأ إعدادًا جديدًا باستخدام IPEX-LLM فقد <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">أرشفت Intel المشروع</a> ويشير إشعارها إلى مشكلات أمنية معروفة. لم نختبر B570.',
          '<strong>إذا أمكنك دفع نحو 357 دولارًا فإن RTX 3060 12GB المستعملة هي الدرجة التالية.</strong> هذا وسيط 232 عملية بيع على eBay الأمريكي شاملة الشحن، تم التحقق منه في 23 ديسمبر 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). وتحقق 31–35 tok/s مع Qwen3 14B و55–61 tok/s مع Qwen3 8B بتكميم Q4 وسياق 4K (<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>، <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). هذه قياساتهم وليست قياساتنا، والسياق الأطول أبطأ.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+2060+12GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'تحقق من أسعار RTX 2060 12GB المستعملة على eBay',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'تحقق من سعر Arc B570 10GB على أمازون',
          },
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'تحقق من أسعار RTX 3060 12GB المستعملة على eBay',
          },
          {
            url: 'https://www.amazon.com/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'تحقق من سعر RX 6700 XT على أمازون',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'تحقق من سعر Arc B580 12GB على أمازون',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'مقارنة RTX 2060 12GB وRTX 3060 وArc B570 وRX 6700 XT وArc B580',
        content: [
          '<strong>RTX 2060 12GB المستعملة هي هنا بطاقة 12 GB التي يقل متوسطها عن 300 دولار.</strong> أسس الأسعار مختلفة: مبيعات مكتملة من <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a> (23 ديسمبر 2026، شاملة الشحن)، ومتوسطات إعلانات من <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a> و<a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">صفحته عن RX 6700 XT</a> (1 يناير 2027)، وسعر متجر من <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> (29 ديسمبر 2026).',
          'بطاقة GTX 1080 Ti 11GB المستعملة أرخص، بمتوسط إعلانات 207 دولارات في 1 يناير 2027 (<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>)، لكن ذاكرتها أقل بمقدار 1 جيجابايت وهي من جيل Pascal الأقدم، لذلك يبقى اختيارنا RTX 2060 12GB. أما Arc B580 12GB الجديدة فبدأ سعرها من 380 دولارًا في Micro Center في 1 يناير، وعرضها متجر أو متجران منفردان بسعر 299.99 دولارًا في 28 ديسمبر (<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['البطاقة', 'VRAM', 'السعر الأمريكي وأساسه', 'البرمجيات', 'رأينا'],
        rows: [
          { 'البطاقة': 'RTX 2060 12GB (مستعملة)', VRAM: '12 GB', 'السعر الأمريكي وأساسه': '291$ متوسط إعلانات 1/1', 'البرمجيات': 'CUDA', 'رأينا': 'اختيار تحت 300$' },
          { 'البطاقة': 'Arc B570 (جديدة)', VRAM: '10 GB', 'السعر الأمريكي وأساسه': '290$ متجر 29/12', 'البرمجيات': 'Vulkan / SYCL', 'رأينا': 'اختيار الجديد' },
          { 'البطاقة': 'RTX 3060 (مستعملة)', VRAM: '12 GB', 'السعر الأمريكي وأساسه': '357$ وسيط مبيعات 23/12', 'البرمجيات': 'CUDA', 'رأينا': 'الدرجة التالية' },
          { 'البطاقة': 'RX 6700 XT (مستعملة)', VRAM: '12 GB', 'السعر الأمريكي وأساسه': '396$ متوسط إعلانات 1/1', 'البرمجيات': 'تحقق من Vulkan', 'رأينا': 'فوق 300$' },
          { 'البطاقة': 'Arc B580 (مستعملة)', VRAM: '12 GB', 'السعر الأمريكي وأساسه': '402$ وسيط مبيعات 23/12', 'البرمجيات': 'Vulkan / SYCL', 'رأينا': 'فوق 300$' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: 'النماذج التي تتسع لها 10 GB و12 GB',
        columns: ['حجم النموذج', 'بطاقة 12 GB', 'بطاقة 10 GB'],
        rows: [
          {
            'حجم النموذج': '7B–8B بصيغة Q4',
            'بطاقة 12 GB': '🟢 يتسع',
            'بطاقة 10 GB': '🟢 يتسع',
          },
          {
            'حجم النموذج': '14B بصيغة Q4',
            'بطاقة 12 GB': '🟢 يتسع',
            'بطاقة 10 GB': '🟡 ضيق جدًا',
          },
          {
            'حجم النموذج': '20B فأكثر',
            'بطاقة 12 GB': '🟡 لا يتسع غالبًا',
            'بطاقة 10 GB': '🔴 لا يتسع في الغالب',
          },
          {
            'حجم النموذج': '70B',
            'بطاقة 12 GB': '🔴 لا',
            'بطاقة 10 GB': '🔴 لا',
          },
        ],
        content: [
          'هذه تقديرات للسعة وليست نتائج اختبارات. تذكر <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">مكتبة Ollama</a> حجم 5.2 GB لـ Qwen3 8B و9.3 GB لـ 14B، ويحتاج السياق والحمل الإضافي إلى ذاكرة أكثر. ويحتاج نموذج 70B بتكميم Q4 إلى نحو 40 GB، أكثر بكثير من بطاقة واحدة هنا.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة سريعة عن بطاقات تحت 300 دولار للنماذج المحلية',
        faqs: [
          {
            q: 'ما أفضل بطاقة تحت 300 دولار للنماذج المحلية؟',
            a: 'RTX 2060 12GB المستعملة بنحو 291 دولارًا، فهي تجمع 12 GB من VRAM مع CUDA. السعر متوسط 15 إعلانًا على eBay الأمريكي في 1 يناير 2027 (ResalePrices)، والوسيط 300 دولار.',
          },
          {
            q: 'هل RTX 3060 12GB المستعملة بأقل من 300 دولار؟',
            a: 'سعرها أعلى قليلًا: الوسيط 357 دولارًا عبر 232 عملية بيع على eBay الأمريكي شاملة الشحن، تم التحقق منه في 23 ديسمبر 2026 (Can I Run Local). بميزانية 300 دولار اختر RTX 2060 12GB.',
          },
          {
            q: 'RTX 2060 12GB أم RTX 3060 12GB؟',
            a: 'اختر RTX 3060 إن أمكنك دفع نحو 357 دولارًا: عرض نطاق أعلى (360 مقابل 336 GB/s وفق Hardware Corner وPC Gamer) وسرعات منشورة للنماذج. واختر RTX 2060 12GB للبقاء قرب 300 دولار. أحد السعرين متوسط إعلانات والآخر وسيط مبيعات.',
          },
          {
            q: 'RTX 3060 أم RX 6700 XT للنماذج المحلية؟',
            a: 'RTX 3060. لكلتيهما 12 GB، ويدعم Ollama البطاقة RTX 3060 عبر CUDA. بلغ متوسط إعلانات RX 6700 XT 396 دولارًا في 1 يناير 2027 (ResalePrices)، فهي أيضًا خارج ميزانية 300 دولار.',
          },
          {
            q: 'هل أشتري نسخة بأقل من 12 GB؟',
            a: 'لا. اشترِ نسخة 12 GB من RTX 2060 أو 3060، فالذاكرة الأقل تترك مساحة أصغر بكثير للنموذج وسياقه. تأكد من السعة في الإعلان قبل الدفع.',
          },
          {
            q: 'هل تشغّل بطاقة تحت 300 دولار نموذج 70B؟',
            a: 'ليس بالكامل على البطاقة. يحتاج نموذج 70B بتكميم Q4 إلى نحو 40 GB من الذاكرة، وبطاقة 10 أو 12 GB ستنقل معظمه إلى ذاكرة النظام وهي أبطأ بكثير.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل بطاقة تحت 500 دولار للنماذج المحلية](/ar/local-llms/best-gpu-for-llm-inference-under-500): الأولى RTX 3060 12GB المستعملة، ثم Arc B580 (ترتيب تحريري)',
          '[أي بطاقة قرب 600 دولار؟](/ar/prompt-bites/best-gpu-under-600-local-llm): ‏RTX 4060 Ti 16GB فقط إذا وجدتها قرب 600 دولار (رأي تحريري)',
          '[أفضل نماذج Ollama لبطاقة RTX 3060 12GB](/ar/prompt-bites/best-ollama-models-rtx-3060-12gb): ما تشغّله بعد اقتناء البطاقة',
          '[دليل شراء بطاقات الرسومات للنماذج المحلية](/ar/power-local-llm/best-gpu-buying-guide-local-llm): خيارات لميزانيات أخرى',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: '300달러 이하 로컬 LLM GPU 추천: RTX 2060 12GB, 한 단계 위는 RTX 3060 (2027년)',
    seoTitle: '300달러 이하 로컬 LLM GPU: RTX 2060',
    metaDescription: '300달러 이하 로컬 LLM GPU는 중고 RTX 2060 12GB(약 291달러)를 추천합니다. 한 단계 위는 약 357달러 RTX 3060 12GB, Qwen3 14B 31~35 tok/s.',
    publishDate: '2026-05-22',
    dateModified: '2026-11-28',
    originalSource: 'none',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 2060 12 GB', 'RTX 3060 12 GB', 'Intel Arc B570', 'RX 6700 XT', 'Intel Arc B580'],
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM 추론을 위한 첫 GPU를 선택하는 예산 중시 구매자',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm',
    siblingBites: ['best-gpu-under-600-local-llm', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock: '**300달러 이하에서 로컬 LLM에 가장 좋은 GPU는 약 291달러의 중고 RTX 2060 12GB입니다. 12GB VRAM과 CUDA로 Q4 Qwen3 14B를 올릴 수 있습니다. 새 제품이라면 Intel Arc B570 10GB이며, 마지막으로 재고가 확인된 가격은 290달러입니다.** 가격, VRAM, CUDA 지원을 기준으로 골랐습니다. 중고가는 2027년 1월 1일 미국 eBay 판매 글 15건의 평균이며 중앙값은 300달러입니다([ResalePrices](https://resaleprices.com/gpu/nvidia-rtx-2060-12gb)). 신품가는 2026년 12월 29일 Newegg 가격이며, 1월 1일에는 [vga.live](https://vga.live/gpus/arc-b570)가 추적하는 판매점에 재고가 없었습니다. 약 357달러를 쓸 수 있다면 중고 RTX 3060 12GB가 Q4, 4K 컨텍스트에서 Qwen3 14B 31~35 tok/s, Qwen3 8B 55~61 tok/s를 냅니다([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) 측정치이며 저희 테스트가 아닙니다).',
    toc: [
      { label: '300달러 이하 추천', anchor: '#best-pick' },
      { label: '가격과 카드 비교', anchor: '#comparison' },
      { label: '올릴 수 있는 모델', anchor: '#model-guide' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    intro: '가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 각 가격은 판매 완료가, 판매점 가격, 판매 글 평균 중 무엇인지와 날짜를 함께 표시합니다. 기준이 다르므로 비교할 때 주의하십시오.',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM용 300달러 이하 최고의 GPU는 무엇입니까?',
        answer: '300달러 이하에서 로컬 LLM에 가장 좋은 GPU는 약 291달러의 중고 RTX 2060 12GB입니다(2027년 1월 1일 미국 eBay 판매 글 15건 평균). 12GB VRAM과 CUDA를 갖췄습니다. 새 제품이라면 Intel Arc B570 10GB이며 2026년 12월 29일 재고가는 290달러였습니다.',
        bullets: [
          '중고 RTX 2060 12GB: 300달러 이하 최고 선택, 약 291달러',
          '신품 Arc B570 10GB: 12월 29일 Newegg 290달러, 1월 1일 추적 판매점 재고 없음',
          '한 단계 위: 중고 RTX 3060 12GB, 중앙값 357달러, Qwen3 14B 31~35 tok/s',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '300달러 이하 최고 선택: 중고 RTX 2060 12GB, 약 291달러 (2027년 1월 1일 판매 글)',
          '신품 선택: Arc B570 10GB, 마지막 재고가 290달러',
          '한 단계 위: 중고 RTX 3060 12GB, 중앙값 357달러, Qwen3 14B 공개 수치 31~35 tok/s',
          '12GB에는 Qwen3 14B 파일(9.3GB)이 들어갑니다. 이 카드들에는 70B 모델이 올라가지 않습니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '300달러 이하에서 로컬 LLM에 가장 좋은 GPU는 중고 RTX 2060 12GB(약 291달러)입니다. 12GB VRAM과 CUDA로 Q4 Qwen3 14B를 올릴 수 있습니다.' },
          { type: 'plain-terms', text: '300달러가 안 되는 돈으로 중간 크기의 로컬 AI 모델을 올릴 수 있는 12GB 중고 그래픽카드를 살 수 있습니다.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '300달러 이하 최고 선택: 중고 RTX 2060 12GB',
        content: [
          '<strong>300달러 이하 로컬 LLM GPU로 저희가 고른 제품은 중고 RTX 2060 12GB입니다.</strong> <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>는 2027년 1월 1일 기준 미국 eBay 판매 글 15건의 평균 291달러, 중앙값 300달러, 적정 판매 희망가 290~310달러, 개별 글은 260달러부터로 표시했습니다. 판매 희망가이므로 배송비와 세금을 포함한 총액을 확인하십시오. 다른 가격 추적 사이트 <a href="https://www.flipifyapp.com/price-tracker/nvidia-geforce-rtx-2060" class="text-primary hover:underline">Flipify</a>에서는 Facebook Marketplace, eBay, OfferUp의 12GB 버전 매물 11건의 호가 중앙값이 200달러였습니다(2026년 12월 31일 업데이트). 두 수치 모두 300달러 미만입니다.',
          '12GB VRAM, CUDA 코어 2,176개, 메모리 대역폭 336GB/s를 제공합니다(<a href="https://www.pcgamer.com/uk/nvidia-confirms-the-specifications-of-its-upcoming-rtx-2060-12gb" class="text-primary hover:underline">PC Gamer 사양 기사</a>). <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU 문서</a>는 RTX 2060을 지원 목록에 올렸으며 드라이버 550 이상이 필요합니다. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama 목록</a>에서 Qwen3 14B는 9.3GB, Qwen3 8B는 5.2GB이므로 둘 다 들어갑니다. 14B는 컨텍스트를 짧게 두십시오. 저희는 이 카드를 벤치마크하지 않았고 12GB 모델의 확인 가능한 공개 속도도 찾지 못했습니다. 6GB 모델도 있으므로 판매 글에 12GB가 적혀 있는지 확인하고, 중고는 반품 기간 안에 점검하십시오.',
          '<strong>새 제품이라면 Intel Arc B570 10GB를 추천합니다.</strong> 마지막 재고는 2026년 12월 29일 Newegg의 290달러였고, 90일 내 판매점 최저가는 10월 6일 259.99달러였으며, 1월 1일에는 추적 판매점에 재고가 없었습니다(<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>). 10GB이므로 7B~8B 모델을 계획하십시오. <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU 문서</a>는 Vulkan을 통한 지원을 설명하고 <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp SYCL 문서</a>는 Arc B 시리즈를 올려 두었습니다. IPEX-LLM으로 새로 시작하지 마십시오. Intel은 <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">프로젝트를 보관 처리</a>했고, 안내문에는 알려진 보안 문제가 있다고 적혀 있습니다. B570은 테스트하지 않았습니다.',
          '<strong>약 357달러를 쓸 수 있다면 중고 RTX 3060 12GB가 다음 선택입니다.</strong> 2026년 12월 23일 확인한 배송비 포함 미국 eBay 판매 232건의 중앙값입니다(<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>). Q4, 4K 컨텍스트에서 Qwen3 14B 31~35 tok/s, Qwen3 8B 55~61 tok/s입니다(<a href="https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/" class="text-primary hover:underline">Hardware Corner</a>, <a href="https://computingforgeeks.com/best-gpu-under-500-ai/" class="text-primary hover:underline">ComputingForGeeks</a>). 해당 사이트의 측정치이며 저희 것이 아닙니다. 컨텍스트가 길수록 느려집니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+2060+12GB',
            productName: 'NVIDIA RTX 2060 12GB (used)',
            productCategory: 'gpu',
            label: 'eBay에서 중고 RTX 2060 12GB 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B570',
            productName: 'Intel Arc B570 10GB (new)',
            productCategory: 'gpu',
            label: 'Amazon에서 Arc B570 10GB 가격 확인',
          },
          {
            url: 'https://www.ebay.com/sch/i.html?_nkw=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'eBay에서 중고 RTX 3060 12GB 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=RX+6700+XT+12GB',
            productName: 'AMD RX 6700 XT 12GB (used)',
            productCategory: 'gpu',
            label: 'Amazon에서 RX 6700 XT 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB (new)',
            productCategory: 'gpu',
            label: 'Amazon에서 Arc B580 12GB 가격 확인',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 2060 12GB, RTX 3060, Arc B570, RX 6700 XT, Arc B580 비교',
        content: [
          '<strong>여기서 평균가가 300달러 아래인 12GB 카드는 중고 RTX 2060 12GB입니다.</strong> 가격 기준은 서로 다릅니다. <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>의 판매 완료가(2026년 12월 23일, 배송비 포함), <a href="https://resaleprices.com/gpu/nvidia-rtx-2060-12gb" class="text-primary hover:underline">ResalePrices</a>와 <a href="https://resaleprices.com/gpu/amd-rx-6700-xt" class="text-primary hover:underline">RX 6700 XT 페이지</a>의 판매 글 평균(2027년 1월 1일), <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>의 판매점 가격(2026년 12월 29일)입니다.',
          '중고 GTX 1080 Ti 11GB는 2027년 1월 1일 매물 평균이 207달러로 더 저렴하지만(<a href="https://resaleprices.com/gpu/nvidia-gtx-1080-ti" class="text-primary hover:underline">ResalePrices</a>), 메모리가 1GB 적고 구세대 Pascal 카드이므로 추천은 RTX 2060 12GB 그대로입니다. 새 Arc B580 12GB는 1월 1일 Micro Center에서 380달러부터였고, 12월 28일에는 개별 매장 한두 곳에서 299.99달러였습니다(<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">vga.live</a>).',
        ],
        columns: ['GPU', 'VRAM', '미국 가격과 기준', '소프트웨어', '편집부 의견'],
        rows: [
          { GPU: 'RTX 2060 12GB (중고)', VRAM: '12 GB', '미국 가격과 기준': '291달러 판매 글 평균 1/1', '소프트웨어': 'CUDA', '편집부 의견': '300달러 이하 선택' },
          { GPU: 'Arc B570 (신품)', VRAM: '10 GB', '미국 가격과 기준': '290달러 판매점 12/29', '소프트웨어': 'Vulkan / SYCL', '편집부 의견': '신품 선택' },
          { GPU: 'RTX 3060 (중고)', VRAM: '12 GB', '미국 가격과 기준': '357달러 판매 중앙값 12/23', '소프트웨어': 'CUDA', '편집부 의견': '한 단계 위' },
          { GPU: 'RX 6700 XT (중고)', VRAM: '12 GB', '미국 가격과 기준': '396달러 판매 글 평균 1/1', '소프트웨어': 'Vulkan 확인', '편집부 의견': '300달러 초과' },
          { GPU: 'Arc B580 (중고)', VRAM: '12 GB', '미국 가격과 기준': '402달러 판매 중앙값 12/23', '소프트웨어': 'Vulkan / SYCL', '편집부 의견': '300달러 초과' },
        ],
      },
      modelGuide: {
        id: 'model-guide',
        title: '10GB와 12GB에 들어가는 모델',
        columns: ['모델 크기', '12GB 카드', '10GB 카드'],
        rows: [
          {
            '모델 크기': '7B~8B(Q4)',
            '12GB 카드': '🟢 들어감',
            '10GB 카드': '🟢 들어감',
          },
          {
            '모델 크기': '14B(Q4)',
            '12GB 카드': '🟢 들어감',
            '10GB 카드': '🟡 매우 빠듯함',
          },
          {
            '모델 크기': '20B 이상',
            '12GB 카드': '🟡 안 들어가는 경우가 많음',
            '10GB 카드': '🔴 대부분 안 들어감',
          },
          {
            '모델 크기': '70B',
            '12GB 카드': '🔴 불가',
            '10GB 카드': '🔴 불가',
          },
        ],
        content: [
          '아래는 용량 추정이며 테스트 결과가 아닙니다. <a href="https://ollama.com/library/qwen3/tags" class="text-primary hover:underline">Ollama 라이브러리</a>에서 Qwen3 8B는 5.2GB, 14B는 9.3GB이며 컨텍스트와 추가 메모리가 더 필요합니다. Q4 70B 모델은 약 40GB가 필요해 이 카드 한 장으로는 불가능합니다.',
          '한국어로 쓸 경우, Qwen3는 한국어를 포함한 119개 언어와 방언을 지원합니다(<a href="https://qwenlm.github.io/blog/qwen3/" class="text-primary hover:underline">Qwen 공식 블로그</a>).',
        ],
      },
      faq: {
        id: 'faq',
        title: '300달러 이하 로컬 LLM GPU 자주 묻는 질문',
        faqs: [
          {
            q: '300달러 이하에서 로컬 LLM에 가장 좋은 GPU는 무엇입니까?',
            a: '약 291달러의 중고 RTX 2060 12GB입니다. 12GB VRAM과 CUDA를 함께 갖췄습니다. 가격은 2027년 1월 1일 미국 eBay 판매 글 15건의 평균(ResalePrices)이며 중앙값은 300달러입니다.',
          },
          {
            q: '중고 RTX 3060 12GB는 300달러 이하입니까?',
            a: '조금 더 비쌉니다. 2026년 12월 23일 확인한 배송비 포함 미국 eBay 판매 232건의 중앙값은 357달러입니다(Can I Run Local). 예산이 300달러라면 RTX 2060 12GB를 고르십시오.',
          },
          {
            q: 'RTX 2060 12GB와 RTX 3060 12GB 중 무엇을 고를까요?',
            a: '약 357달러를 쓸 수 있다면 RTX 3060입니다. 대역폭이 더 넓고(360 대 336GB/s, Hardware Corner와 PC Gamer 기준) 공개된 LLM 속도가 있습니다. 300달러 안팎에 머물려면 RTX 2060 12GB입니다. 한 가격은 판매 글 평균, 다른 하나는 판매 중앙값입니다.',
          },
          {
            q: '로컬 LLM에는 RTX 3060과 RX 6700 XT 중 어느 쪽입니까?',
            a: 'RTX 3060입니다. 둘 다 12GB이며 Ollama는 RTX 3060을 CUDA로 지원합니다. RX 6700 XT는 2027년 1월 1일 판매 글 평균이 396달러(ResalePrices)여서 300달러 예산도 넘습니다.',
          },
          {
            q: '12GB보다 적은 모델을 사도 됩니까?',
            a: '권하지 않습니다. RTX 2060이나 3060은 12GB 모델을 사십시오. 메모리가 적으면 모델과 컨텍스트 여유가 크게 줄어듭니다. 결제 전에 판매 글의 용량을 확인하십시오.',
          },
          {
            q: '300달러 이하 GPU로 70B 모델을 돌릴 수 있습니까?',
            a: '카드에만 올려서는 불가능합니다. Q4 70B 모델은 약 40GB가 필요합니다. 10GB나 12GB 카드는 대부분을 시스템 RAM으로 옮겨야 해 훨씬 느려집니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[500달러 이하 로컬 LLM GPU](/ko/local-llms/best-gpu-for-llm-inference-under-500): 1순위 중고 RTX 3060 12GB, 2순위 Arc B580 (편집부 순위)',
          '[600달러 안팎에서는 어떤 GPU입니까?](/ko/prompt-bites/best-gpu-under-600-local-llm): RTX 4060 Ti 16GB는 600달러에 가깝게 구할 때만(편집부 의견)',
          '[RTX 3060 12GB용 Ollama 모델](/ko/prompt-bites/best-ollama-models-rtx-3060-12gb): 카드를 구한 뒤 실행할 모델',
          '[로컬 LLM GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm): 다른 예산의 선택지',
        ],
      },
    },
  },
}
