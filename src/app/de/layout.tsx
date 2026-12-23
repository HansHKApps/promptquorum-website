import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /de: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function DeRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="de">{children}</SiteRootLayout>
}
