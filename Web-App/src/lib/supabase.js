/**
 * src/lib/supabase.js
 *
 * Frontend Supabase client — uses the PUBLIC anon key.
 *
 * This client is used ONLY for authentication:
 *   - supabase.auth.signUp(...)
 *   - supabase.auth.signInWithPassword(...)
 *   - supabase.auth.signInWithOAuth({ provider: 'google' })
 *   - supabase.auth.signInWithOtp({ phone })
 *   - supabase.auth.verifyOtp(...)
 *   - supabase.auth.signOut()
 *   - supabase.auth.getSession()
 *   - supabase.auth.onAuthStateChange(...)
 *
 * All data fetching (products, orders etc.) goes through our Express API,
 * not directly through this client. This keeps business logic server-side.
 *
 * The anon key is safe to expose in the browser — it only gives access
 * to rows that pass RLS policies (which are restrictive by default).
 *
 * Add to your frontend .env (root of project):
 *   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
 *   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL
const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnon) {
  console.error(
    '[Supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env\n' +
    'Create a .env file in the project root with these values.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnon, {
  auth: {
    // Persist session in localStorage automatically
    persistSession:     true,
    autoRefreshToken:   true,
    detectSessionInUrl: true,   // picks up OAuth redirect tokens in URL hash
  },
})
