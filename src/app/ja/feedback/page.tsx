// App feedback, locale "ja". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('ja')
}

export default function JaFeedbackRoute() {
  return <HubPage lang="ja" />
}
