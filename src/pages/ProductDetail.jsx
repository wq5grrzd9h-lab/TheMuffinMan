import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products, CARD_GRADIENTS } from '../data/products'
import './ProductDetail.css'

// ─── Per-category long descriptions ────────────────────────────────────────
function getLongDescription(product) {
  const map = {
    Classic:
      `Our ${product.name} has been one of the most-requested items since the bakery's first weekend. ` +
      `${product.description} ` +
      `We use only free-range eggs and European-style butter to achieve a crumb that's rich without feeling heavy. ` +
      `Each muffin is hand-portioned and baked in small rounds of twelve for a consistent, generously domed top.`,
    Seasonal:
      `The ${product.name} joins the menu only when local ingredients are at their absolute peak — and it leaves just as quickly. ` +
      `${product.description} ` +
      `Our bakers adjust the recipe week to week as the harvest shifts, which means no two batches are quite alike. ` +
      `Get it while it lasts — this one won't be here long.`,
    'Gluten-Free':
      `Our ${product.name} began as a three-year project: could we make a gluten-free muffin indistinguishable from its wheat counterpart? ` +
      `${product.description} ` +
      `Made in a dedicated gluten-free environment with no cross-contamination risk. ` +
      `Each muffin is individually wrapped in our signature kraft paper, keeping it fresh from oven to doorstep.`,
    Vegan:
      `The ${product.name} was born from a deceptively simple challenge: make a fully plant-based muffin with zero compromise on texture or depth of flavour. ` +
      `${product.description} ` +
      `Oat milk delivers a round, creamy base while cold-pressed coconut oil provides the fat structure that butter would in a classic recipe. ` +
      `Completely dairy-free, egg-free, and deeply satisfying.`,
  }
  return map[product.category] ?? `${product.description} Baked fresh each morning and shipped the same day.`
}

// ─── Ingredients per category ───────────────────────────────────────────────
const INGREDIENTS = {
  Classic:
    'Unbleached all-purpose flour, cane sugar, free-range eggs, European-style unsalted butter, whole milk, natural vanilla extract, baking powder, fine sea salt, product-specific inclusions (listed on label). ' +
    'Contains: Wheat, Eggs, Milk. May contain traces of Tree Nuts and Soy.',
  Seasonal:
    'Unbleached all-purpose flour, cane sugar, free-range eggs, European-style unsalted butter, seasonal produce (variety listed on label), natural pectin, baking powder, sea salt. ' +
    'Contains: Wheat, Eggs, Milk. May contain Tree Nuts.',
  'Gluten-Free':
    'Blanched almond flour, tapioca starch, certified GF rolled oats, cane sugar, free-range eggs, cold-pressed coconut oil, natural vanilla extract, baking powder, fine sea salt. ' +
    'Contains: Eggs, Tree Nuts (Almonds). Produced in a dedicated gluten-free facility — no shared equipment.',
  Vegan:
    'Certified GF oat flour, unrefined cane sugar, oat milk, cold-pressed coconut oil, ground golden flaxseed, baking powder, fine sea salt, natural vanilla extract, product-specific inclusions (listed on label). ' +
    'Free from: Dairy, Eggs, Soy, Tree Nuts. Processed in a facility that handles oats.',
}

// ─── Accordion ─────────────────────────────────────────────────────────────
function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`accordion${open ? ' accordion--open' : ''}`}>
      <button
        className="accordion__trigger"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <span className="accordion__trigger-title">{title}</span>
        <svg
          className="accordion__chevron"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="accordion__panel" aria-hidden={!open}>
        <div className="accordion__content">{children}</div>
      </div>
    </div>
  )
}

// ─── Related product card ───────────────────────────────────────────────────
function RelatedCard({ product }) {
  const navigate = useNavigate()
  const badgeKey = product.badge?.toLowerCase()
  return (
    <article
      className="related-card"
      onClick={() => navigate(`/product/${product.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/product/${product.id}`)}
      tabIndex={0}
      role="link"
      aria-label={`${product.name} — $${product.price.toFixed(2)}`}
    >
      <div
        className="related-card__image"
        style={{ background: CARD_GRADIENTS[product.colorIndex] }}
        aria-hidden="true"
      >
        {product.badge && (
          <span className={`related-card__badge related-card__badge--${badgeKey}`}>
            {product.badge}
          </span>
        )}
        <span className="related-card__emoji">{product.emoji}</span>
      </div>
      <div className="related-card__body">
        <p className="related-card__category">{product.category}</p>
        <h3 className="related-card__name">{product.name}</h3>
        <p className="related-card__desc" title={product.description}>{product.description}</p>
        <p className="related-card__price">${product.price.toFixed(2)}</p>
      </div>
    </article>
  )
}

// ─── Inline SVG icons ───────────────────────────────────────────────────────
const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}
function TruckIcon()  {
  return (
    <svg {...iconProps}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />
    </svg>
  )
}
function ShieldIcon() {
  return (
    <svg {...iconProps}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
function GiftIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s-2 0-4.5 0z" />
      <path d="M16.5 8a2.5 2.5 0 0 0 0-5C14 3 12 8 12 8s2 0 4.5 0z" />
    </svg>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [qty, setQty] = useState(1)
  const [cartState, setCartState] = useState('idle')   // 'idle' | 'added'
  const [giftState, setGiftState] = useState('idle')   // 'idle' | 'added'

  const product = products.find(p => p.id === Number(id))

  // Reset qty + scroll to top whenever the product changes (navigating related cards)
  useEffect(() => {
    setQty(1)
    setCartState('idle')
    setGiftState('idle')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  if (!product) {
    return (
      <main className="pd-not-found">
        <div className="container section">
          <span className="label">Not found</span>
          <h1>That muffin's sold out.</h1>
          <p>
            Looks like we baked it all. <Link to="/shop">Browse what's available →</Link>
          </p>
        </div>
      </main>
    )
  }

  // Related: same category first, top up with Bestseller badges from other categories
  const sameCategory = products.filter(p => p.category === product.category && p.id !== product.id)
  const fillers = products.filter(p => p.category !== product.category && p.badge === 'Bestseller')
  const related = [...sameCategory, ...fillers].slice(0, 3)

  const totalPrice = (product.price * qty).toFixed(2)
  const badgeKey = product.badge?.toLowerCase()

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) addItem(product)
    setCartState('added')
    setTimeout(() => setCartState('idle'), 1700)
  }

  function handleGift() {
    setGiftState('added')
    setTimeout(() => setGiftState('idle'), 1700)
  }

  return (
    <main className="pd-page">
      <div className="container">

        {/* ── Breadcrumb ─────────────────────────────────────────────────── */}
        <nav className="pd-crumb" aria-label="Breadcrumb">
          <button className="pd-crumb__back" onClick={() => navigate(-1)}>← Back</button>
          <span className="pd-crumb__sep" aria-hidden="true">/</span>
          <Link to="/shop" className="pd-crumb__link">Shop</Link>
          <span className="pd-crumb__sep" aria-hidden="true">/</span>
          <span className="pd-crumb__current" aria-current="page">{product.name}</span>
        </nav>

        {/* ── Two-column layout ──────────────────────────────────────────── */}
        <div className="pd-layout">

          {/* Left — sticky image */}
          <div className="pd-image-col">
            <div
              className="pd-image"
              style={{ background: CARD_GRADIENTS[product.colorIndex] }}
              role="img"
              aria-label={product.name}
            >
              {product.badge && (
                <span className={`pd-image__badge pd-image__badge--${badgeKey}`}>
                  {product.badge}
                </span>
              )}
              <span className="pd-image__emoji" aria-hidden="true">{product.emoji}</span>
              <div className="pd-image__grain" aria-hidden="true" />
            </div>
          </div>

          {/* Right — product info */}
          <div className="pd-info">
            <div className="pd-info__header">
              <p className="label pd-info__category">{product.category}</p>
              <h1 className="pd-info__name">{product.name}</h1>
              <p className="pd-info__price">
                ${product.price.toFixed(2)}
                <span className="pd-info__price-unit">/ muffin</span>
              </p>
            </div>

            <p className="pd-info__description">{getLongDescription(product)}</p>

            {/* Quantity selector */}
            <div className="pd-qty-row">
              <span className="pd-qty-label" id="qty-label">Qty</span>
              <div className="pd-qty" role="group" aria-labelledby="qty-label">
                <button
                  className="pd-qty__btn"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  disabled={qty === 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="pd-qty__count" aria-live="polite" aria-atomic="true">
                  {qty}
                </span>
                <button
                  className="pd-qty__btn"
                  onClick={() => setQty(q => Math.min(24, q + 1))}
                  disabled={qty === 24}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="pd-ctas">
              <button
                className={`pd-cart-btn${cartState === 'added' ? ' pd-cart-btn--added' : ''}`}
                onClick={handleAddToCart}
                aria-live="polite"
              >
                {cartState === 'added'
                  ? `Added to cart ✓`
                  : `Add to Cart — $${totalPrice}`}
              </button>

              <button
                className={`pd-gift-btn${giftState === 'added' ? ' pd-gift-btn--added' : ''}`}
                onClick={handleGift}
                aria-live="polite"
              >
                <GiftIcon />
                {giftState === 'added' ? 'Added to gift box ✓' : 'Add to Gift Box'}
              </button>
            </div>

            {/* Trust signals */}
            <ul className="pd-trust" aria-label="Purchase guarantees">
              <li className="pd-trust__item">
                <TruckIcon />
                <span>Ships Monday – Wednesday · order by midnight to bake next morning</span>
              </li>
              <li className="pd-trust__item">
                <ShieldIcon />
                <span>100% satisfaction guarantee — if it's not perfect, we'll make it right</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Accordions ─────────────────────────────────────────────────── */}
        <div className="pd-below">
          <Accordion title="Ingredients & Allergens" defaultOpen>
            <p className="accordion-body-text">{INGREDIENTS[product.category]}</p>
            <p className="accordion-fine-print">
              Specific inclusions vary by flavour. Full ingredient labels are included inside every order.
              Contact us if you have a severe allergy before ordering.
            </p>
          </Accordion>

          <Accordion title="Shipping Information">
            <dl className="shipping-dl">
              <div>
                <dt>When we ship</dt>
                <dd>
                  Monday, Tuesday, and Wednesday only — so your muffins arrive within the week at peak
                  freshness. We never ship Thursday – Sunday to avoid weekend transit.
                </dd>
              </div>
              <div>
                <dt>Order cutoff</dt>
                <dd>
                  Midnight the night before your chosen ship day. Orders placed Thursday through Sunday
                  are queued for the following Monday batch.
                </dd>
              </div>
              <div>
                <dt>How we pack</dt>
                <dd>
                  Insulated kraft box with an ice-free thermal liner, compostable tissue wrap, and a
                  handwritten note. No plastic, no styrofoam.
                </dd>
              </div>
              <div>
                <dt>Shelf life</dt>
                <dd>
                  Best within 3 days of delivery. Freeze individually for up to 3 months — reheat from
                  frozen at 350 °F for 8 minutes to restore the fresh-baked texture.
                </dd>
              </div>
            </dl>
          </Accordion>
        </div>

        {/* ── You May Also Like ──────────────────────────────────────────── */}
        {related.length > 0 && (
          <section className="pd-related" aria-labelledby="related-heading">
            <div className="pd-related__header">
              <span className="label">You May Also Like</span>
              <h2 id="related-heading" className="pd-related__heading">More From The Bakery</h2>
            </div>
            <div className="pd-related__grid">
              {related.map(p => (
                <RelatedCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  )
}
