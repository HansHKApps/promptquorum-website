// App feedback, locale "en". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('en')
}

export default function EnFeedbackRoute() {
  return <HubPage lang="en" />
}
