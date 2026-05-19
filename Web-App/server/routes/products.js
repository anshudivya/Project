/**
 * server/routes/products.js  — Supabase PostgreSQL edition
 */
const express = require('express')
const { supabase }     = require('../lib/supabase')
const { requireAdmin } = require('../middleware/requireAdmin')

const router = express.Router()

function shapeProduct(row) {
  return { ...row, badgeClass: row.badge_class }
}

// ─── Admin: ALL products incl. inactive ──────────────────────────────────
router.get('/admin/all', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('products').select('*').order('id', { ascending: false })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data.map(shapeProduct))
})

// ─── Public: list active products (with optional filters) ─────────────────
// ?cat=  ?subcategory=  ?style=  ?sort=price-asc|price-desc|name
router.get('/', async (req, res) => {
  const { cat, subcategory, style, sort } = req.query
  let q = supabase.from('products').select('*').eq('active', true)

  if (cat && cat !== 'all') q = q.eq('cat', cat)
  if (subcategory)          q = q.eq('subcategory', subcategory)
  if (style)                q = q.contains('styles', [style])

  if      (sort === 'price-asc')  q = q.order('price', { ascending: true })
  else if (sort === 'price-desc') q = q.order('price', { ascending: false })
  else if (sort === 'name')       q = q.order('name',  { ascending: true })
  else                            q = q.order('id',    { ascending: true })

  const { data, error } = await q
  if (error) return res.status(500).json({ error: error.message })
  res.json(data.map(shapeProduct))
})

// ─── Public: single product ───────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('products').select('*')
    .eq('id', req.params.id).eq('active', true).single()
  if (error || !data) return res.status(404).json({ error: 'Product not found' })
  res.json(shapeProduct(data))
})

// ─── Admin: create ────────────────────────────────────────────────────────
router.post('/', requireAdmin, async (req, res) => {
  const {
    name, tag, price, badge, badge_class, cat, ph, desc,
    shades, sizes, stock, image_url, images,
    fabric_info, care_info, subcategory, styles, color,
  } = req.body

  if (!name || !price || !cat)
    return res.status(400).json({ error: 'name, price and cat are required' })

  const stylesArr = Array.isArray(styles)
    ? styles
    : (styles || '').split(',').map(s => s.trim()).filter(Boolean)

  const { data, error } = await supabase.from('products').insert({
    name,
    tag:         tag || '',
    price:       Number(price),
    badge:       badge || '',
    badge_class: badge_class || 'badge-g',
    cat,
    ph:          ph || 'ph1',
    desc:        desc || '',
    shades:      shades || [],
    sizes:       Array.isArray(sizes) ? sizes : (sizes || 'Free Size').split(',').map(s => s.trim()),
    stock:       stock ?? 100,
    image_url:   image_url || null,
    images:      images || [],
    fabric_info: fabric_info || null,
    care_info:   care_info || null,
    subcategory: subcategory || null,
    styles:      stylesArr,
    color:       color || null,
  }).select().single()

  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(shapeProduct(data))
})

// ─── Admin: update ────────────────────────────────────────────────────────
router.put('/:id', requireAdmin, async (req, res) => {
  const { data: existing } = await supabase
    .from('products').select('id').eq('id', req.params.id).single()
  if (!existing) return res.status(404).json({ error: 'Product not found' })

  const {
    name, tag, price, badge, badge_class, cat, ph, desc,
    shades, sizes, stock, active, image_url, images,
    fabric_info, care_info, subcategory, styles, color,
  } = req.body

  const u = {}
  if (name        !== undefined) u.name        = name
  if (tag         !== undefined) u.tag         = tag
  if (price       !== undefined) u.price       = Number(price)
  if (badge       !== undefined) u.badge       = badge
  if (badge_class !== undefined) u.badge_class = badge_class
  if (cat         !== undefined) u.cat         = cat
  if (ph          !== undefined) u.ph          = ph
  if (desc        !== undefined) u.desc        = desc
  if (shades      !== undefined) u.shades      = shades
  if (sizes       !== undefined) u.sizes       = Array.isArray(sizes) ? sizes : sizes.split(',').map(s => s.trim())
  if (stock       !== undefined) u.stock       = Number(stock)
  if (active      !== undefined) u.active      = Boolean(active)
  if (image_url   !== undefined) u.image_url   = image_url || null
  if (images      !== undefined) u.images      = images
  if (fabric_info !== undefined) u.fabric_info = fabric_info || null
  if (care_info   !== undefined) u.care_info   = care_info || null
  if (subcategory !== undefined) u.subcategory = subcategory || null
  if (styles      !== undefined) u.styles      = Array.isArray(styles) ? styles : (styles || '').split(',').map(s => s.trim()).filter(Boolean)
  if (color       !== undefined) u.color       = color || null

  const { data, error } = await supabase
    .from('products').update(u).eq('id', req.params.id).select().single()
  if (error) return res.status(500).json({ error: error.message })
  res.json(shapeProduct(data))
})

// ─── Admin: soft-delete ───────────────────────────────────────────────────
router.delete('/:id', requireAdmin, async (req, res) => {
  const { error } = await supabase
    .from('products').update({ active: false }).eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Product removed' })
})

module.exports = router
