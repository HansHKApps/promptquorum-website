// Content rules for app feedback, locale "zh". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('zh')
}

export default function ZhFeedbackRulesRoute() {
  return <RulesPage lang="zh" />
}
