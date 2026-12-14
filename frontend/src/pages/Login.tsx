
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  GitBranch,
  Lock,
  Mail,
  Search,
  UserPlus,
} from 'lucide-react'

import { ROUTES } from '@/app/routes'
import { Button } from '@/components/common/Button'
import { startDevSession } from '@/features/auth/devSession'
import {
  authService,
  AuthServiceUnavailableError,
} from '@/features/auth/services/authService'

import './Login.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [serviceError, setServiceError] = useState('')
  const [registerNotice, setRegisterNotice] = useState(false)

  const validate = (): boolean => {
    const nextEmailError = !email
      ? 'Email is required.'
      : !EMAIL_PATTERN.test(email)
        ? 'Enter a valid email address.'
        : ''

    const nextPasswordError = !password
      ? 'Password is required.'
      : password.length < 8
        ? 'Password must be at least 8 characters.'
        : ''

    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)

    return nextEmailError === '' && nextPasswordError === ''
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setServiceError('')

    if (!validate()) return

    try {
      // With the current unavailable service this always throws —
      // the success path exists only for the future real backend.
      await authService.signIn({ email, password })
      navigate(ROUTES.overview)
    } catch (error) {
      if (error instanceof AuthServiceUnavailableError) {
        setServiceError(
          'Authentication is not available yet — the backend API is not connected. ' +
            'Use development mode below to explore the interface.',
        )
      }
    }
  }

  const handleDevEntry = () => {
    startDevSession()
    navigate(ROUTES.overview)
  }

  return (
    <div className="login">
      {/* Brand panel — hidden on narrow screens */}
      <aside className="login__brand" aria-hidden="true">
        <img className="login__brand-logo" src="/logo.svg" alt="" />

        <div>
          <h1 className="login__brand-title">Nexora</h1>
          <p className="login__brand-tagline">
            Your knowledge, connected. An AI-powered engine that turns your
            documents into a living, explorable graph.
          </p>
        </div>

        <ul className="login__brand-points">
          <li>
            <Search size={16} aria-hidden="true" />
            Meaning-based semantic search
          </li>
          <li>
            <GitBranch size={16} aria-hidden="true" />
            Relationship-first knowledge graph
          </li>
          <li>
            <AlertTriangle size={16} aria-hidden="true" />
            Every answer traced to its sources
          </li>
        </ul>
      </aside>

      {/* Form panel */}
      <main className="login__panel">
        <section className="login__card" aria-labelledby="login-heading">
          <div>
            <h2 id="login-heading" className="login__heading">
              Sign in
            </h2>
            <p className="login__subheading">
              Access your personal knowledge engine.
            </p>
          </div>

          {serviceError !== '' && (
            <div className="login__alert" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{serviceError}</span>
            </div>
          )}

          <form className="login__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="login-email">
                Email
              </label>

              <div className="field__control">
                <Mail className="field__icon" size={16} aria-hidden="true" />
                <input
                  id="login-email"
                  className="field__input"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={emailError !== ''}
                  aria-describedby={
                    emailError !== '' ? 'login-email-error' : undefined
                  }
                />
              </div>

              {emailError !== '' && (
                <span className="field__error" id="login-email-error">
                  {emailError}
                </span>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="login-password">
                Password
              </label>

              <div className="field__control">
                <Lock className="field__icon" size={16} aria-hidden="true" />
                <input
                  id="login-password"
                  className="field__input"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={passwordError !== ''}
                  aria-describedby={
                    passwordError !== '' ? 'login-password-error' : undefined
                  }
                />
              </div>

              {passwordError !== '' && (
                <span className="field__error" id="login-password-error">
                  {passwordError}
                </span>
              )}
            </div>

            <div className="login__actions">
              <Button type="submit">Sign in</Button>
            </div>
          </form>

          <div className="login__divider">or</div>

          <div className="login__actions">
            <Button variant="ghost" onClick={handleDevEntry}>
              <ArrowRight size={16} aria-hidden="true" />
              Continue in development mode
            </Button>
          </div>

          <div className="login__footer">
            <UserPlus size={16} aria-hidden="true" />
            <span>No account?</span>
            <button type="button" onClick={() => setRegisterNotice(true)}>
              Create one
            </button>
          </div>

          {registerNotice && (
            <div className="login__alert" role="status">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>
                Registration is unavailable — the backend is not connected yet.
              </span>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
