// Content rules for app feedback, locale "fr". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('fr')
}

export default function FrFeedbackRulesRoute() {
  return <RulesPage lang="fr" />
}
