import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /pt: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function PtRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="pt">{children}</SiteRootLayout>
}
