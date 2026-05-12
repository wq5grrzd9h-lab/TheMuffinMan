import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const HELP_LINKS = [
  { to: '/faq',             label: 'FAQ'             },
  { to: '/shipping-policy', label: 'Shipping Policy' },
  { to: '/returns',         label: 'Returns'         },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__top">

          {/* About */}
          <div className="footer__col">
            <span className="footer__about-brand">The Muffin Man</span>
            <p className="footer__about-copy">
              Small-batch, artisan muffins made with heirloom grains and seasonal ingredients.
              Baked to order, shipped with care.
            </p>
          </div>

          {/* About links */}
          <div className="footer__col">
            <p className="footer__col-heading">About</p>
            <ul className="footer__links">
              <li><Link to="/our-story" className="footer__link">Our Story</Link></li>
              <li><Link to="/bakery"    className="footer__link">The Bakery</Link></li>
              <li><Link to="/gifting"   className="footer__link">Gifting</Link></li>
              <li><Link to="/press"     className="footer__link">Press</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer__col">
            <p className="footer__col-heading">Help</p>
            <ul className="footer__links">
              {HELP_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer__link">{label}</Link>
                </li>
              ))}
              <li><Link to="/contact" className="footer__link">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__col">
            <p className="footer__col-heading">Stay in the oven loop</p>
            {submitted ? (
              <p className="footer__newsletter-tagline" style={{ color: 'var(--color-gold-light)' }}>
                You&rsquo;re on the list. Something good is baking.
              </p>
            ) : (
              <form className="footer__form" onSubmit={handleSubmit} noValidate>
                <p className="footer__newsletter-tagline">
                  New flavors, seasonal drops, and the occasional love letter — straight to your inbox.
                </p>
                <div className="footer__input-row">
                  <input
                    className="footer__input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    aria-label="Email address"
                  />
                  <button type="submit" className="footer__submit">
                    Join
                  </button>
                </div>
                <p className="footer__fine-print">
                  No spam, ever. Unsubscribe any time.
                </p>
              </form>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} The Muffin Man. All rights reserved.
          </p>
          <nav className="footer__bottom-links" aria-label="Legal">
            <Link to="/privacy"  className="footer__bottom-link">Privacy</Link>
            <Link to="/terms"    className="footer__bottom-link">Terms</Link>
            <Link to="/accessibility" className="footer__bottom-link">Accessibility</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
