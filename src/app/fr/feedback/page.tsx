// App feedback, locale "fr". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('fr')
}

export default function FrFeedbackRoute() {
  return <HubPage lang="fr" />
}
