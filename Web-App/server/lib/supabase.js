/**
 * server/lib/supabase.js
 *
 * Server-side Supabase client using the SERVICE ROLE key.
 *
 * ⚠️  The service role key bypasses Row Level Security.
 *     NEVER expose this key to the browser.
 *     Keep it in server/.env only.
 */

const { createClient } = require('@supabase/supabase-js')

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error(
    'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in server/.env\n' +
    'Copy server/.env.example → server/.env and fill in your Supabase credentials.'
  )
}

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      // Disable session persistence on the server — we verify tokens per-request
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  }
)

module.exports = { supabase }
