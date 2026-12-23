import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for the unprefixed English routes. Each language folder (src/app/de, …) has its own
// root layout, so the server HTML carries the right <html lang/dir> for every locale.
export const metadata = siteMetadata

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="en">{children}</SiteRootLayout>
}
