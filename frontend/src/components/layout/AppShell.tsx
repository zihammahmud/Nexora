import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { ALL_NAV_ITEMS } from '@/app/navigation'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

import './layout.css'

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  // Close the drawer whenever the route changes (e.g. a nav link inside it).
  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  const currentItem = ALL_NAV_ITEMS.find((item) => item.path === location.pathname)
  const title = currentItem?.label ?? 'Nexora'

  return (
    <div className="shell">
      <aside className="shell__sidebar">
        <Sidebar />
      </aside>

      <div className="shell__main">
        <Topbar title={title} onMenuClick={() => setDrawerOpen(true)} />
        <main className="shell__content">
          <Outlet />
        </main>
      </div>

      {drawerOpen && (
        <div className="shell__drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="shell__drawer-overlay" onClick={() => setDrawerOpen(false)} />
          <div className="shell__drawer-panel">
            <Sidebar onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
