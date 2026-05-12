import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products, CATEGORIES, CARD_GRADIENTS } from '../data/products'
import './Shop.css'

// ─── Category counts for filter pill badges ────────────────────────────────
const CATEGORY_COUNTS = CATEGORIES.reduce((acc, cat) => {
  acc[cat] = cat === 'All'
    ? products.length
    : products.filter(p => p.category === cat).length
  return acc
}, {})

// ─── Product Card ──────────────────────────────────────────────────────────
function ShopCard({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleCardClick() {
    navigate(`/product/${product.id}`)
  }

  function handleAddToCart(e) {
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1300)
  }

  const badgeClass = product.badge === 'New' ? 'shop-card__badge--new' : 'shop-card__badge--bestseller'

  return (
    <article
      className="shop-card"
      onClick={handleCardClick}
      onKeyDown={(e) => e.key === 'Enter' && handleCardClick()}
      tabIndex={0}
      role="link"
      aria-label={`${product.name} — $${product.price.toFixed(2)}`}
    >
      {/* Image placeholder */}
      <div
        className="shop-card__image"
        style={{ background: CARD_GRADIENTS[product.colorIndex] }}
      >
        {product.badge && (
          <span className={`shop-card__badge ${badgeClass}`} aria-label={product.badge}>
            {product.badge}
          </span>
        )}
        <span className="shop-card__emoji" aria-hidden="true">
          {product.emoji}
        </span>
      </div>

      {/* Body */}
      <div className="shop-card__body">
        <div>
          <p className="shop-card__category">{product.category}</p>
          <h2 className="shop-card__name">{product.name}</h2>
          <p className="shop-card__desc" title={product.description}>
            {product.description}
          </p>
        </div>

        <div className="shop-card__footer">
          <span className="shop-card__price">${product.price.toFixed(2)}</span>
          <button
            className={`shop-card__add${added ? ' shop-card__add--added' : ''}`}
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── Filter Bar ────────────────────────────────────────────────────────────
function FilterBar({ active, onFilter, count }) {
  return (
    <div className="shop-filters" role="navigation" aria-label="Product filters">
      <div className="shop-filters__inner">
        <div className="shop-filters__pills" role="group" aria-label="Filter by category">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-pill${active === cat ? ' filter-pill--active' : ''}`}
              onClick={() => onFilter(cat)}
              aria-pressed={active === cat}
            >
              {cat}
              <span className="filter-pill__count">{CATEGORY_COUNTS[cat]}</span>
            </button>
          ))}
        </div>
        <p className="shop-filters__meta" aria-live="polite" aria-atomic="true">
          {count} {count === 1 ? 'muffin' : 'muffins'}
        </p>
      </div>
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? products
      : products.filter(p => p.category === activeFilter)

  return (
    <main>
      {/* Hero */}
      <section className="shop-hero" aria-label="Shop header">
        <div className="shop-hero__bg" aria-hidden="true" />
        <div className="shop-hero__inner container container--lg">
          <div className="shop-hero__eyebrow">
            <span className="label">Baked to Order · Ships in 2 Days</span>
          </div>
          <h1 className="shop-hero__title">Our Muffins</h1>
          <p className="shop-hero__tagline">
            Every muffin baked fresh the morning it ships. Choose your favourites,
            build a box, or let us surprise you.
          </p>
        </div>
      </section>

      {/* Sticky filter bar */}
      <FilterBar
        active={activeFilter}
        onFilter={setActiveFilter}
        count={filtered.length}
      />

      {/* Product grid */}
      <section className="shop-section section" aria-label="Product grid">
        <div className="container">
          {/*
           * key={activeFilter} unmounts + remounts the grid on each filter change,
           * re-triggering the gridReveal CSS animation for a crisp transition.
           */}
          <div key={activeFilter} className="shop-grid">
            {filtered.length > 0 ? (
              filtered.map(product => (
                <ShopCard key={product.id} product={product} />
              ))
            ) : (
              <div className="shop-empty">
                <span className="shop-empty__icon" aria-hidden="true">🥐</span>
                <p>Nothing here yet — check back soon.</p>
                <button onClick={() => setActiveFilter('All')}>
                  See all muffins
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
