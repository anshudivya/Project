import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import ProductImage from './ProductImage'

export default function CartSidebar({ onNavigate, onShowAuth }) {
  const { cart, cartOpen, setCartOpen, cartTotal, removeFromCart, changeQty } = useCart()
  const { isLoggedIn } = useAuth()

  const closeCart = () => setCartOpen(false)

  const gotoCheckout = () => {
    if (!isLoggedIn) {
      closeCart()
      onShowAuth?.()
      return
    }
    closeCart()
    onNavigate('checkout')
  }

  return (
    <>
      <div className={`cart-ov${cartOpen ? ' open' : ''}`} onClick={closeCart} />
      <div className={`cart-sb${cartOpen ? ' open' : ''}`}>
        <div className="cart-hd">
          <h3>Your Aura</h3>
          <div className="cart-cls" onClick={closeCart}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
        </div>

        <div className="cart-items-list">
          {cart.length === 0 ? (
            <div className="cart-empty-msg">
              Your aura is empty.<br />Discover something beautiful.
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-it" key={item.key}>
                <div className="cart-it-img">
                  <ProductImage product={item} style={{ width: '100%', height: '100%' }} />
                </div>
                <div className="cart-it-info">
                  <div className="cart-it-nm">{item.name}</div>
                  <div className="cart-it-meta">{item.shade} · {item.size}</div>
                  <div className="cart-it-p">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginTop: '.5rem' }}>
                    <div className="qty-ctrl">
                      <button className="qty-b" onClick={() => changeQty(item.key, -1)}>−</button>
                      <div className="qty-n">{item.qty}</div>
                      <button className="qty-b" onClick={() => changeQty(item.key, 1)}>+</button>
                    </div>
                    <button className="rm-btn" onClick={() => removeFromCart(item.key)}>✕ Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-ft">
          <div className="cart-tot-row">
            <span className="cart-tot-lbl">Total</span>
            <span className="cart-tot-val">₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <button className="co-btn" onClick={gotoCheckout}>
            {isLoggedIn ? 'Proceed to Checkout' : 'Sign In to Checkout'}
          </button>
          <span className="cont-shop" onClick={closeCart}>Continue Shopping</span>
        </div>
      </div>
    </>
  )
}
