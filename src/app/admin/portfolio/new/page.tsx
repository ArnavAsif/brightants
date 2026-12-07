import type { Metadata } from 'next'
import PortfolioForm from '../PortfolioForm'

export const metadata: Metadata = { title: 'New Portfolio Project' }

export default function NewPortfolioItemPage() {
  return <PortfolioForm />
}
