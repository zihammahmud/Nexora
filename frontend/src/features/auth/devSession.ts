/**
 * TEMPORARY — development-mode session helpers.
 *
 * The development entry on the login page sets a flag so the shell
 * can be entered without a backend. Stored in sessionStorage:
 * survives reloads within the tab, gone when the tab closes.
 *
 * DELETE this file when the real AuthService implementation lands.
 */

const DEV_SESSION_KEY = 'nexora-dev-session'

export function startDevSession(): void {
  window.sessionStorage.setItem(DEV_SESSION_KEY, '1')
}

export function endDevSession(): void {
  window.sessionStorage.removeItem(DEV_SESSION_KEY)
}

export function hasDevSession(): boolean {
  return window.sessionStorage.getItem(DEV_SESSION_KEY) === '1'
}
