import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import './primitives.css'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
}

/** Standard "nothing here yet" panel — every list/workspace uses this pattern. */
export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <Icon size={32} strokeWidth={1.5} aria-hidden="true" className="empty-state__icon" />
      <div className="empty-state__title" role="heading" aria-level={2}>
        {title}
      </div>
      {description && <p className="empty-state__description">{description}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  )
}
