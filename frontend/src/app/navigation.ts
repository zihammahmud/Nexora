import {
  FolderOpen,
  GitFork,
  Home,
  LineChart,
  Search,
  Settings,
  Sparkles,
  Waypoints,
  type LucideIcon,
} from 'lucide-react'

import { ROUTES, type RoutePath } from '@/app/routes'

export interface NavItem {
  path: RoutePath
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { path: ROUTES.overview, label: 'Overview', icon: Home },
  { path: ROUTES.graph, label: 'Knowledge Graph', icon: Waypoints },
  { path: ROUTES.documents, label: 'Documents', icon: FolderOpen },
  { path: ROUTES.search, label: 'Semantic Search', icon: Search },
  { path: ROUTES.assistant, label: 'Research Assistant', icon: Sparkles },
  { path: ROUTES.connections, label: 'Connection Explorer', icon: GitFork },
  { path: ROUTES.insights, label: 'Insights', icon: LineChart },
]

export const SETTINGS_ITEM: NavItem = {
  path: ROUTES.settings,
  label: 'Settings',
  icon: Settings,
}

/** Every navigable item — used for title lookup in the shell. */
export const ALL_NAV_ITEMS: NavItem[] = [...NAV_ITEMS, SETTINGS_ITEM]
