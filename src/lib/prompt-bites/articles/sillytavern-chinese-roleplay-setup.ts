import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'SillyTavern Chinese Roleplay Setup',
    seoTitle: 'SillyTavern Chinese Roleplay 2026: Qwen3 & Yi-34B',
    metaDescription: 'Best local models for Chinese roleplay in SillyTavern 2026: Qwen3-32B, Yi-34B, ChatGLM. UTF-8 character cards and Ollama API bridge setup.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-en.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    last_full_refresh: '2026-08-27',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-27',
    educationalLevel: 'Intermediate',
    audience: 'Chinese-language users setting up SillyTavern with local LLMs for roleplay',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (about 20 GB) is the largest dense Qwen3 model and a strong local option for Chinese roleplay; compare model cards and test it on your own character cards. Yi-34B is often picked for character voice. For users with 8 GB VRAM, Qwen3 8B is the practical choice; speed varies by hardware.',
        bullets: [
          'Qwen3-32B Q4_K_M: about 20 GB, the largest dense Qwen3 — for high-memory GPUs or Macs',
          'Yi-34B Q4_K_M: 21 GB RAM, often picked for character voice',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — best for 8 GB VRAM cards',
          'ChatGLM3-6B: 4.5 GB VRAM, the smallest option here; test character consistency on your own cards',
        ],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (ca. 20 GB) ist das größte dichte Qwen3-Modell und eine starke lokale Option für chinesisches Rollenspiel; vergleichen Sie die Model Cards und testen Sie es mit Ihren eigenen Charakterkarten. Yi-34B glänzt bei emotionaler Charaktertiefe. Mit 8 GB VRAM ist Qwen3 8B die praktische Wahl; die Geschwindigkeit hängt von der Hardware ab.',
        bullets: [
          'Qwen3-32B Q4_K_M: ca. 20 GB, größtes dichtes Qwen3 — für Grafikkarten oder Macs mit viel Speicher',
          'Yi-34B Q4_K_M: 21 GB RAM, exzellente Charakterstimme und emotionale Tiefe',
          'Qwen3 8B Q4_K_M: 5,5 GB VRAM — ideal für 8-GB-Grafikkarten',
          'ChatGLM3-6B: 4,5 GB VRAM, hier das kleinste Modell; Charakterkonsistenz mit eigenen Karten testen',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: "Qwen3-32B Q4_K_M (environ 20 Go) est le plus grand modèle dense de Qwen3 et une solide option locale pour le jeu de rôle en chinois ; comparez les fiches de modèle et testez-le avec vos propres cartes de personnage. Yi-34B est souvent choisi pour la voix des personnages. Avec 8 Go de VRAM, Qwen3 8B est le choix pratique ; la vitesse varie selon le matériel.",
        bullets: [
          'Qwen3-32B Q4_K_M : environ 20 Go, plus grand modèle dense de Qwen3 — pour GPU ou Mac à grande mémoire',
          'Yi-34B Q4_K_M : 21 Go RAM, souvent choisi pour la voix des personnages',
          'Qwen3 8B Q4_K_M : 5,5 Go VRAM — idéal pour les cartes 8 Go',
          'ChatGLM3-6B : 4,5 Go VRAM, la plus petite option ici ; testez la cohérence des personnages avec vos cartes',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_M（約20GB）はQwen3で最大の密（Dense）モデルで、中国語ロールプレイに有力なローカルの選択肢です。モデルカードを比較し、自分のキャラクターカードで試してください。Yi-34Bはキャラクターの声を重視して選ばれることが多いモデルです。8GB VRAMならQwen3 8Bが実用的な選択肢です。速度はハードウェアによって異なります。',
        bullets: [
          'Qwen3-32B Q4_K_M: RAM 約20GB、Qwen3で最大の密モデル',
          'Yi-34B Q4_K_M: RAM 21GB、キャラクターの声を重視する場合によく選ばれる',
          'Qwen3 8B Q4_K_M: VRAM 5.5GB — 8GB GPUに最適',
          'ChatGLM3-6B: VRAM 4.5GB、ここで最も小型。キャラクターの一貫性は自分のカードで確認',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M（约 20 GB）是 Qwen3 中最大的稠密模型，是中文角色扮演的有力本地选择；建议对比模型卡片，并用自己的角色卡实测。Yi-34B 常因角色声音而被选用。8GB 显存用户推荐 Qwen3 8B，速度因硬件而异。',
        bullets: [
          'Qwen3-32B Q4_K_M：约 20 GB，Qwen3 中最大的稠密模型——适合大显存显卡或 Mac',
          'Yi-34B Q4_K_M：21 GB 内存，常因角色声音而被选用',
          'Qwen3 8B Q4_K_M：5.5 GB 显存——8GB 显卡首选',
          'ChatGLM3-6B：4.5 GB 显存，这里体量最小；请用自己的角色卡测试一致性',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 min read',
    intro: 'Running SillyTavern with a Chinese-language local model requires three things: a model trained natively on Chinese text, correct UTF-8 encoding in your character cards, and an API bridge from SillyTavern to Ollama or llama.cpp. This guide covers the best models for each VRAM tier, character card setup in Chinese, and the connection settings that actually work.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M (about 20 GB) is a strong local option for Chinese roleplay. For 8 GB VRAM, use Qwen3 8B. Always set character cards to UTF-8 and connect SillyTavern to Ollama at http://127.0.0.1:11434.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M (about 20 GB) is a strong local option for Chinese roleplay; for 8 GB VRAM, Qwen3 8B is the practical choice; speed varies by hardware.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern is a chat UI for roleplay. Ollama runs the AI model on your machine. To do Chinese roleplay locally: (1) pull a Chinese-trained model via Ollama, (2) point SillyTavern at Ollama\'s API, (3) write character cards in Chinese with UTF-8 encoding.',
      },
    ],
    toc: [
      { label: 'Model Comparison by VRAM', anchor: 'model-comparison' },
      { label: 'Connecting SillyTavern to Ollama', anchor: 'connection-setup' },
      { label: 'Character Card Setup in Chinese', anchor: 'character-cards' },
      { label: 'Encoding Settings', anchor: 'encoding-settings' },
      { label: 'Prompt Template for Chinese', anchor: 'prompt-template' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: largest dense Qwen3, about 20 GB',
          'Yi-34B Q4_K_M: popular for character voice, 21 GB RAM',
          'Qwen3 8B Q4_K_M: best for 8 GB VRAM',
          'SillyTavern → API type: OpenAI-compatible → URL: http://127.0.0.1:11434/v1',
          'Character cards: paste Chinese text directly, save as UTF-8',
          'System prompt: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'Which Qwen or Chinese Model to Use for Roleplay',
        content: [
          'Four models cover the main hardware tiers. Qwen3-32B is the largest dense Qwen3 model and needs about 20 GB at Q4_K_M (a high-memory GPU or a Mac with enough unified memory); its Chinese prose quality is not rated here, so compare model cards and test it yourself. Yi-34B is the runner-up for users who prioritise character voice and emotional range over raw fluency. Qwen3 8B is the practical choice for anyone with a standard gaming GPU.',
        ],
        columns: ['Model', 'VRAM / RAM', 'Best For'],
        rows: [
          { 'Model': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', 'Best For': 'Largest dense Qwen3' },
          { 'Model': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', 'Best For': 'Emotional depth, character voice' },
          { 'Model': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9.5 GB VRAM', 'Best For': 'Balance of quality + speed' },
          { 'Model': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5.5 GB VRAM', 'Best For': 'RTX 3060, 8 GB VRAM cards' },
          { 'Model': 'ChatGLM3-6B', 'VRAM / RAM': '4.5 GB VRAM', 'Best For': 'Smallest, limited context (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-en.webp',
        imageCaption: 'Best Models for Chinese Roleplay -- Hardware tier and use case',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'Connect SillyTavern to Ollama in 5 Steps',
        content: [
          'SillyTavern communicates with Ollama through an OpenAI-compatible API endpoint. No plugin needed — Ollama exposes this natively at port 11434.',
        ],
        items: [
          '1. Pull the model: run `ollama pull qwen3:8b` (or `qwen3:32b`, `yi:34b`) in your terminal',
          '2. Open SillyTavern → API Connections → select **OpenAI-compatible**',
          '3. Set Custom API URL to: `http://127.0.0.1:11434/v1`',
          '4. Set API Key to any non-empty string (e.g., `ollama`) — Ollama ignores the key',
          '5. Click Connect → select your model from the dropdown',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'Writing Character Cards in Chinese',
        content: [
          'SillyTavern character cards (persona descriptions, greeting messages, and example dialogue) fully support Chinese text. Write directly in Simplified Chinese — no special encoding steps needed as long as your system locale is UTF-8.',
          'A minimal Chinese character card structure:',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: 'Encoding Settings to Prevent Garbled Chinese',
        content: [
          'Garbled Chinese output (乱码) is almost always caused by one of three issues: wrong system prompt language instruction, model not trained on Chinese, or a terminal/editor not set to UTF-8.',
        ],
        items: [
          '**SillyTavern config:** No special setting needed — the app uses UTF-8 internally. If you export/import character cards as JSON, verify your editor saves as UTF-8 (not ANSI or GB2312).',
          '**Windows terminal:** Run `chcp 65001` before starting Ollama to force UTF-8 code page.',
          '**Ollama model file:** If using a custom Modelfile, set `PARAMETER stop ""` — Chinese punctuation like 。！？ can trigger premature stop tokens on some base models.',
          '**llama.cpp backend:** Add `--log-disable` flag — the default log output can break Unicode in some Windows terminals.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-en.webp',
        imageCaption: 'Fixing Garbled Chinese Output -- Common causes and fixes',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'System Prompt Template for Chinese Roleplay',
        content: [
          'Place this in SillyTavern\'s system prompt field (API → Instruction Template). Adjust the character name and tone as needed.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Qwen3 8B handle long roleplay sessions in Chinese?',
            a: 'Yes. Qwen3 8B supports long context natively, but the default context window in Ollama is much smaller and must be raised (see the Ollama documentation). For long sessions with world-lore or extensive dialogue history, raise it in Ollama itself (a Modelfile with <code>PARAMETER num_ctx</code>), because the OpenAI-compatible endpoint cannot set it from SillyTavern, and use Qwen3-14B or higher for better coherence across 10K+ tokens.',
          },
          {
            q: 'Does SillyTavern support Chinese character names and descriptions?',
            a: 'Yes. SillyTavern keeps character data as UTF-8 text, usually embedded in a PNG card, and can also import and export JSON. You can write names, descriptions, greeting messages, and example dialogue entirely in Chinese. The UI renders Chinese characters correctly without any plugin.',
          },
          {
            q: 'Is Yi-34B better than Qwen3-14B for Chinese roleplay?',
            a: 'There is no established winner. Yi-34B is often picked for character voice, but it is older and needs more memory. Qwen3-14B needs less memory and is generally faster. Test both with your own character cards.',
          },
          {
            q: 'Why is the model outputting mixed Chinese and English?',
            a: 'The system prompt is missing a language instruction. Add 始终用简体中文回复，不要使用英文。 to the system prompt in SillyTavern\'s instruction template. Also ensure you are using a model with strong Chinese training (Qwen3, Yi, ChatGLM) rather than Llama or Mistral, which default to English.',
          },
          {
            q: 'Can I use traditional Chinese instead of simplified?',
            a: 'Yes. Replace 简体中文 with 繁體中文 in the system prompt. Qwen3 handles traditional Chinese well. For Yi-34B and ChatGLM3, test traditional-character output on your own cards before relying on it.',
          },
          {
            q: 'Does this work on a Mac?',
            a: 'Yes. Ollama on Apple Silicon runs Qwen3 8B and 14B via Metal. Qwen3-32B Q4_K_M needs about 20 GB for the weights plus headroom for context, so a Mac with 32 GB or more unified memory is a practical starting point. Use <code>ollama pull qwen3:32b</code> and connect SillyTavern the same way.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SillyTavern Chinese Roleplay Setup 2026',
      description: 'Best models for Chinese roleplay in SillyTavern: Qwen3-32B for high-memory setups, Yi-34B for character depth, ChatGLM for speed. Character card encoding, API bridge to Ollama.',
      url: 'https://www.promptquorum.com/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'Chinese Language LLM' },
        { '@type': 'Thing', name: 'Local LLM Roleplay' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can Qwen3 8B handle long roleplay sessions in Chinese?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. Qwen3 8B supports long context natively, but the default context window in Ollama is much smaller and must be raised (see the Ollama documentation). For long sessions, raise it in Ollama itself (a Modelfile with PARAMETER num_ctx), because the OpenAI-compatible endpoint cannot set it from SillyTavern, and use Qwen3-14B or higher for better coherence across 10K+ tokens.' },
        },
        {
          '@type': 'Question',
          name: 'Does SillyTavern support Chinese character names and descriptions?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. SillyTavern keeps character data as UTF-8 text, usually embedded in a PNG card, and can also import and export JSON. You can write names, descriptions, and dialogue entirely in Chinese. The UI renders Chinese characters correctly without any plugin.' },
        },
        {
          '@type': 'Question',
          name: 'Why is the model outputting mixed Chinese and English?',
          acceptedAnswer: { '@type': 'Answer', text: 'Add 始终用简体中文回复，不要使用英文 to the system prompt. Also ensure you are using a Chinese-trained model (Qwen3, Yi, ChatGLM) rather than Llama or Mistral, which default to English.' },
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'SillyTavern Chinesisches Rollenspiel Einrichten',
    seoTitle: 'SillyTavern Chinesisch Rollenspiel 2026: Qwen3 & Yi-34B',
    metaDescription: 'Beste Modelle für chinesisches Rollenspiel in SillyTavern 2026: Qwen3-32B, Yi-34B, ChatGLM. Charakterkarten-UTF-8 und Ollama-API-Verbindung.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-de.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Chinesischsprachige Nutzer, die SillyTavern mit lokalen LLMs für Rollenspiele einrichten',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (about 20 GB) is the largest dense Qwen3 model and a strong local option for Chinese roleplay; compare model cards and test it on your own character cards. Yi-34B is often picked for character voice. For users with 8 GB VRAM, Qwen3 8B is the practical choice; speed varies by hardware.',
        bullets: [
          'Qwen3-32B Q4_K_M: about 20 GB, the largest dense Qwen3 — for high-memory GPUs or Macs',
          'Yi-34B Q4_K_M: 21 GB RAM, often picked for character voice',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — best for 8 GB VRAM cards',
          'ChatGLM3-6B: 4.5 GB VRAM, the smallest option here; test character consistency on your own cards',
        ],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (ca. 20 GB) ist das größte dichte Qwen3-Modell und eine starke lokale Option für chinesisches Rollenspiel; vergleichen Sie die Model Cards und testen Sie es mit Ihren eigenen Charakterkarten. Yi-34B glänzt bei emotionaler Charaktertiefe. Mit 8 GB VRAM ist Qwen3 8B die praktische Wahl; die Geschwindigkeit hängt von der Hardware ab.',
        bullets: [
          'Qwen3-32B Q4_K_M: ca. 20 GB, größtes dichtes Qwen3 — für Grafikkarten oder Macs mit viel Speicher',
          'Yi-34B Q4_K_M: 21 GB RAM, exzellente Charakterstimme und emotionale Tiefe',
          'Qwen3 8B Q4_K_M: 5,5 GB VRAM — ideal für 8-GB-Grafikkarten',
          'ChatGLM3-6B: 4,5 GB VRAM, hier das kleinste Modell; Charakterkonsistenz mit eigenen Karten testen',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: "Qwen3-32B Q4_K_M (environ 20 Go) est le plus grand modèle dense de Qwen3 et une solide option locale pour le jeu de rôle en chinois ; comparez les fiches de modèle et testez-le avec vos propres cartes de personnage. Yi-34B est souvent choisi pour la voix des personnages. Avec 8 Go de VRAM, Qwen3 8B est le choix pratique ; la vitesse varie selon le matériel.",
        bullets: [
          'Qwen3-32B Q4_K_M : environ 20 Go, plus grand modèle dense de Qwen3 — pour GPU ou Mac à grande mémoire',
          'Yi-34B Q4_K_M : 21 Go RAM, souvent choisi pour la voix des personnages',
          'Qwen3 8B Q4_K_M : 5,5 Go VRAM — idéal pour les cartes 8 Go',
          'ChatGLM3-6B : 4,5 Go VRAM, la plus petite option ici ; testez la cohérence des personnages avec vos cartes',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_M（約20GB）はQwen3で最大の密（Dense）モデルで、中国語ロールプレイに有力なローカルの選択肢です。モデルカードを比較し、自分のキャラクターカードで試してください。Yi-34Bはキャラクターの声を重視して選ばれることが多いモデルです。8GB VRAMならQwen3 8Bが実用的な選択肢です。速度はハードウェアによって異なります。',
        bullets: [
          'Qwen3-32B Q4_K_M: RAM 約20GB、Qwen3で最大の密モデル',
          'Yi-34B Q4_K_M: RAM 21GB、キャラクターの声を重視する場合によく選ばれる',
          'Qwen3 8B Q4_K_M: VRAM 5.5GB — 8GB GPUに最適',
          'ChatGLM3-6B: VRAM 4.5GB、ここで最も小型。キャラクターの一貫性は自分のカードで確認',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M（约 20 GB）是 Qwen3 中最大的稠密模型，是中文角色扮演的有力本地选择；建议对比模型卡片，并用自己的角色卡实测。Yi-34B 常因角色声音而被选用。8GB 显存用户推荐 Qwen3 8B，速度因硬件而异。',
        bullets: [
          'Qwen3-32B Q4_K_M：约 20 GB，Qwen3 中最大的稠密模型——适合大显存显卡或 Mac',
          'Yi-34B Q4_K_M：21 GB 内存，常因角色声音而被选用',
          'Qwen3 8B Q4_K_M：5.5 GB 显存——8GB 显卡首选',
          'ChatGLM3-6B：4.5 GB 显存，这里体量最小；请用自己的角色卡测试一致性',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 Min. Lesezeit',
    intro: 'SillyTavern mit einem chinesischsprachigen lokalen Modell zu betreiben erfordert drei Dinge: ein nativ auf Chinesisch trainiertes Modell, korrekte UTF-8-Kodierung in den Charakterkarten und eine API-Bridge von SillyTavern zu Ollama oder llama.cpp. Dieser Leitfaden behandelt die besten Modelle für jede VRAM-Stufe, die Einrichtung von Charakterkarten auf Chinesisch und die Verbindungseinstellungen.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M (ca. 20 GB) ist eine starke lokale Option für chinesisches Rollenspiel. Für 8 GB VRAM verwenden Sie Qwen3 8B. Setzen Sie Charakterkarten immer auf UTF-8 und verbinden Sie SillyTavern mit Ollama unter http://127.0.0.1:11434.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M (ca. 20 GB) ist eine starke lokale Option für chinesisches Rollenspiel; für 8 GB VRAM ist Qwen3 8B die praktische Wahl; die Geschwindigkeit hängt von der Hardware ab.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern ist eine Chat-Oberfläche für Rollenspiele. Ollama führt das KI-Modell auf Ihrem Rechner aus. Für chinesisches Rollenspiel lokal: (1) Ein chinesisch trainiertes Modell über Ollama herunterladen, (2) SillyTavern auf die Ollama-API zeigen lassen, (3) Charakterkarten auf Chinesisch in UTF-8 verfassen.',
      },
    ],
    toc: [
      { label: 'Modellvergleich nach VRAM', anchor: 'model-comparison' },
      { label: 'SillyTavern mit Ollama verbinden', anchor: 'connection-setup' },
      { label: 'Charakterkarten auf Chinesisch', anchor: 'character-cards' },
      { label: 'Kodierungseinstellungen', anchor: 'encoding-settings' },
      { label: 'Prompt-Vorlage für Chinesisch', anchor: 'prompt-template' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: größtes dichtes Qwen3, ca. 20 GB',
          'Yi-34B Q4_K_M: beliebt für Charakterstimmen, 21 GB RAM',
          'Qwen3 8B Q4_K_M: beste Wahl für 8 GB VRAM',
          'SillyTavern → API-Typ: OpenAI-kompatibel → URL: http://127.0.0.1:11434/v1',
          'Charakterkarten: Chinesischen Text direkt einfügen, als UTF-8 speichern',
          'Systemprompt: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'Welches Qwen- oder chinesisches Modell für Rollenspiele verwenden',
        content: [
          'Vier Modelle decken die wichtigsten Hardware-Stufen ab. Qwen3-32B ist das größte dichte Qwen3-Modell und benötigt bei Q4_K_M etwa 20 GB (Grafikkarte oder Mac mit ausreichend Unified Memory); die chinesische Prosaqualität wird hier nicht bewertet, vergleichen Sie daher die Model Cards und testen Sie selbst. Yi-34B ist die zweite Wahl für Nutzer, die Charakterstimme und emotionale Tiefe priorisieren. Qwen3 8B ist die praktische Wahl für Standard-Gaming-GPUs.',
        ],
        columns: ['Modell', 'VRAM / RAM', 'Ideal für'],
        rows: [
          { 'Modell': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', 'Ideal für': 'Größtes dichtes Qwen3' },
          { 'Modell': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', 'Ideal für': 'Emotionale Tiefe, Charakterstimme' },
          { 'Modell': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9,5 GB VRAM', 'Ideal für': 'Balance aus Qualität und Geschwindigkeit' },
          { 'Modell': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5,5 GB VRAM', 'Ideal für': 'RTX 3060, 8-GB-VRAM-Karten' },
          { 'Modell': 'ChatGLM3-6B', 'VRAM / RAM': '4,5 GB VRAM', 'Ideal für': 'Kleinstes Modell, begrenzter Kontext (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-de.webp',
        imageCaption: 'Beste Modelle für Chinesisches Rollenspiel -- Hardware-Stufe und Anwendungsfall',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'SillyTavern mit Ollama in 5 Schritten verbinden',
        content: [
          'SillyTavern kommuniziert mit Ollama über einen OpenAI-kompatiblen API-Endpunkt. Kein Plugin erforderlich — Ollama stellt diesen nativ auf Port 11434 bereit.',
        ],
        items: [
          '1. Modell herunterladen: `ollama pull qwen3:8b` (oder `qwen3:32b`, `yi:34b`) im Terminal ausführen',
          '2. SillyTavern öffnen → API-Verbindungen → **OpenAI-kompatibel** auswählen',
          '3. Benutzerdefinierte API-URL setzen auf: `http://127.0.0.1:11434/v1`',
          '4. API-Schlüssel auf einen beliebigen nicht leeren String setzen (z.B. `ollama`) — Ollama ignoriert den Schlüssel',
          '5. Verbinden klicken → Modell aus der Dropdown-Liste auswählen',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'Charakterkarten auf Chinesisch erstellen',
        content: [
          'SillyTavern-Charakterkarten (Persona-Beschreibungen, Begrüßungsnachrichten und Beispieldialoge) unterstützen vollständig chinesischen Text. Schreiben Sie direkt auf vereinfachtem Chinesisch — keine besonderen Kodierungsschritte erforderlich, solange Ihr System-Locale auf UTF-8 eingestellt ist.',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: 'Kodierungseinstellungen gegen unlesbares Chinesisch',
        content: [
          'Unlesbares Chinesisch (乱码) hat fast immer eine von drei Ursachen: fehlende Sprachanweisung im Systemprompt, Modell nicht auf Chinesisch trainiert, oder Terminal/Editor nicht auf UTF-8 eingestellt.',
        ],
        items: [
          '**SillyTavern-Konfiguration:** Keine besondere Einstellung erforderlich — die App verwendet intern UTF-8. Beim Export/Import von Charakterkarten als JSON sicherstellen, dass der Editor als UTF-8 (nicht ANSI oder GB2312) speichert.',
          '**Windows-Terminal:** `chcp 65001` ausführen, bevor Ollama gestartet wird, um UTF-8-Codepage zu erzwingen.',
          '**Ollama-Modelldatei:** Bei Verwendung einer benutzerdefinierten Modelfile `PARAMETER stop ""` setzen — chinesische Satzzeichen wie 。！？ können bei einigen Basismodellen vorzeitige Stop-Token auslösen.',
          '**llama.cpp-Backend:** Flag `--log-disable` hinzufügen — die Standard-Log-Ausgabe kann Unicode in manchen Windows-Terminals beschädigen.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-de.webp',
        imageCaption: 'Verstümmelte Chinesische Ausgabe Beheben -- Häufige Ursachen und Lösungen',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'Systemprompt-Vorlage für chinesisches Rollenspiel',
        content: [
          'Dies in das Systemprompt-Feld von SillyTavern (API → Instruction Template) einfügen. Charaktername und Tonalität nach Bedarf anpassen.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Qwen3 8B lange Rollenspiel-Sitzungen auf Chinesisch verarbeiten?',
            a: 'Ja. Qwen3 8B unterstützt von Haus aus langen Kontext, aber das Standard-Kontextfenster in Ollama ist deutlich kleiner und muss erhöht werden (siehe die Ollama-Dokumentation). Für lange Sitzungen das Kontextfenster direkt in Ollama erhöhen (Modelfile mit <code>PARAMETER num_ctx</code>), da der OpenAI-kompatible Endpunkt es nicht von SillyTavern aus setzen kann, und Qwen3-14B oder höher für bessere Kohärenz bei 10K+ Token verwenden.',
          },
          {
            q: 'Unterstützt SillyTavern chinesische Charakternamen und -beschreibungen?',
            a: 'Ja. SillyTavern speichert Charakterdaten als UTF-8-Text, meist eingebettet in eine PNG-Karte, und kann auch JSON importieren und exportieren. Namen, Beschreibungen, Begrüßungsnachrichten und Beispieldialoge können vollständig auf Chinesisch verfasst werden. Die Oberfläche rendert chinesische Zeichen korrekt ohne Plugin.',
          },
          {
            q: 'Warum gibt das Modell gemischtes Chinesisch und Englisch aus?',
            a: 'Das Systemprompt enthält keine Sprachanweisung. 始终用简体中文回复，不要使用英文 zum Systemprompt hinzufügen. Außerdem sicherstellen, dass ein chinesisch trainiertes Modell (Qwen3, Yi, ChatGLM) und nicht Llama oder Mistral verwendet wird, da diese standardmäßig Englisch ausgeben.',
          },
          {
            q: 'Muss ich bei der Nutzung von SillyTavern die DSGVO beachten?',
            a: 'Das hängt von Ihrer Nutzung ab. Rein persönliche oder familiäre Tätigkeiten fallen nicht unter die DSGVO (Art. 2 Abs. 2 Buchst. c). Bei beruflicher Nutzung kann sie gelten, sobald Sie personenbezogene Daten verarbeiten, auch lokal. Prüfen Sie außerdem, ob wirklich alles lokal läuft: Ollama-Cloud-Modelle und externe APIs senden Eingaben an Server. Geben Sie möglichst keine Daten über reale Dritte ein. Dies ist keine Rechtsberatung.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SillyTavern Chinesisches Rollenspiel Einrichten 2026',
      description: 'Beste Modelle für chinesisches Rollenspiel in SillyTavern: Qwen3-32B für Systeme mit viel Speicher, Yi-34B für Charaktertiefe, ChatGLM für Geschwindigkeit. Charakterkarten-Kodierung und Ollama-API-Bridge.',
      url: 'https://www.promptquorum.com/de/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'Chinesisches Sprachmodell' },
        { '@type': 'Thing', name: 'Lokales LLM Rollenspiel' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Kann Qwen3 8B lange Rollenspiel-Sitzungen auf Chinesisch verarbeiten?',
          acceptedAnswer: { '@type': 'Answer', text: 'Ja. Qwen3 8B unterstützt von Haus aus langen Kontext, aber das Standard-Kontextfenster in Ollama ist deutlich kleiner und muss erhöht werden (siehe die Ollama-Dokumentation). Für lange Sitzungen den Kontextfenster erhöhen und Qwen3-14B oder höher für bessere Kohärenz bei 10K+ Token verwenden.' },
        },
        {
          '@type': 'Question',
          name: 'Warum gibt das Modell gemischtes Chinesisch und Englisch aus?',
          acceptedAnswer: { '@type': 'Answer', text: '始终用简体中文回复，不要使用英文 zum Systemprompt hinzufügen. Außerdem sicherstellen, dass Qwen3, Yi oder ChatGLM verwendet wird — Llama und Mistral geben standardmäßig Englisch aus.' },
        },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Configuration SillyTavern pour le jeu de rôle en chinois',
    seoTitle: 'SillyTavern jeu de rôle chinois 2026 : Qwen3 & Yi-34B',
    metaDescription: 'Meilleurs modèles pour le roleplay en chinois sur SillyTavern : Qwen3-32B, Yi-34B, ChatGLM. Encodage UTF-8 des cartes et connexion API Ollama.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-fr.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs chinois configurant SillyTavern avec des LLM locaux pour le jeu de rôle',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (about 20 GB) is the largest dense Qwen3 model and a strong local option for Chinese roleplay; compare model cards and test it on your own character cards. Yi-34B is often picked for character voice. For users with 8 GB VRAM, Qwen3 8B is the practical choice; speed varies by hardware.',
        bullets: [
          'Qwen3-32B Q4_K_M: about 20 GB, the largest dense Qwen3 — for high-memory GPUs or Macs',
          'Yi-34B Q4_K_M: 21 GB RAM, often picked for character voice',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — best for 8 GB VRAM cards',
          'ChatGLM3-6B: 4.5 GB VRAM, the smallest option here; test character consistency on your own cards',
        ],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (ca. 20 GB) ist das größte dichte Qwen3-Modell und eine starke lokale Option für chinesisches Rollenspiel; vergleichen Sie die Model Cards und testen Sie es mit Ihren eigenen Charakterkarten.',
        bullets: [
          'Qwen3-32B Q4_K_M: ca. 20 GB, größtes dichtes Qwen3',
          'Yi-34B Q4_K_M: 21 GB RAM, exzellente Charakterstimme',
          'Qwen3 8B Q4_K_M: 5,5 GB VRAM',
          'ChatGLM3-6B: 4,5 GB VRAM, hier das kleinste Modell',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: "Qwen3-32B Q4_K_M (environ 20 Go) est le plus grand modèle dense de Qwen3 et une solide option locale pour le jeu de rôle en chinois ; comparez les fiches de modèle et testez-le avec vos propres cartes de personnage. Yi-34B est souvent choisi pour la voix des personnages. Avec 8 Go de VRAM, Qwen3 8B est le choix pratique ; la vitesse varie selon le matériel.",
        bullets: [
          'Qwen3-32B Q4_K_M : environ 20 Go, plus grand modèle dense de Qwen3 — pour GPU ou Mac à grande mémoire',
          'Yi-34B Q4_K_M : 21 Go RAM, souvent choisi pour la voix des personnages',
          'Qwen3 8B Q4_K_M : 5,5 Go VRAM — idéal pour les cartes 8 Go',
          'ChatGLM3-6B : 4,5 Go VRAM, la plus petite option ici ; testez la cohérence des personnages avec vos cartes',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_Mは有力な選択肢です。',
        bullets: [
          'Qwen3-32B Q4_K_M: RAM ~20GB',
          'Yi-34B Q4_K_M: RAM 21GB',
          'Qwen3 8B Q4_K_M: VRAM 5.5GB',
          'ChatGLM3-6B: VRAM 4.5GB',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M 是有力的选择。',
        bullets: [
          'Qwen3-32B Q4_K_M：~20 GB 内存',
          'Yi-34B Q4_K_M：21 GB 内存',
          'Qwen3 8B Q4_K_M：5.5 GB 显存',
          'ChatGLM3-6B：4.5 GB 显存',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 min de lecture',
    intro: "Faire fonctionner SillyTavern avec un modèle local en langue chinoise nécessite trois choses : un modèle entraîné nativement sur du texte chinois, un encodage UTF-8 correct dans les cartes de personnage, et un bridge API de SillyTavern vers Ollama ou llama.cpp. Ce guide couvre les meilleurs modèles par niveau de VRAM, la configuration des cartes de personnage en chinois et les paramètres de connexion.",
    leadAnswerBlock: "Qwen3-32B Q4_K_M (environ 20 Go) est une solide option locale pour le jeu de rôle en chinois. Pour 8 Go de VRAM, utilisez Qwen3 8B. Définissez toujours les cartes de personnage en UTF-8 et connectez SillyTavern à Ollama via http://127.0.0.1:11434.",
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M (environ 20 Go) est une solide option locale pour le jeu de rôle en chinois ; pour 8 Go de VRAM, Qwen3 8B est le choix pratique ; la vitesse varie selon le matériel.',
      },
      {
        type: 'plain-terms',
        content: "SillyTavern est une interface de chat pour le jeu de rôle. Ollama exécute le modèle IA sur votre machine. Pour le jeu de rôle en chinois en local : (1) télécharger un modèle entraîné en chinois via Ollama, (2) pointer SillyTavern vers l'API Ollama, (3) rédiger les cartes de personnage en chinois en UTF-8.",
      },
    ],
    toc: [
      { label: 'Comparaison des modèles par VRAM', anchor: 'model-comparison' },
      { label: 'Connexion SillyTavern à Ollama', anchor: 'connection-setup' },
      { label: 'Cartes de personnage en chinois', anchor: 'character-cards' },
      { label: "Paramètres d'encodage", anchor: 'encoding-settings' },
      { label: 'Modèle de prompt pour le chinois', anchor: 'prompt-template' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En résumé',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M : plus grand modèle dense de Qwen3, environ 20 Go',
          'Yi-34B Q4_K_M : meilleure profondeur de personnage, 21 Go RAM',
          'Qwen3 8B Q4_K_M : meilleur pour 8 Go VRAM',
          'SillyTavern → Type API : Compatible OpenAI → URL : http://127.0.0.1:11434/v1',
          'Cartes de personnage : coller le texte chinois directement, enregistrer en UTF-8',
          'Prompt système : 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'Quel modèle Qwen ou chinois utiliser pour le jeu de rôle',
        content: [
          "Quatre modèles couvrent les principaux niveaux matériels. Qwen3-32B est le plus grand modèle dense de Qwen3 et demande environ 20 Go en Q4_K_M (GPU ou Mac avec assez de mémoire unifiée) ; la qualité de sa prose chinoise reste non évaluée ici, comparez donc les fiches de modèle et testez-le vous-même. Yi-34B est le second choix pour les utilisateurs qui privilégient la voix des personnages et la profondeur émotionnelle. Qwen3 8B est le choix pratique pour un GPU de jeu standard.",
        ],
        columns: ['Modèle', 'VRAM / RAM', 'Idéal pour'],
        rows: [
          { 'Modèle': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 Go', 'Idéal pour': 'Plus grand modèle dense de Qwen3' },
          { 'Modèle': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 Go RAM', 'Idéal pour': 'Profondeur émotionnelle, voix de personnage' },
          { 'Modèle': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9,5 Go VRAM', 'Idéal pour': 'Équilibre qualité + vitesse' },
          { 'Modèle': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5,5 Go VRAM', 'Idéal pour': 'RTX 3060, cartes 8 Go VRAM' },
          { 'Modèle': 'ChatGLM3-6B', 'VRAM / RAM': '4,5 Go VRAM', 'Idéal pour': 'Le plus petit, contexte limité (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-fr.webp',
        imageCaption: 'Meilleurs Modèles pour le Roleplay Chinois -- Niveau matériel et cas d\'usage',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'Connecter SillyTavern à Ollama en 5 étapes',
        content: [
          "SillyTavern communique avec Ollama via un endpoint API compatible OpenAI. Aucun plugin nécessaire — Ollama l'expose nativement sur le port 11434.",
        ],
        items: [
          '1. Télécharger le modèle : exécuter `ollama pull qwen3:8b` (ou `qwen3:32b`, `yi:34b`) dans le terminal',
          '2. Ouvrir SillyTavern → Connexions API → sélectionner **Compatible OpenAI**',
          '3. Définir l\'URL API personnalisée sur : `http://127.0.0.1:11434/v1`',
          '4. Définir la clé API sur n\'importe quelle chaîne non vide (ex. `ollama`) — Ollama ignore la clé',
          '5. Cliquer sur Connecter → sélectionner votre modèle dans la liste déroulante',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'Rédiger des cartes de personnage en chinois',
        content: [
          "Les cartes de personnage SillyTavern (descriptions de persona, messages d'accueil et dialogues exemples) supportent pleinement le texte chinois. Rédigez directement en chinois simplifié — aucune étape d'encodage spéciale n'est nécessaire si votre locale système est UTF-8.",
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: "Paramètres d'encodage pour éviter le chinois illisible",
        content: [
          "Le chinois illisible (乱码) est presque toujours causé par l'une de ces trois raisons : instruction de langue manquante dans le prompt système, modèle non entraîné en chinois, ou terminal/éditeur non configuré en UTF-8.",
        ],
        items: [
          "**Configuration SillyTavern :** Aucun paramètre spécial nécessaire — l'application utilise UTF-8 en interne. Lors de l'export/import de cartes de personnage en JSON, vérifier que l'éditeur enregistre en UTF-8 (pas ANSI ou GB2312).",
          '**Terminal Windows :** Exécuter `chcp 65001` avant de démarrer Ollama pour forcer la page de code UTF-8.',
          "**Fichier modèle Ollama :** Si vous utilisez un Modelfile personnalisé, définir `PARAMETER stop \"\"` — la ponctuation chinoise comme 。！？ peut déclencher des tokens d'arrêt prématurés sur certains modèles de base.",
          "**Backend llama.cpp :** Ajouter le flag `--log-disable` — la sortie de log par défaut peut corrompre l'Unicode dans certains terminaux Windows.",
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-fr.webp',
        imageCaption: 'Corriger le Chinois Corrompu -- Causes courantes et corrections',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'Modèle de prompt système pour le jeu de rôle en chinois',
        content: [
          "Placer ceci dans le champ de prompt système de SillyTavern (API → Modèle d'instruction). Adapter le nom du personnage et le ton selon les besoins.",
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qwen3 8B peut-il gérer de longues sessions de jeu de rôle en chinois ?',
            a: "Oui. Qwen3 8B prend en charge nativement un long contexte, mais la fenêtre de contexte par défaut d'Ollama est bien plus petite et doit être augmentée (voir la documentation d'Ollama). Pour les longues sessions, augmentez-la directement dans Ollama (un Modelfile avec `PARAMETER num_ctx`), car le point de terminaison compatible OpenAI ne permet pas de la régler depuis SillyTavern, et utilisez Qwen3-14B ou supérieur pour une meilleure cohérence au-delà de 10K tokens.",
          },
          {
            q: 'Pourquoi le modèle produit-il du chinois et de l\'anglais mélangés ?',
            a: "Ajoutez 始终用简体中文回复，不要使用英文 au prompt système. Assurez-vous également d'utiliser un modèle entraîné en chinois (Qwen3, Yi, ChatGLM) plutôt que Llama ou Mistral, qui produisent de l'anglais par défaut.",
          },
          {
            q: 'Puis-je utiliser le chinois traditionnel au lieu du simplifié ?',
            a: "Oui. Remplacez 简体中文 par 繁體中文 dans le prompt système. Qwen3 gère bien le chinois traditionnel. Pour Yi-34B, testez la sortie en caractères traditionnels avec vos propres cartes avant de vous y fier.",
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Configuration SillyTavern pour le jeu de rôle en chinois 2026',
      description: 'Meilleurs modèles pour le jeu de rôle chinois dans SillyTavern : Qwen3-32B pour les machines à grande mémoire, Yi-34B pour la profondeur des personnages. Encodage des cartes et bridge API Ollama.',
      url: 'https://www.promptquorum.com/fr/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'Modèle de langue chinoise' },
        { '@type': 'Thing', name: 'Jeu de rôle LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Pourquoi le modèle produit-il du chinois et de l\'anglais mélangés ?',
          acceptedAnswer: { '@type': 'Answer', text: "Ajoutez 始终用简体中文回复，不要使用英文 au prompt système. Utilisez Qwen3, Yi ou ChatGLM plutôt que Llama ou Mistral." },
        },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'SillyTavern 中国語ロールプレイ設定ガイド',
    seoTitle: 'SillyTavern 中国語ロールプレイ設定 2026：Qwen3・Yi-34B最適ガイド',
    metaDescription: 'SillyTavernで中国語ロールプレイに最適なローカルモデルを解説します。Qwen3-32Bは大容量メモリ向け、Yi-34Bはキャラクターの声で選ばれることが多く、ChatGLM3-6Bは小型モデルです。キャラクターカードのUTF-8設定とOllama APIブリッジの接続方法も説明します。',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ja.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'ローカルLLMでSillyTavernを使った中国語ロールプレイを設定する中国語ユーザー',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M is a strong local option for Chinese roleplay.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5.5 GB VRAM', 'ChatGLM3-6B: 4.5 GB VRAM'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M ist eine starke lokale Option.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5,5 GB VRAM', 'ChatGLM3-6B: 4,5 GB VRAM'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: 'Qwen3-32B Q4_K_M est une solide option locale.',
        bullets: ['Qwen3-32B Q4_K_M : ~20 Go', 'Yi-34B Q4_K_M : 21 Go RAM', 'Qwen3 8B Q4_K_M : 5,5 Go VRAM', 'ChatGLM3-6B : 4,5 Go VRAM'],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_M（約20GB）はQwen3で最大の密（Dense）モデルで、中国語ロールプレイに有力なローカルの選択肢です。モデルカードを比較し、自分のキャラクターカードで試してください。Yi-34Bはキャラクターの声を重視して選ばれることが多いモデルです。',
        bullets: [
          'Qwen3-32B Q4_K_M: RAM 約20GB、Qwen3で最大の密モデル',
          'Yi-34B Q4_K_M: RAM 21GB、キャラクターの声を重視する場合によく選ばれる',
          'Qwen3 8B Q4_K_M: VRAM 5.5GB — 8GB GPUに最適',
          'ChatGLM3-6B: VRAM 4.5GB、ここで最も小型',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M 是有力的本地选择。',
        bullets: ['Qwen3-32B Q4_K_M：~20 GB 内存', 'Yi-34B Q4_K_M：21 GB 内存', 'Qwen3 8B Q4_K_M：5.5 GB 显存', 'ChatGLM3-6B：4.5 GB 显存'],
        updatedDate: '2026-05',
      },
    },
    readTime: '5分で読める',
    intro: 'SillyTavernを中国語のローカルモデルで動かすには3つのことが必要です：中国語テキストでネイティブに学習されたモデル、キャラクターカードの正しいUTF-8エンコード、SillyTavernからOllamaまたはllama.cppへのAPIブリッジ。このガイドではVRAMレベル別の最適モデル、中国語でのキャラクターカード設定、接続設定を解説します。',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M（約20GB）は中国語ロールプレイに有力なローカルの選択肢です。8GB VRAMにはQwen3 8Bを使用してください。キャラクターカードは常にUTF-8に設定し、SillyTavernをhttp://127.0.0.1:11434でOllamaに接続してください。',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M（約20GB）は中国語ロールプレイに有力なローカルの選択肢です。8GB VRAMにはQwen3 8Bが実用的な選択肢です（速度はハードウェアによって異なります）。',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavernはロールプレイ用のチャットUIです。OllamaはAIモデルをあなたのマシンで動かします。ローカルで中国語ロールプレイをするには：(1) Ollama経由で中国語学習モデルをダウンロード、(2) SillyTavernをOllama APIに向ける、(3) キャラクターカードをUTF-8で中国語で書く。',
      },
    ],
    toc: [
      { label: 'VRAMレベル別モデル比較', anchor: 'model-comparison' },
      { label: 'SillyTavernをOllamaに接続', anchor: 'connection-setup' },
      { label: '中国語でのキャラクターカード設定', anchor: 'character-cards' },
      { label: 'エンコード設定', anchor: 'encoding-settings' },
      { label: '中国語用プロンプトテンプレート', anchor: 'prompt-template' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'まとめ',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M：Qwen3で最大の密モデル、約20GB',
          'Yi-34B Q4_K_M：キャラクターボイスで人気、RAM 21GB',
          'Qwen3 8B Q4_K_M：8GB VRAMに最適',
          'SillyTavern → APIタイプ：OpenAI互換 → URL：http://127.0.0.1:11434/v1',
          'キャラクターカード：中国語テキストを直接貼り付け、UTF-8で保存',
          'システムプロンプト：始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'ロールプレイに使うQwenまたは中国語モデルの選び方',
        content: [
          '4つのモデルが主要なハードウェアレベルをカバーしています。Qwen3-32BはQwen3で最大の密モデルで、Q4_K_Mで約20GB必要です（大容量メモリのGPU、または十分なユニファイドメモリを持つMac）。中国語の文章品質はここでは評価しておらず、モデルカードを比較して自分で試してください。Yi-34Bはキャラクターの声と感情の深さを優先するユーザーに最適です。Qwen3 8Bは標準的なゲーミングGPUの実用的な選択肢です。',
        ],
        columns: ['モデル', 'VRAM / RAM', '最適な用途'],
        rows: [
          { 'モデル': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': 'RAM ~20GB', '最適な用途': 'Qwen3で最大の密モデル' },
          { 'モデル': 'Yi-34B Q4_K_M', 'VRAM / RAM': 'RAM 21GB', '最適な用途': '感情的深度、キャラクターの声' },
          { 'モデル': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': 'VRAM 9.5GB', '最適な用途': '品質と速度のバランス' },
          { 'モデル': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': 'VRAM 5.5GB', '最適な用途': 'RTX 3060、8GB VRAMカード' },
          { 'モデル': 'ChatGLM3-6B', 'VRAM / RAM': 'VRAM 4.5GB', '最適な用途': '最小のモデル、限られたコンテキスト(8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ja.webp',
        imageCaption: '中国語ロールプレイ向けベストモデル -- ハードウェア階層と用途',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'SillyTavernをOllamaに5ステップで接続',
        content: [
          'SillyTavernはOpenAI互換APIエンドポイントを通じてOllamaと通信します。プラグイン不要 — Ollamaはポート11434でこれをネイティブに公開しています。',
        ],
        items: [
          '1. モデルのダウンロード：ターミナルで`ollama pull qwen3:8b`（または`qwen3:32b`、`yi:34b`）を実行',
          '2. SillyTavernを開く → API接続 → **OpenAI互換**を選択',
          '3. カスタムAPI URLを設定：`http://127.0.0.1:11434/v1`',
          '4. APIキーを任意の空でない文字列に設定（例：`ollama`）— Ollamaはキーを無視',
          '5. 接続をクリック → ドロップダウンからモデルを選択',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: '中国語でのキャラクターカード作成',
        content: [
          'SillyTavernのキャラクターカード（ペルソナ説明、挨拶メッセージ、サンプル対話）は中国語テキストを完全にサポートしています。システムロケールがUTF-8に設定されていれば、特別なエンコード手順は不要です。',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: '文字化けを防ぐエンコード設定',
        content: [
          '文字化け（乱码）の原因はほぼ3つのいずれかです：システムプロンプトの言語指示が欠けている、中国語で学習されていないモデル、またはターミナル/エディタがUTF-8に設定されていない。',
        ],
        items: [
          '**SillyTavern設定：** 特別な設定は不要 — アプリは内部でUTF-8を使用。キャラクターカードをJSONでエクスポート/インポートする際は、エディタがUTF-8（ANSIやGB2312ではなく）で保存することを確認。',
          '**Windowsターミナル：** Ollamaを起動する前に`chcp 65001`を実行してUTF-8コードページを強制。',
          '**Ollamaモデルファイル：** カスタムModelfileを使用する場合、`PARAMETER stop ""`を設定 — 。！？などの中国語句読点が一部のベースモデルで早期停止トークンを引き起こす可能性がある。',
          '**llama.cppバックエンド：** `--log-disable`フラグを追加 — デフォルトのログ出力が一部のWindowsターミナルでUnicodeを破損する可能性がある。',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-ja.webp',
        imageCaption: '文字化けした中国語出力の修正 -- よくある原因と対処法',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: '中国語ロールプレイ用システムプロンプトテンプレート',
        content: [
          'これをSillyTavernのシステムプロンプトフィールド（API → インストラクションテンプレート）に配置します。必要に応じてキャラクター名とトーンを調整してください。',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Qwen3 8Bは中国語の長いロールプレイセッションを処理できますか？',
            a: 'はい。Qwen3 8Bはネイティブで長いコンテキストをサポートしていますが、Ollamaのデフォルトのコンテキストウィンドウはずっと小さく、引き上げる必要があります（Ollamaのドキュメントを参照）。長いセッションには、コンテキストウィンドウはOllama側で増やし（<code>PARAMETER num_ctx</code>を指定したModelfile。OpenAI互換エンドポイントではSillyTavernから設定できません）、10K+トークン以上の一貫性向上のためQwen3-14B以上を使用してください。',
          },
          {
            q: 'なぜモデルが中国語と英語が混在した出力をするのですか？',
            a: 'システムプロンプトに言語指示が欠けています。始终用简体中文回复，不要使用英文をシステムプロンプトに追加してください。また、デフォルトで英語を出力するLlamaやMistralではなく、中国語学習モデル（Qwen3、Yi、ChatGLM）を使用していることを確認してください。',
          },
          {
            q: '繁体字中国語は使えますか？',
            a: 'はい。システムプロンプトで简体中文を繁體中文に置き換えてください。Qwen3は繁体字中国語を適切に処理します。Yi-34Bは、実際に使う前に自分のキャラクターカードで繁体字の出力を確認してください。',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SillyTavern 中国語ロールプレイ設定ガイド 2026',
      description: 'SillyTavernで中国語ロールプレイに最適なモデル：Qwen3-32Bは大容量メモリ向け、Yi-34Bはキャラクター深度。キャラクターカードのエンコードとOllama APIブリッジ。',
      url: 'https://www.promptquorum.com/ja/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'ja',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: '中国語言語モデル' },
        { '@type': 'Thing', name: 'ローカルLLMロールプレイ' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'なぜモデルが中国語と英語が混在した出力をするのですか？',
          acceptedAnswer: { '@type': 'Answer', text: '始终用简体中文回复，不要使用英文をシステムプロンプトに追加してください。Qwen3、Yi、またはChatGLMを使用していることも確認してください。' },
        },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'SillyTavern 中文角色扮演配置指南',
    seoTitle: 'SillyTavern 中文角色扮演 2026：Qwen3、Yi-34B最优模型与配置完整指南',
    metaDescription: 'SillyTavern本地中文角色扮演完整配置指南：Qwen3-32B适合大内存设备，Yi-34B常因角色声音被选用，ChatGLM3-6B体量最小（8 GB显存可运行）。角色卡UTF-8中文编码设置与Ollama API桥接步骤详解，助您搭建流畅的中文本地角色扮演环境。',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-zh.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: '使用本地 LLM 在 SillyTavern 进行中文角色扮演的用户',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M is a strong local option.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5.5 GB VRAM', 'ChatGLM3-6B: 4.5 GB VRAM'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M ist eine starke lokale Option.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5,5 GB VRAM', 'ChatGLM3-6B: 4,5 GB VRAM'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: 'Qwen3-32B Q4_K_M est une solide option locale.',
        bullets: ['Qwen3-32B Q4_K_M : ~20 Go', 'Yi-34B Q4_K_M : 21 Go RAM', 'Qwen3 8B Q4_K_M : 5,5 Go VRAM', 'ChatGLM3-6B : 4,5 Go VRAM'],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_Mは有力な選択肢です。',
        bullets: ['Qwen3-32B Q4_K_M: RAM ~20GB', 'Yi-34B Q4_K_M: RAM 21GB', 'Qwen3 8B Q4_K_M: VRAM 5.5GB', 'ChatGLM3-6B: VRAM 4.5GB'],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M（约 20 GB）是 Qwen3 中最大的稠密模型，是中文角色扮演的有力本地选择；建议对比模型卡片，并用自己的角色卡实测。Yi-34B 常因角色声音而被选用。8GB 显存推荐 Qwen3 8B，速度因硬件而异。',
        bullets: [
          'Qwen3-32B Q4_K_M：约 20 GB，Qwen3 中最大的稠密模型——适合大显存显卡或 Mac',
          'Yi-34B Q4_K_M：21 GB 内存，常因角色声音而被选用',
          'Qwen3 8B Q4_K_M：5.5 GB 显存——8GB 显卡首选',
          'ChatGLM3-6B：4.5 GB 显存，这里体量最小；请用自己的角色卡测试一致性',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 分钟阅读',
    intro: '在 SillyTavern 中使用中文本地模型需要三样东西：原生中文训练的模型、角色卡正确的 UTF-8 编码，以及从 SillyTavern 到 Ollama 或 llama.cpp 的 API 桥接。本指南涵盖各显存档次的最佳模型、中文角色卡设置，以及实际可用的连接配置。',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M（约 20 GB）是中文角色扮演的有力本地选择。8GB 显存用 Qwen3 8B。角色卡始终设为 UTF-8，SillyTavern 通过 http://127.0.0.1:11434 连接 Ollama。',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M（约 20 GB）是中文角色扮演的有力本地选择；8GB 显存用户选 Qwen3 8B（速度因硬件而异）。',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern 是角色扮演聊天界面。Ollama 在本机运行 AI 模型。本地中文角色扮演步骤：(1) 通过 Ollama 下载中文训练模型，(2) 将 SillyTavern 指向 Ollama API，(3) 用 UTF-8 编写中文角色卡。',
      },
    ],
    toc: [
      { label: '按显存对比模型', anchor: 'model-comparison' },
      { label: 'SillyTavern 连接 Ollama', anchor: 'connection-setup' },
      { label: '中文角色卡设置', anchor: 'character-cards' },
      { label: '编码设置', anchor: 'encoding-settings' },
      { label: '中文角色扮演提示词模板', anchor: 'prompt-template' },
      { label: '常见问题', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '简要总结',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M：Qwen3 中最大的稠密模型，约 20 GB',
          'Yi-34B Q4_K_M：常用于塑造角色声音，21 GB 内存',
          'Qwen3 8B Q4_K_M：8GB 显存首选',
          'SillyTavern → API 类型：OpenAI 兼容 → URL：http://127.0.0.1:11434/v1',
          '角色卡：直接粘贴中文文本，保存为 UTF-8',
          '系统提示词：始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: '中文角色扮演选哪个 Qwen 或中文模型',
        content: [
          '四款模型覆盖主要硬件档次。Qwen3-32B 是 Qwen3 中最大的稠密模型，Q4_K_M 约需 20 GB（大显存显卡或统一内存足够的 Mac）；其中文散文质量此处未做评分，建议对比模型卡片并自行测试。Yi-34B 适合重视角色声音和情感层次的用户。Qwen3 8B 是标准游戏显卡的实用之选。',
        ],
        columns: ['模型', '显存 / 内存', '最适场景'],
        rows: [
          { '模型': 'Qwen3-32B Q4_K_M', '显存 / 内存': '~20 GB 内存', '最适场景': 'Qwen3 中最大的稠密模型' },
          { '模型': 'Yi-34B Q4_K_M', '显存 / 内存': '21 GB 内存', '最适场景': '情感深度，角色声音' },
          { '模型': 'Qwen3-14B Q4_K_M', '显存 / 内存': '9.5 GB 显存', '最适场景': '质量与速度的平衡' },
          { '模型': 'Qwen3 8B Q4_K_M', '显存 / 内存': '5.5 GB 显存', '最适场景': 'RTX 3060，8GB 显存显卡' },
          { '模型': 'ChatGLM3-6B', '显存 / 内存': '4.5 GB 显存', '最适场景': '体量最小，上下文有限（8K）' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-zh.webp',
        imageCaption: '中文角色扮演最佳模型 -- 硬件档位与使用场景',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: '5 步将 SillyTavern 连接到 Ollama',
        content: [
          'SillyTavern 通过 OpenAI 兼容 API 端点与 Ollama 通信。无需插件——Ollama 原生在 11434 端口暴露此接口。',
        ],
        items: [
          '1. 下载模型：在终端运行 `ollama pull qwen3:8b`（或 `qwen3:32b`、`yi:34b`）',
          '2. 打开 SillyTavern → API 连接 → 选择 **OpenAI 兼容**',
          '3. 自定义 API URL 设为：`http://127.0.0.1:11434/v1`',
          '4. API 密钥设为任意非空字符串（如 `ollama`）——Ollama 忽略密钥',
          '5. 点击连接 → 从下拉列表选择模型',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: '中文角色卡设置',
        content: [
          'SillyTavern 的角色卡（人设描述、开场白、示例对话）完全支持中文文本。系统语言为 UTF-8 时，直接用简体中文书写即可，无需额外编码步骤。',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: '防止乱码的编码设置',
        content: [
          '乱码几乎总是由以下三个原因之一造成：系统提示词缺少语言指令、模型未经中文训练，或终端/编辑器未设为 UTF-8。',
        ],
        items: [
          '**SillyTavern 配置：** 无需特殊设置——应用内部使用 UTF-8。导出/导入 JSON 格式角色卡时，确认编辑器以 UTF-8（非 ANSI 或 GB2312）保存。',
          '**Windows 终端：** 启动 Ollama 前运行 `chcp 65001` 强制 UTF-8 代码页。',
          '**Ollama 模型文件：** 使用自定义 Modelfile 时，设置 `PARAMETER stop ""`——某些基础模型的。！？等中文标点可能触发提前停止 token。',
          '**llama.cpp 后端：** 添加 `--log-disable` 标志——默认日志输出在部分 Windows 终端中可能破坏 Unicode。',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-zh.webp',
        imageCaption: '修复中文乱码输出 -- 常见原因与修复方法',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: '中文角色扮演系统提示词模板',
        content: [
          '将以下内容填入 SillyTavern 的系统提示词字段（API → 指令模板）。根据需要调整角色名和语气风格。',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Qwen3 8B 能处理长篇中文角色扮演吗？',
            a: '可以。Qwen3 8B 原生支持长上下文，但 Ollama 默认的上下文窗口要小得多，需要手动调大（参见 Ollama 文档）。长篇对话需在 Ollama 端增大上下文窗口（在 Modelfile 中设置 <code>PARAMETER num_ctx</code>，OpenAI 兼容接口无法从 SillyTavern 设置），10K+ token 的一致性建议升级到 Qwen3-14B 或更高。',
          },
          {
            q: 'SillyTavern 支持中文角色名和描述吗？',
            a: '支持。SillyTavern 以 UTF-8 文本保存角色数据（通常嵌入 PNG 角色卡中，也可导入和导出 JSON），姓名、描述、开场白、示例对话均可用中文书写。界面无需插件即可正确显示中文字符。',
          },
          {
            q: '为什么模型输出中英文混杂？',
            a: '系统提示词缺少语言指令。在系统提示词中添加：始终用简体中文回复，不要使用英文。同时确认使用的是中文训练模型（Qwen3、Yi、ChatGLM），而非 Llama 或 Mistral——后者默认输出英文。',
          },
          {
            q: '能用繁体中文吗？',
            a: '可以。将系统提示词中的 简体中文 替换为 繁體中文。Qwen3 对繁体中文支持良好。使用 Yi-34B 或 ChatGLM3 时，请先用自己的角色卡测试繁体输出。',
          },
          {
            q: '在 Mac 上能用吗？',
            a: '可以。Apple Silicon 上的 Ollama 通过 Metal 后端运行 Qwen3 8B 和 14B。Qwen3-32B Q4_K_M 权重约需 20 GB，另需为上下文预留空间，因此 32 GB 及以上统一内存的 Mac 是比较实用的起点。运行 <code>ollama pull qwen3:32b</code>，SillyTavern 连接方式相同。',
          },
          {
            q: '模型中文角色扮演效果怎么评估？',
            a: '重点看三点：(1) 是否坚持用中文回复而不夹杂英文；(2) 是否保持角色一致性，不出现 OOC（出戏）；(3) 用词是否符合设定语境（古风/现代/科幻）。Qwen3 系列与 Yi-34B 在这三点上的表现因模型和设置而异，建议用自己的角色卡对比测试。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[中英文提示词对比](/zh/prompt-bites/chinese-prompting-vs-english-prompting) — 用Qwen3本地部署进行中英文提示词效果对比实测。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SillyTavern 中文角色扮演配置指南 2026',
      description: 'SillyTavern 中文角色扮演最佳本地模型：Qwen3-32B 适合大内存设备，Yi-34B 适合重视角色声音。角色卡中文设置与 Ollama API 桥接。',
      url: 'https://www.promptquorum.com/zh/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'zh',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: '中文语言模型' },
        { '@type': 'Thing', name: '本地 LLM 角色扮演' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        {
          '@type': 'Question',
          name: '为什么模型输出中英文混杂？',
          acceptedAnswer: { '@type': 'Answer', text: '在系统提示词中添加：始终用简体中文回复，不要使用英文。同时确认使用 Qwen3、Yi 或 ChatGLM，而非 Llama 或 Mistral。' },
        },
        {
          '@type': 'Question',
          name: 'SillyTavern 支持中文角色名和描述吗？',
          acceptedAnswer: { '@type': 'Answer', text: '支持。SillyTavern 以 UTF-8 文本保存角色数据（通常嵌入 PNG 角色卡中，也可导入和导出 JSON），姓名、描述、开场白、示例对话均可用中文书写，无需插件。' },
        },
      ],
    },
  },

  pt: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Configuração do SillyTavern para roleplay em chinês',
    seoTitle: 'SillyTavern roleplay chinês 2026: Qwen3 e Yi-34B',
    metaDescription: 'Melhores modelos locais para roleplay em chinês no SillyTavern 2026: Qwen3-32B, Yi-34B, ChatGLM. Configuração de cartões UTF-8 e ponte API com Ollama.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-pt.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Usuários de língua chinesa configurando SillyTavern com LLMs locais para roleplay',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M is a strong local option for Chinese roleplay.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5.5 GB VRAM'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M ist eine starke lokale Option.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B: 5,5 GB VRAM'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: 'Qwen3-32B Q4_K_M est une solide option locale.',
        bullets: ['Qwen3-32B Q4_K_M : ~20 Go', 'Yi-34B : 21 Go RAM', 'Qwen3 8B : 5,5 Go VRAM'],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_Mは有力なローカルの選択肢です。',
        bullets: ['Qwen3-32B Q4_K_M: RAM ~20GB', 'Yi-34B Q4_K_M: RAM 21GB', 'Qwen3 8B: VRAM 5.5GB'],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M 是有力的本地选择。',
        bullets: ['Qwen3-32B Q4_K_M：~20 GB 内存', 'Yi-34B Q4_K_M：21 GB 内存', 'Qwen3 8B：5.5 GB 显存'],
        updatedDate: '2026-05',
      },
      pt: {
        question: 'Qual é o melhor modelo para roleplay em chinês no SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (cerca de 20 GB) é o maior modelo denso do Qwen3 e uma boa opção local para roleplay em chinês; compare os model cards e teste com seus próprios cartões de personagem. Yi-34B costuma ser escolhido pela voz dos personagens. Com 8 GB de VRAM, Qwen3 8B é a escolha prática; a velocidade varia conforme o hardware.',
        bullets: [
          'Qwen3-32B Q4_K_M: cerca de 20 GB, maior modelo denso do Qwen3 — para GPUs ou Macs com muita memória',
          'Yi-34B Q4_K_M: 21 GB RAM, costuma ser escolhido pela voz dos personagens',
          'Qwen3 8B Q4_K_M: 5,5 GB VRAM — melhor para GPUs de 8 GB',
          'ChatGLM3-6B: 4,5 GB VRAM, a menor opção aqui; teste a consistência com seus próprios cartões',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 min de leitura',
    intro: 'Executar SillyTavern com um modelo local em chinês requer três coisas: um modelo treinado nativamente em texto chinês, codificação UTF-8 correta nos seus cartões de personagem e uma ponte API do SillyTavern para Ollama ou llama.cpp. Este guia cobre os melhores modelos para cada nível de VRAM, configuração de cartões de personagem em chinês e os ajustes de conexão que realmente funcionam.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M (cerca de 20 GB) é uma boa opção local para roleplay em chinês. Para 8 GB de VRAM, use Qwen3 8B. Configure sempre os cartões de personagem em UTF-8 e conecte o SillyTavern ao Ollama em http://127.0.0.1:11434.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M (cerca de 20 GB) é uma boa opção local para roleplay em chinês; para 8 GB de VRAM, Qwen3 8B é a escolha prática; a velocidade varia conforme o hardware.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern é uma interface de chat para roleplay. Ollama executa o modelo de IA na sua máquina. Para fazer roleplay em chinês localmente: (1) baixe um modelo treinado em chinês via Ollama, (2) aponte o SillyTavern para a API do Ollama, (3) escreva os cartões de personagem em chinês com codificação UTF-8.',
      },
    ],
    toc: [
      { label: 'Comparativo de modelos por VRAM', anchor: 'model-comparison' },
      { label: 'Conectar SillyTavern ao Ollama', anchor: 'connection-setup' },
      { label: 'Cartões de personagem em chinês', anchor: 'character-cards' },
      { label: 'Ajustes de codificação', anchor: 'encoding-settings' },
      { label: 'Template de prompt para chinês', anchor: 'prompt-template' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: maior modelo denso do Qwen3, cerca de 20 GB',
          'Yi-34B Q4_K_M: popular pela voz de personagem, 21 GB de RAM',
          'Qwen3 8B Q4_K_M: melhor para 8 GB de VRAM',
          'SillyTavern → Tipo de API: compatível com OpenAI → URL: http://127.0.0.1:11434/v1',
          'Cartões de personagem: cole o texto em chinês diretamente, salve como UTF-8',
          'System prompt: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'Qual modelo Qwen ou chinês usar para roleplay',
        content: [
          'Quatro modelos cobrem os principais níveis de hardware. Qwen3-32B é o maior modelo denso do Qwen3 e precisa de cerca de 20 GB em Q4_K_M (GPU ou Mac com memória unificada suficiente); a qualidade da sua prosa em chinês não é avaliada aqui, então compare os model cards e teste você mesmo. Yi-34B é a segunda opção para usuários que priorizam a voz e a profundidade emocional dos personagens. Qwen3 8B é a escolha prática para qualquer GPU de gaming padrão.',
        ],
        columns: ['Modelo', 'VRAM / RAM', 'Melhor para'],
        rows: [
          { 'Modelo': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', 'Melhor para': 'Maior modelo denso do Qwen3' },
          { 'Modelo': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', 'Melhor para': 'Profundidade emocional, voz de personagem' },
          { 'Modelo': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9,5 GB VRAM', 'Melhor para': 'Equilíbrio qualidade + velocidade' },
          { 'Modelo': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5,5 GB VRAM', 'Melhor para': 'RTX 3060, GPUs de 8 GB VRAM' },
          { 'Modelo': 'ChatGLM3-6B', 'VRAM / RAM': '4,5 GB VRAM', 'Melhor para': 'O menor, contexto limitado (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-pt.webp',
        imageCaption: 'Melhores Modelos para Roleplay em Chinês -- Nível de hardware e caso de uso',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'Conectar SillyTavern ao Ollama em 5 passos',
        content: [
          'SillyTavern se comunica com Ollama por meio de um endpoint de API compatível com OpenAI. Nenhum plugin é necessário — Ollama o expõe nativamente na porta 11434.',
        ],
        items: [
          '1. Baixe o modelo: execute `ollama pull qwen3:8b` (ou `qwen3:32b`, `yi:34b`) no seu terminal',
          '2. Abra SillyTavern → Conexões API → selecione **Compatível com OpenAI**',
          '3. Defina a URL de API personalizada como: `http://127.0.0.1:11434/v1`',
          '4. Defina a chave de API como qualquer string não vazia (ex.: `ollama`) — Ollama ignora a chave',
          '5. Clique em Conectar → selecione seu modelo no menu suspenso',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'Escrever cartões de personagem em chinês',
        content: [
          'Os cartões de personagem do SillyTavern (descrições de persona, mensagens de boas-vindas e diálogos de exemplo) suportam completamente o texto em chinês. Escreva diretamente em chinês simplificado — não são necessárias etapas especiais de codificação desde que o locale do seu sistema esteja em UTF-8.',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: 'Ajustes de codificação para evitar caracteres corrompidos',
        content: [
          'Chinês corrompido (乱码) quase sempre é causado por uma destas três causas: instrução de idioma ausente no system prompt, modelo não treinado em chinês ou terminal/editor não configurado em UTF-8.',
        ],
        items: [
          '**Configuração do SillyTavern:** Nenhum ajuste especial necessário — o aplicativo usa UTF-8 internamente. Ao exportar/importar cartões de personagem como JSON, verifique se seu editor salva em UTF-8 (não ANSI ou GB2312).',
          '**Terminal do Windows:** Execute `chcp 65001` antes de iniciar o Ollama para forçar a página de código UTF-8.',
          '**Arquivo de modelo Ollama:** Se usar um Modelfile personalizado, defina `PARAMETER stop ""` — pontuação chinesa como 。！？ pode acionar tokens de parada prematuros em alguns modelos base.',
          '**Backend llama.cpp:** Adicione o flag `--log-disable` — a saída de log padrão pode corromper Unicode em alguns terminais do Windows.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-pt.webp',
        imageCaption: 'Corrigindo a Saída de Chinês Corrompida -- Causas comuns e correções',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'Template de system prompt para roleplay em chinês',
        content: [
          'Coloque isso no campo de system prompt do SillyTavern (API → Template de instrução). Ajuste o nome do personagem e o tom conforme necessário.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qwen3 8B consegue lidar com sessões longas de roleplay em chinês?',
            a: 'Sim. O Qwen3 8B suporta contexto longo nativamente, mas a janela de contexto padrão do Ollama é bem menor e precisa ser aumentada (veja a documentação do Ollama). Para sessões longas com lore extenso ou histórico de diálogo, aumente-a no próprio Ollama (um Modelfile com <code>PARAMETER num_ctx</code>), pois o endpoint compatível com OpenAI não permite defini-la pelo SillyTavern, e use Qwen3-14B ou superior para melhor coerência com 10K+ tokens.',
          },
          {
            q: 'SillyTavern suporta nomes e descrições de personagens em chinês?',
            a: 'Sim. O SillyTavern guarda os dados de personagem como texto UTF-8, geralmente embutido em um cartão PNG, e também importa e exporta JSON. Você pode escrever nomes, descrições, mensagens de boas-vindas e diálogos de exemplo inteiramente em chinês. A interface renderiza os caracteres chineses corretamente sem nenhum plugin.',
          },
          {
            q: 'Yi-34B é melhor que Qwen3-14B para roleplay em chinês?',
            a: 'Não há um vencedor comprovado. O Yi-34B costuma ser escolhido pela voz de personagem, mas é mais antigo e exige mais memória. O Qwen3-14B exige menos memória e costuma ser mais rápido. Teste os dois com seus próprios cartões de personagem.',
          },
          {
            q: 'Por que o modelo está produzindo chinês e inglês misturados?',
            a: 'Falta uma instrução de idioma no system prompt. Adicione 始终用简体中文回复，不要使用英文 ao system prompt no template de instrução do SillyTavern. Certifique-se também de usar um modelo treinado em chinês (Qwen3, Yi, ChatGLM) em vez de Llama ou Mistral, que produzem inglês por padrão.',
          },
          {
            q: 'Posso usar chinês tradicional em vez de simplificado?',
            a: 'Sim. Substitua 简体中文 por 繁體中文 no system prompt. Qwen3 gerencia bem o chinês tradicional. Com Yi-34B e ChatGLM3, teste a saída em caracteres tradicionais com seus próprios cartões antes de confiar nela.',
          },
          {
            q: 'Funciona no Mac?',
            a: 'Sim. Ollama no Apple Silicon executa Qwen3 8B e 14B via Metal. O Qwen3-32B Q4_K_M precisa de cerca de 20 GB para os pesos, mais folga para o contexto; por isso, um Mac com 32 GB ou mais de memória unificada é um ponto de partida prático. Execute <code>ollama pull qwen3:32b</code> e conecte o SillyTavern da mesma forma.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Configuração do SillyTavern para roleplay em chinês 2026',
      description: 'Melhores modelos para roleplay em chinês no SillyTavern: Qwen3-32B para máquinas com muita memória, Yi-34B para profundidade de personagem, ChatGLM para velocidade. Codificação de cartões e ponte API para Ollama.',
      url: 'https://www.promptquorum.com/pt/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'Modelo de linguagem em chinês' },
        { '@type': 'Thing', name: 'Roleplay com LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Qwen3 8B consegue lidar com sessões longas de roleplay em chinês?',
          acceptedAnswer: { '@type': 'Answer', text: 'Sim. O Qwen3 8B suporta contexto longo nativamente, mas a janela de contexto padrão do Ollama é bem menor e precisa ser aumentada (veja a documentação do Ollama). Para sessões longas, aumente a janela de contexto e use Qwen3-14B ou superior.' },
        },
        {
          '@type': 'Question',
          name: 'Por que o modelo está produzindo chinês e inglês misturados?',
          acceptedAnswer: { '@type': 'Answer', text: 'Adicione 始终用简体中文回复，不要使用英文 ao system prompt. Use Qwen3, Yi ou ChatGLM — Llama e Mistral produzem inglês por padrão.' },
        },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Configuración de SillyTavern para roleplay en chino',
    seoTitle: 'SillyTavern roleplay chino 2026: Qwen3 y Yi-34B',
    metaDescription: 'Mejores modelos locales para roleplay en chino en SillyTavern 2026: Qwen3-32B, Yi-34B, ChatGLM. Configuración de tarjetas UTF-8 y puente API con Ollama.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-es.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de habla china que configuran SillyTavern con LLMs locales para roleplay',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Best model for Chinese roleplay in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M is a strong local option for Chinese roleplay.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B Q4_K_M: 5.5 GB VRAM'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Bestes Modell für chinesisches Rollenspiel in SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M ist eine starke lokale Option.',
        bullets: ['Qwen3-32B Q4_K_M: ~20 GB', 'Yi-34B Q4_K_M: 21 GB RAM', 'Qwen3 8B: 5,5 GB VRAM'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleur modèle pour le jeu de rôle en chinois dans SillyTavern ?',
        answer: 'Qwen3-32B Q4_K_M est une solide option locale.',
        bullets: ['Qwen3-32B Q4_K_M : ~20 Go', 'Yi-34B : 21 Go RAM', 'Qwen3 8B : 5,5 Go VRAM'],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'SillyTavernで中国語ロールプレイに最適なモデルは？',
        answer: 'Qwen3-32B Q4_K_Mは有力なローカルの選択肢です。',
        bullets: ['Qwen3-32B Q4_K_M: RAM ~20GB', 'Yi-34B Q4_K_M: RAM 21GB', 'Qwen3 8B: VRAM 5.5GB'],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'SillyTavern 中文角色扮演最佳模型？',
        answer: 'Qwen3-32B Q4_K_M 是有力的本地选择。',
        bullets: ['Qwen3-32B Q4_K_M：~20 GB 内存', 'Yi-34B Q4_K_M：21 GB 内存', 'Qwen3 8B：5.5 GB 显存'],
        updatedDate: '2026-05',
      },
      es: {
        question: '¿Cuál es el mejor modelo para roleplay en chino en SillyTavern?',
        answer: 'Qwen3-32B Q4_K_M (unos 20 GB) es el modelo denso más grande de Qwen3 y una buena opción local para roleplay en chino; compara las model cards y pruébalo con tus propias tarjetas de personaje. Yi-34B suele elegirse por la voz de los personajes. Con 8 GB VRAM, Qwen3 8B es la opción práctica; la velocidad varía según el hardware.',
        bullets: [
          'Qwen3-32B Q4_K_M: unos 20 GB, el modelo denso más grande de Qwen3 — para GPUs o Macs con mucha memoria',
          'Yi-34B Q4_K_M: 21 GB RAM, suele elegirse por la voz de los personajes',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — mejor para GPUs de 8 GB',
          'ChatGLM3-6B: 4.5 GB VRAM, la opción más pequeña aquí; prueba la consistencia con tus propias tarjetas',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5 min de lectura',
    intro: 'Ejecutar SillyTavern con un modelo local en chino requiere tres cosas: un modelo entrenado nativamente con texto en chino, la codificación UTF-8 correcta en tus tarjetas de personaje, y un puente API de SillyTavern a Ollama o llama.cpp. Esta guía cubre los mejores modelos por nivel de VRAM, la configuración de tarjetas de personaje en chino y los ajustes de conexión que realmente funcionan.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M (unos 20 GB) es una buena opción local para roleplay en chino. Para 8 GB VRAM, usa Qwen3 8B. Configura siempre las tarjetas de personaje en UTF-8 y conecta SillyTavern a Ollama en http://127.0.0.1:11434.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M (unos 20 GB) es una buena opción local para roleplay en chino; para 8 GB VRAM, Qwen3 8B es la opción práctica; la velocidad varía según el hardware.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern es una interfaz de chat para roleplay. Ollama ejecuta el modelo de IA en tu máquina. Para hacer roleplay en chino localmente: (1) descarga un modelo entrenado en chino a través de Ollama, (2) apunta SillyTavern a la API de Ollama, (3) escribe las tarjetas de personaje en chino con codificación UTF-8.',
      },
    ],
    toc: [
      { label: 'Comparativa de modelos por VRAM', anchor: 'model-comparison' },
      { label: 'Conectar SillyTavern a Ollama', anchor: 'connection-setup' },
      { label: 'Tarjetas de personaje en chino', anchor: 'character-cards' },
      { label: 'Ajustes de codificación', anchor: 'encoding-settings' },
      { label: 'Plantilla de prompt para chino', anchor: 'prompt-template' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: el modelo denso más grande de Qwen3, unos 20 GB',
          'Yi-34B Q4_K_M: popular por la voz de personaje, 21 GB RAM',
          'Qwen3 8B Q4_K_M: mejor para 8 GB VRAM',
          'SillyTavern → Tipo API: compatible con OpenAI → URL: http://127.0.0.1:11434/v1',
          'Tarjetas de personaje: pega el texto en chino directamente, guarda como UTF-8',
          'System prompt: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'Qué modelo Qwen o chino usar para roleplay',
        content: [
          'Cuatro modelos cubren los niveles de hardware principales. Qwen3-32B es el modelo denso más grande de Qwen3 y necesita unos 20 GB en Q4_K_M (GPU o Mac con suficiente memoria unificada); la calidad de su prosa en chino no se evalúa aquí, así que compara las model cards y pruébalo tú mismo. Yi-34B es la segunda opción para usuarios que priorizan la voz y la profundidad emocional de los personajes. Qwen3 8B es la opción práctica para cualquier GPU de gaming estándar.',
        ],
        columns: ['Modelo', 'VRAM / RAM', 'Mejor para'],
        rows: [
          { 'Modelo': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', 'Mejor para': 'El modelo denso más grande de Qwen3' },
          { 'Modelo': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', 'Mejor para': 'Profundidad emocional, voz de personaje' },
          { 'Modelo': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9.5 GB VRAM', 'Mejor para': 'Equilibrio calidad + velocidad' },
          { 'Modelo': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5.5 GB VRAM', 'Mejor para': 'RTX 3060, GPUs de 8 GB VRAM' },
          { 'Modelo': 'ChatGLM3-6B', 'VRAM / RAM': '4.5 GB VRAM', 'Mejor para': 'El más pequeño, contexto limitado (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-es.webp',
        imageCaption: 'Mejores Modelos para Roleplay en Chino -- Nivel de hardware y caso de uso',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'Conectar SillyTavern a Ollama en 5 pasos',
        content: [
          'SillyTavern se comunica con Ollama a través de un endpoint de API compatible con OpenAI. No se necesita ningún plugin — Ollama lo expone nativamente en el puerto 11434.',
        ],
        items: [
          '1. Descarga el modelo: ejecuta `ollama pull qwen3:8b` (o `qwen3:32b`, `yi:34b`) en tu terminal',
          '2. Abre SillyTavern → Conexiones API → selecciona **Compatible con OpenAI**',
          '3. Establece la URL de API personalizada en: `http://127.0.0.1:11434/v1`',
          '4. Establece la API Key en cualquier cadena no vacía (p.ej. `ollama`) — Ollama ignora la clave',
          '5. Haz clic en Conectar → selecciona tu modelo en el menú desplegable',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'Escribir tarjetas de personaje en chino',
        content: [
          'Las tarjetas de personaje de SillyTavern (descripciones de persona, mensajes de bienvenida y diálogos de ejemplo) admiten completamente el texto en chino. Escribe directamente en chino simplificado — no se necesitan pasos de codificación especiales si la configuración regional de tu sistema es UTF-8.',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: 'Ajustes de codificación para evitar caracteres corruptos',
        content: [
          'El chino corrupto (乱码) casi siempre se debe a una de estas tres causas: instrucción de idioma ausente en el system prompt, modelo no entrenado en chino, o terminal/editor no configurado en UTF-8.',
        ],
        items: [
          '**Configuración de SillyTavern:** No se necesita ningún ajuste especial — la app usa UTF-8 internamente. Al exportar/importar tarjetas de personaje como JSON, verifica que tu editor guarde en UTF-8 (no ANSI ni GB2312).',
          '**Terminal de Windows:** Ejecuta `chcp 65001` antes de iniciar Ollama para forzar la página de códigos UTF-8.',
          '**Archivo de modelo Ollama:** Si usas un Modelfile personalizado, establece `PARAMETER stop ""` — la puntuación china como 。！？ puede activar tokens de parada prematuros en algunos modelos base.',
          '**Backend llama.cpp:** Añade el flag `--log-disable` — la salida de log por defecto puede corromper Unicode en algunos terminales de Windows.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-es.webp',
        imageCaption: 'Corrigiendo la Salida de Chino Corrupta -- Causas comunes y soluciones',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'Plantilla de system prompt para roleplay en chino',
        content: [
          'Coloca esto en el campo de system prompt de SillyTavern (API → Plantilla de instrucción). Ajusta el nombre del personaje y el tono según sea necesario.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qwen3 8B puede manejar sesiones largas de roleplay en chino?',
            a: 'Sí. Qwen3 8B admite contexto largo de forma nativa, pero la ventana de contexto predeterminada de Ollama es mucho menor y hay que aumentarla (consulta la documentación de Ollama). Para sesiones largas con lore extenso o historial de diálogo, auméntala en el propio Ollama (un Modelfile con <code>PARAMETER num_ctx</code>), ya que el endpoint compatible con OpenAI no permite fijarla desde SillyTavern, y usa Qwen3-14B o superior para mejor coherencia con 10K+ tokens.',
          },
          {
            q: '¿SillyTavern admite nombres y descripciones de personajes en chino?',
            a: 'Sí. SillyTavern guarda los datos de personajes como texto UTF-8, normalmente incrustado en una tarjeta PNG, y también importa y exporta JSON. Puedes escribir nombres, descripciones, mensajes de bienvenida y diálogos de ejemplo completamente en chino. La interfaz muestra los caracteres chinos correctamente sin ningún plugin.',
          },
          {
            q: '¿Es Yi-34B mejor que Qwen3-14B para roleplay en chino?',
            a: 'No hay un ganador demostrado. Yi-34B suele elegirse por la voz de personaje, pero es más antiguo y necesita más memoria. Qwen3-14B necesita menos memoria y suele ser más rápido. Prueba ambos con tus propias tarjetas de personaje.',
          },
          {
            q: '¿Por qué el modelo produce chino y inglés mezclados?',
            a: 'Falta una instrucción de idioma en el system prompt. Añade 始终用简体中文回复，不要使用英文 al system prompt en la plantilla de instrucción de SillyTavern. Asegúrate también de usar un modelo entrenado en chino (Qwen3, Yi, ChatGLM) en lugar de Llama o Mistral, que producen inglés por defecto.',
          },
          {
            q: '¿Puedo usar chino tradicional en lugar de simplificado?',
            a: 'Sí. Reemplaza 简体中文 por 繁體中文 en el system prompt. Qwen3 maneja bien el chino tradicional. Con Yi-34B y ChatGLM3, prueba la salida en caracteres tradicionales con tus propias tarjetas antes de fiarte.',
          },
          {
            q: '¿Funciona en Mac?',
            a: 'Sí. Ollama en Apple Silicon ejecuta Qwen3 8B y 14B a través de Metal. Qwen3-32B Q4_K_M necesita unos 20 GB para los pesos más margen para el contexto, así que un Mac con 32 GB o más de memoria unificada es un punto de partida práctico. Ejecuta <code>ollama pull qwen3:32b</code> y conecta SillyTavern de la misma manera.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Configuración de SillyTavern para roleplay en chino 2026',
      description: 'Mejores modelos para roleplay en chino en SillyTavern: Qwen3-32B para equipos con mucha memoria, Yi-34B para profundidad de personaje, ChatGLM para velocidad. Codificación de tarjetas y puente API a Ollama.',
      url: 'https://www.promptquorum.com/es/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'Modelo de lenguaje en chino' },
        { '@type': 'Thing', name: 'Roleplay con LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qwen3 8B puede manejar sesiones largas de roleplay en chino?',
          acceptedAnswer: { '@type': 'Answer', text: 'Sí. Qwen3 8B admite contexto largo de forma nativa, pero la ventana de contexto predeterminada de Ollama es mucho menor y hay que aumentarla (consulta la documentación de Ollama). Para sesiones largas, aumenta la ventana de contexto y usa Qwen3-14B o superior.' },
        },
        {
          '@type': 'Question',
          name: '¿Por qué el modelo produce chino y inglés mezclados?',
          acceptedAnswer: { '@type': 'Answer', text: 'Añade 始终用简体中文回复，不要使用英文 al system prompt. Usa Qwen3, Yi o ChatGLM — Llama y Mistral producen inglés por defecto.' },
        },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'إعداد ⁨SillyTavern⁩ للعب الأدوار باللغة الصينية',
    seoTitle: '⁨SillyTavern⁩ لعب أدوار صيني ⁨2026⁩: ⁨Qwen3-32B⁩ و ⁨Yi-34B⁩',
    metaDescription: '⁨Qwen3-32B Q4⁩_⁨K⁩_⁨M⁩ يحتاج حوالي 20 GB وهو خيار قوي للعب الأدوار الصيني في ⁨SillyTavern. Yi-34B⁩ لـ ⁨21 GB RAM⁩، ⁨Qwen3 8B⁩ لـ ⁨8 GB VRAM⁩ عبر ⁨Ollama⁩.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ar.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'المستخدمون العرب الذين يضبطون SillyTavern مع نماذج لغة محلية للعب الأدوار باللغة الصينية',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل نموذج للعب الأدوار باللغة الصينية في SillyTavern؟',
        answer: 'Qwen3-32B Q4_K_M (حوالي 20 GB) هو أكبر نموذج كثيف في Qwen3 وخيار محلي قوي للعب الأدوار باللغة الصينية؛ قارن بطاقات النماذج وجرّبه مع بطاقات الشخصيات الخاصة بك. غالبًا ما يُختار Yi-34B لصوت الشخصية. مع 8 GB VRAM، يُعد Qwen3 8B الخيار العملي؛ وتختلف السرعة بحسب العتاد.',
        bullets: [
          'Qwen3-32B Q4_K_M: حوالي 20 GB، أكبر نموذج كثيف في Qwen3 — لبطاقات GPU أو أجهزة Mac ذات الذاكرة الكبيرة',
          'Yi-34B Q4_K_M: 21 GB RAM، يُختار غالبًا لصوت الشخصية',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — الأفضل لـ GPU بـ 8 GB',
          'ChatGLM3-6B: 4.5 GB VRAM، الأصغر هنا؛ اختبر اتساق الشخصية على بطاقاتك',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: 'قراءة 5 دقائق',
    intro: 'تشغيل SillyTavern مع نموذج محلي باللغة الصينية يتطلب ثلاثة أشياء: نموذج مُدرَّب أصليًا على النص الصيني، والترميز الصحيح UTF-8 في بطاقات شخصيتك، وجسر API من SillyTavern إلى Ollama أو llama.cpp. يغطي هذا الدليل أفضل النماذج حسب مستوى VRAM وإعداد بطاقات الشخصية الصينية وإعدادات الاتصال التي تعمل فعليًا.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M (حوالي 20 GB) خيار محلي قوي للعب الأدوار باللغة الصينية. لـ 8 GB VRAM استخدم Qwen3 8B. اضبط بطاقات الشخصية دائمًا على UTF-8 وصل SillyTavern بـ Ollama على http://127.0.0.1:11434.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'يُعد Qwen3-32B Q4_K_M (حوالي 20 GB) خيارًا محليًا قويًا للعب الأدوار الصيني؛ لـ 8 GB VRAM، Qwen3 8B هو الخيار العملي؛ وتختلف السرعة بحسب العتاد.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern واجهة دردشة للعب الأدوار. Ollama يشغّل نموذج الذكاء الاصطناعي على جهازك. للعب الأدوار باللغة الصينية محليًا: (1) حمّل نموذجًا مُدرَّبًا على الصينية عبر Ollama، (2) وجّه SillyTavern إلى واجهة Ollama البرمجية، (3) اكتب بطاقات الشخصية بالصينية بترميز UTF-8.',
      },
    ],
    toc: [
      { label: 'مقارنة النماذج حسب VRAM', anchor: 'model-comparison' },
      { label: 'ربط SillyTavern بـ Ollama', anchor: 'connection-setup' },
      { label: 'بطاقات الشخصية بالصينية', anchor: 'character-cards' },
      { label: 'إعدادات الترميز', anchor: 'encoding-settings' },
      { label: 'قالب الموجّه للصينية', anchor: 'prompt-template' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: أكبر نموذج كثيف في Qwen3، حوالي 20 GB',
          'Yi-34B Q4_K_M: شائع لصوت الشخصيات، 21 GB RAM',
          'Qwen3 8B Q4_K_M: الأفضل لـ 8 GB VRAM',
          'SillyTavern ← نوع API: متوافق مع OpenAI ← URL: http://127.0.0.1:11434/v1',
          'بطاقات الشخصية: الصق النص الصيني مباشرةً، احفظ بـ UTF-8',
          'موجّه النظام: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: 'أي نموذج Qwen أو صيني تستخدم للعب الأدوار',
        content: [
          'يغطي أربعة نماذج مستويات الأجهزة الرئيسية. Qwen3-32B هو أكبر نموذج كثيف في Qwen3 ويحتاج حوالي 20 GB بصيغة Q4_K_M (بطاقة GPU أو Mac بذاكرة موحدة كافية)؛ جودة نثره الصيني غير مقيّمة هنا، لذا قارن بطاقات النماذج وجرّبه بنفسك. Yi-34B هو الخيار الثاني للمستخدمين الذين يُعطون الأولوية لصوت الشخصية وعمقها العاطفي. Qwen3 8B هو الخيار العملي لأي بطاقة GPU للألعاب.',
        ],
        columns: ['النموذج', 'VRAM / RAM', 'الأفضل لـ'],
        rows: [
          { 'النموذج': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', 'الأفضل لـ': 'أكبر نموذج كثيف في Qwen3' },
          { 'النموذج': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', 'الأفضل لـ': 'العمق العاطفي، صوت الشخصية' },
          { 'النموذج': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9.5 GB VRAM', 'الأفضل لـ': 'توازن جودة + سرعة' },
          { 'النموذج': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5.5 GB VRAM', 'الأفضل لـ': 'RTX 3060، GPU بـ 8 GB VRAM' },
          { 'النموذج': 'ChatGLM3-6B', 'VRAM / RAM': '4.5 GB VRAM', 'الأفضل لـ': 'الأصغر، سياق محدود (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ar.webp',
        imageCaption: 'أفضل النماذج لتمثيل الأدوار بالصينية -- مستوى الجهاز وحالة الاستخدام',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: 'ربط SillyTavern بـ Ollama في 5 خطوات',
        content: [
          'يتواصل SillyTavern مع Ollama عبر نقطة نهاية API متوافقة مع OpenAI. لا يلزم أي مكوّن إضافي — Ollama يُظهرها أصليًا على المنفذ 11434.',
        ],
        items: [
          '1. حمّل النموذج: نفّذ `ollama pull qwen3:8b` (أو `qwen3:32b` أو `yi:34b`) في طرفيتك',
          '2. افتح SillyTavern ← اتصالات API ← اختر **متوافق مع OpenAI**',
          '3. اضبط عنوان URL المخصص للـ API على: `http://127.0.0.1:11434/v1`',
          '4. اضبط مفتاح API على أي سلسلة غير فارغة (مثلاً `ollama`) — Ollama يتجاهل المفتاح',
          '5. انقر على اتصال ← اختر نموذجك من القائمة المنسدلة',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: 'كتابة بطاقات الشخصية بالصينية',
        content: [
          'تدعم بطاقات شخصيات SillyTavern (وصف الشخص ورسائل الترحيب وحوارات الأمثلة) النص الصيني بالكامل. اكتب بالصينية المبسطة مباشرةً — لا تلزم خطوات ترميز خاصة إذا كانت إعدادات منطقتك بـ UTF-8.',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: 'إعدادات الترميز لتجنب الأحرف التالفة',
        content: [
          'الصينية التالفة (乱码) تعود دائمًا تقريبًا إلى ثلاثة أسباب: غياب تعليمة اللغة في موجّه النظام، أو نموذج غير مُدرَّب على الصينية، أو طرفية/محرر غير مضبوط على UTF-8.',
        ],
        items: [
          '**إعداد SillyTavern:** لا يلزم ضبط خاص — التطبيق يستخدم UTF-8 داخليًا. عند تصدير/استيراد بطاقات الشخصية كـ JSON، تأكد من أن محررك يحفظ بـ UTF-8 (وليس ANSI أو GB2312).',
          '**طرفية Windows:** نفّذ `chcp 65001` قبل تشغيل Ollama لفرض صفحة كود UTF-8.',
          '**ملف نموذج Ollama:** إذا استخدمت Modelfile مخصصًا، اضبط `PARAMETER stop ""` — علامات الترقيم الصينية كـ 。！？ قد تُشغّل رموز توقف مبكرة في بعض النماذج الأساسية.',
          '**واجهة llama.cpp الخلفية:** أضف علامة `--log-disable` — قد يُفسد مخرج السجل الافتراضي Unicode في بعض طرفيات Windows.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-ar.webp',
        imageCaption: 'إصلاح مخرجات الصينية المشوّهة -- الأسباب الشائعة والإصلاحات',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: 'قالب موجّه النظام للعب الأدوار بالصينية',
        content: [
          'ضع هذا في حقل موجّه النظام في SillyTavern (API ← قالب التعليمات). اضبط اسم الشخصية والنبرة حسب الحاجة.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع Qwen3 8B التعامل مع جلسات لعب أدوار طويلة باللغة الصينية؟',
            a: 'نعم. يدعم Qwen3 8B سياقًا طويلًا أصلًا، لكن نافذة السياق الافتراضية في Ollama أصغر بكثير وتجب زيادتها (راجع وثائق Ollama). للجلسات الطويلة التي تحتوي على لور موسّع أو سجل حوار طويل، وسّع نافذة السياق في Ollama نفسه (ملف Modelfile يحتوي على <code>PARAMETER num_ctx</code>)، لأن واجهة OpenAI المتوافقة لا تتيح ضبطها من SillyTavern، واستخدم Qwen3-14B أو أعلى لاتساق أفضل مع 10K+ رمز.',
          },
          {
            q: 'هل يدعم SillyTavern أسماء ووصف الشخصيات بالصينية؟',
            a: 'نعم. يحفظ SillyTavern بيانات الشخصيات نصًا بترميز UTF-8، مضمّنًا عادةً في بطاقة PNG، ويمكنه أيضًا استيراد JSON وتصديره. يمكنك كتابة الأسماء والأوصاف ورسائل الترحيب وحوارات الأمثلة بالصينية بالكامل. تعرض الواجهة الحروف الصينية بشكل صحيح دون أي مكوّن إضافي.',
          },
          {
            q: 'هل Yi-34B أفضل من Qwen3-14B للعب الأدوار بالصينية؟',
            a: 'لا يوجد فائز مثبت. يُختار Yi-34B غالبًا لصوت الشخصية، لكنه أقدم ويحتاج ذاكرة أكبر. أما Qwen3-14B فيحتاج ذاكرة أقل وهو أسرع عادةً. جرّب الاثنين مع بطاقات شخصياتك.',
          },
          {
            q: 'لماذا ينتج النموذج خليطًا من الصينية والإنجليزية؟',
            a: 'السبب غياب تعليمة اللغة في موجّه النظام. أضف 始终用简体中文回复，不要使用英文 إلى موجّه النظام في قالب التعليمات في SillyTavern. تأكد أيضًا من استخدام نموذج مُدرَّب على الصينية (Qwen3 أو Yi أو ChatGLM) بدلًا من Llama أو Mistral اللذان ينتجان الإنجليزية افتراضيًا.',
          },
          {
            q: 'هل يمكنني استخدام الصينية التقليدية بدلًا من المبسطة؟',
            a: 'نعم. استبدل 简体中文 بـ 繁體中文 في موجّه النظام. يتعامل Qwen3 مع الصينية التقليدية بشكل جيد. مع Yi-34B وChatGLM3، اختبر مخرجات الأحرف التقليدية على بطاقاتك قبل الاعتماد عليها.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'نعم. Ollama على Apple Silicon يشغّل Qwen3 8B و 14B عبر Metal. يحتاج Qwen3-32B Q4_K_M حوالي 20 GB للأوزان مع هامش للسياق، لذا فإن Mac بذاكرة موحدة 32 GB أو أكثر نقطة بداية عملية. نفّذ <code>ollama pull qwen3:32b</code> وصل SillyTavern بنفس الطريقة.',
          },
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'إعداد SillyTavern للعب الأدوار باللغة الصينية 2026',
      description: 'أفضل النماذج للعب الأدوار بالصينية في SillyTavern: Qwen3-32B للأجهزة ذات الذاكرة الكبيرة، Yi-34B لعمق الشخصية، ChatGLM للسرعة. ترميز البطاقات وجسر API إلى Ollama.',
      url: 'https://www.promptquorum.com/ar/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: 'نموذج اللغة الصيني' },
        { '@type': 'Thing', name: 'لعب الأدوار مع نموذج اللغة المحلي' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'هل يستطيع Qwen3 8B التعامل مع جلسات لعب أدوار طويلة باللغة الصينية؟',
          acceptedAnswer: { '@type': 'Answer', text: 'نعم. يدعم Qwen3 8B سياقًا طويلًا أصلًا، لكن نافذة السياق الافتراضية في Ollama أصغر بكثير وتجب زيادتها (راجع وثائق Ollama). للجلسات الطويلة، وسّع نافذة السياق واستخدم Qwen3-14B أو أعلى.' },
        },
        {
          '@type': 'Question',
          name: 'لماذا ينتج النموذج خليطًا من الصينية والإنجليزية؟',
          acceptedAnswer: { '@type': 'Answer', text: 'أضف 始终用简体中文回复，不要使用英文 إلى موجّه النظام. استخدم Qwen3 أو Yi أو ChatGLM — Llama و Mistral ينتجان الإنجليزية افتراضيًا.' },
        },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'SillyTavern 중국어 롤플레이 설정 가이드',
    seoTitle: 'SillyTavern 중국어 롤플레이 2026: Qwen3 및 Yi-34B',
    metaDescription: 'SillyTavern에서 중국어 롤플레이를 위한 최고의 로컬 모델 2026: Qwen3-32B, Yi-34B, ChatGLM. UTF-8 캐릭터 카드 설정 및 Ollama API 브릿지 구성법.',
    heroImage: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ko.webp',
    publishDate: '2026-05-26',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-12',
    educationalLevel: 'Intermediate',
    audience: 'SillyTavern과 로컬 LLM으로 중국어 롤플레이를 설정하는 한국어 사용자',
    parentArticle: '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay',
    siblingBites: ['sillytavern-vs-agnai-vs-risuai-roleplay', 'best-local-llm-creative-writing'],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: 'SillyTavern에서 중국어 롤플레이에 가장 적합한 모델은 무엇입니까?',
        answer: 'Qwen3-32B Q4_K_M(약 20 GB)은 Qwen3에서 가장 큰 dense 모델이며 중국어 롤플레이에 쓸 만한 로컬 선택지입니다. 모델 카드를 비교하고 직접 만든 캐릭터 카드로 테스트해 보십시오. Yi-34B는 캐릭터 음성 때문에 자주 선택됩니다. 8 GB VRAM에서는 Qwen3 8B가 실용적인 선택이며, 속도는 하드웨어에 따라 다릅니다.',
        bullets: [
          'Qwen3-32B Q4_K_M: 약 20 GB, Qwen3에서 가장 큰 dense 모델 — 메모리가 큰 GPU 또는 Mac용',
          'Yi-34B Q4_K_M: 21 GB RAM, 캐릭터 음성 때문에 자주 선택됨',
          'Qwen3 8B Q4_K_M: 5.5 GB VRAM — 8 GB GPU에 최적',
          'ChatGLM3-6B: 4.5 GB VRAM, 여기서 가장 작은 모델. 캐릭터 일관성은 직접 만든 카드로 확인',
        ],
        updatedDate: '2026-05',
      },
    },
    readTime: '5분 분량',
    intro: 'SillyTavern을 중국어 로컬 모델과 함께 실행하려면 세 가지가 필요합니다. 중국어 텍스트로 네이티브 학습된 모델, 캐릭터 카드의 올바른 UTF-8 인코딩, 그리고 SillyTavern에서 Ollama 또는 llama.cpp로의 API 브릿지입니다. 이 가이드에서는 VRAM 수준별 최고 모델, 중국어 캐릭터 카드 구성, 실제로 작동하는 연결 설정을 다룹니다.',
    leadAnswerBlock: 'Qwen3-32B Q4_K_M(약 20 GB)은 중국어 롤플레이에 쓸 만한 로컬 선택지입니다. 8 GB VRAM에서는 Qwen3 8B를 사용하십시오. 캐릭터 카드는 항상 UTF-8로 설정하고 SillyTavern을 http://127.0.0.1:11434의 Ollama에 연결하십시오.',
    snippetBlocks: [
      {
        type: 'one-sentence',
        content: 'Qwen3-32B Q4_K_M(약 20 GB)은 중국어 롤플레이에 쓸 만한 로컬 선택지입니다. 8 GB VRAM에서는 Qwen3 8B가 실용적인 선택이며, 속도는 하드웨어에 따라 다릅니다.',
      },
      {
        type: 'plain-terms',
        content: 'SillyTavern은 롤플레이를 위한 채팅 인터페이스입니다. Ollama는 내 컴퓨터에서 AI 모델을 실행합니다. 로컬 중국어 롤플레이를 위해: (1) Ollama를 통해 중국어 학습 모델을 다운로드하고, (2) SillyTavern이 Ollama API를 가리키도록 설정하고, (3) UTF-8 인코딩으로 중국어 캐릭터 카드를 작성하십시오.',
      },
    ],
    toc: [
      { label: 'VRAM별 모델 비교', anchor: 'model-comparison' },
      { label: 'SillyTavern과 Ollama 연결', anchor: 'connection-setup' },
      { label: '중국어 캐릭터 카드', anchor: 'character-cards' },
      { label: '인코딩 설정', anchor: 'encoding-settings' },
      { label: '중국어 프롬프트 템플릿', anchor: 'prompt-template' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    targetKeywords: [
      'SillyTavern 중국어 롤플레이',
      '로컬 LLM 중국어 모델',
      'Qwen3 SillyTavern 설정',
      'SillyTavern Ollama 연결',
      '중국어 AI 롤플레이 모델 추천',
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 요약',
        isTldr: true,
        items: [
          'Qwen3-32B Q4_K_M: Qwen3에서 가장 큰 dense 모델, 약 20 GB',
          'Yi-34B Q4_K_M: 캐릭터 음성으로 인기, 21 GB RAM 필요',
          'Qwen3 8B Q4_K_M: 8 GB VRAM에 최적',
          'SillyTavern → API 유형: OpenAI 호환 → URL: http://127.0.0.1:11434/v1',
          '캐릭터 카드: 중국어 텍스트를 직접 붙여넣고 UTF-8로 저장',
          '시스템 프롬프트: 始终用简体中文回复。保持角色一致性。',
        ],
      },
      modelComparison: {
        id: 'model-comparison',
        title: '중국어 롤플레이에 적합한 Qwen 또는 중국어 모델 선택',
        content: [
          '네 가지 모델이 주요 하드웨어 수준을 커버합니다. Qwen3-32B는 Qwen3에서 가장 큰 dense 모델로 Q4_K_M 기준 약 20 GB가 필요합니다(메모리가 큰 GPU 또는 통합 메모리가 충분한 Mac). 중국어 산문 품질은 여기서 평가하지 않았으므로 모델 카드를 비교하고 직접 테스트해 보십시오. Yi-34B는 캐릭터 음성과 감정적 깊이를 우선시하는 사용자를 위한 두 번째 선택입니다. Qwen3 8B는 일반 게이밍 GPU에 적합한 실용적인 옵션입니다.',
        ],
        columns: ['모델', 'VRAM / RAM', '최적 용도'],
        rows: [
          { '모델': 'Qwen3-32B Q4_K_M', 'VRAM / RAM': '~20 GB', '최적 용도': 'Qwen3에서 가장 큰 dense 모델' },
          { '모델': 'Yi-34B Q4_K_M', 'VRAM / RAM': '21 GB RAM', '최적 용도': '감정적 깊이, 캐릭터 음성' },
          { '모델': 'Qwen3-14B Q4_K_M', 'VRAM / RAM': '9.5 GB VRAM', '최적 용도': '품질과 속도의 균형' },
          { '모델': 'Qwen3 8B Q4_K_M', 'VRAM / RAM': '5.5 GB VRAM', '최적 용도': 'RTX 3060, 8 GB VRAM GPU' },
          { '모델': 'ChatGLM3-6B', 'VRAM / RAM': '4.5 GB VRAM', '최적 용도': '가장 작음, 제한된 컨텍스트 (8K)' },
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-model-comparison-hero-ko.webp',
        imageCaption: '중국어 롤플레이를 위한 최고의 모델 -- 하드웨어 등급 및 사용 사례',
      },
      connectionSetup: {
        id: 'connection-setup',
        title: '5단계로 SillyTavern을 Ollama에 연결하기',
        content: [
          'SillyTavern은 OpenAI 호환 API 엔드포인트를 통해 Ollama와 통신합니다. 별도의 플러그인이 필요하지 않습니다 — Ollama가 포트 11434에서 네이티브로 이를 제공합니다.',
        ],
        items: [
          '1. 모델 다운로드: 터미널에서 `ollama pull qwen3:8b` (또는 `qwen3:32b`, `yi:34b`)를 실행하십시오',
          '2. SillyTavern 열기 → API 연결 → **OpenAI 호환** 선택',
          '3. 사용자 정의 API URL을 `http://127.0.0.1:11434/v1`로 설정하십시오',
          '4. API 키를 비어있지 않은 임의의 문자열로 설정하십시오 (예: `ollama`) — Ollama는 키를 무시합니다',
          '5. 연결 클릭 → 드롭다운에서 모델 선택',
        ],
      },
      characterCards: {
        id: 'character-cards',
        title: '중국어 캐릭터 카드 작성하기',
        content: [
          'SillyTavern 캐릭터 카드(페르소나 설명, 환영 메시지, 대화 예시)는 중국어 텍스트를 완전히 지원합니다. 시스템 로케일이 UTF-8로 설정되어 있다면 특별한 인코딩 단계 없이 간체 중국어로 직접 작성하십시오.',
        ],
        codeBlock: `名字：苏云
描述：苏云是一名二十五岁的古风侠女，性格冷静、话语简洁，行事果断。她来自江湖，精通剑术，内心深处渴望平静的生活。
开场白：（苏云缓缓抬头，眸色沉静）你来了。有什么事？
示例对话：
{{user}}: 我需要你的帮助。
苏云: 先说清楚，值不值得我出手。`,
        codeLanguage: 'text',
      },
      encodingSettings: {
        id: 'encoding-settings',
        title: '깨진 문자를 방지하는 인코딩 설정',
        content: [
          '중국어 깨짐 현상(乱码)은 거의 항상 세 가지 원인 중 하나입니다: 시스템 프롬프트에 언어 지시어 누락, 중국어로 학습되지 않은 모델, 또는 UTF-8로 설정되지 않은 터미널/에디터.',
        ],
        items: [
          '**SillyTavern 설정:** 별도의 특수 설정이 필요하지 않습니다 — 앱이 내부적으로 UTF-8을 사용합니다. 캐릭터 카드를 JSON으로 내보내기/가져오기 시 에디터가 UTF-8(ANSI 또는 GB2312가 아닌)로 저장하는지 확인하십시오.',
          '**Windows 터미널:** Ollama를 시작하기 전에 `chcp 65001`을 실행하여 UTF-8 코드 페이지를 강제 적용하십시오.',
          '**Ollama 모델 파일:** 사용자 정의 Modelfile을 사용하는 경우 `PARAMETER stop ""`을 설정하십시오 — 。！？와 같은 중국어 구두점이 일부 기본 모델에서 조기 종료 토큰을 유발할 수 있습니다.',
          '**llama.cpp 백엔드:** `--log-disable` 플래그를 추가하십시오 — 기본 로그 출력이 일부 Windows 터미널에서 Unicode를 손상시킬 수 있습니다.',
        ],
        image: '/images/sillytavern-chinese-roleplay-setup-encoding-fixes-hero-ko.webp',
        imageCaption: '깨진 중국어 출력 수정하기 -- 일반적인 원인과 해결책',
      },
      promptTemplate: {
        id: 'prompt-template',
        title: '중국어 롤플레이를 위한 시스템 프롬프트 템플릿',
        content: [
          'SillyTavern의 시스템 프롬프트 필드(API → 지시어 템플릿)에 다음을 붙여넣으십시오. 필요에 따라 캐릭터 이름과 어조를 조정하십시오.',
        ],
        codeBlock: `你是{{char}}。请始终用简体中文回复，保持角色一致性。
规则：
- 不要破坏角色（OOC）
- 回复长度：100–300字，根据情境调整
- 使用符合古风/现代/科幻（选择一种）语境的词汇
- 如有动作描写，用括号标注，如：（她轻轻叹气）`,
        codeLanguage: 'text',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Qwen3 8B는 긴 중국어 롤플레이 세션을 처리할 수 있습니까?',
            a: '예. Qwen3 8B는 긴 컨텍스트를 기본적으로 지원하지만 Ollama의 기본 컨텍스트 창은 훨씬 작아 늘려야 합니다(Ollama 문서 참조). 방대한 설정이나 긴 대화 기록이 있는 긴 세션의 경우, 컨텍스트 창은 Ollama에서 직접 늘리고(<code>PARAMETER num_ctx</code>를 넣은 Modelfile, OpenAI 호환 엔드포인트로는 SillyTavern에서 설정할 수 없음) 10K+ 토큰에서 더 나은 일관성을 위해 Qwen3-14B 이상을 사용하십시오.',
          },
          {
            q: 'SillyTavern은 중국어 캐릭터 이름과 설명을 지원합니까?',
            a: '예. SillyTavern은 캐릭터 데이터를 UTF-8 텍스트로 저장하며, 보통 PNG 카드에 포함되고 JSON 가져오기와 내보내기도 지원합니다. 이름, 설명, 환영 메시지, 대화 예시를 완전히 중국어로 작성할 수 있습니다. 인터페이스는 별도의 플러그인 없이 중국어 문자를 올바르게 표시합니다.',
          },
          {
            q: 'Yi-34B가 중국어 롤플레이에서 Qwen3-14B보다 낫습니까?',
            a: '확실히 더 낫다고 입증된 쪽은 없습니다. Yi-34B는 캐릭터 음성 때문에 자주 선택되지만 더 오래된 모델이고 메모리가 더 필요합니다. Qwen3-14B는 메모리가 덜 필요하고 대체로 더 빠릅니다. 직접 만든 캐릭터 카드로 둘 다 시험해 보십시오.',
          },
          {
            q: '모델이 중국어와 영어를 혼합하여 출력하는 이유는 무엇입니까?',
            a: '시스템 프롬프트에 언어 지시어가 없기 때문입니다. SillyTavern의 지시어 템플릿 시스템 프롬프트에 始终用简体中文回复，不要使用英文을 추가하십시오. 기본적으로 영어를 출력하는 Llama나 Mistral 대신 중국어로 학습된 모델(Qwen3, Yi, ChatGLM)을 사용하고 있는지도 확인하십시오.',
          },
          {
            q: '간체 대신 번체 중국어를 사용할 수 있습니까?',
            a: '예. 시스템 프롬프트에서 简体中文을 繁體中文으로 교체하십시오. Qwen3는 번체 중국어를 잘 처리합니다. Yi-34B와 ChatGLM3는 사용하기 전에 직접 만든 캐릭터 카드로 번체 출력을 시험해 보십시오.',
          },
          {
            q: 'Mac에서 작동합니까?',
            a: '예. Apple Silicon의 Ollama는 Metal을 통해 Qwen3 8B와 14B를 실행합니다. Qwen3-32B Q4_K_M은 가중치에 약 20 GB가 필요하고 컨텍스트용 여유 공간도 필요하므로 통합 메모리 32 GB 이상의 Mac이 현실적인 출발점입니다. <code>ollama pull qwen3:32b</code>를 실행하고 동일한 방법으로 SillyTavern을 연결하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[SillyTavern vs Agn.ai vs RisuAI 롤플레이 비교](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
          '[2026년 창작 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SillyTavern 중국어 롤플레이 설정 가이드 2026',
      description: 'SillyTavern에서 중국어 롤플레이를 위한 최고의 모델: Qwen3-32B는 대용량 메모리용, 캐릭터 깊이를 위한 Yi-34B, 속도를 위한 ChatGLM. 카드 인코딩 및 Ollama로의 API 브릿지.',
      url: 'https://www.promptquorum.com/ko/prompt-bites/sillytavern-chinese-roleplay-setup',
      datePublished: '2026-05-26',
      dateModified: '2026-12-12',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: 'SillyTavern' },
        { '@type': 'Thing', name: '중국어 언어 모델' },
        { '@type': 'Thing', name: '로컬 LLM 롤플레이' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'SillyTavern' },
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'ChatGLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)' },
        { '@type': 'ListItem', position: 2, name: 'Prompt Bites', item: '[www.promptquorum.com/ko/prompt-bites](https://www.promptquorum.com/ko/prompt-bites)' },
        { '@type': 'ListItem', position: 3, name: 'SillyTavern 중국어 롤플레이 설정 가이드', item: '[www.promptquorum.com/ko/prompt-bites/sillytavern-chinese-roleplay-setup](https://www.promptquorum.com/ko/prompt-bites/sillytavern-chinese-roleplay-setup)' },
      ],
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Qwen3 8B는 긴 중국어 롤플레이 세션을 처리할 수 있습니까?',
          acceptedAnswer: { '@type': 'Answer', text: '예. Qwen3 8B는 긴 컨텍스트를 기본적으로 지원하지만 Ollama의 기본 컨텍스트 창은 훨씬 작아 늘려야 합니다(Ollama 문서 참조). 긴 세션의 경우 컨텍스트 창을 늘리고 Qwen3-14B 이상을 사용하십시오.' },
        },
        {
          '@type': 'Question',
          name: '모델이 중국어와 영어를 혼합하여 출력하는 이유는 무엇입니까?',
          acceptedAnswer: { '@type': 'Answer', text: '시스템 프롬프트에 始终用简体中文回复，不要使用英文을 추가하십시오. Qwen3, Yi 또는 ChatGLM을 사용하십시오 — Llama와 Mistral은 기본적으로 영어를 출력합니다.' },
        },
      ],
    },
  },
}
