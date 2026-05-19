import { useState, useRef } from 'react'
import { useCart } from '../../context/CartContext'
import Footer from '../../components/Footer'

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postal: '',
  state: '',
  phone: '',
  cardNum: '',
  expiry: '',
  cvv: '',
}

export default function Checkout({ onNavigate, toast }) {
  const { cart, cartTotal, removeFromCart, changeQty, clearCart } = useCart()
  const [payMethod, setPayMethod] = useState('card')
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [processing, setProcessing] = useState(false)
  const [done, setDone] = useState(false)

  const tax = Math.round(cartTotal * 0.08)
  const total = cartTotal + tax

  const setField = (key) => (e) => {
    let val = e.target.value
    // Card formatting
    if (key === 'cardNum') {
      val = val.replace(/\D/g, '').substring(0, 16).replace(/(.{4})/g, '$1 ').trim()
    }
    if (key === 'expiry') {
      val = val.replace(/\D/g, '').substring(0, 4)
      if (val.length >= 2) val = val.substring(0, 2) + ' / ' + val.substring(2)
    }
    setForm((f) => ({ ...f, [key]: val }))
    setErrors((err) => ({ ...err, [key]: false }))
  }

  const validate = () => {
    const required = ['firstName', 'lastName', 'address', 'city', 'postal', 'state', 'phone']
    if (payMethod === 'card') required.push('cardNum', 'expiry', 'cvv')
    const newErrors = {}
    required.forEach((k) => {
      if (!form[k].trim()) newErrors[k] = true
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleComplete = () => {
    if (!validate()) {
      toast('Please fill all delivery details')
      return
    }
    setProcessing(true)
    setTimeout(() => {
      clearCart()
      setDone(true)
      toast('Order placed! Thank you for choosing PhoolAura 🌸')
      setTimeout(() => onNavigate('home'), 2500)
    }, 1600)
  }

  const inp = (key, placeholder, maxLength) => (
    <input
      className="form-inp"
      placeholder={placeholder}
      value={form[key]}
      onChange={setField(key)}
      maxLength={maxLength}
      style={errors[key] ? { borderColor: 'var(--petal)' } : {}}
    />
  )

  return (
    <div className="page co-page">
      <div className="container co-inner">
        {/* Header */}
        <div className="co-head">
          <h1>Checkout</h1>
          <p>Refining your selection with grace.</p>
        </div>

        {/* Steps */}
        <div className="co-steps">
          <div className="step-b act">1</div>
          <span className="step-n act">BAG</span>
          <div className="step-div" />
          <div className="step-b">2</div>
          <span className="step-n">DETAILS</span>
        </div>

        <div className="co-layout">
          {/* Left: bag */}
          <div className="co-bag">
            <div className="bag-ttl">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              Your Selection
            </div>

            {cart.length === 0 ? (
              <p style={{ fontStyle: 'italic', color: 'var(--muted)', padding: '1rem 0' }}>
                Your bag is empty —{' '}
                <span style={{ cursor: 'pointer', color: 'var(--petal)', borderBottom: '1px solid' }} onClick={() => onNavigate('home')}>
                  continue shopping
                </span>
              </p>
            ) : (
              cart.map((item) => (
                <div className="bag-item-row" key={item.key}>
                  <div className="bag-itm-img">
                    <div className={item.ph} style={{ width: '100%', height: '100%' }} />
                  </div>
                  <div className="bag-itm-i">
                    <div className="bag-itm-nm">{item.name}</div>
                    <div className="bag-itm-m">Color: {item.shade}<br />Size: {item.size}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '.7rem' }}>
                      <div className="qty-ctrl">
                        <button className="qty-b" onClick={() => changeQty(item.key, -1)}>−</button>
                        <div className="qty-n">{item.qty}</div>
                        <button className="qty-b" onClick={() => changeQty(item.key, 1)}>+</button>
                      </div>
                      <button className="rm-btn" onClick={() => removeFromCart(item.key)}>✕ Remove</button>
                    </div>
                  </div>
                  <div className="bag-itm-p">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                </div>
              ))
            )}

            <div className="bag-foot">
              <div className="bag-badges">
                <span className="bag-badge">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Crafted with Grace packaging
                </span>
                <span className="bag-badge">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Ethically Sourced Fabric
                </span>
              </div>
              <p className="bag-promise">
                Every piece in your aura is meticulously inspected for quality and wrapped in our signature biodegradable floral packaging.
              </p>
            </div>
          </div>

          {/* Right: forms + summary */}
          <div className="co-r">
            {/* Delivery */}
            <div className="co-card">
              <div className="card-ttl">Delivery Details</div>
              <div className="form-row">
                <div className="form-fld">
                  <label className="form-lbl">First Name</label>
                  {inp('firstName', 'Evelyn')}
                </div>
                <div className="form-fld">
                  <label className="form-lbl">Last Name</label>
                  {inp('lastName', 'Rosewood')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-fld form-full">
                  <label className="form-lbl">Shipping Address</label>
                  {inp('address', '123 Serenity Lane, Suite 400')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-fld">
                  <label className="form-lbl">City</label>
                  {inp('city', 'Jaipur')}
                </div>
                <div className="form-fld">
                  <label className="form-lbl">Postal Code</label>
                  {inp('postal', '302001')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-fld">
                  <label className="form-lbl">State</label>
                  {inp('state', 'Rajasthan')}
                </div>
                <div className="form-fld">
                  <label className="form-lbl">Phone</label>
                  {inp('phone', '+91 98765 43210')}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="co-card">
              <div className="card-ttl">Payment Method</div>
              <div className="pay-methods">
                {[
                  { key: 'card', label: 'Card', icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                  )},
                  { key: 'bank', label: 'Bank', icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  )},
                  { key: 'paypal', label: 'PayPal', icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  )},
                ].map(({ key, label, icon }) => (
                  <div
                    key={key}
                    className={`pay-m${payMethod === key ? ' act' : ''}`}
                    onClick={() => setPayMethod(key)}
                  >
                    {icon}
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {payMethod === 'card' && (
                <div style={{ marginTop: '1.2rem' }}>
                  <div className="form-row">
                    <div className="form-fld form-full">
                      <label className="form-lbl">Card Number</label>
                      {inp('cardNum', '1234 5678 9012 3456', 19)}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-fld">
                      <label className="form-lbl">Expiry</label>
                      {inp('expiry', 'MM / YY', 7)}
                    </div>
                    <div className="form-fld">
                      <label className="form-lbl">CVV</label>
                      {inp('cvv', '•••', 3)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="co-card">
              <div style={{ fontSize: '.75rem', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--bark)', marginBottom: '1.2rem' }}>
                Order Summary
              </div>
              <div className="sum-row">
                <span className="sl">Subtotal</span>
                <span className="sv">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="sum-row">
                <span className="sl">Shipping</span>
                <span className="sv" style={{ color: 'var(--sage)' }}>Complimentary</span>
              </div>
              <div className="sum-row">
                <span className="sl">Estimated GST (8%)</span>
                <span className="sv">₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="sum-row tot">
                <div>
                  <span className="sl">Total</span>
                  <div className="sum-tax">Includes GST where applicable</div>
                </div>
                <span className="sv">₹{total.toLocaleString('en-IN')}</span>
              </div>

              <button
                className="complete-btn"
                onClick={handleComplete}
                disabled={processing}
                style={done ? { background: 'var(--sage)' } : {}}
              >
                {processing && !done ? 'Processing…' : done ? '✓ Order Placed!' : 'Complete Purchase'}
              </button>

              <div className="secure-note">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                Secure Encrypted Transaction
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer compact onNavigate={onNavigate} />
    </div>
  )
}
