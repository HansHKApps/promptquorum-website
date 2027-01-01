import { PilotRootLayout, pilotRootMetadata } from '@/components/pilot/PilotRootLayout'

export const metadata = pilotRootMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PilotRootLayout lang="zh-tw">{children}</PilotRootLayout>
}
