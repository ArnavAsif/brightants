import type { Metadata } from 'next'
import { getPortfolioItems } from '@/lib/db'
import PortfolioListClient, {
  type SerializedPortfolioItem,
} from './PortfolioListClient'

export const metadata: Metadata = { title: 'Portfolio' }
export const dynamic = 'force-dynamic'

export default async function AdminPortfolioPage() {
  const items = await getPortfolioItems()

  const serialized: SerializedPortfolioItem[] = items.map((item) => {
    let tags: string[] = []
    try {
      const parsed = JSON.parse(item.tags)
      if (Array.isArray(parsed)) tags = parsed.map(String)
    } catch {
      tags = []
    }
    return {
      id: item.id,
      slug: item.slug,
      title: item.title,
      client: item.client,
      category: item.category,
      description: item.description,
      tags,
      coverImage: item.coverImage,
      featured: item.featured,
      order: item.order,
      published: item.published,
    }
  })

  return <PortfolioListClient initialItems={serialized} />
}
