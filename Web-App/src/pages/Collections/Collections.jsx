import { useState, useEffect } from 'react'
import { categoriesApi } from '../../services/api'
import { useReveal } from '../../hooks/useReveal'
import Footer from '../../components/Footer'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

// Static fallback categories
const STATIC_CATS = [
  { key:'new-arrivals',   label:'New Arrivals',     description:'Fresh drops from our artisans',      ph:'ph7' },
  { key:'classic-cuts',   label:'Classic Cuts',     description:'Timeless everyday silhouettes',      ph:'ph1' },
  { key:'modern-cuts',    label:'Modern Cuts',      description:'Contemporary Indian fusion wear',     ph:'ph2' },
  { key:'block-printed',  label:'Block Printed',    description:'Hand-crafted block print art',        ph:'ph5' },
  { key:'hand-painted',   label:'Hand Painted',     description:'Artisan hand-painted pieces',         ph:'ph3' },
  { key:'fusion-chanderi',label:'Fusion Chanderi',  description:'Lightweight Chanderi silk fusion',    ph:'ph6' },
  { key:'embroidery',     label:'Embroidery',       description:'Heritage embroidered masterpieces',   ph:'ph4' },
  { key:'kurta-sets',     label:'Kurta Sets',       description:'Curated kurta & co-ord sets',         ph:'ph8' },
  { key:'sarees',         label:'Sarees',           description:'Handwoven & hand-printed sarees',     ph:'ph1' },
  { key:'heritage-edit',  label:'Heritage Edit',    description:'Heirloom-inspired silhouettes',       ph:'ph4' },
  { key:'accessories',    label:'Accessories',      description:'Potlis, dupattas & jewellery',        ph:'ph6' },
]

export default function Collections({ onNavigate }) {
  const [categories, setCategories] = useState(STATIC_CATS)
  useReveal(categories.length)

  useEffect(() => {
    categoriesApi.list()
      .then(data => { if (data?.length) setCategories(data) })
      .catch(() => {})
  }, [])

  return (
    <div className="page">
      {/* ── Page header ── */}
      <div style={{
        background: 'var(--warm)', borderBottom: '1px solid var(--border)',
        padding: '4rem 0 3rem',
      }}>
        <div className="container">
          <div className="eyebrow rv" style={{ marginBottom: '.8rem' }}>PhoolAura · Curated Collections</div>
          <h1 className="rv d1" style={{
            fontFamily: 'var(--ff-serif)', fontSize: 'clamp(2.2rem,4vw,4rem)',
            fontWeight: 300, color: 'var(--bark)', lineHeight: 1.05,
          }}>
            Shop by <em style={{ fontStyle: 'italic', color: 'var(--petal)' }}>Style</em>
          </h1>
          <p className="rv d2" style={{
            fontSize: '.9rem', color: 'var(--muted)', marginTop: '1rem',
            fontWeight: 300, maxWidth: 460, lineHeight: 1.8,
          }}>
            Choose a style that speaks to you — each collection is hand-curated
            from our finest artisan pieces.
          </p>
        </div>
      </div>

      {/* ── Category showcase grid ── */}
      <section style={{ background: 'var(--cream2)', padding: '4rem 0 6rem' }}>
        <div className="container">
          <div className="cat-grid">
            {categories.map((cat, i) => {
              const imgSrc = cat.image_url
                ? (cat.image_url.startsWith('http') ? cat.image_url : `${API_BASE}${cat.image_url}`)
                : null
              return (
                <div
                  key={cat.key}
                  className={`cat-card rv${i < 6 ? ` d${i % 4}` : ''}`}
                  onClick={() => onNavigate('category', null, cat.key)}
                >
                  {imgSrc
                    ? <img src={imgSrc} alt={cat.label} className="cat-img" />
                    : <div className={`cat-img ${cat.ph || 'ph1'}`} />
                  }
                  <div className="cat-overlay">
                    <div className="cat-lbl">{cat.label}</div>
                    {cat.description && <div className="cat-desc">{cat.description}</div>}
                  </div>
                  {/* Arrow hint on hover */}
                  <div className="cat-arrow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
