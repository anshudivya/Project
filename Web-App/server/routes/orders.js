/**
 * server/routes/orders.js  — Supabase PostgreSQL edition
 */
const express = require('express')
const { supabase }     = require('../lib/supabase')
const { authenticate } = require('../middleware/authenticate')
const { requireAdmin } = require('../middleware/requireAdmin')

const router = express.Router()

// ─── POST /api/orders — place order (must be logged in) ───────────────────
router.post('/', authenticate, async (req, res) => {
  const { items, address } = req.body
  if (!items || !items.length) return res.status(400).json({ error: 'Cart is empty' })

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  // Insert the order first
  const { data: order, error: orderErr } = await supabase
    .from('orders')
    .insert({ user_id: req.user.id, total, address: address || {} })
    .select()
    .single()

  if (orderErr) return res.status(500).json({ error: orderErr.message })

  // Insert line items
  const lineItems = items.map(item => ({
    order_id:   order.id,
    product_id: item.id,
    name:       item.name,
    price:      item.price,
    qty:        item.qty,
    shade:      item.shade || null,
    size:       item.size  || null,
  }))

  const { data: insertedItems, error: itemsErr } = await supabase
    .from('order_items')
    .insert(lineItems)
    .select()

  if (itemsErr) return res.status(500).json({ error: itemsErr.message })

  res.status(201).json({ ...order, items: insertedItems })
})

// ─── GET /api/orders/mine — current user's orders ─────────────────────────
router.get('/mine', authenticate, async (req, res) => {
  const { data: orders, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false })

  if (error) return res.status(500).json({ error: error.message })

  // Rename nested relation key for consistency
  res.json(orders.map(o => ({ ...o, items: o.order_items, order_items: undefined })))
})

// ─── GET /api/orders/:id — single order (owner or admin) ──────────────────
router.get('/:id', authenticate, async (req, res) => {
  const { data: order, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', req.params.id)
    .single()

  if (error || !order) return res.status(404).json({ error: 'Order not found' })

  if (order.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Not authorised' })
  }

  res.json({ ...order, items: order.order_items, order_items: undefined })
})

// ─── PATCH /api/orders/:id/status — update status (admin only) ────────────
router.patch('/:id/status', requireAdmin, async (req, res) => {
  const { status } = req.body
  const allowed = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
  if (!allowed.includes(status))
    return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` })

  const { error } = await supabase
    .from('orders').update({ status }).eq('id', req.params.id)

  if (error) return res.status(500).json({ error: error.message })
  res.json({ id: req.params.id, status })
})

// ─── GET /api/orders — all orders (admin) ────────────────────────────────
router.get('/', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*), profiles(name)')
    .order('created_at', { ascending: false })

  if (error) return res.status(500).json({ error: error.message })
  res.json(data.map(o => ({
    ...o,
    items: o.order_items,
    customer_name: o.profiles?.name || 'Unknown',
    order_items: undefined,
    profiles: undefined,
  })))
})

module.exports = router
