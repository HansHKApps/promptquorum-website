import { preload } from 'react-dom'
import { SiteRootLayout, siteMetadata } from '@/components/SiteRootLayout'
import '../../fonts/korean-font.css'

// Root layout for /ko: sets <html lang="ko"> in the server HTML (see src/app/(en)/layout.tsx).
// Noto Sans KR is scoped to /ko only: its stylesheet carries hundreds of @font-face rules, so it is
// imported here and not in the shared global CSS. The font is self-hosted (src/fonts/korean-font.css):
// do not switch back to next/font/google, which downloads about 120 font files during each build.
export const metadata = siteMetadata

export default function KoRootLayout({ children }: { children: React.ReactNode }) {
  preload('/fonts/noto-sans-kr-fca78c2ee6cec166.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  return (
    <SiteRootLayout lang="ko">
      <div className="font-korean-vars font-korean-scope">{children}</div>
    </SiteRootLayout>
  )
}
