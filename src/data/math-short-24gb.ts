// "Can a 24 GB GPU run a 70B model?" Short, one per site language (PromptQuorum channel).
// IDs, titles and lengths checked against YouTube on 2026-12-11. Thumbnails: public/video-thumbs/<id>.jpg.

export const MATH_SHORT_24GB: Record<string, { id: string; seconds: number; title: string }> = {
  en: { id: '4ZlZyQJK3jA', seconds: 33, title: 'Can a 24 GB GPU run a 70B model? Do the math' },
  de: { id: 'nQ2HvqsZAnA', seconds: 38, title: 'Passt ein 70B-Modell auf 24 GB? Rechne nach' },
  fr: { id: 'QcEJWlmh9ZA', seconds: 36, title: 'Un modèle 70B tient-il sur 24 Go ? Fais le calcul' },
  es: { id: 'bQP6SYEjYPs', seconds: 38, title: '¿Cabe un modelo 70B en 24 GB? Haz la cuenta' },
  pt: { id: 'YT-0qO_MGG4', seconds: 38, title: 'Um modelo 70B cabe em 24 GB? Faça a conta' },
  ja: { id: 'N0zUFOEe-x8', seconds: 41, title: '24GBのGPUで70Bモデルは動く？計算してみた' },
  ko: { id: 'T7dz6Ea1Vg0', seconds: 39, title: '70B 모델, 24GB로 돌아갈까? 직접 계산해 보세요' },
  zh: { id: '6nPxUw-AVkU', seconds: 37, title: '24GB显卡能跑70B模型吗？算一算' },
  ar: { id: 'a2iynvg7iD0', seconds: 43, title: 'هل يشغّل 24 GB نموذج 70B؟ احسبها' },
}

/** Page slug → placement ('afterIntro' or the section key it follows). */
export const MATH_SHORT_24GB_PAGES: Record<string, string> = {
  'local-llm-hardware-guide': 'vramTiers',
  'vram-for-70b-model': 'afterIntro',
}
