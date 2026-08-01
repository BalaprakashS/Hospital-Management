import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaHeartbeat, FaEnvelope, FaLock, FaUserShield, FaUser,
  FaExclamationCircle, FaCheckCircle, FaUserPlus,
} from 'react-icons/fa'

// The two built-in demo accounts always work, regardless of what's in localStorage.
const DEMO_ACCOUNTS = {
  admin: { email: 'admin@gmail.com', password: 'admin123' },
  user: { email: 'user@gmail.com', password: 'user123' },
}

const REMEMBER_KEY = 'medcare_remember'
const USERS_KEY = 'medcare_users'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getRegisteredUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

export default function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Pre-fill from a previously saved sign-in, if the user opted in.
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(REMEMBER_KEY) || 'null')
    if (saved) {
      setEmail(saved.email || '')
      setPassword(saved.password || '')
      setRole(saved.role || 'admin')
      setRememberMe(true)
    }
  }, [])

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setSuccess('')
    setPassword('')
    setConfirmPassword('')
  }

  const handleSignIn = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      // Any email/password combination is accepted — the demo accounts and
      // any account created via Sign Up work too, they're just not required.
      const normalizedEmail = email.trim().toLowerCase()
      localStorage.setItem('medcare_auth', JSON.stringify({ role, email: normalizedEmail }))

      if (rememberMe) {
        localStorage.setItem(REMEMBER_KEY, JSON.stringify({ email, password, role }))
      } else {
        localStorage.removeItem(REMEMBER_KEY)
      }

      navigate(role === 'admin' ? '/admin' : '/user')
      setLoading(false)
    }, 400)
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!email || !password || !confirmPassword) {
      setError('Please fill in every field.')
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const normalizedEmail = email.trim().toLowerCase()
    if (Object.values(DEMO_ACCOUNTS).some((d) => d.email === normalizedEmail)) {
      setError('That email is reserved for the demo account. Please use another.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      const registered = getRegisteredUsers()
      if (registered.some((u) => u.email === normalizedEmail && u.role === role)) {
        setError('An account with this email and role already exists. Please sign in instead.')
        setLoading(false)
        return
      }

      const next = [...registered, { email: normalizedEmail, password, role }]
      localStorage.setItem(USERS_KEY, JSON.stringify(next))

      setSuccess('Account created! You can now sign in below.')
      setMode('signin')
      setPassword('')
      setConfirmPassword('')
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen w-full flex bg-navy relative overflow-hidden">
      {/* Left: illustration / brand panel */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-navy via-navy-light to-clinical-dark overflow-hidden">
        <div className="flex items-center gap-3 relative z-10">
          <FaHeartbeat className="text-pulse text-3xl" />
          <span className="text-white font-display font-bold text-2xl">MedCare+</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-white font-display font-bold text-4xl leading-tight">
            Care coordinated,<br />data connected.
          </h2>
          <p className="text-white/60 mt-4 text-sm leading-relaxed">
            A unified workspace for administrators and patients to manage
            records, doctors, and appointments — all in one place.
          </p>
        </div>

        {/* Animated pulse line — signature element */}
        <svg viewBox="0 0 600 120" className="relative z-10 w-full h-24" preserveAspectRatio="none">
          <polyline
            points="0,60 80,60 110,20 140,100 170,40 200,60 600,60"
            fill="none"
            stroke="#2EC4B6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1000"
            className="animate-pulseLine"
          />
        </svg>

        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-clinical/20 blur-3xl" />
        <div className="absolute top-10 -left-16 w-64 h-64 rounded-full bg-pulse/10 blur-3xl" />
      </div>

      {/* Right: auth form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-mist">
        <div className="w-full max-w-md animate-fadeUp">
          <div className="flex lg:hidden items-center gap-3 justify-center mb-8">
            <FaHeartbeat className="text-clinical text-3xl" />
            <span className="text-navy font-display font-bold text-2xl">MedCare+</span>
          </div>

          <div className="card p-8">
            {/* Sign In / Sign Up tabs */}
            <div className="grid grid-cols-2 gap-2 bg-mist rounded-xl p-1 mb-6">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors
                  ${mode === 'signin' ? 'bg-white text-clinical shadow-card' : 'text-slate-500 hover:text-navy'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors
                  ${mode === 'signup' ? 'bg-white text-clinical shadow-card' : 'text-slate-500 hover:text-navy'}`}
              >
                Sign Up
              </button>
            </div>

            <h1 className="text-2xl font-display font-bold text-navy">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {mode === 'signin'
                ? 'Sign in with any email and password to continue.'
                : 'Sign up to save your own account for next time.'}
            </p>

            {error && (
              <div className="mt-5 flex items-start gap-2 bg-alert/10 text-alert text-sm rounded-xl px-4 py-3">
                <FaExclamationCircle className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="mt-5 flex items-start gap-2 bg-pulse/10 text-pulse text-sm rounded-xl px-4 py-3">
                <FaCheckCircle className="mt-0.5 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {/* autoComplete="on" plus username/current-password fields let the
                browser's own password manager offer to save these credentials. */}
            <form
              onSubmit={mode === 'signin' ? handleSignIn : handleSignUp}
              autoComplete="on"
              className="mt-6 space-y-4"
            >
              <div>
                <label htmlFor="email" className="text-sm font-medium text-navy">Email</label>
                <div className="relative mt-1">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                  <input
                    id="email"
                    name="username"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="input-field pl-9"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="text-sm font-medium text-navy">Password</label>
                <div className="relative mt-1">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-9"
                  />
                </div>
              </div>

              {mode === 'signup' && (
                <div>
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-navy">Confirm Password</label>
                  <div className="relative mt-1">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="input-field pl-9"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-navy">
                  {mode === 'signin' ? 'Login as' : 'Register as'}
                </label>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors
                      ${role === 'admin' ? 'bg-clinical text-white border-clinical' : 'border-slate-200 text-slate-600 hover:border-clinical/50'}`}
                  >
                    <FaUserShield /> Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('user')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors
                      ${role === 'user' ? 'bg-clinical text-white border-clinical' : 'border-slate-200 text-slate-600 hover:border-clinical/50'}`}
                  >
                    <FaUser /> User
                  </button>
                </div>
              </div>

              {mode === 'signin' && (
                <label className="flex items-center gap-2 text-sm text-slate-600 select-none cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-clinical focus:ring-clinical/30"
                  />
                  Remember me &amp; save password on this device
                </label>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70">
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : mode === 'signin' ? (
                  'Sign In'
                ) : (
                  <>
                    <FaUserPlus /> Create Account
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-400 space-y-1">
              <p className="font-medium text-slate-500">Try it instantly</p>
              <p>Any email + password works — pick Admin or User above and sign in.</p>
              <p>Or use the demo accounts: admin@gmail.com / admin123, user@gmail.com / user123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
