import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, Moon, Sun } from 'lucide-react'

import { ROUTES } from '@/app/routes'
import { useTheme } from '@/app/providers/ThemeProvider'
import { endDevSession } from '@/features/auth/devSession'

import './layout.css'

export function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return

    const handlePointer = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const handleSignOut = () => {
    endDevSession()
    navigate(ROUTES.login)
  }

  return (
    <div className="profile" ref={containerRef}>
      <button
        type="button"
        className="profile__trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
      >
        <span className="profile__avatar" aria-hidden="true">D</span>
        <span>Developer</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <div className="profile__menu" role="menu">
          <span className="profile__badge">Development mode — no backend</span>

          <button type="button" className="profile__item" onClick={toggleTheme}>
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
            Switch to {theme === 'dark' ? 'light' : 'dark'} theme
          </button>

          <div className="profile__divider" />

          <button type="button" className="profile__item" onClick={handleSignOut}>
            <LogOut size={16} aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
