/**
 * server/routes/categories.js  — Supabase PostgreSQL edition
 */
const express = require('express')
const { supabase }     = require('../lib/supabase')
const { requireAdmin } = require('../middleware/requireAdmin')

const router = express.Router()

// ─── Public: active categories ordered by sort_order ─────────────────────
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ─── Admin: all categories incl. inactive ────────────────────────────────
router.get('/admin/all', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ─── Admin: create ────────────────────────────────────────────────────────
router.post('/', requireAdmin, async (req, res) => {
  const { key, label, description, image_url, ph, sort_order, filter_field, filter_value } = req.body
  if (!key || !label) return res.status(400).json({ error: 'key and label required' })

  const { data, error } = await supabase.from('categories').insert({
    key,
    label,
    description: description || '',
    image_url:   image_url   || null,
    ph:          ph          || 'ph1',
    sort_order:  sort_order  || 0,
    filter_field: filter_field || 'cat',
    filter_value: filter_value || key,
  }).select().single()

  if (error) {
    const msg = error.message.includes('unique') ? 'Category key already exists' : error.message
    return res.status(400).json({ error: msg })
  }
  res.status(201).json(data)
})

// ─── Admin: update ────────────────────────────────────────────────────────
router.put('/:id', requireAdmin, async (req, res) => {
  const { data: existing } = await supabase
    .from('categories').select('id').eq('id', req.params.id).single()
  if (!existing) return res.status(404).json({ error: 'Category not found' })

  const { label, description, image_url, ph, sort_order, active, filter_field, filter_value } = req.body

  const u = {}
  if (label        !== undefined) u.label        = label
  if (description  !== undefined) u.description  = description
  if (image_url    !== undefined) u.image_url    = image_url || null
  if (ph           !== undefined) u.ph           = ph
  if (sort_order   !== undefined) u.sort_order   = Number(sort_order)
  if (active       !== undefined) u.active       = Boolean(active)
  if (filter_field !== undefined) u.filter_field = filter_field
  if (filter_value !== undefined) u.filter_value = filter_value

  const { data, error } = await supabase
    .from('categories').update(u).eq('id', req.params.id).select().single()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ─── Admin: soft-delete ───────────────────────────────────────────────────
router.delete('/:id', requireAdmin, async (req, res) => {
  const { error } = await supabase
    .from('categories').update({ active: false }).eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Category hidden' })
})

module.exports = router
