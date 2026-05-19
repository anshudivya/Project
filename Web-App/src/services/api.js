/**
 * src/services/api.js  — Supabase session edition
 *
 * All data requests go through our Express server.
 * Auth is handled by Supabase on the client — we just grab the
 * current access_token from the active Supabase session and send it
 * as a Bearer token on every Express API call.
 *
 * Security notes:
 *  - The access_token is a Supabase-signed JWT (RS256), valid for 1 hour
 *  - Supabase auto-refreshes it in the background
 *  - The Express server verifies it with supabase.auth.getUser(token)
 *  - No manual token storage needed — Supabase handles localStorage
 */

import { supabase } from '../lib/supabase'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

/** Get the current Supabase access token (silently refreshes if near expiry) */
async function getToken() {
  const { data: { session } } = await supabase.auth.getSession()
  return session?.access_token || null
}

async function request(path, options = {}) {
  const token   = await getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

/* ─── Auth ────────────────────────────────────────────────────────────────── */
// register / login / OTP are handled directly by supabase.auth in AuthContext.
// These Express endpoints handle profile management only.
export const authApi = {
  me:          ()       => request('/api/auth/me'),
  updateProfile: (data) => request('/api/auth/profile', { method: 'PUT', body: data }),
  syncProfile: (data)   => request('/api/auth/sync-profile', { method: 'POST', body: data }),

  // Admin
  listUsers:   ()             => request('/api/auth/admin/users'),
  setRole:     (user_id, role) => request('/api/auth/admin/set-role', {
    method: 'PATCH', body: { user_id, role }
  }),
}

/* ─── Products ────────────────────────────────────────────────────────────── */
export const productsApi = {
  list:     (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/api/products${qs ? `?${qs}` : ''}`)
  },
  get:      (id)         => request(`/api/products/${id}`),
  adminAll: ()           => request('/api/products/admin/all'),
  create:   (data)       => request('/api/products',     { method: 'POST',   body: data }),
  update:   (id, data)   => request(`/api/products/${id}`, { method: 'PUT', body: data }),
  remove:   (id)         => request(`/api/products/${id}`, { method: 'DELETE' }),
}

/* ─── Upload ──────────────────────────────────────────────────────────────── */
export const uploadApi = {
  uploadImage: async (file) => {
    const token = await getToken()
    const form  = new FormData()
    form.append('image', file)
    const res = await fetch(`${BASE}/api/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,   // Don't set Content-Type — browser sets it with the boundary
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Upload failed')
    return data  // { url: 'https://...supabase.co/storage/v1/object/public/...' }
  },
}

/* ─── Categories ──────────────────────────────────────────────────────────── */
export const categoriesApi = {
  list:     ()          => request('/api/categories'),
  adminAll: ()          => request('/api/categories/admin/all'),
  create:   (data)      => request('/api/categories',      { method: 'POST',   body: data }),
  update:   (id, data)  => request(`/api/categories/${id}`, { method: 'PUT',   body: data }),
  remove:   (id)        => request(`/api/categories/${id}`, { method: 'DELETE' }),
}

/* ─── Orders ──────────────────────────────────────────────────────────────── */
export const ordersApi = {
  place:        (items, address) => request('/api/orders', { method: 'POST', body: { items, address } }),
  mine:         ()               => request('/api/orders/mine'),
  get:          (id)             => request(`/api/orders/${id}`),
  updateStatus: (id, status)     => request(`/api/orders/${id}/status`, { method: 'PATCH', body: { status } }),
  all:          ()               => request('/api/orders'),
}
