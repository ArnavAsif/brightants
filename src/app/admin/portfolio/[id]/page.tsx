import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPortfolioItemById } from '@/lib/db'
import PortfolioForm from '../PortfolioForm'

export const metadata: Metadata = { title: 'Edit Portfolio Project' }
export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditPortfolioPage({ params }: Props) {
  const { id } = await params
  const item = await getPortfolioItemById(id)
  if (!item) notFound()

  let tags: string[] = []
  try {
    const parsed = JSON.parse(item.tags)
    if (Array.isArray(parsed)) tags = parsed.map(String)
  } catch {
    tags = []
  }

  let images: string[] = []
  try {
    const parsed = JSON.parse(item.images)
    if (Array.isArray(parsed)) images = parsed.map(String).filter(Boolean)
  } catch {
    images = []
  }

  return (
    <PortfolioForm
      initialData={{
        id: item.id,
        title: item.title,
        slug: item.slug,
        client: item.client,
        category: item.category,
        description: item.description,
        challenge: item.challenge ?? '',
        solution: item.solution ?? '',
        tags: tags.join(', '),
        coverImage: item.coverImage ?? '',
        images,
        link: item.link ?? '',
        featured: item.featured,
        order: item.order,
        published: item.published,
      }}
    />
  )
}
