import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './CookieBanner.css'

const STORAGE_KEY = 'tmm_cookies_v1'

export default function CookieBanner() {
  // Lazy init: read localStorage once on mount
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'yes'
  )
  // Slide-in: wait one tick so the CSS transition fires
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!dismissed) {
      const t = setTimeout(() => setVisible(true), 120)
      return () => clearTimeout(t)
    }
  }, [dismissed])

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'yes')
    setVisible(false)
    // Keep component mounted briefly so the slide-out animation plays
    setTimeout(() => setDismissed(true), 420)
  }

  if (dismissed) return null

  return (
    <div
      className={`cookie-banner${visible ? ' cookie-banner--visible' : ''}`}
      role="status"
      aria-label="Cookie notice"
    >
      <div className="cookie-banner__inner container">
        <p className="cookie-banner__text">
          We use cookies to keep your cart and preferences between visits.
          No advertising, no third-party tracking.
        </p>
        <div className="cookie-banner__actions">
          <Link to="/privacy" className="cookie-banner__learn">
            Privacy policy
          </Link>
          <button className="cookie-banner__accept" onClick={accept}>
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
