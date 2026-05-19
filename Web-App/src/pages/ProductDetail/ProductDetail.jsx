import { useState, useEffect } from 'react'
import { ALL_PRODUCTS, SW_PRODUCTS } from '../../data/products'
import { productsApi } from '../../services/api'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useReveal } from '../../hooks/useReveal'
import Footer from '../../components/Footer'
import ProductImage from '../../components/ProductImage'

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`acc-item${open ? ' op' : ''}`}>
      <button className="acc-trig" onClick={() => setOpen((o) => !o)}>
        {title}
        <svg className="acc-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="acc-body">
        <div className="acc-inner">{children}</div>
      </div>
    </div>
  )
}

function StyleWithGrid({ onNavigate, toast }) {
  return (
    <section className="sw-sec">
      <div className="container">
        <h2 className="sw-title">Style With</h2>
        <div className="sw-line" />
        <div className="prod-grid">
          {SW_PRODUCTS.map((p) => (
            <div key={p.id} className="prod-card" onClick={() => toast(`Added ${p.name} to wishlist ♡`)}>
              <div className="prod-img">
                <div className={`bg ${p.ph}`} style={{ width: '100%', aspectRatio: '3/4', minHeight: '260px' }} />
                <div className="prod-qv">Quick View</div>
              </div>
              <div className="prod-tag">{p.tag}</div>
              <div className="prod-name">{p.name}</div>
              <div className="prod-price">₹{p.price.toLocaleString('en-IN')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductDetail({ product, onNavigate, toast }) {
  /* Resolve full product from API (preferred) or static fallback */
  const staticFallback = product
    ? (ALL_PRODUCTS.find(p => p.id === product.id) || ALL_PRODUCTS[0])
    : ALL_PRODUCTS[0]

  const [prod, setProd] = useState(staticFallback)

  // Try to fetch fresh data from API
  useEffect(() => {
    if (!product?.id) return
    productsApi.get(product.id)
      .then(data => { if (data?.shades?.length) setProd(data) })
      .catch(() => {/* keep static */})
  }, [product?.id])

  const { addToCart }  = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const [selectedShade, setSelectedShade] = useState(prod.shades?.[0] || { c: '#ccc', n: 'Default' })
  const [selectedSize, setSelectedSize] = useState(prod.sizes?.[prod.sizes?.length > 1 ? 1 : 0] || 'Free Size')
  const [activeThumb, setActiveThumb] = useState(0)
  const [added, setAdded] = useState(false)

  // Reset state when product changes
  useEffect(() => {
    setSelectedShade(prod.shades?.[0] || { c: '#ccc', n: 'Default' })
    setSelectedSize(prod.sizes?.[prod.sizes?.length > 1 ? 1 : 0] || 'Free Size')
    setActiveThumb(0)
    setAdded(false)
    window.scrollTo({ top: 0 })
  }, [prod.id])

  useReveal()

  // Build thumb list: use prod.images if available, else fall back to ph placeholders
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'
  const thumbImages = prod.images?.length
    ? prod.images.map(url => ({ type: 'url', src: url.startsWith('http') ? url : `${API_BASE}${url}` }))
    : [prod.ph, 'ph5', 'ph7'].map(ph => ({ type: 'ph', src: ph }))

  const handleATC = () => {
    addToCart(prod, selectedShade.n, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="page">
      <div className="pdp-wrap">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <span onClick={() => onNavigate('home')}>Home</span>
            <span className="sep">/</span>
            <span onClick={() => onNavigate('collections')}>Collections</span>
            <span className="sep">/</span>
            <span className="cur">{prod.name}</span>
          </nav>

          <div className="pdp-grid">
            {/* Thumb rail */}
            <div className="thumb-rail">
              {thumbImages.map((img, i) => (
                <div key={i} className={`th-item${activeThumb === i ? ' act' : ''}`} onClick={() => setActiveThumb(i)}>
                  {img.type === 'url'
                    ? <img src={img.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <div className={img.src} style={{ width: '100%', height: '100%' }} />
                  }
                </div>
              ))}
            </div>

            {/* Main image */}
            <div className="main-img-box">
              {thumbImages[activeThumb]?.type === 'url' ? (
                <img
                  src={thumbImages[activeThumb].src}
                  alt={prod.name}
                  style={{ width: '100%', minHeight: 540, objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <div className={`main-img-ph ${thumbImages[activeThumb]?.src || prod.ph}`}>
                  <svg className="fl-svg" viewBox="0 0 400 540" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(310,90)" opacity=".18">
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <ellipse key={deg} cx="0" cy="-52" rx="21" ry="47" fill="#fff" transform={`rotate(${deg})`} />
                      ))}
                      <circle cx="0" cy="0" r="26" fill="rgba(201,138,125,.5)" />
                    </g>
                    <g transform="translate(80,430)" opacity=".13">
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <ellipse key={deg} cx="0" cy="-33" rx="13" ry="30" fill="#fff" transform={`rotate(${deg})`} />
                      ))}
                      <circle cx="0" cy="0" r="17" fill="rgba(201,169,110,.5)" />
                    </g>
                    {/* model silhouette */}
                    <g transform="translate(200,280)">
                      <ellipse cx="0" cy="-32" rx="24" ry="28" fill="rgba(220,185,175,.35)" />
                      <rect x="-42" y="0" width="84" height="195" rx="12" fill="rgba(196,135,122,.3)" />
                      <rect x="-38" y="195" width="36" height="95" rx="6" fill="rgba(180,120,108,.25)" />
                      <rect x="2" y="195" width="36" height="95" rx="6" fill="rgba(180,120,108,.25)" />
                      <path d="M-42,25 Q-72,80 -68,165" stroke="rgba(196,135,122,.28)" strokeWidth="24" strokeLinecap="round" fill="none" />
                      <path d="M42,25 Q72,80 68,165" stroke="rgba(196,135,122,.28)" strokeWidth="24" strokeLinecap="round" fill="none" />
                      <g transform="translate(0,80)" opacity=".3">
                        {[0, 60, 120, 180, 240, 300].map((deg) => (
                          <ellipse key={deg} cx="0" cy="-16" rx="6" ry="14" fill="#fff" transform={`rotate(${deg})`} />
                        ))}
                        <circle cx="0" cy="0" r="8" fill="rgba(201,169,110,.9)" />
                      </g>
                    </g>
                  </svg>
                </div>
              )}
            </div>

            {/* Product info */}
            <div className="pdp-info">
              <h1 className="pdp-name">{prod.name}</h1>
              <div className="pdp-price-row">
                <span className="pdp-price">₹ {prod.price.toLocaleString('en-IN')}</span>
                <span className={`badge ${prod.badgeClass}`}>{prod.badge}</span>
              </div>
              <p className="pdp-desc">{prod.desc}</p>

              {/* Shades */}
              <label className="opt-lbl">Select Shade</label>
              <div className="shade-row">
                {prod.shades.map((s) => (
                  <div
                    key={s.n}
                    className={`swatch${selectedShade.n === s.n ? ' act' : ''}`}
                    style={{ background: s.c }}
                    title={s.n}
                    onClick={() => setSelectedShade(s)}
                  />
                ))}
              </div>

              {/* Sizes */}
              <div className="size-hd">
                <label className="opt-lbl" style={{ margin: 0 }}>Select Size</label>
                <span className="size-guide">Size Guide</span>
              </div>
              <div className="size-row">
                {prod.sizes.map((s) => (
                  <button
                    key={s}
                    className={`sz-btn${selectedSize === s ? ' act' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <button className={`atc-btn${added ? ' added' : ''}`} onClick={handleATC}>
                {added ? (
                  'Added to Bag ✓'
                ) : (
                  <>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>

              <button
                className={`wl-btn${isWishlisted(prod.id) ? ' wl-active' : ''}`}
                onClick={() => {
                  toggleWishlist(prod)
                  toast(isWishlisted(prod.id) ? 'Removed from Wishlist' : 'Saved to Wishlist ♡')
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24"
                  fill={isWishlisted(prod.id) ? 'var(--petal)' : 'none'}
                  stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
                {isWishlisted(prod.id) ? 'Wishlisted' : 'Wishlist'}
              </button>

              {/* Accordion */}
              <div className="acc">
                <Accordion title="Fabric & Breathability" defaultOpen>
                  {prod.fabric_info || 'Crafted from high-thread-count Mul Cotton and sustainable Silk blends. This open-weave heritage technique ensures maximum airflow, making it perfect for humid climates while maintaining a structured, elegant drape.'}
                </Accordion>
                <Accordion title="Care & Longevity">
                  {prod.care_info || 'Dry clean or gentle hand wash in cold water. Do not wring. Hang to dry in shade. Iron on low heat on reverse side. Store hanging or loosely folded in a breathable cotton bag.'}
                </Accordion>
                <Accordion title="Shipping & Returns">
                  Free shipping on all orders above ₹2,000. Delivery in 5–7 business days. Easy 15-day returns on all unworn items in original packaging.
                </Accordion>
              </div>
            </div>
          </div>
        </div>

        {/* Style With */}
        <StyleWithGrid onNavigate={onNavigate} toast={toast} />
      </div>

      <Footer compact onNavigate={onNavigate} />
    </div>
  )
}
