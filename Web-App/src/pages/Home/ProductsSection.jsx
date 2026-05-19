import { PRODUCTS } from '../../data/products'
import { useWishlist } from '../../context/WishlistContext'
import ProductImage from '../../components/ProductImage'

export default function ProductsSection({ onNavigate }) {
  const { toggleWishlist, isWishlisted } = useWishlist()
  return (
    <section className="sec" style={{ background: 'var(--warm)' }}>
      <div className="container">
        <div className="sec-hd rv">
          <div>
            <h2 className="sec-title">Summer <em>Silhouettes</em></h2>
            <p className="sec-sub">Woven for warmth, cut for grace</p>
          </div>
          <span className="view-all" onClick={() => onNavigate('collections')}>View All</span>
        </div>

        <div className="prod-grid">
          {PRODUCTS.map((p, idx) => (
            <div
              key={p.id}
              className={`prod-card rv${idx > 0 ? ` d${idx}` : ''}`}
              onClick={() => onNavigate('product', p)}
            >
              <div className="prod-img">
                <ProductImage
                  product={p}
                  style={{ width: '100%', height: '100%', minHeight: '340px', position: 'relative', overflow: 'hidden' }}
                  className="bg"
                />
                {/* Wishlist heart */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }}
                  style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    background: 'rgba(247,244,239,.88)', border: 'none',
                    borderRadius: '50%', width: 34, height: 34,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 1px 6px rgba(44,26,23,.12)',
                    transition: 'background .25s',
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
      </div>
    </section>
  )
}
