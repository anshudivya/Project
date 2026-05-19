/**
 * server/routes/auth.js
 *
 * Auth is now handled by Supabase on the frontend:
 *   - Register   → supabase.auth.signUp(...)
 *   - Login      → supabase.auth.signInWithPassword(...)
 *   - Google     → supabase.auth.signInWithOAuth({ provider: 'google' })
 *   - Phone OTP  → supabase.auth.signInWithOtp({ phone }) + verifyOtp(...)
 *   - Logout     → supabase.auth.signOut()
 *   - Sessions   → Supabase persists & auto-refreshes tokens
 *
 * This file only handles:
 *   GET  /api/auth/me              — return current user profile
 *   PUT  /api/auth/profile         — update name / avatar
 *   POST /api/auth/sync-profile    — upsert profile after OAuth sign-in
 */

const express = require('express')
const { supabase } = require('../lib/supabase')
const { authenticate } = require('../middleware/authenticate')

const router = express.Router()

// ─── GET /api/auth/me ──────────────────────────────────────────────────────
// Returns the current user's profile (id, name, email, role, avatar).
// The frontend calls this on app load to confirm the session is still valid
// and fetch the latest profile data (including role).

router.get('/me', authenticate, async (req, res) => {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', req.user.id)
    .single()

  if (error) return res.status(404).json({ error: 'Profile not found' })

  // Get email from Supabase Auth (not stored in profiles table)
  const { data: { user: authUser } } = await supabase.auth.admin.getUserById(req.user.id)

  res.json({
    id:         profile.id,
    name:       profile.name,
    email:      authUser?.email || req.user.email,
    phone:      profile.phone,
    avatar:     profile.avatar,
    role:       profile.role,
    created_at: profile.created_at,
  })
})

// ─── PUT /api/auth/profile ─────────────────────────────────────────────────
// Update display name and/or avatar URL.

router.put('/profile', authenticate, async (req, res) => {
  const { name, avatar } = req.body
  const updates = {}
  if (name)   updates.name   = name.trim()
  if (avatar) updates.avatar = avatar

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'Nothing to update' })
  }

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', req.user.id)
    .select()
    .single()

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ─── POST /api/auth/sync-profile ──────────────────────────────────────────
// Called after Google / Phone OAuth sign-in to ensure the profile row
// exists and has the latest name/avatar from the provider.
// The frontend calls this once after `onAuthStateChange` fires with SIGNED_IN.

router.post('/sync-profile', authenticate, async (req, res) => {
  const { name, avatar } = req.body

  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      id:     req.user.id,
      name:   name   || req.user.name   || '',
      avatar: avatar || req.user.avatar || null,
      role:   'user',  // never elevate role via this endpoint
    }, { onConflict: 'id', ignoreDuplicates: false })
    .select()
    .single()

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ─── GET /api/auth/admin/users ─────────────────────────────────────────────
// Admin: list all users with their profiles (for user management in dashboard)

const { requireAdmin } = require('../middleware/requireAdmin')

router.get('/admin/users', requireAdmin, async (req, res) => {
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return res.status(500).json({ error: error.message })
  res.json(profiles)
})

// ─── PATCH /api/auth/admin/set-role ────────────────────────────────────────
// Admin: grant or revoke admin role for a user.
// Body: { user_id, role: 'admin' | 'user' }

router.patch('/admin/set-role', requireAdmin, async (req, res) => {
  const { user_id, role } = req.body
  if (!user_id || !['admin', 'user'].includes(role)) {
    return res.status(400).json({ error: 'user_id and role (admin|user) required' })
  }
  // Prevent self-demotion
  if (user_id === req.user.id && role !== 'admin') {
    return res.status(400).json({ error: 'You cannot remove your own admin role' })
  }

  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', user_id)

  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: `Role updated to '${role}'` })
})

module.exports = router
