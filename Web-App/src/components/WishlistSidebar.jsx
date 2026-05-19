import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function WishlistSidebar({ onNavigate }) {
  const { wishlist, wishlistOpen, setWishlistOpen, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const close = () => setWishlistOpen(false)

  const handleMoveToCart = (item) => {
    addToCart(item, item.shades?.[0]?.n || 'Default', item.sizes?.[0] || 'Free Size')
    removeFromWishlist(item.id)
  }

  return (
    <>
      {/* Overlay */}
      <div
        style={{
          position: 'fixed', inset: 0, background: 'rgba(44,26,23,.42)', zIndex: 300,
          opacity: wishlistOpen ? 1 : 0, pointerEvents: wishlistOpen ? 'all' : 'none',
          transition: 'opacity .3s cubic-bezier(.25,.46,.45,.94)',
        }}
        onClick={close}
      />

      {/* Sidebar — wl-sb class lets CSS media queries control width */}
      <div
        className="wl-sb"
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(400px, 100vw)',
          background: 'var(--warm)',
          transform: wishlistOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .3s cubic-bezier(.25,.46,.45,.94)',
          zIndex: 301, display: 'flex', flexDirection: 'column',
          boxShadow: '-8px 0 40px rgba(44,26,23,.1)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 1.8rem', borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.25rem', fontWeight: 400, color: 'var(--bark)' }}>
              Wishlist
            </h3>
            <div style={{ fontSize: '.68rem', color: 'var(--muted)', marginTop: '.15rem', letterSpacing: '.08em' }}>
              {wishlist.length} {wishlist.length === 1 ? 'piece' : 'pieces'} saved
            </div>
          </div>
          <div onClick={close} style={{ color: 'var(--muted)', cursor: 'pointer', padding: 4, transition: 'color .3s' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.2rem 1.8rem' }}>
          {wishlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--petal-l)" strokeWidth="1" style={{ margin: '0 auto 1.2rem', display: 'block' }}>
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              <p style={{ fontFamily: 'var(--ff-serif)', fontStyle: 'italic', fontSize: '1rem', color: 'var(--muted)' }}>
                Your wishlist is empty.<br />Heart a piece to save it here.
              </p>
              <button
                className="btn-g"
                style={{ marginTop: '1.5rem', fontSize: '.68rem' }}
                onClick={() => { close(); onNavigate('collections') }}
              >
                Browse Collections
              </button>
            </div>
          ) : (
            wishlist.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '1rem', padding: '1.1rem 0', borderBottom: '1px solid var(--border)' }}>
                {/* Image */}
                <div
                  style={{ width: 76, height: 96, flexShrink: 0, borderRadius: 'var(--r)', overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => { close(); onNavigate('product', item) }}
                >
                  <div className={item.ph} style={{ width: '100%', height: '100%' }} />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{ fontFamily: 'var(--ff-serif)', fontSize: '.95rem', color: 'var(--bark)', marginBottom: '.2rem', cursor: 'pointer' }}
                    onClick={() => { close(); onNavigate('product', item) }}
                  >
                    {item.name}
                  </div>
                  <div style={{ fontSize: '.7rem', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--light)', marginBottom: '.5rem' }}>
                    {item.tag}
                  </div>
                  <div style={{ fontSize: '.9rem', fontWeight: 500, color: 'var(--bark)', marginBottom: '.8rem' }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>

                  <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
                    <button
                      onClick={() => handleMoveToCart(item)}
                      style={{
                        fontSize: '.62rem', letterSpacing: '.14em', textTransform: 'uppercase',
                        padding: '.45rem .9rem', background: 'var(--rose-bg)', color: '#fff',
                        border: 'none', cursor: 'pointer', fontFamily: 'var(--ff-sans)',
                        borderRadius: 'var(--r)', transition: 'background .3s',
                      }}
                    >
                      Move to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      style={{
                        fontSize: '.62rem', letterSpacing: '.12em', textTransform: 'uppercase',
                        color: 'var(--light)', background: 'none', border: 'none',
                        cursor: 'pointer', fontFamily: 'var(--ff-sans)', transition: 'color .3s',
                      }}
                    >
                      ✕ Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div style={{ padding: '1.5rem 1.8rem', borderTop: '1px solid var(--border)', background: 'var(--cream)' }}>
            <button className="co-btn" onClick={() => { close(); onNavigate('collections') }}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
