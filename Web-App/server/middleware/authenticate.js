/**
 * server/middleware/authenticate.js
 *
 * Verifies the Supabase access token (JWT) sent by the frontend.
 * Attaches req.user = { id, email, role, name } to the request.
 *
 * Security flow:
 *  1. Frontend calls supabase.auth.signIn → gets access_token
 *  2. Frontend sends  Authorization: Bearer <access_token>  on every API call
 *  3. This middleware calls supabase.auth.getUser(token) to verify it server-side
 *  4. If valid, fetches the user's profile row for role / name
 */

const { supabase } = require('../lib/supabase')

async function authenticate(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = header.slice(7)

  // Verify the JWT with Supabase — this also validates expiry
  const { data: { user }, error } = await supabase.auth.getUser(token)
  if (error || !user) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }

  // Fetch the profile row for role and display name
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, name, avatar')
    .eq('id', user.id)
    .single()

  req.user = {
    id:     user.id,
    email:  user.email,
    role:   profile?.role   || 'user',
    name:   profile?.name   || user.user_metadata?.full_name || '',
    avatar: profile?.avatar || user.user_metadata?.avatar_url || null,
  }

  next()
}

/**
 * Optional auth — attaches req.user if token is present and valid,
 * but never blocks the request.
 */
async function optionalAuth(req, res, next) {
  const header = req.headers.authorization
  if (header && header.startsWith('Bearer ')) {
    try {
      const token = header.slice(7)
      const { data: { user } } = await supabase.auth.getUser(token)
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, name, avatar')
          .eq('id', user.id)
          .single()

        req.user = {
          id:    user.id,
          email: user.email,
          role:  profile?.role || 'user',
          name:  profile?.name || '',
        }
      }
    } catch { /* ignore — continue without auth */ }
  }
  next()
}

module.exports = { authenticate, optionalAuth }
