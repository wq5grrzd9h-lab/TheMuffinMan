import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Home.css'

// ─── Intersection Observer hook ────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, visible]
}

// ─── Data ──────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: 'Classic Blueberry',    descriptor: 'Wild blueberries, lemon zest, vanilla crumb',           price: 4.50, color: 0 },
  { id: 2, name: 'Double Chocolate',     descriptor: 'Valrhona cocoa, dark chips, Maldon sea salt',            price: 5.00, color: 1 },
  { id: 3, name: 'Brown Butter Banana',  descriptor: 'Caramelized banana, toasted walnuts, wildflower honey',  price: 4.75, color: 2 },
  { id: 4, name: 'Cranberry Orange',     descriptor: 'Tart cranberry, Valencia zest, almond flour',            price: 4.50, color: 3 },
  { id: 5, name: 'Cardamom Coffee Cake', descriptor: 'Brown sugar streusel, warm spice, featherlight crumb',   price: 5.25, color: 4 },
  { id: 6, name: 'Seasonal Peach',       descriptor: 'Stone fruit preserve, honey glaze, oat crumble',         price: 5.50, color: 5 },
]

const CARD_GRADIENTS = [
  'linear-gradient(145deg, #C8922A 0%, #A87420 100%)',
  'linear-gradient(145deg, #2C1A0E 0%, #5C3D20 100%)',
  'linear-gradient(145deg, #DFB05A 0%, #C8922A 100%)',
  'linear-gradient(145deg, #5C3D20 0%, #8C6440 100%)',
  'linear-gradient(145deg, #8C6440 0%, #A87420 100%)',
  'linear-gradient(145deg, #A87420 0%, #2C1A0E 100%)',
]

const VALUE_PROPS = [
  {
    icon: 'flame',
    title: 'Baked to Order',
    body: 'Every muffin baked fresh the morning it ships — never stored, never frozen.',
  },
  {
    icon: 'truck',
    title: 'Ships in 2 Days',
    body: 'Order by midnight for next-morning baking and two-day delivery to your door.',
  },
  {
    icon: 'shield',
    title: '100% Satisfaction',
    body: "If it's not perfect, we'll make it right. No questions, no hassle.",
  },
]

const STEPS = [
  {
    n: '01',
    icon: 'basket',
    title: 'Choose your box',
    body: 'Pick a curated box or build your own dozen from our full seasonal menu.',
  },
  {
    n: '02',
    icon: 'whisk',
    title: 'We bake fresh',
    body: 'Your order goes straight to our bakers. Made from scratch, that morning, every time.',
  },
  {
    n: '03',
    icon: 'truck-delivery',
    title: 'Delivered to your door',
    body: 'Packed in our signature insulated box and shipped overnight for peak freshness.',
  },
]

// ─── SVG Icons ─────────────────────────────────────────────────────────────
function Icon({ name }) {
  const base = {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }
  if (name === 'flame') return (
    <svg {...base}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  )
  if (name === 'truck') return (
    <svg {...base}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  )
  if (name === 'shield') return (
    <svg {...base}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
  if (name === 'basket') return (
    <svg {...base}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
  if (name === 'whisk') return (
    <svg {...base}>
      <path d="M6.25 17.5 20 3.5" />
      <path d="m11.5 12.5-2 2" />
      <path d="M8.5 4C5.5 4 4 6 4 8c0 4.5 6 8 8 8" />
      <path d="M16.5 4C19.5 4 21 6 21 8c0 4.5-6 8-8 8" />
      <path d="M12 16v5M10 21h4" />
    </svg>
  )
  if (name === 'truck-delivery') return (
    <svg {...base}>
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  )
  return null
}

// ─── Product Card ──────────────────────────────────────────────────────────
function ProductCard({ product, index }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1300)
  }

  return (
    <article
      className="product-card"
      style={{ '--card-delay': `${index * 85}ms` }}
    >
      <div
        className="product-card__image"
        style={{ background: CARD_GRADIENTS[product.color] }}
        role="img"
        aria-label={product.name}
      />
      <div className="product-card__body">
        <div>
          <h3 className="product-card__name">{product.name}</h3>
          <p className="product-card__descriptor">{product.descriptor}</p>
        </div>
        <div className="product-card__footer">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <button
            className={`product-card__add${added ? ' product-card__add--added' : ''}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── Ornament SVG ──────────────────────────────────────────────────────────
function Ornament() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="5"  stroke="currentColor" strokeWidth="1"   />
      <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
      <line x1="0"  y1="24" x2="17" y2="24" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="31" y1="24" x2="48" y2="24" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
    </svg>
  )
}

// ─── Sections ──────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__eyebrow">
          <span className="label">Est. 2024 · Small Batch · Artisan</span>
        </div>

        <h1 className="hero__headline">
          Baked Fresh.<br />
          <em>Shipped to You.</em>
        </h1>

        <p className="hero__sub">
          Small-batch artisan muffins made with heirloom grains and seasonal
          ingredients. Order tonight. Baked tomorrow. On your doorstep by Thursday.
        </p>

        <div className="hero__ctas">
          <Link to="/shop" className="btn btn--primary">Shop All Muffins</Link>
          <Link to="/shop?box=build" className="btn btn--secondary">Build a Box</Link>
        </div>

        <div className="hero__ornament" aria-hidden="true">
          <span className="hero__ornament-line hero__ornament-line--left" />
          <Ornament />
          <span className="hero__ornament-line hero__ornament-line--right" />
        </div>
      </div>
    </section>
  )
}

function ValuePropsBar() {
  const [ref, visible] = useInView(0.25)
  return (
    <div ref={ref} className={`value-props${visible ? ' visible' : ''}`} aria-label="Why Muffin Man">
      <div className="value-props__inner container">
        {VALUE_PROPS.map(({ icon, title, body }, i) => (
          <div key={title} className="value-prop" style={{ '--i': i }}>
            <div className="value-prop__icon">
              <Icon name={icon} />
            </div>
            <div>
              <p className="value-prop__title">{title}</p>
              <p className="value-prop__body">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Bestsellers() {
  const [ref, visible] = useInView(0.08)
  return (
    <section className="bestsellers section" aria-labelledby="bestsellers-heading">
      <div className="container">
        <div ref={ref} className={`section-header reveal${visible ? ' visible' : ''}`}>
          <span className="label">Most Loved</span>
          <h2 id="bestsellers-heading" className="section-title">Our Bestsellers</h2>
          <p className="section-sub">
            Each muffin is baked to order using seasonal, premium ingredients —
            no stabilizers, no shortcuts, no compromises.
          </p>
        </div>

        <div className={`product-grid${visible ? ' visible' : ''}`}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div
          className={`bestsellers__view-all reveal${visible ? ' visible' : ''}`}
          style={{ transitionDelay: '480ms' }}
        >
          <Link to="/shop" className="btn btn--ghost">See Full Menu</Link>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const [ref, visible] = useInView(0.1)
  return (
    <section className="how-it-works section" aria-labelledby="how-heading">
      <div className="container">
        <div ref={ref} className={`section-header reveal${visible ? ' visible' : ''}`}>
          <span className="label">Simple as That</span>
          <h2 id="how-heading" className="section-title">How It Works</h2>
        </div>

        <div className={`steps${visible ? ' visible' : ''}`}>
          {STEPS.map(({ n, icon, title, body }, i) => (
            <div key={n} className="step" style={{ '--i': i }}>
              <span className="step__number">{n}</span>
              <div className="step__icon-wrap">
                <Icon name={icon} />
              </div>
              <h3 className="step__title">{title}</h3>
              <p className="step__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutStrip() {
  const [ref, visible] = useInView(0.15)
  return (
    <section className="about-strip" aria-labelledby="about-heading">
      <div ref={ref} className={`about-strip__inner container reveal${visible ? ' visible' : ''}`}>
        <span className="label about-strip__label">Our Story</span>

        <blockquote className="about-strip__quote">
          Made with love,<br /><em>shipped with care.</em>
        </blockquote>

        <p className="about-strip__body">
          We started The Muffin Man in a 200 sq ft kitchen with one oven, a worn copy of
          Tartine Bread, and a stubborn belief that the best baked goods shouldn't require
          a trip to the city. Today we ship across the country — but every muffin is still
          made by the same hands, with the same care.
        </p>

        <Link to="/our-story" className="btn btn--outline-light">Read Our Story</Link>
      </div>
    </section>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Hero />
      <ValuePropsBar />
      <Bestsellers />
      <HowItWorks />
      <AboutStrip />
    </main>
  )
}
