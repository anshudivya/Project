/**
 * server/middleware/requireAdmin.js
 *
 * Middleware: user must be authenticated AND have role = 'admin'
 * in the public.profiles table.
 *
 * How to make a user admin:
 *   Option A (Supabase Dashboard):
 *     Table Editor → profiles → find the user row → set role = 'admin'
 *
 *   Option B (SQL Editor):
 *     UPDATE profiles SET role = 'admin' WHERE id = '<user-uuid>';
 */

const { authenticate } = require('./authenticate')

async function requireAdmin(req, res, next) {
  // First run the full authenticate check
  await new Promise((resolve) => authenticate(req, res, resolve))

  // If authenticate already sent a 401, res.headersSent is true — stop
  if (res.headersSent) return

  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }

  next()
}

module.exports = { requireAdmin }
