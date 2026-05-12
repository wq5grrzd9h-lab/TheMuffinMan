import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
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

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/"               element={<Placeholder title="Artisan muffins, shipped to your door." />} />
          <Route path="/shop"           element={<Placeholder title="Shop" />} />
          <Route path="/our-story"      element={<Placeholder title="Our Story" />} />
          <Route path="/gifting"        element={<Placeholder title="Gifting" />} />
          <Route path="/cart"           element={<Placeholder title="Your Cart" />} />
          <Route path="/faq"            element={<Placeholder title="FAQ" />} />
          <Route path="/shipping-policy" element={<Placeholder title="Shipping Policy" />} />
          <Route path="/returns"        element={<Placeholder title="Returns" />} />
          <Route path="*"               element={<Placeholder title="Page not found." />} />
        </Routes>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  )
}
