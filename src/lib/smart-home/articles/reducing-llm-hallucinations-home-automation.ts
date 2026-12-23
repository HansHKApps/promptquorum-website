import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-en.webp',
    title: 'Reducing LLM Hallucinations in Home Automation (2026)',
    seoTitle: 'Reducing LLM Hallucinations in Home Automation (2026)',
    intro:
      'An LLM hallucination in home automation looks different from a hallucinated fact in a chatbot: it means triggering the wrong device, misreading a sensor\'s actual state, or referencing an entity that doesn\'t exist in your Home Assistant setup. This article covers the smart-home-specific failure modes and the grounding techniques — function-calling schemas and entity-list constraints — that reduce them, building on general hallucination-reduction advice already covered elsewhere on this site.',
    metaDescription:
      'How to reduce LLM hallucinations in Home Assistant: why an AI triggers the wrong device or invents entities, and grounding fixes that can help.',
    twitterDescription:
      'Why a local LLM sometimes triggers the wrong smart home device — and the entity-constraint techniques that fix it.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    audience: 'Home Assistant users running LLM-driven automations who want fewer misfires',
    primaryTerm: 'llm hallucination home automation',
    targetKeywords: [
      'llm hallucination home automation',
      'ai automation wrong device triggered',
      'home assistant llm entity errors',
      'reduce ai automation mistakes',
      'function calling grounding home assistant',
    ],
    leadAnswerBlock:
      '**In home automation, an LLM hallucination means triggering the wrong device, misreading a sensor\'s state or naming an entity that doesn\'t exist.** Constraining the model to your real, current entity list and a minimal tool set reduces these errors; it does not remove them.',
    quickAnswerTop: {
      en: {
        question: 'Why does my smart home AI sometimes trigger the wrong device?',
        answer:
          'This usually happens when the model is reasoning about device names or states from its general training rather than your actual current entity list — for example, guessing "living room light" exists when your entity is actually named "lounge lamp." The fix is grounding: constrain the model\'s function-calling schema to only the entities that actually exist in your Home Assistant instance, and pass in current entity state directly rather than letting the model infer or remember it. This is a smart-home-specific narrowing of general hallucination-reduction technique, applied to the function-calling layer specifically.',
        bullets: [
          'Root cause: model guesses at device names/states instead of using your actual current entity list',
          'Fix: constrain function-calling schema to only real, current entities — not free-form device names',
          'Pass current sensor/device state into the prompt directly rather than letting the model assume or remember it',
          'Different from general chatbot hallucination — see the general guide for that broader topic',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What Hallucination Looks Like in Home Automation', anchor: 'what-it-looks-like' },
      { label: 'Grounding: Constrain to Real Entities', anchor: 'grounding' },
      { label: 'Which Home Assistant Tool Set the Model Gets', anchor: 'tool-sets' },
      { label: 'Passing Current State, Not Assumed State', anchor: 'current-state' },
      { label: 'Testing and Catching Errors', anchor: 'testing' },
      { label: 'What Public Evidence Shows', anchor: 'evidence' },
      { label: 'How to Reduce LLM Hallucinations: The Short List', anchor: 'general-techniques' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'LLM hallucination in home automation means triggering the wrong device or inventing a nonexistent entity, fixed mainly by constraining the model\'s function-calling schema to your actual current entity list.' },
      { type: 'plain-terms', content: 'A general AI hallucination is making up a wrong fact. In a smart home, the equivalent mistake is the AI turning on the wrong light or thinking a door is locked when it isn\'t, usually because it guessed at a device name instead of checking what actually exists. The main fix is only ever letting the AI choose from a list of your real, current devices, instead of letting it invent or assume one.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Home automation hallucination = wrong device triggered, misread state, or a nonexistent entity referenced — not a made-up general fact',
          'Main fix: constrain the model\'s function-calling schema to only your actual, current entity list',
          'Pass current sensor/device state into the prompt directly, rather than letting the model assume or recall it from earlier in a conversation',
          'Keep the entity list narrow whatever the model size: Home Assistant\'s Ollama documentation notes that smaller models are more likely to make mistakes, so pair any model with a tightly scoped entity list and pick one that supports tool calling (see the small language models guide)',
          'Test automations against edge cases (renamed entities, offline devices) before trusting them unsupervised',
          'Exposure is not a safety guarantee: Home Assistant\'s documentation says its "Home Assistant" tool set reaches every entity and acts without asking, so an everyday voice assistant should get the "Device control" set only',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'What Hallucination Looks Like in Home Automation',
        content:
          '**The three common failure modes are: triggering a similarly-named but wrong device, acting on an assumed rather than actual sensor state, and referencing an entity that doesn\'t exist in your setup at all.**',
        items: [
          'Wrong-device triggering: asking to turn off "the lamp" when you have several lamps, and the model picks one based on a guess rather than clarifying or using context correctly.',
          'Assumed state: an automation acting as if a window is closed because that\'s the common case, rather than checking the actual current sensor reading.',
          'Nonexistent entity: the model references a device name that sounds plausible (because it\'s common in training data) but was never actually set up in your Home Assistant instance.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'Grounding: Constrain to Real Entities',
        content:
          '**The primary fix is a function-calling schema that only exposes your actual, current entity list to the model, so it can only call functions for devices that exist; this rules out invented entity names, but it does not stop the model from picking the wrong real device.**',
        items: [
          'Generate the function-calling schema (or entity list passed to the model) dynamically from Home Assistant\'s actual current entity registry, rather than a hand-written or stale list that can drift out of sync as you add/remove devices.',
          'If your setup has ambiguous entity names (multiple "light" entities), rename them to be more distinct rather than relying on the model to disambiguate correctly — this is a configuration fix, not a prompting fix, and is more reliable.',
          'The home-assistant-ollama-integration guide covers the practical setup of connecting Ollama to Home Assistant\'s conversation agent, which handles much of this schema generation automatically.',
          'In Home Assistant, the "Device control" tool set reaches only entities you expose to the assistant (Settings > Voice assistants, open the assistant, then the Expose tab), so exposing fewer, deliberately chosen entities shrinks the set of possible wrong answers. Home Assistant\'s best-practices page advises exposing the minimum. Its Ollama documentation says only models with tool support can use AI tools, that smaller models are more likely to make mistakes, and that the context window defaults to 8192 tokens, where a larger value supports homes with more exposed entities (read on 22 December 2026).',
          'Names and aliases matter: Home Assistant\'s best-practices page advises short entity names without the area, plus aliases at entity, area and floor level. If your entity names are in English but you use Assist in another language, you can add aliases so devices can be named in that language, for example the German alias "Wohnzimmerlampe" for an entity named "Living Room Light".',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'Which Home Assistant Tool Set the Model Gets',
        content:
          '**Home Assistant\'s documentation describes two built-in AI tool sets: "Device control", which reaches only entities you expose to the assistant, and "Home Assistant", which reaches every entity, is limited to administrators and does not ask before acting (documentation read on 22 December 2026).**',
        items: [
          'The documentation advises using the "Home Assistant" set only for an assistant that manages the system, and keeping a separate assistant with "Device control" only for everyday voice control. It warns that if the agent misunderstands a request, the "Home Assistant" set can turn off devices or change settings you did not intend, and it does not work for voice satellites.',
          'Exposure defaults: "Expose new entities" is on by default for Assist. According to the documentation, lights, switches, fans, climate and covers, including garage doors and gates, are exposed automatically, while locks, alarm control panels and scripts are never exposed automatically. Review the Expose tab and stop exposing anything you do not want opened by voice.',
          'Home Assistant\'s tool documentation says that for a lock, the turn-off intent unlocks it and the turn-on intent locks it. PromptQuorum\'s reading: an exposed lock could therefore be unlocked by a misread "turn it off", so keep locks and alarm panels unexposed unless you accept that risk and add a confirmation step. Unexposed is not the same as unreachable: the "Home Assistant" tool set can reach entities you did not expose, so use it only on a separate administrator assistant.',
          '"Prefer handling commands locally" is on by default: the built-in agent tries each command first, only unrecognised commands go to the LLM, and sentence triggers always run first. Commands the built-in agent handles give the model fewer chances to guess wrong (PromptQuorum\'s reading).',
          'Some smaller models chat less well when AI tools are selected. The Ollama documentation suggests adding a second, chat-only agent with all tool sets cleared; a new Ollama conversation agent starts with no tool sets selected.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: 'Passing Current State, Not Assumed State',
        content:
          '**Automations that depend on sensor state should query the actual current reading at execution time, not rely on the model\'s memory of an earlier conversation turn or an assumption about typical state.**',
        items: [
          'For any automation where "is the window open" or "is the light already on" matters to the decision, fetch that state directly as part of the automation logic, rather than trusting the model to have tracked it correctly across a conversation.',
          'This is a general principle from reducing prompt brittleness (see the cross-cluster guide on that topic), applied specifically to sensor-backed smart home state.',
          'Combining multiple sensor readings (sensor fusion) before acting can also reduce single-sensor misreads feeding into a decision — see the sensor fusion in the smart home guide.',
          'Home Assistant\'s "Device control" tool set includes a live-context tool (homeassistant__GetLiveContext) that returns the current state of exposed entities. Since Home Assistant 2026.9, tool names carry the integration domain as a prefix, so custom prompts that name a tool need updating (release notes 2026.9).',
          'Since Home Assistant 2026.12, Assist is area-aware: "Turn on the light" spoken to a voice satellite in the bedroom first looks for lights in the bedroom (release notes 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'Testing and Catching Errors',
        content:
          '**Test automations against edge cases — a renamed entity, a temporarily offline device, an ambiguous command — before trusting them to run unsupervised, the same way you\'d test any automation logic.**',
        items: [
          'Deliberately test a command that references a recently renamed or removed entity to confirm the automation fails safely (asks for clarification or does nothing) rather than guessing at a similarly-named device.',
          'Log automation-triggered actions during an initial trial period so you can review what the model actually did versus what you intended, catching silent misfires before they become routine.',
          'Start new LLM-driven automations on low-stakes devices (lighting) before extending the pattern to higher-stakes ones (locks, security systems) where a wrong action has more consequence.',
          'Use Home Assistant\'s per-assistant Debug view (Settings > Voice assistants, three-dot menu, Debug) to see what was heard, how it was understood, which entities were targeted and the response. The sentence parser tests only the built-in agent and does not run the command; "Run text pipeline" tests the chosen assistant with its LLM agent and does run the command, so try it on a harmless device first (troubleshooting documentation).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'What Public Evidence Shows and Does Not Show',
        content:
          '**Public evidence on smart-home hallucinations is limited and comes from third parties: the figures below are from a community benchmark and one research preprint, not from PromptQuorum tests, and they do not transfer automatically to your home.**',
        items: [
          'The community Home LLM Leaderboard reports each model on a small-home set (196 tasks with far fewer entities, devices and areas) and on a full set (460 tasks in synthetic homes). Qwen3 4B instruct scored 86.7% on the small-home set and 71.7% on the full set; Qwen3.5 4B scored 88.3% and 81.1%. Scores depend on model, date, Home Assistant version and hardware (read on 22 December 2026).',
          'A research preprint (arXiv 2603.16207, submitted 17 March 2026) states that directly executing LLM-generated commands often leads to entity hallucinations such as controlling non-existent devices. It proposes a two-stage check: filter invalid instructions against the current home state, then run a deterministic room, device and capability verifier before execution. In the authors\' own experiments on the HomeBench and SAGE benchmarks they report 58.56% exact match and 87.04% invalid-instruction rejection. It is a research framework, not a Home Assistant feature.',
          'PromptQuorum\'s reading: the small-home set is a simplified variant for smaller models, so the gap is not only about entity count, and the two models carry different version tags (2026.1.1 and 2026.2.3) in the table. Neither source proves a result for your setup. Test your own commands.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'How to Reduce LLM Hallucinations: The Short List',
        content:
          '**The general techniques for reducing LLM hallucinations — ground the model in real data, constrain its output, verify before acting and fail safely — each have a direct smart-home form in Home Assistant.**',
        items: [
          'Ground in real data: the smart-home version of retrieval is passing the live entity list and current states into the model\'s context, instead of relying on what it remembers from training.',
          'Constrain the output: use tool (function) calling so the model can only return a call to an existing entity and service, not free-form text that a script then has to interpret.',
          'Shrink the surface area: expose only the entities you want controlled. The "Device control" tool set reaches only exposed entities, and Home Assistant\'s best-practices page advises exposing the minimum, partly because more exposed entities mean a larger context and a higher cost per request for an LLM agent.',
          'Choose a model that can call tools: Home Assistant\'s Ollama documentation states that only models supporting tools can control the home, and that smaller models are more likely to make mistakes than larger ones.',
          'Verify and fail safely: check the target entity\'s state before acting, read it back afterwards, and ask for clarification or do nothing when the match is uncertain.',
          'Keep a human in the loop for high-impact devices: general production-LLM guidance, such as KDnuggets\' March 2026 overview, lists passing low-confidence answers on to a person. PromptQuorum\'s reading for a smart home: a confirmation step before locks, alarms or garage doors act.',
          'Monitor over time: review the Debug view and your automation logs periodically, because model changes, renamed entities and new devices change behaviour (general monitoring guidance, same KDnuggets overview).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'How is this different from general AI hallucination advice?', a: 'General hallucination-reduction advice (see the AI hallucinations guide) covers made-up facts in open-ended text generation. This article is specific to the function-calling failure modes that occur when an LLM maps a command to a device action.' },
          { q: 'Does a smaller model hallucinate more or less in this context?', a: 'It depends on scope, not size alone. A small model limited to a narrow set of exposed entities can handle simple commands, but Home Assistant\'s Ollama documentation notes that smaller models are more likely to make mistakes than larger ones, and only models that support tools can control the home at all. Narrow the entity list first, then test the model on your own commands — see the small language models guide.' },
          { q: 'Can I completely eliminate wrong-device triggers?', a: 'Not completely. Constraining the function-calling schema to your real current entity list, using distinct entity names and testing edge cases should reduce wrong-device triggers, but no source PromptQuorum read measures by how much. Treat it as risk reduction, not a guarantee.' },
          { q: 'Should I let an LLM control locks and security systems?', a: 'Start with lower-stakes devices (lighting) to build confidence in your setup before extending LLM control to higher-consequence devices like locks. Home Assistant\'s documentation says locks and alarm control panels are not exposed automatically and that its "Home Assistant" tool set can reach every entity and does not ask before acting; if you do expose a lock, add a confirmation step. Unexposed is not the same as unreachable: the "Home Assistant" tool set can reach entities you did not expose, so use it only on a separate administrator assistant. This is a risk-management choice, not a technical requirement.' },
          { q: 'Does Home Assistant\'s Ollama integration handle entity grounding automatically?', a: 'It generates the available-entity list dynamically from your current setup for the conversation agent, which handles much of the grounding described here — see the Home Assistant + Ollama integration guide for the setup details.' },
          { q: 'What should an automation do if it can\'t confidently identify the right entity?', a: 'Fail safely — ask for clarification or take no action — rather than guessing at a similarly-named entity. This is a design choice in how you structure the automation\'s function-calling logic.' },
          { q: 'How do I reduce LLM hallucinations in Home Assistant?', a: 'Expose only the entities you want controlled, constrain the model to tool calls for those entities, pass current state instead of relying on memory, use a model that supports tool calling, test edge cases, and have the automation fail safely when unsure. No single step removes the risk; together they reduce it.' },
          { q: 'How many entities should I expose to an LLM in Home Assistant?', a: 'Home Assistant documents no fixed number. Its Ollama documentation says to expose only the entities you want the assistant to use, because smaller models are more likely to make mistakes, and its best-practices page advises exposing the minimum. Start with the few devices you actually want to control and add more as you verify reliability. New entities are exposed by default, and lights, covers including garage doors and gates, and climate are exposed automatically, while locks and alarm control panels are not (read on 22 December 2026).' },
          { q: 'Which Home Assistant tool set should an everyday voice assistant use?', a: 'According to Home Assistant\'s documentation, "Device control", which reaches only exposed entities. The "Home Assistant" set can reach every entity and does not ask before acting, so the documentation advises using it only for a separate assistant that manages the system.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Smarter Home Automations with a Local LLM](/smart-home/ai-automations-local-llm) — the broader automation pattern this refines',
          '[Connect Ollama to Home Assistant: Local AI Assistant](/smart-home/home-assistant-ollama-integration) — the integration that generates the entity schema',
          '[Small Language Models for Smart Home Control](/smart-home/local-small-language-models-smart-home) — why scoped models help here',
          '[Sensor Fusion in the Smart Home](/smart-home/sensor-fusion-smart-home) — reducing single-sensor state errors',
          '[Reduce AI Hallucinations: A Practical Guide](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — cross-cluster: general hallucination-reduction techniques',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        content:
          '**Home Assistant documentation pages were read on 22 December 2026; the other sources on the same date.**',
        items: [
          '[Home Assistant: Ollama integration](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: AI tools (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: exposing devices to voice assistants](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: voice best practices](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: AI conversation agent and local command handling](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: troubleshooting Assist and the Debug view](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9 release notes](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12 release notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (preprint)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (March 2026 article)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Reducing LLM Hallucinations in Home Automation (2026)',
      description: 'How to reduce LLM hallucinations in Home Assistant: why an AI triggers the wrong device or invents entities, and grounding fixes that can help.',
      url: 'https://www.promptquorum.com/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LLM hallucination' }, { '@type': 'Thing', name: 'Function calling' }, { '@type': 'Thing', name: 'Home automation reliability' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'How is this different from general AI hallucination advice?', acceptedAnswer: { '@type': 'Answer', text: 'General advice covers made-up facts in open-ended text. This article is specific to function-calling failures when an LLM maps a command to a device action.' } },
        { '@type': 'Question', name: 'Can I completely eliminate wrong-device triggers?', acceptedAnswer: { '@type': 'Answer', text: 'Not completely. Constraining the schema to your real entity list and testing edge cases should reduce wrong-device triggers, but there is no measured guarantee.' } },
        { '@type': 'Question', name: 'Should I let an LLM control locks and security systems?', acceptedAnswer: { '@type': 'Answer', text: 'Start with lower-stakes devices like lighting. Per Home Assistant\'s documentation, locks and alarm control panels are not exposed automatically; if you expose a lock, add a confirmation step. Unexposed is not the same as unreachable: the "Home Assistant" tool set can reach entities you did not expose, so use it only on a separate administrator assistant.' } },
        { '@type': 'Question', name: 'What should an automation do if it can\'t confidently identify the right entity?', acceptedAnswer: { '@type': 'Answer', text: 'Fail safely — ask for clarification or take no action — rather than guessing at a similarly-named entity.' } },
        { '@type': 'Question', name: 'How do I reduce LLM hallucinations in Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Expose only the entities you want controlled, constrain the model to tool calls for those entities, pass current state instead of relying on memory, use a model that supports tool calling, test edge cases, and have the automation fail safely when unsure. No single step removes the risk; together they reduce it.' } },
        { '@type': 'Question', name: 'How many entities should I expose to an LLM in Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant documents no fixed number. Its Ollama documentation says to expose only the entities you want the assistant to use, and its best-practices page advises exposing the minimum. Start with a few devices and add more as you verify reliability.' } },
        { '@type': 'Question', name: 'Which Home Assistant tool set should an everyday voice assistant use?', acceptedAnswer: { '@type': 'Answer', text: 'Per Home Assistant\'s documentation, "Device control", which reaches only exposed entities. The "Home Assistant" set reaches every entity and does not ask before acting, so use it only for a separate management assistant.' } },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-de.webp',
    title: 'LLM-Halluzinationen in der Hausautomation senken (2026)',
    seoTitle: 'LLM-Halluzinationen in der Hausautomation senken (2026)',
    intro:
      'Eine LLM-Halluzination in der Hausautomation sieht anders aus als eine halluzinierte Tatsache in einem Chatbot: Sie bedeutet, dass das falsche Gerät ausgelöst wird, der tatsächliche Zustand eines Sensors falsch gelesen wird oder eine Entität referenziert wird, die in deiner Home-Assistant-Konfiguration gar nicht existiert. Dieser Artikel behandelt die Smart-Home-spezifischen Fehlermodi und die Grounding-Techniken — Function-Calling-Schemas und Entitätslisten-Beschränkungen —, die sie reduzieren, aufbauend auf den allgemeinen Hinweisen zur Halluzinationsreduktion, die an anderer Stelle auf dieser Website bereits behandelt werden.',
    metaDescription:
      'LLM-Halluzinationen in Home Assistant reduzieren: Warum eine KI das falsche Gerät auslöst oder Entitäten erfindet, und die Grounding-Maßnahmen, die helfen.',
    twitterDescription:
      'Warum ein lokales LLM manchmal das falsche Smart-Home-Gerät auslöst — und die Entitätsbeschränkungs-Techniken, die das beheben.',
    readTime: '7 Min. Lesezeit',
    audience: 'Home-Assistant-Nutzer mit LLM-gesteuerten Automatisierungen, die weniger Fehlauslösungen wollen',
    primaryTerm: 'llm halluzination hausautomation',
    targetKeywords: [
      'llm halluzination hausautomation',
      'ki automatisierung falsches geraet ausgeloest',
      'home assistant llm entitaetsfehler',
      'ki automatisierungsfehler reduzieren',
      'function calling grounding home assistant',
    ],
    leadAnswerBlock:
      '**In der Hausautomation heißt LLM-Halluzination: das falsche Gerät auslösen, den Zustand eines Sensors falsch lesen oder eine nicht existierende Entität nennen.** Das Modell auf deine echte, aktuelle Entitätsliste und ein knappes Tool-Set zu beschränken, verringert diese Fehler, beseitigt sie aber nicht.',
    quickAnswerTop: {
      de: {
        question: 'Warum löst meine Smart-Home-KI manchmal das falsche Gerät aus?',
        answer:
          'Das passiert meist, wenn das Modell über Gerätenamen oder -zustände aus seinem allgemeinen Training spekuliert, statt deine tatsächliche, aktuelle Entitätsliste zu nutzen — zum Beispiel indem es annimmt, dass "Wohnzimmerlampe" existiert, obwohl deine Entität eigentlich "Leselampe" heißt. Die Lösung ist Grounding: Beschränke das Function-Calling-Schema des Modells auf nur die Entitäten, die tatsächlich in deiner Home-Assistant-Instanz existieren, und übergib den aktuellen Entitätszustand direkt, statt das Modell ihn erschließen oder sich daran erinnern zu lassen. Dies ist eine Smart-Home-spezifische Eingrenzung der allgemeinen Technik zur Halluzinationsreduktion, konkret angewendet auf die Function-Calling-Ebene.',
        bullets: [
          'Grundursache: Modell rät bei Gerätenamen/-zuständen, statt deine echte aktuelle Entitätsliste zu nutzen',
          'Lösung: Function-Calling-Schema auf nur echte, aktuelle Entitäten beschränken — keine frei formulierten Gerätenamen',
          'Aktuellen Sensor-/Gerätezustand direkt in den Prompt übergeben, statt das Modell annehmen oder sich erinnern zu lassen',
          'Anders als allgemeine Chatbot-Halluzination — siehe den allgemeinen Leitfaden für dieses breitere Thema',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Wie sich Halluzination in der Hausautomation zeigt', anchor: 'what-it-looks-like' },
      { label: 'Grounding: Auf echte Entitäten beschränken', anchor: 'grounding' },
      { label: 'Welches Tool-Set das Modell bekommt', anchor: 'tool-sets' },
      { label: 'Aktuellen Zustand übergeben, nicht angenommenen Zustand', anchor: 'current-state' },
      { label: 'Testen und Fehler erkennen', anchor: 'testing' },
      { label: 'Was die öffentliche Evidenz zeigt', anchor: 'evidence' },
      { label: 'LLM-Halluzinationen reduzieren: die Kurzliste', anchor: 'general-techniques' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'LLM-Halluzination in der Hausautomation bedeutet, dass das falsche Gerät ausgelöst oder eine nicht existierende Entität erfunden wird — behoben wird das vor allem, indem das Function-Calling-Schema des Modells auf deine echte, aktuelle Entitätsliste beschränkt wird.' },
      { type: 'plain-terms', content: 'Eine allgemeine KI-Halluzination bedeutet, eine falsche Tatsache zu erfinden. In einem Smart Home ist der entsprechende Fehler, dass die KI die falsche Lampe einschaltet oder denkt, eine Tür sei verriegelt, obwohl sie es nicht ist — meist weil sie einen Gerätenamen geraten hat, statt zu prüfen, was tatsächlich existiert. Die Hauptlösung besteht darin, der KI immer nur die Wahl aus einer Liste deiner echten, aktuellen Geräte zu lassen, statt sie eines erfinden oder annehmen zu lassen.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Halluzination in der Hausautomation = falsches Gerät ausgelöst, falsch gelesener Zustand oder referenzierte nicht existierende Entität — keine erfundene allgemeine Tatsache',
          'Wichtigste Lösung: Function-Calling-Schema des Modells auf nur deine echte, aktuelle Entitätsliste beschränken',
          'Aktuellen Sensor-/Gerätezustand direkt in den Prompt übergeben, statt das Modell ihn früher im Gespräch annehmen oder sich daran erinnern zu lassen',
          'Halte die Entitätsliste unabhängig von der Modellgröße eng: Die Ollama-Dokumentation von Home Assistant weist darauf hin, dass kleinere Modelle eher Fehler machen — kombiniere jedes Modell mit einer eng gefassten Entitätsliste und wähle eines, das Tool Calling unterstützt (siehe den Leitfaden zu kleinen Sprachmodellen)',
          'Automatisierungen gegen Grenzfälle testen (umbenannte Entitäten, offline Geräte), bevor du ihnen unbeaufsichtigt vertraust',
          'Freigabe ist keine Sicherheitsgarantie: Laut Dokumentation von Home Assistant erreicht das Tool-Set „Home Assistant“ jede Entität und handelt, ohne nachzufragen; ein Alltags-Sprachassistent sollte daher nur das Set „Device control“ bekommen',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'Wie sich Halluzination in der Hausautomation zeigt',
        content:
          '**Die drei häufigsten Fehlermodi sind: Auslösen eines ähnlich benannten, aber falschen Geräts, Handeln nach einem angenommenen statt tatsächlichen Sensorzustand und Referenzieren einer Entität, die in deiner Konfiguration überhaupt nicht existiert.**',
        items: [
          'Falsches Gerät ausgelöst: Du bittest, "die Lampe" auszuschalten, obwohl du mehrere Lampen hast, und das Modell wählt eine basierend auf einer Vermutung, statt nachzufragen oder den Kontext korrekt zu nutzen.',
          'Angenommener Zustand: Eine Automatisierung handelt, als sei ein Fenster geschlossen, weil das der übliche Fall ist, statt die tatsächliche aktuelle Sensormessung zu prüfen.',
          'Nicht existierende Entität: Das Modell referenziert einen Gerätenamen, der plausibel klingt (weil er in den Trainingsdaten häufig vorkommt), aber in deiner Home-Assistant-Instanz nie tatsächlich eingerichtet wurde.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'Grounding: Auf echte Entitäten beschränken',
        content:
          '**Die wichtigste Maßnahme ist ein Function-Calling-Schema, das dem Modell nur deine tatsächliche, aktuelle Entitätenliste zeigt, sodass es nur Funktionen für existierende Geräte aufrufen kann; das schließt erfundene Entitätsnamen aus, verhindert aber nicht, dass das Modell das falsche echte Gerät wählt.**',
        items: [
          'Erzeuge das Function-Calling-Schema (bzw. die dem Modell übergebene Entitätsliste) dynamisch aus Home Assistants tatsächlichem aktuellem Entitätsregister, statt aus einer handgeschriebenen oder veralteten Liste, die beim Hinzufügen/Entfernen von Geräten aus dem Takt geraten kann.',
          'Wenn deine Konfiguration mehrdeutige Entitätsnamen hat (mehrere "Licht"-Entitäten), benenne sie eindeutiger um, statt dich darauf zu verlassen, dass das Modell korrekt disambiguiert — das ist eine Konfigurationslösung, keine Prompting-Lösung, und zuverlässiger.',
          'Der Leitfaden zur Home-Assistant-Ollama-Integration behandelt die praktische Einrichtung der Verbindung von Ollama mit Home Assistants Konversations-Agent, der einen Großteil dieser Schema-Generierung automatisch übernimmt.',
          'In Home Assistant erreicht das Tool-Set „Device control“ nur Entitäten, die du dem Assistenten freigibst (Settings > Voice assistants, den Assistenten öffnen, dann der Tab Expose); weniger, bewusst gewählte Entitäten verkleinern daher die Menge möglicher falscher Antworten. Die Best-Practices-Seite von Home Assistant rät, nur das Nötigste freizugeben. Laut Ollama-Dokumentation können nur Modelle mit Tool-Unterstützung KI-Tools nutzen, kleinere Modelle machen eher Fehler, und das Kontextfenster beträgt standardmäßig 8192 Token; ein größerer Wert unterstützt Haushalte mit mehr freigegebenen Entitäten (gelesen am 22. Dezember 2026).',
          'Namen und Aliasse zählen: Die Best-Practices-Seite von Home Assistant rät zu kurzen Entitätsnamen ohne Raumangabe sowie zu Aliassen auf Entitäts-, Bereichs- und Etagenebene. Sind Entitätsnamen englisch, du nutzt Assist aber in einer anderen Sprache, kannst du Aliasse ergänzen, damit Geräte in dieser Sprache benannt werden können, etwa „Arbeitszimmerlampe“ und „Büro“ als Aliasse für eine Entität „Study Light“.',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'Welches Tool-Set von Home Assistant das Modell bekommt',
        content:
          '**Die Dokumentation von Home Assistant beschreibt zwei eingebaute KI-Tool-Sets: „Device control“ erreicht nur Entitäten, die du dem Assistenten freigibst; „Home Assistant“ erreicht jede Entität, ist auf Administratoren beschränkt und fragt vor dem Handeln nicht nach (Dokumentation gelesen am 22. Dezember 2026).**',
        items: [
          'Die Dokumentation rät, das Set „Home Assistant“ nur für einen Assistenten zu verwenden, der das System verwaltet, und für die alltägliche Sprachsteuerung einen getrennten Assistenten nur mit „Device control“ zu führen. Sie warnt, dass das Set „Home Assistant“ bei einer missverstandenen Anfrage Geräte ausschalten oder Einstellungen ändern kann, die du nicht ändern wolltest; für Sprachsatelliten funktioniert es nicht.',
          'Standardwerte bei der Freigabe: „Expose new entities“ ist für Assist standardmäßig aktiv. Laut Dokumentation werden Lichter, Schalter, Ventilatoren, Klima und Abdeckungen, einschließlich Garagentoren, automatisch freigegeben; Schlösser, Alarmzentralen und Skripte werden nie automatisch freigegeben. Prüfe den Tab Expose und gib nichts frei, was nicht per Sprache geöffnet werden soll.',
          'Laut Tool-Dokumentation von Home Assistant entsperrt der Intent „turn off“ ein Schloss, und „turn on“ sperrt es. Lesart von PromptQuorum: Ein freigegebenes Schloss ließe sich durch ein missverstandenes „schalte es aus“ entsperren; lass Schlösser und Alarmzentralen daher nicht freigegeben, außer du nimmst das Risiko in Kauf und baust eine Bestätigung ein. Nicht freigegeben heißt nicht unerreichbar: Das Set „Home Assistant“ kann Entitäten erreichen, die du nicht freigegeben hast; nutze es daher nur an einem getrennten Administrator-Assistenten.',
          '„Prefer handling commands locally“ ist standardmäßig aktiv: Der eingebaute Agent versucht jeden Befehl zuerst, nur nicht erkannte Befehle gehen an das LLM, und Satz-Trigger laufen immer zuerst. Was der eingebaute Agent erledigt, gibt dem Modell weniger Gelegenheit zu raten (Lesart von PromptQuorum).',
          'Manche kleineren Modelle chatten schlechter, wenn KI-Tools ausgewählt sind. Die Ollama-Dokumentation schlägt einen zweiten, reinen Chat-Agenten ohne Tool-Sets vor; ein neuer Ollama-Konversationsagent startet ohne ausgewählte Tool-Sets.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: 'Aktuellen Zustand übergeben, nicht angenommenen Zustand',
        content:
          '**Automatisierungen, die vom Sensorzustand abhängen, sollten die tatsächliche aktuelle Messung zum Ausführungszeitpunkt abfragen, statt sich auf die Erinnerung des Modells an einen früheren Gesprächsschritt oder eine Annahme über den typischen Zustand zu verlassen.**',
        items: [
          'Bei jeder Automatisierung, bei der "ist das Fenster offen" oder "ist das Licht schon an" für die Entscheidung wichtig ist, hole diesen Zustand direkt als Teil der Automatisierungslogik ab, statt darauf zu vertrauen, dass das Modell ihn über ein Gespräch hinweg korrekt verfolgt hat.',
          'Dies ist ein allgemeines Prinzip zur Reduktion von Prompt-Brüchigkeit (siehe den clusterübergreifenden Leitfaden zu diesem Thema), speziell angewendet auf sensorgestützten Smart-Home-Zustand.',
          'Das Kombinieren mehrerer Sensormessungen (Sensorfusion) vor dem Handeln kann ebenfalls verringern, dass eine einzelne Fehlmessung in eine Entscheidung einfließt — siehe die Sensorfusion im Smart-Home-Leitfaden.',
          'Das Tool-Set „Device control“ von Home Assistant enthält ein Live-Kontext-Tool (homeassistant__GetLiveContext), das den aktuellen Zustand freigegebener Entitäten liefert. Seit Home Assistant 2026.9 tragen Tool-Namen die Integrations-Domain als Präfix; eigene Prompts, die ein Tool nennen, müssen angepasst werden (Release Notes 2026.9).',
          'Seit Home Assistant 2026.12 kennt Assist den Bereich: „Schalte das Licht ein“ an einem Sprachsatelliten im Schlafzimmer sucht zuerst Lichter im Schlafzimmer (Release Notes 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'Testen und Fehler erkennen',
        content:
          '**Teste Automatisierungen gegen Grenzfälle — eine umbenannte Entität, ein vorübergehend offline Gerät, einen mehrdeutigen Befehl —, bevor du ihnen zutraust, unbeaufsichtigt zu laufen, genauso wie du jede andere Automatisierungslogik testen würdest.**',
        items: [
          'Teste bewusst einen Befehl, der eine kürzlich umbenannte oder entfernte Entität referenziert, um zu bestätigen, dass die Automatisierung sicher fehlschlägt (nach Klärung fragt oder nichts tut), statt bei einem ähnlich benannten Gerät zu raten.',
          'Protokolliere automatisierungsausgelöste Aktionen während einer anfänglichen Testphase, damit du überprüfen kannst, was das Modell tatsächlich getan hat im Vergleich zu deiner Absicht, und stille Fehlauslösungen erkennst, bevor sie zur Routine werden.',
          'Starte neue LLM-gesteuerte Automatisierungen bei risikoarmen Geräten (Beleuchtung), bevor du das Muster auf risikoreichere ausweitest (Schlösser, Sicherheitssysteme), wo eine falsche Aktion mehr Konsequenzen hat.',
          'Nutze die Debug-Ansicht je Assistent in Home Assistant (Settings > Voice assistants, Drei-Punkte-Menü, Debug): Sie zeigt, was verstanden wurde, wie es gedeutet wurde, welche Entitäten gemeint waren und die Antwort. Der Satz-Parser (sentence parser) testet nur den eingebauten Agenten und führt den Befehl nicht aus; „Run text pipeline“ testet den gewählten Assistenten samt LLM-Agent und führt den Befehl aus, probiere es also zuerst an einem harmlosen Gerät (Dokumentation zur Fehlersuche).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'Was die öffentliche Evidenz zeigt und was nicht',
        content:
          '**Öffentliche Belege zu Halluzinationen im Smart Home sind begrenzt und stammen von Dritten: Die Zahlen unten kommen aus einem Community-Benchmark und einem Forschungs-Preprint, nicht aus Tests von PromptQuorum, und sie lassen sich nicht automatisch auf dein Zuhause übertragen.**',
        items: [
          'Das Community-Projekt Home LLM Leaderboard weist jedes Modell auf einem Small-Home-Set (196 Aufgaben mit deutlich weniger Entitäten, Geräten und Bereichen) und einem vollen Set (460 Aufgaben in synthetischen Haushalten) aus. Qwen3 4B instruct erreichte 86,7 % im Small-Home-Set und 71,7 % im vollen Set; Qwen3.5 4B erreichte 88,3 % und 81,1 %. Die Werte hängen von Modell, Datum, Home-Assistant-Version und Hardware ab (gelesen am 22. Dezember 2026).',
          'Ein Forschungs-Preprint (arXiv 2603.16207, eingereicht am 17. März 2026) stellt fest, dass die direkte Ausführung von LLM-erzeugten Befehlen oft zu Entitäts-Halluzinationen führt, etwa zur Steuerung nicht existierender Geräte. Er schlägt eine zweistufige Prüfung vor: ungültige Anweisungen gegen den aktuellen Hauszustand filtern, dann vor der Ausführung einen deterministischen Prüfer für Raum, Gerät und Fähigkeit durchlaufen. In den eigenen Experimenten der Autoren auf den Benchmarks HomeBench und SAGE werden 58,56 % Exact Match und 87,04 % Ablehnung ungültiger Anweisungen berichtet. Es ist ein Forschungsrahmen, keine Funktion von Home Assistant.',
          'Lesart von PromptQuorum: Das Small-Home-Set ist eine vereinfachte Variante für kleinere Modelle, die Lücke hängt also nicht nur an der Zahl der Entitäten, und die beiden Modelle tragen in der Tabelle unterschiedliche Versionsangaben (2026.1.1 und 2026.2.3). Keine der beiden Quellen belegt ein Ergebnis für dein Setup. Teste deine eigenen Befehle.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'LLM-Halluzinationen reduzieren: die Kurzliste',
        content:
          '**Die allgemeinen Techniken gegen LLM-Halluzinationen — das Modell an echten Daten verankern, seine Ausgabe einschränken, vor dem Handeln prüfen und sicher fehlschlagen — haben in Home Assistant jeweils eine direkte Smart-Home-Entsprechung.**',
        items: [
          'An echten Daten verankern: Die Smart-Home-Variante von Retrieval ist, die aktuelle Entitätsliste und die aktuellen Zustände in den Kontext des Modells zu übergeben, statt sich auf sein Trainingswissen zu verlassen.',
          'Ausgabe einschränken: Nutze Tool-Calling (Function Calling), damit das Modell nur einen Aufruf für eine existierende Entität und einen existierenden Dienst zurückgeben kann — keinen Freitext, den ein Skript erst interpretieren muss.',
          'Angriffsfläche verkleinern: Gib nur die Entitäten frei, die gesteuert werden sollen. Das Tool-Set „Device control“ erreicht nur freigegebene Entitäten, und die Best-Practices-Seite von Home Assistant rät, nur das Nötigste freizugeben, auch weil mehr freigegebene Entitäten einen größeren Kontext und höhere Kosten pro Anfrage bei einem LLM-Agenten bedeuten.',
          'Ein Modell mit Tool-Unterstützung wählen: Laut der Ollama-Dokumentation von Home Assistant können nur Modelle mit Tool-Unterstützung das Zuhause steuern, und kleinere Modelle machen eher Fehler als größere.',
          'Prüfen und sicher fehlschlagen: Prüfe den Zustand der Zielentität vor der Aktion, lies ihn danach zurück und frage nach oder tu nichts, wenn die Zuordnung unsicher ist.',
          'Bei folgenreichen Geräten den Menschen einbinden: Allgemeine Hinweise zu LLMs im Produktivbetrieb, etwa der KDnuggets-Überblick vom März 2026, nennen die Weitergabe an einen Menschen bei Antworten mit geringer Sicherheit. Lesart von PromptQuorum für das Smart Home: eine Bestätigung, bevor Schlösser, Alarmanlagen oder Garagentore handeln.',
          'Über die Zeit überwachen: Sieh dir die Debug-Ansicht und deine Automatisierungsprotokolle regelmäßig an, denn Modelländerungen, umbenannte Entitäten und neue Geräte verändern das Verhalten (allgemeine Hinweise zur Überwachung, ebenfalls im KDnuggets-Überblick).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Wie unterscheidet sich das von allgemeinen Hinweisen zur KI-Halluzination?', a: 'Allgemeine Hinweise zur Halluzinationsreduktion (siehe den Leitfaden zu KI-Halluzinationen) behandeln erfundene Fakten in offener Textgenerierung. Dieser Artikel ist spezifisch für die Function-Calling-Fehlermodi, die auftreten, wenn ein LLM einen Befehl auf eine Geräteaktion abbildet.' },
          { q: 'Halluziniert ein kleineres Modell in diesem Kontext mehr oder weniger?', a: 'Das hängt vom Umfang ab, nicht allein von der Größe. Ein kleines Modell, das auf wenige freigegebene Entitäten beschränkt ist, kann einfache Befehle bewältigen, doch die Ollama-Dokumentation von Home Assistant weist darauf hin, dass kleinere Modelle eher Fehler machen als größere, und nur Modelle mit Tool-Unterstützung können das Zuhause überhaupt steuern. Grenze zuerst die Entitätsliste ein und teste das Modell dann mit deinen eigenen Befehlen — siehe den Leitfaden zu kleinen Sprachmodellen.' },
          { q: 'Kann ich falsche Geräteauslösungen vollständig eliminieren?', a: 'Nicht vollständig. Die Beschränkung des Function-Calling-Schemas auf deine echte aktuelle Entitätsliste, eindeutige Entitätsnamen und das Testen von Grenzfällen sollten falsche Geräteauslösungen verringern; wie stark, misst keine der von PromptQuorum gelesenen Quellen. Betrachte es als Risikoreduktion, nicht als Garantie.' },
          { q: 'Sollte ich ein LLM Schlösser und Sicherheitssysteme steuern lassen?', a: 'Beginne mit risikoärmeren Geräten (Beleuchtung), um Vertrauen in deine Konfiguration aufzubauen, bevor du die LLM-Steuerung auf folgenreichere Geräte wie Schlösser ausweitest. Laut Dokumentation von Home Assistant werden Schlösser und Alarmzentralen nicht automatisch freigegeben, und das Set „Home Assistant“ kann jede Entität erreichen und fragt vor dem Handeln nicht nach; gibst du ein Schloss frei, baue eine Bestätigung ein. Nicht freigegeben heißt nicht unerreichbar: Das Set „Home Assistant“ kann Entitäten erreichen, die du nicht freigegeben hast; nutze es daher nur an einem getrennten Administrator-Assistenten. Das ist eine Risikomanagement-Entscheidung, keine technische Anforderung.' },
          { q: 'Übernimmt Home Assistants Ollama-Integration das Entitäts-Grounding automatisch?', a: 'Sie erzeugt die Liste verfügbarer Entitäten dynamisch aus deiner aktuellen Konfiguration für den Konversations-Agenten, was einen Großteil des hier beschriebenen Groundings übernimmt — siehe den Leitfaden zur Home-Assistant-Ollama-Integration für die Einrichtungsdetails.' },
          { q: 'Was sollte eine Automatisierung tun, wenn sie die richtige Entität nicht sicher identifizieren kann?', a: 'Sicher fehlschlagen — nach Klärung fragen oder nichts tun —, statt bei einer ähnlich benannten Entität zu raten. Das ist eine Designentscheidung dafür, wie du die Function-Calling-Logik der Automatisierung strukturierst.' },
          { q: 'Wie reduziere ich LLM-Halluzinationen in Home Assistant?', a: 'Gib nur die Entitäten frei, die gesteuert werden sollen, beschränke das Modell auf Tool-Aufrufe für diese Entitäten, übergib den aktuellen Zustand statt dich auf das Gedächtnis zu verlassen, nutze ein Modell mit Tool-Calling-Unterstützung, teste Grenzfälle und lass die Automatisierung bei Unsicherheit sicher fehlschlagen. Kein einzelner Schritt beseitigt das Risiko; zusammen verringern sie es.' },
          { q: 'Wie viele Entitäten sollte ich einem LLM in Home Assistant freigeben?', a: 'Home Assistant nennt keine feste Zahl. Die Ollama-Dokumentation sagt, nur die Entitäten freizugeben, die der Assistent nutzen soll, weil kleinere Modelle eher Fehler machen; die Best-Practices-Seite rät, nur das Nötigste freizugeben. Beginne mit den wenigen Geräten, die du wirklich steuern willst, und ergänze weitere, sobald die Zuverlässigkeit stimmt. Neue Entitäten werden standardmäßig freigegeben; Lichter, Abdeckungen einschließlich Garagentoren sowie Klima werden automatisch freigegeben, Schlösser und Alarmzentralen nicht (gelesen am 22. Dezember 2026).' },
          { q: 'Welches Tool-Set von Home Assistant sollte ein Alltags-Sprachassistent nutzen?', a: 'Laut Dokumentation von Home Assistant „Device control“, das nur freigegebene Entitäten erreicht. Das Set „Home Assistant“ kann jede Entität erreichen und fragt vor dem Handeln nicht nach; die Dokumentation rät daher, es nur für einen getrennten Assistenten zur Systemverwaltung zu verwenden.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Intelligentere Hausautomationen mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm) — das breitere Automatisierungsmuster, das dieser Artikel verfeinert',
          '[Ollama mit Home Assistant verbinden: Lokaler KI-Assistent](/de/smart-home/home-assistant-ollama-integration) — die Integration, die das Entitätsschema erzeugt',
          '[Kleine Sprachmodelle für die Smart-Home-Steuerung](/de/smart-home/local-small-language-models-smart-home) — warum eingegrenzte Modelle hier helfen',
          '[Sensorfusion im Smart Home](/de/smart-home/sensor-fusion-smart-home) — Reduktion von Fehlern durch einzelne Sensoren',
          '[KI-Halluzinationen reduzieren: Ein praktischer Leitfaden](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — clusterübergreifend: allgemeine Techniken zur Halluzinationsreduktion',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        content:
          '**Die Dokumentationsseiten von Home Assistant wurden am 22. Dezember 2026 gelesen, die übrigen Quellen am selben Tag.**',
        items: [
          '[Home Assistant: Ollama-Integration](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: KI-Tools (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: Geräte für Sprachassistenten freigeben](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: Best Practices für Sprachsteuerung](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: KI-Agent und lokale Befehlsverarbeitung](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: Fehlersuche bei Assist und Debug-Ansicht](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9: Release Notes](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12: Release Notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (Preprint)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (Artikel vom März 2026)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM-Halluzinationen in der Hausautomation senken (2026)',
      description: 'LLM-Halluzinationen in Home Assistant reduzieren: Warum eine KI das falsche Gerät auslöst oder Entitäten erfindet, und die Grounding-Maßnahmen, die helfen.',
      url: 'https://www.promptquorum.com/de/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LLM-Halluzination' }, { '@type': 'Thing', name: 'Function Calling' }, { '@type': 'Thing', name: 'Zuverlässigkeit der Hausautomation' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        { '@type': 'Question', name: 'Wie unterscheidet sich das von allgemeinen Hinweisen zur KI-Halluzination?', acceptedAnswer: { '@type': 'Answer', text: 'Allgemeine Hinweise behandeln erfundene Fakten in offenem Text. Dieser Artikel ist spezifisch für Function-Calling-Fehler, die auftreten, wenn ein LLM einen Befehl auf eine Geräteaktion abbildet.' } },
        { '@type': 'Question', name: 'Kann ich falsche Geräteauslösungen vollständig eliminieren?', acceptedAnswer: { '@type': 'Answer', text: 'Nicht vollständig. Das Beschränken des Schemas auf deine echte Entitätsliste und das Testen von Grenzfällen sollten Fehlauslösungen verringern; eine Garantie gibt es nicht.' } },
        { '@type': 'Question', name: 'Sollte ich ein LLM Schlösser und Sicherheitssysteme steuern lassen?', acceptedAnswer: { '@type': 'Answer', text: 'Beginne mit risikoärmeren Geräten wie Beleuchtung. Laut Dokumentation von Home Assistant werden Schlösser und Alarmzentralen nicht automatisch freigegeben; gibst du ein Schloss frei, baue eine Bestätigung ein. Nicht freigegeben heißt nicht unerreichbar: Das Set „Home Assistant“ kann Entitäten erreichen, die du nicht freigegeben hast; nutze es daher nur an einem getrennten Administrator-Assistenten.' } },
        { '@type': 'Question', name: 'Was sollte eine Automatisierung tun, wenn sie die richtige Entität nicht sicher identifizieren kann?', acceptedAnswer: { '@type': 'Answer', text: 'Sicher fehlschlagen — nach Klärung fragen oder nichts tun —, statt bei einer ähnlich benannten Entität zu raten.' } },
        { '@type': 'Question', name: 'Wie reduziere ich LLM-Halluzinationen in Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Gib nur die Entitäten frei, die gesteuert werden sollen, beschränke das Modell auf Tool-Aufrufe für diese Entitäten, übergib den aktuellen Zustand statt dich auf das Gedächtnis zu verlassen, nutze ein Modell mit Tool-Calling-Unterstützung, teste Grenzfälle und lass die Automatisierung bei Unsicherheit sicher fehlschlagen. Kein einzelner Schritt beseitigt das Risiko; zusammen verringern sie es.' } },
        { '@type': 'Question', name: 'Wie viele Entitäten sollte ich einem LLM in Home Assistant freigeben?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant nennt keine feste Zahl. Die Ollama-Dokumentation sagt, nur die Entitäten freizugeben, die der Assistent nutzen soll; die Best-Practices-Seite rät, nur das Nötigste freizugeben. Beginne mit wenigen Geräten und ergänze weitere, sobald die Zuverlässigkeit stimmt.' } },
        { '@type': 'Question', name: 'Welches Tool-Set von Home Assistant sollte ein Alltags-Sprachassistent nutzen?', acceptedAnswer: { '@type': 'Answer', text: 'Laut Dokumentation von Home Assistant „Device control“, das nur freigegebene Entitäten erreicht. Das Set „Home Assistant“ erreicht jede Entität und fragt nicht nach; nutze es nur für einen getrennten Verwaltungsassistenten.' } },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-fr.webp',
    title: "Réduire les hallucinations LLM dans la domotique (2026)",
    seoTitle: "Réduire les hallucinations LLM dans la domotique (2026)",
    intro:
      "Une hallucination LLM en domotique ne ressemble pas à un fait halluciné par un chatbot : elle se traduit par le déclenchement du mauvais appareil, une mauvaise lecture de l'état réel d'un capteur, ou la référence à une entité qui n'existe pas dans votre installation Home Assistant. Cet article couvre les modes de défaillance propres à la maison connectée et les techniques de grounding — schémas de function calling et contraintes de liste d'entités — qui les réduisent, en s'appuyant sur les conseils généraux de réduction des hallucinations déjà couverts ailleurs sur ce site.",
    metaDescription:
      'Réduire les hallucinations LLM dans Home Assistant : pourquoi une IA déclenche le mauvais appareil ou invente des entités, et ce qui peut aider.',
    twitterDescription:
      "Pourquoi un LLM local déclenche parfois le mauvais appareil domotique — et les techniques de contrainte d'entités qui corrigent cela.",
    readTime: '7 min de lecture',
    audience: "Utilisateurs de Home Assistant avec des automatisations pilotées par LLM qui veulent moins d'erreurs de déclenchement",
    primaryTerm: 'hallucination llm domotique',
    targetKeywords: [
      'hallucination llm domotique',
      'ia automatisation mauvais appareil declenche',
      'home assistant llm erreurs entites',
      'reduire erreurs automatisation ia',
      'function calling grounding home assistant',
    ],
    leadAnswerBlock:
      '**En domotique, une hallucination LLM consiste à déclencher le mauvais appareil, à mal lire l\'état d\'un capteur ou à citer une entité qui n\'existe pas.** Limiter le modèle à votre liste d\'entités réelle et actuelle et à un jeu d\'outils minimal réduit ces erreurs sans les supprimer.',
    quickAnswerTop: {
      fr: {
        question: "Pourquoi mon IA domotique déclenche-t-elle parfois le mauvais appareil ?",
        answer:
          "Cela arrive généralement quand le modèle raisonne sur des noms ou états d'appareils issus de son entraînement général plutôt que de votre liste d'entités réelle et actuelle — par exemple en supposant qu'une entité \"lampe du salon\" existe alors que la vôtre s'appelle en réalité \"lampe de lecture\". La solution est le grounding : contraindre le schéma de function calling du modèle aux seules entités qui existent réellement dans votre instance Home Assistant, et transmettre l'état actuel de l'entité directement plutôt que de laisser le modèle le déduire ou s'en souvenir. C'est un rétrécissement propre à la domotique de la technique générale de réduction des hallucinations, appliqué spécifiquement à la couche function calling.",
        bullets: [
          "Cause racine : le modèle devine les noms/états d'appareils au lieu d'utiliser votre liste d'entités réelle et actuelle",
          "Solution : contraindre le schéma de function calling aux seules entités réelles et actuelles — pas de noms d'appareils en texte libre",
          "Transmettre l'état actuel du capteur/appareil directement dans le prompt plutôt que de laisser le modèle le supposer ou s'en souvenir",
          "Différent de l'hallucination générale des chatbots — voir le guide général pour ce sujet plus large",
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: "À quoi ressemble l'hallucination en domotique", anchor: 'what-it-looks-like' },
      { label: 'Grounding : se contraindre aux entités réelles', anchor: 'grounding' },
      { label: 'Quel jeu d\'outils le modèle reçoit', anchor: 'tool-sets' },
      { label: "Transmettre l'état actuel, pas un état supposé", anchor: 'current-state' },
      { label: 'Tester et détecter les erreurs', anchor: 'testing' },
      { label: 'Ce que montrent les preuves publiques', anchor: 'evidence' },
      { label: 'Réduire les hallucinations LLM : la liste courte', anchor: 'general-techniques' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "L'hallucination LLM en domotique signifie déclencher le mauvais appareil ou inventer une entité inexistante, corrigée principalement en contraignant le schéma de function calling du modèle à votre liste d'entités réelle et actuelle." },
      { type: 'plain-terms', content: "Une hallucination IA générale consiste à inventer un fait erroné. Dans une maison connectée, l'erreur équivalente est que l'IA allume la mauvaise lumière ou pense qu'une porte est verrouillée alors qu'elle ne l'est pas, généralement parce qu'elle a deviné un nom d'appareil au lieu de vérifier ce qui existe réellement. La principale solution consiste à ne laisser l'IA choisir que parmi une liste de vos appareils réels et actuels, plutôt que de la laisser en inventer ou en supposer un." },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          "Hallucination en domotique = mauvais appareil déclenché, état mal lu, ou entité inexistante référencée — pas un fait général inventé",
          "Solution principale : contraindre le schéma de function calling du modèle à votre seule liste d'entités réelle et actuelle",
          "Transmettre l'état actuel du capteur/appareil directement dans le prompt, plutôt que de laisser le modèle le supposer ou s'en souvenir depuis plus tôt dans une conversation",
          'Gardez la liste d\'entités restreinte, quelle que soit la taille du modèle : la documentation Ollama de Home Assistant note que les petits modèles se trompent plus souvent — associez tout modèle à une liste d\'entités bien délimitée et choisissez-en un qui prend en charge l\'appel d\'outils (voir le guide sur les petits modèles de langage)',
          "Tester les automatisations sur des cas limites (entités renommées, appareils hors ligne) avant de leur faire confiance sans supervision",
          'L\'exposition n\'est pas une garantie de sécurité : selon la documentation de Home Assistant, le jeu d\'outils « Home Assistant » atteint toutes les entités et agit sans demander, donc un assistant vocal du quotidien ne devrait recevoir que « Device control »',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: "À quoi ressemble l'hallucination en domotique",
        content:
          "**Les trois modes de défaillance courants sont : déclencher un appareil au nom similaire mais erroné, agir sur un état de capteur supposé plutôt que réel, et référencer une entité qui n'existe pas du tout dans votre installation.**",
        items: [
          "Déclenchement du mauvais appareil : demander d'éteindre \"la lampe\" quand vous en avez plusieurs, et le modèle en choisit une sur la base d'une supposition plutôt que de demander une clarification ou d'utiliser correctement le contexte.",
          "État supposé : une automatisation agit comme si une fenêtre était fermée parce que c'est le cas le plus fréquent, plutôt que de vérifier la lecture réelle et actuelle du capteur.",
          "Entité inexistante : le modèle référence un nom d'appareil qui semble plausible (parce que courant dans les données d'entraînement) mais qui n'a en réalité jamais été configuré dans votre instance Home Assistant.",
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'Grounding : se contraindre aux entités réelles',
        content:
          '**Le correctif principal est un schéma d\'appel de fonctions qui n\'expose au modèle que votre liste réelle et actuelle d\'entités, de sorte qu\'il ne peut appeler des fonctions que pour des appareils existants ; cela écarte les noms d\'entités inventés, mais n\'empêche pas le modèle de choisir le mauvais appareil réel.**',
        items: [
          "Générez le schéma de function calling (ou la liste d'entités transmise au modèle) dynamiquement à partir du registre d'entités actuel et réel de Home Assistant, plutôt qu'une liste écrite à la main ou obsolète qui peut se désynchroniser au fil de l'ajout/suppression d'appareils.",
          "Si votre installation a des noms d'entités ambigus (plusieurs entités \"lumière\"), renommez-les pour qu'elles soient plus distinctes plutôt que de compter sur le modèle pour désambiguïser correctement — c'est une correction de configuration, pas de prompting, et elle est plus fiable.",
          "Le guide d'intégration Home Assistant-Ollama couvre la mise en place pratique de la connexion d'Ollama à l'agent de conversation de Home Assistant, qui gère automatiquement une grande partie de cette génération de schéma.",
          'Dans Home Assistant, le jeu d\'outils « Device control » n\'atteint que les entités que vous exposez à l\'assistant (Settings > Voice assistants, ouvrir l\'assistant, puis l\'onglet Expose) ; exposer moins d\'entités, choisies à dessein, réduit donc l\'ensemble des mauvaises réponses possibles. La page de bonnes pratiques de Home Assistant conseille d\'exposer le strict minimum. Sa documentation Ollama indique que seuls les modèles compatibles avec les outils peuvent utiliser les outils d\'IA, que les petits modèles se trompent plus souvent, et que la fenêtre de contexte est de 8192 jetons par défaut, une valeur plus grande convenant aux maisons comptant plus d\'entités exposées (lu le 22 décembre 2026).',
          'Noms et alias comptent : la page de bonnes pratiques de Home Assistant conseille des noms d\'entités courts sans la pièce, ainsi que des alias au niveau de l\'entité, de la zone et de l\'étage. Si vos noms d\'entités sont en anglais mais que vous utilisez Assist dans une autre langue, vous pouvez ajouter des alias pour nommer les appareils dans cette langue, par exemple « lampe du salon » pour une entité nommée « Living Room Light ».',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'Quel jeu d\'outils Home Assistant le modèle reçoit',
        content:
          '**La documentation de Home Assistant décrit deux jeux d\'outils d\'IA intégrés : « Device control », qui n\'atteint que les entités exposées à l\'assistant, et « Home Assistant », qui atteint toutes les entités, est réservé aux administrateurs et ne demande pas avant d\'agir (documentation lue le 22 décembre 2026).**',
        items: [
          'La documentation conseille de n\'utiliser le jeu « Home Assistant » que pour un assistant qui gère le système, et de garder pour la commande vocale quotidienne un assistant distinct avec « Device control » seul. Elle avertit que, si l\'agent comprend mal une demande, le jeu « Home Assistant » peut éteindre des appareils ou modifier des réglages que vous ne vouliez pas toucher ; il ne fonctionne pas avec les satellites vocaux.',
          'Réglages d\'exposition par défaut : « Expose new entities » est activé par défaut pour Assist. Selon la documentation, les lumières, interrupteurs, ventilateurs, climatiseurs et ouvrants, y compris les portes de garage et portails, sont exposés automatiquement, tandis que les serrures, centrales d\'alarme et scripts ne le sont jamais. Parcourez l\'onglet Expose et cessez d\'exposer tout ce que vous ne voulez pas ouvrir à la voix.',
          'La documentation des outils de Home Assistant indique que, pour une serrure, l\'intention « turn off » la déverrouille et « turn on » la verrouille. Lecture de PromptQuorum : une serrure exposée pourrait donc être déverrouillée par un « éteins-la » mal compris ; laissez serrures et centrales d\'alarme non exposées, sauf si vous acceptez ce risque et ajoutez une étape de confirmation. Non exposé ne veut pas dire inaccessible : le jeu « Home Assistant » peut atteindre des entités que vous n\'avez pas exposées ; ne l\'utilisez donc que sur un assistant d\'administration distinct.',
          '« Prefer handling commands locally » est activé par défaut : l\'agent intégré essaie chaque commande en premier, seules les commandes non reconnues vont au LLM, et les déclencheurs de phrases passent toujours en premier. Ce que l\'agent intégré traite laisse au modèle moins d\'occasions de se tromper (lecture de PromptQuorum).',
          'Certains petits modèles conversent moins bien quand des outils d\'IA sont sélectionnés. La documentation Ollama suggère d\'ajouter un second agent, réservé à la conversation, sans aucun jeu d\'outils ; un nouvel agent de conversation Ollama démarre sans jeu d\'outils sélectionné.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: "Transmettre l'état actuel, pas un état supposé",
        content:
          "**Les automatisations qui dépendent de l'état d'un capteur devraient interroger la lecture réelle et actuelle au moment de l'exécution, plutôt que de se fier à la mémoire du modèle d'un tour de conversation antérieur ou à une supposition sur l'état typique.**",
        items: [
          "Pour toute automatisation où \"la fenêtre est-elle ouverte\" ou \"la lumière est-elle déjà allumée\" compte pour la décision, récupérez cet état directement dans la logique de l'automatisation, plutôt que de faire confiance au modèle pour l'avoir correctement suivi au fil d'une conversation.",
          "Il s'agit d'un principe général de réduction de la fragilité des prompts (voir le guide transversal sur ce sujet), appliqué spécifiquement à l'état de la maison connectée reposant sur des capteurs.",
          "Combiner plusieurs lectures de capteurs (fusion de capteurs) avant d'agir peut aussi réduire le risque qu'une mauvaise lecture d'un seul capteur influence une décision — voir la fusion de capteurs dans le guide de la maison connectée.",
          'Le jeu d\'outils « Device control » de Home Assistant comprend un outil de contexte en direct (homeassistant__GetLiveContext) qui renvoie l\'état actuel des entités exposées. Depuis Home Assistant 2026.9, les noms d\'outils portent le domaine de l\'intégration en préfixe, donc les invites personnalisées qui nomment un outil doivent être mises à jour (notes de version 2026.9).',
          'Depuis Home Assistant 2026.12, Assist tient compte de la zone : « Allume la lumière » dit à un satellite vocal de la chambre cherche d\'abord les lumières de la chambre (notes de version 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'Tester et détecter les erreurs',
        content:
          "**Testez les automatisations sur des cas limites — une entité renommée, un appareil temporairement hors ligne, une commande ambiguë — avant de leur faire confiance pour fonctionner sans supervision, de la même façon que vous testeriez n'importe quelle logique d'automatisation.**",
        items: [
          "Testez délibérément une commande qui référence une entité récemment renommée ou supprimée pour confirmer que l'automatisation échoue de manière sûre (demande une clarification ou ne fait rien) plutôt que de deviner un appareil au nom similaire.",
          "Enregistrez les actions déclenchées par l'automatisation pendant une période d'essai initiale afin de pouvoir vérifier ce que le modèle a réellement fait par rapport à votre intention, en détectant les erreurs de déclenchement silencieuses avant qu'elles ne deviennent routinières.",
          "Commencez les nouvelles automatisations pilotées par LLM sur des appareils à faible enjeu (éclairage) avant d'étendre le modèle à des appareils à enjeu plus élevé (serrures, systèmes de sécurité) où une action erronée a plus de conséquences.",
          'Utilisez la vue Debug de chaque assistant dans Home Assistant (Settings > Voice assistants, menu à trois points, Debug) pour voir ce qui a été entendu, comment c\'est compris, quelles entités sont visées et la réponse. L\'analyseur de phrases (sentence parser) ne teste que l\'agent intégré et n\'exécute pas la commande ; « Run text pipeline » teste l\'assistant choisi avec son agent LLM et exécute la commande, essayez donc d\'abord sur un appareil sans danger (documentation de dépannage).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'Ce que les preuves publiques montrent, et ce qu\'elles ne montrent pas',
        content:
          '**Les preuves publiques sur les hallucinations en domotique sont limitées et viennent de tiers : les chiffres ci-dessous proviennent d\'un banc d\'essai communautaire et d\'une préimpression de recherche, pas de tests de PromptQuorum, et ils ne se transposent pas automatiquement à votre maison.**',
        items: [
          'Le projet communautaire Home LLM Leaderboard présente chaque modèle sur un jeu « petite maison » (196 tâches avec bien moins d\'entités, d\'appareils et de zones) et sur un jeu complet (460 tâches dans des maisons synthétiques). Qwen3 4B instruct a obtenu 86,7 % sur le jeu petite maison et 71,7 % sur le jeu complet ; Qwen3.5 4B, 88,3 % et 81,1 %. Les scores dépendent du modèle, de la date, de la version de Home Assistant et du matériel (lu le 22 décembre 2026).',
          'Une préimpression de recherche (arXiv 2603.16207, soumise le 17 mars 2026) indique que l\'exécution directe de commandes générées par un LLM conduit souvent à des hallucinations d\'entités, comme le pilotage d\'appareils inexistants. Elle propose un contrôle en deux étapes : filtrer les instructions invalides par rapport à l\'état actuel de la maison, puis faire passer un vérificateur déterministe de pièce, d\'appareil et de capacité avant l\'exécution. Dans leurs propres expériences sur les bancs d\'essai HomeBench et SAGE, les auteurs rapportent 58,56 % de correspondance exacte et 87,04 % de rejet des instructions invalides. C\'est un cadre de recherche, pas une fonction de Home Assistant.',
          'Lecture de PromptQuorum : le jeu petite maison est une variante simplifiée pour les petits modèles, l\'écart ne tient donc pas seulement au nombre d\'entités, et les deux modèles portent des versions différentes (2026.1.1 et 2026.2.3) dans le tableau. Aucune des deux sources ne prouve un résultat pour votre installation. Testez vos propres commandes.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'Réduire les hallucinations LLM : la liste courte',
        content:
          '**Les techniques générales contre les hallucinations LLM — ancrer le modèle dans des données réelles, contraindre sa sortie, vérifier avant d\'agir et échouer en sécurité — ont chacune une forme directe en domotique avec Home Assistant.**',
        items: [
          'Ancrer dans des données réelles : la version domotique de la récupération consiste à passer la liste d\'entités et les états actuels dans le contexte du modèle, au lieu de se fier à ce qu\'il a retenu de l\'entraînement.',
          'Contraindre la sortie : utilisez l\'appel d\'outils (function calling) pour que le modèle ne puisse renvoyer qu\'un appel vers une entité et un service existants, et non du texte libre qu\'un script doit ensuite interpréter.',
          'Réduire la surface : n\'exposez que les entités à piloter. Le jeu d\'outils « Device control » n\'atteint que les entités exposées, et la page de bonnes pratiques de Home Assistant conseille d\'exposer le strict minimum, en partie parce que plus d\'entités exposées signifient un contexte plus grand et un coût par requête plus élevé pour un agent LLM.',
          'Choisir un modèle capable d\'appeler des outils : la documentation Ollama de Home Assistant indique que seuls les modèles compatibles avec les outils peuvent piloter la maison, et que les petits modèles se trompent plus souvent que les grands.',
          'Vérifier et échouer en sécurité : contrôlez l\'état de l\'entité cible avant d\'agir, relisez-le ensuite, et demandez une précision ou ne faites rien si la correspondance est incertaine.',
          'Garder un humain dans la boucle pour les appareils à fort enjeu : les recommandations générales sur les LLM en production, comme l\'aperçu de KDnuggets de mars 2026, citent l\'escalade vers un humain pour les réponses peu fiables. Lecture de PromptQuorum pour la domotique : une étape de confirmation avant que serrures, alarmes ou portes de garage n\'agissent.',
          'Surveiller dans la durée : consultez régulièrement la vue Debug et vos journaux d\'automatisation, car les changements de modèle, les entités renommées et les nouveaux appareils modifient le comportement (recommandations générales de suivi, même aperçu de KDnuggets).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: "En quoi est-ce différent des conseils généraux sur l'hallucination IA ?", a: "Les conseils généraux de réduction des hallucinations (voir le guide sur les hallucinations IA) couvrent les faits inventés dans une génération de texte ouverte. Cet article est spécifique aux modes de défaillance du function calling qui se produisent quand un LLM associe une commande à une action sur un appareil." },
          { q: 'Un modèle plus petit hallucine-t-il plus ou moins dans ce contexte ?', a: 'Cela dépend du périmètre, pas seulement de la taille. Un petit modèle limité à quelques entités exposées peut gérer des commandes simples, mais la documentation Ollama de Home Assistant note que les petits modèles se trompent plus souvent que les grands, et que seuls les modèles compatibles avec les outils peuvent piloter la maison. Restreignez d\'abord la liste d\'entités, puis testez le modèle sur vos propres commandes — voir le guide sur les petits modèles de langage.' },
          { q: 'Puis-je éliminer complètement les déclenchements du mauvais appareil ?', a: 'Pas complètement. Contraindre le schéma de function calling à votre liste d\'entités réelle et actuelle, utiliser des noms d\'entités distincts et tester les cas limites devrait réduire les déclenchements du mauvais appareil, mais aucune source lue par PromptQuorum n\'en mesure l\'ampleur. Considérez cela comme une réduction du risque, pas une garantie.' },
          { q: 'Devrais-je laisser un LLM contrôler les serrures et les systèmes de sécurité ?', a: 'Commencez par des appareils à faible enjeu (éclairage) pour bâtir la confiance dans votre installation avant d\'étendre le contrôle par LLM à des appareils plus sensibles comme les serrures. Selon la documentation de Home Assistant, les serrures et les centrales d\'alarme ne sont pas exposées automatiquement et le jeu « Home Assistant » peut atteindre toutes les entités et ne demande pas avant d\'agir ; si vous exposez une serrure, ajoutez une étape de confirmation. Non exposé ne veut pas dire inaccessible : le jeu « Home Assistant » peut atteindre des entités que vous n\'avez pas exposées ; ne l\'utilisez donc que sur un assistant d\'administration distinct. C\'est un choix de gestion du risque, pas une exigence technique.' },
          { q: "L'intégration Ollama de Home Assistant gère-t-elle automatiquement le grounding des entités ?", a: "Elle génère dynamiquement la liste des entités disponibles à partir de votre installation actuelle pour l'agent de conversation, ce qui prend en charge une grande partie du grounding décrit ici — voir le guide d'intégration Home Assistant + Ollama pour les détails de configuration." },
          { q: "Que devrait faire une automatisation si elle ne peut pas identifier avec certitude la bonne entité ?", a: "Échouer de manière sûre — demander une clarification ou ne rien faire — plutôt que de deviner une entité au nom similaire. C'est un choix de conception dans la façon dont vous structurez la logique de function calling de l'automatisation." },
          { q: 'Comment réduire les hallucinations LLM dans Home Assistant ?', a: 'N\'exposez que les entités à contrôler, contraignez le modèle à des appels d\'outils pour ces entités, transmettez l\'état actuel plutôt que de vous fier à sa mémoire, utilisez un modèle compatible avec l\'appel d\'outils, testez les cas limites et faites échouer l\'automatisation en sécurité en cas de doute. Aucune étape ne supprime le risque ; ensemble, elles le réduisent.' },
          { q: 'Combien d\'entités exposer à un LLM dans Home Assistant ?', a: 'Home Assistant ne documente aucun nombre fixe. Sa documentation Ollama dit de n\'exposer que les entités que l\'assistant doit utiliser, car les petits modèles se trompent plus souvent, et sa page de bonnes pratiques conseille d\'exposer le strict minimum. Commencez par les quelques appareils que vous voulez réellement piloter et ajoutez-en à mesure que la fiabilité se confirme. Les nouvelles entités sont exposées par défaut ; les lumières, les ouvrants (portes de garage et portails compris) et le chauffage-climatisation le sont automatiquement, pas les serrures ni les centrales d\'alarme (lu le 22 décembre 2026).' },
          { q: 'Quel jeu d\'outils Home Assistant un assistant vocal du quotidien devrait-il utiliser ?', a: 'Selon la documentation de Home Assistant, « Device control », qui n\'atteint que les entités exposées. Le jeu « Home Assistant » peut atteindre toutes les entités et ne demande pas avant d\'agir ; la documentation conseille donc de le réserver à un assistant distinct qui gère le système.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Des automatisations domotiques plus intelligentes avec un LLM local](/fr/smart-home/ai-automations-local-llm) — le modèle d\'automatisation plus large que cet article affine',
          "[Connecter Ollama à Home Assistant : assistant IA local](/fr/smart-home/home-assistant-ollama-integration) — l'intégration qui génère le schéma d'entités",
          '[Petits modèles de langage pour le contrôle de la maison connectée](/fr/smart-home/local-small-language-models-smart-home) — pourquoi les modèles cadrés aident ici',
          '[Fusion de capteurs dans la maison connectée](/fr/smart-home/sensor-fusion-smart-home) — réduire les erreurs d\'un seul capteur',
          "[Réduire les hallucinations IA : un guide pratique](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — transversal : techniques générales de réduction des hallucinations",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        content:
          '**Les pages de documentation de Home Assistant ont été lues le 22 décembre 2026, les autres sources à la même date.**',
        items: [
          '[Home Assistant : intégration Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant : outils d\'IA (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant : exposer des appareils aux assistants vocaux](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant : bonnes pratiques pour la voix](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant : agent d\'IA et traitement local des commandes](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant : dépannage d\'Assist et vue Debug](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9 : notes de version](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12 : notes de version](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207 : Proactive Rejection and Grounded Execution (préimpression)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets : hallucinations in production LLMs (article de mars 2026)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Réduire les hallucinations LLM dans la domotique (2026)",
      description: 'Réduire les hallucinations LLM dans Home Assistant : pourquoi une IA déclenche le mauvais appareil ou invente des entités, et ce qui peut aider.',
      url: 'https://www.promptquorum.com/fr/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'Hallucination LLM' }, { '@type': 'Thing', name: 'Function calling' }, { '@type': 'Thing', name: 'Fiabilité de la domotique' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        { '@type': 'Question', name: "En quoi est-ce différent des conseils généraux sur l'hallucination IA ?", acceptedAnswer: { '@type': 'Answer', text: "Les conseils généraux couvrent les faits inventés dans un texte ouvert. Cet article est spécifique aux défaillances de function calling qui se produisent quand un LLM associe une commande à une action sur un appareil." } },
        { '@type': 'Question', name: 'Puis-je éliminer complètement les déclenchements du mauvais appareil ?', acceptedAnswer: { '@type': 'Answer', text: 'Pas complètement. Contraindre le schéma à votre liste d\'entités réelle et tester les cas limites devrait réduire ces erreurs, sans garantie.' } },
        { '@type': 'Question', name: 'Devrais-je laisser un LLM contrôler les serrures et les systèmes de sécurité ?', acceptedAnswer: { '@type': 'Answer', text: 'Commencez par des appareils à faible enjeu comme l\'éclairage. Selon la documentation de Home Assistant, serrures et centrales d\'alarme ne sont pas exposées automatiquement ; si vous exposez une serrure, ajoutez une étape de confirmation. Non exposé ne veut pas dire inaccessible : le jeu « Home Assistant » peut atteindre des entités que vous n\'avez pas exposées ; ne l\'utilisez donc que sur un assistant d\'administration distinct.' } },
        { '@type': 'Question', name: "Que devrait faire une automatisation si elle ne peut pas identifier avec certitude la bonne entité ?", acceptedAnswer: { '@type': 'Answer', text: "Échouer de manière sûre — demander une clarification ou ne rien faire — plutôt que de deviner une entité au nom similaire." } },
        { '@type': 'Question', name: 'Comment réduire les hallucinations LLM dans Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'N\'exposez que les entités à contrôler, contraignez le modèle à des appels d\'outils pour ces entités, transmettez l\'état actuel plutôt que de vous fier à sa mémoire, utilisez un modèle compatible avec l\'appel d\'outils, testez les cas limites et faites échouer l\'automatisation en sécurité en cas de doute. Aucune étape ne supprime le risque ; ensemble, elles le réduisent.' } },
        { '@type': 'Question', name: 'Combien d\'entités exposer à un LLM dans Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant ne documente aucun nombre fixe. Sa documentation Ollama dit de n\'exposer que les entités que l\'assistant doit utiliser, et sa page de bonnes pratiques conseille d\'exposer le strict minimum. Commencez par quelques appareils et ajoutez-en à mesure que la fiabilité se confirme.' } },
        { '@type': 'Question', name: 'Quel jeu d\'outils Home Assistant un assistant vocal du quotidien devrait-il utiliser ?', acceptedAnswer: { '@type': 'Answer', text: 'Selon la documentation de Home Assistant, « Device control », qui n\'atteint que les entités exposées. Le jeu « Home Assistant » atteint toutes les entités et ne demande pas avant d\'agir ; réservez-le à un assistant de gestion distinct.' } },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-ja.webp',
    title: 'ホームオートメーションにおけるLLM幻覚の低減（2026年）',
    seoTitle: 'ホームオートメーションにおけるLLM幻覚の低減（2026年）',
    intro:
      'ホームオートメーションにおけるLLM幻覚は、チャットボットの事実に関する幻覚とは様子が異なります。それは、間違ったデバイスを作動させる、センサーの実際の状態を誤って読み取る、あるいはHome Assistantのセットアップに存在しないエンティティを参照することを意味します。この記事では、スマートホーム特有の失敗モードと、それを減らすためのグラウンディング技術（関数呼び出しスキーマとエンティティリストによる制約）を扱います。これは、このサイトの他の箇所で既に扱われている一般的な幻覚低減のアドバイスを土台にしています。',
    metaDescription:
      'Home AssistantでLLMの幻覚を減らす方法：AIが間違ったデバイスを作動させたりエンティティを作り出したりする理由と、役立つ可能性のあるグラウンディング対策。',
    twitterDescription:
      'ローカルLLMが時折間違ったスマートホームデバイスを作動させる理由と、それを解決するエンティティ制約技術。',
    readTime: '読了時間7分',
    audience: '誤作動を減らしたい、LLM駆動の自動化を運用するHome Assistantユーザー',
    primaryTerm: 'llm 幻覚 ホームオートメーション',
    targetKeywords: [
      'llm 幻覚 ホームオートメーション',
      'ai 自動化 間違ったデバイス 作動',
      'home assistant llm エンティティエラー',
      'ai 自動化ミス 削減',
      'function calling グラウンディング home assistant',
    ],
    leadAnswerBlock:
      '**ホームオートメーションでは、LLM幻覚は通常、間違ったデバイスを作動させる、センサーの実際の状態を誤って読み取る、あるいは存在しないエンティティを参照することを意味します — これはチャットボットが事実を作り出すのとは異なる失敗モードであり、モデルにデバイス名について自由に推論させるのではなく、実際の現在のエンティティリストに制約することで低減されます。** 実在するエンティティのみを公開する関数呼び出しスキーマが主な対策です。完全になくすことはできません。',
    quickAnswerTop: {
      ja: {
        question: 'なぜスマートホームAIが時々間違ったデバイスを作動させるのですか？',
        answer:
          'これは通常、モデルが実際の現在のエンティティリストではなく、一般的な学習内容からデバイス名や状態を推論している場合に発生します — 例えば、実際のエンティティ名が「読書灯」であるにもかかわらず、「リビングライト」が存在すると推測してしまうケースです。解決策はグラウンディングです：モデルの関数呼び出しスキーマを、Home Assistantインスタンスに実際に存在するエンティティのみに制約し、モデルに推測や記憶に頼らせるのではなく、現在のエンティティ状態を直接渡します。これは一般的な幻覚低減技術をスマートホームに特化して絞り込んだものであり、具体的には関数呼び出し層に適用されます。',
        bullets: [
          '根本原因：実際の現在のエンティティリストを使う代わりに、モデルがデバイス名/状態を推測している',
          '対策：関数呼び出しスキーマを実在する現在のエンティティのみに制約する — 自由形式のデバイス名は使わない',
          'モデルに状態を推測させたり記憶させたりするのではなく、現在のセンサー/デバイス状態を直接プロンプトに渡す',
          '一般的なチャットボットの幻覚とは異なる — その広いトピックについては一般ガイドを参照',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'ホームオートメーションにおける幻覚の実例', anchor: 'what-it-looks-like' },
      { label: 'グラウンディング：実在するエンティティに制約する', anchor: 'grounding' },
      { label: 'モデルに渡すツールセットを選ぶ', anchor: 'tool-sets' },
      { label: '想定状態ではなく現在の状態を渡す', anchor: 'current-state' },
      { label: 'テストとエラーの検出', anchor: 'testing' },
      { label: '公開されている根拠が示すこと', anchor: 'evidence' },
      { label: 'LLMの幻覚を減らす：要点リスト', anchor: 'general-techniques' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ホームオートメーションにおけるLLM幻覚とは、間違ったデバイスを作動させたり存在しないエンティティを作り出したりすることであり、主にモデルの関数呼び出しスキーマを実際の現在のエンティティリストに制約することで解決されます。' },
      { type: 'plain-terms', content: '一般的なAI幻覚とは、間違った事実を作り出すことです。スマートホームでは、それに相当する誤りは、AIが間違ったライトを点けたり、鍵がかかっていないのにかかっていると判断したりすることで、たいていは実際に存在するものを確認する代わりにデバイス名を推測したことが原因です。主な解決策は、AIに実在するものを作らせたり推測させたりするのではなく、常に実際の現在のデバイスのリストからのみ選ばせることです。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          'ホームオートメーションの幻覚＝間違ったデバイスの作動、誤って読み取られた状態、または存在しないエンティティの参照であり、作り話の一般的な事実ではない',
          '主な対策：モデルの関数呼び出しスキーマを実際の現在のエンティティリストのみに制約する',
          '会話の以前の内容からモデルに推測・記憶させるのではなく、現在のセンサー/デバイス状態を直接プロンプトに渡す',
          'モデルの大きさにかかわらず、エンティティリストは絞り込んでください。Home AssistantのOllamaドキュメントは小さいモデルほど間違えやすいと述べているため、どのモデルでも範囲を絞ったエンティティリストと組み合わせ、ツール呼び出しに対応したモデルを選んでください（小規模言語モデルのガイド参照）',
          '無人で信頼する前に、エッジケース（名前変更されたエンティティ、オフラインのデバイス）に対して自動化をテストする',
          '公開は安全の保証ではありません：Home Assistantのドキュメントによると「Home Assistant」ツールセットはすべてのエンティティに届き、確認なしで動作するため、日常の音声アシスタントには「Device control」ツールセットだけを割り当てます',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'ホームオートメーションにおける幻覚の実例',
        content:
          '**3つの一般的な失敗モードは、似た名前だが間違ったデバイスを作動させること、実際ではなく想定されたセンサー状態に基づいて動作すること、そしてセットアップにまったく存在しないエンティティを参照することです。**',
        items: [
          '間違ったデバイスの作動：複数のランプがある状態で「ランプ」を消すように頼むと、モデルは確認やコンテキストの正しい利用ではなく、推測に基づいて1つを選んでしまいます。',
          '想定された状態：自動化が、実際の現在のセンサー読み取り値を確認する代わりに、一般的なケースであるという理由で窓が閉まっているかのように動作します。',
          '存在しないエンティティ：モデルは（学習データによく登場するため）もっともらしく聞こえるデバイス名を参照しますが、実際にはHome Assistantインスタンスに一度も設定されたことがありません。',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'グラウンディング：実在するエンティティに制約する',
        content:
          '**主な対策は、モデルに実際の最新のエンティティ一覧だけを見せる関数呼び出しスキーマです。存在するデバイスの関数しか呼べなくなるため、存在しないエンティティ名の捏造は排除できますが、実在する別のデバイスを選んでしまう誤りまでは防げません。**',
        items: [
          'デバイスの追加/削除に伴ってずれてしまう可能性のある手書きや古いリストではなく、Home Assistantの実際の現在のエンティティレジストリから関数呼び出しスキーマ（またはモデルに渡すエンティティリスト）を動的に生成してください。',
          'セットアップに曖昧なエンティティ名がある場合（複数の「ライト」エンティティなど）、モデルが正しく曖昧さを解消することに頼るのではなく、より区別しやすい名前に変更してください — これはプロンプトの修正ではなく設定の修正であり、より信頼性が高くなります。',
          'Home-Assistant-Ollama統合ガイドでは、この多くのスキーマ生成を自動的に処理するHome Assistantの会話エージェントにOllamaを接続する実際のセットアップを扱っています。',
          'Home Assistantでは、「Device control」ツールセットはアシスタントに公開したエンティティにしか届きません（Settings > Voice assistants でアシスタントを開き、Expose タブ）。そのため、厳選して少なく公開するほど、起こりうる誤答の範囲は狭まります。Home Assistantのベストプラクティスのページは、公開は必要最小限にするよう勧めています。OllamaのドキュメントによるとAIツールを使えるのはツール対応モデルだけで、小さいモデルほど間違えやすく、コンテキストウィンドウの既定値は8192トークンです。公開エンティティが多い家では、より大きな値が対応します（2026年12月22日に読み取った内容）。',
          '名前とエイリアスも重要です。Home Assistantのベストプラクティスのページは、エリア名を含まない短いエンティティ名と、エンティティ・エリア・フロアの各レベルのエイリアスを勧めています。エンティティ名が英語でも別の言語でAssistを使う場合は、その言語で呼べるようエイリアスを追加できます。たとえば「Living Room Light」というエンティティに、日本語のエイリアス「リビングの照明」を付けられます。',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'モデルに渡すHome Assistantのツールセットを選ぶ',
        content:
          '**Home Assistantのドキュメントは、2つの組み込みAIツールセットを説明しています。「Device control」はアシスタントに公開したエンティティにだけ届き、「Home Assistant」はすべてのエンティティに届き、管理者専用で、動作前に確認しません（2026年12月22日に読み取ったドキュメント）。**',
        items: [
          'ドキュメントは、「Home Assistant」セットをシステム管理用のアシスタントだけに使い、日常の音声操作には「Device control」だけの別のアシスタントを用意するよう勧めています。エージェントが依頼を誤解した場合、「Home Assistant」セットは意図しないデバイスを切ったり設定を変えたりしうると警告しており、音声端末（サテライト）では動作しません。',
          '公開の既定値：Assistでは「Expose new entities」が既定でオンです。ドキュメントによると、照明、スイッチ、ファン、空調、カバー（ガレージドアやゲートを含む）は自動的に公開され、鍵、アラーム制御パネル、スクリプトは自動では公開されません。Expose タブを確認し、音声で開けたくないものは公開を止めてください。',
          'Home Assistantのツールのドキュメントによると、鍵に対しては turn-off インテントが解錠、turn-on インテントが施錠になります。PromptQuorumの見方：公開した鍵は、聞き間違えた「消して」で解錠されうるため、そのリスクを受け入れて確認ステップを加えない限り、鍵とアラームパネルは公開しないでください。公開していないことは到達できないことと同じではありません。「Home Assistant」ツールセットは公開していないエンティティにも届くため、管理者用の別のアシスタントだけで使ってください。',
          '「Prefer handling commands locally」は既定でオンです。組み込みエージェントが先に各コマンドを処理し、認識できなかったコマンドだけがLLMに渡り、文トリガーは常に最初に動きます。組み込みエージェントが処理した分は、モデルが推測を外す機会が減ります（PromptQuorumの見方）。',
          'AIツールを選ぶと会話が下手になる小型モデルもあります。Ollamaのドキュメントは、ツールセットをすべて外した会話専用の2つ目のエージェントを追加するよう提案しています。新しいOllama会話エージェントは、ツールセットが未選択の状態で始まります。',
        ],
      },
      currentState: {
        id: 'current-state',
        title: '想定状態ではなく現在の状態を渡す',
        content:
          '**センサー状態に依存する自動化は、以前の会話ターンに関するモデルの記憶や典型的な状態についての想定に頼るのではなく、実行時に実際の現在の読み取り値を照会するべきです。**',
        items: [
          '「窓が開いているか」や「ライトは既に点いているか」が判断にとって重要な自動化では、会話全体を通してモデルが正しく追跡していたことを信頼するのではなく、その状態を自動化ロジックの一部として直接取得してください。',
          'これは、プロンプトの脆弱性低減に関する一般原則（このトピックに関するクラスター横断ガイドを参照）を、センサーに基づくスマートホームの状態に特化して適用したものです。',
          '行動を起こす前に複数のセンサー読み取り値を組み合わせること（センサーフュージョン）も、単一センサーの誤読が判断に影響することを減らせます — スマートホームガイドのセンサーフュージョンを参照してください。',
          'Home Assistantの「Device control」ツールセットには、公開エンティティの現在の状態を返すライブコンテキストツール（homeassistant__GetLiveContext）があります。Home Assistant 2026.9以降、ツール名には統合のドメインが接頭辞として付くため、ツール名を書いたカスタムプロンプトは更新が必要です（2026.9のリリースノート）。',
          'Home Assistant 2026.12以降、Assistはエリアを認識します。寝室の音声端末に「照明をつけて」と言うと、まず寝室の照明を探します（2026.12のリリースノート）。',
        ],
      },
      testing: {
        id: 'testing',
        title: 'テストとエラーの検出',
        content:
          '**他の自動化ロジックをテストするのと同じように、無人での実行を信頼する前に、名前が変更されたエンティティ、一時的にオフラインのデバイス、曖昧なコマンドといったエッジケースに対して自動化をテストしてください。**',
        items: [
          '最近名前が変更または削除されたエンティティを参照するコマンドを意図的にテストし、似た名前のデバイスを推測するのではなく、自動化が安全に失敗する（確認を求める、または何もしない）ことを確認してください。',
          '初期の試用期間中に自動化によってトリガーされたアクションをログに記録し、モデルが実際に行ったことと意図したことを比較できるようにして、静かな誤作動が日常化する前に検出してください。',
          '新しいLLM駆動の自動化は、間違ったアクションの影響が大きい重要度の高いデバイス（鍵、セキュリティシステム）に拡張する前に、まず重要度の低いデバイス（照明）で始めてください。',
          'Home Assistantのアシスタントごとのデバッグ画面（Settings > Voice assistants、三点メニュー、Debug）で、聞き取った内容、解釈のされ方、対象になったエンティティ、応答を確認できます。文パーサー（sentence parser）は組み込みエージェントだけをテストし、コマンドを実行しません。「Run text pipeline」は選んだアシスタントとそのLLMエージェントをテストし、コマンドを実行するので、まず害のないデバイスで試してください（トラブルシューティングのドキュメント）。',
        ],
      },
      evidence: {
        id: 'evidence',
        title: '公開されている根拠が示すことと示さないこと',
        content:
          '**スマートホームでのハルシネーションに関する公開データは限られ、第三者によるものです。以下の数値はコミュニティのベンチマークと研究プレプリントによるもので、PromptQuorumのテストではなく、そのままご自宅に当てはまるとは限りません。**',
        items: [
          'コミュニティ運営のHome LLM Leaderboardは、各モデルを小規模住宅セット（エンティティ・デバイス・エリアがはるかに少ない196タスク）と全体セット（合成住宅の460タスク）で報告しています。Qwen3 4B instructは小規模住宅セットで86.7%、全体セットで71.7%、Qwen3.5 4Bは88.3%と81.1%でした。スコアはモデル、日付、Home Assistantのバージョン、ハードウェアによって変わります（2026年12月22日に読み取った内容）。',
          '研究プレプリント（arXiv 2603.16207、2026年3月17日投稿）は、LLMが生成したコマンドをそのまま実行すると、存在しないデバイスを操作しようとするなどのエンティティのハルシネーションがしばしば起きると述べています。提案は二段階のチェックで、まず現在の家の状態に照らして無効な指示を除外し、実行前に部屋・デバイス・機能を決定的に検証します。著者自身のHomeBenchとSAGEでの実験で、完全一致58.56%、無効な指示の拒否87.04%と報告しています。これは研究上の枠組みで、Home Assistantの機能ではありません。',
          'PromptQuorumの見方：小規模住宅セットは小さいモデル向けに簡略化された版なので、差はエンティティ数だけによるものではなく、表の2つのモデルには異なるバージョン表記（2026.1.1と2026.2.3）が付いています。どちらの情報源も、ご自宅の結果を保証するものではありません。自分のコマンドで試してください。',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'LLMの幻覚を減らす：要点リスト',
        content:
          '**LLMの幻覚を減らす一般的な手法——実データに基づかせる、出力を制約する、動作前に検証する、安全側に失敗させる——は、いずれもHome Assistantのスマートホームで直接適用できます。**',
        items: [
          '実データに基づかせる：スマートホームにおける検索の考え方は、学習時の記憶に頼らず、最新のエンティティリストと現在の状態をモデルのコンテキストに渡すことです。',
          '出力を制約する：ツール（関数）呼び出しを使い、モデルが存在するエンティティとサービスへの呼び出しだけを返せるようにします。スクリプトが解釈しなければならない自由形式のテキストは避けます。',
          '攻撃対象（影響範囲）を絞る：操作させたいエンティティだけを公開します。「Device control」ツールセットは公開済みのエンティティにしか届かず、Home Assistantのベストプラクティスのページは、公開は必要最小限にするよう勧めています。公開が多いとコンテキストが大きくなり、LLMエージェントではリクエストあたりのコストも上がるためです。',
          'ツール呼び出しに対応したモデルを選ぶ：Home AssistantのOllamaドキュメントによると、ツールに対応したモデルだけが家を制御でき、小さいモデルは大きいモデルより間違えやすいとされています。',
          '検証して安全側に失敗させる：動作前に対象エンティティの状態を確認し、動作後に読み戻し、対応が不確かなときは確認を求めるか何もしないようにします。',
          '影響の大きいデバイスには人の確認を挟む：KDnuggetsの2026年3月の概説のような、本番運用のLLMに関する一般的な指針は、確信度の低い回答を人にエスカレーションすることを挙げています。PromptQuorumの見方：スマートホームでは、鍵、アラーム、ガレージドアが動く前に確認ステップを置くことに当たります。',
          '継続的に監視する：モデルの変更、名前変更されたエンティティ、新しいデバイスで挙動が変わるため、デバッグ画面とオートメーションのログを定期的に確認します（一般的な監視の指針、同じKDnuggetsの概説）。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'これは一般的なAI幻覚のアドバイスとどう違いますか？', a: '一般的な幻覚低減のアドバイス（AI幻覚ガイドを参照）は、自由形式のテキスト生成における作り話の事実を扱います。この記事は、LLMがコマンドをデバイスアクションにマッピングする際に発生する関数呼び出し特有の失敗モードに特化しています。' },
          { q: 'この文脈では、小さいモデルの方が幻覚を起こしやすいですか、起こしにくいですか？', a: '大きさだけでなく範囲によります。公開エンティティを少数に絞った小さいモデルは単純なコマンドをこなせますが、Home AssistantのOllamaドキュメントは小さいモデルの方が大きいモデルより間違えやすいと述べており、ツールに対応したモデルでなければそもそも家を制御できません。まずエンティティリストを絞り、そのうえで自分のコマンドでモデルをテストしてください——小規模言語モデルのガイドも参照してください。' },
          { q: '間違ったデバイスの作動を完全になくすことはできますか？', a: '完全にはなくせません。関数呼び出しスキーマを実際の現在のエンティティリストに制約し、区別しやすい名前を使い、エッジケースをテストすれば誤作動は減らせるはずですが、どの程度減るかを測った情報源はPromptQuorumが読んだ範囲では見つかっていません。保証ではなくリスク低減として捉えてください。' },
          { q: 'LLMに鍵やセキュリティシステムを制御させるべきですか？', a: '鍵のような重要度の高いデバイスにLLM制御を広げる前に、まず照明など重要度の低いデバイスから始め、自分の環境への信頼を築いてください。Home Assistantのドキュメントによると、鍵とアラーム制御パネルは自動では公開されず、「Home Assistant」ツールセットはすべてのエンティティに届き、動作前に確認しません。鍵を公開する場合は確認ステップを加えてください。公開していないことは到達できないことと同じではありません。「Home Assistant」ツールセットは公開していないエンティティにも届くため、管理者用の別のアシスタントだけで使ってください。これは技術的な要件ではなく、リスク管理上の選択です。' },
          { q: 'Home AssistantのOllama統合はエンティティのグラウンディングを自動的に処理しますか？', a: '会話エージェント向けに、現在のセットアップから利用可能なエンティティリストを動的に生成し、ここで説明されているグラウンディングの多くを処理します — セットアップの詳細についてはHome Assistant + Ollama統合ガイドを参照してください。' },
          { q: '正しいエンティティを自信を持って特定できない場合、自動化はどうすべきですか？', a: '似た名前のエンティティを推測するのではなく、安全に失敗する — 確認を求める、または何もしない — べきです。これは自動化の関数呼び出しロジックをどう構成するかというデザイン上の選択です。' },
          { q: 'Home AssistantでLLMの幻覚を減らすにはどうすればよいですか？', a: '制御したいエンティティだけを公開し、モデルをそれらへのツール呼び出しに制約し、記憶に頼らず現在の状態を渡し、ツール呼び出し対応モデルを使い、エッジケースをテストし、不確かなときはオートメーションが安全側に失敗するようにします。単独でリスクをなくせる手順はありませんが、組み合わせることで減らせます。' },
          { q: 'Home AssistantでLLMに公開するエンティティはいくつが適切ですか？', a: 'Home Assistantは決まった数を示していません。Ollamaのドキュメントは、小さいモデルほど間違えやすいため、アシスタントに使わせたいエンティティだけを公開するよう述べ、ベストプラクティスのページは必要最小限の公開を勧めています。実際に操作したい少数のデバイスから始め、信頼性を確認しながら増やしてください。新しいエンティティは既定で公開され、照明、カバー（ガレージドアやゲートを含む）、空調は自動で公開されますが、鍵とアラーム制御パネルは公開されません（2026年12月22日に読み取った内容）。' },
          { q: '日常の音声アシスタントには、どのHome Assistantのツールセットを使うべきですか？', a: 'Home Assistantのドキュメントによると、公開したエンティティにだけ届く「Device control」です。「Home Assistant」セットはすべてのエンティティに届き、動作前に確認しないため、ドキュメントはシステム管理用の別のアシスタントだけに使うよう勧めています。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLMでよりスマートなホームオートメーションを実現する](/ja/smart-home/ai-automations-local-llm) — この記事が改良している、より広い自動化パターン',
          '[OllamaをHome Assistantに接続する：ローカルAIアシスタント](/ja/smart-home/home-assistant-ollama-integration) — エンティティスキーマを生成する統合',
          '[スマートホーム制御のための小規模言語モデル](/ja/smart-home/local-small-language-models-smart-home) — 適切にスコープされたモデルがここで役立つ理由',
          '[スマートホームにおけるセンサーフュージョン](/ja/smart-home/sensor-fusion-smart-home) — 単一センサーの状態エラーを減らす',
          '[AI幻覚を減らす：実践ガイド](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — クラスター横断：一般的な幻覚低減技術',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        content:
          '**Home Assistantのドキュメントのページは2026年12月22日に読み取り、その他の出典も同日に読み取りました。**',
        items: [
          '[Home Assistant：Ollama統合](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant：AIツール（LLM）](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant：音声アシスタントへの機器の公開](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant：音声操作のベストプラクティス](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant：AI会話エージェントとローカルでの指示処理](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant：Assistのトラブルシューティングとデバッグ画面](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9 リリースノート](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12 リリースノート](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard（home-assistant-datasets）](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207：Proactive Rejection and Grounded Execution（プレプリント）](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets：hallucinations in production LLMs（2026年3月の記事）](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ホームオートメーションにおけるLLM幻覚の低減（2026年）',
      description: 'Home AssistantでLLMの幻覚を減らす方法：AIが間違ったデバイスを作動させたりエンティティを作り出したりする理由と、役立つ可能性のあるグラウンディング対策。',
      url: 'https://www.promptquorum.com/ja/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'ja',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LLM幻覚' }, { '@type': 'Thing', name: '関数呼び出し' }, { '@type': 'Thing', name: 'ホームオートメーションの信頼性' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        { '@type': 'Question', name: 'これは一般的なAI幻覚のアドバイスとどう違いますか？', acceptedAnswer: { '@type': 'Answer', text: '一般的なアドバイスは、自由形式のテキストにおける作り話の事実を扱います。この記事は、LLMがコマンドをデバイスアクションにマッピングする際の関数呼び出しの失敗に特化しています。' } },
        { '@type': 'Question', name: '間違ったデバイスの作動を完全になくすことはできますか？', acceptedAnswer: { '@type': 'Answer', text: '完全にはなくせません。スキーマを実際のエンティティリストに制約し、エッジケースをテストすれば誤作動を減らせるはずですが、保証はありません。' } },
        { '@type': 'Question', name: 'LLMに鍵やセキュリティシステムを制御させるべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'まず照明など重要度の低いデバイスから始めてください。Home Assistantのドキュメントによると、鍵とアラーム制御パネルは自動では公開されません。鍵を公開する場合は確認ステップを加えてください。公開していないことは到達できないことと同じではありません。「Home Assistant」ツールセットは公開していないエンティティにも届くため、管理者用の別のアシスタントだけで使ってください。' } },
        { '@type': 'Question', name: '正しいエンティティを自信を持って特定できない場合、自動化はどうすべきですか？', acceptedAnswer: { '@type': 'Answer', text: '似た名前のエンティティを推測するのではなく、安全に失敗する — 確認を求める、または何もしない — べきです。' } },
        { '@type': 'Question', name: 'Home AssistantでLLMの幻覚を減らすにはどうすればよいですか？', acceptedAnswer: { '@type': 'Answer', text: '制御したいエンティティだけを公開し、モデルをそれらへのツール呼び出しに制約し、記憶に頼らず現在の状態を渡し、ツール呼び出し対応モデルを使い、エッジケースをテストし、不確かなときはオートメーションが安全側に失敗するようにします。単独でリスクをなくせる手順はありませんが、組み合わせることで減らせます。' } },
        { '@type': 'Question', name: 'Home AssistantでLLMに公開するエンティティはいくつが適切ですか？', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistantは決まった数を示していません。Ollamaのドキュメントは、アシスタントに使わせたいエンティティだけを公開するよう述べ、ベストプラクティスのページは必要最小限の公開を勧めています。少数のデバイスから始め、信頼性を確認しながら増やしてください。' } },
        { '@type': 'Question', name: '日常の音声アシスタントには、どのHome Assistantのツールセットを使うべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistantのドキュメントによると、公開したエンティティにだけ届く「Device control」です。「Home Assistant」セットはすべてのエンティティに届き確認しないため、管理用の別のアシスタントだけに使ってください。' } },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-zh.webp',
    title: '在家庭自动化中减少LLM幻觉的实用对策（2026年）',
    seoTitle: '在家庭自动化中减少LLM幻觉的实用对策（2026年）',
    intro:
      '家庭自动化中的LLM幻觉与聊天机器人中的事实幻觉表现不同：它意味着触发了错误的设备、误读了传感器的实际状态，或引用了你的Home Assistant设置中并不存在的实体。本文介绍智能家居特有的失败模式，以及减少这些问题的锚定（grounding）技术——函数调用架构和实体列表约束，并以本网站其他地方已经介绍过的通用幻觉减少建议为基础。',
    metaDescription:
      '如何减少Home Assistant中的LLM幻觉：为什么AI会触发错误的设备或凭空捏造实体，以及可能有帮助的锚定对策，包括限定工具集、少开放实体和执行前检查状态。',
    twitterDescription:
      '为什么本地LLM有时会触发错误的智能家居设备——以及能解决这一问题的实体约束技术。',
    readTime: '阅读需7分钟',
    audience: '希望减少误触发的、运行LLM驱动自动化的Home Assistant用户',
    primaryTerm: 'llm 幻觉 家庭自动化',
    targetKeywords: [
      'llm 幻觉 家庭自动化',
      'ai 自动化 触发错误设备',
      'home assistant llm 实体错误',
      '减少 ai 自动化错误',
      'function calling 锚定 home assistant',
    ],
    leadAnswerBlock:
      '**在家庭自动化中，LLM幻觉通常意味着触发了错误的设备、误读了传感器的实际状态，或引用了一个根本不存在的实体——这是与聊天机器人凭空捏造事实不同的失败模式，可以通过将模型限制在你真实、当前的实体列表内，而不是让它自由推断设备名称来减少。** 仅暴露真实实体的函数调用架构是主要的缓解手段。它能减少这类错误，但不能完全消除。',
    quickAnswerTop: {
      zh: {
        question: '为什么我的智能家居AI有时会触发错误的设备？',
        answer:
          '这通常发生在模型根据其通用训练内容而不是你真实、当前的实体列表来推断设备名称或状态时——例如，猜测存在一个"客厅灯"实体，而你的实体实际名为"阅读灯"。解决方法是锚定（grounding）：将模型的函数调用架构限制为仅包含你Home Assistant实例中实际存在的实体，并直接传入当前实体状态，而不是让模型推断或凭记忆判断。这是通用幻觉减少技术针对智能家居场景的一种收窄，具体应用于函数调用层。',
        bullets: [
          '根本原因：模型猜测设备名称/状态，而不是使用你真实的当前实体列表',
          '解决方法：将函数调用架构限制为仅真实、当前的实体——而非自由形式的设备名称',
          '将当前传感器/设备状态直接传入提示词，而不是让模型自行假设或凭记忆判断',
          '这与通用聊天机器人幻觉不同——关于该更广泛的话题，请参见通用指南',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '家庭自动化中的幻觉长什么样', anchor: 'what-it-looks-like' },
      { label: '锚定：限制为真实实体', anchor: 'grounding' },
      { label: '模型获得哪个工具集', anchor: 'tool-sets' },
      { label: '传入当前状态，而非假设状态', anchor: 'current-state' },
      { label: '测试与捕捉错误', anchor: 'testing' },
      { label: '公开证据能说明什么', anchor: 'evidence' },
      { label: '减少LLM幻觉：要点清单', anchor: 'general-techniques' },
      { label: '常见问题', anchor: 'faq' },
      { label: '来源', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '家庭自动化中的LLM幻觉是指触发错误的设备或凭空捏造不存在的实体，主要通过将模型的函数调用架构限制为你真实、当前的实体列表来解决。' },
      { type: 'plain-terms', content: '通用的AI幻觉是指编造错误的事实。在智能家居中，对应的错误是AI打开了错误的灯，或者以为门锁上了但实际并没有，这通常是因为它猜测了一个设备名称，而不是检查实际存在的设备。主要的解决方法是始终只让AI从你真实、当前设备的列表中选择，而不是让它凭空捏造或假设一个设备。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '家庭自动化幻觉＝触发了错误的设备、误读了状态，或引用了不存在的实体——而不是编造了一个通用事实',
          '主要解决方法：将模型的函数调用架构限制为仅你真实、当前的实体列表',
          '将当前传感器/设备状态直接传入提示词，而不是让模型假设或凭对话早期内容的记忆判断',
          '无论模型大小，都应收窄实体列表：Home Assistant的Ollama文档指出较小的模型更容易出错，因此无论使用哪种模型，都应搭配范围严格的实体列表，并选择支持工具调用的模型（参见小型语言模型指南）',
          '在信任自动化无人监督运行之前，先针对边缘情况（重命名的实体、离线设备）进行测试',
          '开放实体不等于安全保证：Home Assistant文档指出，“Home Assistant”工具集可访问所有实体且行动前不会询问，因此日常语音助手只应使用“Device control”工具集',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: '家庭自动化中的幻觉长什么样',
        content:
          '**三种常见的失败模式是：触发一个名称相似但错误的设备、依据假设而非实际的传感器状态行动，以及引用一个在你的设置中根本不存在的实体。**',
        items: [
          '触发错误设备：要求关闭"台灯"，而你实际上有好几盏台灯，模型基于猜测而不是澄清或正确使用上下文来选择其中一盏。',
          '假设状态：自动化认为窗户是关闭的，因为这是常见情况，而不是检查传感器的实际当前读数。',
          '不存在的实体：模型引用了一个听起来合理（因为在训练数据中常见）但实际上从未在你的Home Assistant实例中设置过的设备名称。',
        ],
      },
      grounding: {
        id: 'grounding',
        title: '锚定：限制为真实实体',
        content:
          '**主要的解决办法是使用只向模型暴露你实际、当前实体列表的函数调用模式，这样模型只能调用真实存在的设备所对应的函数；它能排除凭空捏造的实体名称，但无法阻止模型选错真实存在的设备。**',
        items: [
          '从Home Assistant的实际当前实体注册表动态生成函数调用架构（或传给模型的实体列表），而不是使用手写或过时的列表，后者会随着设备的增删而逐渐失步。',
          '如果你的设置中有含糊的实体名称（多个"灯"实体），应将它们重命名得更具区分度，而不是依赖模型正确地消除歧义——这是配置层面的修复，而非提示词层面的修复，也更可靠。',
          'Home-Assistant-Ollama集成指南介绍了将Ollama连接到Home Assistant对话代理的实际设置方法，该代理会自动处理大部分这类架构生成工作。',
          '在Home Assistant中，“Device control”工具集只能访问你向助手开放的实体（Settings > Voice assistants，打开该助手，再进入Expose选项卡），因此开放更少、经过挑选的实体，可以缩小可能出错的范围。Home Assistant的最佳实践页面建议只开放必要的最少实体。其Ollama文档指出，只有支持工具的模型才能使用AI工具，较小的模型更容易出错，上下文窗口默认为8192个令牌，更大的值可支持开放实体更多的家庭（2026年12月22日读取）。',
          '名称和别名也很重要：Home Assistant的最佳实践页面建议使用不带区域的简短实体名称，并在实体、区域和楼层三个层级设置别名。如果实体名称是英文，而你用另一种语言使用Assist，可以添加别名，让设备能用该语言称呼，例如给名为“Living Room Light”的实体添加别名“客厅灯”。',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: '模型获得哪个Home Assistant工具集',
        content:
          '**Home Assistant文档介绍了两个内置的AI工具集：“Device control”只能访问你向助手开放的实体；“Home Assistant”可访问所有实体，仅限管理员使用，且行动前不会询问（2026年12月22日读取的文档）。**',
        items: [
          '文档建议只把“Home Assistant”工具集用于管理系统的助手，日常语音控制则另用一个只含“Device control”的助手。文档警告，如果代理误解了请求，“Home Assistant”工具集可能关闭你并不想关闭的设备或更改设置；它也不适用于语音终端。',
          '开放的默认设置：对Assist而言，“Expose new entities”默认开启。按照文档，灯、开关、风扇、空调和遮盖类设备（包括车库门和大门）会自动开放，而门锁、报警控制面板和脚本不会自动开放。请检查Expose选项卡，对不希望用语音打开的设备停止开放。',
          'Home Assistant的工具文档指出，对门锁而言，turn-off意图会解锁，turn-on意图会上锁。PromptQuorum的解读：已开放的门锁可能因听错的“把它关掉”而被解锁，因此除非你接受这一风险并加入确认步骤，否则请不要开放门锁和报警面板。未开放不等于无法访问：“Home Assistant”工具集可以访问你没有开放的实体，因此只应在单独的管理员助手上使用。',
          '“Prefer handling commands locally”默认开启：内置代理先尝试处理每条指令，只有未被识别的指令才交给LLM，句子触发器始终最先运行。内置代理处理掉的指令，会让模型少一次猜错的机会（PromptQuorum的解读）。',
          '有些较小的模型在选中AI工具后聊天表现会变差。Ollama文档建议再添加一个仅用于聊天、清除了所有工具集的代理；新的Ollama对话代理默认不选任何工具集。',
        ],
      },
      currentState: {
        id: 'current-state',
        title: '传入当前状态，而非假设状态',
        content:
          '**依赖传感器状态的自动化应在执行时查询实际的当前读数，而不是依赖模型对更早对话轮次的记忆或对典型状态的假设。**',
        items: [
          '对于任何"窗户是否打开"或"灯是否已经开着"会影响决策的自动化，应将该状态作为自动化逻辑的一部分直接获取，而不是相信模型在整个对话过程中正确追踪了它。',
          '这是减少提示词脆弱性的通用原则（参见关于该主题的跨系列指南）在传感器支持的智能家居状态上的具体应用。',
          '在采取行动前结合多个传感器读数（传感器融合）也可以减少单一传感器误读影响决策的情况——参见智能家居指南中的传感器融合部分。',
          'Home Assistant的“Device control”工具集包含一个实时上下文工具（homeassistant__GetLiveContext），可返回已开放实体的当前状态。自Home Assistant 2026.9起，工具名称带有集成域名前缀，因此点名某个工具的自定义提示词需要更新（2026.9发布说明）。',
          '自Home Assistant 2026.12起，Assist能识别区域：对卧室里的语音终端说“打开灯”，会先查找卧室的灯（2026.12发布说明）。',
        ],
      },
      testing: {
        id: 'testing',
        title: '测试与捕捉错误',
        content:
          '**在信任自动化无人监督运行之前，应像测试任何自动化逻辑一样，针对边缘情况——重命名的实体、暂时离线的设备、含糊的命令——进行测试。**',
        items: [
          '有意测试一个引用了近期被重命名或删除的实体的命令，以确认自动化能安全失败（要求澄清或不采取任何行动），而不是猜测一个名称相似的设备。',
          '在初始试用期内记录自动化触发的操作，以便你能比较模型实际做了什么与你的预期，在静默的误触发变成常态之前发现它们。',
          '新的LLM驱动自动化应先从低风险设备（照明）开始，再扩展到高风险设备（门锁、安防系统），因为在后者上错误操作的后果更严重。',
          '使用Home Assistant中每个助手各自的调试视图（Settings > Voice assistants，三点菜单，Debug），查看听到了什么、如何理解、指向了哪些实体以及响应。句子解析器（sentence parser）只测试内置代理，不会执行命令；“Run text pipeline”会用所选助手及其LLM代理测试并真正执行命令，所以请先在无害的设备上试用（故障排查文档）。',
        ],
      },
      evidence: {
        id: 'evidence',
        title: '公开证据能说明什么，不能说明什么',
        content:
          '**关于智能家居幻觉的公开证据有限，且来自第三方：以下数据来自一个社区基准和一篇研究预印本，不是PromptQuorum的测试，也不一定适用于你的家。**',
        items: [
          '社区项目Home LLM Leaderboard在小型住宅集（196项任务，实体、设备和区域少得多）和完整集（合成住宅中的460项任务）上分别报告各模型的成绩。Qwen3 4B instruct在小型住宅集上得分86.7%，在完整集上得分71.7%；Qwen3.5 4B分别为88.3%和81.1%。成绩取决于模型、日期、Home Assistant版本和硬件（2026年12月22日读取）。',
          '一篇研究预印本（arXiv 2603.16207，2026年3月17日提交）指出，直接执行LLM生成的命令常会导致实体幻觉，例如试图控制不存在的设备。它提出两阶段检查：先根据家中当前状态过滤无效指令，执行前再通过房间、设备和能力的确定性验证器。作者在HomeBench和SAGE基准上的自有实验中报告精确匹配58.56%、无效指令拒绝率87.04%。这是研究框架，不是Home Assistant的功能。',
          'PromptQuorum的解读：小型住宅集是面向较小模型的简化版本，因此差距并不只与实体数量有关，而且表中两个模型带有不同的版本标记（2026.1.1和2026.2.3）。这两个来源都不能证明你的环境一定如此。请用你自己的指令测试。',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: '减少LLM幻觉：要点清单',
        content:
          '**减少LLM幻觉的通用方法——让模型基于真实数据、约束其输出、行动前验证、以安全方式失败——在Home Assistant的智能家居中都有直接对应的做法。**',
        items: [
          '基于真实数据：智能家居版的检索就是把实时实体列表和当前状态传入模型上下文，而不是依赖模型从训练中记住的内容。',
          '约束输出：使用工具（函数）调用，让模型只能返回对现有实体和服务的调用，而不是需要脚本再去解析的自由文本。',
          '缩小暴露范围：只开放你想控制的实体。“Device control”工具集只能访问已开放的实体，Home Assistant的最佳实践页面建议只开放必要的最少实体，部分原因是开放的实体越多，上下文越大，LLM代理每次请求的成本也越高。',
          '选择能调用工具的模型：Home Assistant的Ollama文档指出，只有支持工具的模型才能控制家居，而且较小的模型比较大的模型更容易出错。',
          '验证并安全失败：行动前检查目标实体的状态，行动后回读状态，匹配不确定时请求确认或什么都不做。',
          '对影响重大的设备保留人工把关：面向生产环境LLM的一般性指南（例如KDnuggets 2026年3月的概述）提到，对置信度低的回答应转交人工处理。PromptQuorum的解读：在智能家居中，这相当于门锁、报警器或车库门动作之前加入确认步骤。',
          '长期监控：定期查看调试视图和自动化日志，因为模型变化、实体重命名和新增设备都会改变行为（一般性监控指南，同样来自上述KDnuggets概述）。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '这与通用的AI幻觉建议有什么不同？', a: '通用的幻觉减少建议（参见AI幻觉指南）涵盖了开放式文本生成中编造的事实。本文专门针对LLM将命令映射到设备操作时出现的函数调用失败模式。' },
          { q: '在这种场景下，较小的模型更容易还是更不容易产生幻觉？', a: '这取决于范围，而不只是大小。仅限于少量已公开实体的小模型可以处理简单指令，但Home Assistant的Ollama文档指出较小的模型比较大的模型更容易出错，而且只有支持工具的模型才能控制家居。请先收窄实体列表，再用你自己的指令测试模型——参见小型语言模型指南。' },
          { q: '我能完全消除错误设备触发吗？', a: '不能完全消除。把函数调用架构限制为你真实的当前实体列表、使用有区分度的实体名称并测试边缘情况，应当能减少错误设备触发，但PromptQuorum读到的来源都没有衡量能减少多少。请把它当作风险降低，而不是保证。' },
          { q: '我应该让LLM控制门锁和安防系统吗？', a: '在将LLM控制扩展到门锁等后果更严重的设备之前，先从照明等风险较低的设备开始，建立对你的设置的信心。按Home Assistant文档，门锁和报警控制面板不会自动开放，而“Home Assistant”工具集可访问所有实体且行动前不会询问；如果你确实开放了门锁，请加入确认步骤。未开放不等于无法访问：“Home Assistant”工具集可以访问你没有开放的实体，因此只应在单独的管理员助手上使用。这是风险管理上的选择，而非技术要求。' },
          { q: 'Home Assistant的Ollama集成会自动处理实体锚定吗？', a: '它会为对话代理从你当前的设置中动态生成可用实体列表，这处理了这里描述的大部分锚定工作——具体设置细节请参见Home Assistant + Ollama集成指南。' },
          { q: '如果自动化无法确信地识别出正确的实体，它应该怎么做？', a: '应安全失败——要求澄清或不采取任何行动——而不是猜测一个名称相似的实体。这是你如何构建自动化函数调用逻辑的设计选择。' },
          { q: '如何减少Home Assistant中的LLM幻觉？', a: '只公开需要控制的实体，把模型约束为对这些实体的工具调用，传入当前状态而不是依赖记忆，使用支持工具调用的模型，测试边界情况，并让自动化在不确定时安全失败。没有哪一步能消除风险，但组合起来可以降低风险。' },
          { q: '应该向Home Assistant中的LLM公开多少个实体？', a: 'Home Assistant没有给出固定数字。其Ollama文档建议只开放你希望助手使用的实体，因为较小的模型更容易出错；其最佳实践页面建议只开放必要的最少实体。先从你真正想控制的几个设备开始，确认可靠后再增加。新实体默认会被开放；灯、遮盖类设备（包括车库门和大门）和空调会自动开放，门锁和报警控制面板则不会（2026年12月22日读取）。' },
          { q: '日常语音助手应使用哪个Home Assistant工具集？', a: '按Home Assistant文档，应使用只能访问已开放实体的“Device control”。“Home Assistant”工具集可访问所有实体且行动前不会询问，因此文档建议只把它用于单独的系统管理助手。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[用本地LLM实现更智能的家庭自动化](/zh/smart-home/ai-automations-local-llm) — 本文所细化的更广泛自动化模式',
          '[将Ollama连接到Home Assistant：本地AI助手](/zh/smart-home/home-assistant-ollama-integration) — 生成实体架构的集成方案',
          '[面向智能家居控制的小型语言模型](/zh/smart-home/local-small-language-models-smart-home) — 为什么范围明确的模型在这里有帮助',
          '[智能家居中的传感器融合](/zh/smart-home/sensor-fusion-smart-home) — 减少单一传感器的状态错误',
          '[减少AI幻觉：实用指南](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 跨系列：通用幻觉减少技术',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        content:
          '**Home Assistant文档页面于2026年12月22日读取，其他来源也在同一天读取。**',
        items: [
          '[Home Assistant：Ollama集成](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant：AI工具（LLM）](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant：向语音助手开放设备](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant：语音控制最佳实践](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant：AI对话代理与本地指令处理](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant：Assist故障排查与调试视图](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9发布说明](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12发布说明](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard（home-assistant-datasets）](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207：Proactive Rejection and Grounded Execution（预印本）](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets：hallucinations in production LLMs（2026年3月的文章）](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '在家庭自动化中减少LLM幻觉的实用对策（2026年）',
      description: '如何减少Home Assistant中的LLM幻觉：为什么AI会触发错误的设备或凭空捏造实体，以及可能有帮助的锚定对策，包括限定工具集、少开放实体和执行前检查状态。',
      url: 'https://www.promptquorum.com/zh/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'zh',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LLM幻觉' }, { '@type': 'Thing', name: '函数调用' }, { '@type': 'Thing', name: '家庭自动化可靠性' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        { '@type': 'Question', name: '这与通用的AI幻觉建议有什么不同？', acceptedAnswer: { '@type': 'Answer', text: '通用建议涵盖了开放式文本中编造的事实。本文专门针对LLM将命令映射到设备操作时出现的函数调用失败。' } },
        { '@type': 'Question', name: '我能完全消除错误设备触发吗？', acceptedAnswer: { '@type': 'Answer', text: '不能完全消除。把架构限制为真实的实体列表并测试边缘情况，应当能减少误触发，但没有任何保证。' } },
        { '@type': 'Question', name: '我应该让LLM控制门锁和安防系统吗？', acceptedAnswer: { '@type': 'Answer', text: '先从照明等风险较低的设备开始。按Home Assistant文档，门锁和报警控制面板不会自动开放；如果开放门锁，请加入确认步骤。未开放不等于无法访问：“Home Assistant”工具集可以访问你没有开放的实体，因此只应在单独的管理员助手上使用。' } },
        { '@type': 'Question', name: '如果自动化无法确信地识别出正确的实体，它应该怎么做？', acceptedAnswer: { '@type': 'Answer', text: '应安全失败——要求澄清或不采取任何行动——而不是猜测一个名称相似的实体。' } },
        { '@type': 'Question', name: '如何减少Home Assistant中的LLM幻觉？', acceptedAnswer: { '@type': 'Answer', text: '只公开需要控制的实体，把模型约束为对这些实体的工具调用，传入当前状态而不是依赖记忆，使用支持工具调用的模型，测试边界情况，并让自动化在不确定时安全失败。没有哪一步能消除风险，但组合起来可以降低风险。' } },
        { '@type': 'Question', name: '应该向Home Assistant中的LLM公开多少个实体？', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant没有给出固定数字。其Ollama文档建议只开放你希望助手使用的实体，最佳实践页面建议只开放必要的最少实体。先从少数设备开始，确认可靠后再增加。' } },
        { '@type': 'Question', name: '日常语音助手应使用哪个Home Assistant工具集？', acceptedAnswer: { '@type': 'Answer', text: '按Home Assistant文档，应使用只能访问已开放实体的“Device control”。“Home Assistant”工具集可访问所有实体且不会询问，只应用于单独的管理助手。' } },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-es.webp',
    title: 'Reducir las alucinaciones de LLM en la domótica (2026)',
    seoTitle: 'Reducir las alucinaciones de LLM en la domótica (2026)',
    intro:
      'Una alucinación de LLM en la domótica se ve diferente de un hecho alucinado por un chatbot: significa activar el dispositivo equivocado, leer mal el estado real de un sensor, o hacer referencia a una entidad que no existe en tu configuración de Home Assistant. Este artículo cubre los modos de fallo específicos del hogar inteligente y las técnicas de grounding — esquemas de function calling y restricciones de lista de entidades — que los reducen, apoyándose en los consejos generales de reducción de alucinaciones ya cubiertos en otra parte de este sitio.',
    metaDescription:
      'Cómo reducir las alucinaciones de LLM en Home Assistant: por qué una IA activa el dispositivo erróneo o inventa entidades, y qué puede ayudar.',
    twitterDescription:
      'Por qué un LLM local a veces activa el dispositivo de hogar inteligente equivocado — y las técnicas de restricción de entidades que lo solucionan.',
    readTime: '7 min de lectura',
    audience: 'Usuarios de Home Assistant con automatizaciones impulsadas por LLM que quieren menos activaciones erróneas',
    primaryTerm: 'alucinacion llm domotica',
    targetKeywords: [
      'alucinacion llm domotica',
      'ia automatizacion dispositivo equivocado activado',
      'home assistant llm errores entidades',
      'reducir errores automatizacion ia',
      'function calling grounding home assistant',
    ],
    leadAnswerBlock:
      '**En la domótica, una alucinación de LLM es activar el dispositivo equivocado, leer mal el estado de un sensor o nombrar una entidad inexistente.** Limitar el modelo a tu lista real de entidades y a un conjunto mínimo de herramientas reduce estos errores, sin eliminarlos.',
    quickAnswerTop: {
      es: {
        question: '¿Por qué mi IA de hogar inteligente a veces activa el dispositivo equivocado?',
        answer:
          'Esto suele ocurrir cuando el modelo razona sobre nombres o estados de dispositivos a partir de su entrenamiento general en lugar de tu lista de entidades real y actual — por ejemplo, suponiendo que existe "luz de la sala" cuando tu entidad en realidad se llama "lámpara de lectura". La solución es el grounding: restringir el esquema de function calling del modelo a solo las entidades que realmente existen en tu instancia de Home Assistant, y pasar el estado actual de la entidad directamente en lugar de dejar que el modelo lo infiera o lo recuerde. Esto es una acotación específica del hogar inteligente de la técnica general de reducción de alucinaciones, aplicada específicamente a la capa de function calling.',
        bullets: [
          'Causa raíz: el modelo adivina nombres/estados de dispositivos en lugar de usar tu lista de entidades real y actual',
          'Solución: restringir el esquema de function calling a solo entidades reales y actuales — no nombres de dispositivos en texto libre',
          'Pasar el estado actual del sensor/dispositivo directamente en el prompt en lugar de dejar que el modelo lo suponga o lo recuerde',
          'Diferente de la alucinación general de los chatbots — consulta la guía general para ese tema más amplio',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Cómo se ve la alucinación en la domótica', anchor: 'what-it-looks-like' },
      { label: 'Grounding: restringir a entidades reales', anchor: 'grounding' },
      { label: 'Qué conjunto de herramientas recibe el modelo', anchor: 'tool-sets' },
      { label: 'Pasar el estado actual, no un estado supuesto', anchor: 'current-state' },
      { label: 'Probar y detectar errores', anchor: 'testing' },
      { label: 'Qué muestra la evidencia pública', anchor: 'evidence' },
      { label: 'Cómo reducir las alucinaciones de LLM: la lista corta', anchor: 'general-techniques' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'La alucinación de LLM en la domótica significa activar el dispositivo equivocado o inventar una entidad inexistente, y se soluciona principalmente restringiendo el esquema de function calling del modelo a tu lista de entidades real y actual.' },
      { type: 'plain-terms', content: 'Una alucinación de IA general consiste en inventar un hecho incorrecto. En un hogar inteligente, el error equivalente es que la IA encienda la luz equivocada o piense que una puerta está cerrada con llave cuando no lo está, generalmente porque adivinó un nombre de dispositivo en lugar de comprobar lo que realmente existe. La solución principal es dejar que la IA elija siempre entre una lista de tus dispositivos reales y actuales, en lugar de permitirle inventar o suponer uno.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Alucinación en domótica = dispositivo equivocado activado, estado mal leído, o entidad inexistente referenciada — no un hecho general inventado',
          'Solución principal: restringir el esquema de function calling del modelo a solo tu lista de entidades real y actual',
          'Pasar el estado actual del sensor/dispositivo directamente en el prompt, en lugar de dejar que el modelo lo suponga o lo recuerde de un momento anterior de la conversación',
          'Mantén acotada la lista de entidades, sea cual sea el tamaño del modelo: la documentación de Ollama de Home Assistant indica que los modelos pequeños tienen más probabilidad de equivocarse, así que combina cualquier modelo con una lista de entidades muy acotada y elige uno que admita llamadas a herramientas (consulta la guía de modelos de lenguaje pequeños)',
          'Prueba las automatizaciones frente a casos límite (entidades renombradas, dispositivos desconectados) antes de confiar en ellas sin supervisión',
          'Exponer no es una garantía de seguridad: según la documentación de Home Assistant, el conjunto de herramientas «Home Assistant» alcanza todas las entidades y actúa sin preguntar, así que un asistente de voz de uso diario solo debería recibir «Device control»',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'Cómo se ve la alucinación en la domótica',
        content:
          '**Los tres modos de fallo comunes son: activar un dispositivo con nombre similar pero equivocado, actuar sobre un estado de sensor supuesto en lugar de real, y hacer referencia a una entidad que no existe en absoluto en tu configuración.**',
        items: [
          'Activación del dispositivo equivocado: pedir apagar "la lámpara" cuando tienes varias, y el modelo elige una basándose en una suposición en lugar de pedir aclaración o usar el contexto correctamente.',
          'Estado supuesto: una automatización actúa como si una ventana estuviera cerrada porque ese es el caso habitual, en lugar de comprobar la lectura real y actual del sensor.',
          'Entidad inexistente: el modelo hace referencia a un nombre de dispositivo que suena plausible (porque es común en los datos de entrenamiento) pero que nunca se configuró realmente en tu instancia de Home Assistant.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'Grounding: restringir a entidades reales',
        content:
          '**La corrección principal es un esquema de llamada a funciones que solo muestra al modelo tu lista real y actual de entidades, de modo que solo pueda llamar a funciones de dispositivos que existen; esto descarta nombres de entidades inventados, pero no impide que el modelo elija el dispositivo real equivocado.**',
        items: [
          'Genera el esquema de function calling (o la lista de entidades pasada al modelo) dinámicamente a partir del registro de entidades real y actual de Home Assistant, en lugar de una lista escrita a mano o desactualizada que puede desincronizarse a medida que añades/eliminas dispositivos.',
          'Si tu configuración tiene nombres de entidades ambiguos (varias entidades de "luz"), renómbralas para que sean más distintivas en lugar de confiar en que el modelo las desambigüe correctamente — esto es una solución de configuración, no de prompting, y es más fiable.',
          'La guía de integración de Home Assistant-Ollama cubre la configuración práctica de conectar Ollama al agente de conversación de Home Assistant, que se encarga automáticamente de gran parte de esta generación de esquemas.',
          'En Home Assistant, el conjunto de herramientas «Device control» solo alcanza las entidades que expones al asistente (Settings > Voice assistants, abrir el asistente y luego la pestaña Expose); por eso exponer menos entidades, elegidas a propósito, reduce el conjunto de respuestas erróneas posibles. La página de buenas prácticas de Home Assistant aconseja exponer lo mínimo. Su documentación de Ollama indica que solo los modelos compatibles con herramientas pueden usar las herramientas de IA, que los modelos pequeños se equivocan más y que la ventana de contexto es de 8192 tokens por defecto; un valor mayor admite casas con más entidades expuestas (leído el 22 de diciembre de 2026).',
          'Los nombres y los alias importan: la página de buenas prácticas de Home Assistant aconseja nombres de entidad cortos sin el área, además de alias a nivel de entidad, área y planta. Si los nombres de tus entidades están en inglés pero usas Assist en otro idioma, puedes añadir alias para nombrar los dispositivos en ese idioma, por ejemplo «luz del salón» para una entidad llamada «Living Room Light».',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'Qué conjunto de herramientas de Home Assistant recibe el modelo',
        content:
          '**La documentación de Home Assistant describe dos conjuntos de herramientas de IA integrados: «Device control», que solo alcanza las entidades que expones al asistente, y «Home Assistant», que alcanza todas las entidades, es solo para administradores y no pregunta antes de actuar (documentación leída el 22 de diciembre de 2026).**',
        items: [
          'La documentación aconseja usar el conjunto «Home Assistant» solo para un asistente que gestione el sistema, y mantener para el control por voz diario un asistente aparte con «Device control» únicamente. Advierte de que, si el agente malinterpreta una petición, el conjunto «Home Assistant» puede apagar dispositivos o cambiar ajustes que no querías tocar; no funciona con satélites de voz.',
          'Valores por defecto de exposición: «Expose new entities» está activado por defecto para Assist. Según la documentación, las luces, interruptores, ventiladores, climatización y cubiertas, incluidas puertas de garaje y portones, se exponen automáticamente, mientras que las cerraduras, los paneles de control de alarma y los scripts nunca se exponen automáticamente. Revisa la pestaña Expose y deja de exponer lo que no quieras abrir por voz.',
          'La documentación de herramientas de Home Assistant indica que, para una cerradura, la intención «turn off» la abre y «turn on» la cierra. Lectura de PromptQuorum: una cerradura expuesta podría abrirse por un «apágalo» mal interpretado, así que deja cerraduras y paneles de alarma sin exponer salvo que aceptes ese riesgo y añadas un paso de confirmación. No expuesto no significa inalcanzable: el conjunto «Home Assistant» puede alcanzar entidades que no expusiste, así que úsalo solo en un asistente de administración aparte.',
          '«Prefer handling commands locally» está activado por defecto: el agente integrado prueba cada comando primero, solo los comandos no reconocidos pasan al LLM y los activadores por frase se ejecutan siempre antes. Lo que resuelve el agente integrado deja al modelo menos ocasiones de adivinar mal (lectura de PromptQuorum).',
          'Algunos modelos pequeños conversan peor cuando se seleccionan herramientas de IA. La documentación de Ollama sugiere añadir un segundo agente solo de chat, sin ningún conjunto de herramientas; un agente de conversación nuevo de Ollama empieza sin conjuntos seleccionados.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: 'Pasar el estado actual, no un estado supuesto',
        content:
          '**Las automatizaciones que dependen del estado de un sensor deben consultar la lectura real y actual en el momento de la ejecución, en lugar de confiar en la memoria del modelo de un turno de conversación anterior o en una suposición sobre el estado típico.**',
        items: [
          'Para cualquier automatización en la que "¿está la ventana abierta?" o "¿está la luz ya encendida?" importe para la decisión, obtén ese estado directamente como parte de la lógica de la automatización, en lugar de confiar en que el modelo lo haya seguido correctamente a lo largo de una conversación.',
          'Este es un principio general de reducción de la fragilidad de los prompts (ver la guía transversal sobre ese tema), aplicado específicamente al estado del hogar inteligente respaldado por sensores.',
          'Combinar varias lecturas de sensores (fusión de sensores) antes de actuar también puede reducir que una lectura errónea de un solo sensor influya en una decisión — ver la fusión de sensores en la guía del hogar inteligente.',
          'El conjunto «Device control» de Home Assistant incluye una herramienta de contexto en vivo (homeassistant__GetLiveContext) que devuelve el estado actual de las entidades expuestas. Desde Home Assistant 2026.9, los nombres de herramienta llevan el dominio de la integración como prefijo, así que los prompts personalizados que nombran una herramienta deben actualizarse (notas de la versión 2026.9).',
          'Desde Home Assistant 2026.12, Assist reconoce el área: «Enciende la luz» dicho a un satélite de voz del dormitorio busca primero luces del dormitorio (notas de la versión 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'Probar y detectar errores',
        content:
          '**Prueba las automatizaciones frente a casos límite — una entidad renombrada, un dispositivo temporalmente desconectado, un comando ambiguo — antes de confiar en que funcionen sin supervisión, de la misma forma en que probarías cualquier lógica de automatización.**',
        items: [
          'Prueba deliberadamente un comando que haga referencia a una entidad renombrada o eliminada recientemente para confirmar que la automatización falla de forma segura (pide aclaración o no hace nada) en lugar de adivinar un dispositivo con nombre similar.',
          'Registra las acciones activadas por la automatización durante un período de prueba inicial para poder revisar lo que el modelo realmente hizo frente a lo que pretendías, detectando activaciones erróneas silenciosas antes de que se vuelvan rutinarias.',
          'Empieza las nuevas automatizaciones impulsadas por LLM con dispositivos de bajo riesgo (iluminación) antes de extender el patrón a dispositivos de mayor riesgo (cerraduras, sistemas de seguridad) donde una acción equivocada tiene más consecuencias.',
          'Usa la vista de depuración (Debug) de cada asistente en Home Assistant (Settings > Voice assistants, menú de tres puntos, Debug) para ver qué se oyó, cómo se entendió, qué entidades se apuntaron y la respuesta. El analizador de frases (sentence parser) solo prueba el agente integrado y no ejecuta el comando; «Run text pipeline» prueba el asistente elegido con su agente LLM y sí ejecuta el comando, así que pruébalo primero con un dispositivo inofensivo (documentación de resolución de problemas).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'Qué muestra la evidencia pública y qué no',
        content:
          '**La evidencia pública sobre alucinaciones en el hogar inteligente es limitada y procede de terceros: las cifras de abajo vienen de un banco de pruebas comunitario y de un preprint de investigación, no de pruebas de PromptQuorum, y no se trasladan automáticamente a tu casa.**',
        items: [
          'El proyecto comunitario Home LLM Leaderboard muestra cada modelo en un conjunto de casa pequeña (196 tareas con muchas menos entidades, dispositivos y áreas) y en un conjunto completo (460 tareas en casas sintéticas). Qwen3 4B instruct obtuvo un 86,7 % en el conjunto de casa pequeña y un 71,7 % en el completo; Qwen3.5 4B, un 88,3 % y un 81,1 %. Las puntuaciones dependen del modelo, la fecha, la versión de Home Assistant y el hardware (leído el 22 de diciembre de 2026).',
          'Un preprint de investigación (arXiv 2603.16207, enviado el 17 de marzo de 2026) afirma que ejecutar directamente los comandos generados por un LLM suele provocar alucinaciones de entidades, como intentar controlar dispositivos inexistentes. Propone una comprobación en dos etapas: filtrar las instrucciones no válidas según el estado actual de la casa y, antes de ejecutar, pasar un verificador determinista de habitación, dispositivo y capacidad. En sus propios experimentos con los bancos de pruebas HomeBench y SAGE, los autores informan de un 58,56 % de coincidencia exacta y un 87,04 % de rechazo de instrucciones no válidas. Es un marco de investigación, no una función de Home Assistant.',
          'Lectura de PromptQuorum: el conjunto de casa pequeña es una variante simplificada para modelos pequeños, así que la diferencia no depende solo del número de entidades, y los dos modelos llevan versiones distintas (2026.1.1 y 2026.2.3) en la tabla. Ninguna de las dos fuentes demuestra un resultado para tu instalación. Prueba tus propios comandos.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'Cómo reducir las alucinaciones de LLM: la lista corta',
        content:
          '**Las técnicas generales contra las alucinaciones de LLM — anclar el modelo en datos reales, restringir su salida, verificar antes de actuar y fallar de forma segura — tienen cada una una forma directa en la domótica con Home Assistant.**',
        items: [
          'Anclar en datos reales: la versión domótica de la recuperación consiste en pasar la lista de entidades y los estados actuales al contexto del modelo, en lugar de confiar en lo que recuerda del entrenamiento.',
          'Restringir la salida: usa llamadas a herramientas (function calling) para que el modelo solo pueda devolver una llamada a una entidad y un servicio existentes, no texto libre que un script deba interpretar.',
          'Reducir la superficie: expón solo las entidades que quieras controlar. El conjunto «Device control» solo alcanza entidades expuestas, y la página de buenas prácticas de Home Assistant aconseja exponer lo mínimo, en parte porque más entidades expuestas implican un contexto mayor y un coste por solicitud más alto para un agente LLM.',
          'Elegir un modelo que pueda llamar a herramientas: la documentación de Ollama de Home Assistant indica que solo los modelos compatibles con herramientas pueden controlar la casa, y que los modelos pequeños se equivocan más que los grandes.',
          'Verificar y fallar de forma segura: comprueba el estado de la entidad objetivo antes de actuar, léelo de nuevo después, y pide aclaración o no hagas nada si la coincidencia es incierta.',
          'Mantener a una persona en el circuito en dispositivos de alto impacto: las guías generales sobre LLM en producción, como el resumen de KDnuggets de marzo de 2026, citan la derivación a una persona cuando la respuesta tiene poca confianza. Lectura de PromptQuorum para el hogar inteligente: un paso de confirmación antes de que actúen cerraduras, alarmas o puertas de garaje.',
          'Supervisar con el tiempo: revisa la vista de depuración y los registros de tus automatizaciones de forma periódica, porque los cambios de modelo, las entidades renombradas y los dispositivos nuevos alteran el comportamiento (guía general de supervisión, mismo resumen de KDnuggets).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿En qué se diferencia esto de los consejos generales sobre alucinación de IA?', a: 'Los consejos generales de reducción de alucinaciones (ver la guía de alucinaciones de IA) cubren hechos inventados en generación de texto abierta. Este artículo es específico para los modos de fallo de function calling que ocurren cuando un LLM mapea un comando a una acción sobre un dispositivo.' },
          { q: '¿Un modelo más pequeño alucina más o menos en este contexto?', a: 'Depende del alcance, no solo del tamaño. Un modelo pequeño limitado a pocas entidades expuestas puede manejar comandos sencillos, pero la documentación de Ollama de Home Assistant indica que los modelos pequeños se equivocan más que los grandes, y que solo los modelos compatibles con herramientas pueden controlar la casa. Acota primero la lista de entidades y luego prueba el modelo con tus propios comandos — consulta la guía de modelos de lenguaje pequeños.' },
          { q: '¿Puedo eliminar por completo las activaciones de dispositivos equivocados?', a: 'No por completo. Restringir el esquema de function calling a tu lista real y actual de entidades, usar nombres distintivos y probar casos límite debería reducir las activaciones erróneas, pero ninguna fuente leída por PromptQuorum mide cuánto. Trátalo como reducción de riesgo, no como una garantía.' },
          { q: '¿Debería dejar que un LLM controle cerraduras y sistemas de seguridad?', a: 'Empieza con dispositivos de menor riesgo (iluminación) para generar confianza en tu configuración antes de extender el control por LLM a dispositivos de mayor consecuencia como las cerraduras. Según la documentación de Home Assistant, las cerraduras y los paneles de control de alarma no se exponen automáticamente y el conjunto «Home Assistant» puede alcanzar todas las entidades y no pregunta antes de actuar; si expones una cerradura, añade un paso de confirmación. No expuesto no significa inalcanzable: el conjunto «Home Assistant» puede alcanzar entidades que no expusiste, así que úsalo solo en un asistente de administración aparte. Es una decisión de gestión de riesgo, no un requisito técnico.' },
          { q: '¿La integración de Ollama de Home Assistant gestiona el grounding de entidades automáticamente?', a: 'Genera dinámicamente la lista de entidades disponibles a partir de tu configuración actual para el agente de conversación, lo que gestiona gran parte del grounding descrito aquí — ver la guía de integración de Home Assistant + Ollama para los detalles de configuración.' },
          { q: '¿Qué debería hacer una automatización si no puede identificar con confianza la entidad correcta?', a: 'Fallar de forma segura — pedir aclaración o no hacer nada — en lugar de adivinar una entidad con nombre similar. Esta es una decisión de diseño sobre cómo estructuras la lógica de function calling de la automatización.' },
          { q: '¿Cómo reducir las alucinaciones de LLM en Home Assistant?', a: 'Expón solo las entidades que quieres controlar, restringe el modelo a llamadas de herramientas para esas entidades, pasa el estado actual en lugar de confiar en su memoria, usa un modelo compatible con llamadas a herramientas, prueba los casos límite y haz que la automatización falle de forma segura cuando dude. Ningún paso elimina el riesgo; juntos lo reducen.' },
          { q: '¿Cuántas entidades debo exponer a un LLM en Home Assistant?', a: 'Home Assistant no documenta una cifra fija. Su documentación de Ollama dice que expongas solo las entidades que quieres que use el asistente, porque los modelos pequeños se equivocan más, y su página de buenas prácticas aconseja exponer lo mínimo. Empieza por los pocos dispositivos que realmente quieres controlar y añade más a medida que compruebes la fiabilidad. Las entidades nuevas se exponen por defecto; las luces, las cubiertas (puertas de garaje y portones incluidos) y la climatización se exponen automáticamente, las cerraduras y los paneles de alarma no (leído el 22 de diciembre de 2026).' },
          { q: '¿Qué conjunto de herramientas de Home Assistant debería usar un asistente de voz de uso diario?', a: 'Según la documentación de Home Assistant, «Device control», que solo alcanza las entidades expuestas. El conjunto «Home Assistant» puede alcanzar todas las entidades y no pregunta antes de actuar, por lo que la documentación aconseja usarlo solo para un asistente aparte que gestione el sistema.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Automatizaciones del hogar más inteligentes con un LLM local](/es/smart-home/ai-automations-local-llm) — el patrón de automatización más amplio que este artículo refina',
          '[Conectar Ollama a Home Assistant: asistente de IA local](/es/smart-home/home-assistant-ollama-integration) — la integración que genera el esquema de entidades',
          '[Modelos de lenguaje pequeños para el control del hogar inteligente](/es/smart-home/local-small-language-models-smart-home) — por qué los modelos acotados ayudan aquí',
          '[Fusión de sensores en el hogar inteligente](/es/smart-home/sensor-fusion-smart-home) — reducir errores de estado de un solo sensor',
          '[Reducir las alucinaciones de IA: una guía práctica](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — transversal: técnicas generales de reducción de alucinaciones',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        content:
          '**Las páginas de documentación de Home Assistant se leyeron el 22 de diciembre de 2026, y las demás fuentes el mismo día.**',
        items: [
          '[Home Assistant: integración de Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: herramientas de IA (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: exponer dispositivos a asistentes de voz](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: buenas prácticas de voz](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: agente de IA y gestión local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: resolución de problemas de Assist y vista Debug](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9: notas de la versión](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12: notas de la versión](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (preprint)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (artículo de marzo de 2026)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Reducir las alucinaciones de LLM en la domótica (2026)',
      description: 'Cómo reducir las alucinaciones de LLM en Home Assistant: por qué una IA activa el dispositivo erróneo o inventa entidades, y qué puede ayudar.',
      url: 'https://www.promptquorum.com/es/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'Alucinación de LLM' }, { '@type': 'Thing', name: 'Function calling' }, { '@type': 'Thing', name: 'Fiabilidad de la domótica' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        { '@type': 'Question', name: '¿En qué se diferencia esto de los consejos generales sobre alucinación de IA?', acceptedAnswer: { '@type': 'Answer', text: 'Los consejos generales cubren hechos inventados en texto abierto. Este artículo es específico para los fallos de function calling que ocurren cuando un LLM mapea un comando a una acción sobre un dispositivo.' } },
        { '@type': 'Question', name: '¿Puedo eliminar por completo las activaciones de dispositivos equivocados?', acceptedAnswer: { '@type': 'Answer', text: 'No por completo. Restringir el esquema a tu lista real de entidades y probar casos límite debería reducir los fallos, sin garantía.' } },
        { '@type': 'Question', name: '¿Debería dejar que un LLM controle cerraduras y sistemas de seguridad?', acceptedAnswer: { '@type': 'Answer', text: 'Empieza con dispositivos de menor riesgo, como la iluminación. Según la documentación de Home Assistant, las cerraduras y los paneles de alarma no se exponen automáticamente; si expones una cerradura, añade un paso de confirmación. No expuesto no significa inalcanzable: el conjunto «Home Assistant» puede alcanzar entidades que no expusiste, así que úsalo solo en un asistente de administración aparte.' } },
        { '@type': 'Question', name: '¿Qué debería hacer una automatización si no puede identificar con confianza la entidad correcta?', acceptedAnswer: { '@type': 'Answer', text: 'Fallar de forma segura — pedir aclaración o no hacer nada — en lugar de adivinar una entidad con nombre similar.' } },
        { '@type': 'Question', name: '¿Cómo reducir las alucinaciones de LLM en Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Expón solo las entidades que quieres controlar, restringe el modelo a llamadas de herramientas para esas entidades, pasa el estado actual en lugar de confiar en su memoria, usa un modelo compatible con llamadas a herramientas, prueba los casos límite y haz que la automatización falle de forma segura cuando dude. Ningún paso elimina el riesgo; juntos lo reducen.' } },
        { '@type': 'Question', name: '¿Cuántas entidades debo exponer a un LLM en Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant no documenta una cifra fija. Su documentación de Ollama dice que expongas solo las entidades que quieres que use el asistente, y su página de buenas prácticas aconseja exponer lo mínimo. Empieza por pocos dispositivos y añade más a medida que compruebes la fiabilidad.' } },
        { '@type': 'Question', name: '¿Qué conjunto de herramientas de Home Assistant debería usar un asistente de voz de uso diario?', acceptedAnswer: { '@type': 'Answer', text: 'Según la documentación de Home Assistant, «Device control», que solo alcanza las entidades expuestas. El conjunto «Home Assistant» alcanza todas las entidades y no pregunta antes de actuar; úsalo solo para un asistente de gestión aparte.' } },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-pt.webp',
    title: 'Reduzir alucinações de LLM na automação residencial (2026)',
    seoTitle: 'Reduzir alucinações de LLM na automação residencial (2026)',
    intro:
      'Uma alucinação de LLM na automação residencial é diferente de um fato alucinado em um chatbot: significa acionar o dispositivo errado, ler incorretamente o estado real de um sensor, ou referenciar uma entidade que não existe na sua configuração do Home Assistant. Este artigo aborda os modos de falha específicos da casa inteligente e as técnicas de grounding — esquemas de function calling e restrições de lista de entidades — que os reduzem, com base nas orientações gerais de redução de alucinações já abordadas em outras partes deste site.',
    metaDescription:
      'Como reduzir alucinações de LLM no Home Assistant: por que uma IA aciona o dispositivo errado ou inventa entidades, e as correções que podem ajudar.',
    twitterDescription:
      'Por que um LLM local às vezes aciona o dispositivo de casa inteligente errado — e as técnicas de restrição de entidades que resolvem isso.',
    readTime: '7 min de leitura',
    audience: 'Usuários do Home Assistant com automações orientadas por LLM que querem menos falhas de acionamento',
    primaryTerm: 'alucinacao llm automacao residencial',
    targetKeywords: [
      'alucinacao llm automacao residencial',
      'ia automacao dispositivo errado acionado',
      'home assistant llm erros de entidade',
      'reduzir erros de automacao ia',
      'function calling grounding home assistant',
    ],
    leadAnswerBlock:
      '**Na automação residencial, uma alucinação de LLM é acionar o dispositivo errado, ler mal o estado de um sensor ou citar uma entidade que não existe.** Limitar o modelo à sua lista real de entidades e a um conjunto mínimo de ferramentas reduz esses erros, sem eliminá-los.',
    quickAnswerTop: {
      pt: {
        question: 'Por que minha IA de casa inteligente às vezes aciona o dispositivo errado?',
        answer:
          'Isso geralmente acontece quando o modelo raciocina sobre nomes ou estados de dispositivos com base no seu treinamento geral, em vez da sua lista de entidades real e atual — por exemplo, presumindo que existe uma entidade "luz da sala" quando a sua na verdade se chama "luminária de leitura". A solução é o grounding: restringir o esquema de function calling do modelo apenas às entidades que realmente existem na sua instância do Home Assistant, e passar o estado atual da entidade diretamente, em vez de deixar o modelo inferir ou lembrar. Este é um recorte específico da casa inteligente da técnica geral de redução de alucinações, aplicado especificamente à camada de function calling.',
        bullets: [
          'Causa raiz: o modelo tenta adivinhar nomes/estados de dispositivos em vez de usar sua lista de entidades real e atual',
          'Solução: restringir o esquema de function calling apenas a entidades reais e atuais — não nomes de dispositivos em texto livre',
          'Passar o estado atual do sensor/dispositivo diretamente no prompt, em vez de deixar o modelo presumir ou lembrar',
          'Diferente da alucinação geral de chatbots — veja o guia geral sobre esse tópico mais amplo',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Como a alucinação se manifesta na automação residencial', anchor: 'what-it-looks-like' },
      { label: 'Grounding: restringir a entidades reais', anchor: 'grounding' },
      { label: 'Qual conjunto de ferramentas o modelo recebe', anchor: 'tool-sets' },
      { label: 'Passando o estado atual, não um estado presumido', anchor: 'current-state' },
      { label: 'Testando e detectando erros', anchor: 'testing' },
      { label: 'O que a evidência pública mostra', anchor: 'evidence' },
      { label: 'Como reduzir alucinações de LLM: a lista curta', anchor: 'general-techniques' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Alucinação de LLM na automação residencial significa acionar o dispositivo errado ou inventar uma entidade inexistente, corrigida principalmente restringindo o esquema de function calling do modelo à sua lista de entidades real e atual.' },
      { type: 'plain-terms', content: 'Uma alucinação de IA geral é inventar um fato errado. Em uma casa inteligente, o erro equivalente é a IA acender a luz errada ou achar que uma porta está trancada quando não está, geralmente porque ela tentou adivinhar um nome de dispositivo em vez de verificar o que realmente existe. A principal solução é deixar a IA escolher sempre apenas entre uma lista dos seus dispositivos reais e atuais, em vez de permitir que ela invente ou presuma um.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Alucinação na automação residencial = dispositivo errado acionado, estado lido incorretamente, ou entidade inexistente referenciada — não um fato geral inventado',
          'Principal solução: restringir o esquema de function calling do modelo apenas à sua lista de entidades real e atual',
          'Passar o estado atual do sensor/dispositivo diretamente no prompt, em vez de deixar o modelo presumir ou lembrar de um ponto anterior da conversa',
          'Mantenha enxuta a lista de entidades, seja qual for o tamanho do modelo: a documentação do Ollama do Home Assistant observa que modelos menores têm mais chance de errar, então combine qualquer modelo com uma lista de entidades bem delimitada e escolha um que suporte chamada de ferramentas (veja o guia de modelos de linguagem pequenos)',
          'Teste as automações contra casos extremos (entidades renomeadas, dispositivos offline) antes de confiar nelas sem supervisão',
          'Expor não é garantia de segurança: segundo a documentação do Home Assistant, o conjunto de ferramentas “Home Assistant” alcança todas as entidades e age sem perguntar, então um assistente de voz de uso diário deve receber apenas “Device control”',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'Como a alucinação se manifesta na automação residencial',
        content:
          '**Os três modos de falha comuns são: acionar um dispositivo com nome parecido, mas errado, agir com base em um estado de sensor presumido em vez do real, e referenciar uma entidade que não existe na sua configuração.**',
        items: [
          'Acionamento do dispositivo errado: pedir para desligar "a luminária" quando você tem várias, e o modelo escolhe uma com base em um palpite, em vez de pedir esclarecimento ou usar o contexto corretamente.',
          'Estado presumido: uma automação age como se uma janela estivesse fechada porque esse é o caso comum, em vez de verificar a leitura real e atual do sensor.',
          'Entidade inexistente: o modelo referencia um nome de dispositivo que soa plausível (por ser comum nos dados de treinamento), mas que nunca foi realmente configurado na sua instância do Home Assistant.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'Grounding: restringir a entidades reais',
        content:
          '**A correção principal é um esquema de chamada de funções que mostra ao modelo apenas a sua lista real e atual de entidades, de modo que ele só consiga chamar funções de dispositivos que existem; isso descarta nomes de entidades inventados, mas não impede o modelo de escolher o dispositivo real errado.**',
        items: [
          'Gere o esquema de function calling (ou a lista de entidades passada ao modelo) dinamicamente a partir do registro de entidades real e atual do Home Assistant, em vez de uma lista escrita à mão ou desatualizada que pode ficar dessincronizada à medida que você adiciona/remove dispositivos.',
          'Se sua configuração tem nomes de entidades ambíguos (várias entidades "luz"), renomeie-as para serem mais distintas, em vez de contar com o modelo para desambiguar corretamente — isso é uma correção de configuração, não de prompting, e é mais confiável.',
          'O guia de integração Home Assistant-Ollama aborda a configuração prática de conectar o Ollama ao agente de conversação do Home Assistant, que lida automaticamente com grande parte dessa geração de esquema.',
          'No Home Assistant, o conjunto de ferramentas “Device control” alcança apenas as entidades que você expõe ao assistente (Settings > Voice assistants, abrir o assistente e depois a aba Expose); por isso, expor menos entidades, escolhidas de propósito, reduz o conjunto de respostas erradas possíveis. A página de boas práticas do Home Assistant recomenda expor o mínimo. A documentação do Ollama diz que só modelos com suporte a ferramentas podem usar as ferramentas de IA, que modelos menores erram mais e que a janela de contexto padrão é de 8192 tokens; um valor maior atende casas com mais entidades expostas (lido em 22 de dezembro de 2026).',
          'Nomes e apelidos importam: a página de boas práticas do Home Assistant recomenda nomes de entidade curtos, sem o cômodo, além de apelidos (aliases) no nível da entidade, da área e do andar. Se os nomes das suas entidades estão em inglês mas você usa o Assist em outro idioma, pode adicionar apelidos para nomear os dispositivos nesse idioma, por exemplo “luz da sala” para uma entidade chamada “Living Room Light”.',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'Qual conjunto de ferramentas do Home Assistant o modelo recebe',
        content:
          '**A documentação do Home Assistant descreve dois conjuntos de ferramentas de IA integrados: “Device control”, que alcança apenas as entidades que você expõe ao assistente, e “Home Assistant”, que alcança todas as entidades, é restrito a administradores e não pergunta antes de agir (documentação lida em 22 de dezembro de 2026).**',
        items: [
          'A documentação recomenda usar o conjunto “Home Assistant” só em um assistente que gerencie o sistema e manter, para o controle por voz do dia a dia, um assistente separado apenas com “Device control”. Ela alerta que, se o agente entender mal um pedido, o conjunto “Home Assistant” pode desligar dispositivos ou alterar configurações que você não queria mexer; ele não funciona com satélites de voz.',
          'Padrões de exposição: “Expose new entities” vem ativado por padrão no Assist. Segundo a documentação, luzes, interruptores, ventiladores, climatização e coberturas, incluindo portas de garagem e portões, são expostos automaticamente, enquanto fechaduras, painéis de alarme e scripts nunca são expostos automaticamente. Revise a aba Expose e pare de expor o que você não quer abrir por voz.',
          'A documentação das ferramentas do Home Assistant diz que, para uma fechadura, a intenção “turn off” a destranca e “turn on” a tranca. Leitura da PromptQuorum: uma fechadura exposta poderia ser destrancada por um “desligue” mal entendido; deixe fechaduras e painéis de alarme sem expor, a menos que aceite esse risco e adicione uma etapa de confirmação. Não exposto não significa inalcançável: o conjunto “Home Assistant” pode alcançar entidades que você não expôs, então use-o apenas em um assistente de administração separado.',
          '“Prefer handling commands locally” vem ativado por padrão: o agente integrado tenta cada comando primeiro, só comandos não reconhecidos vão para o LLM e os gatilhos de frase sempre rodam antes. O que o agente integrado resolve dá ao modelo menos chances de adivinhar errado (leitura da PromptQuorum).',
          'Alguns modelos menores conversam pior quando ferramentas de IA estão selecionadas. A documentação do Ollama sugere adicionar um segundo agente só de conversa, sem nenhum conjunto de ferramentas; um novo agente de conversação do Ollama começa sem conjuntos selecionados.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: 'Passando o estado atual, não um estado presumido',
        content:
          '**Automações que dependem do estado de um sensor devem consultar a leitura real e atual no momento da execução, em vez de confiar na memória do modelo sobre um turno de conversa anterior ou em uma suposição sobre o estado típico.**',
        items: [
          'Para qualquer automação em que "a janela está aberta" ou "a luz já está acesa" importe para a decisão, busque esse estado diretamente como parte da lógica da automação, em vez de confiar que o modelo o rastreou corretamente ao longo de uma conversa.',
          'Este é um princípio geral de redução da fragilidade de prompts (veja o guia transversal sobre esse tópico), aplicado especificamente ao estado da casa inteligente baseado em sensores.',
          'Combinar múltiplas leituras de sensores (fusão de sensores) antes de agir também pode reduzir que a leitura incorreta de um único sensor influencie uma decisão — veja a fusão de sensores no guia de casa inteligente.',
          'O conjunto “Device control” do Home Assistant inclui uma ferramenta de contexto ao vivo (homeassistant__GetLiveContext) que devolve o estado atual das entidades expostas. Desde o Home Assistant 2026.9, os nomes das ferramentas levam o domínio da integração como prefixo, então prompts personalizados que citam uma ferramenta precisam ser atualizados (notas da versão 2026.9).',
          'Desde o Home Assistant 2026.12, o Assist reconhece a área: “Acenda a luz” dito a um satélite de voz no quarto procura primeiro luzes do quarto (notas da versão 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'Testando e detectando erros',
        content:
          '**Teste automações contra casos extremos — uma entidade renomeada, um dispositivo temporariamente offline, um comando ambíguo — antes de confiar nelas para funcionar sem supervisão, da mesma forma que você testaria qualquer lógica de automação.**',
        items: [
          'Teste deliberadamente um comando que referencia uma entidade recentemente renomeada ou removida para confirmar que a automação falha com segurança (pede esclarecimento ou não faz nada), em vez de tentar adivinhar um dispositivo com nome parecido.',
          'Registre as ações acionadas pela automação durante um período de teste inicial para que você possa revisar o que o modelo realmente fez em comparação com o que você pretendia, detectando falhas silenciosas de acionamento antes que se tornem rotina.',
          'Comece novas automações orientadas por LLM em dispositivos de baixo risco (iluminação) antes de estender o padrão para dispositivos de maior risco (fechaduras, sistemas de segurança) onde uma ação errada tem mais consequências.',
          'Use a visualização de depuração (Debug) de cada assistente no Home Assistant (Settings > Voice assistants, menu de três pontos, Debug) para ver o que foi ouvido, como foi entendido, quais entidades foram alvo e a resposta. O analisador de frases (sentence parser) testa apenas o agente integrado e não executa o comando; “Run text pipeline” testa o assistente escolhido com seu agente LLM e executa o comando, então experimente primeiro em um dispositivo inofensivo (documentação de solução de problemas).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'O que a evidência pública mostra e o que não mostra',
        content:
          '**A evidência pública sobre alucinações em casas inteligentes é limitada e vem de terceiros: os números abaixo são de um benchmark comunitário e de um preprint de pesquisa, não de testes da PromptQuorum, e não se transferem automaticamente para a sua casa.**',
        items: [
          'O projeto comunitário Home LLM Leaderboard mostra cada modelo em um conjunto de casa pequena (196 tarefas com bem menos entidades, dispositivos e áreas) e em um conjunto completo (460 tarefas em casas sintéticas). O Qwen3 4B instruct obteve 86,7% no conjunto de casa pequena e 71,7% no completo; o Qwen3.5 4B, 88,3% e 81,1%. As pontuações dependem do modelo, da data, da versão do Home Assistant e do hardware (lido em 22 de dezembro de 2026).',
          'Um preprint de pesquisa (arXiv 2603.16207, enviado em 17 de março de 2026) afirma que executar diretamente comandos gerados por um LLM costuma causar alucinações de entidades, como tentar controlar dispositivos inexistentes. Ele propõe uma verificação em duas etapas: filtrar instruções inválidas conforme o estado atual da casa e, antes de executar, passar por um verificador determinístico de cômodo, dispositivo e capacidade. Nos experimentos próprios dos autores com os benchmarks HomeBench e SAGE, eles relatam 58,56% de correspondência exata e 87,04% de rejeição de instruções inválidas. É um arcabouço de pesquisa, não um recurso do Home Assistant.',
          'Leitura da PromptQuorum: o conjunto de casa pequena é uma variante simplificada para modelos menores, então a diferença não depende só do número de entidades, e os dois modelos têm versões diferentes (2026.1.1 e 2026.2.3) na tabela. Nenhuma das duas fontes comprova um resultado para a sua configuração. Teste os seus próprios comandos.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'Como reduzir alucinações de LLM: a lista curta',
        content:
          '**As técnicas gerais contra alucinações de LLM — ancorar o modelo em dados reais, restringir a saída, verificar antes de agir e falhar com segurança — têm cada uma uma forma direta na automação residencial com o Home Assistant.**',
        items: [
          'Ancorar em dados reais: a versão residencial da recuperação é passar a lista de entidades e os estados atuais para o contexto do modelo, em vez de confiar no que ele lembra do treinamento.',
          'Restringir a saída: use chamada de ferramentas (function calling) para que o modelo só possa retornar uma chamada a uma entidade e um serviço existentes, e não texto livre que um script precise interpretar.',
          'Reduzir a superfície: exponha apenas as entidades que você quer controlar. O conjunto “Device control” alcança só entidades expostas, e a página de boas práticas do Home Assistant recomenda expor o mínimo, em parte porque mais entidades expostas significam um contexto maior e um custo por solicitação mais alto para um agente LLM.',
          'Escolher um modelo que chame ferramentas: a documentação do Ollama do Home Assistant afirma que só modelos com suporte a ferramentas podem controlar a casa, e que modelos menores têm mais chance de errar que os maiores.',
          'Verificar e falhar com segurança: confira o estado da entidade-alvo antes de agir, leia-o de volta depois e peça esclarecimento ou não faça nada quando a correspondência for incerta.',
          'Manter uma pessoa no circuito em dispositivos de alto impacto: orientações gerais sobre LLMs em produção, como o panorama do KDnuggets de março de 2026, citam o encaminhamento a uma pessoa quando a resposta tem baixa confiança. Leitura da PromptQuorum para a casa inteligente: uma etapa de confirmação antes de fechaduras, alarmes ou portas de garagem agirem.',
          'Monitorar ao longo do tempo: revise a visualização de depuração e os registros das suas automações periodicamente, porque mudanças de modelo, entidades renomeadas e dispositivos novos alteram o comportamento (orientação geral de monitoramento, no mesmo panorama do KDnuggets).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Como isso é diferente de conselhos gerais sobre alucinação de IA?', a: 'As orientações gerais de redução de alucinações (veja o guia de alucinações de IA) abordam fatos inventados na geração de texto aberta. Este artigo é específico para os modos de falha de function calling que ocorrem quando um LLM mapeia um comando para uma ação em um dispositivo.' },
          { q: 'Um modelo menor alucina mais ou menos nesse contexto?', a: 'Depende do escopo, não só do tamanho. Um modelo pequeno limitado a poucas entidades expostas consegue lidar com comandos simples, mas a documentação do Ollama do Home Assistant observa que modelos menores têm mais chance de errar que os maiores, e que só modelos com suporte a ferramentas conseguem controlar a casa. Restrinja primeiro a lista de entidades e depois teste o modelo com seus próprios comandos — veja o guia de modelos de linguagem pequenos.' },
          { q: 'Posso eliminar completamente os acionamentos de dispositivos errados?', a: 'Não completamente. Restringir o esquema de function calling à sua lista real e atual de entidades, usar nomes distintos e testar casos extremos deve reduzir os acionamentos errados, mas nenhuma fonte lida pela PromptQuorum mede quanto. Trate isso como redução de risco, não como garantia.' },
          { q: 'Devo deixar um LLM controlar fechaduras e sistemas de segurança?', a: 'Comece com dispositivos de menor risco (iluminação) para construir confiança na sua configuração antes de estender o controle por LLM a dispositivos de maior consequência, como fechaduras. Segundo a documentação do Home Assistant, fechaduras e painéis de alarme não são expostos automaticamente e o conjunto “Home Assistant” pode alcançar todas as entidades e não pergunta antes de agir; se você expuser uma fechadura, adicione uma etapa de confirmação. Não exposto não significa inalcançável: o conjunto “Home Assistant” pode alcançar entidades que você não expôs, então use-o apenas em um assistente de administração separado. Essa é uma escolha de gestão de risco, não um requisito técnico.' },
          { q: 'A integração Ollama do Home Assistant lida com o grounding de entidades automaticamente?', a: 'Ela gera dinamicamente a lista de entidades disponíveis a partir da sua configuração atual para o agente de conversação, o que lida com grande parte do grounding descrito aqui — veja o guia de integração Home Assistant + Ollama para os detalhes de configuração.' },
          { q: 'O que uma automação deve fazer se não conseguir identificar com confiança a entidade correta?', a: 'Falhar com segurança — pedir esclarecimento ou não tomar nenhuma ação — em vez de tentar adivinhar uma entidade com nome parecido. Essa é uma escolha de design em como você estrutura a lógica de function calling da automação.' },
          { q: 'Como reduzir alucinações de LLM no Home Assistant?', a: 'Exponha apenas as entidades que você quer controlar, restrinja o modelo a chamadas de ferramentas para essas entidades, passe o estado atual em vez de confiar na memória dele, use um modelo com suporte a chamada de ferramentas, teste casos extremos e faça a automação falhar com segurança quando estiver em dúvida. Nenhuma etapa elimina o risco; juntas, elas o reduzem.' },
          { q: 'Quantas entidades devo expor a um LLM no Home Assistant?', a: 'O Home Assistant não documenta um número fixo. A documentação do Ollama diz para expor apenas as entidades que você quer que o assistente use, porque modelos menores erram mais, e a página de boas práticas recomenda expor o mínimo. Comece pelos poucos dispositivos que você realmente quer controlar e adicione mais conforme confirmar a confiabilidade. Novas entidades são expostas por padrão; luzes, coberturas (incluindo portas de garagem e portões) e climatização são expostas automaticamente, fechaduras e painéis de alarme não (lido em 22 de dezembro de 2026).' },
          { q: 'Qual conjunto de ferramentas do Home Assistant um assistente de voz de uso diário deve usar?', a: 'Segundo a documentação do Home Assistant, “Device control”, que alcança apenas as entidades expostas. O conjunto “Home Assistant” pode alcançar todas as entidades e não pergunta antes de agir, por isso a documentação recomenda usá-lo só em um assistente separado que gerencie o sistema.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Automações residenciais mais inteligentes com um LLM local](/pt/smart-home/ai-automations-local-llm) — o padrão de automação mais amplo que este artigo refina',
          '[Conectando o Ollama ao Home Assistant: assistente de IA local](/pt/smart-home/home-assistant-ollama-integration) — a integração que gera o esquema de entidades',
          '[Modelos de linguagem pequenos para controle de casa inteligente](/pt/smart-home/local-small-language-models-smart-home) — por que modelos delimitados ajudam aqui',
          '[Fusão de sensores na casa inteligente](/pt/smart-home/sensor-fusion-smart-home) — reduzindo erros de estado de sensor único',
          '[Reduzir alucinações de IA: um guia prático](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — entre clusters: técnicas gerais de redução de alucinações',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        content:
          '**As páginas de documentação do Home Assistant foram lidas em 22 de dezembro de 2026, e as demais fontes no mesmo dia.**',
        items: [
          '[Home Assistant: integração do Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: ferramentas de IA (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: expor dispositivos a assistentes de voz](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: boas práticas de voz](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: agente de IA e processamento local de comandos](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: solução de problemas do Assist e visualização Debug](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9: notas da versão](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12: notas da versão](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (preprint)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (artigo de março de 2026)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Reduzir alucinações de LLM na automação residencial (2026)',
      description: 'Como reduzir alucinações de LLM no Home Assistant: por que uma IA aciona o dispositivo errado ou inventa entidades, e as correções que podem ajudar.',
      url: 'https://www.promptquorum.com/pt/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'Alucinação de LLM' }, { '@type': 'Thing', name: 'Function calling' }, { '@type': 'Thing', name: 'Confiabilidade da automação residencial' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        { '@type': 'Question', name: 'Como isso é diferente de conselhos gerais sobre alucinação de IA?', acceptedAnswer: { '@type': 'Answer', text: 'As orientações gerais abordam fatos inventados em texto aberto. Este artigo é específico para falhas de function calling que ocorrem quando um LLM mapeia um comando para uma ação em um dispositivo.' } },
        { '@type': 'Question', name: 'Posso eliminar completamente os acionamentos de dispositivos errados?', acceptedAnswer: { '@type': 'Answer', text: 'Não completamente. Restringir o esquema à sua lista real de entidades e testar casos extremos deve reduzir as falhas, sem garantia.' } },
        { '@type': 'Question', name: 'Devo deixar um LLM controlar fechaduras e sistemas de segurança?', acceptedAnswer: { '@type': 'Answer', text: 'Comece com dispositivos de menor risco, como iluminação. Segundo a documentação do Home Assistant, fechaduras e painéis de alarme não são expostos automaticamente; se expuser uma fechadura, adicione uma etapa de confirmação. Não exposto não significa inalcançável: o conjunto “Home Assistant” pode alcançar entidades que você não expôs, então use-o apenas em um assistente de administração separado.' } },
        { '@type': 'Question', name: 'O que uma automação deve fazer se não conseguir identificar com confiança a entidade correta?', acceptedAnswer: { '@type': 'Answer', text: 'Falhar com segurança — pedir esclarecimento ou não tomar nenhuma ação — em vez de tentar adivinhar uma entidade com nome parecido.' } },
        { '@type': 'Question', name: 'Como reduzir alucinações de LLM no Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Exponha apenas as entidades que você quer controlar, restrinja o modelo a chamadas de ferramentas para essas entidades, passe o estado atual em vez de confiar na memória dele, use um modelo com suporte a chamada de ferramentas, teste casos extremos e faça a automação falhar com segurança quando estiver em dúvida. Nenhuma etapa elimina o risco; juntas, elas o reduzem.' } },
        { '@type': 'Question', name: 'Quantas entidades devo expor a um LLM no Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'O Home Assistant não documenta um número fixo. A documentação do Ollama diz para expor apenas as entidades que você quer que o assistente use, e a página de boas práticas recomenda expor o mínimo. Comece por poucos dispositivos e adicione mais conforme confirmar a confiabilidade.' } },
        { '@type': 'Question', name: 'Qual conjunto de ferramentas do Home Assistant um assistente de voz de uso diário deve usar?', acceptedAnswer: { '@type': 'Answer', text: 'Segundo a documentação do Home Assistant, “Device control”, que alcança apenas as entidades expostas. O conjunto “Home Assistant” alcança todas as entidades e não pergunta antes de agir; use-o só em um assistente de gestão separado.' } },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-ar.webp',
    title: 'تقليل هلوسة نماذج اللغة الكبيرة في أتمتة المنزل (2026)',
    seoTitle: 'تقليل هلوسة نماذج اللغة الكبيرة في أتمتة المنزل (2026)',
    intro:
      'تبدو هلوسة نموذج اللغة الكبير في أتمتة المنزل مختلفة عن هلوسة حقيقة في روبوت محادثة: فهي تعني تشغيل الجهاز الخطأ، أو قراءة الحالة الفعلية لمستشعر بشكل خاطئ، أو الإشارة إلى كيان غير موجود في إعداد Home Assistant الخاص بك. يتناول هذا المقال أنماط الفشل الخاصة بالمنزل الذكي وتقنيات التأصيل الواقعي (grounding) — مخططات استدعاء الوظائف وقيود قائمة الكيانات — التي تقلل منها، بناءً على نصائح تقليل الهلوسة العامة التي سبق تناولها في مكان آخر على هذا الموقع.',
    metaDescription:
      'كيف تقلل هلوسة LLM في Home Assistant: لماذا يشغّل الذكاء الاصطناعي الجهاز الخطأ أو يخترع كيانات، وإجراءات التأصيل الواقعي (grounding) التي قد تفيد.',
    twitterDescription:
      'لماذا يشغّل نموذج لغة كبير محلي أحيانًا جهاز المنزل الذكي الخطأ — وتقنيات تقييد الكيانات التي تعالج ذلك.',
    readTime: '7 دقائق للقراءة',
    audience: 'مستخدمو Home Assistant الذين يشغّلون أتمتة مدعومة بنماذج اللغة الكبيرة ويريدون تقليل الأخطاء في التشغيل',
    primaryTerm: 'هلوسة نموذج اللغة الكبير أتمتة المنزل',
    targetKeywords: [
      'هلوسة نموذج اللغة الكبير أتمتة المنزل',
      'الذكاء الاصطناعي أتمتة تشغيل جهاز خاطئ',
      'home assistant أخطاء كيانات نموذج اللغة الكبير',
      'تقليل أخطاء أتمتة الذكاء الاصطناعي',
      'استدعاء الوظائف التأصيل الواقعي home assistant',
    ],
    leadAnswerBlock:
      '**في أتمتة المنزل، تعني هلوسة نموذج اللغة تشغيل الجهاز الخطأ أو قراءة حالة مستشعر قراءة خاطئة أو ذكر كيان غير موجود.** يقلل تقييد النموذج بقائمة كياناتك الفعلية الحالية وبمجموعة أدوات محدودة هذه الأخطاء دون أن يلغيها.',
    quickAnswerTop: {
      ar: {
        question: 'لماذا يشغّل الذكاء الاصطناعي الخاص بمنزلي الذكي أحيانًا الجهاز الخطأ؟',
        answer:
          'يحدث هذا عادةً عندما يستنتج النموذج أسماء الأجهزة أو حالاتها من تدريبه العام بدلًا من قائمة الكيانات الفعلية والحالية لديك — على سبيل المثال، افتراض وجود كيان "إضاءة غرفة المعيشة" بينما الكيان لديك يُسمى فعليًا "مصباح القراءة". الحل هو التأصيل الواقعي (grounding): قيّد مخطط استدعاء الوظائف الخاص بالنموذج على الكيانات الموجودة فعلًا في نسخة Home Assistant لديك فقط، ومرّر حالة الكيان الحالية مباشرة بدلًا من ترك النموذج يستنتجها أو يتذكرها. هذا تضييق خاص بالمنزل الذكي لتقنية تقليل الهلوسة العامة، يُطبَّق تحديدًا على طبقة استدعاء الوظائف.',
        bullets: [
          'السبب الجذري: يخمّن النموذج أسماء/حالات الأجهزة بدلًا من استخدام قائمة الكيانات الفعلية والحالية لديك',
          'الحل: تقييد مخطط استدعاء الوظائف على الكيانات الحقيقية والحالية فقط — وليس أسماء أجهزة حرة الصياغة',
          'تمرير حالة المستشعر/الجهاز الحالية مباشرة إلى الطلب بدلًا من ترك النموذج يفترضها أو يتذكرها',
          'يختلف عن هلوسة روبوتات المحادثة العامة — راجع الدليل العام لذلك الموضوع الأوسع',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'كيف تبدو الهلوسة في أتمتة المنزل', anchor: 'what-it-looks-like' },
      { label: 'التأصيل الواقعي: التقييد بالكيانات الحقيقية', anchor: 'grounding' },
      { label: 'أي مجموعة أدوات يحصل عليها النموذج', anchor: 'tool-sets' },
      { label: 'تمرير الحالة الحالية، لا الحالة المفترضة', anchor: 'current-state' },
      { label: 'الاختبار واكتشاف الأخطاء', anchor: 'testing' },
      { label: 'ما تُظهره الأدلة العامة', anchor: 'evidence' },
      { label: 'كيف تقلل هلوسة LLM: القائمة المختصرة', anchor: 'general-techniques' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'تعني هلوسة نموذج اللغة الكبير في أتمتة المنزل تشغيل الجهاز الخطأ أو اختراع كيان غير موجود، ويُعالَج ذلك أساسًا بتقييد مخطط استدعاء الوظائف الخاص بالنموذج على قائمة الكيانات الفعلية والحالية لديك.' },
      { type: 'plain-terms', content: 'هلوسة الذكاء الاصطناعي العامة تعني اختلاق حقيقة خاطئة. في المنزل الذكي، الخطأ المماثل هو أن يشغّل الذكاء الاصطناعي المصباح الخطأ أو يظن أن بابًا مقفل بينما هو ليس كذلك، وعادةً لأنه خمّن اسم جهاز بدلًا من التحقق مما هو موجود فعليًا. الحل الرئيسي هو ترك الذكاء الاصطناعي يختار دائمًا من قائمة أجهزتك الحقيقية والحالية فقط، بدلًا من السماح له باختراع جهاز أو افتراضه.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'هلوسة أتمتة المنزل = تشغيل جهاز خاطئ، أو حالة مقروءة بشكل خاطئ، أو الإشارة إلى كيان غير موجود — وليست حقيقة عامة مختلقة',
          'الحل الرئيسي: تقييد مخطط استدعاء الوظائف الخاص بالنموذج على قائمة الكيانات الفعلية والحالية لديك فقط',
          'تمرير حالة المستشعر/الجهاز الحالية مباشرة إلى الطلب، بدلًا من ترك النموذج يفترضها أو يتذكرها من وقت سابق في المحادثة',
          'أبقِ قائمة الكيانات ضيقة أيًّا كان حجم النموذج: توثيق Ollama في Home Assistant يذكر أن النماذج الأصغر أكثر عرضة للخطأ، لذا اقرن أي نموذج بقائمة كيانات محدودة النطاق واختر نموذجًا يدعم استدعاء الأدوات (انظر دليل النماذج اللغوية الصغيرة)',
          'اختبر الأتمتة مقابل الحالات الحدية (كيانات أُعيدت تسميتها، أجهزة غير متصلة) قبل الوثوق بها دون إشراف',
          'العرض ليس ضمانًا للأمان: تذكر وثائق Home Assistant أن مجموعة أدوات «Home Assistant» تصل إلى كل الكيانات وتتصرف دون سؤال، لذا ينبغي أن يحصل المساعد الصوتي اليومي على مجموعة «Device control» فقط',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: 'كيف تبدو الهلوسة في أتمتة المنزل',
        content:
          '**أنماط الفشل الثلاثة الشائعة هي: تشغيل جهاز يحمل اسمًا مشابهًا لكنه خاطئ، والتصرف بناءً على حالة مستشعر مفترضة بدلًا من الفعلية، والإشارة إلى كيان غير موجود إطلاقًا في إعدادك.**',
        items: [
          'تشغيل الجهاز الخطأ: طلب إطفاء "المصباح" بينما لديك عدة مصابيح، فيختار النموذج واحدًا بناءً على تخمين بدلًا من طلب التوضيح أو استخدام السياق بشكل صحيح.',
          'الحالة المفترضة: تتصرف الأتمتة وكأن نافذة مغلقة لأن هذه هي الحالة الشائعة، بدلًا من التحقق من القراءة الفعلية والحالية للمستشعر.',
          'كيان غير موجود: يشير النموذج إلى اسم جهاز يبدو معقولًا (لأنه شائع في بيانات التدريب) لكنه لم يُعدّ فعليًا مطلقًا في نسخة Home Assistant لديك.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: 'التأصيل الواقعي: التقييد بالكيانات الحقيقية',
        content:
          '**الحل الأساسي مخطط استدعاء دوال لا يعرض للنموذج إلا قائمة كياناتك الفعلية الحالية، فلا يستطيع استدعاء دوال إلا لأجهزة موجودة؛ وهذا يستبعد أسماء الكيانات المختلقة، لكنه لا يمنع النموذج من اختيار جهاز حقيقي خاطئ.**',
        items: [
          'ولّد مخطط استدعاء الوظائف (أو قائمة الكيانات الممرّرة إلى النموذج) ديناميكيًا من سجل الكيانات الفعلي والحالي في Home Assistant، بدلًا من قائمة مكتوبة يدويًا أو قديمة يمكن أن تنحرف عن التزامن مع إضافة/إزالة الأجهزة.',
          'إذا كان إعدادك يحتوي على أسماء كيانات غامضة (عدة كيانات "إضاءة")، أعد تسميتها لتكون أكثر تمييزًا بدلًا من الاعتماد على النموذج لحل الغموض بشكل صحيح — هذا إصلاح على مستوى الإعداد، وليس على مستوى الطلب، وهو أكثر موثوقية.',
          'يتناول دليل تكامل Home Assistant-Ollama الإعداد العملي لربط Ollama بوكيل المحادثة في Home Assistant، الذي يتعامل تلقائيًا مع الكثير من عملية توليد المخطط هذه.',
          'في Home Assistant لا تصل مجموعة أدوات «Device control» إلا إلى الكيانات التي تعرضها للمساعد (Settings > Voice assistants، افتح المساعد ثم تبويب Expose)، ولذا فعرض عدد أقل من الكيانات المختارة عن قصد يضيّق نطاق الإجابات الخاطئة الممكنة. وتنصح صفحة أفضل الممارسات في Home Assistant بعرض الحد الأدنى. وتذكر وثائق Ollama أن النماذج الداعمة للأدوات وحدها تستطيع استخدام أدوات الذكاء الاصطناعي، وأن النماذج الأصغر أكثر عرضة للخطأ، وأن نافذة السياق الافتراضية 8192 رمزًا، وأن قيمة أكبر تلائم المنازل التي فيها كيانات معروضة أكثر (قُرئ في 22 ديسمبر 2026).',
          'للأسماء والأسماء المستعارة أهمية: تنصح صفحة أفضل الممارسات في Home Assistant بأسماء كيانات قصيرة دون ذكر المنطقة، مع أسماء مستعارة على مستوى الكيان والمنطقة والطابق. وإذا كانت أسماء كياناتك بالإنجليزية وتستخدم Assist بلغة أخرى، فيمكنك إضافة أسماء مستعارة تتيح تسمية الأجهزة بتلك اللغة، مثل «مصباح الصالة» لكيان اسمه «Living Room Light».',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: 'أي مجموعة أدوات من Home Assistant يحصل عليها النموذج',
        content:
          '**تصف وثائق Home Assistant مجموعتين مدمجتين من أدوات الذكاء الاصطناعي: «Device control» التي لا تصل إلا إلى الكيانات التي تعرضها للمساعد، و«Home Assistant» التي تصل إلى كل الكيانات وهي مقصورة على المسؤولين ولا تسأل قبل التنفيذ (الوثائق قُرئت في 22 ديسمبر 2026).**',
        items: [
          'تنصح الوثائق باستخدام مجموعة «Home Assistant» فقط لمساعد يدير النظام، وبإبقاء مساعد منفصل يحمل «Device control» وحدها للتحكم الصوتي اليومي. وتحذر من أن الوكيل إذا أساء فهم طلب فقد تُطفئ مجموعة «Home Assistant» أجهزة أو تغيّر إعدادات لم تقصد تغييرها؛ كما أنها لا تعمل مع الأجهزة الصوتية الطرفية.',
          'الإعدادات الافتراضية للعرض: خيار «Expose new entities» مفعّل افتراضيًا في Assist. وبحسب الوثائق تُعرض الأضواء والمفاتيح والمراوح والتكييف والأغطية، ومنها أبواب الكراج والبوابات، تلقائيًا، أما الأقفال ولوحات التحكم في الإنذار والبرامج النصية فلا تُعرض تلقائيًا أبدًا. راجع تبويب Expose وأوقف عرض كل ما لا تريد فتحه بالصوت.',
          'تذكر وثائق أدوات Home Assistant أن نية «turn off» تفتح القفل وأن نية «turn on» تُغلقه. قراءة PromptQuorum: قد يُفتح قفل معروض بسبب عبارة «أطفئه» أُسيء فهمها، لذا أبقِ الأقفال ولوحات الإنذار غير معروضة ما لم تقبل هذه المخاطرة وتضف خطوة تأكيد. عدم العرض لا يعني عدم الوصول: تستطيع مجموعة «Home Assistant» الوصول إلى كيانات لم تعرضها، لذا استخدمها فقط في مساعد منفصل للمسؤول.',
          'خيار «Prefer handling commands locally» مفعّل افتراضيًا: يجرّب الوكيل المدمج كل أمر أولًا، ولا يصل إلى النموذج اللغوي إلا ما لم يتعرف عليه، وتعمل محفّزات الجمل دائمًا أولًا. وما يعالجه الوكيل المدمج يمنح النموذج فرصًا أقل للتخمين الخاطئ (قراءة PromptQuorum).',
          'بعض النماذج الأصغر تتحدث بشكل أسوأ عند اختيار أدوات الذكاء الاصطناعي. وتقترح وثائق Ollama إضافة وكيل ثانٍ للمحادثة فقط دون أي مجموعة أدوات؛ ويبدأ وكيل محادثة Ollama الجديد دون مجموعات أدوات محددة.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: 'تمرير الحالة الحالية، لا الحالة المفترضة',
        content:
          '**يجب على الأتمتة التي تعتمد على حالة المستشعر الاستعلام عن القراءة الفعلية والحالية وقت التنفيذ، بدلًا من الاعتماد على ذاكرة النموذج لدورة محادثة سابقة أو افتراض حول الحالة النموذجية.**',
        items: [
          'بالنسبة لأي أتمتة تكون فيها "هل النافذة مفتوحة" أو "هل الإضاءة مشغّلة بالفعل" مهمة للقرار، اجلب تلك الحالة مباشرة كجزء من منطق الأتمتة، بدلًا من الوثوق بأن النموذج تتبعها بشكل صحيح عبر المحادثة.',
          'هذا مبدأ عام من تقليل هشاشة الطلبات (راجع الدليل المشترك بين المجموعات حول هذا الموضوع)، مطبَّق تحديدًا على حالة المنزل الذكي المدعومة بالمستشعرات.',
          'يمكن أن يقلل دمج قراءات متعددة من المستشعرات (دمج بيانات المستشعرات) قبل التصرف أيضًا من تأثير قراءة خاطئة من مستشعر واحد على القرار — راجع دمج بيانات المستشعرات في دليل المنزل الذكي.',
          'تتضمن مجموعة «Device control» في Home Assistant أداة للسياق الحي (homeassistant__GetLiveContext) تعيد الحالة الحالية للكيانات المعروضة. ومنذ Home Assistant 2026.9 تحمل أسماء الأدوات نطاق التكامل كبادئة، لذا يجب تحديث الموجّهات المخصصة التي تذكر اسم أداة (ملاحظات إصدار 2026.9).',
          'ومنذ Home Assistant 2026.12 صار Assist يدرك المنطقة: عبارة «شغّل الضوء» الموجهة إلى جهاز صوتي في غرفة النوم تبحث أولًا عن أضواء غرفة النوم (ملاحظات إصدار 2026.12).',
        ],
      },
      testing: {
        id: 'testing',
        title: 'الاختبار واكتشاف الأخطاء',
        content:
          '**اختبر الأتمتة مقابل الحالات الحدية — كيان أُعيدت تسميته، جهاز غير متصل مؤقتًا، أمر غامض — قبل الوثوق بها للعمل دون إشراف، بنفس الطريقة التي تختبر بها أي منطق أتمتة آخر.**',
        items: [
          'اختبر عمدًا أمرًا يشير إلى كيان أُعيدت تسميته أو أُزيل مؤخرًا للتأكد من أن الأتمتة تفشل بأمان (تطلب توضيحًا أو لا تفعل شيئًا) بدلًا من تخمين جهاز يحمل اسمًا مشابهًا.',
          'سجّل الإجراءات التي تُطلقها الأتمتة خلال فترة تجريبية أولية حتى تتمكن من مراجعة ما فعله النموذج فعليًا مقابل ما كنت تنويه، لاكتشاف الأخطاء الصامتة في التشغيل قبل أن تصبح روتينية.',
          'ابدأ الأتمتة الجديدة المدعومة بنماذج اللغة الكبيرة على أجهزة منخفضة المخاطر (الإضاءة) قبل توسيع النمط إلى أجهزة أعلى مخاطرة (الأقفال، أنظمة الأمان) حيث يكون للإجراء الخاطئ عواقب أكبر.',
          'استخدم عرض التصحيح (Debug) الخاص بكل مساعد في Home Assistant (Settings > Voice assistants، قائمة النقاط الثلاث، Debug) لترى ما سُمع وكيف فُهم وما الكيانات المستهدفة والاستجابة. محلل الجمل (sentence parser) يختبر الوكيل المدمج فقط ولا ينفّذ الأمر؛ أما «Run text pipeline» فيختبر المساعد المختار مع وكيله النموذجي وينفّذ الأمر فعلًا، فجرّبه أولًا على جهاز غير ضار (وثائق استكشاف الأخطاء).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: 'ما تُظهره الأدلة العامة وما لا تُظهره',
        content:
          '**الأدلة العامة حول الهلوسة في المنزل الذكي محدودة وتأتي من أطراف ثالثة: الأرقام أدناه من معيار مجتمعي ومن ورقة بحثية أولية، وليست من اختبارات PromptQuorum، ولا تنطبق تلقائيًا على منزلك.**',
        items: [
          'يعرض مشروع Home LLM Leaderboard المجتمعي كل نموذج على مجموعة المنزل الصغير (196 مهمة بكيانات وأجهزة ومناطق أقل بكثير) وعلى المجموعة الكاملة (460 مهمة في منازل اصطناعية). سجّل Qwen3 4B instruct نسبة 86.7% على مجموعة المنزل الصغير و71.7% على المجموعة الكاملة، وسجّل Qwen3.5 4B نسبة 88.3% و81.1%. وتتوقف النتائج على النموذج والتاريخ وإصدار Home Assistant والعتاد (قُرئ في 22 ديسمبر 2026).',
          'تذكر ورقة بحثية أولية (arXiv 2603.16207، قُدمت في 17 مارس 2026) أن التنفيذ المباشر للأوامر التي يولدها نموذج اللغة كثيرًا ما يؤدي إلى هلوسة الكيانات، مثل محاولة التحكم بأجهزة غير موجودة. وتقترح فحصًا من مرحلتين: تصفية التعليمات غير الصالحة مقابل الحالة الراهنة للمنزل، ثم تمرير الأمر قبل التنفيذ على مدقق حتمي للغرفة والجهاز والقدرة. وفي تجارب المؤلفين أنفسهم على معياري HomeBench وSAGE أبلغوا عن تطابق تام بنسبة 58.56% ورفض للتعليمات غير الصالحة بنسبة 87.04%. وهي إطار بحثي وليست ميزة في Home Assistant.',
          'قراءة PromptQuorum: مجموعة المنزل الصغير نسخة مبسطة للنماذج الأصغر، فالفارق لا يرتبط بعدد الكيانات وحده، ويحمل النموذجان في الجدول وسمي إصدار مختلفين (2026.1.1 و2026.2.3). لا يثبت أي من المصدرين نتيجة لإعدادك. اختبر أوامرك أنت.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'كيف تقلل هلوسة LLM: القائمة المختصرة',
        content:
          '**التقنيات العامة لتقليل هلوسة LLM — تأصيل النموذج في بيانات حقيقية، وتقييد مخرجاته، والتحقق قبل التنفيذ، والفشل الآمن — لكل منها صورة مباشرة في المنزل الذكي مع Home Assistant.**',
        items: [
          'التأصيل في بيانات حقيقية: نسخة المنزل الذكي من الاسترجاع هي تمرير قائمة الكيانات الحالية وحالاتها الراهنة إلى سياق النموذج بدلًا من الاعتماد على ما يتذكره من التدريب.',
          'تقييد المخرجات: استخدم استدعاء الأدوات (function calling) حتى لا يستطيع النموذج إلا إرجاع استدعاء لكيان وخدمة موجودين، لا نصًا حرًا يضطر سكربت إلى تفسيره.',
          'تقليص سطح التعرض: اعرض فقط الكيانات التي تريد التحكم بها. لا تصل مجموعة «Device control» إلا إلى الكيانات المعروضة، وتنصح صفحة أفضل الممارسات في Home Assistant بعرض الحد الأدنى، جزئيًا لأن زيادة الكيانات المعروضة تعني سياقًا أكبر وتكلفة أعلى لكل طلب عند وكيل يعتمد على نموذج لغوي.',
          'اختيار نموذج يستطيع استدعاء الأدوات: يذكر توثيق Ollama في Home Assistant أن النماذج التي تدعم الأدوات فقط تستطيع التحكم بالمنزل، وأن النماذج الأصغر أكثر عرضة للخطأ من الأكبر.',
          'التحقق والفشل الآمن: افحص حالة الكيان المستهدف قبل التنفيذ، واقرأها مجددًا بعده، واطلب التوضيح أو لا تفعل شيئًا حين يكون التطابق غير مؤكد.',
          'أبقِ إنسانًا في الحلقة مع الأجهزة عالية الأثر: تذكر الإرشادات العامة لنماذج اللغة في بيئات الإنتاج، مثل نظرة KDnuggets العامة في مارس 2026، تصعيد الإجابات منخفضة الثقة إلى إنسان. قراءة PromptQuorum للمنزل الذكي: خطوة تأكيد قبل أن تتصرف الأقفال أو الإنذارات أو أبواب الكراج.',
          'راقب على مدى الزمن: راجع عرض التصحيح وسجلات الأتمتة دوريًا، فتغيّر النماذج وإعادة تسمية الكيانات والأجهزة الجديدة تغيّر السلوك (إرشادات مراقبة عامة، من نظرة KDnuggets نفسها).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'كيف يختلف هذا عن نصائح هلوسة الذكاء الاصطناعي العامة؟', a: 'تتناول نصائح تقليل الهلوسة العامة (راجع دليل هلوسة الذكاء الاصطناعي) الحقائق المختلقة في توليد النصوص المفتوح. هذا المقال خاص بأنماط فشل استدعاء الوظائف التي تحدث عندما يربط نموذج اللغة الكبير أمرًا بإجراء على جهاز.' },
          { q: 'هل يهلوس النموذج الأصغر أكثر أم أقل في هذا السياق؟', a: 'يعتمد ذلك على النطاق لا على الحجم وحده. يستطيع نموذج صغير مقيّد بعدد قليل من الكيانات المعروضة تنفيذ الأوامر البسيطة، لكن توثيق Ollama في Home Assistant يذكر أن النماذج الأصغر أكثر عرضة للخطأ من الأكبر، وأن النماذج التي تدعم الأدوات فقط تستطيع التحكم بالمنزل أصلًا. ضيّق قائمة الكيانات أولًا ثم اختبر النموذج بأوامرك الخاصة — انظر دليل النماذج اللغوية الصغيرة.' },
          { q: 'هل يمكنني القضاء تمامًا على تشغيل الأجهزة الخاطئة؟', a: 'ليس تمامًا. تقييد مخطط استدعاء الوظائف بقائمة الكيانات الفعلية والحالية لديك، واستخدام أسماء كيانات مميزة، واختبار الحالات الحدية يُفترض أن يقلل تشغيل الأجهزة الخاطئة، لكن لا يقيس أي مصدر قرأته PromptQuorum حجم هذا التقليل. تعامل مع ذلك كتقليل للمخاطر، وليس ضمانًا.' },
          { q: 'هل يجب أن أدع نموذج اللغة الكبير يتحكم بالأقفال وأنظمة الأمان؟', a: 'ابدأ بالأجهزة الأقل مخاطرة (الإضاءة) لبناء الثقة في إعدادك قبل توسيع تحكم نموذج اللغة إلى أجهزة ذات عواقب أكبر مثل الأقفال. وبحسب وثائق Home Assistant لا تُعرض الأقفال ولوحات التحكم في الإنذار تلقائيًا، وتصل مجموعة «Home Assistant» إلى كل الكيانات ولا تسأل قبل التنفيذ؛ وإن عرضت قفلًا فأضف خطوة تأكيد. عدم العرض لا يعني عدم الوصول: تستطيع مجموعة «Home Assistant» الوصول إلى كيانات لم تعرضها، لذا استخدمها فقط في مساعد منفصل للمسؤول. هذا اختيار في إدارة المخاطر وليس متطلبًا تقنيًا.' },
          { q: 'هل يتعامل تكامل Ollama في Home Assistant مع تأصيل الكيانات تلقائيًا؟', a: 'يولّد قائمة الكيانات المتاحة ديناميكيًا من إعدادك الحالي لوكيل المحادثة، وهو ما يتعامل مع معظم التأصيل الموصوف هنا — راجع دليل تكامل Home Assistant وOllama لتفاصيل الإعداد.' },
          { q: 'ماذا يجب أن تفعل الأتمتة إذا لم تستطع تحديد الكيان الصحيح بثقة؟', a: 'يجب أن تفشل بأمان — تطلب توضيحًا أو لا تتخذ أي إجراء — بدلًا من تخمين كيان يحمل اسمًا مشابهًا. هذا اختيار تصميمي في كيفية بنائك لمنطق استدعاء الوظائف في الأتمتة.' },
          { q: 'كيف أقلل هلوسة LLM في Home Assistant؟', a: 'اعرض فقط الكيانات التي تريد التحكم بها، وقيّد النموذج باستدعاءات أدوات لهذه الكيانات، ومرّر الحالة الراهنة بدلًا من الاعتماد على ذاكرته، واستخدم نموذجًا يدعم استدعاء الأدوات، واختبر الحالات الحدّية، واجعل الأتمتة تفشل بأمان عند عدم التأكد. لا توجد خطوة واحدة تزيل الخطر، لكنها معًا تقلّله.' },
          { q: 'كم كيانًا ينبغي أن أعرض على LLM في Home Assistant؟', a: 'لا تذكر Home Assistant رقمًا ثابتًا. تقول وثائق Ollama أن تعرض فقط الكيانات التي تريد أن يستخدمها المساعد لأن النماذج الأصغر أكثر عرضة للخطأ، وتنصح صفحة أفضل الممارسات بعرض الحد الأدنى. ابدأ بالأجهزة القليلة التي تريد التحكم بها فعلًا وأضف المزيد كلما تأكدت من الموثوقية. تُعرض الكيانات الجديدة افتراضيًا؛ وتُعرض الأضواء والأغطية (ومنها أبواب الكراج والبوابات) والتكييف تلقائيًا، أما الأقفال ولوحات الإنذار فلا (قُرئ في 22 ديسمبر 2026).' },
          { q: 'أي مجموعة أدوات من Home Assistant ينبغي أن يستخدمها المساعد الصوتي اليومي؟', a: 'بحسب وثائق Home Assistant، «Device control» التي لا تصل إلا إلى الكيانات المعروضة. أما مجموعة «Home Assistant» فتصل إلى كل الكيانات ولا تسأل قبل التنفيذ، لذا تنصح الوثائق باستخدامها فقط لمساعد منفصل يدير النظام.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أتمتة منزلية أذكى باستخدام نموذج لغة كبير محلي](/ar/smart-home/ai-automations-local-llm) — نمط الأتمتة الأوسع الذي يُحسّنه هذا المقال',
          '[ربط Ollama بـHome Assistant: مساعد ذكاء اصطناعي محلي](/ar/smart-home/home-assistant-ollama-integration) — التكامل الذي يولّد مخطط الكيانات',
          '[نماذج اللغة الصغيرة للتحكم في المنزل الذكي](/ar/smart-home/local-small-language-models-smart-home) — لماذا تساعد النماذج المحددة النطاق هنا',
          '[دمج بيانات المستشعرات في المنزل الذكي](/ar/smart-home/sensor-fusion-smart-home) — تقليل أخطاء حالة المستشعر الواحد',
          '[تقليل هلوسة الذكاء الاصطناعي: دليل عملي](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — مشترك بين المجموعات: تقنيات تقليل الهلوسة العامة',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        content:
          '**قُرئت صفحات وثائق Home Assistant في 22 ديسمبر 2026، وقُرئت المصادر الأخرى في اليوم نفسه.**',
        items: [
          '[Home Assistant: تكامل Ollama](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: أدوات الذكاء الاصطناعي (LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: عرض الأجهزة للمساعدات الصوتية](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: أفضل ممارسات الصوت](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: وكيل المحادثة ومعالجة الأوامر محليًا](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: استكشاف أخطاء Assist وعرض التصحيح](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9: ملاحظات الإصدار](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12: ملاحظات الإصدار](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (ورقة أولية)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (مقال مارس 2026)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'تقليل هلوسة نماذج اللغة الكبيرة في أتمتة المنزل (2026)',
      description: 'كيف تقلل هلوسة LLM في Home Assistant: لماذا يشغّل الذكاء الاصطناعي الجهاز الخطأ أو يخترع كيانات، وإجراءات التأصيل الواقعي (grounding) التي قد تفيد.',
      url: 'https://www.promptquorum.com/ar/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'هلوسة نموذج اللغة الكبير' }, { '@type': 'Thing', name: 'استدعاء الوظائف' }, { '@type': 'Thing', name: 'موثوقية أتمتة المنزل' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        { '@type': 'Question', name: 'كيف يختلف هذا عن نصائح هلوسة الذكاء الاصطناعي العامة؟', acceptedAnswer: { '@type': 'Answer', text: 'تتناول النصائح العامة الحقائق المختلقة في النصوص المفتوحة. هذا المقال خاص بأخطاء استدعاء الوظائف التي تحدث عندما يربط نموذج اللغة الكبير أمرًا بإجراء على جهاز.' } },
        { '@type': 'Question', name: 'هل يمكنني القضاء تمامًا على تشغيل الأجهزة الخاطئة؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس تمامًا. تقييد المخطط بقائمة الكيانات الفعلية واختبار الحالات الحدية يُفترض أن يقلل الأخطاء، دون أي ضمان.' } },
        { '@type': 'Question', name: 'هل يجب أن أدع نموذج اللغة الكبير يتحكم بالأقفال وأنظمة الأمان؟', acceptedAnswer: { '@type': 'Answer', text: 'ابدأ بأجهزة أقل مخاطرة مثل الإضاءة. وبحسب وثائق Home Assistant لا تُعرض الأقفال ولوحات الإنذار تلقائيًا؛ وإن عرضت قفلًا فأضف خطوة تأكيد. عدم العرض لا يعني عدم الوصول: تستطيع مجموعة «Home Assistant» الوصول إلى كيانات لم تعرضها، لذا استخدمها فقط في مساعد منفصل للمسؤول.' } },
        { '@type': 'Question', name: 'ماذا يجب أن تفعل الأتمتة إذا لم تستطع تحديد الكيان الصحيح بثقة؟', acceptedAnswer: { '@type': 'Answer', text: 'يجب أن تفشل بأمان — تطلب توضيحًا أو لا تتخذ أي إجراء — بدلًا من تخمين كيان يحمل اسمًا مشابهًا.' } },
        { '@type': 'Question', name: 'كيف أقلل هلوسة LLM في Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'اعرض فقط الكيانات التي تريد التحكم بها، وقيّد النموذج باستدعاءات أدوات لهذه الكيانات، ومرّر الحالة الراهنة بدلًا من الاعتماد على ذاكرته، واستخدم نموذجًا يدعم استدعاء الأدوات، واختبر الحالات الحدّية، واجعل الأتمتة تفشل بأمان عند عدم التأكد. لا توجد خطوة واحدة تزيل الخطر، لكنها معًا تقلّله.' } },
        { '@type': 'Question', name: 'كم كيانًا ينبغي أن أعرض على LLM في Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'لا تذكر Home Assistant رقمًا ثابتًا. تقول وثائق Ollama أن تعرض فقط الكيانات التي تريد أن يستخدمها المساعد، وتنصح صفحة أفضل الممارسات بعرض الحد الأدنى. ابدأ بأجهزة قليلة وأضف المزيد كلما تأكدت من الموثوقية.' } },
        { '@type': 'Question', name: 'أي مجموعة أدوات من Home Assistant ينبغي أن يستخدمها المساعد الصوتي اليومي؟', acceptedAnswer: { '@type': 'Answer', text: 'بحسب وثائق Home Assistant، «Device control» التي لا تصل إلا إلى الكيانات المعروضة. مجموعة «Home Assistant» تصل إلى كل الكيانات ولا تسأل قبل التنفيذ، فاستخدمها فقط لمساعد إدارة منفصل.' } },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/reducing-llm-hallucinations-home-automation-overview-hero-ko.webp',
    title: '홈 자동화에서 LLM 환각을 줄이는 방법 (2026)',
    seoTitle: '홈 자동화에서 LLM 환각을 줄이는 방법 (2026)',
    intro:
      '홈 자동화에서의 LLM 환각은 챗봇에서 사실을 환각하는 것과는 다른 모습입니다. 이는 잘못된 기기를 작동시키거나, 센서의 실제 상태를 잘못 읽거나, Home Assistant 설정에 존재하지 않는 엔티티를 참조하는 것을 의미합니다. 이 글에서는 스마트홈 특유의 실패 모드와 이를 줄이는 그라운딩 기법 — 함수 호출 스키마와 엔티티 목록 제약 — 을 다루며, 이 사이트의 다른 곳에서 이미 다룬 일반적인 환각 감소 조언을 기반으로 합니다.',
    metaDescription:
      'Home Assistant에서 LLM 환각을 줄이는 방법: AI가 잘못된 기기를 작동시키거나 엔티티를 지어내는 이유와, 도움이 될 수 있는 그라운딩 대책.',
    twitterDescription:
      '로컬 LLM이 때때로 잘못된 스마트홈 기기를 작동시키는 이유 — 그리고 이를 해결하는 엔티티 제약 기법.',
    readTime: '7분 소요',
    audience: '오작동을 줄이고 싶은, LLM 기반 자동화를 운영하는 Home Assistant 사용자',
    primaryTerm: 'llm 환각 홈 자동화',
    targetKeywords: [
      'llm 환각 홈 자동화',
      'ai 자동화 잘못된 기기 작동',
      'home assistant llm 엔티티 오류',
      'ai 자동화 오류 줄이기',
      'function calling 그라운딩 home assistant',
    ],
    leadAnswerBlock:
      '**홈 자동화에서 LLM 환각이란 보통 잘못된 기기를 작동시키거나, 센서의 실제 상태를 잘못 읽거나, 존재하지 않는 엔티티를 참조하는 것을 의미합니다 — 이는 챗봇이 사실을 지어내는 것과는 다른 실패 모드이며, 모델이 기기 이름에 대해 자유롭게 추론하도록 두는 대신 실제 현재 엔티티 목록으로 제약함으로써 줄일 수 있습니다.** 실제 존재하는 엔티티만 노출하는 함수 호출 스키마가 주요 해결책입니다. 완전히 없애지는 못합니다.',
    quickAnswerTop: {
      ko: {
        question: '스마트홈 AI가 왜 가끔 잘못된 기기를 작동시키나요?',
        answer:
          '이는 보통 모델이 실제 현재 엔티티 목록이 아니라 일반적인 학습 내용을 바탕으로 기기 이름이나 상태를 추론할 때 발생합니다 — 예를 들어, 실제 엔티티 이름이 "독서등"인데도 "거실 조명"이 존재한다고 추측하는 경우입니다. 해결책은 그라운딩입니다: 모델의 함수 호출 스키마를 Home Assistant 인스턴스에 실제로 존재하는 엔티티로만 제약하고, 모델이 추론하거나 기억하게 두는 대신 현재 엔티티 상태를 직접 전달하는 것입니다. 이는 일반적인 환각 감소 기법을 스마트홈에 맞게 좁힌 것으로, 특히 함수 호출 계층에 적용됩니다.',
        bullets: [
          '근본 원인: 모델이 실제 현재 엔티티 목록을 사용하는 대신 기기 이름/상태를 추측함',
          '해결책: 함수 호출 스키마를 실제 존재하는 현재 엔티티로만 제약 — 자유 형식의 기기 이름 사용 금지',
          '모델이 상태를 가정하거나 기억하게 두는 대신 현재 센서/기기 상태를 프롬프트에 직접 전달',
          '일반적인 챗봇 환각과는 다름 — 더 넓은 주제에 대해서는 일반 가이드를 참조',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '홈 자동화에서 환각이 나타나는 방식', anchor: 'what-it-looks-like' },
      { label: '그라운딩: 실제 엔티티로 제약하기', anchor: 'grounding' },
      { label: '모델이 받는 도구 세트 고르기', anchor: 'tool-sets' },
      { label: '가정된 상태가 아닌 현재 상태 전달하기', anchor: 'current-state' },
      { label: '테스트 및 오류 발견', anchor: 'testing' },
      { label: '공개된 근거가 보여 주는 것', anchor: 'evidence' },
      { label: 'LLM 환각 줄이기: 핵심 목록', anchor: 'general-techniques' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '홈 자동화에서 LLM 환각이란 잘못된 기기를 작동시키거나 존재하지 않는 엔티티를 지어내는 것을 말하며, 주로 모델의 함수 호출 스키마를 실제 현재 엔티티 목록으로 제약함으로써 해결됩니다.' },
      { type: 'plain-terms', content: '일반적인 AI 환각은 잘못된 사실을 지어내는 것입니다. 스마트홈에서 이에 해당하는 실수는 AI가 잘못된 조명을 켜거나 문이 잠기지 않았는데 잠겼다고 생각하는 것으로, 대개 실제로 존재하는 것을 확인하는 대신 기기 이름을 추측했기 때문에 발생합니다. 주된 해결책은 AI가 실제 기기를 지어내거나 가정하게 두는 대신, 항상 실제 현재 기기 목록에서만 선택하도록 하는 것입니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '홈 자동화 환각 = 잘못된 기기 작동, 잘못 읽힌 상태, 또는 존재하지 않는 엔티티 참조 — 지어낸 일반적인 사실이 아님',
          '주요 해결책: 모델의 함수 호출 스키마를 실제 현재 엔티티 목록으로만 제약',
          '모델이 대화 초반의 내용을 가정하거나 기억하게 두는 대신, 현재 센서/기기 상태를 프롬프트에 직접 전달',
          '모델 크기와 관계없이 엔티티 목록을 좁게 유지하세요. Home Assistant의 Ollama 문서는 작은 모델이 실수할 가능성이 더 높다고 설명하므로, 어떤 모델이든 범위가 좁은 엔티티 목록과 함께 쓰고 도구 호출을 지원하는 모델을 고르세요(소형 언어 모델 가이드 참고)',
          '감독 없이 신뢰하기 전에 엣지 케이스(이름이 변경된 엔티티, 오프라인 기기)에 대해 자동화를 테스트',
          '노출은 안전 보장이 아닙니다. Home Assistant 문서에 따르면 "Home Assistant" 도구 세트는 모든 엔티티에 접근하고 묻지 않고 실행하므로, 일상용 음성 비서에는 "Device control" 세트만 부여해야 합니다',
        ],
      },
      whatItLooksLike: {
        id: 'what-it-looks-like',
        title: '홈 자동화에서 환각이 나타나는 방식',
        content:
          '**세 가지 흔한 실패 모드는 이름은 비슷하지만 잘못된 기기를 작동시키는 것, 실제가 아닌 가정된 센서 상태에 따라 동작하는 것, 그리고 설정에 전혀 존재하지 않는 엔티티를 참조하는 것입니다.**',
        items: [
          '잘못된 기기 작동: 여러 개의 램프가 있는데 "램프"를 끄라고 요청하면, 모델이 명확히 확인하거나 맥락을 올바르게 사용하는 대신 추측을 바탕으로 하나를 선택합니다.',
          '가정된 상태: 자동화가 실제 현재 센서 값을 확인하는 대신, 흔한 경우이기 때문에 창문이 닫혀 있다고 가정하고 동작합니다.',
          '존재하지 않는 엔티티: 모델이 (학습 데이터에서 흔하기 때문에) 그럴듯하게 들리는 기기 이름을 참조하지만, 실제로는 Home Assistant 인스턴스에 한 번도 설정된 적이 없습니다.',
        ],
      },
      grounding: {
        id: 'grounding',
        title: '그라운딩: 실제 엔티티로 제약하기',
        content:
          '**핵심 해결책은 모델에 실제의 최신 엔티티 목록만 보여 주는 함수 호출 스키마입니다. 존재하는 기기의 함수만 호출할 수 있으므로 없는 엔티티 이름을 지어내는 일은 배제되지만, 실제로 있는 다른 기기를 잘못 고르는 일까지 막지는 못합니다.**',
        items: [
          '기기를 추가/제거할 때 어긋날 수 있는 수기 작성이거나 오래된 목록 대신, Home Assistant의 실제 현재 엔티티 레지스트리에서 함수 호출 스키마(또는 모델에 전달되는 엔티티 목록)를 동적으로 생성하세요.',
          '설정에 모호한 엔티티 이름이 있는 경우(여러 개의 "조명" 엔티티 등), 모델이 정확히 구분해 주기를 기대하는 대신 더 명확하게 구분되도록 이름을 바꾸세요 — 이는 프롬프트가 아닌 구성 차원의 해결책이며 더 신뢰할 수 있습니다.',
          'Home Assistant-Ollama 통합 가이드는 Ollama를 Home Assistant의 대화 에이전트에 연결하는 실질적인 설정 방법을 다루며, 이 에이전트가 이러한 스키마 생성의 상당 부분을 자동으로 처리합니다.',
          'Home Assistant에서 "Device control" 도구 세트는 비서에 노출한 엔티티에만 접근합니다(Settings > Voice assistants에서 비서를 열고 Expose 탭). 따라서 신중히 고른 적은 수의 엔티티만 노출하면 가능한 오답의 범위가 줄어듭니다. Home Assistant의 모범 사례 페이지는 필요한 최소한만 노출하라고 권합니다. Ollama 문서에 따르면 AI 도구는 도구를 지원하는 모델만 쓸 수 있고, 작은 모델일수록 실수하기 쉬우며, 컨텍스트 윈도우 기본값은 8192 토큰이고 더 큰 값은 노출된 엔티티가 많은 집에 적합합니다(2026년 12월 22일에 읽은 내용).',
          '이름과 별칭도 중요합니다. Home Assistant의 모범 사례 페이지는 영역 이름을 뺀 짧은 엔티티 이름과, 엔티티·영역·층 단위의 별칭을 권합니다. 엔티티 이름이 영어인데 다른 언어로 Assist를 쓴다면 그 언어로 기기를 부를 수 있도록 별칭을 추가할 수 있습니다. 예를 들어 "Living Room Light"라는 엔티티에 "거실 조명"이라는 별칭을 붙일 수 있습니다.',
        ],
      },
      toolSets: {
        id: 'tool-sets',
        title: '모델이 받는 Home Assistant 도구 세트 고르기',
        content:
          '**Home Assistant 문서는 두 가지 내장 AI 도구 세트를 설명합니다. "Device control"은 비서에 노출한 엔티티에만 접근하고, "Home Assistant"는 모든 엔티티에 접근하며 관리자 전용이고 실행 전에 묻지 않습니다(2026년 12월 22일에 읽은 문서).**',
        items: [
          '문서는 "Home Assistant" 세트를 시스템을 관리하는 비서에만 쓰고, 일상적인 음성 제어에는 "Device control"만 가진 별도의 비서를 두라고 권합니다. 에이전트가 요청을 잘못 이해하면 "Home Assistant" 세트가 의도하지 않은 기기를 끄거나 설정을 바꿀 수 있다고 경고하며, 음성 위성(voice satellite)에서는 작동하지 않습니다.',
          '노출 기본값: Assist에서는 "Expose new entities"가 기본적으로 켜져 있습니다. 문서에 따르면 조명, 스위치, 팬, 냉난방, 커버(차고 문과 대문 포함)는 자동으로 노출되고, 잠금장치, 경보 제어판, 스크립트는 자동으로 노출되지 않습니다. Expose 탭을 확인하고 음성으로 열고 싶지 않은 것은 노출을 중단하세요.',
          'Home Assistant의 도구 문서에 따르면 잠금장치에 대해 turn-off 인텐트는 잠금을 해제하고 turn-on 인텐트는 잠급니다. PromptQuorum의 해석: 노출된 잠금장치는 잘못 알아들은 "꺼 줘"로 해제될 수 있으므로, 그 위험을 받아들이고 확인 단계를 추가하지 않는 한 잠금장치와 경보 제어판은 노출하지 마세요. 노출하지 않았다고 접근할 수 없는 것은 아닙니다. "Home Assistant" 도구 세트는 노출하지 않은 엔티티에도 접근할 수 있으므로 관리자용 별도 비서에서만 사용하세요.',
          '"Prefer handling commands locally"는 기본적으로 켜져 있습니다. 내장 에이전트가 모든 명령을 먼저 시도하고, 인식하지 못한 명령만 LLM으로 넘어가며, 문장 트리거는 항상 가장 먼저 실행됩니다. 내장 에이전트가 처리한 명령은 모델이 틀리게 추측할 기회를 줄입니다(PromptQuorum의 해석).',
          'AI 도구를 선택하면 대화 품질이 떨어지는 소형 모델도 있습니다. Ollama 문서는 도구 세트를 모두 해제한 대화 전용 에이전트를 하나 더 추가하라고 제안하며, 새 Ollama 대화 에이전트는 도구 세트가 선택되지 않은 상태로 시작합니다.',
        ],
      },
      currentState: {
        id: 'current-state',
        title: '가정된 상태가 아닌 현재 상태 전달하기',
        content:
          '**센서 상태에 의존하는 자동화는 이전 대화 턴에 대한 모델의 기억이나 일반적인 상태에 대한 가정에 의존하는 대신, 실행 시점에 실제 현재 값을 조회해야 합니다.**',
        items: [
          '"창문이 열려 있는가" 또는 "조명이 이미 켜져 있는가"가 결정에 중요한 자동화의 경우, 모델이 대화 전반에 걸쳐 이를 정확히 추적했을 것이라고 신뢰하는 대신, 자동화 로직의 일부로서 해당 상태를 직접 가져오세요.',
          '이는 프롬프트 취약성 감소에 대한 일반 원칙(관련 클러스터 간 가이드 참조)을 센서 기반 스마트홈 상태에 특화하여 적용한 것입니다.',
          '동작하기 전에 여러 센서 값을 결합하는 것(센서 퓨전) 또한 단일 센서의 오독이 결정에 반영되는 것을 줄일 수 있습니다 — 스마트홈 가이드의 센서 퓨전 부분을 참조하세요.',
          'Home Assistant의 "Device control" 도구 세트에는 노출된 엔티티의 현재 상태를 돌려주는 라이브 컨텍스트 도구(homeassistant__GetLiveContext)가 있습니다. Home Assistant 2026.9부터 도구 이름 앞에 통합의 도메인이 접두사로 붙으므로, 도구 이름을 적어 둔 사용자 지정 프롬프트는 갱신해야 합니다(2026.9 릴리스 노트).',
          'Home Assistant 2026.12부터 Assist는 영역을 인식합니다. 침실의 음성 위성에 "불 켜 줘"라고 하면 먼저 침실의 조명을 찾습니다(2026.12 릴리스 노트).',
        ],
      },
      testing: {
        id: 'testing',
        title: '테스트 및 오류 발견',
        content:
          '**다른 자동화 로직을 테스트하는 것과 마찬가지로, 감독 없이 실행되도록 신뢰하기 전에 이름이 변경된 엔티티, 일시적으로 오프라인인 기기, 모호한 명령 같은 엣지 케이스에 대해 자동화를 테스트하세요.**',
        items: [
          '최근 이름이 변경되었거나 삭제된 엔티티를 참조하는 명령을 의도적으로 테스트하여, 자동화가 이름이 비슷한 기기를 추측하는 대신 안전하게 실패하는지(명확히 확인을 요청하거나 아무 동작도 하지 않는지) 확인하세요.',
          '초기 시험 기간 동안 자동화가 트리거한 동작을 기록해 두어, 모델이 실제로 한 일과 의도했던 일을 비교할 수 있도록 하고, 소리 없는 오작동이 일상화되기 전에 발견하세요.',
          '새로운 LLM 기반 자동화는 위험도가 낮은 기기(조명)부터 시작한 후, 잘못된 동작이 더 큰 결과를 초래하는 위험도가 높은 기기(잠금장치, 보안 시스템)로 패턴을 확장하세요.',
          'Home Assistant의 비서별 디버그 보기(Settings > Voice assistants, 점 세 개 메뉴, Debug)에서 들은 내용, 이해된 방식, 대상이 된 엔티티, 응답을 확인할 수 있습니다. 문장 파서(sentence parser)는 내장 에이전트만 테스트하고 명령을 실행하지 않습니다. "Run text pipeline"은 선택한 비서와 그 LLM 에이전트를 테스트하고 명령을 실제로 실행하므로, 먼저 해가 없는 기기로 시험하세요(문제 해결 문서).',
        ],
      },
      evidence: {
        id: 'evidence',
        title: '공개된 근거가 보여 주는 것과 보여 주지 않는 것',
        content:
          '**스마트홈 환각에 관한 공개 근거는 제한적이며 제3자의 것입니다. 아래 수치는 커뮤니티 벤치마크와 연구 프리프린트에서 나온 것으로 PromptQuorum의 테스트가 아니며, 그대로 여러분의 집에 적용된다고 볼 수 없습니다.**',
        items: [
          '커뮤니티 프로젝트 Home LLM Leaderboard는 각 모델을 소형 주택 세트(엔티티·기기·영역이 훨씬 적은 196개 과제)와 전체 세트(합성 주택의 460개 과제)로 나누어 보고합니다. Qwen3 4B instruct는 소형 주택 세트에서 86.7%, 전체 세트에서 71.7%를, Qwen3.5 4B는 88.3%와 81.1%를 기록했습니다. 점수는 모델, 날짜, Home Assistant 버전, 하드웨어에 따라 달라집니다(2026년 12월 22일에 읽은 내용).',
          '연구 프리프린트(arXiv 2603.16207, 2026년 3월 17일 제출)는 LLM이 만든 명령을 그대로 실행하면 존재하지 않는 기기를 제어하려는 것과 같은 엔티티 환각이 자주 생긴다고 밝힙니다. 이 논문은 2단계 점검을 제안합니다. 먼저 집의 현재 상태에 비추어 무효한 지시를 걸러내고, 실행 전에 방·기기·기능을 결정론적으로 검증합니다. 저자들은 HomeBench와 SAGE 벤치마크에서 자체 실험으로 정확히 일치 58.56%, 무효 지시 거부 87.04%를 보고합니다. 이는 연구용 프레임워크이며 Home Assistant의 기능이 아닙니다.',
          'PromptQuorum의 해석: 소형 주택 세트는 작은 모델을 위한 단순화된 변형이므로 차이가 엔티티 수에만 달린 것은 아니며, 표의 두 모델은 서로 다른 버전 표기(2026.1.1과 2026.2.3)를 가집니다. 어느 쪽도 여러분의 환경에서의 결과를 증명하지는 않습니다. 직접 명령으로 테스트하세요.',
        ],
      },
      generalTechniques: {
        id: 'general-techniques',
        title: 'LLM 환각 줄이기: 핵심 목록',
        content:
          '**LLM 환각을 줄이는 일반 기법 — 실제 데이터에 근거시키기, 출력 제약하기, 실행 전 검증하기, 안전하게 실패하기 — 은 모두 Home Assistant 스마트홈에서 직접 적용할 수 있습니다.**',
        items: [
          '실제 데이터에 근거시키기: 스마트홈 버전의 검색은 모델이 학습에서 기억한 내용에 의존하지 않고, 현재 엔티티 목록과 상태를 모델의 컨텍스트에 전달하는 것입니다.',
          '출력 제약하기: 도구(함수) 호출을 사용해 모델이 존재하는 엔티티와 서비스에 대한 호출만 반환하도록 하세요. 스크립트가 다시 해석해야 하는 자유 형식 텍스트는 피합니다.',
          '노출 범위 줄이기: 제어하려는 엔티티만 노출하세요. "Device control" 도구 세트는 노출된 엔티티에만 접근하며, Home Assistant의 모범 사례 페이지는 필요한 최소한만 노출하라고 권합니다. 노출된 엔티티가 많을수록 컨텍스트가 커지고 LLM 에이전트의 요청당 비용도 높아지기 때문입니다.',
          '도구를 호출할 수 있는 모델 고르기: Home Assistant의 Ollama 문서에 따르면 도구를 지원하는 모델만 집을 제어할 수 있으며, 작은 모델은 큰 모델보다 실수할 가능성이 더 높습니다.',
          '검증하고 안전하게 실패하기: 실행 전에 대상 엔티티의 상태를 확인하고 실행 후 다시 읽어 보며, 일치 여부가 불확실하면 확인을 요청하거나 아무것도 하지 마세요.',
          '영향이 큰 기기에는 사람이 개입하게 하기: KDnuggets의 2026년 3월 개요 같은 운영 환경 LLM 일반 지침은 확신이 낮은 답변을 사람에게 넘기는 방식을 언급합니다. PromptQuorum의 해석: 스마트홈에서는 잠금장치, 경보, 차고 문이 동작하기 전에 확인 단계를 두는 것에 해당합니다.',
          '시간에 걸쳐 모니터링하기: 모델 변경, 이름이 바뀐 엔티티, 새 기기가 동작을 바꾸므로 디버그 보기와 자동화 로그를 주기적으로 확인하세요(일반적인 모니터링 지침, 같은 KDnuggets 개요).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '이는 일반적인 AI 환각 조언과 어떻게 다른가요?', a: '일반적인 환각 감소 조언(AI 환각 가이드 참조)은 개방형 텍스트 생성에서 지어낸 사실을 다룹니다. 이 글은 LLM이 명령을 기기 동작에 매핑할 때 발생하는 함수 호출 특유의 실패 모드를 다룹니다.' },
          { q: '이 맥락에서 작은 모델은 환각을 더 일으키나요, 덜 일으키나요?', a: '크기만이 아니라 범위에 달려 있습니다. 노출 엔티티를 소수로 제한한 작은 모델은 간단한 명령을 처리할 수 있지만, Home Assistant의 Ollama 문서는 작은 모델이 큰 모델보다 실수할 가능성이 더 높고 도구를 지원하는 모델만 집을 제어할 수 있다고 설명합니다. 먼저 엔티티 목록을 좁힌 뒤 직접 쓰는 명령으로 모델을 테스트하세요 — 소형 언어 모델 가이드를 참고하세요.' },
          { q: '잘못된 기기 작동을 완전히 없앨 수 있나요?', a: '완전히는 아닙니다. 함수 호출 스키마를 실제 현재 엔티티 목록으로 제약하고, 구별되는 엔티티 이름을 쓰고, 엣지 케이스를 테스트하면 잘못된 기기 작동이 줄어들 것으로 보이지만, PromptQuorum이 읽은 출처 중에는 얼마나 줄어드는지 측정한 것이 없습니다. 보장이 아닌 위험 감소로 받아들이세요.' },
          { q: 'LLM이 잠금장치와 보안 시스템을 제어하도록 해도 될까요?', a: '잠금장치처럼 결과가 큰 기기로 LLM 제어를 확장하기 전에, 위험도가 낮은 기기(조명)부터 시작해 환경에 대한 신뢰를 쌓으세요. Home Assistant 문서에 따르면 잠금장치와 경보 제어판은 자동으로 노출되지 않으며 "Home Assistant" 도구 세트는 모든 엔티티에 접근하고 실행 전에 묻지 않습니다. 잠금장치를 노출한다면 확인 단계를 추가하세요. 노출하지 않았다고 접근할 수 없는 것은 아닙니다. "Home Assistant" 도구 세트는 노출하지 않은 엔티티에도 접근할 수 있으므로 관리자용 별도 비서에서만 사용하세요. 이는 기술적 요구사항이 아닌 위험 관리상의 선택입니다.' },
          { q: 'Home Assistant의 Ollama 통합이 엔티티 그라운딩을 자동으로 처리하나요?', a: '대화 에이전트를 위해 현재 설정에서 사용 가능한 엔티티 목록을 동적으로 생성하며, 이는 여기서 설명한 그라운딩의 상당 부분을 처리합니다 — 설정 세부 사항은 Home Assistant + Ollama 통합 가이드를 참조하세요.' },
          { q: '자동화가 올바른 엔티티를 확신 있게 식별할 수 없을 때 어떻게 해야 하나요?', a: '이름이 비슷한 엔티티를 추측하는 대신 안전하게 실패해야 합니다 — 명확히 확인을 요청하거나 아무 동작도 하지 않아야 합니다. 이는 자동화의 함수 호출 로직을 어떻게 구성할지에 대한 설계 선택입니다.' },
          { q: 'Home Assistant에서 LLM 환각을 줄이려면 어떻게 하나요?', a: '제어하려는 엔티티만 노출하고, 모델이 해당 엔티티에 대한 도구 호출만 하도록 제약하고, 기억에 의존하지 말고 현재 상태를 전달하고, 도구 호출을 지원하는 모델을 쓰고, 경계 사례를 테스트하고, 확신이 없을 때 자동화가 안전하게 실패하도록 하세요. 어느 한 단계가 위험을 없애지는 못하지만, 함께 쓰면 줄일 수 있습니다.' },
          { q: 'Home Assistant에서 LLM에 몇 개의 엔티티를 노출해야 하나요?', a: 'Home Assistant는 정해진 개수를 제시하지 않습니다. Ollama 문서는 작은 모델일수록 실수하기 쉬우니 비서가 사용하길 원하는 엔티티만 노출하라고 하며, 모범 사례 페이지는 필요한 최소한만 노출하라고 권합니다. 실제로 제어하려는 몇 개의 기기부터 시작해 신뢰성을 확인하면서 늘려 가세요. 새 엔티티는 기본적으로 노출되며, 조명, 커버(차고 문과 대문 포함), 냉난방은 자동으로 노출되고, 잠금장치와 경보 제어판은 그렇지 않습니다(2026년 12월 22일에 읽은 내용).' },
          { q: '일상용 음성 비서에는 어떤 Home Assistant 도구 세트를 써야 하나요?', a: 'Home Assistant 문서에 따르면 노출된 엔티티에만 접근하는 "Device control"입니다. "Home Assistant" 세트는 모든 엔티티에 접근하고 실행 전에 묻지 않으므로, 문서는 시스템을 관리하는 별도의 비서에만 쓰라고 권합니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[로컬 LLM으로 더 똑똑한 홈 자동화 구현하기](/ko/smart-home/ai-automations-local-llm) — 이 글이 다듬고 있는 더 넓은 자동화 패턴',
          '[Ollama를 Home Assistant에 연결하기: 로컬 AI 어시스턴트](/ko/smart-home/home-assistant-ollama-integration) — 엔티티 스키마를 생성하는 통합',
          '[스마트홈 제어를 위한 소형 언어 모델](/ko/smart-home/local-small-language-models-smart-home) — 범위가 정해진 모델이 여기서 도움이 되는 이유',
          '[스마트홈의 센서 퓨전](/ko/smart-home/sensor-fusion-smart-home) — 단일 센서 상태 오류 줄이기',
          '[AI 환각 줄이기: 실용 가이드](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 클러스터 간: 일반적인 환각 감소 기법',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        content:
          '**Home Assistant 문서 페이지는 2026년 12월 22일에 읽었고, 나머지 출처도 같은 날 읽었습니다.**',
        items: [
          '[Home Assistant: Ollama 통합](https://www.home-assistant.io/integrations/ollama/)',
          '[Home Assistant: AI 도구(LLM)](https://www.home-assistant.io/integrations/llm/)',
          '[Home Assistant: 음성 비서에 기기 노출하기](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)',
          '[Home Assistant: 음성 제어 모범 사례](https://www.home-assistant.io/voice_control/best_practices/)',
          '[Home Assistant: AI 대화 에이전트와 로컬 명령 처리](https://www.home-assistant.io/voice_control/assist_create_open_ai_personality/)',
          '[Home Assistant: Assist 문제 해결과 디버그 보기](https://www.home-assistant.io/voice_control/troubleshooting/)',
          '[Home Assistant 2026.9 릴리스 노트](https://www.home-assistant.io/blog/2026/09/02/release-20269/)',
          '[Home Assistant 2026.12 릴리스 노트](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Home LLM Leaderboard (home-assistant-datasets)](https://github.com/allenporter/home-assistant-datasets/blob/main/reports/README.md)',
          '[arXiv 2603.16207: Proactive Rejection and Grounded Execution (프리프린트)](https://arxiv.org/abs/2603.16207)',
          '[KDnuggets: hallucinations in production LLMs (2026년 3월 기사)](https://www.kdnuggets.com/?p=203203)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '홈 자동화에서 LLM 환각을 줄이는 방법 (2026)',
      description: 'Home Assistant에서 LLM 환각을 줄이는 방법: AI가 잘못된 기기를 작동시키거나 엔티티를 지어내는 이유와, 도움이 될 수 있는 그라운딩 대책.',
      url: 'https://www.promptquorum.com/ko/smart-home/reducing-llm-hallucinations-home-automation',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LLM 환각' }, { '@type': 'Thing', name: '함수 호출' }, { '@type': 'Thing', name: '홈 자동화 신뢰성' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '이는 일반적인 AI 환각 조언과 어떻게 다른가요?', acceptedAnswer: { '@type': 'Answer', text: '일반적인 조언은 개방형 텍스트에서 지어낸 사실을 다룹니다. 이 글은 LLM이 명령을 기기 동작에 매핑할 때 발생하는 함수 호출 실패를 다룹니다.' } },
        { '@type': 'Question', name: '잘못된 기기 작동을 완전히 없앨 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '완전히는 아닙니다. 스키마를 실제 엔티티 목록으로 제약하고 엣지 케이스를 테스트하면 오작동이 줄어들 것으로 보이지만, 보장은 없습니다.' } },
        { '@type': 'Question', name: 'LLM이 잠금장치와 보안 시스템을 제어하도록 해도 될까요?', acceptedAnswer: { '@type': 'Answer', text: '조명처럼 위험도가 낮은 기기부터 시작하세요. Home Assistant 문서에 따르면 잠금장치와 경보 제어판은 자동으로 노출되지 않습니다. 잠금장치를 노출한다면 확인 단계를 추가하세요. 노출하지 않았다고 접근할 수 없는 것은 아닙니다. "Home Assistant" 도구 세트는 노출하지 않은 엔티티에도 접근할 수 있으므로 관리자용 별도 비서에서만 사용하세요.' } },
        { '@type': 'Question', name: '자동화가 올바른 엔티티를 확신 있게 식별할 수 없을 때 어떻게 해야 하나요?', acceptedAnswer: { '@type': 'Answer', text: '이름이 비슷한 엔티티를 추측하는 대신 안전하게 실패해야 합니다 — 명확히 확인을 요청하거나 아무 동작도 하지 않아야 합니다.' } },
        { '@type': 'Question', name: 'Home Assistant에서 LLM 환각을 줄이려면 어떻게 하나요?', acceptedAnswer: { '@type': 'Answer', text: '제어하려는 엔티티만 노출하고, 모델이 해당 엔티티에 대한 도구 호출만 하도록 제약하고, 기억에 의존하지 말고 현재 상태를 전달하고, 도구 호출을 지원하는 모델을 쓰고, 경계 사례를 테스트하고, 확신이 없을 때 자동화가 안전하게 실패하도록 하세요. 어느 한 단계가 위험을 없애지는 못하지만, 함께 쓰면 줄일 수 있습니다.' } },
        { '@type': 'Question', name: 'Home Assistant에서 LLM에 몇 개의 엔티티를 노출해야 하나요?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant는 정해진 개수를 제시하지 않습니다. Ollama 문서는 비서가 사용하길 원하는 엔티티만 노출하라고 하며, 모범 사례 페이지는 필요한 최소한만 노출하라고 권합니다. 몇 개의 기기부터 시작해 신뢰성을 확인하면서 늘려 가세요.' } },
        { '@type': 'Question', name: '일상용 음성 비서에는 어떤 Home Assistant 도구 세트를 써야 하나요?', acceptedAnswer: { '@type': 'Answer', text: 'Home Assistant 문서에 따르면 노출된 엔티티에만 접근하는 "Device control"입니다. "Home Assistant" 세트는 모든 엔티티에 접근하고 묻지 않으므로 별도의 관리용 비서에만 쓰세요.' } },
      ],
    },
  },
}
