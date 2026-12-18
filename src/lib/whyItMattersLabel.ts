// Localized prefix for the `whyItMatters` line under numbered items.
const LABELS: Record<string, string> = {
  en: 'Why it matters:',
  de: 'Warum das wichtig ist:',
  fr: 'Pourquoi c’est important :',
  es: 'Por qué importa:',
  pt: 'Por que isso importa:',
  ja: '重要な理由：',
  zh: '为什么重要：',
  ar: 'لماذا يهم:',
  ko: '중요한 이유:',
}

export function whyItMattersLabel(lang: string): string {
  return LABELS[lang] ?? LABELS.en
}
