import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// TEMPORARY placeholder entry — replaced in Phase 3 with the real
// App root, providers, routing, and global styles.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      Nexora frontend is initializing…
    </div>
  </StrictMode>,
)
