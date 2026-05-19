/**
 * src/context/AuthContext.jsx  — Supabase Auth edition
 *
 * Supabase handles all of:
 *   ✅ Password hashing (bcrypt internally)
 *   ✅ JWT issuance + refresh token rotation
 *   ✅ Session persistence (localStorage via Supabase client)
 *   ✅ Token expiry + silent refresh every hour
 *   ✅ Google OAuth flow
 *   ✅ Phone OTP via SMS (Twilio, configured in Supabase Dashboard)
 *
 * We just subscribe to onAuthStateChange and maintain React state.
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { authApi }  from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children, onShowAuth }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  // ── Bootstrap: check for existing session on app load ───────────────────
  useEffect(() => {
    // getSession() reads from localStorage synchronously
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session) {
        await hydrateUser(session)
      }
      setLoading(false)
    })

    // Subscribe to auth state changes:
    //   SIGNED_IN  — after login / OAuth redirect / token refresh
    //   SIGNED_OUT — after logout
    //   TOKEN_REFRESHED — silent refresh (no UI action needed)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          await hydrateUser(session)
          // Sync profile for OAuth sign-ins (Google / Phone)
          if (event === 'SIGNED_IN') {
            const meta = session.user.user_metadata
            if (meta?.full_name || meta?.avatar_url) {
              authApi.syncProfile({
                name:   meta.full_name   || meta.name || '',
                avatar: meta.avatar_url  || '',
              }).catch(() => {})
            }
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null)
        } else if (event === 'TOKEN_REFRESHED' && session) {
          // Token silently refreshed — update our copy in state
          await hydrateUser(session)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  /**
   * Fetch the user's full profile (including role) from our Express API.
   * We call /api/auth/me which reads from public.profiles.
   */
  async function hydrateUser(session) {
    try {
      const profile = await authApi.me()
      setUser({
        id:     session.user.id,
        email:  session.user.email,
        name:   profile.name   || session.user.user_metadata?.full_name || '',
        avatar: profile.avatar || session.user.user_metadata?.avatar_url || null,
        role:   profile.role   || 'user',
        phone:  profile.phone  || null,
      })
    } catch {
      // If Express API unreachable, fall back to Supabase session data
      setUser({
        id:     session.user.id,
        email:  session.user.email,
        name:   session.user.user_metadata?.full_name || '',
        avatar: session.user.user_metadata?.avatar_url || null,
        role:   'user',
      })
    }
  }

  // ── Register with email + password ───────────────────────────────────────
  const register = useCallback(async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },        // stored in raw_user_meta_data → picked up by DB trigger
        emailRedirectTo: window.location.origin,
      },
    })
    if (error) throw new Error(error.message)

    // If email confirmation is disabled in Supabase, the session is active immediately
    if (data.session) {
      await hydrateUser(data.session)
    }
    return data.user
  }, [])

  // ── Login with email + password ───────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
    await hydrateUser(data.session)
    return data.user
  }, [])

  // ── Google OAuth ──────────────────────────────────────────────────────────
  // Redirects to Google, then back to the app.
  // onAuthStateChange fires with SIGNED_IN when it returns.
  const loginWithGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) throw new Error(error.message)
  }, [])

  // ── Phone OTP — step 1: send ───────────────────────────────────────────────
  // Supabase uses Twilio under the hood (configure in Supabase Dashboard →
  // Authentication → Providers → Phone).
  const sendPhoneOtp = useCallback(async (phone) => {
    const { error } = await supabase.auth.signInWithOtp({ phone })
    if (error) throw new Error(error.message)
  }, [])

  // ── Phone OTP — step 2: verify ────────────────────────────────────────────
  const loginWithOtp = useCallback(async (phone, code) => {
    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token: code,
      type: 'sms',
    })
    if (error) throw new Error(error.message)
    if (data.session) await hydrateUser(data.session)
    return data.user
  }, [])

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
  }, [])

  // ── Helper: gate an action behind auth ────────────────────────────────────
  const requireAuth = useCallback((cb) => {
    if (user) return cb()
    onShowAuth?.()
  }, [user, onShowAuth])

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      loginWithGoogle,
      sendPhoneOtp,
      loginWithOtp,
      logout,
      requireAuth,
      isLoggedIn: Boolean(user),
      isAdmin:    user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
