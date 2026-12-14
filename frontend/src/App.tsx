// TEMPORARY placeholder — replaced in Phase 4 with routes + login flow.
// Exists now only so the design system can be verified end-to-end.
import { useTheme } from '@/app/providers/ThemeProvider'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-text-primary)',
      }}
    >
      <button
        type="button"
        onClick={toggleTheme}
        style={{
          padding: 'var(--space-3) var(--space-6)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-text-primary)',
          cursor: 'pointer',
        }}
      >
        Nexora design system ready — theme: {theme} (click to toggle)
      </button>
    </main>
  )
}
