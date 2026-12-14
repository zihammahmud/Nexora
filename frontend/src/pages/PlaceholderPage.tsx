import { Construction } from 'lucide-react'

import { EmptyState } from '@/components/common/EmptyState'

interface PlaceholderPageProps {
  title: string
  description: string
}

/** TEMPORARY — replaced by real pages in Phases 6–8. */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return <EmptyState icon={Construction} title={title} description={description} />
}
