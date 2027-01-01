// Content rules for app feedback, locale "ko". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('ko')
}

export default function KoFeedbackRulesRoute() {
  return <RulesPage lang="ko" />
}
