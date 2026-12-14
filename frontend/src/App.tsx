import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ROUTES } from '@/app/routes'
import { hasDevSession } from '@/features/auth/devSession'
import Login from '@/pages/Login'

/** TEMPORARY workspace placeholder — replaced by the real app shell in Phase 5. */
function WorkspacePlaceholder() {
  return (
    <main style={{ padding: 'var(--space-8)', color: 'var(--color-text-primary)' }}>
      <h1>Nexora workspace</h1>
      <p>Application shell arrives in Phase 5.</p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.login} element={<Login />} />

        {/* Guarded: without a dev session (or, later, a real auth session),
            the workspace redirects to login. */}
        <Route
          path={ROUTES.overview}
          element={hasDevSession() ? <WorkspacePlaceholder /> : <Navigate to={ROUTES.login} replace />}
        />

        {/* Unknown URLs fall back to the workspace (which re-guards). */}
        <Route path="*" element={<Navigate to={ROUTES.overview} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
