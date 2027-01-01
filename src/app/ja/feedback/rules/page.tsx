// Content rules for app feedback, locale "ja". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('ja')
}

export default function JaFeedbackRulesRoute() {
  return <RulesPage lang="ja" />
}
