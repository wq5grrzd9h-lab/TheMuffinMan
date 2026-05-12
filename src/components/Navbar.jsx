import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import logo from '../assets/logo.png'
import './Navbar.css'

const NAV_LINKS = [
  { to: '/shop',      label: 'Shop'      },
  { to: '/our-story', label: 'Our Story' },
  { to: '/gifting',   label: 'Gifting'   },
]

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

export default function Navbar() {
  const { count } = useCart()
  const location  = useLocation()
  const [open, setOpen] = useState(false)

  // Close drawer on route change
  useEffect(() => { setOpen(false) }, [location.pathname])

  // Close drawer on Escape
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className="navbar" role="banner">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__brand" aria-label="The Muffin Man — home">
            <img src={logo} alt="The Muffin Man" className="navbar__logo" />
          </Link>

          {/* Desktop nav */}
          <nav className="navbar__nav" aria-label="Main navigation">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  ['navbar__link', isActive ? 'active' : ''].filter(Boolean).join(' ')
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right: cart + hamburger */}
          <div className="navbar__right">
            <Link
              to="/cart"
              className="navbar__cart"
              aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            >
              <CartIcon />
              <span className="navbar__badge" data-empty={count === 0 ? 'true' : 'false'}>
                {count > 99 ? '99+' : count}
              </span>
            </Link>

            <button
              className={`navbar__hamburger${open ? ' is-open' : ''}`}
              onClick={() => setOpen(v => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-drawer"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile overlay ──────────────────────────────────────────────── */}
      <div
        className={`mobile-overlay${open ? ' mobile-overlay--open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile drawer ───────────────────────────────────────────────── */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer${open ? ' mobile-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mobile-drawer__header">
          <Link to="/" className="mobile-drawer__brand" tabIndex={open ? 0 : -1} aria-label="The Muffin Man — home">
            <img src={logo} alt="The Muffin Man" className="navbar__logo navbar__logo--sm" />
          </Link>
          <button
            className="mobile-drawer__close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                 strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                ['mobile-drawer__link', isActive ? 'active' : ''].filter(Boolean).join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/cart"
            className="mobile-drawer__link mobile-drawer__link--cart"
            tabIndex={open ? 0 : -1}
          >
            Cart
            {count > 0 && (
              <span className="mobile-drawer__cart-badge">{count > 99 ? '99+' : count}</span>
            )}
          </Link>
        </nav>

        <div className="mobile-drawer__footer">
          <span className="mobile-drawer__tagline">
            <em>Baked fresh. Shipped with care.</em>
          </span>
        </div>
      </div>
    </>
  )
}
