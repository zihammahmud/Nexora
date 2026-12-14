import { Menu } from 'lucide-react'

import { ProfileMenu } from './ProfileMenu'

import './layout.css'

interface TopbarProps {
  title: string
  onMenuClick: () => void
}

export function Topbar({ title, onMenuClick }: TopbarProps) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn topbar__menu-btn"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        <Menu size={20} aria-hidden="true" />
      </button>

      <h1 className="topbar__title">{title}</h1>

      <div className="topbar__actions">
        <ProfileMenu />
      </div>
    </header>
  )
}
