import { useState } from 'react'
import { CartProvider }     from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { AuthProvider }     from './context/AuthContext'
import { useToast }         from './hooks/useToast'
import Nav              from './components/Nav'
import CartSidebar      from './components/CartSidebar'
import WishlistSidebar  from './components/WishlistSidebar'
import AuthModal        from './components/AuthModal'
import Toast            from './components/Toast'

// Pages
import Home          from './pages/Home/Home'
import Collections   from './pages/Collections/Collections'
import CategoryPage  from './pages/Collections/CategoryPage'
import Heritage      from './pages/Heritage/Heritage'
import About         from './pages/About/About'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Checkout      from './pages/Checkout/Checkout'
import InfoPage      from './pages/Info/InfoPage'
import AdminDashboard from './pages/Admin/AdminDashboard'

const INFO_PAGES = new Set([
  'faq', 'contact', 'size-guide', 'sustainability', 'artisan-network',
  'gift-cards', 'track-order', 'returns', 'shipping', 'privacy', 'terms',
])

export default function App() {
  const [page, setPage]                     = useState('home')
  const [currentProduct, setCurrentProduct] = useState(null)
  const [currentCategory, setCurrentCategory] = useState(null)  // category key for CategoryPage
  const [authOpen, setAuthOpen]             = useState(false)
  const { message, visible, toast }         = useToast()

  const navigate = (pageName, product = null, category = null) => {
    setPage(pageName)
    if (product)  setCurrentProduct(product)
    // 'category' page: renders CategoryPage for a specific style
    if (pageName === 'category' && category) setCurrentCategory(category)
    // 'new-arrivals' shortcut → category page
    if (pageName === 'new-arrivals') { setPage('category'); setCurrentCategory('new-arrivals') }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showAuth = () => setAuthOpen(true)

  const renderPage = () => {
    if (INFO_PAGES.has(page)) {
      return <InfoPage pageKey={page} onNavigate={navigate} toast={toast} />
    }
    switch (page) {
      case 'home':
        return <Home onNavigate={navigate} toast={toast} />
      case 'collections':
        return <Collections onNavigate={navigate} />
      case 'category':
        return <CategoryPage categoryKey={currentCategory} onNavigate={navigate} toast={toast} />
      case 'heritage':
        return <Heritage onNavigate={navigate} />
      case 'about':
        return <About onNavigate={navigate} />
      case 'product':
        return <ProductDetail product={currentProduct} onNavigate={navigate} toast={toast} />
      case 'checkout':
        return <Checkout onNavigate={navigate} toast={toast} />
      case 'admin':
        return <AdminDashboard onNavigate={navigate} toast={toast} />
      default:
        return <Home onNavigate={navigate} toast={toast} />
    }
  }

  return (
    <CartProvider>
      <WishlistProvider>
        <AuthProvider onShowAuth={showAuth}>
          <Nav onNavigate={navigate} currentPage={page} onShowAuth={showAuth} />
          <CartSidebar onNavigate={navigate} onShowAuth={showAuth} />
          <WishlistSidebar onNavigate={navigate} />
          <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
          {renderPage()}
          <Toast message={message} visible={visible} />
        </AuthProvider>
      </WishlistProvider>
    </CartProvider>
  )
}
