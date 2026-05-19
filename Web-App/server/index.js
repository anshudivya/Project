/**
 * server/index.js  — PhoolAura API server (Supabase edition)
 *
 * Auth is now handled by Supabase on the client side.
 * This server acts as a secure middleware layer:
 *   - All mutations require a valid Supabase JWT
 *   - Admin routes require role = 'admin' in public.profiles
 *   - The service role key (bypasses RLS) is only used server-side
 */

require('dotenv').config()

const express = require('express')
const cors    = require('cors')

const authRoutes     = require('./routes/auth')
const productRoutes  = require('./routes/products')
const orderRoutes    = require('./routes/orders')
const uploadRoute    = require('./routes/upload')
const categoryRoutes = require('./routes/categories')

const app  = express()
const PORT = process.env.PORT || 4000

/* ─── CORS ────────────────────────────────────────────────────────────────── */

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}))

/* ─── Body parsing ────────────────────────────────────────────────────────── */

app.use(express.json())

/* ─── Routes ──────────────────────────────────────────────────────────────── */

app.use('/api/auth',       authRoutes)
app.use('/api/products',   productRoutes)
app.use('/api/orders',     orderRoutes)
app.use('/api/upload',     uploadRoute)
app.use('/api/categories', categoryRoutes)

/* ─── Health check ────────────────────────────────────────────────────────── */

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

/* ─── Start ────────────────────────────────────────────────────────────────── */

app.listen(PORT, () => {
  console.log(`\n🌸  PhoolAura API → http://localhost:${PORT}`)
  console.log(`    Health: http://localhost:${PORT}/api/health`)
  console.log(`    Supabase URL: ${process.env.SUPABASE_URL?.slice(0, 40)}...\n`)
})
