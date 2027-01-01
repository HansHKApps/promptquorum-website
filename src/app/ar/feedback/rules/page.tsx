// Content rules for app feedback, locale "ar". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('ar')
}

export default function ArFeedbackRulesRoute() {
  return <RulesPage lang="ar" />
}
