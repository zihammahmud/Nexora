/**
 * AuthService — the contract between the login UI and the future
 * FastAPI authentication backend.
 *
 * IMPORTANT: There is intentionally NO mock implementation that
 * accepts credentials. Signing in is impossible until the real
 * backend exists; the UI surfaces that as an explicit state instead
 * of pretending.
 */

export interface AuthCredentials {
  email: string
  password: string
}

export interface AuthSession {
  userId: string
  email: string
  startedAt: string
}

export interface AuthService {
  signIn(credentials: AuthCredentials): Promise<AuthSession>
  register(credentials: AuthCredentials): Promise<AuthSession>
}

/**
 * Thrown by every method until a real AuthService implementation is
 * provided. The UI catches this exact class to render its
 * "service not configured" state.
 */
export class AuthServiceUnavailableError extends Error {
  readonly code = 'AUTH_SERVICE_UNAVAILABLE' as const

  constructor() {
    super('Authentication service is not configured.')
    this.name = 'AuthServiceUnavailableError'
  }
}

/**
 * Placeholder implementation: every call rejects with
 * AuthServiceUnavailableError. Swap this for a real implementation
 * (fetching the FastAPI `/auth` endpoints) when the backend lands —
 * no UI changes will be needed.
 */
export function createUnavailableAuthService(): AuthService {
  const reject = (): Promise<never> => Promise.reject(new AuthServiceUnavailableError())
  return {
    signIn: reject,
    register: reject,
  }
}

/** The auth service the app uses today. */
export const authService: AuthService = createUnavailableAuthService()
