// Content rules for app feedback, locale "en". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('en')
}

export default function EnFeedbackRulesRoute() {
  return <RulesPage lang="en" />
}
