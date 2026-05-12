import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="nf-page">
      <div className="container">
        <div className="nf-inner">
          <div className="nf-visual" aria-hidden="true">
            <span className="nf-number">404</span>
            <span className="nf-emoji">🧁</span>
          </div>

          <div className="nf-content">
            <span className="label">Page Not Found</span>
            <h1 className="nf-heading">Gone before we could box it.</h1>
            <p className="nf-sub">
              That page must have been today's special — it sold out before you
              got here. But there's plenty more fresh from the oven.
            </p>
            <div className="nf-ctas">
              <Link to="/" className="nf-cta nf-cta--primary">Back to Home</Link>
              <Link to="/shop" className="nf-cta nf-cta--ghost">Shop All Muffins</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
