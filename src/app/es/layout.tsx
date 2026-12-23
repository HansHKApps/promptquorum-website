import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /es: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function EsRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="es">{children}</SiteRootLayout>
}
