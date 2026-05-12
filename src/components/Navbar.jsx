import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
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

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner">
        {/* Brand */}
        <Link to="/" className="navbar__brand" aria-label="The Muffin Man — home">
          The Muffin Man
        </Link>

        {/* Nav links */}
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

        {/* Cart */}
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
        </div>
      </div>
    </header>
  )
}
