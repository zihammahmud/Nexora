/**
 * Central route registry for Nexora.
 *
 * All route paths live here — components must import from this file
 * instead of writing path strings, so future renames touch one place.
 *
 * Note: only `login` and `overview` are currently wired in App.tsx.
 * The remaining workspace routes are registered as their pages are
 * implemented in Phases 5–8.
 */
export const ROUTES = {
  login: '/login',
  overview: '/',
  graph: '/graph',
  documents: '/documents',
  search: '/search',
  assistant: '/assistant',
  connections: '/connections',
  insights: '/insights',
  settings: '/settings',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]
