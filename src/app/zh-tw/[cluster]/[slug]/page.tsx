import { PilotArticle } from '@/components/pilot/PilotArticle'
import { pilotParams } from '@/lib/pilot/config'
import { pilotMetadata } from '@/lib/pilot/metadata'

export const dynamic = 'force-static'
export const dynamicParams = false
export const revalidate = false

type Props = { params: Promise<{ cluster: string; slug: string }> }

export const generateStaticParams = () => pilotParams('zh-tw')

export async function generateMetadata({ params }: Props) {
  const { cluster, slug } = await params
  return pilotMetadata('zh-tw', `/${cluster}/${slug}`)
}

export default async function Page({ params }: Props) {
  const { cluster, slug } = await params
  return <PilotArticle lang="zh-tw" path={`/${cluster}/${slug}`} />
}
