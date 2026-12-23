import NotFound, { metadata as notFoundMetadata } from '@/app/(en)/not-found'
import { SiteRootLayout } from '@/components/SiteRootLayout'

// 404 for URLs that match no route. The app has one root layout per language folder, so there is
// no single layout to compose this page from (Next.js global-not-found convention).
export const metadata = notFoundMetadata

export default function GlobalNotFound() {
  return (
    <SiteRootLayout lang="en">
      <NotFound />
    </SiteRootLayout>
  )
}
