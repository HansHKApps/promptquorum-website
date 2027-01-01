// App feedback, locale "pt". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('pt')
}

export default function PtFeedbackRoute() {
  return <HubPage lang="pt" />
}
