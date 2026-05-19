import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const METHOD_TABS = [
  { key: 'email',  label: 'Email' },
  { key: 'google', label: 'Google' },
  { key: 'phone',  label: 'Phone' },
]

export default function AuthModal({ open, onClose, defaultTab = 'email' }) {
  const { login, register, loginWithGoogle, sendPhoneOtp, loginWithOtp } = useAuth()

  const [method, setMethod]     = useState(defaultTab)
  const [mode, setMode]         = useState('login')   // 'login' | 'signup'
  const [form, setForm]         = useState({ name: '', email: '', password: '' })
  const [phone, setPhone]       = useState('')
  const [otp, setOtp]           = useState('')
  const [otpSent, setOtpSent]   = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')

  if (!open) return null

  const reset = () => {
    setError('')
    setSuccess('')
    setLoading(false)
  }

  const close = () => { reset(); onClose() }

  function set(field) {
    return (e) => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  /* ── Email / Password ── */
  async function handleEmail(e) {
    e.preventDefault()
    reset()
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
        close()
      } else {
        if (!form.name.trim()) { setError('Name is required'); setLoading(false); return }
        await register(form.name, form.email, form.password)
        // Supabase may require email confirmation — show a message instead of closing
        setSuccess('Account created! Check your email to confirm, then sign in.')
        setMode('login')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* ── Google OAuth — Supabase redirects to Google then back ── */
  async function handleGoogle() {
    reset()
    setLoading(true)
    try {
      await loginWithGoogle()
      // Page will redirect — no need to close modal
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  /* ── Phone OTP — Supabase sends SMS via Twilio ── */
  async function handleSendOtp(e) {
    e.preventDefault()
    if (!phone.trim()) { setError('Enter your phone number with country code (+91...)'); return }
    reset()
    setLoading(true)
    try {
      await sendPhoneOtp(phone)
      setOtpSent(true)
      setSuccess('OTP sent to your phone!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault()
    if (!otp.trim()) { setError('Enter the OTP'); return }
    reset()
    setLoading(true)
    try {
      await loginWithOtp(phone, otp)
      close()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* ── Styles ── */
  const overlay = {
    position: 'fixed', inset: 0,
    background: 'rgba(44,26,23,.55)',
    zIndex: 500,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '1rem',
  }

  const modal = {
    background: 'var(--warm)',
    borderRadius: 'var(--r)',
    width: '100%',
    maxWidth: 440,
    boxShadow: '0 24px 60px rgba(44,26,23,.18)',
    overflow: 'hidden',
  }

  const inp = {
    width: '100%', padding: '.75rem 1rem',
    border: '1px solid var(--border-d)',
    borderRadius: 'var(--r)',
    fontFamily: 'var(--ff-sans)',
    fontSize: '.85rem',
    color: 'var(--bark)',
    background: 'var(--cream)',
    outline: 'none',
    boxSizing: 'border-box',
  }

  const btn = {
    width: '100%', padding: '.85rem',
    background: 'var(--rose-bg)',
    color: '#fff', border: 'none',
    borderRadius: 'var(--r)',
    fontFamily: 'var(--ff-sans)',
    fontSize: '.75rem', letterSpacing: '.12em',
    textTransform: 'uppercase', cursor: 'pointer',
    transition: 'opacity .2s',
    opacity: loading ? .6 : 1,
  }

  const gBtn = {
    ...btn,
    background: 'var(--warm)',
    color: 'var(--bark)',
    border: '1px solid var(--border-d)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem',
  }

  return (
    <div style={overlay} onClick={(e) => e.target === e.currentTarget && close()}>
      <div style={modal}>
        {/* Header */}
        <div style={{
          background: 'var(--cream2)',
          padding: '1.6rem 2rem 1.2rem',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
        }}>
          <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.4rem', fontWeight: 300, color: 'var(--bark)' }}>
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </div>
          <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: '.25rem', letterSpacing: '.08em' }}>
            PhoolAura · Sign in to continue
          </div>
          <button
            onClick={close}
            style={{ position: 'absolute', top: '1.2rem', right: '1.4rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Method tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {METHOD_TABS.map(t => (
            <button
              key={t.key}
              onClick={() => { setMethod(t.key); reset(); setOtpSent(false) }}
              style={{
                flex: 1, padding: '.85rem',
                background: 'none', border: 'none',
                borderBottom: method === t.key ? '2px solid var(--petal)' : '2px solid transparent',
                color: method === t.key ? 'var(--petal)' : 'var(--muted)',
                fontSize: '.72rem', letterSpacing: '.12em', textTransform: 'uppercase',
                cursor: 'pointer', fontFamily: 'var(--ff-sans)',
                transition: 'color .2s, border-color .2s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: '1.6rem 2rem 2rem' }}>
          {error && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fecaca',
              borderRadius: 'var(--r)', padding: '.7rem 1rem',
              fontSize: '.78rem', color: '#991b1b', marginBottom: '1rem',
            }}>
              {error}
            </div>
          )}
          {success && (
            <div style={{
              background: '#f0fdf4', border: '1px solid #bbf7d0',
              borderRadius: 'var(--r)', padding: '.7rem 1rem',
              fontSize: '.78rem', color: '#166534', marginBottom: '1rem',
            }}>
              {success}
            </div>
          )}

          {/* ── Email / Password ── */}
          {method === 'email' && (
            <>
              {/* Login / Signup toggle */}
              <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.4rem', background: 'var(--cream2)', borderRadius: 'var(--r)', padding: '.25rem' }}>
                {['login', 'signup'].map(m => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); reset() }}
                    style={{
                      flex: 1, padding: '.5rem',
                      background: mode === m ? 'var(--warm)' : 'transparent',
                      border: mode === m ? '1px solid var(--border-d)' : '1px solid transparent',
                      borderRadius: 'calc(var(--r) - 2px)',
                      color: mode === m ? 'var(--bark)' : 'var(--muted)',
                      fontSize: '.72rem', letterSpacing: '.1em', textTransform: 'uppercase',
                      cursor: 'pointer', fontFamily: 'var(--ff-sans)',
                    }}
                  >
                    {m === 'login' ? 'Sign In' : 'Sign Up'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleEmail} style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
                {mode === 'signup' && (
                  <input
                    style={inp} placeholder="Full name"
                    value={form.name} onChange={set('name')} required
                  />
                )}
                <input
                  style={inp} type="email" placeholder="Email address"
                  value={form.email} onChange={set('email')} required
                />
                <input
                  style={inp} type="password" placeholder="Password (min. 6 chars)"
                  value={form.password} onChange={set('password')} required minLength={6}
                />
                <button style={btn} type="submit" disabled={loading}>
                  {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </form>
            </>
          )}

          {/* ── Google ── */}
          {method === 'google' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '.5rem' }}>
              <p style={{ fontSize: '.83rem', color: 'var(--muted)', lineHeight: 1.6, textAlign: 'center' }}>
                Sign in securely with your Google account. No password needed.
              </p>
              <button style={gBtn} onClick={handleGoogle}>
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
                Continue with Google
              </button>
              <p style={{ fontSize: '.72rem', color: 'var(--muted)', textAlign: 'center', letterSpacing: '.06em' }}>
                Requires Google OAuth credentials in your .env file.
              </p>
            </div>
          )}

          {/* ── Phone OTP ── */}
          {method === 'phone' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '.5rem' }}>
              {!otpSent ? (
                <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
                  <input
                    style={inp}
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                  <button style={btn} type="submit" disabled={loading}>
                    {loading ? 'Sending…' : 'Send OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
                  <p style={{ fontSize: '.8rem', color: 'var(--muted)' }}>
                    OTP sent to <strong>{phone}</strong>
                  </p>
                  <input
                    style={{ ...inp, letterSpacing: '.3em', textAlign: 'center', fontSize: '1.2rem' }}
                    placeholder="000000"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    required
                  />
                  <button style={btn} type="submit" disabled={loading}>
                    {loading ? 'Verifying…' : 'Verify & Sign In'}
                  </button>
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', color: 'var(--petal)', cursor: 'pointer', fontSize: '.75rem', letterSpacing: '.1em' }}
                    onClick={() => { setOtpSent(false); setOtp(''); reset() }}
                  >
                    Change number
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Footer note */}
          {method === 'email' && (
            <p style={{ marginTop: '1.2rem', fontSize: '.7rem', color: 'var(--muted)', textAlign: 'center', lineHeight: 1.6 }}>
              By continuing you agree to our{' '}
              <span style={{ color: 'var(--petal)', cursor: 'pointer' }}>Terms</span> &{' '}
              <span style={{ color: 'var(--petal)', cursor: 'pointer' }}>Privacy Policy</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
