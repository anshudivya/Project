import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { label: 'Home',         page: 'home'        },
  { label: 'Collections',  page: 'collections' },
  { label: 'New Arrivals', page: 'new-arrivals'},
  { label: 'Heritage',     page: 'heritage'    },
  { label: 'About Us',     page: 'about'       },
]

export default function Nav({ onNavigate, currentPage, onShowAuth }) {
  const [scrolled, setScrolled]   = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [userMenu, setUserMenu]   = useState(false)
  const [mobOpen, setMobOpen]     = useState(false)

  const { cartCount, setCartOpen }        = useCart()
  const { wishlist, setWishlistOpen }     = useWishlist()
  const { user, isLoggedIn, isAdmin, logout } = useAuth()
  const wishlistCount = wishlist.length

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close user dropdown when clicking elsewhere
  useEffect(() => {
    if (!userMenu) return
    const close = () => setUserMenu(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [userMenu])

  // Close mobile menu on route change
  useEffect(() => { setMobOpen(false) }, [currentPage])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchVal.trim()) { onNavigate('collections'); setMobOpen(false) }
  }

  const goto = (page) => { onNavigate(page); setMobOpen(false) }

  // 'category' page is a sub-page of Collections — keep Collections link highlighted
  const activePage = currentPage === 'category' ? 'collections' : currentPage

  return (
    <>
      <nav className={`nav${scrolled ? ' sc' : ''}`}>
        <div className="nav-in">
          {/* Logo */}
          <div className="nav-logo" onClick={() => goto('home')}>
            Phool<em>Aura</em>
          </div>

          {/* Desktop links */}
          <ul className="nav-links">
            {NAV_LINKS.map(({ label, page }) => (
              <li key={page}>
                <a className={activePage === page ? 'act' : ''} onClick={() => goto(page)}>
                  {label}
                </a>
              </li>
            ))}
            {isAdmin && (
              <li>
                <a className={activePage === 'admin' ? 'act' : ''} onClick={() => goto('admin')} style={{ color: 'var(--petal)' }}>
                  Admin
                </a>
              </li>
            )}
          </ul>

          {/* Desktop search */}
          <form className="nav-search" onSubmit={handleSearch}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text" placeholder="Search heritage..."
              value={searchVal} onChange={e => setSearchVal(e.target.value)}
            />
          </form>

          {/* Actions */}
          <div className="nav-actions">
            {/* Wishlist */}
            <div className="nav-icon" title={`Wishlist (${wishlistCount})`}
              onClick={() => setWishlistOpen(true)} style={{ position: 'relative' }}>
              <svg width="20" height="20" viewBox="0 0 24 24"
                fill={wishlistCount > 0 ? 'var(--petal-l)' : 'none'}
                stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="cbadge show" style={{ background: 'var(--petal-d)' }}>{wishlistCount}</span>
              )}
            </div>

            {/* Cart */}
            <div className="nav-icon" title="Cart" onClick={() => setCartOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <span className={`cbadge${cartCount > 0 ? ' show' : ''}`}>{cartCount}</span>
            </div>

            {/* Account */}
            <div className="nav-icon" title={isLoggedIn ? user.name : 'Sign In'}
              style={{ position: 'relative' }}
              onClick={(e) => {
                e.stopPropagation()
                if (!isLoggedIn) { onShowAuth?.(); return }
                setUserMenu(m => !m)
              }}
            >
              {isLoggedIn && user.avatar ? (
                <img src={user.avatar} alt={user.name}
                  style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
              {isLoggedIn && (
                <span style={{
                  position: 'absolute', bottom: -3, right: -3, width: 8, height: 8,
                  borderRadius: '50%', background: '#22c55e', border: '1.5px solid var(--warm)',
                }} />
              )}

              {/* User dropdown */}
              {userMenu && isLoggedIn && (
                <div style={{
                  position: 'absolute', top: '140%', right: 0,
                  background: 'var(--warm)', border: '1px solid var(--border-d)',
                  borderRadius: 'var(--r)', boxShadow: '0 8px 28px rgba(44,26,23,.12)',
                  minWidth: 180, zIndex: 400, overflow: 'hidden',
                }}>
                  <div style={{ padding: '.9rem 1.1rem', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '.82rem', fontWeight: 500, color: 'var(--bark)' }}>{user.name}</div>
                    {user.email && (
                      <div style={{ fontSize: '.68rem', color: 'var(--muted)', marginTop: '.15rem' }}>{user.email}</div>
                    )}
                  </div>
                  {[
                    { label: 'My Orders', action: () => onNavigate('orders') },
                    ...(isAdmin ? [{ label: 'Admin Dashboard', action: () => onNavigate('admin') }] : []),
                    { label: 'Sign Out', action: () => { logout(); setUserMenu(false) }, danger: true },
                  ].map(item => (
                    <button key={item.label}
                      onClick={(e) => { e.stopPropagation(); item.action(); setUserMenu(false) }}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '.7rem 1.1rem', background: 'none', border: 'none',
                        cursor: 'pointer', fontFamily: 'var(--ff-sans)', fontSize: '.75rem',
                        color: item.danger ? '#dc2626' : 'var(--bark)', letterSpacing: '.06em',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--cream2)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hamburger — mobile only */}
            <button className="nav-burger" onClick={() => setMobOpen(o => !o)} aria-label="Menu">
              <span style={{ transform: mobOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
              <span style={{ opacity: mobOpen ? 0 : 1 }} />
              <span style={{ transform: mobOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`mob-menu${mobOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(({ label, page }) => (
          <div key={page} className={`mob-link${activePage === page ? ' act' : ''}`}
            onClick={() => goto(page)}>
            {label}
          </div>
        ))}
        {isAdmin && (
          <div className={`mob-link${activePage === 'admin' ? ' act' : ''}`}
            onClick={() => goto('admin')} style={{ color: 'var(--petal)' }}>
            Admin
          </div>
        )}
        {isLoggedIn ? (
          <div className="mob-link" style={{ color: '#dc2626' }}
            onClick={() => { logout(); setMobOpen(false) }}>
            Sign Out ({user.name})
          </div>
        ) : (
          <div className="mob-link" onClick={() => { setMobOpen(false); onShowAuth?.() }}>
            Sign In / Register
          </div>
        )}
        <form className="mob-search" onSubmit={handleSearch}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="Search..." value={searchVal}
            onChange={e => setSearchVal(e.target.value)} />
        </form>
      </div>
    </>
  )
}
