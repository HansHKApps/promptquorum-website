// App feedback, locale "de". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('de')
}

export default function DeFeedbackRoute() {
  return <HubPage lang="de" />
}
