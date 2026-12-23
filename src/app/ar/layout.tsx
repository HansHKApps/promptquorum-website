import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /ar: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function ArRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="ar">{children}</SiteRootLayout>
}
