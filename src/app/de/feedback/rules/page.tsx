// Content rules for app feedback, locale "de". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('de')
}

export default function DeFeedbackRulesRoute() {
  return <RulesPage lang="de" />
}
