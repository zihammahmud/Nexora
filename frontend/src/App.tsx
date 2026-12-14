import type { ReactElement } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ROUTES } from '@/app/routes'
import { AppShell } from '@/components/layout/AppShell'
import { hasDevSession } from '@/features/auth/devSession'
import Login from '@/pages/Login'
import { PlaceholderPage } from '@/pages/PlaceholderPage'

/** Guard: without a dev session (later: a real auth session), workspace → login. */
function RequireDevSession({ children }: { children: ReactElement }) {
  return hasDevSession() ? children : <Navigate to={ROUTES.login} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.login} element={<Login />} />

        <Route
          element={
            <RequireDevSession>
              <AppShell />
            </RequireDevSession>
          }
        >
          <Route
            path={ROUTES.overview}
            element={<PlaceholderPage title="Overview" description="Your knowledge at a glance — arriving in Phase 6." />}
          />
          <Route
            path={ROUTES.graph}
            element={<PlaceholderPage title="Knowledge Graph" description="Interactive relationship graph — arriving in Phase 6." />}
          />
          <Route
            path={ROUTES.documents}
            element={<PlaceholderPage title="Documents" description="Document library — arriving in Phase 6." />}
          />
          <Route
            path={ROUTES.search}
            element={<PlaceholderPage title="Semantic Search" description="Meaning-based search — arriving in Phase 7." />}
          />
          <Route
            path={ROUTES.assistant}
            element={<PlaceholderPage title="Research Assistant" description="Evidence-based Q&A — arriving in Phase 7." />}
          />
          <Route
            path={ROUTES.connections}
            element={<PlaceholderPage title="Connection Explorer" description="Why-are-X-and-Y-related paths — arriving in Phase 7." />}
          />
          <Route
            path={ROUTES.insights}
            element={<PlaceholderPage title="Insights" description="Knowledge evolution and gaps — arriving in Phase 8." />}
          />
          <Route
            path={ROUTES.settings}
            element={<PlaceholderPage title="Settings" description="Appearance, preferences, account — arriving in Phase 8." />}
          />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.overview} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
