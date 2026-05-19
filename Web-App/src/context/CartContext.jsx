import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('pa_cart') || '[]')
  } catch {
    return []
  }
}

function saveCart(cart) {
  localStorage.setItem('pa_cart', JSON.stringify(cart))
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)

  const updateCart = useCallback((updater) => {
    setCart((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveCart(next)
      return next
    })
  }, [])

  const addToCart = useCallback(
    (prod, shade, size, qty = 1) => {
      const key = `${prod.id}-${shade}-${size}`
      updateCart((prev) => {
        const ex = prev.find((i) => i.key === key)
        if (ex) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
        }
        return [
          ...prev,
          { key, id: prod.id, name: prod.name, price: prod.price, shade, size, qty, ph: prod.ph },
        ]
      })
      setCartOpen(true)
    },
    [updateCart]
  )

  const removeFromCart = useCallback(
    (key) => {
      updateCart((prev) => prev.filter((i) => i.key !== key))
    },
    [updateCart]
  )

  const changeQty = useCallback(
    (key, delta) => {
      updateCart((prev) =>
        prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
      )
    },
    [updateCart]
  )

  const clearCart = useCallback(() => {
    updateCart([])
  }, [updateCart])

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        changeQty,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
