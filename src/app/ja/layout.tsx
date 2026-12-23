import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /ja: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function JaRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="ja">{children}</SiteRootLayout>
}
