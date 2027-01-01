// Content rules for app feedback, locale "es". Shared page: src/components/app-feedback/RulesPage.tsx.
import type { Metadata } from 'next'
import { RulesPage, rulesMetadata } from '@/components/app-feedback/RulesPage'

export async function generateMetadata(): Promise<Metadata> {
  return rulesMetadata('es')
}

export default function EsFeedbackRulesRoute() {
  return <RulesPage lang="es" />
}
