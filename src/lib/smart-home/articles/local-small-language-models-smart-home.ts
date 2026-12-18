import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-en.webp',
    title: 'Small Language Models for Smart Home Control (2026)',
    seoTitle: 'Small Language Models for Smart Home & Appliances (2026)',
    intro:
      'Small language models, from a few hundred million to about 4 billion parameters, can turn a spoken or typed command into a device action on your own hardware. This article explains which sizes work, what public test data shows, which commands need no model at all, and what to keep out of voice control.',
    metaDescription:
      'Which small local AI models can run smart home or appliance commands: Home Assistant tool support, public benchmark scores, model sizes and safety limits.',
    twitterDescription:
      'Small local AI models for smart home commands: what a public Home Assistant benchmark shows, which need tool support, and what to keep off voice control.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience:
      'Smart home owners and Home Assistant users evaluating which model size to run for local voice/automation control',
    primaryTerm: 'small language models smart home',
    targetKeywords: [
      'small language models smart home',
      'slm home assistant control',
      'small llm voice assistant local',
      'function calling model smart home',
      'local model size home automation',
    ],
    leadAnswerBlock:
      '**For local smart home control, start with Home Assistant\'s built-in commands and add a small local AI model only for looser phrasing.** On one public Home Assistant benchmark, Qwen3.5 4B scored far higher than untuned models under 2B parameters.',
    quickAnswerTop: {
      en: {
        question: 'Why do smart homes use small language models instead of large ones?',
        answer:
          'Turning a command into a device action is a narrow task, and a smaller model needs less memory and compute than a larger one, so it answers sooner on the same hardware. Home Assistant\'s built-in agent handles standard commands without any language model. A model helps with looser phrasing, but very small untuned models make more mistakes.',
        bullets: [
          'Standard commands: Home Assistant handles them without a language model',
          'Looser phrasing: a local model with tool support, for example Qwen3.5 4B',
          'Fixed action lists: small fine-tuned models, tested on your own devices',
          'Very small untuned models scored low on a public benchmark',
          'Expose only the devices you want voice control to reach',
          'Task is narrow: parse command → call device function, not open-ended reasoning',
          'Larger models remain useful for open-ended questions, routed to separately if needed',
          'See the model-picks shortlist for specific current model recommendations',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Why Small Beats Large Here', anchor: 'why-small' },
      { label: 'Function Calling Is the Key Capability', anchor: 'function-calling' },
      { label: 'Public Benchmark Results', anchor: 'benchmark' },
      { label: 'Small Models for Smart Appliances', anchor: 'appliances' },
      { label: 'Where Small Models Fall Short', anchor: 'limits' },
      { label: 'Keep Locks, Heating and Alarms Under Control', anchor: 'safety' },
      { label: 'How This Differs From the Model-Picks Guide', anchor: 'differs' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Small language models (up to about 4B parameters) can map smart home commands to device actions on local hardware, but accuracy drops sharply for the smallest untuned ones.' },
      { type: 'plain-terms', content: 'A big AI model is like a generalist who knows a lot but takes longer to answer. A small model is like a specialist that needs less powerful hardware. A very small one that was not trained for your devices will often pick the wrong action.' },
    ],
    schemaExtras: {"inLanguage":"en","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"Small language models"},{"@type":"Thing","name":"Function calling"},{"@type":"Thing","name":"Home automation AI"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Turning a command into a device action is a narrow task that small local AI models can do',
          'Home Assistant\'s built-in agent handles standard commands first, without a language model',
          'On a public Home Assistant benchmark small-home set, Qwen3.5 4B scored 88.3%, Qwen3 1.7B 60.2% and untuned FunctionGemma 270M 9.4%',
          'Home Assistant AI tools need a model with tool support; Gemma 3 in the Ollama library has no tools tag',
          'Check what is exposed before adding voice control: locks, garage doors and heating need deliberate choices',
          'Function-calling accuracy matters more than general knowledge breadth for this specific job',
          'Larger models remain useful for open-ended questions — a setup can route to one separately if needed',
          '[For specific current model recommendations, see the best local LLM models for smart home control shortlist](/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'Why Small Beats Large Here',
        content:
          '**Voice control feels slow when the model is too big for the hardware: on the same machine, a smaller model needs less memory and compute per answer than a larger one.**',
        items: [
          'A large model needs substantially more compute per token generated, which translates directly into slower responses on the same local hardware — noticeable as lag between speaking a command and the light actually turning on.',
          'Smart home commands are typically short and structured ("turn off the bedroom lights," "set the thermostat to 68"), which doesn\'t require the broader reasoning or knowledge base a large model provides.',
          'Running a small model locally also means lower hardware requirements — see the best hardware for a local smart home guide for what a small-model-capable box looks like versus what a larger-model box would need. [best hardware for a local smart home](/smart-home/best-hardware-for-local-smart-home). How fast a model answers depends on your hardware and on how many devices you expose, so measure it.',
          'Home Assistant\'s [Prefer handling commands locally](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) setting is on by default: the built-in agent tries each command first and answers quickly, and only commands it does not understand go to the AI model.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'Function Calling Is the Key Capability',
        content:
          '**The capability that actually matters for smart home control is reliable function calling — turning natural language into a correctly-structured call to a specific Home Assistant service, not general conversational ability.** Home Assistant can only let a model control devices if the model supports tools, also called function calling.',
        items: [
          'A model with tool support can map "make the living room warmer" to a climate action, but it can also pick the wrong device or value.',
          'In the [Ollama integration](https://www.home-assistant.io/integrations/ollama/), only models that support tools can use AI tools. The default model is qwen3:4b-instruct, Home Assistant warns that smaller local models are more likely to make mistakes, and some small models chat less well once AI tools are selected. In Ollama no tool set is selected at first: under AI tools, select Device control.',
          'This is also where hallucination risk shows up specifically for smart homes — see the reducing LLM hallucinations in home automation guide for how to constrain a model to the actual available entities.',
          'Evaluate a candidate model on function-calling accuracy for your specific entity list, not on general benchmark scores, when choosing between small models.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'Public Benchmark Results',
        content:
          '**On the [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md), a community project, results below the 4B class vary widely: Ministral 3 3B comes close to the 4B models, while Qwen3 1.7B and untuned FunctionGemma 270M score far lower.** The small-home set has 196 tasks with typically under 5 entities each; the full set has 460 tasks in larger homes.',
        columns: ['Model', 'Small-home set', 'Full set'],
        rows: [
          { Model: 'Qwen3.5 4B', 'Small-home set': '88.3%', 'Full set': '81.1%' },
          { Model: 'Qwen3 4B (instruct)', 'Small-home set': '86.7%', 'Full set': '71.7%' },
          { Model: 'Ministral 3 3B', 'Small-home set': '81.6%', 'Full set': '72.0%' },
          { Model: 'hua-1.7b (Qwen3 1.7B fine-tune)', 'Small-home set': '89.8%', 'Full set': '68.0%' },
          { Model: 'Gemma 4 E2B', 'Small-home set': '61.2%', 'Full set': '45.2%' },
          { Model: 'Qwen3 1.7B', 'Small-home set': '60.2%', 'Full set': '35.9%' },
          { Model: 'FunctionGemma 270M (untuned)', 'Small-home set': '9.4%', 'Full set': 'not tested' },
        ],
        items: [
          'These are not our tests. The scores come from different dates and software setups and have error margins of several points.',
          'Hardware differs: most small local models there ran on an 8 GB GeForce GTX 1070, FunctionGemma ran on a CPU only, and Gemma 4 E2B ran with reasoning disabled.',
          'Llama 3.2 1B and 3B, Gemma 3 and Phi-4-mini have no result on this leaderboard.',
          'On the same setup as hua-1.7b, the leaderboard reports 75.0% (small-home) and 51.5% (full) for stock Qwen3 1.7B.',
          '[hua-1.7b](https://github.com/nk3750/hua) runs through its own server script, not the Ollama integration.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'Small Models for Smart Appliances',
        content:
          '**For smart appliances, the range extends below 1B parameters, but a 270M model needs fine-tuning for your action list, while models around 4B handle looser phrasing better.** Which one fits depends on how many actions the appliance exposes and how much memory it has.',
        items: [
          '**FunctionGemma (Google, 270M):** a [Gemma 3 270M variant tuned for function calling](https://ai.google.dev/gemma/docs/functiongemma). Google names smart home as a fit for an application with "a defined set of actions" and recommends fine-tuning for consistent behavior; it is a command-to-action model, not a chat model. ([model card](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (community, 270M):** a [fine-tune of FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) for Home Assistant\'s Assist API, quantized for low-resource hardware such as a Raspberry Pi. Its model card lists no accuracy benchmarks, and it falls under the Gemma license. Its model card lists English, German, Spanish and French. The [Home-LLM integration](https://github.com/acon96/home-llm) is one way to run it in Home Assistant.',
          '**Qwen3 0.6B–4B (Alibaba):** a model family with tool-calling support; the 4B size is on the [model-picks shortlist](/smart-home/best-local-llm-models-smart-home). Qwen3.5 4B is on that shortlist too.',
          '**Llama 3.2 1B and 3B (Meta):** designed for on-device use, with tool-calling support; the 3B size is also on the shortlist. It is released under the [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B, Microsoft, MIT license):** supports tool calling; its [model card](https://huggingface.co/microsoft/Phi-4-mini-instruct) notes that it can sometimes invent function names.',
          '**Gemma 3 1B and 4B:** they can chat, but their Ollama library entry has no tools tag, so Home Assistant\'s Ollama integration cannot use them to control devices. Gemma 4 E2B does have tool support.',
          'The model receives text, not audio: a separate speech-to-text step turns the spoken command into text first. In Home Assistant\'s [local voice pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/), Speech-to-Phrase takes under a second on a Home Assistant Green or Raspberry Pi 4 but supports only a subset of commands; Whisper takes about 8 seconds on a Pi 4 and under a second on an Intel NUC.',
          'If you build your own appliance, check every model output in code against the allowed actions and value ranges before anything is switched.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Where Small Models Fall Short',
        content:
          '**Small models are the right choice for structured command parsing, not for open-ended questions, complex multi-step reasoning, or tasks requiring broad world knowledge.**',
        items: [
          'If you want your smart home assistant to also answer general questions well, a hybrid setup that routes command-like input to a small model and open-ended questions to a larger model (local or otherwise) is a common pattern.',
          'Small models are more prone to misinterpreting ambiguous phrasing than larger models — clear, consistent command phrasing and well-scoped entity names reduce this risk, but they do not remove it.',
          'For automations beyond simple command parsing — reasoning across multiple sensors, deciding whether an unusual pattern warrants a notification — a larger model may genuinely be worth the added latency, depending on how time-sensitive the automation is.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Keep Locks, Heating and Alarms Under Control',
        content:
          '**Home Assistant [exposes common devices automatically](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/), including lights, switches and covers, and garage doors and gates count as covers, so check the list before adding voice control.** Thermostats and water heaters are exposed automatically too; unexpose any you do not want changed by voice.',
        items: [
          'Locks, alarm control panels and scripts stay unexposed until you expose them. Do so only deliberately, and do not let unlocking or opening depend on a voice command alone.',
          'Expose as few entities as you need ([best practices](https://www.home-assistant.io/voice_control/best_practices/)), and consider turning off the option that exposes new entities.',
          'The "Home Assistant" tool set in the [Ollama integration](https://www.home-assistant.io/integrations/ollama/) can reach all entities, including ones you never exposed. It is meant for administrators, not voice satellites; use the Device control tool set for voice.',
          'Keep heating limits, smoke and CO alarms and safety cut-offs in the devices themselves; do not rely on a model for them.',
          'Commands stay on your network only if speech-to-text, the model and text-to-speech all run locally. A cloud model or cloud speech service sends data out, and downloads and updates use the internet.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'How This Differs From the Model-Picks Guide',
        content:
          '**This article explains why small models are the right architecture choice for smart home control; the model-picks shortlist recommends specific current models to run.**',
        items: [
          'Read this article first if you want to understand the reasoning behind the small-model recommendation.',
          'Go to the best local LLM models for smart home control guide for specific, currently-recommended models and their hardware requirements.',
          'For small language models on phones and tablets, a different hardware context, see the guide on [mobile LLM models](/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is a small language model less accurate than a large one for smart home control?', a: 'Often, yes, if it is not tuned for the task: on the Home LLM Leaderboard small-home set, Qwen3 1.7B scored 60.2% against 88.3% for Qwen3.5 4B. Fine-tuning can close much of the gap: hua-1.7b, a Qwen3 1.7B fine-tune, scored 89.8% on that set, but 68.0% against 81.1% on the full set. On the same setup as hua-1.7b, the leaderboard reports 75.0% (small-home) and 51.5% (full) for stock Qwen3 1.7B.' },
          { q: 'What size counts as a "small" language model here?', a: 'Here, models from a few hundred million to about 4 billion parameters. Google\'s FunctionGemma, with 270 million, is at the low end.' },
          { q: 'Can I run a small model on a Raspberry Pi?', a: 'Very small models can run on a Pi, though slowly — see the best hardware for a local smart home guide for the trade-offs between a Pi and a mini PC for this workload. Home-FunctionGemma-270m is quantized for such hardware.' },
          { q: 'Do I need a different model for open-ended questions vs. commands?', a: 'Many setups route the two differently — a small model handles command parsing quickly, while open-ended questions can go to a larger local or cloud model if you want broader conversational ability. This is an architecture choice, not a requirement.' },
          { q: 'How does this relate to reducing hallucinations in home automation?', a: 'Limiting a model to a known list of devices gives it fewer things to confuse, but small models still make more mistakes, so size alone does not prevent errors. See the hallucination-reduction guide for specific techniques.' },
          { q: 'Which specific small models should I use?', a: 'This article names example models in its "Small Models for Smart Appliances" section; for the Home Assistant–focused shortlist with Ollama tags and hardware tiers, see the best local LLM models for smart home control guide.' },
          { q: 'Does a small model need less RAM?', a: 'Yes. In the Ollama library, FunctionGemma is a download of about 0.3 GB, Qwen3 1.7B about 1.4 GB and Qwen3 4B about 2.5 GB. Running a model needs additional memory for the context, which is 8,192 tokens by default in Home Assistant.' },
          { q: 'Which small on-device models can understand everyday language commands for smart appliances?', a: 'For looser phrasing, start with a model around 4B that supports tools, such as Qwen3.5 4B. For a fixed action list, a small fine-tuned model such as Home-FunctionGemma-270m can be a candidate. Public results cover only some of these models, so test on your own devices.' },
          { q: 'Can a 270M-parameter model run on an appliance-class device?', a: 'Its size makes it a candidate for low-resource hardware: the community Home-FunctionGemma-270m is quantized for devices such as a Raspberry Pi. Measure memory and latency on your own hardware; Google recommends fine-tuning for consistent behavior. FunctionGemma is about a 0.3 GB download; untuned, it scored 9.4% on a public Home Assistant benchmark.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Models for Smart Home Control](/smart-home/best-local-llm-models-smart-home) — specific current model picks',
          '[Reducing LLM Hallucinations in Home Automation](/smart-home/reducing-llm-hallucinations-home-automation) — constraining models to avoid errors',
          '[Run Your Smart Home on a Local LLM](/smart-home/local-llm-smart-home-complete-guide) — the full local-LLM stack',
          '[Mobile LLM Models: Phi, Gemma, SmolLM](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — small language models on mobile hardware',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant: Ollama integration](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: AI conversation agent and local command handling](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: exposing devices to voice assistants](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: voice best practices](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: fully local voice assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[FunctionGemma model card](https://gemma.ai/models/functiongemma/model-card/)',
          '[Home-FunctionGemma-270m model card](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Phi-4-mini model card](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Ollama model library](https://ollama.com/library)',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-de.webp',
    title: 'Kleine Sprachmodelle für die Smart-Home-Steuerung (2026)',
    seoTitle: 'Kleine Sprachmodelle für Smart Home und Geräte (2026)',
    intro:
      'Kleine Sprachmodelle, von einigen hundert Millionen bis etwa 4 Milliarden Parametern, können einen gesprochenen oder getippten Befehl auf deiner eigenen Hardware in eine Geräteaktion umsetzen. Dieser Artikel erklärt, welche Größen funktionieren, was öffentliche Testdaten zeigen, welche Befehle gar kein Modell brauchen und was nicht in die Sprachsteuerung gehört.',
    metaDescription:
      'Welche kleinen lokalen KI-Modelle steuern Smart Home oder Geräte: Tool-Support in Home Assistant, öffentliche Benchmarkwerte, Modellgrößen, Sicherheit.',
    twitterDescription:
      'Kleine lokale KI-Modelle für Smart-Home-Befehle: Was ein öffentlicher Home-Assistant-Benchmark zeigt, welche Tool-Support brauchen und was du schützt.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience:
      'Smart-Home-Besitzer und Home-Assistant-Nutzer, die abwägen, welche Modellgröße sie für die lokale Sprach-/Automatisierungssteuerung einsetzen sollen',
    primaryTerm: 'kleine sprachmodelle smart home',
    targetKeywords: [
      'kleine sprachmodelle smart home',
      'slm home assistant steuerung',
      'kleines llm sprachassistent lokal',
      'function calling modell smart home',
      'lokale modellgroesse hausautomation',
    ],
    leadAnswerBlock:
      '**Für die lokale Smart-Home-Steuerung beginnst du mit den eingebauten Befehlen von Home Assistant und ergänzt ein kleines lokales KI-Modell nur für freiere Formulierungen.** In einem öffentlichen Home-Assistant-Benchmark schnitt Qwen3.5 4B weit besser ab als nicht feinabgestimmte Modelle unter 2 Milliarden Parametern.',
    quickAnswerTop: {
      de: {
        question: 'Warum nutzen Smart Homes kleine statt großer Sprachmodelle?',
        answer:
          'Einen Befehl in eine Geräteaktion umzusetzen ist eine eng begrenzte Aufgabe, und ein kleineres Modell braucht weniger Speicher und Rechenleistung als ein größeres, antwortet also auf derselben Hardware früher. Der eingebaute Agent von Home Assistant verarbeitet Standardbefehle ganz ohne Sprachmodell. Ein Modell hilft bei freieren Formulierungen, aber sehr kleine nicht feinabgestimmte Modelle machen mehr Fehler.',
        bullets: [
          'Standardbefehle: Home Assistant verarbeitet sie ohne Sprachmodell',
          'Freiere Formulierungen: ein lokales Modell mit Tool-Support, etwa Qwen3.5 4B',
          'Feste Aktionslisten: kleine feinabgestimmte Modelle, getestet auf deinen Geräten',
          'Sehr kleine nicht feinabgestimmte Modelle schnitten in einem öffentlichen Benchmark schwach ab',
          'Gib nur die Geräte frei, die die Sprachsteuerung erreichen soll',
          'Die Aufgabe ist eng begrenzt: Befehl parsen → Gerätefunktion aufrufen, kein offenes Schlussfolgern',
          'Größere Modelle bleiben für offene Fragen nützlich und werden bei Bedarf separat angesteuert',
          'Konkrete aktuelle Modellempfehlungen findest du in der Model-Picks-Kurzliste',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Warum klein hier gewinnt', anchor: 'why-small' },
      { label: 'Function Calling ist die Schlüsselfähigkeit', anchor: 'function-calling' },
      { label: 'Öffentliche Benchmarkergebnisse', anchor: 'benchmark' },
      { label: 'Kleine Modelle für Smart-Home-Geräte', anchor: 'appliances' },
      { label: 'Wo kleine Modelle an ihre Grenzen stoßen', anchor: 'limits' },
      { label: 'Schlösser, Heizung und Alarm unter Kontrolle behalten', anchor: 'safety' },
      { label: 'Wie sich das vom Model-Picks-Leitfaden unterscheidet', anchor: 'differs' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Kleine Sprachmodelle (bis etwa 4 Milliarden Parameter) können Smart-Home-Befehle auf lokaler Hardware in Geräteaktionen umsetzen, doch bei den kleinsten nicht feinabgestimmten sinkt die Genauigkeit stark.' },
      { type: 'plain-terms', content: 'Ein großes KI-Modell ist wie ein Generalist, der viel weiß, aber länger für eine Antwort braucht. Ein kleines Modell ist wie ein Spezialist, der weniger leistungsfähige Hardware braucht. Ein sehr kleines, das nicht auf deine Geräte trainiert wurde, wählt oft die falsche Aktion.' },
    ],
    schemaExtras: {"inLanguage":"de","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"Kleine Sprachmodelle"},{"@type":"Thing","name":"Function Calling"},{"@type":"Thing","name":"KI für Hausautomation"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Einen Befehl in eine Geräteaktion umzusetzen ist eine eng begrenzte Aufgabe, die kleine lokale KI-Modelle erledigen können',
          'Der eingebaute Agent von Home Assistant verarbeitet Standardbefehle zuerst, ohne Sprachmodell',
          'Im Small-Home-Set eines öffentlichen Home-Assistant-Benchmarks erreichte Qwen3.5 4B 88,3 %, Qwen3 1.7B 60,2 % und das nicht feinabgestimmte FunctionGemma 270M 9,4 %',
          'Für KI-Tools in Home Assistant braucht das Modell Tool-Support; Gemma 3 hat in der Ollama-Bibliothek kein Tools-Tag',
          'Prüfe vor der Sprachsteuerung, was freigegeben ist: Schlösser, Garagentore und Heizung brauchen bewusste Entscheidungen',
          'Function-Calling-Genauigkeit zählt für diese spezifische Aufgabe mehr als die Breite des Allgemeinwissens',
          'Größere Modelle bleiben für offene Fragen nützlich — ein Setup kann bei Bedarf separat dorthin weiterleiten',
          '[Konkrete aktuelle Modellempfehlungen findest du in der Kurzliste der besten lokalen LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'Warum klein hier gewinnt',
        content:
          '**Sprachsteuerung wirkt träge, wenn das Modell zu groß für die Hardware ist: Auf demselben Rechner braucht ein kleineres Modell weniger Speicher und Rechenleistung pro Antwort als ein größeres.**',
        items: [
          'Ein großes Modell benötigt deutlich mehr Rechenleistung pro erzeugtem Token, was sich auf derselben lokalen Hardware direkt in langsameren Antworten niederschlägt — spürbar als Verzögerung zwischen dem Aussprechen eines Befehls und dem tatsächlichen Einschalten des Lichts.',
          'Smart-Home-Befehle sind typischerweise kurz und strukturiert ("Schlafzimmerlicht ausschalten", "Thermostat auf 20 Grad stellen"), was nicht das breitere Schlussfolgern oder die Wissensbasis erfordert, die ein großes Modell mitbringt.',
          'Ein kleines Modell lokal auszuführen bedeutet außerdem geringere Hardware-Anforderungen — siehe den Leitfaden zur besten Hardware für ein lokales Smart Home dazu, wie ein für kleine Modelle geeigneter Rechner im Vergleich zu einem für größere Modelle nötigen Rechner aussieht. [besten Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home). Wie schnell ein Modell antwortet, hängt von deiner Hardware und der Zahl der freigegebenen Geräte ab, also miss es nach.',
          'Die Einstellung [Befehle bevorzugt lokal verarbeiten](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) („Prefer handling commands locally“) von Home Assistant ist standardmäßig aktiv: Der eingebaute Agent versucht jeden Befehl zuerst und antwortet schnell, und nur Befehle, die er nicht versteht, gehen an das KI-Modell.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'Function Calling ist die Schlüsselfähigkeit',
        content:
          '**Die Fähigkeit, die für die Smart-Home-Steuerung tatsächlich zählt, ist zuverlässiges Function Calling — natürliche Sprache in einen korrekt strukturierten Aufruf eines bestimmten Home-Assistant-Dienstes umzuwandeln, nicht allgemeine Konversationsfähigkeit.** Home Assistant lässt ein Modell nur dann Geräte steuern, wenn es Tools unterstützt, auch Function Calling genannt.',
        items: [
          'Ein Modell mit Tool-Support kann „mach das Wohnzimmer wärmer“ auf eine Klima-Aktion abbilden, es kann aber auch das falsche Gerät oder den falschen Wert wählen.',
          'In der [Ollama-Integration](https://www.home-assistant.io/integrations/ollama/) können nur Modelle mit Tool-Support KI-Tools nutzen. Standardmodell ist qwen3:4b-instruct, Home Assistant warnt, dass kleinere lokale Modelle eher Fehler machen, und manche kleinen Modelle chatten schlechter, sobald KI-Tools ausgewählt sind. Bei Ollama ist anfangs kein Tool-Set ausgewählt: Wähle unter „AI tools“ „Device control“.',
          'Genau hier zeigt sich auch das Halluzinationsrisiko speziell für Smart Homes — siehe den Leitfaden zur Reduzierung von LLM-Halluzinationen in der Hausautomation dafür, wie man ein Modell auf die tatsächlich verfügbaren Entitäten beschränkt.',
          'Bewerte ein Kandidatenmodell bei der Wahl zwischen kleinen Modellen anhand der Function-Calling-Genauigkeit für deine spezifische Entitätsliste, nicht anhand allgemeiner Benchmark-Werte.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'Öffentliche Benchmarkergebnisse',
        content:
          '**Im [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md), einem Community-Projekt, gehen die Ergebnisse unterhalb der 4B-Klasse weit auseinander: Ministral 3 3B kommt an die 4B-Modelle heran, während Qwen3 1.7B und das nicht feinabgestimmte FunctionGemma 270M weit darunter liegen.** Das Small-Home-Set hat 196 Aufgaben mit typischerweise unter 5 Entitäten; das volle Set hat 460 Aufgaben in größeren Haushalten.',
        columns: ['Modell', 'Small-Home-Set', 'Volles Set'],
        rows: [
          { Modell: 'Qwen3.5 4B', 'Small-Home-Set': '88,3 %', 'Volles Set': '81,1 %' },
          { Modell: 'Qwen3 4B (instruct)', 'Small-Home-Set': '86,7 %', 'Volles Set': '71,7 %' },
          { Modell: 'Ministral 3 3B', 'Small-Home-Set': '81,6 %', 'Volles Set': '72,0 %' },
          { Modell: 'hua-1.7b (Qwen3-1.7B-Feinabstimmung)', 'Small-Home-Set': '89,8 %', 'Volles Set': '68,0 %' },
          { Modell: 'Gemma 4 E2B', 'Small-Home-Set': '61,2 %', 'Volles Set': '45,2 %' },
          { Modell: 'Qwen3 1.7B', 'Small-Home-Set': '60,2 %', 'Volles Set': '35,9 %' },
          { Modell: 'FunctionGemma 270M (nicht feinabgestimmt)', 'Small-Home-Set': '9,4 %', 'Volles Set': 'nicht getestet' },
        ],
        items: [
          'Das sind nicht unsere Tests. Die Werte stammen von verschiedenen Zeitpunkten und Software-Setups und haben Fehlerspannen von mehreren Punkten.',
          'Die Hardware unterscheidet sich: Die meisten kleinen lokalen Modelle liefen dort auf einer GeForce GTX 1070 mit 8 GB, FunctionGemma lief nur auf der CPU, und Gemma 4 E2B lief mit deaktiviertem Reasoning.',
          'Llama 3.2 1B und 3B, Gemma 3 und Phi-4-mini haben in diesem Leaderboard kein Ergebnis.',
          'Im selben Setup wie hua-1.7b nennt das Leaderboard für das unveränderte Qwen3 1.7B 75,0 % (Small-Home) und 51,5 % (volles Set).',
          '[hua-1.7b](https://github.com/nk3750/hua) läuft über ein eigenes Server-Skript, nicht über die Ollama-Integration.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'Kleine Modelle für Smart-Home-Geräte',
        content:
          '**Für smarte Geräte reicht die Spanne unter 1 Milliarde Parameter, doch ein 270M-Modell braucht eine Feinabstimmung auf deine Aktionsliste, während Modelle um 4B freie Formulierungen besser verkraften.** Welches passt, hängt davon ab, wie viele Aktionen das Gerät anbietet und wie viel Speicher es hat.',
        items: [
          '**FunctionGemma (Google, 270M):** eine [auf Function Calling abgestimmte Variante von Gemma 3 270M](https://ai.google.dev/gemma/docs/functiongemma). Google nennt Smart Home als geeigneten Einsatz für Anwendungen mit „einem definierten Satz von Aktionen“ und empfiehlt Fine-Tuning für konsistentes Verhalten; es ist ein Modell für Befehl-zu-Aktion, kein Chat-Modell. ([Model Card](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (Community, 270M):** ein [Fine-Tune von FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) für die Assist-API von Home Assistant, quantisiert für Hardware mit wenig Ressourcen wie einen Raspberry Pi. Die Modellkarte nennt keine Genauigkeits-Benchmarks; es unterliegt der Gemma-Lizenz. Die Model Card nennt Englisch, Deutsch, Spanisch und Französisch. Eine Möglichkeit, es in Home Assistant auszuführen, ist die [Home-LLM-Integration](https://github.com/acon96/home-llm).',
          '**Qwen3 0.6B–4B (Alibaba):** eine Modellfamilie mit Tool-Calling-Unterstützung; die Größe 4B steht auf der [Model-Picks-Kurzliste](/de/smart-home/best-local-llm-models-smart-home). Auch Qwen3.5 4B steht in dieser Auswahl.',
          '**Llama 3.2 1B und 3B (Meta):** für den Einsatz auf dem Gerät konzipiert, mit Tool-Calling-Unterstützung; die Größe 3B steht ebenfalls auf der Kurzliste. Es gilt die [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B, Microsoft, MIT-Lizenz):** unterstützt Tool Calling; laut [Model Card](https://huggingface.co/microsoft/Phi-4-mini-instruct) kann es gelegentlich Funktionsnamen erfinden.',
          '**Gemma 3 1B und 4B:** Sie können chatten, haben in der Ollama-Bibliothek aber kein Tools-Tag, daher kann die Ollama-Integration von Home Assistant damit keine Geräte steuern. Gemma 4 E2B unterstützt Tools.',
          'Das Modell erhält Text, kein Audio: Ein separater Speech-to-Text-Schritt wandelt den gesprochenen Befehl zuerst in Text um. In der [lokalen Sprach-Pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) von Home Assistant braucht Speech-to-Phrase auf einem Home Assistant Green oder Raspberry Pi 4 unter einer Sekunde, unterstützt aber nur einen Teil der Befehle; Whisper braucht auf einem Pi 4 etwa 8 Sekunden und auf einem Intel NUC unter einer Sekunde.',
          'Wenn du ein eigenes Gerät baust, prüfe jede Modellausgabe im Code gegen die erlaubten Aktionen und Wertebereiche, bevor etwas geschaltet wird.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Wo kleine Modelle an ihre Grenzen stoßen',
        content:
          '**Kleine Modelle sind die richtige Wahl für strukturiertes Befehls-Parsing, nicht für offene Fragen, komplexes mehrstufiges Schlussfolgern oder Aufgaben, die breites Weltwissen erfordern.**',
        items: [
          'Wenn dein Smart-Home-Assistent auch allgemeine Fragen gut beantworten soll, ist ein Hybrid-Setup, das befehlsartige Eingaben an ein kleines Modell und offene Fragen an ein größeres Modell (lokal oder anderweitig) weiterleitet, ein gängiges Muster.',
          'Kleine Modelle neigen eher als größere dazu, mehrdeutige Formulierungen misszuverstehen — klare, konsistente Befehlsformulierungen und gut abgegrenzte Entitätsnamen reduzieren dieses Risiko, beseitigen es aber nicht.',
          'Für Automatisierungen jenseits des einfachen Befehls-Parsings — das Schlussfolgern über mehrere Sensoren hinweg, die Entscheidung, ob ein ungewöhnliches Muster eine Benachrichtigung rechtfertigt — kann ein größeres Modell die zusätzliche Latenz durchaus wert sein, je nachdem, wie zeitkritisch die Automatisierung ist.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Schlösser, Heizung und Alarm unter Kontrolle behalten',
        content:
          '**Home Assistant [gibt gängige Geräte automatisch frei](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/), darunter Lichter, Schalter und Abdeckungen, und Garagentore und Tore zählen als Abdeckungen. Prüfe also die Liste, bevor du Sprachsteuerung einrichtest.** Auch Thermostate und Warmwasserbereiter werden automatisch freigegeben; hebe die Freigabe auf, wenn sie nicht per Sprache verstellt werden sollen.',
        items: [
          'Schlösser, Alarmzentralen und Skripte bleiben nicht freigegeben, bis du sie freigibst. Tu das nur bewusst und lass Aufschließen oder Öffnen nicht allein von einem Sprachbefehl abhängen.',
          'Gib so wenige Entitäten frei wie nötig ([Best Practices](https://www.home-assistant.io/voice_control/best_practices/)) und erwäge, die automatische Freigabe neuer Entitäten abzuschalten.',
          'Das Tool-Set „Home Assistant“ in der [Ollama-Integration](https://www.home-assistant.io/integrations/ollama/) erreicht alle Entitäten, auch solche, die du nie freigegeben hast. Es ist für Administratoren gedacht, nicht für Sprachsatelliten; nutze für Sprache das Tool-Set „Device control“.',
          'Heizungsgrenzen, Rauch- und CO-Melder und Sicherheitsabschaltungen gehören in die Geräte selbst; verlass dich dafür nicht auf ein Modell.',
          'Befehle bleiben nur dann in deinem Netzwerk, wenn Spracherkennung, Modell und Sprachausgabe lokal laufen. Ein Cloud-Modell oder Cloud-Sprachdienst sendet Daten nach außen, und Downloads und Updates nutzen das Internet.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'Wie sich das vom Model-Picks-Leitfaden unterscheidet',
        content:
          '**Dieser Artikel erklärt, warum kleine Modelle die richtige Architekturwahl für die Smart-Home-Steuerung sind; die Model-Picks-Kurzliste empfiehlt konkrete, aktuell einzusetzende Modelle.**',
        items: [
          'Lies diesen Artikel zuerst, wenn du die Überlegungen hinter der Empfehlung für kleine Modelle verstehen möchtest.',
          'Gehe zum Leitfaden über die besten lokalen LLM-Modelle für die Smart-Home-Steuerung für konkrete, aktuell empfohlene Modelle und ihre Hardware-Anforderungen.',
          'Zu kleinen Sprachmodellen auf Smartphones und Tablets, einem anderen Hardware-Kontext, siehe den Guide zu [mobilen LLM-Modellen](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist ein kleines Sprachmodell für die Smart-Home-Steuerung weniger genau als ein großes?', a: 'Oft ja, wenn es nicht auf die Aufgabe abgestimmt ist: Im Small-Home-Set des Home LLM Leaderboard erreichte Qwen3 1.7B 60,2 % gegenüber 88,3 % bei Qwen3.5 4B. Feinabstimmung kann die Lücke weitgehend schließen: hua-1.7b, eine Feinabstimmung von Qwen3 1.7B, erreichte dort 89,8 %, im vollen Set aber 68,0 % gegenüber 81,1 %. Im selben Setup wie hua-1.7b nennt das Leaderboard für das unveränderte Qwen3 1.7B 75,0 % (Small-Home) und 51,5 % (volles Set).' },
          { q: 'Welche Größe zählt hier als "kleines" Sprachmodell?', a: 'Hier Modelle von einigen hundert Millionen bis etwa 4 Milliarden Parametern. Googles FunctionGemma mit 270 Millionen liegt am unteren Ende.' },
          { q: 'Kann ich ein kleines Modell auf einem Raspberry Pi ausführen?', a: 'Sehr kleine Modelle können auf einem Pi laufen, wenn auch langsam — siehe den Leitfaden zur besten Hardware für ein lokales Smart Home für die Abwägungen zwischen einem Pi und einem Mini-PC für diese Aufgabe. Home-FunctionGemma-270m ist für solche Hardware quantisiert.' },
          { q: 'Brauche ich ein anderes Modell für offene Fragen als für Befehle?', a: 'Viele Setups leiten beides unterschiedlich weiter — ein kleines Modell übernimmt das Befehls-Parsing schnell, während offene Fragen an ein größeres lokales oder Cloud-Modell gehen können, wenn du breitere Konversationsfähigkeit möchtest. Das ist eine Architekturentscheidung, keine Pflicht.' },
          { q: 'Wie hängt das mit der Reduzierung von Halluzinationen in der Hausautomation zusammen?', a: 'Beschränkt man ein Modell auf eine bekannte Geräteliste, hat es weniger, was es verwechseln kann, doch kleine Modelle machen trotzdem mehr Fehler. Die Größe allein verhindert sie also nicht. Konkrete Techniken findest du im Guide zur Reduzierung von Halluzinationen.' },
          { q: 'Welche konkreten kleinen Modelle sollte ich verwenden?', a: 'Dieser Artikel nennt Beispielmodelle im Abschnitt „Kleine Modelle für Smart-Home-Geräte“; die auf Home Assistant ausgerichtete Kurzliste mit Ollama-Tags und Hardware-Stufen findest du im Leitfaden über die besten lokalen LLM-Modelle für die Smart-Home-Steuerung.' },
          { q: 'Braucht ein kleines Modell weniger RAM?', a: 'Ja. In der Ollama-Bibliothek ist FunctionGemma ein Download von etwa 0,3 GB, Qwen3 1.7B etwa 1,4 GB und Qwen3 4B etwa 2,5 GB. Zum Ausführen braucht ein Modell zusätzlich Speicher für den Kontext, in Home Assistant standardmäßig 8.192 Tokens.' },
          { q: 'Welche kleinen On-Device-Modelle verstehen alltägliche Sprachbefehle für Smart-Home-Geräte?', a: 'Für freiere Formulierungen beginnst du mit einem Modell um 4B mit Tool-Support, etwa Qwen3.5 4B. Für eine feste Aktionsliste kann ein kleines feinabgestimmtes Modell wie Home-FunctionGemma-270m in Frage kommen. Öffentliche Ergebnisse decken nur einige dieser Modelle ab, also teste auf deinen eigenen Geräten.' },
          { q: 'Kann ein Modell mit 270 Millionen Parametern auf Geräten der Haushaltsgeräte-Klasse laufen?', a: 'Die Größe macht es zu einem Kandidaten für Hardware mit wenig Ressourcen: Das Community-Modell Home-FunctionGemma-270m ist für Geräte wie den Raspberry Pi quantisiert. Miss Speicherbedarf und Latenz auf deiner eigenen Hardware; Google empfiehlt Fine-Tuning für konsistentes Verhalten. FunctionGemma ist ein Download von etwa 0,3 GB; ohne Feinabstimmung erreichte es in einem öffentlichen Home-Assistant-Benchmark 9,4 %.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Die besten lokalen LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home) — konkrete aktuelle Modellempfehlungen',
          '[LLM-Halluzinationen in der Hausautomation reduzieren](/de/smart-home/reducing-llm-hallucinations-home-automation) — Modelle einschränken, um Fehler zu vermeiden',
          '[Dein Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide) — der komplette lokale LLM-Stack',
          '[Mobile LLM-Modelle: Phi, Gemma, SmolLM](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — kleine Sprachmodelle auf mobiler Hardware',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home Assistant: Ollama-Integration](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: KI-Agent und lokale Befehlsverarbeitung](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: Geräte für Sprachassistenten freigeben](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: Best Practices für Sprachsteuerung](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: vollständig lokaler Sprachassistent](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[FunctionGemma Model Card](https://gemma.ai/models/functiongemma/model-card/)',
          '[Home-FunctionGemma-270m Model Card](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Phi-4-mini Model Card](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Ollama-Modellbibliothek](https://ollama.com/library)',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-fr.webp',
    title: 'Petits modèles de langage pour le contrôle de la maison connectée (2026)',
    seoTitle: 'Petits modèles de langage : maison connectée (2026)',
    intro:
      'Les petits modèles de langage, de quelques centaines de millions à environ 4 milliards de paramètres, peuvent transformer une commande parlée ou écrite en action sur un appareil, sur votre propre matériel. Cet article explique quelles tailles fonctionnent, ce que montrent les tests publics, quelles commandes n\'ont besoin d\'aucun modèle et ce qu\'il faut tenir à l\'écart du contrôle vocal.',
    metaDescription:
      'Quels petits modèles d\'IA locale pour commander la maison ou un appareil : outils dans Home Assistant, résultats publics, taille des modèles, sécurité.',
    twitterDescription:
      'Petits modèles d\'IA locale pour la maison connectée : résultats d\'un benchmark public Home Assistant, modèles à outils et commandes à protéger.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience:
      'Propriétaires de maison connectée et utilisateurs de Home Assistant évaluant quelle taille de modèle utiliser pour le contrôle vocal/automatisation en local',
    primaryTerm: 'petits modeles de langage maison connectee',
    targetKeywords: [
      'petits modeles de langage maison connectee',
      'slm controle home assistant',
      'petit llm assistant vocal local',
      'modele function calling maison connectee',
      'taille modele local automatisation maison',
    ],
    leadAnswerBlock:
      '**Pour piloter la maison en local, commencez par les commandes intégrées de Home Assistant et n\'ajoutez un petit modèle d\'IA locale que pour les formulations libres.** Dans un benchmark public, Qwen3.5 4B a obtenu bien plus que les modèles non ajustés de moins de 2 milliards de paramètres.',
    quickAnswerTop: {
      fr: {
        question:
          'Pourquoi les maisons connectées utilisent-elles de petits modèles de langage plutôt que de grands ?',
        answer:
          'Transformer une commande en action est une tâche étroite, et un modèle plus petit demande moins de mémoire et de calcul qu\'un grand : il répond donc plus tôt sur le même matériel. L\'agent intégré de Home Assistant traite les commandes standard sans aucun modèle de langage. Un modèle aide pour les formulations libres, mais les très petits modèles non ajustés font plus d\'erreurs.',
        bullets: [
          'Commandes standard : Home Assistant les traite sans modèle de langage',
          'Formulations libres : un modèle local avec outils, par exemple Qwen3.5 4B',
          'Listes d\'actions fixes : petits modèles ajustés, testés sur vos appareils',
          'Les très petits modèles non ajustés ont eu de faibles scores sur un benchmark public',
          'N\'exposez que les appareils que la voix doit atteindre',
          'La tâche est étroite : analyser la commande → appeler la fonction de l\'appareil, pas de raisonnement ouvert',
          'Les modèles plus grands restent utiles pour les questions ouvertes, routées séparément si besoin',
          'Consultez la liste de modèles recommandés pour des recommandations précises et actuelles',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Pourquoi le petit bat le grand ici', anchor: 'why-small' },
      { label: 'L\'appel de fonctions est la capacité clé', anchor: 'function-calling' },
      { label: 'Résultats de benchmarks publics', anchor: 'benchmark' },
      { label: 'Petits modèles pour les appareils domestiques connectés', anchor: 'appliances' },
      { label: 'Où les petits modèles montrent leurs limites', anchor: 'limits' },
      { label: 'Garder la maîtrise des serrures, du chauffage et des alarmes', anchor: 'safety' },
      { label: 'En quoi cela diffère du guide de modèles recommandés', anchor: 'differs' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Les petits modèles de langage (jusqu\'à environ 4 milliards de paramètres) peuvent convertir des commandes domotiques en actions sur du matériel local, mais la précision chute nettement pour les plus petits non ajustés.' },
      { type: 'plain-terms', content: 'Un grand modèle d\'IA est comme un généraliste qui sait beaucoup mais répond plus lentement. Un petit modèle est comme un spécialiste qui demande moins de puissance. Un très petit modèle non entraîné sur vos appareils choisira souvent la mauvaise action.' },
    ],
    schemaExtras: {"inLanguage":"fr","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"Petits modèles de langage"},{"@type":"Thing","name":"Appel de fonctions"},{"@type":"Thing","name":"IA pour l'automatisation domestique"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          'Transformer une commande en action est une tâche étroite que de petits modèles d\'IA locale peuvent accomplir',
          'L\'agent intégré de Home Assistant traite d\'abord les commandes standard, sans modèle de langage',
          'Sur le jeu « petite maison » d\'un benchmark public Home Assistant, Qwen3.5 4B a obtenu 88,3 %, Qwen3 1.7B 60,2 % et FunctionGemma 270M non ajusté 9,4 %',
          'Les outils d\'IA de Home Assistant exigent un modèle compatible ; Gemma 3 n\'a pas l\'étiquette tools dans la bibliothèque Ollama',
          'Vérifiez ce qui est exposé avant d\'ajouter la voix : serrures, portes de garage et chauffage demandent des choix réfléchis',
          'La précision de l\'appel de fonctions compte plus que l\'étendue des connaissances générales pour cette tâche spécifique',
          'Les modèles plus grands restent utiles pour les questions ouvertes — une configuration peut y router séparément si besoin',
          '[Pour des recommandations précises et actuelles, consultez la liste des meilleurs modèles LLM locaux pour le contrôle de la maison connectée](/fr/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'Pourquoi le petit bat le grand ici',
        content:
          '**La commande vocale paraît lente quand le modèle est trop grand pour le matériel : sur la même machine, un modèle plus petit demande moins de mémoire et de calcul par réponse qu\'un grand.**',
        items: [
          'Un grand modèle nécessite nettement plus de calcul par token généré, ce qui se traduit directement par des réponses plus lentes sur le même matériel local — perceptible comme un délai entre le moment où l\'on prononce une commande et celui où la lumière s\'allume réellement.',
          'Les commandes de maison connectée sont généralement courtes et structurées (« éteins les lumières de la chambre », « règle le thermostat à 20 »), ce qui ne nécessite pas le raisonnement plus large ni la base de connaissances qu\'apporte un grand modèle.',
          'Exécuter un petit modèle en local signifie aussi des exigences matérielles réduites — voir le guide du meilleur matériel pour une maison connectée locale pour ce à quoi ressemble une machine capable de faire tourner un petit modèle par rapport à ce qu\'exigerait une machine pour un modèle plus grand. [meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home). La vitesse de réponse dépend de votre matériel et du nombre d\'appareils exposés : mesurez-la.',
          'Le réglage de Home Assistant [traiter les commandes localement en priorité](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) (« Prefer handling commands locally ») est activé par défaut : l\'agent intégré essaie d\'abord chaque commande et répond vite ; seules les commandes qu\'il ne comprend pas sont envoyées au modèle d\'IA.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'L\'appel de fonctions est la capacité clé',
        content:
          '**La capacité qui compte réellement pour le contrôle de la maison connectée est un appel de fonctions fiable — transformer le langage naturel en un appel correctement structuré vers un service Home Assistant précis, et non une capacité conversationnelle générale.** Home Assistant ne laisse un modèle piloter des appareils que s\'il prend en charge les outils, aussi appelés appel de fonctions.',
        items: [
          'Un modèle avec outils peut traduire « réchauffe le salon » en action de climatisation, mais il peut aussi choisir le mauvais appareil ou la mauvaise valeur.',
          'Dans l\'[intégration Ollama](https://www.home-assistant.io/integrations/ollama/), seuls les modèles compatibles avec les outils peuvent utiliser les outils d\'IA. Le modèle par défaut est qwen3:4b-instruct, Home Assistant prévient que les petits modèles locaux se trompent plus souvent, et certains petits modèles conversent moins bien une fois les outils activés. Avec Ollama, aucun jeu d\'outils n\'est sélectionné au départ : sous « AI tools », choisissez « Device control ».',
          'C\'est aussi là que se manifeste spécifiquement le risque d\'hallucination pour les maisons connectées — voir le guide sur la réduction des hallucinations LLM dans l\'automatisation domestique pour savoir comment contraindre un modèle aux entités réellement disponibles.',
          'Évaluez un modèle candidat sur la précision de l\'appel de fonctions pour votre liste d\'entités spécifique, et non sur des scores de benchmark généraux, lors du choix entre petits modèles.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'Résultats de benchmarks publics',
        content:
          '**Dans le [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md), un projet communautaire, les résultats sous la classe 4B varient fortement : Ministral 3 3B s\'approche des modèles 4B, tandis que Qwen3 1.7B et FunctionGemma 270M non ajusté obtiennent bien moins.** Le jeu « petite maison » compte 196 tâches avec généralement moins de 5 entités ; le jeu complet compte 460 tâches dans des maisons plus grandes.',
        columns: ['Modèle', 'Jeu petite maison', 'Jeu complet'],
        rows: [
          { 'Modèle': 'Qwen3.5 4B', 'Jeu petite maison': '88,3 %', 'Jeu complet': '81,1 %' },
          { 'Modèle': 'Qwen3 4B (instruct)', 'Jeu petite maison': '86,7 %', 'Jeu complet': '71,7 %' },
          { 'Modèle': 'Ministral 3 3B', 'Jeu petite maison': '81,6 %', 'Jeu complet': '72,0 %' },
          { 'Modèle': 'hua-1.7b (Qwen3 1.7B ajusté)', 'Jeu petite maison': '89,8 %', 'Jeu complet': '68,0 %' },
          { 'Modèle': 'Gemma 4 E2B', 'Jeu petite maison': '61,2 %', 'Jeu complet': '45,2 %' },
          { 'Modèle': 'Qwen3 1.7B', 'Jeu petite maison': '60,2 %', 'Jeu complet': '35,9 %' },
          { 'Modèle': 'FunctionGemma 270M (non ajusté)', 'Jeu petite maison': '9,4 %', 'Jeu complet': 'non testé' },
        ],
        items: [
          'Ce ne sont pas nos tests. Les scores datent de moments et d\'installations différents et ont des marges d\'erreur de plusieurs points.',
          'Le matériel varie : la plupart des petits modèles locaux y ont tourné sur une GeForce GTX 1070 de 8 Go, FunctionGemma sur CPU uniquement, et Gemma 4 E2B avec le raisonnement désactivé.',
          'Llama 3.2 1B et 3B, Gemma 3 et Phi-4-mini n\'ont aucun résultat dans ce classement.',
          'Dans la même configuration que hua-1.7b, le classement donne 75,0 % (petite maison) et 51,5 % (jeu complet) au Qwen3 1.7B d\'origine.',
          '[hua-1.7b](https://github.com/nk3750/hua) s\'exécute via son propre script serveur, pas via l\'intégration Ollama.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'Petits modèles pour les appareils domestiques connectés',
        content:
          '**Pour les appareils connectés, la plage descend sous 1 milliard de paramètres, mais un modèle de 270M doit être ajusté à votre liste d\'actions, tandis que les modèles d\'environ 4B gèrent mieux les formulations libres.** Le bon choix dépend du nombre d\'actions proposées par l\'appareil et de sa mémoire.',
        items: [
          '**FunctionGemma (Google, 270M) :** une [variante de Gemma 3 270M optimisée pour l\'appel de fonctions](https://ai.google.dev/gemma/docs/functiongemma). Google cite la maison connectée comme cas adapté aux applications ayant « un ensemble défini d\'actions » et recommande le fine-tuning pour un comportement constant ; c\'est un modèle commande-vers-action, pas un modèle de conversation. ([fiche modèle](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (communauté, 270M) :** un [fine-tune de FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) pour l\'API Assist de Home Assistant, quantifié pour du matériel peu puissant comme un Raspberry Pi. Sa fiche ne mentionne aucun benchmark de précision ; il relève de la licence Gemma. Sa fiche indique l\'anglais, l\'allemand, l\'espagnol et le français. L\'[intégration Home-LLM](https://github.com/acon96/home-llm) est une façon de l\'exécuter dans Home Assistant.',
          '**Qwen3 0.6B–4B (Alibaba) :** une famille de modèles avec prise en charge de l\'appel d\'outils ; la taille 4B figure dans la [sélection de modèles](/fr/smart-home/best-local-llm-models-smart-home). Qwen3.5 4B figure aussi dans cette sélection.',
          '**Llama 3.2 1B et 3B (Meta) :** conçus pour l\'exécution sur l\'appareil, avec prise en charge de l\'appel d\'outils ; la taille 3B figure aussi dans la sélection. Ils relèvent de la [licence communautaire Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B, Microsoft, licence MIT) :** prend en charge l\'appel d\'outils ; sa [fiche modèle](https://huggingface.co/microsoft/Phi-4-mini-instruct) signale qu\'il peut parfois inventer des noms de fonctions.',
          '**Gemma 3 1B et 4B :** ils savent discuter, mais leur entrée dans la bibliothèque Ollama n\'a pas l\'étiquette tools ; l\'intégration Ollama de Home Assistant ne peut donc pas les utiliser pour piloter des appareils. Gemma 4 E2B prend en charge les outils.',
          'Le modèle reçoit du texte, pas de l\'audio : une étape distincte de reconnaissance vocale transforme d\'abord la commande parlée en texte. Dans le [pipeline vocal local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) de Home Assistant, Speech-to-Phrase prend moins d\'une seconde sur un Home Assistant Green ou un Raspberry Pi 4 mais ne couvre qu\'une partie des commandes ; Whisper prend environ 8 secondes sur un Pi 4 et moins d\'une seconde sur un Intel NUC.',
          'Si vous concevez votre propre appareil, vérifiez dans le code chaque sortie du modèle par rapport aux actions et plages de valeurs autorisées avant tout actionnement.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Où les petits modèles montrent leurs limites',
        content:
          '**Les petits modèles sont le bon choix pour l\'analyse de commandes structurées, pas pour les questions ouvertes, le raisonnement complexe en plusieurs étapes, ou les tâches nécessitant de vastes connaissances générales.**',
        items: [
          'Si vous voulez que votre assistant de maison connectée réponde aussi bien à des questions générales, une configuration hybride qui route les entrées de type commande vers un petit modèle et les questions ouvertes vers un modèle plus grand (local ou non) est un schéma courant.',
          'Les petits modèles sont plus enclins que les grands à mal interpréter des formulations ambiguës — des formulations de commande claires et cohérentes, ainsi que des noms d\'entités bien délimités, réduisent ce risque sans le supprimer.',
          'Pour des automatisations allant au-delà de la simple analyse de commandes — raisonner sur plusieurs capteurs, décider si un schéma inhabituel justifie une notification — un modèle plus grand peut réellement valoir la latence supplémentaire, selon le degré de sensibilité au temps de l\'automatisation.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Garder la maîtrise des serrures, du chauffage et des alarmes',
        content:
          '**Home Assistant [expose automatiquement les appareils courants](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/), dont les lumières, les interrupteurs et les ouvrants, et les portes de garage et portails comptent comme ouvrants : vérifiez la liste avant d\'ajouter la voix.** Les thermostats et chauffe-eau sont aussi exposés automatiquement ; retirez ceux que la voix ne doit pas modifier.',
        items: [
          'Les serrures, centrales d\'alarme et scripts ne sont pas exposés tant que vous ne les exposez pas. Ne le faites qu\'en connaissance de cause et ne laissez pas le déverrouillage ou l\'ouverture dépendre d\'une seule commande vocale.',
          'Exposez le moins d\'entités possible ([bonnes pratiques](https://www.home-assistant.io/voice_control/best_practices/)) et envisagez de désactiver l\'exposition des nouvelles entités.',
          'Le jeu d\'outils « Home Assistant » de l\'[intégration Ollama](https://www.home-assistant.io/integrations/ollama/) atteint toutes les entités, même jamais exposées. Il est destiné aux administrateurs, pas aux satellites vocaux ; utilisez le jeu d\'outils « Device control » pour la voix.',
          'Gardez les limites de chauffage, les détecteurs de fumée et de CO et les coupures de sécurité dans les appareils eux-mêmes ; ne les confiez pas à un modèle.',
          'Les commandes restent sur votre réseau seulement si la reconnaissance vocale, le modèle et la synthèse vocale tournent en local. Un modèle cloud ou un service vocal cloud envoie des données à l\'extérieur, et les téléchargements et mises à jour utilisent Internet.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'En quoi cela diffère du guide de modèles recommandés',
        content:
          '**Cet article explique pourquoi les petits modèles constituent le bon choix d\'architecture pour le contrôle de la maison connectée ; la liste de modèles recommandés propose des modèles précis et actuels à utiliser.**',
        items: [
          'Lisez d\'abord cet article si vous voulez comprendre le raisonnement derrière la recommandation des petits modèles.',
          'Consultez le guide des meilleurs modèles LLM locaux pour le contrôle de la maison connectée pour des modèles précis et actuellement recommandés, ainsi que leurs exigences matérielles.',
          'Pour les petits modèles de langage sur téléphones et tablettes, un autre contexte matériel, voir le guide des [modèles LLM mobiles](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Un petit modèle de langage est-il moins précis qu\'un grand pour le contrôle de la maison connectée ?', a: 'Souvent oui, s\'il n\'est pas ajusté à la tâche : sur le jeu « petite maison » du Home LLM Leaderboard, Qwen3 1.7B a obtenu 60,2 % contre 88,3 % pour Qwen3.5 4B. L\'ajustement peut combler une grande partie de l\'écart : hua-1.7b, un Qwen3 1.7B ajusté, a obtenu 89,8 % sur ce jeu, mais 68,0 % contre 81,1 % sur le jeu complet. Dans la même configuration que hua-1.7b, le classement donne 75,0 % (petite maison) et 51,5 % (jeu complet) au Qwen3 1.7B d\'origine.' },
          { q: 'Quelle taille compte ici comme un « petit » modèle de langage ?', a: 'Ici, des modèles de quelques centaines de millions à environ 4 milliards de paramètres. FunctionGemma de Google, avec 270 millions, se situe en bas.' },
          { q: 'Puis-je exécuter un petit modèle sur un Raspberry Pi ?', a: 'Des modèles très petits peuvent tourner sur un Pi, bien que lentement — voir le guide du meilleur matériel pour une maison connectée locale pour les compromis entre un Pi et un mini PC pour cette charge de travail. Home-FunctionGemma-270m est quantifié pour ce type de matériel.' },
          { q: 'Ai-je besoin d\'un modèle différent pour les questions ouvertes et pour les commandes ?', a: 'De nombreuses configurations les routent différemment — un petit modèle gère rapidement l\'analyse des commandes, tandis que les questions ouvertes peuvent aller vers un modèle local ou cloud plus grand si vous voulez une capacité conversationnelle plus large. C\'est un choix d\'architecture, pas une obligation.' },
          { q: 'Quel est le lien avec la réduction des hallucinations dans l\'automatisation domestique ?', a: 'Limiter un modèle à une liste d\'appareils connue lui laisse moins à confondre, mais les petits modèles font quand même plus d\'erreurs : la taille seule ne les empêche pas. Voir le guide de réduction des hallucinations pour les techniques précises.' },
          { q: 'Quels petits modèles précis dois-je utiliser ?', a: 'Cet article cite des modèles d\'exemple dans la section « Petits modèles pour les appareils domestiques connectés » ; pour la sélection centrée sur Home Assistant avec tags Ollama et niveaux de matériel, consultez le guide des meilleurs modèles LLM locaux pour la domotique.' },
          { q: 'Un petit modèle a-t-il besoin de moins de RAM ?', a: 'Oui. Dans la bibliothèque Ollama, FunctionGemma est un téléchargement d\'environ 0,3 Go, Qwen3 1.7B d\'environ 1,4 Go et Qwen3 4B d\'environ 2,5 Go. L\'exécution demande aussi de la mémoire pour le contexte, 8 192 jetons par défaut dans Home Assistant.' },
          { q: 'Quels petits modèles embarqués comprennent les commandes en langage courant pour les appareils connectés ?', a: 'Pour des formulations libres, commencez par un modèle d\'environ 4B avec outils, comme Qwen3.5 4B. Pour une liste d\'actions fixe, un petit modèle ajusté comme Home-FunctionGemma-270m peut être un candidat. Les résultats publics ne couvrent qu\'une partie de ces modèles : testez sur vos appareils.' },
          { q: 'Un modèle de 270 millions de paramètres peut-il tourner sur un appareil électroménager ?', a: 'Sa taille en fait un candidat pour du matériel peu puissant : le modèle communautaire Home-FunctionGemma-270m est quantifié pour des appareils comme le Raspberry Pi. Mesurez la mémoire et la latence sur votre propre matériel ; Google recommande le fine-tuning pour un comportement constant. FunctionGemma est un téléchargement d\'environ 0,3 Go ; sans ajustement, il a obtenu 9,4 % à un benchmark public Home Assistant.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Meilleurs modèles LLM locaux pour le contrôle de la maison connectée](/fr/smart-home/best-local-llm-models-smart-home) — recommandations précises et actuelles de modèles',
          '[Réduire les hallucinations des LLM dans l\'automatisation domestique](/fr/smart-home/reducing-llm-hallucinations-home-automation) — contraindre les modèles pour éviter les erreurs',
          '[Faire fonctionner sa maison connectée avec un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide) — la pile complète du LLM local',
          '[Modèles LLM mobiles : Phi, Gemma, SmolLM](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — petits modèles de langage sur matériel mobile',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant : intégration Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant : agent d\'IA et traitement local des commandes](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant : exposer des appareils aux assistants vocaux](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant : bonnes pratiques pour la voix](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant : assistant vocal entièrement local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[Fiche modèle FunctionGemma](https://gemma.ai/models/functiongemma/model-card/)',
          '[Fiche modèle Home-FunctionGemma-270m](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Fiche modèle Phi-4-mini](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Bibliothèque de modèles Ollama](https://ollama.com/library)',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-ja.webp',
    title: 'スマートホーム制御のための小規模言語モデル（2026年）',
    seoTitle: 'スマートホーム・家電向け小規模言語モデル（2026年）',
    intro:
      '数億から約40億パラメータの小規模言語モデルは、話した指示や入力した指示を、自分のハードウェア上で機器の操作に変換できます。本記事では、どのサイズが使えるか、公開テストデータが何を示すか、モデルが不要な指示はどれか、音声操作から外すべきものは何かを解説します。',
    metaDescription:
      '家や家電を操作できる小型のローカルAIモデルはどれか。Home Assistantのツール対応、公開ベンチマークの結果、サイズの目安、安全上の注意をまとめて解説します。',
    twitterDescription:
      'スマートホーム向け小型ローカルAIモデル。公開されたHome Assistantベンチマークの結果、ツール対応の有無、音声操作から外すべきものを解説します。',
    readTime: '約8分',
    educationalLevel: 'Intermediate',
    audience: 'ローカルの音声・自動化制御にどのサイズのモデルを使うべきか検討しているスマートホーム所有者やHome Assistantユーザー',
    primaryTerm: 'スマートホーム 小規模言語モデル',
    targetKeywords: [
      'スマートホーム 小規模言語モデル',
      'slm home assistant 制御',
      '小型llm 音声アシスタント ローカル',
      'ファンクションコール モデル スマートホーム',
      'ローカルモデルサイズ 家庭自動化',
    ],
    leadAnswerBlock:
      '**ローカルでのスマートホーム操作は、まずHome Assistantの組み込みコマンドを使い、自由な言い回しの分だけ小型のローカルAIモデルを足すのが基本です。** 公開ベンチマークでは、Qwen3.5 4Bが20億パラメータ未満の未調整モデルを大きく上回りました。',
    quickAnswerTop: {
      ja: {
        question: 'なぜスマートホームは大規模モデルではなく小規模言語モデルを使うのですか？',
        answer:
          '指示を機器の操作に変換するのは狭いタスクで、小さいモデルは大きいモデルより必要なメモリと計算が少ないため、同じハードウェアでより早く応答します。標準的な指示は、Home Assistantの組み込みエージェントが言語モデルなしで処理します。モデルは自由な言い回しに役立ちますが、ごく小さい未調整モデルは間違いが増えます。',
        bullets: [
          '標準的な指示：Home Assistantが言語モデルなしで処理する',
          '自由な言い回し：ツール対応のローカルモデル（例：Qwen3.5 4B）',
          '固定の操作リスト：小さな調整済みモデルを自分の機器でテストする',
          'ごく小さい未調整モデルは公開ベンチマークで低いスコアだった',
          '音声操作で届いてよい機器だけを公開する',
          'タスクは狭い：指示を解析→デバイス関数を呼び出す、オープンエンドな推論ではない',
          'より大規模なモデルはオープンエンドな質問に引き続き有用で、必要に応じて別途ルーティングされる',
          '現在の具体的なモデル推奨についてはモデル選定の短いリストを参照',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'なぜここでは小規模が大規模に勝るのか', anchor: 'why-small' },
      { label: 'ファンクションコールが鍵となる能力', anchor: 'function-calling' },
      { label: '公開ベンチマークの結果', anchor: 'benchmark' },
      { label: 'スマート家電向けの小型モデル', anchor: 'appliances' },
      { label: '小規模モデルが不十分な点', anchor: 'limits' },
      { label: '鍵・暖房・警報は慎重に管理する', anchor: 'safety' },
      { label: 'モデル選定ガイドとの違い', anchor: 'differs' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '小規模言語モデル（約40億パラメータまで）は、ローカルハードウェア上でスマートホームの指示を機器の操作に変換できますが、ごく小さい未調整モデルでは精度が大きく下がります。' },
      { type: 'plain-terms', content: '大きなAIモデルは、何でも知っているが返事に時間がかかる何でも屋のようなものです。小さなモデルは、性能の低いハードウェアでも動く専門家です。ただし、自分の機器向けに学習していないごく小さいモデルは、誤った操作を選びがちです。' },
    ],
    schemaExtras: {"inLanguage":"ja","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"小規模言語モデル"},{"@type":"Thing","name":"ファンクションコール"},{"@type":"Thing","name":"家庭自動化AI"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          '指示を機器の操作に変換するのは狭いタスクで、小型のローカルAIモデルでこなせる',
          'Home Assistantの組み込みエージェントは、標準的な指示を言語モデルなしで先に処理する',
          '公開Home Assistantベンチマークの小規模住宅セットで、Qwen3.5 4Bは88.3%、Qwen3 1.7Bは60.2%、未調整のFunctionGemma 270Mは9.4%',
          'Home AssistantのAIツールにはツール対応モデルが必要。OllamaライブラリのGemma 3にはtoolsタグがない',
          '音声操作を足す前に公開対象を確認する。鍵、ガレージ扉、暖房は意図して決める',
          'この特定の仕事では、ファンクションコールの精度が一般知識の広さよりも重要になる',
          'より大規模なモデルはオープンエンドな質問に引き続き有用——必要に応じてセットアップから別途ルーティングできる',
          '[現在の具体的なモデル推奨については、スマートホーム制御向けベストなローカルLLMモデルの短いリストを参照](/ja/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'なぜここでは小規模が大規模に勝るのか',
        content: '**モデルがハードウェアに対して大きすぎると、音声操作は遅く感じます。同じマシンでは、小さいモデルのほうが1回の応答に必要なメモリと計算が少なくて済みます。**',
        items: [
          '大規模モデルは生成トークンごとに大幅に多くの計算量を必要とし、これは同じローカルハードウェア上での応答速度の低下に直結します——指示を発してから実際に照明が点灯するまでの遅延として体感されます。',
          'スマートホームの指示は通常短く構造化されており（「寝室の照明を消して」「サーモスタットを20度に設定して」）、大規模モデルが提供するような広範な推論や知識ベースを必要としません。',
          '小規模モデルをローカルで実行することは、ハードウェア要件の低減にもつながります——小規模モデル向けのマシンと、より大規模なモデルに必要なマシンの違いについては、ローカルスマートホーム向けベストハードウェアのガイドを参照してください。[ローカルスマートホーム向けハードウェアガイド](/ja/smart-home/best-hardware-for-local-smart-home)。応答の速さはハードウェアと公開する機器の数で変わるため、実測してください。',
          'Home Assistantの[コマンドをローカルで優先処理する設定](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)（Prefer handling commands locally）は初期状態でオンです。組み込みエージェントがまず各指示を試して素早く応答し、理解できない指示だけがAIモデルに渡ります。',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'ファンクションコールが鍵となる能力',
        content: '**スマートホーム制御にとって実際に重要な能力は、信頼性の高いファンクションコール——自然言語を特定のHome Assistantサービスへの正しく構造化された呼び出しに変換すること——であり、一般的な会話能力ではありません。** Home Assistantでモデルに機器を操作させるには、ツール（ファンクションコール）に対応したモデルが必要です。',
        items: [
          'ツール対応モデルは「リビングを暖かくして」を空調の操作に変換できますが、機器や値を取り違えることもあります。',
          '[Ollama統合](https://www.home-assistant.io/integrations/ollama/)では、ツール対応モデルだけがAIツールを使えます。既定モデルはqwen3:4b-instructで、Home Assistantは小さいローカルモデルほど間違いやすいと注意しており、AIツールを選ぶと会話の質が落ちる小型モデルもあります。Ollamaでは初期状態でツールセットが未選択です。「AI tools」で「Device control」を選んでください。',
          'これはまさに、スマートホームに特有のハルシネーションリスクが表れる箇所でもあります——モデルを実際に利用可能なエンティティに制約する方法については、家庭自動化におけるLLMハルシネーションの削減ガイドを参照してください。',
          '小規模モデル間で選ぶ際は、一般的なベンチマークスコアではなく、あなたの具体的なエンティティリストに対するファンクションコールの精度で候補モデルを評価してください。',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: '公開ベンチマークの結果',
        content:
          '**コミュニティプロジェクトの[Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)では、40億パラメータ級未満の結果には大きな差があります。Ministral 3 3Bは4B級に近い一方、Qwen3 1.7Bと未調整のFunctionGemma 270Mは大きく下回ります。** 小規模住宅セットは196タスクで、各タスクのエンティティは通常5個未満です。全体セットはより大きな住宅の460タスクです。',
        columns: ['モデル', '小規模住宅セット', '全体セット'],
        rows: [
          { 'モデル': 'Qwen3.5 4B', '小規模住宅セット': '88.3%', '全体セット': '81.1%' },
          { 'モデル': 'Qwen3 4B（instruct）', '小規模住宅セット': '86.7%', '全体セット': '71.7%' },
          { 'モデル': 'Ministral 3 3B', '小規模住宅セット': '81.6%', '全体セット': '72.0%' },
          { 'モデル': 'hua-1.7b（Qwen3 1.7Bの調整版）', '小規模住宅セット': '89.8%', '全体セット': '68.0%' },
          { 'モデル': 'Gemma 4 E2B', '小規模住宅セット': '61.2%', '全体セット': '45.2%' },
          { 'モデル': 'Qwen3 1.7B', '小規模住宅セット': '60.2%', '全体セット': '35.9%' },
          { 'モデル': 'FunctionGemma 270M（未調整）', '小規模住宅セット': '9.4%', '全体セット': '未測定' },
        ],
        items: [
          'これは当サイトのテストではありません。スコアは測定時期やソフトウェア構成が異なり、数ポイントの誤差があります。',
          'ハードウェアも異なります。小型ローカルモデルの多くは8GBのGeForce GTX 1070で、FunctionGemmaはCPUのみで、Gemma 4 E2Bは推論（reasoning）を無効にして実行されています。',
          'Llama 3.2 1B・3B、Gemma 3、Phi-4-miniの結果はこのリーダーボードにありません。',
          'hua-1.7bと同じ構成では、未調整のQwen3 1.7Bは小規模住宅セット75.0%、全体セット51.5%と報告されています。',
          '[hua-1.7b](https://github.com/nk3750/hua)はOllama統合ではなく、専用のサーバースクリプトで動作します。',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'スマート家電向けの小型モデル',
        content:
          '**スマート家電では10億パラメータ未満も選択肢になりますが、2.7億パラメータのモデルは操作リストに合わせた調整が必要で、約40億パラメータのモデルは自由な言い回しに強くなります。** どれが合うかは、家電が持つ操作の数とメモリ量で決まります。',
        items: [
          '**FunctionGemma(Google、270M):** [関数呼び出し向けに調整されたGemma 3 270Mの派生モデル](https://ai.google.dev/gemma/docs/functiongemma)。Googleは「定義済みのアクションの集合」を持つアプリケーションの例としてスマートホームを挙げ、一貫した挙動のためにファインチューニングを推奨しています。会話用ではなく、指示からアクションへの変換用のモデルです。（[モデルカード](https://gemma.ai/models/functiongemma/model-card/)）',
          '**Home-FunctionGemma-270m(コミュニティ、270M):** Home AssistantのAssist API向けの[FunctionGemmaのファインチューニング版](https://huggingface.co/acon96/Home-FunctionGemma-270m)で、Raspberry Piのような低リソースのハードウェア向けに量子化されています。モデルカードに精度ベンチマークの記載はなく、Gemmaライセンスが適用されます。モデルカードの対応言語は英語・ドイツ語・スペイン語・フランス語で、日本語は含まれません。Home Assistantで動かす方法の一つが[Home-LLM統合](https://github.com/acon96/home-llm)です。',
          '**Qwen3 0.6B〜4B(Alibaba):** ツール呼び出しに対応するモデル群で、4Bは[モデル選定リスト](/ja/smart-home/best-local-llm-models-smart-home)に掲載されています。Qwen3.5 4Bもこの一覧に含まれます。',
          '**Llama 3.2 1B・3B(Meta):** デバイス上での実行を想定して設計され、ツール呼び出しに対応しています。3Bは選定リストにも掲載されています。[Llama 3.2コミュニティライセンス](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct)が適用されます。',
          '**Phi-4-mini（3.8B、Microsoft、MITライセンス）：** ツール呼び出しに対応します。[モデルカード](https://huggingface.co/microsoft/Phi-4-mini-instruct)は、関数名を作り出してしまうことがあると記しています。',
          '**Gemma 3 1Bと4B：** 会話はできますが、Ollamaライブラリの掲載にtoolsタグがないため、Home AssistantのOllama統合では機器の操作に使えません。Gemma 4 E2Bはツールに対応します。',
          'モデルが受け取るのは音声ではなくテキストです。まず別の音声認識(音声→テキスト)の工程が、話された指示をテキストに変換します。Home Assistantの[ローカル音声パイプライン](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)では、Speech-to-PhraseはHome Assistant GreenやRaspberry Pi 4でも1秒未満ですが、対応する指示は一部だけです。WhisperはPi 4で約8秒、Intel NUCでは1秒未満です。',
          '自作の家電に組み込む場合は、何かを作動させる前に、許可した操作と値の範囲にモデルの出力が収まるかをコードで確認してください。',
        ],
      },
      limits: {
        id: 'limits',
        title: '小規模モデルが不十分な点',
        content: '**小規模モデルは構造化された指示解析には適切な選択ですが、オープンエンドな質問、複雑な多段階推論、広範な世界知識を必要とするタスクには向いていません。**',
        items: [
          'スマートホームアシスタントに一般的な質問にもうまく答えてほしい場合、コマンドらしい入力を小規模モデルに、オープンエンドな質問を（ローカルまたはそれ以外の）大規模モデルにルーティングするハイブリッド構成が一般的なパターンです。',
          '小規模モデルは大規模モデルよりも曖昧な言い回しを誤解しやすい傾向があります——明確で一貫した指示の言い回しと、範囲を絞ったエンティティ名は、このリスクを減らしますが、なくすわけではありません。',
          '単純な指示解析を超えた自動化——複数のセンサーにまたがる推論、通知に値する異常なパターンかどうかの判断——については、自動化がどれだけ時間に敏感かによって、より大規模なモデルが追加のレイテンシに見合う価値を持つ場合もあります。',
        ],
      },
      safety: {
        id: 'safety',
        title: '鍵・暖房・警報は慎重に管理する',
        content:
          '**Home Assistantは照明、スイッチ、カバー類などの一般的な機器を[自動的に公開](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)します。ガレージ扉や門扉もカバー類に含まれるため、音声操作を加える前に一覧を確認してください。**サーモスタットや給湯器も自動的に公開されます。音声で変更されたくないものは公開を解除してください。',
        items: [
          '鍵、アラームパネル、スクリプトは、自分で公開しない限り非公開です。公開は意図して行い、解錠や開扉が音声指示だけで決まる構成にしないでください。',
          '公開するエンティティは必要最小限にし（[ベストプラクティス](https://www.home-assistant.io/voice_control/best_practices/)）、新しいエンティティを公開する設定のオフも検討してください。',
          '[Ollama統合](https://www.home-assistant.io/integrations/ollama/)の「Home Assistant」ツールセットは、公開していないものを含むすべてのエンティティに届きます。管理者向けで、音声端末向けではありません。音声には「Device control」ツールセットを使ってください。',
          '暖房の上限、煙・一酸化炭素警報器、安全遮断は機器側で管理し、モデルに任せないでください。',
          '指示がネットワーク内にとどまるのは、音声認識・モデル・音声合成がすべてローカルで動く場合だけです。クラウドのモデルや音声サービスは外部にデータを送り、ダウンロードと更新はインターネットを使います。',
        ],
      },
      differs: {
        id: 'differs',
        title: 'モデル選定ガイドとの違い',
        content:
          '**この記事は、スマートホーム制御にとって小規模モデルが正しいアーキテクチャ選択である理由を説明しています。モデル選定の短いリストは、実際に使用すべき具体的な現行モデルを推奨しています。**',
        items: [
          '小規模モデル推奨の背後にある論理を理解したい場合は、まずこの記事を読んでください。',
          '具体的かつ現在推奨されるモデルとそのハードウェア要件については、スマートホーム制御向けベストなローカルLLMモデルのガイドを参照してください。',
          'スマートフォンやタブレットという別のハードウェア向けの小規模言語モデルは、[モバイルLLMモデルのガイド](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm)を参照してください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'スマートホーム制御において、小規模言語モデルは大規模モデルより精度が低いのですか？', a: 'タスク向けに調整していなければ、そうなることが多いです。Home LLM Leaderboardの小規模住宅セットで、Qwen3 1.7Bは60.2%、Qwen3.5 4Bは88.3%でした。調整で差の多くは埋められます。Qwen3 1.7Bの調整版hua-1.7bは同じセットで89.8%でしたが、全体セットでは81.1%に対して68.0%でした。hua-1.7bと同じ構成では、未調整のQwen3 1.7Bは小規模住宅セット75.0%、全体セット51.5%と報告されています。' },
          { q: 'ここで言う「小規模」言語モデルとはどのくらいのサイズを指しますか？', a: 'ここでは数億から約40億パラメータのモデルを指します。2.7億パラメータのGoogleのFunctionGemmaは下限側です。' },
          { q: 'Raspberry Piで小規模モデルを実行できますか？', a: '非常に小さなモデルはPiで動作しますが、速度は遅くなります——このワークロードにおけるPiとミニPCのトレードオフについては、ローカルスマートホーム向けベストハードウェアのガイドを参照してください。Home-FunctionGemma-270mはそうした機器向けに量子化されています。' },
          { q: 'オープンエンドな質問とコマンドで異なるモデルが必要ですか？', a: '多くのセットアップでは両者を別々にルーティングします——小規模モデルが指示解析を高速に処理する一方、より広い会話能力が欲しい場合はオープンエンドな質問をより大規模なローカルまたはクラウドモデルに送ることができます。これはアーキテクチャ上の選択であり、必須ではありません。' },
          { q: '家庭自動化におけるハルシネーション削減とはどう関係しますか？', a: 'モデルを既知の機器一覧に限定すれば取り違える対象は減りますが、小型モデルはそれでも間違いが多いため、サイズだけでは誤りを防げません。具体的な対策はハルシネーション低減ガイドを参照してください。' },
          { q: 'どの具体的な小規模モデルを使うべきですか？', a: 'この記事では「スマート家電向けの小型モデル」の節で例となるモデルを挙げています。Ollamaタグとハードウェア別の目安を含むHome Assistant向けの選定リストは、スマートホーム制御に最適なローカルLLMモデルのガイドをご覧ください。' },
          { q: '小規模モデルは必要なRAMも少なくて済みますか？', a: 'はい。Ollamaライブラリでは、FunctionGemmaは約0.3GB、Qwen3 1.7Bは約1.4GB、Qwen3 4Bは約2.5GBのダウンロードです。実行にはコンテキスト用のメモリも必要で、Home Assistantの既定は8,192トークンです。' },
          { q: 'スマート家電向けに、日常的な言葉の指示を理解できる小型のオンデバイスモデルは?', a: '自由な言い回しには、Qwen3.5 4Bのような約40億パラメータのツール対応モデルから始めます。固定の操作リストには、Home-FunctionGemma-270mのような小さな調整済みモデルが候補になります。公開結果があるのは一部のモデルだけなので、自分の機器で試してください。' },
          { q: '2億7,000万パラメータのモデルは家電クラスの機器で動かせますか?', a: 'サイズ的には低リソースのハードウェアの候補になります。コミュニティ版のHome-FunctionGemma-270mはRaspberry Piなどの機器向けに量子化されています。メモリと遅延は実際のハードウェアで測定してください。Googleは一貫した挙動のためにファインチューニングを推奨しています。FunctionGemmaは約0.3GBのダウンロードで、未調整では公開Home Assistantベンチマークで9.4%でした。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[スマートホーム制御向けベストなローカルLLMモデル](/ja/smart-home/best-local-llm-models-smart-home) — 具体的な現行モデルの選定',
          '[家庭自動化におけるLLMハルシネーションの削減](/ja/smart-home/reducing-llm-hallucinations-home-automation) — エラーを避けるためにモデルを制約する',
          '[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide) — 完全なローカルLLMスタック',
          '[モバイルLLMモデル：Phi、Gemma、SmolLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — モバイル機器向けの小規模言語モデル',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Home Assistant：Ollama統合](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant：AI会話エージェントとローカルでの指示処理](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant：音声アシスタントへの機器の公開](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant：音声操作のベストプラクティス](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant：完全ローカルの音声アシスタント](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard（home-assistant-datasets）](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[FunctionGemmaモデルカード](https://gemma.ai/models/functiongemma/model-card/)',
          '[Home-FunctionGemma-270mモデルカード](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Phi-4-miniモデルカード](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Ollamaモデルライブラリ](https://ollama.com/library)',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-zh.webp',
    title: '智能家居控制的小型语言模型（2026年）',
    seoTitle: '智能家居与家电的小型语言模型怎么选（2026年）',
    intro:
      '参数量从几亿到约 40 亿的小型语言模型，可以在你自己的硬件上把说出或输入的指令转成设备动作。本文说明哪些规模可行、公开测试数据显示了什么、哪些指令根本不需要模型，以及哪些内容应排除在语音控制之外。',
    metaDescription:
      '哪些小型本地 AI 模型能控制智能家居或家电：Home Assistant 的工具支持要求、公开基准测试成绩、模型下载大小的参考数值，以及门锁、车库门和供暖等语音控制需要注意的安全事项。',
    twitterDescription: '面向智能家居指令的小型本地 AI 模型：公开的 Home Assistant 基准测试结果、哪些支持工具调用、哪些设备不应交给语音控制。',
    readTime: '约8分钟',
    educationalLevel: 'Intermediate',
    audience: '正在评估应为本地语音/自动化控制运行何种规模模型的智能家居用户和Home Assistant用户',
    primaryTerm: '智能家居 小型语言模型',
    targetKeywords: ['智能家居 小型语言模型', 'slm home assistant 控制', '小型llm 语音助手 本地', '函数调用模型 智能家居', '本地模型规模 家庭自动化'],
    leadAnswerBlock:
      '**本地控制智能家居，先用 Home Assistant 内置指令，只有自由表达才需要加一个小型本地 AI 模型。** 在一项公开基准测试中，Qwen3.5 4B 的成绩远高于参数量不足 20 亿的未微调模型。',
    quickAnswerTop: {
      zh: {
        question: '为什么智能家居使用小型语言模型而不是大型模型？',
        answer:
          '把指令转成设备动作是一项范围很窄的任务，较小的模型比大模型占用更少内存和算力，因此在同样的硬件上回应更快。Home Assistant 内置代理无需任何语言模型就能处理标准指令。模型有助于理解更自由的说法，但很小的未微调模型错误更多。',
        bullets: [
          '标准指令：Home Assistant 无需语言模型即可处理',
          '自由表达：支持工具调用的本地模型，例如 Qwen3.5 4B',
          '固定动作清单：小型微调模型，并在自己的设备上测试',
          '很小的未微调模型在公开基准测试中得分很低',
          '只开放你希望语音能够控制的设备',
          '任务范围狭窄：解析指令→调用设备函数，而非开放式推理',
          '更大的模型对开放式问题仍然有用，需要时可单独路由',
          '具体的当前模型推荐请参见模型推荐简明清单',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '为什么小模型在这里更胜一筹', anchor: 'why-small' },
      { label: '函数调用是关键能力', anchor: 'function-calling' },
      { label: '公开基准测试结果', anchor: 'benchmark' },
      { label: '适用于智能家电的小型模型', anchor: 'appliances' },
      { label: '小型模型的不足之处', anchor: 'limits' },
      { label: '门锁、供暖与警报要保持可控', anchor: 'safety' },
      { label: '这与模型推荐指南有何不同', anchor: 'differs' },
      { label: '常见问题', anchor: 'faq' },
      { label: '参考来源', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '小型语言模型（约 40 亿参数以内）能在本地硬件上把智能家居指令转成设备动作，但最小的未微调模型准确率明显下降。' },
      { type: 'plain-terms', content: '大型 AI 模型像知识面广但回答慢的通才；小模型像对硬件要求较低的专才。但很小且没有针对你的设备训练过的模型，常常选错动作。' },
    ],
    schemaExtras: {"inLanguage":"zh","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"小型语言模型"},{"@type":"Thing","name":"函数调用"},{"@type":"Thing","name":"家庭自动化AI"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '把指令转成设备动作是范围很窄的任务，小型本地 AI 模型可以胜任',
          'Home Assistant 内置代理会先处理标准指令，不需要语言模型',
          '在公开的 Home Assistant 基准测试小型住宅集上，Qwen3.5 4B 得分 88.3%，Qwen3 1.7B 为 60.2%，未微调的 FunctionGemma 270M 为 9.4%',
          'Home Assistant 的 AI 工具需要支持工具调用的模型；Ollama 模型库中的 Gemma 3 没有 tools 标签',
          '加语音控制前先检查开放了什么：门锁、车库门和供暖需要有意识地决定',
          '对于这项特定工作，函数调用的准确性比通识知识的广度更重要',
          '更大的模型对开放式问题仍然有用——需要时系统可单独路由过去',
          '[具体的当前模型推荐请参见智能家居控制最佳本地LLM模型简明清单](/zh/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: '为什么小模型在这里更胜一筹',
        content: '**当模型相对硬件过大时，语音控制就会显得迟缓：在同一台机器上，较小的模型每次回答占用的内存和算力更少。**',
        items: [
          '大型模型每生成一个token所需的计算量要大得多，这直接转化为在相同本地硬件上更慢的响应速度——表现为从说出指令到灯真正亮起之间可察觉的延迟。',
          '智能家居指令通常简短且结构化（"关闭卧室的灯""把温控器设到20度"），并不需要大型模型所提供的更广泛的推理能力或知识库。',
          '在本地运行小型模型也意味着更低的硬件要求——关于适合小型模型的设备与更大模型所需设备的区别，请参见本地智能家居最佳硬件指南。[本地智能家居硬件指南](/zh/smart-home/best-hardware-for-local-smart-home)。回答速度取决于硬件和开放设备的数量，请实际测量。',
          'Home Assistant 的[优先在本地处理指令](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)（Prefer handling commands locally）设置默认开启：内置代理先尝试处理每条指令并快速回应，只有它听不懂的指令才交给 AI 模型。',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: '函数调用是关键能力',
        content: '**对智能家居控制真正重要的能力是可靠的函数调用——把自然语言转化为对特定Home Assistant服务的、结构正确的调用，而不是通用的对话能力。** Home Assistant 只有在模型支持工具调用（即函数调用）时，才能让它控制设备。',
        items: [
          '支持工具调用的模型可以把“让客厅暖和一点”转成空调动作，但也可能选错设备或数值。',
          '在 [Ollama 集成](https://www.home-assistant.io/integrations/ollama/)中，只有支持工具的模型才能使用 AI 工具。默认模型是 qwen3:4b-instruct，Home Assistant 提醒较小的本地模型更容易出错，有些小模型在启用 AI 工具后聊天质量会变差。Ollama 默认未选任何工具集：请在“AI tools”下选择“Device control”。',
          '这也正是智能家居特有的幻觉风险显现的地方——关于如何将模型约束到实际可用的实体，请参见减少家庭自动化中LLM幻觉的指南。',
          '在小型模型之间做选择时，应根据候选模型在你具体实体列表上的函数调用准确性来评估，而不是依据通用的基准分数。',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: '公开基准测试结果',
        content:
          '**在社区项目 [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md) 中，40 亿参数级别以下的结果差异很大：Ministral 3 3B 接近 4B 模型，而 Qwen3 1.7B 和未微调的 FunctionGemma 270M 得分低得多。** 小型住宅集含 196 个任务，每个通常少于 5 个实体；完整集含 460 个任务，住宅规模更大。',
        columns: ['模型', '小型住宅集', '完整集'],
        rows: [
          { '模型': 'Qwen3.5 4B', '小型住宅集': '88.3%', '完整集': '81.1%' },
          { '模型': 'Qwen3 4B（instruct）', '小型住宅集': '86.7%', '完整集': '71.7%' },
          { '模型': 'Ministral 3 3B', '小型住宅集': '81.6%', '完整集': '72.0%' },
          { '模型': 'hua-1.7b（Qwen3 1.7B 微调版）', '小型住宅集': '89.8%', '完整集': '68.0%' },
          { '模型': 'Gemma 4 E2B', '小型住宅集': '61.2%', '完整集': '45.2%' },
          { '模型': 'Qwen3 1.7B', '小型住宅集': '60.2%', '完整集': '35.9%' },
          { '模型': 'FunctionGemma 270M（未微调）', '小型住宅集': '9.4%', '完整集': '未测试' },
        ],
        items: [
          '这不是本站的测试。各项分数来自不同时间和软件环境，误差达数个百分点。',
          '硬件也不同：多数小型本地模型在 8GB 的 GeForce GTX 1070 上运行，FunctionGemma 仅用 CPU 运行，Gemma 4 E2B 运行时关闭了推理。',
          '该榜单上没有 Llama 3.2 1B/3B、Gemma 3 和 Phi-4-mini 的结果。',
          '在与 hua-1.7b 相同的环境下，榜单报告原版 Qwen3 1.7B 为 75.0%（小型住宅集）和 51.5%（完整集）。',
          '[hua-1.7b](https://github.com/nk3750/hua) 通过自带的服务器脚本运行，而不是 Ollama 集成。',
        ],
      },
      appliances: {
        id: 'appliances',
        title: '适用于智能家电的小型模型',
        content:
          '**智能家电的可选范围可低于 10 亿参数，但 2.7 亿参数模型需要按你的动作清单微调，约 40 亿参数的模型更能应对自由表达。** 选哪个取决于家电提供多少动作以及内存大小。',
        items: [
          '**FunctionGemma(Google,270M):** [针对函数调用调优的Gemma 3 270M变体](https://ai.google.dev/gemma/docs/functiongemma)。Google将智能家居列为适合“具有一组既定动作”的应用,并建议通过微调获得稳定的行为;它是指令到动作的模型,而不是聊天模型。（[模型卡](https://gemma.ai/models/functiongemma/model-card/)）',
          '**Home-FunctionGemma-270m(社区,270M):** 针对Home Assistant的Assist API的[FunctionGemma微调版](https://huggingface.co/acon96/Home-FunctionGemma-270m),已量化,适用于Raspberry Pi等低资源硬件。其模型卡未给出准确率基准,并适用Gemma许可证。模型卡列出的语言为英语、德语、西班牙语和法语，不含中文。[Home-LLM 集成](https://github.com/acon96/home-llm)是在 Home Assistant 中运行它的一种方式。',
          '**Qwen3 0.6B–4B(阿里巴巴):** 支持工具调用的模型系列;4B版本在[模型推荐清单](/zh/smart-home/best-local-llm-models-smart-home)中。Qwen3.5 4B 也在该清单中。',
          '**Llama 3.2 1B和3B(Meta):** 为设备端运行而设计,支持工具调用;3B版本同样在推荐清单中。适用 [Llama 3.2 社区许可](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct)。',
          '**Phi-4-mini（3.8B，微软，MIT 许可）：**支持工具调用；其[模型卡](https://huggingface.co/microsoft/Phi-4-mini-instruct)指出它有时会编造函数名。',
          '**Gemma 3 1B 与 4B：**可以聊天，但它们在 Ollama 模型库中没有 tools 标签，因此 Home Assistant 的 Ollama 集成无法用它们控制设备。Gemma 4 E2B 支持工具调用。',
          '模型接收的是文本而不是音频:先由独立的语音转文字步骤把口头指令转换成文本。在 Home Assistant 的[本地语音流程](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)中，Speech-to-Phrase 在 Home Assistant Green 或树莓派 4 上不到 1 秒，但只支持部分指令；Whisper 在树莓派 4 上约需 8 秒，在 Intel NUC 上不到 1 秒。',
          '如果你自行开发家电，请在执行任何动作前用代码检查模型输出是否在允许的动作和数值范围内。',
        ],
      },
      limits: {
        id: 'limits',
        title: '小型模型的不足之处',
        content: '**小型模型是结构化指令解析的正确选择，但不适合开放式问题、复杂的多步推理，或需要广泛世界知识的任务。**',
        items: [
          '如果你希望智能家居助手也能很好地回答一般性问题，一种常见模式是采用混合架构：将命令式输入路由给小型模型，把开放式问题路由给更大的模型（本地或其他方式）。',
          '相比大型模型，小型模型更容易误解含糊不清的措辞——清晰一致的指令措辞和范围明确的实体名称，可以降低这一风险，但无法消除。',
          '对于超出简单指令解析范围的自动化——跨多个传感器进行推理、判断某种异常模式是否值得发出通知——更大的模型可能确实值得付出额外的延迟，这取决于该自动化对时间的敏感程度。',
        ],
      },
      safety: {
        id: 'safety',
        title: '门锁、供暖与警报要保持可控',
        content:
          '**Home Assistant 会[自动开放常见设备](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)，包括灯、开关和遮盖类设备，车库门和大门也算遮盖类，因此加语音控制前请检查清单。**温控器和热水器也会自动开放；不希望语音更改的设备请取消开放。',
        items: [
          '门锁、报警面板和脚本在你手动开放之前不会开放。仅在深思熟虑后开放，且不要让开锁或开门只凭一句语音指令完成。',
          '只开放必需的实体（[最佳实践](https://www.home-assistant.io/voice_control/best_practices/)），并考虑关闭自动开放新实体的选项。',
          '[Ollama 集成](https://www.home-assistant.io/integrations/ollama/)中的“Home Assistant”工具集能访问所有实体，包括从未开放的实体。它面向管理员，不适用于语音终端；语音请使用“Device control”工具集。',
          '供暖上限、烟雾与一氧化碳警报器以及安全切断应保留在设备本身，不要依赖模型。',
          '只有语音识别、模型和语音合成都在本地运行时，指令才会留在你的网络内。云端模型或云端语音服务会把数据发到外部，下载和更新也需要联网。',
        ],
      },
      differs: {
        id: 'differs',
        title: '这与模型推荐指南有何不同',
        content: '**本文解释了为什么小型模型是智能家居控制的正确架构选择；模型推荐简明清单则推荐了当前应实际使用的具体模型。**',
        items: [
          '如果你想了解小型模型推荐背后的推理逻辑，请先阅读本文。',
          '有关当前推荐的具体模型及其硬件要求，请参见智能家居控制最佳本地LLM模型指南。',
          '手机和平板是另一类硬件场景，其小型语言模型请见[移动端大模型指南](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm)。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '在智能家居控制方面，小型语言模型是否比大型模型准确性更低？', a: '如果没有针对任务调整，往往如此：在 Home LLM Leaderboard 的小型住宅集上，Qwen3 1.7B 得分 60.2%，Qwen3.5 4B 为 88.3%。微调可以弥补大部分差距：Qwen3 1.7B 的微调版 hua-1.7b 在该集上得分 89.8%，但在完整集上为 68.0%，而 Qwen3.5 4B 为 81.1%。在与 hua-1.7b 相同的环境下，榜单报告原版 Qwen3 1.7B 为 75.0%（小型住宅集）和 51.5%（完整集）。' },
          { q: '本文所说的"小型"语言模型指多大的规模？', a: '本文指参数量从几亿到约 40 亿的模型。Google 的 FunctionGemma 有 2.7 亿参数，处于下限。' },
          { q: '我可以在树莓派上运行小型模型吗？', a: '非常小的模型可以在树莓派上运行，但速度较慢——关于树莓派与迷你主机在这项工作负载上的权衡，请参见本地智能家居最佳硬件指南。Home-FunctionGemma-270m 为这类硬件做了量化。' },
          { q: '开放式问题和指令是否需要不同的模型？', a: '许多系统会分别路由这两类请求——小型模型快速处理指令解析，而如果你想要更广泛的对话能力，开放式问题可以路由给更大的本地或云端模型。这是一种架构选择，而非硬性要求。' },
          { q: '这与减少家庭自动化中的幻觉有什么关系？', a: '把模型限定在已知设备清单内，可以减少它混淆的对象，但小模型仍然错误更多，单靠模型大小无法避免错误。具体方法见减少幻觉指南。' },
          { q: '我应该使用哪些具体的小型模型？', a: '本文在“适用于智能家电的小型模型”一节列出了示例模型;如需包含Ollama标签和硬件档位、面向Home Assistant的推荐清单,请参阅智能家居控制最佳本地LLM模型指南。' },
          { q: '小型模型需要的内存更少吗？', a: '是的。在 Ollama 模型库中，FunctionGemma 下载约 0.3GB，Qwen3 1.7B 约 1.4GB，Qwen3 4B 约 2.5GB。运行时还需要上下文内存，Home Assistant 默认上下文为 8,192 个词元。' },
          { q: '哪些小型设备端模型能理解智能家电的日常语言指令?', a: '自由表达可先从约 40 亿参数、支持工具调用的模型开始，例如 Qwen3.5 4B。固定动作清单则可考虑 Home-FunctionGemma-270m 这类小型微调模型。公开结果只覆盖部分模型，请在自己的设备上测试。' },
          { q: '2.7亿参数的模型能在家电级设备上运行吗?', a: '就体积而言,它适合低资源硬件:社区模型Home-FunctionGemma-270m已针对Raspberry Pi等设备做了量化。内存占用和延迟需要你在自己的硬件上自行测量;Google建议通过微调获得稳定的行为。FunctionGemma 下载约 0.3GB；未微调时它在公开的 Home Assistant 基准测试中得分 9.4%。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[智能家居控制最佳本地LLM模型](/zh/smart-home/best-local-llm-models-smart-home) — 具体的当前模型推荐',
          '[减少家庭自动化中的LLM幻觉](/zh/smart-home/reducing-llm-hallucinations-home-automation) — 约束模型以避免错误',
          '[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide) — 完整的本地LLM技术栈',
          '[移动端大模型：Phi、Gemma、SmolLM](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 移动硬件上的小型语言模型',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Home Assistant：Ollama 集成](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant：AI 对话代理与本地指令处理](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant：向语音助手开放设备](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant：语音控制最佳实践](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant：完全本地的语音助手](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard（home-assistant-datasets）](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[FunctionGemma 模型卡](https://gemma.ai/models/functiongemma/model-card/)',
          '[Home-FunctionGemma-270m 模型卡](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Phi-4-mini 模型卡](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Ollama 模型库](https://ollama.com/library)',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-es.webp',
    title: 'Modelos de lenguaje pequeños para el control del hogar inteligente (2026)',
    seoTitle: 'Modelos de lenguaje pequeños: hogar inteligente (2026)',
    intro:
      'Los modelos de lenguaje pequeños, desde unos cientos de millones hasta unos 4.000 millones de parámetros, pueden convertir un comando hablado o escrito en una acción de un dispositivo en tu propio hardware. Este artículo explica qué tamaños funcionan, qué muestran las pruebas públicas, qué comandos no necesitan ningún modelo y qué conviene dejar fuera del control por voz.',
    metaDescription:
      'Qué modelos pequeños de IA local controlan la casa o un electrodoméstico: herramientas en Home Assistant, resultados públicos, tamaños y seguridad.',
    twitterDescription:
      'Modelos pequeños de IA local para el hogar inteligente: qué muestra un benchmark público de Home Assistant, cuáles admiten herramientas y qué proteger.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience:
      'Propietarios de hogar inteligente y usuarios de Home Assistant que evalúan qué tamaño de modelo ejecutar para el control local por voz/automatización',
    primaryTerm: 'modelos de lenguaje pequenos hogar inteligente',
    targetKeywords: [
      'modelos de lenguaje pequenos hogar inteligente',
      'slm control home assistant',
      'llm pequeno asistente de voz local',
      'modelo function calling hogar inteligente',
      'tamano modelo local automatizacion hogar',
    ],
    leadAnswerBlock:
      '**Para controlar la casa en local, empieza con los comandos integrados de Home Assistant y añade un modelo pequeño de IA local solo para frases libres.** En un benchmark público, Qwen3.5 4B obtuvo mucho más que los modelos sin ajustar de menos de 2.000 millones de parámetros.',
    quickAnswerTop: {
      es: {
        question:
          '¿Por qué los hogares inteligentes usan modelos de lenguaje pequeños en lugar de grandes?',
        answer:
          'Convertir un comando en una acción es una tarea acotada, y un modelo más pequeño necesita menos memoria y cómputo que uno grande, así que responde antes en el mismo hardware. El agente integrado de Home Assistant atiende los comandos estándar sin ningún modelo de lenguaje. Un modelo ayuda con frases más libres, pero los muy pequeños sin ajustar cometen más errores.',
        bullets: [
          'Comandos estándar: Home Assistant los atiende sin modelo de lenguaje',
          'Frases libres: un modelo local con herramientas, por ejemplo Qwen3.5 4B',
          'Listas de acciones fijas: modelos pequeños ajustados, probados en tus dispositivos',
          'Los muy pequeños sin ajustar puntuaron bajo en un benchmark público',
          'Expón solo los dispositivos que la voz deba alcanzar',
          'La tarea es acotada: analizar el comando → llamar a la función del dispositivo, no razonamiento abierto',
          'Los modelos más grandes siguen siendo útiles para preguntas abiertas, enrutadas por separado si es necesario',
          'Consulta la lista breve de modelos recomendados para recomendaciones actuales y específicas',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Por qué lo pequeño gana aquí', anchor: 'why-small' },
      { label: 'La llamada a funciones es la capacidad clave', anchor: 'function-calling' },
      { label: 'Resultados de benchmarks públicos', anchor: 'benchmark' },
      { label: 'Modelos pequeños para electrodomésticos inteligentes', anchor: 'appliances' },
      { label: 'Dónde los modelos pequeños se quedan cortos', anchor: 'limits' },
      { label: 'Mantén bajo control cerraduras, calefacción y alarmas', anchor: 'safety' },
      { label: 'En qué se diferencia de la guía de modelos recomendados', anchor: 'differs' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Los modelos de lenguaje pequeños (hasta unos 4.000 millones de parámetros) pueden convertir comandos del hogar en acciones en hardware local, pero la precisión cae mucho en los más pequeños sin ajustar.' },
      { type: 'plain-terms', content: 'Un modelo de IA grande es como un generalista que sabe mucho pero tarda más en responder. Un modelo pequeño es como un especialista que necesita menos hardware. Uno muy pequeño que no se haya entrenado con tus dispositivos elegirá a menudo la acción equivocada.' },
    ],
    schemaExtras: {"inLanguage":"es","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"Modelos de lenguaje pequeños"},{"@type":"Thing","name":"Llamada a funciones"},{"@type":"Thing","name":"IA para automatización del hogar"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Convertir un comando en una acción es una tarea acotada que los modelos pequeños de IA local pueden hacer',
          'El agente integrado de Home Assistant atiende primero los comandos estándar, sin modelo de lenguaje',
          'En el conjunto de casa pequeña de un benchmark público de Home Assistant, Qwen3.5 4B logró 88,3 %, Qwen3 1.7B 60,2 % y FunctionGemma 270M sin ajustar 9,4 %',
          'Las herramientas de IA de Home Assistant necesitan un modelo compatible; Gemma 3 no tiene la etiqueta tools en la biblioteca de Ollama',
          'Revisa qué está expuesto antes de añadir voz: cerraduras, puertas de garaje y calefacción requieren decisiones conscientes',
          'La precisión de la llamada a funciones importa más que la amplitud del conocimiento general para esta tarea específica',
          'Los modelos más grandes siguen siendo útiles para preguntas abiertas — una configuración puede enrutar a uno por separado si es necesario',
          '[Para recomendaciones actuales y específicas, consulta la lista breve de los mejores modelos LLM locales para el control del hogar inteligente](/es/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'Por qué lo pequeño gana aquí',
        content:
          '**El control por voz se siente lento cuando el modelo es demasiado grande para el hardware: en la misma máquina, un modelo más pequeño necesita menos memoria y cómputo por respuesta que uno grande.**',
        items: [
          'Un modelo grande necesita sustancialmente más cómputo por token generado, lo que se traduce directamente en respuestas más lentas en el mismo hardware local — perceptible como un retraso entre decir un comando y que la luz realmente se encienda.',
          'Los comandos del hogar inteligente suelen ser cortos y estructurados ("apaga las luces del dormitorio", "pon el termostato a 20 grados"), lo que no requiere el razonamiento más amplio ni la base de conocimiento que aporta un modelo grande.',
          'Ejecutar un modelo pequeño localmente también implica menores requisitos de hardware — consulta la guía del mejor hardware para un hogar inteligente local para ver cómo es un equipo capaz de ejecutar modelos pequeños frente a lo que necesitaría uno para modelos más grandes. [mejor hardware para un hogar inteligente local](/es/smart-home/best-hardware-for-local-smart-home). La rapidez depende de tu hardware y de cuántos dispositivos expongas, así que mídela.',
          'El ajuste de Home Assistant [preferir el procesamiento local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) («Prefer handling commands locally») viene activado: el agente integrado intenta cada comando primero y responde rápido, y solo los que no entiende pasan al modelo de IA.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'La llamada a funciones es la capacidad clave',
        content:
          '**La capacidad que realmente importa para el control del hogar inteligente es la llamada a funciones fiable — convertir lenguaje natural en una llamada correctamente estructurada a un servicio específico de Home Assistant, no la capacidad conversacional general.** Home Assistant solo permite que un modelo controle dispositivos si admite herramientas, también llamadas llamada a funciones.',
        items: [
          'Un modelo con herramientas puede traducir «calienta el salón» en una acción de climatización, pero también puede elegir el dispositivo o el valor equivocado.',
          'En la [integración de Ollama](https://www.home-assistant.io/integrations/ollama/), solo los modelos que admiten herramientas pueden usar las herramientas de IA. El modelo predeterminado es qwen3:4b-instruct, Home Assistant advierte que los modelos locales pequeños se equivocan más, y algunos conversan peor cuando las herramientas están activas. En Ollama no hay ningún conjunto seleccionado al principio: en «AI tools», elige «Device control».',
          'Aquí es también donde aparece específicamente el riesgo de alucinación para hogares inteligentes — consulta la guía sobre cómo reducir las alucinaciones de LLM en la automatización del hogar para saber cómo restringir un modelo a las entidades realmente disponibles.',
          'Evalúa un modelo candidato según la precisión de la llamada a funciones para tu lista específica de entidades, no según puntuaciones de benchmark generales, al elegir entre modelos pequeños.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'Resultados de benchmarks públicos',
        content:
          '**En el [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md), un proyecto de la comunidad, los resultados por debajo de la clase 4B varían mucho: Ministral 3 3B se acerca a los modelos 4B, mientras que Qwen3 1.7B y FunctionGemma 270M sin ajustar puntúan mucho menos.** El conjunto de casa pequeña tiene 196 tareas con normalmente menos de 5 entidades; el completo tiene 460 tareas en casas más grandes.',
        columns: ['Modelo', 'Casa pequeña', 'Conjunto completo'],
        rows: [
          { Modelo: 'Qwen3.5 4B', 'Casa pequeña': '88,3 %', 'Conjunto completo': '81,1 %' },
          { Modelo: 'Qwen3 4B (instruct)', 'Casa pequeña': '86,7 %', 'Conjunto completo': '71,7 %' },
          { Modelo: 'Ministral 3 3B', 'Casa pequeña': '81,6 %', 'Conjunto completo': '72,0 %' },
          { Modelo: 'hua-1.7b (ajuste de Qwen3 1.7B)', 'Casa pequeña': '89,8 %', 'Conjunto completo': '68,0 %' },
          { Modelo: 'Gemma 4 E2B', 'Casa pequeña': '61,2 %', 'Conjunto completo': '45,2 %' },
          { Modelo: 'Qwen3 1.7B', 'Casa pequeña': '60,2 %', 'Conjunto completo': '35,9 %' },
          { Modelo: 'FunctionGemma 270M (sin ajustar)', 'Casa pequeña': '9,4 %', 'Conjunto completo': 'no probado' },
        ],
        items: [
          'No son nuestras pruebas. Las puntuaciones son de fechas y montajes distintos y tienen márgenes de error de varios puntos.',
          'El hardware varía: la mayoría de los modelos locales pequeños se ejecutaron en una GeForce GTX 1070 de 8 GB, FunctionGemma solo en CPU y Gemma 4 E2B con el razonamiento desactivado.',
          'Llama 3.2 1B y 3B, Gemma 3 y Phi-4-mini no tienen resultado en esta clasificación.',
          'Con el mismo montaje que hua-1.7b, la clasificación da al Qwen3 1.7B original 75,0 % (casa pequeña) y 51,5 % (completo).',
          '[hua-1.7b](https://github.com/nk3750/hua) se ejecuta con su propio script de servidor, no con la integración de Ollama.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'Modelos pequeños para electrodomésticos inteligentes',
        content:
          '**Para electrodomésticos, el rango baja de 1.000 millones de parámetros, pero un modelo de 270M necesita ajuste a tu lista de acciones, mientras que los de unos 4B toleran mejor las frases libres.** Cuál encaja depende de cuántas acciones ofrece el aparato y de su memoria.',
        items: [
          '**FunctionGemma (Google, 270M):** una [variante de Gemma 3 270M ajustada para llamada a funciones](https://ai.google.dev/gemma/docs/functiongemma). Google menciona el hogar inteligente como caso adecuado para aplicaciones con «un conjunto definido de acciones» y recomienda el fine-tuning para un comportamiento consistente; es un modelo de orden a acción, no un modelo de chat. ([ficha del modelo](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (comunidad, 270M):** un [fine-tune de FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) para la API Assist de Home Assistant, cuantizado para hardware de pocos recursos como una Raspberry Pi. Su ficha no indica benchmarks de precisión y se rige por la licencia Gemma. Su ficha indica inglés, alemán, español y francés. La [integración Home-LLM](https://github.com/acon96/home-llm) es una forma de ejecutarlo en Home Assistant.',
          '**Qwen3 0.6B–4B (Alibaba):** una familia de modelos con soporte de llamada a herramientas; el tamaño 4B figura en la [selección de modelos](/es/smart-home/best-local-llm-models-smart-home). Qwen3.5 4B también está en esa selección.',
          '**Llama 3.2 1B y 3B (Meta):** diseñados para ejecutarse en el dispositivo, con soporte de llamada a herramientas; el tamaño 3B también figura en la selección. Se distribuyen bajo la [licencia comunitaria de Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B, Microsoft, licencia MIT):** admite llamada a herramientas; su [ficha del modelo](https://huggingface.co/microsoft/Phi-4-mini-instruct) señala que a veces puede inventar nombres de funciones.',
          '**Gemma 3 1B y 4B:** pueden conversar, pero su entrada en la biblioteca de Ollama no tiene la etiqueta tools, así que la integración de Ollama de Home Assistant no puede usarlos para controlar dispositivos. Gemma 4 E2B sí admite herramientas.',
          'El modelo recibe texto, no audio: un paso independiente de voz a texto convierte primero la orden hablada en texto. En el [canal de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) de Home Assistant, Speech-to-Phrase tarda menos de un segundo en un Home Assistant Green o una Raspberry Pi 4, pero solo admite parte de los comandos; Whisper tarda unos 8 segundos en una Pi 4 y menos de un segundo en un Intel NUC.',
          'Si construyes tu propio aparato, comprueba en el código cada salida del modelo contra las acciones y los rangos de valores permitidos antes de accionar nada.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Dónde los modelos pequeños se quedan cortos',
        content:
          '**Los modelos pequeños son la opción correcta para el análisis de comandos estructurados, no para preguntas abiertas, razonamiento complejo de varios pasos, ni tareas que requieran conocimiento amplio del mundo.**',
        items: [
          'Si quieres que tu asistente de hogar inteligente también responda bien a preguntas generales, una configuración híbrida que enrute la entrada tipo comando a un modelo pequeño y las preguntas abiertas a un modelo más grande (local o no) es un patrón común.',
          'Los modelos pequeños son más propensos que los grandes a malinterpretar frases ambiguas — una redacción de comandos clara y consistente, junto con nombres de entidades bien delimitados, reduce este riesgo, pero no lo elimina.',
          'Para automatizaciones más allá del simple análisis de comandos — razonar a través de varios sensores, decidir si un patrón inusual justifica una notificación — un modelo más grande puede realmente valer la latencia adicional, dependiendo de lo sensible al tiempo que sea la automatización.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Mantén bajo control cerraduras, calefacción y alarmas',
        content:
          '**Home Assistant [expone automáticamente los dispositivos habituales](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/), como luces, interruptores y cubiertas, y las puertas de garaje y portones cuentan como cubiertas: revisa la lista antes de añadir voz.** Los termostatos y calentadores de agua también se exponen automáticamente; deja de exponer los que no quieras cambiar por voz.',
        items: [
          'Las cerraduras, los paneles de alarma y los scripts no se exponen hasta que tú lo hagas. Hazlo solo de forma deliberada y no dejes que desbloquear o abrir dependa de una sola orden de voz.',
          'Expón las menos entidades posibles ([buenas prácticas](https://www.home-assistant.io/voice_control/best_practices/)) y valora desactivar la exposición de entidades nuevas.',
          'El conjunto de herramientas «Home Assistant» de la [integración de Ollama](https://www.home-assistant.io/integrations/ollama/) alcanza todas las entidades, incluso las nunca expuestas. Está pensado para administradores, no para satélites de voz; usa el conjunto «Device control» para la voz.',
          'Mantén los límites de calefacción, los detectores de humo y CO y los cortes de seguridad en los propios aparatos; no dependas de un modelo para ello.',
          'Los comandos se quedan en tu red solo si el reconocimiento de voz, el modelo y la síntesis de voz se ejecutan en local. Un modelo o servicio de voz en la nube envía datos fuera, y las descargas y actualizaciones usan internet.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'En qué se diferencia de la guía de modelos recomendados',
        content:
          '**Este artículo explica por qué los modelos pequeños son la elección arquitectónica correcta para el control del hogar inteligente; la lista breve de modelos recomendados sugiere modelos actuales específicos para ejecutar.**',
        items: [
          'Lee primero este artículo si quieres entender el razonamiento detrás de la recomendación de modelos pequeños.',
          'Ve a la guía de los mejores modelos LLM locales para el control del hogar inteligente para modelos específicos y actualmente recomendados, junto con sus requisitos de hardware.',
          'Para modelos de lenguaje pequeños en móviles y tabletas, otro contexto de hardware, consulta la guía de [modelos LLM móviles](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Es un modelo de lenguaje pequeño menos preciso que uno grande para el control del hogar inteligente?', a: 'A menudo sí, si no está ajustado a la tarea: en el conjunto de casa pequeña del Home LLM Leaderboard, Qwen3 1.7B logró 60,2 % frente a 88,3 % de Qwen3.5 4B. El ajuste puede cerrar gran parte de la brecha: hua-1.7b, un Qwen3 1.7B ajustado, logró 89,8 % en ese conjunto, pero 68,0 % frente a 81,1 % en el completo. Con el mismo montaje que hua-1.7b, la clasificación da al Qwen3 1.7B original 75,0 % (casa pequeña) y 51,5 % (completo).' },
          { q: '¿Qué tamaño cuenta aquí como un modelo de lenguaje "pequeño"?', a: 'Aquí, modelos desde unos cientos de millones hasta unos 4.000 millones de parámetros. FunctionGemma de Google, con 270 millones, está en el extremo bajo.' },
          { q: '¿Puedo ejecutar un modelo pequeño en una Raspberry Pi?', a: 'Los modelos muy pequeños pueden ejecutarse en una Pi, aunque lentamente — consulta la guía del mejor hardware para un hogar inteligente local para ver los compromisos entre una Pi y un mini PC para esta carga de trabajo. Home-FunctionGemma-270m está cuantizado para ese hardware.' },
          { q: '¿Necesito un modelo diferente para preguntas abiertas frente a comandos?', a: 'Muchas configuraciones enrutan ambos de forma diferente — un modelo pequeño gestiona el análisis de comandos rápidamente, mientras que las preguntas abiertas pueden ir a un modelo local o en la nube más grande si quieres una capacidad conversacional más amplia. Esto es una elección de arquitectura, no un requisito.' },
          { q: '¿Cómo se relaciona esto con la reducción de alucinaciones en la automatización del hogar?', a: 'Limitar un modelo a una lista de dispositivos conocida le da menos cosas que confundir, pero los modelos pequeños cometen igualmente más errores, así que el tamaño por sí solo no los evita. Consulta la guía para reducir alucinaciones.' },
          { q: '¿Qué modelos pequeños específicos debería usar?', a: 'Este artículo cita modelos de ejemplo en la sección «Modelos pequeños para electrodomésticos inteligentes»; para la selección centrada en Home Assistant con etiquetas de Ollama y niveles de hardware, consulta la guía de los mejores modelos LLM locales para el control del hogar inteligente.' },
          { q: '¿Necesita un modelo pequeño menos RAM?', a: 'Sí. En la biblioteca de Ollama, FunctionGemma es una descarga de unos 0,3 GB, Qwen3 1.7B de unos 1,4 GB y Qwen3 4B de unos 2,5 GB. Ejecutarlo requiere además memoria para el contexto, que en Home Assistant es de 8.192 tokens por defecto.' },
          { q: '¿Qué modelos pequeños en el dispositivo entienden órdenes cotidianas para electrodomésticos inteligentes?', a: 'Para frases libres, empieza con un modelo de unos 4B con herramientas, como Qwen3.5 4B. Para una lista de acciones fija, un modelo pequeño ajustado como Home-FunctionGemma-270m puede ser candidato. Los resultados públicos solo cubren algunos de estos modelos, así que prueba en tus dispositivos.' },
          { q: '¿Puede un modelo de 270 millones de parámetros ejecutarse en un dispositivo de tipo electrodoméstico?', a: 'Su tamaño lo convierte en candidato para hardware de pocos recursos: el modelo comunitario Home-FunctionGemma-270m está cuantizado para dispositivos como la Raspberry Pi. Mide memoria y latencia en tu propio hardware; Google recomienda el fine-tuning para un comportamiento consistente. FunctionGemma es una descarga de unos 0,3 GB; sin ajustar obtuvo 9,4 % en un benchmark público de Home Assistant.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Los mejores modelos LLM locales para el control del hogar inteligente](/es/smart-home/best-local-llm-models-smart-home) — recomendaciones específicas de modelos actuales',
          '[Reducir las alucinaciones de LLM en la automatización del hogar](/es/smart-home/reducing-llm-hallucinations-home-automation) — restringir modelos para evitar errores',
          '[Ejecuta tu hogar inteligente con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide) — la pila completa de LLM local',
          '[Modelos LLM móviles: Phi, Gemma, SmolLM](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — modelos de lenguaje pequeños en hardware móvil',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Home Assistant: integración de Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: agente de IA y gestión local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: exponer dispositivos a asistentes de voz](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: buenas prácticas de voz](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: asistente de voz totalmente local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[Ficha del modelo FunctionGemma](https://gemma.ai/models/functiongemma/model-card/)',
          '[Ficha del modelo Home-FunctionGemma-270m](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Ficha del modelo Phi-4-mini](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library)',
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-pt.webp',
    title: 'Modelos de linguagem pequenos para o controle da casa inteligente (2026)',
    seoTitle: 'Modelos de linguagem pequenos: casa inteligente (2026)',
    intro:
      'Modelos de linguagem pequenos, de algumas centenas de milhões até cerca de 4 bilhões de parâmetros, podem transformar um comando falado ou digitado em uma ação de um dispositivo no seu próprio hardware. Este artigo explica quais tamanhos funcionam, o que os testes públicos mostram, quais comandos não precisam de modelo e o que deixar fora do controle por voz.',
    metaDescription:
      'Quais modelos pequenos de IA local controlam a casa ou um aparelho: ferramentas no Home Assistant, resultados públicos, tamanhos e segurança.',
    twitterDescription:
      'Modelos pequenos de IA local para a casa inteligente: o que mostra um benchmark público do Home Assistant, quais aceitam ferramentas e o que proteger.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience:
      'Donos de casa inteligente e usuários do Home Assistant avaliando qual tamanho de modelo executar para o controle local de voz/automação',
    primaryTerm: 'modelos de linguagem pequenos casa inteligente',
    targetKeywords: [
      'modelos de linguagem pequenos casa inteligente',
      'slm controle home assistant',
      'llm pequeno assistente de voz local',
      'modelo function calling casa inteligente',
      'tamanho modelo local automacao residencial',
    ],
    leadAnswerBlock:
      '**Para controlar a casa localmente, comece pelos comandos integrados do Home Assistant e adicione um modelo pequeno de IA local só para frases livres.** Em um benchmark público, o Qwen3.5 4B foi muito melhor que modelos sem ajuste com menos de 2 bilhões de parâmetros.',
    quickAnswerTop: {
      pt: {
        question: 'Por que casas inteligentes usam modelos de linguagem pequenos em vez de grandes?',
        answer:
          'Transformar um comando em uma ação é uma tarefa restrita, e um modelo menor precisa de menos memória e processamento que um grande, por isso responde antes no mesmo hardware. O agente integrado do Home Assistant atende comandos padrão sem nenhum modelo de linguagem. Um modelo ajuda com frases mais livres, mas os muito pequenos sem ajuste erram mais.',
        bullets: [
          'Comandos padrão: o Home Assistant os atende sem modelo de linguagem',
          'Frases livres: um modelo local com ferramentas, por exemplo Qwen3.5 4B',
          'Listas de ações fixas: modelos pequenos ajustados, testados nos seus dispositivos',
          'Os muito pequenos sem ajuste tiveram notas baixas em um benchmark público',
          'Exponha só os dispositivos que a voz deve alcançar',
          'A tarefa é restrita: analisar o comando → chamar a função do dispositivo, não raciocínio aberto',
          'Modelos maiores continuam úteis para perguntas abertas, roteados separadamente se necessário',
          'Veja a lista curta de modelos recomendados para recomendações específicas e atuais',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Por que o pequeno vence o grande aqui', anchor: 'why-small' },
      { label: 'A chamada de função é a capacidade-chave', anchor: 'function-calling' },
      { label: 'Resultados de benchmarks públicos', anchor: 'benchmark' },
      { label: 'Modelos pequenos para eletrodomésticos inteligentes', anchor: 'appliances' },
      { label: 'Onde os modelos pequenos ficam aquém', anchor: 'limits' },
      { label: 'Mantenha fechaduras, aquecimento e alarmes sob controle', anchor: 'safety' },
      { label: 'Como isso difere do guia de modelos recomendados', anchor: 'differs' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Modelos de linguagem pequenos (até cerca de 4 bilhões de parâmetros) podem converter comandos da casa em ações em hardware local, mas a precisão cai muito nos menores sem ajuste.' },
      { type: 'plain-terms', content: 'Um modelo de IA grande é como um generalista que sabe muito, mas demora mais para responder. Um modelo pequeno é como um especialista que precisa de menos hardware. Um muito pequeno, não treinado nos seus dispositivos, costuma escolher a ação errada.' },
    ],
    schemaExtras: {"inLanguage":"pt-BR","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"Modelos de linguagem pequenos"},{"@type":"Thing","name":"Chamada de função"},{"@type":"Thing","name":"IA para automação residencial"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Transformar um comando em uma ação é uma tarefa restrita que modelos pequenos de IA local conseguem fazer',
          'O agente integrado do Home Assistant atende primeiro os comandos padrão, sem modelo de linguagem',
          'No conjunto de casa pequena de um benchmark público do Home Assistant, o Qwen3.5 4B fez 88,3%, o Qwen3 1.7B 60,2% e o FunctionGemma 270M sem ajuste 9,4%',
          'As ferramentas de IA do Home Assistant exigem modelo compatível; o Gemma 3 não tem a etiqueta tools na biblioteca do Ollama',
          'Confira o que está exposto antes de adicionar voz: fechaduras, portões de garagem e aquecimento exigem decisões conscientes',
          'A precisão de chamada de função importa mais do que a amplitude de conhecimento geral para esse trabalho específico',
          'Modelos maiores continuam úteis para perguntas abertas — uma configuração pode rotear para um separadamente, se necessário',
          '[Para recomendações específicas e atuais, veja a lista curta dos melhores modelos LLM locais para o controle da casa inteligente](/pt/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'Por que o pequeno vence o grande aqui',
        content:
          '**O controle por voz parece lento quando o modelo é grande demais para o hardware: na mesma máquina, um modelo menor precisa de menos memória e processamento por resposta que um grande.**',
        items: [
          'Um modelo grande precisa de substancialmente mais computação por token gerado, o que se traduz diretamente em respostas mais lentas no mesmo hardware local — perceptível como um atraso entre falar um comando e a luz realmente acender.',
          'Comandos de casa inteligente são tipicamente curtos e estruturados ("apague as luzes do quarto", "ajuste o termostato para 20 graus"), o que não exige o raciocínio mais amplo ou a base de conhecimento que um modelo grande oferece.',
          'Executar um modelo pequeno localmente também significa menores requisitos de hardware — veja o guia do melhor hardware para uma casa inteligente local para entender como é uma máquina capaz de rodar modelos pequenos em comparação com o que uma máquina para modelos maiores exigiria. [melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home). A velocidade depende do seu hardware e de quantos dispositivos você expõe, então meça.',
          'A configuração do Home Assistant [preferir o processamento local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) (“Prefer handling commands locally”) vem ligada: o agente integrado tenta cada comando primeiro e responde rápido, e só o que ele não entende vai para o modelo de IA.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'A chamada de função é a capacidade-chave',
        content:
          '**A capacidade que realmente importa para o controle da casa inteligente é a chamada de função confiável — transformar linguagem natural em uma chamada corretamente estruturada para um serviço específico do Home Assistant, não a capacidade conversacional geral.** O Home Assistant só deixa um modelo controlar dispositivos se ele aceitar ferramentas, também chamadas de chamada de função.',
        items: [
          'Um modelo com ferramentas pode traduzir “deixe a sala mais quente” em uma ação de climatização, mas também pode escolher o dispositivo ou o valor errado.',
          'Na [integração do Ollama](https://www.home-assistant.io/integrations/ollama/), só modelos que aceitam ferramentas podem usar as ferramentas de IA. O modelo padrão é o qwen3:4b-instruct, o Home Assistant avisa que modelos locais menores erram mais, e alguns conversam pior quando as ferramentas estão ativas. No Ollama, nenhum conjunto vem selecionado: em “AI tools”, escolha “Device control”.',
          'É também aqui que o risco de alucinação aparece especificamente para casas inteligentes — veja o guia sobre como reduzir alucinações de LLM na automação residencial para saber como restringir um modelo às entidades realmente disponíveis.',
          'Avalie um modelo candidato pela precisão de chamada de função para sua lista específica de entidades, não por pontuações gerais de benchmark, ao escolher entre modelos pequenos.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'Resultados de benchmarks públicos',
        content:
          '**No [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md), um projeto da comunidade, os resultados abaixo da classe 4B variam muito: o Ministral 3 3B chega perto dos modelos 4B, enquanto o Qwen3 1.7B e o FunctionGemma 270M sem ajuste ficam bem abaixo.** O conjunto de casa pequena tem 196 tarefas com normalmente menos de 5 entidades; o completo tem 460 tarefas em casas maiores.',
        columns: ['Modelo', 'Casa pequena', 'Conjunto completo'],
        rows: [
          { Modelo: 'Qwen3.5 4B', 'Casa pequena': '88,3%', 'Conjunto completo': '81,1%' },
          { Modelo: 'Qwen3 4B (instruct)', 'Casa pequena': '86,7%', 'Conjunto completo': '71,7%' },
          { Modelo: 'Ministral 3 3B', 'Casa pequena': '81,6%', 'Conjunto completo': '72,0%' },
          { Modelo: 'hua-1.7b (ajuste do Qwen3 1.7B)', 'Casa pequena': '89,8%', 'Conjunto completo': '68,0%' },
          { Modelo: 'Gemma 4 E2B', 'Casa pequena': '61,2%', 'Conjunto completo': '45,2%' },
          { Modelo: 'Qwen3 1.7B', 'Casa pequena': '60,2%', 'Conjunto completo': '35,9%' },
          { Modelo: 'FunctionGemma 270M (sem ajuste)', 'Casa pequena': '9,4%', 'Conjunto completo': 'não testado' },
        ],
        items: [
          'Não são testes nossos. As notas vêm de datas e montagens diferentes e têm margens de erro de vários pontos.',
          'O hardware varia: a maioria dos modelos locais pequenos rodou em uma GeForce GTX 1070 de 8 GB, o FunctionGemma só em CPU e o Gemma 4 E2B com o raciocínio desativado.',
          'Llama 3.2 1B e 3B, Gemma 3 e Phi-4-mini não têm resultado nesse ranking.',
          'Na mesma montagem do hua-1.7b, o ranking informa 75,0% (casa pequena) e 51,5% (completo) para o Qwen3 1.7B original.',
          '[hua-1.7b](https://github.com/nk3750/hua) roda com seu próprio script de servidor, não pela integração do Ollama.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'Modelos pequenos para eletrodomésticos inteligentes',
        content:
          '**Para aparelhos inteligentes, a faixa desce abaixo de 1 bilhão de parâmetros, mas um modelo de 270M precisa de ajuste à sua lista de ações, enquanto modelos de cerca de 4B lidam melhor com frases livres.** A escolha depende de quantas ações o aparelho oferece e da memória disponível.',
        items: [
          '**FunctionGemma (Google, 270M):** uma [variante do Gemma 3 270M ajustada para chamada de funções](https://ai.google.dev/gemma/docs/functiongemma). O Google cita a casa inteligente como caso adequado para aplicações com “um conjunto definido de ações” e recomenda fine-tuning para um comportamento consistente; é um modelo de comando para ação, não um modelo de chat. ([ficha do modelo](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (comunidade, 270M):** um [fine-tune do FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) para a API Assist do Home Assistant, quantizado para hardware com poucos recursos, como um Raspberry Pi. A ficha do modelo não traz benchmarks de precisão e ele segue a licença Gemma. A ficha lista inglês, alemão, espanhol e francês; o português não está incluído. A [integração Home-LLM](https://github.com/acon96/home-llm) é uma forma de executá-lo no Home Assistant.',
          '**Qwen3 0.6B–4B (Alibaba):** uma família de modelos com suporte a chamada de ferramentas; o tamanho 4B está na [seleção de modelos](/pt/smart-home/best-local-llm-models-smart-home). O Qwen3.5 4B também está nessa seleção.',
          '**Llama 3.2 1B e 3B (Meta):** projetados para rodar no dispositivo, com suporte a chamada de ferramentas; o tamanho 3B também está na seleção. Eles seguem a [licença comunitária do Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B, Microsoft, licença MIT):** aceita chamada de ferramentas; a [ficha do modelo](https://huggingface.co/microsoft/Phi-4-mini-instruct) alerta que às vezes ele pode inventar nomes de funções.',
          '**Gemma 3 1B e 4B:** conversam, mas a entrada deles na biblioteca do Ollama não tem a etiqueta tools, então a integração Ollama do Home Assistant não consegue usá-los para controlar dispositivos. O Gemma 4 E2B aceita ferramentas.',
          'O modelo recebe texto, não áudio: uma etapa separada de fala para texto converte primeiro o comando falado em texto. No [pipeline de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) do Home Assistant, o Speech-to-Phrase leva menos de um segundo em um Home Assistant Green ou Raspberry Pi 4, mas só cobre parte dos comandos; o Whisper leva cerca de 8 segundos em um Pi 4 e menos de um segundo em um Intel NUC.',
          'Se você construir seu próprio aparelho, confira no código cada saída do modelo contra as ações e faixas de valores permitidas antes de acionar qualquer coisa.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Onde os modelos pequenos ficam aquém',
        content:
          '**Modelos pequenos são a escolha certa para a análise de comandos estruturados, não para perguntas abertas, raciocínio complexo em múltiplas etapas, ou tarefas que exijam amplo conhecimento de mundo.**',
        items: [
          'Se você quer que seu assistente de casa inteligente também responda bem a perguntas gerais, uma configuração híbrida que roteia entradas do tipo comando para um modelo pequeno e perguntas abertas para um modelo maior (local ou não) é um padrão comum.',
          'Modelos pequenos são mais propensos do que os grandes a interpretar mal frases ambíguas — uma fraseologia de comando clara e consistente, junto com nomes de entidades bem delimitados, reduz esse risco, mas não o elimina.',
          'Para automações além da simples análise de comandos — raciocinar entre vários sensores, decidir se um padrão incomum justifica uma notificação — um modelo maior pode realmente valer a latência adicional, dependendo de quão sensível ao tempo a automação é.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Mantenha fechaduras, aquecimento e alarmes sob controle',
        content:
          '**O Home Assistant [expõe automaticamente os dispositivos comuns](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/), como luzes, interruptores e coberturas, e portões de garagem e portões contam como coberturas: confira a lista antes de adicionar voz.** Termostatos e aquecedores de água também são expostos automaticamente; remova a exposição dos que a voz não deve alterar.',
        items: [
          'Fechaduras, painéis de alarme e scripts ficam sem exposição até você expô-los. Faça isso só de forma deliberada e não deixe que destrancar ou abrir dependa apenas de um comando de voz.',
          'Exponha o mínimo de entidades necessário ([boas práticas](https://www.home-assistant.io/voice_control/best_practices/)) e considere desligar a exposição de entidades novas.',
          'O conjunto de ferramentas “Home Assistant” na [integração do Ollama](https://www.home-assistant.io/integrations/ollama/) alcança todas as entidades, inclusive as nunca expostas. É voltado a administradores, não a satélites de voz; para voz, use o conjunto “Device control”.',
          'Mantenha limites de aquecimento, detectores de fumaça e CO e desligamentos de segurança nos próprios aparelhos; não dependa de um modelo para isso.',
          'Os comandos ficam na sua rede só se o reconhecimento de voz, o modelo e a síntese de voz rodarem localmente. Um modelo ou serviço de voz na nuvem envia dados para fora, e downloads e atualizações usam a internet.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'Como isso difere do guia de modelos recomendados',
        content:
          '**Este artigo explica por que modelos pequenos são a escolha arquitetural certa para o controle da casa inteligente; a lista curta de modelos recomendados sugere modelos atuais específicos para executar.**',
        items: [
          'Leia este artigo primeiro se quiser entender o raciocínio por trás da recomendação de modelos pequenos.',
          'Acesse o guia dos melhores modelos LLM locais para o controle da casa inteligente para modelos específicos e atualmente recomendados, e seus requisitos de hardware.',
          'Para modelos de linguagem pequenos em celulares e tablets, outro contexto de hardware, veja o guia de [modelos LLM para dispositivos móveis](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Um modelo de linguagem pequeno é menos preciso do que um grande para o controle da casa inteligente?', a: 'Muitas vezes sim, se não for ajustado para a tarefa: no conjunto de casa pequena do Home LLM Leaderboard, o Qwen3 1.7B fez 60,2% contra 88,3% do Qwen3.5 4B. O ajuste pode fechar boa parte da diferença: o hua-1.7b, um Qwen3 1.7B ajustado, fez 89,8% nesse conjunto, mas 68,0% contra 81,1% no completo. Na mesma montagem do hua-1.7b, o ranking informa 75,0% (casa pequena) e 51,5% (completo) para o Qwen3 1.7B original.' },
          { q: 'Que tamanho conta como um modelo de linguagem "pequeno" aqui?', a: 'Aqui, modelos de algumas centenas de milhões até cerca de 4 bilhões de parâmetros. O FunctionGemma do Google, com 270 milhões, fica na ponta baixa.' },
          { q: 'Posso executar um modelo pequeno em um Raspberry Pi?', a: 'Modelos muito pequenos podem rodar em um Pi, embora lentamente — veja o guia do melhor hardware para uma casa inteligente local para os trade-offs entre um Pi e um mini PC para essa carga de trabalho. O Home-FunctionGemma-270m é quantizado para esse hardware.' },
          { q: 'Preciso de um modelo diferente para perguntas abertas versus comandos?', a: 'Muitas configurações roteiam os dois de forma diferente — um modelo pequeno lida com a análise de comandos rapidamente, enquanto perguntas abertas podem ir para um modelo local ou em nuvem maior se você quiser capacidade conversacional mais ampla. Essa é uma escolha de arquitetura, não uma exigência.' },
          { q: 'Como isso se relaciona com a redução de alucinações na automação residencial?', a: 'Limitar um modelo a uma lista conhecida de dispositivos dá menos coisas para confundir, mas modelos pequenos ainda erram mais, então o tamanho sozinho não evita erros. Veja o guia de redução de alucinações.' },
          { q: 'Quais modelos pequenos específicos devo usar?', a: 'Este artigo cita modelos de exemplo na seção “Modelos pequenos para eletrodomésticos inteligentes”; para a seleção focada em Home Assistant, com tags do Ollama e faixas de hardware, veja o guia dos melhores modelos LLM locais para o controle da casa inteligente.' },
          { q: 'Um modelo pequeno precisa de menos RAM?', a: 'Sim. Na biblioteca do Ollama, o FunctionGemma é um download de cerca de 0,3 GB, o Qwen3 1.7B cerca de 1,4 GB e o Qwen3 4B cerca de 2,5 GB. Para rodar, o modelo precisa também de memória para o contexto, que no Home Assistant é de 8.192 tokens por padrão.' },
          { q: 'Quais modelos pequenos no dispositivo entendem comandos do dia a dia para eletrodomésticos inteligentes?', a: 'Para frases mais livres, comece com um modelo de cerca de 4B com ferramentas, como o Qwen3.5 4B. Para uma lista de ações fixa, um modelo pequeno ajustado como o Home-FunctionGemma-270m pode ser um candidato. Os resultados públicos cobrem só parte desses modelos, então teste nos seus dispositivos.' },
          { q: 'Um modelo de 270 milhões de parâmetros pode rodar em um dispositivo do porte de um eletrodoméstico?', a: 'O tamanho o torna candidato para hardware com poucos recursos: o modelo da comunidade Home-FunctionGemma-270m é quantizado para dispositivos como o Raspberry Pi. Meça memória e latência no seu próprio hardware; o Google recomenda fine-tuning para um comportamento consistente. O FunctionGemma é um download de cerca de 0,3 GB; sem ajuste, fez 9,4% em um benchmark público do Home Assistant.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Os melhores modelos LLM locais para o controle da casa inteligente](/pt/smart-home/best-local-llm-models-smart-home) — recomendações específicas de modelos atuais',
          '[Reduzindo alucinações de LLM na automação residencial](/pt/smart-home/reducing-llm-hallucinations-home-automation) — restringindo modelos para evitar erros',
          '[Execute sua casa inteligente com um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide) — a stack completa de LLM local',
          '[Modelos LLM para celular: Phi, Gemma, SmolLM](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — modelos de linguagem pequenos em hardware móvel',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Home Assistant: integração do Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: agente de IA e processamento local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: expor dispositivos a assistentes de voz](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: boas práticas de voz](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: assistente de voz totalmente local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[Ficha do modelo FunctionGemma](https://gemma.ai/models/functiongemma/model-card/)',
          '[Ficha do modelo Home-FunctionGemma-270m](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Ficha do modelo Phi-4-mini](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library)',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-ar.webp',
    title: 'نماذج اللغة الصغيرة للتحكم في المنزل الذكي (⁨2026⁩)',
    seoTitle: 'نماذج اللغة الصغيرة للمنزل الذكي والأجهزة (2026)',
    intro:
      'يمكن لنماذج اللغة الصغيرة، من بضع مئات من ملايين المعلمات إلى نحو 4 مليارات، أن تحوّل أمرًا منطوقًا أو مكتوبًا إلى إجراء على جهاز فوق عتادك الخاص. يشرح هذا المقال الأحجام المناسبة، وما تُظهره بيانات الاختبار العامة، والأوامر التي لا تحتاج إلى أي نموذج، وما ينبغي إبعاده عن التحكم الصوتي.',
    metaDescription:
      'ما نماذج الذكاء الاصطناعي المحلي الصغيرة التي تتحكم بالمنزل أو الأجهزة: دعم الأدوات في Home Assistant، ونتائج معيارية عامة، وأحجام النماذج، والسلامة.',
    twitterDescription:
      'نماذج ذكاء اصطناعي محلي صغيرة لأوامر المنزل الذكي: نتائج معيار عام لـ Home Assistant، ومن يدعم الأدوات، وما يجب إبعاده عن التحكم الصوتي.',
    readTime: '8 دقائق قراءة',
    educationalLevel: 'Intermediate',
    audience:
      'أصحاب المنازل الذكية ومستخدمو Home Assistant الذين يقيّمون حجم النموذج المناسب للتشغيل من أجل التحكم الصوتي/الأتمتة محليًا',
    primaryTerm: 'نماذج اللغة الصغيرة المنزل الذكي',
    targetKeywords: [
      'نماذج اللغة الصغيرة المنزل الذكي',
      'slm home assistant تحكم',
      'llm صغير مساعد صوتي محلي',
      'نموذج استدعاء الوظائف المنزل الذكي',
      'حجم النموذج المحلي أتمتة المنزل',
    ],
    leadAnswerBlock:
      '**للتحكم المحلي بالمنزل الذكي، ابدأ بأوامر Home Assistant المدمجة، وأضف نموذج ذكاء اصطناعي محلي صغيرًا للعبارات الحرة فقط.** في معيار عام، تفوق Qwen3.5 4B بوضوح على النماذج غير المضبوطة التي تقل عن ملياري معلمة.',
    quickAnswerTop: {
      ar: {
        question: 'لماذا تستخدم المنازل الذكية نماذج لغة صغيرة بدلًا من الكبيرة؟',
        answer:
          'تحويل الأمر إلى إجراء على جهاز مهمة ضيقة، والنموذج الأصغر يحتاج ذاكرة وحوسبة أقل من الأكبر، فيستجيب أسرع على العتاد نفسه. يعالج الوكيل المدمج في Home Assistant الأوامر القياسية دون أي نموذج لغوي. يفيد النموذج مع العبارات الحرة، لكن النماذج الصغيرة جدًا غير المضبوطة تخطئ أكثر.',
        bullets: [
          'الأوامر القياسية: يعالجها Home Assistant دون نموذج لغوي',
          'العبارات الحرة: نموذج محلي يدعم الأدوات، مثل Qwen3.5 4B',
          'قوائم الإجراءات الثابتة: نماذج صغيرة مضبوطة، تُختبر على أجهزتك',
          'النماذج الصغيرة جدًا غير المضبوطة نالت درجات منخفضة في معيار عام',
          'اعرض فقط الأجهزة التي تريد أن يصل إليها التحكم الصوتي',
          'المهمة ضيقة: تحليل الأمر → استدعاء وظيفة الجهاز، وليست استدلالًا مفتوحًا',
          'تظل النماذج الأكبر مفيدة للأسئلة المفتوحة، ويتم توجيهها بشكل منفصل عند الحاجة',
          'راجع القائمة المختصرة لاختيار النماذج للحصول على توصيات محددة وحالية',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'لماذا يتفوق الصغير على الكبير هنا', anchor: 'why-small' },
      { label: 'استدعاء الوظائف هو القدرة الأساسية', anchor: 'function-calling' },
      { label: 'نتائج معيارية عامة', anchor: 'benchmark' },
      { label: 'نماذج صغيرة للأجهزة المنزلية الذكية', anchor: 'appliances' },
      { label: 'أين تقصّر النماذج الصغيرة', anchor: 'limits' },
      { label: 'أبقِ الأقفال والتدفئة والإنذارات تحت السيطرة', anchor: 'safety' },
      { label: 'كيف يختلف هذا عن دليل اختيار النماذج', anchor: 'differs' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'يمكن لنماذج اللغة الصغيرة (حتى نحو 4 مليارات معلمة) تحويل أوامر المنزل الذكي إلى إجراءات على عتاد محلي، لكن الدقة تتراجع بشدة لدى أصغرها غير المضبوطة.' },
      { type: 'plain-terms', content: 'النموذج الكبير كالموسوعي الذي يعرف الكثير لكنه يتأخر في الرد، والنموذج الصغير كالمتخصص الذي يكفيه عتاد أضعف. لكن النموذج الصغير جدًا غير المدرَّب على أجهزتك كثيرًا ما يختار الإجراء الخطأ.' },
    ],
    schemaExtras: {"inLanguage":"ar","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"نماذج اللغة الصغيرة"},{"@type":"Thing","name":"استدعاء الوظائف"},{"@type":"Thing","name":"ذكاء اصطناعي لأتمتة المنزل"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'تحويل الأمر إلى إجراء مهمة ضيقة تستطيع نماذج الذكاء الاصطناعي المحلي الصغيرة أداءها',
          'يعالج الوكيل المدمج في Home Assistant الأوامر القياسية أولًا دون نموذج لغوي',
          'في مجموعة المنزل الصغير من معيار عام لـ Home Assistant: نال Qwen3.5 4B نسبة 88.3%، وQwen3 1.7B نسبة 60.2%، وFunctionGemma 270M غير المضبوط 9.4%',
          'تتطلب أدوات الذكاء الاصطناعي في Home Assistant نموذجًا يدعم الأدوات؛ وGemma 3 في مكتبة Ollama بلا وسم tools',
          'راجع ما هو معروض قبل إضافة الصوت: الأقفال وأبواب المرآب والتدفئة تحتاج قرارات واعية',
          'تهم دقة استدعاء الوظائف أكثر من اتساع المعرفة العامة لهذه المهمة المحددة',
          'تظل النماذج الأكبر مفيدة للأسئلة المفتوحة — يمكن للإعداد التوجيه إلى نموذج منفصل عند الحاجة',
          '[للحصول على توصيات محددة وحالية، راجع القائمة المختصرة لأفضل نماذج LLM المحلية للتحكم في المنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: 'لماذا يتفوق الصغير على الكبير هنا',
        content:
          '**يبدو التحكم الصوتي بطيئًا حين يكون النموذج أكبر من قدرة العتاد: على الجهاز نفسه، يحتاج النموذج الأصغر ذاكرة وحوسبة أقل لكل إجابة.**',
        items: [
          'يحتاج النموذج الكبير إلى حساب أكبر بكثير لكل رمز يتم توليده، وهو ما يترجم مباشرة إلى استجابات أبطأ على الأجهزة المحلية نفسها — ملحوظ كتأخير بين نطق الأمر وإضاءة الضوء فعليًا.',
          'عادةً ما تكون أوامر المنزل الذكي قصيرة ومنظمة ("أطفئ أضواء غرفة النوم"، "اضبط الترموستات على 20 درجة")، وهو ما لا يتطلب الاستدلال الأوسع أو قاعدة المعرفة التي يوفرها نموذج كبير.',
          'يعني تشغيل نموذج صغير محليًا أيضًا متطلبات أجهزة أقل — راجع دليل أفضل الأجهزة لمنزل ذكي محلي لمعرفة كيف يبدو جهاز قادر على تشغيل نماذج صغيرة مقارنة بما يحتاجه جهاز لنماذج أكبر. [أفضل عتاد لمنزل ذكي محلي](/ar/smart-home/best-hardware-for-local-smart-home). وتعتمد سرعة الرد على عتادك وعدد الأجهزة المعروضة، فقِسها بنفسك.',
          'إعداد Home Assistant [تفضيل معالجة الأوامر محليًا](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/) (Prefer handling commands locally) مفعّل افتراضيًا: يجرّب الوكيل المدمج كل أمر أولًا ويرد سريعًا، ولا يصل إلى نموذج الذكاء الاصطناعي إلا ما لا يفهمه.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: 'استدعاء الوظائف هو القدرة الأساسية',
        content:
          '**القدرة التي تهم فعليًا للتحكم في المنزل الذكي هي استدعاء الوظائف الموثوق — تحويل اللغة الطبيعية إلى استدعاء منظم بشكل صحيح لخدمة محددة في Home Assistant، وليست القدرة على المحادثة العامة.** لا يسمح Home Assistant للنموذج بالتحكم بالأجهزة إلا إذا كان يدعم الأدوات، أي استدعاء الوظائف.',
        items: [
          'يستطيع النموذج الداعم للأدوات تحويل «اجعل غرفة المعيشة أدفأ» إلى إجراء تكييف، لكنه قد يختار الجهاز أو القيمة الخطأ.',
          'في [تكامل Ollama](https://www.home-assistant.io/integrations/ollama/) لا تستخدم أدوات الذكاء الاصطناعي إلا النماذج الداعمة للأدوات. النموذج الافتراضي qwen3:4b-instruct، ويحذّر Home Assistant من أن النماذج المحلية الأصغر أكثر عرضة للخطأ، وبعض النماذج الصغيرة تضعف محادثتها عند تفعيل الأدوات. في Ollama لا تكون أي مجموعة أدوات محددة في البداية: اختر «Device control» ضمن «AI tools».',
          'هنا أيضًا يظهر خطر الهلوسة تحديدًا في المنازل الذكية — راجع دليل تقليل هلوسات LLM في أتمتة المنزل لمعرفة كيفية تقييد نموذج بالكيانات المتاحة فعليًا.',
          'قيّم نموذجًا مرشحًا بناءً على دقة استدعاء الوظائف لقائمة الكيانات المحددة لديك، وليس بناءً على درجات المعايير العامة، عند الاختيار بين النماذج الصغيرة.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: 'نتائج معيارية عامة',
        content:
          '**في [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)، وهو مشروع مجتمعي، تتباين النتائج دون فئة 4B تباينًا كبيرًا: يقترب Ministral 3 3B من نماذج 4B، بينما ينال Qwen3 1.7B وFunctionGemma 270M غير المضبوط درجات أدنى بكثير.** تضم مجموعة المنزل الصغير 196 مهمة بأقل من 5 كيانات عادةً، وتضم المجموعة الكاملة 460 مهمة في منازل أكبر.',
        columns: ['النموذج', 'مجموعة المنزل الصغير', 'المجموعة الكاملة'],
        rows: [
          { 'النموذج': 'Qwen3.5 4B', 'مجموعة المنزل الصغير': '88.3%', 'المجموعة الكاملة': '81.1%' },
          { 'النموذج': 'Qwen3 4B (instruct)', 'مجموعة المنزل الصغير': '86.7%', 'المجموعة الكاملة': '71.7%' },
          { 'النموذج': 'Ministral 3 3B', 'مجموعة المنزل الصغير': '81.6%', 'المجموعة الكاملة': '72.0%' },
          { 'النموذج': 'hua-1.7b (ضبط دقيق لـ Qwen3 1.7B)', 'مجموعة المنزل الصغير': '89.8%', 'المجموعة الكاملة': '68.0%' },
          { 'النموذج': 'Gemma 4 E2B', 'مجموعة المنزل الصغير': '61.2%', 'المجموعة الكاملة': '45.2%' },
          { 'النموذج': 'Qwen3 1.7B', 'مجموعة المنزل الصغير': '60.2%', 'المجموعة الكاملة': '35.9%' },
          { 'النموذج': 'FunctionGemma 270M (غير مضبوط)', 'مجموعة المنزل الصغير': '9.4%', 'المجموعة الكاملة': 'لم يُختبر' },
        ],
        items: [
          'هذه ليست اختباراتنا. تعود الدرجات إلى أوقات وإعدادات برمجية مختلفة، ولها هوامش خطأ تبلغ عدة نقاط.',
          'العتاد مختلف: شُغّلت معظم النماذج المحلية الصغيرة هناك على GeForce GTX 1070 بسعة 8 GB، وFunctionGemma على المعالج المركزي فقط، وGemma 4 E2B مع تعطيل التفكير الاستدلالي.',
          'لا توجد نتيجة لنماذج Llama 3.2 1B و3B وGemma 3 وPhi-4-mini في هذه القائمة.',
          'وفي الإعداد نفسه المستخدم مع hua-1.7b تذكر القائمة أن Qwen3 1.7B الأصلي نال 75.0% (المنزل الصغير) و51.5% (الكاملة).',
          'يعمل [hua-1.7b](https://github.com/nk3750/hua) عبر نص خادم خاص به، لا عبر تكامل Ollama.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: 'نماذج صغيرة للأجهزة المنزلية الذكية',
        content:
          '**للأجهزة الذكية يمتد النطاق إلى ما دون مليار معلمة، لكن نموذج 270M يحتاج ضبطًا دقيقًا على قائمة إجراءاتك، بينما تتعامل نماذج نحو 4B مع العبارات الحرة أفضل.** يعتمد الاختيار على عدد إجراءات الجهاز وذاكرته.',
        items: [
          '**FunctionGemma (Google, 270M):** [نسخة من Gemma 3 270M مضبوطة لاستدعاء الدوال](https://ai.google.dev/gemma/docs/functiongemma). تذكر Google المنزل الذكي مثالًا مناسبًا للتطبيقات التي لها «مجموعة محددة من الإجراءات» وتوصي بالضبط الدقيق (fine-tuning) للحصول على سلوك متسق؛ وهو نموذج لتحويل الأمر إلى إجراء، وليس نموذج محادثة. ([بطاقة النموذج](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m (المجتمع, 270M):** [نسخة مضبوطة من FunctionGemma](https://huggingface.co/acon96/Home-FunctionGemma-270m) لواجهة Assist في Home Assistant، مكمَّمة لتناسب العتاد محدود الموارد مثل Raspberry Pi. لا تذكر بطاقة النموذج أي مقاييس دقة، ويخضع لترخيص Gemma. تذكر بطاقته الإنجليزية والألمانية والإسبانية والفرنسية، ولا تشمل العربية. ويُعد [تكامل Home-LLM](https://github.com/acon96/home-llm) إحدى طرق تشغيله في Home Assistant.',
          '**Qwen3 0.6B–4B (Alibaba):** عائلة من النماذج تدعم استدعاء الأدوات؛ والحجم 4B ضمن [قائمة النماذج المختارة](/ar/smart-home/best-local-llm-models-smart-home). وQwen3.5 4B ضمن هذه القائمة أيضًا.',
          '**Llama 3.2 1B و3B (Meta):** مصمَّمة للتشغيل على الجهاز مع دعم استدعاء الأدوات؛ والحجم 3B ضمن القائمة المختارة أيضًا. وتخضع لـ [ترخيص Llama 3.2 المجتمعي](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct).',
          '**Phi-4-mini (3.8B، Microsoft، ترخيص MIT):** يدعم استدعاء الأدوات؛ وتشير [بطاقة النموذج](https://huggingface.co/microsoft/Phi-4-mini-instruct) إلى أنه قد يختلق أحيانًا أسماء وظائف.',
          '**Gemma 3 1B و4B:** يمكنها المحادثة، لكن مدخلها في مكتبة Ollama بلا وسم tools، لذا لا يستطيع تكامل Ollama في Home Assistant استخدامها للتحكم بالأجهزة. أما Gemma 4 E2B فيدعم الأدوات.',
          'يستقبل النموذج نصًا وليس صوتًا: تتولى خطوة منفصلة لتحويل الكلام إلى نص تحويلَ الأمر المنطوق إلى نص أولًا. في [مسار الصوت المحلي](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) في Home Assistant يستغرق Speech-to-Phrase أقل من ثانية على Home Assistant Green أو Raspberry Pi 4 لكنه يدعم جزءًا من الأوامر فقط؛ ويستغرق Whisper نحو 8 ثوانٍ على Pi 4 وأقل من ثانية على Intel NUC.',
          'إن كنت تبني جهازك الخاص، فتحقق برمجيًا من أن كل مخرجات النموذج ضمن الإجراءات ونطاقات القيم المسموحة قبل تشغيل أي شيء.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'أين تقصّر النماذج الصغيرة',
        content:
          '**النماذج الصغيرة هي الخيار الصحيح لتحليل الأوامر المنظمة، وليست للأسئلة المفتوحة، أو الاستدلال المعقد متعدد الخطوات، أو المهام التي تتطلب معرفة واسعة بالعالم.**',
        items: [
          'إذا كنت تريد أن يجيب مساعد منزلك الذكي أيضًا بشكل جيد عن أسئلة عامة، فإن الإعداد الهجين الذي يوجّه المدخلات الشبيهة بالأوامر إلى نموذج صغير والأسئلة المفتوحة إلى نموذج أكبر (محلي أو غير ذلك) هو نمط شائع.',
          'النماذج الصغيرة أكثر عرضة من الكبيرة لإساءة تفسير الصياغات الغامضة — تقلل صياغة الأوامر الواضحة والمتسقة وأسماء الكيانات محددة النطاق بشكل جيد من هذا الخطر، لكنها لا تزيله.',
          'بالنسبة للأتمتة التي تتجاوز تحليل الأوامر البسيط — الاستدلال عبر عدة أجهزة استشعار، وتحديد ما إذا كان نمط غير معتاد يستدعي إشعارًا — قد يكون نموذج أكبر جديرًا فعليًا بزمن الاستجابة الإضافي، اعتمادًا على مدى حساسية الأتمتة للوقت.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'أبقِ الأقفال والتدفئة والإنذارات تحت السيطرة',
        content:
          '**يعرض Home Assistant [الأجهزة الشائعة تلقائيًا](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)، ومنها الأضواء والمفاتيح والأغطية، وأبواب المرآب والبوابات تُعد أغطية، فراجع القائمة قبل إضافة التحكم الصوتي.** تُعرض منظِّمات الحرارة وسخانات المياه تلقائيًا أيضًا، فألغِ عرض ما لا تريد تغييره بالصوت.',
        items: [
          'تبقى الأقفال ولوحات الإنذار والنصوص البرمجية غير معروضة حتى تعرضها أنت. افعل ذلك عن قصد فقط، ولا تجعل فتح القفل أو الباب يعتمد على أمر صوتي وحده.',
          'اعرض أقل عدد لازم من الكيانات ([أفضل الممارسات](https://www.home-assistant.io/voice_control/best_practices/))، وفكّر في إيقاف خيار عرض الكيانات الجديدة.',
          'مجموعة أدوات «Home Assistant» في [تكامل Ollama](https://www.home-assistant.io/integrations/ollama/) تصل إلى كل الكيانات، حتى التي لم تعرضها قط. وهي للمسؤولين لا للأجهزة الصوتية الطرفية؛ استخدم مجموعة «Device control» للصوت.',
          'أبقِ حدود التدفئة وكواشف الدخان وأول أكسيد الكربون وقواطع السلامة في الأجهزة نفسها، ولا تعتمد على نموذج فيها.',
          'تبقى الأوامر داخل شبكتك فقط إذا كان التعرف على الكلام والنموذج وتوليد الصوت يعمل محليًا. فالنموذج السحابي أو خدمة الصوت السحابية يرسلان البيانات خارجًا، والتنزيلات والتحديثات تستخدم الإنترنت.',
        ],
      },
      differs: {
        id: 'differs',
        title: 'كيف يختلف هذا عن دليل اختيار النماذج',
        content:
          '**يوضح هذا المقال لماذا تُعد النماذج الصغيرة الاختيار المعماري الصحيح للتحكم في المنزل الذكي؛ توصي القائمة المختصرة لاختيار النماذج بنماذج حالية محددة للتشغيل.**',
        items: [
          'اقرأ هذا المقال أولًا إذا كنت تريد فهم المنطق وراء التوصية بالنماذج الصغيرة.',
          'انتقل إلى دليل أفضل نماذج LLM المحلية للتحكم في المنزل الذكي للحصول على نماذج محددة وموصى بها حاليًا ومتطلبات أجهزتها.',
          'لنماذج اللغة الصغيرة على الهواتف والأجهزة اللوحية، وهو سياق عتاد مختلف، راجع دليل [نماذج LLM للأجهزة المحمولة](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل يكون نموذج اللغة الصغير أقل دقة من الكبير في التحكم بالمنزل الذكي؟', a: 'غالبًا نعم، إن لم يُضبط للمهمة: في مجموعة المنزل الصغير من Home LLM Leaderboard نال Qwen3 1.7B نسبة 60.2% مقابل 88.3% لـ Qwen3.5 4B. ويمكن للضبط الدقيق سد جزء كبير من الفجوة: نال hua-1.7b، وهو ضبط لـ Qwen3 1.7B، نسبة 89.8% في تلك المجموعة، لكنه نال 68.0% مقابل 81.1% في المجموعة الكاملة. وفي الإعداد نفسه المستخدم مع hua-1.7b تذكر القائمة أن Qwen3 1.7B الأصلي نال 75.0% (المنزل الصغير) و51.5% (الكاملة).' },
          { q: 'ما الحجم الذي يُعد نموذج لغة "صغيرًا" هنا؟', a: 'نقصد هنا نماذج من بضع مئات من ملايين المعلمات إلى نحو 4 مليارات. ويقع FunctionGemma من Google بـ 270 مليونًا عند الطرف الأدنى.' },
          { q: 'هل يمكنني تشغيل نموذج صغير على جهاز Raspberry Pi؟', a: 'يمكن تشغيل نماذج صغيرة جدًا على جهاز Pi، وإن كان ذلك ببطء — راجع دليل أفضل الأجهزة لمنزل ذكي محلي للاطلاع على المقايضات بين جهاز Pi وجهاز كمبيوتر مصغر لهذا العبء. وHome-FunctionGemma-270m مكمَّم لمثل هذا العتاد.' },
          { q: 'هل أحتاج إلى نموذج مختلف للأسئلة المفتوحة مقابل الأوامر؟', a: 'توجّه العديد من الإعدادات الاثنين بشكل مختلف — يتعامل نموذج صغير مع تحليل الأوامر بسرعة، بينما يمكن توجيه الأسئلة المفتوحة إلى نموذج محلي أو سحابي أكبر إذا كنت تريد قدرة محادثة أوسع. هذا خيار معماري، وليس شرطًا.' },
          { q: 'كيف يرتبط هذا بتقليل الهلوسات في أتمتة المنزل؟', a: 'تقييد النموذج بقائمة أجهزة معروفة يقلل ما قد يخلط بينه، لكن النماذج الصغيرة تظل أكثر خطأً، فالحجم وحده لا يمنع الأخطاء. راجع دليل تقليل الهلوسة للتقنيات المحددة.' },
          { q: 'ما النماذج الصغيرة المحددة التي يجب أن أستخدمها؟', a: 'يذكر هذا المقال نماذج أمثلة في قسم «نماذج صغيرة للأجهزة المنزلية الذكية»؛ وللقائمة المختارة الموجَّهة إلى Home Assistant مع وسوم Ollama ومستويات العتاد، راجع دليل أفضل نماذج LLM المحلية للتحكم في المنزل الذكي.' },
          { q: 'هل يحتاج النموذج الصغير إلى ذاكرة وصول عشوائي أقل؟', a: 'نعم. في مكتبة Ollama يبلغ تنزيل FunctionGemma نحو 0.3 GB، وQwen3 1.7B نحو 1.4 GB، وQwen3 4B نحو 2.5 GB. ويحتاج التشغيل ذاكرة إضافية للسياق، وهو 8,192 رمزًا افتراضيًا في Home Assistant.' },
          { q: 'ما النماذج الصغيرة على الجهاز التي تفهم الأوامر اليومية للأجهزة المنزلية الذكية؟', a: 'للعبارات الحرة ابدأ بنموذج نحو 4B يدعم الأدوات، مثل Qwen3.5 4B. ولقائمة إجراءات ثابتة قد يكون نموذج صغير مضبوط مثل Home-FunctionGemma-270m مرشحًا. تغطي النتائج العامة بعض هذه النماذج فقط، فاختبر على أجهزتك.' },
          { q: 'هل يمكن لنموذج بحجم 270 مليون معامل أن يعمل على جهاز بحجم الأجهزة المنزلية؟', a: 'يجعله حجمه مرشحًا للعتاد محدود الموارد: فالنموذج المجتمعي Home-FunctionGemma-270m مكمَّم لأجهزة مثل Raspberry Pi. قِس الذاكرة وزمن الاستجابة على عتادك الخاص؛ وتوصي Google بالضبط الدقيق للحصول على سلوك متسق. تنزيل FunctionGemma نحو 0.3 GB، ومن دون ضبط نال 9.4% في معيار عام لـ Home Assistant.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل نماذج LLM المحلية للتحكم في المنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home) — اختيارات نماذج حالية محددة',
          '[تقليل هلوسات LLM في أتمتة المنزل](/ar/smart-home/reducing-llm-hallucinations-home-automation) — تقييد النماذج لتجنب الأخطاء',
          '[شغّل منزلك الذكي باستخدام LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide) — حزمة LLM المحلية الكاملة',
          '[نماذج LLM للأجهزة المحمولة: Phi وGemma وSmolLM](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — نماذج اللغة الصغيرة على عتاد محمول',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Home Assistant: تكامل Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: وكيل المحادثة ومعالجة الأوامر محليًا](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: عرض الأجهزة للمساعدات الصوتية](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: أفضل ممارسات الصوت](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: مساعد صوتي محلي بالكامل](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[بطاقة نموذج FunctionGemma](https://gemma.ai/models/functiongemma/model-card/)',
          '[بطاقة نموذج Home-FunctionGemma-270m](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[بطاقة نموذج Phi-4-mini](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[مكتبة نماذج Ollama](https://ollama.com/library)',
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/local-small-language-models-smart-home-overview-hero-ko.webp',
    title: '스마트홈 제어를 위한 소형 언어 모델 (2026년)',
    seoTitle: '스마트홈·가전용 소형 언어 모델 선택 (2026년)',
    intro:
      '수억에서 약 40억 파라미터의 소형 언어 모델은 말하거나 입력한 명령을 자신의 하드웨어에서 기기 동작으로 바꿀 수 있습니다. 이 글은 어떤 크기가 통하는지, 공개 테스트 데이터가 무엇을 보여주는지, 모델이 전혀 필요 없는 명령은 무엇인지, 음성 제어에서 제외해야 할 것은 무엇인지 설명합니다.',
    metaDescription:
      '집이나 가전을 제어할 수 있는 소형 로컬 AI 모델은 무엇일까요. Home Assistant의 도구 지원 조건, 공개 벤치마크 점수, 모델 크기, 안전 주의점을 정리합니다.',
    twitterDescription:
      '스마트홈 명령용 소형 로컬 AI 모델: 공개 Home Assistant 벤치마크 결과, 도구 지원 여부, 음성 제어에서 제외할 것을 정리합니다.',
    readTime: '약 8분',
    educationalLevel: 'Intermediate',
    audience: '로컬 음성/자동화 제어에 어떤 크기의 모델을 실행할지 평가하는 스마트홈 소유자 및 Home Assistant 사용자',
    primaryTerm: '스마트홈 소형 언어 모델',
    targetKeywords: [
      '스마트홈 소형 언어 모델',
      'slm home assistant 제어',
      '소형 llm 음성 비서 로컬',
      '함수 호출 모델 스마트홈',
      '로컬 모델 크기 홈 오토메이션',
    ],
    leadAnswerBlock:
      '**로컬 스마트홈 제어는 먼저 Home Assistant의 기본 명령을 사용하고, 자유로운 표현에만 소형 로컬 AI 모델을 더하는 것이 좋습니다.** 공개 벤치마크에서 Qwen3.5 4B는 20억 파라미터 미만의 미세 조정 전 모델보다 훨씬 높은 점수를 냈습니다.',
    quickAnswerTop: {
      ko: {
        question: '스마트홈은 왜 대형 모델 대신 소형 언어 모델을 사용하나요?',
        answer:
          '명령을 기기 동작으로 바꾸는 일은 범위가 좁고, 작은 모델은 큰 모델보다 메모리와 연산이 적게 들어 같은 하드웨어에서 더 빨리 응답합니다. 표준 명령은 Home Assistant의 내장 에이전트가 언어 모델 없이 처리합니다. 모델은 자유로운 표현에 도움이 되지만, 아주 작은 미세 조정 전 모델은 실수가 더 많습니다.',
        bullets: [
          '표준 명령: Home Assistant가 언어 모델 없이 처리',
          '자유로운 표현: 도구를 지원하는 로컬 모델(예: Qwen3.5 4B)',
          '고정 동작 목록: 작은 미세 조정 모델을 내 기기에서 시험',
          '아주 작은 미세 조정 전 모델은 공개 벤치마크 점수가 낮음',
          '음성으로 접근해야 하는 기기만 노출하기',
          '작업이 좁음: 명령 파싱 → 기기 함수 호출, 개방형 추론이 아님',
          '더 큰 모델은 개방형 질문에 여전히 유용하며, 필요 시 별도로 라우팅됨',
          '구체적인 현재 모델 추천은 모델 추천 목록을 참조하세요',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '여기서 소형 모델이 대형 모델을 이기는 이유', anchor: 'why-small' },
      { label: '함수 호출이 핵심 역량입니다', anchor: 'function-calling' },
      { label: '공개 벤치마크 결과', anchor: 'benchmark' },
      { label: '스마트 가전을 위한 소형 모델', anchor: 'appliances' },
      { label: '소형 모델이 부족한 부분', anchor: 'limits' },
      { label: '잠금장치·난방·경보는 신중하게 관리', anchor: 'safety' },
      { label: '모델 추천 가이드와 이 글의 차이점', anchor: 'differs' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '소형 언어 모델(약 40억 파라미터 이하)은 로컬 하드웨어에서 스마트홈 명령을 기기 동작으로 바꿀 수 있지만, 가장 작은 미세 조정 전 모델은 정확도가 크게 떨어집니다.' },
      { type: 'plain-terms', content: '큰 AI 모델은 아는 것은 많지만 대답이 느린 만능인과 같습니다. 작은 모델은 더 낮은 사양에서도 되는 전문가입니다. 다만 내 기기에 맞춰 학습하지 않은 아주 작은 모델은 엉뚱한 동작을 고르는 일이 잦습니다.' },
    ],
    schemaExtras: {"inLanguage":"ko","proficiencyLevel":"Intermediate","speakable":{"@type":"SpeakableSpecification","cssSelector":[".article-intro",".key-takeaways"]},"about":[{"@type":"Thing","name":"소형 언어 모델"},{"@type":"Thing","name":"함수 호출"},{"@type":"Thing","name":"홈 오토메이션 AI"}]},
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '명령을 기기 동작으로 바꾸는 좁은 작업은 소형 로컬 AI 모델이 해낼 수 있음',
          'Home Assistant 내장 에이전트가 표준 명령을 언어 모델 없이 먼저 처리함',
          '공개 Home Assistant 벤치마크의 소형 주택 세트에서 Qwen3.5 4B 88.3%, Qwen3 1.7B 60.2%, 미세 조정 전 FunctionGemma 270M 9.4%',
          'Home Assistant의 AI 도구에는 도구 지원 모델이 필요함. Ollama 라이브러리의 Gemma 3에는 tools 태그가 없음',
          '음성 제어를 추가하기 전에 노출 항목을 확인할 것: 잠금장치, 차고문, 난방은 의식적으로 결정',
          '이 특정 작업에서는 함수 호출 정확도가 일반 지식의 폭보다 더 중요함',
          '더 큰 모델은 개방형 질문에 여전히 유용함—필요 시 설정에서 별도로 라우팅할 수 있음',
          '[구체적인 현재 모델 추천은 스마트홈 제어용 최고의 로컬 LLM 모델 목록을 참조하세요](/ko/smart-home/best-local-llm-models-smart-home)',
        ],
      },
      whySmall: {
        id: 'why-small',
        title: '여기서 소형 모델이 대형 모델을 이기는 이유',
        content: '**모델이 하드웨어에 비해 너무 크면 음성 제어가 느리게 느껴집니다. 같은 기기라면 작은 모델이 응답당 메모리와 연산을 덜 씁니다.**',
        items: [
          '대형 모델은 생성되는 토큰마다 상당히 더 많은 연산을 필요로 하며, 이는 동일한 로컬 하드웨어에서 더 느린 응답으로 직결됩니다—명령을 말하고 실제로 조명이 켜지기까지의 지연으로 체감됩니다.',
          '스마트홈 명령은 일반적으로 짧고 구조화되어 있어("침실 조명 꺼줘", "온도조절기 20도로 설정") 대형 모델이 제공하는 더 폭넓은 추론이나 지식 기반이 필요하지 않습니다.',
          '소형 모델을 로컬로 실행하면 하드웨어 요구 사항도 낮아집니다—소형 모델을 감당할 수 있는 기기와 더 큰 모델에 필요한 기기가 어떻게 다른지는 로컬 스마트홈용 최고의 하드웨어 가이드를 참조하세요. [로컬 스마트홈 하드웨어 가이드](/ko/smart-home/best-hardware-for-local-smart-home). 응답 속도는 하드웨어와 노출한 기기 수에 따라 다르므로 직접 측정하세요.',
          'Home Assistant의 [명령을 로컬에서 우선 처리하는 설정](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)(Prefer handling commands locally)은 기본으로 켜져 있습니다. 내장 에이전트가 각 명령을 먼저 시도해 빠르게 응답하고, 이해하지 못한 명령만 AI 모델로 보냅니다.',
        ],
      },
      functionCalling: {
        id: 'function-calling',
        title: '함수 호출이 핵심 역량입니다',
        content: '**스마트홈 제어에 실제로 중요한 역량은 신뢰할 수 있는 함수 호출입니다—자연어를 특정 Home Assistant 서비스에 대한 올바르게 구조화된 호출로 변환하는 것이지, 일반적인 대화 능력이 아닙니다.** Home Assistant에서 모델이 기기를 제어하려면 도구(함수 호출)를 지원해야 합니다.',
        items: [
          '도구를 지원하는 모델은 "거실을 더 따뜻하게"를 냉난방 동작으로 바꿀 수 있지만, 기기나 값을 잘못 고를 수도 있습니다.',
          '[Ollama 통합](https://www.home-assistant.io/integrations/ollama/)에서는 도구를 지원하는 모델만 AI 도구를 쓸 수 있습니다. 기본 모델은 qwen3:4b-instruct이며, Home Assistant는 작은 로컬 모델일수록 실수하기 쉽다고 경고하고, 일부 소형 모델은 AI 도구를 선택하면 대화 품질이 떨어집니다. Ollama는 처음에 도구 세트가 선택되어 있지 않으므로 "AI tools"에서 "Device control"을 선택하세요.',
          '이는 또한 스마트홈에 특유한 환각 위험이 나타나는 지점이기도 합니다—모델을 실제로 사용 가능한 엔티티로 제한하는 방법은 홈 오토메이션에서 LLM 환각 줄이기 가이드를 참조하세요.',
          '소형 모델 중에서 선택할 때는 일반적인 벤치마크 점수가 아니라, 당신의 구체적인 엔티티 목록에 대한 함수 호출 정확도로 후보 모델을 평가하세요.',
        ],
      },
      benchmark: {
        id: 'benchmark',
        title: '공개 벤치마크 결과',
        content:
          '**커뮤니티 프로젝트 [Home LLM Leaderboard](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)에서 40억 파라미터급 아래의 결과는 편차가 큽니다. Ministral 3 3B는 4B 모델에 근접하지만, Qwen3 1.7B와 미세 조정 전 FunctionGemma 270M은 훨씬 낮습니다.** 소형 주택 세트는 196개 과제이며 보통 엔티티가 5개 미만이고, 전체 세트는 더 큰 주택의 460개 과제입니다.',
        columns: ['모델', '소형 주택 세트', '전체 세트'],
        rows: [
          { '모델': 'Qwen3.5 4B', '소형 주택 세트': '88.3%', '전체 세트': '81.1%' },
          { '모델': 'Qwen3 4B (instruct)', '소형 주택 세트': '86.7%', '전체 세트': '71.7%' },
          { '모델': 'Ministral 3 3B', '소형 주택 세트': '81.6%', '전체 세트': '72.0%' },
          { '모델': 'hua-1.7b (Qwen3 1.7B 미세 조정)', '소형 주택 세트': '89.8%', '전체 세트': '68.0%' },
          { '모델': 'Gemma 4 E2B', '소형 주택 세트': '61.2%', '전체 세트': '45.2%' },
          { '모델': 'Qwen3 1.7B', '소형 주택 세트': '60.2%', '전체 세트': '35.9%' },
          { '모델': 'FunctionGemma 270M (미세 조정 전)', '소형 주택 세트': '9.4%', '전체 세트': '시험 안 함' },
        ],
        items: [
          '저희가 한 시험이 아닙니다. 점수는 측정 시점과 소프트웨어 구성이 서로 다르며 몇 점의 오차가 있습니다.',
          '하드웨어도 다릅니다. 대부분의 소형 로컬 모델은 8GB GeForce GTX 1070에서, FunctionGemma는 CPU에서만, Gemma 4 E2B는 추론(reasoning)을 끄고 실행했습니다.',
          'Llama 3.2 1B·3B, Gemma 3, Phi-4-mini는 이 순위표에 결과가 없습니다.',
          'hua-1.7b와 같은 구성에서 원본 Qwen3 1.7B는 소형 주택 세트 75.0%, 전체 세트 51.5%로 보고되었습니다.',
          '[hua-1.7b](https://github.com/nk3750/hua)는 Ollama 통합이 아니라 자체 서버 스크립트로 실행됩니다.',
        ],
      },
      appliances: {
        id: 'appliances',
        title: '스마트 가전을 위한 소형 모델',
        content:
          '**스마트 가전은 10억 파라미터 미만도 가능하지만, 2.7억 모델은 동작 목록에 맞춘 미세 조정이 필요하고 약 40억 모델은 자유로운 표현을 더 잘 처리합니다.** 무엇이 맞는지는 가전의 동작 수와 메모리에 달려 있습니다.',
        items: [
          '**FunctionGemma(Google, 270M):** [함수 호출용으로 조정된 Gemma 3 270M 변형](https://ai.google.dev/gemma/docs/functiongemma)입니다. Google은 “정의된 동작 집합”이 있는 애플리케이션의 예로 스마트홈을 들고, 일관된 동작을 위해 파인튜닝을 권장합니다. 대화용이 아니라 명령을 동작으로 변환하는 모델입니다. ([모델 카드](https://gemma.ai/models/functiongemma/model-card/))',
          '**Home-FunctionGemma-270m(커뮤니티, 270M):** Home Assistant의 Assist API용 [FunctionGemma 파인튜닝 모델](https://huggingface.co/acon96/Home-FunctionGemma-270m)로, Raspberry Pi 같은 저사양 하드웨어용으로 양자화되어 있습니다. 모델 카드에는 정확도 벤치마크가 없으며 Gemma 라이선스를 따릅니다. 모델 카드에는 영어, 독일어, 스페인어, 프랑스어만 있고 한국어는 없습니다. Home Assistant에서 실행하는 방법 중 하나는 [Home-LLM 통합](https://github.com/acon96/home-llm)입니다.',
          '**Qwen3 0.6B–4B(Alibaba):** 도구 호출을 지원하는 모델 계열이며, 4B는 [모델 추천 목록](/ko/smart-home/best-local-llm-models-smart-home)에 있습니다. Qwen3.5 4B도 이 목록에 있습니다.',
          '**Llama 3.2 1B·3B(Meta):** 기기 내 실행을 염두에 두고 설계되었고 도구 호출을 지원합니다. 3B는 추천 목록에도 있습니다. [Llama 3.2 커뮤니티 라이선스](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct)가 적용됩니다.',
          '**Phi-4-mini (3.8B, Microsoft, MIT 라이선스):** 도구 호출을 지원합니다. [모델 카드](https://huggingface.co/microsoft/Phi-4-mini-instruct)는 가끔 함수 이름을 지어낼 수 있다고 밝힙니다.',
          '**Gemma 3 1B·4B:** 대화는 가능하지만 Ollama 라이브러리 항목에 tools 태그가 없어 Home Assistant의 Ollama 통합으로는 기기를 제어할 수 없습니다. Gemma 4 E2B는 도구를 지원합니다.',
          '모델이 받는 것은 오디오가 아니라 텍스트입니다. 별도의 음성 인식(음성→텍스트) 단계가 먼저 음성 명령을 텍스트로 바꿉니다. Home Assistant의 [로컬 음성 파이프라인](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)에서 Speech-to-Phrase는 Home Assistant Green이나 라즈베리 파이 4에서 1초 미만이지만 일부 명령만 지원하며, Whisper는 Pi 4에서 약 8초, Intel NUC에서 1초 미만입니다.',
          '직접 가전을 만든다면, 무엇을 작동시키기 전에 모델 출력이 허용된 동작과 값 범위에 있는지 코드로 확인하세요.',
        ],
      },
      limits: {
        id: 'limits',
        title: '소형 모델이 부족한 부분',
        content:
          '**소형 모델은 구조화된 명령 파싱에는 올바른 선택이지만, 개방형 질문, 복잡한 다단계 추론, 또는 폭넓은 세계 지식을 요구하는 작업에는 적합하지 않습니다.**',
        items: [
          '스마트홈 비서가 일반적인 질문에도 잘 답하길 원한다면, 명령형 입력은 소형 모델로, 개방형 질문은 (로컬이든 아니든) 더 큰 모델로 라우팅하는 하이브리드 설정이 일반적인 패턴입니다.',
          '소형 모델은 대형 모델보다 모호한 표현을 잘못 해석하기 쉽습니다—명확하고 일관된 명령 표현과 범위가 잘 정해진 엔티티 이름이 이 위험을 줄여주지만 없애지는 못합니다.',
          '단순한 명령 파싱을 넘어서는 자동화—여러 센서에 걸친 추론, 특이한 패턴이 알림을 보낼 만한지 판단하는 것—의 경우, 자동화가 얼마나 시간에 민감한지에 따라 더 큰 모델이 추가 지연 시간을 감수할 만한 가치가 있을 수 있습니다.',
        ],
      },
      safety: {
        id: 'safety',
        title: '잠금장치·난방·경보는 신중하게 관리',
        content:
          '**Home Assistant는 조명, 스위치, 커버 등 흔한 기기를 [자동으로 노출](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)하며 차고문과 대문도 커버에 해당하므로, 음성 제어를 추가하기 전에 목록을 확인하세요.** 온도조절기와 온수기도 자동으로 노출되므로, 음성으로 바꾸면 안 되는 기기는 노출을 해제하세요.',
        items: [
          '잠금장치, 경보 패널, 스크립트는 직접 노출하기 전까지 노출되지 않습니다. 신중하게 노출하고, 잠금 해제나 열기가 음성 명령 하나에만 의존하지 않게 하세요.',
          '필요한 최소한의 엔티티만 노출하고([모범 사례](https://www.home-assistant.io/voice_control/best_practices/)), 새 엔티티 노출 옵션을 끄는 것도 고려하세요.',
          '[Ollama 통합](https://www.home-assistant.io/integrations/ollama/)의 "Home Assistant" 도구 세트는 노출한 적 없는 것까지 모든 엔티티에 접근합니다. 관리자용이며 음성 위성용이 아니므로, 음성에는 "Device control" 도구 세트를 사용하세요.',
          '난방 한계값, 연기·일산화탄소 경보기, 안전 차단은 기기 자체에 두고 모델에 맡기지 마세요.',
          '음성 인식, 모델, 음성 합성이 모두 로컬에서 실행될 때만 명령이 네트워크 안에 머뭅니다. 클라우드 모델이나 클라우드 음성 서비스는 데이터를 밖으로 보내며, 다운로드와 업데이트는 인터넷을 사용합니다.',
        ],
      },
      differs: {
        id: 'differs',
        title: '모델 추천 가이드와 이 글의 차이점',
        content: '**이 글은 왜 소형 모델이 스마트홈 제어에 올바른 아키텍처 선택인지 설명하며, 모델 추천 목록은 실제로 실행할 구체적인 현재 모델을 추천합니다.**',
        items: [
          '소형 모델 추천 뒤에 있는 논리를 이해하고 싶다면 이 글을 먼저 읽으세요.',
          '구체적이고 현재 추천되는 모델과 그 하드웨어 요구 사항은 스마트홈 제어용 최고의 로컬 LLM 모델 가이드를 참조하세요.',
          '휴대폰·태블릿이라는 다른 하드웨어 환경의 소형 언어 모델은 [모바일 LLM 모델 가이드](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm)를 참고하세요.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '스마트홈 제어에서 소형 언어 모델이 대형 모델보다 정확도가 낮나요?', a: '작업에 맞춰 조정하지 않으면 그런 경우가 많습니다. Home LLM Leaderboard의 소형 주택 세트에서 Qwen3 1.7B는 60.2%, Qwen3.5 4B는 88.3%였습니다. 미세 조정으로 격차를 상당 부분 줄일 수 있습니다. Qwen3 1.7B를 조정한 hua-1.7b는 같은 세트에서 89.8%였지만 전체 세트에서는 81.1% 대비 68.0%였습니다. hua-1.7b와 같은 구성에서 원본 Qwen3 1.7B는 소형 주택 세트 75.0%, 전체 세트 51.5%로 보고되었습니다.' },
          { q: '여기서 "소형" 언어 모델은 어느 정도 크기를 말하나요?', a: '여기서는 수억에서 약 40억 파라미터 모델을 말합니다. 2.7억 파라미터인 Google의 FunctionGemma가 하한에 해당합니다.' },
          { q: 'Raspberry Pi에서 소형 모델을 실행할 수 있나요?', a: '매우 작은 모델은 Pi에서 실행할 수 있지만 속도는 느립니다—이 작업 부하에 대해 Pi와 미니 PC 사이의 트레이드오프는 로컬 스마트홈용 최고의 하드웨어 가이드를 참조하세요. Home-FunctionGemma-270m은 이런 하드웨어에 맞게 양자화되었습니다.' },
          { q: '개방형 질문과 명령에 서로 다른 모델이 필요한가요?', a: '많은 설정이 둘을 다르게 라우팅합니다—소형 모델이 명령 파싱을 빠르게 처리하고, 더 폭넓은 대화 능력을 원한다면 개방형 질문은 더 큰 로컬 또는 클라우드 모델로 보낼 수 있습니다. 이는 아키텍처 선택이지 필수 사항이 아닙니다.' },
          { q: '이것이 홈 오토메이션의 환각 줄이기와 어떻게 관련되나요?', a: '모델을 알려진 기기 목록으로 제한하면 헷갈릴 대상은 줄지만 소형 모델은 여전히 실수가 더 많으므로 크기만으로는 오류를 막을 수 없습니다. 구체적인 방법은 환각 줄이기 가이드를 참고하세요.' },
          { q: '구체적으로 어떤 소형 모델을 사용해야 하나요?', a: '이 글은 ‘스마트 가전을 위한 소형 모델’ 섹션에서 예시 모델을 소개합니다. Ollama 태그와 하드웨어 등급이 포함된 Home Assistant 중심의 추천 목록은 스마트홈 제어용 최고의 로컬 LLM 모델 가이드를 참고하세요.' },
          { q: '소형 모델은 RAM이 더 적게 필요한가요?', a: '네. Ollama 라이브러리에서 FunctionGemma는 약 0.3GB, Qwen3 1.7B는 약 1.4GB, Qwen3 4B는 약 2.5GB를 내려받습니다. 실행에는 컨텍스트용 메모리가 추가로 필요하며 Home Assistant 기본값은 8,192토큰입니다.' },
          { q: '스마트 가전의 일상 언어 명령을 이해할 수 있는 소형 온디바이스 모델에는 무엇이 있나요?', a: '자유로운 표현에는 Qwen3.5 4B처럼 도구를 지원하는 약 40억 파라미터 모델부터 시작하세요. 동작 목록이 고정되어 있다면 Home-FunctionGemma-270m 같은 작은 미세 조정 모델이 후보입니다. 공개 결과는 일부 모델만 다루므로 내 기기에서 시험하세요.' },
          { q: '2억 7천만 파라미터 모델을 가전 수준의 기기에서 실행할 수 있나요?', a: '크기로 보면 저사양 하드웨어의 후보가 됩니다. 커뮤니티 모델 Home-FunctionGemma-270m은 Raspberry Pi 같은 기기용으로 양자화되어 있습니다. 메모리와 지연 시간은 실제 하드웨어에서 측정하세요. Google은 일관된 동작을 위해 파인튜닝을 권장합니다. FunctionGemma는 약 0.3GB이며, 조정 전에는 공개 Home Assistant 벤치마크에서 9.4%였습니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[스마트홈 제어용 최고의 로컬 LLM 모델](/ko/smart-home/best-local-llm-models-smart-home) — 구체적인 현재 모델 추천',
          '[홈 오토메이션에서 LLM 환각 줄이기](/ko/smart-home/reducing-llm-hallucinations-home-automation) — 오류를 피하기 위해 모델을 제한하기',
          '[로컬 LLM으로 스마트홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide) — 로컬 LLM 스택 전체',
          '[모바일 LLM 모델: Phi, Gemma, SmolLM](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 모바일 하드웨어의 소형 언어 모델',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home Assistant: Ollama 통합](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: AI 대화 에이전트와 로컬 명령 처리](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: 음성 비서에 기기 노출하기](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: 음성 제어 모범 사례](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: 완전 로컬 음성 비서](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[FunctionGemma 모델 카드](https://gemma.ai/models/functiongemma/model-card/)',
          '[Home-FunctionGemma-270m 모델 카드](https://huggingface.co/acon96/Home-FunctionGemma-270m)',
          '[Phi-4-mini 모델 카드](https://huggingface.co/microsoft/Phi-4-mini-instruct)',
          '[Ollama 모델 라이브러리](https://ollama.com/library)',
        ],
      },
    },
  },
}
