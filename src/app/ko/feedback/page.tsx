// App feedback, locale "ko". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('ko')
}

export default function KoFeedbackRoute() {
  return <HubPage lang="ko" />
}
