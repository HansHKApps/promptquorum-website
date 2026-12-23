import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'

// Root layout for /zh: sets <html lang/dir> in the server HTML (see src/app/(en)/layout.tsx).
export const metadata = siteMetadata

export default function ZhRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteRootLayout lang="zh">{children}</SiteRootLayout>
}
