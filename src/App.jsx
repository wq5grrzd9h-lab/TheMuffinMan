import { useLocation, BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Gifting from './pages/Gifting'
import NotFound from './pages/NotFound'
import './App.css'

function Placeholder({ title }) {
  return (
    <main style={{ minHeight: '60vh' }}>
      <section className="section">
        <div className="container">
          <span className="label">The Muffin Man</span>
          <h1>{title}</h1>
          <p>This page is coming soon.</p>
        </div>
      </section>
    </main>
  )
}

/*
 * TransitionLayout must live inside <BrowserRouter> so it can call useLocation.
 * Keying the wrapper div on location.key remounts it on every navigation,
 * re-triggering the .page-transition CSS animation.
 */
function TransitionLayout() {
  const location = useLocation()
  return (
    <div key={location.key} className="page-transition">
      <Routes>
        <Route path="/"                   element={<Home />} />
        <Route path="/shop"               element={<Shop />} />
        <Route path="/product/:id"        element={<ProductDetail />} />
        <Route path="/gifting"            element={<Gifting />} />
        <Route path="/cart"               element={<Cart />} />
        <Route path="/checkout"           element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/our-story"          element={<Placeholder title="Our Story" />} />
        <Route path="/faq"                element={<Placeholder title="FAQ" />} />
        <Route path="/shipping-policy"    element={<Placeholder title="Shipping Policy" />} />
        <Route path="/returns"            element={<Placeholder title="Returns" />} />
        <Route path="/privacy"            element={<Placeholder title="Privacy Policy" />} />
        <Route path="*"                   element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <TransitionLayout />
        <Footer />
        <BackToTop />
        <CookieBanner />
      </CartProvider>
    </BrowserRouter>
  )
}
