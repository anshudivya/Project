import { createContext, useContext, useState, useCallback } from 'react'

const WishlistContext = createContext(null)

function load() {
  try { return JSON.parse(localStorage.getItem('pa_wishlist') || '[]') } catch { return [] }
}
function save(list) { localStorage.setItem('pa_wishlist', JSON.stringify(list)) }

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist]     = useState(load)
  const [wishlistOpen, setWishlistOpen] = useState(false)

  const update = useCallback((fn) => {
    setWishlist(prev => { const next = fn(prev); save(next); return next })
  }, [])

  const toggleWishlist = useCallback((product) => {
    update(prev => {
      const exists = prev.find(p => p.id === product.id)
      return exists ? prev.filter(p => p.id !== product.id) : [...prev, product]
    })
  }, [update])

  const removeFromWishlist = useCallback((id) => {
    update(prev => prev.filter(p => p.id !== id))
  }, [update])

  const isWishlisted = useCallback((id) => wishlist.some(p => p.id === id), [wishlist])

  return (
    <WishlistContext.Provider value={{ wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, removeFromWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
