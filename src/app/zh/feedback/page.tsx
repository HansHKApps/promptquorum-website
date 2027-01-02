// App feedback, locale "zh". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('zh')
}

export default function ZhFeedbackRoute() {
  return <HubPage lang="zh" />
}
