/**
 * server/routes/upload.js  — Supabase Storage edition
 *
 * Images are uploaded to the 'product-images' Supabase Storage bucket.
 * The bucket must be PUBLIC (set in schema.sql or Supabase Dashboard).
 *
 * Flow:
 *  1. Frontend sends multipart/form-data POST with field 'image'
 *  2. multer reads the file into memory (no disk writes)
 *  3. We upload the buffer to Supabase Storage
 *  4. We return the public URL for immediate use in image_url fields
 */

const express = require('express')
const multer  = require('multer')
const path    = require('path')
const { supabase }     = require('../lib/supabase')
const { requireAdmin } = require('../middleware/requireAdmin')

const BUCKET = 'product-images'

// Keep files in memory — no disk writes needed
const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 8 * 1024 * 1024 },  // 8 MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|avif/
    const ext = path.extname(file.originalname).toLowerCase().slice(1)
    cb(null, allowed.test(ext))
  },
})

const router = express.Router()

// ─── POST /api/upload ─────────────────────────────────────────────────────
router.post('/', requireAdmin, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No valid image file uploaded' })

  const ext      = path.extname(req.file.originalname).toLowerCase()
  const filename = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`
  const filePath = `products/${filename}`

  // Upload to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, req.file.buffer, {
      contentType:  req.file.mimetype,
      cacheControl: '3600',
      upsert:       false,
    })

  if (uploadError) return res.status(500).json({ error: uploadError.message })

  // Get the permanent public URL
  const { data: { publicUrl } } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(filePath)

  res.json({ url: publicUrl })
})

module.exports = router
