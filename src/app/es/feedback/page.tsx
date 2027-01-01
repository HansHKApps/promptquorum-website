// App feedback, locale "es". Shared page: src/components/app-feedback/HubPage.tsx.
import type { Metadata } from 'next'
import { HubPage, hubMetadata } from '@/components/app-feedback/HubPage'

export async function generateMetadata(): Promise<Metadata> {
  return hubMetadata('es')
}

export default function EsFeedbackRoute() {
  return <HubPage lang="es" />
}
