import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /fr: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function FrRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="fr">{children}</SiteRootLayout>
}
