import { NavLink } from 'react-router-dom'

import { NAV_ITEMS, SETTINGS_ITEM, type NavItem } from '@/app/navigation'

import './layout.css'

interface SidebarProps {
  /** Called after any nav link is clicked — the drawer uses this to close. */
  onNavigate?: () => void
}

function navLinkClass(isActive: boolean): string {
  return isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
}

function SidebarLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) => navLinkClass(isActive)}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{item.label}</span>
    </NavLink>
  )
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <div className="sidebar">
      <NavLink to="/" onClick={onNavigate} className="sidebar__brand">
        <img src="/logo.svg" alt="" width={32} height={32} />
        <span>Nexora</span>
      </NavLink>

      <nav className="sidebar__nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <SidebarLink key={item.path} item={item} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="sidebar__footer">
        <SidebarLink item={SETTINGS_ITEM} onNavigate={onNavigate} />
      </div>
    </div>
  )
}
