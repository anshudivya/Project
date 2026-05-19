import { useState, useEffect } from 'react'
import { ALL_PRODUCTS } from '../../data/products'
import { productsApi, categoriesApi } from '../../services/api'
import { useReveal } from '../../hooks/useReveal'
import { useWishlist } from '../../context/WishlistContext'
import Footer from '../../components/Footer'
import ProductImage from '../../components/ProductImage'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const SORT_OPTIONS = [
  { key: 'featured',   label: 'Featured'       },
  { key: 'price-asc',  label: 'Price: Low–High' },
  { key: 'price-desc', label: 'Price: High–Low' },
  { key: 'name',       label: 'Name A–Z'        },
]

// Fallback map for when API is offline
const FALLBACK_CATS = {
  'new-arrivals':    { label: 'New Arrivals',      description: 'Fresh drops from our artisans',     ph: 'ph7' },
  'classic-cuts':    { label: 'Classic Cuts',      description: 'Timeless everyday silhouettes',     ph: 'ph1' },
  'modern-cuts':     { label: 'Modern Cuts',       description: 'Contemporary Indian fusion wear',    ph: 'ph2' },
  'block-printed':   { label: 'Block Printed',     description: 'Hand-crafted block print art',       ph: 'ph5' },
  'hand-painted':    { label: 'Hand Painted',      description: 'Artisan hand-painted pieces',        ph: 'ph3' },
  'fusion-chanderi': { label: 'Fusion Chanderi',   description: 'Lightweight Chanderi silk fusion',   ph: 'ph6' },
  'embroidery':      { label: 'Embroidery',        description: 'Heritage embroidered masterpieces',  ph: 'ph4' },
  'kurta-sets':      { label: 'Kurta Sets',        description: 'Curated kurta & co-ord sets',        ph: 'ph8' },
  'sarees':          { label: 'Sarees',            description: 'Handwoven & hand-printed sarees',    ph: 'ph1' },
  'heritage-edit':   { label: 'Heritage Edit',     description: 'Heirloom-inspired silhouettes',      ph: 'ph4' },
  'accessories':     { label: 'Accessories',       description: 'Potlis, dupattas & jewellery',       ph: 'ph6' },
}

export default function CategoryPage({ categoryKey, onNavigate, toast }) {
  const [sort, setSort]               = useState('featured')
  const [category, setCategory]       = useState(null)   // full category object from API
  const [allProducts, setAllProducts] = useState(ALL_PRODUCTS)
  const [apiLoaded, setApiLoaded]     = useState(false)
  const { toggleWishlist, isWishlisted } = useWishlist()

  // Resolve display info — from API or fallback map
  const catInfo = category || FALLBACK_CATS[categoryKey] || { label: categoryKey, description: '', ph: 'ph1' }
  const heroImgSrc = category?.image_url
    ? (category.image_url.startsWith('http') ? category.image_url : `${API_BASE}${category.image_url}`)
    : null

  useReveal(`${categoryKey}-${sort}-${allProducts.length}`)

  useEffect(() => {
    window.scrollTo({ top: 0 })

    // Fetch category info from API to get filter_field and filter_value
    categoriesApi.list()
      .then(data => {
        const found = data?.find(c => c.key === categoryKey)
        if (found) setCategory(found)
      })
      .catch(() => {})

    // Products are fetched AFTER category resolves (see second useEffect below)
  }, [categoryKey])

  // Fetch products once we know the filter_field (or use fallback)
  useEffect(() => {
    const ff = category?.filter_field || 'cat'
    const fv = category?.filter_value || categoryKey

    const params = {}
    if (ff === 'cat')              params.cat = fv
    else if (ff === 'subcategory') params.subcategory = fv
    else if (ff === 'style')       params.style = fv
    else params.cat = fv  // fallback

    productsApi.list(params)
      .then(data => {
        if (data?.length >= 0) {
          setAllProducts(data)
          setApiLoaded(true)
        }
      })
      .catch(() => {/* keep static filtered fallback */})
  }, [category, categoryKey])

  // When API is unreachable, ALL_PRODUCTS is used — apply local filtering
  const ff = category?.filter_field || 'cat'
  const fv = category?.filter_value || categoryKey

  const filtered = (apiLoaded ? allProducts : allProducts.filter(p => {
    if (ff === 'cat')          return p.cat === fv
    if (ff === 'subcategory')  return p.subcategory === fv
    if (ff === 'style')        return Array.isArray(p.styles) ? p.styles.includes(fv) : (p.styles || '').includes(fv)
    return p.cat === fv
  }))
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name')       return a.name.localeCompare(b.name)
      return 0
    })

  return (
    <div className="page">

      {/* ── Hero header with gradient/image bg ── */}
      <div style={{ position: 'relative', overflow: 'hidden', minHeight: 260 }}>
        {/* Background */}
        {heroImgSrc ? (
          <img
            src={heroImgSrc}
            alt={catInfo.label}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            className={catInfo.ph || 'ph1'}
            style={{ position: 'absolute', inset: 0 }}
          />
        )}
        {/* Dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(44,26,23,.72) 0%, rgba(44,26,23,.38) 100%)',
        }} />

        {/* Content */}
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '3.5rem 4rem 3rem' }}>
          {/* Breadcrumb */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '1.4rem' }}>
            <span
              onClick={() => onNavigate('home')}
              style={{ fontSize: '.68rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)', cursor: 'pointer', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.55)'}
            >
              Home
            </span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span
              onClick={() => onNavigate('collections')}
              style={{ fontSize: '.68rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)', cursor: 'pointer', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.55)'}
            >
              Collections
            </span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span style={{ fontSize: '.68rem', letterSpacing: '.1em', textTransform: 'uppercase', color: '#fff', fontWeight: 500 }}>
              {catInfo.label}
            </span>
          </nav>

          <h1 style={{
            fontFamily: 'var(--ff-serif)', fontWeight: 300,
            fontSize: 'clamp(2rem,4vw,3.6rem)', color: '#fff', lineHeight: 1.05,
            marginBottom: '.75rem', textShadow: '0 2px 16px rgba(0,0,0,.3)',
          }}>
            {catInfo.label}
          </h1>
          {catInfo.description && (
            <p style={{
              fontSize: '.9rem', color: 'rgba(255,255,255,.75)', maxWidth: 440,
              fontWeight: 300, lineHeight: 1.75, fontFamily: 'var(--ff-sans)',
            }}>
              {catInfo.description}
            </p>
          )}
        </div>
      </div>

      {/* ── Sort / count bar ── */}
      <div style={{
        background: 'var(--warm)', borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 'var(--nav-h)', zIndex: 100,
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '.5rem', padding: '.8rem 4rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem' }}>
            <span style={{ fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.1em', textTransform: 'uppercase' }}>
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </span>
            {/* Back to all styles link */}
            <button
              onClick={() => onNavigate('collections')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '.35rem',
                background: 'none', border: '1px solid var(--border-d)',
                borderRadius: '20px', padding: '.28rem .85rem',
                fontSize: '.66rem', letterSpacing: '.1em', textTransform: 'uppercase',
                cursor: 'pointer', color: 'var(--muted)', fontFamily: 'var(--ff-sans)',
                transition: 'border-color .2s, color .2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--petal)'; e.currentTarget.style.color = 'var(--petal)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-d)'; e.currentTarget.style.color = 'var(--muted)' }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              All Styles
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
            <span style={{ fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.1em' }}>SORT</span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{
                fontSize: '.75rem', color: 'var(--bark)', background: 'var(--cream2)',
                border: '1px solid var(--border-d)', padding: '.4rem .8rem',
                fontFamily: 'var(--ff-sans)', cursor: 'pointer',
              }}
            >
              {SORT_OPTIONS.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* ── Product grid ── */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '6rem 1rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', opacity: .3 }}>✦</div>
              <p style={{
                fontFamily: 'var(--ff-serif)', fontStyle: 'italic',
                fontSize: '1.15rem', color: 'var(--muted)', marginBottom: '1.5rem', lineHeight: 1.7,
              }}>
                No pieces in <em>{catInfo.label}</em> yet.<br />
                <span style={{ fontSize: '.85rem' }}>The artisans are weaving something beautiful.</span>
              </p>
              <button
                className="btn-g"
                style={{ fontSize: '.68rem' }}
                onClick={() => onNavigate('collections')}
              >
                Explore Other Styles
              </button>
            </div>
          ) : (
            <div className="prod-grid coll-grid">
              {filtered.map((p, i) => (
                <div
                  key={p.id}
                  className={`prod-card rv${i < 8 ? ` d${i % 4}` : ''}`}
                  onClick={() => onNavigate('product', p)}
                >
                  <div className="prod-img">
                    <ProductImage
                      product={p}
                      style={{ width: '100%', height: '100%', minHeight: '300px' }}
                      className="bg"
                    />
                    {p.badge && (
                      <div style={{
                        position: 'absolute', top: '1rem', left: '1rem',
                        background: 'rgba(247,244,239,.92)', padding: '.25rem .7rem',
                        fontSize: '.6rem', letterSpacing: '.14em', textTransform: 'uppercase',
                        color: 'var(--muted)',
                      }}>
                        {p.badge}
                      </div>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }}
                      style={{
                        position: 'absolute', top: '1rem', right: '1rem',
                        background: 'rgba(247,244,239,.88)', border: 'none',
                        borderRadius: '50%', width: 34, height: 34,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', transition: 'background .25s, transform .2s',
                        boxShadow: '0 1px 6px rgba(44,26,23,.12)',
                      }}
                      title={isWishlisted(p.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24"
                        fill={isWishlisted(p.id) ? 'var(--petal)' : 'none'}
                        stroke={isWishlisted(p.id) ? 'var(--petal)' : 'var(--bark)'}
                        strokeWidth="1.8"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                      </svg>
                    </button>
                    <div className="prod-qv">Quick View</div>
                  </div>
                  <div className="prod-tag">{p.tag}</div>
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">₹{p.price.toLocaleString('en-IN')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
