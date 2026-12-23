// Prompt Bites Hub page metadata — optimizable by /geo-meta-optimizer
// All 9 languages must remain in sync. Interpolate {{count}} at runtime.

type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

export interface HubMetadataConfig {
  titles: Partial<Record<Lang, string>>
  descriptions: Partial<Record<Lang, string>>
}

// Optimized: GSC-based meta pass on the Prompt Bites hub, all 9 languages (2026-12-23)
// Format: {{count}} is replaced at runtime with PROMPT_BITES_PUBLISHED_SLUGS.size
export const HUB_METADATA: HubMetadataConfig = {
  titles: {
    en: 'Which Local LLM Fits Your VRAM? {{count}} Quick Answers',
    de: 'Lokales LLM: {{count}} Kurzantworten zu VRAM, Ollama & GPUs',
    fr: 'LLM local : {{count}} réponses rapides sur VRAM, Ollama, GPU',
    ja: 'ローカルLLM早わかり：VRAM・Ollama・GPUの{{count}}問',
    zh: '本地 LLM 速答：显存、Ollama、GPU {{count}} 问',
    es: 'LLM local: {{count}} respuestas rápidas sobre VRAM, Ollama y GPU',
    pt: 'LLM local: {{count}} respostas rápidas sobre VRAM, Ollama e GPU',
    ar: 'إجابات سريعة عن LLM المحلي: {{count}} سؤالاً عن VRAM وOllama',
    ko: '로컬 LLM 빠른 답변: VRAM·Ollama·GPU 질문 {{count}}개',
  },
  descriptions: {
    en: '{{count}} quick answers on local LLMs: which model fits 4–32 GB VRAM, Ollama vs LM Studio, Q4_K_M quantization, GPU picks by budget and setup fixes.',
    de: '{{count}} Kurzantworten zu lokalen LLMs: welches Modell in 4–32 GB VRAM passt, Ollama vs. LM Studio, Q4_K_M-Quantisierung, GPU-Wahl nach Budget, DSGVO.',
    fr: '{{count}} réponses rapides sur les LLM locaux : quel modèle pour 4 à 32 Go de VRAM, Ollama ou LM Studio, quantification Q4_K_M, GPU selon le budget, RGPD.',
    ja: 'ローカルLLMの{{count}}の短答集。VRAM 4〜32GBで動くモデル、OllamaとLM Studioの違い、Q4_K_M量子化、日本の価格でのGPU選び、日本語に強いモデルまで。',
    zh: '{{count}} 个本地 LLM 简短问答：4–32 GB 显存能跑哪些模型、Ollama 与 LM Studio 对比、Q4_K_M 量化、按预算选 GPU，以及中国大陆部署与中文提示词。',
    es: '{{count}} respuestas rápidas sobre LLM local: qué modelo cabe en 4–32 GB de VRAM, Ollama o LM Studio, cuantización Q4_K_M, GPU según presupuesto y RGPD.',
    pt: '{{count}} respostas rápidas sobre LLM local: qual modelo cabe em 4–32 GB de VRAM, Ollama ou LM Studio, quantização Q4_K_M, GPU por orçamento e LGPD.',
    ar: '{{count}} إجابة قصيرة عن نماذج LLM المحلية: أي نموذج يناسب 4–32 جيجابايت من VRAM، وOllama مقابل LM Studio، وتكميم Q4_K_M، واختيار GPU بأسعار الخليج.',
    ko: '로컬 LLM 단답 {{count}}개: VRAM 4~32GB에 맞는 모델, Ollama와 LM Studio 비교, Q4_K_M 양자화, 예산별 GPU 선택, 한국어에 강한 로컬 모델까지.',
  },
}

export function getHubMetadata(count: number): HubMetadataConfig {
  const interpolate = (template: string) => template.replace(/\{\{count\}\}/g, count.toString())

  return {
    titles: Object.fromEntries(
      Object.entries(HUB_METADATA.titles).map(([lang, title]) => [lang, interpolate(title)])
    ) as Partial<Record<Lang, string>>,
    descriptions: Object.fromEntries(
      Object.entries(HUB_METADATA.descriptions).map(([lang, desc]) => [lang, interpolate(desc)])
    ) as Partial<Record<Lang, string>>,
  }
}
